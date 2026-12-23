<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="tikz-viewer" library="components" size="1.25em"></tp-icon> TikZ viewer

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-tikz-viewer>` element displays editable TikZ source alongside its drawing.

<!-- tp-docgen:introduction:start -->
``` raw html
<tp-tikz-viewer><script type="tp/tikz">\draw[blue,thick] (0,0) -- (3,0) -- (1,2) -- cycle;</script></tp-tikz-viewer>
```
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-tikz-viewer" src="/docs/components/tikz-viewer/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::::: tp-tabs
no content
: ```html
  <tp-tikz-viewer></tp-tikz-viewer>
  ```

value attribute
: Set `value` to a drawing command such as `\draw (0,0) circle (1);`.

internal HTML
: Place plain source text directly inside `<tp-tikz-viewer>`. Use the internal script form for source containing HTML markup.

internal script
: Put literal TikZ in a child `script[type="tp/tikz"]` to preserve backslashes.

  To initialize several examples, separate them with a comment line `% !tp-example Example title`.

  The component also accepts `tp/tikz-viewer` and `tp/tp-tikz-viewer`.

external file
: Set `src` to [shapes.tex](examples/shapes.tex) or to a comma-separated list of source URLs. A file takes precedence over `value`, followed by the internal script and direct text.

Javascript API
: ```js
  import "/components/tikz-viewer/tikz-viewer.js";

  const component = document.createElement("tp-tikz-viewer");
  const script = document.createElement("script");
  script.setAttribute("type", "tp/tikz");
  script.textContent = "\\draw[blue,thick] (0,0) -- (3,0) -- (1,2) -- cycle;";
  component.append(script);
  document.body.append(component);
  ```
:::::

### Initial configuration

- To supply a drawing directly, set `value` to the TikZ source.
- To prevent edits to the source, add the boolean `readonly` attribute. Readers can still select and copy code and use the viewer controls.
- To describe the drawing, set `label` to a short description of the drawing.
- To load TikZ libraries, set `libraries` to a comma-separated list such as `calc,arrows.meta`.
- To resize the drawing without recompiling it, set `scale` to a positive number.
- To open the compact viewer, add the boolean `lite` attribute.
- To choose the presentation mode, set `mode` to `default`, `lite` or `simple`.
- To show the source alongside the rendered output on load, add the boolean `show-code` attribute.
- To load TikZ examples, set `src` to one URL or a comma-separated list of URLs.
- To use a specific API manifest for component help, set `data-tp-help-src` to the manifest URL.
- To resolve relative help links against a source document, set `data-tp-markdown-source` to the document URL.
- To control the text direction, set `dir` to `ltr`, `rtl` or `auto`.
- To identify the language of the component content, set `lang` to a language tag such as `fr`.

### Keyboard shortcuts

<kbd>Mod</kbd> means <kbd>Ctrl</kbd> on Windows and Linux, or <kbd>Cmd</kbd> on macOS.

- To run the current source from the viewer, including while editing code, press <kbd>Shift</kbd>+<kbd>Enter</kbd>.

### Authoring

#### Presentation mode

Enter drawing commands directly or provide a complete `tikzpicture` environment with its own options. The viewer adds the environment around bare commands. The first compilation needs access to TikZJax resources.

Use `getValue()` to read edits, `setValue(source)` to replace the drawing, `run()` to compile the current source and `reset()` to restore the selected example.

Set `mode="default"` for the standard viewer, `mode="lite"` for the compact presentation, or `mode="simple"` for only the source editor and rendered output. Simple mode always shows both panes, hides the viewer toolbar and uses <kbd>Shift</kbd>+<kbd>Enter</kbd> to run the edited source. The panes adapt to the available width.

The historical boolean `lite` attribute remains an alias for `mode="lite"` when `mode` is absent. An explicit `mode` takes precedence; unsupported values use `default`. Changing the mode preserves the current editable source.

Lite and simple modes display one example and its rendered output, without the example selector.

### Programming

#### From a programming language

Each program displays the **Basic usage** example for `tp-tikz-viewer`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/tikz-viewer/tikz-viewer.js"></script>
  ```

import
: ```js
  import "/path/to/components/tikz-viewer/tikz-viewer.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/tikz-viewer/tikz-viewer.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/tikz-viewer/examples/examples.html" }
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
@tp-dependency tp-switcher
@summary Switches between horizontal and vertical layouts based on available space.
-->
<!--
@tp-dependency tp-tikz
@summary Compiles TikZ drawings into SVG with Unicode text, colors and directional fading.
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
- [`<tp-switcher>`](#/components/switcher/index.md) : Switches between horizontal and vertical layouts based on available space.
- [`<tp-tikz>`](#/components/tikz/index.md) : Compiles TikZ drawings into SVG with Unicode text, colors and directional fading.
- [`<tp-toolbar>`](#/components/toolbar/index.md) : Sticky toolbar with start / center / end sections,

| Loaded on demand | Role |
| --- | --- |
| [`<tp-asciidoc>`](#/components/asciidoc/index.md) | Semantic AsciiDoc rendering component. |
| [`<tp-code-editor>`](#/components/code-editor/index.md) | CodeMirror-based code editor component. |
| [`<tp-restructuredtext>`](#/components/restructuredtext/index.md) | reStructuredText rendering component. |

#### See also

- [`<tp-latex-viewer>`](#/components/latex-viewer/index.md) : Edit a complete LaTeX document.
- [`<tp-tikz>`](#/components/tikz/index.md) : Render a drawing without an editor.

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
