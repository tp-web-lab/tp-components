<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="emoji-picker" library="components" size="1.25em"></tp-icon> Emoji picker

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-emoji-picker>` element lets readers browse and select Unicode emoji.

<!-- tp-docgen:introduction:start -->
<tp-emoji-picker></tp-emoji-picker>
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-emoji-picker" src="/docs/components/emoji-picker/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::: tp-tabs
no content
: ```html
  <tp-emoji-picker></tp-emoji-picker>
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
  import "/components/emoji-picker/emoji-picker.js";

  const component = document.createElement("tp-emoji-picker");
  document.body.append(component);
  ```
:::

### Initial configuration

- To show only the title, filters, and a compact 2em glyph grid, add the boolean `compact` attribute.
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

Use `filter` to search names, groups, subgroups, glyphs, or code points. Use `group` to select one of the official groups from `emoji-test.txt`.
Use `copy` to preselect the clipboard format; its default value is `emoji`.

```html
<tp-emoji-picker filter="heart"></tp-emoji-picker>
<tp-emoji-picker group="Smileys & Emotion"></tp-emoji-picker>
<tp-emoji-picker filter="copyright" copy="html-entity"></tp-emoji-picker>
<tp-emoji-picker compact filter="face"></tp-emoji-picker>
```

The component bundles the official Unicode Emoji 17.0 test data and uses its CLDR ordering. It includes all `fully-qualified` emoji sequences and standalone emoji `component` entries. Under the selected emoji, it displays the Unicode notation, hexadecimal HTML references, decimal HTML references, and a named HTML entity when one exists.

### Programming

#### From a programming language

Each program displays the **Basic usage** example for `tp-emoji-picker`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/emoji-picker/emoji-picker.js"></script>
  ```

import
: ```js
  import "/path/to/components/emoji-picker/emoji-picker.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/emoji-picker/emoji-picker.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/emoji-picker/examples/examples.html" }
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
