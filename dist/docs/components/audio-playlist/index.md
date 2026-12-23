<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="audio-playlist" library="components" size="1.25em"></tp-icon> Audio playlist

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-audio-playlist>` element provides an audio playlist with playback controls and an elapsed-time seek bar.

<!-- tp-docgen:introduction:start -->
<tp-audio-playlist>
<ol>
<li>
<a href="/docs/components/audio-playlist/examples/track-1.wav">Morning melody</a>
</li>
<li>
<a href="/docs/components/audio-playlist/examples/track-2.wav">Evening melody</a>
</li>
</ol>
</tp-audio-playlist>
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-audio-playlist" src="/docs/components/audio-playlist/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::::: tp-tabs
no content
: ```html
  <tp-audio-playlist></tp-audio-playlist>
  ```

value attribute
: This component does not use a `value` attribute for initial content.

internal HTML
: Place a numbered list (`<ol>`) directly inside `<tp-audio-playlist>`.

  ```html
  <tp-audio-playlist>
  <ol>
  <li>
  <a href="/docs/components/audio-playlist/examples/track-1.wav">Morning melody</a>
  </li>
  <li>
  <a href="/docs/components/audio-playlist/examples/track-2.wav">Evening melody</a>
  </li>
  </ol>
  </tp-audio-playlist>
  ```

internal script
: Use a child script of type `tp/audio-playlist` or `tp/tp-audio-playlist` containing an HTML playlist.

external file
: ```html
  <tp-audio-playlist src="/docs/components/audio-playlist/examples/playlist-1.html"></tp-audio-playlist>
  ```

Javascript API
: ```js
  import "/components/audio-playlist/audio-playlist.js";

  const component = document.createElement("tp-audio-playlist");
  const ol = document.createElement("ol");
  const li = document.createElement("li");
  const a = document.createElement("a");
  a.setAttribute("href", "/docs/components/audio-playlist/examples/track-1.wav");
  a.textContent = "Morning melody";
  li.append(a);
  ol.append(li);
  const li2 = document.createElement("li");
  const a2 = document.createElement("a");
  a2.setAttribute("href", "/docs/components/audio-playlist/examples/track-2.wav");
  a2.textContent = "Evening melody";
  li2.append(a2);
  ol.append(li2);
  component.append(ol);
  document.body.append(component);
  ```
:::::

### Initial configuration

- To shuffle tracks without repetition, add the boolean `random` attribute.
- To load a playlist from an HTML list, set `src` to its URL.
- To use a specific API manifest for component help, set `data-tp-help-src` to the manifest URL.
- To resolve relative help links against a source document, set `data-tp-markdown-source` to the document URL.
- To control the text direction, set `dir` to `ltr`, `rtl` or `auto`.
- To identify the language of the component content, set `lang` to a language tag such as `fr`.

### Keyboard shortcuts

<kbd>Mod</kbd> means <kbd>Ctrl</kbd> on Windows and Linux, or <kbd>Cmd</kbd> on macOS.

- To play that track, press <kbd>Enter</kbd> on a track.

### Authoring

Provide a direct child `ul` or `ol`. Each `li` contains a link whose `href` points to a browser-supported audio file and whose text names the track. The first link in each item is used; other text may provide a description or transcript. Relative URLs resolve using the document's base URL. Streaming service pages and YouTube page URLs are not audio files.

Use `src="playlist.html"` to load an HTML fragment or document containing a `ul` or `ol`. The first list is used. A nonempty `src` takes precedence over inline content, which is restored when `src` is removed or cleared. Relative track links resolve against the loaded file URL (including redirects), and `src` uses the usual component source base (`data-tp-source` / containing document).

The file supplies track links and plain-text titles only: scripts, styles, event handlers and extra markup are not imported. Changing `src` stops playback and loads the new list without autoplay. Failed requests or invalid files display an error; empty lists display the empty-playlist message. Late responses from an earlier request are ignored. Remote files require the server to allow cross-origin access.

```html
<tp-audio-playlist src="audio/playlist.html" random></tp-audio-playlist>
```

Example `audio/playlist.html`:

```html
<ol>
  <li><a href="first.mp3">First track</a></li>
  <li><a href="second.mp3">Second track</a></li>
</ol>
```

The player appears above the list. The current title is progressively revealed by `tp-typewriting` below the audio controls. Hovering or focusing a list item highlights its row using the brand colors.

Play restarts from the first track in list order; Random starts a new shuffle. These buttons also update the `random` attribute.

Without `random`, tracks follow document order. With the boolean `random` attribute, a shuffled order is generated without repeating tracks during automatic progression. The visible list keeps its original order and highlights the current track. Previous and Next follow the playback order. Choosing a track manually resumes from its position in that order. There is no automatic looping.

Changing `random` keeps the current track: enabling it puts that track first and shuffles the others; removing it restores document order. List edits rebuild the order and keep the current track when possible. Removing the current track selects a replacement without starting playback. An empty list displays an explanatory message. Disconnecting pauses playback.

Playback never starts merely because the component is loaded. Browser restrictions and network errors are reported in the status area; a failed track is not silently skipped. Select another track or use the Resume control to retry.

### Programming

#### From a programming language

Each program displays the **Basic usage** example for `tp-audio-playlist`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/audio-playlist/audio-playlist.js"></script>
  ```

import
: ```js
  import "/path/to/components/audio-playlist/audio-playlist.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/audio-playlist/audio-playlist.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/audio-playlist/examples/examples.html" }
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
@tp-dependency tp-button-group
@summary Button group component for organizing multiple buttons.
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
- [`<tp-button-group>`](#/components/button-group/index.md) : Button group component for organizing multiple buttons.
- [`<tp-icon-button>`](#/components/icon-button/index.md) : Accessible icon button component.
- [`<tp-typewriting>`](#/components/typewriting/index.md) : Progressively reveals text one letter or one word at a time.

### External

<!--
@credit tp-utilities https://www.npmjs.com/package/@tp/tp-utilities
@summary Shared parsers, games and rendering utilities.
-->

- [tp-utilities](https://www.npmjs.com/package/@tp/tp-utilities) : Shared parsers, games and rendering utilities.
<!-- tp-docgen:dependencies:end -->
