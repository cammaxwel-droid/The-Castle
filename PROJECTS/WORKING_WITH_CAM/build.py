"""Build the local briefing and agent guide. Python standard library only."""
from __future__ import annotations

import hashlib
import html
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent
DATA = json.loads((ROOT / "src/content.json").read_text(encoding="utf-8"))
SOURCE_HASH = hashlib.sha256((ROOT / "src/content.json").read_bytes()).hexdigest()
SOURCES = {source["id"]: source for source in DATA["sources"]}


def esc(value: str) -> str:
    return html.escape(value, quote=True)


def source_links(ids: list[str]) -> str:
    return '<div class="source-links" aria-label="Supporting sources">' + ''.join(
        f'<button type="button" class="source-link" data-source="{esc(key)}">{esc(SOURCES[key]["title"])}</button>'
        for key in ids
    ) + '</div>'


def label(item: dict) -> str:
    return f'<span class="label">{esc(item["label"])}</span>' if item.get("label") else ""


def heading(block: dict, level: int = 3) -> str:
    return f'<h{level}>{esc(block["title"])}</h{level}>' if block.get("title") else ""


def figure_html(item: dict) -> str:
    if not item.get("image"):
        return f'<p class="image-caption">{esc(item["caption"])}</p>'
    return f'''<figure><a href="{esc(item['image'])}" target="_blank" rel="noopener" aria-label="Open original-size {esc(item['title'])} reference image"><img src="{esc(item['image'])}" width="{item['width']}" height="{item['height']}" loading="lazy" alt="{esc(item['alt'])}"><span class="image-link">View full image ↗</span></a><figcaption>{esc(item['caption'])}</figcaption></figure>'''


def examples_html() -> str:
    cards = []
    for item in DATA["examples"]:
        cards.append(f'''<article class="project-card {esc(item['id'])}">
          <div class="project-heading"><span class="label">Project-specific</span><h4>{esc(item['title'])}</h4><p>{esc(item['role'])}</p></div>
          {figure_html(item)}
          <div class="project-copy"><p>{esc(item['body'])}</p><h5>What to take from it</h5><p>{esc(item['lesson'])}</p><h5>Keep with this project</h5><p>{esc(item['boundary'])}</p>{source_links(item['sources'])}</div>
        </article>''')
    return '<div class="project-grid">' + ''.join(cards) + '</div>'


