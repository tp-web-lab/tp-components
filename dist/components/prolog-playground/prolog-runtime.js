import{n as e}from"../../chunks/tool-loading.js";var t=`10.1.21`,n=`8.3.1`,r=`https://cdn.jsdelivr.net/npm/swipl-wasm@${n}/dist/swipl/`;function i(){let e=document.createElement(`p`);e.setAttribute(`data-tp-prolog-engine`,``);let r=document.createElement(`a`);r.href=`https://www.swi-prolog.org/pldoc/refman/`,r.textContent=`SWI-Prolog ${t}`;let i=document.createElement(`a`);i.href=`https://github.com/SWI-Prolog/npm-swipl-wasm`,i.textContent=`swipl-wasm ${n}`;for(let e of[r,i])e.target=`_blank`,e.rel=`noopener noreferrer`;return e.append(`Engine: `,r,` · WASM: `,i),e}function a(e){return JSON.stringify(e).replaceAll(`<`,`\\u003c`)}var o=String.raw`
:- module(tp_runtime, [run/2]).
run(Source, Text) :-
    read_term_from_atom(Source, Goal, [variable_names(Names), module(user)]),
    user:expand_goal(Goal, Expanded),
    call(user:Expanded),
    include(visible_binding, Names, Visible),
    copy_term(Visible, Copies, Constraints),
    findall(Part, (member(Name=Value, Copies),
                  format(atom(Part), '~w = ~W', [Name,Value,[quoted(true),variable_names(Copies)]])), Parts),
    findall(Part, (member(Constraint, Constraints),
                  format(atom(Part), '~W', [Constraint,[quoted(true),variable_names(Copies)]])), Goals),
    append(Parts, Goals, All),
    ( All = [] -> Text = 'true.' ; atomic_list_concat(All, ', ', Text) ).
visible_binding(Name=_) :- \+ sub_atom(Name, 0, 1, _, '_').
`;function s(){return`
 async function loadSwipl(sources, onOutput, mirrorOutput = true) {
   const base = ${JSON.stringify(r)};
   await new Promise((resolve, reject) => {
     const script = document.createElement('script');
     script.src = base + 'swipl-web.js';
     script.onload = resolve;
     script.onerror = () => reject(new Error('Unable to load SWI-Prolog WASM.'));
     document.head.append(script);
   });
   const module = await window.SWIPL({
     arguments: ['-q'],
     locateFile: file => base + file,
     on_output: text => {
       onOutput(text);
       if(mirrorOutput && !window.__tpInlineConsole) console.log(text);
       window.tpPlaygroundReportHeight?.();
     }
   });
   const prolog = module.prolog;
   // Mount every source before consultation so use_module/include resolve locally.
   for (const source of sources) {
     const path = source.path.startsWith('/') ? source.path : '/' + source.path;
     const directory = path.slice(0, path.lastIndexOf('/'));
     if (directory) module.FS.mkdirTree(directory);
     module.FS.writeFile(path, source.content);
   }
   for (const source of sources) {
     await prolog.forEach('load_files(File, [if(not_loaded)])', {File:source.path});
   }
   await prolog.load_string(${a(o)}, '/tp-runtime.pl');
   ${e(`swipl`,`SWI-Prolog WASM`)}
   return module;
 }
 function prologErrorMessage(error) {
   return error?.message ?? error?.toString?.() ?? String(error);
 }
 ${c}
 `}var c=String.raw`
 function splitPrologQueries(source) {
   const queries = [];
   let current = '', quote = null, escaped = false, comment = null, depth = 0;
   for (let index = 0; index < source.length; index++) {
     const char = source[index], next = source[index + 1];
     if (comment === 'line') { if (char === '\n') { comment = null; current += '\n'; } continue; }
     if (comment === 'block') { if (char === '*' && next === '/') { comment = null; index++; current += ' '; } continue; }
     if (quote) {
       current += char;
       if (escaped) escaped = false;
       else if (char === '\\') escaped = true;
       else if (char === quote) {
         if (next === quote) { current += next; index++; } else quote = null;
       }
       continue;
     }
     if (char === '%') { comment = 'line'; continue; }
     if (char === '/' && next === '*') { comment = 'block'; index++; continue; }
     if (char === '"' || char === "'" || char === '\x60') quote = char;
     if ('([{'.includes(char)) depth++;
     if (')]}'.includes(char)) depth--;
     current += char;
     if (char === '.' && depth === 0 && (!next || /\s/.test(next) || next === '%')) {
       if (current.trim()) queries.push(current.trim());
       current = '';
     }
   }
   if (current.trim()) queries.push(current.trim());
   return queries;
 }
`;export{r as SWIPL_BASE_URL,t as SWIPL_VERSION,n as SWIPL_WASM_VERSION,i as createSwiplInformation,s as createSwiplRuntimeScript,o as resultFormatter,a as serializePrologData};
//# sourceMappingURL=prolog-runtime.js.map