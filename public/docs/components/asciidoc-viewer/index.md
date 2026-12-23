<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="asciidoc-viewer" library="components" size="1.25em"></tp-icon> AsciiDoc viewer

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-asciidoc-viewer>` element provides an interactive AsciiDoc viewer with editable source and parser outputs.

<!-- tp-docgen:introduction:start -->
``` raw html
<tp-asciidoc-viewer>
        <script type="tp/asciidoc">
          = Live AsciiDoc
          :showtitle:

          Edit this source and select *Run*.
        </script>
      </tp-asciidoc-viewer>
```
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-asciidoc-viewer" src="/docs/components/asciidoc-viewer/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::: tp-tabs
no content
: ```html
  <tp-asciidoc-viewer></tp-asciidoc-viewer>
  ```

value attribute
: This component does not use a `value` attribute for initial content.

internal HTML
: Direct child text is read as source. Use an internal script to preserve literal markup.

internal script
: ```html
  <tp-asciidoc-viewer>
    <script type="tp/asciidoc">
      = Live AsciiDoc
      :showtitle:

      Edit this source and select *Run*.

      * First item
      * Second item
    </script>
  </tp-asciidoc-viewer>
  ```
  The internal script may use `type="tp/asciidoc"` (recommended) or
  `type="tp/asciidoc-viewer"`. It prevents the browser from interpreting
  the AsciiDoc source as HTML before the component is initialized.

  Consecutive titled example blocks become independently selectable examples. The block title is
  used as the selector label and the block content becomes the editable source.

  ```html
  <tp-asciidoc-viewer>
    <script type="tp/asciidoc">
      .Paragraph and list
      ====
      A paragraph with *strong text* and _emphasis_.

      * Alpha
      * Beta
      ====

      .Table
      ====
      |===
      | Language | Purpose

      | AsciiDoc
      | Technical writing

      | HTML
      | Web documents
      |===
      ====
    </script>
  </tp-asciidoc-viewer>
  ```

  The component also accepts `tp/asciidoc-viewer` and `tp/tp-asciidoc-viewer`.

external file
: ```html
  <tp-asciidoc-viewer src="./example.adoc"></tp-asciidoc-viewer>
  ```
  Relative URLs are resolved from the current documentation source.

  The **src** attribute also accepts a comma-separated list of files. Each file becomes a
  selectable example and its file name is used as the label.

  ```html
  <tp-asciidoc-viewer src="./introduction.adoc, ./tables.adoc"></tp-asciidoc-viewer>
  ```

Javascript API
: ```js
  import "/components/asciidoc-viewer/asciidoc-viewer.js";

  const component = document.createElement("tp-asciidoc-viewer");
  const script = document.createElement("script");
  script.setAttribute("type", "tp/asciidoc");
  script.textContent = "= Live AsciiDoc\n:showtitle:\n\nEdit this source and select *Run*.";
  component.append(script);
  document.body.append(component);
  ```
:::

### Initial configuration

- To prevent edits to the source, add the boolean `readonly` attribute. Readers can still select and copy code and use the viewer controls.
- To open the compact viewer, add the boolean `lite` attribute.
- To choose the presentation mode, set `mode` to `default`, `lite` or `simple`.
- To show the source alongside the rendered output on load, add the boolean `show-code` attribute.
- To load AsciiDoc examples, set `src` to one URL or a comma-separated list of URLs.
- To use a specific API manifest for component help, set `data-tp-help-src` to the manifest URL.
- To resolve relative help links against a source document, set `data-tp-markdown-source` to the document URL.
- To control the text direction, set `dir` to `ltr`, `rtl` or `auto`.
- To identify the language of the component content, set `lang` to a language tag such as `fr`.

### Keyboard shortcuts

<kbd>Mod</kbd> means <kbd>Ctrl</kbd> on Windows and Linux, or <kbd>Cmd</kbd> on macOS.

- To run the current source from the viewer, including while editing code, press <kbd>Shift</kbd>+<kbd>Enter</kbd>.

### Authoring

#### External source (`src`)

`src` accepts the URL of an external source file, or comma-separated URLs of example files. The viewer loads these examples into its source editor and renders them with its markup parser. The default is an empty string.

#### Lite viewer

Add `lite` for a compact viewer that processes only the first example and initially displays
only its rendered HTML. Its single toolbar toggles the code and output panes independently and
provides Reset and Run commands.

```html
<tp-asciidoc-viewer lite>
  <script type="tp/asciidoc">
    Hello *AsciiDoc*.
  </script>
