<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="iframe" library="components" size="1.25em"></tp-icon> Iframe

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-iframe>` element embeds a web page or HTML content within the current page.

<!-- tp-docgen:introduction:start -->
<tp-iframe src="/docs/components/iframe/examples/welcome.html" title="A document inside an iframe" style="height: 12rem;"></tp-iframe>
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-iframe" src="/docs/components/iframe/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::::: tp-tabs
no content
: ```html
  <tp-iframe></tp-iframe>
  ```

value attribute
: This component does not use a `value` attribute for initial content.

internal HTML
: Use an internal script for inline source. The next tab shows the accepted script type.

internal script
: Use a child script of type `tp/iframe` or `tp/tp-iframe` containing HTML.

external file
: ```html
  <tp-iframe src="/docs/components/iframe/examples/welcome.html"></tp-iframe>
  ```

Javascript API
: ```js
  import "/components/iframe/iframe.js";

  const component = document.createElement("tp-iframe");
  component.setAttribute("src", "/docs/components/iframe/examples/welcome.html");
  component.setAttribute("title", "A document inside an iframe");
  component.setAttribute("style", "height: 12rem;");
  document.body.append(component);
  ```
:::::

### Initial configuration

- To hide the zoom and frame controls, set `controls` to `false`.
- To allow the embedded document to request fullscreen, add the boolean `fullscreen` attribute.
- To block pointer interaction with the embedded document, set `interaction` to `false`.
- To control when the frame loads, set `loading` to `lazy` or `eager`.
- To choose the referrer policy of the iframe, set `referrerpolicy` to a policy such as `no-referrer`.
- To restrict the iframe’s capabilities, set `sandbox` to the permitted space-separated sandbox tokens.
- To load an embedded document, set `src` to its URL.
- To provide the document as inline HTML, set `srcdoc` to the HTML source.
- To magnify the preview, set `zoom` to a scale factor such as `2` for 200%.
- To choose the available zoom levels, set `zoom-levels` to space-separated percentages.
- To use a specific API manifest for component help, set `data-tp-help-src` to the manifest URL.
- To resolve relative help links against a source document, set `data-tp-markdown-source` to the document URL.
- To control the text direction, set `dir` to `ltr`, `rtl` or `auto`.
- To identify the language of the component content, set `lang` to a language tag such as `fr`.

### Keyboard shortcuts

This component has no dedicated keyboard shortcuts.

### Authoring

Use `src` for a remote document or `srcdoc` for inline HTML. `interaction`, `sandbox`, `referrerpolicy`, and `fullscreen` control browser capabilities.

Unlike `tp-frame`, which sizes and clips children within the current document to a fixed aspect ratio, `tp-iframe` embeds a separate HTML document with its own browsing context. Choose `tp-iframe` for an embedded page or HTML document; choose `tp-frame` to control the proportions of existing content, such as an image or video. A fixed aspect ratio does not itself provide document isolation.

```html
<tp-iframe
  srcdoc="<h1>Hello</h1><p>This document is rendered inside tp-iframe.</p>"
  zoom="1"
  loading="lazy">
</tp-iframe>
```

### Programming

#### From a programming language

Each program displays the **Basic usage** example for `tp-iframe`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/iframe/iframe.js"></script>
  ```

import
: ```js
  import "/path/to/components/iframe/iframe.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/iframe/iframe.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/iframe/examples/examples.html" }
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
@credit tp-utilities https://www.npmjs.com/package/@tp/tp-utilities
@summary Shared parsers, games and rendering utilities.
-->

- [tp-utilities](https://www.npmjs.com/package/@tp/tp-utilities) : Shared parsers, games and rendering utilities.
<!-- tp-docgen:dependencies:end -->
