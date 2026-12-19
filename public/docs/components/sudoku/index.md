<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="sudoku" library="components" size="1.25em"></tp-icon> Sudoku

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-sudoku>` element displays an interactive Sudoku puzzle.

<!-- tp-docgen:introduction:start -->
<tp-sudoku>
        <ol>
          <li>36!518927!4!</li>
          <li>18472!36!59</li>
          <li>729!65!43!18</li>
          <li>93281!7546!</li>
          <li>5!4!1936827!</li>
          <li>876245!9!31</li>
          <li>2!1!7368!495!</li>
          <li>4!98!57!2163</li>
          <li>6534!9!1782</li>
        </ol>
      </tp-sudoku>
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-sudoku" src="/docs/components/sudoku/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::::: tp-tabs
no content
: Prolog creates a unique Basic grid for the user.

  ```html
  <tp-sudoku></tp-sudoku>
  ```

value attribute
: This component does not use a `value` attribute for initial content.

internal HTML
: Place the ordered list directly inside the **`<tp-sudoku>`** element.

  ```html
  <tp-sudoku>
          <ol>
            <li>36!518927!4!</li>
            <li>18472!36!59</li>
            <li>729!65!43!18</li>
            <li>93281!7546!</li>
            <li>5!4!1936827!</li>
            <li>876245!9!31</li>
            <li>2!1!7368!495!</li>
            <li>4!98!57!2163</li>
            <li>6534!9!1782</li>
          </ol>
        </tp-sudoku>
  ```

internal script
: This component does not read its initial content from an internal script.

external file
: This component does not load its initial content from an external file.

Javascript API
: ```js
  import "/components/sudoku/sudoku.js";

  const puzzle = document.createElement("tp-sudoku");
  const rows = [
    "36!518927!4!",
    "18472!36!59",
    "729!65!43!18",
    "93281!7546!",
    "5!4!1936827!",
    "876245!9!31",
    "2!1!7368!495!",
    "4!98!57!2163",
    "6534!9!1782",
  ];
  puzzle.setAttribute("puzzle", rows.join("\n"));
  document.body.append(puzzle);
  ```
:::::

### Initial configuration

- To choose the starting difficulty of a generated grid, set `level` to `basic` (default), `intermediate`, `advanced` or `expert`.
- To initialize the puzzle grid, set `puzzle` to the rows separated by newlines.
- To use a specific API manifest for component help, set `data-tp-help-src` to the manifest URL.
- To resolve relative help links against a source document, set `data-tp-markdown-source` to the document URL.
- To control the text direction, set `dir` to `ltr`, `rtl` or `auto`.
- To identify the language of the component content, set `lang` to a language tag such as `fr`.
- To select the initial player, set `player` to `user` or `prolog`.
- To disable the player menu, add `player-disabled`.
- To control playback externally, add `playback-disabled` to disable built-in Prolog playback.

### Keyboard shortcuts

This component has no dedicated keyboard shortcuts.

### Authoring

A direct ordered list takes priority over the `puzzle` attribute. With neither source, the component loads SWI-Prolog to generate a grid. The **Create** menu starts a new puzzle at the selected difficulty. In **Player**, **Prolog** solves the starting clues and displays the solution. Choose **User** to play from the starting clues again.

The asynchronous methods are also available from JavaScript:

```js
await puzzle.create("advanced");
const difficulty = await puzzle.estimate();
const solution = await puzzle.solve();
```

`estimate()` rates the hardest technique used and returns `null` for ambiguous, inconsistent or unrated grids. `solve()` returns the nine solution rows. The `clues` getter returns the starting rows with zeros for empty cells. `evaluate()` returns `solutionCount` (0, 1, or 2 for at least two), the unique `solution` when available, the estimated `level`, ordered `steps` as [level, technique] pairs, and the number of cells `remaining` after deduction.

`create("any", target)` generates a unique puzzle with exactly the requested number of clues, from 17 to 81. With a specific level and target, creation uses a verified clue pattern when available and otherwise tests up to six candidates. Only Basic is possible with 80 or 81 clues. Without a target, level-based creation tries a fresh unique grid, then a digit permutation of a rated example, with the original example as a fallback. These operations require the SWI-Prolog WebAssembly runtime, loaded on first use.

Set `puzzle` to nine rows separated by line breaks. Each row must describe nine cells. In HTML attributes, use `&#10;` to preserve each line break.

Digits from `1` to `9` define the solution. Add `!` after a digit to display it as a fixed clue when the game starts; digits without `!` remain hidden and must be found by the player.

```html
<tp-sudoku
  puzzle="36!518927!4!&#10;18472!36!59&#10;729!65!43!18&#10;93281!7546!&#10;5!4!1936827!&#10;876245!9!31&#10;2!1!7368!495!&#10;4!98!57!2163&#10;6534!9!1782"
></tp-sudoku>
```

The same puzzle can also be provided as an ordered or unordered list:

```html
<tp-sudoku>
  <ol>
    <li>36!518927!4!</li>
    <li>18472!36!59</li>
    <li>729!65!43!18</li>
    <li>93281!7546!</li>
    <li>5!4!1936827!</li>
    <li>876245!9!31</li>
    <li>2!1!7368!495!</li>
    <li>4!98!57!2163</li>
    <li>6534!9!1782</li>
  </ol>
</tp-sudoku>
```

Click an editable square, then enter a digit. The controls let you change entry mode, undo or redo moves, and request assistance.

### Programming

#### From a programming language

The Sudoku module exports the four documented starting grids (Basic, Intermediate, Advanced and Expert) as `sudokuExamples`. Use `readSudokuClues` to turn nine lines of digits, dots or zeros into a matrix. Pass that matrix to `showSudokuBoard` to preview the puzzle. When a solver returns a completed matrix, pass it as the third argument and use `true` as the fourth argument to reveal the solution.

```js
import { readSudokuClues, showSudokuBoard, sudokuExamples } from "@tp/tp-components/components/sudoku/sudoku.js";

const clues = readSudokuClues(sudokuExamples[0]);
showSudokuBoard(document.getElementById("board"), clues);
```

Each program creates a `tp-sudoku` element, sets its `puzzle` attribute to the nine rows from **Basic usage**, then displays it with `replaceChildren`. Select **Code** to see the program.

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
  <script type="module" src="/path/to/components/sudoku/sudoku.js"></script>
  ```

import
: ```js
  import "/path/to/components/sudoku/sudoku.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/sudoku/sudoku.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/sudoku/examples/examples.html" }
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

### External

<!--
@credit tp-utilities https://www.npmjs.com/package/@tp/tp-utilities
@summary Shared parsers, games and rendering utilities.
-->

- [tp-utilities](https://www.npmjs.com/package/@tp/tp-utilities) : Shared parsers, games and rendering utilities.
<!-- tp-docgen:dependencies:end -->
