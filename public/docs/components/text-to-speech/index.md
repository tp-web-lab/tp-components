<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="text-to-speech" library="components" size="1.25em"></tp-icon> Text to speech

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-text-to-speech>` element reads text aloud.

<!-- tp-docgen:introduction:start -->
``` raw html
<tp-text-to-speech lang="en-GB" show-text="">
  <script type="tp/txt">
    Welcome to tp-components. This example uses the browser speech synthesis service.
  </script>
</tp-text-to-speech>
```
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-text-to-speech" src="/docs/components/text-to-speech/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::: tp-tabs
no content
: ```html
  <tp-text-to-speech></tp-text-to-speech>
  ```

value attribute
: ```html
  <tp-text-to-speech value="Welcome to tp-components. This example uses the browser speech synthesis service."></tp-text-to-speech>
  ```

internal HTML
: Direct child text is read as source. Use an internal script to preserve literal markup.

internal script
: ```html
  <tp-text-to-speech lang="en-GB" show-text="">
    <script type="tp/txt">
      Welcome to tp-components. This example uses the browser speech synthesis service.
    </script>
  </tp-text-to-speech>
  ```

  The component also accepts `tp/text-to-speech` and `tp/tp-text-to-speech`.

external file
: ```html
  <tp-text-to-speech src="/docs/components/text-to-speech/examples/initial-content.txt"></tp-text-to-speech>
  ```

Javascript API
: ```js
  import "/components/text-to-speech/text-to-speech.js";

  const component = document.createElement("tp-text-to-speech");
  component.setAttribute("lang", "en-GB");
  component.setAttribute("show-text", "");
  const script = document.createElement("script");
  script.setAttribute("type", "tp/txt");
  script.textContent = "Welcome to tp-components. This example uses the browser speech synthesis service.";
  component.append(script);
  document.body.append(component);
  ```
:::

The shared reader uses the first available source in this order: **`src` → `value` → internal script → direct or predefined content**.

### Initial configuration

- To play a recording, set `audio` to its URL. If playback fails, the selected engine reads the text.
- To choose a speech engine, set `engine` to `browser` (default) or `kokoro`.
- To start reading after the source is loaded when browser policy permits it, add the boolean `autoplay` attribute.
- To read text from another element, set `for` to that element’s ID.
- To caption the group of controls, set `legend` to the legend text.
- To replace playback controls with a single speak/stop icon button, add the boolean `lite` attribute.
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

- To activate the focused speech control, press <kbd>Enter</kbd>/<kbd>Space</kbd>.

### Authoring

#### Compare browser and Kokoro voices

The default engine is `browser`. Select `engine="kokoro"` to try local neural speech. The first reading downloads about 110 MB from Hugging Face and jsDelivr, including the Kokoro model, ONNX Runtime Web, eSpeak NG and voice data. The text is processed on your device. The model is shared by readers on the same page. Generation may take several seconds. A failed generation displays an error so you can tell which engine you heard.

```html
<tp-text-to-speech engine="kokoro" lang="en-GB" voice="bf_alice"
  value="Look at the square on the grid."></tp-text-to-speech>
<tp-text-to-speech engine="kokoro" lang="fr-FR" voice="ff_siwis"
  value="Regardez le carré sur la grille."></tp-text-to-speech>
