import{t as e}from"../../chunks/tool-loading.js";import{createCommonRuntimeScript as t,createConsoleBridgeScript as n,findProjectFile as r,resolveEntryFile as i}from"../playground/playground-build-utils.js";import{createPyodideRuntimeScript as a}from"./python-runtime-script.js";async function o(o,s={}){let c=i(o,{entry:s.entry,priorityPaths:[`/main.py`],extensions:[`.py`],fallbackToFirstFile:!1});if(c===void 0)throw Error(`No Python entry file found.`);let l=r(o,`/index.html`)?.content??``,u=e=>JSON.stringify(e).replaceAll(`<`,`\\u003c`),d=u(Object.fromEntries(o.files.map(e=>[e.path,e.content]))),f=u(c.path),p=u(s.libs??[]),m=u(s.scope??`default`),h=`exec(${JSON.stringify(`
from io import StringIO
from weakref import WeakKeyDictionary
import matplotlib

matplotlib.use("svg", force=True)
import matplotlib.pyplot as plt

plots = WeakKeyDictionary()

def tp_show_matplotlib(*args, **kwargs):
    keep_open = kwargs.get("block") is False or (kwargs.get("block") is None and plt.isinteractive())
    container = None
    for figure_number in plt.get_fignums():
        figure = plt.figure(figure_number)
        buffer = StringIO()
        figure.savefig(buffer, format="svg")
        plot = plots.get(figure)
        if plot is None or not plot.isConnected:
            if container is None:
                container = tp_window.document.createElement("div")
                container.setAttribute("data-tp-python-plots", "")
                tp_window.document.body.appendChild(container)
            plot = tp_window.document.createElement("div")
            plot.setAttribute("data-tp-python-plot", "")
            plot.setAttribute("role", "img")
            container.append(plot)
            plots[figure] = plot
        label = next((ax.get_title() for ax in figure.axes if ax.get_title()), "Matplotlib figure")
        plot.setAttribute("aria-label", label)
        plot.innerHTML = buffer.getvalue()
        svg = plot.querySelector("svg")
        svg.style.maxWidth = "100%"
        svg.style.height = "auto"
        if not keep_open:
            plt.close(figure)

plt.show = tp_show_matplotlib
`)}, {"tp_window": tp_window})`;return{html:`
<!doctype html>
<html>
<head></head>
<body>
  ${l}
  ${t()}
  ${n()}
  ${a()}

  <script>
    function removeProjectPath(pyodide, path) {
      const stat = pyodide.FS.stat(path);

      if (pyodide.FS.isDir(stat.mode)) {
        for (const item of pyodide.FS.readdir(path)) {
          if (item === '.' || item === '..') {
            continue;
          }

          removeProjectPath(pyodide, path + '/' + item);
        }

        if (path !== '/project') {
          pyodide.FS.rmdir(path);
        }

        return;
      }

      pyodide.FS.unlink(path);
    }

    function resetProjectDirectory(pyodide) {
      try {
        pyodide.FS.mkdir('/project');
      } catch {
        // already exists
      }

      for (const item of pyodide.FS.readdir('/project')) {
        if (item === '.' || item === '..') {
          continue;
        }

        removeProjectPath(pyodide, '/project/' + item);
      }
    }

    function ensureDirectory(pyodide, path) {
      const parts = path.split('/').filter(Boolean);
      let current = '';

      for (const part of parts) {
        current += current === '' ? part : '/' + part;

        try {
          pyodide.FS.mkdir(current);
        } catch {
          // already exists
        }
      }
    }

    function writeProjectFiles(pyodide, files) {
      for (const [path, content] of Object.entries(files)) {
        if (!path.endsWith('.py')) {
          continue;
        }

        const normalized = path.startsWith('/') ? path.slice(1) : path;
        const directory = normalized.includes('/')
          ? normalized.slice(0, normalized.lastIndexOf('/'))
          : '';

        if (directory !== '') {
          ensureDirectory(pyodide, directory);
        }

        pyodide.FS.writeFile(normalized, content);
      }
    }

    async function main() {
      const pyodide = await window.tpLoadPyodide();

      await window.tpRunWithPyodide(async () => {
        const libs = ${p};

        if (libs.length > 0) {
          await window.tpLoadPyodidePackages(pyodide, libs);
        }

        pyodide.setStdout({ batched: (text) => console.log(text) });
        pyodide.setStderr({ batched: (text) => console.error(text) });
        resetProjectDirectory(pyodide);
        pyodide.FS.chdir('/project');

        const files = ${d};
        const entryPath = ${f}.replace(/^\\//, '');

        try {
          writeProjectFiles(pyodide, files);

          pyodide.globals.set('tp_entry_path', entryPath);
          pyodide.globals.set('tp_execution_scope', ${m});
          pyodide.globals.set('tp_project_paths', Object.keys(files));
          pyodide.globals.set('tp_window', window);

          pyodide.runPython(${JSON.stringify(`
import sys

if "tp_execution_namespaces" not in globals():
    tp_execution_namespaces = {}

if "/project" not in sys.path:
    sys.path.insert(0, "/project")

if "" not in sys.path:
    sys.path.insert(0, "")

import types

class TpPreviewJsModule(types.ModuleType):
    def __getattr__(self, name):
        return getattr(tp_window, name)

sys.modules["js"] = TpPreviewJsModule("js")

# Matplotlib's browser backend keeps JavaScript references to the document in
# which it was imported. The Pyodide runtime is shared between preview iframes,
# so reload Matplotlib modules to bind a repeated run to the current iframe.
for module_name in tuple(sys.modules):
    if module_name == "matplotlib" or module_name.startswith("matplotlib."):
        sys.modules.pop(module_name, None)

project_modules = []

for path in tp_project_paths:
    if not path.endswith(".py"):
        continue

    module_name = path.removeprefix("/").removesuffix(".py").replace("/", ".")

    if module_name == "__init__":
        continue

    if module_name.endswith(".__init__"):
        module_name = module_name.removesuffix(".__init__")

    project_modules.append(module_name)

for module_name in project_modules:
    sys.modules.pop(module_name, None)
`)});

          const source = files['/' + entryPath] ?? files[entryPath] ?? '';

          await pyodide.loadPackagesFromImports(source, {
            messageCallback: (message) => {
              if (!/already loaded from|No new packages to load/.test(message)) {
                console.log(message);
              }
            },
            errorCallback: (message) => console.error(message),
          });

          for (const name of Object.keys(pyodide.loadedPackages ?? {})) {
 (${e.toString()})("python-" + name, name);
 }

          if (/(?:from|import)\\s+matplotlib(?:\\.|\\s|$)/m.test(source)) {
            pyodide.runPython(${JSON.stringify(h)});
          }

          await pyodide.runPythonAsync(${JSON.stringify(`
from pathlib import Path

entry = Path(tp_entry_path)
namespace = tp_execution_namespaces.setdefault(
    tp_execution_scope,
    {"__name__": "__main__", "__builtins__": __builtins__},
)
namespace["__file__"] = str(entry)
exec(compile(entry.read_text(), str(entry), "exec"), namespace, namespace)
`)});
        } catch (error) {
          console.error(error?.message ?? error);
        }
      });
    }

    void main().catch(error => console.error(error?.message ?? error));
  <\/script>
</body>
</html>
`}}export{o as buildPythonExecutionDocument};
//# sourceMappingURL=python-execution-document.js.map