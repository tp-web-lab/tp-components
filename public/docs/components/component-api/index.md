<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="component-api" library="components" size="1.25em"></tp-icon> Component API

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-component-api>` element displays the generated TypeDoc page for a component.

<!-- tp-docgen:introduction:start -->
<tp-component-api tag="tp-button"></tp-component-api>
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-component-api" src="/docs/components/component-api/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::: tp-tabs
no content
: ```html
  <tp-component-api></tp-component-api>
  ```

  Set `tag` to select a component to inspect.

  ```html
  <tp-component-api tag="tp-button"></tp-component-api>
  ```

value attribute
: This component does not use a `value` attribute for initial content.

internal HTML
: The reference comes from the component manifest. Select a component with `tag`.

internal script
: This component reads its reference from the manifest.

external file
: Set `api-src` to the URL of a custom JSON manifest.

Javascript API
: ```js
  import "/components/component-api/component-api.js";

  const component = document.createElement("tp-component-api");
  component.setAttribute("tag", "tp-button");
  document.body.append(component);
  ```
:::

### Initial configuration

- To select the component, set `tag` to the custom element name.
- To override the default manifest, set `api-src` to its URL.
- To use a specific API manifest for component help, set `data-tp-help-src` to the manifest URL.
- To resolve relative help links against a source document, set `data-tp-markdown-source` to the document URL.
- To control the text direction, set `dir` to `ltr`, `rtl` or `auto`.
- To identify the language of the component content, set `lang` to a language tag such as `fr`.

### Keyboard shortcuts

This component has no dedicated keyboard shortcuts.

### Authoring

The panel looks up the class in `api/component-pages.json`. To use a separate TypeDoc site, set `<meta name="tp-components-api-root" content="/api/">` in the document head and adjust the path to your deployment.

### Programming

#### From a programming language

Each program displays the **Basic usage** example for `tp-component-api`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/component-api/component-api.js"></script>
  ```

import
: ```js
  import "/path/to/components/component-api/component-api.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/component-api/component-api.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/component-api/examples/examples.html" }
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
