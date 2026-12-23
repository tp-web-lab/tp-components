import{t as e}from"./markdown-style-registry.js";import{n as t,r as n}from"./html2.js";function r(e,t=`math`){if(t===`math`&&!/^[0-9+\-*/^().,\s_a-zA-Z]+$/.test(e))throw Error(`Forbidden expression: ${e}`);let r=n(e,t);return t=>{let n=r(t);if(typeof n!=`number`||!Number.isFinite(n))throw Error(`Invalid result for: ${e}`);return n}}function i(e,t={}){return r(e)(t)}function a(e){let t=[],n=``,r=0;for(let i of e){if(i===`(`||i===`[`)r+=1;else if((i===`)`||i===`]`)&&(--r,r<0))throw Error(`Parenthèse fermante inattendue : ${e}`);i===`,`&&r===0?(t.push(n.trim()),n=``):n+=i}if(r!==0)throw Error(`Parenthèse non fermée : ${e}`);return t.push(n.trim()),t}function o(e){try{return i(e,{})}catch{throw Error(`Expression numérique invalide : ${e}`)}}function s(e){let t=e.match(/\[(.*)\]/);if(!t)throw Error(`Liste numérique invalide : ${e}`);let n=m(t,1).trim();if(n.length===0)throw Error(`Liste numérique vide : ${e}`);return a(n).map(e=>{if(e.length===0)throw Error(`Expression numérique invalide : ${e}`);return o(e)})}function c(e){let t=e.match(/\[(.*)\]/);if(!t)throw Error(`Plage invalide : ${e}`);let n=a(m(t,1).trim());if(n.length!==2||n.some(e=>e.length===0))throw Error(`Plage invalide : ${e}`);let r=n[0],i=n[1];if(r===void 0||i===void 0)throw Error(`Plage invalide : ${e}`);return[o(r),o(i)]}function l(e){let t=[],n=``,r=0,i=!1;for(let a of e){if(a===`"`&&(i=!i),i||a===`"`){n+=a;continue}if(a===`[`){r>0&&(n+=a),r+=1;continue}if(a===`]`){if(--r,r<0)throw Error(`Crochet fermant inattendu : ${e}`);r===0?(t.push(n.trim()),n=``):n+=a;continue}if(r===0){if(a.trim().length===0||a===`,`)continue;throw Error(`Liste de points invalide : ${e}`)}n+=a}if(r!==0)throw Error(`Crochet non fermé : ${e}`);return t}function u(e){let t=e.match(/^\s*"([^"]+)"\s*,\s*(.*)\s*$/);if(!t)throw Error(`Point invalide : [${e}]`);let n=m(t,1),r=a(m(t,2));if(r.length!==2&&r.length!==4||r.some(e=>e.length===0))throw Error(`Point invalide : [${e}]`);let i=r[0],s=r[1],c=r[2],l=r[3];if(i===void 0||s===void 0)throw Error(`Point invalide : [${e}]`);let u={label:n,x:o(i),y:o(s)};return c!==void 0&&l!==void 0&&(u.dx=o(c),u.dy=o(l)),u}function d(e){let t=e.match(/\[(.*)\]/);if(!t)throw Error(`Liste de points invalide : ${e}`);let n=m(t,1).trim();if(n.length===0)return[];let r=l(n);if(r.length===0)throw Error(`Liste de points invalide : ${e}`);return r.map(u)}function f(e){if(e===`solid`||e===`dashed`||e===`dotted`||e===`dash-dot`)return e;throw Error(`Style de trait invalide : ${e}`)}function p(e){let t=/^vectors\s*\[([\s\S]*)\]$/.exec(e);if(!t)throw Error(`Liste de vecteurs invalide : ${e}`);return l(m(t,1)).map(e=>{let t=/^"([^"]+)"\s*,\s*(.*)$/.exec(e);if(!t)throw Error(`Vecteur invalide : ${e}`);let n=a(m(t,2));if(n.length!==4&&n.length!==5)throw Error(`Vecteur invalide : ${e}`);let[r,i,s,c]=n.slice(0,4).map(o);if(r===void 0||i===void 0||s===void 0||c===void 0||![r,i,s,c,r+s,i+c].every(Number.isFinite))throw Error(`Vecteur invalide : ${e}`);let l=n[4],u=l===void 0?void 0:/^"([^"]+)"$/.exec(l);if(l!==void 0&&!u)throw Error(`Style de trait invalide : ${l}`);return{label:m(t,1),x:r,y:i,dx:s,dy:c,...u?{lineStyle:f(m(u,1))}:{}}})}function m(e,t){let n=e[t];if(n===void 0)throw Error(`Capture manquante à l'index ${t}`);return n}function h(e){let t=e.match(/"([^"]*)"/);if(!t)throw Error(`Chaîne invalide : ${e}`);return m(t,1)}function g(e){let t=[],n=e.trim();for(;n.startsWith(`"`);){let r=n.match(/^"([^"]+)"\s*(?:,\s*|$)/);if(!r||(t.push(m(r,1)),n=n.slice(r[0].length).trim(),r[0].trim().endsWith(`,`)&&n.length===0))throw Error(`Fonction invalide : [${e}]`)}if(n.length===0)return{values:t};if(!/^\[[^[\]]*\]$/.test(n))throw Error(`Intervalle de fonction invalide : ${n}`);let r=c(n);if(!r.every(Number.isFinite)||r[0]>=r[1])throw Error(`Intervalle de fonction invalide : ${n}`);return{values:t,range:r}}function _(e){let t=e.match(/^functions\s*\[([\s\S]*)\]$/);if(!t)throw Error(`Liste de fonctions invalide : ${e}`);let n=m(t,1).trim();if(n.startsWith(`[`))return l(n).map(e=>{let{values:t,range:n}=g(e);if(t.length!==2&&t.length!==3)throw Error(`Fonction invalide : [${e}]`);return{label:m(t,0),expression:m(t,1),...t.length===3?{lineStyle:f(m(t,2))}:{},...n?{range:n}:{}}});let{values:r,range:i}=g(n);if(n.length===0)return[];if(!r.length||i)throw Error(`Liste de fonctions invalide : ${e}`);return r.map(e=>({label:e,expression:e}))}function v(e){let t=e.match(/^functions\s*\[([\s\S]*)\]$/);if(!t)throw Error(`Liste de fonctions paramétriques invalide : ${e}`);return l(m(t,1)).map(e=>{let{values:t,range:n}=g(e),r=t.length===4?f(t.pop()??``):void 0;if(t.length!==2&&t.length!==3)throw Error(`Fonction paramétrique invalide : [${e}]`);let i=m(t,t.length-2),a=m(t,t.length-1);return{label:t.length===3?m(t,0):`{ x=${i}; y=${a} }`,...r?{lineStyle:r}:{},xExpression:i,yExpression:a,...n?{range:n}:{}}})}function y(e){let t=e.split(`
`).map(e=>e.trim()).filter(e=>e.length>0),n=[],r=[],i=0;for(let e of t){let t=[...e.matchAll(/\[/g)].length,a=[...e.matchAll(/\]/g)].length;if(r.length>0||e.startsWith(`functions`)||e.startsWith(`points`)||e.startsWith(`vectors`)||/^anim\s/.test(e)){r.push(e),i+=t-a,i===0&&(n.push(r.join(` `)),r=[]);continue}n.push(e)}if(r.length>0)throw Error(`Bloc incomplet : ${r.join(` `)}`);return n}function b(e){let t=/^curve\s+([A-Za-z_]\w*)\s*=\s*(function|polar|parametric)\((.*)\)\s*(?:style\s*=\s*([\w-]+))?$/.exec(e);if(!t)throw Error(`Invalid curve declaration: ${e}`);let n=m(t,1),r=m(t,2),i=a(m(t,3)),o=i.shift(),s=r===`function`?`x`:`t`;if(o!==s)throw Error(`Curve ${n} requires parameter ${s}.`);let l,u=i.at(-1);if(u&&/^range\s*=/.test(u)){i.pop();let e=u.replace(/^range\s*=\s*/,``);if(!/^\[[^[\]]*\]$/.test(e)||(l=c(e),!l.every(Number.isFinite)||l[0]>=l[1]))throw Error(`Invalid curve range: ${e}`)}if(i.length!==(r===`parametric`?2:1)||i.some(e=>!e||/[="']/.test(e)))throw Error(`Invalid expressions for curve ${n}.`);let d=t[4],p={label:n,...l?{range:l}:{},...d?{lineStyle:f(d)}:{}};return r===`parametric`?{kind:`xyParametricGraph`,...p,xExpression:i[0]??``,yExpression:i[1]??``}:{kind:r===`polar`?`xyPolarGraph`:`xyFunctionGraph`,...p,expression:i[0]??``}}function ee(e){return e.replace(/^(\s*)(x-axis|y-axis|x-ticks|y-ticks|legend-x|legend-y|grid|x-axis-at|y-axis-at|samples|anim|t-axis|theta-axis|functions|points|vectors)\s*=\s*/gm,`$1$2 `)}function x(e){if(!Array.isArray(e))throw Error(`anim requires a list of names or name groups.`);let t=new Set;return e.map(e=>{let n=Array.isArray(e)?e:[e];if(!n.length)throw Error(`anim groups must not be empty.`);for(let e of n){if(typeof e!=`string`||!e.trim()||t.has(e))throw Error(`anim requires unique, nonempty names across all steps.`);t.add(e)}return Array.isArray(e)?[...n]:e})}function S(e){let t=``,n=!1;for(let r=0;r<e.length;r++){let i=e[r]??``;if(n)t+=i,i===`\\`&&r+1<e.length?t+=e[++r]:i===`"`&&(n=!1);else if(e.startsWith(`<!--`,r)){let n=e.indexOf(`-->`,r+4);if(n<0)throw Error(`Unterminated HTML comment: expected -->.`);t+=e.slice(r,n+3).replace(/[^\r\n]/g,` `),r=n+2}else t+=i,i===`"`&&(n=!0)}return t}function C(e){e=S(e);let t=y(ee(e)).map(e=>e.trim()).filter(e=>e.length>0),n=t.filter(e=>/^curve\b/.test(e)).map(b),r=/^(?:label|title)\s*=|^(?:point|vector|curve)\s/.test(t[0]??``)||/^\s*(?:x-axis|y-axis|x-ticks|y-ticks|legend-x|legend-y|grid|x-axis-at|y-axis-at|samples|anim|t-axis|theta-axis|functions|points|vectors)\s*=/.test(e.trimStart()),i=n[0]?.kind??`xyFunctionGraph`,l=n.some(e=>e.kind!==i);if(!r&&t[0]===`xyMixedGraph`)throw Error(`Omit the graph header to mix named curves.`);if(!r&&n.some(e=>e.kind!==t[0]))throw Error(`Remove the graph header to use different curve kinds.`);let u=r?l?`xyMixedGraph`:i:t[0],f=[],g=[],C=!1,w={anim:[],title:void 0,legendX:void 0,legendY:void 0,xAxis:[-10,10],yAxis:[-10,10],xTicks:void 0,yTicks:void 0,points:[],samples:512},T=[0,Math.PI*2],E=[0,Math.PI*2],D=[],O=[];for(let e of t.slice(+!r))if(!/^curve\b/.test(e))if(/^(?:label|title)\s*=/.test(e)){if(C||w.title!==void 0)throw Error(`Duplicate figure label.`);let t=JSON.parse(e.slice(e.indexOf(`=`)+1).trim());if(typeof t!=`string`)throw Error(`Use label = "Figure title".`);w.title=t,C=!0}else if(/^point\b/.test(e)){let t=/^point\s+([A-Za-z_]\w*)\s*=\s*\((.*)\)$/.exec(e);if(!t)throw Error(`Invalid point declaration: ${e}`);let n=a(m(t,2));if(n.length!==2)throw Error(`Expected two coordinates: ${e}`);let[r,i]=n.map(o);if(r===void 0||i===void 0||!Number.isFinite(r)||!Number.isFinite(i))throw Error(`Invalid coordinates: ${e}`);f.push({label:m(t,1),x:r,y:i})}else if(/^vector\b/.test(e)){let t=/^vector\s+([A-Za-z_]\w*)\s*=\s*vector\(\s*([A-Za-z_]\w*)\s*,\s*([A-Za-z_]\w*)\s*\)$/.exec(e);if(!t)throw Error(`Use vector name = vector(A, B): ${e}`);g.push({label:m(t,1),from:m(t,2),to:m(t,3)})}else if(e.startsWith(`label`))throw Error(`Use label = "Figure title".`);else if(e.startsWith(`title`)){if(C)throw Error(`Duplicate figure label.`);w.title=h(e)}else if(e.startsWith(`legend-x`))w.legendX=h(e);else if(e.startsWith(`legend-y`))w.legendY=h(e);else if(e.startsWith(`grid`)){let t=e.slice(4).trim();if(t!==`both`&&t!==`horizontal`&&t!==`vertical`&&t!==`none`)throw Error(`Grille invalide : ${t}`);w.grid=t}else if(e.startsWith(`x-axis-at`))w.xAxisAt=o(e.slice(9).trim());else if(e.startsWith(`y-axis-at`))w.yAxisAt=o(e.slice(9).trim());else if(e.startsWith(`x-axis`))w.xAxis=c(e);else if(e.startsWith(`y-axis`))w.yAxis=c(e);else if(e.startsWith(`t-axis`))u===`xyPolarGraph`?E=c(e):T=c(e);else if(e.startsWith(`theta-axis`))E=c(e);else if(e.startsWith(`samples`))w.samples=Number(e.replace(`samples`,``).trim());else if(e.startsWith(`functions`)){if(u===`xyMixedGraph`)throw Error(`Use named curve declarations instead of a functions list in a mixed plot.`);u===`xyParametricGraph`?O=v(e):D=_(e)}else/^anim\s/.test(e)?w.anim=x(JSON.parse(e.slice(4).trim())):e.startsWith(`vectors`)?w.vectors=p(e):e.startsWith(`points`)?w.points=d(e):e.startsWith(`x-ticks`)?w.xTicks=s(e):e.startsWith(`y-ticks`)&&(w.yTicks=s(e));let k=new Set([...D,...O,...w.points??[],...w.vectors??[]].map(e=>e.label));for(let e of[...f,...g,...n]){if(k.has(e.label))throw Error(`Duplicate object name: ${e.label}`);k.add(e.label)}w.points=[...w.points??[],...f];let A=new Map(w.points.map(e=>[e.label,e]));for(let e of g){let t=A.get(e.from),n=A.get(e.to);if(!t||!n)throw Error(`Unknown endpoint for vector ${e.label}: ${t?e.to:e.from}`);let r=n.x-t.x,i=n.y-t.y;if(![r,i].every(Number.isFinite))throw Error(`Invalid vector: ${e.label}`);w.vectors??=[],w.vectors.push({label:e.label,x:t.x,y:t.y,dx:r,dy:i})}for(let e of(w.anim??[]).flat())if(!k.has(e))throw Error(`Unknown anim object: ${e}`);for(let[e,t,n]of[[`x-axis-at`,w.xAxisAt,w.yAxis],[`y-axis-at`,w.yAxisAt,w.xAxis]])if(t!==void 0&&(!Number.isFinite(t)||t<Math.min(...n)||t>Math.max(...n)))throw Error(`Position invalide pour ${e} : ${t}`);if(u===`xyMixedGraph`)return{...w,kind:u,thetaAxis:E,tAxis:T,functions:n};for(let{kind:e,...t}of n)`expression`in t?D.push(t):O.push(t);if(u===`xyFunctionGraph`&&D.length===0&&!w.vectors?.length&&!w.points?.length)throw Error(`Aucune fonction définie`);if(u===`xyParametricGraph`&&O.length===0&&!w.vectors?.length&&!w.points?.length)throw Error(`Aucune fonction paramétrique définie`);if(u===`xyPolarGraph`&&D.length===0&&!w.vectors?.length&&!w.points?.length)throw Error(`Aucune fonction polaire définie`);if(u===`xyFunctionGraph`)return{...w,kind:u,functions:D};if(u===`xyParametricGraph`)return{...w,kind:u,tAxis:T,functions:O};if(u===`xyPolarGraph`)return{...w,kind:u,thetaAxis:E,functions:D};throw Error(`Type de graphe inconnu : ${u}`)}function w(e=`solid`){switch(e){case`solid`:return``;case`dashed`:return`stroke-dasharray="6 4"`;case`dotted`:return`stroke-dasharray="0 5" stroke-linecap="round"`;case`dash-dot`:return`stroke-dasharray="6 4 0 4" stroke-linecap="round"`;default:throw Error(`Style de trait invalide : ${e}`)}}var T=900,E=520,D={left:(T-E)/2,top:70,right:710,bottom:590},O={x:D.left,y:D.bottom+70,lineHeight:16,itemGap:8,maxCharsPerLine:100},k={radius:4,labelDx:8,labelDy:-8},A=9;function j(e){return Math.abs(e)<1e-10?`0`:Number(e.toFixed(2)).toString()}function M(e,t,n=A){return n<2?[e]:Array.from({length:n},(r,i)=>e+(t-e)*i/(n-1))}function te(e){return e.xTicks??M(e.xAxis[0],e.xAxis[1])}function N(e){return e.yTicks??M(e.yAxis[0],e.yAxis[1])}function P(e,t){let[n,r]=t.xAxis;return D.left+(e-n)/(r-n)*(D.right-D.left)}function F(e,t){let[n,r]=t.yAxis;return D.bottom-(e-n)/(r-n)*(D.bottom-D.top)}function I(e,t){return e.x>=t.xAxis[0]&&e.x<=t.xAxis[1]&&e.y>=t.yAxis[0]&&e.y<=t.yAxis[1]}function ne(e,t){let n=t.kind??e.kind;return n===`xyPolarGraph`?`r = ${t.expression}`:n===`xyParametricGraph`?t.expression:`y = ${t.expression}`}function L(e,t){let n=ne(e,t);return t.label===t.expression||t.label===n?n:`${t.label} : ${n}`}function R(e){if(e.length<=O.maxCharsPerLine)return[e];let t=e.replaceAll(`; `,`;|`).replaceAll(`, `,`,|`).replaceAll(` }`,`|}`).replaceAll(` [`,`|[`).replaceAll(` y=`,`|y=`).replaceAll(` r=`,`|r=`).replaceAll(` : `,` : |`).split(`|`).filter(e=>e.length>0),n=[],r=``;for(let e of t){let t=r.length===0?e:`${r} ${e}`;t.length>O.maxCharsPerLine&&r.length>0?(n.push(r),r=e):r=t}return r.length>0&&n.push(r),n.flatMap(e=>{if(e.length<=O.maxCharsPerLine)return[e];let t=[];for(let n=0;n<e.length;n+=O.maxCharsPerLine)t.push(e.slice(n,n+O.maxCharsPerLine));return t})}function z(e,t){return e.points.filter(e=>I(e,t)).map((e,n)=>{let r=P(e.x,t),i=F(e.y,t);return`${n===0?`M`:`L`} ${r.toFixed(2)} ${i.toFixed(2)}`}).join(` `)}function B(e){let t=e.xAxisAt===void 0?D.bottom:F(e.xAxisAt,e),n=e.grid??`both`;return te(e).map(r=>{let i=P(r,e);return`
        <g>
          <line
            x1="${i}"
            y1="${t}"
            x2="${i}"
            y2="${t+6}"
            data-xy-axis="horizontal" stroke="#666"
          />
          ${n===`both`||n===`vertical`?`
          <line
            x1="${i}"
            y1="${D.top}"
            x2="${i}"
            y2="${D.bottom}"
            data-xy-grid="vertical" stroke="#eee"
          />
          `:``}
          <text data-xy-axis="horizontal"
            x="${i}"
            y="${t+22}"
            text-anchor="middle"
            font-size="11"
          >${j(r)}</text>
        </g>
      `}).join(``)}function V(e){let t=e.yAxisAt===void 0?D.left:P(e.yAxisAt,e),n=e.grid??`both`;return N(e).map(r=>{let i=F(r,e);return`
        <g>
          <line
            x1="${t-6}"
            y1="${i}"
            x2="${t}"
            y2="${i}"
            data-xy-axis="vertical" stroke="#666"
          />
          ${n===`both`||n===`horizontal`?`
          <line
            x1="${D.left}"
            y1="${i}"
            x2="${D.right}"
            y2="${i}"
            data-xy-grid="horizontal" stroke="#eee"
          />
          `:``}
          <text data-xy-axis="vertical"
            x="${t-10}"
            y="${i+4}"
            text-anchor="end"
            font-size="11"
          >${j(r)}</text>
        </g>
      `}).join(``)}function H(e){return(e.points??[]).filter(t=>I(t,e)).map(n=>{let r=P(n.x,e),i=F(n.y,e),a=n.dx??k.labelDx,o=n.dy??k.labelDy,s=t(n.label);return`
        <g class="tp-md-xy-graph-point-group" data-xy-object="${s}">
          <title>${t(`${n.label} (${j(n.x)}, ${j(n.y)})`)}</title>
          <circle
            class="tp-md-xy-graph-point"
            cx="${r.toFixed(2)}"
            cy="${i.toFixed(2)}"
            r="${k.radius}"
          />
          <text
            class="tp-md-xy-graph-point-label"
            x="${(r+a).toFixed(2)}"
            y="${(i+o).toFixed(2)}"
            font-size="12"
          >${s}</text>
        </g>
      `}).join(``)}function U(e,n){if(!e.vectors?.length)return``;let r=e.vectors.map((r,i)=>{let{x:a,y:o,dx:s,dy:c}=r;if(![a,o,s,c,a+s,o+c].every(Number.isFinite))throw Error(`Vecteur invalide`);let l=P(a,e),u=F(o,e),d=P(a+s,e),f=F(o+c,e),p=Math.hypot(d-l,f-u),m=Math.atan2(f-u,d-l)*180/Math.PI,h=Math.min(10,p/2),g=`hsl(${(n+i)*75%360} 70% 40%)`,_=w(r.lineStyle);return`<g data-xy-object="${t(r.label)}" class="tp-md-xy-graph-vector" fill="${g}" stroke="${g}">
   <title>${t(`${r.label}: (${a}, ${o}) → (${a+s}, ${o+c})`)}</title>
   ${p===0?`<circle cx="${l}" cy="${u}" r="3" />`:`<line x1="${l}" y1="${u}" x2="${d}" y2="${f}" stroke-width="2" ${_}/>
   <path d="M 0 0 L ${-h} ${-h/2} L ${-h} ${h/2} Z" transform="translate(${d} ${f}) rotate(${m})" stroke="none" />`}
   <text x="${d+8}" y="${f-8}" font-size="12" stroke="none">${t(r.label)}</text>
  </g>`}).join(``);return`<svg x="${D.left}" y="${D.top}" width="${E}" height="${E}" viewBox="${D.left} ${D.top} ${E} ${E}" overflow="hidden">${r}</svg>`}function W(e,t,n){let r=O.y;for(let i of t.slice(0,n)){let t=R(L(e,i)).length;r+=t*O.lineHeight+O.itemGap}return r}function G(e,n){return n.map((r,i)=>{let a=W(e,n,i),o=`hsl(${i*75%360} 70% 40%)`,s=L(e,r),c=R(s).map((e,n)=>`
            <text
              x="${O.x+42}"
              y="${a+4+n*O.lineHeight}"
              font-size="12"
            >${t(e)}</text>
          `).join(``);return`
        <g data-xy-legend="" data-xy-object="${t(r.label)}">
          <title>${t(s)}</title>
          <line
            x1="${O.x}"
            y1="${a}"
            x2="${O.x+32}"
            y2="${a}"
            stroke="${o}"
            stroke-width="2"
            ${w(r.lineStyle)}
          />
          ${c}
        </g>
      `}).join(``)}function K(e,n){let r=e.xAxisAt??0,i=e.yAxisAt??0;for(let[t,n]of[[e.xAxisAt,e.yAxis],[e.yAxisAt,e.xAxis]])if(t!==void 0&&(!Number.isFinite(t)||t<Math.min(...n)||t>Math.max(...n)))throw Error(`Position d'axe hors du domaine du graphe`);let a=P(i,e),o=F(r,e),s=e.yAxisAt===void 0?D.left:a,c=e.xAxisAt===void 0?D.bottom:o,l=n.map((n,r)=>{let i=z(n,e),a=`hsl(${r*75%360} 70% 40%)`;return`
        <path data-xy-object="${t(n.label)}"
          d="${i}"
          fill="none"
          stroke="${a}"
          stroke-width="2"
            ${w(n.lineStyle)}
        />
      `}).join(``),u=s-50,d=(D.top+D.bottom)/2;return`
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 ${T} ${T}"
      role="img"
    >
      <rect width="100%" height="100%" fill="white" />

      ${e.title?`<text x="${(D.left+D.right)/2}" y="28" text-anchor="middle" font-size="36">${t(e.title)}</text>`:``}

      <rect
        x="${D.left}"
        y="${D.top}"
        width="${D.right-D.left}"
        height="${D.bottom-D.top}"
        fill="none"
        stroke="#999"
      />

      ${B(e)}
      ${V(e)}

      ${e.yAxis[0]<=r&&e.yAxis[1]>=r?`<line data-xy-axis="horizontal" x1="${D.left}" y1="${o}" x2="${D.right}" y2="${o}" stroke="#aaa" />`:``}

      ${e.xAxis[0]<=i&&e.xAxis[1]>=i?`<line data-xy-axis="vertical" x1="${a}" y1="${D.top}" x2="${a}" y2="${D.bottom}" stroke="#aaa" />`:``}

      ${l}
      ${U(e,n.length)}
      ${H(e)}

      ${e.legendX?`<text data-xy-axis="horizontal" x="${(D.left+D.right)/2}" y="${c+44}" text-anchor="middle">${t(e.legendX)}</text>`:``}

      ${e.legendY?`<text data-xy-axis="vertical"
              x="${u}"
              y="${d}"
              transform="rotate(-90 ${u} ${d})"
              text-anchor="middle"
            >${t(e.legendY)}</text>`:``}

      ${G(e,n)}
    </svg>
  `}function q(e){try{return r(e)}catch{return}}function J(e,t,n,r){return r<=1?e:e+(t-e)*n/(r-1)}function Y(e,t){if(!e)return t;if(e.length!==2||!e.every(Number.isFinite)||e[0]>=e[1])throw Error(`Intervalle de fonction invalide`);return e}function X(e,{label:t,expression:n,range:r,lineStyle:i}){let a=[],o=q(n);if(!o)return{label:t,expression:n,points:a,...i?{lineStyle:i}:{}};let s=Y(r,e.xAxis),c=r?Math.max(s[0],Math.min(...e.xAxis)):s[0],l=r?Math.min(s[1],Math.max(...e.xAxis)):s[1];if(r&&c>l)return{label:t,expression:n,points:a,...i?{lineStyle:i}:{}};for(let t=0;t<e.samples;t+=1){let n=J(c,l,t,e.samples);try{let e=o({x:n});Number.isFinite(e)&&a.push({x:n,y:e})}catch{}}return{label:t,expression:n,points:a,...i?{lineStyle:i}:{}}}function Z(e,{label:t,xExpression:n,yExpression:r,range:i,lineStyle:a}){let o=[],s=`{ x = ${n}; y = ${r} }`,c=q(n),l=q(r);if(!c||!l)return{label:t,expression:s,points:o,...a?{lineStyle:a}:{}};let u=Y(i,e.tAxis);for(let t=0;t<e.samples;t+=1){let n=J(u[0],u[1],t,e.samples);try{let e=c({t:n}),t=l({t:n});Number.isFinite(e)&&Number.isFinite(t)&&o.push({x:e,y:t})}catch{}}return{label:t,expression:s,points:o,...a?{lineStyle:a}:{}}}function Q(e,{label:t,expression:n,range:r,lineStyle:i}){let a=[],o=q(n);if(!o)return{label:t,expression:n,points:a,...i?{lineStyle:i}:{}};let s=Y(r,e.thetaAxis);for(let t=0;t<e.samples;t+=1){let n=J(s[0],s[1],t,e.samples);try{let e=o({t:n}),t=e*Math.cos(n),r=e*Math.sin(n);Number.isFinite(t)&&Number.isFinite(r)&&a.push({x:t,y:r})}catch{}}return{label:t,expression:n,points:a,...i?{lineStyle:i}:{}}}function re(e){switch(e.kind){case`xyFunctionGraph`:return e.functions.map(t=>X(e,t));case`xyParametricGraph`:return e.functions.map(t=>Z(e,t));case`xyPolarGraph`:return e.functions.map(t=>Q(e,t));case`xyMixedGraph`:return e.functions.map(t=>({...t.kind===`xyParametricGraph`?Z(e,t):t.kind===`xyPolarGraph`?Q(e,t):X(e,t),kind:t.kind}));default:return[]}}var ie=`tp-md-xy-plot-styles`,$=!1,ae=`
.tp-md-xy-plot {
  position: relative;

  display: block;
  inline-size: min(100%, 900px);
  margin-block: 1rem;
  margin-inline: auto;
}

.tp-md-xy-plot-preview {
  inline-size: 100%;
}

.tp-md-xy-plot svg {
  display: block;
  inline-size: 100%;
  block-size: auto;
}

.tp-md-xy-plot .tp-md-xy-graph-point {
  fill: #333;
  stroke: white;
  stroke-width: 1.5;
}

.tp-md-xy-plot .tp-md-xy-graph-point-label {
  fill: #333;
  font-size: 12px;
  font-family: system-ui, sans-serif;
}

.tp-md-xy-plot-zoom-button {
  position: absolute;
  inset-block-start: 0.5rem;
  inset-inline-end: 0.5rem;
  z-index: 1;

  display: inline-flex;
  align-items: center;
  justify-content: center;

  padding-block: 0.35rem;
  padding-inline: 0.65rem;

  border: 1px solid color-mix(in srgb, CanvasText 25%, transparent);
  border-radius: 999px;

  background: color-mix(in srgb, Canvas 88%, transparent);
  color: CanvasText;

  font: inherit;
  font-size: 0.875rem;
  line-height: 1.2;

  cursor: pointer;
}

.tp-md-xy-plot-zoom-button:hover {
  background: color-mix(in srgb, CanvasText 8%, Canvas 92%);
}

.tp-md-xy-plot-dialog {
  inline-size: min(96vw, 1200px);
  max-inline-size: 1200px;
  max-block-size: 92vh;
  padding: 1rem;

  border: 1px solid color-mix(in srgb, CanvasText 18%, transparent);
  border-radius: 1rem;

  background: Canvas;
  color: CanvasText;
}

.tp-md-xy-plot-dialog::backdrop {
  background: color-mix(in srgb, black 55%, transparent);
}

.tp-md-xy-plot-dialog-header {
  display: flex;
  justify-content: flex-end;
  margin-block-end: 0.75rem;
}

.tp-md-xy-plot-close-button {
  padding-block: 0.35rem;
  padding-inline: 0.65rem;

  border: 1px solid color-mix(in srgb, CanvasText 25%, transparent);
  border-radius: 999px;

  background: Canvas;
  color: CanvasText;

  font: inherit;
  font-size: 0.875rem;
  line-height: 1.2;

  cursor: pointer;
}

.tp-md-xy-plot-dialog-content {
  overflow: auto;
}

.tp-md-xy-plot-dialog-content svg {
  inline-size: 100%;
  min-inline-size: 900px;
  block-size: auto;
}

.tp-md-xy-plot-error {
  margin: 0;
  padding: 1rem;
  overflow-x: auto;

  border: 1px solid color-mix(in srgb, red 45%, transparent);
  border-radius: 0.75rem;

  background: color-mix(in srgb, red 8%, Canvas 92%);
  color: CanvasText;
}
`;function oe(t){e(ie,ae),se(),ce(t)}function se(){$||typeof document>`u`||($=!0,document.addEventListener(`click`,e=>{let t=e.target;if(!(t instanceof HTMLElement))return;let n=t.closest(`.tp-md-xy-plot-zoom-button`);if(!(n instanceof HTMLButtonElement))return;let r=n.closest(`.tp-md-xy-plot`);if(!(r instanceof HTMLElement))return;let i=r.querySelector(`.tp-md-xy-plot-dialog`);i instanceof HTMLDialogElement&&i.showModal()}))}function ce(e){let t=e.renderer.rules.fence;e.renderer.rules.fence=(e,n,r,i,a)=>{let o=e[n];return o===void 0?``:de(o.info).name===`xy-plot`?(o.attrJoin(`class`,`tp-md-xy-plot`),le(o,a)):typeof t==`function`?t(e,n,r,i,a):a.renderToken(e,n,r)}}function le(e,t){try{let n=C(e.content),r=K(n,re(n));return`
<figure${t.renderAttrs(e)}>
  <button
    type="button"
    class="tp-md-xy-plot-zoom-button"
    aria-label="Zoom graph"
  >Zoom</button>

  <div class="tp-md-xy-plot-preview">
    ${r}
  </div>

  <dialog class="tp-md-xy-plot-dialog" aria-label="Zoomed graph">
    <form class="tp-md-xy-plot-dialog-header" method="dialog">
      <button type="submit" class="tp-md-xy-plot-close-button">Close</button>
    </form>

    <div class="tp-md-xy-plot-dialog-content">
      ${r}
    </div>
  </dialog>
</figure>
`}catch(n){return`
<figure${t.renderAttrs(e)}>
  ${ue(n)}
</figure>
`}}function ue(e){return`
<pre class="tp-md-xy-plot-error" role="alert"><code>${fe(e instanceof Error?e.message:String(e))}</code></pre>
`}function de(e){let t=e.trim(),n=t.search(/\s/);return n===-1?{name:t,args:``}:{name:t.slice(0,n),args:t.slice(n+1).trim()}}function fe(e){return e.replaceAll(`&`,`&amp;`).replaceAll(`<`,`&lt;`).replaceAll(`>`,`&gt;`).replaceAll(`"`,`&quot;`).replaceAll(`'`,`&#39;`)}export{oe as default};
//# sourceMappingURL=xy-plot3.js.map