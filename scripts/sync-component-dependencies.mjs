/** @module scripts/sync-component-dependencies */

/**
 * Synchronizes internal dependencies and external credits across component sources, JSON
 * manifests and documentation.
 *
 * Run from the tp-components package root with workspace dependencies installed. Use --check for
 * validation only, or --component NAME to restrict processing.
 *
 * @example
 * node scripts/sync-component-dependencies.mjs
 *
 * @example
 * node scripts/sync-component-dependencies.mjs --check --component button
 */

import { existsSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join, relative, resolve, sep } from 'node:path';
import ts from 'typescript';

const root = resolve(import.meta.dirname, '..');
const componentsRoot = join(root, 'src/components');
const docsRoot = join(root, 'public/docs/components');
const checkOnly = process.argv.includes('--check');
const componentIndex = process.argv.indexOf('--component');
const selected = componentIndex < 0 ? null : process.argv[componentIndex + 1]?.replace(/^tp-/, '');
if (componentIndex >= 0 && (!selected || !existsSync(join(componentsRoot, selected, `${selected}.ts`)))) {
  throw new Error('Provide a valid component after --component (NAME or tp-NAME).');
}
const outdated = [];
let updated = 0;

/** Writes changed generated blocks only, or reports drift without modifying files. */
function synchronize(path, next) {
  if (readFileSync(path, 'utf8') === next) return;
  if (checkOnly) outdated.push(relative(root, path));
  else { writeFileSync(path, next); updated += 1; }
}
const sourceStart = '// tp-docgen:dependencies:start';
const sourceEnd = '// tp-docgen:dependencies:end';
const docsStart = '<!-- tp-docgen:dependencies:start -->';
const docsEnd = '<!-- tp-docgen:dependencies:end -->';
const sourceBlockExpression = new RegExp(`${sourceStart.replaceAll('/', '\\/')}[\\s\\S]*?${sourceEnd.replaceAll('/', '\\/')}\\n?`);

