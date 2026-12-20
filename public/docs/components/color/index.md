<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="color" library="components" size="1.25em"></tp-icon> Color

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-color>` element changes the color scheme of the surrounding content.

<!-- tp-docgen:introduction:start -->
<p>Before the <code>tp-box</code>.</p>
<tp-box>
  <tp-color></tp-color>
  <p>The selected brand color is scoped to this <code>tp-box</code>.</p>
  <code>Inline code uses the selected brand colour.</code>
</tp-box>
<p>After the <code>tp-box</code>.</p>
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-color" src="/docs/components/color/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::: tp-tabs
no content
: ```html
  <tp-color></tp-color>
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
  import "/components/color/color.js";

  const component = document.createElement("tp-color");
  document.body.append(component);
  ```
:::

### Initial configuration

- To apply the selected setting to a particular element, set `anchor` to its CSS selector.
- To disable the color trigger, add the boolean `disabled` attribute.
- To choose a color preset, set `preset` to a class name such as `tp-red`.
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

`<tp-color>` displays a palette button and applies one of the built-in brand color classes to its target. By default, the target is the containing element. When `anchor` points to an element, that element is used instead.

The controller behaves like an icon button. Use `variant`, `size`, and
`disabled` to configure the internal `<tp-icon-button>`:

```html
<tp-color variant="brand" size="s"></tp-color>
<tp-color disabled></tp-color>
```

Place the component inside the element whose brand color should be controlled:

```html
<section>
  <tp-color></tp-color>
  <p>This section receives the selected brand color.</p>
</section>
```

Use `anchor` for an explicit target:

```html
<article id="preview">
  <p>The selected preset is applied here.</p>
</article>
<tp-color anchor="#preview"></tp-color>
```

Use `ui-anchor` when only the dropdown should be positioned elsewhere. The
selected preset is still applied to the `anchor` target when it is provided:

```html
<section>
  <span id="palette-position">Palette position</span>
  <tp-callout variant="brand" id="callout">
    The callout receives the selected preset.
  </tp-callout>
</section>
<tp-color ui-anchor="#palette-position" anchor="#callout" style="float: right;"></tp-color>
```

In this example, `anchor="#callout"` makes the callout receive the selected
brand preset. `ui-anchor="#palette-position"` positions the dropdown next to
the label. The `style` attribute only moves the palette button itself in the
page layout.

### Programming

#### From a programming language

Each program displays the **Basic usage** example for `tp-color`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/color/color.js"></script>
  ```

import
: ```js
  import "/path/to/components/color/color.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/color/color.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/color/examples/examples.html" }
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
@credit tp-utilities https://www.npmjs.com/package/@tp/tp-utilities
@summary Shared parsers, games and rendering utilities.
-->

- [tp-utilities](https://www.npmjs.com/package/@tp/tp-utilities) : Shared parsers, games and rendering utilities.
<!-- tp-docgen:dependencies:end -->
