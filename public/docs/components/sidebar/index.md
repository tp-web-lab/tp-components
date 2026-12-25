<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="sidebar" library="components" size="1.25em"></tp-icon> Sidebar

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-sidebar>` element creates a two-column sidebar and content layout.

<!-- tp-docgen:introduction:start -->
<tp-sidebar side-width="12rem" gap="1rem">
  <tp-box><h3>Navigation</h3><p>Overview</p><p>Examples</p></tp-box>
  <tp-box><h3>Main content</h3><p>The sidebar stays beside this content while there is enough space.</p></tp-box>
</tp-sidebar>
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-sidebar" src="/docs/components/sidebar/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::::: tp-tabs
no content
: ```html
  <tp-sidebar></tp-sidebar>
  ```

value attribute
: This component does not use a `value` attribute for initial content.

internal HTML
: Place the content directly inside the **`<tp-sidebar>`** element.

  ```html
  <tp-sidebar side-width="12rem" gap="1rem">
    <tp-box><h3>Navigation</h3><p>Overview</p><p>Examples</p></tp-box>
    <tp-box><h3>Main content</h3><p>The sidebar stays beside this content while there is enough space.</p></tp-box>
  </tp-sidebar>
  ```

internal script
: This component does not read its initial content from an internal script.

external file
: This component does not load its initial content from an external file.

Javascript API
: ```js
  import "/components/sidebar/sidebar.js";
  import "/components/box/box.js";

  const component = document.createElement("tp-sidebar");
  component.setAttribute("side-width", "12rem");
  component.setAttribute("gap", "1rem");
  const box = document.createElement("tp-box");
  const h3 = document.createElement("h3");
  h3.textContent = "Navigation";
  box.append(h3);
  const p = document.createElement("p");
  p.textContent = "Overview";
  box.append(p);
  const p2 = document.createElement("p");
  p2.textContent = "Examples";
  box.append(p2);
  component.append(box);
  const box2 = document.createElement("tp-box");
  const h32 = document.createElement("h3");
  h32.textContent = "Main content";
  box2.append(h32);
  const p3 = document.createElement("p");
  p3.textContent = "The sidebar stays beside this content while there is enough space.";
  box2.append(p3);
  component.append(box2);
  document.body.append(component);
  ```
:::::

### Initial configuration

- To reserve room for the content column, set `content-width` to a minimum percentage of the container width.
- To adjust the spacing between items, set `gap` to a CSS length such as `1rem`.
- To use the last child as the sidebar, add the boolean `right-sidebar` attribute.
- To set the preferred sidebar width, set `side-width` to a CSS length.
- To use a specific API manifest for component help, set `data-tp-help-src` to the manifest URL.
- To resolve relative help links against a source document, set `data-tp-markdown-source` to the document URL.
- To control the text direction, set `dir` to `ltr`, `rtl` or `auto`.
- To identify the language of the component content, set `lang` to a language tag such as `fr`.

### Keyboard shortcuts

This component has no dedicated keyboard shortcuts.

### Authoring

Use `<tp-sidebar>` as shown below.

Without `right-sidebar`, place the sidebar first and the main content second. With `right-sidebar`, place the main content first and the sidebar second. The attribute changes which child receives the sidebar sizing; it does not reorder the children. The Attributes example swaps its two panels when you toggle this option, so Navigation remains the sidebar on either side.

```html
<tp-sidebar></tp-sidebar>
```

#### Resizing the sidebar

Wrap the sidebar in a [`tp-splitter`](#/components/splitter/index.md#authoring) to let readers drag a central grip. Set `position="25%"` on the splitter to start with a quarter of the available width on the left. The [metronome player](#/components/metronome-player/index.md) demonstrates this layout.

### Programming

#### From a programming language

Each program displays the **Basic usage** example for `tp-sidebar`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/sidebar/sidebar.js"></script>
  ```

import
: ```js
  import "/path/to/components/sidebar/sidebar.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/sidebar/sidebar.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/sidebar/examples/examples.html" }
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
