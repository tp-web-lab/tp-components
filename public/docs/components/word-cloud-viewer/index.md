<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="word-cloud-viewer" library="components" size="1.25em"></tp-icon> Word cloud viewer

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-word-cloud-viewer>` element lets you edit ranked words and preview their word cloud.

<!-- tp-docgen:introduction:start -->
<tp-word-cloud-viewer show-code value="Ocean&#10;Waves, Tide&#10;Reef, Shells, Sand&#10;Coral, Wind, Salt, Foam"></tp-word-cloud-viewer>
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-word-cloud-viewer" src="/docs/components/word-cloud-viewer/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::::: tp-tabs
no content
: Start with a blank preview. Open **Code** to enter source text.

value attribute
: ```html
  <tp-word-cloud-viewer show-code value="Ocean&#10;Waves, Tide&#10;Reef, Shells, Sand&#10;Coral, Wind, Salt, Foam"></tp-word-cloud-viewer>
  ```

internal HTML
: Place plain source text directly inside `<tp-word-cloud-viewer>`. Use the internal script form for source containing HTML markup.

internal script
: ```html
  <tp-word-cloud-viewer show-code>
    <script type="tp/word-cloud">
      Ocean
      Waves, Tide
      Reef, Shells, Sand
      Coral, Wind, Salt, Foam
    </script>
  </tp-word-cloud-viewer>
  ```

external file
: ```html
  <tp-word-cloud-viewer src="/docs/components/word-cloud-viewer/examples/source.txt"></tp-word-cloud-viewer>
  ```

Javascript API
: ```js
  import "/components/word-cloud-viewer/word-cloud-viewer.js";

  const viewer = document.createElement("tp-word-cloud-viewer");
  viewer.setAttribute("show-code", "");
  viewer.value = "Ocean\nWaves, Tide\nReef, Shells, Sand\nCoral, Wind, Salt, Foam";
  document.body.append(viewer);
  ```
:::::

The viewer uses the first available source in this order: **`src` → `value` → internal script → direct text**.

### Initial configuration

- To prevent edits to the source, add the boolean `readonly` attribute. Readers can still select and copy code and use the viewer controls.
- To load one or more source files, set `src` to a URL or comma-separated URLs.
- To supply the initial source directly, set `value` to the source text.
- To open the editor alongside the preview, add `show-code`.
- To display compact controls, add `lite`.
- To choose the layout, set `mode` to `default`, `lite` or `simple`.
- To change the outline, set `shape` to `heart`, `cloud`, `triangle`, `square`, `pentagon`, `hexagon`, `puzzle` or `circle`.
- To choose a word palette, set `color` to a TP color such as `blue`.
- To choose the background palette, set `bg-color` to a TP color. Use `bg-color=""` for transparency.
- To resize the words, set `scale` to a number between 0.1 and 4.
- To vary word orientation, set `rotate` to an angle between −90 and 90 degrees.
- To select a help manifest, set `data-tp-help-src` to its URL.
- To resolve relative links against another document, set `data-tp-markdown-source` to its URL.
- To specify the text direction, set `dir` to `ltr`, `rtl` or `auto`.
- To identify the content language, set `lang` to a language tag.

### Keyboard shortcuts

<kbd>Mod</kbd> means <kbd>Ctrl</kbd> on Windows and Linux, or <kbd>Cmd</kbd> on macOS.

- To render the current source while editing, press <kbd>Shift</kbd>+<kbd>Enter</kbd>.

### Authoring

Edit the [source for `tp-word-cloud`](#/components/word-cloud/index.md) and select **Run** to update the preview. **Reset** restores the original text.

Select the **Word cloud** icon on the left of the toolbar to open the **Word cloud cheat sheet**. Keep the drawer open while editing to compare palettes and check the syntax. Press <kbd>Esc</kbd> to close it.

Each line becomes a rank in an ordered list. Separate equally important words with commas. A blank line skips a rank. The editor treats markup as literal text.

#### Shape, colors and size

Place settings above the ranked words, separated by a blank line. The header overrides the corresponding viewer attributes. Without a header, those attributes or their defaults apply. Both `color` and `bg-color` use the `default` palette (TP violet) unless you select another palette.

```text
shape = heart
color = rose
bg-color = ivory
scale = 1
rotate = 30

Music
Melody, Rhythm
Tempo, Harmony, Rest
Piano, Violin, Flute
```

Open **Settings** to choose a shape, text palette, background palette, scale or rotation. Each change updates the code and preview. Editing the header updates the controls. Select **Run** to render your edits. Use `bg-color = transparent` for a transparent background. **Reset** restores the original settings and words. In read-only mode the settings are available for inspection only.

### Programming

Open the cheat sheet with `viewer.showLanguageHelp()`. Open or close the settings with `viewer.toggleSettings()`. Read the current source with `viewer.getValue()`. Use `await viewer.setValue(source)` to replace it and update the preview.

#### From a programming language

Each program displays the **Basic usage** example for `tp-word-cloud-viewer`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/word-cloud-viewer/word-cloud-viewer.js"></script>
  ```

import
: ```js
  import "/path/to/components/word-cloud-viewer/word-cloud-viewer.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/word-cloud-viewer/word-cloud-viewer.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/word-cloud-viewer/examples/examples.html" }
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
@tp-dependency tp-numberfield
@summary Numeric field with an optional native range slider.
-->
<!--
@tp-dependency tp-radio-list
@summary Transforms a list into a group of radio buttons.
-->
<!--
@tp-dependency tp-switcher
@summary Switches between horizontal and vertical layouts based on available space.
-->
<!--
@tp-dependency tp-toolbar
@summary Sticky toolbar with start / center / end sections,
-->
<!--
@tp-dependency tp-word-cloud
@summary Generates a responsive SVG word cloud inside a chosen silhouette.
-->

- [`<tp-base>`](#/components/base/index.md) : Shared base class for tp-* components.
- [`<tp-divider>`](#/components/divider/index.md) : Visual separator for menus, dropdowns, toolbars, and layouts.
- [`<tp-drawer>`](#/components/drawer/index.md) : Drawer overlay component.
- [`<tp-fullscreen>`](#/components/fullscreen/index.md) : Fullscreen controller button.
- [`<tp-icon>`](#/components/icon/index.md) : SVG icon component with inline, URL, and registry sources.
- [`<tp-icon-button>`](#/components/icon-button/index.md) : Accessible icon button component.
- [`<tp-numberfield>`](#/components/numberfield/index.md) : Numeric field with an optional native range slider.
- [`<tp-radio-list>`](#/components/radio-list/index.md) : Transforms a list into a group of radio buttons.
- [`<tp-switcher>`](#/components/switcher/index.md) : Switches between horizontal and vertical layouts based on available space.
- [`<tp-toolbar>`](#/components/toolbar/index.md) : Sticky toolbar with start / center / end sections,
- [`<tp-word-cloud>`](#/components/word-cloud/index.md) : Generates a responsive SVG word cloud inside a chosen silhouette.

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
