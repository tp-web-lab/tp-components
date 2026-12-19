function e(e,t,n,r){let i=globalThis;try{for(;i.window&&i.window.parent!==i.window;){let e=i.window.parent;e.document,i=e}}catch{}let a=Symbol.for(`@tp/loaded-tools`),o=Reflect.get(i,a);o||(o=new Set,Reflect.set(i,a,o)),!o.has(e)&&(o.add(e),i.console.info(`[tp-${e}] ${t}${n?` ${n}`:``} loaded${r?` (${r})`:``}.`))}function t(e,t,n=`undefined`,r=`undefined`){return`((id, name, version, detail) => {
  let owner = globalThis;
  try {
    while (owner.window && owner.window.parent !== owner.window) {
      const parent = owner.window.parent;
      void parent.document;
      owner = parent;
    }
  } catch {
    // Cross-origin previews keep their own registry.
  }
  const key = Symbol.for("@tp/loaded-tools");
  let loaded = Reflect.get(owner, key);
  if (!loaded) {
    loaded = new Set();
    Reflect.set(owner, key, loaded);
  }
  if (loaded.has(id)) return;
  loaded.add(id);
  owner.console.info("[tp-" + id + "] " + name + (version ? " " + version : "") + " loaded" + (detail ? " (" + detail + ")" : "") + ".");
})(${JSON.stringify(e)}, ${JSON.stringify(t)}, ${n}, ${r});`}export{t as n,e as t};
//# sourceMappingURL=tool-loading.js.map