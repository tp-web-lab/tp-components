import{n as e}from"../../chunks/tool-loading.js";import{createCommonRuntimeScript as t,createConsoleBridgeScript as n,findProjectFile as r,resolveEntryFile as i}from"../playground/playground-build-utils.js";import{embeddedRuntime as a}from"../../utilities/embedded-runtime.js";import{createTestReporter as o,testResultsHead as s}from"../playground/test-results.js";import{createSqlStorageKey as c}from"./sql-execution-document.js";import{compareSqlResults as l,runSqlTests as u}from"./sql-test-runner.js";async function d(d){let f=d.test?r(d,d.test):i(d,{priorityPaths:[`/query.test.json`,`/main.test.json`],extensions:[`.test.json`,`.tests.json`,`.spec.json`],ignoreProjectEntry:!0,fallbackToFirstFile:!1});if(!f)throw Error(`No SQL test JSON file found.`);let p=d.getActiveDatabase(),m=p?.type===`sqlite`?void 0:p?.type===`sql`?p.path:d.setup??r(d,`/tables.sql`)?.path??r(d,`/setup.sql`)?.path,h=i(d,{entry:d.entry,priorityPaths:[`/query.sql`,`/main.sql`],extensions:[`.sql`],fallbackToFirstFile:!1})?.path,g={source:f.content,files:Object.fromEntries(d.files.map(e=>[e.path,e.content])),setup:m,entry:h},_=e=>JSON.stringify(e).replaceAll(`<`,`\\u003c`);return{html:`<!doctype html><html><head>${s()}</head><body>
${t()}${n()}
<script type="module">
const reporter=(${o.toString()})(document.body,'SQLite');
const output=document.createElement('pre');reporter.attachLog(output);
const log=text=>{output.append(document.createTextNode(text+'\\n'));};
try {
 const config=${_(g)};
 if(${p?.type===`sqlite`}) {
  const key=${_(p?.storageKey??c(d))};
  const saved=localStorage.getItem(key);
  if(!saved)throw new Error('SQLite database not found in localStorage: '+key);
  config.storedDatabase=saved;
 }
 await new Promise((resolve,reject)=>{const script=document.createElement('script');script.src=${_(a(`sql`)??`https://cdn.jsdelivr.net/npm/sql.js@1.13.0/dist/sql-wasm.js`)};script.crossOrigin='anonymous';script.onload=resolve;script.onerror=()=>reject(new Error('Unable to load sql.js.'));document.head.append(script);});
 const SQL=await window.initSqlJs({locateFile:file=>'https://cdn.jsdelivr.net/npm/sql.js@1.13.0/dist/'+file});
 ${e(`sqljs`,`sql.js`,JSON.stringify(a(`sql`)?`1.14.1`:`1.13.0`))}
 (${u.toString()})(SQL,config,reporter,${l.toString()},log);
} catch(error) {reporter.error(error);log(String(error));console.error(error);}
<\/script></body></html>`}}export{d as buildSqlTestDocument};
//# sourceMappingURL=sql-test-document.js.map