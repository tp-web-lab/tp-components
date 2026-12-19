import{createCommonRuntimeScript as e,createConsoleBridgeScript as t,escapeHtml as n,findProjectFile as r,resolveEntryFile as i}from"../playground/playground-build-utils.js";import{createSwiplRuntimeScript as a,serializePrologData as o}from"./prolog-runtime.js";var s=new Map;function c(e,t){let n=t??e.query;if(typeof n==`string`&&n!==``){let t=r(e,n);if(t!==void 0)return t}return r(e,`/query.pl`)??e.files.find(e=>e.path.endsWith(`.query.pl`))}async function l(n,l={}){let u=i(n,{entry:l.entry,priorityPaths:[`/program.pl`,`/main.pl`],extensions:[`.pl`],fallbackToFirstFile:!1}),d=c(n,l.query),f=u?.path===d?.path?void 0:u,p=r(n,`/index.html`),m=[...n.files.filter(e=>e.path.endsWith(`.pl`)&&e.path!==d?.path&&e.path!==n.test).filter(e=>e.path!==f?.path),...f===void 0?[]:[f]].map(({path:e,content:t})=>({path:e,content:t})),h=m;if(l.scope!==void 0&&l.scope!==``){let e=s.get(l.scope)??new Map;e.set(l.index??0,m),s.set(l.scope,e),h=Array.from(e.entries()).sort(([e],[t])=>e-t).flatMap(([,e])=>e)}let g=new Map;for(let e of h){let t=g.get(e.path)??[];t.push(e.content),g.set(e.path,t)}let _=o([...g].map(([e,t])=>({path:e,content:t.join(`

`)}))),v=o(d?.content??``),y=p?.content??`<main id="prolog-output"></main>`;return{html:`
<!doctype html>
<html>
<head>
  <style>
    body {
      box-sizing: border-box;
      font-family: system-ui, sans-serif;
      ${p?``:`margin: 0; padding: 1rem;`}
    }

    pre[data-tp-prolog-output] {
      background: transparent;
      border: 0;
      color: inherit;
      margin-block: 0;
      overflow: auto;
      padding: 0;
      white-space: pre-wrap;
    }
  </style>
</head>
<body>
  ${y}
  ${e()}
  ${t()}
  <script type="module">
    const sources = ${_};
    const querySource = ${v};
    ${a()}

    function ensureOutput() {
      let output = document.querySelector('[data-tp-prolog-output]');

      if (output instanceof HTMLElement) {
        return output;
      }

      const target = document.querySelector('#prolog-output') ?? document.body;
      output = document.createElement('pre');
      output.setAttribute('data-tp-prolog-output', '');
      target.append(output);
      return output;
    }

    async function main() {
      const output = ensureOutput();
      output.textContent = 'Loading SWI-Prolog WASM...';

      let transcript = '';
      const append = text => { transcript += text; ensureOutput().textContent = transcript; window.tpPlaygroundReportHeight?.(); };
      const { prolog } = await loadSwipl(sources, append);

      const queries = splitPrologQueries(querySource);

      if (queries.length === 0) {
        if (!transcript) output.remove();
        return;
      }

      for (const query of queries) {
        append('?- ' + query + '\\n');

        let count = 0;
        let failed = false;

        try {
          await prolog.forEach('tp_runtime:run(Source, Text)', {Source:query}, answer => {
            count += 1;
            append(answer.Text + '\\n');
          });
        } catch (error) {
          const message = prologErrorMessage(error);
          if(!window.__tpInlineConsole) console.error(message);
          failed = true;
          append('ERROR: ' + message + '\\n');
        }

        if (count === 0 && !failed) {
          append('false.\\n');
        }

        append('\\n');
      }

      output.textContent = transcript.trimEnd();
      window.tpPlaygroundReportHeight?.();
    }

    main().catch((error) => {
      if(!window.__tpInlineConsole) console.error(error?.message ?? String(error));
      const output = ensureOutput();
      output.textContent = error?.message ?? String(error);
      window.tpPlaygroundReportHeight?.();
    });
  <\/script>
</body>
</html>
`}}function u(e){return`<pre><code class="language-prolog">${n(e)}</code></pre>`}export{l as buildPrologExecutionDocument,u as createPrologSourcePreview};
//# sourceMappingURL=prolog-execution-document.js.map