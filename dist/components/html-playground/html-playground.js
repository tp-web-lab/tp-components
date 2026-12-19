import{t as e}from"../../chunks/playground.js";import{createCommonRuntimeScript as t,createConsoleBridgeScript as n,createJavaScriptModuleBlobUrls as r,createStaticBlobUrls as i,injectBeforeBodyEnd as a,injectBeforeHeadEnd as o}from"../playground/playground-build-utils.js";import{buildBrowserTestDocument as s}from"../playground/browser-test-document.js";import{TpHtmlProject as c}from"./html-project.js";function l(e){return e===void 0?``:`<script type="importmap">${JSON.stringify(e,null,2)}<\/script>`}function u(e,t){if(t.startsWith(`http://`)||t.startsWith(`https://`)||t.startsWith(`data:`)||t.startsWith(`blob:`)||t.startsWith(`#`)||t.startsWith(`/`))return t;let n=e.split(`/`).filter(Boolean);n.pop();let r=[...n];for(let e of t.split(`/`))if(!(e===``||e===`.`)){if(e===`..`){r.pop();continue}r.push(e)}return`/${r.join(`/`)}`}function d(e,t,n){return e.replace(/\b(src|href)=["']([^"']+)["']/g,(e,r,i)=>{let a=u(t,i),o=n.get(a);return o===void 0?e:`${r}="${o}"`})}var f=class extends e{get supportsTestExecution(){return!0}getPlaygroundKind(){return`html`}createProjectFromExample(e,t){return new c({name:e.name??e.label??e.id??`HTML project`,entry:e.entry??`/index.html`,test:e.test,importmap:e.importmap,files:t})}createNewProject(){return new c({name:`HTML project`,entry:`/index.html`,files:[{path:`/index.html`,language:`html`,content:`
<link rel="stylesheet" href="/styles.css">
<script type="module" src="/main.js"><\/script>

<h1>Hello HTML playground</h1>
`},{path:`/style.css`,language:`css`,content:`body { font-family: system-ui, sans-serif; }`},{path:`/main.js`,language:`javascript`,content:`console.log("Hello");`}]})}createClearProject(){return new c({name:`Untitled project`,files:[]})}getLanguageIconName(){return`file_type_html`}getLanguageHelp(){return`
      <h2>HTML</h2>
      <p>HTML structures the document.</p>
      <ul>
        <li><a href="https://developer.mozilla.org/docs/Web/HTML" target="_blank" rel="noreferrer">MDN HTML</a></li>
        <li><a href="https://html.spec.whatwg.org/" target="_blank" rel="noreferrer">HTML Living Standard</a></li>
      </ul>
    `}getAdditionalToolbarMenuItems(){return`
      <li>
        Import maps
        <ul>
          <li data-tp-playground-action="html-importmap-lit">Lit</li>
          <li data-tp-playground-action="html-importmap-none">None</li>
        </ul>
      </li>
    `}async setImportmap(e){this.syncProjectFromFilesystem();let t=this.getProject();this.setProject(new c({...t.toJSON(),importmap:e})),await this.run()}handleAdditionalToolbarAction(e){return e===`html-importmap-lit`?(this.setImportmap({imports:{lit:`https://cdn.jsdelivr.net/npm/lit@3/+esm`}}),!0):e===`html-importmap-none`?(this.setImportmap(void 0),!0):!1}createEmptyProject(){return new c({name:`HTML project`,entry:`/index.html`,files:[{path:`/index.html`,language:`html`,content:`
<link rel="stylesheet" href="/styles.css">
<script type="module" src="/main.js"><\/script>

<h1>Hello HTML playground</h1>
`},{path:`/styles.css`,language:`css`,content:`body { font-family: system-ui, sans-serif; }`},{path:`/main.js`,language:`javascript`,content:`console.log("Hello from tp-html-playground");`}]})}normalizeProject(e){let t=e.clone();return(t.entry===void 0||t.entry===``)&&(t.entry=t.files.find(e=>e.path.endsWith(`.html`))?.path??t.files[0]?.path),t}resolveEntry(e){return typeof e.entry==`string`&&e.findFile(e.entry)!==void 0?e.entry:e.files.find(e=>e.path.endsWith(`.html`))?.path??e.files[0]?.path??null}async buildExecutionDocument(e){let s=this.resolveEntry(e);if(s===null)throw Error(`No HTML entry file found.`);let c=e.findFile(s);if(c===void 0)throw Error(`HTML entry file not found: ${s}`);let u=i(e.files),f=await r(e.files,u,e.importmap),p=()=>{for(let e of u.values())URL.revokeObjectURL(e);for(let e of f.values())URL.revokeObjectURL(e)},m=new Map([...u,...f]),h=d(c.content,s,m);return e.importmap!==void 0&&(h=o(h,l(e.importmap))),h=a(h,`
${t()}
${n()}
`),{html:h,cleanup:p}}async buildTestDocument(e){return s(e,{kind:`javascript`,defaultTest:`/main.test.js`,importmap:e.importmap})}};customElements.get(`tp-html-playground`)||customElements.define(`tp-html-playground`,f);export{f as TpHtmlPlayground,c as TpHtmlProject};
//# sourceMappingURL=html-playground.js.map