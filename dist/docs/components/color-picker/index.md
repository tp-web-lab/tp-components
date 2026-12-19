<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="color-picker" library="components" size="1.25em"></tp-icon> Color picker

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-color-picker>` element browses and selects colors from the available palettes.

<!-- tp-docgen:introduction:start -->
<tp-color-picker></tp-color-picker>
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-color-picker" src="/docs/components/color-picker/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::: tp-tabs
no content
: ```html
  <tp-color-picker></tp-color-picker>
  ```

value attribute
: This component does not use a `value` attribute for initial content.

internal HTML
: This component does not use child HTML for its initial content.

internal script
: This component does not read its initial content from an internal script.

external file
: This component does not load its initial content from an external file.

Javascript API
: ```js
  import "/components/color-picker/color-picker.js";

  const component = document.createElement("tp-color-picker");
  document.body.append(component);
  ```
:::

### Initial configuration

- To use a specific API manifest for component help, set `data-tp-help-src` to the manifest URL.
- To resolve relative help links against a source document, set `data-tp-markdown-source` to the document URL.
- To control the text direction, set `dir` to `ltr`, `rtl` or `auto`.
- To identify the language of the component content, set `lang` to a language tag such as `fr`.

### Keyboard shortcuts

<kbd>Mod</kbd> means <kbd>Ctrl</kbd> on Windows and Linux, or <kbd>Cmd</kbd> on macOS.

- To select the focused color and copy its CSS variable reference, press <kbd>Enter</kbd>/<kbd>Space</kbd>.

### Authoring

Add the following markup to your document.

```html
<tp-color-picker></tp-color-picker>
```

### Programming

#### From a programming language

Each program displays the **Basic usage** example for `tp-color-picker`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/color-picker/color-picker.js"></script>
  ```

import
: ```js
  import "/path/to/components/color-picker/color-picker.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/color-picker/color-picker.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/color-picker/examples/examples.html" }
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

- [`<tp-base>`](#/components/base/index.md) : Shared base class for tp-* components.

### External

<!--
@summary No external dependency.
-->
No external dependency
<!-- tp-docgen:dependencies:end -->
