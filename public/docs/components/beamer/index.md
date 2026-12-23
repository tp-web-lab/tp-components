<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="beamer" library="components" size="1.25em"></tp-icon> Beamer

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-beamer>` element displays a Beamer presentation with slide and overlay navigation.

<!-- tp-docgen:introduction:start -->
``` raw html
<tp-beamer><script type="tp/beamer">\begin{frame}{Observe}Look.\pause What changed?\end{frame}\begin{frame}{Experiment}Change one variable.\end{frame}\begin{frame}{Explain}Compare the results.\end{frame}</script></tp-beamer>
```
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-beamer" src="/docs/components/beamer/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::::: tp-tabs
no content
: ```html
  <tp-beamer></tp-beamer>
  ```

value attribute
: Set `value` to a sequence of frames such as `\begin{frame}{Question}Why?\end{frame}`.

internal HTML
: Place plain source text directly inside `<tp-beamer>`. Use the internal script form for source containing HTML markup.

internal script
: Use `<script type="tp/beamer">` to preserve TeX commands. The component also accepts `tp/latex` and `tp/tp-beamer`.

external file
: Load [motion.tex](examples/motion.tex) with `src`. The file takes precedence over `value`, followed by the internal script and direct text.

Javascript API
: ```js
  import "/components/beamer/beamer.js";
  const deck = document.createElement("tp-beamer");
  deck.value = String.raw`\begin{frame}{Question}Why?\pause Try it.\end{frame}`;
  document.body.append(deck);
  ```
:::::

### Initial configuration

- To load a presentation, set `src` to the URL of a Beamer file.
- To supply a presentation directly, set `value` to the Beamer source.
- To center content vertically between the frame title and navigation, add the boolean `centered` attribute.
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

### Authoring

- All presentation tools start unchecked. Open **Controllers** beside the arrows and select **Fullscreen** to show the fullscreen button.
- Set `--tp-beamer-font-size` to adjust the default 24 px text size. Use `--tp-beamer-fullscreen-font-size` to override automatic fullscreen sizing.

Supply a full `\documentclass{beamer}` document or just its frames. Use `\pause` to reveal part of a frame. The counter `1.2/3` means the second step of the first frame in a three-frame presentation. Each dot on the slider selects a frame.

#### Motion

Use the arrows to reveal the derivation. In **Controllers**, enable **Theme** and **Color** to change the appearance of the TikZ diagram.

<tp-beamer src="/docs/components/beamer/examples/motion.tex"></tp-beamer>

Call `next()` and `previous()` to move by one step. Use `goToFrame(2)` to open the second frame or `goToFrame(2, true)` to reveal all its steps.

### Programming

#### From a programming language

Each program displays the **Basic usage** example for `tp-beamer`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/beamer/beamer.js"></script>
  ```

import
: ```js
  import "/path/to/components/beamer/beamer.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/beamer/beamer.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/beamer/examples/examples.html" }
:::

<!-- -->
<!-- tp-docgen:dependencies:start -->
## Dependencies

All tp-components and external tools used by this component are loaded automatically by this component if they have not already been loaded by another component.

### Internal

<!--
@tp-dependency tp-latex
@summary Renders LaTeX documents and Beamer presentations with interactive components, MathJax formulas and TikZ figures.
-->

- [`<tp-latex>`](#/components/latex/index.md) : Renders LaTeX documents and Beamer presentations with interactive components, MathJax formulas and TikZ figures.

#### See also

- [`<tp-beamer-viewer>`](#/components/beamer-viewer/index.md) : Edit a presentation and preview its slides.
- [`<tp-latex>`](#/components/latex/index.md) : Render general LaTeX documents.

### External

<!--
@credit tp-latex https://www.npmjs.com/package/@tp/tp-latex
@summary LaTeX.js conversion and patched TikZJax assets.
-->

- [tp-latex](https://www.npmjs.com/package/@tp/tp-latex) : LaTeX.js conversion and patched TikZJax assets.
<!-- tp-docgen:dependencies:end -->
