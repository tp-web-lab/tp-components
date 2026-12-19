<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="dialog" library="components" size="1.25em"></tp-icon> Dialog

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-dialog>` element displays a confirm/cancel dialog.

<!-- tp-docgen:introduction:start -->
``` raw html
<tp-box data-intro-action="dialog" data-allow-script="">
  <tp-button id="intro-dialog-trigger" data-demo-trigger="">Open the confirmation dialog</tp-button>
  <tp-dialog></tp-dialog>
  <p data-demo-status="" role="status">Try the dialog using its trigger.</p>
  <script src="/docs/components/_shared/introduction-actions.js"></script>
</tp-box>
```
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-dialog" src="/docs/components/dialog/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::::: tp-tabs
no content
: ```html
  <tp-dialog></tp-dialog>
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
  import "/components/dialog/dialog.js";

  const component = document.createElement("tp-dialog");
  document.body.append(component);
  const message = document.createElement("p");
  message.textContent = "Save your changes?";
  component.setContent({ title: "Confirm", body: [message] });
  component.show();
  ```
:::::

### Initial configuration

- To use a specific API manifest for component help, set `data-tp-help-src` to the manifest URL.
- To resolve relative help links against a source document, set `data-tp-markdown-source` to the document URL.
- To control the text direction, set `dir` to `ltr`, `rtl` or `auto`.
- To identify the language of the component content, set `lang` to a language tag such as `fr`.

### Keyboard shortcuts

<kbd>Mod</kbd> means <kbd>Ctrl</kbd> on Windows and Linux, or <kbd>Cmd</kbd> on macOS.

- To dismiss the panel when its settings allow it, press <kbd>Escape</kbd>.

### Authoring

Use `<tp-dialog>` as shown below.

```html
<tp-dialog></tp-dialog>
```

### Programming

#### From a programming language

Each program displays the **Basic usage** example for `tp-dialog`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/dialog/dialog.js"></script>
  ```

import
: ```js
  import "/path/to/components/dialog/dialog.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/dialog/dialog.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/dialog/examples/examples.html" }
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

- [`<tp-base>`](#/components/base/index.md) : Shared base class for tp-* components.
- [`<tp-button>`](#/components/button/index.md) : Button component that supports native button and link rendering.

### External

<!--
@summary No external dependency.
-->
No external dependency
<!-- tp-docgen:dependencies:end -->
