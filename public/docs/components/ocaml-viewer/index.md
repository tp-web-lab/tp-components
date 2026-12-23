<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="ocaml-viewer" library="components" size="1.25em"></tp-icon> OCaml Viewer

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-ocaml-viewer>` element displays and runs one OCaml example in a compact interface.

<!-- tp-docgen:introduction:start -->
<tp-ocaml-viewer src="/docs/components/_shared/intro-projects/ocaml.json"></tp-ocaml-viewer>
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-ocaml-viewer" src="/docs/components/ocaml-viewer/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::::: tp-tabs
no content
: ```html
  <tp-ocaml-viewer></tp-ocaml-viewer>
  ```

value attribute
: This component does not use a `value` attribute for initial content.

internal HTML
: Use an internal script for inline source. The next tab shows the accepted script type.

internal script
: ```html
  <tp-ocaml-viewer>
    <script type="tp/ocaml">
      let square x = x * x;;
    </script>
  </tp-ocaml-viewer>
  ```

  The component also accepts `tp/ocaml-viewer` and `tp/tp-ocaml-viewer`.

external file
: ```html
  <tp-ocaml-viewer src="/docs/components/_shared/intro-projects/ocaml.json"></tp-ocaml-viewer>
  ```

Javascript API
: ```js
  import "/components/ocaml-viewer/ocaml-viewer.js";

  const component = document.createElement("tp-ocaml-viewer");
  component.setAttribute("src", "/docs/components/_shared/intro-projects/ocaml.json");
  document.body.append(component);
  ```
:::::

### Initial configuration

- To prevent edits to the source, add the boolean `readonly` attribute. Readers can still select and copy code and use the viewer controls.
- To open the compact interface when no mode is specified, add the boolean `lite` attribute.
- To choose the presentation mode, set `mode` to `default`, `lite` or `simple`.
- To load a project, set `repository` to the directory path.
- To load a JSON project or a source file, set `src` to its URL.
- To use a specific API manifest for component help, set `data-tp-help-src` to the manifest URL.
- To resolve relative help links against a source document, set `data-tp-markdown-source` to the document URL.
- To control the text direction, set `dir` to `ltr`, `rtl` or `auto`.
- To identify the language of the component content, set `lang` to a language tag such as `fr`.

### Keyboard shortcuts

<kbd>Mod</kbd> means <kbd>Ctrl</kbd> on Windows and Linux, or <kbd>Cmd</kbd> on macOS.

- To run the current source from the viewer, including while editing code, press <kbd>Shift</kbd>+<kbd>Enter</kbd>.
- To run the current project, press <kbd>Shift</kbd>+<kbd>Enter</kbd>.

### Authoring

#### Output

Results, printed messages, JavaScript `console.log`/`console.info`/`console.warn`/`console.error` calls and errors appear in the rendered output. There is no separate console or Console button. This also applies to executable cells in exported HTML notebooks.

Execution displays expression values without OCaml toplevel declarations or type prefixes: `square 7;;` displays `49`. Explicit printed messages and errors are preserved. This presentation also applies to executable cells in exported HTML notebooks. The OCaml interpreter and playground retain their typed toplevel output; the playground displays it directly in the output without a separate console.

#### Projects and sources

Set `src` to a project JSON or `.ml` file, or `repository` to a project directory. Projects can contain `/index.html`, an OCaml entry file and a test file. Select the entry with the standard project controls. The viewer additionally accepts inline `<script type="tp/ocaml" filename="main.ml">` content.

Use the native `#use "helpers.ml";;` directive to evaluate a project file in the current session, or `#mod_use "helpers.ml";;` to load it as a module. Project files are registered in the virtual filesystem before execution.

#### Tests

Set the project's `test` path to a `.test.ml` file. Test runs use an isolated session, execute the entry first and then provide `test_equal label expected actual;;` and `test_assert label condition;;`. Passed and failed checks appear in the output; an empty test file is reported as an error. The corresponding question component uses the same runner on submission.

#### OCaml execution

The engine is an OCaml 5.5.2 toplevel compiled with [Js_of_ocaml 6.5.0](https://ocsigen.org/js_of_ocaml/). The runtime and standard library are distributed with tp-components and loaded on demand; a CDN is not required. Sessions are independent, except for cells in the same notebook. When rebundling the library into an application, copy the distributed `runtimes/ocaml` directory into the application’s public assets at the deployment root. Keep its license and source files alongside the runtime.

Expressions display their value and inferred type. `print_endline` and `Printf.printf` write to the output. Type errors and exceptions do not discard earlier definitions. Use `;;` to separate successive toplevel phrases. Sources can also use ordinary `.ml` file syntax.

Browser bindings are available through `Js_of_ocaml`. Use `Tp_dom.document ()` and `Tp_dom.window ()` to access the containing interpreter page or the active project/cell preview. Standard OCaml calls such as `Dom.appendChild` and `Dom_html.addEventListener` work without preprocessing. PPX syntax such as `##` is not enabled. This browser runtime does not install arbitrary opam packages or provide operating-system processes. Run trusted code: browser bindings can modify the page, and a synchronous infinite loop can block it.

#### Presentation mode

Set `mode="default"` for the standard viewer, `mode="lite"` for the compact presentation, or `mode="simple"` for only the source editor and rendered output. Simple mode always shows both panes, hides the viewer toolbar and uses <kbd>Shift</kbd>+<kbd>Enter</kbd> to run the edited source. The panes adapt to the available width.

The historical boolean `lite` attribute remains an alias for `mode="lite"` when `mode` is absent. An explicit `mode` takes precedence; unsupported values use `default`. Changing the mode preserves the current editable source.

Programming viewers already use a compact toolbar, so `lite` retains their standard controls. In all three modes, messages and errors appear directly in the output.

### Programming

#### From a programming language

Each program displays the **Basic usage** example for `tp-ocaml-viewer`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/ocaml-viewer/ocaml-viewer.js"></script>
  ```

import
: ```js
  import "/path/to/components/ocaml-viewer/ocaml-viewer.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/ocaml-viewer/ocaml-viewer.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/ocaml-viewer/examples/examples.html" }
:::

<!-- -->
<!-- tp-docgen:dependencies:start -->
## Dependencies

All tp-components and external tools used by this component are loaded automatically by this component if they have not already been loaded by another component.

### Internal

<!--
@tp-dependency tp-ocaml-playground
@summary Edits and runs an OCaml project.
-->

- [`<tp-ocaml-playground>`](#/components/ocaml-playground/index.md) : Edits and runs an OCaml project.

### External

<!--
@summary No external dependency.
-->
No external dependency
<!-- tp-docgen:dependencies:end -->
