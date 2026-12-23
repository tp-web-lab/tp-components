<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="puzzle" library="components" size="1.25em"></tp-icon> Puzzle

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-puzzle>` element provides an image puzzle with movable and rotatable pieces.

<!-- tp-docgen:introduction:start -->
<tp-puzzle src="/docs/components/puzzle/examples/landscape.svg" pieces="12" alt="Mountain lake at sunrise"></tp-puzzle>
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-puzzle" src="/docs/components/puzzle/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

:::: tp-tabs
no content
: ```html
  <tp-puzzle></tp-puzzle>
  ```

value attribute
: This component does not use a `value` attribute for initial content.

internal HTML
: Place the image directly inside the **`<tp-puzzle>`** element.

  ```html
  <tp-puzzle pieces="12">
    <img src="/docs/components/puzzle/examples/landscape.svg" alt="Mountain lake at sunrise">
  </tp-puzzle>
  ```

internal script
: This component does not read its initial content from an internal script.

external file
: Set `src` to an SVG, PNG, WebP or JPEG image. Relative URLs resolve against the containing source document.

  Provide an initial `img` child. Its `src` and `alt` are captured before the game is rendered; explicit component attributes take precedence.

Javascript API
: ```js
  import "/components/puzzle/puzzle.js";

  const component = document.createElement("tp-puzzle");
  component.setAttribute("src", "/docs/components/puzzle/examples/landscape.svg");
  component.setAttribute("pieces", "12");
  component.setAttribute("alt", "Mountain lake at sunrise");
  document.body.append(component);
  ```
::::

### Initial configuration

- To provide alternative text for the image, set `alt` to its description.
- To start every piece upright, add the boolean `exact-orientation` attribute.
- To choose the number of puzzle pieces, set `pieces` to an integer from 1 to 144.
- To change the shape of the puzzle pieces, set `shape` to a supported piece shape.
- To load the puzzle artwork, set `src` to its URL.
- To use a specific API manifest for component help, set `data-tp-help-src` to the manifest URL.
- To resolve relative help links against a source document, set `data-tp-markdown-source` to the document URL.
- To control the text direction, set `dir` to `ltr`, `rtl` or `auto`.
- To identify the language of the component content, set `lang` to a language tag such as `fr`.

### Keyboard shortcuts

<kbd>Mod</kbd> means <kbd>Ctrl</kbd> on Windows and Linux, or <kbd>Cmd</kbd> on macOS.

- To open the focused piece's rotation menu, press <kbd>ContextMenu</kbd>/<kbd>Shift</kbd>+<kbd>F10</kbd>.
- To cancel a drag or close the rotation menu and return focus to the selected piece, press <kbd>Escape</kbd>.
- To move the focused piece by 0.05 cell units, press <kbd>ArrowLeft</kbd>/<kbd>ArrowUp</kbd>/<kbd>ArrowRight</kbd>/<kbd>ArrowDown</kbd>.
- To move the focused piece by 0.25 cell units, press <kbd>Shift</kbd>+<kbd>ArrowLeft</kbd>/<kbd>Shift</kbd>+<kbd>ArrowUp</kbd>/<kbd>Shift</kbd>+<kbd>ArrowRight</kbd>/<kbd>Shift</kbd>+<kbd>ArrowDown</kbd>.
- To undo a puzzle move, press <kbd>Mod</kbd>+<kbd>Z</kbd> on a piece.
- To redo a puzzle move, press <kbd>Mod</kbd>+<kbd>Shift</kbd>+<kbd>Z</kbd> on a piece.
- To rotate the focused piece forward by one step, press <kbd>R</kbd>.
- To rotate the focused piece backward by one step, press <kbd>Shift</kbd>+<kbd>R</kbd>.

### Authoring

#### Image and piece count

`pieces` sets the exact number of pieces, from 1 to 144 (16 by default). For square and interlocking pieces, a rectangular factor grid is chosen to approximate the image's aspect ratio. For example, a landscape image with 12 pieces uses four columns and three rows. Prime counts produce a single row or column; composite counts are usually more convenient to play.

For these two shapes, every grid cell is square. The complete image is fitted into the target rectangle without stretching or cropping. Margins appear when its aspect ratio differs from the grid, and those margins are part of the pieces. SVG images need usable intrinsic dimensions or a viewBox. The browser loads the image directly; no server-side cutting or canvas export is required. Image-load failures produce a message and a `tp-puzzle-error` event.

For triangles and hexagons, the board follows the outline of a compact tiling of whole regular polygons. The exact requested count is preserved, including prime counts; the last row can be shorter. The image fills the bounding rectangle and is cropped to the board silhouette without distortion. Show image uses this same silhouette.

#### Piece shapes and orientation

- `shape="puzzle"` (default) creates interlocking pieces. Neighboring tabs and sockets are complementary, while the outer border stays straight.
- `shape="square"` creates straight square tiles.
- `shape="triangle"` creates equilateral triangles with alternating upward and downward orientations.
- `shape="hexagon"` creates regular hexagons in staggered rows.
- Rotations use 90° steps for `square` and `puzzle`, and 60° steps for `triangle` and `hexagon`. The toolbar, context menu and keyboard follow the selected shape.
- `exact-orientation` starts pieces in their original image orientation. Otherwise each starts at a random multiple of the rotation step. Pieces remain rotatable in both modes.

Changing `src`, `pieces`, `shape` or `exact-orientation` starts a new game. Changing `alt` updates the image description without losing progress. Keep a useful description for players who cannot identify the image visually; provide an alternative activity when spatial manipulation is unsuitable.

#### Assembly and assistance

Pieces begin in a shuffled tray below the target frame. A correctly oriented piece snaps to its own target when its center comes within 0.22 cell units. Correct placement requires both the original image position and an upright orientation, even when a piece looks visually symmetric. Pieces may overlap during assembly; selecting a piece for dragging brings it to the front. The play area keeps pieces within reach.

Show image toggles a translucent reference inside the target frame without moving pieces. The controls and keyboard provide alternatives to the right-click rotation menu, including on touch devices. Undo and Redo track placements and rotations; Shuffle rearranges every piece and clears the history.

### Programming

#### JavaScript API and events

The `src`, `pieces`, `shape`, `alt` and `exactOrientation` properties reflect their attributes. Use `placements` to read independent copies of the current positions, and `isSolved`, `canUndo` and `canRedo` to inspect state.

`place(id, x, y, angle?)` attempts an absolute placement and returns a boolean. Coordinates are piece centers in the SVG's cell units. IDs start at zero and follow the original image rows. Angles must be multiples of 90° for square/interlocking pieces or 60° for triangles/hexagons; positions are clamped to the play area and may snap near the target. Invalid IDs or non-finite values leave the state unchanged.

`undo()`, `redo()`, `reset()` and `showImage(show = true)` expose the same actions as the controls. Wait for `tp-puzzle-load` before acting on pieces; its detail contains `pieces`, `rows` and `columns`. Each accepted edit or shuffle emits `tp-puzzle-change` with independent `placements` and `solved` values. A move that completes the arrangement also emits `tp-puzzle-complete`. Errors emit `tp-puzzle-error` with a `message`. All these events bubble.

The introductory landscape is an original local SVG fixture; it needs no external image service.

#### From a programming language

Each program displays the **Basic usage** example for `tp-puzzle`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/puzzle/puzzle.js"></script>
  ```

import
: ```js
  import "/path/to/components/puzzle/puzzle.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/puzzle/puzzle.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/puzzle/examples/examples.html" }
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
- [`<tp-button>`](#/components/button/index.md) : Button component that supports native button and link rendering.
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

#### See also

- [`<tp-tangram>`](#/components/tangram/index.md) : Assemble a silhouette from seven geometric pieces.

### External

<!--
@credit tp-utilities https://www.npmjs.com/package/@tp/tp-utilities
@summary Shared parsers, games and rendering utilities.
-->

- [tp-utilities](https://www.npmjs.com/package/@tp/tp-utilities) : Shared parsers, games and rendering utilities.
<!-- tp-docgen:dependencies:end -->
