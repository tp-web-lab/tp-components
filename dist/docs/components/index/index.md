<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="index" library="components" size="1.25em"></tp-icon> Index

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-index>` element defines an alphabetical index entry with optional descriptive content and links to its occurrences.

<!-- tp-docgen:introduction:start -->
<div data-tp-reference-scope="">
  <p>A <tp-ref href="!matrix">matrix</tp-ref> represents a linear map.</p>
  <p>A square matrix<tp-ref href="!square" silent></tp-ref> has equal dimensions.</p>
  <tp-index ref="matrix" title="Matrix"><p>A rectangular array of numbers.</p></tp-index>
  <tp-index ref="square" title="Square matrix" parent="matrix"></tp-index>
  <tp-listof selector="tp-index" title="Subject index"></tp-listof>
</div>
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-index" src="/docs/components/index/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::::: tp-tabs
no content
: ```html
  <tp-index></tp-index>
  ```

value attribute
: This component does not use a `value` attribute for initial content.

internal HTML
: Place the content directly inside the **`<tp-index>`** element.

  ```html
  <tp-index ref="matrix" title="Matrix"><p>A rectangular array of numbers.</p></tp-index>
  ```

internal script
: This component does not read its initial content from an internal script.

external file
: This component does not load its initial content from an external file.

Javascript API
: ```js
  import "/components/index/index.js";

  const component = document.createElement("tp-index");
  component.setAttribute("ref", "matrix");
  component.setAttribute("title", "Matrix");
  const p = document.createElement("p");
  p.textContent = "A rectangular array of numbers.";
  component.append(p);
  document.body.append(component);
  ```
:::::

### Initial configuration

- To select the index to use, set `index` to its name.
- To nest an entry in the index, set `parent` to the parent entry’s identifier.
- To give the entry a reference key, set `ref` to an identifier unique within its scope.
- To add a see cross-reference, set `see` to an entry identifier or a JSON array of references.
- To add a see-also cross-reference, set `see-also` to an entry identifier or a JSON array of references.
- To override the alphabetical sorting key, set `sort-key` to the text to sort on.
- To change the displayed index term, set `title` to the term text.
- To use a specific API manifest for component help, set `data-tp-help-src` to the manifest URL.
- To resolve relative help links against a source document, set `data-tp-markdown-source` to the document URL.
- To control the text direction, set `dir` to `ltr`, `rtl` or `auto`.
- To identify the language of the component content, set `lang` to a language tag such as `fr`.

### Keyboard shortcuts

This component has no dedicated keyboard shortcuts.

### Authoring

Define a term with `ref` and its displayed `title`. Use `sort-key` for an alternative sorting key, and `parent` to identify a parent entry. Descriptive HTML is optional: it is hidden here and available from a visible reference's tooltip.

Write `<tp-ref href="!term">visible term</tp-ref>` at each occurrence. With no label, the reference uses the entry title. Add `silent` for a zero-content marker without a keyboard stop; its location still appears in the index. Unlike notes, each occurrence has its own link.

Place `<tp-listof selector="tp-index" title="Subject index">` where the index belongs. Entries are sorted alphabetically and nested by parent. Occurrence links follow document order. `see` and `see-also` name another entry in the same index.

For multiple cross-references, `see` and `see-also` also accept a JSON array of identifiers, or objects such as `[{"ref":"target","label":"Original wording"}]`. The optional label preserves the wording of a source index while linking to the corresponding entry. Unresolved targets remain visible as text.

Use the same `index="people"` on definitions, references and the list to select a named index. The default name is `default`. References and lists use the nearest reference scope, rendered markup document, article or main. Duplicate entry identifiers use the first definition in a group; missing parents and cyclic parent chains are displayed at the root. Unresolved references remain disabled, and missing see targets are omitted. Edits to attributes, definitions and references update the list automatically.

#### Reference scope

See [Reference scope](#/components/references.md) for `data-tp-reference-scope`, nested boundaries and an editable example with repeated identifiers.

#### Markup conversion

The converter maps index occurrences to native imakeidx commands: makeindex, index and printindex. Visible reference labels and rich descriptions require additional TP wc commands because imakeidx does not describe interactive references or HTML definitions. Silent occurrences remain native index commands. Independent reference scopes use TP commands instead of merging their document-local indexes. Markdown, AsciiDoc and reStructuredText use their TP custom-element notation. No raw HTML is needed. The imakeidx subset limits entries to three levels and plain sorting/display terms; invalid native terms or cyclic parents cannot be exported as imakeidx.

### Programming

#### From a programming language

Each program displays the **Basic usage** example for `tp-index`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/index/index.js"></script>
  ```

import
: ```js
  import "/path/to/components/index/index.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/index/index.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/index/examples/examples.html" }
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

- [`<tp-base>`](#/components/base/index.md) : Shared base class for tp-* components.

#### See also

- [`<tp-listof>`](#/components/listof/index.md) : Builds the alphabetical index with links to occurrences.
- [`<tp-ref>`](#/components/ref/index.md) : Marks visible or silent occurrences of this entry.

### External

<!--
@summary No external dependency.
-->
No external dependency
<!-- tp-docgen:dependencies:end -->
