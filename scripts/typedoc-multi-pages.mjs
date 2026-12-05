import { readFile, writeFile } from 'node:fs/promises';
import { join, posix } from 'node:path';
import { parse, parseFragment, serialize, serializeOuter } from 'parse5';
import { ReflectionKind } from 'typedoc';
import { generateDocumentSearch } from './generate-document-search.mjs';

const escape = text => text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;');
const base = new URL('https://publication.invalid/api/');

function navigation(items) {
  return '<ul>' + items.map(({ text, path, children }) => {
    const label = escape(text);
    return '<li>' + (path ? `<a href="${escape(path)}">${label}</a>` : label)
      + (children?.length ? navigation(children) : '') + '</li>';
  }).join('') + '</ul>';
}

const moduleCategories = ['classes', 'styles', 'types', 'utilities'];

function navigationCategory(item) {
  const section = item.path.split('/')[0];
  if (section === 'classes') return 'classes';
  if (['interfaces', 'types', 'enums'].includes(section)) return 'types';
  if (/(?:styles?|theme|css)$/i.test(item.text)) return 'styles';
  return 'utilities';
}

function componentNavigation(component) {
  const entries = [];
  function collect(items) {
    for (const item of items) {
      // File modules with documented exports need no extra level in the component tree.
      if (!item.path || (item.path.startsWith('modules/') && item.children?.length)) {
        collect(item.children ?? []);
        continue;
      }
      entries.push(item);
    }
  }
  collect(component.children ?? []);
  return { ...component, children: groupModuleEntries(entries) };
}

function groupModuleEntries(entries) {
  return moduleCategories.map(text => ({
    text, children: entries.filter(item => navigationCategory(item) === text),
  })).filter(group => group.children.length);
}

function findContent(node) {
  if (node.attrs?.some(attr => attr.name === 'class' && attr.value.split(' ').includes('col-content'))) return node;
  for (const child of node.childNodes ?? []) {
    const content = findContent(child);
    if (content) return content;
  }
}

// The browser resolves asset URLs against the shell. Document links use the
// multi-pages router so that opening a link in a new tab works as well.
function rewriteUrls(node, page) {
  for (const attr of node.attrs ?? []) {
    if (!['href', 'src'].includes(attr.name) || /^(?:\/|[a-z][\w+.-]*:)/i.test(attr.value)) continue;
    // Viewers resolve src against the routed page's data-tp-source.
    if (attr.name === 'src' && /^tp-.*-viewer$/.test(node.tagName)) continue;
    if (attr.value.startsWith('#') && node.tagName !== 'a') continue;
    const url = new URL(attr.value, page);
    const path = posix.relative(base.pathname, url.pathname);
    if (node.tagName === 'a' && path.endsWith('.html') && !path.startsWith('../')) {
      attr.value = '#/' + (path === 'index.html' ? 'cover.html' : path) + url.hash;
    } else {
      attr.value = path + url.search + url.hash;
    }
  }
  for (const child of node.childNodes ?? []) rewriteUrls(child, page);
}

const children = node => node.childNodes.filter(child => child.tagName);
const hasClass = (node, name) => node.attrs?.some(attr => attr.name === 'class' && attr.value.split(' ').includes(name));
const idOf = node => node.attrs.find(attr => attr.name === 'id')?.value;

function kindIcon(kind, icon = kind) {
  return '<svg class="tsd-kind-icon" viewBox="0 0 24 24" role="img" aria-label="' +
    escape(ReflectionKind.singularString(kind)) + '"><use href="assets/icons.svg#icon-' +
    escape(String(icon)) + '"></use></svg>';
}

