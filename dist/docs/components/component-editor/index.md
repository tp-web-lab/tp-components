<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="component-editor" library="components" size="1.25em"></tp-icon> Component editor

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-component-editor>` element lets authors configure a component and preview their changes.

<!-- tp-docgen:introduction:start -->
<tp-component-editor tag="tp-button"></tp-component-editor>
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-component-editor" src="/docs/components/component-editor/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::: tp-tabs
no content
: ```html
  <tp-component-editor></tp-component-editor>
  ```

  Set `tag` to select a component to inspect.

  ```html
  <tp-component-editor tag="tp-button"></tp-component-editor>
  ```

value attribute
: This component does not use a `value` attribute for initial content.

internal HTML
: To supply an HTML example, use the internal script or external file shown in the following tabs.

internal script
: ```html
  <tp-component-editor>
    <script type="tp/html">
      <tp-button variant="brand" outlined>Try the attributes</tp-button>
    </script>
  </tp-component-editor>
  ```

  The component also accepts `tp/component-editor` and `tp/tp-component-editor`.

external file
: ```html
  <tp-component-editor src="/docs/components/component-editor/examples/button.html"></tp-component-editor>
  ```

Javascript API
: ```js
  import "/components/component-editor/component-editor.js";

  const component = document.createElement("tp-component-editor");
  component.setAttribute("tag", "tp-button");
  document.body.append(component);
  ```
:::

### Initial configuration

- To select the component, set `tag` to the custom element name.
- To override the default manifest, set `api-src` to its URL.
- To use a specific API manifest for component help, set `data-tp-help-src` to the manifest URL.
- To resolve relative help links against a source document, set `data-tp-markdown-source` to the document URL.
- To control the text direction, set `dir` to `ltr`, `rtl` or `auto`.
- To identify the language of the component content, set `lang` to a language tag such as `fr`.
- To load an external HTML example, set `src` to its URL.
- To synchronize changes made in the preview, add `demo`.

### Keyboard shortcuts

This component has no dedicated keyboard shortcuts.

### Authoring

For custom elements outside the TP library, the editor reads the attributes from the supplied HTML. Use **Add attribute** to create a field and the close button to remove one. An empty value keeps the attribute present. **Reset defaults** restores the original attributes and content. The preview needs the component library to render its behavior.

Under **Content**, choose **tp-textfield** for HTML (default), **tp-code-editor** for a choice of five markup languages or **tp-prose-editor** for visual editing. You can also call `await component.setContentEditor("tp-prose-editor")`. Switching editors preserves the current source until you edit it. Use the HTML editor for scripts and markup outside the visual editor’s supported schema.

The **Language** menu appears only for **tp-code-editor**. Choose HTML, AsciiDoc, LaTeX, Markdown or reStructuredText. To start in Markdown from JavaScript, call `await component.setContentLanguage("markdown")`. After editing, check that `await component.flushContent()` returns true before calling `getConfiguredHTML()`. The preview and the text field always use HTML.

Supply an HTML example with `src` or an internal script to start from existing content. Use `tag` to select the element to edit. After `tp-component-editor-ready`, call `getConfiguredHTML()` to retrieve the configured markup or `resetDefaults()` to restore the documented defaults. Use `renderPreview()` to reload initialization-only settings.

### Programming

#### From a programming language

Each program displays the **Basic usage** example for `tp-component-editor`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/component-editor/component-editor.js"></script>
  ```

import
: ```js
  import "/path/to/components/component-editor/component-editor.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/component-editor/component-editor.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/component-editor/examples/examples.html" }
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
@tp-dependency tp-button
@summary Button component that supports native button and link rendering.
-->
<!--
@tp-dependency tp-checkbox-list
@summary Transforms a list into a group of checkboxes.
-->
<!--
@tp-dependency tp-cluster
@summary Flexible cluster layout component.
-->
<!--
@tp-dependency tp-code-editor
@summary CodeMirror-based code editor component.
-->
<!--
@tp-dependency tp-datefield
@summary Native date field with labels, constraints, picker access, and clearing.
-->
<!--
@tp-dependency tp-html-viewer
@summary Interactive HTML viewer with editable source, live rendering, and DOM inspection.
-->
<!--
@tp-dependency tp-icon
@summary SVG icon component with inline, URL, and registry sources.
-->
<!--
@tp-dependency tp-icon-button
@summary Accessible icon button component.
-->
<!--
@tp-dependency tp-numberfield
@summary Numeric field with an optional native range slider.
-->
<!--
@tp-dependency tp-radio-list
@summary Transforms a list into a group of radio buttons.
-->
<!--
@tp-dependency tp-tabs
@summary Accessible tabs component with keyboard and reorder support.
-->
<!--
@tp-dependency tp-textfield
@summary Single-line and automatically growing multiline text field.
-->
<!--
@tp-dependency tp-timefield
@summary Native time field with labels, constraints, picker access, and clearing.
-->

- [`<tp-base>`](#/components/base/index.md) : Shared base class for tp-* components.
- [`<tp-button>`](#/components/button/index.md) : Button component that supports native button and link rendering.
- [`<tp-checkbox-list>`](#/components/checkbox-list/index.md) : Transforms a list into a group of checkboxes.
- [`<tp-cluster>`](#/components/cluster/index.md) : Flexible cluster layout component.
- [`<tp-code-editor>`](#/components/code-editor/index.md) : CodeMirror-based code editor component.
- [`<tp-datefield>`](#/components/datefield/index.md) : Native date field with labels, constraints, picker access, and clearing.
- [`<tp-html-viewer>`](#/components/html-viewer/index.md) : Interactive HTML viewer with editable source, live rendering, and DOM inspection.
- [`<tp-icon>`](#/components/icon/index.md) : SVG icon component with inline, URL, and registry sources.
- [`<tp-icon-button>`](#/components/icon-button/index.md) : Accessible icon button component.
- [`<tp-numberfield>`](#/components/numberfield/index.md) : Numeric field with an optional native range slider.
- [`<tp-radio-list>`](#/components/radio-list/index.md) : Transforms a list into a group of radio buttons.
- [`<tp-tabs>`](#/components/tabs/index.md) : Accessible tabs component with keyboard and reorder support.
- [`<tp-textfield>`](#/components/textfield/index.md) : Single-line and automatically growing multiline text field.
- [`<tp-timefield>`](#/components/timefield/index.md) : Native time field with labels, constraints, picker access, and clearing.

| Loaded on demand | Role |
| --- | --- |
| [`<tp-asciidoc>`](#/components/asciidoc/index.md) | Semantic AsciiDoc rendering component. |
| [`<tp-prose-editor>`](#/components/prose-editor/index.md) | ProseMirror-based rich text editor component. |
| [`<tp-restructuredtext>`](#/components/restructuredtext/index.md) | reStructuredText rendering component. |

### External

<!--
@credit tp-latex https://www.npmjs.com/package/@tp/tp-latex
@summary LaTeX.js conversion and patched TikZJax assets.
-->
<!--
@credit tp-utilities https://www.npmjs.com/package/@tp/tp-utilities
@summary Shared parsers, games and rendering utilities.
-->

- [tp-latex](https://www.npmjs.com/package/@tp/tp-latex) : LaTeX.js conversion and patched TikZJax assets.
- [tp-utilities](https://www.npmjs.com/package/@tp/tp-utilities) : Shared parsers, games and rendering utilities.
<!-- tp-docgen:dependencies:end -->
