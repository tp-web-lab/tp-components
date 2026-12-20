<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="tangram" library="components" size="1.25em"></tp-icon> Tangram

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-tangram>` element provides a seven-piece puzzle for assembling a target silhouette.

<!-- tp-docgen:introduction:start -->
<tp-tangram></tp-tangram>
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-tangram" src="/docs/components/tangram/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::::: tp-tabs
no content
: ```html
  <tp-tangram></tp-tangram>
  ```

value attribute
: This component does not use a `value` attribute for initial content.

internal HTML
: Use an internal script for inline source. The next tab shows the accepted script type.

internal script
: ```html
  <tp-tangram>
    <script type="tp/tangram">
      # Convex 01 — reference image, left to right, top to bottom
      # Grid spacing is the leg length of a small triangle.
      grid sqrt2

      triangle (0, 0) (1, 0) (1, 1)
      square (1, 0) (2, 0) (2, 1) (1, 1)
      triangle (2, 0) (3, 0) (2, 1)
      parallelogram (2, 1) (3, 0) (4, 0) (3, 1)
      triangle (0, 0) (2, 2) (0, 2)
      triangle (1, 1) (3, 1) (2, 2)
      triangle (0, 2) (2, 2) (0, 4)
    </script>
  </tp-tangram>
  ```

  The component also accepts `tp/tangram` and `tp/tp-tangram`.

external file
: ```html
  <tp-tangram src="/docs/components/tangram/examples/square.txt"></tp-tangram>
  ```

Javascript API
: ```js
  import "/components/tangram/tangram.js";

  const component = document.createElement("tp-tangram");
  component.setAttribute("src", "/docs/components/tangram/examples/convex-01.txt");
  document.body.append(component);
  ```
:::::

The shared reader uses the first available source in this order: **`src` → `value` → internal script → direct or predefined content**.

### Initial configuration

- To start every piece in its solution orientation, add the boolean `exact-orientation` attribute.
- To load seven tangram placements from a text or JSON file, set `src` to its URL.
- To use a specific API manifest for component help, set `data-tp-help-src` to the manifest URL.
- To resolve relative help links against a source document, set `data-tp-markdown-source` to the document URL.
- To control the text direction, set `dir` to `ltr`, `rtl` or `auto`.
- To identify the language of the component content, set `lang` to a language tag such as `fr`.

### Keyboard shortcuts

<kbd>Mod</kbd> means <kbd>Ctrl</kbd> on Windows and Linux, or <kbd>Cmd</kbd> on macOS.

- To reflect it, press <kbd>F</kbd> on the parallelogram.
- To close the selected piece’s local controls and cancel a drag, press <kbd>Escape</kbd>.
- To move the focused piece by 0.05 units, press <kbd>ArrowLeft</kbd>/<kbd>ArrowUp</kbd>/<kbd>ArrowRight</kbd>/<kbd>ArrowDown</kbd>.
- To move the focused piece by 0.5 units, press <kbd>Shift</kbd>+<kbd>ArrowLeft</kbd>/<kbd>Shift</kbd>+<kbd>ArrowUp</kbd>/<kbd>Shift</kbd>+<kbd>ArrowRight</kbd>/<kbd>Shift</kbd>+<kbd>ArrowDown</kbd>.
- To undo a piece move, press <kbd>Mod</kbd>+<kbd>Z</kbd>.
- To redo a piece move, press <kbd>Mod</kbd>+<kbd>Shift</kbd>+<kbd>Z</kbd>.
- To rotate the piece by 45°, press <kbd>R</kbd> on the piece.
- To rotate the piece by −45°, press <kbd>Shift</kbd>+<kbd>R</kbd> on the piece.

### Authoring

#### Author directives

#### Initial orientation

Add the boolean `exact-orientation` attribute to start all seven scattered pieces with the rotation and reflection used in the solution. A note below the board identifies this mode. Correctly oriented or positioned pieces remain freely movable, rotatable and flippable; the attribute is an initial aid, not a constraint. Adding or removing it restarts the current puzzle and clears undo/redo history. Loading another solution and Restart apply the attribute again. In JavaScript, use the boolean `exactOrientation` property.

```html
<tp-tangram exact-orientation src="/docs/components/tangram/examples/convex-01.txt"></tp-tangram>
```

The main toolbar uses icons with tooltips and accessible labels. Selecting a piece displays a small local toolbar beside it with the same rotation commands and the parallelogram flip. Keyboard shortcuts <kbd>R</kbd>, <kbd>Shift</kbd>+<kbd>R</kbd> and <kbd>F</kbd> also work while the piece is focused.

#### Solution source

Describe the drawing with **named points and pieces bounded by these points**. The component calculates centers, sizes, rotations and reflections automatically. `triangle` automatically uses a large, medium or small triangle of the matching size; there is no need to number identical pieces.

For example, `point O = midpoint(A, C)` places O halfway between A and C, and `triangle A B O` places a triangle whose vertices are A, B and O. Shared point names express how pieces meet.

<img src="/docs/components/tangram/examples/square-landmarks.svg" alt="Named points for the square dissection" style="max-width: 28rem; width: 100%; height: auto;">

Use this complete source in a plain text file referenced by `src`, or inside `<script type="tp/tangram">`:

```text
# Corners of a square of side 4
point A = (0, 0)
point B = (4, 0)
point C = (4, 4)
point D = (0, 4)

# Shared landmarks
point O = midpoint(A, C)
point E = midpoint(B, C)
point F = midpoint(C, D)
point G = midpoint(B, O)
point H = midpoint(O, C)
point I = midpoint(O, D)

