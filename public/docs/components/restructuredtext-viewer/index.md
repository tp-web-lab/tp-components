<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="restructuredtext-viewer" library="components" size="1.25em"></tp-icon> reStructuredText viewer

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-restructuredtext-viewer>` element provides an interactive reStructuredText viewer with editable source and parser outputs.

<!-- tp-docgen:introduction:start -->
``` raw html
<tp-restructuredtext-viewer>
        <script type="tp/restructuredtext">
          Live reStructuredText
          =====================

          Edit this source and select **Run**.

          * First item
          * Second item
        </script>
      </tp-restructuredtext-viewer>
```
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-restructuredtext-viewer" src="/docs/components/restructuredtext-viewer/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::: tp-tabs
no content
: ```html
  <tp-restructuredtext-viewer></tp-restructuredtext-viewer>
  ```

value attribute
: This component does not use a `value` attribute for initial content.

internal HTML
: Direct child text is read as source. Use an internal script to preserve literal markup.

internal script
: ```html
  <tp-restructuredtext-viewer>
    <script type="tp/restructuredtext">
      Live reStructuredText
      =====================

      Edit this source and select **Run**.

      * First item
      * Second item
    </script>
  </tp-restructuredtext-viewer>
  ```
  The internal script may use `type="tp/restructuredtext"` (recommended) or
  `type="tp/restructuredtext-viewer"`. It prevents the browser from
  interpreting the source as HTML before the component is initialized.

  Consecutive `.. example:: Label` directives become independently selectable examples. The
  directive argument is used as the selector label and its content becomes the editable source.

  ```html
  <tp-restructuredtext-viewer>
    <script type="tp/restructuredtext">
      .. example:: Paragraph and list

         A paragraph with **strong text** and *emphasis*.

         * Alpha
         * Beta

      .. example:: Table

         ================  =================
         Language          Purpose
         ================  =================
         reStructuredText  Technical writing
         HTML              Web documents
         ================  =================
    </script>
  </tp-restructuredtext-viewer>
  ```

  The component also accepts `tp/restructuredtext-viewer` and `tp/tp-restructuredtext-viewer`.

external file
: ```html
  <tp-restructuredtext-viewer src="./example.rst"></tp-restructuredtext-viewer>
  ```
  Relative URLs are resolved from the current documentation source.

  The **src** attribute also accepts a comma-separated list of files. Each file becomes a
  selectable example and its file name is used as the label.

  ```html
  <tp-restructuredtext-viewer
    src="./introduction.rst, ./tables.rst"
  ></tp-restructuredtext-viewer>
  ```

Javascript API
: ```js
  import "/components/restructuredtext-viewer/restructuredtext-viewer.js";

  const component = document.createElement("tp-restructuredtext-viewer");
  const script = document.createElement("script");
  script.setAttribute("type", "tp/restructuredtext");
  script.textContent = "Live reStructuredText\n=====================\n\nEdit this source and select **Run**.\n\n* First item\n* Second item";
  component.append(script);
  document.body.append(component);
  ```
:::

### Initial configuration

- To prevent edits to the source, add the boolean `readonly` attribute. Readers can still select and copy code and use the viewer controls.
- To run standard Python doctest blocks in rendered output, add the boolean `doctest` attribute.
- To open the compact viewer, add the boolean `lite` attribute.
- To choose the presentation mode, set `mode` to `default`, `lite` or `simple`.
- To show the source alongside the rendered output on load, add the boolean `show-code` attribute.
- To load reStructuredText examples, set `src` to one URL or a comma-separated list of URLs.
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
<tp-restructuredtext-viewer lite>
  <script type="tp/restructuredtext">
    Hello **reStructuredText**.
  </script>
</tp-restructuredtext-viewer>
```

<tp-restructuredtext-viewer lite>
  <script type="tp/restructuredtext">
    Hello **reStructuredText**.
  </script>
</tp-restructuredtext-viewer>

#### Python doctests

Add `doctest` to execute standard Python doctest blocks in the rendered panel. The check remains
opt-in because it executes the Python prompts contained in the reStructuredText source.

```html
<tp-restructuredtext-viewer lite doctest>
  <script type="tp/restructuredtext">
    >>> print(6 * 7)
    42
  </script>
</tp-restructuredtext-viewer>
```

#### Presentation mode

Set `mode="default"` for the standard viewer, `mode="lite"` for the compact presentation, or `mode="simple"` for only the source editor and rendered output. Simple mode always shows both panes, hides the viewer toolbar and uses <kbd>Shift</kbd>+<kbd>Enter</kbd> to run the edited source. The panes adapt to the available width.

The historical boolean `lite` attribute remains an alias for `mode="lite"` when `mode` is absent. An explicit `mode` takes precedence; unsupported values use `default`. Changing the mode preserves the current editable source.

Lite and simple modes display one example and its rendered output, without generated-HTML or structure controls.

### Programming

#### From a programming language

Each program displays the **Basic usage** example for `tp-restructuredtext-viewer`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/restructuredtext-viewer/restructuredtext-viewer.js"></script>
  ```

import
: ```js
  import "/path/to/components/restructuredtext-viewer/restructuredtext-viewer.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/restructuredtext-viewer/restructuredtext-viewer.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/restructuredtext-viewer/examples/examples.html" }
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
@tp-dependency tp-restructuredtext
@summary reStructuredText rendering component.
-->
<!--
@tp-dependency tp-switcher
@summary Switches between horizontal and vertical layouts based on available space.
-->
<!--
@tp-dependency tp-toolbar
@summary Sticky toolbar with start / center / end sections,
-->

- [`<tp-base>`](#/components/base/index.md) : Shared base class for tp-* components.
- [`<tp-divider>`](#/components/divider/index.md) : Visual separator for menus, dropdowns, toolbars, and layouts.
- [`<tp-fullscreen>`](#/components/fullscreen/index.md) : Fullscreen controller button.
- [`<tp-html-viewer>`](#/components/html-viewer/index.md) : Interactive HTML viewer with editable source, live rendering, and DOM inspection.
- [`<tp-icon>`](#/components/icon/index.md) : SVG icon component with inline, URL, and registry sources.
- [`<tp-icon-button>`](#/components/icon-button/index.md) : Accessible icon button component.
- [`<tp-object-tree>`](#/components/object-tree/index.md) : Specialized tree for inspecting JavaScript values.
- [`<tp-restructuredtext>`](#/components/restructuredtext/index.md) : reStructuredText rendering component.
- [`<tp-switcher>`](#/components/switcher/index.md) : Switches between horizontal and vertical layouts based on available space.
- [`<tp-toolbar>`](#/components/toolbar/index.md) : Sticky toolbar with start / center / end sections,

| Loaded on demand | Role |
| --- | --- |
| [`<tp-asciidoc>`](#/components/asciidoc/index.md) | Semantic AsciiDoc rendering component. |
| [`<tp-code-editor>`](#/components/code-editor/index.md) | CodeMirror-based code editor component. |

### External

<!--
@credit tp-restructuredtext https://www.npmjs.com/package/@tp/tp-restructuredtext
@summary reStructuredText parsing and rendering.
-->
<!--
@credit tp-utilities https://www.npmjs.com/package/@tp/tp-utilities
@summary Shared parsers, games and rendering utilities.
-->

- [tp-restructuredtext](https://www.npmjs.com/package/@tp/tp-restructuredtext) : reStructuredText parsing and rendering.
- [tp-utilities](https://www.npmjs.com/package/@tp/tp-utilities) : Shared parsers, games and rendering utilities.
<!-- tp-docgen:dependencies:end -->
