<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="metronome-player" library="components" size="1.25em"></tp-icon> Metronome player

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-metronome-player>` element lets you browse a song directory and rehearse the selected song with a metronome.

<!-- tp-docgen:introduction:start -->
<tp-metronome-player dir-songs="/docs/components/metronome-player/examples/songs"></tp-metronome-player>
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-metronome-player" src="/docs/components/metronome-player/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::::: tp-tabs
no content
: The viewer starts empty. Select a file in the song tree to display it.

value attribute
: ```html
  <tp-metronome-player dir-songs="/docs/components/metronome-player/examples/songs"
    value="song: Warm-up&#10;tempo: 90"></tp-metronome-player>
  ```

internal script
: ```html
  <tp-metronome-player dir-songs="/docs/components/metronome-player/examples/songs">
    <script type="tp/metronome">
      song: Warm-up
      tempo: 90
    </script>
  </tp-metronome-player>
  ```

external file
: ```html
  <tp-metronome-player dir-songs="/docs/components/metronome-player/examples/songs"
    src="/docs/components/metronome-player/examples/songs/Warm-up.song"></tp-metronome-player>
  ```

Javascript API
: ```js
  import "/components/metronome-player/metronome-player.js";

  const player = document.createElement("tp-metronome-player");
  player.dirSongs = "/docs/components/metronome-player/examples/songs";
  document.body.append(player);
  ```
:::::

The initial viewer source comes from `src`, then `value`, then the internal script. Selecting a file replaces the current source. Save edits before switching songs.

### Initial configuration

- To preview lyrics in gray before singing, set `anticipation` to `2` ticks (default) or `1` tick. The attribute overrides the song setting.
- To populate the song tree, set `dir-songs` to the URL of a directory containing [metronome prompt sheets](#/components/metronome/index.md#prompt-sheet-grammar-ebnf).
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

The player and playlist share the same example directory. Select `prompts.song` in the player or **herediya** in the playlist to rehearse the same song.

#### Song directory

Use the `.song` extension for UTF-8 prompt sheets. The file tree marks these files with the metronome icon. Existing `.txt` sheets still open.

The player first requests `index.json` in the song directory. On static hosting, supply a JSON array of paths relative to that directory. Use ordinary file names, including spaces and accents, and separate folders with `/`. The order in the file does not matter.

```json
[
  "prompts.song",
  "Warm-up.song",
  "Practice/Count in five.song",
  "Practice/Quiet beats.song"
]
```

From the `tp-components` package, run this command to create or refresh the index after adding, moving or removing songs. It lists all regular files recursively except hidden entries and `index.json`. Use a directory dedicated to songs.

```sh
pnpm songs:index public/docs/components/metronome-player/examples/songs
```

If the index is absent, the server must provide an HTML directory listing with links to the files and subdirectories. The player follows folder links ending in `/` and loads each song only when selected. A browser cannot enumerate a directory from a URL alone. Cross-origin servers must allow the requests.

Open a file in the tree to load it in the [metronome viewer](#/components/metronome-viewer/index.md). Playback starts only when you choose **Play**. Drag the grip in the middle of the divider to adjust the width of the tree. With the divider focused, use <kbd>←</kbd> and <kbd>→</kbd> for small adjustments. Hold <kbd>Shift</kbd> for larger steps. Set `--tp-metronome-player-side-width` to an initial percentage (default `25%`). On narrow screens the viewer moves below the tree and the divider disappears.

### Programming

Call `await player.reloadSongs()` to refresh the tree, then `player.openSong("/Practice/Count in five.song")` to select a listed file. The leading slash represents the root of the song tree.

#### From a programming language

Each program displays the **Basic usage** example for `tp-metronome-player`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/metronome-player/metronome-player.js"></script>
  ```

import
: ```js
  import "/path/to/components/metronome-player/metronome-player.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/metronome-player/metronome-player.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/metronome-player/examples/examples.html" }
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
@tp-dependency tp-file-tree
@summary Displays an interactive file and folder tree.
-->
<!--
@tp-dependency tp-metronome-viewer
@summary Lets you edit a prompt sheet and rehearse with a metronome.
-->
<!--
@tp-dependency tp-sidebar
@summary Sidebar layout component.
-->
<!--
@tp-dependency tp-splitter
@summary Splitter component with two resizable panels.
-->

- [`<tp-base>`](#/components/base/index.md) : Shared base class for tp-* components.
- [`<tp-file-tree>`](#/components/file-tree/index.md) : Displays an interactive file and folder tree.
- [`<tp-metronome-viewer>`](#/components/metronome-viewer/index.md) : Lets you edit a prompt sheet and rehearse with a metronome.
- [`<tp-sidebar>`](#/components/sidebar/index.md) : Sidebar layout component.
- [`<tp-splitter>`](#/components/splitter/index.md) : Splitter component with two resizable panels.

### External

<!--
@credit tp-utilities https://www.npmjs.com/package/@tp/tp-utilities
@summary Shared parsers, games and rendering utilities.
-->

- [tp-utilities](https://www.npmjs.com/package/@tp/tp-utilities) : Shared parsers, games and rendering utilities.
<!-- tp-docgen:dependencies:end -->
