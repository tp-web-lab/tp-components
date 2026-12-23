<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="abc-music-viewer" library="components" size="1.25em"></tp-icon> ABC music viewer

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-abc-music-viewer>` element provides an interactive ABC notation editor with a sheet music preview and optional playback.

<!-- tp-docgen:introduction:start -->
<tp-abc-music-viewer play cursor value="X:1&#10;K:C&#10;C D E F G A B c|B A G F E D C2|&#10;w: c d e f g a b c b a g f e d c"></tp-abc-music-viewer>
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-abc-music-viewer" src="/docs/components/abc-music-viewer/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::::: tp-tabs
No content
: An empty component displays no score.

Value attribute
: ```html
  <tp-abc-music-viewer play cursor value="X:1&#10;K:C&#10;C D E F G A B c|B A G F E D C2|&#10;w: c d e f g a b c b a g f e d c"></tp-abc-music-viewer>
  ```

Internal HTML
: Direct child text is read as source. Use an internal script to preserve literal markup.

Internal script
: ```html
  <tp-abc-music-viewer>
    <script type="tp/abc">
      X:1
      K:C
      C D E F G A B c|B A G F E D C2|
      w: c d e f g a b c b a g f e d c
    </script>
  </tp-abc-music-viewer>
  ```

External file
: ```html
  <tp-abc-music-viewer src="/docs/components/abc-music/examples/scale.abc"></tp-abc-music-viewer>
  ```

JavaScript API
: ```js
  import "/components/abc-music-viewer/abc-music-viewer.js";

  const score = document.createElement("tp-abc-music-viewer");
  score.value = "X:1\nK:C\nC D E F G A B c|B A G F E D C2|\nw: c d e f g a b c b a g f e d c";
  score.play = true;
  document.body.append(score);
  ```
:::::

A non-empty `src` takes precedence over `value`, followed by an internal script.

The score provides **Save image** (SVG, PNG or WebP), **Save audio** (WAV) and **MIDI** (.mid). Each saves the selected tune. WAV and MIDI include the selected instrument and transposition. The compact player hides the export controls.

### Initial configuration

- To prevent edits to the source, add the boolean `readonly` attribute. Readers can still select and copy code and use the viewer controls.
- To load a source file, set **`src`** to its URL.
- To supply ABC notation directly, set **`value`** to the score text. Use `&#10;` for line breaks in an HTML attribute.
- To open a specific tune in a book, set **`tune-id`** to its `X:` reference. An omitted or unknown reference selects the first tune.
- To display the audio player below the score, add **`play`**. Playback starts when you press Play and requires Web Audio.
- To use compact viewer controls and a compact player, add **`lite`**.
- To choose the viewer layout, set **`mode`** to default, lite or simple.
- To follow the notes and lyrics during playback, add **`cursor`** for a vertical marker and brand highlighting.
- To hide the most recently completed measure during playback, add **`hide-measure`**. The full score reappears when playback stops or finishes.
- To change the playback instrument, set **`instrument`** to a General MIDI program from `0` to `127`, such as `40` for violin. The default is `0` (acoustic grand piano), which also applies to invalid values. An explicit MIDI program in the score takes precedence. The local selector offers four synthesized instruments (piano, flute, violin and clarinet). Online it lists the 128 General MIDI programs. Playback automatically uses the local instruments when offline or when the sound library cannot be reached.
- To shift the notation and sound together, set **`transpose`** to a whole number of semitones from `-48` to `48`. The default is `0`. The ABC source and lyrics stay unchanged.
- To display fingerings below the staff, set **`tablature`** to `guitar`, `mandolin`, `violin`, `fiddle` or `string-quartet`. The bare attribute selects guitar. Omit it or use `none` to hide the tablature.
- To use a specific API manifest for component help, set `data-tp-help-src` to the manifest URL.
- To resolve relative help links against a source document, set `data-tp-markdown-source` to the document URL.
- To control the text direction, set `dir` to `ltr`, `rtl` or `auto`.
- To identify the language of the component content, set `lang` to a language tag such as `fr`.
- To show the source alongside the rendered output on load, add `show-code`.

### Keyboard shortcuts

<kbd>Mod</kbd> means <kbd>Ctrl</kbd> on Windows and Linux, or <kbd>Cmd</kbd> on macOS.

- To render the edited ABC, press <kbd>Shift</kbd>+<kbd>Enter</kbd>.

### Authoring

