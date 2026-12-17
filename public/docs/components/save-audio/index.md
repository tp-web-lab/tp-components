<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="save-audio" library="components" size="1.25em"></tp-icon> Save audio

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-save-audio>` element saves the associated audio in its original format.

<!-- tp-docgen:introduction:start -->
<p>Listen to the sound of breaking glass, then save the MP3 file.</p>
<audio id="save-audio-example" controls="" preload="metadata" aria-label="Sound of breaking glass">
  <source src="/docs/medias/audios/glass-break.mp3" type="audio/mpeg">
</audio>
<tp-save-audio anchor="#save-audio-example" filename="glass-break"></tp-save-audio>
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-save-audio" src="/docs/components/save-audio/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::::: tp-tabs
no content
: ```html
  <tp-save-audio></tp-save-audio>
  ```

value attribute
: This component does not use a `value` attribute for initial content.

internal HTML
: This component does not use child HTML for its initial content.

internal script
: This component does not read its initial content from an internal script.

external file
: This component does not load its initial content from an external file.

Javascript API
: ```js
  import "/components/save-audio/save-audio.js";

  const p = document.createElement("p");
  p.textContent = "Listen to the sound of breaking glass, then save the MP3 file.";
  const audio = document.createElement("audio");
  audio.setAttribute("id", "save-audio-example");
  audio.setAttribute("controls", "");
  audio.setAttribute("preload", "metadata");
  audio.setAttribute("aria-label", "Sound of breaking glass");
  const source = document.createElement("source");
  source.setAttribute("src", "/docs/medias/audios/glass-break.mp3");
  source.setAttribute("type", "audio/mpeg");
  audio.append(source);
  const component = document.createElement("tp-save-audio");
  component.setAttribute("anchor", "#save-audio-example");
  component.setAttribute("filename", "glass-break");
  document.body.append(p, audio, component);
  ```
:::::

### Initial configuration

- To select the audio to save, set `anchor` to the CSS selector of the audio element or exporting component.
- To disable the trigger, add the boolean `disabled` attribute.
- To suggest a download filename, set `filename` to the base name without a file extension.
- To preselect the audio format, set `format` to the format name.
- To choose the icon to display, set `name` to its registered name.
- To change the control size, set `size` to a size preset such as `s` or `l`.
- To choose the color treatment, set `variant` to a supported variant such as `brand`.
- To use a specific API manifest for component help, set `data-tp-help-src` to the manifest URL.
- To resolve relative help links against a source document, set `data-tp-markdown-source` to the document URL.
- To control the text direction, set `dir` to `ltr`, `rtl` or `auto`.
- To identify the language of the component content, set `lang` to a language tag such as `fr`.

### Keyboard shortcuts

<kbd>Mod</kbd> means <kbd>Ctrl</kbd> on Windows and Linux, or <kbd>Cmd</kbd> on macOS.

- To close the menu, press <kbd>Escape</kbd>.
- To save the audio in the focused format, press <kbd>Enter</kbd>/<kbd>Space</kbd>.

### Authoring

Set `anchor` to the CSS selector of an `<audio>` element or a component exposing `saveAudio(format, filename): Promise<boolean>`. The target generates and saves the file, returning true after success or false on cancellation. JavaScript can assign the same provider through the `target` property instead of a selector.

`format` selects the initial format (MP3 by default). Successful saves update the selected format. `filename` supplies a base name without the extension. `name`, `variant`, `size` and `disabled` configure the trigger. `save(format)` starts a download programmatically. The component prevents simultaneous requests and emits `tp-save-audio-save` on success or `tp-save-audio-error` on failure.

For an `<audio>` element, the component downloads an existing source in the chosen format. Declare its MIME type on a `<source>` element, or use a `.mp3`, `.ogg` or `.wav` extension on `src`. The menu shows only the format of the source selected by the audio player. Before a source is selected, it shows the supplied formats. This component does not transcode audio. The introduction supplies a local MP3 recording, so the menu contains only MP3.

The default trigger uses the `save-audio` icon from the components library, with the same lower-right download arrow as `tp-save-image`. An explicit `name` selects an icon from the standard library.

### Programming

#### From a programming language

Each program displays the **Basic usage** example for `tp-save-audio`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/save-audio/save-audio.js"></script>
  ```

import
: ```js
  import "/path/to/components/save-audio/save-audio.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/save-audio/save-audio.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/save-audio/examples/examples.html" }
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
@tp-dependency tp-dropdown
@summary Dropdown menu component.
-->
<!--
@tp-dependency tp-icon
@summary SVG icon component with inline, URL, and registry sources.
-->
<!--
@tp-dependency tp-icon-button
@summary Accessible icon button component.
-->

- [`<tp-base>`](#/components/base/index.md) : Shared base class for tp-* components.
- [`<tp-dropdown>`](#/components/dropdown/index.md) : Dropdown menu component.
- [`<tp-icon>`](#/components/icon/index.md) : SVG icon component with inline, URL, and registry sources.
- [`<tp-icon-button>`](#/components/icon-button/index.md) : Accessible icon button component.

### External

<!--
@summary No external dependency.
-->
No external dependency
<!-- tp-docgen:dependencies:end -->
