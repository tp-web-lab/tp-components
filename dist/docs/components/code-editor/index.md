<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="code-editor" library="components" size="1.25em"></tp-icon> Code editor

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-code-editor>` element displays and edits source code.

<!-- tp-docgen:introduction:start -->
``` raw html
<tp-code-editor language="javascript" line-numbers="">
  <script type="tp/javascript">
const greeting = "Hello, tp-components!";
console.log(greeting);
  </script>
</tp-code-editor>
```
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-code-editor" src="/docs/components/code-editor/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::: tp-tabs
no content
: ``` html
  <tp-code-editor></tp-code-editor>
  ```

value attribute
: ``` html
  <tp-code-editor value="<p>hello, world!</p>"></tp-code-editor>
  ```

internal HTML
: Use an internal script for inline source. The next tab shows the accepted script type.

internal script
: ``` html
  <tp-code-editor>
    <script type="tp/javascript">
      console.log('hello, world!');
    </script>
  </tp-code-editor>
  ```
  Use `tp/language` to select the editing language from the script type.

  With `tp/code-editor` or `tp/tp-code-editor`, set `language` or supply a script filename. A configured `src` takes precedence over `value`, followed by the inline script.

external file
: ``` html
  <tp-code-editor src="/path/to/filename.ext"></tp-code-editor>
  ```
  The file extension specifies the language used.

Javascript API
: ```js
  import "/components/code-editor/code-editor.js";

  const component = document.createElement("tp-code-editor");
  component.setAttribute("language", "javascript");
  component.setAttribute("value", "console.log(42);");
  document.body.append(component);
  ```
:::

### Initial configuration

- To override the displayed source filename, set `filename` to a name such as `example.txt`.
- To show fold markers in the gutter, add the boolean `fold-gutter` attribute.
- To choose a fallback syntax for the editor, set `language` to the language name, for example `python` (the default is `html`).
- To start line numbering at a different number, set `line-number-start` to a positive integer.
- To show line numbers, add the boolean `line-numbers` attribute.
- To show a hint when the field is empty, set `placeholder` to the hint text.
- To enable read-only mode, add the boolean `readonly` attribute.
- To load a source file, set `src` to its URL.
- To display the toolbar, add the boolean `toolbar` attribute.
- To prefill the editor, set `value` to the source text.
- To enable soft wrapping, add the boolean `word-wrap` attribute.
- To use a specific API manifest for component help, set `data-tp-help-src` to the manifest URL.
- To resolve relative help links against a source document, set `data-tp-markdown-source` to the document URL.
- To control the text direction, set `dir` to `ltr`, `rtl` or `auto`.
- To identify the language of the component content, set `lang` to a language tag such as `fr`.

### Keyboard shortcuts

<kbd>Mod</kbd> means <kbd>Ctrl</kbd> on Windows and Linux, or <kbd>Cmd</kbd> on macOS.

- To revert the last editor change, press <kbd>Mod</kbd>+<kbd>Z</kbd>.
- To reapply the last reverted editor change, press <kbd>Mod</kbd>+<kbd>Shift</kbd>+<kbd>Z</kbd>.
- To copy the current selection, press <kbd>Mod</kbd>+<kbd>C</kbd>.
- To cut the current selection, press <kbd>Mod</kbd>+<kbd>X</kbd>.
- To paste clipboard text at the current selection, press <kbd>Mod</kbd>+<kbd>V</kbd>.
- To select the whole editor content, press <kbd>Mod</kbd>+<kbd>A</kbd>.
- To fold the current foldable code block, press <kbd>Mod</kbd>+<kbd>Alt</kbd>+<kbd>ArrowDown</kbd>.
- To unfold the current folded code block, press <kbd>Mod</kbd>+<kbd>Alt</kbd>+<kbd>ArrowUp</kbd>.
- To show or hide the fold gutter, press <kbd>Mod</kbd>+<kbd>Alt</kbd>+<kbd>G</kbd>.
- To show or hide line numbers, press <kbd>Mod</kbd>+<kbd>Alt</kbd>+<kbd>L</kbd>.
- To indent the current line or selection, press <kbd>Tab</kbd>.
- To dedent the current line or selection, press <kbd>Shift</kbd>+<kbd>Tab</kbd>.
- To open the search panel, press <kbd>Mod</kbd>+<kbd>F</kbd>.
- To open the search and replacement panel, press <kbd>Mod</kbd>+<kbd>Alt</kbd>+<kbd>F</kbd>.
- To open the go-to-line prompt, press <kbd>Mod</kbd>+<kbd>G</kbd>.
- To toggle line comments for the current line or selection, press <kbd>Mod</kbd>+<kbd>Alt</kbd>+<kbd>C</kbd>.
- To toggle block comments for the current selection, press <kbd>Mod</kbd>+<kbd>Alt</kbd>+<kbd>B</kbd>.
- To open or close the command palette, press <kbd>Mod</kbd>+<kbd>Shift</kbd>+<kbd>P</kbd>.
- To show or hide the toolbar while the editor is visible, press <kbd>F1</kbd>.
- To show or hide the editor while the toolbar is visible, press <kbd>F2</kbd>.
- To activate the focused command, press <kbd>Enter</kbd>/<kbd>Space</kbd> in the open palette.
- To close the palette, press <kbd>Escape</kbd> in the open palette.
- To save the current source with a chosen filename, press <kbd>Mod</kbd>+<kbd>S</kbd> in the editor.
- To move between commands, press <kbd>ArrowUp</kbd>/<kbd>ArrowDown</kbd> in the open palette.
- To dismiss the numbered comment tooltip, press <kbd>Escape</kbd> when it is open.
- To request navigation before the document when the caret is at the start, press <kbd>ArrowUp</kbd>/<kbd>Backspace</kbd>.
- To request navigation after the document when the caret is at the end, press <kbd>ArrowDown</kbd>/<kbd>Delete</kbd>.
- To close the open code comment tooltip, press <kbd>Escape</kbd>.

### Authoring

#### Line numbering and additional languages

Add `line-numbers` to show the gutter. Set `line-number-start="100"` to display
100, 101, 102, and so on. Its default is 1; invalid, fractional or nonpositive
values fall back to 1. Changing it updates the display. It does not change the
source, cursor positions, Go to line commands or code-comment line references.

```html
<tp-code-editor language="haskell" readonly line-numbers line-number-start="100">
  <script type="tp/haskell">
