<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="abc-music" library="components" size="1.25em"></tp-icon> ABC music

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-abc-music>` element displays a tune in ABC notation as scalable sheet music with optional playback.

<!-- tp-docgen:introduction:start -->
<tp-abc-music play cursor value="X:1&#10;K:C&#10;C D E F G A B c|B A G F E D C2|&#10;w: c d e f g a b c b a g f e d c"></tp-abc-music>
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-abc-music" src="/docs/components/abc-music/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::::: tp-tabs
No content
: An empty component displays no score.

Value attribute
: ```html
  <tp-abc-music play cursor value="X:1&#10;K:C&#10;C D E F G A B c|B A G F E D C2|&#10;w: c d e f g a b c b a g f e d c"></tp-abc-music>
  ```

Internal HTML
: Use an internal script for inline source. The next tab shows the accepted script type.

Internal script
: ```html
  <tp-abc-music>
    <script type="tp/abc">
      X:1
      K:C
      C D E F G A B c|B A G F E D C2|
      w: c d e f g a b c b a g f e d c
    </script>
  </tp-abc-music>
  ```

External file
: ```html
  <tp-abc-music src="/docs/components/abc-music/examples/scale.abc"></tp-abc-music>
  ```

JavaScript API
: ```js
  import "/components/abc-music/abc-music.js";

  const score = document.createElement("tp-abc-music");
  score.value = "X:1\nK:C\nC D E F G A B c|B A G F E D C2|\nw: c d e f g a b c b a g f e d c";
  score.play = true;
  document.body.append(score);
  ```
:::::

A non-empty `src` takes precedence over `value`, followed by an internal script.

The score provides **Save image** (SVG, PNG or WebP), **Save audio** (WAV) and **MIDI** (.mid). Each saves the selected tune. WAV and MIDI include the selected instrument and transposition. The compact player hides the export controls.

### Initial configuration

- To load a source file, set **`src`** to its URL.
- To supply ABC notation directly, set **`value`** to the score text. Use `&#10;` for line breaks in an HTML attribute.
- To open a specific tune in a book, set **`tune-id`** to its `X:` reference. An omitted or unknown reference selects the first tune.
- To display the audio player below the score, add **`play`**. Playback starts when you press Play and requires Web Audio.
- To show only the score and the Return to start and Play/Pause/Resume buttons, add **`lite`** alongside `play`. This hides the timeline, time display, settings and tune selector. Use `tune-id` to select a tune in a book. Without `play`, `lite` has no effect.
- To follow the notes and lyrics during playback, add **`cursor`** for a vertical marker and brand highlighting.
- To hide the most recently completed measure during playback, add **`hide-measure`**. The full score reappears when playback stops or finishes.
- To change the playback instrument, set **`instrument`** to a General MIDI program from `0` to `127`, such as `40` for violin. The default is `0` (acoustic grand piano), which also applies to invalid values. An explicit MIDI program in the score takes precedence. The local selector offers four synthesized instruments (piano, flute, violin and clarinet). Online it lists the 128 General MIDI programs. Playback automatically uses the local instruments when offline or when the sound library cannot be reached.
- To shift the notation and sound together, set **`transpose`** to a whole number of semitones from `-48` to `48`. The default is `0`. The ABC source and lyrics stay unchanged.
- To display fingerings below the staff, set **`tablature`** to `guitar`, `mandolin`, `violin`, `fiddle` or `string-quartet`. The bare attribute selects guitar. Omit it or use `none` to hide the tablature.
- To use a specific API manifest for component help, set `data-tp-help-src` to the manifest URL.
- To resolve relative help links against a source document, set `data-tp-markdown-source` to the document URL.
- To control the text direction, set `dir` to `ltr`, `rtl` or `auto`.
- To identify the language of the component content, set `lang` to a language tag such as `fr`.

### Keyboard shortcuts

<kbd>Mod</kbd> means <kbd>Ctrl</kbd> on Windows and Linux, or <kbd>Cmd</kbd> on macOS.

- To adjust the position on the focused timeline, press <kbd>↑</kbd>/<kbd>↓</kbd>/<kbd>←</kbd>/<kbd>→</kbd>.
- To activate a focused player button, press <kbd>Enter</kbd>/<kbd>Space</kbd>.

### Authoring

Select **Sleepers Awake (four voices)** in Examples to explore the [abcjs tablature demo](https://examples.abcjs.net/tablatures) ([MIT license](examples/abcjs-license.txt)). Each `V:` introduces a named voice. The `string-quartet` preset assigns tunings to the staves in score order, for two violins, viola and cello. The example plays the four voices together with the string ensemble timbre (program 48).

Add a lowercase `w:` line immediately after the melody to place one label beneath each note. In the scale example the labels are lowercase letters (a–g).

Start each tune with a unique reference (`X:`), a title (`T:`) and a key (`K:`). Separate tunes with a blank line. A book supplied through `src`, `value` or an internal script displays a Tune selector above the score even without `play`. Switching tunes stops playback and resets the timeline while preserving instrument, transpose and tablature settings.

The **Tune book** example uses [seven tunes](examples/tune-book.abc) from the [abcjs tune book example](https://github.com/paulrosen/abcjs/blob/main/docs/.vuepress/components/ExampleTuneBook.vue). Read `score.tunes` for references and titles after loading. Use `score.selectTune(77)` or `score.tuneId = "77"` to display Mary.

### Programming

Set `score.cursor` and `score.hideMeasure` independently during playback. Click or drag the timeline handle, or call `score.seek(seconds)` to change position. Changing `score.instrument`, `score.transpose` or `score.tablature` stops playback and applies the new setting. Tablature is also available without the player.

Call `start()` from a user gesture with playback enabled. Use `pause()` to hold the position, `start()` to resume and `rewind()` to return to the beginning. Call `stop()` to stop or cancel loading.

#### From a programming language

Each program displays the **Basic usage** example for `tp-abc-music`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/abc-music/abc-music.js"></script>
  ```

import
: ```js
  import "/path/to/components/abc-music/abc-music.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/abc-music/abc-music.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/abc-music/examples/examples.html" }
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
<!--
@tp-dependency tp-save-audio
@summary Downloads an anchored audio as MP3, OGG or WAV.
-->
<!--
@tp-dependency tp-save-image
@summary Downloads an anchored image as SVG, PNG or WebP.
-->

- [`<tp-base>`](#/components/base/index.md) : Shared base class for tp-* components.
- [`<tp-icon-button>`](#/components/icon-button/index.md) : Accessible icon button component.
- [`<tp-numberfield>`](#/components/numberfield/index.md) : Numeric field with an optional native range slider.
- [`<tp-save-audio>`](#/components/save-audio/index.md) : Downloads an anchored audio as MP3, OGG or WAV.
- [`<tp-save-image>`](#/components/save-image/index.md) : Downloads an anchored image as SVG, PNG or WebP.

### External

<!--
@summary No external dependency.
-->
No external dependency
<!-- tp-docgen:dependencies:end -->
