<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="diff-code-editor" library="components" size="1.25em"></tp-icon> Diff code editor

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-diff-code-editor>` element compares and edits two source documents side by side.

<!-- tp-docgen:introduction:start -->
``` raw html
<tp-diff-code-editor>
  <dl>
    <dt>left</dt>
    <dd><script type="tp/javascript" filename="before.js">
const message = "Hello";
const count = 3;
const prefix = "Greeting:";
console.log(prefix, message, count);
console.log("Done");
    </script></dd>
    <dt>right</dt>
    <dd><script type="tp/javascript" filename="after.js">
const message = "Hello world";
const count = 3;
const prefix = "Greeting:";
console.log(prefix, message);
console.log("Done");
    </script></dd>
  </dl>
</tp-diff-code-editor>
```
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-diff-code-editor" src="/docs/components/diff-code-editor/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::::: tp-tabs
no content
: ```html
  <tp-diff-code-editor></tp-diff-code-editor>
  ```

value attribute
: Use `value-left` and `value-right` to initialize the two editors independently.

internal HTML
: Place a description list (`<dl>`) directly inside `<tp-diff-code-editor>`.

  ```html
  <tp-diff-code-editor>
    <dl>
      <dt>left</dt>
      <dd><script type="tp/javascript" filename="before.js">
  const message = "Hello";
  const count = 3;
  const prefix = "Greeting:";
  console.log(prefix, message, count);
  console.log("Done");
      </script></dd>
      <dt>right</dt>
      <dd><script type="tp/javascript" filename="after.js">
  const message = "Hello world";
  const count = 3;
  const prefix = "Greeting:";
  console.log(prefix, message);
  console.log("Done");
      </script></dd>
    </dl>
  </tp-diff-code-editor>
  ```

internal script
: ```html
  <tp-diff-code-editor>
    <dl>
      <dt>left</dt>
      <dd><script type="tp/javascript" filename="before.js">
  const message = "Hello";
  const count = 3;
  const prefix = "Greeting:";
  console.log(prefix, message, count);
  console.log("Done");
      </script></dd>
      <dt>right</dt>
      <dd><script type="tp/javascript" filename="after.js">
  const message = "Hello world";
  const count = 3;
  const prefix = "Greeting:";
  console.log(prefix, message);
  console.log("Done");
      </script></dd>
    </dl>
  </tp-diff-code-editor>
  ```

  The component also accepts `tp/diff-code-editor` and `tp/tp-diff-code-editor`.

external file
: Use `src-left` and `src-right` for the URLs of the two files to compare.

Javascript API
: ```js
  import "/components/diff-code-editor/diff-code-editor.js";

  const component = document.createElement("tp-diff-code-editor");
  const dl = document.createElement("dl");
  const dt = document.createElement("dt");
  dt.textContent = "left";
  dl.append(dt);
  const dd = document.createElement("dd");
  const script = document.createElement("script");
  script.setAttribute("type", "tp/javascript");
  script.setAttribute("filename", "before.js");
  script.textContent = "const message = \"Hello\";\nconst count = 3;\nconst prefix = \"Greeting:\";\nconsole.log(prefix, message, count);\nconsole.log(\"Done\");";
  dd.append(script);
  dl.append(dd);
  const dt2 = document.createElement("dt");
  dt2.textContent = "right";
  dl.append(dt2);
  const dd2 = document.createElement("dd");
  const script2 = document.createElement("script");
  script2.setAttribute("type", "tp/javascript");
  script2.setAttribute("filename", "after.js");
  script2.textContent = "const message = \"Hello world\";\nconst count = 3;\nconst prefix = \"Greeting:\";\nconsole.log(prefix, message);\nconsole.log(\"Done\");";
  dd2.append(script2);
  dl.append(dd2);
  component.append(dl);
  document.body.append(component);
  ```
:::::

### Initial configuration

- To name the left document for display and saving, set `filename-left` to its filename.
- To name the right document for display and saving, set `filename-right` to its filename.
- To use the same syntax for both documents, set `language` to the language name.
- To prevent editing and applying differences, add the boolean `readonly` attribute.
- To load the left document, set `src-left` to its URL.
- To load the right document, set `src-right` to its URL.
- To initialize the left editor directly, set `value-left` to the source text.
- To initialize the right editor directly, set `value-right` to the source text.
- To wrap long lines in both editors, add the boolean `wrap` attribute.
- To use a specific API manifest for component help, set `data-tp-help-src` to the manifest URL.
- To resolve relative help links against a source document, set `data-tp-markdown-source` to the document URL.
- To control the text direction, set `dir` to `ltr`, `rtl` or `auto`.
- To identify the language of the component content, set `lang` to a language tag such as `fr`.

### Keyboard shortcuts

<kbd>Mod</kbd> means <kbd>Ctrl</kbd> on Windows and Linux, or <kbd>Cmd</kbd> on macOS.

- To show or hide the toolbar while the editor is visible, press <kbd>F1</kbd>.
- To show or hide the editor while the toolbar is visible, press <kbd>F2</kbd>.
- To open the focused editor’s command palette, press <kbd>Mod</kbd>+<kbd>Shift</kbd>+<kbd>P</kbd>.
- To save the focused document with a chosen filename, press <kbd>Mod</kbd>+<kbd>S</kbd>.
- To select the next differing block, press <kbd>Alt</kbd>+<kbd>ArrowDown</kbd>.
- To select the previous differing block, press <kbd>Alt</kbd>+<kbd>ArrowUp</kbd>.
- To undo the last edit, press <kbd>Mod</kbd>+<kbd>Z</kbd> in an editable pane.
- To redo the last edit, press <kbd>Mod</kbd>+<kbd>Shift</kbd>+<kbd>Z</kbd> in an editable pane.
- To select all text, press <kbd>Mod</kbd>+<kbd>A</kbd> in the focused pane.
- To copy the selected source, press <kbd>Mod</kbd>+<kbd>C</kbd> in the focused pane.

### Authoring

#### Height and shared scrolling

Set `style="--tp-diff-code-editor-max-height:65vh"` on the component to limit the comparison viewport. Both sources share its vertical scrollbar, so corresponding lines remain aligned, including around additions and deletions. The common comparison toolbar stays above the viewport. Without this CSS property, the editor grows with its content.

### Programming

#### From a programming language

Each program displays the **Basic usage** example for `tp-diff-code-editor`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/diff-code-editor/diff-code-editor.js"></script>
  ```

