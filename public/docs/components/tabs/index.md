<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="tabs" library="components" size="1.25em"></tp-icon> Tabs

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-tabs>` element provides an accessible tab group.

<!-- tp-docgen:introduction:start -->
<tp-tabs>
        <dl>
          <dt>Tab 1</dt>
          <dd>Content of panel <tp-icon size="2em" name="numeric-1"></tp-icon></dd>
          <dt>Tab 2</dt>
          <dd>Content of panel <tp-icon size="2em" name="numeric-2"></tp-icon></dd>
          <dt>Tab 3</dt>
          <dd>Content of panel <tp-icon size="2em" name="numeric-3"></tp-icon></dd>
          <dt>Tab 4</dt>
          <dd>Content of panel <tp-icon size="2em" name="numeric-4"></tp-icon></dd>
        </dl>
      </tp-tabs>
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-tabs" src="/docs/components/tabs/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::::: tp-tabs
no content
: ```html
  <tp-tabs></tp-tabs>
  ```

value attribute
: This component does not use a `value` attribute for initial content.

internal HTML
: Place the description list directly inside the **`<tp-tabs>`** element.

  ```html
  <tp-tabs>
          <dl>
            <dt>Tab 1</dt>
            <dd>Content of panel <tp-icon size="2em" name="numeric-1"></tp-icon></dd>
            <dt>Tab 2</dt>
            <dd>Content of panel <tp-icon size="2em" name="numeric-2"></tp-icon></dd>
            <dt>Tab 3</dt>
            <dd>Content of panel <tp-icon size="2em" name="numeric-3"></tp-icon></dd>
            <dt>Tab 4</dt>
            <dd>Content of panel <tp-icon size="2em" name="numeric-4"></tp-icon></dd>
          </dl>
        </tp-tabs>
  ```

internal script
: This component does not read its initial content from an internal script.

external file
: This component does not load its initial content from an external file.

Javascript API
: ```js
  import "/components/tabs/tabs.js";
  import "/components/icon/icon.js";

  const component = document.createElement("tp-tabs");
  const dl = document.createElement("dl");
  const dt = document.createElement("dt");
  dt.textContent = "Tab 1";
  dl.append(dt);
  const dd = document.createElement("dd");
  dd.append("Content of panel ");
  const icon = document.createElement("tp-icon");
  icon.setAttribute("size", "2em");
  icon.setAttribute("name", "numeric-1");
  dd.append(icon);
  dl.append(dd);
  const dt2 = document.createElement("dt");
  dt2.textContent = "Tab 2";
  dl.append(dt2);
  const dd2 = document.createElement("dd");
  dd2.append("Content of panel ");
  const icon2 = document.createElement("tp-icon");
  icon2.setAttribute("size", "2em");
  icon2.setAttribute("name", "numeric-2");
  dd2.append(icon2);
  dl.append(dd2);
  const dt3 = document.createElement("dt");
  dt3.textContent = "Tab 3";
  dl.append(dt3);
  const dd3 = document.createElement("dd");
  dd3.append("Content of panel ");
  const icon3 = document.createElement("tp-icon");
  icon3.setAttribute("size", "2em");
  icon3.setAttribute("name", "numeric-3");
  dd3.append(icon3);
  dl.append(dd3);
  const dt4 = document.createElement("dt");
  dt4.textContent = "Tab 4";
  dl.append(dt4);
  const dd4 = document.createElement("dd");
  dd4.append("Content of panel ");
  const icon4 = document.createElement("tp-icon");
  icon4.setAttribute("size", "2em");
  icon4.setAttribute("name", "numeric-4");
  dd4.append(icon4);
  dl.append(dd4);
  component.append(dl);
  document.body.append(component);
  ```
:::::

### Initial configuration

- To choose how tabs activate from the keyboard, set `activation` to `auto` or `manual`.
- To choose the layout direction, set `orientation` to `horizontal` or `vertical`.
- To open a particular tab initially, set `selected` to its zero-based index.
- To use a specific API manifest for component help, set `data-tp-help-src` to the manifest URL.
- To resolve relative help links against a source document, set `data-tp-markdown-source` to the document URL.
- To control the text direction, set `dir` to `ltr`, `rtl` or `auto`.
- To identify the language of the component content, set `lang` to a language tag such as `fr`.

### Keyboard shortcuts

<kbd>Mod</kbd> means <kbd>Ctrl</kbd> on Windows and Linux, or <kbd>Cmd</kbd> on macOS.

- To move focus to the next tab according to orientation, press <kbd>ArrowRight</kbd>/<kbd>ArrowDown</kbd>.
- To move focus to the previous tab according to orientation, press <kbd>ArrowLeft</kbd>/<kbd>ArrowUp</kbd>.
- To move focus to the first tab, press <kbd>Home</kbd>.
- To move focus to the last tab, press <kbd>End</kbd>.
- To activate the focused tab in manual activation mode, press <kbd>Enter</kbd>/<kbd>Space</kbd>.
- To request closing a dynamically added tab, press <kbd>Delete</kbd>.

### Authoring

Use `<tp-tabs>` as shown below.

```html
<tp-tabs>
  <dl>
    <dt>Tab 1</dt>
    <dd>Content of panel <tp-icon size="2em" name="numeric-1"></tp-icon></dd>
    <dt>Tab 2</dt>
    <dd>Content of panel <tp-icon size="2em" name="numeric-2"></tp-icon></dd>
    <dt>Tab 3</dt>
    <dd>Content of panel <tp-icon size="2em" name="numeric-3"></tp-icon></dd>
    <dt>Tab 4</dt>
    <dd>Content of panel <tp-icon size="2em" name="numeric-4"></tp-icon></dd>
  </dl>
</tp-tabs>
```

Authors keep the familiar `dl`/`dt`/`dd` structure and do not add ARIA roles themselves. At runtime, `tp-tabs` converts it into generic elements carrying the compatible `tablist`, `tab`, and `tabpanel` roles, relationships, selection state, and keyboard behavior.

### Programming

#### From a programming language

Each program displays the **Basic usage** example for `tp-tabs`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/tabs/tabs.js"></script>
  ```

import
: ```js
  import "/path/to/components/tabs/tabs.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/tabs/tabs.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/tabs/examples/examples.html" }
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
@tp-dependency tp-icon
@summary SVG icon component with inline, URL, and registry sources.
-->

- [`<tp-base>`](#/components/base/index.md) : Shared base class for tp-* components.
- [`<tp-icon>`](#/components/icon/index.md) : SVG icon component with inline, URL, and registry sources.

### External

<!--
@summary No external dependency.
-->
No external dependency
<!-- tp-docgen:dependencies:end -->
