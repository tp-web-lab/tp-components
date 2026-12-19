<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="python" library="components" size="1.25em"></tp-icon> Python

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-python>` element provides an interactive Python interpreter.

<!-- tp-docgen:introduction:start -->
``` raw html
<tp-python query="square(7)">
  <script type="tp/python">
    def square(x):
        return x * x
  </script>
</tp-python>
```
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-python" src="/docs/components/python/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::: tp-tabs
no content
: ```html
  <tp-python></tp-python>
  ```

value attribute
: ```html
  <tp-python value="count = 0" query="count + 1"></tp-python>
  ```

internal HTML
: Use an internal script for inline source. The next tab shows the accepted script type.

internal script
: ```html
  <tp-python query="square(7)">
    <script type="tp/python">
      def square(x):
          return x * x
    </script>
  </tp-python>
  ```

  The component also accepts `tp/python` and `tp/tp-python`.

external file
: ```html
  <tp-python src="/docs/components/python/examples/squares.py" query="square(9)"></tp-python>
  ```

Javascript API
: ```js
  import "/components/python/python.js";

  const component = document.createElement("tp-python");
  component.setAttribute("query", "square(7)");
  const script = document.createElement("script");
  script.setAttribute("type", "tp/python");
  script.textContent = "def square(x):\n    return x * x";
  component.append(script);
  document.body.append(component);
  ```
:::

### Initial configuration

- To override the displayed source filename, set `filename` to a name such as `example.txt`.
- To choose the presentation mode, set `mode` to `default`, `lite` or `simple`.
- To supply the initial query, set `query` to the query text.
- To load a Python program, set `src` to its URL.
- To enable tracing the current source and query in a drawer initially 75% wide, add the boolean `tracer` attribute.
- To supply program inline, set `value` to its text.
- To use a specific API manifest for component help, set `data-tp-help-src` to the manifest URL.
- To resolve relative help links against a source document, set `data-tp-markdown-source` to the document URL.
- To control the text direction, set `dir` to `ltr`, `rtl` or `auto`.
- To identify the language of the component content, set `lang` to a language tag such as `fr`.

### Keyboard shortcuts

<kbd>Mod</kbd> means <kbd>Ctrl</kbd> on Windows and Linux, or <kbd>Cmd</kbd> on macOS.

- To recall the previous command, press <kbd>ArrowUp</kbd> in the query field.
- To recall a newer command or restore the draft, press <kbd>ArrowDown</kbd> in the query field.
- To reload modified source and execute the query, press <kbd>Enter</kbd>/<kbd>Shift</kbd>+<kbd>Enter</kbd> in the query field.

### Authoring

#### Configuration

`mode="default"` (the default) and `mode="lite"` show the normal interface. `mode="simple"` opens the source editor and hides the interpreter header, welcome and engine information, and buttons below the query. The query and output remain available: use Return or Shift+Return to reload changed source before executing. Changing mode preserves the source, query and session.

The Run button, <kbd>Return</kbd> and <kbd>Shift</kbd>+<kbd>Return</kbd> in the query field reload the program if its source has changed, then execute the current query. An unchanged program keeps its existing session. A changed program starts a fresh session, so previous runtime state is discarded; the query text is retained. A source-loading error is shown without executing the query. A successful reload displays “> Program reloaded.” before the query; unchanged source produces no reload message.

#### Source and commands

Use `src` for an external Python file, `value` for a program string, or an inline `<script type="tp/python">`. Source precedence is `src`, then `value`, then script. Inline sources are dedented while preserving Python indentation. `filename` sets the toolbar and editor filename; otherwise the external basename, script filename or `program.py` is used.

Python initializes when the component opens. Wait for the controls to become available. The initial program runs once. Set `query` to prefill the prompt, then select Run or press <kbd>Enter</kbd>. The command remains available for editing, copying or clearing. <kbd>ArrowUp</kbd> and <kbd>ArrowDown</kbd> recall commands. Variables, functions, classes and imports persist until Reset or a source reload.

The final expression is displayed using Python's `repr`; a statement without a result displays `None`. `print` and error output appear in the transcript. Exceptions include a traceback and do not close the session. `await` expressions are supported by Pyodide.

#### Automatic module loading

Before executing the initial program or a command, `tp-python` uses Pyodide’s `loadPackagesFromImports` to detect `import` and `from … import …` statements and load the required supported packages. This applies to inline programs, external `.py` files loaded through `src`, and commands entered in the prompt.

```python
import numpy as np