qsort []     = []
qsort (x:xs) = qsort (filter (< x) xs) ++ [x] ++
               qsort (filter (>= x) xs)
  </script>
</tp-code-editor>
```

Additional languages use the [CodeMirror language catalog](https://github.com/codemirror/language-data).
Their grammars are loaded only when requested and shared between editors.
For example, `language="haskell"` (or `hs`), `rust`, `go`, `ruby`, `shell` and
`yaml` select their corresponding grammar. Catalog names, aliases and file
extensions are accepted as language identifiers. Additional file types such as
`.hs` and `.rs` are also detected from `src`. Existing TP-specific modes
remain available. An unknown language remains plain text; the component does
not download arbitrary grammar URLs. Syntax highlighting does not execute code.

#### Saving the source

Save As suggests a filename and extension based on `src` or the detected language. When available, the filename appears after the toolbar’s language badge. Save As is also the first command in the keyboard menu. With the editor focused, press <kbd>Ctrl</kbd>+<kbd>S</kbd> (<kbd>Cmd</kbd>+<kbd>S</kbd> on macOS), including when the toolbar is hidden or the source is read-only. Browsers without a native save dialog prompt for a filename before downloading.

### Programming

#### From a programming language

Each program displays the **Basic usage** example for `tp-code-editor`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/code-editor/code-editor.js"></script>
  ```

import
: ```js
  import "/path/to/components/code-editor/code-editor.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/code-editor/code-editor.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/code-editor/examples/examples.html" }
:::

<!-- -->
<!-- tp-docgen:dependencies:start -->
## Dependencies

All tp-components and external tools used by this component are loaded automatically by this component if they have not already been loaded by another component.

### Internal

<!--
@tp-dependency tp-badge
@summary Badge component for compact status labels.
-->
<!--
@tp-dependency tp-base
@summary Shared base class for tp-* components.
-->
<!--
@tp-dependency tp-button
@summary Button component that supports native button and link rendering.
-->
<!--
@tp-dependency tp-copy-code
@summary Copy-to-clipboard button component.
-->
<!--
@tp-dependency tp-divider
@summary Visual separator for menus, dropdowns, toolbars, and layouts.
-->
<!--
@tp-dependency tp-dropdown
@summary Dropdown menu component.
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
@tp-dependency tp-tooltip
@summary Tooltip component.
-->

- [`<tp-badge>`](#/components/badge/index.md) : Badge component for compact status labels.
- [`<tp-base>`](#/components/base/index.md) : Shared base class for tp-* components.
- [`<tp-button>`](#/components/button/index.md) : Button component that supports native button and link rendering.
- [`<tp-copy-code>`](#/components/copy-code/index.md) : Copy-to-clipboard button component.
- [`<tp-divider>`](#/components/divider/index.md) : Visual separator for menus, dropdowns, toolbars, and layouts.
- [`<tp-dropdown>`](#/components/dropdown/index.md) : Dropdown menu component.
- [`<tp-fullscreen>`](#/components/fullscreen/index.md) : Fullscreen controller button.
- [`<tp-icon>`](#/components/icon/index.md) : SVG icon component with inline, URL, and registry sources.
- [`<tp-icon-button>`](#/components/icon-button/index.md) : Accessible icon button component.
- [`<tp-theme>`](#/components/theme/index.md) : Parent-scoped light/dark/auto theme controller with embedded UI.
- [`<tp-tooltip>`](#/components/tooltip/index.md) : Tooltip component.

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
