<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="javascript-viewer" library="components" size="1.25em"></tp-icon> JavaScript Viewer

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-javascript-viewer>` element displays and runs one JavaScript example in a compact interface.

<!-- tp-docgen:introduction:start -->
<tp-javascript-viewer src="/docs/components/_shared/intro-projects/javascript.json"></tp-javascript-viewer>
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-javascript-viewer" src="/docs/components/javascript-viewer/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::: tp-tabs
no content
: ```html
  <tp-javascript-viewer></tp-javascript-viewer>
  ```
  Without explicit content, the viewer opens its default JavaScript example.

value attribute
: This component does not use a `value` attribute for initial content.

internal HTML
: Use an internal script for inline source. The next tab shows the accepted script type.

internal script
: ```html
  <tp-javascript-viewer>
    <script type="tp/javascript">
      const message = 'Hello JavaScript';
      console.log(message);
    </script>
  </tp-javascript-viewer>
  ```
  The internal script may use `type="tp/javascript"` (recommended) or
  `type="tp/javascript-viewer"`. Its content is dedented before it replaces the project's main file.

  The component also accepts `tp/javascript-viewer` and `tp/tp-javascript-viewer`.

external file
: ```html
  <tp-javascript-viewer src="./example.json"></tp-javascript-viewer>
  ```
  The `src` file describes the complete project, including its entry point and files.

  ```html
  <tp-javascript-viewer repository="./example/"></tp-javascript-viewer>
  ```
  The `repository` directory contains the project metadata and files.

Javascript API
: ```js
  import "/components/javascript-viewer/javascript-viewer.js";

  const component = document.createElement("tp-javascript-viewer");
  component.setAttribute("src", "/docs/components/_shared/intro-projects/javascript.json");
  document.body.append(component);
  ```
:::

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

The `src` attribute accepts either a JSON project or a single javascript source file (`.js`). For a source file, the component creates a project using its filename as the entry point and adds an `index.html` containing `<main id="app"></main>`.

```html
<tp-javascript-viewer src="/docs/components/_shared/single-source/example.js"></tp-javascript-viewer>
```

Source contents are preserved. URL query parameters do not affect extension detection. Dependencies and companion files are not fetched automatically: use a JSON project or `repository` for multiple files. Source priority remains `src`, then `repository`, then internal content. Missing or incompatible files produce a console error. Existing JSON sources, including extensionless URLs, remain supported.

#### Presentation mode

Set `mode="default"` for the standard viewer, `mode="lite"` for the compact presentation, or `mode="simple"` for only the source editor and rendered output. Simple mode always shows both panes, hides the viewer toolbar and uses <kbd>Shift</kbd>+<kbd>Enter</kbd> to run the edited source. The panes adapt to the available width.

The historical boolean `lite` attribute remains an alias for `mode="lite"` when `mode` is absent. An explicit `mode` takes precedence; unsupported values use `default`. Changing the mode preserves the current editable source.

Programming viewers already use a compact toolbar, so `lite` retains their standard controls. In all three modes, the console is initially hidden and opens automatically when a console message or error arrives. Clearing the console hides it again.

### Programming

#### From a programming language

Each program displays the **Basic usage** example for `tp-javascript-viewer`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/javascript-viewer/javascript-viewer.js"></script>
  ```

import
: ```js
  import "/path/to/components/javascript-viewer/javascript-viewer.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/javascript-viewer/javascript-viewer.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/javascript-viewer/examples/examples.html" }
:::

<!-- -->
<!-- tp-docgen:dependencies:start -->
## Dependencies

All tp-components and external tools used by this component are loaded automatically by this component if they have not already been loaded by another component.

### Internal

<!--
@tp-dependency tp-javascript-playground
@summary JavaScript playground component.
-->

- [`<tp-javascript-playground>`](#/components/javascript-playground/index.md) : JavaScript playground component.

### External

<!--
@summary No external dependency.
-->
No external dependency
<!-- tp-docgen:dependencies:end -->