function formatPageTitle(content, kind) {
  if (![ReflectionKind.Class, ReflectionKind.Interface, ReflectionKind.Function, ReflectionKind.TypeAlias, ReflectionKind.Variable].includes(kind)) return;
  const header = children(content).find(node => hasClass(node, 'tsd-page-title'));
  const heading = header && children(header).find(node => node.tagName === 'h1');
  const first = heading?.childNodes[0];
  const prefix = ReflectionKind.singularString(kind) + ' ';
  if (!first?.value?.startsWith(prefix)) return;
  first.value = first.value.slice(prefix.length);
  const [icon] = parseFragment(kindIcon(kind)).childNodes;
  icon.parentNode = heading;
  heading.childNodes.unshift(icon);
}

function setHeading(node, level, id) {
  node.tagName = node.nodeName = 'h' + level;
  if (id && !idOf(node)) node.attrs.push({ name: 'id', value: id });
}

function modifierLabel(node) {
  if (node.tagName === 'code' && hasClass(node, 'tsd-tag')) {
    return node.childNodes[0]?.value?.trim().toLowerCase();
  }
}

function extractHeadingModifiers(node, flags) {
  node.childNodes = node.childNodes.filter(child => {
    const label = modifierLabel(child);
    if (label) {
      flags.add(label);
      return false;
    }
    if (child.childNodes) extractHeadingModifiers(child, flags);
    return true;
  });
}

function formatMemberBadges(node) {
  const label = modifierLabel(node);
  if (label) {
    node.tagName = node.nodeName = 'tp-badge';
    node.attrs = [{ name: 'variant', value: 'brand' }, { name: 'outlined', value: '' }];
    node.childNodes[0].value = label;
    if (label === 'optional' && node.parentNode.tagName === 'span') {
      const parent = node.parentNode;
      const name = children(parent).find(child => hasClass(child, 'tsd-kind-parameter'));
      if (name) {
        const siblings = parent.childNodes;
        siblings.splice(siblings.indexOf(node), 1);
        siblings.splice(siblings.indexOf(name) + 1, 0, { nodeName: '#text', value: ' ', parentNode: parent }, node);
      }
    }
    return;
  }
  if (/^h[1-6]$/.test(node.tagName)) {
    const member = hasClass(node.parentNode, 'tsd-member') ? node.parentNode : null;
    const flags = new Set();
    if (member && hasClass(member, 'tsd-is-protected')) flags.add('protected');
    extractHeadingModifiers(node, flags);
    if (member) {
      // TypeDoc puts a method's @internal tag on its signature description.
      const list = children(member).find(child => hasClass(child, 'tsd-signatures'));
      const signatures = list ? children(list) : [];
      if (signatures.length === 1) {
        const description = children(signatures[0]).find(child => hasClass(child, 'tsd-description'));
        if (description) description.childNodes = description.childNodes.filter(child => {
          if (modifierLabel(child) !== 'internal') return true;
          flags.add('internal');
          return false;
        });
      }
      if (hasClass(member, 'tsd-is-internal')) flags.add('internal');
      if (hasClass(member, 'tsd-is-inherited')) flags.add('inherited');
    }
    if (flags.size) {
      const badges = [...flags].map(flag => `<tp-badge outlined variant="brand">${escape(flag)}</tp-badge>`).join('');
      const row = parseFragment('<div class="tp-api-member-badges">' + badges + '</div>').childNodes[0];
      row.parentNode = node.parentNode;
      const siblings = node.parentNode.childNodes;
      siblings.splice(siblings.indexOf(node) + 1, 0, row);
    }
  }
  for (const child of children(node)) formatMemberBadges(child);
}

