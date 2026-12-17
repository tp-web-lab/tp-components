<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="frame" library="components" size="1.25em"></tp-icon> Frame

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-frame>` element displays content in a fixed-aspect-ratio frame.

<!-- tp-docgen:introduction:start -->
<tp-frame aspect-ratio="16:9" style="max-width: 24rem;">
  <img src="/docs/medias/logos/logo-tp.svg" alt="tp-components logo">
</tp-frame>
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-frame" src="/docs/components/frame/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::::: tp-tabs
no content
: ```html
  <tp-frame></tp-frame>
  ```

value attribute
: This component does not use a `value` attribute for initial content.

internal HTML
: Place the image directly inside the **`<tp-frame>`** element.

  ```html
  <tp-frame aspect-ratio="16:9" style="max-width: 24rem;">
    <img src="/docs/medias/logos/logo-tp.svg" alt="tp-components logo">
  </tp-frame>
  ```

internal script
: This component does not read its initial content from an internal script.

external file
: This component does not load its initial content from an external file.

Javascript API
: ```js
  import "/components/frame/frame.js";

  const component = document.createElement("tp-frame");
  component.setAttribute("aspect-ratio", "16:9");
  component.setAttribute("style", "max-width: 24rem;");
  const img = document.createElement("img");
  img.setAttribute("src", "/docs/medias/logos/logo-tp.svg");
  img.setAttribute("alt", "tp-components logo");
  component.append(img);
  document.body.append(component);
  ```
:::::

### Initial configuration

- To choose the frame proportions, set `aspect-ratio` to a ratio such as `16:9`.
- To use a specific API manifest for component help, set `data-tp-help-src` to the manifest URL.
- To resolve relative help links against a source document, set `data-tp-markdown-source` to the document URL.
- To control the text direction, set `dir` to `ltr`, `rtl` or `auto`.
- To identify the language of the component content, set `lang` to a language tag such as `fr`.

### Keyboard shortcuts

This component has no dedicated keyboard shortcuts.

### Authoring

Set `aspect-ratio` with the `width:height` syntax. Direct image and video children fill the frame while preserving their proportions.

`tp-frame` is a layout container within the current document: it centers its children and clips overflow to maintain the chosen aspect ratio. Images and videos may be cropped to fill it. In contrast, `tp-iframe` embeds a separate HTML document, supplied through `src` or `srcdoc`, with its own browsing context. Choose `tp-frame` to control the proportions of existing content, and `tp-iframe` to embed another document.

```html
<tp-frame aspect-ratio="16:9" style="max-width: 30rem">
  <img src="https://images.unsplash.com/photo-1559209172-0ff8f6d49ff7?auto=format&fit=crop&w=800&q=80" alt="Landscape">
</tp-frame>
```

### Programming

#### From a programming language

Each program displays the **Basic usage** example for `tp-frame`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/frame/frame.js"></script>
  ```

import
: ```js
  import "/path/to/components/frame/frame.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/frame/frame.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/frame/examples/examples.html" }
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
