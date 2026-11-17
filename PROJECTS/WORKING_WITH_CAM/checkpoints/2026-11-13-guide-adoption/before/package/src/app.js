(() => {
  'use strict';
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const contentMap = JSON.parse($('#content-map').textContent);
  const panels = $$('.panel');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const dialogs = $$('dialog');
  const searchDialog = $('#search-dialog');
  const sourceDialog = $('#sources-dialog');
  const copyDialog = $('#copy-dialog');
  const searchInput = $('#guide-search');
  const searchResults = $('#search-results');
  let activeId = 'brief';
  let toastTimer;
  let pendingSearchTarget = null;
  let sourceFocus = null;
  const navigation = $('.sidebar nav');
  const updateStickyHeight = () => document.documentElement.style.setProperty('--sticky-nav', $('.sidebar').offsetHeight + 'px');
  new ResizeObserver(updateStickyHeight).observe($('.sidebar'));
  updateStickyHeight();

  // All substantive content exists in HTML before enhancement; no fetch or storage.
  function route(focus = false) {
    let requested;
    try { requested = decodeURIComponent(location.hash.slice(1)); } catch { requested = ''; }
    activeId = panels.some(panel => panel.id === requested) ? requested : 'brief';
    for (const panel of panels) panel.hidden = panel.id !== activeId;
    for (const link of $$('.nav-link, .overview-link')) {
      if (link.hash === '#' + activeId) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    }
    if (window.innerWidth <= 900) {
      if (activeId === 'brief') navigation.scrollLeft = 0;
      else {
        const current = $('.nav-link[aria-current="page"]');
        const currentBox = current.getBoundingClientRect();
        const navBox = navigation.getBoundingClientRect();
        if (currentBox.left < navBox.left || currentBox.right > navBox.right) navigation.scrollLeft += currentBox.left - navBox.left - 10;
      }
    }
    document.title = `${activeId === 'brief' ? 'The Builder’s Menu' : contentMap[activeId].title} — Working with Cam`;
    if (focus) {
      const title = $('#' + activeId + '-title');
      title.focus({ preventScroll: true });
      const mainTop = $('#main').getBoundingClientRect().top + window.scrollY;
      const stickyHeight = $('.topbar').offsetHeight + (window.innerWidth <= 900 ? $('.sidebar').offsetHeight : 0);
      window.scrollTo({ top: Math.max(0, mainTop - stickyHeight), behavior: 'instant' });
    }
    if (pendingSearchTarget) {
      const targetId = pendingSearchTarget;
      pendingSearchTarget = null;
      revealResult(targetId);
    }
  }

  window.addEventListener('hashchange', () => route(true));
  document.addEventListener('click', event => {
    const link = event.target.closest('a[href^="#"]');
    if (link?.hash === '#main') {
      event.preventDefault();
      $('#main').focus();
      return;
    }
    if (!link || !panels.some(panel => '#' + panel.id === link.hash)) return;
    if (link.hash === '#' + activeId) {
      event.preventDefault();
      route(true);
    }
  });

  function openDialog(dialog) {
    sourceFocus = document.activeElement;
    dialog.showModal();
  }
  for (const dialog of dialogs) {
    $('[data-close]', dialog).addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', event => {
      if (event.target !== dialog) return;
      const rect = dialog.getBoundingClientRect();
      if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
    });
    dialog.addEventListener('close', () => {
      if (sourceFocus?.isConnected && !sourceFocus.closest('[hidden]')) sourceFocus.focus({ preventScroll: true });
    });
  }

  function showToast(message) {
    clearTimeout(toastTimer);
    $('#toast').textContent = message;
    $('#toast').classList.add('visible');
    toastTimer = setTimeout(() => $('#toast').classList.remove('visible'), 3200);
  }

  function openSources(ids = null, context = '') {
    for (const note of $$('.source-note')) note.hidden = !!ids && !ids.includes(note.id.replace('source-', ''));
    $('#source-filter-label').textContent = context ? `Showing sources for: ${context}` : 'All sources · checked for this review edition';
    $('#all-sources').hidden = !ids;
    if (!sourceDialog.open) openDialog(sourceDialog);
    sourceDialog.scrollTop = 0;
  }
  $('#open-sources').addEventListener('click', () => openSources());
  $('#all-sources').addEventListener('click', () => openSources());
  $$('[data-source]').forEach(button => button.addEventListener('click', () => openSources([button.dataset.source], button.textContent)));
  $$('[data-sources]').forEach(button => button.addEventListener('click', () => {
    const section = contentMap[button.dataset.sources];
    openSources(section.sources, section.title);
  }));

  $$('[data-expand]').forEach(button => {
    const details = $$('details', $('#' + button.dataset.expand));
    const updateLabel = () => button.textContent = details.every(item => item.open) ? 'Collapse all detail' : 'Expand all detail';
    button.addEventListener('click', () => {
      const open = !details.every(item => item.open);
      details.forEach(item => { item.open = open; });
      updateLabel();
    });
    details.forEach(item => item.addEventListener('toggle', updateLabel));
    updateLabel();
  });

  $$('[data-copy]').forEach(button => button.addEventListener('click', async () => {
    const value = $('#' + button.dataset.copy).value;
    button.disabled = true;
    try {
      if (!navigator.clipboard?.writeText) throw new Error('Clipboard unavailable');
      await navigator.clipboard.writeText(value);
      showToast('Copied. Ready to paste.');
    } catch {
      $('#copy-fallback').value = value;
      openDialog(copyDialog);
      $('#copy-fallback').focus();
      $('#copy-fallback').select();
    } finally {
      button.disabled = false;
    }
  }));
  $('#select-copy').addEventListener('click', () => {
    $('#copy-fallback').focus();
    $('#copy-fallback').select();
  });

  const checks = $$('input[name="preparation"]');
  const updateChecks = () => {
    const checked = checks.filter(item => item.checked).length;
    $('#checklist-status').textContent = `${checked} of ${checks.length} preparation items checked · no permission granted`;
  };
  const resetChecks = () => { checks.forEach(item => { item.checked = false; }); updateChecks(); };
  checks.forEach(item => item.addEventListener('change', updateChecks));
  $('#reset-checklist').addEventListener('click', resetChecks);
  window.addEventListener('pageshow', resetChecks);

  // Leaf blocks avoid repetitive hits from their parent disclosure containers.
  const index = [];
  for (const panel of $$('.chapter')) {
    index.push({ section: panel.id, id: panel.id + '-title', title: contentMap[panel.id].title, text: $('.lede', panel).textContent });
    for (const node of $$('[data-search-unit]', panel).filter(node => !node.querySelector('[data-search-unit]'))) {
      const title = $('h3, h4', node)?.textContent || node.closest('details')?.querySelector('summary .disclosure-title')?.textContent || contentMap[panel.id].title;
      const copy = node.cloneNode(true);
      $$('[data-ui-only], button, .source-links', copy).forEach(element => element.remove());
      const text = copy.textContent.replace(/\s+/g, ' ').trim();
      index.push({ section: panel.id, id: node.id, title, text });
    }
  }
  function appendHighlight(node, text, query) {
    const at = text.toLocaleLowerCase().indexOf(query.toLocaleLowerCase());
    if (at < 0) { node.textContent = text; return; }
    node.append(document.createTextNode(text.slice(0, at)));
    const mark = document.createElement('mark');
    mark.textContent = text.slice(at, at + query.length);
    node.append(mark, document.createTextNode(text.slice(at + query.length)));
  }
  function renderSearch() {
    const query = searchInput.value.trim();
    searchResults.replaceChildren();
    if (!query) {
      $('#search-status').textContent = 'Search the complete guide, including folded details.';
      const hint = document.createElement('p');
      hint.className = 'empty-search';
      hint.textContent = 'Find a principle, a project, an approval boundary or a useful example.';
      searchResults.append(hint);
      return;
    }
    const words = query.toLocaleLowerCase().split(/\s+/);
    const results = index.filter(item => words.every(word => (item.title + ' ' + item.text).toLocaleLowerCase().includes(word)));
    $('#search-status').textContent = `${results.length} ${results.length === 1 ? 'result' : 'results'} for “${query}”`;
    if (!results.length) {
      const empty = document.createElement('p');
      empty.className = 'empty-search';
      empty.textContent = 'No matches. Try a shorter phrase, another word, or clear the search.';
      searchResults.append(empty);
      return;
    }
    for (const result of results) {
      const link = document.createElement('a');
      link.href = '#' + result.section;
      link.className = 'search-result';
      const part = document.createElement('span');
      part.className = 'label';
      part.textContent = contentMap[result.section].title;
      const title = document.createElement('strong');
      appendHighlight(title, result.title, query);
      const snippet = document.createElement('p');
      const matchAt = result.text.toLocaleLowerCase().indexOf(words[0]);
      const start = Math.max(0, matchAt - 60);
      const excerpt = (start ? '…' : '') + result.text.slice(start, start + 190) + (start + 190 < result.text.length ? '…' : '');
      appendHighlight(snippet, excerpt, query);
      link.append(part, title, snippet);
      link.addEventListener('click', event => {
        event.preventDefault();
        sourceFocus = null;
        searchDialog.close();
        if (activeId === result.section) revealResult(result.id);
        else { pendingSearchTarget = result.id; location.hash = result.section; }
      });
      searchResults.append(link);
    }
  }
  function revealResult(id) {
    const target = document.getElementById(id);
    if (!target) return;
    let parent = target.parentElement;
    while (parent) { if (parent.tagName === 'DETAILS') parent.open = true; parent = parent.parentElement; }
    if (target.tagName === 'DETAILS') target.open = true;
    $$('.search-focus').forEach(node => node.classList.remove('search-focus'));
    target.tabIndex = -1;
    target.classList.add('search-focus');
    requestAnimationFrame(() => {
      target.focus({ preventScroll: true });
      target.scrollIntoView({ block: 'start', behavior: reduced.matches ? 'instant' : 'smooth' });
    });
  }
  function openSearch() {
    openDialog(searchDialog);
    renderSearch();
    searchInput.focus();
  }
  $('#open-search').addEventListener('click', openSearch);
  searchInput.addEventListener('input', renderSearch);
  searchInput.addEventListener('keydown', event => {
    if (event.key === 'Enter') { const first = $('.search-result'); if (first) { event.preventDefault(); first.click(); } }
    if (event.key === 'Escape') { event.preventDefault(); searchDialog.close(); }
  });
  $('#clear-search').addEventListener('click', () => { searchInput.value = ''; renderSearch(); searchInput.focus(); });
  document.addEventListener('keydown', event => {
    const editable = event.target.closest('input, textarea, [contenteditable="true"]');
    if (event.key === '/' && !event.ctrlKey && !event.metaKey && !event.altKey && !editable && !dialogs.some(dialog => dialog.open)) {
      event.preventDefault(); openSearch();
    }
  });
  route();
  document.body.classList.add('enhanced');
})();
