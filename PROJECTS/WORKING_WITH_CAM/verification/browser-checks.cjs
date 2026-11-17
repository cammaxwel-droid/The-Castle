/* Local, isolated browser checks. Uses the existing bundled Playwright, no install. */
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const { pathToFileURL } = require('node:url');
const playwrightPath = process.env.CAM_PLAYWRIGHT_PATH || 'C:/Program Files/WindowsApps/OpenAI.CodexPrimaryRuntime.v26-1110-778-0_26.1110.778.0_x64__3k8sg7r9htsxt/dependencies/node/node_modules/playwright';
const { chromium } = require(playwrightPath);
const root = path.resolve(__dirname, '..');
const target = pathToFileURL(path.join(root, 'index.html')).href;
const content = JSON.parse(fs.readFileSync(path.join(root, 'src/content.json'), 'utf8'));
const checks = [];
const failures = [];
const errors = [];
const network = [];
let browser;

async function check(name, run) {
  try { const detail = await run(); checks.push({ name, passed: true, detail: detail || '' }); }
  catch (error) { failures.push(name); checks.push({ name, passed: false, detail: error.message }); }
}
async function noOverflow(page) {
  const metrics = await page.evaluate(() => ({ page: document.documentElement.scrollWidth, viewport: innerWidth }));
  assert.ok(metrics.page <= metrics.viewport + 1, JSON.stringify(metrics));
  return metrics;
}
async function navigate(page, id) {
  await page.locator(`.nav-link[href="#${id}"]`).click();
  await page.waitForFunction(id => !document.getElementById(id).hidden && document.getElementById(id).offsetHeight > 0, id);
}
function luminance(hex) {
  const values = hex.match(/[a-f\d]{2}/gi).map(c => parseInt(c, 16) / 255).map(v => v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4);
  return values[0] * .2126 + values[1] * .7152 + values[2] * .0722;
}

