<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="latex" library="components" size="1.25em"></tp-icon> LaTeX

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-latex>` element renders LaTeX documents, Beamer presentations, mathematical formulas and TikZ drawings.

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

- To center Beamer content vertically between the frame title and navigation, add the boolean `centered` attribute.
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

#### Beamer presentations

For a standalone slide player, use [tp-beamer](#/components/beamer/index.md). To edit the source while presenting, try [tp-beamer-viewer](#/components/beamer-viewer/index.md). Both accept a sequence of frames or a complete Beamer document.

With `\documentclass{beamer}`, each frame is a slide. Use the right arrow to work through four steps on the first slide. Use the middle dot to try a new question and the last dot to check your answer. Speaker notes stay hidden.

Content starts below the title by default. The second slide uses `\begin{frame}[c]` to center its question vertically. Use `<tp-latex centered>` for the entire presentation or `\begin{beamerviewer}[centered]` for an editable presentation. Use `[t]` on a frame to place its content back at the top.

Use `\documentclass[aspectratio=43]{beamer}` for 4:3 slides. The default is 16:9. The whole slide scales to fit, including text, titles and TikZ drawings, so line breaks stay the same in fullscreen. Set `--tp-beamer-font-size` to change the 24 px base size without resizing the editor or navigation controls.

```html
<tp-latex centered style="--tp-beamer-font-size: 28px" src="presentation.tex"></tp-latex>
```

``` raw html
<tp-latex><script type="tp/latex">\documentclass{beamer}
\usepackage{tikz}
\begin{document}
\begin{frame}{A quick question}
  \begin{columns}
    \begin{column}{0.45\textwidth}
      \begin{tikzpicture}
        \draw[->] (-2.3,0) -- (2.3,0) node[right] {$t$};
        \draw[->] (0,-0.3) -- (0,3.6) node[above] {$s$};
        \draw[brand!50,dashed] (1,0) -- (1,1) -- (0,1);
        \draw[brand,thick,domain=-1.8:1.8,samples=60] plot (\x,{\x*\x});
        \draw[danger,thick] (0,-1) -- (2,3);
        \fill[success] (1,1) circle (2pt) node[right,text=tpforeground] {$(1,1)$};
      \end{tikzpicture}
    \end{column}
    \begin{column}{0.55\textwidth}
      \begin{enumerate}
        \item What is the derivative of $t^2$?
        \pause
        \item Recall the power rule $\frac{d}{dt}t^n=nt^{n-1}$.
        \pause
        \item Substitute $n=2$ to get $2t^{2-1}$.
        \pause
        \item The derivative is $2t$.
      \end{enumerate}
    \end{column}
  \end{columns}
\end{frame}
\begin{frame}[c]{Try it yourself}
  What is the derivative of $t^3$?
\end{frame}
\begin{frame}{Check your answer}
  The power rule gives $3t^2$.
  \pause
  At $t=2$, the slope is $3\times 2^2=12$.
\end{frame}
\end{document}</script></tp-latex>
```

Wrap a document or a sequence of frames in `beamerviewer` to edit the source. Change a frame title and choose **Run** (Ctrl or Cmd + Enter). **Reset** restores the selected example.

Choose **Motion** and follow the four steps from position to velocity. The tangent shows the slope at t = 1. The dashed guides use `brand!50`, an equal mix of the brand color and white. In **Controllers**, enable **Color** and **Theme**. Change the palette to recolor the curve, then switch to dark mode to see the axes and labels adapt. The right arrow reveals one item at a time. After step four, it opens the next frame. Each dot on the slider marks one frame. Select a dot to jump to that frame. The slider stays in place during each reveal. Choose **Outline** to see the counter advance through `1/3`, `2.1/3`, `2.2/3`, `3.1/3` and `3.2/3`. The number after the dot is the step within the current frame.

Choose **Observe, experiment, explain** to explore the effect of adding 1 to a quadratic function. Advance to step 3.2 to compare the two parabolas on the same axes. Predict where the vertex moves before revealing the explanation at step 3.3.

``` raw html
<tp-latex><script type="tp/latex">\begin{beamerviewer}[layout=both]
% !tp-example Motion
\begin{frame}{From position to velocity}
  \begin{columns}
    \begin{column}{0.45\textwidth}
      \begin{tikzpicture}
        \draw[->] (-2.3,0) -- (2.3,0) node[right] {$t$};
        \draw[->] (0,-0.3) -- (0,3.6) node[above] {$s$};
        \draw[brand!50,dashed] (1,0) -- (1,1) -- (0,1);
        \draw[brand,thick,domain=-1.8:1.8,samples=60] plot (\x,{\x*\x});
        \draw[danger,thick] (0,-1) -- (2,3);
        \fill[success] (1,1) circle (2pt) node[right,text=tpforeground] {$(1,1)$};
      \end{tikzpicture}
    \end{column}
    \begin{column}{0.55\textwidth}
      \begin{itemize}
        \item The position is $s(t)=t^2$.
        \pause
        \item The velocity is $v(t)=2t$.
        \pause
        \item At $t=1$, the velocity is $v(1)=2$.
        \pause
        \item At $t=2$, the velocity doubles to $v(2)=4$.
      \end{itemize}
    \end{column}
  \end{columns}
