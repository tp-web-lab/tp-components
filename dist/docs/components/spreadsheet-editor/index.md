<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="spreadsheet-editor" library="components" size="1.25em"></tp-icon> Spreadsheet editor

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-spreadsheet-editor>` element provides an editable spreadsheet with Excel-style formulas, file import and export, cell selection and resizable columns.

<!-- tp-docgen:introduction:start -->
<tp-spreadsheet-editor src="/docs/components/spreadsheet-editor/examples/budget.csv"></tp-spreadsheet-editor>
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-spreadsheet-editor" src="/docs/components/spreadsheet-editor/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::: tp-tabs
no content
: ```html
  <tp-spreadsheet-editor></tp-spreadsheet-editor>
  ```

value attribute
: ```html
  <tp-spreadsheet-editor value='[[1,2,"=SUM(A1:B1)"]]'></tp-spreadsheet-editor>
  ```

internal HTML
: Use an internal script for inline source. The next tab shows the accepted script type.

internal script
: Use a child script of type `tp/spreadsheet-editor` or `tp/tp-spreadsheet-editor` containing a JSON array of rows.

external file
: ```html
  <tp-spreadsheet-editor src="/docs/components/spreadsheet-editor/examples/budget.csv"></tp-spreadsheet-editor>
  ```

  JSON imports accept a two-dimensional array or `{ "data": [[...]] }`. XLSX imports use the first worksheet and preserve formulas.

Javascript API
: ```js
  import "/components/spreadsheet-editor/spreadsheet-editor.js";

  const component = document.createElement("tp-spreadsheet-editor");
  component.setAttribute("src", "/docs/components/spreadsheet-editor/examples/budget.csv");
  document.body.append(component);
  ```
:::

### Initial configuration

- To set the initial number of columns, set `columns` to the column count.
- To set the initial number of rows, set `rows` to the row count.
- To load a CSV, JSON or XLSX spreadsheet, set `src` to its URL.
- To populate the spreadsheet, set `value` to a JSON array of rows.
- To use a specific API manifest for component help, set `data-tp-help-src` to the manifest URL.
- To resolve relative help links against a source document, set `data-tp-markdown-source` to the document URL.
- To control the text direction, set `dir` to `ltr`, `rtl` or `auto`.
- To identify the language of the component content, set `lang` to a language tag such as `fr`.

### Keyboard shortcuts

<kbd>Mod</kbd> means <kbd>Ctrl</kbd> on Windows and Linux, or <kbd>Cmd</kbd> on macOS.

- To collapse the selection to the focused cell, press <kbd>Escape</kbd>.
- To copy the active cell with relative formula references, press <kbd>Mod</kbd>+<kbd>C</kbd> in the cell.
- To cut the active cell, press <kbd>Mod</kbd>+<kbd>X</kbd> in the cell.
- To paste into the active cell, press <kbd>Mod</kbd>+<kbd>V</kbd> in the cell.
- To extend or shrink the rectangular selection, press <kbd>Shift</kbd>+<kbd>ArrowLeft</kbd>/<kbd>Shift</kbd>+<kbd>ArrowUp</kbd>/<kbd>Shift</kbd>+<kbd>ArrowRight</kbd>/<kbd>Shift</kbd>+<kbd>ArrowDown</kbd> in a cell.
- To clear the selected cells as one edit, press <kbd>Delete</kbd>/<kbd>Backspace</kbd> when multiple cells are selected.
- To decrease column width by 8 pixels, press <kbd>ArrowLeft</kbd> on the column resize handle.
- To increase column width by 8 pixels, press <kbd>ArrowRight</kbd> on the column resize handle.

### Authoring

#### Grid dimensions

To set the initial grid size, use `rows` and `columns`.

```html
<tp-spreadsheet-editor rows="20" columns="10" value='[[1,2,"=SUM(A1:B1)"]]'></tp-spreadsheet-editor>
```

#### Formulas and exports

Cell values beginning with `=` are formulas. Cell references support relative (`B2`), absolute (`$B$2`) and mixed (`$B2`, `B$2`) notation, including ranges such as `=SUM($B$2:B$4)`. Dollar signs are preserved when importing or exporting formulas. Copying a cell with the toolbar or Ctrl/Cmd+C and pasting with the toolbar or Ctrl/Cmd+V shifts relative references by the source-to-destination offset. Absolute row or column markers remain fixed. Cutting moves the formula without shifting references. Clipboard text without a matching cell copied in the current page is pasted unchanged. A shifted reference before the first row or column becomes `#REF!`. References, ranges, arithmetic, comparisons, text concatenation and Formula.js functions are supported.

