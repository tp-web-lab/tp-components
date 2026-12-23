<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="markup-multi-slides" library="components" size="1.25em"></tp-icon> Markup multi-slides

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-markup-multi-slides>` element presents multi-format pages as a responsive slide deck.

<!-- tp-docgen:introduction:start -->
<tp-iframe src="/docs/components/markup-multi-slides/examples/introduction-frame.html" title="tp-markup-multi-slides — Basic usage" style="display: flow-root; inline-size: auto; height: 32rem;"></tp-iframe>
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-markup-multi-slides" src="/docs/components/markup-multi-slides/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::::: tp-tabs
no content
: ```html
  <tp-markup-multi-slides></tp-markup-multi-slides>
  ```

value attribute
: This component does not use a `value` attribute for initial content.

internal HTML
: This component does not use child HTML for its initial content.

internal script
: This component does not read its initial content from an internal script.

external file
: ```html
  <tp-markup-multi-slides repository="/docs/components/markup-multi-slides/docs"></tp-markup-multi-slides>
  ```

  The `repository` directory supplies the guide’s documents.

Javascript API
: ```js
  import "/components/markup-multi-slides/markup-multi-slides.js";

  const component = document.createElement("tp-markup-multi-slides");
  component.setAttribute("repository", "/docs/components/markup-multi-slides/docs");
  component.setAttribute("label", "Mixed markup slides");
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

`<tp-markup-multi-slides>` specializes `<tp-markup-multi-pages>`. It uses the same toolbar, splitter, sidebar, parsers, source display, fallback page, attributes, and full-window layout. Each linked document is one slide and can contain any markup supported by its format. The sidebar is hidden by default; add `menu` to show it initially.

Its only visual differences are the responsive font size and the bottom navigation made of a [`tp-numberfield`](../numberfield/index.md) in `range` mode without `clearable`, a slide counter, navigation arrows and [tp-control](../control/index.md). The HTML, Markdown, AsciiDoc, LaTeX and reStructuredText multi-slides variants inherit this navigation. The slider displays the current slide number after its # marker.

Each dot on the slider marks one slide. The counter shows `1/3` for a slide without progressive content. On a slide with reveals, `2.1/3` means the first stage of slide 2 out of 3. Revealing the next group changes the counter to `2.2/3` and leaves the slider in place.

#### Configuration

Open [Slide controls](../slide-control/index.md) to the right of **Controllers** for **Manual**, **Timing**, **Narration** and **Note**, including in fullscreen. The selected mode follows the `auto` attribute: Manual removes it, Timing sets `auto="timing"`, and Narration sets `auto="notes"`. The URL parameter `mode=manual`, `mode=timing` or `mode=notes` restores the selected mode on loading; changing it through the menu updates this parameter without reloading. Other URL parameters and the slide route are preserved. Automatic playback still starts with Play. Note toggles only the current slide's `tp-slide-note` and is disabled when that slide has no note. Notes remain hidden until opened.

#### Automatic playback

Leave `auto` absent for ordinary manual navigation. `auto="notes"` and `auto="timing"` add Play/Pause and Stop buttons. Playback starts only after Play; enabling the attribute alone does not start sound or a clock. These attributes and the `playAuto()`, `pauseAuto()`, `stopAuto()` methods are inherited by all four markup variants.

In notes mode, place a `tp-slide-note` in each slide. It supplies the collapsible panel, inherits all speech attributes and automatically identifies itself as the notes. The note panel docks above the slide controls. An existing `tp-text-to-speech` marked `data-slide-notes` remains supported. Its text can be inline or external. A reached `[trigger=clic]` emits `tp-text-to-speech-trigger` with `detail.name === "clic"`; the presentation reveals the next progressive step, or loads the next slide after the last step. Other trigger names do not navigate. Speaker notes can be inside a `details` panel marked `data-slide-notes-panel`; interacting with that panel does not advance the slide.

In timing mode, `timing="5000"` specifies 5,000 milliseconds **per progressive step**, including slide transitions. Positive integer values up to 2,147,483,647 are accepted; absent or invalid values use 5,000. No speech is started in this mode. If notes are absent or their reading has finished, the same delay paces the remaining steps instead of leaving the presentation stuck. Loading time is not counted: playback waits for the new markup and notes to be ready.

Pause freezes speech or the remaining clock interval; Play resumes it. Stop cancels queued work and retains the current slide. Restarting notes after Stop replays that slide from its beginning and resets its reveals; resuming after Pause preserves both positions. Changing modes or manually navigating by arrows, slide content, links, slider or keyboard stops automation. Playback stops at the end and when the presentation is removed. Speech availability and browser voice policies still apply.

```html
<tp-asciidoc-multi-slides repository="/slides" auto="notes" timing="5000"></tp-asciidoc-multi-slides>
```

A slide declares its own notes, for example in HTML:

```html
<p data-slide-step="1">The next idea.</p>
<tp-text-to-speech data-slide-notes lang="en-GB">
  <script type="tp/txt">Introduction. [trigger=clic] Explanation.</script>
</tp-text-to-speech>
```

Use the equivalent native component syntax in Markdown, AsciiDoc and reStructuredText; the examples below supply each format.

#### Content sizing

All slide variants share content width and padding, paragraph spacing, brand-colored titles and emphasis, and responsive limits for images and included SVGs. These rules are scoped to slide content; toolbar and note controls retain their own sizing. Content-specific compositions (logo galleries, comparisons, positioned diagrams) stay in the presentation stylesheet.

Customize the shared defaults on the presentation with `--tp-markup-multi-slides-content-width`, `--tp-markup-multi-slides-content-padding`, `--tp-markup-multi-slides-font-size`, `--tp-markup-multi-slides-title-size`, `--tp-markup-multi-slides-image-height`, `--tp-markup-multi-slides-image-height-small` and `--tp-markup-multi-slides-svg-height`. The smaller image limit applies below 650px. Local figure and image styles can override these defaults.

