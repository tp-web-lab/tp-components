<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="turtle-viewer" library="components" size="1.25em"></tp-icon> Turtle viewer

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-turtle-viewer>` element lets you edit Turtle programs and preview their drawings.

<!-- tp-docgen:introduction:start -->
<tp-turtle-viewer show-code value="repeat(3) {&#10;  forward 100&#10;  right 120&#10;}"></tp-turtle-viewer>
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-turtle-viewer" src="/docs/components/turtle-viewer/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::::: tp-tabs
no content
: Start with a blank drawing. Open **Code** to enter a program.

value attribute
: ```html
  <tp-turtle-viewer show-code value="repeat(3) {&#10;  forward 100&#10;  right 120&#10;}"></tp-turtle-viewer>
  ```

internal HTML
: Use an internal script for inline source. The next tab shows the accepted script type.

internal script
: ```html
  <tp-turtle-viewer show-code>
    <script type="tp/turtle">
      repeat(3) {
        forward 100
        right 120
      }
    </script>
  </tp-turtle-viewer>
  ```

external file
: ```html
  <tp-turtle-viewer src="/docs/components/turtle-viewer/examples/triangle.txt"></tp-turtle-viewer>
  ```

Javascript API
: ```js
  import "/components/turtle-viewer/turtle-viewer.js";

  const viewer = document.createElement("tp-turtle-viewer");
  viewer.setAttribute("show-code", "");
  viewer.value = "repeat(3) {\n  forward 100\n  right 120\n}";
  document.body.append(viewer);
  ```
:::::

### Initial configuration

- To prevent edits to the source, add the boolean `readonly` attribute. Readers can still select and copy code and use the viewer controls.
- To load one or more programs, set `src` to a URL or comma-separated URLs.
- To supply the initial program directly, set `value` to the Turtle instructions.
- To open the editor alongside the drawing, add `show-code`.
- To display compact controls, add `lite`.
- To choose the layout, set `mode` to `default`, `lite` or `simple`.
- To set the drawing width in SVG units, set `width` to a positive number.
- To set the drawing height in SVG units, set `height` to a positive number.
- To color the drawing background, set `background` to a CSS color.
- To add a caption, set `label` to the caption text.
- To label the replay button, set `replay-label` to the button text.
- To label the image export menu, set `save-label` to the menu text.
- To choose the image filename, set `download-name` to the filename.
- To select a help manifest, set `data-tp-help-src` to its URL.
- To resolve relative links against another document, set `data-tp-markdown-source` to its URL.
- To specify the text direction, set `dir` to `ltr`, `rtl` or `auto`.
- To identify the content language, set `lang` to a language tag.

### Keyboard shortcuts

<kbd>Mod</kbd> means <kbd>Ctrl</kbd> on Windows and Linux, or <kbd>Cmd</kbd> on macOS.

- To draw the current program while editing, press <kbd>Shift</kbd>+<kbd>Enter</kbd>.

### Authoring

Select the **Turtle** icon at the left of the toolbar to open the **Turtle cheat sheet**. Each program runs independently. Keep the drawer open while editing or press <kbd>Esc</kbd> to close it.

Use **Replay** on the left to restart the drawing. **Save image** on the right exports the complete drawing as SVG, PNG or WebP.

The viewer uses the first available source in this order: **`src` → `value` → internal script → direct text**.

Enter only [Turtle instructions](#/components/turtle/index.md) in the editor. Try changing the loop count to 4 and the turn to 90 degrees. Select **Run** to draw a square, **Replay** to watch the steps, or **Reset** to restore the triangle.

### Programming

Open the cheat sheet with `viewer.showLanguageHelp()`. Read the current program with `viewer.getValue()`. Use `await viewer.setValue(source)` to replace it and update the drawing.

#### From a programming language

Each program displays the **Basic usage** example for `tp-turtle-viewer`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/turtle-viewer/turtle-viewer.js"></script>
  ```

import
: ```js
  import "/path/to/components/turtle-viewer/turtle-viewer.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/turtle-viewer/turtle-viewer.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/turtle-viewer/examples/examples.html" }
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
@tp-dependency tp-drawer
@summary Drawer overlay component.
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
@tp-dependency tp-switcher
@summary Switches between horizontal and vertical layouts based on available space.
-->
<!--
@tp-dependency tp-toolbar
@summary Sticky toolbar with start / center / end sections,
-->
<!--
@tp-dependency tp-turtle
@summary Turtle DSL rendering component.
-->

- [`<tp-base>`](#/components/base/index.md) : Shared base class for tp-* components.
- [`<tp-divider>`](#/components/divider/index.md) : Visual separator for menus, dropdowns, toolbars, and layouts.
- [`<tp-drawer>`](#/components/drawer/index.md) : Drawer overlay component.
- [`<tp-fullscreen>`](#/components/fullscreen/index.md) : Fullscreen controller button.
- [`<tp-icon>`](#/components/icon/index.md) : SVG icon component with inline, URL, and registry sources.
- [`<tp-icon-button>`](#/components/icon-button/index.md) : Accessible icon button component.
- [`<tp-switcher>`](#/components/switcher/index.md) : Switches between horizontal and vertical layouts based on available space.
- [`<tp-toolbar>`](#/components/toolbar/index.md) : Sticky toolbar with start / center / end sections,
- [`<tp-turtle>`](#/components/turtle/index.md) : Turtle DSL rendering component.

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
