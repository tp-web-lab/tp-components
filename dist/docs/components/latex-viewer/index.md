<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="latex-viewer" library="components" size="1.25em"></tp-icon> LaTeX viewer

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-latex-viewer>` element presents editable LaTeX examples with rendered and generated HTML views.

<!-- tp-docgen:introduction:start -->
``` raw html
<tp-latex-viewer><script type="tp/latex">\section{Hello}A formula $x^2$.</script></tp-latex-viewer>
```
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-latex-viewer" src="/docs/components/latex-viewer/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::::: tp-tabs
no content
: ```html
  <tp-latex-viewer></tp-latex-viewer>
  ```

value attribute
: This component does not use a `value` attribute for initial content.

internal HTML
: Direct child text is read as source. Use an internal script to preserve literal markup.

internal script
: Put literal LaTeX in a child `script[type="tp/latex"]` to preserve backslashes.

  To initialize several examples, separate them with a comment line `% !tp-example Example title`.

  The component also accepts `tp/latex-viewer` and `tp/tp-latex-viewer`.

external file
: Set `src` to a `.tex` or `.latex` document.

  Each project file is a separate document. The viewer does not resolve `\input` or `\include` across documents.

Javascript API
: ```js
  import "/components/latex-viewer/latex-viewer.js";

  const component = document.createElement("tp-latex-viewer");
  const script = document.createElement("script");
  script.setAttribute("type", "tp/latex");
  script.textContent = "\\section{Hello}A formula $x^2$.";
  component.append(script);
  document.body.append(component);
  ```
:::::

### Initial configuration

- To prevent edits to the source, add the boolean `readonly` attribute. Readers can still select and copy code and use the viewer controls.
- To run JavaScript supplied by `\wcScript` or `\rawhtml` in the preview iframe, add `allow-script`.
- To open the compact viewer, add the boolean `lite` attribute.
- To choose the presentation mode, set `mode` to `default`, `lite` or `simple`.
- To show the source alongside the rendered output on load, add the boolean `show-code` attribute.
- To load LaTeX examples, set `src` to one URL or a comma-separated list of URLs.
- To use a specific API manifest for component help, set `data-tp-help-src` to the manifest URL.
- To resolve relative help links against a source document, set `data-tp-markdown-source` to the document URL.
- To control the text direction, set `dir` to `ltr`, `rtl` or `auto`.
- To identify the language of the component content, set `lang` to a language tag such as `fr`.

### Keyboard shortcuts

<kbd>Mod</kbd> means <kbd>Ctrl</kbd> on Windows and Linux, or <kbd>Cmd</kbd> on macOS.

- To run the current source from the viewer, including while editing code, press <kbd>Shift</kbd>+<kbd>Enter</kbd>.

### Authoring

#### Presentation mode

The source editor, rendered output and generated HTML use the shared markup viewer controls. Each document is converted independently.

LaTeX renders as HTML with MathJax formulas, interactive components and TikZ figures. This uses the packages and commands supported by `@tp/tp-latex`; it does not run a general-purpose PDF compiler.

Set `mode="default"` for the standard viewer, `mode="lite"` for the compact presentation, or `mode="simple"` for only the source editor and rendered output. Simple mode always shows both panes, hides the viewer toolbar and uses <kbd>Shift</kbd>+<kbd>Enter</kbd> to run the edited source. The panes adapt to the available width.

The historical boolean `lite` attribute remains an alias for `mode="lite"` when `mode` is absent. An explicit `mode` takes precedence; unsupported values use `default`. Changing the mode preserves the current editable source.

Lite and simple modes display one example and its rendered output, without generated-HTML or structure controls.

### Programming

#### From a programming language

Each program displays the **Basic usage** example for `tp-latex-viewer`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/latex-viewer/latex-viewer.js"></script>
  ```

import
: ```js
  import "/path/to/components/latex-viewer/latex-viewer.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/latex-viewer/latex-viewer.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/latex-viewer/examples/examples.html" }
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
- [`<tp-switcher>`](#/components/switcher/index.md) : Switches between horizontal and vertical layouts based on available space.
- [`<tp-toolbar>`](#/components/toolbar/index.md) : Sticky toolbar with start / center / end sections,

| Loaded on demand | Role |
| --- | --- |
| [`<tp-asciidoc>`](#/components/asciidoc/index.md) | Semantic AsciiDoc rendering component. |
| [`<tp-code-editor>`](#/components/code-editor/index.md) | CodeMirror-based code editor component. |
| [`<tp-restructuredtext>`](#/components/restructuredtext/index.md) | reStructuredText rendering component. |

#### See also

- [`<tp-latex>`](#/components/latex/index.md) : Render LaTeX directly in a page.
- [`<tp-latex-playground>`](#/components/latex-playground/index.md) : Edit file-based LaTeX projects with a console.

### External

<!--
@credit highlight.js https://highlightjs.org/
@summary Source-code syntax highlighting.
-->
<!--
@credit tp-latex https://www.npmjs.com/package/@tp/tp-latex
@summary LaTeX.js conversion and patched TikZJax assets.
-->
<!--
@credit tp-utilities https://www.npmjs.com/package/@tp/tp-utilities
@summary Shared parsers, games and rendering utilities.
-->

- [highlight.js](https://highlightjs.org/) : Source-code syntax highlighting.
- [tp-latex](https://www.npmjs.com/package/@tp/tp-latex) : LaTeX.js conversion and patched TikZJax assets.
- [tp-utilities](https://www.npmjs.com/package/@tp/tp-utilities) : Shared parsers, games and rendering utilities.
<!-- tp-docgen:dependencies:end -->