Examples include `=A1*B1`, `=SUM(A1:A10)`, `=AVERAGE(B1:B5)`, `=IF(A1>10,"Yes","No")`, and `="Total: "&SUM(C1:C5)`.

Formula.js implements most, but not every, Microsoft Excel function. Date functions return JavaScript dates and may differ from Excel serial-date arithmetic.

Use `editor.exportFile("xlsx", "report", "values")` to export calculated values programmatically. The third argument defaults to `"formulas"`. JSON retains numbers and booleans; dates use ISO strings in CSV/JSON and date cells in XLSX. Exported values retain formula error messages.

#### Configuration

Use **File → Import** to load another CSV, JSON or XLSX document.

Set `src` to a CSV, JSON or XLSX URL to load initial data. Relative URLs resolve against the document base URL; the filename extension selects the format (query strings and fragments are ignored). The first XLSX worksheet is used, including formulas. A successful load replaces `value` and adjusts the grid dimensions. Changing `src` loads a new file; removing it cancels pending loading and keeps the current data. Failed loads keep the current data and emit `tp-spreadsheet-editor-error` with `{ src, error }`. Successful loads emit the same `tp-spreadsheet-editor-import` event as the File menu.

```html
<tp-spreadsheet-editor src="data/budget.xlsx"></tp-spreadsheet-editor>
```

### Programming

#### From a programming language

Each program displays the **Basic usage** example for `tp-spreadsheet-editor`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/spreadsheet-editor/spreadsheet-editor.js"></script>
  ```

import
: ```js
  import "/path/to/components/spreadsheet-editor/spreadsheet-editor.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/spreadsheet-editor/spreadsheet-editor.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/spreadsheet-editor/examples/examples.html" }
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
@tp-dependency tp-color
@summary Brand color preset controller scoped to the containing element.
-->
<!--
@tp-dependency tp-dropdown
@summary Dropdown menu component.
-->
<!--
@tp-dependency tp-formula-picker
@summary Browses and selects spreadsheet functions.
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
@tp-dependency tp-menu
@summary Accessible menu component.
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
- [`<tp-color>`](#/components/color/index.md) : Brand color preset controller scoped to the containing element.
- [`<tp-dropdown>`](#/components/dropdown/index.md) : Dropdown menu component.
- [`<tp-formula-picker>`](#/components/formula-picker/index.md) : Browses and selects spreadsheet functions.
- [`<tp-fullscreen>`](#/components/fullscreen/index.md) : Fullscreen controller button.
- [`<tp-icon>`](#/components/icon/index.md) : SVG icon component with inline, URL, and registry sources.
- [`<tp-icon-button>`](#/components/icon-button/index.md) : Accessible icon button component.
- [`<tp-menu>`](#/components/menu/index.md) : Accessible menu component.
- [`<tp-theme>`](#/components/theme/index.md) : Parent-scoped light/dark/auto theme controller with embedded UI.
- [`<tp-toolbar>`](#/components/toolbar/index.md) : Sticky toolbar with start / center / end sections,

### External

<!--
@credit Formula.js https://formulajs.info/
@summary Excel-compatible formula functions.
-->
<!--
@credit SheetJS https://sheetjs.com/
@summary XLSX workbook import and export.
-->
<!--
@credit tp-utilities https://www.npmjs.com/package/@tp/tp-utilities
@summary Shared parsers, games and rendering utilities.
-->

- [Formula.js](https://formulajs.info/) : Excel-compatible formula functions.
- [SheetJS](https://sheetjs.com/) : XLSX workbook import and export.
- [tp-utilities](https://www.npmjs.com/package/@tp/tp-utilities) : Shared parsers, games and rendering utilities.
<!-- tp-docgen:dependencies:end -->
