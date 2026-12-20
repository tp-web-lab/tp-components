<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="notebook" library="components" size="1.25em"></tp-icon> Notebook

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-notebook>` element combines editable markup cells and executable programming-language cells.

<!-- tp-docgen:introduction:start -->
``` raw html
<tp-notebook>
  <script type="tp/markdown">
    # Notebook example
    Here is a notebook that combines AsciiDoc, HTML, LaTeX, Markdown and reStructuredText as markup languages, and Python and JavaScript as programming languages.

    ## Calculation
    We perform a simple multiplication in Python to demonstrate the calculation.
  </script>
  <script type="tp/python" query="x">
    x = 6 * 7
  </script>
  <script type="tp/restructuredtext" doctest="">
    .. h2::

       Verification

    We use the doctest blocks in reStructuredText to verify the output of the Python code.

    >>> print(6 * 7)
    42
  </script>
  <script type="tp/html">
    In JavaScript, we would have written the following code:
  </script>
  <script type="tp/javascript" query="x">
    const x = 6 * 7;
  </script>
  <script type="tp/asciidoc">
    == Result
    The result of the multiplication is displayed using Asciidoc and Mathjax:

    latexmath:[x = 6 * 7 = 42]
  </script>
  <script type="tp/latex">
    \section*{LaTeX and TP styles}
    The same result can be written in LaTeX: $6 \times 7 = 42$.

    \begin{itemize}
      \item Ordinary lists use the shared TP styles.
      \item Nested lists keep their hierarchy.
        \begin{itemize}
          \item This is a nested item.
        \end{itemize}
    \end{itemize}

    \wcTpCallout[variant=info,heading=LaTeX inside a component]{
      \textbf{The component controls its appearance.}
      \begin{itemize}
        \item Keep the LaTeX source readable.
        \item Reuse the same TP typography and list styles.
      \end{itemize}
    }
  </script>
