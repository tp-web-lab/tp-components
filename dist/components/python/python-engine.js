import{interpreterConsole as e}from"../interpreter/interpreter-console.js";import{createPyodideRuntimeScript as t}from"../python-playground/python-runtime-script.js";var n=`
from io import StringIO
from itertools import count
from weakref import WeakKeyDictionary
from js import tpShowMatplotlib
import matplotlib
matplotlib.use("svg", force=True)
import matplotlib.pyplot as plt

figure_ids = WeakKeyDictionary()
next_figure_id = count(1)

def show(*args, **kwargs):
    keep_open = kwargs.get("block") is False or (kwargs.get("block") is None and plt.isinteractive())
    for number in plt.get_fignums():
        figure = plt.figure(number)
        buffer = StringIO()
        figure.savefig(buffer, format="svg")
        label = next((ax.get_title() for ax in figure.axes if ax.get_title()), "Matplotlib figure")
        if figure not in figure_ids:
            figure_ids[figure] = next(next_figure_id)
        tpShowMatplotlib(buffer.getvalue(), label, figure_ids[figure])
        if not keep_open:
            plt.close(figure)

plt.show = show
`,r=0;async function i(i,a){let o=++r,s=document.createElement(`iframe`);s.hidden=!0,s.dataset.tpGenerated=``,s.title=`Python execution context`,s.srcdoc=`<!doctype html><html><head></head><body>${t({isolated:!0})}</body></html>`;let c=new Promise(e=>s.addEventListener(`load`,()=>e(),{once:!0}));i.append(s);let l=i,u=!1;try{await c;let t=s.contentWindow;if(!t)throw Error(`Unable to create Python context`);Reflect.set(t,`console`,e(a)),Reflect.set(t,`tpShowMatplotlib`,(e,t,n)=>{if(u)return;let r=l.querySelector(`:scope > .tp-interpreter-panel > .tp-interpreter-output`);if(!r)return;let i=(n===void 0?void 0:Array.from(r.querySelectorAll(`[data-tp-python-figure]`)).find(e=>e.dataset.tpPythonFigure===`${o}:${n}`))??l.ownerDocument.createElement(`div`);n!==void 0&&(i.dataset.tpPythonFigure=`${o}:${n}`),i.dataset.tpPythonPlot=``,i.dataset.tpGenerated=``,i.setAttribute(`role`,`img`),i.setAttribute(`aria-label`,t),i.innerHTML=e,r.append(i),r.scrollTop=r.scrollHeight});let r=await t.tpLoadPyodide();r.setStdout({batched:e=>a(`${e}\n`)}),r.setStderr({batched:e=>a(`${e}\n`)});let d=String(r.runPython(`import sys; sys.version.split()[0]`)),f=!1;return{description:`Python ${d} · Pyodide ${r.version}`,async execute(e,t=i){return l=t,await r.loadPackagesFromImports(e),!f&&r.loadedPackages?.matplotlib&&(r.runPython(`exec(${JSON.stringify(n)}, {})`),f=!0),String(await r.runPythonAsync(`__import__("builtins").repr(await __import__("pyodide.code", fromlist=["eval_code_async"]).eval_code_async(${JSON.stringify(e)}, globals=__import__("builtins").globals()))`))},dispose(){u=!0,s.remove()}}}catch(e){throw u=!0,s.remove(),e}}export{i as createPythonEngine};
//# sourceMappingURL=python-engine.js.map