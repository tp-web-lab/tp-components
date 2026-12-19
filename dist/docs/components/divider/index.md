<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="divider" library="components" size="1.25em"></tp-icon> Divider

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-divider>` element provides a visual separator.

<!-- tp-docgen:introduction:start -->
<tp-box>
      <p>Primary content group.</p>
      <tp-divider></tp-divider>
      <p>Secondary content group.</p>
    </tp-box>
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-divider" src="/docs/components/divider/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::: tp-tabs
no content
: ```html
  <tp-divider></tp-divider>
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
  import "/components/divider/divider.js";

  const component = document.createElement("tp-divider");
  document.body.append(component);
  ```
:::

### Initial configuration

- To choose the layout direction, set `orientation` to `horizontal` or `vertical`.
- To use a specific API manifest for component help, set `data-tp-help-src` to the manifest URL.
- To resolve relative help links against a source document, set `data-tp-markdown-source` to the document URL.
- To control the text direction, set `dir` to `ltr`, `rtl` or `auto`.
- To identify the language of the component content, set `lang` to a language tag such as `fr`.

### Keyboard shortcuts

This component has no dedicated keyboard shortcuts.

### Authoring

<p>Below the divider.</p>
</tp-box>

`<tp-divider>` draws a horizontal or vertical line. It is useful in menus,
dropdowns, toolbars, and compact layouts where a real separator is preferable
to an empty list item or decorative text.

Use the default horizontal divider between blocks:

```html
<p>First group</p>
<tp-divider></tp-divider>
<p>Second group</p>
```

Use `orientation="vertical"` between inline controls:

```html
<tp-toolbar>
  <tp-icon-button name="copy" label="Copy"></tp-icon-button>
  <tp-divider orientation="vertical"></tp-divider>
  <tp-icon-button name="paste" label="Paste"></tp-icon-button>
</tp-toolbar>
```

The divider exposes CSS properties for its color, thickness, and margins.

### Programming

#### From a programming language

Each program displays the **Basic usage** example for `tp-divider`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/divider/divider.js"></script>
  ```

import
: ```js
  import "/path/to/components/divider/divider.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/divider/divider.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/divider/examples/examples.html" }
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
