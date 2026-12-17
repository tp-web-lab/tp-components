<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="fullscreen" library="components" size="1.25em"></tp-icon> Fullscreen

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-fullscreen>` element switches content between fullscreen and its normal display.

<!-- tp-docgen:introduction:start -->
<tp-box>
      <tp-fullscreen></tp-fullscreen>
      <p>This box is the fullscreen target.</p>
      <p>Press Esc to exit fullscreen mode.</p>
    </tp-box>
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-fullscreen" src="/docs/components/fullscreen/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::: tp-tabs
no content
: ```html
  <tp-fullscreen></tp-fullscreen>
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
  import "/components/fullscreen/fullscreen.js";

  const component = document.createElement("tp-fullscreen");
  document.body.append(component);
  ```
:::

### Initial configuration

- To choose the element to display fullscreen, set `anchor` to its CSS selector.
- To disable the fullscreen trigger, add the boolean `disabled` attribute.
- To change the control size, set `size` to a size preset such as `s` or `l`.
- To choose the color treatment, set `variant` to a supported variant such as `brand`.
- To use a specific API manifest for component help, set `data-tp-help-src` to the manifest URL.
- To resolve relative help links against a source document, set `data-tp-markdown-source` to the document URL.
- To control the text direction, set `dir` to `ltr`, `rtl` or `auto`.
- To identify the language of the component content, set `lang` to a language tag such as `fr`.

### Keyboard shortcuts

This component has no dedicated keyboard shortcuts.

### Authoring

`<tp-fullscreen>` toggles fullscreen mode for an anchored element or, when `anchor` is omitted, for the component that contains it. It skips toolbar-like containers when resolving the containing component.

The controller behaves like an icon button. Use `variant`, `size`, and
`disabled` to configure the internal `<tp-icon-button>`:

```html
<tp-fullscreen variant="brand" size="s"></tp-fullscreen>
<tp-fullscreen disabled></tp-fullscreen>
```

Use `anchor` to target a specific element:

```html
<section id="preview">
  <p>This section can enter fullscreen mode.</p>
</section>

<tp-fullscreen anchor="#preview"></tp-fullscreen>
```

Place the button inside a component toolbar to control the containing component:

```html
<tp-box>
  <tp-toolbar>
    <tp-fullscreen></tp-fullscreen>
  </tp-toolbar>
  <p>The box is the fullscreen target.</p>
  <p>Press Esc to exit full-screen mode.</p>
</tp-box>
```

### Programming

#### From a programming language

Each program displays the **Basic usage** example for `tp-fullscreen`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/fullscreen/fullscreen.js"></script>
  ```

import
: ```js
  import "/path/to/components/fullscreen/fullscreen.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/fullscreen/fullscreen.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/fullscreen/examples/examples.html" }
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
@tp-dependency tp-icon-button
@summary Accessible icon button component.
-->

- [`<tp-base>`](#/components/base/index.md) : Shared base class for tp-* components.
- [`<tp-icon-button>`](#/components/icon-button/index.md) : Accessible icon button component.

### External

<!--
@summary No external dependency.
-->
No external dependency
<!-- tp-docgen:dependencies:end -->
