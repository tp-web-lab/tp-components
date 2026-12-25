<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="file-tree" library="components" size="1.25em"></tp-icon> File Tree

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-file-tree>` element displays folders and files as an expandable tree.

<!-- tp-docgen:introduction:start -->
``` raw html
<tp-box data-intro-action="file-tree" data-allow-script="">
  <p>Expand the folders and select a file in this in-memory example.</p>
  <tp-file-tree></tp-file-tree>
  <p data-demo-status="" role="status">Select a file to see its path.</p>
  <script src="/docs/components/_shared/introduction-actions.js"></script>
</tp-box>
```
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-file-tree" src="/docs/components/file-tree/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::::: tp-tabs
no content
: ```html
  <tp-file-tree></tp-file-tree>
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
  import "/components/file-tree/file-tree.js";

  const component = document.createElement("tp-file-tree");
  document.body.append(component);
  component.setNodes([{ kind: "file", name: "notes.txt", path: "/notes.txt", children: [] }]);
  ```
:::::

### Initial configuration

- To use a specific API manifest for component help, set `data-tp-help-src` to the manifest URL.
- To resolve relative help links against a source document, set `data-tp-markdown-source` to the document URL.
- To control the text direction, set `dir` to `ltr`, `rtl` or `auto`.
- To identify the language of the component content, set `lang` to a language tag such as `fr`.

### Keyboard shortcuts

This component has no dedicated keyboard shortcuts.

### Authoring

Files ending in `.song` display the :tp-icon:{name="metronome" library="components"} metronome icon. Extension matching ignores case.

Use `<tp-file-tree>` as shown below.

```html
<tp-file-tree></tp-file-tree>
```

### Programming

#### From a programming language

Each program displays the **Basic usage** example for `tp-file-tree`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/file-tree/file-tree.js"></script>
  ```

import
: ```js
  import "/path/to/components/file-tree/file-tree.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/file-tree/file-tree.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/file-tree/examples/examples.html" }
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
<!--
@tp-dependency tp-tree
@summary Generic tree component for interactive hierarchical editing.
-->

- [`<tp-base>`](#/components/base/index.md) : Shared base class for tp-* components.
- [`<tp-icon>`](#/components/icon/index.md) : SVG icon component with inline, URL, and registry sources.
- [`<tp-tree>`](#/components/tree/index.md) : Generic tree component for interactive hierarchical editing.

### External

<!--
@summary No external dependency.
-->
No external dependency
<!-- tp-docgen:dependencies:end -->
