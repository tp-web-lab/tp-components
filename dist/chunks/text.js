function e(e){let t=e.replace(/\r\n/g,`
`).split(`
`);for(;t.length>0&&t[0]?.trim()===``;)t.shift();for(;t.length>0&&t[t.length-1]?.trim()===``;)t.pop();if(t.length===0)return``;let n=null;for(let e of t){if(e.trim()===``)continue;let t=e.match(/^[\t ]*/),r=t?t[0].length:0;(n===null||r<n)&&(n=r)}return n===null||n===0?t.join(`
`):t.map(e=>e.trim()===``?``:e.slice(n)).join(`
`)}export{e as t};
//# sourceMappingURL=text.js.map