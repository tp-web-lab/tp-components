<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="object-tree-viewer" library="components" size="1.25em"></tp-icon> Object tree viewer

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-object-tree-viewer>` element displays editable JSON alongside an interactive tree.

<!-- tp-docgen:introduction:start -->
``` raw html
<tp-object-tree-viewer show-code><script type="tp/json">{"name":"Ada","skills":["Math","Music"]}</script></tp-object-tree-viewer>
```
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-object-tree-viewer" src="/docs/components/object-tree-viewer/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::::: tp-tabs
no content
: ```html
  <tp-object-tree-viewer></tp-object-tree-viewer>
  ```

value attribute
: Set `value` to a JSON string such as `{"count":3}`.

internal HTML
: Place plain source text directly inside `<tp-object-tree-viewer>`. Use the internal script form for source containing HTML markup.

internal script
: Put JSON in a child `script[type="tp/json"]` or `script[type="application/json"]`. The component also accepts `tp/object-tree-viewer` and `tp/tp-object-tree-viewer`.

external file
: Set `src` to [explorer.json](examples/explorer.json) or to a comma-separated list of source URLs. A file takes precedence over `value`, followed by the internal script and direct text.

Javascript API
: ```js
  import "/components/object-tree-viewer/object-tree-viewer.js";

  const component = document.createElement("tp-object-tree-viewer");
  component.value = JSON.stringify({ name: "Ada", skills: ["Math", "Music"] });
  component.setAttribute("show-code", "");
  document.body.append(component);
  ```
:::::

### Initial configuration

- To prevent edits to the source, add the boolean `readonly` attribute. Readers can still select and copy code and use the viewer controls.
- To supply the initial source directly, set `value` to the initial JSON source.
- To open the compact viewer, add the boolean `lite` attribute.
- To choose the presentation mode, set `mode` to `default`, `lite` or `simple`.
- To show the source alongside the rendered output on load, add the boolean `show-code` attribute.
- To load JSON examples, set `src` to one URL or a comma-separated list of URLs.
- To use a specific API manifest for component help, set `data-tp-help-src` to the manifest URL.
- To resolve relative help links against a source document, set `data-tp-markdown-source` to the document URL.
- To control the text direction, set `dir` to `ltr`, `rtl` or `auto`.
- To identify the language of the component content, set `lang` to a language tag such as `fr`.

### Keyboard shortcuts

<kbd>Mod</kbd> means <kbd>Ctrl</kbd> on Windows and Linux, or <kbd>Cmd</kbd> on macOS.

- To run the current source from the viewer, including while editing code, press <kbd>Shift</kbd>+<kbd>Enter</kbd>.

### Authoring

#### JSON cheat sheet

Select the **Object tree** icon at the left of the toolbar to open the **JSON cheat sheet**. Keep the drawer open while editing to check the six JSON value types, string escapes and common syntax errors. Press <kbd>Esc</kbd> to close it. Use `showLanguageHelp()` to open it from JavaScript.

#### Presentation mode

Edit the JSON in the source panel to update the tree. The preview uses [`<tp-object-tree>`](../object-tree/index.md) and stays read-only. Invalid input displays a message until the JSON is valid again. JavaScript expressions are never evaluated.

Use `getValue()` to read edits, `setValue(source)` to replace the JSON, `run()` to rebuild the tree and `reset()` to restore the selected example. Use `expandAll()` and `collapseAll()` to open and close every branch.

Set `mode="default"` for the standard viewer, `mode="lite"` for the compact presentation, or `mode="simple"` for only the source editor and rendered output. Simple mode always shows both panes, hides the viewer toolbar and uses <kbd>Shift</kbd>+<kbd>Enter</kbd> to run the edited source. The panes adapt to the available width.

The historical boolean `lite` attribute remains an alias for `mode="lite"` when `mode` is absent. An explicit `mode` takes precedence; unsupported values use `default`. Changing the mode preserves the current editable source.

Lite and simple modes display one example and its rendered output, without the example selector.

### Programming

#### From a programming language

Each program displays the **Basic usage** example for `tp-object-tree-viewer`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/object-tree-viewer/object-tree-viewer.js"></script>
  ```

import
: ```js
  import "/path/to/components/object-tree-viewer/object-tree-viewer.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/object-tree-viewer/object-tree-viewer.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/object-tree-viewer/examples/examples.html" }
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
@tp-dependency tp-object-tree
@summary Specialized tree for inspecting JavaScript values.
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
- [`<tp-object-tree>`](#/components/object-tree/index.md) : Specialized tree for inspecting JavaScript values.
- [`<tp-switcher>`](#/components/switcher/index.md) : Switches between horizontal and vertical layouts based on available space.
- [`<tp-toolbar>`](#/components/toolbar/index.md) : Sticky toolbar with start / center / end sections,

| Loaded on demand | Role |
| --- | --- |
| [`<tp-asciidoc>`](#/components/asciidoc/index.md) | Semantic AsciiDoc rendering component. |
| [`<tp-code-editor>`](#/components/code-editor/index.md) | CodeMirror-based code editor component. |
| [`<tp-restructuredtext>`](#/components/restructuredtext/index.md) | reStructuredText rendering component. |

#### See also

- [`<tp-object-tree>`](#/components/object-tree/index.md) : Inspect JavaScript values without a source editor.

### External

<!--
@credit tp-utilities https://www.npmjs.com/package/@tp/tp-utilities
@summary Shared parsers, games and rendering utilities.
-->

- [tp-utilities](https://www.npmjs.com/package/@tp/tp-utilities) : Shared parsers, games and rendering utilities.
<!-- tp-docgen:dependencies:end -->
