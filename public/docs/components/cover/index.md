<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="cover" library="components" size="1.25em"></tp-icon> Cover

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-cover>` element creates a vertical cover layout with an optional centered heading element.

<!-- tp-docgen:introduction:start -->
<tp-cover min-height="16rem" heading="h2">
  <p>A short introduction</p>
  <h2>A heading centered in the cover</h2>
  <p>Supporting information stays below.</p>
</tp-cover>
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-cover" src="/docs/components/cover/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::::: tp-tabs
no content
: ```html
  <tp-cover></tp-cover>
  ```

value attribute
: This component does not use a `value` attribute for initial content.

internal HTML
: Place the content directly inside the **`<tp-cover>`** element.

  ```html
  <tp-cover min-height="16rem" heading="h2">
    <p>A short introduction</p>
    <h2>A heading centered in the cover</h2>
    <p>Supporting information stays below.</p>
  </tp-cover>
  ```

internal script
: This component does not read its initial content from an internal script.

external file
: This component does not load its initial content from an external file.

Javascript API
: ```js
  import "/components/cover/cover.js";

  const component = document.createElement("tp-cover");
  component.setAttribute("min-height", "16rem");
  component.setAttribute("heading", "h2");
  const p = document.createElement("p");
  p.textContent = "A short introduction";
  component.append(p);
  const h2 = document.createElement("h2");
  h2.textContent = "A heading centered in the cover";
  component.append(h2);
  const p2 = document.createElement("p");
  p2.textContent = "Supporting information stays below.";
  component.append(p2);
  document.body.append(component);
  ```
:::::

### Initial configuration

- To adjust the spacing between items, set `gap` to a CSS length such as `1rem`.
- To center a particular child vertically, set `heading` to a CSS selector matching the child.
- To set the minimum cover height, set `min-height` to a CSS length.
- To adjust the inner spacing, set `padding` to a CSS length.
- To use a specific API manifest for component help, set `data-tp-help-src` to the manifest URL.
- To resolve relative help links against a source document, set `data-tp-markdown-source` to the document URL.
- To control the text direction, set `dir` to `ltr`, `rtl` or `auto`.
- To identify the language of the component content, set `lang` to a language tag such as `fr`.

### Keyboard shortcuts

This component has no dedicated keyboard shortcuts.

### Authoring

Use `<tp-cover>` as shown below.

```html
<tp-cover></tp-cover>
```

### Programming

#### From a programming language

Each program displays the **Basic usage** example for `tp-cover`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/cover/cover.js"></script>
  ```

import
: ```js
  import "/path/to/components/cover/cover.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/cover/cover.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/cover/examples/examples.html" }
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
