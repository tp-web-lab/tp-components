<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="latex" library="components" size="1.25em"></tp-icon> LaTeX

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-latex>` element renders LaTeX documents, mathematical formulas and TikZ drawings.

<!-- tp-docgen:introduction:start -->
``` raw html
<tp-latex><script type="tp/latex">\section{A first document}
The area of a circle is $A=\pi r^2$.</script></tp-latex>
```
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-latex" src="/docs/components/latex/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::: tp-tabs
no content
: ```html
  <tp-latex></tp-latex>
  ```

value attribute
: Set `value` with a source string. An empty value clears the output.

internal HTML
: Direct child text is read as source. Use an internal script to preserve literal markup.

internal script
: Use a `script` with `type="tp/latex"` to preserve backslashes and literal source.

  The component also accepts `tp/latex` and `tp/tp-latex`.

external file
: Set `src` to a `.tex` file. A nonempty `src` takes precedence over the other inputs.

Javascript API
: ```js
  import "/components/latex/latex.js";

  const component = document.createElement("tp-latex");
  const script = document.createElement("script");
  script.setAttribute("type", "tp/latex");
  script.textContent = "\\section{A first document}\nThe area of a circle is $A=\\pi r^2$.";
  component.append(script);
  document.body.append(component);
  ```
:::

### Initial configuration

- To load a LaTeX document, set `src` to its URL.
- To supply LaTeX source inline, set `value` to its text.
- To use a specific API manifest for component help, set `data-tp-help-src` to the manifest URL.
- To resolve relative help links against a source document, set `data-tp-markdown-source` to the document URL.
- To control the text direction, set `dir` to `ltr`, `rtl` or `auto`.
- To identify the language of the component content, set `lang` to a language tag such as `fr`.

### Keyboard shortcuts

This component has no dedicated keyboard shortcuts.

### Authoring

#### Configuration

Provide a literal source in a `script[type="tp/latex"]`, set `value`, or load a file with `src`. Source precedence is `src`, then `value`, then inline content. An empty `value` clears the output. Relative file URLs resolve against the containing document. Source changes replace the previous result; stale requests are discarded.

Use the supported LaTeX.js subset, generic \wc… commands and \rawhtml for authored HTML. Formulas use MathJax. This is an HTML renderer, not a full TeX distribution; arbitrary packages, BibTeX and PDF pagination are not supported. The rendered event signals document conversion; nested components can finish later.

#### Web components and HTML elements

The commands in this section are extensions provided by `tp-latex`; they are not standard LaTeX commands. Their bodies remain LaTeX, so they can contain formatting, lists, formulas and nested components.

Use `\webcomponent[attributes]{tag-name}{LaTeX content}` for a block element, or its shorter `\wc…` alias:

| Command | Generated element |
| --- | --- |
| `\wcTpCallout` | `tp-callout` |
| `\wcTpCodeEditor` | `tp-code-editor` |
| `\wcArticle` | `article` |
| `\wcInput` | `input` |

```latex
\wcTpCallout[variant=info,heading=Information]{
  The workshop starts at \textbf{9:00}.
}
```

Attributes go in optional square brackets, with comma-separated `name=value` pairs or bare boolean names, such as `[id=notice,hidden]`. They use LaTeX.js key/value syntax, not HTML attribute syntax; do not assume that arbitrary quoted or brace-grouped values behave like HTML attributes.

Alias names contain letters only. After `wc`, each capital letter begins a new tag-name segment: use `\wcTpHtmlViewer` for `tp-html-viewer`, not `\wcTpHTMLViewer`. For names that cannot use this convention, use the full form, such as `\webcomponent{h1}{Title}`. The aliases also work for third-party custom elements.

These commands create elements; they do not import their JavaScript definitions. Load the required components with the TP autoloader or explicit component imports. `tp-latex` itself loads its mathematical and TikZ renderers.

#### Inline components

Add `*` immediately after the command name to keep an element in the current paragraph. Both `\webcomponent*` and `\wc…*` accept this form.

```latex
Choose \wcTpIcon*[name=check]{} to confirm.
Your name: \wcInput*[type=text,aria-label=Name]{}.
```

Inline bodies accept inline LaTeX, not sections or multiple paragraphs. Standard block elements cannot use the starred form; a custom component must also support inline layout. Elements without children, such as `input`, `img` and `br`, still require an empty `{}` body.

#### Counter numbering

Use `\renewcommand{\thesubsection}{\Alph{subsection}}` to number subsections A, B, C. The adapter supports counter presentation with `Alph`, `alph`, `Roman`, `roman` and `arabic`, in the preamble or document body. Native labels and references use the same presentation; group scope and counter resets are preserved. Starred headings remain unnumbered. This supports counter-format declarations, not arbitrary macro redefinitions.

For answers nested under an unnumbered problem heading:

```latex
\renewcommand{\thesubsubsection}{\Alph{subsubsection}}
\subsection*{Problem 1}
\setcounter{subsubsection}{0}
\subsubsection{First answer}
\subsubsection{Second answer}
```

#### TP references

TP reference prefixes are accepted directly in the `href` attribute of component commands:

```latex
\wcTpRef*[href=^note-1]{}
\wcTpRef*[href=%term]{}
\wcTpRef*[href=@MS19]{}
```

These refer to a note, a glossary entry and a bibliography entry respectively. The same syntax works with `\webcomponent`. Outside these `href` values, `%` still starts a LaTeX comment and `^` retains its mathematical meaning.

#### Literal HTML

Prefer standard LaTeX and `\wc…` commands. Extend the adapter when a useful syntax is missing; reserve `\rawhtml` for content that genuinely requires literal HTML. For example, use `\wcSpan*[class=highlight]{highlighted word}` for an inline span and `\lbrack` / `\rbrack` for literal square brackets.

`\rawhtml{...}` inserts a block of HTML without LaTeX interpretation. `\rawhtml*{...}` inserts HTML in the current paragraph. Characters such as `%`, `$`, `&`, `_`, `#` and backslashes are preserved.

