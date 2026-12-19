<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="clock" library="components" size="1.25em"></tp-icon> Clock

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-clock>` element displays the current time as a digital or analog clock.

<!-- tp-docgen:introduction:start -->
<tp-clock></tp-clock>
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-clock" src="/docs/components/clock/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::: tp-tabs
no content
: ```html
  <tp-clock></tp-clock>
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
  import "/components/clock/clock.js";

  const component = document.createElement("tp-clock");
  document.body.append(component);
  ```
:::

### Initial configuration

- To resize the display and its icons, set `size` to a CSS font size such as `1.5rem`.
- To choose the clock face, set `type` to `digital` or `analogic`. Both modes expose the current time as text to assistive technology. Choose the digital display for compact layouts.
- To use a specific API manifest for component help, set `data-tp-help-src` to the manifest URL.
- To resolve relative help links against a source document, set `data-tp-markdown-source` to the document URL.
- To control the text direction, set `dir` to `ltr`, `rtl` or `auto`.
- To identify the language of the component content, set `lang` to a language tag such as `fr`.

### Keyboard shortcuts

This component has no dedicated keyboard shortcuts.

### Authoring

Use `<tp-clock>` as shown below.

```html
<tp-clock></tp-clock>
```

### Programming

#### From a programming language

Each program displays the **Basic usage** example for `tp-clock`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/clock/clock.js"></script>
  ```

import
: ```js
  import "/path/to/components/clock/clock.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/clock/clock.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/clock/examples/examples.html" }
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
@tp-dependency tp-tooltip
@summary Tooltip component.
-->

- [`<tp-base>`](#/components/base/index.md) : Shared base class for tp-* components.
- [`<tp-tooltip>`](#/components/tooltip/index.md) : Tooltip component.

### External

<!--
@summary No external dependency.
-->
No external dependency
<!-- tp-docgen:dependencies:end -->
