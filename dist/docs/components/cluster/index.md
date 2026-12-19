<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="cluster" library="components" size="1.25em"></tp-icon> Cluster

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-cluster>` element arranges content in rows that wrap to fit the available width.

<!-- tp-docgen:introduction:start -->
<tp-box>
      <tp-cluster justify="center" gap="0.5rem">
        <tp-button>Alpha</tp-button>
        <tp-button>Beta</tp-button>
        <tp-button>Gamma</tp-button>
      </tp-cluster>
    </tp-box>
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-cluster" src="/docs/components/cluster/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::::: tp-tabs
no content
: ```html
  <tp-cluster></tp-cluster>
  ```

value attribute
: This component does not use a `value` attribute for initial content.

internal HTML
: Place the content directly inside the **`<tp-cluster>`** element.

  ```html
  <tp-cluster justify="center" gap="0.5rem">
    <tp-button>Alpha</tp-button>
    <tp-button>Beta</tp-button>
    <tp-button>Gamma</tp-button>
  </tp-cluster>
  ```

internal script
: This component does not read its initial content from an internal script.

external file
: This component does not load its initial content from an external file.

Javascript API
: ```js
  import "/components/cluster/cluster.js";
  import "/components/button/button.js";

  const component = document.createElement("tp-cluster");
  component.setAttribute("justify", "center");
  component.setAttribute("gap", "0.5rem");
  const button = document.createElement("tp-button");
  button.textContent = "Alpha";
  component.append(button);
  const button2 = document.createElement("tp-button");
  button2.textContent = "Beta";
  component.append(button2);
  const button3 = document.createElement("tp-button");
  button3.textContent = "Gamma";
  component.append(button3);
  document.body.append(component);
  ```
:::::

### Initial configuration

- To align items on the cross axis, set `align` to a CSS `align-items` value.
- To adjust the spacing between items, set `gap` to a CSS length such as `1rem`.
- To align items on the main axis, set `justify` to a CSS `justify-content` value.
- To use a specific API manifest for component help, set `data-tp-help-src` to the manifest URL.
- To resolve relative help links against a source document, set `data-tp-markdown-source` to the document URL.
- To control the text direction, set `dir` to `ltr`, `rtl` or `auto`.
- To identify the language of the component content, set `lang` to a language tag such as `fr`.

### Keyboard shortcuts

This component has no dedicated keyboard shortcuts.

### Authoring

Place related controls or labels inside `<tp-cluster>`. The children stay in a row while space is available and wrap automatically when the container becomes narrower.

Unlike `tp-grid`, `tp-cluster` uses a wrapping flex row: items normally keep their content-based widths, and each row is laid out independently, without shared column alignment. Use `tp-cluster` for buttons, tags or other differently sized items. Use `tp-grid` for cards or panels that should occupy equal-width columns aligned across rows; its minimum column width determines how many columns fit in the available space.

```html
<tp-cluster justify="center" gap="0.5rem">
  <tp-button>Alpha</tp-button>
  <tp-button>Beta</tp-button>
  <tp-button>Gamma</tp-button>
</tp-cluster>
```

Use `justify` for the main-axis distribution, `align` for cross-axis alignment, and `gap` for the distance between children.

### Programming

#### From a programming language

Each program displays the **Basic usage** example for `tp-cluster`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/cluster/cluster.js"></script>
  ```

import
: ```js
  import "/path/to/components/cluster/cluster.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/cluster/cluster.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/cluster/examples/examples.html" }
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
