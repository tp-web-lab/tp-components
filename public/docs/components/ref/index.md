<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="ref" library="components" size="1.25em"></tp-icon> Reference

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-ref>` element displays an inline reference with the corresponding HTML content in a tooltip.

<!-- tp-docgen:introduction:start -->
<div data-tp-reference-scope="">
  <p>A useful detail <tp-ref href="^detail"></tp-ref>.</p>
  <tp-note ref="detail" title="Detail"><p>A note with <strong>formatted content</strong>.</p></tp-note>
</div>
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-ref" src="/docs/components/ref/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::::: tp-tabs
no content
: ```html
  <tp-ref></tp-ref>
  ```

value attribute
: This component does not use a `value` attribute for initial content.

internal HTML
: For an index reference, place the link text directly inside the **`<tp-ref>`** element.

  ```html
  <tp-index ref="matrix" title="Matrix"><p>A rectangular array of numbers.</p></tp-index>
  <p>Learn about <tp-ref href="!matrix"><em>matrices</em></tp-ref>.</p>
  ```

internal script
: This component does not read its initial content from an internal script.

external file
: This component does not load its initial content from an external file.

Javascript API
: ```js
  import "/components/ref/ref.js";
  import "/components/note/note.js";

  const div = document.createElement("div");
  div.setAttribute("data-tp-reference-scope", "");
  const p = document.createElement("p");
  p.append("A useful detail ");
  const component = document.createElement("tp-ref");
  component.setAttribute("href", "^detail");
  p.append(component);
  p.append(".");
  div.append(p);
  const note = document.createElement("tp-note");
  note.setAttribute("ref", "detail");
  note.setAttribute("title", "Detail");
  const p2 = document.createElement("p");
  p2.append("A note with ");
  const strong = document.createElement("strong");
  strong.textContent = "formatted content";
  p2.append(strong);
  p2.append(".");
  note.append(p2);
  div.append(note);
  document.body.append(div);
  ```
:::::

### Initial configuration

- To link to a reference entry, set `href` to its prefixed identifier.
- To select the index to use, set `index` to its name.
- To override the reference label, set `label` to the text to display.
- To mark an occurrence without visible content or a keyboard stop, add the boolean `silent` attribute.
- To use a specific API manifest for component help, set `data-tp-help-src` to the manifest URL.
- To resolve relative help links against a source document, set `data-tp-markdown-source` to the document URL.
- To control the text direction, set `dir` to `ltr`, `rtl` or `auto`.
- To identify the language of the component content, set `lang` to a language tag such as `fr`.

### Keyboard shortcuts

<kbd>Mod</kbd> means <kbd>Ctrl</kbd> on Windows and Linux, or <kbd>Cmd</kbd> on macOS.

- To show the focused reference tooltip, press <kbd>Enter</kbd>/<kbd>Space</kbd>.
- To close the tooltip, press <kbd>Escape</kbd>.
- To scroll a long reference preview, press <kbd>ArrowUp</kbd>/<kbd>ArrowDown</kbd>/<kbd>PageUp</kbd>/<kbd>PageDown</kbd> inside the preview.

### Authoring

The `href` begins with `^` for a note, `@` for a bibliography entry, `%` for a glossary entry, `!` for an index entry, or `=` for an equation, followed by the exact `ref` identifier. Identifiers may contain punctuation and are not interpreted as CSS selectors. Ordinary URLs are not supported.

Reference labels are generated from their kind: `^identifier` displays a superscript `[n]`, `@bib` displays `[bib]`, and `%entry` displays `entry` with a dotted underline. Authored child text does not override this format. Each distinct note receives a number at its first citation in the current document scope; later citations of the same note reuse it. Adding, moving, changing or removing citations updates both the numbers and the note lists. Missing entries display a disabled reference until a matching definition becomes available. Definitions can be placed before or after references. Their content is shown on hover, focus or activation, and Escape dismisses the tooltip. Keep interactive controls in a generated list rather than in a tooltip.

References and lists use the nearest `data-tp-reference-scope`, rendered markup document, `article` or `main`, falling back to the page body. Nested document scopes are independent. Identifiers should be unique within each reference kind and scope; the first matching definition is used for duplicates. Changes to definitions, labels and selected elements update existing tooltips and lists automatically.

#### Reference scope

See [Reference scope](#/components/references.md) for `data-tp-reference-scope`, nested boundaries and an editable example with repeated identifiers.

#### Navigation and browser history

Opening a reference tooltip does not navigate or add a browser history entry. Tooltips are non-interactive previews. Links from an index generated by `tp-listof` or `tp-global-listof` can navigate to a reference occurrence, including a silent occurrence. Browser Back and Forward restore the previous reading position; embedded multi-page guides keep their parent document’s address unchanged.

#### Index references

Use `tp-index` to define a term and `tp-ref href="!term"` to mark each occurrence. The visible label is the reference content, or the entry title when omitted. `silent` marks a location without visible text or a keyboard stop. Use the same `index="name"` on the definition, reference and list to select a named group. Default group: `default`.

`tp-listof selector="tp-index"` produces an alphabetical hierarchy with occurrence links and see/see also cross-references. The optional `title` names the index. See the [Index examples](#/components/index/index.md) for visible references, silent occurrences and multiple indexes.

#### Bibliography labels and previews

The optional `label` attribute overrides the displayed reference text. Bibliographic references otherwise use their target `tp-biblio` label when present. Native LaTeX citations use numeric labels while keeping the original citation key in `href`.

#### Equation previews

Use `href="=energy"` to reference `<tp-equanum ref="energy" number="2.1">`. The default text is `(2.1)`; `label` may override it. Hover or focus the reference to preview its equation. LaTeX equation references use the same behavior while preserving their original numbers. For align, alignat, flalign, gather and eqnarray, the preview includes only the referenced row and its number.

#### Reading long references

Move the pointer from a citation into its tooltip to follow links or scroll a long note or bibliography entry. Previews fit within the viewport and scroll when needed. They remain open while the pointer or keyboard focus is in the citation or preview. Use <kbd>Tab</kbd> to focus the preview or its links, and <kbd>Escape</kbd> to close it.

### Programming

#### From a programming language

Each program displays the **Basic usage** example for `tp-ref`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/ref/ref.js"></script>
  ```

import
: ```js
  import "/path/to/components/ref/ref.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/ref/ref.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/ref/examples/examples.html" }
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
@tp-dependency tp-button
@summary Button component that supports native button and link rendering.
-->
<!--
@tp-dependency tp-equanum
@summary Associates an equation with its number and reference previews.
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
<!--
@tp-dependency tp-tooltip
@summary Tooltip component.
-->

- [`<tp-base>`](#/components/base/index.md) : Shared base class for tp-* components.
- [`<tp-biblio>`](#/components/biblio/index.md) : Defines a hidden bibliography entry for reference tooltips and generated lists.
- [`<tp-button>`](#/components/button/index.md) : Button component that supports native button and link rendering.
- [`<tp-equanum>`](#/components/equanum/index.md) : Associates an equation with its number and reference previews.
- [`<tp-glossary>`](#/components/glossary/index.md) : Defines a hidden glossary entry for reference tooltips and generated lists.
- [`<tp-index>`](#/components/index/index.md) : Defines an alphabetical index entry with optional descriptive content and links to its occurrences.
- [`<tp-note>`](#/components/note/index.md) : Defines a hidden HTML note for reference tooltips and generated lists.
- [`<tp-tooltip>`](#/components/tooltip/index.md) : Tooltip component.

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
