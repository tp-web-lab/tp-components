import{chooseSaveTarget as e,saveBlob as t}from"../../utilities/save-file.js";import{TpGraphicViewer as n}from"../markup-viewer/graphic-viewer.js";import{configureLanguageHelp as r,showViewerLanguageHelp as i}from"../markup-viewer/language-help.js";import{t as a}from"../../chunks/metronome2.js";import{syncSetting as o}from"./sync-setting.js";var s=`
<article>
<h3>Prompt sheet</h3>
<pre><code>song: Rehearsal
tempo: 120 n
signature: 5/4 (3+2)
accentuation: 0.5
start: 10
increment: 5
fade: 500
gap: 1
loop: false
words:
  First verse: 8
  Chorus</code></pre>
<p>After the tempo, use <code>q</code> or <code>n</code> for a quarter, <code>dq</code> or <code>np</code> for a dotted quarter, and <code>e</code> or <code>c</code> for an eighth. For example, <code>tempo: 60 np</code> counts 60 dotted quarters per minute.</p>
<p>Alternatively, choose <code>tempo-unit: 1/4</code> (quarter, default), <code>3/8</code> (dotted quarter) or <code>1/8</code> (eighth). In 6/8 at 60 dotted quarters per minute, three clicks take one second. The first phrase appears on beat <code>start</code>, counting from 1. By default it appears on the final beat of the second measure.</p>
<p>In <code>5/4 (3+2)</code>, beat 1 has the strongest, brightest click and beat 4 has a secondary accent. Set <code>accentuation</code> from 0 (silent) to 1 (normal) for other beats. The default is 0.5. Omit the groups for ordinary playback.</p>
<p>Each line below <code>words</code> is one phrase. An optional beat count after the colon overrides <code>increment</code> for that phrase. The default is one measure.</p>
<p>Use <code>: 5</code> for five beats without words or <code>:</code> for the default number of beats. The clicks continue.</p>
<p>Set <code>fade</code> in milliseconds and <code>gap</code> in beats with no visible prompt. Enable <code>loop</code> to repeat from the count-in.</p>
<p>Choose Run to apply editor changes. Open Settings next to Play and check the tools to show in the toolbar. Tick displays the current beat. During playback, BPM, Unit, Signature, Accentuation and Loop update the editable source automatically. Choose Save as to keep your changes.</p>
</article>`,c=class extends n{viewerClassName=`tp-metronome-viewer`;rendererTag=`tp-metronome`;get sourceLabel(){return`Metronome`}options=[`accentuation`,`tempo-unit`,`song`];static get observedAttributes(){return[...n.observedAttributes,`song`,`accentuation`,`tempo-unit`]}loadButton;fileInput;revision=0;attributeChangedCallback(e){super.attributeChangedCallback(e),e===`readonly`&&this.loadButton?.toggleAttribute(`disabled`,this.readonly)}disposeViewer(){super.disposeViewer(),this.revision++}setContent(e,t){super.setContent(e,t),e instanceof a&&e.addEventListener(`tp-metronome-change`,t=>{if(this.readonly||!this.contains(e)||t.target!==e)return;let{name:n}=t.detail;this.syncPreviewSource(o(this.getValue(),n,e))})}configureControls(e){r(this,`Metronome cheat sheet`,()=>this.showLanguageHelp());let t=document.createElement(`input`);t.type=`file`,t.accept=`.song,.txt`,t.hidden=!0,this.fileInput=t;let n=document.createElement(`span`);n.setAttribute(`role`,`alert`);let i=e=>{n.textContent=``,e.catch(e=>{n.textContent=e instanceof Error?e.message:String(e)})};t.addEventListener(`change`,()=>{let e=t.files?.[0];t.value=``,e&&i(this.load(e))});let a=(e,t,n)=>{let r=document.createElement(`tp-icon-button`);return r.setAttribute(`name`,e),r.setAttribute(`label`,t),r.setAttribute(`size`,`s`),r.title=t,r.addEventListener(`click`,()=>i(n())),r};this.loadButton=a(`file-download`,`Load`,()=>this.load()),this.loadButton.toggleAttribute(`disabled`,this.readonly),e.append(a(`file-upload-as`,`Save as`,()=>this.saveAs()),this.loadButton,t,n)}async saveAs(){let n=this.getValue(),r=await e({suggestedName:`metronome.song`,description:`Metronome prompt sheet`,extension:`.song`,mimeType:`text/plain`});r&&await t(new Blob([n],{type:`text/plain;charset=utf-8`}),r)}async load(e){if(this.readonly)return;if(!e){this.fileInput?.click();return}if(!/\.(?:song|txt)$/i.test(e.name))throw Error(`Choose a .song or .txt file.`);let t=++this.revision,n=await e.text();this.readonly||this.revision!==t||await this.setValue(n)}showLanguageHelp(){i(this,s)}};customElements.get(`tp-metronome-viewer`)||customElements.define(`tp-metronome-viewer`,c);export{c as TpMetronomeViewer};
//# sourceMappingURL=metronome-viewer.js.map