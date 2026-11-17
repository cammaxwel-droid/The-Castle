"""Focused static checks for the delivered local package. No dependencies."""
import hashlib
import importlib.util
import json
import re
import struct
import subprocess
import sys
from html.parser import HTMLParser
from pathlib import Path
from zipfile import ZipFile

ROOT = Path(__file__).resolve().parents[1]
DATA = json.loads((ROOT / 'src/content.json').read_text(encoding='utf-8'))
PAGE = (ROOT / 'index.html').read_text(encoding='utf-8')
GUIDE = (ROOT / 'BUILDER_GUIDE.md').read_text(encoding='utf-8')
results = []


def check(name, condition, detail=''):
    results.append({'name': name, 'passed': bool(condition), 'detail': detail})
    if not condition:
        raise AssertionError(f'{name}: {detail}')


def sha(path):
    return hashlib.sha256(Path(path).read_bytes()).hexdigest()


class Page(HTMLParser):
    def __init__(self):
        super().__init__()
        self.ids = []
        self.refs = []
        self.links = []
        self.images = []
        self.text = []
        self.chapter_ids = []
        self.external_resources = []

    def handle_starttag(self, tag, attrs):
        attr = dict(attrs)
        if attr.get('id'):
            self.ids.append(attr['id'])
        if tag == 'section' and 'chapter' in attr.get('class', '').split():
            self.chapter_ids.append(attr['id'])
        for key in ('aria-labelledby', 'aria-describedby', 'for'):
            self.refs.extend(attr.get(key, '').split())
        if tag == 'a' and attr.get('href'):
            self.links.append(attr['href'])
        if tag == 'img':
            self.images.append(attr)
        if tag in ('script', 'link', 'iframe', 'video', 'audio', 'img'):
            resource = attr.get('src', attr.get('href', ''))
            if resource.startswith(('http:', 'https:', '//')):
                self.external_resources.append(resource)

    def handle_data(self, data):
        self.text.append(data)


page = Page()
page.feed(PAGE)
rendered = '\n'.join(page.text)
expected_ids = ['vision', 'thinking', 'product', 'build', 'before']
check('Exactly five core sections, in the agreed order', page.chapter_ids == expected_ids)
check('Unique HTML identifiers', len(page.ids) == len(set(page.ids)))
check('Accessible labels resolve', all(ref in page.ids for ref in page.refs))
check('Internal navigation targets resolve', all(link[1:] in page.ids for link in page.links if link.startswith('#')))
check('No network resource dependencies', not page.external_resources)
check('Content Security Policy blocks connections', "connect-src 'none'" in PAGE)
check('No runtime requests or persistent browser state', not re.search(r'\b(fetch|XMLHttpRequest|WebSocket)\s*\(|\b(localStorage|sessionStorage|indexedDB)\s*\.', (ROOT / 'src/app.js').read_text(encoding='utf-8')))

def values(value):
    if isinstance(value, dict):
        for key, child in value.items():
            if key in ('type', 'id', 'number', 'image', 'sources', 'tone', 'open', 'width', 'height'):
                continue
            yield from values(child)
    elif isinstance(value, list):
        for child in value:
            yield from values(child)
    elif isinstance(value, str):
        yield value

editorial = list(values(DATA['sections'])) + list(values(DATA['labels'])) + list(values(DATA['quick']))
missing_html = [value[:100] for value in editorial if value not in rendered]
missing_guide = [value[:100] for value in editorial if value not in GUIDE]
check('All section, overview and evidence-label text appears in HTML', not missing_html, str(missing_html))
check('All section, overview and evidence-label text appears in Markdown', not missing_guide, str(missing_guide))
check('All five guide headings match the page', all(f'## {s["number"]} / {s["title"]}' in GUIDE for s in DATA['sections']))

fingerprint = sha(ROOT / 'src/content.json')
check('HTML and Markdown share the content fingerprint', fingerprint in PAGE and fingerprint in GUIDE)
before_outputs = [sha(ROOT / file) for file in ('index.html', 'BUILDER_GUIDE.md')]
subprocess.run([sys.executable, str(ROOT / 'build.py')], cwd=ROOT, check=True, capture_output=True)
check('Rebuild is deterministic', before_outputs == [sha(ROOT / file) for file in ('index.html', 'BUILDER_GUIDE.md')])