print(np.mean([1, 2, 3]))  # 2.0
```

NumPy is loaded before this code runs. No `modules` attribute, `loadPackage` call or top-level `await` is needed. This keeps external `.py` files valid Python syntax; browser-specific imports such as `js` and `pyodide.ffi` still require Pyodide.

The standard library is already available. Automatic loading covers packages included in the Pyodide distribution; it does not install arbitrary packages from PyPI or use packages installed in desktop Python. Loading may require a network connection. Download or import failures appear in the component’s output.

Detection examines the submitted source, not dynamic imports such as `importlib.import_module(name)` or the contents of other imported files. For a required Pyodide package, add an explicit import to the submitted program. Local companion files are not fetched automatically from a `src` URL.

#### Matplotlib figures

Import `matplotlib.pyplot` and call `plt.show()` to display charts directly in the interpreter transcript. Matplotlib and its dependencies load automatically; no SVG export, DOM access or package list is needed in your program.

```python
import matplotlib.pyplot as plt

plt.plot([1, 2, 3], [1, 4, 9])
plt.title("Squares")
plt.show()
```

By default, each call displays all currently open figures, then closes them. New figures append charts to the transcript. To update the same chart, retain the figure and its artists, change their data (for example with `image.set_data(pixels)`), then call `plt.show(block=False)`. The figure stays open and its existing chart is refreshed instead of duplicated. Interactive mode (`plt.ion()`) also keeps figures open when `block` is omitted. After Clear, showing a retained figure restores its chart. Clear removes text and charts while retaining Python variables and functions; Reset clears the output and reruns the original program. Charts fit the available transcript width. In a shared notebook session, each chart appears in the cell executing `plt.show()`.

#### Toolbar and session

Edit source opens a `tp-code-editor` configured for Python. Run reloads modified source in a fresh session before executing the query. Reset restores the originally loaded program and initial command. Clear removes the transcript while keeping variables and history. Color, theme and fullscreen apply to this interpreter.

#### Execution trace

The boolean `tracer` attribute enables Trace execution. It is absent by default: no trace button is shown and `openTrace()` does nothing. Add `tracer` to enable it, for example `<tp-python tracer>`. Removing the attribute stops any recording, closes its drawer and removes the button. It can also be changed with the `tracer` boolean property. The button appears in the toolbar in default and lite modes. In simple mode, it appears next to the query while the toolbar remains hidden.

Trace execution opens a resizable `tp-drawer` at an initial width of 75%, containing a `tp-python-tracer`. It records the current program, including unsaved editor changes, followed by the current query. An empty query records only the program. Use `print(...)` in the query to display a value in the trace output.

The recording runs in a fresh isolated Python Worker, without changing the interpreter's variables or transcript. Earlier commands and imports from its live session are not carried over: the source and query must be self-contained. The trace supports the same limits as [Python tracer](#/components/python-tracer/index.md). Closing the drawer stops an active recording; reopening it captures the latest source and query. The existing drawer width is retained after resizing. With `tracer` enabled, `openTrace()` also opens the trace programmatically.

#### Engine information

The engine banner appears only on the first interpreter of this language opened in the page. It is not repeated after Reset, a source reload, or when another interpreter of the same language is opened. Reloading the page allows it to appear again.

The Engine line initially shows `Python · Loading Pyodide…`. After loading, it displays `Python X.Y.Z · Pyodide A.B.C`, using `sys.version` and the loaded Pyodide version. Resetting or reloading the source does not repeat this information. Internet access is required for the initial Pyodide download; browser caching can reuse its files.

#### Execution model and DOM

The interface uses light DOM and shares its toolbar, prompt, editor, history, source loading and lifecycle with the JavaScript and TypeScript interpreters. The Python adapter reuses the library's Pyodide loader in a separate execution context per session. Variables, imports, output and event callbacks are isolated from other interpreters.

Python runs in the browser through [Pyodide](https://pyodide.org/). The standard library is available, but this is not a local desktop Python installation: installed desktop packages and unrestricted filesystem access are not available. A synchronous infinite loop blocks the page. Run trusted code only.

Use `from js import parent` and `parent.document` to access the page containing the interpreter. `js.document` alone refers to its hidden execution context. For event listeners, create and retain a proxy with `pyodide.ffi.create_proxy`; destroy it when no longer used. The DOM example demonstrates this with a `tp-button`. Reset starts a fresh Python session; author-created DOM elements and listeners in the containing page are not automatically removed. Run the setup command again to replace them.

### Programming

#### JavaScript API

`run(code?)` executes the supplied command or current prompt. `clear()`, `reset()` and `toggleSource()` expose the corresponding controls. `applySource()` remains available to reload the editor source without executing a query. Wait until the component's `aria-busy` attribute is `false` before calling methods during initial loading.

#### From a programming language

Each program displays the **Basic usage** example for `tp-python`. Select **Code** to see or edit the program.

::::: tp-tabs
JavaScript
:

  ::: tp-javascript-viewer { src="./examples/languages/javascript.json" }
  :::

OCaml
:

  ::: tp-ocaml-viewer { src="./examples/languages/ocaml.json" }
  :::

Prolog
:

  ::: tp-prolog-viewer { src="./examples/languages/prolog.json" }
  :::

Python
:

  ::: tp-python-viewer { src="./examples/languages/python.json" }
  :::

Scheme
:

  ::: tp-scheme-viewer { src="./examples/languages/scheme.json" }
  :::

TypeScript
:

  ::: tp-typescript-viewer { src="./examples/languages/typescript.json" }
  :::

:::::

#### Importing

::: tp-tabs
script
: Autoloading:

  ```html
  <script type="module" src="tp-loader.js"></script>
  ```

  Cherry picking:

  ```html
  <script type="module" src="/path/to/components/python/python.js"></script>
  ```

import
: ```js
  import "/path/to/components/python/python.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/python/python.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/python/examples/examples.html" }
