<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="toolbar" library="components" size="1.25em"></tp-icon> Toolbar

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-toolbar>` element provides a sticky, zoned toolbar for tp-* components.

<!-- tp-docgen:introduction:start -->
<tp-box padding="0">
<tp-toolbar>
  <tp-icon section="start" name="home" aria-label="Home"></tp-icon>
  <tp-icon section="start" name="menu" aria-label="Menu"></tp-icon>
  <span section="center">Document</span>
  <tp-icon section="end" name="github" aria-label="GitHub"></tp-icon>
  <tp-icon section="end" name="settings" aria-label="Settings"></tp-icon>
  <tp-icon section="end" name="help" aria-label="Help"></tp-icon>
</tp-toolbar>
  <tp-box border-width="0" style="min-block-size: 5rem; display: grid; place-items: center">Document area</tp-box>
</tp-box>
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-toolbar" src="/docs/components/toolbar/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::::: tp-tabs
no content
: ```html
  <tp-toolbar></tp-toolbar>
  ```

value attribute
: This component does not use a `value` attribute for initial content.

internal HTML
: Place the content directly inside the **`<tp-toolbar>`** element.

  ```html
  <tp-toolbar>
    <tp-icon section="start" name="home" aria-label="Home"></tp-icon>
    <tp-icon section="start" name="menu" aria-label="Menu"></tp-icon>
    <span section="center">Document</span>
    <tp-icon section="end" name="github" aria-label="GitHub"></tp-icon>
    <tp-icon section="end" name="settings" aria-label="Settings"></tp-icon>
    <tp-icon section="end" name="help" aria-label="Help"></tp-icon>
  </tp-toolbar>
  ```

internal script
: This component does not read its initial content from an internal script.

external file
: This component does not load its initial content from an external file.

Javascript API
: ```js
  import "/components/toolbar/toolbar.js";
  import "/components/icon/icon.js";

  const component = document.createElement("tp-toolbar");
  const icon = document.createElement("tp-icon");
  icon.setAttribute("section", "start");
  icon.setAttribute("name", "home");
  icon.setAttribute("aria-label", "Home");
  component.append(icon);
  const icon2 = document.createElement("tp-icon");
  icon2.setAttribute("section", "start");
  icon2.setAttribute("name", "menu");
  icon2.setAttribute("aria-label", "Menu");
  component.append(icon2);
  const span = document.createElement("span");
  span.setAttribute("section", "center");
  span.textContent = "Document";
  component.append(span);
  const icon3 = document.createElement("tp-icon");
  icon3.setAttribute("section", "end");
  icon3.setAttribute("name", "github");
  icon3.setAttribute("aria-label", "GitHub");
  component.append(icon3);
  const icon4 = document.createElement("tp-icon");
  icon4.setAttribute("section", "end");
  icon4.setAttribute("name", "settings");
  icon4.setAttribute("aria-label", "Settings");
  component.append(icon4);
  const icon5 = document.createElement("tp-icon");
  icon5.setAttribute("section", "end");
  icon5.setAttribute("name", "help");
  icon5.setAttribute("aria-label", "Help");
  component.append(icon5);
  document.body.append(component);
  ```
:::::

### Initial configuration

- To choose the layout direction, set `orientation` to `horizontal` or `vertical`.
- To position the tab bar, set `placement` to `top`, `bottom`, `start` or `end`.
- To use a specific API manifest for component help, set `data-tp-help-src` to the manifest URL.
- To resolve relative help links against a source document, set `data-tp-markdown-source` to the document URL.
- To control the text direction, set `dir` to `ltr`, `rtl` or `auto`.
- To identify the language of the component content, set `lang` to a language tag such as `fr`.

### Keyboard shortcuts

This component has no dedicated keyboard shortcuts.

### Authoring

Assign children with `section="start"`, `section="center"`, or `section="end"`. Use `orientation` and `placement` to control the toolbar edge.

Use `top` or `bottom` with a horizontal toolbar, and `start` or `end` with a vertical toolbar. `placement` sets the sticky edge; the parent layout must place the toolbar on that side of the content. The Attributes example supplies this layout with a grid.

```html
<tp-toolbar style="inline-size: auto; min-inline-size: 0">
  <tp-icon section="start" name="home" aria-label="Home"></tp-icon>
  <tp-icon section="start" name="menu" aria-label="Menu"></tp-icon>
  <span section="center">Document</span>
  <tp-icon section="end" name="github" aria-label="GitHub"></tp-icon>
  <tp-icon section="end" name="settings" aria-label="Settings"></tp-icon>
  <tp-icon section="end" name="help" aria-label="Help"></tp-icon>
</tp-toolbar>
```

### Programming

#### From a programming language

Each program displays the **Basic usage** example for `tp-toolbar`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/toolbar/toolbar.js"></script>
  ```

import
: ```js
  import "/path/to/components/toolbar/toolbar.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/toolbar/toolbar.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/toolbar/examples/examples.html" }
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

- [`<tp-base>`](#/components/base/index.md) : Shared base class for tp-* components.
- [`<tp-divider>`](#/components/divider/index.md) : Visual separator for menus, dropdowns, toolbars, and layouts.

### External

<!--
@summary No external dependency.
-->
No external dependency
<!-- tp-docgen:dependencies:end -->