def render_block(block: dict, section_id: str, key: str) -> str:
    kind = block["type"]
    title = heading(block)
    block_id = f'{section_id}-{key}'
    attr = f'id="{block_id}" class="content-block {kind}-block" data-search-unit'
    if kind == "paragraph":
        inside = title + f'<p>{esc(block["body"])}</p>'
    elif kind == "callout":
        inside = f'<div class="callout {esc(block.get("tone", "mint"))}">{label(block)}{title}<p>{esc(block["body"])}</p>{source_links(block["sources"]) if block.get("sources") else ""}</div>'
    elif kind == "cards":
        cards = ''.join(f'<article class="principle">{label(item)}<h4>{esc(item["title"])}</h4><p>{esc(item["body"])}</p></article>' for item in block["items"])
        inside = title + '<div class="principles">' + cards + '</div>'
    elif kind == "steps":
        steps = ''.join(f'<li><span class="step-number" aria-hidden="true">{i:02d}</span><div><h4>{esc(item["title"])}</h4><p>{esc(item["body"])}</p></div></li>' for i, item in enumerate(block["items"], 1))
        inside = title + '<ol class="steps">' + steps + '</ol>'
    elif kind == "details":
        child = ''.join(render_block(value, section_id, f'{key}-{i}') for i, value in enumerate(block["blocks"], 1))
        opened = ' open' if block.get("open") else ''
        return f'<details {attr}{opened}><summary><span><span class="disclosure-title">{esc(block["title"])}</span><span class="disclosure-summary">{esc(block["summary"])}</span></span><span class="plus" aria-hidden="true"></span></summary><div class="details-body">{child}</div></details>'
    elif kind == "scenarios":
        scenarios = []
        for item in block["items"]:
            request = f'<div class="scenario-request"><span class="label">The request · example</span><p>{esc(item["request"])}</p></div>' if item.get("request") else ''
            scenarios.append(f'<article class="scenario"><h4>{esc(item["title"])}</h4>{request}<div class="scenario-response"><span class="label">A useful response · example</span><blockquote>{esc(item["response"])}</blockquote></div><p class="scenario-why">{esc(item["why"])}</p></article>')
        inside = title + ''.join(scenarios)
    elif kind == "table":
        columns = ''.join(f'<th scope="col">{esc(col)}</th>' for col in block["columns"])
        rows = ''.join('<tr><th scope="row">' + esc(row[0]) + '</th>' + ''.join('<td>' + esc(cell) + '</td>' for cell in row[1:]) + '</tr>' for row in block["rows"])
        inside = title + f'<div class="table-wrap" tabindex="0" role="region" aria-label="Comparison table"><table><thead><tr>{columns}</tr></thead><tbody>{rows}</tbody></table></div>'
    elif kind == "examples":
        inside = title + f'<p>{esc(block["intro"])}</p>' + examples_html()
    elif kind == "checklist":
        items = ''.join(f'<label class="check-item"><input type="checkbox" name="preparation" value="{i}"><span><strong>{esc(item["title"])}</strong><span>{esc(item["body"])}</span></span></label>' for i, item in enumerate(block["items"], 1))
        inside = title + f'<p class="checklist-note">{esc(block["note"])}</p><div class="checklist">{items}</div><div class="checklist-footer" data-ui-only><p id="checklist-status" role="status">0 of {len(block["items"])} preparation items checked · no permission granted</p><button class="text-button" type="button" id="reset-checklist">Reset checks</button></div>'
    elif kind == "brief":
        inside = f'<div class="brief-top">{title}<button type="button" class="button primary" data-copy="builder-brief" data-ui-only>Copy brief <span aria-hidden="true">↗</span></button></div><p>{esc(block["intro"])}</p><textarea id="builder-brief" class="brief-text" readonly spellcheck="false" aria-label="Copyable builder brief">{esc(block["body"])}</textarea><p class="small">You can also select this text and press Ctrl+C. On Mac, use Command+C.</p>'
    else:
        raise ValueError(f'Unknown block: {kind}')
    return f'<div {attr}>{inside}</div>'


def render_section(section: dict) -> str:
    body = ''.join(render_block(block, section["id"], str(i)) for i, block in enumerate(section["blocks"], 1))
    number = int(section["number"])
    nxt = DATA["sections"][number] if number < len(DATA["sections"]) else None
    nextlink = f'<a class="next-link" href="#{nxt["id"]}"><span>Next / {nxt["number"]}</span>{esc(nxt["title"])} <span aria-hidden="true">→</span></a>' if nxt else '<a class="next-link" href="#brief"><span>Return to</span>The two-minute brief <span aria-hidden="true">↗</span></a>'
    return f'''<section class="panel chapter" id="{section['id']}" aria-labelledby="{section['id']}-title">
      <header class="chapter-header"><div class="chapter-meta"><span class="eyebrow">{esc(section['eyebrow'])}</span><span class="chapter-number" aria-hidden="true">{section['number']}</span></div>
      <h2 id="{section['id']}-title" tabindex="-1">{esc(section['title'])}</h2><p class="lede">{esc(section['lede'])}</p>
      <div class="chapter-tools" data-ui-only><button type="button" class="text-button" data-expand="{section['id']}">Expand all detail</button><button type="button" class="text-button" data-sources="{section['id']}">Sources for this part ↗</button></div></header>
      {body}<footer class="chapter-footer">{nextlink}<span class="small">{section['number']} / 05</span></footer>
    </section>'''


def source_html(source: dict) -> str:
    link = ''
    if source.get("url"):
        link = f'<a href="{esc(source["url"])}" target="_blank" rel="noopener">Open official reference ↗</a>'
    elif source.get("path"):
        uri = Path(source["path"]).as_uri()
        link = f'<a href="{esc(uri)}" target="_blank" rel="noopener">Open local source ↗</a><code>{esc(source["path"])}</code>'
    return f'<article id="source-{source["id"]}" class="source-note"><span class="label">{esc(source["kind"])}</span><h3>{esc(source["title"])}</h3><p>{esc(source["note"])}</p>{link}</article>'


