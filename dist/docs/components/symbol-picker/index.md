<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="symbol-picker" library="components" size="1.25em"></tp-icon> Symbol picker

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-symbol-picker>` element lets readers browse and select HTML symbols.

<!-- tp-docgen:introduction:start -->
<tp-symbol-picker></tp-symbol-picker>
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-symbol-picker" src="/docs/components/symbol-picker/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::: tp-tabs
no content
: ```html
  <tp-symbol-picker></tp-symbol-picker>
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
  import "/components/symbol-picker/symbol-picker.js";

  const component = document.createElement("tp-symbol-picker");
  document.body.append(component);
  ```
:::

### Initial configuration

- To show only the title, filters, and a compact 2em symbol grid, add the boolean `compact` attribute.
- To choose the format copied to the clipboard, set `copy` to the desired output format.
- To start with a filtered catalogue, set `filter` to the search text.
- To filter the catalogue by group, set `group` to the group name.
- To use a specific API manifest for component help, set `data-tp-help-src` to the manifest URL.
- To resolve relative help links against a source document, set `data-tp-markdown-source` to the document URL.
- To control the text direction, set `dir` to `ltr`, `rtl` or `auto`.
- To identify the language of the component content, set `lang` to a language tag such as `fr`.

### Keyboard shortcuts

This component has no dedicated keyboard shortcuts.

### Authoring

Use `filter` to search symbol names, entities, groups, glyphs, or code points. Use `group` to restrict the list and `copy` to preselect the clipboard format.

```html
<tp-symbol-picker filter="arrow"></tp-symbol-picker>
<tp-symbol-picker group="Mathematics" copy="html-entity"></tp-symbol-picker>
<tp-symbol-picker compact filter="arrow"></tp-symbol-picker>
```

The picker exposes each symbol’s Unicode notation, hexadecimal and decimal HTML references, and canonical named HTML entity. Aliases are also searchable and shown beside the selected symbol.

### Programming

#### From a programming language

Each program displays the **Basic usage** example for `tp-symbol-picker`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/symbol-picker/symbol-picker.js"></script>
  ```

import
: ```js
  import "/path/to/components/symbol-picker/symbol-picker.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/symbol-picker/symbol-picker.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/symbol-picker/examples/examples.html" }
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
@tp-dependency tp-radio-list
@summary Transforms a list into a group of radio buttons.
-->

- [`<tp-base>`](#/components/base/index.md) : Shared base class for tp-* components.
- [`<tp-radio-list>`](#/components/radio-list/index.md) : Transforms a list into a group of radio buttons.

### External

<!--
@summary No external dependency.
-->
No external dependency
<!-- tp-docgen:dependencies:end -->
