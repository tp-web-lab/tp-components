<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="python-playground" library="components" size="1.25em"></tp-icon> Python Playground

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-python-playground>` element edits and runs a Python project.

<!-- tp-docgen:introduction:start -->
<tp-python-playground src="/docs/components/_shared/intro-projects/python.json"></tp-python-playground>
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-python-playground" src="/docs/components/python-playground/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::: tp-tabs
no content
: ```html
  <tp-python-playground></tp-python-playground>
  ```

value attribute
: This component does not use a `value` attribute for initial content.

internal HTML
: Use an internal script for inline source. The next tab shows the accepted script type.

internal script
: ```html
  <tp-python-playground>
    <script type="tp/json">{"files":[]}</script>
  </tp-python-playground>
  ```

  The component also accepts `tp/python-playground` and `tp/tp-python-playground`.

external file
: ```html
  <tp-python-playground src="./project.json"></tp-python-playground>
  ```

  ```html
  <tp-python-playground repository="./project/"></tp-python-playground>
  ```

Javascript API
: ```js
  import "/components/python-playground/python-playground.js";

  const component = document.createElement("tp-python-playground");
  component.setAttribute("src", "/docs/components/_shared/intro-projects/python.json");
  document.body.append(component);
  ```
:::

### Initial configuration

- To prevent edits to the source, add the boolean `readonly` attribute.
- To open the compact interface when no mode is specified, add the boolean `lite` attribute.
- To choose the presentation mode, set `mode` to `default`, `lite` or `simple`.
- To load a project, set `repository` to the directory path.
- To load a JSON project or a source file, set `src` to its URL.
- To use a specific API manifest for component help, set `data-tp-help-src` to the manifest URL.
- To resolve relative help links against a source document, set `data-tp-markdown-source` to the document URL.
- To control the text direction, set `dir` to `ltr`, `rtl` or `auto`.
- To identify the language of the component content, set `lang` to a language tag such as `fr`.

### Keyboard shortcuts

<kbd>Mod</kbd> means <kbd>Ctrl</kbd> on Windows and Linux, or <kbd>Cmd</kbd> on macOS.

- To run the current project, press <kbd>Shift</kbd>+<kbd>Enter</kbd>.

### Authoring

The `src` attribute accepts either a JSON project or a single python source file (`.py`). For a source file, the component creates a project using its filename as the entry point and adds an `index.html` containing `<main id="app"></main>`.

```html
<tp-python-playground src="/docs/components/_shared/single-source/example.py"></tp-python-playground>
```

Source contents are preserved. URL query parameters do not affect extension detection. Local companion files are not fetched automatically: use a JSON project or `repository` for multiple files. Pyodide packages are loaded as described below. Source priority remains `src`, then `repository`, then internal content. Missing or incompatible files produce a console error. Existing JSON sources, including extensionless URLs, remain supported.

#### Automatic module loading

Before running the project, `<tp-python-playground>` uses Pyodide’s `loadPackagesFromImports` to detect `import` and `from … import …` statements in the entry file and load the required supported packages. This also applies when `src` points directly to a `.py` file. Test runs perform the same detection on the test entry file.

```python
import numpy as np

print(np.mean([1, 2, 3]))  # 2.0
```

NumPy is loaded before this code runs. No `modules` attribute, `loadPackage` call or top-level `await` is needed. Browser-specific imports such as `js` and `pyodide.ffi` still require Pyodide.

The standard library is already available. Automatic loading covers packages included in the Pyodide distribution; it does not install arbitrary packages from PyPI or use packages installed in desktop Python. Loading may require a network connection. Download or import failures appear in the component’s output.

Detection examines the entry file, not dynamic imports such as `importlib.import_module(name)` or the contents of other project modules. For those cases, declare the required Pyodide packages in the JSON project’s top-level `libs` array, for example `"libs": ["numpy"]`. These packages are loaded before execution and before tests. Include local companion files in the project; `libs` does not fetch Python source files.

You can also call `await component.setLibraries(["numpy"])` to replace the explicit package list and rerun the project while preserving current file edits. An empty list removes explicit preloads but does not disable automatic import detection. The playground’s **Python libs** menu provides presets for NumPy, Pandas and Matplotlib.

#### Updating a Matplotlib figure

Use `plt.show(block=False)` to keep figures open. Retain the figure and its artists, change their data, then call `plt.show(block=False)` again: the existing chart is updated instead of duplicated.

```python
import matplotlib.pyplot as plt

fig, ax = plt.subplots()
line, = ax.plot([0, 1, 2], [0, 1, 0])
plt.show(block=False)