With braces, the body must have balanced braces. For content with unbalanced braces, choose a punctuation delimiter absent from the body:

```latex
\rawhtml|<span>{unfinished</span>|
```

The first `|` opens the literal body and the next `|` closes it. The delimiter is not part of the generated content. This resembles `\verb` syntax, but inserts HTML rather than displaying code. Raw HTML and component attributes are intended for authored, trusted content; they are not sanitized by this conversion.

#### Literal scripts and delimiters

`\wcScript[attributes]{source}` creates a `script` element and preserves its body literally. Unlike an ordinary `\wc…` body, it is not interpreted as LaTeX or parsed as HTML. This is useful for JavaScript and for source passed to viewers or playgrounds.

```latex
\wcTpLatexViewer{
  \wcScript[type=tp/latex]{\section{Hello}A formula $x^2$.}
}
```

Use balanced braces, or surround the complete source with the same punctuation character, as in the Javascript API examples:

```latex
\wcScript[type=module]|
import "/components/callout/callout.js";

const notice = document.createElement("tp-callout");
notice.setAttribute("variant", "info");
notice.textContent = "The workshop starts at 9:00.";
document.body.append(notice);
|
```

Here the two `|` characters delimit the script; they are neither JavaScript operators nor output characters. The first subsequent occurrence closes the body, so the delimiter must not appear anywhere inside it, including strings and comments. If the JavaScript uses `|` or `||`, choose another delimiter absent from the source, for example `\wcScript[type=module]!...!`, or use balanced braces.

The `type` attribute determines the script's purpose: `tp/latex` stores LaTeX source, while `module` declares JavaScript. Literal preservation does not itself guarantee execution: the receiving viewer controls execution. In [`tp-latex-viewer`](#/components/latex-viewer/index.md), enable `allow-script` for executable examples.

#### HTML layout and mathematical formulas

