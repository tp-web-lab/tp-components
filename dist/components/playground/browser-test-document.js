import{n as e}from"../../chunks/tool-loading.js";import{createCommonRuntimeScript as t,createConsoleBridgeScript as n,createJavaScriptModuleBlobUrls as r,createStaticBlobUrls as i,createTypescriptModuleBlobUrls as a,findProjectFile as o,resolveEntryFile as s}from"./playground-build-utils.js";import{embeddedRuntime as c}from"../../utilities/embedded-runtime.js";import{createTestReporter as l,testResultsHead as u}from"./test-results.js";function d(e){return e.replace(/<script\b[\s\S]*?<\/script>/gi,``)}async function f(f,p={}){let m=p.kind===`typescript`?[`.test.ts`,`.tests.ts`,`.spec.ts`,`.test.tsx`,`.tests.tsx`,`.spec.tsx`,`.test.js`,`.tests.js`,`.spec.js`]:[`.test.js`,`.tests.js`,`.spec.js`],h=f.test,g=typeof h==`string`&&h!==``?o(f,h):s(f,{entry:p.defaultTest,priorityPaths:p.kind===`typescript`?[`/main.test.ts`,`/main.test.tsx`,`/main.test.js`]:[`/main.test.js`],extensions:m,fallbackToFirstFile:!1,ignoreProjectEntry:!0});if(g===void 0)throw Error(typeof h==`string`&&h!==``?`Test file not found: ${h}.`:`No test file found.`);let _=URL.createObjectURL(new Blob([`
const api = window.__tp_test__;

if (!api) {
  throw new Error('Mocha/Chai test API is not initialized.');
}

export const describe = api.describe;
export const it = api.it;
export const expect = api.expect;
export const assert = api.assert;
export const before = api.before;
export const after = api.after;
export const beforeEach = api.beforeEach;
export const afterEach = api.afterEach;
`],{type:`text/javascript`})),v={imports:{...p.importmap?.imports??{},"@tp/test":_}},y=i(f.files),b=p.kind===`typescript`?await a(f.files,y,v):await r(f.files,y,v),x=b.get(g.path);if(x===void 0)throw Error(`Test module not built: ${g.path}`);let S=new Map([...y.entries(),...b.entries()]),C=o(f,`/index.html`),w=C?d(C.content):``;return{html:`
<!doctype html>
<html>
<head>${u()}</head>
<body>
  ${w}
  ${t()}
  ${n()}
  <script type="importmap">${JSON.stringify(v).replaceAll(`<`,`\\u003c`)}<\/script>
  <script type="module">
    const reporter = (${l.toString()})(document.body, 'Mocha / Chai');
    const output = document.createElement('pre');
    reporter.attachLog(output);
    function display(value) {
      if (typeof value === 'string') return value;
      if (value instanceof Error) {
        const title = String(value);
        return value.stack?.includes(title) ? value.stack : title + (value.stack ? '\\n' + value.stack : '');
      }
      try { return JSON.stringify(value) ?? String(value); } catch { return String(value); }
    }
    for (const level of ['log', 'info', 'warn', 'error', 'debug']) {
      const original = console[level].bind(console);
      console[level] = (...values) => {
        output.append(document.createTextNode(values.map(display).join(' ') + '\\n'));
        original(...values);
      };
    }
    async function loadScript(src) {
      await new Promise((resolve, reject) => {
        const script = document.createElement('script');
        script.src = src;
        script.crossOrigin = 'anonymous';
        script.onload = resolve;
        script.onerror = () => reject(new Error('Unable to load test library: ' + src));
        document.head.append(script);
      });
    }
    try {
      await loadScript(${JSON.stringify(c(`mocha`)??`https://cdn.jsdelivr.net/npm/mocha@10/mocha.js`)});
      const chaiModule = ${JSON.stringify(c(`chai`)??``)};
      if (!chaiModule) await loadScript('https://cdn.jsdelivr.net/npm/chai@4/chai.js');
      const chai = chaiModule ? await import(chaiModule) : window.chai;
      const { mocha } = window;
      ${e(`mocha`,`Mocha`,`mocha.version`)}
      ${e(`chai`,`Chai`,`chai.version`)}
      mocha.setup('bdd');
      window.__tp_test__ = {
        describe: window.describe, it: window.it, expect: chai.expect, assert: chai.assert,
        before: window.before, after: window.after, beforeEach: window.beforeEach, afterEach: window.afterEach
      };
      function TpReporter(runner) {
        const add = (test, status, details = '') => reporter.add({
          suite: test.parent?.fullTitle() || 'Tests', name: test.title, status, details
        });
        runner.on('pass', test => { add(test, 'passed'); console.info('✓ ' + test.fullTitle()); });
        runner.on('pending', test => { add(test, 'skipped'); console.info('Skipped: ' + test.fullTitle()); });
        runner.on('fail', (test, error) => {
          const comparison = error.showDiff ? '\\nExpected: ' + display(error.expected) + '\\nActual: ' + display(error.actual) : '';
          add(test, 'failed', display(error) + comparison);
          console.error('✗ ' + test.fullTitle(), error);
        });
        runner.once('end', () => reporter.finish());
      }
      mocha.reporter(TpReporter);
      await import(${JSON.stringify(x)});
      mocha.run();
    } catch (error) {
      reporter.error(error);
      console.error(error);
    }
  <\/script>
</body>
</html>
`,cleanup:()=>{URL.revokeObjectURL(_);for(let e of S.values())URL.revokeObjectURL(e)}}}export{f as buildBrowserTestDocument};
//# sourceMappingURL=browser-test-document.js.map