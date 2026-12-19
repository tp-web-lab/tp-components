<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="menu" library="components" size="1.25em"></tp-icon> Menu

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-menu>` element turns a nested list into a keyboard-accessible menu.

<!-- tp-docgen:introduction:start -->
``` raw html
<tp-menu>
  <ul>
    <li><a href="/#/components/button/index.md">Buttons</a></li>
    <li><a href="/#/components/tabs/index.md">Tabs</a></li>
    <li><a href="/#/components/tree/index.md">Trees</a></li>
  </ul>
</tp-menu>
<script src="/docs/components/menu/examples/navigation.js"></script>
```
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-menu" src="/docs/components/menu/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::::: tp-tabs
no content
: ```html
  <tp-menu></tp-menu>
  ```

value attribute
: This component does not use a `value` attribute for initial content.

internal HTML
: Place the unordered list directly inside the **`<tp-menu>`** element.

  ```html
  <tp-menu>
    <ul>
      <li><a href="/#/components/button/index.md">Buttons</a></li>
      <li><a href="/#/components/tabs/index.md">Tabs</a></li>
      <li><a href="/#/components/tree/index.md">Trees</a></li>
    </ul>
  </tp-menu>
  ```

internal script
: This component does not read its initial content from an internal script.

external file
: This component does not load its initial content from an external file.

Javascript API
: ```js
  import "/components/menu/menu.js";

  const component = document.createElement("tp-menu");
  const ul = document.createElement("ul");
  const li = document.createElement("li");
  const a = document.createElement("a");
  a.setAttribute("href", "/#/components/button/index.md");
  a.textContent = "Buttons";
  li.append(a);
  ul.append(li);
  const li2 = document.createElement("li");
  const a2 = document.createElement("a");
  a2.setAttribute("href", "/#/components/tabs/index.md");
  a2.textContent = "Tabs";
  li2.append(a2);
  ul.append(li2);
  const li3 = document.createElement("li");
  const a3 = document.createElement("a");
  a3.setAttribute("href", "/#/components/tree/index.md");
  a3.textContent = "Trees";
  li3.append(a3);
  ul.append(li3);
  component.append(ul);
  document.body.append(component);
  ```
:::::

### Initial configuration

- To choose the layout direction, set `orientation` to `horizontal` or `vertical`.
- To use a specific API manifest for component help, set `data-tp-help-src` to the manifest URL.
- To resolve relative help links against a source document, set `data-tp-markdown-source` to the document URL.
- To control the text direction, set `dir` to `ltr`, `rtl` or `auto`.
- To identify the language of the component content, set `lang` to a language tag such as `fr`.

### Keyboard shortcuts

<kbd>Mod</kbd> means <kbd>Ctrl</kbd> on Windows and Linux, or <kbd>Cmd</kbd> on macOS.

- To move between items in a horizontal menu, press <kbd>ArrowLeft</kbd>/<kbd>ArrowRight</kbd>.
- To move between items in a vertical menu, press <kbd>ArrowUp</kbd>/<kbd>ArrowDown</kbd>.
- To activate the focused item or toggle its submenu, press <kbd>Enter</kbd>/<kbd>Space</kbd>.
- To focus the first menu item, press <kbd>Home</kbd>.
- To focus the last menu item, press <kbd>End</kbd>.
- To close open submenus, press <kbd>Escape</kbd>.
- To open a submenu, press <kbd>ArrowRight</kbd> in a vertical menu.
- To return to the parent menu, press <kbd>ArrowLeft</kbd> in a vertical submenu.
- To open the focused submenu, press <kbd>ArrowDown</kbd> in a horizontal menu.

### Authoring

Use `<tp-menu>` as shown below.

```html
<tp-menu></tp-menu>
```

### Programming

#### From a programming language

Each program displays the **Basic usage** example for `tp-menu`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/menu/menu.js"></script>
  ```

import
: ```js
  import "/path/to/components/menu/menu.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/menu/menu.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/menu/examples/examples.html" }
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
@summary No external dependency.
-->
No external dependency
<!-- tp-docgen:dependencies:end -->
