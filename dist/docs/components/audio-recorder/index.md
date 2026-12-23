<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="audio-recorder" library="components" size="1.25em"></tp-icon> Audio recorder

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-audio-recorder>` element records audio for playback, download and optional speech transcription.

<!-- tp-docgen:introduction:start -->
<tp-audio-recorder></tp-audio-recorder>
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-audio-recorder" src="/docs/components/audio-recorder/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::::: tp-tabs
no content
: ```html
  <tp-audio-recorder></tp-audio-recorder>
  ```

value attribute
: ```html
  <tp-audio-recorder value="Look at the square on the grid."></tp-audio-recorder>
  ```

internal HTML
: ```html
  <tp-audio-recorder>Look at the square on the grid.</tp-audio-recorder>
  ```

internal script
: ```html
  <tp-audio-recorder>
    <script type="tp/txt">
      Look at the square on the grid.
      Each side is two units long.
    </script>
  </tp-audio-recorder>
  ```

external file
: ```html
  <tp-audio-recorder src="/docs/components/audio-recorder/examples/square.txt"></tp-audio-recorder>
  ```

Javascript API
: ```js
  import "/components/audio-recorder/audio-recorder.js";

  const component = document.createElement("tp-audio-recorder");
  component.setAttribute("legend", "Reading aloud");
  component.value = "Look at the square on the grid.";
  document.body.append(component);
  ```
:::::

The reading script follows this priority order: **src → value → internal script → direct or predefined content**.

### Initial configuration

- To load a reading script, set `src` to the URL of a plain text file.
- To display a reading script, set `value` to the text or an empty string to open a blank **Text to read** field.
- To caption the group of controls, set `legend` to the legend text.
- To send Safari speech recognition results to another element, set `transcript` to its CSS selector.
- To use a specific API manifest for component help, set `data-tp-help-src` to the manifest URL.
- To resolve relative help links against a source document, set `data-tp-markdown-source` to the document URL.
- To control the text direction, set `dir` to `ltr`, `rtl` or `auto`.
- To identify the language of the component content, set `lang` to a language tag such as `fr`.

### Keyboard shortcuts

<kbd>Mod</kbd> means <kbd>Ctrl</kbd> on Windows and Linux, or <kbd>Cmd</kbd> on macOS.

- To save the audio file, press <kbd>Enter</kbd> on Download recording.

### Authoring

Place `<tp-audio-recorder></tp-audio-recorder>` where learners should record a spoken response. No attribute or child content is required for audio-only recording. The component creates its own recording controls, playback element, download link and status message.

In **Speaker notes**, edit the text before pressing **Record**. The field stays visible and read-only during the take. Scroll long notes independently. **Stop** lets you edit again. **Clear** keeps the reading script for another take. The `value` property returns the edited text. The optional `transcript` target receives what you actually say.

To narrate a [Beamer](../beamer/index.md) step, download the recording, place it alongside your presentation and use its actual filename in `\note<1>[lang=en-GB,audio=recording.webm]{Look at the square on the grid.}`. Keep the full spoken text in the note for speech fallback.

Microphone permission is requested only after Record is selected. Use localhost or HTTPS and a browser supporting MediaRecorder. If permission is declined, a message explains how to retry; the rest of the document stays usable. The browser chooses the recording format (usually WebM or MP4).

Record again to replace a previous response after the new capture succeeds. Clear removes the current recording and clears its transcript target. Recordings stay in memory: download before leaving the page. Navigation, disconnection and page exit release the microphone and discard local audio. No grading or audio-file upload is performed by the component.

Simultaneous recording and transcription is temporarily enabled only in Safari. In other browsers, setting `transcript` displays a warning: recording remains available, but transcription does not start.

Set `transcript="#spoken-answer"` to transcribe speech into the first element matching that CSS selector in the recorder's document. A `tp-textfield`, input or textarea receives the text through its `value`; another element receives plain `textContent`. The target must exist when Record is pressed and must not contain the recorder or belong to its internal controls. Missing or invalid targets produce a status message without blocking audio recording.

Only final recognition results are written. Each new recording replaces the target text when its first final result arrives, then updates the complete transcript without duplicating earlier phrases. Both `input` and `change` events bubble from the target, so a textfield inside `tp-fill-blank-question` is collected and checked like a typed answer. Provide an Answers list for automatic correction; for free speech with self-assessment, use `tp-question` instead.

Use `lang="en-US"` (or another language tag) on the recorder or an ancestor to choose the recognition language. Stop allows pending final results; Clear cancels recognition and clears the transcript. Changing `transcript` or `lang`, disconnecting the recorder or starting another recording cancels the old recognition session. Review or edit the result after recognition finishes. Wait for “Listening…” before speaking. Provisional words appear in the status; only finalized words are written to the target. If the browser ends a session after producing finalized text while recording continues, recognition resumes and retains earlier segments. Sessions ending without finalized words, or with an error, are not retried automatically; the status explains how to continue.

Transcription uses the browser's Web Speech API, whose availability varies. Some browsers send audio to an online recognition service; optional transcription is therefore not guaranteed to stay on the device or work offline. When recognition is unavailable or denied, audio recording remains usable and learners can type their answers. See [SpeechRecognition](https://developer.mozilla.org/en-US/docs/Web/API/SpeechRecognition).

When embedding the component in an iframe, its containing page must permit microphone access. Do not request permission on page load; the component requests it only after the user selects Record.

Listen for `tp-audio-recorder-recorded` to obtain the completed recording as `event.detail.blob`. The component does not upload this data. Use `start()`, `stop()` and `clear()` to operate the recorder from JavaScript.

### Programming

#### From a programming language

Each program displays the **Basic usage** example for `tp-audio-recorder`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/audio-recorder/audio-recorder.js"></script>
  ```

import
: ```js
  import "/path/to/components/audio-recorder/audio-recorder.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/audio-recorder/audio-recorder.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/audio-recorder/examples/examples.html" }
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
@tp-dependency tp-textfield
@summary Single-line and automatically growing multiline text field.
-->

- [`<tp-base>`](#/components/base/index.md) : Shared base class for tp-* components.
- [`<tp-button>`](#/components/button/index.md) : Button component that supports native button and link rendering.
- [`<tp-button-group>`](#/components/button-group/index.md) : Button group component for organizing multiple buttons.
- [`<tp-textfield>`](#/components/textfield/index.md) : Single-line and automatically growing multiline text field.

### External

<!--
@summary No external dependency.
-->
No external dependency
<!-- tp-docgen:dependencies:end -->
