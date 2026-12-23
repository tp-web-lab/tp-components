<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="slide-note" library="components" size="1.25em"></tp-icon> Slide note

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-slide-note>` element displays collapsible speaker notes for a presentation.

<!-- tp-docgen:introduction:start -->
``` raw html
<tp-slide-note legend="Speaker notes" lang="en-GB" show-text="">
  <script type="tp/txt">Introduce the idea. [trigger=clic] Explain the next step.</script>
</tp-slide-note>
```
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-slide-note" src="/docs/components/slide-note/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::: tp-tabs
no content
: ```html
  <tp-slide-note></tp-slide-note>
  ```

value attribute
: ```html
  <tp-slide-note value="Introduce the idea. [trigger=clic] Explain the next step."></tp-slide-note>
  ```

internal HTML
: Direct child text is read as source. Use an internal script to preserve literal markup.

internal script
: ```html
  <tp-slide-note legend="Speaker notes" lang="en-GB" show-text="">
    <script type="tp/txt">Introduce the idea. [trigger=clic] Explain the next step.</script>
  </tp-slide-note>
  ```

  The component also accepts `tp/slide-note` and `tp/tp-slide-note`.

external file
: ```html
  <tp-slide-note src="/docs/components/slide-note/examples/initial-content.txt"></tp-slide-note>
  ```

Javascript API
: ```js
  import "/components/slide-note/slide-note.js";

  const component = document.createElement("tp-slide-note");
  component.setAttribute("legend", "Speaker notes");
  component.setAttribute("lang", "en-GB");
  component.setAttribute("show-text", "");
  const script = document.createElement("script");
  script.setAttribute("type", "tp/txt");
  script.textContent = "Introduce the idea. [trigger=clic] Explain the next step.";
  component.append(script);
  document.body.append(component);
  ```
:::

The shared reader uses the first available source in this order: **`src` → `value` → internal script → direct or predefined content**.

### Initial configuration

- To play a recording or name a generated Kokoro WAV, set `audio` to its path.
- To start reading after the source is loaded when browser policy permits it, add the boolean `autoplay` attribute.
- To choose a speech engine, set `engine` to `browser` (default) or `kokoro`.
- To read text from another element, set `for` to that element’s ID.
- To caption the group of controls, set `legend` to the legend text.
- To replace playback controls with a single speak/stop icon button, add the boolean `lite` attribute.
- To expand the notes panel, add the boolean `open` attribute.
- To adjust the pause after colons, set `pause-after-colon` to a duration in milliseconds.
- To adjust the pause after commas, set `pause-after-comma` to a duration in milliseconds.
- To adjust the pause after semicolons, set `pause-after-semicolon` to a duration in milliseconds.
- To adjust the pause after sentences, set `pause-after-sentence` to a duration in milliseconds.
- To adjust the pause between nonempty lines, set `pause-between-lines` to a duration in milliseconds.
- To adjust the pause between paragraphs, set `pause-per-blank-line` to a duration in milliseconds.
- To adjust the speech pitch, set `pitch` to a number from 0 to 2.
- To adjust the speaking rate, set `rate` to a number from 0.1 to 10.
- To display the source text alongside the playback controls, add the boolean `show-text` attribute.
- To load a text file, set `src` to its URL.
- To supply text inline, set `value` to its text.
- To request a particular speech voice, set `voice` to a Kokoro voice ID or, for browser speech, an installed voice name or language tag.
- To adjust the speech volume, set `volume` to a number from 0 to 1.
- To use a specific API manifest for component help, set `data-tp-help-src` to the manifest URL.
- To resolve relative help links against a source document, set `data-tp-markdown-source` to the document URL.
- To control the text direction, set `dir` to `ltr`, `rtl` or `auto`.
- To identify the language of the component content, set `lang` to a language tag such as `fr`.

### Keyboard shortcuts

<kbd>Mod</kbd> means <kbd>Ctrl</kbd> on Windows and Linux, or <kbd>Cmd</kbd> on macOS.

- To expand or collapse the panel, press <kbd>Enter</kbd>/<kbd>Space</kbd> on the summary.

### Authoring

Use `<tp-slide-note audio="notes/look.mp3" lang="en-GB" value="Look at the square." show-text></tp-slide-note>` to play a recording. The text serves as the transcript and as a fallback for speech synthesis. A recording has no inline click triggers.

#### Sources and speech settings

Supply a `script` of type `tp/txt`, or a text file through `src`. Relative files resolve from the slide's source context. All attributes of `tp-text-to-speech` are inherited, including `lang`, `voice`, `rate`, `pitch`, `volume`, `show-text`, `lite`, `autoplay` and every pause setting. Its methods and `tp-text-to-speech-*` events retain their names. Set `legend` to name the disclosure and speech controls. The title appears only in the summary; the speech fieldset retains a visually hidden legend for assistive technology. The disclosure otherwise reads “Notes”.

```asciidoc
[tp-slide-note%show-text,src="notes/slide-02.txt",data-tp-source="./",lang="fr",legend="Notes — 2. Plan"]
--
--
```

#### Narrate a note with Kokoro

Choose `lang` and `voice` for each note. Try `ff_siwis` for French or `bf_alice` with `lang="en-GB"` for British English. Expand the note if necessary and press **Speak**.

``` raw html
<tp-slide-note legend="Compter les carrés" lang="fr-FR"
  engine="kokoro" voice="ff_siwis" audio="notes/carres-1.wav"
  show-text open value="Comptez les petits carrés. Combien en voyez-vous ?">