```

This experiment supports up to 1,000 characters per reading. Try `af_heart` or `am_michael` for American English, `bf_alice` or `bm_george` for British English, and `ff_siwis` for French. Kokoro generates a single WAV at 24 kHz. Browser-specific inline voice changes, timed pauses, triggers and word tracking are unavailable during Kokoro playback.

#### Recordings and browser speech

Set `audio` to a recording URL and keep the transcript in `value`, a script or a text file loaded with `src`. For example, `<tp-text-to-speech audio="notes/look.mp3" lang="en-GB" value="Look at the square." show-text></tp-text-to-speech>` plays the recording first. If playback fails, the browser reads the transcript from the beginning when speech synthesis is available. The JavaScript property is `audio`.

Pause, Resume, Stop and volume apply to recordings. Voice selection, inline pauses, triggers and word synchronization apply only to synthesized speech. Record the pauses you want in the audio file.

The source can be supplied through `value`, a `tp/txt` or `tp/text-to-speech` script, direct text, or an external file.

::: tp-tabs
value
: ```html
  <tp-text-to-speech value="Welcome to tp-components." lang="en-US" show-text></tp-text-to-speech>
  ```

internal script
: ```html
  <tp-text-to-speech lang="en-US">
    <script type="tp/txt">
      Welcome to tp-components.
    </script>
  </tp-text-to-speech>
  ```

external file
: ```html
  <tp-text-to-speech src="welcome.txt" lang="en-US"></tp-text-to-speech>
  ```

direct text
: ```html
  <tp-text-to-speech lang="en-US">Welcome to tp-components.</tp-text-to-speech>
  ```
:::

The source text is hidden by default; add `show-text` to display it beside the controls.

Set `pause-between-lines="800"` to insert 800 milliseconds of silence between nonempty lines. Its default is 0 (no added silence). Blank lines do not add extra pauses, and there is no automatic pause before the first or after the last line.

Insert `[pause=1500]` anywhere in the source for an explicit 1500-millisecond pause, even without `pause-between-lines`. At a line boundary, an explicit pause replaces the automatic line pause instead of adding to it. `[pause=0]` suppresses that automatic pause. Durations are nonnegative integer milliseconds, up to 2147483647; invalid line durations disable automatic pauses, and malformed commands remain literal text.

Valid pause commands are neither spoken nor displayed with `show-text`. Displayed text retains line breaks. Pause freezes both speech and the remaining silence; Resume continues from that point. Stop, a changed source, a changed `pause-between-lines` value, or removing the component cancels pending segments. Speak restarts from the beginning. Start/end events describe the entire reading, not each segment.

Add the boolean `lite` attribute for a compact version with a single `tp-icon-button`: `speakerphone` starts reading and `speakerphone-off` stops it. The settings menu and Pause/Resume buttons are omitted; `show-text` remains available. The accessible button label changes between Speak and Stop, and the status remains available to assistive technology.

```html
<tp-text-to-speech value="Welcome to tp-components." lang="en-US" lite></tp-text-to-speech>
```

A settings icon (`tp-icon-button`, `name="settings"`, `library="tp"`) before the playback buttons opens a `tp-dropdown` listing voices compatible with `lang` (including an inherited language). For example, `en` or `en-US` offers English voices, while `fr` or `fr-FR` offers French voices. Each entry shows the voice name and its locale. Selecting a voice updates `voice` and stops the current reading, without changing `lang` or starting playback. Automatic removes the explicit voice override and lets the browser choose. The list updates when the browser publishes additional voices.

The installed voices and their quality depend on the browser and operating system. Playback usually requires a user action; `autoplay` may therefore be rejected by browser policy.

By default, the browser chooses its voice for the component's language, including an inherited `lang`. Set `lang="en-US"` for English text or `lang="fr-FR"` for French text. The component selects a specific installed voice only when `voice` is explicitly supplied; an unmatched request leaves the browser's default selection unchanged.

Without `for`, the source order is imposed by the library: `src`, then `value`, then the internal script, then direct text. A loading error from `src` is reported instead of silently selecting a lower-priority source. With `for`, the referenced document element supplies the text instead.

`for` accepts an element ID, without `#`, whether the target is a paragraph, article, list, container or web component. Put the target in the same document before the speech component. Ordinary elements are read without modifying their DOM or animating their contents; only `tp-typewriting` enables synchronized revealing. Paragraphs, list items, table cells and line breaks retain text separators. Scripts, styles, templates, hidden content and form controls are excluded. Images are not described, and closed shadow roots or iframe documents are not traversed. A reference to the speech component itself is rejected; a container containing it is supported, with the speech controls excluded. Editing the target stops playback and refreshes the text for the next reading.

#### Voices in a dialogue

Insert `[voice=Name]` anywhere in the source to use a named browser voice for the following text. Names may contain spaces and are matched without regard to case; surrounding spaces are ignored. The selected voice remains active across pauses until the next voice command. `[voice=default]` restores the component voice selected through the settings menu or the `voice` attribute. Each new reading starts with that component voice.

Voice names depend on the browser and operating system. Open Speech voice settings to see names available for the current language. An unknown name falls back to the component voice, or to the browser default if none is selected. An explicitly named voice uses its own language. The command does not change the component's `voice` or `lang` attributes.

Voice commands are neither spoken nor shown with `show-text`. Empty, whitespace-only or unclosed commands remain literal text. Combine them with `[pause=…]` and `pause-between-lines`; a voice change itself does not add a timed pause. If the voice catalogue is initially empty, playback waits up to one second before falling back to the available browser voice.

