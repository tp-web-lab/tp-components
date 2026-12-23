<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="screen" library="components" size="1.25em"></tp-icon> Screen

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-screen>` element previews and applies absolute device sizes or relative aspect ratios to the page.

<!-- tp-docgen:introduction:start -->
<tp-screen src="/docs/components/screen/examples/responsive.html"></tp-screen>
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-screen" src="/docs/components/screen/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::::: tp-tabs
no content
: ```html
  <tp-screen></tp-screen>
  ```

value attribute
: This component does not use a `value` attribute for initial content.

internal HTML
: Use an internal script for inline source. The next tab shows the accepted script type.

internal script
: Use a child script of type `tp/screen` or `tp/tp-screen` containing the HTML document to preview.

external file
: ```html
  <tp-screen src="/docs/components/screen/examples/responsive.html"></tp-screen>
  ```

Javascript API
: ```js
  import "/components/screen/screen.js";

  const component = document.createElement("tp-screen");
  component.setAttribute("src", "/docs/components/screen/examples/responsive.html");
  document.body.append(component);
  ```
:::::

### Initial configuration

- To choose a preview device, set `device` to a supported device preset.
- To disable and close the preview, add the boolean `disabled` attribute.
- To change the control size, set `size` to a size preset such as `s` or `l`.
- To load a page in the preview, set `src` to its URL.
- To provide the document as inline HTML, set `srcdoc` to the HTML source.
- To choose the color treatment, set `variant` to a supported variant such as `brand`.
- To use a specific API manifest for component help, set `data-tp-help-src` to the manifest URL.
- To resolve relative help links against a source document, set `data-tp-markdown-source` to the document URL.
- To control the text direction, set `dir` to `ltr`, `rtl` or `auto`.
- To identify the language of the component content, set `lang` to a language tag such as `fr`.

### Keyboard shortcuts

<kbd>Mod</kbd> means <kbd>Ctrl</kbd> on Windows and Linux, or <kbd>Cmd</kbd> on macOS.

- To cancel the chooser, or restore the original window from an applied view, press <kbd>Escape</kbd>.
- To move between device options, press <kbd>ArrowLeft</kbd>/<kbd>ArrowRight</kbd> in the chooser.

### Authoring

#### Configuration

Use `srcdoc` to preview a complete HTML document supplied as a string. It inherits the enclosing brand color and theme. When both are set, `src` selects the external page.

#### Configuration

| Format | Viewport |
| --- | --- |
| Phone portrait | 390 × 844 CSS px |
| Phone landscape | 844 × 390 CSS px |
| Tablet portrait | 768 × 1024 CSS px |
| Tablet landscape | 1024 × 768 CSS px |
| Laptop | 1366 × 768 CSS px |
| Desktop | 1920 × 1080 CSS px |
| default | Current window proportions; restores the original window on OK |
| 16:9, 3:2, 4:3 | Landscape ratios fitted to the available area |
| 1:1 | Square fitted to the available area |
| 3:4, 2:3, 9:16 | Portrait ratios fitted to the available area |

Absolute presets preserve their CSS pixel dimensions and scale down visually if needed. Relative presets resize with the available area. Media queries and viewport units respond to the actual iframe size. This is viewport sizing, not hardware emulation: browser engine, touch input, device pixel ratio and user agent remain unchanged. A remote page can refuse embedding. Use a served page URL rather than an inline `srcdoc` document for current-page preview.

### Programming

#### From a programming language

Each program displays the **Basic usage** example for `tp-screen`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/screen/screen.js"></script>
  ```

import
: ```js
  import "/path/to/components/screen/screen.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/screen/screen.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/screen/examples/examples.html" }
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
@tp-dependency tp-button
@summary Button component that supports native button and link rendering.
-->
<!--
@tp-dependency tp-icon-button
@summary Accessible icon button component.
-->
<!--
@tp-dependency tp-iframe
@summary Controlled iframe component.
-->
<!--
@tp-dependency tp-menu
@summary Accessible menu component.
-->
<!--
@tp-dependency tp-modal
@summary Modal overlay component.
-->
<!--
@tp-dependency tp-toolbar
@summary Sticky toolbar with start / center / end sections,
-->

- [`<tp-base>`](#/components/base/index.md) : Shared base class for tp-* components.
- [`<tp-button>`](#/components/button/index.md) : Button component that supports native button and link rendering.
- [`<tp-icon-button>`](#/components/icon-button/index.md) : Accessible icon button component.
- [`<tp-iframe>`](#/components/iframe/index.md) : Controlled iframe component.
- [`<tp-menu>`](#/components/menu/index.md) : Accessible menu component.
- [`<tp-modal>`](#/components/modal/index.md) : Modal overlay component.
- [`<tp-toolbar>`](#/components/toolbar/index.md) : Sticky toolbar with start / center / end sections,

### External

<!--
@credit tp-utilities https://www.npmjs.com/package/@tp/tp-utilities
@summary Shared parsers, games and rendering utilities.
-->

- [tp-utilities](https://www.npmjs.com/package/@tp/tp-utilities) : Shared parsers, games and rendering utilities.
<!-- tp-docgen:dependencies:end -->
