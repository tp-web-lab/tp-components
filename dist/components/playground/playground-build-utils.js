import{o as e}from"../../chunks/rolldown-runtime.js";import{t}from"../../chunks/tool-loading.js";import{n,t as r}from"../../chunks/lexer.js";import{resolveSpecifier as i}from"../../utilities/importmap/importmap-resolver.js";var a=`?tp-css-module`;function o(e){return e.startsWith(`http://`)||e.startsWith(`https://`)||e.startsWith(`data:`)||e.startsWith(`blob:`)||e.startsWith(`npm:`)||e.startsWith(`#`)}function s(e,t){if(t.startsWith(`/`))return t;let n=e.split(`/`).filter(Boolean);n.pop();let r=t.split(`/`).filter(Boolean),i=[...n];for(let e of r)if(e!==`.`){if(e===`..`){i.pop();continue}i.push(e)}return`/${i.join(`/`)}`}function c(e){return e.replace(/import\s+([A-Za-z_$][\w$]*)\s+from\s+(['"])((?:\.{1,2}\/|\/)[^'"]+\.css)\2\s+(?:with|assert)\s*\{\s*type\s*:\s*(['"])css\4\s*\}\s*;?/g,(e,t,n,r)=>`import ${t} from ${n}${r}${a}${n};`)}function l(e){let t=e.indexOf(`?`);return t<0?{pathname:e,query:``}:{pathname:e.slice(0,t),query:e.slice(t)}}function u(e){return`const sheet = new CSSStyleSheet();
sheet.replaceSync(${m(e)});
export default sheet;
`}async function d(e){await r;let[t]=n(e),i=[];for(let n of t)n.n!==void 0&&i.push({start:n.s,end:n.e,specifier:e.slice(n.s,n.e),isDynamic:n.d>-1});return i}async function f(e,t,n,r){let a=c(e),l=await d(a);if(l.length===0)return a;let u=``,f=0;for(let e of l){u+=a.slice(f,e.start);let c=e.specifier;if(o(c)){u+=c,f=e.end;continue}if(!(c.startsWith(`./`)||c.startsWith(`../`)||c.startsWith(`/`))){let n=i(c,r);console.log(`rewrite import`,{fromPath:t,rawSpecifier:c,resolvedSpecifier:n}),u+=n??c,f=e.end;continue}let l=await n(s(t,c));u+=l,f=e.end}return u+=a.slice(f),u}function p(e){let t=document.createElement(`textarea`);return t.innerHTML=e,t.value}function m(e){return JSON.stringify(e)}function h(e){return e.replaceAll(`&`,`&amp;`).replaceAll(`<`,`&lt;`).replaceAll(`>`,`&gt;`)}function g(e){return e.split(`/`).filter(Boolean).at(-1)??e}function _(e,t){return t.some(t=>e.endsWith(t))}function v(e){let t=e.path;return t.endsWith(`.html`)||t.endsWith(`.htm`)?`text/html`:t.endsWith(`.css`)?`text/css`:t.endsWith(`.js`)||t.endsWith(`.mjs`)||t.endsWith(`.cjs`)?`text/javascript`:t.endsWith(`.json`)?`application/json`:t.endsWith(`.svg`)?`image/svg+xml`:`text/plain`}function y(e){return e.path.endsWith(`.js`)||e.path.endsWith(`.mjs`)||e.path.endsWith(`.cjs`)}function b(e){let t=new Map;for(let n of e){if(y(n))continue;let e=new Blob([n.content],{type:v(n)});t.set(n.path,URL.createObjectURL(e))}return t}async function x(e,t,n){let r=new Map(e.map(e=>[e.path,e])),i=new Map,o=new Map,s=async e=>{let c=i.get(e);if(c!==void 0)return c;let d=o.get(e);if(d!==void 0)return d;let p=(async()=>{let o=r.get(e);if(o===void 0)throw Error(`Module not found: ${e}`);let c=await f(o.content,o.path,async e=>{let{pathname:n,query:o}=l(e);if(o===a){let t=i.get(e);if(t!==void 0)return t;let a=r.get(n);if(a===void 0)throw Error(`CSS module not found: ${n}`);let o=new Blob([u(a.content)],{type:`text/javascript`}),s=URL.createObjectURL(o);return i.set(e,s),s}let c=t.get(n);if(c!==void 0)return c;let d=r.get(n);if(d===void 0)throw Error(`Dependency not found: ${n}`);if(y(d))return s(n);let f=new Blob([d.content],{type:v(d)});return URL.createObjectURL(f)},n),d=new Blob([c],{type:`text/javascript`}),p=URL.createObjectURL(d);return i.set(e,p),p})();o.set(e,p);try{return await p}finally{o.delete(e)}};for(let t of e)y(t)&&await s(t.path);return i}function S(e){return e.path.endsWith(`.ts`)||e.path.endsWith(`.tsx`)}function C(e){return e.replace(/\.tsx?$/,`.js`)}async function w(n){let{default:r}=await import(`../../chunks/typescript3.js`).then(t=>e(t.default,1));return t(`typescript`,`TypeScript`,r.version),r.transpileModule(n,{compilerOptions:{target:r.ScriptTarget.ES2022,module:r.ModuleKind.ESNext,jsx:r.JsxEmit.ReactJSX,useDefineForClassFields:!1}}).outputText}function T(e,t){let n=t.get(e);if(n!==void 0)return n;if(e.endsWith(`.js`))return t.get(e.replace(/\.js$/,`.ts`))??t.get(e.replace(/\.js$/,`.tsx`))}async function E(e,t,n){let r=new Map(e.map(e=>[e.path,e])),i=new Map,a=new Map,o=async e=>{let s=i.get(e);if(s!==void 0)return s;let c=a.get(e);if(c!==void 0)return c;let l=(async()=>{let a=r.get(e);if(a===void 0)throw Error(`Module not found: ${e}`);let s=await f(S(a)?await w(a.content):a.content,C(a.path),async e=>{let n=T(e,r);if(n&&(S(n)||y(n)))return o(n.path);let i=t.get(e);if(i!==void 0)return i;if(n===void 0)throw Error(`Dependency not found: ${e}`);return o(n.path)},n),c=URL.createObjectURL(new Blob([s],{type:`text/javascript`}));return i.set(e,c),c})();a.set(e,l);try{return await l}finally{a.delete(e)}};for(let t of e)(S(t)||t.path.endsWith(`.js`)||t.path.endsWith(`.mjs`)||t.path.endsWith(`.cjs`))&&await o(t.path);return i}function D(e){return _(e,[`.ts`,`.tsx`])?`typescript`:_(e,[`.js`,`.mjs`,`.cjs`])?`javascript`:_(e,[`.scm`,`.ss`,`.sld`])?`scheme`:_(e,[`.ml`])?`ocaml`:_(e,[`.py`])?`python`:_(e,[`.pl`])?`prolog`:_(e,[`.html`,`.htm`])?`html`:_(e,[`.css`])?`css`:_(e,[`.json`])?`json`:_(e,[`.tex`,`.latex`])?`latex`:_(e,[`.md`])?`markdown`:`text`}function O(e,t){return e.files.find(e=>e.path===t)}function k(e,t){for(let n of t){let t=O(e,n);if(t!==void 0)return t}}function A(e,t){return e.files.find(e=>_(e.path,t))}function j(e,t){let n=typeof t.entry==`string`&&t.entry!==``?O(e,t.entry):void 0;if(n!==void 0)return n;let r=t.ignoreProjectEntry!==!0&&typeof e.entry==`string`&&e.entry!==``?O(e,e.entry):void 0;if(r!==void 0)return r;let i=Array.isArray(t.priorityPaths)&&t.priorityPaths.length>0?k(e,t.priorityPaths):void 0;if(i!==void 0)return i;let a=Array.isArray(t.extensions)&&t.extensions.length>0?A(e,t.extensions):void 0;if(a!==void 0)return a;if(t.fallbackToFirstFile)return e.files.at(0)}function M(e,t){let n=j(e,{entry:t.entry,priorityPaths:t.priorityPaths,extensions:t.extensions,fallbackToFirstFile:t.fallbackToFirstFile});if(n===void 0)throw Error(t.notFoundMessage);return n.content}function N(){return`
<script>
function tpPostToParent(message) {
  const targetWindow = window.parent !== window ? window.parent : window.top;

  if (
    targetWindow !== null &&
    typeof targetWindow.postMessage === 'function'
  ) {
    targetWindow.postMessage(message, '*');
    return;
  }

  if (typeof Window.prototype.postMessage === 'function') {
    Window.prototype.postMessage.call(targetWindow, message, '*');
  }
}

window.addEventListener('error', (event) => {
  tpPostToParent({
    type: 'tp-playground-runtime-error',
    message: event.message
  });
});

function tpPlaygroundReportHeight() {
  const bodyHeight =
    document.body instanceof HTMLBodyElement ? document.body.scrollHeight : 0;

  const documentHeight = document.documentElement.scrollHeight;
  const height = Math.max(bodyHeight, documentHeight);

  tpPostToParent({
    type: 'tp-playground-content-height',
    height
  });
}

window.tpPlaygroundReportHeight = tpPlaygroundReportHeight;

window.addEventListener('load', () => {
  tpPlaygroundReportHeight();
});

// TpPlayground observes the loaded document from the parent. A second
// observer here starts during parsing and can report resize-loop errors in
// Safari while the initial iframe layout is still settling.
<\/script>
`}function P(){return`
<script>
if (typeof window.tpPostToParent !== 'function') {
  window.tpPostToParent = function tpPostToParent(message) {
    const targetWindow = window.parent !== window ? window.parent : window.top;

    if (
      targetWindow !== null &&
      typeof targetWindow.postMessage === 'function'
    ) {
      targetWindow.postMessage(message, '*');
      return;
    }

    if (typeof Window.prototype.postMessage === 'function') {
      Window.prototype.postMessage.call(targetWindow, message, '*');
    }
  };
}

function tpConsoleSerialize(value, seen = new WeakSet()) {
  if (value === null) {
    return null;
  }

  if (value === undefined) {
    return { __tp_console_type: 'undefined' };
  }

  if (
    typeof value === 'string' ||
    typeof value === 'number' ||
    typeof value === 'boolean'
  ) {
    return value;
  }

  if (typeof value === 'bigint') {
    return {
      __tp_console_type: 'bigint',
      value: String(value)
    };
  }

  if (typeof value === 'function') {
    return {
      __tp_console_type: 'function',
      name: value.name || '(anonymous)'
    };
  }

  if (value instanceof Date) {
    return {
      __tp_console_type: 'date',
      value: value.toISOString()
    };
  }

  if (value instanceof Error || Object.prototype.toString.call(value) === '[object Error]') {
    return {
      __tp_console_type: 'error',
      name: value.name,
      message: value.message,
      stack: typeof value.stack === 'string' ? value.stack : undefined
    };
  }

  if (typeof value !== 'object') {
    return String(value);
  }

  if (seen.has(value)) {
    return {
      __tp_console_type: 'circular'
    };
  }

  seen.add(value);

  if (Array.isArray(value)) {
    return value.map((item) => tpConsoleSerialize(item, seen));
  }

  const output = {};

  for (const [key, entryValue] of Object.entries(value)) {
    output[key] = tpConsoleSerialize(entryValue, seen);
  }

  return output;
}

function tpConsolePost(kind, args) {
  window.tpPostToParent({
    type: 'tp-playground-console-entry',
    kind,
    values: Array.from(args, (value) => tpConsoleSerialize(value))
  });

  window.tpPostToParent({
    type: 'tp-playground-console-change'
  });

  if (typeof window.tpPlaygroundReportHeight === 'function') {
    window.tpPlaygroundReportHeight();
  }
}

const originalLog = console.log.bind(console);
const originalInfo = console.info.bind(console);
const originalWarn = console.warn.bind(console);
const originalError = console.error.bind(console);
const originalTable = console.table.bind(console);
const originalGroup = console.group.bind(console);
const originalGroupCollapsed = console.groupCollapsed.bind(console);
const originalGroupEnd = console.groupEnd.bind(console);
const originalAssert = console.assert.bind(console);
const originalCount = console.count.bind(console);
const originalCountReset = console.countReset.bind(console);
const originalTime = console.time.bind(console);
const originalTimeEnd = console.timeEnd.bind(console);
const originalTimeLog = console.timeLog.bind(console);

console.log = (...args) => {
  originalLog(...args);
  tpConsolePost('log', args);
};

console.info = (...args) => {
  originalInfo(...args);
  tpConsolePost('info', args);
};

console.warn = (...args) => {
  originalWarn(...args);
  tpConsolePost('warn', args);
};

console.error = (...args) => {
  originalError(...args);
  tpConsolePost('error', args);
};

window.addEventListener('error', (event) => {
  const error = event.error instanceof Error
    ? event.error
    : new Error(event.message || 'Uncaught JavaScript error');
  tpConsolePost('error', [error]);
});

window.addEventListener('unhandledrejection', (event) => {
  const reason = event.reason instanceof Error
    ? event.reason
    : new Error(String(event.reason ?? 'Unhandled promise rejection'));
  tpConsolePost('error', [reason]);
});

console.table = (...args) => {
  originalTable(...args);
  tpConsolePost('table', args);
};

console.group = (...args) => {
  originalGroup(...args);
  tpConsolePost('group', args);
};

console.groupCollapsed = (...args) => {
  originalGroupCollapsed(...args);
  tpConsolePost('group-collapsed', args);
};

console.groupEnd = () => {
  originalGroupEnd();
  tpConsolePost('group-end', []);
};

const tpCounts = new Map();
const tpTimers = new Map();

console.assert = (condition, ...args) => {
  originalAssert(condition, ...args);

  if (!condition) {
    tpConsolePost('assert', args.length > 0 ? args : ['Assertion failed']);
  }
};

console.count = (label = 'default') => {
  originalCount(label);

  const nextValue = (tpCounts.get(label) || 0) + 1;
  tpCounts.set(label, nextValue);

  tpConsolePost('count', [String(label) + ': ' + String(nextValue)]);
};

console.countReset = (label = 'default') => {
  originalCountReset(label);
  tpCounts.set(label, 0);
};

console.time = (label = 'default') => {
  originalTime(label);
  tpTimers.set(label, performance.now());
};

console.timeLog = (label = 'default', ...args) => {
  originalTimeLog(label, ...args);

  const start = tpTimers.get(label);

  if (start === undefined) {
    tpConsolePost('warn', ["Timer '" + String(label) + "' does not exist"]);
    return;
  }

  const duration = performance.now() - start;
  tpConsolePost('time', [
    String(label) + ': ' + duration.toFixed(2) + ' ms',
    ...args
  ]);
};

console.timeEnd = (label = 'default') => {
  originalTimeEnd(label);

  const start = tpTimers.get(label);

  if (start === undefined) {
    tpConsolePost('warn', ["Timer '" + String(label) + "' does not exist"]);
    return;
  }

  const duration = performance.now() - start;
  tpTimers.delete(label);

  tpConsolePost('time', [
    String(label) + ': ' + duration.toFixed(2) + ' ms'
  ]);
};

console.clear = () => {
  window.tpPostToParent({
    type: 'tp-playground-console-clear'
  });

  window.tpPostToParent({
    type: 'tp-playground-console-change'
  });
};
<\/script>
`}function F(e,t){return e.includes(`</body>`)?e.replace(`</body>`,`${t}</body>`):`${e}\n${t}`}function I(e,t){return e.includes(`</head>`)?e.replace(`</head>`,`${t}</head>`):`${t}\n${e}`}function L(e){return F(e,N())}function R(e){return F(e,P())}function z(e){let t=e.body??``,n=(e.trailingBodyFragments??[]).join(`
`);return`<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width,initial-scale=1" />
    <title>${h(e.title)}</title>
  </head>
  <body>
${t}
${n}
  </body>
</html>`}function B(e){let t=[N()];return e.showConsole&&t.push(P()),e.importmap!==void 0&&t.push(`
<script type="importmap">
${JSON.stringify(e.importmap,null,2)}
<\/script>
`),t.push(`
<script type="module">
${e.moduleCode}
<\/script>
`),z({title:e.title,body:e.body??`    <main id="app"></main>`,trailingBodyFragments:t})}function V(e){let t=[N()];return e.showConsole&&t.push(P()),z({title:e.title,body:e.body,trailingBodyFragments:t})}export{N as createCommonRuntimeScript,P as createConsoleBridgeScript,z as createHtmlDocument,V as createInstrumentedHtmlDocument,x as createJavaScriptModuleBlobUrls,B as createModuleExecutionDocument,b as createStaticBlobUrls,E as createTypescriptModuleBlobUrls,p as decodeHtmlEntities,h as escapeHtml,A as findFirstFileByExtensions,O as findProjectFile,k as findProjectFileByPriorityPaths,g as getBasename,v as getProjectFileMimeType,_ as hasExtension,D as inferSourceKind,F as injectBeforeBodyEnd,I as injectBeforeHeadEnd,L as injectCommonRuntime,R as injectConsoleBridge,o as isExternalModuleSpecifier,y as isJavaScriptModuleFile,S as isTypescriptModuleFile,d as parseModuleDependencies,j as resolveEntryFile,M as resolveEntryFileContent,s as resolveProjectRelativePath,f as rewriteJavaScriptModuleImports,C as toJavaScriptPath,m as toJavascriptLiteral,w as transpileTypescript};
//# sourceMappingURL=playground-build-utils.js.map