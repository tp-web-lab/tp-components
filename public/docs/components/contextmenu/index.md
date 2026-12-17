<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="contextmenu" library="components" size="1.25em"></tp-icon> Contextmenu

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-contextmenu>` element opens a menu of actions at the pointer position.

<!-- tp-docgen:introduction:start -->
``` raw html
<tp-box data-intro-action="contextmenu" data-allow-script="">
  <tp-button id="intro-contextmenu-trigger" data-demo-trigger="">Right-click this button</tp-button>
  <tp-contextmenu anchor="#intro-contextmenu-trigger" outside-click=""><ul><li><a href="/#/components/button/index.md">Buttons</a></li><li><a href="/#/components/tree/index.md">Trees</a></li></ul></tp-contextmenu>
  <p data-demo-status="" role="status">Try the contextmenu using its trigger.</p>
  <script src="/docs/components/_shared/introduction-actions.js"></script>
</tp-box>
```
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-contextmenu" src="/docs/components/contextmenu/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::::: tp-tabs
no content
: ```html
  <tp-contextmenu></tp-contextmenu>
  ```

value attribute
: This component does not use a `value` attribute for initial content.

internal HTML
: Place the unordered list directly inside the **`<tp-contextmenu>`** element.

  ```html
  <tp-button id="intro-contextmenu-trigger">Right-click this button</tp-button>
  <tp-contextmenu anchor="#intro-contextmenu-trigger" outside-click=""><ul><li><a href="/#/components/button/index.md">Buttons</a></li><li><a href="/#/components/tree/index.md">Trees</a></li></ul></tp-contextmenu>
  ```

internal script
: This component does not read its initial content from an internal script.

external file
: This component does not load its initial content from an external file.

Javascript API
: ```js
  import "/components/contextmenu/contextmenu.js";

  const button = document.createElement("button");
  button.setAttribute("id", "intro-contextmenu-trigger");
  button.textContent = "Options";
  const component = document.createElement("tp-contextmenu");
  component.setAttribute("anchor", "#intro-contextmenu-trigger");
  component.setAttribute("outside-click", "");
  const ul = document.createElement("ul");
  const li = document.createElement("li");
  const a = document.createElement("a");
  a.setAttribute("href", "/#/components/button/index.md");
  a.textContent = "Buttons";
  li.append(a);
  ul.append(li);
  const li2 = document.createElement("li");
  const a2 = document.createElement("a");
  a2.setAttribute("href", "/#/components/tree/index.md");
  a2.textContent = "Trees";
  li2.append(a2);
  ul.append(li2);
  component.append(ul);
  document.body.append(button, component);
  ```
:::::

### Initial configuration

- To choose which element opens the context menu, set `anchor` to its CSS selector.
- To show the context menu, add the boolean `open` attribute.
- To use a specific API manifest for component help, set `data-tp-help-src` to the manifest URL.
- To resolve relative help links against a source document, set `data-tp-markdown-source` to the document URL.
- To control the text direction, set `dir` to `ltr`, `rtl` or `auto`.
- To identify the language of the component content, set `lang` to a language tag such as `fr`.

### Keyboard shortcuts

<kbd>Mod</kbd> means <kbd>Ctrl</kbd> on Windows and Linux, or <kbd>Cmd</kbd> on macOS.

- To focus the next menu item, press <kbd>ArrowDown</kbd>.
- To focus the previous menu item, press <kbd>ArrowUp</kbd>.
- To open the focused submenu, press <kbd>ArrowRight</kbd>.
- To return to the parent menu, press <kbd>ArrowLeft</kbd>.
- To focus the first menu item, press <kbd>Home</kbd>.
- To focus the last menu item, press <kbd>End</kbd>.
- To close the context menu, press <kbd>Escape</kbd>.
- To activate the focused item, press <kbd>Enter</kbd>/<kbd>Space</kbd>.

### Authoring

Use `<tp-contextmenu>` as shown below.

```html
<tp-contextmenu></tp-contextmenu>
```

### Programming

#### From a programming language

Each program displays the **Basic usage** example for `tp-contextmenu`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/contextmenu/contextmenu.js"></script>
  ```

import
: ```js
  import "/path/to/components/contextmenu/contextmenu.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/contextmenu/contextmenu.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/contextmenu/examples/examples.html" }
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
