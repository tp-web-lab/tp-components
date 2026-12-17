export const credits = {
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

export function creditKey(specifier) {
  if (specifier.startsWith('@codemirror/')) return '@codemirror';
  if (specifier.startsWith('prosemirror-')) return 'prosemirror';
  if (specifier.startsWith('@tp/tp-asciidoc')) return '@tp/tp-asciidoc';
  if (specifier.startsWith('@tp/tp-markdown')) return '@tp/tp-markdown';
  if (specifier.startsWith('@tp/tp-restructuredtext')) return '@tp/tp-restructuredtext';
  if (specifier.startsWith('@tp/tp-utilities')) return '@tp/tp-utilities';
  const scoped = specifier.match(/^(@[^/]+\/[^/]+)/)?.[1];
  return scoped ?? specifier.split('/')[0];
}
