<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="diagram-viewer" library="components" size="1.25em"></tp-icon> Diagram viewer

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-diagram-viewer>` element lets you edit diagrams and compare Pele and Mermaid renderings.

<!-- tp-docgen:introduction:start -->
<tp-diagram-viewer show-code value="flowchart LR&#10;  Rain --&gt; River&#10;  River --&gt; Sea"></tp-diagram-viewer>
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-diagram-viewer" src="/docs/components/diagram-viewer/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::::: tp-tabs
no content
: Start with a blank preview. Open **Code** to enter source text.

value attribute
: ```html
  <tp-diagram-viewer show-code value="flowchart LR&#10;  Rain --&gt; River&#10;  River --&gt; Sea"></tp-diagram-viewer>
  ```

internal HTML
: Place plain source text directly inside `<tp-diagram-viewer>`. Use the internal script form for source containing HTML markup.

internal script
: ```html
  <tp-diagram-viewer show-code>
    <script type="tp/diagram">
      flowchart LR
        Rain --> River
        River --> Sea
    </script>
  </tp-diagram-viewer>
  ```

external file
: ```html
  <tp-diagram-viewer src="/docs/components/diagram-viewer/examples/source.txt"></tp-diagram-viewer>
  ```

Javascript API
: ```js
  import "/components/diagram-viewer/diagram-viewer.js";

  const viewer = document.createElement("tp-diagram-viewer");
  viewer.setAttribute("show-code", "");
  viewer.value = "flowchart LR\n  Rain --> River\n  River --> Sea";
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
- To use Mermaid instead of the default Pele renderer, set `engine` to `mermaid`.
- To name the preview, set `label` to a short description.
- To select a help manifest, set `data-tp-help-src` to its URL.
- To resolve relative links against another document, set `data-tp-markdown-source` to its URL.
- To specify the text direction, set `dir` to `ltr`, `rtl` or `auto`.
- To identify the content language, set `lang` to a language tag.

### Keyboard shortcuts

<kbd>Mod</kbd> means <kbd>Ctrl</kbd> on Windows and Linux, or <kbd>Cmd</kbd> on macOS.

- To render the current source while editing, press <kbd>Shift</kbd>+<kbd>Enter</kbd>.

### Authoring

Edit the [source for `tp-diagram`](#/components/diagram/index.md) and select **Run** to update the preview. **Reset** restores the original text.

The **Pele ⇄ Mermaid** button switches engines without replacing your edits. Pele is the default. Use `viewer.toggleEngine()` to switch programmatically.

#### Diagram cheat sheet

Select the **Diagram** icon at the left of the toolbar. Expand any entry to see its purpose and a complete source example. You can edit the source while the drawer stays open. Press <kbd>Esc</kbd> to close it.

Both engines support the following families.

- **Processes and decisions** — flowchart, swimlanes, sequence, state machine, user journey, event modeling, Ishikawa and Cynefin.
- **Software and systems** — class, entity relationship, requirement, architecture, block, packet, Git history and C4 (context, container, component, dynamic and deployment).
- **Planning and organization** — Gantt, timeline, Kanban, mind map, tree view and Wardley map.
- **Charts and sets** — pie, XY (bar and line), quadrant, Sankey, radar, treemap and Venn.
- **Syntax** — railroad diagrams using the native notation, EBNF, ABNF or PEG.

Select **Pele** for agent flows (`agentflow-beta`) and use cases (`usecase-beta`). Enter `info` to display the active engine version.

### Programming

Open the catalog with `viewer.showLanguageHelp()`. Read the current source with `viewer.getValue()`. Use `await viewer.setValue(source)` to replace it and update the preview.

#### From a programming language

Each program displays the **Basic usage** example for `tp-diagram-viewer`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/diagram-viewer/diagram-viewer.js"></script>
  ```

import
: ```js
  import "/path/to/components/diagram-viewer/diagram-viewer.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/diagram-viewer/diagram-viewer.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/diagram-viewer/examples/examples.html" }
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
@tp-dependency tp-diagram
@summary Accessible Mermaid diagram renderer.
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

- [`<tp-base>`](#/components/base/index.md) : Shared base class for tp-* components.
- [`<tp-button>`](#/components/button/index.md) : Button component that supports native button and link rendering.
- [`<tp-diagram>`](#/components/diagram/index.md) : Accessible Mermaid diagram renderer.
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
