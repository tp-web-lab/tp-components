<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="theme" library="components" size="1.25em"></tp-icon> Theme

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-theme>` element switches the visual theme of the surrounding content.

<!-- tp-docgen:introduction:start -->
<section>
      <tp-theme></tp-theme>
      <p>The selected theme is scoped to this section.</p>
      <code>Inline code follows the selected theme.</code>
    </section>
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-theme" src="/docs/components/theme/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::: tp-tabs
no content
: ```html
  <tp-theme></tp-theme>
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
  import "/components/theme/theme.js";

  const component = document.createElement("tp-theme");
  document.body.append(component);
  ```
:::

### Initial configuration

- To apply the selected setting to a particular element, set `anchor` to its CSS selector.
- To disable the theme trigger, add the boolean `disabled` attribute.
- To choose the theme, set `mode` to `light`, `dark` or `auto`.
- To change the control size, set `size` to a size preset such as `s` or `l`.
- To anchor the overlay to an element, set `ui-anchor` to its CSS selector.
- To choose the color treatment, set `variant` to a supported variant such as `brand`.
- To use a specific API manifest for component help, set `data-tp-help-src` to the manifest URL.
- To resolve relative help links against a source document, set `data-tp-markdown-source` to the document URL.
- To control the text direction, set `dir` to `ltr`, `rtl` or `auto`.
- To identify the language of the component content, set `lang` to a language tag such as `fr`.

### Keyboard shortcuts

This component has no dedicated keyboard shortcuts.

### Authoring

`<tp-theme>` displays a theme button and applies either `tp-light` or `tp-dark` to its target. In `auto` mode, it follows the system color scheme.

The controller behaves like an icon button. Use `variant`, `size`, and
`disabled` to configure the internal `<tp-icon-button>`:

```html
<tp-theme variant="brand" size="s"></tp-theme>
<tp-theme disabled></tp-theme>
```

Place the component inside the element whose theme should be controlled:

```html
<section>
  <tp-theme></tp-theme>
  <p>This section follows the selected theme.</p>
</section>
```

Use `anchor` to target a specific element:

```html
<article id="preview">
  <p>The selected theme is applied here.</p>
</article>

<tp-theme anchor="#preview"></tp-theme>
```

Use `ui-anchor` when only the dropdown should be positioned elsewhere. The
selected theme is still applied to the `anchor` target when it is provided:

```html
<section>
  <span id="theme-position">Theme menu position</span>
  <tp-callout id="theme-preview">
    The selected theme is applied to this callout.
  </tp-callout>
</section>
<tp-theme ui-anchor="#theme-position" anchor="#theme-preview" style="float: right;"></tp-theme>
```

In this example, `anchor="#theme-preview"` makes the callout receive the
selected theme. `ui-anchor="#theme-position"` positions the dropdown next to
the label. The `style` attribute only moves the theme button itself in the
page layout.

### Programming

#### From a programming language

Each program displays the **Basic usage** example for `tp-theme`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/theme/theme.js"></script>
  ```

import
: ```js
  import "/path/to/components/theme/theme.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/theme/theme.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/theme/examples/examples.html" }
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
