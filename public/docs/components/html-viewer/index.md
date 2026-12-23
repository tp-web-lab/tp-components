<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="html-viewer" library="components" size="1.25em"></tp-icon> HTML viewer

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-html-viewer>` element provides an interactive HTML viewer with editable source, live rendering, and DOM inspection.

<!-- tp-docgen:introduction:start -->
``` raw html
<tp-html-viewer>
  <script type="tp/html">
<h2>Hello, HTML!</h2>
<p>This preview renders <strong>HTML content</strong>.</p>
  </script>
</tp-html-viewer>
```
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-html-viewer" src="/docs/components/html-viewer/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::: tp-tabs
no content
: ```html
  <tp-html-viewer></tp-html-viewer>
  ```

value attribute
: This component does not use a `value` attribute for initial content.

internal HTML
: Place the HTML to preview directly inside `<tp-html-viewer>`.

  ```html
  <tp-html-viewer><p>Hello, world!</p></tp-html-viewer>
  ```

internal script
: ```html
  <tp-html-viewer>
    <script type="tp/html">
      <h2>Live HTML</h2>
      <p>Edit this source and select <strong>Run</strong>.</p>
    </script>
  </tp-html-viewer>
  ```
  The internal script may use `type="tp/html"` (recommended) or its viewer-specific alias
  `type="tp/html-viewer"`.

  Consecutive `div[role="example"]` elements become independently selectable examples. Use the
  `label` attribute to define the selector label.

  ```html
  <tp-html-viewer>
    <script type="tp/html">
      <div role="example" label="Paragraph">
        <p>A paragraph with <strong>strong text</strong>.</p>
      </div>

      <div role="example" label="Button">
        <button type="button">Continue</button>
      </div>
    </script>
  </tp-html-viewer>
  ```

  The component also accepts `tp/html-viewer` and `tp/tp-html-viewer`.

external file
: ```html
  <tp-html-viewer src="./example.html"></tp-html-viewer>
  ```
  Relative URLs inside the loaded document are resolved from the external file directory.

Javascript API
: ```js
  import "/components/html-viewer/html-viewer.js";

  const component = document.createElement("tp-html-viewer");
  const script = document.createElement("script");
  script.setAttribute("type", "tp/html");
  script.textContent = "<h2>Hello, HTML!</h2>\n<p>This preview renders <strong>HTML content</strong>.</p>";
  component.append(script);
  document.body.append(component);
  ```
:::

### Initial configuration

- To prevent edits to the source, add the boolean `readonly` attribute. Readers can still select and copy code and use the viewer controls.
- To run scripts in the rendered example, add the boolean `allow-script` attribute.
- To open the compact viewer, add the boolean `lite` attribute.
- To choose the presentation mode, set `mode` to `default`, `lite` or `simple`.
- To disable automatic tp-loader injection when the example manages its own imports, add the boolean `no-loader` attribute.
- To show the source alongside the rendered output on load, add the boolean `show-code` attribute.
- To load an HTML example, set `src` to its URL.
- To use a specific API manifest for component help, set `data-tp-help-src` to the manifest URL.
- To resolve relative help links against a source document, set `data-tp-markdown-source` to the document URL.
- To control the text direction, set `dir` to `ltr`, `rtl` or `auto`.
- To identify the language of the component content, set `lang` to a language tag such as `fr`.

### Keyboard shortcuts

<kbd>Mod</kbd> means <kbd>Ctrl</kbd> on Windows and Linux, or <kbd>Cmd</kbd> on macOS.

- To run the current source from the viewer, including while editing code, press <kbd>Shift</kbd>+<kbd>Enter</kbd>.

### Authoring

#### External source (`src`)

`src` is the URL of the HTML source file to load, edit and render in the viewer. The default is an empty string.

#### Source comments

HTML comments are preserved by default in the editable source, including commented-out elements and comments inside templates. They remain comments in the rendered document. This applies to inline sources, external files and named examples; `preserve-source` is not required.

Use `preserve-source` only when the example needs to retain its source formatting and bypass the usual runtime-markup cleanup. Without it, generated controls are still removed while authored comments are kept.

#### Lite viewer

Add `lite` for a compact viewer that processes only the first example and initially displays
only its rendered HTML. Its single toolbar toggles the code and output panes independently and
provides Reset and Run commands.

```html
<tp-html-viewer lite>
  <script type="tp/html"><p>Hello <strong>HTML</strong>.</p></script>
</tp-html-viewer>
```

<tp-html-viewer lite>
  <script type="tp/html"><p>Hello <strong>HTML</strong>.</p></script>
</tp-html-viewer>

#### Manually imported components

Add `no-loader` when an executable example imports every dependency itself or defines a tutorial-only `tp-*` element in its script. This prevents the viewer from asking `tp-loader` to locate a production component module for that local tag.

```html
<tp-html-viewer allow-script no-loader>
  <!-- The example script imports or defines every component it uses. -->
</tp-html-viewer>
```

#### Presentation mode

Set `mode="default"` for the standard viewer, `mode="lite"` for the compact presentation, or `mode="simple"` for only the source editor and rendered output. Simple mode always shows both panes, hides the viewer toolbar and uses <kbd>Shift</kbd>+<kbd>Enter</kbd> to run the edited source. The panes adapt to the available width.

The historical boolean `lite` attribute remains an alias for `mode="lite"` when `mode` is absent. An explicit `mode` takes precedence; unsupported values use `default`. Changing the mode preserves the current editable source.

Lite and simple modes display one example and its rendered output, without generated-HTML or structure controls.

### Programming

#### From a programming language

Each program displays the **Basic usage** example for `tp-html-viewer`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/html-viewer/html-viewer.js"></script>
  ```

import
: ```js
  import "/path/to/components/html-viewer/html-viewer.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/html-viewer/html-viewer.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/html-viewer/examples/examples.html" }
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

- [`<tp-base>`](#/components/base/index.md) : Shared base class for tp-* components.
- [`<tp-divider>`](#/components/divider/index.md) : Visual separator for menus, dropdowns, toolbars, and layouts.
- [`<tp-fullscreen>`](#/components/fullscreen/index.md) : Fullscreen controller button.
- [`<tp-icon>`](#/components/icon/index.md) : SVG icon component with inline, URL, and registry sources.
- [`<tp-icon-button>`](#/components/icon-button/index.md) : Accessible icon button component.
- [`<tp-object-tree>`](#/components/object-tree/index.md) : Specialized tree for inspecting JavaScript values.
- [`<tp-switcher>`](#/components/switcher/index.md) : Switches between horizontal and vertical layouts based on available space.
- [`<tp-toolbar>`](#/components/toolbar/index.md) : Sticky toolbar with start / center / end sections,

| Loaded on demand | Role |
| --- | --- |
| [`<tp-asciidoc>`](#/components/asciidoc/index.md) | Semantic AsciiDoc rendering component. |
| [`<tp-code-editor>`](#/components/code-editor/index.md) | CodeMirror-based code editor component. |
| [`<tp-restructuredtext>`](#/components/restructuredtext/index.md) | reStructuredText rendering component. |

### External

<!--
@credit tp-utilities https://www.npmjs.com/package/@tp/tp-utilities
@summary Shared parsers, games and rendering utilities.
-->

- [tp-utilities](https://www.npmjs.com/package/@tp/tp-utilities) : Shared parsers, games and rendering utilities.
<!-- tp-docgen:dependencies:end -->