def blocks_markdown(blocks: list[dict], level: int = 3) -> str:
    out = []
    for block in blocks:
        kind = block["type"]
        if block.get("title"):
            out.append(f'{"#" * level} {block["title"]}\n')
        if block.get("label"):
            out.append(f'*{block["label"]}*\n')
        if kind in ("paragraph", "callout"):
            out.append(block["body"] + '\n')
        elif kind in ("cards", "steps"):
            for i, item in enumerate(block["items"], 1):
                prefix = f'{i}. ' if kind == "steps" else '- '
                item_label = f' ({item["label"]})' if item.get("label") else ''
                out.append(f'{prefix}**{item["title"]}**{item_label} — {item["body"]}')
            out.append('')
        elif kind == "details":
            out.append(block["summary"] + '\n')
            out.append(blocks_markdown(block["blocks"], min(level + 1, 6)))
        elif kind == "scenarios":
            for item in block["items"]:
                out.append(f'{"#" * min(level + 1, 6)} {item["title"]}\n')
                if item.get("request"):
                    out.append(f'**The request · example:** {item["request"]}\n')
                out.append(f'> {item["response"]}\n')
                out.append(item["why"] + '\n')
        elif kind == "table":
            out.append('| ' + ' | '.join(block["columns"]) + ' |')
            out.append('| ' + ' | '.join('---' for _ in block["columns"]) + ' |')
            for row in block["rows"]:
                out.append('| ' + ' | '.join(cell.replace('|', '\\|') for cell in row) + ' |')
            out.append('')
        elif kind == "examples":
            out.append(block["intro"] + '\n')
            for item in DATA["examples"]:
                figure = f'![{item["alt"]}]({item["image"]})\n' if item.get("image") else ''
                out.extend([f'{"#" * min(level + 1, 6)} {item["title"]} — {item["role"]}\n', figure, item["caption"] + '\n', item["body"] + '\n', '**What to take from it:** ' + item["lesson"] + '\n', '**Keep with this project:** ' + item["boundary"] + '\n', 'Sources: ' + ', '.join(f'[{SOURCES[key]["title"]}](#source-{key})' for key in item["sources"]) + '.\n'])
        elif kind == "checklist":
            out.append(block["note"] + '\n')
            out.extend(f'- [ ] **{item["title"]}** — {item["body"]}' for item in block["items"])
            out.append('')
        elif kind == "brief":
            out.append(block["intro"] + '\n')
            out.append('```text\n' + block["body"] + '\n```\n')
        else:
            raise ValueError(kind)
        if block.get("sources"):
            out.append('Sources: ' + ', '.join(f'[{SOURCES[key]["title"]}](#source-{key})' for key in block["sources"]) + '.\n')
    return '\n'.join(out)


def make_markdown() -> str:
    meta = DATA["meta"]
    out = [f'# {meta["title"]} — {meta["subtitle"]}\n', f'{meta["edition"]} · {meta["date"]} · **{meta["status"]}**\n', meta["audience"] + '\n', f'> {meta["principle"]}\n', meta["heroIntro"] + '\n', meta["statusNote"] + '\n', meta["sourcePolicy"] + '\n', '## ' + DATA["quick"]["title"] + '\n', DATA["quick"]["lede"] + '\n']
    for section in DATA["sections"]:
        out.append(f'**{section["number"]} / {section["title"]}.** {section["quick"]}\n')
    out.append(DATA["quick"]["closing"] + '\n')
    for section in DATA["sections"]:
        out.extend([f'## {section["number"]} / {section["title"]}\n', f'*{section["eyebrow"]}*\n', section["lede"] + '\n', blocks_markdown(section["blocks"]), 'Section sources: ' + ', '.join(f'[{SOURCES[key]["title"]}](#source-{key})' for key in section["sources"]) + '.\n'])
    out.extend(['## Reading the evidence\n', meta["sourcePolicy"] + '\n'])
    out.extend(f'- **{item["title"]}:** {item["body"]}' for item in DATA["labels"])
    out.append('\n## Source notes\n\nLocal paths are provenance links for Cam’s laptop. The briefing remains readable without opening them. The A-POC link uses the internet only if opened.\n')
    for source in DATA["sources"]:
        out.extend([f'<a id="source-{source["id"]}"></a>\n', f'### {source["title"]}\n', f'*{source["kind"]}*\n', source["note"] + '\n'])
        if source.get("path"):
            out.append(f'[{source["path"]}](<{source["path"]}>)\n')
        elif source.get("url"):
            out.append(f'[Official source]({source["url"]})\n')
    out.extend(['---\n', 'Generated from `src/content.json`. Edit that source and rebuild both outputs with `python build.py`.\n', f'Content SHA-256: `{SOURCE_HASH}`\n'])
    return '\n'.join(out)


