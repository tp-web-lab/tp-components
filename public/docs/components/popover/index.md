<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="popover" library="components" size="1.25em"></tp-icon> Popover

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-popover>` element displays anchored popover content.

<!-- tp-docgen:introduction:start -->
``` raw html
<tp-box data-intro-action="popover" data-allow-script="">
  <tp-button id="intro-popover-trigger" data-demo-trigger="">Show more information</tp-button>
  <tp-popover anchor="#intro-popover-trigger" outside-click=""><p>This panel contains additional information.</p><tp-button data-demo-close="">Close</tp-button></tp-popover>
  <p data-demo-status="" role="status">Try the popover using its trigger.</p>
  <script src="/docs/components/_shared/introduction-actions.js"></script>
</tp-box>
```
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-popover" src="/docs/components/popover/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::::: tp-tabs
no content
: ```html
  <tp-popover></tp-popover>
  ```

value attribute
: This component does not use a `value` attribute for initial content.

internal HTML
: Place the content directly inside the **`<tp-popover>`** element.

  ```html
  <span id="meeting">Workshop</span>
  <tp-popover open anchor="#meeting">
    <p>Meet in room 2 at 9 a.m.</p>
  </tp-popover>
  ```

internal script
: This component does not read its initial content from an internal script.

external file
: This component does not load its initial content from an external file.

Javascript API
: ```js
  import "/components/popover/popover.js";
  import "/components/button/button.js";

  const button = document.createElement("button");
  button.setAttribute("id", "intro-popover-trigger");
  button.textContent = "Options";
  const component = document.createElement("tp-popover");
  component.setAttribute("anchor", "#intro-popover-trigger");
  component.setAttribute("outside-click", "");
  const p = document.createElement("p");
  p.textContent = "This panel contains additional information.";
  component.append(p);
  const button2 = document.createElement("tp-button");
  button2.textContent = "Close";
  component.append(button2);
  document.body.append(button, component);
  ```
:::::

### Initial configuration

- To anchor the overlay to an element, set `anchor` to its CSS selector.
- To display a transparent backdrop behind the popover, add the boolean `backdrop` attribute.
- To adjust the gap between the overlay and its anchor, set `offset` to the desired offset.
- To open the popover, add the boolean `open` attribute.
- To close the popover when the user clicks outside it, add the boolean `outside-click` attribute.
- To position the overlay relative to its anchor, set `placement` to the desired placement.
- To use a specific API manifest for component help, set `data-tp-help-src` to the manifest URL.
- To resolve relative help links against a source document, set `data-tp-markdown-source` to the document URL.
- To control the text direction, set `dir` to `ltr`, `rtl` or `auto`.
- To identify the language of the component content, set `lang` to a language tag such as `fr`.

### Keyboard shortcuts

<kbd>Mod</kbd> means <kbd>Ctrl</kbd> on Windows and Linux, or <kbd>Cmd</kbd> on macOS.

- To dismiss the panel when its settings allow it, press <kbd>Escape</kbd>.

### Authoring

Use `<tp-popover>` as shown below.

```html
<tp-popover></tp-popover>
```

### Programming

#### From a programming language

Each program displays the **Basic usage** example for `tp-popover`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/popover/popover.js"></script>
  ```

import
: ```js
  import "/path/to/components/popover/popover.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/popover/popover.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/popover/examples/examples.html" }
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