#### Showing selected passages

With the `show-text` attribute, `[hide-text]` hides the following transcript text until `[show-text]` restores its visibility. Text before the first command is visible. Repeated commands simply keep the requested state; an unmatched `[hide-text]` hides the rest of the transcript. These commands affect the displayed transcript immediately, independently of playback progress.

Unless disabled by `[speech-off]`, all passages are still read aloud, including hidden ones. The commands themselves are neither displayed nor spoken. Voice changes and pauses still apply inside hidden passages. Without the `show-text` attribute, the entire transcript remains hidden, even when it contains `[show-text]`. These commands only affect the component's own transcript, not a linked source element. Start/end events contain the enabled spoken text.

```html
<tp-text-to-speech lang="en-GB" show-text>
  <script type="tp/txt">
    Listen and answer the question.
    [hide-text]The workshop starts at nine.[pause=500]
    [show-text]What time does the workshop start?
  </script>
</tp-text-to-speech>
```

#### Selecting spoken passages

`[speech-off]` excludes the following text from speech until `[speech-on]` re-enables it. Speech starts enabled on every reading. Repeated commands keep the requested state; an unmatched `[speech-off]` excludes the remainder. These commands are neither shown nor pronounced, and do not change transcript visibility: use `[hide-text]` and `[show-text]` independently for that.

Pauses and line breaks inside a speech-disabled passage do not add silence. Voice commands still select the voice to use when speech resumes. An explicit pause outside the disabled passage is retained. Source offsets are preserved for linked typewriting. If all text is disabled, no utterance or start/end event is produced. Malformed commands remain literal text.

```html
<tp-text-to-speech lang="en-GB" show-text>
  <script type="tp/txt">
    [speech-off]Instructions: listen, then select your answer.
    [speech-on][hide-text]The workshop starts at nine.
    [speech-off][show-text]What time does the workshop start?
  </script>
</tp-text-to-speech>
```

#### Automatic punctuation and blank-line pauses

Punctuation and blank-line pauses apply automatically without attributes or commands in the source. Defaults are 200 ms after commas, 400 ms after semicolons and colons, 600 ms after sentence punctuation and 1,000 ms per blank line. Override any duration when needed:

```html
<tp-text-to-speech
  pause-after-comma="200"
  pause-after-semicolon="400"
  pause-after-colon="400"
  pause-after-sentence="600"
  pause-per-blank-line="1000"
  lang="en-GB" show-text
>
  <script type="tp/txt">
    First, listen to this idea; then consider the next one: punctuation sets the pace.

    A new paragraph follows one blank line.
  </script>
</tp-text-to-speech>
```

Set an attribute to `0` to disable its additional pause. Removing it restores its default duration. Durations are integer milliseconds from 0 to 2,147,483,647; invalid values use zero. These are additional silences after the browser finishes the preceding utterance, not an exact total duration including the voice's own natural prosody. Changing a pause setting cancels the current reading.

`pause-after-sentence` applies to `.`, `!`, `?`, `…` and runs such as `...` or `?!`. A punctuation cluster produces one pause using its largest configured duration. Closing quotation marks and brackets stay with the preceding utterance. Boundaries require following whitespace or the end of the spoken passage, so punctuation inside decimals, clock times and ordinary URL tokens is not split. This is punctuation matching, not grammatical sentence analysis: abbreviations followed by whitespace also count as boundaries. An explicit `[pause=0]` can suppress a particular automatic pause.

`pause-per-blank-line` counts each blank or whitespace-only line **between spoken passages**. One blank line adds its configured duration; two consecutive blank lines add twice that duration, capped at the maximum timer value. Leading and trailing blank lines add no delay. A normal line wrap does not count as a blank line; the existing `pause-between-lines` setting remains available for that.

When punctuation, line and blank-line pauses coincide, the longest automatic duration is used instead of adding them together. An adjacent explicit `[pause=…]`, including zero, replaces that automatic pause. A configured final punctuation pause completes before the reader emits its end event. Pauses do not change the source, transcript, voice selection or linked word offsets. `speech-off` passages add no automatic pauses. A following `[trigger=clic]` is emitted only after the preceding silence has completed; Pause/Resume and Stop work during these silences just as they do for explicit pauses.

#### Named playback triggers

