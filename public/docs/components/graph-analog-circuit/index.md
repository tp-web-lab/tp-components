<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="graph-analog-circuit" library="components" size="1.25em"></tp-icon> Analog circuits

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-graph-analog-circuit>` element provides an interactive analog-circuit editor and transient simulator.

<!-- tp-docgen:introduction:start -->
<tp-graph-analog-circuit grid="" grid-size="20" message="Run the transient analysis and inspect Vin and Vout." src="/docs/components/graph-analog-circuit/examples/rc-filter.json"></tp-graph-analog-circuit>
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-graph-analog-circuit" src="/docs/components/graph-analog-circuit/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::::: tp-tabs
no content
: ```html
  <tp-graph-analog-circuit></tp-graph-analog-circuit>
  ```

value attribute
: This component does not use a `value` attribute for initial content.

internal HTML
: Use an internal script for inline source. The next tab shows the accepted script type.

internal script
: ```html
  <tp-graph-analog-circuit>
    <script type="tp/graph">
      {"version":1,"nodes":[],"edges":[]}
    </script>
  </tp-graph-analog-circuit>
  ```

  The component also accepts `tp/graph-analog-circuit` and `tp/tp-graph-analog-circuit`.

external file
: ```html
  <tp-graph-analog-circuit src="/docs/components/graph-analog-circuit/examples/rc-filter.json"></tp-graph-analog-circuit>
  ```

Javascript API
: ```js
  import "/components/graph-analog-circuit/graph-analog-circuit.js";

  const component = document.createElement("tp-graph-analog-circuit");
  component.setAttribute("grid", "");
  component.setAttribute("grid-size", "20");
  component.setAttribute("message", "Run the transient analysis and inspect Vin and Vout.");
  component.setAttribute("src", "/docs/components/graph-analog-circuit/examples/rc-filter.json");
  document.body.append(component);
  ```
:::::

### Initial configuration

- To open the shape palette initially, add the boolean `palette` attribute.

- To display the snapping grid and snap to it, add the boolean `grid` attribute.
- To change the grid spacing, set `grid-size` to the distance in graph units.
- To show a graph status message, set `message` to the message text.
- To keep port attachment points visible, add the boolean `ports-visible` attribute.
- To prevent graph editing while keeping navigation available, add the boolean `readonly` attribute.
- To load a graph from JSON, set `src` to its URL.
- To use a specific API manifest for component help, set `data-tp-help-src` to the manifest URL.
- To resolve relative help links against a source document, set `data-tp-markdown-source` to the document URL.
- To control the text direction, set `dir` to `ltr`, `rtl` or `auto`.
- To identify the language of the component content, set `lang` to a language tag such as `fr`.

### Keyboard shortcuts

<kbd>Mod</kbd> means <kbd>Ctrl</kbd> on Windows and Linux, or <kbd>Cmd</kbd> on macOS.

- To delete the selected graph elements, press <kbd>Delete</kbd>/<kbd>Backspace</kbd> outside text fields.
- To copy the selected graph elements, press <kbd>Mod</kbd>+<kbd>C</kbd>.
- To cut the selected graph elements, press <kbd>Mod</kbd>+<kbd>X</kbd>.
- To paste graph elements, press <kbd>Mod</kbd>+<kbd>V</kbd>.
- To undo a graph edit, press <kbd>Mod</kbd>+<kbd>Z</kbd>.
- To redo a graph edit, press <kbd>Mod</kbd>+<kbd>Shift</kbd>+<kbd>Z</kbd>/<kbd>Mod</kbd>+<kbd>Y</kbd>.
- To save the graph title or a single-line label while editing it, press <kbd>Enter</kbd>.
- To save a multiline graph label, press <kbd>Mod</kbd>+<kbd>Enter</kbd>.
- To cancel inline editing, press <kbd>Escape</kbd>.
- To move the selected nodes left by 1 drawing unit, press <kbd>ArrowLeft</kbd>.
- To move the selected nodes left by 10 drawing units, press <kbd>Shift</kbd>+<kbd>ArrowLeft</kbd>.
- To move the selected nodes up by 1 drawing unit, press <kbd>ArrowUp</kbd>.
- To move the selected nodes up by 10 drawing units, press <kbd>Shift</kbd>+<kbd>ArrowUp</kbd>.
- To move the selected nodes right by 1 drawing unit, press <kbd>ArrowRight</kbd>.
- To move the selected nodes right by 10 drawing units, press <kbd>Shift</kbd>+<kbd>ArrowRight</kbd>.
- To move the selected nodes down by 1 drawing unit, press <kbd>ArrowDown</kbd>.
- To move the selected nodes down by 10 drawing units, press <kbd>Shift</kbd>+<kbd>ArrowDown</kbd>.

### Authoring

Use `<tp-graph-analog-circuit>` as shown below.

```html
<tp-graph-analog-circuit grid grid-size="20" message="Run the transient analysis and inspect Vin and Vout." src="/docs/components/graph-analog-circuit/examples/rc-filter.json"></tp-graph-analog-circuit>
```

### Programming

#### From a programming language

Each program displays the **Basic usage** example for `tp-graph-analog-circuit`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/graph-analog-circuit/graph-analog-circuit.js"></script>
  ```

import
: ```js
  import "/path/to/components/graph-analog-circuit/graph-analog-circuit.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/graph-analog-circuit/graph-analog-circuit.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/graph-analog-circuit/examples/examples.html" }
:::

<!-- -->
<!-- tp-docgen:dependencies:start -->
## Dependencies

All tp-components and external tools used by this component are loaded automatically by this component if they have not already been loaded by another component.

### Internal

<!--
@tp-dependency tp-button-group
@summary Button group component for organizing multiple buttons.
-->
<!--
@tp-dependency tp-graph-editor
@summary Extensible interactive graph editor.
-->
<!--
@tp-dependency tp-icon-button
@summary Accessible icon button component.
-->
<!--
@tp-dependency tp-markdown
@summary Markdown rendering component.
-->

- [`<tp-button-group>`](#/components/button-group/index.md) : Button group component for organizing multiple buttons.
- [`<tp-graph-editor>`](#/components/graph-editor/index.md) : Extensible interactive graph editor.
- [`<tp-icon-button>`](#/components/icon-button/index.md) : Accessible icon button component.
- [`<tp-markdown>`](#/components/markdown/index.md) : Markdown rendering component.

### External

<!--
@summary No external dependency.
-->
No external dependency
<!-- tp-docgen:dependencies:end -->
