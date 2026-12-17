<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="inline" library="components" size="1.25em"></tp-icon> Inline

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-inline>` element arranges content side by side in a single row.

<!-- tp-docgen:introduction:start -->
<tp-inline gap="1rem" align="center">
    <tp-button>Previous</tp-button><span>Page 2 of 5</span><tp-button>Next</tp-button>
  </tp-inline>
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-inline" src="/docs/components/inline/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::::: tp-tabs
no content
: ```html
  <tp-inline></tp-inline>
  ```

value attribute
: This component does not use a `value` attribute for initial content.

internal HTML
: Place the content directly inside the **`<tp-inline>`** element.

  ```html
  <tp-inline gap="1rem" align="center">
      <tp-button>Previous</tp-button><span>Page 2 of 5</span><tp-button>Next</tp-button>
    </tp-inline>
  ```

internal script
: This component does not read its initial content from an internal script.

external file
: This component does not load its initial content from an external file.

Javascript API
: ```js
  import "/components/inline/inline.js";
  import "/components/button/button.js";

  const component = document.createElement("tp-inline");
  component.setAttribute("gap", "1rem");
  component.setAttribute("align", "center");
  const button = document.createElement("tp-button");
  button.textContent = "Previous";
  component.append(button);
  const span = document.createElement("span");
  span.textContent = "Page 2 of 5";
  component.append(span);
  const button2 = document.createElement("tp-button");
  button2.textContent = "Next";
  component.append(button2);
  document.body.append(component);
  ```
:::::

### Initial configuration

- To align items on the cross axis, set `align` to a CSS `align-items` value.
- To adjust the spacing between items, set `gap` to a CSS length such as `1rem`.
- To align items on the main axis, set `justify` to a CSS `justify-content` value.
- To allow children to stretch, add the boolean `stretch` attribute.
- To use a specific API manifest for component help, set `data-tp-help-src` to the manifest URL.
- To resolve relative help links against a source document, set `data-tp-markdown-source` to the document URL.
- To control the text direction, set `dir` to `ltr`, `rtl` or `auto`.
- To identify the language of the component content, set `lang` to a language tag such as `fr`.

### Keyboard shortcuts

This component has no dedicated keyboard shortcuts.

### Authoring

Use `gap`, `justify`, and `align` with CSS values. Add `stretch` when every direct child should share the available width.

```html
<tp-inline gap="1rem" align="center">
  <tp-button>Previous</tp-button><span>Page 2 of 5</span><tp-button>Next</tp-button>
</tp-inline>
```

### Programming

#### From a programming language

Each program displays the **Basic usage** example for `tp-inline`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/inline/inline.js"></script>
  ```

import
: ```js
  import "/path/to/components/inline/inline.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/inline/inline.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/inline/examples/examples.html" }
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
