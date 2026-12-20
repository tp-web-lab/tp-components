<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="bibtex" library="components" size="1.25em"></tp-icon> BibTeX

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-bibtex>` element converts BibTeX or CSL-JSON entries into tp-biblio or standard LaTeX bibliography source code.

<!-- tp-docgen:introduction:start -->
<tp-bibtex src="/docs/components/bibtex/examples/books.bib"></tp-bibtex>
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-bibtex" src="/docs/components/bibtex/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::::: tp-tabs
no content
: ```html
  <tp-bibtex></tp-bibtex>
  ```

value attribute
: This component does not use a `value` attribute for initial content.

internal HTML
: Use an internal script for inline source. The next tab shows the accepted script type.

internal script
: ```html
  <tp-bibtex>
    <script type="tp/bibtex">
      @book{ada, title={Notes}, author={Lovelace, Ada}, year={1843}}
    </script>
  </tp-bibtex>
  ```

  The component also accepts `tp/bibtex` and `tp/tp-bibtex`.

external file
: ```html
  <tp-bibtex src="/docs/components/bibtex/examples/books.bib"></tp-bibtex>
  ```

Javascript API
: ```js
  import "/components/bibtex/bibtex.js";

  const component = document.createElement("tp-bibtex");
  component.setAttribute("src", "/docs/components/bibtex/examples/books.bib");
  document.body.append(component);
  ```
:::::

### Initial configuration

- To choose the bibliography input format, set `in` to `bibtex` or `clsjson`.
- To choose the bibliography output format, set `out` to `tp-biblio` or `latex`.
- To load a bibliography, set `src` to its URL.
- To use a specific API manifest for component help, set `data-tp-help-src` to the manifest URL.
- To resolve relative help links against a source document, set `data-tp-markdown-source` to the document URL.
- To control the text direction, set `dir` to `ltr`, `rtl` or `auto`.
- To identify the language of the component content, set `lang` to a language tag such as `fr`.

### Keyboard shortcuts

This component has no dedicated keyboard shortcuts.

### Authoring

#### Input and output

Set `in="bibtex"` (default) or `in="clsjson"` for CSL-JSON records. Set `out="tp-biblio"` (default) or `out="latex"`. The component displays generated source in a readonly tp-code-editor; it does not insert bibliography entries into the document. All elements use Light DOM.

A nonempty `src` takes priority over an inline script. Relative URLs resolve against the containing document. BibTeX scripts use `type="tp/bibtex"` or `application/x-bibtex`; CSL-JSON scripts use `type="tp/clsjson"`, `application/vnd.citationstyles.csl+json` or `application/json`. The `in` attribute selects the parser; the filename does not override it. Updating src, in, out or the script updates the result.

#### Retrieve the generated string

`getCode()` returns the latest generated source according to `out`, interpreted from the input according to `in`. Await `refresh()` when loading a remote source:

```javascript
import "/components/bibtex/bibtex.js";

const bibliography = document.createElement("tp-bibtex");
bibliography.in = "clsjson";
bibliography.out = "latex";
bibliography.src = "/docs/components/bibtex/examples/books.json";
document.body.append(bibliography);
await bibliography.refresh();
const code = bibliography.getCode();
console.log(code);
```

Listen for `tp-bibtex-load` to read `event.detail.code`, or `tp-bibtex-error` for the error message. Loading or errors clear stale output; getCode then returns an empty string. refresh reports failures through the error event and the visible message. An empty bibliography also produces an empty string.

#### Render the LaTeX output

The generated bibliography can be passed directly to tp-latex. This example uses the output of the BibTeX books example, with a citation added before it:

<tp-latex-viewer lite src="/docs/components/bibtex/examples/bibliography.tex"></tp-latex-viewer>

The bibliography title and labelled entries use semantic HTML and shared TP styles. The print-width argument (99) does not impose a web width. The bibliography is visible; unlike tp-biblio definitions, it does not require tp-listof.

#### Conversion rules and limits

Entries keep source order and citation keys. The default output contains one tp-biblio per entry, with ref, title and a paragraph. LaTeX output uses thebibliography, bibitem and emph, without a document wrapper or extra packages. The same output renders directly in tp-latex, including citation links. Paste the generated definitions into the destination document; tp-ref references use `@key` and LaTeX citations use `\cite{key}`.

BibTeX supports braced and quoted values, nested braces, numeric values, string macros declared before use, concatenation with #, month macros, comments and crossref inheritance. Duplicate keys/fields, missing macros, missing parents and cyclic crossrefs produce errors. Preambles are parsed but never executed. Common TeX text commands and accents become text in tp-biblio; other commands remain visible as text. Original TeX field commands are retained in LaTeX output.

CSL-JSON accepts an array of records or a single record with a unique id. Supported fields are author/editor names (including literal organization names), title, container-title, edition, volume, issue, page, publisher, publisher-place, issued, DOI, URL, ISBN, ISSN and note. Other CSL fields are not included. Fields are plain text, escaped for the target; embedded formatting is not interpreted.

This is a simple fixed-order bibliography, not a citation-style processor: no BST/CSL style files, locale-specific author formatting, bibliography sorting or automatic citation numbering are applied. The entry type does not select a different citation template.

### Programming

#### From a programming language

Each program displays the **Basic usage** example for `tp-bibtex`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/bibtex/bibtex.js"></script>
  ```

import
: ```js
  import "/path/to/components/bibtex/bibtex.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/bibtex/bibtex.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/bibtex/examples/examples.html" }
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

- [`<tp-base>`](#/components/base/index.md) : Shared base class for tp-* components.
- [`<tp-code-editor>`](#/components/code-editor/index.md) : CodeMirror-based code editor component.

### External

<!--
@credit tp-latex https://www.npmjs.com/package/@tp/tp-latex
@summary LaTeX.js conversion and patched TikZJax assets.
-->
<!--
@credit tp-utilities https://www.npmjs.com/package/@tp/tp-utilities
@summary Shared parsers, games and rendering utilities.
-->

- [tp-latex](https://www.npmjs.com/package/@tp/tp-latex) : LaTeX.js conversion and patched TikZJax assets.
- [tp-utilities](https://www.npmjs.com/package/@tp/tp-utilities) : Shared parsers, games and rendering utilities.
<!-- tp-docgen:dependencies:end -->
