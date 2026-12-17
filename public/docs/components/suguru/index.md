<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="suguru" library="components" size="1.25em"></tp-icon> Suguru

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-suguru>` element displays a rectangular Suguru logic puzzle with irregular regions.

<!-- tp-docgen:introduction:start -->
<tp-suguru>
  <ol>
    <li>3!214!3</li>
    <li>14321</li>
    <li>52!153</li>
    <li>1434!2</li>
    <li>35!215!</li>
    <li>14342</li>
    <li>2!5151</li>
  </ol>
  <p>Regions</p>
  <ol>
    <li>a1c1c2b2a1</li>
    <li>a2a3b3a2</li>
    <li>c3c4a4a5</li>
    <li>b5</li>
    <li>d1d3e3e2d1</li>
    <li>d4c5e5e4</li>
    <li>e1g1g2f2e1</li>
    <li>f3g3g4f5</li>
    <li>g5</li>
  </ol>
</tp-suguru>
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-suguru" src="/docs/components/suguru/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::::: tp-tabs
no content
: ```html
  <tp-suguru></tp-suguru>
  ```

  Supply both ordered lists. An empty game displays an authoring message.

value attribute
: This component does not use a `value` attribute for initial content.

internal HTML
: Place the ordered list directly inside the **`<tp-suguru>`** element.

  ```html
  <tp-suguru>
    <ol>
      <li>3!214!3</li>
      <li>14321</li>
      <li>52!153</li>
      <li>1434!2</li>
      <li>35!215!</li>
      <li>14342</li>
      <li>2!5151</li>
    </ol>
    <p>Regions</p>
    <ol>
      <li>a1c1c2b2a1</li>
      <li>a2a3b3a2</li>
      <li>c3c4a4a5</li>
      <li>b5</li>
      <li>d1d3e3e2d1</li>
      <li>d4c5e5e4</li>
      <li>e1g1g2f2e1</li>
      <li>f3g3g4f5</li>
      <li>g5</li>
    </ol>
  </tp-suguru>
  ```

internal script
: This component does not read its initial content from an internal script.

external file
: This component does not load its initial content from an external file.

Javascript API
: ```js
  import "/components/suguru/suguru.js";

  const puzzle = document.createElement("tp-suguru");
  for (const items of [["1!2"], ["a1a2"]]) {
    const list = document.createElement("ol");
    for (const text of items) {
      const item = document.createElement("li");
      item.textContent = text;
      list.append(item);
    }
    puzzle.append(list);
  }
  document.body.append(puzzle);
  ```
:::::

### Initial configuration

- To use a specific API manifest for component help, set `data-tp-help-src` to the manifest URL.
- To resolve relative help links against a source document, set `data-tp-markdown-source` to the document URL.
- To control the text direction, set `dir` to `ltr`, `rtl` or `auto`.
- To identify the language of the component content, set `lang` to a language tag such as `fr`.

### Keyboard shortcuts

Mod means <kbd>Ctrl</kbd> on Windows and Linux or <kbd>Cmd</kbd> on macOS.

- To enter a digit, focus an editable cell and press <kbd>1</kbd> through <kbd>5</kbd>.
- To move to the next editable cell in a row or column, press <kbd>←</kbd>/<kbd>→</kbd>/<kbd>↑</kbd>/<kbd>↓</kbd>. Movement wraps at the edge and skips given digits.
- To add or remove a candidate in an empty cell, switch to **Note** and press its digit again to toggle it.
- To clear the answer in Game mode or the candidates in Note mode, press <kbd>Backspace</kbd>/<kbd>Delete</kbd>.

### Authoring

#### Defining a puzzle

Suguru (also called Tectonic or Kemaru) uses two ordered lists. In the first, each item is a complete row of the solution. Append `!` to a given digit. All other digits start hidden. All rows must have the same number of cells.

In the second list, each item traces one region through cell centres. Rows are labelled `a`, `b`, …, `z`, `aa`, … from the top. Columns start at `1` on the left. The last point joins the first automatically. All cell centres on or inside the outline belong to that region. For example, `a1c1c2b2a1` covers **a1, b1, c1, c2 and b2**. A single coordinate such as `b5` describes a one-cell region.

Regions sharing an edge have different background colours. A bold digit is a fixed clue.

Regions must partition the rectangle into edge-connected groups of one to five cells. A region of size *n* contains each digit from 1 through *n* once. Equal digits may never touch, including diagonally across region boundaries.

### Programming

#### From a programming language

Each program displays the **Basic usage** example for `tp-suguru`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/suguru/suguru.js"></script>
  ```

import
: ```js
  import "/path/to/components/suguru/suguru.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/suguru/suguru.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/suguru/examples/examples.html" }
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
@summary No external dependency.
-->
No external dependency
<!-- tp-docgen:dependencies:end -->
