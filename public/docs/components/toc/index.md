<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="toc" library="components" size="1.25em"></tp-icon> Table of contents

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-toc>` element provides a table of contents generated from page headings.

<!-- tp-docgen:introduction:start -->
<tp-box data-tp-toc-scope="">
  <tp-toc label="On this page" open="" expand-all=""></tp-toc>
  <h2>Getting started</h2>
  <p>Choose a heading in the table of contents to jump to its section.</p>
  <h3>Installation</h3><p>Install the library in your project.</p>
  <h3>First component</h3><p>Add your first interactive component.</p>
</tp-box>
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-toc" src="/docs/components/toc/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::::: tp-tabs
no content
: ```html
  <tp-toc></tp-toc>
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
  import "/components/toc/toc.js";

  const section = document.createElement("section");
  section.setAttribute("data-tp-toc-scope", "");
  const component = document.createElement("tp-toc");
  section.append(component);
  const h2 = document.createElement("h2");
  h2.textContent = "Installation";
  section.append(h2);
  const h22 = document.createElement("h2");
  h22.textContent = "Usage";
  section.append(h22);
  document.body.append(section);
  ```
:::::

### Initial configuration

- To use the soft brand background and contrasting brand text colors, add the boolean `brand` attribute.
- To expand every table of contents subtree, add the boolean `expand-all` attribute.
- To label the summary, set `label` to the summary text.
- To open the table of contents panel, add the boolean `open` attribute.
- To position the element, set `position` to `start`, `end` or `center`.
- To use a specific API manifest for component help, set `data-tp-help-src` to the manifest URL.
- To resolve relative help links against a source document, set `data-tp-markdown-source` to the document URL.
- To control the text direction, set `dir` to `ltr`, `rtl` or `auto`.
- To identify the language of the component content, set `lang` to a language tag such as `fr`.

### Keyboard shortcuts

This component has no dedicated keyboard shortcuts.

### Authoring

The custom `<tp-toc>` element generates a table of contents from the headings in the current document and renders its hierarchy with `<tp-tree>`.

Above the tree, use **Search** to find headings, **Expand all** or **Collapse all** to change the outline, and **Widen table of contents** to fit the widest entry, including headings in collapsed branches. Select the width button again to restore the previous layout. In the search field, press Enter to move to the next match or Escape to close the search.

Place the component in a document containing headings. It assigns missing heading IDs and updates when the document structure changes.

Heading links create browser history entries. Use the browser’s Back and Forward commands to return to the previous reading position. Inside a `tp-*-multi-pages` guide, navigation belongs to that guide, including when it is embedded in another document.

Use `position` to place it at the start, at the end, or in the center. The `open` attribute opens the panel and `expand-all` expands every nested section.
Use `brand` to apply the soft brand background, contrasting brand text, and brand border colors.

```html
<tp-toc label="On this page" open position="start"></tp-toc>
```

### Programming

#### From a programming language

Each program displays the **Basic usage** example for `tp-toc`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/toc/toc.js"></script>
  ```

import
: ```js
  import "/path/to/components/toc/toc.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/toc/toc.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/toc/examples/examples.html" }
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
<!--
@tp-dependency tp-textfield
@summary Single-line and automatically growing multiline text field.
-->
<!--
@tp-dependency tp-tree
@summary Generic tree component for interactive hierarchical editing.
-->

- [`<tp-base>`](#/components/base/index.md) : Shared base class for tp-* components.
- [`<tp-icon-button>`](#/components/icon-button/index.md) : Accessible icon button component.
- [`<tp-textfield>`](#/components/textfield/index.md) : Single-line and automatically growing multiline text field.
- [`<tp-tree>`](#/components/tree/index.md) : Generic tree component for interactive hierarchical editing.

| Loaded on demand | Role |
| --- | --- |
| [`<tp-asciidoc>`](#/components/asciidoc/index.md) | Semantic AsciiDoc rendering component. |
| [`<tp-restructuredtext>`](#/components/restructuredtext/index.md) | reStructuredText rendering component. |

### External

<!--
@credit tp-utilities https://www.npmjs.com/package/@tp/tp-utilities
@summary Shared parsers, games and rendering utilities.
-->

- [tp-utilities](https://www.npmjs.com/package/@tp/tp-utilities) : Shared parsers, games and rendering utilities.
<!-- tp-docgen:dependencies:end -->
