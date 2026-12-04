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
  document.documentElement.setAttribute('data-tp-preserve-document-styles', '');

  const root = new URL('../../', document.currentScript.src);
  const productionLoader = new URL('tp-loader.js', root).href;
  const developmentLoader = new URL('src/tp-loader.ts', root).href;

  import(developmentLoader)
    .catch(() => import(productionLoader));
}

function tpTypeDocAddToolbarControls() {
  const search = document.getElementById('tsd-search-trigger');
  if (!search) return;

  const guide = document.createElement('a');
  guide.className = 'tp-typedoc-home';
  guide.href = 'https://tp-web-lab.github.io/tp-docs/';
  guide.target = '_blank';
  guide.rel = 'noopener noreferrer';
  guide.setAttribute('aria-label', 'TP documentation home');
  const logo = document.createElement('tp-icon');
  logo.setAttribute('name', 'logo-tp');
  logo.setAttribute('title', 'TP documentation home');
  logo.setAttribute('size', '2em');
  logo.setAttribute('aria-hidden', 'true');
  guide.append(logo);

  const source = document.createElement('tp-source');
  source.setAttribute('url', 'https://github.com/tp-web-lab/tp-components');
  const color = document.createElement('tp-color');
  const theme = document.createElement('tp-theme');
  const fullscreen = document.createElement('tp-fullscreen');
  for (const control of [color, theme, fullscreen]) control.setAttribute('anchor', 'html');

  // Share the TypeDoc theme preference with its Settings selector.
  const settings = document.getElementById('tsd-theme');
  if (settings) {
    const syncTheme = () => theme.setAttribute('mode', settings.value === 'os' ? 'auto' : settings.value);
    syncTheme();
    settings.addEventListener('change', syncTheme);
    theme.addEventListener('tp-theme-change', event => {
      const mode = event.detail.mode === 'auto' ? 'os' : event.detail.mode;
      if (settings.value === mode) return;
      settings.value = mode;
      settings.dispatchEvent(new Event('change'));
    });
  }

  search.after(guide, source, color, theme, fullscreen);
}

function tpTypeDocMoveSearchToToolbar() {
  const trigger = document.getElementById('tsd-search-trigger');
  const dialog = document.getElementById('tsd-search');
  const field = document.getElementById('tsd-search-input');
  const results = document.getElementById('tsd-search-results');
  const status = document.getElementById('tsd-search-status');
  if (!trigger || !dialog || !field || !results || !status) return;

  const search = document.createElement('div');
  search.className = 'tp-typedoc-search';
  search.setAttribute('role', 'search');
  const toggle = document.createElement('tp-icon-button');
  const label = trigger.getAttribute('aria-label') || 'Search';
  toggle.setAttribute('name', 'search');
  toggle.setAttribute('label', label);
  field.setAttribute('aria-label', label);
  field.hidden = true;

  // Move the existing nodes to retain TypeDoc's index, result links and keyboard navigation.
  const list = document.createElement('div');
  list.className = 'tp-typedoc-search-list';
  list.append(results, status);
  search.append(toggle, field, list);
  trigger.replaceWith(search);
  dialog.remove();

  function openSearch() {
    field.hidden = false;
    field.setAttribute('aria-expanded', 'true');
    field.focus();
    field.select();
  }

  function closeSearch() {
    field.hidden = true;
    field.setAttribute('aria-expanded', 'false');
  }

  toggle.addEventListener('click', () => field.hidden ? openSearch() : closeSearch());
  search.addEventListener('focusout', event => {
    if (!search.contains(event.relatedTarget)) closeSearch();
  });
  document.addEventListener('pointerdown', event => {
    if (!search.contains(event.target)) closeSearch();
  });
  document.addEventListener('keydown', event => {
    if (event.isComposing || event.altKey || event.shiftKey) return;
    if (event.key === 'Escape' && !field.hidden) {
      closeSearch();
      toggle.focus();
    } else {
      const editing = event.target.isContentEditable || event.target.closest?.('input, textarea, select');
      const shortcut = (event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k';
      if (!shortcut && (editing || event.key !== '/' || event.ctrlKey || event.metaKey)) return;
      openSearch();
    }
    // The original TypeDoc shortcut would reopen its modal dialog.
    event.preventDefault();
    event.stopPropagation();
  }, true);
}

function tpTypeDocEnhanceHtmlExamples() {
  const examples = document.querySelectorAll('.tsd-tag-example > pre > code');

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

tpTypeDocLoadComponents();

function tpTypeDocEnhancePage() {
  tpTypeDocAddToolbarControls();
  tpTypeDocMoveSearchToToolbar();
  tpTypeDocEnhanceHtmlExamples();
  customElements.whenDefined('tp-copy-code').then(() => {
    for (const button of document.querySelectorAll('pre > code + button')) {
      // TypeDoc uses <br> between lines, while tp-copy-code reads textContent.
      for (const br of button.previousElementSibling.querySelectorAll('br')) {
        br.replaceWith('\n');
      }
      button.remove();
    }
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', tpTypeDocEnhancePage, { once: true });
} else {
  tpTypeDocEnhancePage();
}
