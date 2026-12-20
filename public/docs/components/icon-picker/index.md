<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="icon-picker" library="components" size="1.25em"></tp-icon> Icon picker

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-icon-picker>` element browses and selects icons from the available libraries.

<!-- tp-docgen:introduction:start -->
<tp-icon-picker></tp-icon-picker>
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-icon-picker" src="/docs/components/icon-picker/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::: tp-tabs
no content
: ```html
  <tp-icon-picker></tp-icon-picker>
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
  import "/components/icon-picker/icon-picker.js";

  const component = document.createElement("tp-icon-picker");
  document.body.append(component);
  ```
:::

### Initial configuration

- To show only the title, filters, and a compact 2em icon grid, add the boolean `compact` attribute.
- To choose the format copied to the clipboard, set `copy` to the desired output format.
- To start with a filtered catalogue, set `filter` to the search text.
- To filter icons by library, set `library` to the library name.
- To use a specific API manifest for component help, set `data-tp-help-src` to the manifest URL.
- To resolve relative help links against a source document, set `data-tp-markdown-source` to the document URL.
- To control the text direction, set `dir` to `ltr`, `rtl` or `auto`.
- To identify the language of the component content, set `lang` to a language tag such as `fr`.

### Keyboard shortcuts

This component has no dedicated keyboard shortcuts.

### Authoring

Use the integrated, labelled radio buttons or the `copy` attribute to choose what a click copies. Its supported values are `name` (default), `svg`, `tp-icon`, `tp-icon-button`, and `img`.

```html
<tp-icon-picker copy="name"></tp-icon-picker>
<tp-icon-picker copy="svg"></tp-icon-picker>
<tp-icon-picker copy="tp-icon"></tp-icon-picker>
<tp-icon-picker copy="tp-icon-button"></tp-icon-picker>
<tp-icon-picker copy="img"></tp-icon-picker>
<tp-icon-picker compact filter="text"></tp-icon-picker>
```

The field above the icon grid follows the focused, hovered, or selected icon and displays exactly what will be copied. The icons in the grid are never modified by the presentation controls. After a click, the **Selected icon** area updates one dedicated `<tp-icon id="…">` component together with its name and library; only that component receives the configured attributes. The generated `<tp-icon>` and `<tp-icon-button>` markup includes `library` for icons that belong to an external library. For `<tp-icon-button>`, `color`, `scale`, `rotate`, `flip-h`, `flip-v`, and `spin` are forwarded to its internal `<tp-icon>`; its own `size` keeps controlling the button size preset. The generated `<img>` uses the SVG file path and an alternative text in the form `name from library`; internal icons without a standalone file use a self-contained data URL.

The **Icon attributes** controls configure `size`, `color`, `scale`, `rotate`, `flip-h`, `flip-v`, and `spin`. Their initial values are `1em`, `currentColor`, `1`, and `0deg`; checkboxes are initially unchecked. `color` accepts any valid CSS color, for example `red`, `#336699`, `rgb(51 102 153)`, or `var(--tp-brand-text-colorful)`. `scale` increases the vector render size rather than enlarging a rasterized CSS layer, so large values remain sharp. When `spin` is enabled, the icon rotates continuously around its centre and `rotate` is ignored. These options update the selected `<tp-icon>` and are included when the selected format is `tp-icon`. The selected-icon area adapts its height to the configured icon size and scale.

For example, the generated code can be:

```html
<tp-icon name="check" size="3em" color="tomato" scale="1.5" rotate="45deg" flip-h spin></tp-icon>
```

### Programming

#### From a programming language

Each program displays the **Basic usage** example for `tp-icon-picker`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/icon-picker/icon-picker.js"></script>
  ```

import
: ```js
  import "/path/to/components/icon-picker/icon-picker.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/icon-picker/icon-picker.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/icon-picker/examples/examples.html" }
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
@tp-dependency tp-icon
@summary SVG icon component with inline, URL, and registry sources.
-->
<!--
@tp-dependency tp-radio-list
@summary Transforms a list into a group of radio buttons.
-->

- [`<tp-base>`](#/components/base/index.md) : Shared base class for tp-* components.
- [`<tp-icon>`](#/components/icon/index.md) : SVG icon component with inline, URL, and registry sources.
- [`<tp-radio-list>`](#/components/radio-list/index.md) : Transforms a list into a group of radio buttons.

### External

<!--
@credit tp-utilities https://www.npmjs.com/package/@tp/tp-utilities
@summary Shared parsers, games and rendering utilities.
-->

- [tp-utilities](https://www.npmjs.com/package/@tp/tp-utilities) : Shared parsers, games and rendering utilities.
<!-- tp-docgen:dependencies:end -->
