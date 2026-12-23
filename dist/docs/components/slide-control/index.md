<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="slide-control" library="components" size="1.25em"></tp-icon> Slide control

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-slide-control>` element selects a presentation mode and toggles the current slide note.

<!-- tp-docgen:introduction:start -->
<tp-slide-control value="timing"></tp-slide-control>
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-slide-control" src="/docs/components/slide-control/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::::: tp-tabs
no content
: ```html
  <tp-slide-control></tp-slide-control>
  ```

value attribute
: ```html
  <tp-slide-control value="timing"></tp-slide-control>
  ```

internal HTML
: The control generates its own menu. Child elements do not define its commands.

internal script
: The control does not read a script. Set the mode with `value`.

external file
: The control has no `src` attribute. Load the presentation on the slide component.

Javascript API
: ```js
  import "/components/slide-control/slide-control.js";

  const control = document.createElement("tp-slide-control");
  control.value = "timing";
  document.body.append(control);
  ```
:::::

Open **Slide controls** and choose a mode. Reopen the menu to see the check mark. This standalone selector has no presentation to play. Try **Speaker notes** in [Examples](#examples) for a working slide deck.

### Initial configuration

- To choose the initial playback mode, set `value` to `manual` (default), `timing` or `notes` (Narration).
- To adjust the time per Beamer step, set `timing` to a duration in milliseconds (default `5000`).
- To use a specific API manifest for component help, set `data-tp-help-src` to the manifest URL.
- To resolve relative help links against a source document, set `data-tp-markdown-source` to the document URL.
- To control the text direction, set `dir` to `ltr`, `rtl` or `auto`.
- To identify the language of the component content, set `lang` to a language tag such as `fr`.

### Keyboard shortcuts

<kbd>Mod</kbd> means <kbd>Ctrl</kbd> on Windows and Linux, or <kbd>Cmd</kbd> on macOS.

- To open the menu or select a command, press <kbd>Enter</kbd>/<kbd>Space</kbd>.
- To move between commands, press <kbd>ArrowDown</kbd>/<kbd>ArrowUp</kbd>.
- To close the menu, press <kbd>Escape</kbd>.

### Authoring

- **Manual** is the default. Navigate with the arrows or slider.
- **Timing** advances one step every five seconds by default. Set `timing` in milliseconds on the multi-slides host or on the Beamer slide control.
- **Narration** reads the current note aloud. The timer takes over when the note ends or is missing.
- **Note** shows or hides the current note independently of playback. This option is unavailable without a note.

In a presentation, select **Play automatically** to start either automatic mode. Pause retains the remaining time. Stop keeps the current step.

Set `engine=kokoro` and `voice` on each note to choose a local AI voice. For example, `\note<1>[lang=en-GB,engine=kokoro,voice=bm_george]{How many squares fit across?}` uses George on the first step. Use `\note<2>[lang=en-GB,engine=kokoro,voice=bf_alice]{Count the squares.}` for Alice on the second. The default engine is `browser`. See [Text to speech](../text-to-speech/index.md) for voice IDs and the initial download.

For automatic WAV generation during rehearsal, see [Save Kokoro narration](../beamer/index.md#save-kokoro-narration-during-rehearsal).

For recorded narration, use one note per step, for example `\note<1>[lang=en-GB,audio=notes/look.mp3]{Look at the square.}`. The URL is relative to the page. If the recording fails, the browser reads the note aloud. When several notes apply to the same step, the reader synthesizes their combined text using the language, engine and voice of the first active note.

[Beamer](../beamer/index.md) and [multi-slides](../markup-multi-slides/index.md) include this control immediately after **Controllers**. Put `\note{What do you think will happen to the area?}` in a Beamer frame or add [tp-slide-note](../slide-note/index.md) to a markup slide. Use `\note[lang=en-GB]{What do you think will happen to the area?}` to set the narration language for one frame. To change it between steps, use `\note<1>[lang=en-GB]{Look.}` and `\note<2>[lang=fr-FR]{Comparez.}`. Without `lang`, the note inherits the presentation language.

In a standalone selector, listen for `tp-slide-control-change` and read `event.detail.value` (`manual`, `timing` or `notes`).

### Programming

#### From a programming language

Each program displays the **Basic usage** example for `tp-slide-control`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/slide-control/slide-control.js"></script>
  ```

import
: ```js
  import "/path/to/components/slide-control/slide-control.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/slide-control/slide-control.js";
  ```
:::

<!-- -->
## Examples

In **Speaker notes**, open **Slide controls**, select **Narration** and press **Play automatically**. The three English notes use the supplied WAV files. During playback the reader prepares the next note, including the next step in the same frame.

::: tp-markup-converter { lite src="/docs/components/slide-control/examples/examples.html" }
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
@tp-dependency tp-dropdown
@summary Dropdown menu component.
-->
<!--
@tp-dependency tp-icon-button
@summary Accessible icon button component.
-->
<!--
@tp-dependency tp-slide-note
@summary Collapsible speaker notes with speech playback and presentation docking.
-->

- [`<tp-base>`](#/components/base/index.md) : Shared base class for tp-* components.
- [`<tp-dropdown>`](#/components/dropdown/index.md) : Dropdown menu component.
- [`<tp-icon-button>`](#/components/icon-button/index.md) : Accessible icon button component.
- [`<tp-slide-note>`](#/components/slide-note/index.md) : Collapsible speaker notes with speech playback and presentation docking.

### External

<!--
@summary No external dependency.
-->
No external dependency
<!-- tp-docgen:dependencies:end -->
