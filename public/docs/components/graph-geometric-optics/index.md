<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="graph-geometric-optics" library="components" size="1.25em"></tp-icon> Geometric optics

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-graph-geometric-optics>` element edits and simulates a paraxial geometric-optics bench.

<!-- tp-docgen:introduction:start -->
<tp-graph-geometric-optics id="optics-example" toolbar="" grid="" grid-size="20" message="Move the lens or screen and inspect the paraxial analysis." src="/docs/components/graph-geometric-optics/examples/converging-lens.json"></tp-graph-geometric-optics>
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-graph-geometric-optics" src="/docs/components/graph-geometric-optics/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::::: tp-tabs
no content
: ```html
  <tp-graph-geometric-optics></tp-graph-geometric-optics>
  ```

value attribute
: This component does not use a `value` attribute for initial content.

internal HTML
: Use an internal script for inline source. The next tab shows the accepted script type.

internal script
: ```html
  <tp-graph-geometric-optics>
    <script type="tp/graph">
      {"version":1,"nodes":[],"edges":[]}
    </script>
  </tp-graph-geometric-optics>
  ```

  The component also accepts `tp/graph-geometric-optics` and `tp/tp-graph-geometric-optics`.

external file
: ```html
  <tp-graph-geometric-optics src="/docs/components/graph-geometric-optics/examples/converging-lens.json"></tp-graph-geometric-optics>
  ```

Javascript API
: ```js
  import "/components/graph-geometric-optics/graph-geometric-optics.js";

  const component = document.createElement("tp-graph-geometric-optics");
  component.setAttribute("id", "optics-example");
  component.setAttribute("toolbar", "");
  component.setAttribute("grid", "");
  component.setAttribute("grid-size", "20");
  component.setAttribute("message", "Move the lens or screen and inspect the paraxial analysis.");
  component.setAttribute("src", "/docs/components/graph-geometric-optics/examples/converging-lens.json");
  document.body.append(component);
  ```
:::::

Set `data.xRange` in the graph JSON to frame a horizontal interval on load and resize. For example, `"xRange": [0, 600]` centers the optical axis at x = 300 and leaves a small margin for the endpoint labels. The full bench remains available.

In a node’s `data`, use `"locked": true` to keep an element fixed and exclude it from selection. Use `"moveAxis": "x"` or `"moveAxis": "y"` to restrict movement to one axis. In the magnifying glass example, drag the arrow or its label horizontally. The lens stays fixed at x = 300.

Interfaces and media can share a bench. For example, place an air–water plane interface (indices 1 and 1.33) before a glass slab (index 1.50). The ray then crosses air → water → glass → water. The interface table lists both faces of the slab with their surrounding indices.

Select a homogeneous medium, a GRIN medium, a plane or curved interface, a thick spherical lens or a water drop and toggle **Dispersive** to enable or disable spectral refraction. This setting is stored as the boolean `data.dispersive` on each graph node and supports undo/redo. It defaults to `true` for water drops and `false` for other elements. The public `updateDispersion(boolean)` method changes the selected element.

Dispersion traces five wavelengths (420, 470, 530, 585 and 650 nm). For other media, an illustrative Cauchy law adds `10000 × (1/λ² − 1/585²)` to the specified index, with λ in nm; an index of 1 stays unchanged. For GRIN media, this adjusts the base index. Water retains its illustrative law `1.32 + 10000/λ²`; disabling dispersion uses its 585 nm index for all rays. These are teaching models, not measured material data. Thin ideal lenses and mirrors have no dispersion setting. Analysis tables and focal markers retain the reference-index calculation.

A water-drop experiment pairs a point source with a spherical water drop from the Media palette. Add a plane, convex or concave interface before or after the drop to refract the incident and emerging rays. Drag the drop across the beam or edit its radius. Five wavelengths show the directly transmitted rays and the rays emerging after one internal reflection. A centered beam emerges without angular dispersion.

### Initial configuration

- To show all tools, add `toolbar` without a value. Omit it for a bare bench or set it to a list of groups.
- To display the snapping grid and snap to it, add the boolean `grid` attribute.
- To change the grid spacing, set `grid-size` to the distance in graph units.
- To show a graph status message, set `message` to the message text.
- To open the optical shape palette initially, add the boolean `palette` attribute. The toolbar button lets you show or hide it at any time.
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

The optical analysis panel starts closed. Use the table icon beside **Graph JSON** to open or close it.

New point sources start with a 10° opening angle and a 10° orientation. Select an optical element to change its **Label**, **X** and **Y** below the bench. Drag a slider for a live preview or use its arrow keys for fine adjustments. The axes meet at the left end of the optical axis. X increases to the right and Y upwards. Both axes have ticks every 25 bench units and labels every 50. For example, Y = 50 places the element 50 units above the optical axis. The JSON graph keeps the editor’s downward-positive canvas coordinates: bench Y equals `data.axisY - node.y`.

To measure a ray angle, activate **Measure optical angles** (the perpendicular icon) in the upper toolbar, then click a marked impact or choose one from **Impact**. The dashed line is the local surface normal. The arcs show incidence (*i*), reflection (*i′*) and refraction (*r*) for the branches drawn at that surface. The reading follows the ray when the source or surface moves. For a thick lens, select either face. For a water drop, the list distinguishes wavelengths and internal reflections.

The construction buttons in the upper toolbar use the measurement rules from Plot / Geometry. Click a traced segment to highlight it. Choose **Intersection point** and click an impact, or select two crossing ray segments, to define a named point. Choose **Length** for one segment or two points, **Angle** for two intersecting segments or three points (vertex second), and **Area** for an ordered polygon (select the first vertex again to close it). Use the **Support** list to distinguish overlapping segments. Impact points are initially named **I1**, **I2**, and so on. Double-click the point name, enter a label, and press **Enter** to save. Drag an optical element’s label to move its name independently of the element. Named points and measurements follow their supports and are saved with the graph. Lengths use bench units and areas use squared bench units. Drag a displayed value to move its label. Each label keeps its offset as the rays move, and Undo restores its previous position.

#### Toolbar groups

The bench remains interactive when both toolbars are hidden. For example, `toolbar="view analysis fullscreen"` keeps the view controls, optical analysis and fullscreen button. Separate groups with spaces or commas. Unknown names are ignored.

| Group | Controls |
| --- | --- |
| `palette` | Show or hide the shape palette. The independent `palette` attribute opens it initially. |
| `edit` | Undo, redo, area selection, clipboard, labels, title and comment color. |
| `view` | Zoom, center and grid. |
| `measure` | Rays, intersections, lengths, areas, angles, optical normals and comments. |
| `files` | Import and export JSON and save an image. |
| `json` | Show or hide the JSON editor. |
| `analysis` | Show or hide optical analysis. |
| `appearance` | Color and theme. |
| `fullscreen` | Enter or leave fullscreen. |
| `parameters` | Lower bar with the selected element’s settings and the status message. |

Set `bench.toolbar = ""` to restore all tools or `bench.toolbar = null` to hide both bars.

Use `<tp-graph-geometric-optics>` as shown below.

```html
<tp-graph-geometric-optics id="optics-example" toolbar grid grid-size="20" message="Move the lens or screen and inspect the paraxial analysis." src="/docs/components/graph-geometric-optics/examples/converging-lens.json"></tp-graph-geometric-optics>
```

### Programming

#### From a programming language

Each program displays the **Basic usage** example for `tp-graph-geometric-optics`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/graph-geometric-optics/graph-geometric-optics.js"></script>
  ```