Insert `[trigger=clic]` to emit a `tp-text-to-speech-trigger` event exactly at that point in the reading, after preceding speech and pauses and before following text. `event.detail` contains `name` and the zero-based `offset` of the command in the source. The command is neither spoken nor shown in the transcript. Names begin with an ASCII letter followed by letters, digits, underscores, dots, colons or hyphens; malformed commands remain literal. Leading, trailing, consecutive and trigger-only sources are supported. Commands in `speech-off` passages are suppressed; hiding a transcript passage does not suppress them.

Pause postpones pending triggers, Resume continues from the same position, and Stop, source replacement or disconnection cancels remaining triggers. A listener may stop or pause playback synchronously at a trigger. `tp-*-multi-slides auto="notes"` uses the name `clic` to reveal the next step or navigate to the next slide. Other applications may use other names.

The reader also emits `tp-text-to-speech-ready` after its source loads, `tp-text-to-speech-pause`, `tp-text-to-speech-resume` and `tp-text-to-speech-stop` for playback controls. `tp-text-to-speech-end` denotes natural completion of the entire reading.

### Programming

#### From a programming language

Each program displays the **Basic usage** example for `tp-text-to-speech`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/text-to-speech/text-to-speech.js"></script>
  ```

import
: ```js
  import "/path/to/components/text-to-speech/text-to-speech.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/text-to-speech/text-to-speech.js";
  ```
:::

<!-- -->
## Examples

Set `for="spoken-text"` to read and progressively reveal a preceding `<tp-typewriting id="spoken-text">` in the same document. The linked text overrides all local speech sources. Speak restarts the reading; Pause and Resume suspend and continue the reveal; Stop, completion or errors show everything. The speech `rate`, not typewriting `speed`, controls playback; the target's `speed`, `delay`, `loop` and `word` are ignored while linked.

Progress follows the browser's [word boundary events](https://developer.mozilla.org/en-US/docs/Web/API/SpeechSynthesisUtterance/boundary_event). Text remains fully visible until the first word boundary arrives, and throughout playback when the voice supplies none. Reduced motion and reader interaction keep it visible too. Use one controller per target and a unique ID. An invalid target displays an error; changing its text stops playback. Remove `for` to restore local sources and independent typewriting.

In the Attributes preview, enter `attributes-spoken-text` in the `for` field to use the synchronized target, or `attributes-reading` for a normal article. Clear it to restore the local source.

The same examples are available in every markup language. **Basic usage** reproduces the introductory example. **Attributes** combines the author controls, including show-text, lite and the linked target. **English voices** and **French voices** let you choose a regional variant and compare its voices with the browser's automatic choice. **Synchronized speech** links playback with typewriting; **Read an element** reads an ordinary article without changing its appearance. Voice availability depends on the browser and operating system.

In **English voices** and **French voices**, edit the shared sample once. Press **Speak** under **Browser voice**, then under **Kokoro · AI voice**. Open the settings of either reader to change its voice. Both keep your text when you change the regional variant. Choose **Download WAV** after generation to reuse the clip in a slide note. The examples share a [comparison script](examples/voice-comparison.js).

::: tp-markup-converter { lite src="/docs/components/text-to-speech/examples/examples.html" }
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
@tp-dependency tp-button-group
@summary Button group component for organizing multiple buttons.
-->
<!--
@tp-dependency tp-dropdown
@summary Dropdown menu component.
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
@tp-dependency tp-typewriting
@summary Progressively reveals text one letter or one word at a time.
-->

- [`<tp-base>`](#/components/base/index.md) : Shared base class for tp-* components.
- [`<tp-button>`](#/components/button/index.md) : Button component that supports native button and link rendering.
- [`<tp-button-group>`](#/components/button-group/index.md) : Button group component for organizing multiple buttons.
- [`<tp-dropdown>`](#/components/dropdown/index.md) : Dropdown menu component.
- [`<tp-icon>`](#/components/icon/index.md) : SVG icon component with inline, URL, and registry sources.
- [`<tp-icon-button>`](#/components/icon-button/index.md) : Accessible icon button component.
- [`<tp-typewriting>`](#/components/typewriting/index.md) : Progressively reveals text one letter or one word at a time.

### External

<!--
@credit tp-utilities https://www.npmjs.com/package/@tp/tp-utilities
@summary Shared parsers, games and rendering utilities.
-->

- [tp-utilities](https://www.npmjs.com/package/@tp/tp-utilities) : Shared parsers, games and rendering utilities.
<!-- tp-docgen:dependencies:end -->