Generated headings, paragraphs and standard lists inherit the shared TP styles. Native `itemize`, `enumerate` and `description` lists are converted to semantic HTML throughout the document, including component bodies. Explicit item labels and authored raw HTML are preserved. The same conversion is used by LaTeX viewers, playgrounds and notebook cells.

Formulas written as `$...$`, `\(...\)` and `\[...\]` become `tp-math` elements rendered asynchronously with MathJax. Use `\[...\]` for display mathematics. This differs from a TeX engine producing a paginated PDF; supported mathematical commands depend on MathJax, while the surrounding document uses LaTeX.js.

```latex
\[
  \begin{aligned}
    A &= \pi r^2 \\
    C &= 2\pi r
  \end{aligned}
\]
```

The document-level `equation` environment is not supported by the current document parser. Use display math as above; accepting a package declaration does not add every environment from that package.

#### Images and links

Use `\includegraphics` for browser-readable images and `\href` for links:

```latex
\usepackage{graphicx}
\usepackage{hyperref}

\includegraphics[width=240px,alt=Landscape]{landscape.jpg}

\href{chapter.tex}{Read the next chapter}
```

The adapted `\includegraphics` creates an HTML `img`. Its supported options are `width` and `height` as CSS lengths, `alt` as alternative text, and `keepaspectratio` to contain the image within its dimensions. TeX dimension expressions such as `0.5\textwidth`, cropping and rotation are not implemented by this adapter. Use formats supported by the browser rather than EPS or TeX image conversion workflows.

`\href` creates an HTML link. In a LaTeX multi-pages component, document links can navigate between pages of the guide; `tp-latex` alone does not add that navigation shell.

#### TikZ drawings

A `tikzpicture` environment becomes a `tp-tikz` component, which compiles the drawing to SVG in the browser. Declare `\usepackage{tikz}` as usual; `\usetikzlibrary{...}` declarations are passed to the drawings, with availability depending on the bundled TikZJax environment.

```latex
\usepackage{tikz}

\begin{tikzpicture}
  \draw[blue,thick] (0,0) circle (1);
\end{tikzpicture}
```

