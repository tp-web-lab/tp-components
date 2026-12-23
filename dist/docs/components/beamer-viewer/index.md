<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="beamer-viewer" library="components" size="1.25em"></tp-icon> Beamer viewer

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-beamer-viewer>` element displays editable Beamer source alongside an interactive presentation.

<!-- tp-docgen:introduction:start -->
``` raw html
<tp-beamer-viewer>
  <script type="tp/beamer">
    \begin{frame}{Observe}
      Look.
      \pause
      \begin{tikzpicture}
        \draw[->] (-2.4,0) -- (2.4,0) node[right] {$x$};
        \draw[->] (0,-0.4) -- (0,3.8) node[above] {$y$};
        \draw (0.08,1) -- (-0.08,1) node[left] {$1$};
        \draw[brand,very thick,domain=-1.5:1.5,samples=60] plot (\x,{\x*\x});
        \fill[brand] (0,0) circle (2.5pt);
        \node at (0,-0.8) {$y=x^2$};
      \end{tikzpicture}
    \end{frame}

    \begin{frame}{Experiment}
      Change one variable.
      \pause
      \begin{tikzpicture}
        \draw[->] (-2.4,0) -- (2.4,0) node[right] {$x$};
        \draw[->] (0,-0.4) -- (0,3.8) node[above] {$y$};
        \draw (0.08,1) -- (-0.08,1) node[left] {$1$};
        \draw[danger,very thick,domain=-1.5:1.5,samples=60] plot (\x,{\x*\x+1});
        \fill[danger] (0,1) circle (2.5pt);
        \node at (0,-0.8) {$y=x^2+1$};
      \end{tikzpicture}
      \pause
      What changed?
    \end{frame}

    \begin{frame}{Explain}
      Compare the results.
      \pause
      \begin{columns}
        \begin{column}{0.333\textwidth}
          \begin{tikzpicture}
            \draw[->] (-2.4,0) -- (2.4,0) node[right] {$x$};
            \draw[->] (0,-0.4) -- (0,3.8) node[above] {$y$};
            \draw (0.08,1) -- (-0.08,1) node[left] {$1$};
            \draw[brand,very thick,domain=-1.5:1.5,samples=60] plot (\x,{\x*\x});
            \fill[brand] (0,0) circle (2.5pt);
            \node at (0,-0.8) {$y=x^2$};
          \end{tikzpicture}
        \end{column}
        \begin{column}{0.333\textwidth}
          \begin{tikzpicture}
            \draw[->] (-2.4,0) -- (2.4,0) node[right] {$x$};
            \draw[->] (0,-0.4) -- (0,3.8) node[above] {$y$};
            \draw (0.08,1) -- (-0.08,1) node[left] {$1$};
            \draw[brand,very thick,domain=-1.5:1.5,samples=60] plot (\x,{\x*\x});
            \fill[brand] (0,0) circle (2.5pt);
            \draw[danger,very thick,domain=-1.5:1.5,samples=60] plot (\x,{\x*\x+1});
            \fill[danger] (0,1) circle (2.5pt);
            \node at (0,-0.8) {Both curves};
          \end{tikzpicture}
        \end{column}
        \begin{column}{0.333\textwidth}
          \begin{tikzpicture}
            \draw[->] (-2.4,0) -- (2.4,0) node[right] {$x$};
            \draw[->] (0,-0.4) -- (0,3.8) node[above] {$y$};
            \draw (0.08,1) -- (-0.08,1) node[left] {$1$};
            \draw[danger,very thick,domain=-1.5:1.5,samples=60] plot (\x,{\x*\x+1});
            \fill[danger] (0,1) circle (2.5pt);
            \node at (0,-0.8) {$y=x^2+1$};
          \end{tikzpicture}
        \end{column}
      \end{columns}
      \pause
      Adding 1 moves every point of the curve up one unit.\\
      The vertex moves from $(0,0)$ to $(0,1)$, and the parabolic shape stays the same.
    \end{frame}
  </script>