// TypeDoc emits the return type inside its heading, but puts parameter lists
// and block tag values after their headings.
function formatSignatureDescriptions(node) {
  for (const child of children(node)) formatSignatureDescriptions(child);
  if (!hasClass(node, 'tsd-description')) return;

  const blocks = children(node);
  const output = [];
  let entries = '';
  function flush() {
    if (entries) output.push('<dl>' + entries + '</dl>');
    entries = '';
  }
  function addBlock(block) {
    const [term, ...values] = children(block);
    term.nodeName = term.tagName = 'dt';
    entries += serializeOuter(term) + '<dd>' + values.map(serializeOuter).join('') + '</dd>';
  }
  for (let i = 0; i < blocks.length; i++) {
    const block = blocks[i];
    if (hasClass(block, 'tsd-returns-title')) {
      const [label, ...type] = block.childNodes;
      let value = type.map(serializeOuter).join('');
      while (i + 1 < blocks.length && !hasClass(blocks[i + 1], 'tsd-comment') && !hasClass(blocks[i + 1], 'tsd-sources')) {
        value += serializeOuter(blocks[++i]);
      }
      entries += '<dt>' + serializeOuter(label).trim() + '</dt><dd>' + value + '</dd>';
    } else if (children(block)[0]?.tagName === 'h4' && (hasClass(block, 'tsd-parameters') || hasClass(block, 'tsd-panel'))) {
      addBlock(block);
    } else if (hasClass(block, 'tsd-comment') && children(block).length &&
      children(block).every(tag => tag.attrs.some(attr => attr.name === 'class' && /\btsd-tag-/.test(attr.value)) && children(tag)[0]?.tagName === 'h4')) {
      for (const tag of children(block)) addBlock(tag);
    } else {
      flush();
      output.push(serializeOuter(block));
    }
  }
  flush();
  node.childNodes = parseFragment(output.join('')).childNodes;
  for (const child of node.childNodes) child.parentNode = node;
}

// An implicit DOM constructor has no declaration in the component source.
function linkDomConstructorSource(node, source) {
  if (hasClass(node, 'tsd-sources')) {
    for (const list of children(node).filter(child => child.tagName === 'ul')) {
      for (const item of children(list)) {
        const text = serialize(item);
        if (!/^Defined in .*\btypescript\/lib\/lib\.dom\.d\.ts:\d+$/.test(text)) continue;
        const label = escape(source.fileName) + ':' + source.line;
        const reference = source.url ? '<a href="' + escape(source.url) + '">' + label + '</a>' : label;
        item.childNodes = parseFragment('Class declared in ' + reference).childNodes;
        for (const child of item.childNodes) child.parentNode = item;
      }
    }
    return;
  }
  for (const child of children(node)) linkDomConstructorSource(child, source);
}

function reflectionSections(content, classSource) {
  const overview = [];
  const members = [];
  let title = '';
  let index = '';
  let hierarchy = '';
  let intro = '';
  for (const node of children(content)) {
    if (hasClass(node, 'tsd-page-title')) {
      title = serializeOuter(node);
    } else if (hasClass(node, 'tsd-member-group')) {
      const summary = children(node).find(child => child.tagName === 'summary');
      const heading = summary && children(summary).find(child => child.tagName === 'h2');
      if (!heading) throw new Error('Missing TypeDoc member group heading');
      // Keep the original fragment on the title. The accordion supplies the button.
      heading.childNodes = heading.childNodes.filter(child => !hasClass(child, 'tsd-anchor-icon'));
      const group = serialize(heading);
      if (group === 'Constructors' && classSource) linkDomConstructorSource(node, classSource);
      if (['Constructors', 'Accessors', 'Methods'].includes(group)) formatSignatureDescriptions(node);
      members.push('<dt>' + serializeOuter(heading) + '</dt><dd>' +
        children(node).filter(child => child !== summary).map(serializeOuter).join('') + '</dd>');
    } else if (hasClass(node, 'tsd-hierarchy')) {
      const heading = children(node).find(child => child.tagName === 'h4');
      if (heading) setHeading(heading, 3, 'hierarchy');
      hierarchy = serializeOuter(node);
    } else if (hasClass(node, 'tsd-index-group')) {
      const panel = children(node)[0];
      const details = children(panel).find(child => child.tagName === 'details');
      const body = details ? children(details).filter(child => child.tagName !== 'summary') : children(panel);
      index = '<dt><h2 id="index">Index</h2></dt><dd><section class="tsd-index-panel">' +
        body.map(serializeOuter).join('') + '</section></dd>';
    } else {
      if (hasClass(node, 'tsd-comment')) {
        const description = children(node).find(child => hasClass(child, 'tsd-typography') &&
          !children(child).some(item => item.attrs?.some(attr => attr.value.includes('tsd-tag-'))));
        if (description) {
          intro = '<div class="tsd-typography">' + serialize(description) + '</div>';
          node.childNodes = node.childNodes.filter(child => child !== description);
        }
        for (const block of children(node).flatMap(children)) {
          if (!hasClass(block, 'tsd-tag-example')) continue;
          const heading = children(block).find(child => child.tagName === 'h4');
          if (heading) setHeading(heading, 3);
        }
      }
      overview.push(serializeOuter(node));
    }
  }
  const initiallyOpen = index ? ` open-indexes="${members.length + 1}"` : members.length ? '' : ' open-indexes="0"';
  return title + '<tp-accordion data-document-sections' + initiallyOpen + '><dl><dt><h2 id="overview">Overview</h2></dt><dd>' +
    intro + hierarchy + overview.join('') + '</dd>' + members.join('') + index + '</dl></tp-accordion>';
}

