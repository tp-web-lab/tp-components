<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="graph-editor" library="components" size="1.25em"></tp-icon> Graph editor

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-graph-editor>` element edits and animates domain-specific graphs.

<!-- tp-docgen:introduction:start -->
<tp-graph-editor grid="" grid-size="20" message="Graph message area" src="/docs/components/graph-editor/examples/graph-example.json"></tp-graph-editor>
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-graph-editor" src="/docs/components/graph-editor/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::: tp-tabs
no content
: ```html
  <tp-graph-editor></tp-graph-editor>
  ```

value attribute
: This component does not use a `value` attribute for initial content; assign a graph object to the JavaScript `value` property.

internal HTML
: Use an internal script for inline source. The next tab shows the accepted script type.

internal script
: ```html
  <tp-graph-editor>
    <script type="tp/graph">{"nodes":[],"edges":[]}</script>
  </tp-graph-editor>
  ```

  The component also accepts `tp/graph-editor` and `tp/tp-graph-editor`.

external file
: ```html
  <tp-graph-editor src="./graph.json"></tp-graph-editor>
  ```

Javascript API
: ```js
  import "/components/graph-editor/graph-editor.js";

  const component = document.createElement("tp-graph-editor");
  document.body.append(component);
  component.value = { version: 1, nodes: [{ id: "start", type: "node", x: 80, y: 80, label: "Start" }], edges: [] };
  ```
:::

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

The editor deliberately separates four concerns:

- the serializable graph document;
- palettes that describe available shapes;
- SVG renderers that control their appearance;
- simulators that compute animated state transitions.

This separation allows the same editor to support Petri nets, logic circuits, query trees, geometric optics diagrams, state machines, and other domains without putting their semantics into the core component.

#### Empty editor

Add `grid` to display a dotted grid and snap node positions to it. `grid-size` is expressed in graph units.

```html
<tp-graph-editor grid grid-size="20"></tp-graph-editor>
```

The generic palette contains circular nodes and four link modes: no arrow, a forward arrow, a backward arrow, or arrows at both endpoints. `backward` reverses the visible arrow without exchanging `source` and `target`. Select a link mode before dragging from a node port. Parallel links are automatically rendered as separate Bézier curves. A link whose source and target are the same node is rendered as two circular arcs through an external apex, so the loop stays outside the node. Its endpoints always use two distinct ports, and additional self-links use progressively larger radii. Older self-links without ports are normalized automatically.

### Programming

#### From a programming language

Each program displays the **Basic usage** example for `tp-graph-editor`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/graph-editor/graph-editor.js"></script>
  ```

import
: ```js
  import "/path/to/components/graph-editor/graph-editor.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/graph-editor/graph-editor.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/graph-editor/examples/examples.html" }
:::

<!-- -->
<!-- tp-docgen:dependencies:start -->
## Dependencies

All tp-components and external tools used by this component are loaded automatically by this component if they have not already been loaded by another component.

### Internal

<!--
@tp-dependency tp-accordion
@summary Collapsible multi-panels element.
-->
<!--
@tp-dependency tp-base
@summary Shared base class for tp-* components.
-->
<!--
@tp-dependency tp-button-group
@summary Button group component for organizing multiple buttons.
-->
<!--
@tp-dependency tp-code-editor
@summary CodeMirror-based code editor component.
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
@tp-dependency tp-dropdown
@summary Dropdown menu component.
-->
<!--
@tp-dependency tp-fullscreen
@summary Fullscreen controller button.
-->
<!--
@tp-dependency tp-icon-button
@summary Accessible icon button component.
-->
<!--
@tp-dependency tp-save-image
@summary Downloads an anchored image as SVG, PNG or WebP.
-->
<!--
@tp-dependency tp-theme
@summary Parent-scoped light/dark/auto theme controller with embedded UI.
-->
<!--
@tp-dependency tp-toolbar
@summary Sticky toolbar with start / center / end sections,
-->

- [`<tp-accordion>`](#/components/accordion/index.md) : Collapsible multi-panels element.
- [`<tp-base>`](#/components/base/index.md) : Shared base class for tp-* components.
- [`<tp-button-group>`](#/components/button-group/index.md) : Button group component for organizing multiple buttons.
- [`<tp-code-editor>`](#/components/code-editor/index.md) : CodeMirror-based code editor component.
- [`<tp-color>`](#/components/color/index.md) : Brand color preset controller scoped to the containing element.
- [`<tp-divider>`](#/components/divider/index.md) : Visual separator for menus, dropdowns, toolbars, and layouts.
- [`<tp-dropdown>`](#/components/dropdown/index.md) : Dropdown menu component.
- [`<tp-fullscreen>`](#/components/fullscreen/index.md) : Fullscreen controller button.
- [`<tp-icon-button>`](#/components/icon-button/index.md) : Accessible icon button component.
- [`<tp-save-image>`](#/components/save-image/index.md) : Downloads an anchored image as SVG, PNG or WebP.
- [`<tp-theme>`](#/components/theme/index.md) : Parent-scoped light/dark/auto theme controller with embedded UI.
- [`<tp-toolbar>`](#/components/toolbar/index.md) : Sticky toolbar with start / center / end sections,

### External

<!--
@credit tp-utilities https://www.npmjs.com/package/@tp/tp-utilities
@summary Shared parsers, games and rendering utilities.
-->
<!--
@credit Zod https://zod.dev/
@summary Runtime schema validation.
-->

- [tp-utilities](https://www.npmjs.com/package/@tp/tp-utilities) : Shared parsers, games and rendering utilities.
- [Zod](https://zod.dev/) : Runtime schema validation.
<!-- tp-docgen:dependencies:end -->