Local `\def`, `\newcommand`, `\renewcommand` and `\providecommand` definitions immediately before a drawing are transferred with it. Definitions scattered elsewhere in the preamble are not automatically collected. Place drawing-specific definitions immediately before or inside `tikzpicture`. The short `\tikz` command and `tikzcd` environments are not extracted by this adapter. See [`tp-tikz`](#/components/tikz/index.md) for drawing-specific behavior.

#### Text encoding and package compatibility

Write accented characters directly in UTF-8, for example `Café` or `français`; `\usepackage[utf8]{inputenc}` is not needed to decode browser text. This does not make every Unicode character available in the fonts used by mathematical or TikZ renderers.

Package support comes from LaTeX.js and the specific adaptations described here. A `\usepackage` declaration does not install or load an arbitrary TeX package. Likewise, a document class does not reproduce a full TeX layout engine: use the dedicated [`tp-latex-multi-slides`](#/components/latex-multi-slides/index.md), [`tp-latex-multi-pages`](#/components/latex-multi-pages/index.md) and [`tp-latex-single-page`](#/components/latex-single-page/index.md) components for Web presentations and document navigation, rather than expecting Beamer or PDF pagination.

#### AMS package declarations

`\usepackage{amsmath}`, `\usepackage{amssymb}` and the combined `\usepackage{amsmath,amssymb}` are accepted without attempting to load these packages in LaTeX.js. Mathematical expressions are handled by MathJax. Package options are not forwarded to MathJax. This compatibility does not add document-level AMS environments: use, for example, `aligned` inside `\[...\]`.

#### French and English (Babel)

Use `\usepackage[english,french]{babel}` to declare both languages, with French as the main language. The last listed language is the default; `main=english` or `main=french` overrides that choice. `french`, `francais` and `frenchb` refer to French; `english` refers to English.

- `\selectlanguage{english}` changes the active language within the current TeX group.
- `\foreignlanguage{english}{...}` marks an inline passage and restores the previous language afterwards.
- `\begin{otherlanguage}{english}...\end{otherlanguage}` does the same for a block, including nested blocks.
- `\today` and standard captions such as `\contentsname`, `\abstractname`, `\figurename`, `\tablename` and `\chaptername` use the active language.

Generated content carries HTML `lang` metadata. Unsupported languages, options and undeclared language switches produce an error. This is a partial Babel implementation: French punctuation spacing, active-character shortcuts, Babel font configuration and automatic language-specific hyphenation are not implemented. The default remains unhyphenated text. Code, raw HTML and mathematical source are preserved.

```latex
\documentclass{article}
\usepackage[english,french]{babel}
\begin{document}
\begin{abstract}
Un document en français avec un passage en anglais.
\end{abstract}
\today

\foreignlanguage{english}{English date: \today.}

\begin{otherlanguage}{english}
\section*{English passage}
This passage is marked as English in the generated HTML.
\end{otherlanguage}

Retour au français : \today.
\end{document}
```

#### Fragments with a preamble

A fragment can start with package declarations, such as `\usepackage{hyperref}`, followed directly by its content. When needed, `tp-latex` supplies the default `article` class and encloses the content in a document environment. Complete documents are preserved. An explicitly opened document environment must still be closed by the author.

```latex
\usepackage{hyperref}

\section*{Getting started}
\href{cover.tex}{Back to the introduction}
```

#### Included documents in another markup language

The component resolves simple standalone inclusion directives before parsing. It detects the included file's language from its extension and converts its content to the containing language. This also works without a viewer or converter.

```latex
\input{shared/fragment.adoc}
```

Relative paths are resolved against the document loaded with `src`, or the component's source context for inline content. Nested inclusions resolve against their own files. Missing files, cycles and nesting beyond 20 levels display an error. Complete-file inclusions are supported; language-specific filtering and literal-code options retain their existing behavior. This conversion is provided by the TP component, not by the underlying standalone parser.

See the [programmatic conversion API](../markup-converter/index.md#javascript-api) for `convert(code, from, to)` and `convertFile(filename, from, to)`.

#### Bibliography labels and previews

Native `thebibliography` entries are rendered as `tp-biblio` definitions, citations as `tp-ref` previews, and the bibliography as a `tp-listof`. Hover or focus a citation to inspect the entry. Numeric and custom labels, multiple citations and optional citation notes are preserved. Citations in rich theorem headings remain in the heading.

#### Basic tables

Use `\begin{tabular}{|l|r|} ... \end{tabular}` for a table with left-, center- or right-aligned columns (`l`, `c`, `r`). Separate cells with `&`, rows with `\\`, and add `\hline` between rows for horizontal rules. Vertical rules use `|` in the column specification. Cells retain LaTeX formatting and inline mathematics. Advanced column specifications, spanning cells and nested tables are not supported.

Wrap a captioned table in `\begin{table} ... \end{table}` and place `\caption{...}` after the `tabular`. The caption is centered below the table and accepts LaTeX formatting. `\centering` and placement hints such as `[ht]` are accepted; the web rendering remains in document order. Captions are not automatically numbered.

```latex
\begin{table}
\centering
\begin{tabular}{|l|r|}
\hline
Item & Quantity \\
\hline
Books & 12 \\
\hline
\end{tabular}
\caption{Workshop supplies}
\end{table}
```

#### Tabularray tables

`\usepackage{tabularray}` enables the `tblr` subset used by TP Table Editor. It is adapted to HTML, not the full LaTeX3 package. Supported features are:

- `colspec={Q[l] Q[c] Q[r]}` (also `l`, `c`, `r`), with `t`, `m`, `b` vertical alignment in `Q[...]`;
- `cells={...}`, `cell{row}{column}={...}` and `\SetCell{...}` with `halign=l|c|r` and `valign=t|m|b`;
- `\SetCell[r=2,c=2]{...}` for rectangular merges, with empty placeholders for covered cells;
- `hlines`, `vlines` and `row{1}={font=\bfseries}` for grid rules and a semantic heading row;
- grouped multiline cells, LaTeX formatting, delimited mathematics, and a surrounding `table` with `\caption`.

Indexes start at 1. Unsupported options, invalid spans and nonempty covered cells produce an error. Width specifications, arbitrary row/column selectors, colors, custom rules, nested tables, `longtblr` and pagination are not implemented.

```latex
\usepackage{tabularray}
\begin{table}
\centering
\begin{tblr}{colspec={Q[l] Q[r]}, hlines, vlines, row{1}={font=\bfseries}}
Session & Duration \\
{Practice\\Guided exercises} & \SetCell{halign=r,valign=b} 40 \\
\end{tblr}
\caption{Workshop schedule}
\end{table}
```

### Programming

#### From a programming language

Each program displays the **Basic usage** example for `tp-latex`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/latex/latex.js"></script>
  ```

import
: ```js
  import "/path/to/components/latex/latex.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/latex/latex.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/latex/examples/examples.html" }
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
@tp-dependency tp-code-editor
@summary CodeMirror-based code editor component.
-->
<!--
@tp-dependency tp-listof
@summary Builds a list of reference entries or links to labelled document elements.
-->
<!--
@tp-dependency tp-math
@summary Displays mathematical expressions as inline formulas or separate equations.
-->
<!--
@tp-dependency tp-ref
@summary Displays an inline reference with the corresponding HTML content in a tooltip.
-->
<!--
@tp-dependency tp-theorem
@summary Theorems, definitions, examples, remarks and proofs.
-->
<!--
@tp-dependency tp-tikz
@summary Compiles TikZ drawings into SVG with Unicode text, colors and directional fading.
-->

- [`<tp-base>`](#/components/base/index.md) : Shared base class for tp-* components.
- [`<tp-biblio>`](#/components/biblio/index.md) : Defines a hidden bibliography entry for reference tooltips and generated lists.
- [`<tp-code-editor>`](#/components/code-editor/index.md) : CodeMirror-based code editor component.
- [`<tp-listof>`](#/components/listof/index.md) : Builds a list of reference entries or links to labelled document elements.
- [`<tp-math>`](#/components/math/index.md) : Displays mathematical expressions as inline formulas or separate equations.
- [`<tp-ref>`](#/components/ref/index.md) : Displays an inline reference with the corresponding HTML content in a tooltip.
- [`<tp-theorem>`](#/components/theorem/index.md) : Theorems, definitions, examples, remarks and proofs.
- [`<tp-tikz>`](#/components/tikz/index.md) : Compiles TikZ drawings into SVG with Unicode text, colors and directional fading.

| Loaded on demand | Role |
| --- | --- |
| [`<tp-asciidoc>`](#/components/asciidoc/index.md) | Semantic AsciiDoc rendering component. |
| [`<tp-restructuredtext>`](#/components/restructuredtext/index.md) | reStructuredText rendering component. |

#### See also

- [`<tp-tikz>`](#/components/tikz/index.md) : Render a standalone TikZ drawing.

### External

<!--
@credit highlight.js https://highlightjs.org/
@summary Source-code syntax highlighting.
-->
<!--
@credit tp-latex https://www.npmjs.com/package/@tp/tp-latex
@summary LaTeX.js conversion and patched TikZJax assets.
-->
<!--
@credit tp-utilities https://www.npmjs.com/package/@tp/tp-utilities
@summary Shared parsers, games and rendering utilities.
-->

- [highlight.js](https://highlightjs.org/) : Source-code syntax highlighting.
- [tp-latex](https://www.npmjs.com/package/@tp/tp-latex) : LaTeX.js conversion and patched TikZJax assets.
- [tp-utilities](https://www.npmjs.com/package/@tp/tp-utilities) : Shared parsers, games and rendering utilities.
<!-- tp-docgen:dependencies:end -->
