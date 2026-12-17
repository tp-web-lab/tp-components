<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="dropdown" library="components" size="1.25em"></tp-icon> Dropdown

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-dropdown>` element displays an anchored dropdown menu.

<!-- tp-docgen:introduction:start -->
``` raw html
<tp-box data-intro-action="dropdown" data-allow-script="">
  <tp-button id="intro-dropdown-trigger" data-demo-trigger="">Open the menu</tp-button>
  <tp-dropdown anchor="#intro-dropdown-trigger" outside-click=""><ul><li><a href="/#/components/button/index.md">Buttons</a></li><li><a href="/#/components/tree/index.md">Trees</a></li></ul></tp-dropdown>
  <p data-demo-status="" role="status">Try the dropdown using its trigger.</p>
  <script src="/docs/components/_shared/introduction-actions.js"></script>
</tp-box>
```
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-dropdown" src="/docs/components/dropdown/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::::: tp-tabs
no content
: ```html
  <tp-dropdown></tp-dropdown>
  ```

value attribute
: This component does not use a `value` attribute for initial content.

internal HTML
: Place the unordered list directly inside the **`<tp-dropdown>`** element.

  ```html
  <tp-button id="intro-dropdown-trigger">Open the menu</tp-button>
  <tp-dropdown anchor="#intro-dropdown-trigger" outside-click=""><ul><li><a href="/#/components/button/index.md">Buttons</a></li><li><a href="/#/components/tree/index.md">Trees</a></li></ul></tp-dropdown>
  ```

internal script
: This component does not read its initial content from an internal script.

external file
: This component does not load its initial content from an external file.

Javascript API
: ```js
  import "/components/dropdown/dropdown.js";

  const button = document.createElement("button");
  button.setAttribute("id", "intro-dropdown-trigger");
  button.textContent = "Options";
  const component = document.createElement("tp-dropdown");
  component.setAttribute("anchor", "#intro-dropdown-trigger");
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

- To anchor the overlay to an element, set `anchor` to its CSS selector.
- To adjust the gap between the overlay and its anchor, set `offset` to the desired offset.
- To open the dropdown, add the boolean `open` attribute.
- To close the dropdown when the user clicks outside it, add the boolean `outside-click` attribute.
- To position the overlay relative to its anchor, set `placement` to the desired placement.
- To use a specific API manifest for component help, set `data-tp-help-src` to the manifest URL.
- To resolve relative help links against a source document, set `data-tp-markdown-source` to the document URL.
- To control the text direction, set `dir` to `ltr`, `rtl` or `auto`.
- To identify the language of the component content, set `lang` to a language tag such as `fr`.

### Keyboard shortcuts

<kbd>Mod</kbd> means <kbd>Ctrl</kbd> on Windows and Linux, or <kbd>Cmd</kbd> on macOS.

- To activate an item or toggle its submenu, press <kbd>Enter</kbd>/<kbd>Space</kbd>.
- To close the menu, press <kbd>Escape</kbd>.
- To focus the next menu item, press <kbd>ArrowDown</kbd>.
- To focus the previous menu item, press <kbd>ArrowUp</kbd>.
- To open the focused submenu, press <kbd>ArrowRight</kbd>.
- To return to the parent menu, press <kbd>ArrowLeft</kbd>.
- To focus the first menu item, press <kbd>Home</kbd>.
- To focus the last menu item, press <kbd>End</kbd>.

### Authoring

Use `<tp-dropdown>` as shown below.

```html
<tp-dropdown></tp-dropdown>
```

### Programming

#### From a programming language

Each program displays the **Basic usage** example for `tp-dropdown`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/dropdown/dropdown.js"></script>
  ```

import
: ```js
  import "/path/to/components/dropdown/dropdown.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/dropdown/dropdown.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/dropdown/examples/examples.html" }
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
