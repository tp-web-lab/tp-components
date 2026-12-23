<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="lsystem-viewer" library="components" size="1.25em"></tp-icon> L-system viewer

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-lsystem-viewer>` element lets you edit rewriting rules and preview L-system fractals.

<!-- tp-docgen:introduction:start -->
<tp-lsystem-viewer show-code value="axiom: F&#10;iterations: 3&#10;angle: 60&#10;rule: F =&gt; F+F--F+F"></tp-lsystem-viewer>
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-lsystem-viewer" src="/docs/components/lsystem-viewer/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::::: tp-tabs
no content
: Start with a blank preview. Open **Code** to enter source text.

value attribute
: ```html
  <tp-lsystem-viewer show-code value="axiom: F&#10;iterations: 3&#10;angle: 60&#10;rule: F =&gt; F+F--F+F"></tp-lsystem-viewer>
  ```

internal HTML
: Place plain source text directly inside `<tp-lsystem-viewer>`. Use the internal script form for source containing HTML markup.

internal script
: ```html
  <tp-lsystem-viewer show-code>
    <script type="tp/lsystem">
      axiom: F
      iterations: 3
      angle: 60
      rule: F => F+F--F+F
    </script>
  </tp-lsystem-viewer>
  ```

external file
: ```html
  <tp-lsystem-viewer src="/docs/components/lsystem-viewer/examples/source.txt"></tp-lsystem-viewer>
  ```

Javascript API
: ```js
  import "/components/lsystem-viewer/lsystem-viewer.js";

  const viewer = document.createElement("tp-lsystem-viewer");
  viewer.setAttribute("show-code", "");
  viewer.value = "axiom: F\niterations: 3\nangle: 60\nrule: F => F+F--F+F";
  document.body.append(viewer);
  ```
:::::

The viewer uses the first available source in this order: **`src` → `value` → internal script → direct text**.

### Initial configuration

- To prevent edits to the source, add the boolean `readonly` attribute. Readers can still select and copy code and use the viewer controls.
- To load one or more source files, set `src` to a URL or comma-separated URLs.
- To supply the initial source directly, set `value` to the source text.
- To open the editor alongside the preview, add `show-code`.
- To display compact controls, add `lite`.
- To choose the layout, set `mode` to `default`, `lite` or `simple`.
- To override the number of rewrites, set `iterations` to an integer from 0 to 12.
- To adjust the turn, set `angle` to the angle in degrees.
- To change the segment length, set `step` to a positive number.
- To change playback speed, set `interval` to at least 100 milliseconds.
- To name the preview, set `label` to a short description.
- To select a help manifest, set `data-tp-help-src` to its URL.
- To resolve relative links against another document, set `data-tp-markdown-source` to its URL.
- To specify the text direction, set `dir` to `ltr`, `rtl` or `auto`.
- To identify the content language, set `lang` to a language tag.

### Keyboard shortcuts

<kbd>Mod</kbd> means <kbd>Ctrl</kbd> on Windows and Linux, or <kbd>Cmd</kbd> on macOS.

- To render the current source while editing, press <kbd>Shift</kbd>+<kbd>Enter</kbd>.

### Authoring

Edit the [source for `tp-lsystem`](#/components/lsystem/index.md) and select **Run** to update the preview. **Reset** restores the original text.

Select the **L-system** icon at the left of the toolbar to open the **L-system cheat sheet**. Expand a pattern to see its complete definition. Keep the drawer open while editing or press <kbd>Esc</kbd> to close it.

The axiom is the starting string. Each iteration replaces symbols according to the rules. Change the angle to see how turns affect the result.

### Programming

Open the cheat sheet with `viewer.showLanguageHelp()`. Read the current source with `viewer.getValue()`. Use `await viewer.setValue(source)` to replace it and update the preview.

#### From a programming language

Each program displays the **Basic usage** example for `tp-lsystem-viewer`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/lsystem-viewer/lsystem-viewer.js"></script>
  ```

import
: ```js
  import "/path/to/components/lsystem-viewer/lsystem-viewer.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/lsystem-viewer/lsystem-viewer.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/lsystem-viewer/examples/examples.html" }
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
@tp-dependency tp-lsystem
@summary Renders L-system fractals and explores their successive rewriting iterations.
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
- [`<tp-drawer>`](#/components/drawer/index.md) : Drawer overlay component.
- [`<tp-fullscreen>`](#/components/fullscreen/index.md) : Fullscreen controller button.
- [`<tp-icon>`](#/components/icon/index.md) : SVG icon component with inline, URL, and registry sources.
- [`<tp-icon-button>`](#/components/icon-button/index.md) : Accessible icon button component.
- [`<tp-lsystem>`](#/components/lsystem/index.md) : Renders L-system fractals and explores their successive rewriting iterations.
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