# The seven pieces, described by their boundary vertices
triangle A B O
triangle A O D
triangle E C F
triangle B E G
triangle O H I
square O G E H
parallelogram D F H I
```

```html
<tp-tangram src="square.txt"></tp-tangram>
```

| Statement | Meaning |
| --- | --- |
| `grid sqrt2` | Optional first statement: use the small triangle leg as grid spacing (√2). `grid 1` is the default. |
| `point A = (0, 0)` | Name a point on the drawing grid. |
| `point O = midpoint(A, C)` | Construct a midpoint from two previously defined points. |
| `triangle A B O` | Use the matching small, medium or large triangle. |
| `square O G E H` | Place the square using its four boundary vertices. |
| `parallelogram D F H I` | Place the parallelogram, automatically reflecting it when needed. |
| `triangle (0, 0) (4, 0) (2, 2)` | Write coordinates directly when point names would add no clarity. |
| `# comment` | Explain any part of the drawing, on its own line or after a statement. |

List vertices around the boundary, clockwise or counterclockwise, starting at any vertex. Point declarations must precede their use. Named points and coordinate pairs may be mixed in one piece. Coordinates increase to the right and down. No angles or triangle centers are needed.

The grid has a fixed scale: the default square has side 4 and area 16; small triangles have area 1 and legs √2. Supply five right isosceles triangles of areas 4, 4, 2, 1, 1, one square of area 2 and one parallelogram of area 2. The parser checks the actual shapes and lengths, rejects overlaps, missing or excess pieces, and reports the offending line for a malformed statement. Pieces are rigid: the parser never scales or deforms them to fit an invalid drawing.

The figure is centered automatically. The silhouette and playing pieces keep the same scale. Valid alternative dissections and interchangeable triangles count as completed solutions. Even a correctly placed piece remains freely movable.

The `src` file takes precedence over an inline script. Both use the same notation; source text is never executed as JavaScript. A loading error preserves the current game, or uses the default square on initial load.

For compatibility with programmatic data, JSON placement arrays and the previous `id x y angle [flip]` lines remain supported. These low-level formats are no longer needed for hand-authored figures.

### Programming

#### Programming notes

Import `TpTangram` and `TangramPlacement` from the library. Call `setSolution(textOrPlacements)` to load a solution from JavaScript. Call `place(id, x, y, angle?, flipped?)` to attempt an absolute placement; it returns false if refused. Use `placements` for an independent snapshot, `isSolved` for completion, `canUndo` / `canRedo` for history availability, and `undo()`, `redo()`, `reset()`, `showSolution(boolean)` or `fullscreen()` for commands. Successful source replacement and Restart clear history.

`tp-tangram-change` provides `{placements, solved}` after accepted changes and undo/redo. `tp-tangram-error` provides `{message}` on source-loading errors. The inline script uses `type="tp/tangram"` and may be added during HTML parsing.

#### From a programming language

Each program displays the **Basic usage** example for `tp-tangram`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/tangram/tangram.js"></script>
  ```

import
: ```js
  import "/path/to/components/tangram/tangram.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/tangram/tangram.js";
  ```
:::

<!-- -->
## Examples

### Thirteen convex figures

The examples **Convex 01** through **Convex 13** reproduce the supplied reference image, including each seven-piece dissection. Numbering runs left to right across the top row (01–05), then the middle row (06–10), then the bottom row (11–13). Each figure is available as an independent `examples/convex-NN.txt` file using integer vertices with `grid sqrt2`. Choose its numbered example below and press Solution to inspect the dissection.

<img src="/docs/components/tangram/examples/convex-gallery.svg" alt="The thirteen convex tangrams, numbered in reference-image order" style="max-width: 48rem; width: 100%; height: auto;">

::: tp-markup-converter { lite src="/docs/components/tangram/examples/examples.html" }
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
@tp-dependency tp-button-group
@summary Button group component for organizing multiple buttons.
-->
<!--
@tp-dependency tp-chronometer
@summary Chronometer component with play, pause and stop controls.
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
@tp-dependency tp-drawer
@summary Drawer overlay component.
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
@tp-dependency tp-icon
@summary SVG icon component with inline, URL, and registry sources.
-->
<!--
@tp-dependency tp-icon-button
@summary Accessible icon button component.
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
- [`<tp-button-group>`](#/components/button-group/index.md) : Button group component for organizing multiple buttons.
- [`<tp-chronometer>`](#/components/chronometer/index.md) : Chronometer component with play, pause and stop controls.
- [`<tp-color>`](#/components/color/index.md) : Brand color preset controller scoped to the containing element.
- [`<tp-divider>`](#/components/divider/index.md) : Visual separator for menus, dropdowns, toolbars, and layouts.
- [`<tp-drawer>`](#/components/drawer/index.md) : Drawer overlay component.
- [`<tp-dropdown>`](#/components/dropdown/index.md) : Dropdown menu component.
- [`<tp-fullscreen>`](#/components/fullscreen/index.md) : Fullscreen controller button.
- [`<tp-icon>`](#/components/icon/index.md) : SVG icon component with inline, URL, and registry sources.
- [`<tp-icon-button>`](#/components/icon-button/index.md) : Accessible icon button component.
- [`<tp-theme>`](#/components/theme/index.md) : Parent-scoped light/dark/auto theme controller with embedded UI.
- [`<tp-toolbar>`](#/components/toolbar/index.md) : Sticky toolbar with start / center / end sections,

### External

<!--
@credit tp-utilities https://www.npmjs.com/package/@tp/tp-utilities
@summary Shared parsers, games and rendering utilities.
-->

- [tp-utilities](https://www.npmjs.com/package/@tp/tp-utilities) : Shared parsers, games and rendering utilities.
<!-- tp-docgen:dependencies:end -->
