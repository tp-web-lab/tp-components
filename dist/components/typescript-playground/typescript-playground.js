import{t as e}from"../../chunks/playground.js";import{createCommonRuntimeScript as t,createConsoleBridgeScript as n,createStaticBlobUrls as r,createTypescriptModuleBlobUrls as i}from"../playground/playground-build-utils.js";import{buildBrowserTestDocument as a}from"../playground/browser-test-document.js";import{TpTypescriptProject as o}from"./typescript-project.js";function s(e){return e===void 0?``:`
<script type="importmap">
${JSON.stringify(e,null,2)}
<\/script>
`}function c(e){return(e.findFile(`/index.html`)??e.findFile(`/index.htm`))?.content??`<main id="app"></main>`}var l=class extends e{get supportsTestExecution(){return!0}createEmptyProject(){return new o({name:`TypeScript project`,entry:`/main.ts`,files:[{path:`/index.html`,language:`html`,content:`<main id="app"></main>`},{path:`/main.ts`,language:`typescript`,content:`const app = document.querySelector('#app');

if (app instanceof HTMLElement) {
  app.innerHTML = '<h1>Hello TypeScript playground</h1>';
}

const message: string = 'Hello from TypeScript';
console.log(message);`}]})}createNewProject(){return this.createEmptyProject()}createClearProject(){return new o({name:`Untitled project`,files:[]})}normalizeProject(e){let t=e.clone();return(t.entry===void 0||t.entry===``)&&(t.entry=t.files.find(e=>e.path.endsWith(`.ts`))?.path??t.files.find(e=>e.path.endsWith(`.tsx`))?.path??t.files.find(e=>e.path.endsWith(`.js`))?.path??t.files[0]?.path),t}resolveEntry(e){return typeof e.entry==`string`&&e.findFile(e.entry)!==void 0?e.entry:e.files.find(e=>e.path.endsWith(`.ts`))?.path??e.files.find(e=>e.path.endsWith(`.tsx`))?.path??e.files.find(e=>e.path.endsWith(`.js`))?.path??null}getPlaygroundKind(){return`typescript`}getLanguageIconName(){return`file_type_typescript`}getLanguageHelp(){return`
      <h2>TypeScript</h2>
      <p>TypeScript ajoute un typage statique à JavaScript.</p>
      <ul>
        <li><a href="https://www.typescriptlang.org/docs/" target="_blank" rel="noreferrer">TypeScript documentation</a></li>
        <li><a href="https://developer.mozilla.org/docs/Web/JavaScript" target="_blank" rel="noreferrer">MDN JavaScript</a></li>
      </ul>
    `}getAdditionalToolbarMenuItems(){return`
      <li>
        Import map
        <ul>
          <li data-tp-playground-action="typescript-importmap-lit">Lit</li>
          <li data-tp-playground-action="typescript-importmap-shoelace">Shoelace</li>
          <li data-tp-playground-action="typescript-importmap-none">None</li>
        </ul>
      </li>
    `}handleAdditionalToolbarAction(e){switch(e){case`typescript-importmap-lit`:return this.setImportmap({imports:{lit:`https://cdn.jsdelivr.net/npm/lit@3/+esm`}}),!0;case`typescript-importmap-shoelace`:return this.setImportmap({imports:{"@shoelace-style/shoelace":`https://cdn.jsdelivr.net/npm/@shoelace-style/shoelace@2/+esm`}}),!0;case`typescript-importmap-none`:return this.setImportmap(void 0),!0;default:return!1}}createProjectFromExample(e,t){return new o({name:e.name??e.label??e.id??`TypeScript project`,entry:e.entry??`/main.ts`,test:e.test,importmap:e.importmap,files:t})}async buildExecutionDocument(e){let a=this.resolveEntry(e);if(a===null)throw Error(`No TypeScript entry file found.`);let o=r(e.files),l=await i(e.files,o,e.importmap),u=l.get(a);if(u===void 0)throw Error(`TypeScript module not built: ${a}`);let d=this.getAttribute(`execution-scope`)??``;return{html:`
<!doctype html>
<html>
<head>
  <meta charset="utf-8">
  ${s(e.importmap)}
</head>
<body>
  ${c(e)}
  ${t()}
  ${n()}
  <script type="module">
    const entryUrl = ${JSON.stringify(u)};
    const executionScope = ${JSON.stringify(d)};
    if (executionScope === '') {
      await import(entryUrl);
    } else {
      const owner = window.parent !== window ? window.parent : window;
      owner.__tpTypescriptNotebookRealms ??= new Map();
      let realm = owner.__tpTypescriptNotebookRealms.get(executionScope);
      if (!realm) {
        realm = owner.document.createElement('iframe');
        realm.hidden = true;
        owner.document.body.append(realm);
        owner.__tpTypescriptNotebookRealms.set(executionScope, realm);
      }
      const source = (await (await fetch(entryUrl)).text())
        .replace(/(^|\\n)(\\s*)(?:let|const)(\\s+)/g, '$1$2var$3')
        .replace(/^\\s*export\\s*\\{\\s*\\};?\\s*$/gm, '');
      // Bind after the asynchronous fetch so another cell cannot redirect synchronous output.
      realm.contentWindow.console = console;
      if (/^\\s*(?:import|export)\\b/m.test(source)) await import(entryUrl);
      else realm.contentWindow.eval(source);
    }
  <\/script>
</body>
</html>
`,cleanup:()=>{for(let e of o.values())URL.revokeObjectURL(e);for(let e of l.values())URL.revokeObjectURL(e)}}}async buildTestDocument(e){return a(e,{kind:`typescript`,defaultTest:`/main.test.ts`,importmap:e.importmap})}async setImportmap(e){this.syncProjectFromFilesystem();let t=this.getProject();this.setProject(new o({name:t.name,entry:t.entry,test:t.test,files:t.files,importmap:e})),await this.run()}};customElements.get(`tp-typescript-playground`)||customElements.define(`tp-typescript-playground`,l);export{l as TpTypescriptPlayground,o as TpTypescriptProject};
//# sourceMappingURL=typescript-playground.js.map