// TypeDoc writes a separate module page for every source file. Collect its
// rendered summaries before replacing the component landing pages.
async function readModulePages(directory, pages) {
  const summaries = new Map();
  const utilityPages = new Map();
  for (const { url } of pages) {
    if (!url.startsWith('modules/')) continue;
    const content = findContent(parse(await readFile(join(directory, url), 'utf8')));
    rewriteUrls(content, new URL(url, base));
    const entriesForModule = [];
    for (const group of children(content).filter(node => hasClass(node, 'tsd-member-group'))) {
      const list = children(group).find(node => hasClass(node, 'tsd-member-summaries'));
      if (!list) continue;
      const entries = children(list);
      for (let i = 0; i < entries.length; i++) {
        const term = entries[i];
        if (term.tagName !== 'dt') continue;
        const parts = children(term).flatMap(children);
        // For a re-export the last link names the target and the first span names the alias.
        const link = parts.filter(node => node.tagName === 'a' && !hasClass(node, 'tsd-anchor-icon')).at(-1);
        const href = link?.attrs.find(attr => attr.name === 'href')?.value;
        if (url.startsWith('modules/utilities_') && href?.startsWith('#/')) {
          const label = parts.find(node => node.tagName === 'span') ?? link;
          const svg = parts.find(node => node.tagName === 'svg');
          const sprite = svg && children(svg)[0]?.attrs.find(attr => attr.name === 'href')?.value;
          const kind = Number(sprite?.split('#icon-')[1]);
          entriesForModule.push({ text: label.childNodes.map(child => child.value ?? '').join(''),
            path: href.slice(2), kind, id: idOf(term) });
        }
        const description = entries[i + 1];
        if (href && description?.tagName === 'dd' && children(description).length) {
          summaries.set(href, serialize(description));
        }
      }
    }
    if (url.startsWith('modules/utilities_')) utilityPages.set(url, { children: groupModuleEntries(entriesForModule) });
  }
  return { summaries, utilityPages };
}