</tp-notebook>
```
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-notebook" src="/docs/components/notebook/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::: tp-tabs
no content
: ```html
  <tp-notebook></tp-notebook>
  ```

value attribute
: This component does not use a `value` attribute for initial content.

internal HTML
: Use an internal script for inline source. The next tab shows the accepted script type.

internal script
: ```html
  <tp-notebook>
    <script type="tp/markdown"># Calculation</script>
    <script type="tp/python">print(6 * 7)</script>
  </tp-notebook>
  ```

  The component also accepts `tp/notebook` and `tp/tp-notebook`.

external file
: ```html
  <tp-notebook src="./notebook.json"></tp-notebook>
  ```

  ```html
  <tp-notebook repository="./notebook/"></tp-notebook>
  ```

Javascript API
: ```js
  import "/components/notebook/notebook.js";

  const component = document.createElement("tp-notebook");
  const script = document.createElement("script");
  script.setAttribute("type", "tp/markdown");
  script.textContent = "# Notebook example\nHere is a notebook that combines AsciiDoc, HTML, LaTeX, Markdown and reStructuredText as markup languages, and Python and JavaScript as programming languages.\n\n## Calculation\nWe perform a simple multiplication in Python to demonstrate the calculation.";
  component.append(script);
  const script2 = document.createElement("script");
  script2.setAttribute("type", "tp/python");
  script2.setAttribute("query", "x");
  script2.textContent = "x = 6 * 7";
  component.append(script2);
  const script3 = document.createElement("script");
  script3.setAttribute("type", "tp/restructuredtext");
  script3.setAttribute("doctest", "");
  script3.textContent = ".. h2::\n\n   Verification\n\nWe use the doctest blocks in reStructuredText to verify the output of the Python code.\n\n>>> print(6 * 7)\n42";
  component.append(script3);
  const script4 = document.createElement("script");
  script4.setAttribute("type", "tp/html");
  script4.textContent = "In JavaScript, we would have written the following code:";
  component.append(script4);
  const script5 = document.createElement("script");
  script5.setAttribute("type", "tp/javascript");
  script5.setAttribute("query", "x");
  script5.textContent = "const x = 6 * 7;";
  component.append(script5);
  const script6 = document.createElement("script");
  script6.setAttribute("type", "tp/asciidoc");
  script6.textContent = "== Result\nThe result of the multiplication is displayed using Asciidoc and Mathjax:\n\nlatexmath:[x = 6 * 7 = 42]";
  component.append(script6);
  const script7 = document.createElement("script");
  script7.setAttribute("type", "tp/latex");
  script7.textContent = "\\section*{LaTeX and TP styles}\nThe same result can be written in LaTeX: $6 \\times 7 = 42$.\n\n\\begin{itemize}\n  \\item Ordinary lists use the shared TP styles.\n  \\item Nested lists keep their hierarchy.\n    \\begin{itemize}\n      \\item This is a nested item.\n    \\end{itemize}\n\\end{itemize}\n\n\\wcTpCallout[variant=info,heading=LaTeX inside a component]{\n  \\textbf{The component controls its appearance.}\n  \\begin{itemize}\n    \\item Keep the LaTeX source readable.\n    \\item Reuse the same TP typography and list styles.\n  \\end{itemize}\n}";
  component.append(script7);
  document.body.append(component);
  ```
:::

### Initial configuration

- To title the exported notebook toolbar, set `label` to the title text.
- To restrict code cells to one programming language, set `language` to the language name.
- To customize the toolbar logo, set `logo` to a TP icon name or SVG URL.
- To prevent changes to programming cells while preserving rendering, execution and navigation, add `readonly`.
- To load the notebook project, set `repository` to the directory path.
- To load a notebook from JSON, set `src` to its URL.
- To use a specific API manifest for component help, set `data-tp-help-src` to the manifest URL.
- To resolve relative help links against a source document, set `data-tp-markdown-source` to the document URL.
- To control the text direction, set `dir` to `ltr`, `rtl` or `auto`.
- To identify the language of the component content, set `lang` to a language tag such as `fr`.

### Keyboard shortcuts

<kbd>Mod</kbd> means <kbd>Ctrl</kbd> on Windows and Linux, or <kbd>Cmd</kbd> on macOS.

- To execute the current programming cell or render the current markup cell, press <kbd>Shift</kbd>+<kbd>Enter</kbd>.

### Authoring

The generic `<tp-notebook>` accepts JavaScript, Prolog, Python, SQL, and TypeScript cells in the same notebook and detects each language from its script type. Cells may come from direct `script` children, a JSON `src`, or a `repository` directory. Specialized notebook elements restrict code cells to their own language.

Add `doctest` to a `script[type="tp/restructuredtext"]` cell to execute its standard Python
doctest blocks and display their pass or fail status in the rendered cell.

The exported HTML toolbar stays at the top of the window while scrolling. The clock is visible by default and can be hidden from the Controllers menu. Set `label="My notebook"` to display a title in its center; the default title is the notebook type name (for example, `Generic Notebook` or `Python Notebook`). Set `label=""` to hide it.

Set `logo="logo-tp"` to display a logo in a borderless `tp-button` at the left of the exported HTML toolbar. Its height is fixed at `2em`, and its width preserves the logo’s proportions. The value is a TP icon name or an SVG URL. By default, the icon of this notebook type is displayed. Set `logo=""` to hide it.

#### Programs and queries

Set `query` on a programming script to prefill its interpreter prompt, or use a code cell's `query` property in a JSON notebook. Existing `query.*` and `*.query.*` files supply the prompt separately from the program. An empty query leaves the program unexecuted, including with Run all. Several source files in a cell are presented as one editable program; after editing this combined program, it is saved as a single source file.

Run or Return reloads a changed program before evaluating its query; unchanged source retains the current session. Successful reloads display “> Program reloaded.”. Source errors prevent query execution. Reset all restores the initially loaded source and query. Definitions remain available to following executed cells of the same language; a source reload in a shared notebook session does not clear definitions belonging to other cells.

#### Configuration

The markup language menu includes LaTeX (`latex`), rendered by `tp-latex-viewer`. Inline LaTeX cells use `<script type="tp/latex">`; both document fragments and complete documents are supported. This option is also available in the specialized programming notebooks.

#### Cell presentation and execution

Programming cells use the corresponding interpreter in `mode="simple"`: the source editor, transcript and query field remain visible, without an interpreter header. Prolog retains its query buttons and Libraries dropdown so that Next solution, All solutions and Accept remain accessible; the other interpreters hide their query buttons. A nonempty query is required; a program alone is not executed. Press <kbd>Return</kbd> in the query field or <kbd>Shift</kbd>+<kbd>Return</kbd> in the cell to reload changed source and execute the query. Run all processes cells in document order. SQL retains its specialized viewer.

The HTML export uses the same simple interpreters, mandatory queries and automatic source reloading. Edited source and query text are preserved when saving or exporting. Markup cells remain rendered document content.

### Programming

#### From a programming language

Each program displays the **Basic usage** example for `tp-notebook`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/notebook/notebook.js"></script>
  ```

