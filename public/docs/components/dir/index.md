<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="dir" library="components" size="1.25em"></tp-icon> Direction switcher

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-dir>` element switches the reading direction of the surrounding content.

<!-- tp-docgen:introduction:start -->
<tp-box>
  <tp-dir></tp-dir>
  <p>Use the direction button to switch this paragraph between left-to-right and right-to-left layout.</p>
</tp-box>
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-dir" src="/docs/components/dir/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::: tp-tabs
no content
: ```html
  <tp-dir></tp-dir>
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
  import "/components/dir/dir.js";

  const component = document.createElement("tp-dir");
  document.body.append(component);
  ```
:::

### Initial configuration

- To apply the selected setting to a particular element, set `anchor` to its CSS selector.
- To disable the direction trigger, add the boolean `disabled` attribute.
- To choose the reading direction, set `mode` to `ltr`, `rtl` or `auto`.
- To change the control size, set `size` to a size preset such as `s` or `l`.
- To choose the color treatment, set `variant` to a supported variant such as `brand`.
- To use a specific API manifest for component help, set `data-tp-help-src` to the manifest URL.
- To resolve relative help links against a source document, set `data-tp-markdown-source` to the document URL.
- To control the text direction, set `dir` to `ltr`, `rtl` or `auto`.
- To identify the language of the component content, set `lang` to a language tag such as `fr`.

### Keyboard shortcuts

This component has no dedicated keyboard shortcuts.

### Authoring

`<tp-dir>` displays a direction button and applies `dir="ltr"` or `dir="rtl"` to its target. In `auto` mode, it follows the document direction resolved from the root `<html>` `dir` and `lang` attributes. RTL detection supports language tags such as `ar` or `he`, and documentation region codes used as folders or flag codes, such as `ma`.

The controller behaves like an icon button. Use `variant`, `size`, and
`disabled` to configure the internal `<tp-icon-button>`:

```html
<tp-dir variant="brand" size="s"></tp-dir>
<tp-dir disabled></tp-dir>
```

Place the component inside the element whose reading direction should be controlled:

```html
<section>
  <tp-dir></tp-dir>
  <p>The reading direction of this section can be changed.</p>
</section>
```

Use `anchor` to target a specific element:

```html
<article id="direction-preview">
  <p>The selected direction is applied here.</p>
</article>
<tp-dir anchor="#direction-preview"></tp-dir>
```

### Programming

#### From a programming language

Each program displays the **Basic usage** example for `tp-dir`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/dir/dir.js"></script>
  ```

import
: ```js
  import "/path/to/components/dir/dir.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/dir/dir.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/dir/examples/examples.html" }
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
@tp-dependency tp-divider
@summary Visual separator for menus, dropdowns, toolbars, and layouts.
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
- [`<tp-divider>`](#/components/divider/index.md) : Visual separator for menus, dropdowns, toolbars, and layouts.
- [`<tp-dropdown>`](#/components/dropdown/index.md) : Dropdown menu component.
- [`<tp-icon>`](#/components/icon/index.md) : SVG icon component with inline, URL, and registry sources.
- [`<tp-icon-button>`](#/components/icon-button/index.md) : Accessible icon button component.

### External

<!--
@summary No external dependency.
-->
No external dependency
<!-- tp-docgen:dependencies:end -->
