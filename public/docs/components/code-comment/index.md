<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="code-comment" library="components" size="1.25em"></tp-icon> Code comments

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-code-comment>` element associates an ordered annotation list with numbered comments in a code editor.

<!-- tp-docgen:introduction:start -->
``` raw html
<tp-code-editor id="commented-function" language="typescript">
  <script type="tp/typescript">
    function f(x: number): number {
      if (x > 0) { return 2 * x; } // <1>
      else { return 4 * x; } // <2>
    }
  </script>
</tp-code-editor>
<tp-code-comment for="commented-function">
  <ol>
    <li>Positive values are doubled.</li>
    <li>Zero and negative values are multiplied by four.</li>
  </ol>
</tp-code-comment>
```
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-code-comment" src="/docs/components/code-comment/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::::: tp-tabs
no content
: ```html
  <tp-code-comment></tp-code-comment>
  ```

value attribute
: This component does not use a `value` attribute for initial content.

internal HTML
: Place the ordered list directly inside the **`<tp-code-comment>`** element.

  ```html
  <tp-code-editor id="sum" language="javascript" value="const sum = a + b; // &lt;1&gt;"></tp-code-editor>
  <tp-code-comment for="sum">
    <ol><li>Add the two numbers.</li></ol>
  </tp-code-comment>
  ```

internal script
: This component does not read its initial content from an internal script.

external file
: This component does not load its initial content from an external file.

Javascript API
: ```js
  import "/components/code-editor/code-editor.js";
  import "/components/code-comment/code-comment.js";

  const codeEditor = document.createElement("tp-code-editor");
  codeEditor.setAttribute("id", "commented-function");
  codeEditor.setAttribute("language", "typescript");
  const script = document.createElement("script");
  script.setAttribute("type", "tp/typescript");
  script.textContent = "function f(x: number): number {\n  if (x > 0) { return 2 * x; } // <1>\n  else { return 4 * x; } // <2>\n}";
  codeEditor.append(script);
  const component = document.createElement("tp-code-comment");
  component.setAttribute("for", "commented-function");
  const ol = document.createElement("ol");
  const li = document.createElement("li");
  li.textContent = "Positive values are doubled.";
  ol.append(li);
  const li2 = document.createElement("li");
  li2.textContent = "Zero and negative values are multiplied by four.";
  ol.append(li2);
  component.append(ol);
  document.body.append(codeEditor, component);
  ```
:::::

### Initial configuration

- To attach comments to a code editor, set `for` to the editor ID without a leading `#`.
- To open the explanation list, add the boolean `open` attribute.
- To use a specific API manifest for component help, set `data-tp-help-src` to the manifest URL.
- To resolve relative help links against a source document, set `data-tp-markdown-source` to the document URL.
- To control the text direction, set `dir` to `ltr`, `rtl` or `auto`.
- To identify the language of the component content, set `lang` to a language tag such as `fr`.

### Keyboard shortcuts

<kbd>Mod</kbd> means <kbd>Ctrl</kbd> on Windows and Linux, or <kbd>Cmd</kbd> on macOS.

- To close the tooltip without changing the source, press <kbd>Escape</kbd> while a tooltip is open.
- To leave indentation mode before tabbing to a numbered marker, press <kbd>Escape</kbd>.
- To focus a numbered marker and show its explanation after leaving indentation mode, press <kbd>Tab</kbd>.

### Authoring

The explanation list is hidden by default. Add the boolean `open` attribute to display it, or remove it to hide it again. Numbered code markers and their tooltips remain available in both states; hiding the list does not remove its content or its association with the editor. Configuration warnings remain visible. The `open` JavaScript property reflects this attribute.

Set `for` to the ID of a `tp-code-editor` or a markup viewer such as `tp-asciidoc-viewer`, without a leading `#`. For a viewer, the markers follow the editable source pane. Use `show-code` to display it on page load. Both components must be in the same document. The default is an empty string and displays a configuration warning until a matching editor or viewer is supplied. The editor may appear before or after the annotation list; changing its ID, replacing it or changing `for` updates the association.

Supply one direct ordered list. Its first item explains `<1>`, its second explains `<2>`, and so on, using sequential numbering from one. Keep standard list numbering rather than overriding start, reversed or individual item values. Rich inline content inside each item is preserved. The same number may appear more than once in the code, and several numbers may appear in one comment. Missing explanations leave unmatched markers as ordinary source text.

Markers must occur inside comments recognized by the editor's language parser: for example `// <1>` or `/* <1> */` in TypeScript/JavaScript/CSS as applicable, `# <1>` in Python, or `<!-- <1> -->` in HTML. Strings, expressions and unparsed plain text are not interpreted. Set the editor language correctly, or supply a typed source script. Unlike [Asciidoctor callouts](https://docs.asciidoctor.org/asciidoc/latest/verbatim/callouts/), this component does not remove comment prefixes or source markers, and does not implement automatic `<.>` numbering.

Both locations reuse `tp-icon` with `library="numbers"`. SVG numbers 1–99 are available; larger lists keep native numbering beyond 99 and show a warning. Decoration is visual only: `getValue()`, clipboard content, saved files and program execution retain the original source. Removing the annotation component restores the editor's plain markers. Multiple lists can reference one editor; removing one does not clear markers still requested by another.

A typed script preserves literal source without HTML parsing:

```html
<tp-code-editor id="my-editor" language="typescript">
  <script type="tp/typescript">const value = 2; // <1></script>
</tp-code-editor>
<tp-code-comment for="my-editor">
  <ol><li>The initial value.</li></ol>
</tp-code-comment>
```

### Programming

#### Programming notes

`htmlFor` reflects the `for` attribute. The component registers its list numbers and author items with the editor through `setCodeCommentNumbers(owner, numbers, comments)`; passing an empty array releases that owner's decorations. Number decorations use CodeMirror rather than modifying its managed DOM or the author's source. Syntax-tree changes and document edits update the icons automatically, while reconfiguration preserves editing history and selection.

The numbered code markers reuse `tp-tooltip` on hover and focus. Tooltips clone the current explanation, omit generated numbering, and update when the author item changes. Formatting and SVG references are preserved without duplicating IDs; interactive content remains usable in the original list. Tooltips and observers are removed when markers disappear or the component is disconnected. When several lists explain the same number, the last registered list supplies the tooltip.

#### From a programming language

Each program displays the **Basic usage** example for `tp-code-comment`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/code-comment/code-comment.js"></script>
  ```

import
: ```js
  import "/path/to/components/code-comment/code-comment.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/code-comment/code-comment.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/code-comment/examples/examples.html" }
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
@tp-dependency tp-callout
@summary Callout component for highlighted contextual content.
-->
<!--
@tp-dependency tp-code-editor
@summary CodeMirror-based code editor component.
-->
<!--
@tp-dependency tp-icon
@summary SVG icon component with inline, URL, and registry sources.
-->

- [`<tp-base>`](#/components/base/index.md) : Shared base class for tp-* components.
- [`<tp-callout>`](#/components/callout/index.md) : Callout component for highlighted contextual content.
- [`<tp-code-editor>`](#/components/code-editor/index.md) : CodeMirror-based code editor component.
- [`<tp-icon>`](#/components/icon/index.md) : SVG icon component with inline, URL, and registry sources.

### External

<!--
@summary No external dependency.
-->
No external dependency
<!-- tp-docgen:dependencies:end -->