import
: ```js
  import "/path/to/components/notebook/notebook.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/notebook/notebook.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/notebook/examples/examples.html" }
:::

<!-- -->
<!-- tp-docgen:dependencies:start -->
## Dependencies

All tp-components and external tools used by this component are loaded automatically by this component if they have not already been loaded by another component.

### Internal

<!--
@tp-dependency tp-asciidoc-viewer
@summary Interactive AsciiDoc viewer with editable source and parser outputs.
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
@tp-dependency tp-divider
@summary Visual separator for menus, dropdowns, toolbars, and layouts.
-->
<!--
@tp-dependency tp-dropdown
@summary Dropdown menu component.
-->
<!--
@tp-dependency tp-html-viewer
@summary Interactive HTML viewer with editable source, live rendering, and DOM inspection.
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
@tp-dependency tp-javascript
@summary Provides an interactive JavaScript interpreter.
-->
<!--
@tp-dependency tp-latex
@summary Renders LaTeX documents and Beamer presentations with interactive components, MathJax formulas and TikZ figures.
-->
<!--
@tp-dependency tp-latex-viewer
@summary Editable LaTeX documents with rendered HTML and generated source views.
-->
<!--
@tp-dependency tp-markdown-viewer
@summary Interactive Markdown viewer with editable source and parser outputs.
-->
<!--
@tp-dependency tp-ocaml
@summary Provides an interactive OCaml interpreter.
-->
<!--
@tp-dependency tp-prolog
@summary Provides an interactive Prolog interpreter.
-->
<!--
@tp-dependency tp-python
@summary Provides an interactive Python interpreter.
-->
<!--
@tp-dependency tp-restructuredtext-viewer
@summary Interactive reStructuredText viewer with editable source and parser outputs.
-->
<!--
@tp-dependency tp-scheme
@summary Provides an interactive Scheme interpreter.
-->
<!--
@tp-dependency tp-sql-viewer
@summary Compact SQL code viewer and runner.
-->
<!--
@tp-dependency tp-toolbar
@summary Sticky toolbar with start / center / end sections,
-->
<!--
@tp-dependency tp-typescript
@summary Provides an interactive TypeScript interpreter.
-->

- [`<tp-asciidoc-viewer>`](#/components/asciidoc-viewer/index.md) : Interactive AsciiDoc viewer with editable source and parser outputs.
- [`<tp-base>`](#/components/base/index.md) : Shared base class for tp-* components.
- [`<tp-button>`](#/components/button/index.md) : Button component that supports native button and link rendering.
- [`<tp-divider>`](#/components/divider/index.md) : Visual separator for menus, dropdowns, toolbars, and layouts.
- [`<tp-dropdown>`](#/components/dropdown/index.md) : Dropdown menu component.
- [`<tp-html-viewer>`](#/components/html-viewer/index.md) : Interactive HTML viewer with editable source, live rendering, and DOM inspection.
- [`<tp-icon>`](#/components/icon/index.md) : SVG icon component with inline, URL, and registry sources.
- [`<tp-icon-button>`](#/components/icon-button/index.md) : Accessible icon button component.
- [`<tp-javascript>`](#/components/javascript/index.md) : Provides an interactive JavaScript interpreter.
- [`<tp-latex>`](#/components/latex/index.md) : Renders LaTeX documents and Beamer presentations with interactive components, MathJax formulas and TikZ figures.
- [`<tp-latex-viewer>`](#/components/latex-viewer/index.md) : Editable LaTeX documents with rendered HTML and generated source views.
- [`<tp-markdown-viewer>`](#/components/markdown-viewer/index.md) : Interactive Markdown viewer with editable source and parser outputs.
- [`<tp-ocaml>`](#/components/ocaml/index.md) : Provides an interactive OCaml interpreter.
- [`<tp-prolog>`](#/components/prolog/index.md) : Provides an interactive Prolog interpreter.
- [`<tp-python>`](#/components/python/index.md) : Provides an interactive Python interpreter.
- [`<tp-restructuredtext-viewer>`](#/components/restructuredtext-viewer/index.md) : Interactive reStructuredText viewer with editable source and parser outputs.
- [`<tp-scheme>`](#/components/scheme/index.md) : Provides an interactive Scheme interpreter.
- [`<tp-sql-viewer>`](#/components/sql-viewer/index.md) : Compact SQL code viewer and runner.
- [`<tp-toolbar>`](#/components/toolbar/index.md) : Sticky toolbar with start / center / end sections,
- [`<tp-typescript>`](#/components/typescript/index.md) : Provides an interactive TypeScript interpreter.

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
