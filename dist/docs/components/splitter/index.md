<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="splitter" library="components" size="1.25em"></tp-icon> Splitter

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-splitter>` element divides content into two resizable panels.

<!-- tp-docgen:introduction:start -->
<tp-splitter position="40%">
  <dl>
    <dt>start</dt><dd><tp-box>Drag the divider to resize this panel.</tp-box></dd>
    <dt>end</dt><dd><tp-box>This panel uses the remaining space.</tp-box></dd>
  </dl>
</tp-splitter>
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-splitter" src="/docs/components/splitter/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::::: tp-tabs
no content
: ```html
  <tp-splitter></tp-splitter>
  ```

value attribute
: This component does not use a `value` attribute for initial content.

internal HTML
: Place the description list directly inside the **`<tp-splitter>`** element.

  ```html
  <tp-splitter position="40%">
    <dl>
      <dt>start</dt><dd><tp-box>Drag the divider to resize this panel.</tp-box></dd>
      <dt>end</dt><dd><tp-box>This panel uses the remaining space.</tp-box></dd>
    </dl>
  </tp-splitter>
  ```

internal script
: This component does not read its initial content from an internal script.

external file
: This component does not load its initial content from an external file.

Javascript API
: ```js
  import "/components/splitter/splitter.js";
  import "/components/box/box.js";

  const component = document.createElement("tp-splitter");
  component.setAttribute("position", "40%");
  const dl = document.createElement("dl");
  const dt = document.createElement("dt");
  dt.textContent = "start";
  dl.append(dt);
  const dd = document.createElement("dd");
  const box = document.createElement("tp-box");
  box.textContent = "Drag the divider to resize this panel.";
  dd.append(box);
  dl.append(dd);
  const dt2 = document.createElement("dt");
  dt2.textContent = "end";
  dl.append(dt2);
  const dd2 = document.createElement("dd");
  const box2 = document.createElement("tp-box");
  box2.textContent = "This panel uses the remaining space.";
  dd2.append(box2);
  dl.append(dd2);
  component.append(dl);
  document.body.append(component);
  ```
:::::

### Initial configuration

- To choose the split direction, set `axis` to `horizontal` or `vertical`.
- To choose the initial divider position, set `position` to a percentage such as `40%`.
- To persist the position between visits, set `storage-key` to a local storage key.
- To use a specific API manifest for component help, set `data-tp-help-src` to the manifest URL.
- To resolve relative help links against a source document, set `data-tp-markdown-source` to the document URL.
- To control the text direction, set `dir` to `ltr`, `rtl` or `auto`.
- To identify the language of the component content, set `lang` to a language tag such as `fr`.

### Keyboard shortcuts

<kbd>Mod</kbd> means <kbd>Ctrl</kbd> on Windows and Linux, or <kbd>Cmd</kbd> on macOS.

- To set the minimum split position, press <kbd>Home</kbd> on the separator.
- To set the maximum split position, press <kbd>End</kbd> on the separator.
- To move the divider left by 1 percentage point, press <kbd>ArrowLeft</kbd>.
- To move the divider left by 10 percentage points, press <kbd>Shift</kbd>+<kbd>ArrowLeft</kbd>.
- To move the divider up by 1 percentage point, press <kbd>ArrowUp</kbd>.
- To move the divider up by 10 percentage points, press <kbd>Shift</kbd>+<kbd>ArrowUp</kbd>.
- To move the divider right by 1 percentage point, press <kbd>ArrowRight</kbd>.
- To move the divider right by 10 percentage points, press <kbd>Shift</kbd>+<kbd>ArrowRight</kbd>.
- To move the divider down by 1 percentage point, press <kbd>ArrowDown</kbd>.
- To move the divider down by 10 percentage points, press <kbd>Shift</kbd>+<kbd>ArrowDown</kbd>.

### Authoring

Declare two panels in a definition list, labelled `start` and `end`. Use `axis="horizontal"` for side-by-side panels (the default), or `axis="vertical"` for stacked panels. Give vertical splitters a height so the divider has room to move. A panel can contain another splitter with its own axis and position.

For a resizable [sidebar](#/components/sidebar/index.md), place a single `tp-sidebar` with two children inside the splitter. The grip appears between the children. The splitter controls the width of the first panel.

```html
<tp-splitter position="25%">
  <tp-sidebar>
    <nav>Song list</nav>
    <section>Selected song</section>
  </tp-sidebar>
</tp-splitter>
```

`storage-key` is the name of an entry in the browser's `localStorage`, not a file path. When set, it saves the position after resizing and restores it when the component is loaded again, including after a page reload. Its default is the empty string (`""`): nothing is saved or restored, so the empty field in Attributes is intentional. Use a distinct key for each independent splitter, such as `workspace-main-split`; reusing a key makes splitters read the same saved position. A saved position takes precedence over the declared `position`. If browser storage is unavailable, resizing still works without persistence.

```html
<tp-splitter position="40%" storage-key="workspace-main-split">
  <dl>
    <dt>start</dt><dd><tp-box>Navigation</tp-box></dd>
    <dt>end</dt><dd><tp-box>Content</tp-box></dd>
  </dl>
</tp-splitter>
```

### Programming

#### From a programming language

Each program displays the **Basic usage** example for `tp-splitter`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/splitter/splitter.js"></script>
  ```

import
: ```js
  import "/path/to/components/splitter/splitter.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/splitter/splitter.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/splitter/examples/examples.html" }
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
