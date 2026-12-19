<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="typewriting" library="components" size="1.25em"></tp-icon> Typewriting

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-typewriting>` element progressively reveals text one letter or one word at a time.

<!-- tp-docgen:introduction:start -->
<tp-typewriting speed="20">
  <p>Welcome to <strong>tp-components</strong>. Make your words appear progressively.</p>
</tp-typewriting>
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-typewriting" src="/docs/components/typewriting/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::::: tp-tabs
no content
: ```html
  <tp-typewriting></tp-typewriting>
  ```

value attribute
: This component does not use a `value` attribute for initial content.

internal HTML
: Place the content directly inside the **`<tp-typewriting>`** element.

  ```html
  <tp-typewriting speed="20">
    <p>Welcome to <strong>tp-components</strong>. Make your words appear progressively.</p>
  </tp-typewriting>
  ```

internal script
: This component does not read its initial content from an internal script.

external file
: This component does not load its initial content from an external file.

Javascript API
: ```js
  import "/components/typewriting/typewriting.js";

  const component = document.createElement("tp-typewriting");
  component.setAttribute("speed", "20");
  const p = document.createElement("p");
  p.append("Welcome to ");
  const strong = document.createElement("strong");
  strong.textContent = "tp-components";
  p.append(strong);
  p.append(". Make your words appear progressively.");
  component.append(p);
  document.body.append(component);
  ```
:::::

### Initial configuration

- To delay the first reveal and subsequent repetitions, set `delay` to the delay in milliseconds.
- To repeat the reveal after the complete text has been displayed, add the boolean `loop` attribute.
- To adjust the text reveal speed, set `speed` to the number of letters per second, or words per second in word mode.
- To reveal the text one word at a time, add the boolean `word` attribute.
- To use a specific API manifest for component help, set `data-tp-help-src` to the manifest URL.
- To resolve relative help links against a source document, set `data-tp-markdown-source` to the document URL.
- To control the text direction, set `dir` to `ltr`, `rtl` or `auto`.
- To identify the language of the component content, set `lang` to a language tag such as `fr`.

### Keyboard shortcuts

<kbd>Mod</kbd> means <kbd>Ctrl</kbd> on Windows and Linux, or <kbd>Cmd</kbd> on macOS.

- To reveal all text and stop repetition, press <kbd>Tab</kbd> to focus the animation or a control inside it.

### Authoring

Place the content directly inside the component. `speed` is the number of letters per second (default `20`), or words per second when `word` is present. Higher values reveal text faster: `speed="10"` is slower than `speed="40"`. Fractional values are accepted, for example `speed="0.5" word` reveals one word every two seconds. Letters are Unicode grapheme clusters: accents and combined emoji are not split apart. Word segmentation respects Unicode word boundaries, with adjacent punctuation attached to the word. Formatting boundaries are also segmentation boundaries.

`delay` remains a duration in milliseconds before the first reveal (default `0`). Add `loop` to repeat; the completed text stays visible for `delay` milliseconds, or at least one reveal interval (`1000 / speed` milliseconds), before restarting. `speed="0"` pauses the reveal; clicking or focusing still reveals everything. Changing speed restarts the animation from the beginning. Negative, empty or invalid values use their defaults. Boolean attributes follow presence=true, absence=false.

HTML formatting and author elements are retained, not recreated. Text in native controls, scripts, styles, editable regions, SVG and mathematical content is not animated. Images and other non-text content appear immediately. Changes to the content or animation attributes restart the effect; disconnecting stops timers and restores the original text structure.

Hovering pauses the timed reveal at its current letter or word, including the initial delay and the pause between loops. Moving the pointer away resumes with the remaining delay. Clicking or focusing still reveals all text and stops repetition. Speech-synchronized text continues to follow its speech controller.

When the component is inside an initially hidden tab or panel, the reveal starts when that container becomes visible. Hiding the panel stops the animation; opening it again starts a new reveal.

Readers requesting reduced motion see the complete content immediately, even with `loop`. Assistive technology receives the full text from the start without repeated live announcements. Use this effect for short decorative passages, not to withhold essential instructions. Clicking or focusing the component stops the current animation; changing its settings can start it again once focus has left.

### Programming

#### Programming notes

Set `speed`, `delay`, `loop` or `word` through attributes or their corresponding JavaScript properties. Changes restart the animation asynchronously. No custom events are emitted.

#### From a programming language

Each program displays the **Basic usage** example for `tp-typewriting`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/typewriting/typewriting.js"></script>
  ```

import
: ```js
  import "/path/to/components/typewriting/typewriting.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/typewriting/typewriting.js";
  ```
:::

<!-- -->
## Examples

Link a `tp-text-to-speech` with `for="spoken-text"` to a preceding `tp-typewriting` with `id="spoken-text"` in the same document. Its text becomes the single source for speech. While linked, `speed`, `delay`, `loop` and `word` do not drive the reveal: words follow the speech engine's [boundary events](https://developer.mozilla.org/en-US/docs/Web/API/SpeechSynthesisUtterance/boundary_event). Use the speech `rate` to adjust the next reading. Pause freezes the reveal; Resume continues it; Stop, completion and errors show everything.

The complete text stays visible until the first word boundary arrives. With voices that report none, it stays visible throughout; no timing estimate is used. Reduced motion or clicking/focusing the text also keeps it fully visible. Use one speech controller per target. Editing the linked text stops playback; press Speak to read the updated text. Removing `for` restores independent typewriting.

::: tp-markup-converter { lite src="/docs/components/typewriting/examples/examples.html" }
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

- [`<tp-base>`](#/components/base/index.md) : Shared base class for tp-* components.

### External

<!--
@summary No external dependency.
-->
No external dependency
<!-- tp-docgen:dependencies:end -->
