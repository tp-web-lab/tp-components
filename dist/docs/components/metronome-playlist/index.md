<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="metronome-playlist" library="components" size="1.25em"></tp-icon> Metronome playlist

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-metronome-playlist>` element lists songs from a directory and its subdirectories in one list for rehearsal with a metronome.

<!-- tp-docgen:introduction:start -->
<tp-metronome-playlist dir-songs="/docs/components/metronome-player/examples/songs"></tp-metronome-playlist>
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-metronome-playlist" src="/docs/components/metronome-playlist/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::::: tp-tabs
no content
: Without a directory, only the metronome appears.

value attribute
: The playlist reads a directory and does not accept a `value` attribute.

internal script
: An internal script cannot supply a song directory.

external file
: Set `dir-songs` to the directory containing the songs.

  ```html
  <tp-metronome-playlist dir-songs="/docs/components/metronome-player/examples/songs"></tp-metronome-playlist>
  ```

Javascript API
: ```js
  import "/components/metronome-playlist/metronome-playlist.js";

  const playlist = document.createElement("tp-metronome-playlist");
  playlist.dirSongs = "/docs/components/metronome-player/examples/songs";
  document.body.append(playlist);
  ```
:::::

### Initial configuration

- To preview lyrics in gray before singing, set `anticipation` to `2` ticks (default) or `1` tick. The attribute overrides the song setting.
- To list songs from all subdirectories, set `dir-songs` to the URL of a directory containing [metronome prompt sheets](#/components/metronome/index.md#prompt-sheet-grammar-ebnf).
- To select a help manifest, set `data-tp-help-src` to its URL.
- To resolve relative links against another document, set `data-tp-markdown-source` to its URL.
- To specify the text direction, set `dir` to `ltr`, `rtl` or `auto`.
- To identify the content language, set `lang` to a language tag.

### Keyboard shortcuts

<kbd>Mod</kbd> means <kbd>Ctrl</kbd> on Windows and Linux, or <kbd>Cmd</kbd> on macOS.

- To select the previous or next song in the focused list, press <kbd>↑</kbd>/<kbd>↓</kbd>.

### Authoring

The player and playlist share the same example directory. Select `prompts.song` in the player or **herediya** in the playlist to rehearse the same song.

Use the [same song directory as the metronome player](#/components/metronome-player/index.md#song-directory). On static sites, include an `index.json` array of relative file paths. Otherwise, the server must provide HTML directory listings.

The playlist reads each sheet’s `song:` title, sorts the titles alphabetically and numbers them from 1. Identical titles include their relative paths. If a sheet has no title or cannot be read, the list uses the file name without the `.song` or `.txt` extension. Selecting a title stops playback and loads the corresponding sheet. Use **Previous song** and **Next song** in the metronome toolbar to move through the numbered list. The first song in alphabetical order is selected automatically without starting playback. Navigation stops at either end. Choose **Play** to begin.

### Programming

Call `await playlist.reloadSongs()` to refresh the list and select its first song. Call `playlist.openSong("/Practice/Count in five.song")` to load a listed song. Use `playlist.previousSong()` and `playlist.nextSong()` to navigate in playlist order.

#### From a programming language

Each program displays the **Basic usage** example for `tp-metronome-playlist`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/metronome-playlist/metronome-playlist.js"></script>
  ```

import
: ```js
  import "/path/to/components/metronome-playlist/metronome-playlist.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/metronome-playlist/metronome-playlist.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/metronome-playlist/examples/examples.html" }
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
@tp-dependency tp-metronome
@summary Plays regular clicks with an accented first beat.
-->
<!--
@tp-dependency tp-radio-list
@summary Transforms a list into a group of radio buttons.
-->

- [`<tp-base>`](#/components/base/index.md) : Shared base class for tp-* components.
- [`<tp-icon-button>`](#/components/icon-button/index.md) : Accessible icon button component.
- [`<tp-metronome>`](#/components/metronome/index.md) : Plays regular clicks with an accented first beat.
- [`<tp-radio-list>`](#/components/radio-list/index.md) : Transforms a list into a group of radio buttons.

#### See also

- [`<tp-metronome-player>`](#/components/metronome-player/index.md) : Browse folders and edit song files in a viewer.

### External

<!--
@credit tp-utilities https://www.npmjs.com/package/@tp/tp-utilities
@summary Shared parsers, games and rendering utilities.
-->

- [tp-utilities](https://www.npmjs.com/package/@tp/tp-utilities) : Shared parsers, games and rendering utilities.
<!-- tp-docgen:dependencies:end -->
