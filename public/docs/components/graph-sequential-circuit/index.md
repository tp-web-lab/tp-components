<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="graph-sequential-circuit" library="components" size="1.25em"></tp-icon> Sequential logical circuit

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-graph-sequential-circuit>` element edits and simulates synchronous sequential logic circuits.

<!-- tp-docgen:introduction:start -->
<tp-graph-sequential-circuit id="sequential-counter" grid="" grid-size="20" message="Hubs distribute CLK, Q0, and Q1 along separate orthogonal lanes." src="/docs/components/graph-sequential-circuit/examples/two-bit-counter.json"></tp-graph-sequential-circuit>
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-graph-sequential-circuit" src="/docs/components/graph-sequential-circuit/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::::: tp-tabs
no content
: ```html
  <tp-graph-sequential-circuit></tp-graph-sequential-circuit>
  ```

value attribute
: This component does not use a `value` attribute for initial content.

internal HTML
: Use an internal script for inline source. The next tab shows the accepted script type.

internal script
: ```html
  <tp-graph-sequential-circuit>
    <script type="tp/graph">
      {"version":1,"nodes":[],"edges":[]}
    </script>
  </tp-graph-sequential-circuit>
  ```

  The component also accepts `tp/graph-sequential-circuit` and `tp/tp-graph-sequential-circuit`.

external file
: ```html
  <tp-graph-sequential-circuit src="/docs/components/graph-sequential-circuit/examples/two-bit-counter.json"></tp-graph-sequential-circuit>
  ```

Javascript API
: ```js
  import "/components/graph-sequential-circuit/graph-sequential-circuit.js";

  const component = document.createElement("tp-graph-sequential-circuit");
  component.setAttribute("id", "sequential-counter");
  component.setAttribute("grid", "");
  component.setAttribute("grid-size", "20");
  component.setAttribute("message", "Hubs distribute CLK, Q0, and Q1 along separate orthogonal lanes.");
  component.setAttribute("src", "/docs/components/graph-sequential-circuit/examples/two-bit-counter.json");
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
- To toggle the focused terminal, press <kbd>Enter</kbd>/<kbd>Space</kbd>.

### Authoring

Use `<tp-graph-sequential-circuit>` as shown below.

```html
<tp-graph-sequential-circuit id="sequential-counter" grid grid-size="20" message="Hubs distribute CLK, Q0, and Q1 along separate orthogonal lanes." src="/docs/components/graph-sequential-circuit/examples/two-bit-counter.json"></tp-graph-sequential-circuit>
```

### Programming

#### From a programming language

Each program displays the **Basic usage** example for `tp-graph-sequential-circuit`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/graph-sequential-circuit/graph-sequential-circuit.js"></script>
  ```

import
: ```js
  import "/path/to/components/graph-sequential-circuit/graph-sequential-circuit.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/graph-sequential-circuit/graph-sequential-circuit.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/graph-sequential-circuit/examples/examples.html" }
:::

<!-- -->
<!-- tp-docgen:dependencies:start -->
## Dependencies

All tp-components and external tools used by this component are loaded automatically by this component if they have not already been loaded by another component.

### Internal

<!--
@tp-dependency tp-graph-logical-circuit
@summary Interactive combinational logic circuit editor and simulator.
-->
<!--
@tp-dependency tp-icon-button
@summary Accessible icon button component.
-->

- [`<tp-graph-logical-circuit>`](#/components/graph-logical-circuit/index.md) : Interactive combinational logic circuit editor and simulator.
- [`<tp-icon-button>`](#/components/icon-button/index.md) : Accessible icon button component.

### External

<!--
@summary No external dependency.
-->
No external dependency
<!-- tp-docgen:dependencies:end -->
