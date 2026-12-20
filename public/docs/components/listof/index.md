<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="listof" library="components" size="1.25em"></tp-icon> List of elements

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-listof>` element builds a list of reference entries or links to labelled document elements.

<!-- tp-docgen:introduction:start -->
<div data-tp-reference-scope="">
  <tp-listof selector="figure"></tp-listof>
  <figure><p>A diagram of the water cycle.</p><figcaption>The water cycle</figcaption></figure>
  <figure><p>A diagram of a food chain.</p><figcaption>A food chain</figcaption></figure>
</div>
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-listof" src="/docs/components/listof/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

:::::: tp-tabs
no content
: ```html
  <tp-listof></tp-listof>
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
  import "/components/listof/listof.js";

  const div = document.createElement("div");
  div.setAttribute("data-tp-reference-scope", "");
  const component = document.createElement("tp-listof");
  component.setAttribute("selector", "figure");
  div.append(component);
  const figure = document.createElement("figure");
  const p = document.createElement("p");
  p.textContent = "A diagram of the water cycle.";
  figure.append(p);
  const figcaption = document.createElement("figcaption");
  figcaption.textContent = "The water cycle";
  figure.append(figcaption);
  div.append(figure);
  const figure2 = document.createElement("figure");
  const p2 = document.createElement("p");
  p2.textContent = "A diagram of a food chain.";
  figure2.append(p2);
  const figcaption2 = document.createElement("figcaption");
  figcaption2.textContent = "A food chain";
  figure2.append(figcaption2);
  div.append(figure2);
  document.body.append(div);
  ```
::::::

### Initial configuration

- To select the index to use, set `index` to its name.
- To include the index heading in the table of contents when exporting to native LaTeX, add the boolean `intoc` attribute.
- To choose which entries appear in the list, set `selector` to a CSS selector.
- To title the generated list, set `title` to the heading text.
- To use a specific API manifest for component help, set `data-tp-help-src` to the manifest URL.
- To resolve relative help links against a source document, set `data-tp-markdown-source` to the document URL.
- To control the text direction, set `dir` to `ltr`, `rtl` or `auto`.
- To identify the language of the component content, set `lang` to a language tag such as `fr`.

### Keyboard shortcuts

This component has no dedicated keyboard shortcuts.

### Authoring

Set `selector` to any valid CSS selector, for example `tp-note`, `tp-biblio`, `tp-glossary`, `figure`, `table`, or `.illustration`. Elements must have at least one nonempty `ref`, `title`, `label`, `caption` or `figcaption` attribute, or a direct `caption` or `figcaption` child.

Notes are rendered as an ordered list (`ol`), in first-citation order, with one number per note. Repeated citations do not duplicate a note. Uncited notes follow the cited notes in definition order. A selector that includes only some notes preserves their document numbers.

Bibliography and glossary entries are rendered as description lists (`dl`, `dt`, `dd`) sorted alphabetically by their displayed terms, ignoring case. Bibliography terms use `label`, falling back to `ref`. Glossary terms use their descriptive label (`title`, `label`, caption, then `ref`), keeping reference identifiers separate from the displayed names. Each bibliography term and description share one row in a two-column layout, with all descriptions aligned in the second column; glossary descriptions use the usual indentation. All three kinds retain their complete HTML content.

Other elements form a linked unordered list in document order. Their label uses the first available value: `title`, `label`, `caption` attribute, `figcaption` attribute, caption child, then `ref`. Existing IDs are preserved and missing IDs are generated. A mixed selector produces separate note, bibliography, glossary and ordinary-element lists in that order.

Place the list anywhere in the document, including before its entries or at the end.

An empty selector produces no entries. An invalid selector empties the list and sets `data-invalid-selector` without throwing an error. Generated lists and tooltip copies are excluded from selection, so lists never include their own output.

References and lists use the nearest `data-tp-reference-scope`, rendered markup document, `article` or `main`, falling back to the page body. Nested document scopes are independent. Identifiers should be unique within each reference kind and scope; the first matching definition is used for duplicates. Changes to definitions, labels and selected elements update existing tooltips and lists automatically.

#### Reference scope

See [Reference scope](#/components/references.md) for `data-tp-reference-scope`, nested boundaries and an editable example with repeated identifiers.

For a list covering the pages declared in a multi-page guide, use [tp-global-listof](#/components/global-listof/index.md). It provides page and anchor links without changing local reference scopes or numbering.

#### Index references

Use `tp-index` to define a term and `tp-ref href="!term"` to mark each occurrence. The visible label is the reference content, or the entry title when omitted. `silent` marks a location without visible text or a keyboard stop. Use the same `index="name"` on the definition, reference and list to select a named group. Default group: `default`.

`tp-listof selector="tp-index"` produces an alphabetical hierarchy with occurrence links and see/see also cross-references. The optional `title` names the index. See the [Index examples](#/components/index/index.md) for visible references, silent occurrences and multiple indexes.

### Programming

#### From a programming language

Each program displays the **Basic usage** example for `tp-listof`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/listof/listof.js"></script>
  ```

import
: ```js
  import "/path/to/components/listof/listof.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/listof/listof.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/listof/examples/examples.html" }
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
@tp-dependency tp-biblio
@summary Defines a hidden bibliography entry for reference tooltips and generated lists.
-->
<!--
@tp-dependency tp-glossary
@summary Defines a hidden glossary entry for reference tooltips and generated lists.
-->
<!--
@tp-dependency tp-index
@summary Defines an alphabetical index entry with optional descriptive content and links to its occurrences.
-->
<!--
@tp-dependency tp-note
@summary Defines a hidden HTML note for reference tooltips and generated lists.
-->

- [`<tp-base>`](#/components/base/index.md) : Shared base class for tp-* components.
- [`<tp-biblio>`](#/components/biblio/index.md) : Defines a hidden bibliography entry for reference tooltips and generated lists.
- [`<tp-glossary>`](#/components/glossary/index.md) : Defines a hidden glossary entry for reference tooltips and generated lists.
- [`<tp-index>`](#/components/index/index.md) : Defines an alphabetical index entry with optional descriptive content and links to its occurrences.
- [`<tp-note>`](#/components/note/index.md) : Defines a hidden HTML note for reference tooltips and generated lists.

| Loaded on demand | Role |
| --- | --- |
| [`<tp-asciidoc>`](#/components/asciidoc/index.md) | Semantic AsciiDoc rendering component. |
| [`<tp-restructuredtext>`](#/components/restructuredtext/index.md) | reStructuredText rendering component. |

### External

<!--
@credit tp-utilities https://www.npmjs.com/package/@tp/tp-utilities
@summary Shared parsers, games and rendering utilities.
-->

- [tp-utilities](https://www.npmjs.com/package/@tp/tp-utilities) : Shared parsers, games and rendering utilities.
<!-- tp-docgen:dependencies:end -->
