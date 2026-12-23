<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="python-viewer" library="components" size="1.25em"></tp-icon> Python Viewer

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-python-viewer>` element displays and runs one Python example in a compact interface.

<!-- tp-docgen:introduction:start -->
<tp-python-viewer src="/docs/components/_shared/intro-projects/python.json"></tp-python-viewer>
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-python-viewer" src="/docs/components/python-viewer/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::: tp-tabs
no content
: ```html
  <tp-python-viewer></tp-python-viewer>
  ```
  Without explicit content, the viewer opens its default Python example.

value attribute
: This component does not use a `value` attribute for initial content.

internal HTML
: Use an internal script for inline source. The next tab shows the accepted script type.

internal script
: ```html
  <tp-python-viewer>
    <script type="tp/python">
      message = "Hello Python"
      print(message)
    </script>
  </tp-python-viewer>
  ```
  The internal script may use `type="tp/python"` (recommended) or
  `type="tp/python-viewer"`. Its content is dedented before it replaces the project's main file.

  The component also accepts `tp/python-viewer` and `tp/tp-python-viewer`.

external file
: ```html
  <tp-python-viewer src="./example.json"></tp-python-viewer>
  ```
  The `src` file describes the complete project, including its entry point and files.

  ```html
  <tp-python-viewer repository="./example/"></tp-python-viewer>
  ```
  The `repository` directory contains the project metadata and files.

Javascript API
: ```js
  import "/components/python-viewer/python-viewer.js";

  const component = document.createElement("tp-python-viewer");
  component.setAttribute("src", "/docs/components/_shared/intro-projects/python.json");
  document.body.append(component);
  ```
:::

### Initial configuration

- To prevent edits to the source, add the boolean `readonly` attribute. Readers can still select and copy code and use the viewer controls.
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

- To run the current source from the viewer, including while editing code, press <kbd>Shift</kbd>+<kbd>Enter</kbd>.
- To run the current project, press <kbd>Shift</kbd>+<kbd>Enter</kbd>.

### Authoring

The `src` attribute accepts either a JSON project or a single python source file (`.py`). For a source file, the component creates a project using its filename as the entry point and adds an `index.html` containing `<main id="app"></main>`.

```html
<tp-python-viewer src="/docs/components/_shared/single-source/example.py"></tp-python-viewer>
```

Source contents are preserved. URL query parameters do not affect extension detection. Local companion files are not fetched automatically: use a JSON project or `repository` for multiple files. Pyodide packages are loaded as described below. Source priority remains `src`, then `repository`, then internal content. Missing or incompatible files produce a console error. Existing JSON sources, including extensionless URLs, remain supported.

#### Automatic module loading

Before running the project, `<tp-python-viewer>` uses Pyodide’s `loadPackagesFromImports` to detect `import` and `from … import …` statements in the entry file and load the required supported packages. This also applies when `src` points directly to a `.py` file. Test runs perform the same detection on the test entry file.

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

#### Presentation mode

Set `mode="default"` for the standard viewer, `mode="lite"` for the compact presentation, or `mode="simple"` for only the source editor and rendered output. Simple mode always shows both panes, hides the viewer toolbar and uses <kbd>Shift</kbd>+<kbd>Enter</kbd> to run the edited source. The panes adapt to the available width.

The historical boolean `lite` attribute remains an alias for `mode="lite"` when `mode` is absent. An explicit `mode` takes precedence; unsupported values use `default`. Changing the mode preserves the current editable source.

Programming viewers already use a compact toolbar, so `lite` retains their standard controls. In all three modes, the console is initially hidden and opens automatically when a console message or error arrives. Clearing the console hides it again.

### Programming

#### From a programming language

Each program displays the **Basic usage** example for `tp-python-viewer`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/python-viewer/python-viewer.js"></script>
  ```

import
: ```js
  import "/path/to/components/python-viewer/python-viewer.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/python-viewer/python-viewer.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/python-viewer/examples/examples.html" }
:::

<!-- -->
<!-- tp-docgen:dependencies:start -->
## Dependencies

All tp-components and external tools used by this component are loaded automatically by this component if they have not already been loaded by another component.

### Internal

<!--
@tp-dependency tp-python-playground
@summary Python playground component.
-->

- [`<tp-python-playground>`](#/components/python-playground/index.md) : Python playground component.

### External

<!--
@summary No external dependency.
-->
No external dependency
<!-- tp-docgen:dependencies:end -->