:::

<!-- -->
<!-- tp-docgen:dependencies:start -->
## Dependencies

All tp-components and external tools used by this component are loaded automatically by this component if they have not already been loaded by another component.

### Internal

<!--
@tp-dependency tp-base
@summary Shared base class for tp-* components.
-->
<!--
@tp-dependency tp-color
@summary Brand color preset controller scoped to the containing element.
-->
<!--
@tp-dependency tp-divider
@summary Visual separator for menus, dropdowns, toolbars, and layouts.
-->
<!--
@tp-dependency tp-fullscreen
@summary Fullscreen controller button.
-->
<!--
@tp-dependency tp-icon
@summary SVG icon component with inline, URL, and registry sources.
-->
<!--
@tp-dependency tp-icon-button
@summary Accessible icon button component.
-->
<!--
@tp-dependency tp-textfield
@summary Single-line and automatically growing multiline text field.
-->
<!--
@tp-dependency tp-theme
@summary Parent-scoped light/dark/auto theme controller with embedded UI.
-->
<!--
@tp-dependency tp-toolbar
@summary Sticky toolbar with start / center / end sections,
-->

- [`<tp-base>`](#/components/base/index.md) : Shared base class for tp-* components.
- [`<tp-color>`](#/components/color/index.md) : Brand color preset controller scoped to the containing element.
- [`<tp-divider>`](#/components/divider/index.md) : Visual separator for menus, dropdowns, toolbars, and layouts.
- [`<tp-fullscreen>`](#/components/fullscreen/index.md) : Fullscreen controller button.
- [`<tp-icon>`](#/components/icon/index.md) : SVG icon component with inline, URL, and registry sources.
- [`<tp-icon-button>`](#/components/icon-button/index.md) : Accessible icon button component.
- [`<tp-textfield>`](#/components/textfield/index.md) : Single-line and automatically growing multiline text field.
- [`<tp-theme>`](#/components/theme/index.md) : Parent-scoped light/dark/auto theme controller with embedded UI.
- [`<tp-toolbar>`](#/components/toolbar/index.md) : Sticky toolbar with start / center / end sections,

| Loaded on demand | Role |
| --- | --- |
| [`<tp-code-editor>`](#/components/code-editor/index.md) | CodeMirror-based code editor component. |
| [`<tp-drawer>`](#/components/drawer/index.md) | Drawer overlay component. |
| [`<tp-python-tracer>`](#/components/python-tracer/index.md) | Records and replays Python execution with variables, call frames and object references. |

### External

<!--
@credit Pyodide https://pyodide.org/
@summary Python execution in the browser.
-->
<!--
@credit tp-utilities https://www.npmjs.com/package/@tp/tp-utilities
@summary Shared parsers, games and rendering utilities.
-->

- [Pyodide](https://pyodide.org/) : Python execution in the browser.
- [tp-utilities](https://www.npmjs.com/package/@tp/tp-utilities) : Shared parsers, games and rendering utilities.
<!-- tp-docgen:dependencies:end -->
