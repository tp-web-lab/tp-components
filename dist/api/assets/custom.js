/**
 * Enhances generated TypeDoc HTML examples with live component previews and loads the component
 * runtime.
 *
 * Browser script configured as customJs in typedoc.json. Generate the API pages, serve the
 * documentation and open a class page containing an HTML example.
 *
 * @example
 * pnpm docs:api
 * # Start the documentation server and open /api/ in a browser.
 * pnpm dev
 */

function tpTypeDocLoadComponents() {
  const root = new URL('../../', document.currentScript.src);
  const loader = new URL('tp-loader.js', root);
  const version = new URL(document.currentScript.src).searchParams.get('tpv');
  if (version) loader.searchParams.set('tpv', version);
  const productionLoader = loader.href;
  const developmentLoader = new URL('src/tp-loader.ts', root).href;

  // The language examples also load this module in their preview iframe.
  function loadModule(src, fallback) {
    const script = document.createElement('script');
    script.type = 'module';
    script.src = src;
    if (fallback) script.onerror = () => {
      script.remove();
      loadModule(fallback);
    };
    document.head.append(script);
  }
  loadModule(developmentLoader, productionLoader);
}

function tpTypeDocEnhanceHtmlExamples(page) {
  const examples = page.querySelectorAll('.tsd-tag-example > pre > code');

  for (const code of examples) {
    const pre = code.parentElement;
    if (pre === null) continue;

    // TypeDoc emits code line breaks as <br> elements. Preserve them in the viewer.
    const sourceNode = code.cloneNode(true);
    for (const lineBreak of sourceNode.querySelectorAll('br')) {
      lineBreak.replaceWith(document.createTextNode('\n'));
    }
    const source = sourceNode.textContent?.trim();
    if (source === undefined || source === '') continue;
    const htmlSource = source.replace(/^(?:\s*\/\/[^\n]*\n)+/, '').trim();
    if (!htmlSource.startsWith('<')) continue;

    const viewer = document.createElement('tp-html-viewer');
    const script = document.createElement('script');
    viewer.setAttribute('lite', '');
    viewer.setAttribute('preserve-source', '');
    script.type = 'tp/html';
    script.textContent = htmlSource;
    viewer.append(script);
    pre.replaceWith(viewer);
  }
}

if (location.hash && !location.hash.startsWith('#/')) {
  history.replaceState(history.state, '', '#/cover.html' + location.hash);
}
const api = document.querySelector('tp-markup-multi-pages');
api.addEventListener('tp-markup-multi-pages-page-list-change', () => {
  const toolbar = api.querySelector('tp-toolbar');
  const search = toolbar.querySelector('[data-action="search"]');
  const title = toolbar.querySelector('.tp-markup-multi-pages-toolbar-label');
  const cover = document.createElement('a');
  cover.href = '#/cover.html';
  cover.textContent = title.textContent;
  title.replaceChildren(cover);
  const trigger = document.createElement('tp-icon-button');
  trigger.id = 'tp-api-visibility-trigger';
  trigger.setAttribute('library', 'tp');
  trigger.setAttribute('name', 'eye-outline');
  trigger.setAttribute('label', 'Member Visibility');
  const dropdown = document.createElement('tp-dropdown');
  dropdown.setAttribute('anchor', '#' + trigger.id);
  dropdown.setAttribute('outside-click', '');
  const choices = document.createElement('tp-checkbox-list');
  choices.setAttribute('aria-label', 'Member Visibility');
  const list = document.createElement('ul');
  const kinds = ['protected', 'inherited'];
  const content = api.querySelector('[data-role="content"]');
  const syncTocVisibility = () => {
    for (const member of content.querySelectorAll('.tp-api-page :is(.tsd-is-protected, .tsd-is-inherited)')) {
      const excluded = kinds.some(kind => member.classList.contains('tsd-is-' + kind) &&
        api.classList.contains('tp-api-hide-' + kind));
      member.toggleAttribute('data-tp-toc-exclude', excluded);
    }
  };
  for (const kind of kinds) {
    let visible = kind === 'inherited';
    try {
      const stored = localStorage.getItem('filter-' + kind);
      if (stored !== null) visible = stored === 'true';
    } catch { /* Storage is optional. */ }
    const item = document.createElement('li');
    item.textContent = kind[0].toUpperCase() + kind.slice(1);
    item.toggleAttribute('checked', visible);
    list.append(item);
    api.classList.toggle('tp-api-hide-' + kind, !visible);
  }
  choices.append(list);
  choices.addEventListener('tp-checkbox-list-change', event => {
    const selected = event.detail.value.split(',');
    for (const [index, kind] of kinds.entries()) {
      const visible = selected.includes(String(index + 1));
      api.classList.toggle('tp-api-hide-' + kind, !visible);
      try { localStorage.setItem('filter-' + kind, String(visible)); } catch { /* Session only. */ }
    }
    syncTocVisibility();
  });
  dropdown.append(choices);
  trigger.onclick = async () => {
    await customElements.whenDefined('tp-dropdown');
    dropdown.toggle();
  };
  search.after(trigger, dropdown);

  const enhance = () => {
    const page = content.querySelector('.tp-api-page');
    if (!page) return;
    syncTocVisibility();
    tpTypeDocEnhanceHtmlExamples(page);
    for (const button of page.querySelectorAll('pre > code + button')) {
      for (const br of button.previousElementSibling.querySelectorAll('br')) br.replaceWith('\n');
      button.remove();
    }
  };
  new MutationObserver(enhance).observe(content, { childList: true });
  enhance();
}, { once: true });
api.addEventListener('tp-theme-change', event => {
  document.documentElement.dataset.theme = event.detail.theme;
});
tpTypeDocLoadComponents();
