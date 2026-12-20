<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="icon" library="components" size="1.25em"></tp-icon> Icons

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-icon>` element displays icons and vector images.

<!-- tp-docgen:introduction:start -->
<tp-icon name="heart" size="3rem" aria-label="Heart"></tp-icon>
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-icon" src="/docs/components/icon/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::::: tp-tabs
no content
: ```html
  <tp-icon></tp-icon>
  ```

value attribute
: This component does not use a `value` attribute for initial content.

internal HTML
: Use an internal script for inline source. The next tab shows the accepted script type.

internal script
: Use a child script of type `tp/icon` or `tp/tp-icon` containing SVG.

external file
: ```html
  <tp-icon src="/docs/components/icon/examples/attributes-src-file1.svg"></tp-icon>
  ```

Javascript API
: ```js
  import "/components/icon/icon.js";

  const component = document.createElement("tp-icon");
  component.setAttribute("name", "heart");
  component.setAttribute("size", "3rem");
  component.setAttribute("aria-label", "Heart");
  document.body.append(component);
  ```
:::::

### Initial configuration

- To change the icon color, set `color` to a CSS color.
- To supply text when no icon can be resolved, set `fallback` to the fallback text.
- To supply a backup icon, set `fallback-icon` to its registered name.
- To mirror the icon horizontally, add the boolean `flip-h` attribute.
- To mirror the icon vertically, add the boolean `flip-v` attribute.
- To choose the icon library, set `library` to its registered name.
- To choose the icon to display, set `name` to its registered name.
- To rotate the icon, set `rotate` to an angle such as `45deg`.
- To scale the icon, set `scale` to a positive multiplier.
- To resize the icon, set `size` to a CSS length such as `24px`.
- To rotate the SVG continuously, add the boolean `spin` attribute.
- To load an SVG icon, set `src` to its URL.
- To use a specific API manifest for component help, set `data-tp-help-src` to the manifest URL.
- To resolve relative help links against a source document, set `data-tp-markdown-source` to the document URL.
- To control the text direction, set `dir` to `ltr`, `rtl` or `auto`.
- To identify the language of the component content, set `lang` to a language tag such as `fr`.

### Keyboard shortcuts

This component has no dedicated keyboard shortcuts.

### Authoring

Choose an icon with `name` and `library`, or load an SVG with `src`. Source priority is: `src`, inline SVG, `name`, `fallback-icon`, then `fallback` text.

```html
<tp-icon name="heart" size="3rem" aria-label="Heart"></tp-icon>
```

The built-in libraries include `tp`, `chess`, `components`, `flags`, `languages`, `letters`, `numbers` and `screens`. Named libraries load automatically when used; for example, `<tp-icon library="chess" name="chess-king"></tp-icon>`.

### Programming

#### From a programming language

Each program displays the **Basic usage** example for `tp-icon`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/icon/icon.js"></script>
  ```

import
: ```js
  import "/path/to/components/icon/icon.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/icon/icon.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/icon/examples/examples.html" }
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
