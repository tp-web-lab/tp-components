<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="scheme-notebook" library="components" size="1.25em"></tp-icon> Scheme Notebook

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-scheme-notebook>` element combines written explanations and executable Scheme code in an interactive notebook.

<!-- tp-docgen:introduction:start -->
``` raw html
<tp-scheme-notebook>
  <script type="tp/markdown">
    # Scheme functions

    Run all cells in order. The second cell uses the function defined by the first.
  </script>
  <script type="tp/scheme" filename="functions.scm" query="(square 3)">
    (define (square x) (* x x))
  </script>
  <script type="tp/markdown">
    ## Use the function

    This cell uses the definition from the preceding cell.
  </script>
  <script type="tp/scheme" filename="example.scm" query="(square 7)">
  </script>
</tp-scheme-notebook>
```
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-scheme-notebook" src="/docs/components/scheme-notebook/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::::: tp-tabs
no content
: ```html
  <tp-scheme-notebook></tp-scheme-notebook>
  ```

value attribute
: This component does not use a `value` attribute for initial content.

internal HTML
: Use an internal script for inline source. The next tab shows the accepted script type.

internal script
: ```html
  <tp-scheme-notebook>
    <script type="tp/scheme">
      (define (square x) (* x x))
    </script>
  </tp-scheme-notebook>
  ```

  The component also accepts `tp/scheme-notebook` and `tp/tp-scheme-notebook`.

external file
: ```html
  <tp-scheme-notebook src="/docs/components/notebook/examples/introduction.json"></tp-scheme-notebook>
  ```

Javascript API
: ```js
  import "/components/scheme-notebook/scheme-notebook.js";

  const component = document.createElement("tp-scheme-notebook");
  const script = document.createElement("script");
  script.setAttribute("type", "tp/scheme");
  script.setAttribute("query", "(square 7)");
  script.textContent = "(define (square x) (* x x))";
  component.append(script);
  document.body.append(component);
  ```
:::::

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

#### Output

Results, printed messages, JavaScript `console.log`/`console.info`/`console.warn`/`console.error` calls and errors appear in the rendered output. There is no separate console or Console button. This also applies to executable cells in exported HTML notebooks.

#### Cells and exported notebooks

Combine `<script type="tp/markdown">` explanation cells and `<script type="tp/scheme">` code cells, optionally with `filename`. Run all cells in order: definitions persist across Scheme cells within this notebook, while separate notebooks use separate sessions. Reset notebook starts a fresh scope and restores initial code.

The exported HTML preserves the Scheme cells and their shared execution scope, with the usual fixed toolbar, logo, label, Reset all, Run all and controllers. LIPS and the component modules are loaded online. Run all after opening the exported document to execute the examples again.

#### LIPS execution

Scheme runs with [LIPS](https://lips.js.org/docs/intro), pinned to `1.0.0-beta.23.1`, including its standard library. The first execution downloads the runtime and standard library. Run trusted code only: Scheme can access JavaScript and the DOM. A synchronous infinite loop can block the page.

`display` and `newline` produce output; the last result uses Scheme notation, including lists and exact rational numbers. Exceptions are reported without preventing subsequent executions. The implementation aims at R7RS compatibility through LIPS; this is not a native operating-system Scheme installation.

Use `document` to access the containing interpreter page or the current project preview. JavaScript methods can be called with dot notation, and a Scheme `lambda` can handle a DOM event. The interface uses light DOM and shared TP components.

#### Cell presentation and execution

Programming cells use the corresponding interpreter in `mode="simple"`: the source editor, transcript and query field remain visible, without an interpreter header or query buttons. A nonempty query is required; a program alone is not executed. Press <kbd>Return</kbd> in the query field or <kbd>Shift</kbd>+<kbd>Return</kbd> in the cell to reload changed source and execute the query. Run all processes cells in document order. SQL retains its specialized viewer.

The HTML export uses the same simple interpreters, mandatory queries and automatic source reloading. Edited source and query text are preserved when saving or exporting. Markup cells remain rendered document content.

### Programming

#### From a programming language

Each program displays the **Basic usage** example for `tp-scheme-notebook`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/scheme-notebook/scheme-notebook.js"></script>
  ```

import
: ```js
  import "/path/to/components/scheme-notebook/scheme-notebook.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/scheme-notebook/scheme-notebook.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/scheme-notebook/examples/examples.html" }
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