function moduleSections(content, module, summaries) {
  const header = children(content).find(node => hasClass(node, 'tsd-page-title'));
  const overview = children(content).filter(node => node !== header && !hasClass(node, 'tsd-member-group'));
  const sections = [];
  const index = [];
  const ids = new Set(['overview', 'index', ...moduleCategories]);
  for (const group of module.children) {
    const label = group.text[0].toUpperCase() + group.text.slice(1);
    const members = [];
    const links = [];
    for (const item of group.children) {
      const href = '#/' + item.path;
      const stem = item.id ?? item.text.toLowerCase();
      let id = stem;
      for (let suffix = 1; ids.has(id); suffix++) id = stem + '-' + suffix;
      ids.add(id);
      members.push('<h3 id="' + escape(id) + '"><a href="' + escape(href) + '">' +
        escape(item.text) + '</a></h3>' + (summaries.get(href) ?? ''));
      const icon = kindIcon(item.kind, item.icon);
      links.push('<li><a class="tsd-index-link" href="' + escape(href) + '">' + icon +
        '<span>' + escape(item.text) + '</span></a></li>');
    }
    sections.push('<dt><h2 id="' + group.text + '">' + label + '</h2></dt><dd>' + members.join('') + '</dd>');
    index.push('<h3>' + label + '</h3><ul class="tsd-index-list">' + links.join('') + '</ul>');
  }
  return serializeOuter(header) + '<tp-accordion data-document-sections open-indexes="' + (sections.length + 1) +
    '"><dl><dt><h2 id="overview">Overview</h2></dt><dd>' + overview.map(serializeOuter).join('') +
    '</dd>' + sections.join('') + '<dt><h2 id="index">Index</h2></dt><dd><section class="tsd-index-panel">' + index.join('') + '</section></dd></dl></tp-accordion>';
}

export async function publishMultiPages(directory, pages, tree, title) {
  const components = (tree.find(item => item.text === 'components')?.children ?? []).map(componentNavigation);
  const componentPages = new Map(components.filter(item => item.path && item.children.length).map(item => [item.path, item]));
  const { summaries, utilityPages } = await readModulePages(directory, pages);
  function utilityNavigation(item) {
    const module = utilityPages.get(item.path);
    if (module) return { ...item, children: module.children.map(group => ({
      ...group, children: group.children.map(utilityNavigation),
    })) };
    return item.children ? { ...item, children: item.children.map(utilityNavigation) } : item;
  }
  for (const { url, model } of pages) {
    const path = join(directory, url);
    const content = findContent(parse(await readFile(path, 'utf8')));
    if (!content) throw new Error('Missing TypeDoc content in ' + url);
    rewriteUrls(content, new URL(url, base));
    formatMemberBadges(content);
    formatPageTitle(content, model.kind);
    const name = url === 'index.html' ? 'cover.html' : url;
    const direct = posix.relative(posix.dirname(name), 'index.html') + '#/' + name;
    // Scripts in a fetched HTML fragment are inert. Direct visits to historical
    // URLs, including member anchors, enter the same document at its routed URL.
    const redirect = `<script>location.replace(${JSON.stringify(direct)} + location.hash)</script>`;
    const module = componentPages.get(url) ?? utilityPages.get(url);
    let body;
    if (module) body = moduleSections(content, module, summaries);
    else if (/^(classes|interfaces|functions|variables|types|enums)\//.test(url)) {
      if (url.startsWith('functions/')) formatSignatureDescriptions(content);
      body = reflectionSections(content, model.sources?.[0]);
    } else body = serialize(content);
    await writeFile(join(directory, name), redirect + '<article class="tp-api-page"><tp-toc position="end" expand-all></tp-toc>' + body + '</article>');
  }
  const sidebar = navigation([
    { text: title, path: 'cover.html' },
    { text: 'Hierarchy', path: 'hierarchy.html' },
    { text: 'Modules', path: 'modules.html', children: tree.map(item =>
      item.text === 'components' && item.children ? { ...item, children: components }
        : item.text === 'utilities' ? utilityNavigation(item) : item) },
  ]);
  await writeFile(join(directory, 'sidebar.html'), sidebar);
  await generateDocumentSearch(directory);
  await writeFile(join(directory, 'index.html'), `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escape(title)}</title>
<link rel="stylesheet" href="assets/style.css"><link rel="stylesheet" href="assets/custom.css">
<script defer src="assets/custom.js"></script></head><body>
<tp-markup-multi-pages repository="./" menu data-tp-sidebar-keep-initial-level label="${escape(title)}" logo="logo-tp" logo-href="https://tp-web-lab.github.io/tp-docs/" git="https://github.com/tp-web-lab/tp-components"></tp-markup-multi-pages>
</body></html>\n`);
}
