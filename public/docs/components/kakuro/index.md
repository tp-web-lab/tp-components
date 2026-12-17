<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="kakuro" library="components" size="1.25em"></tp-icon> Kakuro

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-kakuro>` element displays an interactive Kakuro puzzle.

<!-- tp-docgen:introduction:start -->
<tp-kakuro>
  <ol>
    <li><code># 23/0 30/0 # # 27/0 12/0 16/0</code></li>
    <li><code>0/16 . . # 17/24 . . .</code></li>
    <li><code>0/17 . . 15/29 . . . .</code></li>
    <li><code>0/35 . . . . . 12/0 #</code></li>
    <li><code># 0/7 . . 7/8 . . 7/0</code></li>
    <li><code># 11/0 10/16 . . . . .</code></li>
    <li><code>0/21 . . . . 0/5 . .</code></li>
    <li><code>0/6 . . . # 0/3 . .</code></li>
  </ol>
</tp-kakuro>
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-kakuro" src="/docs/components/kakuro/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

:::: tp-tabs
no content
: ```html
  <tp-kakuro></tp-kakuro>
  ```

value attribute
: To supply puzzle rows as an attribute, use `puzzle`. Separate rows with `&#10;` in HTML. This attribute takes precedence over an ordered or unordered child list with one row per item.

internal HTML
: Place the ordered list directly inside the **`<tp-kakuro>`** element.

  ```html
  <tp-kakuro>
    <ol>
      <li><code># 23/0 30/0 # # 27/0 12/0 16/0</code></li>
      <li><code>0/16 . . # 17/24 . . .</code></li>
      <li><code>0/17 . . 15/29 . . . .</code></li>
      <li><code>0/35 . . . . . 12/0 #</code></li>
      <li><code># 0/7 . . 7/8 . . 7/0</code></li>
      <li><code># 11/0 10/16 . . . . .</code></li>
      <li><code>0/21 . . . . 0/5 . .</code></li>
      <li><code>0/6 . . . # 0/3 . .</code></li>
    </ol>
  </tp-kakuro>
  ```

internal script
: This component does not read its initial content from an internal script.

external file
: This component does not load its initial content from an external file.

Javascript API
: ```js
  import "/components/kakuro/kakuro.js";

  const puzzle = document.createElement("tp-kakuro");
  const rows = [
    "# 23/0 30/0 # # 27/0 12/0 16/0",
    "0/16 . . # 17/24 . . .",
    "0/17 . . 15/29 . . . .",
    "0/35 . . . . . 12/0 #",
    "# 0/7 . . 7/8 . . 7/0",
    "# 11/0 10/16 . . . . .",
    "0/21 . . . . 0/5 . .",
    "0/6 . . . # 0/3 . .",
  ];
  puzzle.puzzle = rows.join("\n");
  document.body.append(puzzle);
  ```
::::

### Initial configuration

- To supply the Kakuro puzzle, set `puzzle` to newline-separated rows of clues and cells.
- To use a specific API manifest for component help, set `data-tp-help-src` to the manifest URL.
- To resolve relative help links against a source document, set `data-tp-markdown-source` to the document URL.
- To control the text direction, set `dir` to `ltr`, `rtl` or `auto`.
- To identify the language of the component content, set `lang` to a language tag such as `fr`.

### Keyboard shortcuts

<kbd>Mod</kbd> means <kbd>Ctrl</kbd> on Windows and Linux, or <kbd>Cmd</kbd> on macOS.

- To move to the next white cell in the indicated direction, press <kbd>ArrowLeft</kbd>/<kbd>ArrowUp</kbd>/<kbd>ArrowRight</kbd>/<kbd>ArrowDown</kbd> in the grid.
- To enter a digit or toggle its pencil note, press <kbd>1–9</kbd> on an editable cell.
- To clear the selected cell and its notes, press <kbd>Backspace</kbd>/<kbd>Delete</kbd>/<kbd>0</kbd>.
- To undo a move, press <kbd>Mod</kbd>+<kbd>Z</kbd> on a cell.
- To redo a move, press <kbd>Mod</kbd>+<kbd>Y</kbd>/<kbd>Mod</kbd>+<kbd>Shift</kbd>+<kbd>Z</kbd> on a cell.

### Authoring

#### Puzzle notation

Separate cells with whitespace and rows with newlines. All rows must have the same width. Grids can range from 3 × 3 to 30 × 30 cells, including clue cells.

| Token | Meaning |
| --- | --- |
| `#` | Solid blocked cell. |
| `.` | Empty playable cell. |
| `1`–`9` | Fixed visible digit, which the player cannot change. |
| `down/across` | Clue cell: sum below, then sum to the right. Use zero for a missing direction. |

For example, `23/0` gives a downward sum of 23, `0/16` gives an across sum of 16, and `17/24` gives both. The diagonal runs from top left to bottom right; the across sum appears at top right and the down sum at bottom left. The grid keeps this orientation in right-to-left documents.

Each white cell must belong to an across run and a down run. Each run contains 2 to 9 digits, from 1 to 9 without repetition, summing to its clue. Invalid shapes, missing clues, impossible sums and contradictory fixed digits display an error.

#### Rules and assistance

Fill every white cell so both crossing sums are correct. Notes are pencil marks and do not count as entered digits. Check highlights all cells in a run whose entered digits cannot be completed to the required sum without repetition; it does not compare the grid against a hidden answer.

Reveal cell fills the selected editable cell, or the first empty cell when none is selected. Reveal solution fills the whole grid. Both compute a valid completion from the original clues and fixed digits, so they can correct mistaken entries. A puzzle is not required to have a unique solution; any completed grid satisfying every clue is accepted, and an assistance action may choose another valid completion. If no solution exists, assistance reports it. A bounded search prevents excessively difficult puzzles from blocking assistance indefinitely; they remain playable manually.

Undo and Redo include notes, reveal actions and Reset. Reset restores the original fixed digits and removes all notes. Changing `puzzle` starts a new game and clears its history. Removing that attribute restores the initial list, if one was supplied.

#### Example source

The introductory puzzle is transcribed from the grid illustrated in [Wikipedia's Kakuro article](https://fr.wikipedia.org/wiki/Kakuro). The [original diagram](https://commons.wikimedia.org/wiki/File:Kakuro_black_box.svg) and [solution](https://commons.wikimedia.org/wiki/File:Kakuro_black_box_solution.svg) are by Octahedron80, licensed under [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/). This interactive transcription preserves the clues and changes the presentation. The transcribed example data is distributed under the same license.

### Programming

#### JavaScript and events

Assign `element.puzzle` to replace the puzzle. Listen for `tp-kakuro-change` after edits and history actions, and `tp-kakuro-complete` when a move completes the grid. Their `detail` contains `values` (a row-by-row array, with zero for empty and blocked cells) and `complete`. Events bubble; editing the event data does not change the game.

Set `--tp-kakuro-cell-size` to adjust the maximum square width (3rem by default). The grid shrinks to fit its container and the controls wrap. Colors follow the inherited TP brand and theme.

#### From a programming language

Each program displays the **Basic usage** example for `tp-kakuro`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/kakuro/kakuro.js"></script>
  ```

import
: ```js
  import "/path/to/components/kakuro/kakuro.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/kakuro/kakuro.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/kakuro/examples/examples.html" }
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

- [`<tp-crossword>`](#/components/crossword/index.md) : A word-based across and down puzzle.
- [`<tp-sudoku>`](#/components/sudoku/index.md) : Another numeric grid puzzle with pencil marks.

### External

<!--
@summary No external dependency.
-->
No external dependency
<!-- tp-docgen:dependencies:end -->
