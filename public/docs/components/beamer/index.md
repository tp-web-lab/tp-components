<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="beamer" library="components" size="1.25em"></tp-icon> Beamer

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-beamer>` element displays a Beamer presentation with slide and overlay navigation.

<!-- tp-docgen:introduction:start -->
``` raw html
<tp-beamer>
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
</tp-beamer>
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
- To choose a slide format, set `device` to a ratio such as `4:3`. All `tp-screen` formats are available, including `16:9`, `3:2` and `9:16`. Omit `device` to follow the Beamer `aspectratio` option, which defaults here to `16:9`.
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

- Open [Slide controls](../slide-control/index.md) beside **Controllers** to choose **Manual**, **Timing** or **Narration**. Select **Play automatically** to start. Add `\note{Ask the class.}` inside a frame and select **Note** to read it without changing mode. To narrate only the second step in English, use `\note<2>[lang=en-GB]{Count the squares.}`.
- Set `engine=kokoro` and `voice` on each note to choose a local AI voice. For example, `\note<1>[lang=en-GB,engine=kokoro,voice=bm_george]{How many squares fit across?}` uses George on the first step. Use `\note<2>[lang=en-GB,engine=kokoro,voice=bf_alice]{Count the squares.}` for Alice on the second. The default engine is `browser`. See [Text to speech](../text-to-speech/index.md) for voice IDs and the initial download.
- To play a recording for a step, use `\note<2>[lang=en-GB,audio=notes/count.mp3]{Count the squares.}`. The recording takes priority. If playback fails, the selected engine reads the transcript.
- All presentation tools start unchecked. Open **Controllers** beside the arrows and select **Fullscreen** to show the fullscreen button.
- The slide scales as a whole, including in fullscreen. Unused space appears around the slide. If the content exceeds the slide, scroll inside it.
- Set `--tp-beamer-font-size` to adjust the 24 px base size. Leave `--tp-beamer-fullscreen-font-size` unset to preserve line breaks in fullscreen.

Supply a full `\documentclass{beamer}` document or just its frames. Use `\pause` to reveal part of a frame. The counter `1.2/3` means the second step of the first frame in a three-frame presentation. Each dot on the slider selects a frame.

#### Motion

Use the arrows to reveal the derivation. In **Controllers**, enable **Theme** and **Color** to change the appearance of the TikZ diagram.

<tp-beamer src="/docs/components/beamer/examples/motion.tex"></tp-beamer>

Call `next()` and `previous()` to move by one step. Use `goToFrame(2)` to open the second frame or `goToFrame(2, true)` to reveal all its steps.

#### Save Kokoro narration during rehearsal

```latex
\note<1>[lang=en-GB,engine=kokoro,voice=bm_george,audio=notes/geometry-2-1.wav]{
  How many would fit across?
}
```

With the local **tp-components** Vite development server, playing a note saves its WAV in `public/notes/` as soon as synthesis finishes. Give each note a unique filename, for example `notes/geometry-2-1.wav`. Use letters, digits, hyphens and underscores, starting with a letter or digit. A bare filename also goes in `notes/`. Without `audio`, the name is `kokoro-<fingerprint>.wav`.

The WAV stores a fingerprint of the spoken text, language, voice, rate and engine version. Rehearsing unchanged notes reuses the files. A change replaces only the affected generated WAV, or creates a new name when using automatic naming. Unmarked recordings are preserved. Other audio URLs remain playback sources.

Publish the `notes/` folder alongside the presentation. On a static site the reader can reuse those files and cache new speech in the browser, but cannot update the project. **Download WAV** remains available. A missing or outdated clip may require the initial Kokoro download of about 110 MB.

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

In **Speaker notes**, open **Slide controls**, select **Narration** and press **Play automatically**. The three English notes use the supplied WAV files. During playback the reader prepares the next note, including the next step in the same frame.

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