import
: ```js
  import "/path/to/components/graph-geometric-optics/graph-geometric-optics.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/graph-geometric-optics/graph-geometric-optics.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/graph-geometric-optics/examples/examples.html" }
:::

<!-- -->
<!-- tp-docgen:dependencies:start -->
## Dependencies

All tp-components and external tools used by this component are loaded automatically by this component if they have not already been loaded by another component.

### Internal

<!--
@tp-dependency tp-graph-editor
@summary Extensible interactive graph editor.
-->
<!--
@tp-dependency tp-markdown
@summary Markdown rendering component.
-->
<!--
@tp-dependency tp-numberfield
@summary Numeric field with an optional native range slider.
-->
<!--
@tp-dependency tp-textfield
@summary Single-line and automatically growing multiline text field.
-->

- [`<tp-graph-editor>`](#/components/graph-editor/index.md) : Extensible interactive graph editor.
- [`<tp-markdown>`](#/components/markdown/index.md) : Markdown rendering component.
- [`<tp-numberfield>`](#/components/numberfield/index.md) : Numeric field with an optional native range slider.
- [`<tp-textfield>`](#/components/textfield/index.md) : Single-line and automatically growing multiline text field.

### External

<!--
@credit tp-utilities https://www.npmjs.com/package/@tp/tp-utilities
@summary Shared parsers, games and rendering utilities.
-->

- [tp-utilities](https://www.npmjs.com/package/@tp/tp-utilities) : Shared parsers, games and rendering utilities.
<!-- tp-docgen:dependencies:end -->
