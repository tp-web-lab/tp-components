<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="javascript-notebook" library="components" size="1.25em"></tp-icon> JavaScript Notebook

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-javascript-notebook>` element combines written explanations and executable JavaScript code in an interactive notebook.

<!-- tp-docgen:introduction:start -->
``` raw html
<tp-javascript-notebook>
    <script type="tp/markdown">
      # Interactive JavaScript

      Select **Run all cells** to execute the program. Edit the program directly in each cell; its query is prefilled.
    </script>
    <script type="tp/javascript" query="message">const message = 'Hello from JavaScript';</script>
  </tp-javascript-notebook>
```
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-javascript-notebook" src="/docs/components/javascript-notebook/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::: tp-tabs
no content
: ```html
  <tp-javascript-notebook></tp-javascript-notebook>
  ```

value attribute
: This component does not use a `value` attribute for initial content.

internal HTML
: Use an internal script for inline source. The next tab shows the accepted script type.

internal script
: ```html
  <tp-javascript-notebook>
    <script type="tp/markdown"># JavaScript</script>
    <script type="tp/javascript">console.log('Hello');</script>
  </tp-javascript-notebook>
  ```

  The component also accepts `tp/javascript-notebook` and `tp/tp-javascript-notebook`.

external file
: ```html
  <tp-javascript-notebook src="./notebook.json"></tp-javascript-notebook>
  ```

  ```html
  <tp-javascript-notebook repository="./notebook/"></tp-javascript-notebook>
  ```

Javascript API
: ```js
  import "/components/javascript-notebook/javascript-notebook.js";

  const component = document.createElement("tp-javascript-notebook");
  const script = document.createElement("script");
  script.setAttribute("type", "tp/markdown");
  script.textContent = "# Interactive JavaScript\n\nSelect **Run all cells** to execute the program. Edit the program directly in each cell; its query is prefilled.";
  component.append(script);
  const script2 = document.createElement("script");
  script2.setAttribute("type", "tp/javascript");
  script2.setAttribute("query", "message");
  script2.textContent = "const message = 'Hello from JavaScript';";
  component.append(script2);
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

- To execute the current programming cell or render the current markup cell, press <kbd>Shift</kbd>+<kbd>Enter</kbd>.

### Authoring

The notebook remains a complete block editor. Preview and Export HTML turn markup cells into rendered HTML while preserving the interactive JavaScript viewers.

The exported HTML toolbar stays at the top of the window while scrolling. The clock is visible by default and can be hidden from the Controllers menu. Set `label="My notebook"` to display a title in its center; the default title is the notebook type name (for example, `Generic Notebook` or `Python Notebook`). Set `label=""` to hide it.

Set `logo="logo-tp"` to display a logo in a borderless `tp-button` at the left of the exported HTML toolbar. Its height is fixed at `2em`, and its width preserves the logo’s proportions. The value is a TP icon name or an SVG URL. By default, the icon of this notebook type is displayed. Set `logo=""` to hide it.

#### Programs and queries

Set `query` on a programming script to prefill its interpreter prompt, or use a code cell's `query` property in a JSON notebook. Existing `query.*` and `*.query.*` files supply the prompt separately from the program. An empty query leaves the program unexecuted, including with Run all. Several source files in a cell are presented as one editable program; after editing this combined program, it is saved as a single source file.

Run or Return reloads a changed program before evaluating its query; unchanged source retains the current session. Successful reloads display “> Program reloaded.”. Source errors prevent query execution. Reset all restores the initially loaded source and query. Definitions remain available to following executed cells of the same language; a source reload in a shared notebook session does not clear definitions belonging to other cells.

#### Cell presentation and execution

Programming cells use the corresponding interpreter in `mode="simple"`: the source editor, transcript and query field remain visible, without an interpreter header or query buttons. A nonempty query is required; a program alone is not executed. Press <kbd>Return</kbd> in the query field or <kbd>Shift</kbd>+<kbd>Return</kbd> in the cell to reload changed source and execute the query. Run all processes cells in document order. SQL retains its specialized viewer.

The HTML export uses the same simple interpreters, mandatory queries and automatic source reloading. Edited source and query text are preserved when saving or exporting. Markup cells remain rendered document content.

### Programming

#### From a programming language

Each program displays the **Basic usage** example for `tp-javascript-notebook`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/javascript-notebook/javascript-notebook.js"></script>
  ```

import
: ```js
  import "/path/to/components/javascript-notebook/javascript-notebook.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/javascript-notebook/javascript-notebook.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/javascript-notebook/examples/examples.html" }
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
