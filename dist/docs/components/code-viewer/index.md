<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="code-viewer" library="components" size="1.25em"></tp-icon> Code viewer

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-code-viewer>` element opens the markup converter on the source language of a document.

<!-- tp-docgen:introduction:start -->
<p id="sample-code">View the HTML of this paragraph.</p>
<tp-code-viewer for="#sample-code"></tp-code-viewer>
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-code-viewer" src="/docs/components/code-viewer/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::::: tp-tabs
no content
: ```html
  <tp-code-viewer></tp-code-viewer>
  ```

value attribute
: This button does not read a value.

internal script
: This component does not read its initial content from an internal script.

external file
: This component does not load its initial content from an external file.

Javascript API
: ```js
  import "/components/code-viewer/code-viewer.js";

  const component = document.createElement("tp-code-viewer");
  document.body.append(component);
  ```
:::::

### Initial configuration

- To choose a document, set `for` to its CSS selector. By default the nearest page component or the current page is used.
- To use a specific API manifest for component help, set `data-tp-help-src` to the manifest URL.
- To resolve relative help links against a source document, set `data-tp-markdown-source` to the document URL.
- To control the text direction, set `dir` to `ltr`, `rtl` or `auto`.
- To identify the language of the component content, set `lang` to a language tag such as `fr`.

### Keyboard shortcuts

<kbd>Mod</kbd> means <kbd>Ctrl</kbd> on Windows and Linux, or <kbd>Cmd</kbd> on macOS.

- To activate the button, press <kbd>Enter</kbd>/<kbd>Space</kbd>.

### Authoring

The [markup converter](../markup-converter/index.md) opens with the source and preview side by side. For a single-page or multi-page document, the selected tab matches the original HTML, AsciiDoc, LaTeX, Markdown or reStructuredText source, including when a pre-rendered HTML page is displayed. Switch tabs to compare the other formats.

For a regular element, `for` selects the element whose HTML you want to inspect. Editing this copy does not change the element.

```html
<p id="sample-code">View the HTML of this paragraph.</p>
<tp-code-viewer for="#sample-code"></tp-code-viewer>
```

### Programming

#### Importing

::: tp-tabs
script
: Autoloading:

  ```html
  <script type="module" src="tp-loader.js"></script>
  ```

  Cherry picking:

  ```html
  <script type="module" src="/path/to/components/code-viewer/code-viewer.js"></script>
  ```

import
: ```js
  import "/path/to/components/code-viewer/code-viewer.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/code-viewer/code-viewer.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/code-viewer/examples/examples.html" }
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
@tp-dependency tp-drawer
@summary Drawer overlay component.
-->
<!--
@tp-dependency tp-icon-button
@summary Accessible icon button component.
-->

- [`<tp-base>`](#/components/base/index.md) : Shared base class for tp-* components.
- [`<tp-drawer>`](#/components/drawer/index.md) : Drawer overlay component.
- [`<tp-icon-button>`](#/components/icon-button/index.md) : Accessible icon button component.

| Loaded on demand | Role |
| --- | --- |
| [`<tp-code-editor>`](#/components/code-editor/index.md) | CodeMirror-based code editor component. |
| [`<tp-markup-converter>`](#/components/markup-converter/index.md) | Provides bidirectional document conversion between HTML, [tp-asciidoc](http://127.0.0.1:4323/), [tp-latex](http://127.0.0.1:4325/), [tp-markdown](http://127.0.0.1:4322/) and [tp-restructuredtext](http://127.0.0.1:4324/), with editable code and rendered previews. |

### External

<!--
@credit tp-utilities https://www.npmjs.com/package/@tp/tp-utilities
@summary Shared parsers, games and rendering utilities.
-->

- [tp-utilities](https://www.npmjs.com/package/@tp/tp-utilities) : Shared parsers, games and rendering utilities.
<!-- tp-docgen:dependencies:end -->
