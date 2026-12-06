/** Build the six runnable language projects from each component's Basic usage example. */
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { namedExamples, viewerSource } from './component-basic-examples.mjs';

const docs = resolve(import.meta.dirname, '../public/docs/components');
const write = process.argv.includes('--write');
const read = path => readFileSync(path, 'utf8');
const heading = '#### From a programming language';
const languages = { JavaScript: 'js', OCaml: 'ml', Prolog: 'pl', Python: 'py', Scheme: 'scm', TypeScript: 'ts' };
const tabs = ['::::: tp-tabs', ...Object.keys(languages).map(name => {
  const language = name.toLowerCase();
  return `${name}\n:\n\n  ::: tp-${language}-viewer { src="./examples/languages/${language}.json" }\n  :::\n`;
}), ':::::'].join('\n');
const shell = `<main id="example" style="min-block-size: 1em">Loading example…</main>
<script>
  const loader = Array.from(parent.document.scripts).find(script =>
    /\\/tp-loader\\.(js|ts)$/.test(new URL(script.src || parent.document.baseURI).pathname)
  );
  import(loader?.src ?? new URL("tp-loader.js", parent.document.baseURI).href);
</script>`;

function program(language, markup) {
  // Retain readable line breaks inside each language's string literal.
  const quoted = JSON.stringify(markup).replace(/(\\\\)|(\\n)/g, (match, pair) => pair ?? '\n');
  switch (language) {
    case 'javascript':
    case 'typescript': {
      const literal = markup.replaceAll('\\', '\\\\').replaceAll('`', '\\`').replaceAll('${', '\\${');
      const access = language === 'typescript' ? '?.' : '.';
      return `const range = document.createRange();
const example = range.createContextualFragment(\`${literal}\`);
document.getElementById("example")${access}replaceChildren(example);`;
    }
    case 'ocaml': {
      let delimiter = '';
      while (markup.includes('|' + delimiter + '}')) delimiter += 'x';
      return `open Js_of_ocaml;;

let document = Tp_dom.document ();;
let range = Js.Unsafe.meth_call document "createRange" [||];;
let markup = {${delimiter}|${markup}|${delimiter}};;
let example = Js.Unsafe.meth_call range "createContextualFragment"
  [| Js.Unsafe.inject (Js.string markup) |];;
let host = Js.Unsafe.meth_call document "getElementById"
  [| Js.Unsafe.inject (Js.string "example") |];;
ignore (Js.Unsafe.meth_call host "replaceChildren" [| Js.Unsafe.inject example |]);;`;
    }
    case 'prolog':
      return `:- use_module(library(wasm)).

show_example :-
    Range := document.createRange(),
    Example := Range.createContextualFragment(${quoted}),
    Host := document.getElementById("example"),
    _ := Host.replaceChildren(Example).`;
    case 'python': {
      const literal = markup.replaceAll('\\', '\\\\').replaceAll("'", "\\'");
      return `from js import document

markup = '''${literal}'''
example = document.createRange().createContextualFragment(markup)
document.getElementById("example").replaceChildren(example)`;
    }
    case 'scheme':
      return `(let* ((range (document.createRange))
       (example (range.createContextualFragment ${quoted}))
       (host (document.getElementById "example")))
  (host.replaceChildren example)
  (values))`;
  }
}

let pages = 0;
let changes = 0;
function sync(path, content) {
  if (existsSync(path) && read(path) === content) return;
  changes++;
  if (write) {
    mkdirSync(dirname(path), { recursive: true });
    writeFileSync(path, content);
  } else console.error('Outdated:', path);
}
for (const name of readdirSync(docs)) {
  const folder = join(docs, name);
  const examples = join(folder, 'examples/examples.html');
  if (!existsSync(examples)) continue;
  const page = join(folder, 'index.md');
  const source = read(page);
  if (!source.includes('\n#### Importing\n')) throw Error('Missing Importing section: ' + name);
  pages++;
  // These two authored examples demonstrate each game's dedicated grid input.
  if (name === 'sudoku' || name === 'yakazu') continue;
  const basic = namedExamples('html', viewerSource('html', read(examples))).find(item => item.label === 'Basic usage');
  if (!basic?.source) throw Error('Missing Basic usage: ' + name);
  const section = `${heading}\n\nEach program displays the **Basic usage** example for \`tp-${name}\`. Select **Code** to see or edit the program.\n\n${tabs}\n\n`;
  const start = source.indexOf(heading + '\n');
  const end = source.indexOf('#### Importing\n');
  sync(page, source.slice(0, start < 0 ? end : start).trimEnd() + '\n\n' + section + source.slice(end));
  for (const [label, ext] of Object.entries(languages)) {
    const language = label.toLowerCase();
    const entry = '/main.' + ext;
    const project = {
      name: `tp-${name} — Basic usage`, entry,
      files: [
        { path: '/index.html', language: 'html', content: shell },
        { path: entry, language, content: program(language, basic.source) + '\n' },
      ],
    };
    if (language === 'prolog') {
      project.query = '/query.pl';
      project.files.push({ path: project.query, language, content: 'show_example.' });
    }
    sync(join(folder, 'examples/languages', language + '.json'), JSON.stringify(project, null, 2) + '\n');
  }
}
console.log(`${pages} component pages, ${changes} ${write ? 'updated' : 'outdated'} files.`);
if (changes && !write) process.exitCode = 1;
