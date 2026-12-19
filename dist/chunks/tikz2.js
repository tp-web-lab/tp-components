import{resolveComponentSourceUrl as e}from"../utilities/source-url.js";import{fetchSourceFile as t}from"../utilities/source-file.js";import{componentScriptSelector as n}from"../utilities/component-script.js";import{dedent as r}from"../utilities/code.js";import{TpRenderable as i}from"../components/base/base.js";var a=``+new URL(`../fonts.css`,import.meta.url).href,o=``+new URL(`../tikzjax-tp.js`,import.meta.url).href,s=`tp-tikz{min-width:0;max-width:100%;display:block}tp-tikz>[data-tp-tikz-source]{display:none}tp-tikz>[data-tp-tikz-output]{min-width:0;max-width:100%;display:block}`,c=new URL(o,import.meta.url).href,l=new URL(a,import.meta.url).href,u=class extends i{static componentStyle={id:`tp-tikz-styles`,cssText:s};static get observedAttributes(){return[`src`,`value`,`libraries`,`label`,`scale`,`eager`]}revision=0;activated=!1;visibility;request;snapshot;frame;timer;source=``;output=document.createElement(`div`);receive=e=>{if(!this.frame?.contentWindow||e.source!==this.frame.contentWindow||e.data?.type!==`tp-tikz`)return;if(e.data.error){this.fail(String(e.data.error));return}let t=Number(e.data.height);Number.isFinite(t)&&t>0&&(this.frame.style.height=`${Math.ceil(t)}px`),e.data.ready&&this.hasAttribute(`aria-busy`)&&(clearTimeout(this.timer),this.removeAttribute(`aria-busy`),this.output.querySelector(`[role="status"]`)?.remove(),this.dispatchEvent(new CustomEvent(`tp-tikz-rendered`,{bubbles:!0})))};get eager(){return this.hasAttribute(`eager`)}set eager(e){this.toggleAttribute(`eager`,e)}get src(){return this.getAttribute(`src`)??``}set src(e){this.setAttribute(`src`,e)}get value(){return this.getAttribute(`value`)??this.snapshot??``}set value(e){this.setAttribute(`value`,e)}get libraries(){return this.getAttribute(`libraries`)??``}set libraries(e){this.setAttribute(`libraries`,e)}get scale(){let e=Number(this.getAttribute(`scale`)??1);return Number.isFinite(e)&&e>0?e:1}set scale(e){this.setAttribute(`scale`,String(e))}get label(){return this.getAttribute(`label`)??`TikZ drawing`}set label(e){this.setAttribute(`label`,e)}connectedCallback(){if(super.connectedCallback(),this.snapshot??=r(this.querySelector(n(this,`tp/tikz`))?.textContent??this.textContent??``),!this.output.isConnected){let e=this.querySelector(`:scope > [data-tp-tikz-source]`)||document.createElement(`div`);e.setAttribute(`data-tp-tikz-source`,``),e.setAttribute(`hidden`,``);for(let t of[...this.childNodes])t!==e&&t!==this.output&&e.append(t);this.output.setAttribute(`data-tp-tikz-output`,``),this.append(e,this.output)}window.addEventListener(`message`,this.receive),this.render()}disconnectedCallback(){this.visibility?.disconnect(),this.visibility=void 0,this.activated=!1,this.removeAttribute(`aria-busy`),this.revision++,this.request?.abort(),window.removeEventListener(`message`,this.receive),clearTimeout(this.timer),this.frame?.remove(),this.frame=void 0}attributeChangedCallback(e){if(!(e===`eager`&&this.activated)){if(e===`scale`){this.frame?.contentWindow?.postMessage({type:`tp-tikz-scale`,scale:this.scale},`*`);return}if(e===`label`){this.frame?this.frame.title=this.label:this.visibility&&(this.output.textContent=this.label);return}this.isConnected&&this.render()}}fail(e){clearTimeout(this.timer),this.removeAttribute(`aria-busy`);let t=document.createElement(`p`);t.setAttribute(`role`,`alert`),t.textContent=`TikZ : ${e}`,this.output.replaceChildren(t),this.frame=void 0,this.dispatchEvent(new CustomEvent(`tp-tikz-error`,{bubbles:!0,detail:{message:e}}))}async render(){if(!this.isConnected)return;if(!this.activated){if(!this.eager&&typeof IntersectionObserver<`u`){if(!this.visibility){this.output.textContent=this.label;let e=new IntersectionObserver(t=>{this.visibility!==e||!this.isConnected||t.some(e=>e.isIntersecting)&&(e.disconnect(),this.visibility=void 0,this.activated=!0,this.render())});this.visibility=e,e.observe(this)}return}this.visibility?.disconnect(),this.visibility=void 0,this.activated=!0}let n=++this.revision;this.request?.abort(),this.request=new AbortController,clearTimeout(this.timer),this.frame?.remove(),this.frame=void 0,this.setAttribute(`aria-busy`,`true`),this.output.textContent=`Loading TikZ…`;try{let r=this.value;if(this.src.trim()){let n=await t(e(this,this.src),{signal:this.request.signal});if(!n.ok)throw Error(`Unable to load TikZ (${n.status}).`);r=await n.text()}if(n!==this.revision||!this.isConnected)return;this.source=r,this.renderFrame()}catch(e){n===this.revision&&this.isConnected&&this.fail(e instanceof Error?e.message:String(e))}}renderFrame(){let e=this.getAttribute(`libraries`)??``;if(e&&!/^[a-zA-Z0-9.,-]+$/.test(e)){this.fail(`Invalid library names`);return}if(!this.source.trim()){this.output.replaceChildren(),this.frame=void 0,this.removeAttribute(`aria-busy`);return}let t=(e?`\\usetikzlibrary{${e}}\n`:``)+`\\begin{document}
`+this.source,n=JSON.stringify(t).replaceAll(`<`,`\\u003c`),r=document.createElement(`p`);r.setAttribute(`role`,`status`),r.textContent=`Compiling TikZ…`;let i=document.createElement(`iframe`);i.title=this.label,i.setAttribute(`sandbox`,`allow-scripts`),i.style.cssText=`display:block;width:100%;height:1px;border:0`,this.frame=i,this.setAttribute(`aria-busy`,`true`),i.srcdoc=`<!doctype html><html><head><meta charset="utf-8">
<link rel="stylesheet" href="https://tikzjax.com/v1/fonts.css">
<link rel="stylesheet" href="${l}">
<style>html,body{margin:0;padding:0}body>div{display:block!important;margin-inline:auto;max-width:100%;height:auto!important}svg{position:static!important;width:100%;max-width:100%;height:auto;display:block}</style>
<script>
const send = data => parent.postMessage({type:'tp-tikz',...data}, '*');
addEventListener('error', event => send({error:event.message || 'Unable to load TikZJax.'}));
addEventListener('unhandledrejection', event => send({error:String(event.reason)}));
let scale = ${this.scale};
const naturalWidths = new WeakMap();
const applyScale = () => {
  for (const drawing of document.querySelectorAll('body > div')) {
    if (!drawing.querySelector('svg')) continue;
    if (!naturalWidths.has(drawing)) naturalWidths.set(drawing, drawing.style.width);
    const width = naturalWidths.get(drawing);
    if (width) drawing.style.width = 'calc(' + width + ' * ' + scale + ')';
  }
};
const report = () => {
  applyScale();
  const drawings = Array.from(document.querySelectorAll('body > div svg'));
  if (drawings.length) send({ready:true,height:Math.max(1, ...drawings.map(drawing => drawing.getBoundingClientRect().bottom))});
};
addEventListener('message', event => {
  if (event.source !== parent || event.data?.type !== 'tp-tikz-scale') return;
  const next = Number(event.data.scale);
  scale = Number.isFinite(next) && next > 0 ? next : 1;
  report();
});
addEventListener('DOMContentLoaded', () => {
  new MutationObserver(report).observe(document.body,{childList:true,subtree:true});
  new ResizeObserver(report).observe(document.body);
  document.fonts.ready.then(report);
});
<\/script></head><body><script>
const input = document.createElement('script'); input.type='text/tikz'; input.textContent=${n}; document.body.append(input);
<\/script><script src="${c}"><\/script></body></html>`,i.addEventListener(`load`,()=>{this.frame===i&&i.contentWindow?.postMessage({type:`tp-tikz-scale`,scale:this.scale},`*`)}),this.output.replaceChildren(r,i),this.timer=setTimeout(()=>this.fail(`Compilation timed out or resources are unavailable. Change the source to retry.`),9e4)}};customElements.get(`tp-tikz`)||customElements.define(`tp-tikz`,u);export{u as t};
//# sourceMappingURL=tikz2.js.map