</tp-asciidoc-viewer>
```

<tp-asciidoc-viewer lite>
  <script type="tp/asciidoc">
    Hello *AsciiDoc*.
  </script>
</tp-asciidoc-viewer>

#### Presentation mode

Set `mode="default"` for the standard viewer, `mode="lite"` for the compact presentation, or `mode="simple"` for only the source editor and rendered output. Simple mode always shows both panes, hides the viewer toolbar and uses <kbd>Shift</kbd>+<kbd>Enter</kbd> to run the edited source. The panes adapt to the available width.

The historical boolean `lite` attribute remains an alias for `mode="lite"` when `mode` is absent. An explicit `mode` takes precedence; unsupported values use `default`. Changing the mode preserves the current editable source.

Lite and simple modes display one example and its rendered output, without generated-HTML or structure controls.

### Programming

#### From a programming language

Each program displays the **Basic usage** example for `tp-asciidoc-viewer`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/asciidoc-viewer/asciidoc-viewer.js"></script>
  ```

import
: ```js
  import "/path/to/components/asciidoc-viewer/asciidoc-viewer.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/asciidoc-viewer/asciidoc-viewer.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/asciidoc-viewer/examples/examples.html" }
:::

<!-- -->
<!-- tp-docgen:dependencies:start -->
## Dependencies

All tp-components and external tools used by this component are loaded automatically by this component if they have not already been loaded by another component.

### Internal

<!--
@tp-dependency tp-asciidoc
@summary Semantic AsciiDoc rendering component.
-->
<!--
@tp-dependency tp-base
@summary Shared base class for tp-* components.
-->
<!--
@tp-dependency tp-divider
@summary Visual separator for menus, dropdowns, toolbars, and layouts.
-->
<!--
@tp-dependency tp-fullscreen
@summary Fullscreen controller button.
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
@tp-dependency tp-object-tree
@summary Specialized tree for inspecting JavaScript values.
-->
<!--
@tp-dependency tp-switcher
@summary Switches between horizontal and vertical layouts based on available space.
-->
<!--
@tp-dependency tp-toolbar
@summary Sticky toolbar with start / center / end sections,
-->

- [`<tp-asciidoc>`](#/components/asciidoc/index.md) : Semantic AsciiDoc rendering component.
- [`<tp-base>`](#/components/base/index.md) : Shared base class for tp-* components.
- [`<tp-divider>`](#/components/divider/index.md) : Visual separator for menus, dropdowns, toolbars, and layouts.
- [`<tp-fullscreen>`](#/components/fullscreen/index.md) : Fullscreen controller button.
- [`<tp-html-viewer>`](#/components/html-viewer/index.md) : Interactive HTML viewer with editable source, live rendering, and DOM inspection.
- [`<tp-icon>`](#/components/icon/index.md) : SVG icon component with inline, URL, and registry sources.
- [`<tp-icon-button>`](#/components/icon-button/index.md) : Accessible icon button component.
- [`<tp-object-tree>`](#/components/object-tree/index.md) : Specialized tree for inspecting JavaScript values.
- [`<tp-switcher>`](#/components/switcher/index.md) : Switches between horizontal and vertical layouts based on available space.
- [`<tp-toolbar>`](#/components/toolbar/index.md) : Sticky toolbar with start / center / end sections,

| Loaded on demand | Role |
| --- | --- |
| [`<tp-code-editor>`](#/components/code-editor/index.md) | CodeMirror-based code editor component. |
| [`<tp-restructuredtext>`](#/components/restructuredtext/index.md) | reStructuredText rendering component. |

### External

<!--
@credit tp-utilities https://www.npmjs.com/package/@tp/tp-utilities
@summary Shared parsers, games and rendering utilities.
-->

- [tp-utilities](https://www.npmjs.com/package/@tp/tp-utilities) : Shared parsers, games and rendering utilities.
<!-- tp-docgen:dependencies:end -->
