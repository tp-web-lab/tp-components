import{createCommonRuntimeScript as e,createConsoleBridgeScript as t,findProjectFile as n,resolveEntryFile as r}from"../playground/playground-build-utils.js";import{createTestReporter as i,testResultsHead as a}from"../playground/test-results.js";import{OCAML_RUNTIME_URL as o,createOCamlSession as s}from"../ocaml/ocaml-runtime.js";function c(e){return e.split(/^(?=- :|val |type |module |exception |class |File |Line |Warning |Alert |Error:)/m).map(e=>/^(?:val |type |module |exception |class )/.test(e)?``:e.replace(/^- :[\s\S]*? = /,``).trimEnd()).filter(e=>e.trim()!==``).join(`
`)}async function l(l,u=``,d=!1,f=!1){let p=r(l,{entry:l.entry,priorityPaths:[`/main.ml`],extensions:[`.ml`],fallbackToFirstFile:!1});if(!p)throw Error(`No OCaml entry file found.`);let m=d?n(l,l.test??`/main.test.ml`):void 0;if(d&&!m)throw Error(`No OCaml test file found.`);let h=Object.fromEntries(l.files.filter(e=>/\.(ml)$/i.test(e.path)).map(e=>[e.path,e.content])),g=e=>JSON.stringify(e).replaceAll(`<`,`\\u003c`),_=n(l,`/index.html`)?.content??``;return{html:`<!doctype html><html><head><meta charset="utf-8">${d?a():``}</head><body>
${_}
<pre data-ocaml-output></pre>
${e()}${t()}
<script type="module">
const createSession=${s.toString()};
const formatResults=${c.toString()};
const owner=window.parent!==window?window.parent:window;
const scope=${g(d?``:u)};
const sessions=owner.__tpOCamlSessions??=new Map();
const key=scope||Symbol();
let state=sessions.get(key);
if(!state){
 state={session:null,queue:Promise.resolve(),disposed:false};sessions.set(key,state);
 if(scope){const observer=new MutationObserver(()=>{
  if(!owner.document.querySelector('[execution-scope="'+CSS.escape(scope)+'"]')){
   state.disposed=true;observer.disconnect();sessions.delete(key);void state.queue.finally(()=>state.session?.dispose());
  }
 });observer.observe(owner.document.documentElement,{childList:true,subtree:true});}
}
const run=async()=>{
 if(!document.body.isConnected||state.disposed)return;
 const output=document.querySelector('[data-ocaml-output]');
 let pending='';
 const write=text=>{output.append(document.createTextNode(text));pending+=text;let end;while((end=pending.indexOf('\\n'))>=0){if(!window.__tpInlineConsole)console.log(pending.slice(0,end));pending=pending.slice(end+1);}};
 state.session??=await createSession(scope?owner.document.body:document.body,write,${g(d?new URL(`toplevel-tests.js`,o).href:o)});
 const session=state.session;session.bind(window,write);
 const files=${g(h)};
 for(const [path,source] of Object.entries(files)) session.file(path,source);
 const reporter=${d?`(${i.toString()})(document.body, 'Alcotest')`:`null`};
 reporter?.attachLog(output);
 session.set('tpAlcotestResult',(suite,name,status,details)=>{reporter?.add({suite:String(suite),name:String(name),status,details:String(details)});});
 session.set('tpOcamlCheck',(label,passed)=>{reporter?.add({suite:'Legacy assertions',name:String(label),status:passed?'passed':'failed'});if(passed){console.info('✓ '+String(label));}else{console.error('✗ '+String(label));}});
 try {
  ${d?`await session.execute(${g(`module Alcotest = Tp_alcotest;; let test_assert label passed = ignore (Js_of_ocaml.Js.Unsafe.fun_call (Js_of_ocaml.Js.Unsafe.get Js_of_ocaml.Js.Unsafe.global "tpOcamlCheck") [| Js_of_ocaml.Js.Unsafe.inject (Js_of_ocaml.Js.string label); Js_of_ocaml.Js.Unsafe.inject (Js_of_ocaml.Js.bool passed) |]);; let test_equal label expected actual = test_assert label (expected = actual);;`)});`:``}
  const result=await session.execute(${g(p.content)});
  ${d?`await session.execute(${g(m?.content)});reporter.finish();output.setAttribute('data-ocaml-test-status',reporter.results.some(r=>r.status==='failed')?'failed':'passed');`:`const visibleResult=${f?`formatResults(result)`:`result`};if(visibleResult){write(visibleResult+'\\n');}`}
 } catch(error) {reporter?.error(error);throw error;} finally {if(pending&&!window.__tpInlineConsole)console.log(pending);}
};
state.queue=state.queue.then(run,run).catch(error=>{if(!window.__tpInlineConsole)console.error(String(error));const output=document.querySelector('[data-ocaml-output]');output?.append(document.createTextNode(String(error)));});
window.addEventListener('pagehide',()=>{if(!scope){state.session?.dispose();sessions.delete(key);}});
<\/script></body></html>`}}export{l as buildOCamlExecutionDocument,c as formatOCamlResults};
//# sourceMappingURL=ocaml-execution-document.js.map