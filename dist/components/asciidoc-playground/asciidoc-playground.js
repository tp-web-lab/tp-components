import{t as e}from"../../chunks/playground.js";import{buildAsciidocExecutionDocument as t}from"./asciidoc-execution-document.js";import{TpAsciidocProject as n}from"./asciidoc-project.js";var r=[{id:`asciidoctor-glossary`,label:`asciidoctor-glossary`,url:`/extensions/asciidoc/asciidoctor-glossary/glossary.js`,enabled:!0}],i=class extends e{get exampleCategory(){return`playgrounds`}get exampleGroup(){return`asciidoc`}createEmptyProject(){return new n({name:`AsciiDoc project`,entry:`/index.adoc`,files:[{path:`/index.adoc`,language:`asciidoc`,content:`= Hello AsciiDoc

This document is rendered with Asciidoctor.js.

include::partials/details.adoc[]`},{path:`/partials/details.adoc`,language:`asciidoc`,content:`== Included section

This section comes from another project file.`}]})}createNewProject(){return this.createEmptyProject()}createClearProject(){return new n({name:`Untitled project`,files:[]})}normalizeProject(e){let t=e.clone();return(t.entry===void 0||t.entry===``)&&(t.entry=t.files.find(e=>e.path.endsWith(`.adoc`))?.path??t.files.find(e=>e.path.endsWith(`.asciidoc`))?.path??t.files[0]?.path),t}resolveEntry(e){return typeof e.entry==`string`&&e.findFile(e.entry)!==void 0?e.entry:e.files.find(e=>e.path===`/index.adoc`)?.path??e.files.find(e=>e.path===`/main.adoc`)?.path??e.files.find(e=>e.path.endsWith(`.adoc`))?.path??e.files.find(e=>e.path.endsWith(`.asciidoc`))?.path??null}getPlaygroundKind(){return`asciidoc`}getLanguageIconName(){return`file_type_asciidoc`}getLanguageHelp(){return`
      <h2>AsciiDoc</h2>
      <p>AsciiDoc est rendu dans le navigateur avec Asciidoctor.js.</p>
      <ul>
        <li><a href="https://docs.asciidoctor.org/asciidoc/latest/" target="_blank" rel="noreferrer">AsciiDoc syntax</a></li>
        <li><a href="https://docs.asciidoctor.org/asciidoctor.js/latest/" target="_blank" rel="noreferrer">Asciidoctor.js</a></li>
        <li><a href="https://docs.asciidoctor.org/asciidoctor/latest/extensions/" target="_blank" rel="noreferrer">Extensions</a></li>
      </ul>
    `}getAdditionalToolbarMenuItems(){return`
      <li>
        Extensions
        <ul>
          ${r.map(e=>`
              <li data-tp-playground-action="asciidoc-extension-${e.id}">
                ${e.label}
              </li>
            `).join(``)}
          <li data-tp-playground-action="asciidoc-extension-none">None</li>
        </ul>
      </li>
    `}handleAdditionalToolbarAction(e){if(e===`asciidoc-extension-none`)return this.setExtensions(void 0),!0;if(!e.startsWith(`asciidoc-extension-`))return!1;let t=e.slice(19),n=r.find(e=>e.id===t);return n===void 0?!1:(this.setExtensions([{...n,enabled:!0}]),!0)}createProjectFromExample(e,t){let r=e;return new n({name:e.name??e.label??e.id??`AsciiDoc project`,entry:e.entry??`/index.adoc`,test:e.test,attributes:typeof r.attributes==`object`&&r.attributes!==null?r.attributes:void 0,extensions:Array.isArray(r.extensions)?r.extensions.filter(e=>typeof e==`object`&&!!e&&typeof e.id==`string`&&typeof e.label==`string`&&typeof e.url==`string`):void 0,files:t})}async buildExecutionDocument(e){return t(e,{entry:this.resolveEntry(e)??void 0})}async setExtensions(e){this.syncProjectFromFilesystem();let t=this.getProject();this.setProject(new n({name:t.name,entry:t.entry,test:t.test,files:t.files,attributes:t.attributes,extensions:e})),await this.run()}};customElements.get(`tp-asciidoc-playground`)||customElements.define(`tp-asciidoc-playground`,i);export{i as TpAsciidocPlayground,n as TpAsciidocProject};
//# sourceMappingURL=asciidoc-playground.js.map