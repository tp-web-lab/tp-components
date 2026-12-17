<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="button-group" library="components" size="1.25em"></tp-icon> Button group

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-button-group>` element groups related buttons with optional attached borders and vertical layout.

<!-- tp-docgen:introduction:start -->
``` raw html
<tp-box data-page-navigation="" data-allow-script="">
  <p>Use the grouped buttons to change the current page.</p>
  <tp-button-group attached="" aria-label="Page navigation">
    <tp-button data-previous="" disabled="">Previous</tp-button>
    <tp-button data-next="">Next</tp-button>
  </tp-button-group>
  <p data-page-status="" role="status">Page 1 of 5</p>
  <script src="/docs/components/button-group/examples/page-navigation.js"></script>
</tp-box>
```
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-button-group" src="/docs/components/button-group/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::::: tp-tabs
no content
: ```html
  <tp-button-group></tp-button-group>
  ```

value attribute
: This component does not use a `value` attribute for initial content.

internal HTML
: Place the content directly inside the **`<tp-button-group>`** element.

  ```html
  <tp-button-group aria-label="Component guides">
    <tp-button href="/#/components/button/index.md">Buttons</tp-button>
    <tp-button href="/#/components/menu/index.md">Menus</tp-button>
  </tp-button-group>
  ```

internal script
: This component does not read its initial content from an internal script.

external file
: This component does not load its initial content from an external file.

Javascript API
: ```js
  import "/components/button-group/button-group.js";
  import "/components/button/button.js";

  const component = document.createElement("tp-button-group");
  component.setAttribute("attached", "");
  component.setAttribute("aria-label", "Page navigation");
  const button = document.createElement("tp-button");
  button.setAttribute("data-previous", "");
  button.setAttribute("disabled", "");
  button.textContent = "Previous";
  component.append(button);
  const button2 = document.createElement("tp-button");
  button2.setAttribute("data-next", "");
  button2.textContent = "Next";
  component.append(button2);
  document.body.append(component);
  ```
:::::

### Initial configuration

- To join the buttons into one continuous group, add the boolean `attached` attribute.
- To choose the layout direction, set `orientation` to `horizontal` or `vertical`.
- To spread the buttons evenly across the available width, add the boolean `stretch` attribute.
- To use a specific API manifest for component help, set `data-tp-help-src` to the manifest URL.
- To resolve relative help links against a source document, set `data-tp-markdown-source` to the document URL.
- To control the text direction, set `dir` to `ltr`, `rtl` or `auto`.
- To identify the language of the component content, set `lang` to a language tag such as `fr`.

### Keyboard shortcuts

This component has no dedicated keyboard shortcuts.

### Authoring

Use `orientation="vertical"` for a column, `attached` to join adjacent controls, and `stretch` to fill the available width.

```html
<tp-button-group attached>
  <tp-button>Previous</tp-button>
  <tp-button variant="primary">Next</tp-button>
</tp-button-group>
```

### Programming

#### From a programming language

Each program displays the **Basic usage** example for `tp-button-group`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/button-group/button-group.js"></script>
  ```

import
: ```js
  import "/path/to/components/button-group/button-group.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/button-group/button-group.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/button-group/examples/examples.html" }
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
