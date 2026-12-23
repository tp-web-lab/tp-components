function e(e){let t=Number(e);return Number.isFinite(t)&&t>0?t:1}function t(e){return e.replaceAll(`&`,`&amp;`).replaceAll(`"`,`&quot;`).replaceAll(`<`,`&lt;`).replaceAll(`>`,`&gt;`)}var n=[[`tpforeground`,`text-body`,`currentColor`],[`brand`,`brand-text-colorful`,`#7954b2`],[`neutral`,`neutral-text-colorful`,`#777777`],[`success`,`success-text-colorful`,`#29945d`],[`warning`,`warning-text-colorful`,`#c47c13`],[`danger`,`danger-text-colorful`,`#d34445`],[`info`,`info-text-colorful`,`#3382ce`]],r=new Map(Object.entries({black:`#000`,white:`#fff`,red:`#f00`,green:`#0f0`,blue:`#00f`,cyan:`#0ff`,magenta:`#f0f`,yellow:`#ff0`,gray:`#808080`,orange:`#ff8000`,purple:`#bf0040`,violet:`#800080`,pink:`#ffbfbf`,brown:`#bf8040`,lime:`#bfff00`,olive:`#808000`,teal:`#008080`,lightgray:`#bfbfbf`,darkgray:`#404040`}));function i(e){let t=[],i=[],a=new Map;function o(e,n){let r=t.length,a=[(13+r)%256,(27+Math.floor(r/256))%256,41],o=a.map(e=>e.toString(16).padStart(2,`0`)).join(``);t.push(`\\definecolor{${e}}{RGB}{${a.join(`,`)}}`);for(let e of[`stroke`,`fill`,`stop-color`])i.push(`svg [${e}="#${o}" i]{${e}:${n}}`)}for(let[e,,t]of n){let n=`var(--${e},${t})`;a.set(e,n),o(e,n)}let s=new Map,c=e=>a.get(e)??r.get(e);return{code:e.replace(/(\[|,|=\s*\{?|\\(?:color|textcolor|pagecolor|colorbox)\s*\{)(\s*)([a-zA-Z]+(?:!(?:\d+(?:\.\d+)?|\.\d+)(?:![a-zA-Z]+)?)+)(?=\s*[,}\]])/g,(e,t,n,r)=>{let i=r.split(`!`);if(!i.some(e=>a.has(e)))return e;let l=s.get(r);if(!l){let t=c(i[0]??``);if(!t)return e;for(let n=1;n<i.length;n+=2){let r=Number(i[n]),a=c(i[n+1]??`white`);if(!a||!Number.isFinite(r)||r>100)return e;t=`color-mix(in srgb, ${t} ${r}%, ${a})`}l=`tpmix${s.size}`,s.set(r,l),o(l,t)}return t+n+l}),definitions:t.join(`
`),styles:i.join(`
`)}}var a=960/72,o=class{host;assets;language;output;frame;timer;view;scale=1;fontScale=1;fontObserver;stopPalette;constructor(e,t,n=`en`){this.host=e,this.assets=t,this.language=n,this.output=e.ownerDocument.createElement(`div`),this.output.setAttribute(`data-tp-tikz-output`,``)}receive=e=>{let t=this.frame;if(!t?.contentWindow||e.source!==t.contentWindow||e.data?.type!==`tp-tikz`)return;if(e.data.error){this.fail(String(e.data.error));return}let n=e.data.height;typeof n==`number`&&Number.isFinite(n)&&n>0&&(t.style.height=Math.ceil(n)+`px`),e.data.ready===!0&&this.timer!==void 0&&(clearTimeout(this.timer),this.timer=void 0,this.host.removeAttribute(`aria-busy`),this.output.querySelector(`[role="status"]`)?.remove(),this.host.dispatchEvent(new CustomEvent(`tp-tikz-rendered`,{bubbles:!0})))};clear(){clearTimeout(this.timer),this.timer=void 0,this.stopPalette?.(),this.stopPalette=void 0,this.fontObserver?.disconnect(),this.fontObserver=void 0,this.fontScale=1,this.view?.removeEventListener(`message`,this.receive),this.view=void 0,this.frame=void 0,this.output.replaceChildren(),this.host.removeAttribute(`aria-busy`)}fail(e){this.clear();let t=this.host.ownerDocument.createElement(`p`);t.setAttribute(`role`,`alert`),t.textContent=`TikZ : `+e,this.output.append(t),this.host.dispatchEvent(new CustomEvent(`tp-tikz-error`,{bubbles:!0,detail:{message:e}}))}setLabel(e){this.frame&&(this.frame.title=e)}setScale(t){this.scale=e(t),this.sendScale()}sendScale(){this.frame?.contentWindow?.postMessage({type:`tp-tikz-scale`,scale:this.scale*this.fontScale},`*`)}followSlideFont(t){let n=this.host.ownerDocument.defaultView;if(!n||!this.host.closest(`.tp-beamer-player`)||(this.fontScale=e(Number.parseFloat(n.getComputedStyle(this.host).fontSize)/a),!n.ResizeObserver))return;let r=this.host.ownerDocument.createElement(`span`);r.setAttribute(`aria-hidden`,`true`),r.style.cssText=`position:absolute;visibility:hidden;pointer-events:none;width:1em;height:0;font:inherit`,this.output.append(r),this.fontObserver=new n.ResizeObserver(([e])=>{if(t!==this.frame||!e||e.contentRect.width<=0)return;let n=e.contentRect.width/a;n!==this.fontScale&&(this.fontScale=n,this.sendScale())}),this.fontObserver.observe(r)}followPalette(e){let t=this.host.ownerDocument.defaultView;if(!t)return;let r=n.map(([,e,t])=>{let n=this.host.ownerDocument.createElement(`span`);return n.hidden=!0,n.style.color=`var(--tp-${e},${t})`,this.output.append(n),n}),i=()=>{if(this.frame!==e)return;let n=r.map(e=>t.getComputedStyle(e).color);e.contentWindow?.postMessage({type:`tp-tikz-palette`,colors:n},`*`)},a=new t.MutationObserver(i);for(let e=this.host;e;e=e.parentElement)a.observe(e,{attributes:!0,attributeFilter:[`class`,`style`,`data-theme`]});let o=t.matchMedia?.(`(prefers-color-scheme: dark)`);o?.addEventListener?.(`change`,i),e.addEventListener(`load`,i),this.stopPalette=()=>{a.disconnect(),o?.removeEventListener?.(`change`,i),e.removeEventListener(`load`,i)}}render(r,a=``,o=`TikZ drawing`,s=1){if(this.clear(),a&&!/^[a-zA-Z0-9.,-]+$/.test(a)){this.fail(`Invalid library names`);return}if(!r.trim())return;this.scale=e(s);let c=i(r),l=(a?`\\usetikzlibrary{`+a+`}
`:``)+`\\begin{document}
`+c.definitions+`
\\color{tpforeground}
`+c.code,u=JSON.stringify(l).replaceAll(`<`,`\\u003c`),d=this.host.ownerDocument,f=d.createElement(`p`);f.setAttribute(`role`,`status`),f.textContent=this.language===`fr`?`Compilation TikZ…`:`Compiling TikZ…`;let p=d.createElement(`iframe`);p.title=o,p.setAttribute(`sandbox`,`allow-scripts`),p.style.cssText=`display:block;width:100%;height:1px;border:0;background:transparent;color-scheme:only light`,this.frame=p,this.view=d.defaultView??window,this.view.addEventListener(`message`,this.receive),this.host.setAttribute(`aria-busy`,`true`),this.output.replaceChildren(f),this.followSlideFont(p),this.followPalette(p),p.srcdoc=`<!doctype html><html><head><meta charset="utf-8">
<link rel="stylesheet" href="https://tikzjax.com/v1/fonts.css">
<link rel="stylesheet" href="${t(this.assets.fontsURL)}">
<style>html,body{margin:0;padding:0;color-scheme:only light}html,body,body>div,svg{background:transparent!important}body>div{display:block!important;margin-inline:auto;max-width:100%;height:auto!important}svg{position:static!important;width:100%;max-width:100%;height:auto;display:block}
svg text[fill="black"]{fill:inherit}
${c.styles}</style>
<script>
const send = data => parent.postMessage({type:'tp-tikz',...data}, '*');
addEventListener('error', event => send({error:event.message || ${this.language===`fr`?`'Chargement de TikZJax impossible.'`:`'Unable to load TikZJax.'`}}));
addEventListener('unhandledrejection', event => send({error:String(event.reason)}));
let scale = ${this.scale*this.fontScale};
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
  if (!window.document?.body) return;
  applyScale();
  const drawings = Array.from(document.querySelectorAll('body > div svg, body > svg'));
  if (drawings.length) send({ready:true,height:Math.max(1, ...drawings.map(drawing => drawing.getBoundingClientRect().bottom))});
};
addEventListener('message', event => {
  if (event.source !== parent) return;
  if (event.data?.type === 'tp-tikz-palette' && Array.isArray(event.data.colors)) {
    const names = ${JSON.stringify(n.map(([e])=>e))};
    names.forEach((name,index) => {
      const color = event.data.colors[index];
      if (typeof color === 'string' && color) document.documentElement.style.setProperty('--'+name,color);
    });
    return;
  }
  if (event.data?.type !== 'tp-tikz-scale') return;
  const next = Number(event.data.scale);
  scale = Number.isFinite(next) && next > 0 ? next : 1;
  report();
});
addEventListener('DOMContentLoaded', () => {
  const mutations = new MutationObserver(report);
  const resize = new ResizeObserver(report);
  mutations.observe(document.body,{childList:true,subtree:true});
  resize.observe(document.body);
  addEventListener('pagehide', event => {
    if (event.persisted) return;
    mutations.disconnect();
    resize.disconnect();
  });
  report();
  document.fonts.ready.then(report);
}, {once:true});
<\/script></head><body><script>
const input = document.createElement('script'); input.type='text/tikz'; input.textContent=${u}; document.body.append(input);
<\/script><script src="${t(this.assets.engineURL)}"><\/script></body></html>`,p.addEventListener(`load`,()=>{this.frame===p&&this.sendScale()}),this.timer=setTimeout(()=>{this.frame===p&&this.fail(this.language===`fr`?`Compilation trop longue ou ressources indisponibles. Modifiez le source pour réessayer.`:`Compilation timed out or resources are unavailable. Change the source to retry.`)},9e4),this.output.append(p)}};function s(e){return!e.trim()||/\\begin\s*\{tikzpicture\}/.test(e.replace(/(?<!\\)%[^\n]*/g,``))?e:`\\begin{tikzpicture}
`+e+`
\\end{tikzpicture}`}export{e as n,s as r,o as t};
//# sourceMappingURL=tikz-frame.js.map