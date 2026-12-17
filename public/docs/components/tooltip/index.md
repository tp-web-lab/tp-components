<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="tooltip" library="components" size="1.25em"></tp-icon> Tooltip

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-tooltip>` element displays anchored tooltip content.

<!-- tp-docgen:introduction:start -->
``` raw html
<tp-box data-intro-action="tooltip" data-allow-script="">
  <tp-button id="intro-tooltip-trigger" data-demo-trigger="">Hover or focus for help</tp-button>
  <tp-tooltip anchor="#intro-tooltip-trigger">This help also appears when the trigger receives keyboard focus.</tp-tooltip>
  <p data-demo-status="" role="status">Try the tooltip using its trigger.</p>
  <script src="/docs/components/_shared/introduction-actions.js"></script>
</tp-box>
```
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-tooltip" src="/docs/components/tooltip/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::::: tp-tabs
no content
: ```html
  <tp-tooltip></tp-tooltip>
  ```

value attribute
: This component does not use a `value` attribute for initial content.

internal HTML
: Place the content directly inside the **`<tp-tooltip>`** element.

  ```html
  <tp-button id="intro-tooltip-trigger">Hover or focus for help</tp-button>
  <tp-tooltip anchor="#intro-tooltip-trigger">This help also appears when the trigger receives keyboard focus.</tp-tooltip>
  ```

internal script
: This component does not read its initial content from an internal script.

external file
: This component does not load its initial content from an external file.

Javascript API
: ```js
  import "/components/tooltip/tooltip.js";

  const button = document.createElement("button");
  button.setAttribute("id", "intro-tooltip-trigger");
  button.textContent = "Options";
  const component = document.createElement("tp-tooltip");
  component.setAttribute("anchor", "#intro-tooltip-trigger");
  component.textContent = "This help also appears when the trigger receives keyboard focus.";
  document.body.append(button, component);
  ```
:::::

### Initial configuration

- To anchor the overlay to an element, set `anchor` to its CSS selector.
- To adjust the gap between the overlay and its anchor, set `offset` to the desired offset.
- To open the tooltip, add the boolean `open` attribute.
- To include the outside-click state in the toggle event, add the boolean `outside-click` attribute.
- To position the overlay relative to its anchor, set `placement` to the desired placement.
- To use a specific API manifest for component help, set `data-tp-help-src` to the manifest URL.
- To resolve relative help links against a source document, set `data-tp-markdown-source` to the document URL.
- To control the text direction, set `dir` to `ltr`, `rtl` or `auto`.
- To identify the language of the component content, set `lang` to a language tag such as `fr`.

### Keyboard shortcuts

<kbd>Mod</kbd> means <kbd>Ctrl</kbd> on Windows and Linux, or <kbd>Cmd</kbd> on macOS.

- To close the tooltip, press <kbd>Escape</kbd>.

### Authoring

Use `<tp-tooltip>` as shown below.

```html
<tp-tooltip></tp-tooltip>
```

#### Pointer and keyboard interaction

Move the pointer from the anchor into the tooltip to follow links, select text or scroll its content. A short closing delay lets the pointer cross the gap. The tooltip stays open while the pointer or keyboard focus remains in either the anchor or the tooltip, and closes after both leave. Press <kbd>Escape</kbd> to close it immediately.

For long content, constrain its height and enable scrolling on the content container, for example `max-height: 20rem; overflow: auto`. Keep links keyboard accessible and place the tooltip after its anchor in document order.

### Programming

#### From a programming language

Each program displays the **Basic usage** example for `tp-tooltip`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/tooltip/tooltip.js"></script>
  ```

import
: ```js
  import "/path/to/components/tooltip/tooltip.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/tooltip/tooltip.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/tooltip/examples/examples.html" }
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