const credits = {
  'runtime:plunit': ['PlUnit', 'https://www.swi-prolog.org/pldoc/package/plunit', 'Native SWI-Prolog test suites and assertions.'],
  'runtime:srfi64': ['SRFI-64', 'https://srfi.schemers.org/srfi-64/srfi-64.html', 'Scheme test-suite reference implementation, loaded on demand.'],
  'runtime:alcotest': ['Alcotest', 'https://github.com/mirage/alcotest', 'Typed OCaml tests, compiled for the browser and loaded on demand.'],
  'runtime:prolog-tracer': ['SWI-Prolog', 'https://www.swi-prolog.org/', 'Native debugger interception through the pinned swipl-wasm runtime.'],
  'runtime:ocaml-tracer': ['Js_of_ocaml', 'https://ocsigen.org/js_of_ocaml/', 'OCaml compilation and execution with observation hooks.'],
  'runtime:scheme-tracer': ['LIPS', 'https://lips.js.org/', 'Pinned LIPS Scheme evaluator with observation hooks, loaded only when recording.'],
  'runtime:typescript-tracer': ['TypeScript', 'https://www.typescriptlang.org/', 'TypeScript parsing and transpilation for synchronous execution tracing.'],
  'runtime:javascript-tracer': ['TypeScript', 'https://www.typescriptlang.org/', 'JavaScript syntax parsing for synchronous execution tracing.'],
  'runtime:python-tracer': ['Online Python Tutor', 'https://github.com/sineagles/OnlinePythonTutor', 'Local Python tracing engine adapted under the MIT license.'],
  "runtime:ocaml": ["Js_of_ocaml", "https://ocsigen.org/js_of_ocaml/", "OCaml toplevel compiled to JavaScript, including the standard library and browser bindings."],
  'runtime:lips': ['LIPS', 'https://lips.js.org/', 'Scheme execution in JavaScript with its standard library.'],
  'chess.js': ['chess.js', 'https://github.com/jhlywa/chess.js', 'Legal chess moves, FEN validation and game-end detection (BSD-2-Clause).'],
  '@tp/tp-latex': ['tp-latex', 'https://www.npmjs.com/package/@tp/tp-latex', 'LaTeX.js conversion and patched TikZJax assets.'],
  'runtime:tikzjax': ['TikZJax', 'https://tikzjax.com/', 'WebAssembly TeX engine, core dump and SVG conversion.'],
  '@cortex-js/compute-engine': ['CortexJS Compute Engine', 'https://mathlive.io/compute-engine/', 'Symbolic comparison of mathematical answers, loaded on demand.'],
  mathlive: ["MathLive", "https://mathlive.io/", "Visual LaTeX editing and mathematical keyboard, loaded on demand."],
  'd3-geo': ['D3 Geo', 'https://d3js.org/d3-geo', 'Orthographic projection and spherical geometry for the world globe.'],
  'leaflet': ['Leaflet', 'https://leafletjs.com/', 'Interactive geographic maps.'],
  'runtime:openstreetmap': ['OpenStreetMap', 'https://www.openstreetmap.org/copyright', 'Map tiles and geographic data; attribution required.'],
  '@codemirror': ['CodeMirror', 'https://codemirror.net/', 'Code editing and language support.'],
  '@formulajs/formulajs': ['Formula.js', 'https://formulajs.info/', 'Excel-compatible formula functions.'],
  '@lezer/highlight': ['Lezer', 'https://lezer.codemirror.net/', 'Syntax tree highlighting.'],
  '@tp/tp-asciidoc': ['tp-asciidoc', 'https://www.npmjs.com/package/@tp/tp-asciidoc', 'AsciiDoc parsing and rendering.'],
  '@tp/tp-markdown': ['tp-markdown', 'https://www.npmjs.com/package/@tp/tp-markdown', 'Markdown parsing and rendering.'],
  '@tp/tp-restructuredtext': ['tp-restructuredtext', 'https://www.npmjs.com/package/@tp/tp-restructuredtext', 'reStructuredText parsing and rendering.'],
  '@tp/tp-utilities': ['tp-utilities', 'https://www.npmjs.com/package/@tp/tp-utilities', 'Shared parsers, games and rendering utilities.'],
  'dompurify': ['DOMPurify', 'https://github.com/cure53/DOMPurify', 'HTML sanitization.'],
  'es-module-lexer': ['es-module-lexer', 'https://github.com/guybedford/es-module-lexer', 'ECMAScript module import analysis.'],
  'prosemirror': ['ProseMirror', 'https://prosemirror.net/', 'Rich-text editing.'],
  'typescript': ['TypeScript', 'https://www.typescriptlang.org/', 'TypeScript transpilation and language services.'],
  'xlsx': ['SheetJS', 'https://sheetjs.com/', 'XLSX workbook import and export.'],
  'zod': ['Zod', 'https://zod.dev/', 'Runtime schema validation.'],
  'runtime:asciidoctor': ['Asciidoctor.js', 'https://asciidoctor.org/docs/asciidoctor.js/', 'AsciiDoc conversion in the browser.'],
  'runtime:chai': ['Chai', 'https://www.chaijs.com/', 'Assertions in browser tests.'],
  'runtime:highlight': ['highlight.js', 'https://highlightjs.org/', 'Source-code syntax highlighting.'],
  'runtime:lit': ['Lit', 'https://lit.dev/', 'Web-component examples and import maps.'],
  'runtime:mathjax': ['MathJax', 'https://www.mathjax.org/', 'Mathematical notation rendering.'],
  'runtime:mocha': ['Mocha', 'https://mochajs.org/', 'Browser test execution.'],
  'runtime:pyodide': ['Pyodide', 'https://pyodide.org/', 'Python execution in the browser.'],
  'runtime:swipl': ['SWI-Prolog WASM', 'https://www.swi-prolog.org/', 'Prolog execution in the browser.'],
  'runtime:shoelace': ['Shoelace', 'https://shoelace.style/', 'Web-component examples and import maps.'],
  'runtime:sqljs': ['sql.js', 'https://sql.js.org/', 'SQLite execution in the browser.'],
};

