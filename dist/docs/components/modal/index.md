<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="modal" library="components" size="1.25em"></tp-icon> Modal

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-modal>` element displays modal content above the page.

<!-- tp-docgen:introduction:start -->
``` raw html
<tp-box data-intro-action="modal" data-allow-script="">
  <tp-button id="intro-modal-trigger" data-demo-trigger="">Open the modal</tp-button>
  <tp-modal backdrop="" outside-click="" aria-label="Example modal"><p>This panel contains additional information.</p><tp-button data-demo-close="">Close</tp-button></tp-modal>
  <p data-demo-status="" role="status">Try the modal using its trigger.</p>
  <script src="/docs/components/_shared/introduction-actions.js"></script>
</tp-box>
```
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-modal" src="/docs/components/modal/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::::: tp-tabs
no content
: ```html
  <tp-modal></tp-modal>
  ```

value attribute
: This component does not use a `value` attribute for initial content.

internal HTML
: Place the content directly inside the **`<tp-modal>`** element.

  ```html
  <tp-modal open aria-label="Workshop details">
    <p>Meet in room 2 at 9 a.m.</p>
  </tp-modal>
  ```

internal script
: This component does not read its initial content from an internal script.

external file
: This component does not load its initial content from an external file.

Javascript API
: ```js
  import "/components/modal/modal.js";
  import "/components/button/button.js";

  const component = document.createElement("tp-modal");
  component.setAttribute("backdrop", "");
  component.setAttribute("outside-click", "");
  component.setAttribute("aria-label", "Example modal");
  const p = document.createElement("p");
  p.textContent = "This panel contains additional information.";
  component.append(p);
  const button = document.createElement("tp-button");
  button.textContent = "Close";
  button.addEventListener("click", () => component.hide());
  component.append(button);
  document.body.append(component);
  component.show();
  ```
:::::

### Initial configuration

- To display a backdrop behind the modal, add the boolean `backdrop` attribute.
- To allow the modal to ignore the default containment constraints, add the boolean `breakout` attribute.
- To position the modal relative to the viewport, add the boolean `fixed` attribute.
- To adjust the space around the contained modal, set `margin` to a CSS margin.
- To open the modal, add the boolean `open` attribute.
- To close the modal when the user clicks outside it, add the boolean `outside-click` attribute.
- To use a specific API manifest for component help, set `data-tp-help-src` to the manifest URL.
- To resolve relative help links against a source document, set `data-tp-markdown-source` to the document URL.
- To control the text direction, set `dir` to `ltr`, `rtl` or `auto`.
- To identify the language of the component content, set `lang` to a language tag such as `fr`.

### Keyboard shortcuts

<kbd>Mod</kbd> means <kbd>Ctrl</kbd> on Windows and Linux, or <kbd>Cmd</kbd> on macOS.

- To move to the next focusable control and wrap inside the modal, press <kbd>Tab</kbd>.
- To move to the previous focusable control and wrap inside the modal, press <kbd>Shift</kbd>+<kbd>Tab</kbd>.
- To close the modal, press <kbd>Escape</kbd>.

### Authoring

Use `<tp-modal>` as shown below.

```html
<tp-modal></tp-modal>
```

### Programming

#### From a programming language

Each program displays the **Basic usage** example for `tp-modal`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/modal/modal.js"></script>
  ```

import
: ```js
  import "/path/to/components/modal/modal.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/modal/modal.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/modal/examples/examples.html" }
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
