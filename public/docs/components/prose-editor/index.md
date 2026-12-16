<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="prose-editor" library="components" size="1.25em"></tp-icon> Prose-editor

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-prose-editor>` element edits rich text with formatting, lists, tables and embedded media.

<!-- tp-docgen:introduction:start -->
<tp-prose-editor>
  <h2>A short editable document</h2>
  <p>Select a word and use the toolbar to change its <strong>formatting</strong>.</p>
  <ul><li>Write a draft</li><li>Review the content</li></ul>
</tp-prose-editor>
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-prose-editor" src="/docs/components/prose-editor/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::: tp-tabs
no content
: ```html
  <tp-prose-editor></tp-prose-editor>
  ```

value attribute
: ```html
  <tp-prose-editor value="<p>Editable prose</p>"></tp-prose-editor>
  ```

  When `value` is omitted, child markup supplies the initial document.

  ```html
  <tp-prose-editor><p>Editable prose</p></tp-prose-editor>
  ```

internal script
: Use a child script of type `tp/prose-editor` or `tp/tp-prose-editor` containing HTML.

external file
: ```html
  <tp-prose-editor src="./prose.html"></tp-prose-editor>
  ```

Javascript API
: ```js
  import "/components/prose-editor/prose-editor.js";

  const component = document.createElement("tp-prose-editor");
  const h2 = document.createElement("h2");
  h2.textContent = "A short editable document";
  component.append(h2);
  const p = document.createElement("p");
  p.append("Select a word and use the toolbar to change its ");
  const strong = document.createElement("strong");
  strong.textContent = "formatting";
  p.append(strong);
  p.append(".");
  component.append(p);
  const ul = document.createElement("ul");
  const li = document.createElement("li");
  li.textContent = "Write a draft";
  ul.append(li);
  const li2 = document.createElement("li");
  li2.textContent = "Review the content";
  ul.append(li2);
  component.append(ul);
  document.body.append(component);
  ```
:::

### Initial configuration

- To show a hint when the field is empty, set `placeholder` to the hint text.
- To prevent the user from editing the prose, add the boolean `readonly` attribute.
- To load a document into the editor, set `src` to its URL.
- To supply HTML inline, set `value` to its text.
- To use a specific API manifest for component help, set `data-tp-help-src` to the manifest URL.
- To resolve relative help links against a source document, set `data-tp-markdown-source` to the document URL.
- To control the text direction, set `dir` to `ltr`, `rtl` or `auto`.
- To identify the language of the component content, set `lang` to a language tag such as `fr`.

### Keyboard shortcuts

<kbd>Mod</kbd> means <kbd>Ctrl</kbd> on Windows and Linux, or <kbd>Cmd</kbd> on macOS.

- To toggle bold formatting, press <kbd>Mod</kbd>+<kbd>B</kbd>.
- To toggle italic formatting, press <kbd>Mod</kbd>+<kbd>I</kbd>.
- To toggle inline code formatting, press <kbd>Mod</kbd>+<kbd>Backtick</kbd>.
- To undo the last edit, press <kbd>Mod</kbd>+<kbd>Z</kbd>.
- To redo the last edit, press <kbd>Mod</kbd>+<kbd>Y</kbd>/<kbd>Mod</kbd>+<kbd>Shift</kbd>+<kbd>Z</kbd>.
- To move to the next table cell, press <kbd>Tab</kbd>.
- To move to the previous table cell, press <kbd>Shift</kbd>+<kbd>Tab</kbd>.
- To find the next match in the search field, press <kbd>Enter</kbd>.
- To find the previous match in the search field, press <kbd>Shift</kbd>+<kbd>Enter</kbd>.
- To dismiss search or the open toolbar menu and return to editing, press <kbd>Escape</kbd>.
- To start another definition pair after its description or split the current list item, press <kbd>Enter</kbd> in the editor.

### Authoring

#### Configuration

Importing `tp-prose-editor` does not start the global autoloader. Its toolbar dependencies are imported directly; components embedded in the editor or its HTML preview are imported individually when needed. This loading is scoped to the editor content.

The **Types → Markup block** submenu inserts an AsciiDoc, HTML, LaTeX, Markdown or reStructuredText block with editable source and a rendered preview. LaTeX blocks use `tp-latex`.

**Files → Import** inserts a file in one of these five languages at the current selection. **Files → Export as** saves the entire document in the selected language and asks for a filename. Exports prefer native markup; custom-element syntax preserves content without a native equivalent. HTML retains the complete document and cherry-picked imports for its TP components. Place the exported file next to the library’s `components` directory. Embedded editing blocks export their rendered content in other languages.

JavaScript callers can use `await editor.getMarkup("latex")` (or `"html"`, `"asciidoc"`, `"markdown"`, `"restructuredtext"`) to obtain the exported source.

### Programming

#### From a programming language

Each program displays the **Basic usage** example for `tp-prose-editor`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/prose-editor/prose-editor.js"></script>
  ```

