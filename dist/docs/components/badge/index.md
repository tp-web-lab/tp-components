<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="badge" library="components" size="1.25em"></tp-icon> Badge

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-badge>` element provides a compact status label.

<!-- tp-docgen:introduction:start -->
<p>
  Build status: <tp-badge variant="success" pulse="">Ready</tp-badge>
</p>
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-badge" src="/docs/components/badge/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::::: tp-tabs
no content
: ```html
  <tp-badge></tp-badge>
  ```

  Without child text the badge has no label.

value attribute
: The badge takes its label from child text.

internal HTML
: Place the content directly inside the **`<tp-badge>`** element.

  ```html
  <tp-badge variant="success" pulse="">Ready</tp-badge>
  ```

internal script
: This component does not read its initial content from an internal script.

external file
: This component does not load its initial content from an external file.

Javascript API
: ```js
  import "/components/badge/badge.js";

  const component = document.createElement("tp-badge");
  component.setAttribute("variant", "success");
  component.setAttribute("pulse", "");
  component.textContent = "Ready";
  document.body.append(component);
  ```
:::::

### Initial configuration

- To use an outlined button with accent-colored text, add the boolean `outlined` attribute.
- To use a fully rounded badge shape, add the boolean `pill` attribute.
- To make the badge pulse to attract attention, add the boolean `pulse` attribute.
- To change the control size, set `size` to a size preset such as `s` or `l`.
- To choose the color treatment, set `variant` to a supported variant such as `brand`.
- To use a specific API manifest for component help, set `data-tp-help-src` to the manifest URL.
- To resolve relative help links against a source document, set `data-tp-markdown-source` to the document URL.
- To control the text direction, set `dir` to `ltr`, `rtl` or `auto`.
- To identify the language of the component content, set `lang` to a language tag such as `fr`.

### Keyboard shortcuts

This component has no dedicated keyboard shortcuts.

### Authoring

Use `<tp-badge>` for short metadata, statuses, counters, or labels that should stay visually compact.

### Programming

#### From a programming language

Each program displays the **Basic usage** example for `tp-badge`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/badge/badge.js"></script>
  ```

import
: ```js
  import "/path/to/components/badge/badge.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/badge/badge.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/badge/examples/examples.html" }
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