Slide content uses relative `em` dimensions for headings, code, tables, content spacing, figure padding, rounded corners, shadows and the default grid, cluster and stack gaps. These dimensions follow the responsive slide font size in all markup variants. The toolbar, slide navigation and speaker notes keep their interface sizing.

For custom slide layouts, use `em` for image sizes, gaps and padding that should grow with the text, and `%` or viewport limits to keep content within the slide. Explicit author dimensions and component-specific sizes remain in effect; entering fullscreen does not replace them automatically. Global reset and design-token defaults remain unchanged outside slides.

#### Responsive content size

The content font size adapts continuously to the width of the presentation viewport:

```css
font-size: clamp(1rem, calc(0.65rem + 1.15vw), 2.5rem);
```

The size is therefore limited to a minimum of `1rem` and a maximum of `2.5rem`. Between these limits, it is calculated from `0.65rem` plus `1.15%` of the viewport width. With a root font size of `16px`, the resulting values are approximately:

| Viewport width | Content font size |
| ---: | ---: |
| `500px` | `16px` |
| `1000px` | `21.9px` |
| `1440px` | `27px` |

CSS recalculates this value automatically whenever the presentation viewport changes size; no reload or JavaScript calculation is required. In an embedded example, `vw` follows the iframe viewport. In fullscreen mode, it follows the fullscreen viewport.

#### Progressive content

Add `data-slide-step` to content that must be revealed progressively. Elements without this attribute remain visible from the beginning. Step numbers determine the reveal order, and elements with the same number are revealed together.

```html
<h1>Always visible</h1>
<p data-slide-step="1">Revealed first.</p>
<p data-slide-step="2">Revealed second.</p>
<tp-callout data-slide-step="2">Revealed with the second step.</tp-callout>
```

A click in the slide content, the `Enter` key, the `Space` key, the right arrow key, or the footer right arrow reveals the next step. After the last step, the same action opens the next slide. `Backspace`, the left arrow key, a right click in the slide content, or the footer left arrow hides the previous step; from the first step, it returns to the preceding slide with that slide's steps already revealed. Interactive elements such as links, buttons, fields, the slide range, and code editors keep their normal pointer and keyboard behavior. The sidebar menu and the range navigate directly between slides and reset the selected slide's progressive content.

```html
<tp-markup-multi-slides
  repository="/slides"
  label="Presentation"
  git="https://example.com/presentation.git"
></tp-markup-multi-slides>
```

#### Shared document attributes

This component accepts the same attributes as [`tp-markup-multi-pages`](../markup-multi-pages/index.md): `repository`, `toolbar`, `menu`, `label`, `git`, `langs`, `logo`, `logo-href`, `brand` and `theme`. They are also available in the Component viewer's Attributes tab and Demo controls. `brand` and `theme` retain their legacy behavior; use the toolbar controls to change the appearance.

The toolbar logo uses a borderless `tp-button`, with a fixed height of `2em` and a width that preserves its proportions. Set `logo` to a TP icon name or an SVG URL, and `logo-href` to its destination.

The additional `auto` and `timing` attributes configure automatic slide playback.

### Programming

#### From a programming language

Each program displays the **Basic usage** example for `tp-markup-multi-slides`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/markup-multi-slides/markup-multi-slides.js"></script>
  ```

import
: ```js
  import "/path/to/components/markup-multi-slides/markup-multi-slides.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/markup-multi-slides/markup-multi-slides.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/markup-multi-slides/examples/examples.html" }
:::

<!-- -->
<!-- tp-docgen:dependencies:start -->
## Dependencies

All tp-components and external tools used by this component are loaded automatically by this component if they have not already been loaded by another component.

### Internal

<!--
@tp-dependency tp-control
@summary Selects which interface controllers appear in a compact toolbar.
-->
<!--
@tp-dependency tp-icon-button
@summary Accessible icon button component.
-->
<!--
@tp-dependency tp-markup-multi-pages
@summary Multi-page documentation with support for multiple markup languages.
-->
<!--
@tp-dependency tp-numberfield
@summary Numeric field with an optional native range slider.
-->
<!--
@tp-dependency tp-slide-control
@summary Presentation mode selector and speaker note controls.
-->
<!--
@tp-dependency tp-slide-note
@summary Collapsible speaker notes with speech playback and presentation docking.
-->
<!--
@tp-dependency tp-text-to-speech
@summary Reads textual component content aloud with the Web Speech API.
-->

- [`<tp-control>`](#/components/control/index.md) : Selects which interface controllers appear in a compact toolbar.
- [`<tp-icon-button>`](#/components/icon-button/index.md) : Accessible icon button component.
- [`<tp-markup-multi-pages>`](#/components/markup-multi-pages/index.md) : Multi-page documentation with support for multiple markup languages.
- [`<tp-numberfield>`](#/components/numberfield/index.md) : Numeric field with an optional native range slider.
- [`<tp-slide-control>`](#/components/slide-control/index.md) : Presentation mode selector and speaker note controls.
- [`<tp-slide-note>`](#/components/slide-note/index.md) : Collapsible speaker notes with speech playback and presentation docking.
- [`<tp-text-to-speech>`](#/components/text-to-speech/index.md) : Reads textual component content aloud with the Web Speech API.

### External

<!--
@credit tp-utilities https://www.npmjs.com/package/@tp/tp-utilities
@summary Shared parsers, games and rendering utilities.
-->

- [tp-utilities](https://www.npmjs.com/package/@tp/tp-utilities) : Shared parsers, games and rendering utilities.
<!-- tp-docgen:dependencies:end -->