check('Exactly two project images, each represented once', len(page.images) == 2)
source_map = {source['id']: source for source in DATA['sources']}
asset_evidence = []
for item in DATA['examples']:
    path = ROOT / item['image']
    source = Path(source_map[item['id'] + '-image']['path'])
    binary = path.read_bytes()
    dims = struct.unpack('>II', binary[16:24])
    check(item['title'] + ': complete original image bytes retained', sha(path) == sha(source))
    check(item['title'] + ': image dimensions recorded correctly', dims == (item['width'], item['height']), str(dims))
    check(item['title'] + ': complete caption and teaching text in both outputs', all(item[key] in rendered and item[key] in GUIDE for key in ('title', 'role', 'caption', 'body', 'lesson', 'boundary')))
    asset_evidence.append({'image': item['image'], 'source': str(source), 'sha256': sha(path), 'width': dims[0], 'height': dims[1], 'bytes': len(binary)})

for link in page.links:
    if not link.startswith(('#', 'file:', 'https:', 'http:')):
        check('Local link exists: ' + link, (ROOT / link).is_file())

baseline = json.loads((ROOT / 'verification/preservation-before.json').read_text(encoding='utf-8-sig'))
adoption_file = ROOT / 'verification/adoption.json'
adoption = json.loads(adoption_file.read_text(encoding='utf-8')) if adoption_file.is_file() else {'approved_startup_changes': []}
approved = {Path(item['path']).as_posix().lower(): item for item in adoption['approved_startup_changes']}

if adoption_file.is_file():
    workspace_archives = [
        item for item in adoption['approved_startup_changes']
        if Path(item['path']).name.lower() == 'agent-puller.skill.zip'
    ]
    check('Adoption records one workspace Agent Puller ZIP', len(workspace_archives) == 1)
    workspace_archive = workspace_archives[0]
    skill_member = 'agent-puller.skill/SKILL.md'
    with ZipFile(workspace_archive['path']) as archive:
        skill_hash = hashlib.sha256(archive.read(skill_member)).hexdigest()
    expected_skill_hash = workspace_archive['after_sha256'].lower()
    check('Workspace Agent Puller SKILL.md matches adoption SHA-256',
          skill_hash == expected_skill_hash,
          f'{skill_member}: expected {expected_skill_hash}, got {skill_hash}')

changed = []
adopted_count = 0
for item in baseline:
    record = approved.get(Path(item['path']).as_posix().lower())
    expected = item['sha256'].lower()
    if record:
        check('Adoption preserves the original baseline: ' + Path(item['path']).name,
              record['before_sha256'].lower() == expected)
        expected = record['after_sha256'].lower()
        adopted_count += 1
    if not Path(item['path']).is_file() or sha(item['path']).lower() != expected:
        changed.append(item['path'])
check('Protected files match the baseline or documented approved adoption', not changed,
      f'{len(baseline)} files checked; {adopted_count} documented adoption changes; unexpected changes: {changed}')

quick_text = ' '.join([DATA['quick']['lede']] + [s['quick'] for s in DATA['sections']] + [DATA['quick']['closing']])
word_count = len(quick_text.split())
check('Two-minute reading length', 260 <= word_count <= 420, f'{word_count} words excluding headings and introductory hero')

output = {'passed': len(results), 'failed': 0, 'checks': results, 'assets': asset_evidence, 'source_sha256': fingerprint, 'quick_brief_words': word_count, 'protected_files_checked': len(baseline), 'approved_adoption_changes': adopted_count, 'unchanged_original_files': len(baseline) - adopted_count}
(ROOT / 'verification/content-checks.json').write_text(json.dumps(output, indent=2, ensure_ascii=False) + '\n', encoding='utf-8')
print(json.dumps({'passed': len(results), 'failed': 0, 'quick_brief_words': word_count, 'protected_files_checked': len(baseline), 'approved_adoption_changes': adopted_count, 'unchanged_original_files': len(baseline) - adopted_count}, indent=2))
