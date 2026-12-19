var e=new WeakMap;function t(t,n){let r=t.getAttribute(`execution-scope`);if(!r)return n;let i=e.get(t.ownerDocument);i||(i=new Map,e.set(t.ownerDocument,i));let a=i.get(r);a||(a=new Map,i.set(r,a));let o=Number(t.getAttribute(`execution-index`)??`0`);return a.set(o,n),[...a].filter(([e])=>e<=o).sort(([e],[t])=>e-t).map(([,e])=>e).join(`

`)}export{t as prologNotebookSource};
//# sourceMappingURL=prolog-notebook-source.js.map