def build() -> None:
    sections = DATA["sections"]
    assert [section["id"] for section in sections] == ['vision', 'thinking', 'product', 'build', 'before']
    meta = DATA["meta"]
    nav = ''.join(f'<a class="nav-link" href="#{s["id"]}"><span class="nav-number">{s["number"]}</span><span>{esc(s["title"])}</span><span class="nav-arrow" aria-hidden="true">↗</span></a>' for s in sections)
    quick_items = ''.join(f'<a class="quick-item" href="#{s["id"]}"><span class="quick-number">{s["number"]}</span><div><h3>{esc(s["title"])}</h3><p>{esc(s["quick"])}</p></div><span class="quick-arrow" aria-hidden="true">↗</span></a>' for s in sections)
    label_items = ''.join(f'<div><span class="label">{esc(item["title"])}</span><p>{esc(item["body"])}</p></div>' for item in DATA["labels"])
    summary = '\n\n'.join([meta["title"] + ' — ' + DATA["quick"]["title"], meta["principle"], DATA["quick"]["lede"]] + [s["number"] + ' / ' + s["title"] + '\n' + s["quick"] for s in sections] + [DATA["quick"]["closing"], meta["statusNote"]])
    replacements = {
        'TITLE': esc(meta["title"]), 'SUBTITLE': esc(meta["subtitle"]), 'EDITION': esc(meta["edition"]),
        'DATE': esc(meta["date"]), 'STATUS': esc(meta["status"]), 'STATUS_NOTE': esc(meta["statusNote"]),
        'SOURCE_POLICY': esc(meta["sourcePolicy"]), 'AUDIENCE': esc(meta["audience"]), 'NAV': nav,
        'HERO_LINES': ''.join(f'<span>{esc(line)}</span>' for line in meta["heroLines"]),
        'HERO_INTRO': esc(meta["heroIntro"]), 'PRINCIPLE': esc(meta["principle"]),
        'QUICK_TITLE': esc(DATA["quick"]["title"]), 'QUICK_LEDE': esc(DATA["quick"]["lede"]),
        'QUICK_CLOSING': esc(DATA["quick"]["closing"]), 'QUICK_ITEMS': quick_items,
        'LABELS': label_items, 'SECTIONS': ''.join(render_section(s) for s in sections),
        'SOURCE_NOTES': ''.join(source_html(s) for s in DATA["sources"]),
        'SOURCE_HASH': SOURCE_HASH,
        'SUMMARY_TEXT': esc(summary),
        'CONTENT_MAP': json.dumps({s['id']: {'title': s['title'], 'sources': s['sources']} for s in sections}, ensure_ascii=False).replace('</', '<\\/'),
        'CSS': (ROOT / 'src/style.css').read_text(encoding='utf-8'),
        'JS': (ROOT / 'src/app.js').read_text(encoding='utf-8')
    }
    template = (ROOT / 'src/page.html').read_text(encoding='utf-8')
    page = re.sub(r'\{\{([A-Z_]+)\}\}', lambda match: replacements[match.group(1)], template)
    assert not re.search(r'\{\{[A-Z_]+\}\}', page)
    (ROOT / 'index.html').write_text(page, encoding='utf-8', newline='\n')
    (ROOT / 'BUILDER_GUIDE.md').write_text(make_markdown(), encoding='utf-8', newline='\n')
    print(f'Built index.html and BUILDER_GUIDE.md from one source ({SOURCE_HASH[:12]}).')


if __name__ == '__main__':
    build()
