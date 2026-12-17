<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="grid" library="components" size="1.25em"></tp-icon> Grid

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-grid>` element arranges content in a grid that adapts to the available width.

<!-- tp-docgen:introduction:start -->
<tp-grid min-width="12rem" gap="1rem">
  <tp-box>First column</tp-box>
  <tp-box>Second column</tp-box>
  <tp-box>Third column</tp-box>
</tp-grid>
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-grid" src="/docs/components/grid/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::::: tp-tabs
no content
: ```html
  <tp-grid></tp-grid>
  ```

value attribute
: This component does not use a `value` attribute for initial content.

internal HTML
: Place the content directly inside the **`<tp-grid>`** element.

  ```html
  <tp-grid min-width="12rem" gap="1rem">
    <tp-box>First column</tp-box>
    <tp-box>Second column</tp-box>
    <tp-box>Third column</tp-box>
  </tp-grid>
  ```

internal script
: This component does not read its initial content from an internal script.

external file
: This component does not load its initial content from an external file.

Javascript API
: ```js
  import "/components/grid/grid.js";
  import "/components/box/box.js";

  const component = document.createElement("tp-grid");
  component.setAttribute("min-width", "12rem");
  component.setAttribute("gap", "1rem");
  const box = document.createElement("tp-box");
  box.textContent = "First column";
  component.append(box);
  const box2 = document.createElement("tp-box");
  box2.textContent = "Second column";
  component.append(box2);
  const box3 = document.createElement("tp-box");
  box3.textContent = "Third column";
  component.append(box3);
  document.body.append(component);
  ```
:::::

### Initial configuration

- To adjust the spacing between items, set `gap` to a CSS length such as `1rem`.
- To control the minimum grid column width, set `min-width` to a CSS length.
- To use a specific API manifest for component help, set `data-tp-help-src` to the manifest URL.
- To resolve relative help links against a source document, set `data-tp-markdown-source` to the document URL.
- To control the text direction, set `dir` to `ltr`, `rtl` or `auto`.
- To identify the language of the component content, set `lang` to a language tag such as `fr`.

### Keyboard shortcuts

This component has no dedicated keyboard shortcuts.

### Authoring

Use `tp-grid` for a responsive collection of cards or panels with equal-width columns aligned across rows. It creates as many columns as fit, using `min-width` (default `250px`) as the minimum column width and distributing the remaining space equally. Columns can shrink below this minimum when the container itself is narrower. The default `gap` is `1rem`.

Unlike `tp-grid`, `tp-cluster` arranges items in a wrapping flex row: items normally keep their content-based widths, and each row is laid out independently. Use `tp-cluster` for buttons, tags or other differently sized items; use `tp-grid` when consistent columns matter.

```html
<tp-grid></tp-grid>
```

### Programming

#### From a programming language

Each program displays the **Basic usage** example for `tp-grid`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/grid/grid.js"></script>
  ```

import
: ```js
  import "/path/to/components/grid/grid.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/grid/grid.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/grid/examples/examples.html" }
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
