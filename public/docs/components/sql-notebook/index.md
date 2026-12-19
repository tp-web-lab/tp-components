<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="sql-notebook" library="components" size="1.25em"></tp-icon> SQL Notebook

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-sql-notebook>` element combines written explanations and executable SQL code in an interactive notebook.

<!-- tp-docgen:introduction:start -->
``` raw html
<tp-sql-notebook>
    <script type="tp/markdown">
      # Interactive SQL

      Select **Run all cells** to execute the program. Use the code button in a cell to edit its source.
    </script>
    <script type="tp/sql" filename="tables.sql">CREATE TABLE language (name TEXT);
INSERT INTO language VALUES ('SQL');</script>
    <script type="tp/sql" filename="query.sql">SELECT * FROM language;</script>
  </tp-sql-notebook>
```
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-sql-notebook" src="/docs/components/sql-notebook/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::: tp-tabs
no content
: ```html
  <tp-sql-notebook></tp-sql-notebook>
  ```

value attribute
: This component does not use a `value` attribute for initial content.

internal HTML
: Use an internal script for inline source. The next tab shows the accepted script type.

internal script
: ```html
  <tp-sql-notebook>
    <script type="tp/sql" filename="tables.sql">CREATE TABLE item (name TEXT);</script>
    <script type="tp/sql" filename="query.sql">SELECT * FROM item;</script>
  </tp-sql-notebook>
  ```

  The component also accepts `tp/sql-notebook` and `tp/tp-sql-notebook`.

external file
: ```html
  <tp-sql-notebook src="./notebook.json"></tp-sql-notebook>
  ```

  ```html
  <tp-sql-notebook repository="./notebook/"></tp-sql-notebook>
  ```

Javascript API
: ```js
  import "/components/sql-notebook/sql-notebook.js";

  const component = document.createElement("tp-sql-notebook");
  const script = document.createElement("script");
  script.setAttribute("type", "tp/markdown");
  script.textContent = "# Interactive SQL\n\nSelect **Run all cells** to execute the program. Use the code button in a cell to edit its source.";
  component.append(script);
  const script2 = document.createElement("script");
  script2.setAttribute("type", "tp/sql");
  script2.setAttribute("filename", "tables.sql");
  script2.textContent = "CREATE TABLE language (name TEXT);\nINSERT INTO language VALUES ('SQL');";
  component.append(script2);
  const script3 = document.createElement("script");
  script3.setAttribute("type", "tp/sql");
  script3.setAttribute("filename", "query.sql");
  script3.textContent = "SELECT * FROM language;";
  component.append(script3);
  document.body.append(component);
  ```
:::

### Initial configuration

- To title the exported notebook toolbar, set `label` to the title text.
- To restrict code cells to one programming language, set `language` to the language name.
- To customize the toolbar logo, set `logo` to a TP icon name or SVG URL.
- To prevent edits to notebook cells and structure, add the boolean `readonly` attribute.
- To load the notebook project, set `repository` to the directory path.
- To load a notebook from JSON, set `src` to its URL.
- To use a specific API manifest for component help, set `data-tp-help-src` to the manifest URL.
- To resolve relative help links against a source document, set `data-tp-markdown-source` to the document URL.
- To control the text direction, set `dir` to `ltr`, `rtl` or `auto`.
- To identify the language of the component content, set `lang` to a language tag such as `fr`.

### Keyboard shortcuts

<kbd>Mod</kbd> means <kbd>Ctrl</kbd> on Windows and Linux, or <kbd>Cmd</kbd> on macOS.

- To execute or render only the current cell, press <kbd>Shift</kbd>+<kbd>Enter</kbd>.

### Authoring

The notebook remains a complete block editor. Preview and Export HTML turn markup cells into rendered HTML while preserving the interactive SQL viewers. Consecutive SQL scripts form one cell, so `tables.sql` and `query.sql` remain editable together.

The exported HTML toolbar stays at the top of the window while scrolling. The clock is visible by default and can be hidden from the Controllers menu. Set `label="My notebook"` to display a title in its center; the default title is the notebook type name (for example, `Generic Notebook` or `Python Notebook`). Set `label=""` to hide it.

Set `logo="logo-tp"` to display a logo in a borderless `tp-button` at the left of the exported HTML toolbar. Its height is fixed at `2em`, and its width preserves the logo’s proportions. The value is a TP icon name or an SVG URL. By default, the icon of this notebook type is displayed. Set `logo=""` to hide it.

#### Cell presentation and execution

Cell viewers use `mode="simple"`: the source editor and rendered output remain visible without a viewer toolbar. Place the cursor in a cell and press <kbd>Shift</kbd>+<kbd>Enter</kbd> (Return) to execute or render only that cell. The notebook's Run all command still executes all programming cells.

Each programming cell's console is initially hidden and opens automatically for a message or error. Clearing it hides it again. Exported HTML notebooks use the same simple viewers for their executable cells, with the same keyboard shortcut and console behaviour; markup cells remain rendered document content.

### Programming

#### From a programming language

Each program displays the **Basic usage** example for `tp-sql-notebook`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/sql-notebook/sql-notebook.js"></script>
  ```

import
: ```js
  import "/path/to/components/sql-notebook/sql-notebook.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/sql-notebook/sql-notebook.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/sql-notebook/examples/examples.html" }
:::

<!-- -->
<!-- tp-docgen:dependencies:start -->
## Dependencies

All tp-components and external tools used by this component are loaded automatically by this component if they have not already been loaded by another component.

### Internal

<!--
@tp-dependency tp-notebook
@summary Interactive notebook combining markup and executable code cells.
-->

- [`<tp-notebook>`](#/components/notebook/index.md) : Interactive notebook combining markup and executable code cells.

### External

<!--
@summary No external dependency.
-->
No external dependency
<!-- tp-docgen:dependencies:end -->
