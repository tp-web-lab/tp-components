<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="metronome-viewer" library="components" size="1.25em"></tp-icon> Metronome viewer

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-metronome-viewer>` element lets you edit a prompt sheet and rehearse with a metronome.

<!-- tp-docgen:introduction:start -->
<tp-metronome-viewer show-code src="/docs/components/metronome/examples/prompts.song"></tp-metronome-viewer>
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-metronome-viewer" src="/docs/components/metronome-viewer/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::::: tp-tabs
no content
: Start with a blank preview. Open **Code** to enter source text.

value attribute
: ```html
  <tp-metronome-viewer show-code value="tempo: 120&#10;signature: 4/4&#10;words:&#10;  Verse: 0&#10;  Chorus: 8"></tp-metronome-viewer>
  ```

internal HTML
: Place plain text directly inside `<tp-metronome-viewer>`. Use an internal script if the prompts contain HTML tags.

  ```html
  <tp-metronome-viewer show-code>
    tempo: 120
    signature: 4/4
    words:
      Verse: 0
      Chorus: 8
  </tp-metronome-viewer>
  ```

internal script
: ```html
  <tp-metronome-viewer show-code>
    <script type="tp/metronome">
      tempo: 120
      signature: 4/4
      words:
        Verse: 0
        Chorus: 8
    </script>
  </tp-metronome-viewer>
  ```

external file
: ```html
  <tp-metronome-viewer src="/docs/components/metronome-viewer/examples/source.song"></tp-metronome-viewer>
  ```

Javascript API
: ```js
  import "/components/metronome-viewer/metronome-viewer.js";

  const viewer = document.createElement("tp-metronome-viewer");
  viewer.setAttribute("show-code", "");
  viewer.value = "tempo: 120\nsignature: 4/4\nwords:\n  Verse: 0\n  Chorus: 8";
  document.body.append(viewer);
  ```
:::::

The viewer uses the first available source in this order: **`src` → `value` → internal script → direct text**.

### Initial configuration

- To preview lyrics in gray before singing, set `anticipation` to `2` ticks (default) or `1` tick. The attribute overrides the song setting.
- To override the BPM unit in the prompt sheet, set `tempo-unit` to `1/4` (quarter), `3/8` (dotted quarter) or `1/8` (eighth).
- To display a title next to the metronome icon, set `song` to the title. This overrides the `song:` line in the prompt sheet.
- To override the prompt sheet’s volume for beats between group starts, set `accentuation` to a value from `0` to `1`.
- To prevent edits to the source, add the boolean `readonly` attribute. Readers can still select and copy code and use the viewer controls.
- To load one or more source files, set `src` to a URL or comma-separated URLs.
- To supply the initial source directly, set `value` to the source text.
- To open the editor alongside the preview, add `show-code`.
- To display compact controls, add `lite`.
- To choose the layout, set `mode` to `default`, `lite` or `simple`.
- To select a help manifest, set `data-tp-help-src` to its URL.
- To resolve relative links against another document, set `data-tp-markdown-source` to its URL.
- To specify the text direction, set `dir` to `ltr`, `rtl` or `auto`.
- To identify the content language, set `lang` to a language tag.

### Keyboard shortcuts

<kbd>Mod</kbd> means <kbd>Ctrl</kbd> on Windows and Linux, or <kbd>Cmd</kbd> on macOS.

- To render the current source while editing, press <kbd>Shift</kbd>+<kbd>Enter</kbd>.

### Authoring

Write one phrase per line below `words:`. The first click is tick 0. The first phrase starts at `start` plus its offset (default 0). Each subsequent number counts beats from the previous singing onset to this phrase. See [Metronome](#/components/metronome/index.md) for all settings. The metronome icon opens a quick reference.

Add `song: Rehearsal` before `words:` to show the title beside the metronome icon.

Write `tempo: 120 dq` or `tempo: 120 np` for dotted quarters per minute. Use `q` or `n` for quarter notes (default), and `e` or `c` for eighth notes. You can also specify `tempo-unit: 3/8` separately.

Open the **Settings** drawer next to **Play** in the preview. Looping is off by default. Changing **BPM**, **Unit**, **Signature**, **Groups**, **Accentuation**, **Anticipation**, **Start**, **Increment**, **Fade**, **Gap** or **Loop** in the preview updates the editable source immediately, even when **Code** is closed. Playback continues. The viewer preserves comments, lyrics and the language of tempo abbreviations. In read-only mode the controls affect playback only.

Enter `3+2` in **Groups** with **Signature** set to `5/4`. The editor writes `signature: 5/4 (3+2)`. Clear **Groups** to return to `signature: 5/4`.

Set `signature: 5/4 (3+2)` to give beat 1 the strongest accent and beat 4 a secondary accent. Set `accentuation: 0.5` to play the other beats at half their usual gain, `0` to mute them or `1` for normal volume. Group sizes must add up to the numerator. Without groups, playback is unchanged.

Set `anticipation: 2` to see each phrase in gray two ticks before singing. Use `: 5` on its own line for five beats without singing. A lone `:` uses `increment`, which defaults to one measure. The clicks continue throughout.

Select **Run** to apply your edits, then **Start metronome** in the preview to rehearse. Click **Fullscreen** in the **Settings** drawer to enlarge the prompts. **Reset** restores the original example.

**Save as** saves the current editor text as a UTF-8 `.song` file, including edits made since the last run. **Load** replaces the editor text with a local `.song` or legacy `.txt` file and refreshes the preview without starting playback. Save your changes before loading another file. In read-only mode you can still save a copy.

### Programming

Call `viewer.load()` from a user gesture to open the chooser or `await viewer.load(file)` with a text file. Call `await viewer.saveAs()` from a user gesture to save a copy.

Read the current source with `viewer.getValue()`. Use `await viewer.setValue(source)` to replace it and update the preview.

#### From a programming language

Each program displays the **Basic usage** example for `tp-metronome-viewer`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/metronome-viewer/metronome-viewer.js"></script>
  ```

import
: ```js
  import "/path/to/components/metronome-viewer/metronome-viewer.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/metronome-viewer/metronome-viewer.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/metronome-viewer/examples/examples.html" }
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
@tp-dependency tp-metronome
@summary Plays regular clicks with an accented first beat.
-->
<!--
@tp-dependency tp-switcher
@summary Switches between horizontal and vertical layouts based on available space.
-->
<!--
@tp-dependency tp-toolbar
@summary Sticky toolbar with start / center / end sections,
-->

- [`<tp-base>`](#/components/base/index.md) : Shared base class for tp-* components.
- [`<tp-divider>`](#/components/divider/index.md) : Visual separator for menus, dropdowns, toolbars, and layouts.
- [`<tp-drawer>`](#/components/drawer/index.md) : Drawer overlay component.
- [`<tp-fullscreen>`](#/components/fullscreen/index.md) : Fullscreen controller button.
- [`<tp-icon>`](#/components/icon/index.md) : SVG icon component with inline, URL, and registry sources.
- [`<tp-icon-button>`](#/components/icon-button/index.md) : Accessible icon button component.
- [`<tp-metronome>`](#/components/metronome/index.md) : Plays regular clicks with an accented first beat.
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
