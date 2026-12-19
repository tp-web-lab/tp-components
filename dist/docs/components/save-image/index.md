<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="save-image" library="components" size="1.25em"></tp-icon> Save image

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-save-image>` element saves an anchored image in several formats.

<!-- tp-docgen:introduction:start -->
<tp-box>
  <p>Save this heart icon as an SVG, PNG or WebP image.</p>
  <tp-icon id="intro-save-diagram" name="heart" size="5rem" aria-label="Heart"></tp-icon>
  <tp-save-image anchor="#intro-save-diagram" filename="heart"></tp-save-image>
</tp-box>
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-save-image" src="/docs/components/save-image/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::::: tp-tabs
no content
: ```html
  <tp-save-image></tp-save-image>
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
  import "/components/icon/icon.js";
  import "/components/save-image/save-image.js";

  const icon = document.createElement("tp-icon");
  icon.setAttribute("id", "heart");
  icon.setAttribute("name", "heart");
  const component = document.createElement("tp-save-image");
  component.setAttribute("anchor", "#heart");
  component.setAttribute("filename", "heart");
  document.body.append(icon, component);
  ```
:::::

### Initial configuration

- To choose the image or component to export, set `anchor` to its CSS selector.
- To disable the trigger, add the boolean `disabled` attribute.
- To suggest a download filename, set `filename` to the base name without a file extension.
- To choose the icon to display, set `name` to its registered name.
- To change the control size, set `size` to a size preset such as `s` or `l`.
- To choose the color treatment, set `variant` to a supported variant such as `brand`.
- To use a specific API manifest for component help, set `data-tp-help-src` to the manifest URL.
- To resolve relative help links against a source document, set `data-tp-markdown-source` to the document URL.
- To control the text direction, set `dir` to `ltr`, `rtl` or `auto`.
- To identify the language of the component content, set `lang` to a language tag such as `fr`.

### Keyboard shortcuts

<kbd>Mod</kbd> means <kbd>Ctrl</kbd> on Windows and Linux, or <kbd>Cmd</kbd> on macOS.

- To save the image in the focused format, press <kbd>Enter</kbd>/<kbd>Space</kbd>.

### Authoring

`anchor` can reference an SVG, canvas, image, an element containing one of these images, or a component exposing an `exportSvg(): string` method. Use `name`, `variant`, `size`, and `disabled` to configure the internal icon button.

The component emits `tp-save-image-save` after preparing a download and `tp-save-image-error` when conversion fails.

### Programming

#### From a programming language

Each program displays the **Basic usage** example for `tp-save-image`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/save-image/save-image.js"></script>
  ```

import
: ```js
  import "/path/to/components/save-image/save-image.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/save-image/save-image.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/save-image/examples/examples.html" }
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
@tp-dependency tp-dropdown
@summary Dropdown menu component.
-->
<!--
@tp-dependency tp-icon
@summary SVG icon component with inline, URL, and registry sources.
-->
<!--
@tp-dependency tp-icon-button
@summary Accessible icon button component.
-->

- [`<tp-base>`](#/components/base/index.md) : Shared base class for tp-* components.
- [`<tp-dropdown>`](#/components/dropdown/index.md) : Dropdown menu component.
- [`<tp-icon>`](#/components/icon/index.md) : SVG icon component with inline, URL, and registry sources.
- [`<tp-icon-button>`](#/components/icon-button/index.md) : Accessible icon button component.

### External

<!--
@summary No external dependency.
-->
No external dependency
<!-- tp-docgen:dependencies:end -->