\end{frame}
\begin{frame}{A prediction}
  \only<1>{What is the velocity at time three?}
  \only<2>{The velocity is $v(3)=6$.}
\end{frame}
\begin{frame}{Try it}
  What is the velocity at time five?
  \pause
  \begin{exampleblock}{Answer}
    $v(5)=10$
  \end{exampleblock}
\end{frame}
% !tp-example Outline
\begin{frame}{Choose a topic}
  \tableofcontents
\end{frame}
\section{Position}
\begin{frame}{Position}
  Where is the point at time three?
  \pause
  Its position is $s(3)=9$.
\end{frame}
\section{Velocity}
\begin{frame}{Velocity}
  How fast is the point moving at time three?
  \pause
  Its velocity is $v(3)=6$.
\end{frame}
% !tp-example Observe, experiment, explain
\begin{frame}{Observe}
  Look.
  \pause
  \begin{tikzpicture}
    \draw[->] (-2.4,0) -- (2.4,0) node[right] {$x$};
    \draw[->] (0,-0.4) -- (0,3.8) node[above] {$y$};
    \draw (0.08,1) -- (-0.08,1) node[left] {$1$};
    \draw[brand,very thick,domain=-1.5:1.5,samples=60] plot (\x,{\x*\x});
    \fill[brand] (0,0) circle (2.5pt);
    \node at (0,-0.8) {$y=x^2$};
  \end{tikzpicture}
\end{frame}

\begin{frame}{Experiment}
  Change one variable.
  \pause
  \begin{tikzpicture}
    \draw[->] (-2.4,0) -- (2.4,0) node[right] {$x$};
    \draw[->] (0,-0.4) -- (0,3.8) node[above] {$y$};
    \draw (0.08,1) -- (-0.08,1) node[left] {$1$};
    \draw[danger,very thick,domain=-1.5:1.5,samples=60] plot (\x,{\x*\x+1});
    \fill[danger] (0,1) circle (2.5pt);
    \node at (0,-0.8) {$y=x^2+1$};
  \end{tikzpicture}
  \pause
  What changed?
\end{frame}

\begin{frame}{Explain}
  Compare the results.
  \pause
  \begin{columns}
    \begin{column}{0.333\textwidth}
      \begin{tikzpicture}
        \draw[->] (-2.4,0) -- (2.4,0) node[right] {$x$};
        \draw[->] (0,-0.4) -- (0,3.8) node[above] {$y$};
        \draw (0.08,1) -- (-0.08,1) node[left] {$1$};
        \draw[brand,very thick,domain=-1.5:1.5,samples=60] plot (\x,{\x*\x});
        \fill[brand] (0,0) circle (2.5pt);
        \node at (0,-0.8) {$y=x^2$};
      \end{tikzpicture}
    \end{column}
    \begin{column}{0.333\textwidth}
      \begin{tikzpicture}
        \draw[->] (-2.4,0) -- (2.4,0) node[right] {$x$};
        \draw[->] (0,-0.4) -- (0,3.8) node[above] {$y$};
        \draw (0.08,1) -- (-0.08,1) node[left] {$1$};
        \draw[brand,very thick,domain=-1.5:1.5,samples=60] plot (\x,{\x*\x});
        \fill[brand] (0,0) circle (2.5pt);
        \draw[danger,very thick,domain=-1.5:1.5,samples=60] plot (\x,{\x*\x+1});
        \fill[danger] (0,1) circle (2.5pt);
        \node at (0,-0.8) {Both curves};
      \end{tikzpicture}
    \end{column}
    \begin{column}{0.333\textwidth}
      \begin{tikzpicture}
        \draw[->] (-2.4,0) -- (2.4,0) node[right] {$x$};
        \draw[->] (0,-0.4) -- (0,3.8) node[above] {$y$};
        \draw (0.08,1) -- (-0.08,1) node[left] {$1$};
        \draw[danger,very thick,domain=-1.5:1.5,samples=60] plot (\x,{\x*\x+1});
        \fill[danger] (0,1) circle (2.5pt);
        \node at (0,-0.8) {$y=x^2+1$};
      \end{tikzpicture}
    \end{column}
  \end{columns}
  \pause
  Adding 1 moves every point of the curve up one unit.\\
  The vertex moves from $(0,0)$ to $(0,1)$, and the parabolic shape stays the same.
