import{n as e}from"./html.js";import{n as t,t as n}from"./expression.js";function r(e){let t=[],n=``,r=0;for(let i of e){if(i===`(`||i===`[`)r+=1;else if((i===`)`||i===`]`)&&(--r,r<0))throw Error(`Parenthèse fermante inattendue : ${e}`);i===`,`&&r===0?(t.push(n.trim()),n=``):n+=i}if(r!==0)throw Error(`Parenthèse non fermée : ${e}`);return t.push(n.trim()),t}function i(e){try{return t(e,{})}catch{throw Error(`Expression numérique invalide : ${e}`)}}function a(e){let t=e.match(/\[(.*)\]/);if(!t)throw Error(`Liste numérique invalide : ${e}`);let n=f(t,1).trim();if(n.length===0)throw Error(`Liste numérique vide : ${e}`);return r(n).map(e=>{if(e.length===0)throw Error(`Expression numérique invalide : ${e}`);return i(e)})}function o(e){let t=e.match(/\[(.*)\]/);if(!t)throw Error(`Plage invalide : ${e}`);let n=r(f(t,1).trim());if(n.length!==2||n.some(e=>e.length===0))throw Error(`Plage invalide : ${e}`);let a=n[0],o=n[1];if(a===void 0||o===void 0)throw Error(`Plage invalide : ${e}`);return[i(a),i(o)]}function s(e){let t=[],n=``,r=0,i=!1;for(let a of e){if(a===`"`&&(i=!i),i||a===`"`){n+=a;continue}if(a===`[`){r>0&&(n+=a),r+=1;continue}if(a===`]`){if(--r,r<0)throw Error(`Crochet fermant inattendu : ${e}`);r===0?(t.push(n.trim()),n=``):n+=a;continue}if(r===0){if(a.trim().length===0||a===`,`)continue;throw Error(`Liste de points invalide : ${e}`)}n+=a}if(r!==0)throw Error(`Crochet non fermé : ${e}`);return t}function c(e){let t=e.match(/^\s*"([^"]+)"\s*,\s*(.*)\s*$/);if(!t)throw Error(`Point invalide : [${e}]`);let n=f(t,1),a=r(f(t,2));if(a.length!==2&&a.length!==4||a.some(e=>e.length===0))throw Error(`Point invalide : [${e}]`);let o=a[0],s=a[1],c=a[2],l=a[3];if(o===void 0||s===void 0)throw Error(`Point invalide : [${e}]`);let u={label:n,x:i(o),y:i(s)};return c!==void 0&&l!==void 0&&(u.dx=i(c),u.dy=i(l)),u}function l(e){let t=e.match(/\[(.*)\]/);if(!t)throw Error(`Liste de points invalide : ${e}`);let n=f(t,1).trim();if(n.length===0)return[];let r=s(n);if(r.length===0)throw Error(`Liste de points invalide : ${e}`);return r.map(c)}function u(e){if(e===`solid`||e===`dashed`||e===`dotted`||e===`dash-dot`)return e;throw Error(`Style de trait invalide : ${e}`)}function d(e){let t=/^vectors\s*\[([\s\S]*)\]$/.exec(e);if(!t)throw Error(`Liste de vecteurs invalide : ${e}`);return s(f(t,1)).map(e=>{let t=/^"([^"]+)"\s*,\s*(.*)$/.exec(e);if(!t)throw Error(`Vecteur invalide : ${e}`);let n=r(f(t,2));if(n.length!==4&&n.length!==5)throw Error(`Vecteur invalide : ${e}`);let[a,o,s,c]=n.slice(0,4).map(i);if(a===void 0||o===void 0||s===void 0||c===void 0||![a,o,s,c,a+s,o+c].every(Number.isFinite))throw Error(`Vecteur invalide : ${e}`);let l=n[4],d=l===void 0?void 0:/^"([^"]+)"$/.exec(l);if(l!==void 0&&!d)throw Error(`Style de trait invalide : ${l}`);return{label:f(t,1),x:a,y:o,dx:s,dy:c,...d?{lineStyle:u(f(d,1))}:{}}})}function f(e,t){let n=e[t];if(n===void 0)throw Error(`Capture manquante à l'index ${t}`);return n}function p(e){let t=e.match(/"([^"]*)"/);if(!t)throw Error(`Chaîne invalide : ${e}`);return f(t,1)}function m(e){let t=[],n=e.trim();for(;n.startsWith(`"`);){let r=n.match(/^"([^"]+)"\s*(?:,\s*|$)/);if(!r||(t.push(f(r,1)),n=n.slice(r[0].length).trim(),r[0].trim().endsWith(`,`)&&n.length===0))throw Error(`Fonction invalide : [${e}]`)}if(n.length===0)return{values:t};if(!/^\[[^[\]]*\]$/.test(n))throw Error(`Intervalle de fonction invalide : ${n}`);let r=o(n);if(!r.every(Number.isFinite)||r[0]>=r[1])throw Error(`Intervalle de fonction invalide : ${n}`);return{values:t,range:r}}function h(e){let t=e.match(/^functions\s*\[([\s\S]*)\]$/);if(!t)throw Error(`Liste de fonctions invalide : ${e}`);let n=f(t,1).trim();if(n.startsWith(`[`))return s(n).map(e=>{let{values:t,range:n}=m(e);if(t.length!==2&&t.length!==3)throw Error(`Fonction invalide : [${e}]`);return{label:f(t,0),expression:f(t,1),...t.length===3?{lineStyle:u(f(t,2))}:{},...n?{range:n}:{}}});let{values:r,range:i}=m(n);if(n.length===0)return[];if(!r.length||i)throw Error(`Liste de fonctions invalide : ${e}`);return r.map(e=>({label:e,expression:e}))}function g(e){let t=e.match(/^functions\s*\[([\s\S]*)\]$/);if(!t)throw Error(`Liste de fonctions paramétriques invalide : ${e}`);return s(f(t,1)).map(e=>{let{values:t,range:n}=m(e),r=t.length===4?u(t.pop()??``):void 0;if(t.length!==2&&t.length!==3)throw Error(`Fonction paramétrique invalide : [${e}]`);let i=f(t,t.length-2),a=f(t,t.length-1);return{label:t.length===3?f(t,0):`{ x=${i}; y=${a} }`,...r?{lineStyle:r}:{},xExpression:i,yExpression:a,...n?{range:n}:{}}})}function _(e){let t=e.split(`
`).map(e=>e.trim()).filter(e=>e.length>0),n=[],r=[],i=0;for(let e of t){let t=[...e.matchAll(/\[/g)].length,a=[...e.matchAll(/\]/g)].length;if(r.length>0||e.startsWith(`functions`)||e.startsWith(`points`)||e.startsWith(`vectors`)||/^anim\s/.test(e)){r.push(e),i+=t-a,i===0&&(n.push(r.join(` `)),r=[]);continue}n.push(e)}if(r.length>0)throw Error(`Bloc incomplet : ${r.join(` `)}`);return n}function v(e){let t=/^curve\s+([A-Za-z_]\w*)\s*=\s*(function|polar|parametric)\((.*)\)\s*(?:style\s*=\s*([\w-]+))?$/.exec(e);if(!t)throw Error(`Invalid curve declaration: ${e}`);let n=f(t,1),i=f(t,2),a=r(f(t,3)),s=a.shift(),c=i===`function`?`x`:`t`;if(s!==c)throw Error(`Curve ${n} requires parameter ${c}.`);let l,d=a.at(-1);if(d&&/^range\s*=/.test(d)){a.pop();let e=d.replace(/^range\s*=\s*/,``);if(!/^\[[^[\]]*\]$/.test(e)||(l=o(e),!l.every(Number.isFinite)||l[0]>=l[1]))throw Error(`Invalid curve range: ${e}`)}if(a.length!==(i===`parametric`?2:1)||a.some(e=>!e||/[="']/.test(e)))throw Error(`Invalid expressions for curve ${n}.`);let p=t[4],m={label:n,...l?{range:l}:{},...p?{lineStyle:u(p)}:{}};return i===`parametric`?{kind:`xyParametricGraph`,...m,xExpression:a[0]??``,yExpression:a[1]??``}:{kind:i===`polar`?`xyPolarGraph`:`xyFunctionGraph`,...m,expression:a[0]??``}}function y(e){return e.replace(/^(\s*)(x-axis|y-axis|x-ticks|y-ticks|legend-x|legend-y|grid|x-axis-at|y-axis-at|samples|anim|t-axis|theta-axis|functions|points|vectors)\s*=\s*/gm,`$1$2 `)}function b(e){if(!Array.isArray(e))throw Error(`anim requires a list of names or name groups.`);let t=new Set;return e.map(e=>{let n=Array.isArray(e)?e:[e];if(!n.length)throw Error(`anim groups must not be empty.`);for(let e of n){if(typeof e!=`string`||!e.trim()||t.has(e))throw Error(`anim requires unique, nonempty names across all steps.`);t.add(e)}return Array.isArray(e)?[...n]:e})}function x(e){let t=``,n=!1;for(let r=0;r<e.length;r++){let i=e[r]??``;if(n)t+=i,i===`\\`&&r+1<e.length?t+=e[++r]:i===`"`&&(n=!1);else if(e.startsWith(`<!--`,r)){let n=e.indexOf(`-->`,r+4);if(n<0)throw Error(`Unterminated HTML comment: expected -->.`);t+=e.slice(r,n+3).replace(/[^\r\n]/g,` `),r=n+2}else t+=i,i===`"`&&(n=!0)}return t}function S(e){e=x(e);let t=_(y(e)).map(e=>e.trim()).filter(e=>e.length>0),n=t.filter(e=>/^curve\b/.test(e)).map(v),s=/^(?:label|title)\s*=|^(?:point|vector|curve)\s/.test(t[0]??``)||/^\s*(?:x-axis|y-axis|x-ticks|y-ticks|legend-x|legend-y|grid|x-axis-at|y-axis-at|samples|anim|t-axis|theta-axis|functions|points|vectors)\s*=/.test(e.trimStart()),c=n[0]?.kind??`xyFunctionGraph`,u=n.some(e=>e.kind!==c);if(!s&&t[0]===`xyMixedGraph`)throw Error(`Omit the graph header to mix named curves.`);if(!s&&n.some(e=>e.kind!==t[0]))throw Error(`Remove the graph header to use different curve kinds.`);let m=s?u?`xyMixedGraph`:c:t[0],S=[],C=[],w=!1,T={anim:[],title:void 0,legendX:void 0,legendY:void 0,xAxis:[-10,10],yAxis:[-10,10],xTicks:void 0,yTicks:void 0,points:[],samples:512},E=[0,Math.PI*2],D=[0,Math.PI*2],O=[],k=[];for(let e of t.slice(+!s))if(!/^curve\b/.test(e))if(/^(?:label|title)\s*=/.test(e)){if(w||T.title!==void 0)throw Error(`Duplicate figure label.`);let t=JSON.parse(e.slice(e.indexOf(`=`)+1).trim());if(typeof t!=`string`)throw Error(`Use label = "Figure title".`);T.title=t,w=!0}else if(/^point\b/.test(e)){let t=/^point\s+([A-Za-z_]\w*)\s*=\s*\((.*)\)$/.exec(e);if(!t)throw Error(`Invalid point declaration: ${e}`);let n=r(f(t,2));if(n.length!==2)throw Error(`Expected two coordinates: ${e}`);let[a,o]=n.map(i);if(a===void 0||o===void 0||!Number.isFinite(a)||!Number.isFinite(o))throw Error(`Invalid coordinates: ${e}`);S.push({label:f(t,1),x:a,y:o})}else if(/^vector\b/.test(e)){let t=/^vector\s+([A-Za-z_]\w*)\s*=\s*vector\(\s*([A-Za-z_]\w*)\s*,\s*([A-Za-z_]\w*)\s*\)$/.exec(e);if(!t)throw Error(`Use vector name = vector(A, B): ${e}`);C.push({label:f(t,1),from:f(t,2),to:f(t,3)})}else if(e.startsWith(`label`))throw Error(`Use label = "Figure title".`);else if(e.startsWith(`title`)){if(w)throw Error(`Duplicate figure label.`);T.title=p(e)}else if(e.startsWith(`legend-x`))T.legendX=p(e);else if(e.startsWith(`legend-y`))T.legendY=p(e);else if(e.startsWith(`grid`)){let t=e.slice(4).trim();if(t!==`both`&&t!==`horizontal`&&t!==`vertical`&&t!==`none`)throw Error(`Grille invalide : ${t}`);T.grid=t}else if(e.startsWith(`x-axis-at`))T.xAxisAt=i(e.slice(9).trim());else if(e.startsWith(`y-axis-at`))T.yAxisAt=i(e.slice(9).trim());else if(e.startsWith(`x-axis`))T.xAxis=o(e);else if(e.startsWith(`y-axis`))T.yAxis=o(e);else if(e.startsWith(`t-axis`))m===`xyPolarGraph`?D=o(e):E=o(e);else if(e.startsWith(`theta-axis`))D=o(e);else if(e.startsWith(`samples`))T.samples=Number(e.replace(`samples`,``).trim());else if(e.startsWith(`functions`)){if(m===`xyMixedGraph`)throw Error(`Use named curve declarations instead of a functions list in a mixed plot.`);m===`xyParametricGraph`?k=g(e):O=h(e)}else/^anim\s/.test(e)?T.anim=b(JSON.parse(e.slice(4).trim())):e.startsWith(`vectors`)?T.vectors=d(e):e.startsWith(`points`)?T.points=l(e):e.startsWith(`x-ticks`)?T.xTicks=a(e):e.startsWith(`y-ticks`)&&(T.yTicks=a(e));let A=new Set([...O,...k,...T.points??[],...T.vectors??[]].map(e=>e.label));for(let e of[...S,...C,...n]){if(A.has(e.label))throw Error(`Duplicate object name: ${e.label}`);A.add(e.label)}T.points=[...T.points??[],...S];let j=new Map(T.points.map(e=>[e.label,e]));for(let e of C){let t=j.get(e.from),n=j.get(e.to);if(!t||!n)throw Error(`Unknown endpoint for vector ${e.label}: ${t?e.to:e.from}`);let r=n.x-t.x,i=n.y-t.y;if(![r,i].every(Number.isFinite))throw Error(`Invalid vector: ${e.label}`);T.vectors??=[],T.vectors.push({label:e.label,x:t.x,y:t.y,dx:r,dy:i})}for(let e of(T.anim??[]).flat())if(!A.has(e))throw Error(`Unknown anim object: ${e}`);for(let[e,t,n]of[[`x-axis-at`,T.xAxisAt,T.yAxis],[`y-axis-at`,T.yAxisAt,T.xAxis]])if(t!==void 0&&(!Number.isFinite(t)||t<Math.min(...n)||t>Math.max(...n)))throw Error(`Position invalide pour ${e} : ${t}`);if(m===`xyMixedGraph`)return{...T,kind:m,thetaAxis:D,tAxis:E,functions:n};for(let{kind:e,...t}of n)`expression`in t?O.push(t):k.push(t);if(m===`xyFunctionGraph`&&O.length===0&&!T.vectors?.length&&!T.points?.length)throw Error(`Aucune fonction définie`);if(m===`xyParametricGraph`&&k.length===0&&!T.vectors?.length&&!T.points?.length)throw Error(`Aucune fonction paramétrique définie`);if(m===`xyPolarGraph`&&O.length===0&&!T.vectors?.length&&!T.points?.length)throw Error(`Aucune fonction polaire définie`);if(m===`xyFunctionGraph`)return{...T,kind:m,functions:O};if(m===`xyParametricGraph`)return{...T,kind:m,tAxis:E,functions:k};if(m===`xyPolarGraph`)return{...T,kind:m,thetaAxis:D,functions:O};throw Error(`Type de graphe inconnu : ${m}`)}function C(e=`solid`){switch(e){case`solid`:return``;case`dashed`:return`stroke-dasharray="6 4"`;case`dotted`:return`stroke-dasharray="0 5" stroke-linecap="round"`;case`dash-dot`:return`stroke-dasharray="6 4 0 4" stroke-linecap="round"`;default:throw Error(`Style de trait invalide : ${e}`)}}var w=900,T=520,E={left:(w-T)/2,top:70,right:710,bottom:590},D={x:E.left,y:E.bottom+70,lineHeight:16,itemGap:8,maxCharsPerLine:100},O={radius:4,labelDx:8,labelDy:-8},k=9;function A(e){return Math.abs(e)<1e-10?`0`:Number(e.toFixed(2)).toString()}function j(e,t,n=k){return n<2?[e]:Array.from({length:n},(r,i)=>e+(t-e)*i/(n-1))}function M(e){return e.xTicks??j(e.xAxis[0],e.xAxis[1])}function N(e){return e.yTicks??j(e.yAxis[0],e.yAxis[1])}function P(e,t){let[n,r]=t.xAxis;return E.left+(e-n)/(r-n)*(E.right-E.left)}function F(e,t){let[n,r]=t.yAxis;return E.bottom-(e-n)/(r-n)*(E.bottom-E.top)}function I(e,t){return e.x>=t.xAxis[0]&&e.x<=t.xAxis[1]&&e.y>=t.yAxis[0]&&e.y<=t.yAxis[1]}function L(e,t){let n=t.kind??e.kind;return n===`xyPolarGraph`?`r = ${t.expression}`:n===`xyParametricGraph`?t.expression:`y = ${t.expression}`}function R(e,t){let n=L(e,t);return t.label===t.expression||t.label===n?n:`${t.label} : ${n}`}function z(e){if(e.length<=D.maxCharsPerLine)return[e];let t=e.replaceAll(`; `,`;|`).replaceAll(`, `,`,|`).replaceAll(` }`,`|}`).replaceAll(` [`,`|[`).replaceAll(` y=`,`|y=`).replaceAll(` r=`,`|r=`).replaceAll(` : `,` : |`).split(`|`).filter(e=>e.length>0),n=[],r=``;for(let e of t){let t=r.length===0?e:`${r} ${e}`;t.length>D.maxCharsPerLine&&r.length>0?(n.push(r),r=e):r=t}return r.length>0&&n.push(r),n.flatMap(e=>{if(e.length<=D.maxCharsPerLine)return[e];let t=[];for(let n=0;n<e.length;n+=D.maxCharsPerLine)t.push(e.slice(n,n+D.maxCharsPerLine));return t})}function B(e,t){return e.points.filter(e=>I(e,t)).map((e,n)=>{let r=P(e.x,t),i=F(e.y,t);return`${n===0?`M`:`L`} ${r.toFixed(2)} ${i.toFixed(2)}`}).join(` `)}function V(e){let t=e.xAxisAt===void 0?E.bottom:F(e.xAxisAt,e),n=e.grid??`both`;return M(e).map(r=>{let i=P(r,e);return`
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
            y1="${E.top}"
            x2="${i}"
            y2="${E.bottom}"
            data-xy-grid="vertical" stroke="#eee"
          />
          `:``}
          <text data-xy-axis="horizontal"
            x="${i}"
            y="${t+22}"
            text-anchor="middle"
            font-size="11"
          >${A(r)}</text>
        </g>
      `}).join(``)}function H(e){let t=e.yAxisAt===void 0?E.left:P(e.yAxisAt,e),n=e.grid??`both`;return N(e).map(r=>{let i=F(r,e);return`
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
            x1="${E.left}"
            y1="${i}"
            x2="${E.right}"
            y2="${i}"
            data-xy-grid="horizontal" stroke="#eee"
          />
          `:``}
          <text data-xy-axis="vertical"
            x="${t-10}"
            y="${i+4}"
            text-anchor="end"
            font-size="11"
          >${A(r)}</text>
        </g>
      `}).join(``)}function U(t){return(t.points??[]).filter(e=>I(e,t)).map(n=>{let r=P(n.x,t),i=F(n.y,t),a=n.dx??O.labelDx,o=n.dy??O.labelDy,s=e(n.label);return`
        <g class="tp-md-xy-graph-point-group" data-xy-object="${s}">
          <title>${e(`${n.label} (${A(n.x)}, ${A(n.y)})`)}</title>
          <circle
            class="tp-md-xy-graph-point"
            cx="${r.toFixed(2)}"
            cy="${i.toFixed(2)}"
            r="${O.radius}"
          />
          <text
            class="tp-md-xy-graph-point-label"
            x="${(r+a).toFixed(2)}"
            y="${(i+o).toFixed(2)}"
            font-size="12"
          >${s}</text>
        </g>
      `}).join(``)}function W(t,n){if(!t.vectors?.length)return``;let r=t.vectors.map((r,i)=>{let{x:a,y:o,dx:s,dy:c}=r;if(![a,o,s,c,a+s,o+c].every(Number.isFinite))throw Error(`Vecteur invalide`);let l=P(a,t),u=F(o,t),d=P(a+s,t),f=F(o+c,t),p=Math.hypot(d-l,f-u),m=Math.atan2(f-u,d-l)*180/Math.PI,h=Math.min(10,p/2),g=`hsl(${(n+i)*75%360} 70% 40%)`,_=C(r.lineStyle);return`<g data-xy-object="${e(r.label)}" class="tp-md-xy-graph-vector" fill="${g}" stroke="${g}">
   <title>${e(`${r.label}: (${a}, ${o}) → (${a+s}, ${o+c})`)}</title>
   ${p===0?`<circle cx="${l}" cy="${u}" r="3" />`:`<line x1="${l}" y1="${u}" x2="${d}" y2="${f}" stroke-width="2" ${_}/>
   <path d="M 0 0 L ${-h} ${-h/2} L ${-h} ${h/2} Z" transform="translate(${d} ${f}) rotate(${m})" stroke="none" />`}
   <text x="${d+8}" y="${f-8}" font-size="12" stroke="none">${e(r.label)}</text>
  </g>`}).join(``);return`<svg x="${E.left}" y="${E.top}" width="${T}" height="${T}" viewBox="${E.left} ${E.top} ${T} ${T}" overflow="hidden">${r}</svg>`}function G(e,t,n){let r=D.y;for(let i of t.slice(0,n)){let t=z(R(e,i)).length;r+=t*D.lineHeight+D.itemGap}return r}function K(t,n){return n.map((r,i)=>{let a=G(t,n,i),o=`hsl(${i*75%360} 70% 40%)`,s=R(t,r),c=z(s).map((t,n)=>`
            <text
              x="${D.x+42}"
              y="${a+4+n*D.lineHeight}"
              font-size="12"
            >${e(t)}</text>
          `).join(``);return`
        <g data-xy-legend="" data-xy-object="${e(r.label)}">
          <title>${e(s)}</title>
          <line
            x1="${D.x}"
            y1="${a}"
            x2="${D.x+32}"
            y2="${a}"
            stroke="${o}"
            stroke-width="2"
            ${C(r.lineStyle)}
          />
          ${c}
        </g>
      `}).join(``)}function q(t,n){let r=t.xAxisAt??0,i=t.yAxisAt??0;for(let[e,n]of[[t.xAxisAt,t.yAxis],[t.yAxisAt,t.xAxis]])if(e!==void 0&&(!Number.isFinite(e)||e<Math.min(...n)||e>Math.max(...n)))throw Error(`Position d'axe hors du domaine du graphe`);let a=P(i,t),o=F(r,t),s=t.yAxisAt===void 0?E.left:a,c=t.xAxisAt===void 0?E.bottom:o,l=n.map((n,r)=>{let i=B(n,t),a=`hsl(${r*75%360} 70% 40%)`;return`
        <path data-xy-object="${e(n.label)}"
          d="${i}"
          fill="none"
          stroke="${a}"
          stroke-width="2"
            ${C(n.lineStyle)}
        />
      `}).join(``),u=s-50,d=(E.top+E.bottom)/2;return`
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 ${w} ${w}"
      role="img"
    >
      <rect width="100%" height="100%" fill="white" />

      ${t.title?`<text x="${(E.left+E.right)/2}" y="28" text-anchor="middle" font-size="36">${e(t.title)}</text>`:``}

      <rect
        x="${E.left}"
        y="${E.top}"
        width="${E.right-E.left}"
        height="${E.bottom-E.top}"
        fill="none"
        stroke="#999"
      />

      ${V(t)}
      ${H(t)}

      ${t.yAxis[0]<=r&&t.yAxis[1]>=r?`<line data-xy-axis="horizontal" x1="${E.left}" y1="${o}" x2="${E.right}" y2="${o}" stroke="#aaa" />`:``}

      ${t.xAxis[0]<=i&&t.xAxis[1]>=i?`<line data-xy-axis="vertical" x1="${a}" y1="${E.top}" x2="${a}" y2="${E.bottom}" stroke="#aaa" />`:``}

      ${l}
      ${W(t,n.length)}
      ${U(t)}

      ${t.legendX?`<text data-xy-axis="horizontal" x="${(E.left+E.right)/2}" y="${c+44}" text-anchor="middle">${e(t.legendX)}</text>`:``}

      ${t.legendY?`<text data-xy-axis="vertical"
              x="${u}"
              y="${d}"
              transform="rotate(-90 ${u} ${d})"
              text-anchor="middle"
            >${e(t.legendY)}</text>`:``}

      ${K(t,n)}
    </svg>
  `}function J(e){try{return n(e)}catch{return}}function Y(e,t,n,r){return r<=1?e:e+(t-e)*n/(r-1)}function X(e,t){if(!e)return t;if(e.length!==2||!e.every(Number.isFinite)||e[0]>=e[1])throw Error(`Intervalle de fonction invalide`);return e}function Z(e,{label:t,expression:n,range:r,lineStyle:i}){let a=[],o=J(n);if(!o)return{label:t,expression:n,points:a,...i?{lineStyle:i}:{}};let s=X(r,e.xAxis),c=r?Math.max(s[0],Math.min(...e.xAxis)):s[0],l=r?Math.min(s[1],Math.max(...e.xAxis)):s[1];if(r&&c>l)return{label:t,expression:n,points:a,...i?{lineStyle:i}:{}};for(let t=0;t<e.samples;t+=1){let n=Y(c,l,t,e.samples);try{let e=o({x:n});Number.isFinite(e)&&a.push({x:n,y:e})}catch{}}return{label:t,expression:n,points:a,...i?{lineStyle:i}:{}}}function Q(e,{label:t,xExpression:n,yExpression:r,range:i,lineStyle:a}){let o=[],s=`{ x = ${n}; y = ${r} }`,c=J(n),l=J(r);if(!c||!l)return{label:t,expression:s,points:o,...a?{lineStyle:a}:{}};let u=X(i,e.tAxis);for(let t=0;t<e.samples;t+=1){let n=Y(u[0],u[1],t,e.samples);try{let e=c({t:n}),t=l({t:n});Number.isFinite(e)&&Number.isFinite(t)&&o.push({x:e,y:t})}catch{}}return{label:t,expression:s,points:o,...a?{lineStyle:a}:{}}}function $(e,{label:t,expression:n,range:r,lineStyle:i}){let a=[],o=J(n);if(!o)return{label:t,expression:n,points:a,...i?{lineStyle:i}:{}};let s=X(r,e.thetaAxis);for(let t=0;t<e.samples;t+=1){let n=Y(s[0],s[1],t,e.samples);try{let e=o({t:n}),t=e*Math.cos(n),r=e*Math.sin(n);Number.isFinite(t)&&Number.isFinite(r)&&a.push({x:t,y:r})}catch{}}return{label:t,expression:n,points:a,...i?{lineStyle:i}:{}}}function ee(e){switch(e.kind){case`xyFunctionGraph`:return e.functions.map(t=>Z(e,t));case`xyParametricGraph`:return e.functions.map(t=>Q(e,t));case`xyPolarGraph`:return e.functions.map(t=>$(e,t));case`xyMixedGraph`:return e.functions.map(t=>({...t.kind===`xyParametricGraph`?Q(e,t):t.kind===`xyPolarGraph`?$(e,t):Z(e,t),kind:t.kind}));default:return[]}}export{S as a,b as i,q as n,y as r,ee as t};
//# sourceMappingURL=xy-graph.js.map