Select the **ABC Music** icon at the left of the toolbar to open the **ABC music cheat sheet**. Expand a tune, copy its ABC notation into the editor and press <kbd>Shift</kbd>+<kbd>Enter</kbd> to update the score. Press <kbd>Esc</kbd> to close the drawer.

Use **Reset** to restore the selected example. Separate tunes with a blank line and give each a distinct `X:` reference. To offer separate files as examples, provide comma-separated URLs in `src`.

### Programming

Use `viewer.showLanguageHelp()` to open the cheat sheet, `viewer.getValue()` to read the editor and `await viewer.setValue(source)` to refresh the score.

#### From a programming language

Each program displays the **Basic usage** example for `tp-abc-music-viewer`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/abc-music-viewer/abc-music-viewer.js"></script>
  ```

import
: ```js
  import "/path/to/components/abc-music-viewer/abc-music-viewer.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/abc-music-viewer/abc-music-viewer.js";
  ```
:::

<!-- -->
## Examples

Select **Sleepers Awake (four voices)** in Examples to explore the [abcjs tablature demo](https://examples.abcjs.net/tablatures) ([MIT license](../abc-music/examples/abcjs-license.txt)). Each `V:` introduces a named voice. The `string-quartet` preset assigns tunings to the staves in score order, for two violins, viola and cello. The example plays the four voices together with the string ensemble timbre (program 48).

The **Tune book** example uses [seven tunes](../abc-music/examples/tune-book.abc) from the [abcjs tune book example](https://github.com/paulrosen/abcjs/blob/main/docs/.vuepress/components/ExampleTuneBook.vue). Read `score.tunes` for references and titles after loading. Use `score.selectTune(77)` or `score.tuneId = "77"` to display Mary.

::: tp-markup-converter { lite src="/docs/components/abc-music-viewer/examples/examples.html" }
:::

<!-- -->
<!-- tp-docgen:dependencies:start -->
## Dependencies

All tp-components and external tools used by this component are loaded automatically by this component if they have not already been loaded by another component.

### Internal

<!--
@tp-dependency tp-abc-music
@summary Sheet music from ABC notation with optional playback.
-->
<!--
@tp-dependency tp-base
@summary Shared base class for tp-* components.
-->
<!--
@tp-dependency tp-divider
@summary Visual separator for menus, dropdowns, toolbars, and layouts.
-->
<!--
@tp-dependency tp-drawer
@summary Drawer overlay component.
-->
<!--
@tp-dependency tp-fullscreen
@summary Fullscreen controller button.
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
@tp-dependency tp-switcher
@summary Switches between horizontal and vertical layouts based on available space.
-->
<!--
@tp-dependency tp-toolbar
@summary Sticky toolbar with start / center / end sections,
-->

- [`<tp-abc-music>`](#/components/abc-music/index.md) : Sheet music from ABC notation with optional playback.
- [`<tp-base>`](#/components/base/index.md) : Shared base class for tp-* components.
- [`<tp-divider>`](#/components/divider/index.md) : Visual separator for menus, dropdowns, toolbars, and layouts.
- [`<tp-drawer>`](#/components/drawer/index.md) : Drawer overlay component.
- [`<tp-fullscreen>`](#/components/fullscreen/index.md) : Fullscreen controller button.
- [`<tp-icon>`](#/components/icon/index.md) : SVG icon component with inline, URL, and registry sources.
- [`<tp-icon-button>`](#/components/icon-button/index.md) : Accessible icon button component.
- [`<tp-switcher>`](#/components/switcher/index.md) : Switches between horizontal and vertical layouts based on available space.
- [`<tp-toolbar>`](#/components/toolbar/index.md) : Sticky toolbar with start / center / end sections,

| Loaded on demand | Role |
| --- | --- |
| [`<tp-asciidoc>`](#/components/asciidoc/index.md) | Semantic AsciiDoc rendering component. |
| [`<tp-code-editor>`](#/components/code-editor/index.md) | CodeMirror-based code editor component. |
| [`<tp-restructuredtext>`](#/components/restructuredtext/index.md) | reStructuredText rendering component. |

### External

<!--
@credit tp-utilities https://www.npmjs.com/package/@tp/tp-utilities
@summary Shared parsers, games and rendering utilities.
-->

- [tp-utilities](https://www.npmjs.com/package/@tp/tp-utilities) : Shared parsers, games and rendering utilities.
<!-- tp-docgen:dependencies:end -->