\end{frame}
\end{beamerviewer}</script></tp-latex>
```

Open **Slide controls** next to **Controllers** to select Manual, Timing or Narration. **Note** reveals the current frame’s `\note{...}` without changing the playback mode.

Use **Controllers** to the right of the arrows to choose which tools appear. All tools start unchecked. Select **Fullscreen** to show the button that expands just the presentation. Choose **Exit fullscreen** or press <kbd>Esc</kbd> to return to the same step.

With the presentation focused, use the left and right arrow keys to move one step, or Page Up and Page Down to skip directly between frames. Home returns to the start and End shows the last stage.

- **Structure** — use `\titlepage`, `\frametitle`, `\framesubtitle` and `\tableofcontents` to organise a presentation.
- **Layout** — combine `block`, `alertblock`, `exampleblock` and `columns` with formulas and TikZ drawings.
- **Overlays** — `\pause` advances one stage. Selectors such as `\only<2>{...}` and `\uncover<2->{...}` control when content appears. The `@tp/tp-latex/beamer` module provides `applyBeamerOverlay(frame, number)` to display a particular stage.

For a three-frame example in `<tp-latex>`, choose **Beamer presentation** in [Examples](#examples). For keyboard navigation across separate slide files, use [`tp-latex-multi-slides`](#/components/latex-multi-slides/index.md). PDF themes and transitions are not reproduced.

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

The blue parabola shows position s(t) = t². The orange tangent at (1, 1) has slope 2, the velocity at t = 1. In the `tikzviewer` below, change `orange` to `red` and choose **Run** to redraw the tangent. **Reset** restores the original drawing.

``` raw html
<tp-latex><script type="tp/latex">\begin{tikzviewer}[layout=both,label={Position and tangent at time one}]
\begin{tikzpicture}
  \draw[->] (-2.3,0) -- (2.3,0) node[right] {$t$};
  \draw[->] (0,-0.3) -- (0,3.6) node[above] {$s$};
  \draw[blue,thick,domain=-1.8:1.8,samples=60] plot (\x,{\x*\x});
  \draw[orange,thick] (0,-1) -- (2,3);
  \fill (1,1) circle (2pt) node[right] {$(1,1)$};
\end{tikzpicture}
\end{tikzviewer}</script></tp-latex>
```

Local `\def`, `\newcommand`, `\renewcommand` and `\providecommand` definitions immediately before a drawing are transferred with it. Definitions scattered elsewhere in the preamble are not automatically collected. Place drawing-specific definitions immediately before or inside `tikzpicture`. The short `\tikz` command and `tikzcd` environments are not extracted by this adapter. See [`tp-tikz`](#/components/tikz/index.md) for drawing-specific behavior.

#### Text encoding and package compatibility

Write accented characters directly in UTF-8, for example `Café` or `français`; `\usepackage[utf8]{inputenc}` is not needed to decode browser text. This does not make every Unicode character available in the fonts used by mathematical or TikZ renderers.

Package support comes from LaTeX.js and the adaptations described here. A `\usepackage` declaration does not install or load an arbitrary TeX package. For navigation across separate documents, see [`tp-latex-multi-pages`](#/components/latex-multi-pages/index.md) and [`tp-latex-single-page`](#/components/latex-single-page/index.md).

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
@tp-dependency tp-control
@summary Selects which interface controllers appear in a compact toolbar.
-->
<!--
@tp-dependency tp-icon-button
@summary Accessible icon button component.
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
@tp-dependency tp-numberfield
@summary Numeric field with an optional native range slider.
-->
<!--
@tp-dependency tp-ref
@summary Displays an inline reference with the corresponding HTML content in a tooltip.
-->
<!--
@tp-dependency tp-slide-control
@summary Presentation mode selector and speaker note controls.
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
- [`<tp-control>`](#/components/control/index.md) : Selects which interface controllers appear in a compact toolbar.
- [`<tp-icon-button>`](#/components/icon-button/index.md) : Accessible icon button component.
- [`<tp-listof>`](#/components/listof/index.md) : Builds a list of reference entries or links to labelled document elements.
- [`<tp-math>`](#/components/math/index.md) : Displays mathematical expressions as inline formulas or separate equations.
- [`<tp-numberfield>`](#/components/numberfield/index.md) : Numeric field with an optional native range slider.
- [`<tp-ref>`](#/components/ref/index.md) : Displays an inline reference with the corresponding HTML content in a tooltip.
- [`<tp-slide-control>`](#/components/slide-control/index.md) : Presentation mode selector and speaker note controls.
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
