import{createCommonRuntimeScript as e,createConsoleBridgeScript as t,findProjectFile as n,resolveEntryFile as r}from"../playground/playground-build-utils.js";import{createTestReporter as i,testResultsHead as a}from"../playground/test-results.js";import{createSchemeSession as o}from"../scheme/scheme-runtime.js";async function s(s,c=``,l=!1){let u=l?(await import(`./scheme-test-runtime.js`)).schemeTestRuntime:``,d=r(s,{entry:s.entry,priorityPaths:[`/main.scm`],extensions:[`.scm`,`.ss`,`.sld`],fallbackToFirstFile:!1});if(!d)throw Error(`No Scheme entry file found.`);let f=l?n(s,s.test??`/main.test.scm`):void 0;if(l&&!f)throw Error(`No Scheme test file found.`);let p=Object.fromEntries(s.files.filter(e=>/\.(scm|ss|sld)$/i.test(e.path)).map(e=>[e.path,e.content])),m=e=>JSON.stringify(e).replaceAll(`<`,`\\u003c`),h=n(s,`/index.html`)?.content??``;return{html:`<!doctype html><html><head><meta charset="utf-8">${l?a():``}</head><body>
${h}
<pre data-scheme-output></pre>
${e()}${t()}
<script type="module">
const createSession=${o.toString()};
const owner=window.parent!==window?window.parent:window;
const scope=${m(l?``:c)};
const sessions=owner.__tpSchemeSessions??=new Map();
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
 const output=document.querySelector('[data-scheme-output]');
 let pending='';
 const write=text=>{output.append(document.createTextNode(text));pending+=text;let end;while((end=pending.indexOf('\\n'))>=0){if(!window.__tpInlineConsole)console.log(pending.slice(0,end));pending=pending.slice(end+1);}};
 state.session??=await createSession(scope?owner.document.body:document.body,write);
 const session=state.session;session.bind(window,write);
 const files=${m(p)};
  session.set('load-project',async path=>{
  const name=String(path);const source=files[name.startsWith('/')?name:'/'+name];
  if(source===undefined)throw new Error('Unknown Scheme project file: '+name);
  await session.load(source);
 });
 const reporter=${l?`(${i.toString()})(document.body, 'SRFI-64')`:`null`};
 reporter?.attachLog(output);
 session.set('tp-test-result',(suite,name,kind,details)=>{const status=({pass:'passed',fail:'failed',skip:'skipped',xfail:'expected-failure',xpass:'failed'})[String(kind)]??'failed';reporter?.add({suite:String(suite),name:String(name),status,details:status==='passed'?'':String(details)});const message=(status==='passed'?'✓ ':status==='failed'?'✗ ':'– ')+String(name)+' ['+status+']';(status==='failed'?console.error:console.info)(message);if(status==='failed'&&details)console.error(String(details));});
 try {
  ${l?`await session.execute(${m(u)});session.isolateProgram();`:``}
  const result=await session.execute(${m(d.content)});
  ${l?`session.set('tp-test-program-output',(output.textContent+((result==='#void'||result==='undefined')?'':result)).trim());`:``}
  ${l?`await session.execute(${m(f?.content)});reporter.finish();output.setAttribute('data-scheme-test-status',reporter.results.some(r=>r.status==='failed')?'failed':'passed');`:`if(result!=='#void' && result!=='undefined'){write(result+'\\n');}`}
 } catch(error) {reporter?.error(error);throw error;} finally {if(pending&&!window.__tpInlineConsole)console.log(pending);}
};
state.queue=state.queue.then(run,run).catch(error=>{if(!window.__tpInlineConsole)console.error(String(error));const output=document.querySelector('[data-scheme-output]');output?.append(document.createTextNode(String(error)));});
window.addEventListener('pagehide',()=>{if(!scope){state.session?.dispose();sessions.delete(key);}});
<\/script></body></html>`}}export{s as buildSchemeExecutionDocument};
//# sourceMappingURL=scheme-execution-document.js.map