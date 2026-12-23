<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="video-player" library="components" size="1.25em"></tp-icon> Video player

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-video-player>` element plays video files and YouTube videos.

<!-- tp-docgen:introduction:start -->
<tp-video-player src="/docs/components/video-player/examples/clip-1.mp4" controls="" label="Moving shapes"></tp-video-player>
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-video-player" src="/docs/components/video-player/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::::: tp-tabs
no content
: ```html
  <tp-video-player></tp-video-player>
  ```

value attribute
: This component does not use a `value` attribute for initial content.

internal HTML
: This component does not use child HTML for its initial content.

internal script
: This component does not read its initial content from an internal script.

external file
: ```html
  <tp-video-player src="/docs/components/video-player/examples/clip-1.mp4"></tp-video-player>
  ```

Javascript API
: ```js
  import "/components/video-player/video-player.js";

  const component = document.createElement("tp-video-player");
  component.setAttribute("src", "/docs/components/video-player/examples/clip-1.mp4");
  component.setAttribute("controls", "");
  component.setAttribute("label", "Moving shapes");
  document.body.append(component);
  ```
:::::

### Initial configuration

- To request playback when the source loads, add the boolean `autoplay` attribute.
- To show the provider's playback controls, add the boolean `controls` attribute.
- To provide an accessible name, set `label` to a short descriptive label.
- To repeat the video, add the boolean `loop` attribute.
- To mute the video, add the boolean `muted` attribute.
- To display an image before video playback, set `poster` to the poster image URL.
- To control how much native video loads in advance, set `preload` to a preload hint.
- To load a video or YouTube clip, set `src` to its URL.
- To use a specific API manifest for component help, set `data-tp-help-src` to the manifest URL.
- To resolve relative help links against a source document, set `data-tp-markdown-source` to the document URL.
- To control the text direction, set `dir` to `ltr`, `rtl` or `auto`.
- To identify the language of the component content, set `lang` to a language tag such as `fr`.

### Keyboard shortcuts

This component has no dedicated keyboard shortcuts.

### Authoring

Set `src` to a media URL such as an MP4, WebM or blob URL, or a YouTube watch, share or embed link. YouTube short and live links are also recognized. The component uses a native `video` element for media files and the official IFrame Player API for YouTube. A YouTube watch URL cannot be used as a native video source.

Add `controls` to expose the provider's controls. Boolean attributes are enabled by presence: remove `muted`, `loop` or `autoplay` to disable them. `controls="false"` still enables controls, following native boolean-attribute semantics. The defaults do not autoplay or loop.

`poster` and `preload` apply to native files. YouTube supplies its own preview and loading policy. `muted` and `label` can change during playback. Changing `src` starts a new source from the beginning; changing YouTube `controls` or `loop` rebuilds its iframe.

Autoplay and scripted playback can require an additional user gesture. Native `play()` returns the browser playback promise. For YouTube, `play()` queues the request until readiness; listen for `tp-video-player-autoplay-blocked` if the browser requires the user to press Play. A successful call does not guarantee playback has started: `tp-video-player-play` reports that transition.

Use public or unlisted YouTube videos with embedding enabled. The page requires network access to YouTube and a normal HTTP(S) origin/referrer. Local files must be served by a web server or supplied as blob URLs; a file-system path is not a public media URL. The Open video / Watch on YouTube link remains available if embedding fails. Provide captions or an accompanying transcript appropriate to your source.

#### React to the end of a video

Keep application-specific navigation outside the player. Change the source and request playback from a click handler; show your own menu after the ended event.

```js
const player = document.querySelector('tp-video-player');
player.addEventListener('tp-video-player-ended', () => {
  player.hidden = true;
  document.querySelector('#choices').hidden = false;
});
nextButton.addEventListener('click', async () => {
  document.querySelector('#choices').hidden = true;
  player.hidden = false;
  player.src = nextButton.dataset.src;
  await player.play();
});
```

`currentTime`, `duration`, `paused` and `provider` expose the active provider's state. `seekTo(seconds)` queues a seek if metadata or the YouTube player is not ready. Unsupported or unavailable sources emit `tp-video-player-error` with a message and, when available, a provider error code. Playback events bubble and include the configured `src` and inferred `provider`.

#### Credits

The two three-second MP4 fixtures were generated for this library from simple moving shapes. The YouTube example is the author's French introduction to virtual reality. YouTube is an external service.

### Programming

#### From a programming language

Each program displays the **Basic usage** example for `tp-video-player`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/video-player/video-player.js"></script>
  ```

import
: ```js
  import "/path/to/components/video-player/video-player.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/video-player/video-player.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/video-player/examples/examples.html" }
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
@tp-dependency tp-frame
@summary Displays content in a fixed-aspect-ratio frame.
-->

- [`<tp-base>`](#/components/base/index.md) : Shared base class for tp-* components.
- [`<tp-button>`](#/components/button/index.md) : Button component that supports native button and link rendering.
- [`<tp-frame>`](#/components/frame/index.md) : Displays content in a fixed-aspect-ratio frame.

### External

<!--
@credit tp-utilities https://www.npmjs.com/package/@tp/tp-utilities
@summary Shared parsers, games and rendering utilities.
-->

- [tp-utilities](https://www.npmjs.com/package/@tp/tp-utilities) : Shared parsers, games and rendering utilities.
<!-- tp-docgen:dependencies:end -->
