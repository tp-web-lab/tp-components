<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="math-viewer" library="components" size="1.25em"></tp-icon> Math viewer

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-math-viewer>` element displays editable LaTeX or AsciiMath source alongside its typeset formula.

<!-- tp-docgen:introduction:start -->
``` raw html
<tp-math-viewer show-code displaystyle><script type="tp/math">\frac{1}{2}+\frac{1}{3}=\frac{5}{6}</script></tp-math-viewer>
```
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-math-viewer" src="/docs/components/math-viewer/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::::: tp-tabs
no content
: ```html
  <tp-math-viewer></tp-math-viewer>
  ```

value attribute
: Set `value` to an expression such as `x^2 + y^2 = r^2` without surrounding delimiters.

internal HTML
: Place plain source text directly inside `<tp-math-viewer>`. Use the internal script form for source containing HTML markup.

internal script
: Put the expression in a child `script[type="tp/math"]` to preserve backslashes. The viewer also accepts `tp/txt`, `tp/math-viewer` and `tp/tp-math-viewer`.

external file
: Set `src` to [formula.tex](examples/formula.tex) or to a comma-separated list of source URLs. A file takes precedence over `value`, followed by the internal script and direct text.

Javascript API
: ```js
  import "/components/math-viewer/math-viewer.js";

  const component = document.createElement("tp-math-viewer");
  component.value = "x^2 + y^2 = r^2";
  component.displaystyle = true;
  component.setAttribute("show-code", "");
  document.body.append(component);
  ```
:::::

### Initial configuration

- To prevent edits to the source, add the boolean `readonly` attribute. Readers can still select and copy code and use the viewer controls.
- To supply the initial source directly, set `value` to the initial expression without delimiters.
- To choose the input syntax, set `notation` to `latexmath` (default) or `asciimath`. The **LaTeXMath ⇄** or **AsciiMath ⇄** toolbar button calls `toggleNotation()` to reinterpret the current source without translating it.
- To center the expression and use display style, add the boolean `displaystyle` attribute.
- To describe the formula, set `label` to a readable description of the formula.
- To open the compact viewer, add the boolean `lite` attribute.
- To choose the presentation mode, set `mode` to `default`, `lite` or `simple`.
- To show the source alongside the rendered output on load, add the boolean `show-code` attribute.
- To load formula examples, set `src` to one URL or a comma-separated list of URLs.
- To use a specific API manifest for component help, set `data-tp-help-src` to the manifest URL.
- To resolve relative help links against a source document, set `data-tp-markdown-source` to the document URL.
- To control the text direction, set `dir` to `ltr`, `rtl` or `auto`.
- To identify the language of the component content, set `lang` to a language tag such as `fr`.

### Keyboard shortcuts

<kbd>Mod</kbd> means <kbd>Ctrl</kbd> on Windows and Linux, or <kbd>Cmd</kbd> on macOS.

- To run the current source from the viewer, including while editing code, press <kbd>Shift</kbd>+<kbd>Enter</kbd>.

### Authoring

#### Presentation mode

Enter one expression without surrounding delimiters. The preview uses [`<tp-math>`](../math/index.md). Select **Run** or press <kbd>Shift</kbd>+<kbd>Enter</kbd> to render edits. **Reset** restores the original expression.

Use `notation` to choose the syntax and `mode` to choose the viewer layout. For example, try AsciiMath with a square root and a fraction.

```html
<tp-math-viewer show-code displaystyle notation="asciimath" value="sqrt(x^2+y^2)/2"></tp-math-viewer>
```

Use `getValue()` to read edits, `setValue(source)` to replace the expression and `run()` to render the current source.

Set `mode="default"` for the standard viewer, `mode="lite"` for the compact presentation, or `mode="simple"` for only the source editor and rendered output. Simple mode always shows both panes, hides the viewer toolbar and uses <kbd>Shift</kbd>+<kbd>Enter</kbd> to run the edited source. The panes adapt to the available width.

The historical boolean `lite` attribute remains an alias for `mode="lite"` when `mode` is absent. An explicit `mode` takes precedence; unsupported values use `default`. Changing the mode preserves the current editable source.

Lite and simple modes display one example and its rendered output, without the example selector.

#### Configuration

Select the **Math** icon at the left of the toolbar to open the **Math cheat sheet**. It links to the viewer documentation and both syntax references, then compares equivalent expressions. Press <kbd>Esc</kbd> to close it.

### Programming

Use `viewer.showLanguageHelp()` to open the cheat sheet without changing the current expression.

#### From a programming language

Each program displays the **Basic usage** example for `tp-math-viewer`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/math-viewer/math-viewer.js"></script>
  ```

import
: ```js
  import "/path/to/components/math-viewer/math-viewer.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/math-viewer/math-viewer.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/math-viewer/examples/examples.html" }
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
@tp-dependency tp-math
@summary Displays mathematical expressions as inline formulas or separate equations.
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
- [`<tp-button>`](#/components/button/index.md) : Button component that supports native button and link rendering.
- [`<tp-divider>`](#/components/divider/index.md) : Visual separator for menus, dropdowns, toolbars, and layouts.
- [`<tp-drawer>`](#/components/drawer/index.md) : Drawer overlay component.
- [`<tp-fullscreen>`](#/components/fullscreen/index.md) : Fullscreen controller button.
- [`<tp-icon>`](#/components/icon/index.md) : SVG icon component with inline, URL, and registry sources.
- [`<tp-icon-button>`](#/components/icon-button/index.md) : Accessible icon button component.
- [`<tp-math>`](#/components/math/index.md) : Displays mathematical expressions as inline formulas or separate equations.
- [`<tp-switcher>`](#/components/switcher/index.md) : Switches between horizontal and vertical layouts based on available space.
- [`<tp-toolbar>`](#/components/toolbar/index.md) : Sticky toolbar with start / center / end sections,

| Loaded on demand | Role |
| --- | --- |
| [`<tp-asciidoc>`](#/components/asciidoc/index.md) | Semantic AsciiDoc rendering component. |
| [`<tp-code-editor>`](#/components/code-editor/index.md) | CodeMirror-based code editor component. |
| [`<tp-restructuredtext>`](#/components/restructuredtext/index.md) | reStructuredText rendering component. |

#### See also

- [`<tp-latex-viewer>`](#/components/latex-viewer/index.md) : Edit a complete LaTeX document.
- [`<tp-math>`](#/components/math/index.md) : Display a formula without a source editor.
- [`<tp-mathfield>`](#/components/mathfield/index.md) : Enter mathematics with a visual formula editor.

### External

<!--
@credit tp-utilities https://www.npmjs.com/package/@tp/tp-utilities
@summary Shared parsers, games and rendering utilities.
-->

- [tp-utilities](https://www.npmjs.com/package/@tp/tp-utilities) : Shared parsers, games and rendering utilities.
<!-- tp-docgen:dependencies:end -->
