<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="drawer" library="components" size="1.25em"></tp-icon> Drawer

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-drawer>` element displays a sliding drawer panel.

<!-- tp-docgen:introduction:start -->
``` raw html
<tp-box data-intro-action="drawer" data-allow-script="">
  <tp-button id="intro-drawer-trigger" data-demo-trigger="">Open the drawer</tp-button>
  <tp-drawer label="Example drawer" backdrop="" outside-click=""><p>This panel contains additional information.</p><tp-button data-demo-close="">Close</tp-button></tp-drawer>
  <p data-demo-status="" role="status">Try the drawer using its trigger.</p>
  <script src="/docs/components/_shared/introduction-actions.js"></script>
</tp-box>
```
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-drawer" src="/docs/components/drawer/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::::: tp-tabs
no content
: ```html
  <tp-drawer></tp-drawer>
  ```

value attribute
: This component does not use a `value` attribute for initial content.

internal HTML
: Place the content directly inside the **`<tp-drawer>`** element.

  ```html
  <tp-drawer open label="Workshop details">
    <p>Meet in room 2 at 9 a.m.</p>
  </tp-drawer>
  ```

internal script
: This component does not read its initial content from an internal script.

external file
: This component does not load its initial content from an external file.

Javascript API
: ```js
  import "/components/drawer/drawer.js";
  import "/components/button/button.js";

  const component = document.createElement("tp-drawer");
  component.setAttribute("label", "Example drawer");
  component.setAttribute("backdrop", "");
  component.setAttribute("outside-click", "");
  const p = document.createElement("p");
  p.textContent = "This panel contains additional information.";
  component.append(p);
  const button = document.createElement("tp-button");
  button.textContent = "Close";
  button.addEventListener("click", () => component.hide());
  component.append(button);
  document.body.append(component);
  component.show();
  ```
:::::

### Initial configuration

- To display a backdrop behind the drawer, add the boolean `backdrop` attribute.
- To keep the drawer and backdrop inside the parent element, add the boolean `contained` attribute.
- To title the drawer, set `label` to the title text.
- To open the drawer, add the boolean `open` attribute.
- To close the drawer when the user clicks outside it, add the boolean `outside-click` attribute.
- To choose the edge from which the drawer opens, set `placement` to the desired edge.
- To resize a side drawer, set `width` to a CSS width.
- To use a specific API manifest for component help, set `data-tp-help-src` to the manifest URL.
- To resolve relative help links against a source document, set `data-tp-markdown-source` to the document URL.
- To control the text direction, set `dir` to `ltr`, `rtl` or `auto`.
- To identify the language of the component content, set `lang` to a language tag such as `fr`.

### Keyboard shortcuts

<kbd>Mod</kbd> means <kbd>Ctrl</kbd> on Windows and Linux, or <kbd>Cmd</kbd> on macOS.

- To set the minimum drawer width, press <kbd>Home</kbd> on the resize edge.
- To set the maximum drawer width, press <kbd>End</kbd> on the resize edge.
- To move the drawer edge left by 10 pixels, press <kbd>ArrowLeft</kbd> on the resize handle.
- To move the drawer edge left by 50 pixels, press <kbd>Shift</kbd>+<kbd>ArrowLeft</kbd> on the resize handle.
- To move the drawer edge right by 10 pixels, press <kbd>ArrowRight</kbd> on the resize handle.
- To move the drawer edge right by 50 pixels, press <kbd>Shift</kbd>+<kbd>ArrowRight</kbd> on the resize handle.
- To dismiss the open drawer, press <kbd>Escape</kbd>.

### Authoring

Use `<tp-drawer>` as shown below.

```html
<tp-drawer></tp-drawer>
```

### Programming

#### From a programming language

Each program displays the **Basic usage** example for `tp-drawer`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/drawer/drawer.js"></script>
  ```

import
: ```js
  import "/path/to/components/drawer/drawer.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/drawer/drawer.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/drawer/examples/examples.html" }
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
@tp-dependency tp-icon-button
@summary Accessible icon button component.
-->

- [`<tp-base>`](#/components/base/index.md) : Shared base class for tp-* components.
- [`<tp-divider>`](#/components/divider/index.md) : Visual separator for menus, dropdowns, toolbars, and layouts.
- [`<tp-icon-button>`](#/components/icon-button/index.md) : Accessible icon button component.

### External

<!--
@summary No external dependency.
-->
No external dependency
<!-- tp-docgen:dependencies:end -->