</tp-beamer-viewer>
```
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-beamer-viewer" src="/docs/components/beamer-viewer/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::::: tp-tabs
no content
: ```html
  <tp-beamer-viewer></tp-beamer-viewer>
  ```

value attribute
: Set `value` to a sequence of frames such as `\begin{frame}{Question}Why?\end{frame}`.

internal HTML
: Place plain source text directly inside `<tp-beamer-viewer>`. Use the internal script form for source containing HTML markup.

internal script
: Use `<script type="tp/beamer">` to preserve TeX commands. The component also accepts `tp/latex` and `tp/tp-beamer-viewer`.

  Separate presentations with lines such as `% !tp-example Motion` and `% !tp-example Outline` in default mode.

external file
: Load [motion.tex](examples/motion.tex) with `src`. The file takes precedence over `value`, followed by the internal script and direct text.

Javascript API
: ```js
  import "/components/beamer-viewer/beamer-viewer.js";
  const deck = document.createElement("tp-beamer-viewer");
  deck.value = String.raw`\begin{frame}{Question}Why?\pause Try it.\end{frame}`;
  document.body.append(deck);
  ```
:::::

### Initial configuration

- To supply a presentation directly, set `value` to the Beamer source.
- To prevent edits to the source, add the boolean `readonly` attribute. Readers can still select and copy code and use the viewer controls.
- To center content vertically between the frame title and navigation, add the boolean `centered` attribute.
- To choose a slide format, set `device` to a ratio such as `4:3`. All `tp-screen` formats are available, including `16:9`, `3:2` and `9:16`. Omit `device` to follow the Beamer `aspectratio` option, which defaults here to `16:9`.
- To open the compact viewer, add the boolean `lite` attribute.
- To choose the presentation mode, set `mode` to `default`, `lite` or `simple`.
- To show the source alongside the rendered output on load, add the boolean `show-code` attribute.
- To load Beamer examples, set `src` to one URL or a comma-separated list of URLs.
- To use a specific API manifest for component help, set `data-tp-help-src` to the manifest URL.
- To resolve relative help links against a source document, set `data-tp-markdown-source` to the document URL.
- To control the text direction, set `dir` to `ltr`, `rtl` or `auto`.
- To identify the language of the component content, set `lang` to a language tag such as `fr`.

### Keyboard shortcuts

<kbd>Mod</kbd> means <kbd>Ctrl</kbd> on Windows and Linux, or <kbd>Cmd</kbd> on macOS.

- To advance one step, press <kbd>ArrowRight</kbd>.
- To go back one step, press <kbd>ArrowLeft</kbd>.
- To go to the next frame, press <kbd>PageDown</kbd>.
- To go to the previous frame, press <kbd>PageUp</kbd>.
- To go to the beginning, press <kbd>Home</kbd>.
- To go to the end, press <kbd>End</kbd>.
- To run the source in the editor, press <kbd>Shift</kbd>+<kbd>Enter</kbd>.

### Authoring

- Open [Slide controls](../slide-control/index.md) beside **Controllers** to choose **Manual**, **Timing** or **Narration**. Select **Play automatically** to start. Add `\note{Ask the class.}` inside a frame and select **Note** to read it without changing mode.
- All presentation tools start unchecked. Open **Controllers** beside the arrows and select **Fullscreen** to show the fullscreen button.
- The slide scales as a whole, including in fullscreen. Unused space appears around the slide. If the content exceeds the slide, scroll inside it.
- Set `--tp-beamer-font-size` to adjust the 24 px base size. Leave `--tp-beamer-fullscreen-font-size` unset to preserve line breaks in fullscreen.

Supply a full `\documentclass{beamer}` document or just its frames. Use `\pause` to reveal part of a frame. The counter `1.2/3` means the second step of the first frame in a three-frame presentation. Each dot on the slider selects a frame.

#### Multiple presentations

Choose **Observation** or **Experiment** in the example selector. Open **Code**, change a title and select **Run**. Use **Reset** to restore the selected presentation.

<tp-beamer-viewer>
  <script type="tp/beamer">
    % !tp-example Observation
    \begin{frame}{Observe}Look at the shadow.\pause How long is it?\end{frame}
    \begin{frame}{Measure}Record its length.\end{frame}
    \begin{frame}{Compare}Repeat at noon.\end{frame}
    % !tp-example Experiment
    \begin{frame}{Predict}Move the lamp closer.\pause What will happen?\end{frame}
    \begin{frame}{Test}Measure the shadow again.\end{frame}
    \begin{frame}{Explain}Compare the two lengths.\end{frame}
  </script>
</tp-beamer-viewer>

#### Motion

Use the arrows to reveal the derivation. In **Controllers**, enable **Theme** and **Color** to change the appearance of the TikZ diagram.

<tp-beamer-viewer src="/docs/components/beamer-viewer/examples/motion.tex"></tp-beamer-viewer>

Use `getValue()` to read edits, `setValue(source)` to replace them, `run()` to render and `reset()` to restore the selected example. Access the current player through `presentation`.

Set `mode="default"` for the standard viewer, `mode="lite"` for the compact presentation, or `mode="simple"` for only the source editor and rendered output. Simple mode always shows both panes, hides the viewer toolbar and uses <kbd>Shift</kbd>+<kbd>Enter</kbd> to run the edited source. The panes adapt to the available width.

The historical boolean `lite` attribute remains an alias for `mode="lite"` when `mode` is absent. An explicit `mode` takes precedence; unsupported values use `default`. Changing the mode preserves the current editable source.

Lite and simple modes display one example and its rendered output, without the example selector.

### Programming

#### From a programming language

Each program displays the **Basic usage** example for `tp-beamer-viewer`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/beamer-viewer/beamer-viewer.js"></script>
  ```

import
: ```js
  import "/path/to/components/beamer-viewer/beamer-viewer.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/beamer-viewer/beamer-viewer.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/beamer-viewer/examples/examples.html" }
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
@tp-dependency tp-beamer
@summary Interactive Beamer presentations.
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
@tp-dependency tp-toolbar
@summary Sticky toolbar with start / center / end sections,
-->

- [`<tp-base>`](#/components/base/index.md) : Shared base class for tp-* components.
- [`<tp-beamer>`](#/components/beamer/index.md) : Interactive Beamer presentations.
- [`<tp-divider>`](#/components/divider/index.md) : Visual separator for menus, dropdowns, toolbars, and layouts.
- [`<tp-fullscreen>`](#/components/fullscreen/index.md) : Fullscreen controller button.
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

- [`<tp-beamer>`](#/components/beamer/index.md) : Present slides without an editor.
- [`<tp-latex-viewer>`](#/components/latex-viewer/index.md) : Edit general LaTeX documents.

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
