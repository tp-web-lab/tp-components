<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="scheme-viewer" library="components" size="1.25em"></tp-icon> Scheme Viewer

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-scheme-viewer>` element displays and runs one Scheme example in a compact interface.

<!-- tp-docgen:introduction:start -->
<tp-scheme-viewer src="/docs/components/_shared/intro-projects/scheme.json"></tp-scheme-viewer>
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-scheme-viewer" src="/docs/components/scheme-viewer/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::::: tp-tabs
no content
: ```html
  <tp-scheme-viewer></tp-scheme-viewer>
  ```

value attribute
: This component does not use a `value` attribute for initial content.

internal HTML
: Use an internal script for inline source. The next tab shows the accepted script type.

internal script
: ```html
  <tp-scheme-viewer>
    <script type="tp/scheme">
      (define (square x) (* x x))
    </script>
  </tp-scheme-viewer>
  ```

  The component also accepts `tp/scheme-viewer` and `tp/tp-scheme-viewer`.

external file
: ```html
  <tp-scheme-viewer src="/docs/components/_shared/intro-projects/scheme.json"></tp-scheme-viewer>
  ```

Javascript API
: ```js
  import "/components/scheme-viewer/scheme-viewer.js";

  const component = document.createElement("tp-scheme-viewer");
  component.setAttribute("src", "/docs/components/_shared/intro-projects/scheme.json");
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

#### Projects and sources

Set `src` to a project JSON or `.scm`, `.ss` or `.sld` file, or `repository` to a project directory. Projects can contain `/index.html`, a Scheme entry file and a test file. Select the entry with the standard project controls. The viewer additionally accepts inline `<script type="tp/scheme" filename="main.scm">` content.

Run executes the entry in a fresh session. The optional `execution-scope` shares a queued session, as used by notebooks. Local helper files can be evaluated with `(load-project "helpers.scm")`; this helper resolves paths from the project root. Standard LIPS `load` remains available for URLs.

#### Tests

Set the project's `test` path to a `.test.scm` file. Test runs use an isolated session, execute the entry first and then provide `(test-equal label expected actual)` and `(test-assert label condition)`. Passed and failed checks appear in the output; an empty test file is reported as an error. The corresponding question component uses the same runner on submission.

#### LIPS execution

Scheme runs with [LIPS](https://lips.js.org/docs/intro), pinned to `1.0.0-beta.23.1`, including its standard library. The first execution downloads the runtime and standard library. Run trusted code only: Scheme can access JavaScript and the DOM. A synchronous infinite loop can block the page.

`display` and `newline` produce output; the last result uses Scheme notation, including lists and exact rational numbers. Exceptions are reported without preventing subsequent executions. The implementation aims at R7RS compatibility through LIPS; this is not a native operating-system Scheme installation.

Use `document` to access the containing interpreter page or the current project preview. JavaScript methods can be called with dot notation, and a Scheme `lambda` can handle a DOM event. The interface uses light DOM and shared TP components.

#### Presentation mode

Set `mode="default"` for the standard viewer, `mode="lite"` for the compact presentation, or `mode="simple"` for only the source editor and rendered output. Simple mode always shows both panes, hides the viewer toolbar and uses <kbd>Shift</kbd>+<kbd>Enter</kbd> to run the edited source. The panes adapt to the available width.

The historical boolean `lite` attribute remains an alias for `mode="lite"` when `mode` is absent. An explicit `mode` takes precedence; unsupported values use `default`. Changing the mode preserves the current editable source.

Programming viewers already use a compact toolbar, so `lite` retains their standard controls. In all three modes, messages and errors appear directly in the output.

### Programming

#### From a programming language

Each program displays the **Basic usage** example for `tp-scheme-viewer`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/scheme-viewer/scheme-viewer.js"></script>
  ```

import
: ```js
  import "/path/to/components/scheme-viewer/scheme-viewer.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/scheme-viewer/scheme-viewer.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/scheme-viewer/examples/examples.html" }
:::

<!-- -->
<!-- tp-docgen:dependencies:start -->
## Dependencies

All tp-components and external tools used by this component are loaded automatically by this component if they have not already been loaded by another component.

### Internal

<!--
@tp-dependency tp-scheme-playground
@summary Edits and runs a Scheme project with LIPS.
-->

- [`<tp-scheme-playground>`](#/components/scheme-playground/index.md) : Edits and runs a Scheme project with LIPS.

### External

<!--
@summary No external dependency.
-->
No external dependency
<!-- tp-docgen:dependencies:end -->
