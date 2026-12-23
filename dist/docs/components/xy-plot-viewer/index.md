<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="xy-plot-viewer" library="components" size="1.25em"></tp-icon> XY plot viewer

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-xy-plot-viewer>` element lets you edit graph definitions and preview curves on coordinate axes.

<!-- tp-docgen:introduction:start -->
<tp-xy-plot-viewer show-code value="x-axis = [-6, 6]&#10;y-axis = [-2, 2]&#10;curve Sine = function(x, sin(x))"></tp-xy-plot-viewer>
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-xy-plot-viewer" src="/docs/components/xy-plot-viewer/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::::: tp-tabs
no content
: Start with a blank preview. Open **Code** to enter source text.

value attribute
: ```html
  <tp-xy-plot-viewer show-code value="x-axis = [-6, 6]&#10;y-axis = [-2, 2]&#10;curve Sine = function(x, sin(x))"></tp-xy-plot-viewer>
  ```

internal HTML
: Place plain source text directly inside `<tp-xy-plot-viewer>`. Use the internal script form for source containing HTML markup.

internal script
: ```html
  <tp-xy-plot-viewer show-code>
    <script type="tp/xy-plot">
      x-axis = [-6, 6]
      y-axis = [-2, 2]
      curve Sine = function(x, sin(x))
    </script>
  </tp-xy-plot-viewer>
  ```

external file
: ```html
  <tp-xy-plot-viewer src="/docs/components/xy-plot-viewer/examples/source.txt"></tp-xy-plot-viewer>
  ```

Javascript API
: ```js
  import "/components/xy-plot-viewer/xy-plot-viewer.js";

  const viewer = document.createElement("tp-xy-plot-viewer");
  viewer.setAttribute("show-code", "");
  viewer.value = "x-axis = [-6, 6]\ny-axis = [-2, 2]\ncurve Sine = function(x, sin(x))";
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
- To show only one axis, set `axis` to `horizontal` or `vertical`. Use `none` to hide both.
- To control grid lines, set `grid` to `both`, `horizontal`, `vertical` or `none`.
- To hide the curve labels below the graph, add `no-legend`.
- To show interactive graph settings, add `settings`.
- To name the preview, set `label` to a short description.
- To select a help manifest, set `data-tp-help-src` to its URL.
- To resolve relative links against another document, set `data-tp-markdown-source` to its URL.
- To specify the text direction, set `dir` to `ltr`, `rtl` or `auto`.
- To identify the content language, set `lang` to a language tag.

### Keyboard shortcuts

<kbd>Mod</kbd> means <kbd>Ctrl</kbd> on Windows and Linux, or <kbd>Cmd</kbd> on macOS.

- To render the current source while editing, press <kbd>Shift</kbd>+<kbd>Enter</kbd>.

### Authoring

Edit the [source for `tp-xy-plot`](#/components/xy-plot/index.md) and select **Run** to update the preview. **Reset** restores the original text.

Select the **XY plot** icon at the left of the toolbar to open the **XY plot cheat sheet**. You can keep it open while editing, resize it, or press <kbd>Esc</kbd> to close it. Call `showLanguageHelp()` to open it from JavaScript.

Use one directive per line. Adjust the axis limits or add a second curve with `curve Cosine = function(x, cos(x))`.

#### Mixing curve types

Omit the graph header to combine Cartesian, polar and parametric curves. Try changing the radii of the ellipse or the number of petals of the rose, then select **Run**.

```text
x-axis = [-5, 5]
y-axis = [-5, 5]

curve Sine = function(x, sin(x))
curve Rose = polar(t, 2*cos(3*t))
curve Ellipse = parametric(t, 3*cos(t), 2*sin(t))
```

Use `theta-axis` for the polar angle and `t-axis` for the ellipse parameter. Both default to `[0, 2*PI]`. Each curve can also specify its own `range`. The legacy headers remain supported for single-type plots.

### Programming

Read the current source with `viewer.getValue()`. Use `await viewer.setValue(source)` to replace it and update the preview.

#### From a programming language

Each program displays the **Basic usage** example for `tp-xy-plot-viewer`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/xy-plot-viewer/xy-plot-viewer.js"></script>
  ```

import
: ```js
  import "/path/to/components/xy-plot-viewer/xy-plot-viewer.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/xy-plot-viewer/xy-plot-viewer.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/xy-plot-viewer/examples/examples.html" }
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
@tp-dependency tp-xy-plot
@summary XY graph rendering component.
-->

- [`<tp-base>`](#/components/base/index.md) : Shared base class for tp-* components.
- [`<tp-divider>`](#/components/divider/index.md) : Visual separator for menus, dropdowns, toolbars, and layouts.
- [`<tp-drawer>`](#/components/drawer/index.md) : Drawer overlay component.
- [`<tp-fullscreen>`](#/components/fullscreen/index.md) : Fullscreen controller button.
- [`<tp-icon>`](#/components/icon/index.md) : SVG icon component with inline, URL, and registry sources.
- [`<tp-icon-button>`](#/components/icon-button/index.md) : Accessible icon button component.
- [`<tp-switcher>`](#/components/switcher/index.md) : Switches between horizontal and vertical layouts based on available space.
- [`<tp-toolbar>`](#/components/toolbar/index.md) : Sticky toolbar with start / center / end sections,
- [`<tp-xy-plot>`](#/components/xy-plot/index.md) : XY graph rendering component.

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
