<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="filesystem" library="components" size="1.25em"></tp-icon> Filesystem

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-filesystem>` element organizes project files and folders in an editable tree.

<!-- tp-docgen:introduction:start -->
``` raw html
<tp-box data-intro-action="filesystem" data-allow-script="">
  <p>Expand the folders and select a file in this in-memory example.</p>
  <tp-filesystem></tp-filesystem>
  <p data-demo-status="" role="status">Select a file to see its path.</p>
  <script src="/docs/components/_shared/introduction-actions.js"></script>
</tp-box>
```
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-filesystem" src="/docs/components/filesystem/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::::: tp-tabs
no content
: ```html
  <tp-filesystem></tp-filesystem>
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
  import "/components/filesystem/filesystem.js";

  const component = document.createElement("tp-filesystem");
  document.body.append(component);
  component.setFiles([{ path: "/notes.txt", language: "text", content: "Meeting notes" }]);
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

Use `<tp-filesystem>` as shown below.

```html
<tp-filesystem></tp-filesystem>
```

### Programming

#### From a programming language

Each program displays the **Basic usage** example for `tp-filesystem`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/filesystem/filesystem.js"></script>
  ```

import
: ```js
  import "/path/to/components/filesystem/filesystem.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/filesystem/filesystem.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/filesystem/examples/examples.html" }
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
@tp-dependency tp-file-tree
@summary Displays an interactive file and folder tree.
-->

- [`<tp-base>`](#/components/base/index.md) : Shared base class for tp-* components.
- [`<tp-file-tree>`](#/components/file-tree/index.md) : Displays an interactive file and folder tree.

### External

<!--
@summary No external dependency.
-->
No external dependency
<!-- tp-docgen:dependencies:end -->