</tp-slide-note>
```

Kokoro processes the text on your device. The first synthesis downloads about 110 MB and can take several seconds. Each note produces one audio track. Use the default browser engine for inline click triggers and timed pauses. [Compare voices and engines](../text-to-speech/index.md#compare-browser-and-kokoro-voices).

#### Save and reuse WAV files

Run `pnpm dev` in `tp-components` and play the example above.

1. If the file is missing, the local Vite server saves the generated audio as `public/notes/carres-1.wav` as soon as synthesis finishes.
2. Press **Speak** again. The reader reuses the WAV without running Kokoro.
3. Edit the text and play the note again. The reader checks a fingerprint stored in the WAV and replaces the generated file if the spoken text, language, voice, rate or engine version has changed. It preserves recordings without a Kokoro fingerprint.

Give each note its own filename, such as `notes/carres-2-1.wav` for frame 2, step 1. Start with a letter or digit and use only ASCII letters, digits, hyphens and underscores before `.wav`. A bare filename also goes in `notes/`. Omit `audio` to generate `notes/kokoro-<fingerprint>.wav` automatically. With automatic naming, a change creates a new file.

Publish the `notes/` directory alongside your presentation. A static site can play the files and cache new audio in the browser. Only the local development server writes to the project. Use **Download WAV** to save a copy manually.

In [Beamer](../beamer/index.md#save-kokoro-narration-during-rehearsal), put the same settings on `\note`. The [slide control](../slide-control/index.md) creates the reader and prepares the next note during narration.

#### Presentation placement

Inside any `tp-*-multi-slides`, notes dock above the mode menu. The built-in [slide control](../slide-control/index.md) provides the anchor automatically. Without a marked mode menu, notes dock above the slide navigation. Outside a presentation, notes stay in the document flow.

```html
<tp-asciidoc-multi-slides repository="/slides" auto="notes"></tp-asciidoc-multi-slides>
```

The component identifies itself as the slide's notes automatically: no `data-slide-notes` or `details` wrapper is required. In `auto="notes"`, `[trigger=clic]` advances the presentation. Interacting with notes does not advance slides; leaving a slide stops its speech. Keep one note per slide. For several presentations on a page, give each presentation and its menu their own shared container.

### Programming

#### From a programming language

Each program displays the **Basic usage** example for `tp-slide-note`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/slide-note/slide-note.js"></script>
  ```

import
: ```js
  import "/path/to/components/slide-note/slide-note.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/slide-note/slide-note.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/slide-note/examples/examples.html" }
:::

<!-- -->
<!-- tp-docgen:dependencies:start -->
## Dependencies

All tp-components and external tools used by this component are loaded automatically by this component if they have not already been loaded by another component.

### Internal

<!--
@tp-dependency tp-text-to-speech
@summary Reads textual component content aloud with the Web Speech API.
-->

- [`<tp-text-to-speech>`](#/components/text-to-speech/index.md) : Reads textual component content aloud with the Web Speech API.

### External

<!--
@summary No external dependency.
-->
No external dependency
<!-- tp-docgen:dependencies:end -->