import
: ```js
  import "/path/to/components/diff-code-editor/diff-code-editor.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/diff-code-editor/diff-code-editor.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/diff-code-editor/examples/examples.html" }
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
@tp-dependency tp-code-editor
@summary CodeMirror-based code editor component.
-->
<!--
@tp-dependency tp-color
@summary Brand color preset controller scoped to the containing element.
-->
<!--
@tp-dependency tp-divider
@summary Visual separator for menus, dropdowns, toolbars, and layouts.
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
@tp-dependency tp-theme
@summary Parent-scoped light/dark/auto theme controller with embedded UI.
-->
<!--
@tp-dependency tp-toolbar
@summary Sticky toolbar with start / center / end sections,
-->

- [`<tp-base>`](#/components/base/index.md) : Shared base class for tp-* components.
- [`<tp-code-editor>`](#/components/code-editor/index.md) : CodeMirror-based code editor component.
- [`<tp-color>`](#/components/color/index.md) : Brand color preset controller scoped to the containing element.
- [`<tp-divider>`](#/components/divider/index.md) : Visual separator for menus, dropdowns, toolbars, and layouts.
- [`<tp-fullscreen>`](#/components/fullscreen/index.md) : Fullscreen controller button.
- [`<tp-icon>`](#/components/icon/index.md) : SVG icon component with inline, URL, and registry sources.
- [`<tp-icon-button>`](#/components/icon-button/index.md) : Accessible icon button component.
- [`<tp-theme>`](#/components/theme/index.md) : Parent-scoped light/dark/auto theme controller with embedded UI.
- [`<tp-toolbar>`](#/components/toolbar/index.md) : Sticky toolbar with start / center / end sections,

#### See also

- [`<tp-code-editor>`](#/components/code-editor/index.md) : Edits a single source document.

### External

<!--
@credit CodeMirror https://codemirror.net/
@summary Code editing and language support.
-->
<!--
@credit Lezer https://lezer.codemirror.net/
@summary Syntax tree highlighting.
-->
<!--
@credit tp-utilities https://www.npmjs.com/package/@tp/tp-utilities
@summary Shared parsers, games and rendering utilities.
-->

- [CodeMirror](https://codemirror.net/) : Code editing and language support.
- [Lezer](https://lezer.codemirror.net/) : Syntax tree highlighting.
- [tp-utilities](https://www.npmjs.com/package/@tp/tp-utilities) : Shared parsers, games and rendering utilities.
<!-- tp-docgen:dependencies:end -->
