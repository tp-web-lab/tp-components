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

internal HTML
: Place the editable document directly inside `<tp-prose-editor>`.

  ```html
  <tp-prose-editor>
    <h2>Introduction</h2>
    <p>Edit this paragraph.</p>
  </tp-prose-editor>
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
- To choose the distribution root for CDN exports, set `cdn-base` to its URL.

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
- To insert a paragraph immediately before the innermost container and move the caret there, press <kbd>Alt</kbd>+<kbd>Shift</kbd>+<kbd>Enter</kbd> (<kbd>Option</kbd>+<kbd>Shift</kbd>+<kbd>Return</kbd> on macOS).
- To insert a paragraph immediately after the innermost container and move the caret there, press <kbd>Alt</kbd>+<kbd>Enter</kbd> (<kbd>Option</kbd>+<kbd>Return</kbd> on macOS). Repeat to leave the next enclosing container.
- To start another definition pair after its description or split the current list item, press <kbd>Enter</kbd> in the editor.

### Authoring

You can also import HTML containing third-party custom elements such as `<sl-card>` and `<sl-button>`. **Show HTML structure** identifies them by tag. Double-click an element to edit its attributes and content. To edit a nested component, choose **tp-prose-editor** under **Content**. HTML exports preserve the authored markup, including slots. Load the external library separately for the interactive rendering.

Choose **TP components → Content → tp-flip-card** to insert a flip card, or double-click an existing component. Under **Content**, use **tp-textfield** for HTML, **tp-code-editor → Language** for a choice of five markup languages or **tp-prose-editor** for visual editing. Use **List → Ordered list** to start a list and **List → Add list item** to extend it, even when an item contains a layout. Choose **Apply** to commit the changes to the parent document.

#### Configuration

Importing `tp-prose-editor` does not start the global autoloader. Its toolbar dependencies are imported directly; components embedded in the editor or its HTML preview are imported individually when needed. This loading is scoped to the editor content.

The **HTML** menu offers four full-width source editors.

- **HTML code** edits the body fragment used by the visual editor.
- **CSS styles** edits the page stylesheet. Supported style rules are scoped to the editable surface. Use **Rendered HTML** for external stylesheets and page-wide rules.
- **JavaScript** edits the page script. New scripts use `type="module"`. **Run** opens the sandboxed preview.
- **Head** edits the title, metadata, stylesheet links and other dependencies. The managed stylesheet and script are edited separately.

**Reset** restores the source from when the panel opened. **Close** discards pending edits. **Run** applies them. Switching to another HTML view also applies edits. Return to **Editor** to stop the preview. The sandbox has a separate origin, so module servers must accept cross-origin requests.

Use `getHTML()` and `setHTML()` for body fragments. Use `getHTMLDocument()` and `setHTMLDocument(html)` for complete pages. The separate accessors are `getCSS()`, `setCSS(css)`, `getJavaScript()`, `setJavaScript(js)`, `getHead()` and `setHead(html)`.

Both the **Types → Markup block** submenu and the **Markup block** button on the second toolbar let you insert an AsciiDoc, HTML, LaTeX, Markdown or reStructuredText block with editable source and a rendered preview. LaTeX blocks use `tp-latex`.

**Code block** and **Markup block** use the available width of the containing block. **Math block** opens a full-width `<tp-mathfield clearable mathlive multiline>`. Use Clear to erase the expression or MathLive to edit LaTeX visually. Select an expression first to edit it, or place the caret to start an empty formula. Double-click a rendered block formula to edit it again.

**Files → Import** replaces the page when importing a complete HTML document or HTML with page resources. Plain fragments and other markup formats are inserted at the selection. **Files → Export as** saves the entire document in the selected language and asks for a filename. Exports prefer native markup; custom-element syntax preserves content without a native equivalent. Embedded editing blocks export their rendered content in other languages.

**Files → Export as → HTML** saves the complete page, including its head, CSS and JavaScript. Choose how to load its dependencies.

- **Local** uses relative module paths. Serve the HTML alongside the contents of the TP Components `dist/` directory, including `components/`, `utilities/` and `chunks/`. This is the default for `editor.getHTMLDocument()`.
- **CDN** loads TP modules from the published `runtime` branch on jsDelivr. Set `cdn-base` to another distribution URL to use a mirror or pin a revision. Use `editor.getHTMLDocument("cdn")` for this option. Both Local and CDN keep your own image, stylesheet and include paths unchanged.
- **Standalone** embeds modules, stylesheets, images, media and included content in one file. Use `await editor.getStandaloneHTMLDocument()`. Resources must be readable by the browser during export, including cross-origin permissions. An inaccessible file stops the export. Standalone also includes local MathJax SVG rendering with assistive MathML, a JavaScript build of SQLite for SQL exercises, and Mocha and Chai for JavaScript and TypeScript exercises. Link grading files such as `shuffle.test.ts` in the Feedback field. The exporter checks the formulas for required fonts and extensions. It keeps all regions when the map offers a basemap picker and only the selected regions for fixed maps. Browsers with raw DEFLATE support compress large module graphs. The confirmation dialog shows the size of the prepared HTML file in bytes and warns about startup time. Expand **TP components** to see an alphabetical list of the components in the page and its includes, with their descriptions. Expand **External dependencies** to see embedded libraries listed under **Dependencies → External** in the documentation of the components used, largest first. Each library appears once. Sizes are measured before compression and estimated when several libraries share a bundle. Choose **Confirm** to save that file or **Cancel** to close the dialog without writing to disk. Calling `getStandaloneHTMLDocument()` directly generates the HTML without a dialog. Test the resulting page offline before sharing it. Live services, optional component help and URLs computed by scripts can still require a network connection.

JavaScript callers can use `await editor.getMarkup("latex")` (or `"html"`, `"asciidoc"`, `"markdown"`, `"restructuredtext"`) to obtain the converted body. Use `getHTMLDocument()` to include page resources.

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
@tp-dependency tp-accordion
@summary Collapsible multi-panels element.
-->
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
@tp-dependency tp-dialog
@summary Displays a confirm/cancel dialog.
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
@tp-dependency tp-math
@summary Displays mathematical expressions as inline formulas or separate equations.
-->
<!--
@tp-dependency tp-mathfield
@summary Mathematical expression field with live LaTeX or AsciiMath rendering.
-->
<!--
@tp-dependency tp-menu
@summary Accessible menu component.
-->
<!--
@tp-dependency tp-radio-list
@summary Transforms a list into a group of radio buttons.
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
@tp-dependency tp-textfield
@summary Single-line and automatically growing multiline text field.
-->
<!--
@tp-dependency tp-theme
@summary Parent-scoped light/dark/auto theme controller with embedded UI.
-->
<!--
@tp-dependency tp-toolbar
@summary Sticky toolbar with start / center / end sections,
-->

- [`<tp-accordion>`](#/components/accordion/index.md) : Collapsible multi-panels element.
- [`<tp-asciidoc>`](#/components/asciidoc/index.md) : Semantic AsciiDoc rendering component.
- [`<tp-base>`](#/components/base/index.md) : Shared base class for tp-* components.
- [`<tp-button>`](#/components/button/index.md) : Button component that supports native button and link rendering.
- [`<tp-checkbox-list>`](#/components/checkbox-list/index.md) : Transforms a list into a group of checkboxes.
- [`<tp-code-editor>`](#/components/code-editor/index.md) : CodeMirror-based code editor component.
- [`<tp-color>`](#/components/color/index.md) : Brand color preset controller scoped to the containing element.
- [`<tp-component-doc>`](#/components/component-doc/index.md) : Standalone documentation for a TP component.
- [`<tp-component-editor>`](#/components/component-editor/index.md) : Configure an example using its component manifest and an isolated live preview.
- [`<tp-dialog>`](#/components/dialog/index.md) : Displays a confirm/cancel dialog.
- [`<tp-drawer>`](#/components/drawer/index.md) : Drawer overlay component.
- [`<tp-dropdown>`](#/components/dropdown/index.md) : Dropdown menu component.
- [`<tp-emoji-picker>`](#/components/emoji-picker/index.md) : Unicode Emoji 17.0 picker.
- [`<tp-fullscreen>`](#/components/fullscreen/index.md) : Fullscreen controller button.
- [`<tp-icon>`](#/components/icon/index.md) : SVG icon component with inline, URL, and registry sources.
- [`<tp-icon-button>`](#/components/icon-button/index.md) : Accessible icon button component.
- [`<tp-icon-picker>`](#/components/icon-picker/index.md) : Icon picker that lists built-in icons from `icon-internal`
- [`<tp-markdown>`](#/components/markdown/index.md) : Markdown rendering component.
- [`<tp-math>`](#/components/math/index.md) : Displays mathematical expressions as inline formulas or separate equations.
- [`<tp-mathfield>`](#/components/mathfield/index.md) : Mathematical expression field with live LaTeX or AsciiMath rendering.
- [`<tp-menu>`](#/components/menu/index.md) : Accessible menu component.
- [`<tp-radio-list>`](#/components/radio-list/index.md) : Transforms a list into a group of radio buttons.
- [`<tp-restructuredtext>`](#/components/restructuredtext/index.md) : reStructuredText rendering component.
- [`<tp-symbol-picker>`](#/components/symbol-picker/index.md) : HTML named-character symbol picker.
- [`<tp-textfield>`](#/components/textfield/index.md) : Single-line and automatically growing multiline text field.
- [`<tp-theme>`](#/components/theme/index.md) : Parent-scoped light/dark/auto theme controller with embedded UI.
- [`<tp-toolbar>`](#/components/toolbar/index.md) : Sticky toolbar with start / center / end sections,

| Loaded on demand | Role |
| --- | --- |
| [`<tp-latex>`](#/components/latex/index.md) | Renders LaTeX documents and Beamer presentations with interactive components, MathJax formulas and TikZ figures. |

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