(async () => {
  browser = await chromium.launch({ executablePath: 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', headless: true, args: ['--disable-background-networking', '--disable-component-update', '--no-first-run'] });
  const context = await browser.newContext({ viewport: { width: 1366, height: 900 }, reducedMotion: 'reduce' });
  await context.route(/^https?:/, route => { network.push(route.request().url()); return route.abort(); });
  const page = await context.newPage();
  page.setDefaultTimeout(8000);
  page.on('pageerror', error => errors.push(error.message));
  page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
  await page.goto(target);
  await page.waitForSelector('body.enhanced');
  await check('Local file opens with no server or network', async () => {
    assert.ok(page.url().startsWith('file:///'));
    assert.equal(await page.locator('.panel:visible').count(), 1);
    assert.equal(await page.locator('#brief:visible').count(), 1);
    assert.equal(await page.locator('.nav-link').count(), 5);
    assert.equal(network.length, 0);
  });
  await page.screenshot({ path: path.join(__dirname, 'desktop-overview.png'), fullPage: true });
  await check('All five navigation destinations, current states and heading focus', async () => {
    for (const section of content.sections) {
      await navigate(page, section.id);
      assert.equal(await page.locator('.panel:visible').count(), 1);
      assert.equal(await page.locator('.nav-link[aria-current="page"]').getAttribute('href'), '#' + section.id);
      assert.equal(await page.evaluate(() => document.activeElement.id), section.id + '-title');
      await noOverflow(page);
    }
  });
  await check('Browser back and forward restore the section', async () => {
    await navigate(page, 'vision');
    await navigate(page, 'thinking');
    await page.goBack();
    await page.waitForFunction(() => !document.getElementById('vision').hidden);
    await page.goForward();
    await page.waitForFunction(() => !document.getElementById('thinking').hidden);
  });
  await check('Deep linking and a malformed hash remain usable', async () => {
    await page.goto(target + '#product');
    assert.equal(await page.locator('#product:visible').count(), 1);
    await page.goto(target + '#%ZZ');
    assert.equal(await page.locator('#brief:visible').count(), 1);
  });
  await check('Individual and all-detail controls', async () => {
    await navigate(page, 'vision');
    const details = page.locator('#vision details');
    assert.equal(await details.count(), 2);
    await details.first().locator('summary').click();
    assert.equal(await details.first().getAttribute('open'), '');
    await page.locator('[data-expand="vision"]').click();
    assert.equal(await page.locator('#vision details[open]').count(), 2);
    await page.locator('[data-expand="vision"]').click();
    assert.equal(await page.locator('#vision details[open]').count(), 0);
  });
  await check('Both reference images decode with the correct dimensions', async () => {
    for (const item of content.examples) {
      const img = page.locator(`img[src="${item.image}"]`);
      await img.scrollIntoViewIfNeeded();
      const decoded = await img.evaluate(async element => { await element.decode(); return [element.naturalWidth, element.naturalHeight, getComputedStyle(element).objectFit]; });
      assert.deepEqual(decoded, [item.width, item.height, 'contain']);
    }
  });
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
  await page.screenshot({ path: path.join(__dirname, 'desktop-vision.png'), fullPage: true });
  await check('Search is case-insensitive and opens folded detail', async () => {
    await page.locator('#open-search').click();
    await page.locator('#guide-search').fill('TRANSFORMATION');
    assert.ok(await page.locator('.search-result').count() >= 1);
    await page.locator('#guide-search').fill('fabric');
    assert.ok(await page.locator('.search-result').count() >= 1);
    await page.locator('.search-result').first().click();
    await page.waitForSelector('.search-focus');
    assert.equal(await page.locator('#search-dialog').evaluate(element => element.open), false);
    assert.equal(await page.locator('.search-focus').evaluate(element => element.closest('details').open), true);
    assert.equal(await page.evaluate(() => document.activeElement.classList.contains('search-focus')), true);
  });
  await check('Search empty, no-match, clear and special-text states', async () => {
    await page.locator('#open-search').click();
    await page.locator('#guide-search').fill('zz-no-such-phrase');
    assert.equal(await page.locator('.search-result').count(), 0);
    assert.match(await page.locator('#search-status').textContent(), /^0 results/);
    await page.locator('#guide-search').fill('<img src=x onerror=alert(1)>');
    assert.equal(await page.locator('#search-results img').count(), 0);
    await page.locator('#clear-search').click();
    assert.equal(await page.locator('#guide-search').inputValue(), '');
    assert.match(await page.locator('#search-status').textContent(), /including folded details/);
    await page.keyboard.press('Escape');
    assert.equal(await page.locator('#search-dialog').evaluate(element => element.open), false);
  });
  await check('Keyboard search shortcut, Tab, Enter and focus return', async () => {
    await page.locator('#open-search').focus();
    await page.keyboard.press('/');
    assert.equal(await page.locator('#search-dialog').evaluate(element => element.open), true);
    assert.equal(await page.evaluate(() => document.activeElement.id), 'guide-search');
    await page.locator('#guide-search').fill('reliability');
    await page.keyboard.press('Enter');
    await page.waitForFunction(() => !document.querySelector('#search-dialog').open);
    await page.locator('#open-search').click();
    await page.keyboard.press('Tab');
    assert.equal(await page.evaluate(() => document.activeElement.id), 'clear-search');
    await page.keyboard.press('Escape');
    await page.waitForFunction(() => document.activeElement.id === 'open-search');
  });
  await check('Source notes, filtering and Escape', async () => {
    await navigate(page, 'vision');
    await page.locator('[data-sources="vision"]').click();
    assert.equal(await page.locator('.source-note:visible').count(), content.sections[0].sources.length);
    await page.locator('#all-sources').click();
    assert.equal(await page.locator('.source-note:visible').count(), content.sources.length);
    await page.keyboard.press('Escape');
    await page.locator('.project-card.toolkit [data-source="toolkit-validation"]').click();
    assert.equal(await page.locator('.source-note:visible').count(), 1);
    assert.equal(await page.locator('#source-toolkit-validation:visible').count(), 1);
    await page.keyboard.press('Escape');
  });
  await check('Successful clipboard API path receives the exact brief (stub, no OS clipboard changes)', async () => {
    await navigate(page, 'before');
    await page.evaluate(() => Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText: async value => { window.__copiedText = value; } } }));
    await page.locator('[data-copy="builder-brief"]').click();
    assert.equal(await page.evaluate(() => window.__copiedText), await page.locator('#builder-brief').inputValue());
    assert.match(await page.locator('#toast').textContent(), /Copied/);
    await page.locator('.overview-link').click();
    await page.locator('[data-copy="quick-copy"]').click();
    assert.equal(await page.evaluate(() => window.__copiedText), await page.locator('#quick-copy').inputValue());
  });
  await check('Denied clipboard shows exact selectable fallback; selection and focus return work', async () => {
    await navigate(page, 'before');
    await page.evaluate(() => Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText: async () => { throw new DOMException('Permission denied', 'NotAllowedError'); } } }));
    await page.locator('[data-copy="builder-brief"]').click();
    assert.equal(await page.locator('#copy-dialog').evaluate(element => element.open), true);
    assert.equal(await page.locator('#copy-fallback').inputValue(), await page.locator('#builder-brief').inputValue());
    await page.locator('#select-copy').click();
    assert.equal(await page.locator('#copy-fallback').evaluate(element => element.selectionEnd - element.selectionStart), (await page.locator('#builder-brief').inputValue()).length);
    await page.keyboard.press('Escape');
    await page.waitForFunction(() => document.activeElement.dataset.copy === 'builder-brief');
  });
  await check('Unavailable clipboard uses the same fallback for quick brief', async () => {
    await page.locator('.overview-link').click();
    await page.evaluate(() => Object.defineProperty(navigator, 'clipboard', { configurable: true, value: undefined }));
    await page.locator('[data-copy="quick-copy"]').click();
    assert.equal(await page.locator('#copy-dialog').evaluate(element => element.open), true);
    assert.equal(await page.locator('#copy-fallback').inputValue(), await page.locator('#quick-copy').inputValue());
    await page.keyboard.press('Escape');
  });
  await check('Checklist resets and never implies approval', async () => {
    await navigate(page, 'before');
    for (const checkBox of await page.locator('input[name="preparation"]').all()) await checkBox.check();
    assert.match(await page.locator('#checklist-status').textContent(), /5 of 5.*no permission granted/);
    await page.locator('#reset-checklist').click();
    assert.equal(await page.locator('input[name="preparation"]:checked').count(), 0);
    await page.locator('input[name="preparation"]').first().check();
    await page.reload();
    assert.equal(await page.locator('input[name="preparation"]:checked').count(), 0);
  });
  await check('Keyboard navigation and visible focus', async () => {
    await page.locator('.nav-link[href="#thinking"]').focus();
    await page.keyboard.press('Enter');
    await page.waitForFunction(() => !document.querySelector('#thinking').hidden);
    const summary = page.locator('#thinking details summary').first();
    await summary.focus();
    const before = await summary.evaluate(element => element.parentElement.open);
    await page.keyboard.press('Space');
    assert.notEqual(await summary.evaluate(element => element.parentElement.open), before);
    assert.equal(await summary.evaluate(element => getComputedStyle(element).outlineStyle), 'solid');
    assert.equal(await summary.evaluate(element => getComputedStyle(element).outlineWidth), '3px');
  });
  await check('Readable text and action colour contrasts', async () => {
    const colors = await page.evaluate(() => {
      const style = getComputedStyle(document.documentElement);
      return Object.fromEntries(['ink', 'sidebar', 'surface', 'surface-raised', 'text', 'muted', 'quiet', 'mint', 'magenta', 'amber'].map(key => [key, style.getPropertyValue('--' + key).trim()]));
    });
    let minimum = Infinity;
    for (const background of ['ink', 'sidebar', 'surface', 'surface-raised']) {
      for (const foreground of ['text', 'muted', 'quiet', 'mint', 'magenta', 'amber']) {
        const ratio = (Math.max(luminance(colors[foreground]), luminance(colors[background])) + .05) / (Math.min(luminance(colors[foreground]), luminance(colors[background])) + .05);
        minimum = Math.min(minimum, ratio);
        assert.ok(ratio >= 4.5, `${foreground} on ${background}: ${ratio}`);
      }
    }
    return `Minimum text ratio across the theme: ${minimum.toFixed(2)}:1`;
  });
  await check('Reduced motion disables transitions, animation and smooth scroll', async () => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    const style = await page.evaluate(() => ({ animation: getComputedStyle(document.querySelector('.panel:not([hidden])')).animationName, transition: getComputedStyle(document.querySelector('.button')).transitionDuration, scroll: getComputedStyle(document.documentElement).scrollBehavior }));
    assert.deepEqual(style, { animation: 'none', transition: '0s', scroll: 'auto' });
  });
  await check('Default motion is restrained', async () => {
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    const duration = await page.locator('.panel:visible').evaluate(element => parseFloat(getComputedStyle(element).animationDuration));
    assert.ok(duration > 0 && duration <= .25);
    await page.emulateMedia({ reducedMotion: 'reduce' });
  });
  for (const size of [{ width: 1366, height: 768 }, { width: 1024, height: 680 }, { width: 390, height: 844 }, { width: 320, height: 640 }]) {
    await check(`Responsive layout at ${size.width} × ${size.height}`, async () => {
      await page.setViewportSize(size);
      await page.locator('.overview-link').click();
      await noOverflow(page);
      for (const section of content.sections) { await navigate(page, section.id); await noOverflow(page); }
      const panel = await page.locator('.panel:visible').boundingBox();
      assert.ok(panel.width <= size.width);
      await page.locator('#open-search').click();
      const dialog = await page.locator('#search-dialog').boundingBox();
      assert.ok(dialog.width <= size.width && dialog.x >= 0);
      await page.keyboard.press('Escape');
      await page.evaluate(() => window.scrollTo({ top: 600, behavior: 'instant' }));
      const searchControl = await page.locator('#open-search').boundingBox();
      assert.ok(searchControl.y >= 0 && searchControl.y + searchControl.height < size.height, 'Search remains in the viewport while reading');
    });
  }
  await page.setViewportSize({ width: 390, height: 844 });
  await page.locator('.overview-link').click();
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
  await page.screenshot({ path: path.join(__dirname, 'narrow-overview.png'), fullPage: true });
  await navigate(page, 'vision');
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
  await page.screenshot({ path: path.join(__dirname, 'narrow-vision.png'), fullPage: true });
  await check('200% text enlargement at narrow width', async () => {
    await page.evaluate(() => { document.documentElement.style.fontSize = '200%'; });
    try {
      for (const section of content.sections) { await navigate(page, section.id); await noOverflow(page); }
    } finally {
      await page.evaluate(() => { document.documentElement.style.fontSize = ''; });
    }
  });
  await check('200% zoom-equivalent reflow (683 CSS pixels on a 1366px screen)', async () => {
    await page.setViewportSize({ width: 683, height: 384 });
    for (const section of content.sections) { await navigate(page, section.id); await noOverflow(page); }
    await page.screenshot({ path: path.join(__dirname, 'zoom-equivalent.png') });
    return 'CSS viewport reflow verified; not a manual browser-chrome zoom operation.';
  });
  await check('Without JavaScript the complete five parts and brief remain readable', async () => {
    const plainContext = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 1024, height: 768 } });
    const plain = await plainContext.newPage();
    await plain.goto(target);
    assert.equal(await plain.locator('.chapter:visible').count(), 5);
    assert.ok((await plain.locator('#builder-brief').inputValue()).includes('TASK:'));
    assert.equal(await plain.locator('noscript:visible').count(), 1);
    assert.equal(await plain.locator('#open-search:visible').count(), 0);
    await plainContext.close();
  });
  await check('No browser errors or attempted network requests', async () => {
    assert.deepEqual(errors, []);
    assert.deepEqual(network, []);
  });
  await browser.close();
  browser = null;
  const report = { browser: 'System Microsoft Edge, headless, isolated context', file: target, passed: checks.filter(c => c.passed).length, failed: failures.length, clipboard: 'API success and denied/unavailable paths exercised with controlled stubs; OS clipboard intentionally untouched.', checks, errors, network };
  fs.writeFileSync(path.join(__dirname, 'browser-checks.json'), JSON.stringify(report, null, 2) + '\n');
  console.log(JSON.stringify({ passed: report.passed, failed: report.failed, failures }, null, 2));
  process.exitCode = failures.length ? 1 : 0;
})().catch(async error => {
  console.error(error);
  if (browser) await browser.close();
  process.exitCode = 1;
});