const runtimeCreditPatterns = {
  'runtime:prolog-tracer': /from ["']\.\/prolog-tracer-runtime\.js["']/ ,
  'runtime:plunit': /run_tests\(all, \[cleanup\(false\)\]\)/,
  'runtime:srfi64': /scheme-test-runtime\.js|vendor\/srfi-64\.scm/,
  'runtime:alcotest': /toplevel-tests\.js/,
  'runtime:ocaml-tracer': /from ["']\.\/ocaml-tracer-runtime\.js["']/ ,
  'runtime:scheme-tracer': /from ["']\.\/scheme-tracer-runtime\.js["']/ ,
  'runtime:typescript-tracer': /from ["']\.\/typescript-tracer-runtime\.js["']/ ,
  'runtime:javascript-tracer': /from ["']\.\/javascript-tracer-runtime\.js["']/ ,
  'runtime:python-tracer': /from ["']\.\/python-tracer-runtime\.js["']/ ,
  "runtime:ocaml": /runtimes\/ocaml\/toplevel\.js/,
  'runtime:lips': /cdn\.jsdelivr\.net\/npm\/lips@/,
  'runtime:openstreetmap': /https:\/\/tile\.openstreetmap\.org\//,
  'runtime:asciidoctor': /cdn\.jsdelivr\.net\/npm\/@asciidoctor\/core/,
  'runtime:chai': /cdn\.jsdelivr\.net\/npm\/chai@/,
  'runtime:highlight': /highlightjs\/cdn-release/,
  'runtime:lit': /cdn\.jsdelivr\.net\/npm\/lit@/,
  'runtime:mathjax': /cdn\.jsdelivr\.net\/npm\/mathjax@/,
  'runtime:mocha': /cdn\.jsdelivr\.net\/npm\/mocha@/,
  'runtime:pyodide': /pyodide\.org|cdn\.jsdelivr\.net\/pyodide|python-tracer-runtime\.js/,
  'runtime:swipl': /swipl-wasm@/,
  'runtime:shoelace': /cdn\.jsdelivr\.net\/npm\/@shoelace-style\/shoelace/,
  'runtime:sqljs': /cdn\.jsdelivr\.net\/npm\/sql\.js@/,
};

function walk(directory) {
  return readdirSync(directory).flatMap((name) => {
    const path = join(directory, name);
    return statSync(path).isDirectory() ? walk(path) : [path];
  });
}

const sourceByResolvedPath = new Set(walk(join(root, 'src')).filter((path) =>
  /\.[jt]s$/.test(path) && !/\.(?:test\.[jt]s|d\.ts)$/.test(path)
));
const sourceFiles = [...sourceByResolvedPath].filter((path) =>
  path.startsWith(componentsRoot + sep) && path.endsWith('.ts')
);
const tagsByFile = new Map();
const fileByTag = new Map();

for (const file of sourceFiles) {
  const source = readFileSync(file, 'utf8');
  const tags = [...source.matchAll(/customElements\.define\(\s*['"](tp-[^'"]+)['"]/g)].map((match) => match[1]);
  if (tags.length > 0) tagsByFile.set(file, tags);
  for (const tag of tags) fileByTag.set(tag, file);
}

const summaryByTag = new Map();
for (const [tag, file] of fileByTag) {
  const source = readFileSync(file, 'utf8').replace(sourceBlockExpression, '');
  const moduleComment = source.match(/\/\*\*[\s\S]*?@module[^\n]*[\s\S]*?\*\//)?.[0] ?? '';
  const summary = moduleComment
    .match(/@summary\s+([^\r\n]+)/)?.[1]
    ?.replace(/\s*\*\/\s*$/, '')
    .trim();
  if (summary !== undefined && summary !== '') summaryByTag.set(tag, summary);
}
for (const manifestPath of walk(componentsRoot).filter((path) => path.endsWith('.json'))) {
  try {
    const manifest = JSON.parse(readFileSync(manifestPath, 'utf8'));
    if (typeof manifest.tagname === 'string' && !summaryByTag.has(manifest.tagname) && typeof manifest.description === 'string') {
      summaryByTag.set(manifest.tagname, manifest.description);
    }
  } catch { /* Data JSON files are not component manifests. */ }
}

function dependencySummary(tag) {
  return summaryByTag.get(tag) ?? `Component \`<${tag}>\`.`;
}

const importsByFile = new Map();
function importsOf(file) {
  if (importsByFile.has(file)) return importsByFile.get(file);
  const source = ts.createSourceFile(file, readFileSync(file, 'utf8'), ts.ScriptTarget.Latest, true);
  const imports = [];
  // Only eager runtime imports belong here, not type references, examples or
  // optional features loaded with import().
  for (const statement of source.statements) {
    if (ts.isImportDeclaration(statement)) {
      const clause = statement.importClause;
      if (clause?.isTypeOnly) continue;
      const bindings = clause?.namedBindings;
      if (!clause?.name && bindings && ts.isNamedImports(bindings) &&
          bindings.elements.length > 0 && bindings.elements.every(item => item.isTypeOnly)) continue;
      if (ts.isStringLiteral(statement.moduleSpecifier)) imports.push(statement.moduleSpecifier.text);
    } else if (ts.isExportDeclaration(statement) && !statement.isTypeOnly && statement.moduleSpecifier) {
      const clause = statement.exportClause;
      if (clause && ts.isNamedExports(clause) && clause.elements.length > 0 &&
          clause.elements.every(item => item.isTypeOnly)) continue;
      if (ts.isStringLiteral(statement.moduleSpecifier)) imports.push(statement.moduleSpecifier.text);
    }
  }
  const lazyImports = [];
  function collectLazy(node) {
    if (ts.isCallExpression(node) && node.expression.kind === ts.SyntaxKind.ImportKeyword) {
      const [specifier] = node.arguments;
      if (specifier && ts.isStringLiteral(specifier)) lazyImports.push(specifier.text);
    }
    ts.forEachChild(node, collectLazy);
  }
  collectLazy(source);
  const result = { eager: imports, lazy: lazyImports };
  importsByFile.set(file, result);
  return result;
}

function resolveLocalImport(file, specifier) {
  if (!specifier.startsWith('.') || /[?#]/.test(specifier)) return null;
  const target = resolve(dirname(file), specifier);
  const candidates = [target, target.replace(/\.js$/, '.ts'), target + '.ts', target + '.js'];
  return candidates.find((candidate) => sourceByResolvedPath.has(candidate)) ?? null;
}

function creditKey(specifier) {
  if (specifier.startsWith('@codemirror/')) return '@codemirror';
  if (specifier.startsWith('prosemirror-')) return 'prosemirror';
  if (specifier.startsWith('@tp/tp-asciidoc')) return '@tp/tp-asciidoc';
  if (specifier.startsWith('@tp/tp-markdown')) return '@tp/tp-markdown';
  if (specifier.startsWith('@tp/tp-restructuredtext')) return '@tp/tp-restructuredtext';
  if (specifier.startsWith('@tp/tp-utilities')) return '@tp/tp-utilities';
  const scoped = specifier.match(/^(@[^/]+\/[^/]+)/)?.[1];
  return scoped ?? specifier.split('/')[0];
}

// Feature runtimes are documented separately from eager component dependencies.
// MathJax is reached through the optional tp-markdown preview; the checker is
// imported on demand and must not become a structural dependency of a field.
const optionalRuntimeCredits = {
  'tp-map': ['d3-geo'],
  'tp-table-editor': ['xlsx'],
  'tp-tikz': ['@tp/tp-latex', 'runtime:tikzjax'],
  'tp-mathfield': ['mathlive', 'runtime:mathjax'],
  'tp-fill-blank-question': ['@cortex-js/compute-engine'],
};

function analyze(entryFile, ownerTags) {
  const dependencies = new Set();
  const externalCredits = new Set(ownerTags.flatMap((tag) => optionalRuntimeCredits[tag] ?? []));
  const visited = new Set();
  const optional = new Set();
  const visitedLazy = new Set();
  function trackLazy(file) {
    if (visitedLazy.has(file)) return;
    visitedLazy.add(file);
    const tags = tagsByFile.get(file);
    if (tags) {
      for (const tag of tags) if (!ownerTags.includes(tag)) optional.add(tag);
      return;
    }
    const { eager, lazy } = importsOf(file);
    for (const specifier of [...eager, ...lazy]) {
      const local = resolveLocalImport(file, specifier);
      if (local) trackLazy(local);
    }
  }
  const visit = (file) => {
    if (visited.has(file)) return;
    visited.add(file);
    const fileSource = readFileSync(file, 'utf8').replace(sourceBlockExpression, '');
    for (const [key, pattern] of Object.entries(runtimeCreditPatterns)) {
      if (pattern.test(fileSource)) externalCredits.add(key);
    }
    const { eager, lazy } = importsOf(file);
    for (const specifier of lazy) {
      const local = resolveLocalImport(file, specifier);
      if (local) trackLazy(local);
    }
    for (const specifier of eager) {
      const local = resolveLocalImport(file, specifier);
      if (local !== null) {
        const importedTags = tagsByFile.get(local) ?? [];
        const otherTags = importedTags.filter((tag) => !ownerTags.includes(tag));
        if (otherTags.length > 0) for (const tag of otherTags) dependencies.add(tag);
        else visit(local);
      } else if (!specifier.startsWith('/') && !specifier.endsWith('.css') && !specifier.includes('?')) {
        const key = creditKey(specifier);
        if (credits[key] !== undefined) externalCredits.add(key);
      }
    }
  };
  visit(entryFile);
  return {
    dependencies: [...dependencies].sort(),
    optional: [...optional].filter(tag => !dependencies.has(tag)).sort(),
    credits: [...externalCredits].sort(),
  };
}

function sourceBlock(data) {
  const blocks = [];
  for (const tag of data.dependencies) blocks.push(`/**\n * @tp-dependency ${tag}\n * @summary ${dependencySummary(tag)}\n */`);
  for (const key of data.credits) {
    const [name, url, summary] = credits[key];
    blocks.push(`/**\n * @credit ${name} ${url}\n * @summary ${summary}\n */`);
  }
  return `${sourceStart}\n${blocks.join('\n')}\n${sourceEnd}`;
}

function replaceSourceBlock(source, block) {
  if (sourceBlockExpression.test(source)) return source.replace(sourceBlockExpression, `${block}\n`);
  const moduleComment = source.match(/^\/\*\*[\s\S]*?\*\/\s*/);
  return moduleComment === null ? `${block}\n\n${source}` : `${moduleComment[0]}${block}\n\n${source.slice(moduleComment[0].length)}`;
}

for (const [file, tags] of tagsByFile) {
  if (process.argv.includes("--docs-only")) continue;
  if (selected && !tags.includes(`tp-${selected}`)) continue;
  const source = readFileSync(file, 'utf8');
  const next = replaceSourceBlock(source, sourceBlock(analyze(file, tags)));
  synchronize(file, next);
}

for (const manifestPath of walk(componentsRoot).filter((path) => path.endsWith('.json'))) {
  if (process.argv.includes("--docs-only")) continue;
  let manifest;
  try { manifest = JSON.parse(readFileSync(manifestPath, 'utf8')); } catch { continue; }
  const sourceFile = typeof manifest.tagname === 'string' ? fileByTag.get(manifest.tagname) : undefined;
  if (selected && manifest.tagname !== `tp-${selected}`) continue;
  if (sourceFile === undefined) continue;
  const data = analyze(sourceFile, tagsByFile.get(sourceFile) ?? [manifest.tagname]);
  manifest.dependencies = data.dependencies.map((name) => ({
    name,
    summary: dependencySummary(name),
  }));
  manifest.credits = data.credits.map((key) => {
    const [name, url, summary] = credits[key];
    return { name, url, summary };
  });
  synchronize(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`);
}

function docsEntryForDependency(tag) {
  const directory = tag.slice(3);
  const link = existsSync(join(docsRoot, directory, 'index.md')) ? `#/components/${directory}/index.md` : null;
  const label = `\`<${tag}>\``;
  const summary = dependencySummary(tag).replace(/\s+/g, ' ');
  const component = link === null ? label : `[${label}](${link})`;
  return {
    component,
    summary,
    metadata: `<!--\n@tp-dependency ${tag}\n@summary ${summary}\n-->`,
    item: `- ${component} : ${summary}`,
  };
}

/** Keeps metadata outside the contiguous Markdown list so comments do not split it. */
function docsList(entries) {
  return entries.length === 0 ? '' : `${entries.map(entry => entry.metadata).join('\n')}\n\n${entries.map(entry => entry.item).join('\n')}`;
}

/** Optional related components, declared on the component class as @see tp-NAME - description. */
function relatedComponents(tag) {
  const file = fileByTag.get(tag);
  if (!file) return [];
  const source = ts.createSourceFile(file, readFileSync(file, 'utf8'), ts.ScriptTarget.Latest, true);
  const entries = new Map();
  for (const statement of source.statements) {
    if (!ts.isClassDeclaration(statement)) continue;
    const tags = ts.getJSDocTags(statement);
    if (!tags.some(item => item.tagName.text === 'tagname' && ts.getTextOfJSDocComment(item.comment)?.trim() === tag)) continue;
    for (const item of tags) {
      if (item.tagName.text !== 'see') continue;
      const text = [item.name?.getText(source), ts.getTextOfJSDocComment(item.comment)].filter(Boolean).join(' ');
      const match = text.trim().match(/^(tp-[a-z0-9-]+)\s+-\s+(.+)$/s);
      if (!match) continue;
      const [, relatedTag, description] = match;
      if (!fileByTag.has(relatedTag)) throw new Error(`Unknown related component ${relatedTag} in ${file}`);
      if (relatedTag === tag) continue;
      entries.set(relatedTag, `- [\`<${relatedTag}>\`](#/components/${relatedTag.slice(3)}/index.md) : ${description.replace(/\s+/g, ' ')}`);
    }
  }
  return [...entries].sort(([a], [b]) => a.localeCompare(b)).map(([, entry]) => entry);
}

// These converters use package APIs directly, without importing their custom elements.
const optionalLibraryCredits = {
  'tp-include': {
    '@tp/tp-latex': 'LaTeX-to-HTML conversion for included .tex and .latex files.',
    '@tp/tp-markdown': 'Markdown-to-HTML conversion for included .md and .markdown files.',
  },
};

function docsBlock(data, tag) {
  const related = relatedComponents(tag);
  const seeAlso = related.length ? `\n\n#### See also\n\n${related.join('\n')}` : '';
  const componentEntries = data.dependencies.map(docsEntryForDependency);
  const creditEntries = [...data.credits].sort((a, b) => credits[a][0].localeCompare(credits[b][0])).map((key) => {
    const [name, url, summary] = credits[key];
    return {
      metadata: `<!--\n@credit ${name} ${url}\n@summary ${summary}\n-->`,
      item: `- [${name}](${url}) : ${summary.replace(/\s+/g, ' ')}`,
    };
  });
  const noComponents = '<!--\n@summary This component has no tp-components dependencies.\n-->\nNo internal dependency';
  const noCredits = '<!--\n@summary No external dependency.\n-->\nNo external dependency';
  const optionalRows = (data.optional ?? []).map(docsEntryForDependency).map(({ component, summary }) =>
    `| ${component} | ${summary.replaceAll('|', '\\|')} |`
  );
  const optional = optionalRows.length
    ? '\n\n| Loaded on demand | Role |\n| --- | --- |\n' + optionalRows.join('\n')
    : '';
  const optionalLibraryRows = Object.entries(optionalLibraryCredits[tag] ?? {}).sort(([a], [b]) => a.localeCompare(b)).map(([key, summary]) =>
    `| [\`${key}\`](${credits[key][1]}) | ${summary.replaceAll('|', '\\|')} |`
  );
  const optionalLibraries = optionalLibraryRows.length
    ? '\n\n| Library loaded on demand | Role |\n| --- | --- |\n' + optionalLibraryRows.join('\n')
    : '';
  const internalDependencies = componentEntries.length === 0 ? (optional ? 'No eager internal dependency.' : noComponents) : docsList(componentEntries);
  return `${docsStart}\n## Dependencies\n\nAll tp-components and external tools used by this component are loaded automatically by this component if they have not already been loaded by another component.\n\n### Internal\n\n${internalDependencies}${optional}${seeAlso}\n\n### External\n\n${docsList(creditEntries) || noCredits}${optionalLibraries}\n${docsEnd}`;
}

for (const doc of walk(docsRoot).filter((path) => path.endsWith('/index.md'))) {
  const markdown = readFileSync(doc, 'utf8');
  const componentDirectory = relative(docsRoot, dirname(doc));
  if (selected && componentDirectory !== selected) continue;
  if (dirname(dirname(doc)) !== docsRoot) continue;
  const manifestDirectory = join(componentsRoot, componentDirectory);
  const manifest = existsSync(manifestDirectory)
    ? readdirSync(manifestDirectory).find((name) => name.endsWith('.json'))
    : undefined;
  let manifestTag;
  if (manifest !== undefined) {
    try { manifestTag = JSON.parse(readFileSync(join(manifestDirectory, manifest), 'utf8')).tagname; } catch { manifestTag = undefined; }
  }
  const directoryTag = `tp-${componentDirectory}`;
  const documentedTags = [...markdown.matchAll(/<tp-[a-z0-9-]+/g)].map((match) => match[0].slice(1));
  const directorySource = join(manifestDirectory, componentDirectory + '.ts');
  const hasDirectorySource = sourceByResolvedPath.has(directorySource);
  const tag = typeof manifestTag === 'string'
    ? manifestTag
    : hasDirectorySource || fileByTag.has(directoryTag)
      ? directoryTag
      : documentedTags.find((candidate) => fileByTag.has(candidate)) ?? directoryTag;
  const sourceFile = fileByTag.get(tag) ?? (hasDirectorySource ? directorySource : undefined);
  const data = sourceFile === undefined ? { dependencies: [], credits: [] } : analyze(sourceFile, tagsByFile.get(sourceFile) ?? [tag]);
  const block = docsBlock(data, tag);
  const expression = new RegExp(`${docsStart}[\\s\\S]*?${docsEnd}\\n?`);
  const next = expression.test(markdown)
    ? markdown.replace(expression, `${block}\n`)
    : `${markdown.trimEnd()}\n\n${block}\n`;
  synchronize(doc, next);
}

if (outdated.length > 0) {
  console.error(`Outdated component dependencies:\n${outdated.join('\n')}`);
  process.exitCode = 1;
} else {
  console.log(checkOnly ? 'Component dependencies are up to date.' : `Updated dependencies in ${updated} files.`);
}
