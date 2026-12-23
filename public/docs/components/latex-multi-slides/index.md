<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="latex-multi-slides" library="components" size="1.25em"></tp-icon> LaTeX multi-slides

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-latex-multi-slides>` element presents LaTeX documents as a slide deck.

<!-- tp-docgen:introduction:start -->
<tp-iframe src="/docs/components/latex-multi-slides/examples/introduction-frame.html" title="tp-latex-multi-slides — Basic usage" style="display: flow-root; inline-size: auto; height: 32rem;"></tp-iframe>
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-latex-multi-slides" src="/docs/components/latex-multi-slides/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::::: tp-tabs
no content
: ```html
  <tp-latex-multi-slides></tp-latex-multi-slides>
  ```

value attribute
: This component does not use a `value` attribute for initial content.

internal HTML
: This component does not use child HTML for its initial content.

internal script
: This component does not read its initial content from an internal script.

external file
: ```html
  <tp-latex-multi-slides repository="/docs/components/_shared/intro-documents/latex"></tp-latex-multi-slides>
  ```

  The `repository` directory supplies the guide’s documents.

Javascript API
: ```js
  import "/components/latex-multi-slides/latex-multi-slides.js";

  const component = document.createElement("tp-latex-multi-slides");
  component.setAttribute("repository", "/docs/components/_shared/intro-documents/latex");
  component.setAttribute("label", "A small guide");
  document.body.append(component);
  ```
:::::

### Initial configuration

- To choose how slides advance automatically, set `auto` to `notes` or `timing`.
- To retain a legacy brand setting, set `brand` to the legacy preset; use the toolbar to change the appearance.
- To link the toolbar to the source repository, set `git` to the repository URL.
- To title the document toolbar, set `label` to the title text.
- To offer a choice of document languages, set `langs` to comma-separated language codes such as `en,fr`.
- To customize the toolbar logo, set `logo` to a TP icon name or SVG URL.
- To choose where the toolbar logo links, set `logo-href` to the destination URL.
- To open the navigation sidebar, add the boolean `menu` attribute.
- To continue numbering across slides in sidebar order, add `numbering` or set it to JSON rules for individual series. See [Continuous numbering across slides](../../appendices/automatic-numbering.md#continuous-numbering-across-slides).
- To load the documentation, set `repository` to the directory path.
- To retain a legacy theme setting, set `theme` to the legacy preset; use the toolbar to change the appearance.
- To choose the time per progressive slide step, set `timing` to a positive duration in milliseconds.
- To choose the toolbar controls, set `toolbar` to a comma-separated list of control names.
- To use a specific API manifest for component help, set `data-tp-help-src` to the manifest URL.
- To resolve relative help links against a source document, set `data-tp-markdown-source` to the document URL.
- To control the text direction, set `dir` to `ltr`, `rtl` or `auto`.
- To identify the language of the component content, set `lang` to a language tag such as `fr`.
- To make matching sections collapsible, set `data-tp-collapsible` to a heading selector such as `h2,h3`.

### Keyboard shortcuts

<kbd>Mod</kbd> means <kbd>Ctrl</kbd> on Windows and Linux, or <kbd>Cmd</kbd> on macOS.

- To reveal the next step or advance to the next slide, press <kbd>Enter</kbd>/<kbd>Space</kbd>/<kbd>ArrowRight</kbd> outside editing controls.
- To hide the preceding step or return to the previous slide, press <kbd>ArrowLeft</kbd>/<kbd>Backspace</kbd> outside editing controls.
- To change the selected slide, press <kbd>ArrowLeft</kbd>/<kbd>ArrowUp</kbd>/<kbd>ArrowRight</kbd>/<kbd>ArrowDown</kbd> on the slide slider.
- To select the first slide, press <kbd>Home</kbd> on the slide slider.
- To select the last slide, press <kbd>End</kbd> on the slide slider.

### Authoring

- Open **Controllers** to the right of the navigation arrows to choose tools for this presentation. All tools, including **Fullscreen**, start unchecked. The selection stays in effect as you change slides.

```html
<tp-latex-multi-slides repository="/slides"></tp-latex-multi-slides>
```

#### LaTeX documents

Set `repository` to the directory containing your `.tex` documents. `cover.tex` is the first page; `sidebar.tex` supplies the ordered navigation links. Declare `\usepackage{hyperref}` at the start of the source, then use native lists and `\href{chapter.tex}{Chapter title}` for links between documents. Each linked file supplies one slide.

The rendering uses `tp-latex`; this component does not compile a Beamer document. Mathematical content and supported packages follow the same rules as `tp-latex`.

#### Configuration

The presentation always includes a horizontal **Manual / Timing / Narration / Note** menu, including in fullscreen. The selected mode follows the `auto` attribute: Manual removes it, Timing sets `auto="timing"`, and Narration sets `auto="notes"`. The URL parameter `mode=manual`, `mode=timing` or `mode=notes` restores the selected mode on loading; changing it through the menu updates this parameter without reloading. Other URL parameters and the slide route are preserved. Automatic playback still starts with Play. Note toggles only the current slide's `tp-slide-note` and is disabled when that slide has no note. Notes remain hidden until opened.

#### Automatic playback

Leave `auto` absent for ordinary manual navigation. `auto="notes"` and `auto="timing"` add Play/Pause and Stop buttons. Playback starts only after Play; enabling the attribute alone does not start sound or a clock. These attributes and the `playAuto()`, `pauseAuto()`, `stopAuto()` methods are inherited by all markup variants.

In notes mode, place a `tp-slide-note` in each slide. It supplies the collapsible panel, inherits all speech attributes and automatically identifies itself as the notes. Mark the presentation mode menu with `data-slide-mode-menu` to dock notes immediately above it; without that menu they dock above slide navigation. An existing `tp-text-to-speech` marked `data-slide-notes` remains supported. Its text can be inline or external. A reached `[trigger=clic]` emits `tp-text-to-speech-trigger` with `detail.name === "clic"`; the presentation reveals the next progressive step, or loads the next slide after the last step. Other trigger names do not navigate. Speaker notes can be inside a `details` panel marked `data-slide-notes-panel`; interacting with that panel does not advance the slide.

In timing mode, `timing="5000"` specifies 5,000 milliseconds **per progressive step**, including slide transitions. Positive integer values up to 2,147,483,647 are accepted; absent or invalid values use 5,000. No speech is started in this mode. If notes are absent or their reading has finished, the same delay paces the remaining steps instead of leaving the presentation stuck. Loading time is not counted: playback waits for the new markup and notes to be ready.

Pause freezes speech or the remaining clock interval; Play resumes it. Stop cancels queued work and retains the current slide. Restarting notes after Stop replays that slide from its beginning and resets its reveals; resuming after Pause preserves both positions. Changing modes or manually navigating by arrows, slide content, links, slider or keyboard stops automation. Playback stops at the end and when the presentation is removed. Speech availability and browser voice policies still apply.

```html
<tp-latex-multi-slides repository="/slides" auto="notes" timing="5000"></tp-latex-multi-slides>
```

A slide declares its own notes, for example in HTML:

```html
<p data-slide-step="1">The next idea.</p>
<tp-text-to-speech data-slide-notes lang="en-GB">
  <script type="tp/txt">Introduction. [trigger=clic] Explanation.</script>
