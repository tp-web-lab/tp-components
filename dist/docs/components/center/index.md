<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="center" library="components" size="1.25em"></tp-icon> Center

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-center>` element centers content within a page or container.

<!-- tp-docgen:introduction:start -->
<tp-center intrinsic="">
      <tp-box>Centered content</tp-box>
    </tp-center>
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-center" src="/docs/components/center/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::::: tp-tabs
no content
: ```html
  <tp-center></tp-center>
  ```

value attribute
: This component does not use a `value` attribute for initial content.

internal HTML
: Place the content directly inside the **`<tp-center>`** element.

  ```html
  <tp-center intrinsic="">
        <tp-box>Centered content</tp-box>
      </tp-center>
  ```

internal script
: This component does not read its initial content from an internal script.

external file
: This component does not load its initial content from an external file.

Javascript API
: ```js
  import "/components/center/center.js";
  import "/components/box/box.js";

  const component = document.createElement("tp-center");
  component.setAttribute("intrinsic", "");
  const box = document.createElement("tp-box");
  box.textContent = "Centered content";
  component.append(box);
  document.body.append(component);
  ```
:::::

### Initial configuration

- To center the inline text, add the boolean `center-text` attribute.
- To size children intrinsically by centering them in a column flex layout, add the boolean `intrinsic` attribute.
- To limit the centered container’s width, set `max-inline-size` to a CSS length.
- To adjust the inner spacing, set `padding-inline` to a CSS length.
- To use a specific API manifest for component help, set `data-tp-help-src` to the manifest URL.
- To resolve relative help links against a source document, set `data-tp-markdown-source` to the document URL.
- To control the text direction, set `dir` to `ltr`, `rtl` or `auto`.
- To identify the language of the component content, set `lang` to a language tag such as `fr`.

### Keyboard shortcuts

This component has no dedicated keyboard shortcuts.

### Authoring

Wrap intrinsically sized content in `<tp-center intrinsic>` to center it within the available inline space.

```html
<tp-center intrinsic>
  <tp-box>Centered content</tp-box>
</tp-center>
```

Use `max-inline-size` to constrain and center a wider region. Use `center-text` to center inline text inside that region.

### Programming

#### From a programming language

Each program displays the **Basic usage** example for `tp-center`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/center/center.js"></script>
  ```

import
: ```js
  import "/path/to/components/center/center.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/center/center.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/center/examples/examples.html" }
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
