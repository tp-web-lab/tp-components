<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="midi-player" library="components" size="1.25em"></tp-icon> MIDI player

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-midi-player>` element plays MIDI files in the browser with adjustable tempo, instrument and transposition.

<!-- tp-docgen:introduction:start -->
<tp-midi-player src="/docs/components/midi-player/examples/frere-jacques.mid"></tp-midi-player>
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-midi-player" src="/docs/components/midi-player/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::: tp-tabs
no content
: The controls stay disabled until a file is loaded.

  ```html
  <tp-midi-player></tp-midi-player>
  ```

value attribute
: The player reads binary MIDI files from `src`.

internal HTML
: This component does not use child HTML for its initial content.

internal script
: This component does not read an internal script.

external file
: ```html
  <tp-midi-player src="/docs/components/midi-player/examples/frere-jacques.mid"></tp-midi-player>
  ```

Javascript API
: ```js
  import "/components/midi-player/midi-player.js";

  const player = document.createElement("tp-midi-player");
  player.src = "/docs/components/midi-player/examples/frere-jacques.mid";
  document.body.append(player);
  ```
:::

### Initial configuration

- To load a score, set `src` to a MIDI file. Relative paths start in the source document’s directory.
- To keep just the transport controls and time display, add `lite`.
- To change playback speed, set `tempo` to `50` to practise at half speed or `tempo="150"` to play at one and a half times the original speed. The range is 25–300 percent.
- To shift melodic notes, set `transpose` to a semitone offset from −48 to 48.
- To select a playback instrument, set `instrument` to a General MIDI program from `0` to `127`. Use `-1` to follow program changes in the file.
- To use a specific API manifest for component help, set `data-tp-help-src` to the manifest URL.
- To resolve relative help links against a source document, set `data-tp-markdown-source` to the document URL.
- To control the text direction, set `dir` to `ltr`, `rtl` or `auto`.
- To identify the language of the component content, set `lang` to a language tag such as `fr`.

### Keyboard shortcuts

<kbd>Mod</kbd> means <kbd>Ctrl</kbd> on Windows and Linux, or <kbd>Cmd</kbd> on macOS.

- To focus the next control, press <kbd>Tab</kbd>.
- To adjust the position on the focused timeline, press <kbd>↑</kbd>/<kbd>↓</kbd>/<kbd>←</kbd>/<kbd>→</kbd>.
- To activate a focused player button, press <kbd>Enter</kbd>/<kbd>Space</kbd>.

### Authoring

Use a Standard MIDI file in format 0 or 1 with ticks per quarter note. Tracks share the tempo map. Notes can overlap, and the sustain pedal extends held notes. Files with independent sequences (format 2) or SMPTE timing are unsupported.

Web Audio synthesizes notes locally, without a MIDI device or downloaded sound bank. The four sounds approximate instrument families. General MIDI programs 0–127 map to these sounds. Percussion uses short tones. Pitch bends and effects are not reproduced.

### Programming

Call `play()` from a user gesture, `pause()` to retain the current position or `rewind()` to stop and return to the start. Use `seek(seconds)` to move within the original timeline. The clock reflects the current playback speed.

#### From a programming language

Each program displays the **Basic usage** example for `tp-midi-player`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/midi-player/midi-player.js"></script>
  ```

import
: ```js
  import "/path/to/components/midi-player/midi-player.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/midi-player/midi-player.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/midi-player/examples/examples.html" }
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
@tp-dependency tp-icon-button
@summary Accessible icon button component.
-->
<!--
@tp-dependency tp-numberfield
@summary Numeric field with an optional native range slider.
-->

- [`<tp-base>`](#/components/base/index.md) : Shared base class for tp-* components.
- [`<tp-icon-button>`](#/components/icon-button/index.md) : Accessible icon button component.
- [`<tp-numberfield>`](#/components/numberfield/index.md) : Numeric field with an optional native range slider.

### External

<!--
@credit tp-utilities https://www.npmjs.com/package/@tp/tp-utilities
@summary Shared parsers, games and rendering utilities.
-->

- [tp-utilities](https://www.npmjs.com/package/@tp/tp-utilities) : Shared parsers, games and rendering utilities.
<!-- tp-docgen:dependencies:end -->