line.set_ydata([1, 0, 1])
plt.show(block=False)  # One chart, with the updated values.
```

This works for multiple open figures and for image updates using `image.set_data(pixels)`. Interactive mode (`plt.ion()`) also keeps figures open when `block` is omitted. By default, `plt.show()` displays and closes the open figures; creating a new figure produces a separate chart, even if Matplotlib reuses its number. Running the whole project again creates a fresh preview and runs the program from the entry file.

#### Test results

Set the project's `test` path to a Python test module. Import `unittest`, define `TestCase` subclasses and import the project modules you want to test. The runner loads the module and discovers tests automatically; do not call `unittest.main()`.

The common results table lists suite, test, status and details. It handles assertions, unexpected errors, class/module fixture failures, `skip`, `expectedFailure` and unexpected successes. Each `subTest` has its own row; a parent test is not counted again when its subtests have been reported. Counts therefore describe the displayed cases, which can exceed unittest's top-level method count.

An empty suite or a test-module import error is a failure. Expand **Engine output** to inspect printed messages and tracebacks. Test runs share the existing Pyodide execution queue so concurrent previews do not overwrite each other's callbacks.

### Programming

#### Programmatic toolbar actions

Toolbar and menu actions are also available as named methods. The API tab includes methods inherited from the shared playground.

| Action | Method |
| --- | --- |
| Run / Test / Reset | `run()` / `test()` / `reset()` |
| New / Clear project | `newProject()` / `clearProject()` |
| Open source file | `openSourceFile()` |
| Save / Save as | `saveFile()` / `saveFileAs()` |
| Import / Export project | `importProject()` / `exportProject()` |
| Save / Load / Clear browser memory | `saveInMemory()` / `loadFromMemory()` / `clearMemory()` |
| Load a bundled example | `loadExample(id)` |
| Language help | `showLanguageHelp()` |
| Show/hide the editor toolbar | `toggleEditorToolbar()` |

File choosers may require a user gesture. Await asynchronous methods to wait for completion. Browser memory stores one project per playground language.

Use `setLibraries(names)` to replace the selected Python packages and rerun the project.

#### From a programming language

Each program displays the **Basic usage** example for `tp-python-playground`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/python-playground/python-playground.js"></script>
  ```

import
: ```js
  import "/path/to/components/python-playground/python-playground.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/python-playground/python-playground.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/python-playground/examples/examples.html" }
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
@tp-dependency tp-button
@summary Button component that supports native button and link rendering.
-->
<!--
@tp-dependency tp-code-editor
@summary CodeMirror-based code editor component.
-->
<!--
@tp-dependency tp-console
@summary Displays structured console output.
-->
<!--
@tp-dependency tp-drawer
@summary Drawer overlay component.
-->
<!--
@tp-dependency tp-dropdown
@summary Dropdown menu component.
-->
<!--
@tp-dependency tp-filesystem
@summary In-memory file system component.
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
@tp-dependency tp-iframe
@summary Controlled iframe component.
-->
<!--
@tp-dependency tp-menu
@summary Accessible menu component.
-->
<!--
@tp-dependency tp-splitter
@summary Splitter component with two resizable panels.
-->
<!--
@tp-dependency tp-switcher
@summary Switches between horizontal and vertical layouts based on available space.
-->
<!--
@tp-dependency tp-tabs
@summary Accessible tabs component with keyboard and reorder support.
-->
<!--
@tp-dependency tp-toolbar
@summary Sticky toolbar with start / center / end sections,
-->

- [`<tp-base>`](#/components/base/index.md) : Shared base class for tp-* components.
- [`<tp-button>`](#/components/button/index.md) : Button component that supports native button and link rendering.
- [`<tp-code-editor>`](#/components/code-editor/index.md) : CodeMirror-based code editor component.
- [`<tp-console>`](#/components/console/index.md) : Displays structured console output.
- [`<tp-drawer>`](#/components/drawer/index.md) : Drawer overlay component.
- [`<tp-dropdown>`](#/components/dropdown/index.md) : Dropdown menu component.
- [`<tp-filesystem>`](#/components/filesystem/index.md) : In-memory file system component.
- [`<tp-fullscreen>`](#/components/fullscreen/index.md) : Fullscreen controller button.
- [`<tp-icon>`](#/components/icon/index.md) : SVG icon component with inline, URL, and registry sources.
- [`<tp-icon-button>`](#/components/icon-button/index.md) : Accessible icon button component.
- [`<tp-iframe>`](#/components/iframe/index.md) : Controlled iframe component.
- [`<tp-menu>`](#/components/menu/index.md) : Accessible menu component.
- [`<tp-splitter>`](#/components/splitter/index.md) : Splitter component with two resizable panels.
- [`<tp-switcher>`](#/components/switcher/index.md) : Switches between horizontal and vertical layouts based on available space.
- [`<tp-tabs>`](#/components/tabs/index.md) : Accessible tabs component with keyboard and reorder support.
- [`<tp-toolbar>`](#/components/toolbar/index.md) : Sticky toolbar with start / center / end sections,

### External

<!--
@credit es-module-lexer https://github.com/guybedford/es-module-lexer
@summary ECMAScript module import analysis.
-->
<!--
@credit Lit https://lit.dev/
@summary Web-component examples and import maps.
-->
<!--
@credit Pyodide https://pyodide.org/
@summary Python execution in the browser.
-->
<!--
@credit tp-utilities https://www.npmjs.com/package/@tp/tp-utilities
@summary Shared parsers, games and rendering utilities.
-->
<!--
@credit Zod https://zod.dev/
@summary Runtime schema validation.
-->

- [es-module-lexer](https://github.com/guybedford/es-module-lexer) : ECMAScript module import analysis.
- [Lit](https://lit.dev/) : Web-component examples and import maps.
- [Pyodide](https://pyodide.org/) : Python execution in the browser.
- [tp-utilities](https://www.npmjs.com/package/@tp/tp-utilities) : Shared parsers, games and rendering utilities.
- [Zod](https://zod.dev/) : Runtime schema validation.
<!-- tp-docgen:dependencies:end -->
