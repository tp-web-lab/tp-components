<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="speech-to-text" library="components" size="1.25em"></tp-icon> Speech to text

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-speech-to-text>` element transcribes speech from the microphone into editable text.

<!-- tp-docgen:introduction:start -->
<tp-speech-to-text lang="en-US" interim-results=""></tp-speech-to-text>
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-speech-to-text" src="/docs/components/speech-to-text/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::::: tp-tabs
no content
: ```html
  <tp-speech-to-text></tp-speech-to-text>
  ```

value attribute
: ```html
  <tp-speech-to-text value="Meeting notes"></tp-speech-to-text>
  ```

internal HTML
: This component does not use child HTML for its initial content.

internal script
: This component does not read its initial content from an internal script.

external file
: This component does not load its initial content from an external file.

Javascript API
: ```js
  import "/components/speech-to-text/speech-to-text.js";

  const component = document.createElement("tp-speech-to-text");
  component.setAttribute("value", "Meeting notes");
  document.body.append(component);
  ```
:::::

### Initial configuration

- To request multiple recognition results in one session, add the boolean `continuous` attribute.
- To disable editing and stop speech recognition, add the boolean `disabled` attribute.
- To display provisional recognition separately from the final transcript, add the boolean `interim-results` attribute.
- To caption the group of controls, set `legend` to the legend text.
- To record audio for replay alongside Safari speech recognition, add the boolean `record` attribute.
- To supply transcript inline, set `value` to its text.
- To use a specific API manifest for component help, set `data-tp-help-src` to the manifest URL.
- To resolve relative help links against a source document, set `data-tp-markdown-source` to the document URL.
- To control the text direction, set `dir` to `ltr`, `rtl` or `auto`.
- To identify the language of the component content, set `lang` to a language tag such as `fr`.

### Keyboard shortcuts

This component has no dedicated keyboard shortcuts.

### Authoring

Add the boolean `record` attribute to capture audio alongside recognition. This combination is temporarily enabled only in Safari. Other browsers show a warning and keep transcription alone, when their recognition API is available. Start begins recognition first and then requests audio capture when listening starts. Wait for the recording status before speaking. Stop, recognition ending, or disabling the component stops capture. Clear removes both outputs. Recording failure does not cancel transcription. Audio stays local and can be replayed or downloaded; recognition may use the browser’s online service. The attribute is absent by default.

The inherited `lang` attribute determines recognition language. `continuous` requests multiple results within a session; the browser can still end that session. `interim-results` displays provisional text separately; only final text is committed to `value`. Each new session appends to the existing value. Editing `value`, typing in the field, changing recognition settings or disabling the component cancels active recognition to prevent stale results from overwriting edits.

::: tp-tabs
HTML
: ```html
  <tp-speech-to-text lang="en-US" interim-results></tp-speech-to-text>
  ```

JavaScript
: ```js
  const speech = document.querySelector('tp-speech-to-text');
  speech.addEventListener('tp-speech-to-text-result', (event) => {
    console.log(event.detail.value, event.detail.interim);
  });
  ```
:::

Unlike `tp-text-to-speech`, this component acquires input from the microphone, not from a script or `src` file. `value` can supply initial editable text. The public methods are `start()`, `stop()`, `abort()` and `clear()`. Call `start()` from a user action. `abort()` discards provisional results but retains committed text; removing the component also releases its microphone session.

#### Browser support and privacy

Recognition depends on the browser, operating system, language and service availability. The component detects `SpeechRecognition` and the prefixed `webkitSpeechRecognition`; if neither is present, it disables Start and retains keyboard input. An exposed API does not guarantee that its recognition service is usable. Permission denial, unavailable microphones and service/network failures are reported in the status and the error event.

Use HTTPS or localhost and allow microphone access. Embedded examples may also need permission in their containing iframe. Depending on the browser, audio can be sent to a remote recognition service and an internet connection may be required. Without `record`, the component does not store an audio file. Recognition is not guaranteed to work offline. Inform users before they dictate sensitive content. See [SpeechRecognition compatibility and privacy notes](https://developer.mozilla.org/en-US/docs/Web/API/SpeechRecognition).

### Programming

#### From a programming language

Each program displays the **Basic usage** example for `tp-speech-to-text`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/speech-to-text/speech-to-text.js"></script>
  ```

import
: ```js
  import "/path/to/components/speech-to-text/speech-to-text.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/speech-to-text/speech-to-text.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/speech-to-text/examples/examples.html" }
:::

<!-- -->
<!-- tp-docgen:dependencies:start -->
## Dependencies

All tp-components and external tools used by this component are loaded automatically by this component if they have not already been loaded by another component.

### Internal

<!--
@tp-dependency tp-audio-recorder
@summary Records microphone audio locally for replay and download.
-->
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
@tp-dependency tp-stack
@summary Vertical stack layout component.
-->
<!--
@tp-dependency tp-textfield
@summary Single-line and automatically growing multiline text field.
-->

- [`<tp-audio-recorder>`](#/components/audio-recorder/index.md) : Records microphone audio locally for replay and download.
- [`<tp-base>`](#/components/base/index.md) : Shared base class for tp-* components.
- [`<tp-button>`](#/components/button/index.md) : Button component that supports native button and link rendering.
- [`<tp-button-group>`](#/components/button-group/index.md) : Button group component for organizing multiple buttons.
- [`<tp-stack>`](#/components/stack/index.md) : Vertical stack layout component.
- [`<tp-textfield>`](#/components/textfield/index.md) : Single-line and automatically growing multiline text field.

### External

<!--
@summary No external dependency.
-->
No external dependency
<!-- tp-docgen:dependencies:end -->