import
: ```js
  import "/path/to/components/prose-editor/prose-editor.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/prose-editor/prose-editor.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/prose-editor/examples/examples.html" }
:::

<!-- -->
<!-- tp-docgen:dependencies:start -->
## Dependencies

All tp-components and external tools used by this component are loaded automatically by this component if they have not already been loaded by another component.

### Internal

<!--
@tp-dependency tp-asciidoc
@summary Semantic AsciiDoc rendering component.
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
@tp-dependency tp-checkbox-list
@summary Transforms a list into a group of checkboxes.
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
@tp-dependency tp-component-doc
@summary Standalone documentation for a TP component.
-->
<!--
@tp-dependency tp-component-editor
@summary Configure an example using its component manifest and an isolated live preview.
-->
<!--
@tp-dependency tp-drawer
@summary Drawer overlay component.
-->
<!--
@tp-dependency tp-dropdown
@summary Dropdown menu component.
-->
<!--
@tp-dependency tp-emoji-picker
@summary Unicode Emoji 17.0 picker.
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
@tp-dependency tp-icon-picker
@summary Icon picker that lists built-in icons from `icon-internal`
-->
<!--
@tp-dependency tp-markdown
@summary Markdown rendering component.
-->
<!--
@tp-dependency tp-menu
@summary Accessible menu component.
-->
<!--
@tp-dependency tp-restructuredtext
@summary reStructuredText rendering component.
-->
<!--
@tp-dependency tp-symbol-picker
@summary HTML named-character symbol picker.
-->
<!--
@tp-dependency tp-theme
@summary Parent-scoped light/dark/auto theme controller with embedded UI.
-->
<!--
@tp-dependency tp-toolbar
@summary Sticky toolbar with start / center / end sections,
-->

- [`<tp-asciidoc>`](#/components/asciidoc/index.md) : Semantic AsciiDoc rendering component.
- [`<tp-base>`](#/components/base/index.md) : Shared base class for tp-* components.
- [`<tp-button>`](#/components/button/index.md) : Button component that supports native button and link rendering.
- [`<tp-checkbox-list>`](#/components/checkbox-list/index.md) : Transforms a list into a group of checkboxes.
- [`<tp-code-editor>`](#/components/code-editor/index.md) : CodeMirror-based code editor component.
- [`<tp-color>`](#/components/color/index.md) : Brand color preset controller scoped to the containing element.
- [`<tp-component-doc>`](#/components/component-doc/index.md) : Standalone documentation for a TP component.
- [`<tp-component-editor>`](#/components/component-editor/index.md) : Configure an example using its component manifest and an isolated live preview.
- [`<tp-drawer>`](#/components/drawer/index.md) : Drawer overlay component.
- [`<tp-dropdown>`](#/components/dropdown/index.md) : Dropdown menu component.
- [`<tp-emoji-picker>`](#/components/emoji-picker/index.md) : Unicode Emoji 17.0 picker.
- [`<tp-fullscreen>`](#/components/fullscreen/index.md) : Fullscreen controller button.
- [`<tp-icon>`](#/components/icon/index.md) : SVG icon component with inline, URL, and registry sources.
- [`<tp-icon-button>`](#/components/icon-button/index.md) : Accessible icon button component.
- [`<tp-icon-picker>`](#/components/icon-picker/index.md) : Icon picker that lists built-in icons from `icon-internal`
- [`<tp-markdown>`](#/components/markdown/index.md) : Markdown rendering component.
- [`<tp-menu>`](#/components/menu/index.md) : Accessible menu component.
- [`<tp-restructuredtext>`](#/components/restructuredtext/index.md) : reStructuredText rendering component.
- [`<tp-symbol-picker>`](#/components/symbol-picker/index.md) : HTML named-character symbol picker.
- [`<tp-theme>`](#/components/theme/index.md) : Parent-scoped light/dark/auto theme controller with embedded UI.
- [`<tp-toolbar>`](#/components/toolbar/index.md) : Sticky toolbar with start / center / end sections,

| Loaded on demand | Role |
| --- | --- |
| [`<tp-latex>`](#/components/latex/index.md) | Renders LaTeX documents with interactive components, MathJax formulas and TikZ figures. |

### External

<!--
@credit MathJax https://www.mathjax.org/
@summary Mathematical notation rendering.
-->
<!--
@credit ProseMirror https://prosemirror.net/
@summary Rich-text editing.
-->
<!--
@credit tp-latex https://www.npmjs.com/package/@tp/tp-latex
@summary LaTeX.js conversion and patched TikZJax assets.
-->
<!--
@credit tp-utilities https://www.npmjs.com/package/@tp/tp-utilities
@summary Shared parsers, games and rendering utilities.
-->

- [MathJax](https://www.mathjax.org/) : Mathematical notation rendering.
- [ProseMirror](https://prosemirror.net/) : Rich-text editing.
- [tp-latex](https://www.npmjs.com/package/@tp/tp-latex) : LaTeX.js conversion and patched TikZJax assets.
- [tp-utilities](https://www.npmjs.com/package/@tp/tp-utilities) : Shared parsers, games and rendering utilities.
<!-- tp-docgen:dependencies:end -->
