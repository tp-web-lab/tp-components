<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="ocaml-notebook" library="components" size="1.25em"></tp-icon> OCaml Notebook

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-ocaml-notebook>` element combines written explanations and executable OCaml code in an interactive notebook.

<!-- tp-docgen:introduction:start -->
``` raw html
<tp-ocaml-notebook>
  <script type="tp/markdown">
    # OCaml functions

    Run all cells in order. The second cell uses the function defined by the first.
  </script>
  <script type="tp/ocaml" filename="functions.ml" query="square 3;;">
    let square x = x * x;;
  </script>
  <script type="tp/markdown">
    ## Use the function

    This cell uses the definition from the preceding cell.
  </script>
  <script type="tp/ocaml" filename="example.ml" query="square 7;;">
  </script>
</tp-ocaml-notebook>
```
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-ocaml-notebook" src="/docs/components/ocaml-notebook/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::::: tp-tabs
no content
: ```html
  <tp-ocaml-notebook></tp-ocaml-notebook>
  ```

value attribute
: This component does not use a `value` attribute for initial content.

internal HTML
: Use an internal script for inline source. The next tab shows the accepted script type.

internal script
: ```html
  <tp-ocaml-notebook>
    <script type="tp/ocaml">
      let square x = x * x;;
    </script>
  </tp-ocaml-notebook>
  ```

  The component also accepts `tp/ocaml-notebook` and `tp/tp-ocaml-notebook`.

external file
: ```html
  <tp-ocaml-notebook src="/docs/components/notebook/examples/introduction.json"></tp-ocaml-notebook>
  ```

Javascript API
: ```js
  import "/components/ocaml-notebook/ocaml-notebook.js";

  const component = document.createElement("tp-ocaml-notebook");
  const script = document.createElement("script");
  script.setAttribute("type", "tp/ocaml");
  script.setAttribute("query", "square 7;;");
  script.textContent = "let square x = x * x;;";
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

Execution displays expression values without OCaml toplevel declarations or type prefixes: `square 7;;` displays `49`. Explicit printed messages and errors are preserved. This presentation also applies to executable cells in exported HTML notebooks. The OCaml interpreter and playground retain their typed toplevel output; the playground displays it directly in the output without a separate console.

#### Cells and exported notebooks

Combine `<script type="tp/markdown">` explanation cells and `<script type="tp/ocaml">` code cells, optionally with `filename`. Run all cells in order: definitions persist across OCaml cells within this notebook, while separate notebooks use separate sessions. Reset notebook starts a fresh scope and restores initial code.

The exported HTML preserves the OCaml cells and their shared execution scope, with the usual fixed toolbar, logo, label, Reset all, Run all and controllers. The exported file loads the component modules and the bundled OCaml runtime from the same library location; it does not embed them in the HTML. Run all after opening the exported document to execute the examples again.

#### OCaml execution

The engine is an OCaml 5.5.2 toplevel compiled with [Js_of_ocaml 6.5.0](https://ocsigen.org/js_of_ocaml/). The runtime and standard library are distributed with tp-components and loaded on demand; a CDN is not required. Sessions are independent, except for cells in the same notebook. When rebundling the library into an application, copy the distributed `runtimes/ocaml` directory into the application’s public assets at the deployment root. Keep its license and source files alongside the runtime.

Expressions display their value and inferred type. `print_endline` and `Printf.printf` write to the output. Type errors and exceptions do not discard earlier definitions. Use `;;` to separate successive toplevel phrases. Sources can also use ordinary `.ml` file syntax.

Browser bindings are available through `Js_of_ocaml`. Use `Tp_dom.document ()` and `Tp_dom.window ()` to access the containing interpreter page or the active project/cell preview. Standard OCaml calls such as `Dom.appendChild` and `Dom_html.addEventListener` work without preprocessing. PPX syntax such as `##` is not enabled. This browser runtime does not install arbitrary opam packages or provide operating-system processes. Run trusted code: browser bindings can modify the page, and a synchronous infinite loop can block it.

#### Cell presentation and execution

Programming cells use the corresponding interpreter in `mode="simple"`: the source editor, transcript and query field remain visible, without an interpreter header or query buttons. A nonempty query is required; a program alone is not executed. Press <kbd>Return</kbd> in the query field or <kbd>Shift</kbd>+<kbd>Return</kbd> in the cell to reload changed source and execute the query. Run all processes cells in document order. SQL retains its specialized viewer.

The HTML export uses the same simple interpreters, mandatory queries and automatic source reloading. Edited source and query text are preserved when saving or exporting. Markup cells remain rendered document content.

### Programming

#### From a programming language

Each program displays the **Basic usage** example for `tp-ocaml-notebook`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/ocaml-notebook/ocaml-notebook.js"></script>
  ```

import
: ```js
  import "/path/to/components/ocaml-notebook/ocaml-notebook.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/ocaml-notebook/ocaml-notebook.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/ocaml-notebook/examples/examples.html" }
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