</tp-text-to-speech>
```

Use the equivalent native component syntax in Markdown, LaTeX and reStructuredText; the examples below supply each format.

#### Shared document attributes

This component accepts the same attributes as [`tp-latex-multi-pages`](../latex-multi-pages/index.md): `repository`, `toolbar`, `menu`, `label`, `git`, `langs`, `logo`, `logo-href`, `brand` and `theme`. They are also available in the Component viewer's Attributes tab and Demo controls. `brand` and `theme` retain their legacy behavior; use the toolbar controls to change the appearance.

The toolbar logo uses a borderless `tp-button`, with a fixed height of `2em` and a width that preserves its proportions. Set `logo` to a TP icon name or an SVG URL, and `logo-href` to its destination.

The additional `auto` and `timing` attributes configure automatic slide playback.

### Programming

#### From a programming language

Each program displays the **Basic usage** example for `tp-latex-multi-slides`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/latex-multi-slides/latex-multi-slides.js"></script>
  ```

import
: ```js
  import "/path/to/components/latex-multi-slides/latex-multi-slides.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/latex-multi-slides/latex-multi-slides.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/latex-multi-slides/examples/examples.html" }
:::

<!-- -->
<!-- tp-docgen:dependencies:start -->
## Dependencies

All tp-components and external tools used by this component are loaded automatically by this component if they have not already been loaded by another component.

### Internal

<!--
@tp-dependency tp-markup-multi-slides
@summary presents multi-format pages as a responsive slide deck.
-->

- [`<tp-markup-multi-slides>`](#/components/markup-multi-slides/index.md) : presents multi-format pages as a responsive slide deck.

### External

<!--
@summary No external dependency.
-->
No external dependency
<!-- tp-docgen:dependencies:end -->
