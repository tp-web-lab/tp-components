<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="markdown" library="components" size="1.25em"></tp-icon> Markdown component

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-markdown>` element renders Markdown documents.

<!-- tp-docgen:introduction:start -->
``` raw html
<tp-markdown>
  <script type="tp/markdown">
## A short document

This paragraph uses **Markdown**.

- Write content
- Add components
- Publish the page
  </script>
</tp-markdown>
```
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-markdown" src="/docs/components/markdown/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::: tp-tabs
no content
: ```html
  <tp-markdown></tp-markdown>
  ```

value attribute
: This component does not use a `value` attribute for initial content.

internal HTML
: Direct child text is read as source. Use an internal script to preserve literal markup.

internal script
: ```html
  <tp-markdown>
    <script type="tp/markdown">
      # Document title

      Hello, **Markdown**!
    </script>
  </tp-markdown>
  ```

  The component also accepts `tp/markdown` and `tp/tp-markdown`.

external file
: ```html
  <tp-markdown src="./example.md"></tp-markdown>
  ```

Javascript API
: ```js
  import "/components/markdown/markdown.js";

  const component = document.createElement("tp-markdown");
  const script = document.createElement("script");
  script.setAttribute("type", "tp/markdown");
  script.textContent = "## A short document\n\nThis paragraph uses **Markdown**.\n\n- Write content\n- Add components\n- Publish the page";
  component.append(script);
  document.body.append(component);
  ```
:::

### Initial configuration

- To load a Markdown document, set `src` to its URL.
- To use a specific API manifest for component help, set `data-tp-help-src` to the manifest URL.
- To resolve relative help links against a source document, set `data-tp-markdown-source` to the document URL.
- To control the text direction, set `dir` to `ltr`, `rtl` or `auto`.
- To identify the language of the component content, set `lang` to a language tag such as `fr`.

### Keyboard shortcuts

This component has no dedicated keyboard shortcuts.

### Authoring

TeX and AsciiMath formulas use MathJax 4 with SVG output, matching the AsciiDoc and reStructuredText components. The math runtime is loaded on demand and reused on the same page.

#### Mathematics

AsciiMath
: Inline equation: :asciimath:`x=(-b +- sqrt(b^2 – 4ac))/(2a)`
: Display equation:
  ```asciimath
  sum_(i=1)^n i^3=((n(n+1))/2)^2
  ```

Latex
: Inline equation: :latexmath:`E = mc^2`
: Display equation:
  ```latexmath
  \begin{eqnarray}
  \hat{f}(\xi)&=&\frac{1}{\sqrt{2\pi}}\int_{-\infty}^{\infty}e^{-|x|}e^{-ix\xi}dx\\
  &=&\frac{1}{\sqrt{2\pi}}\int_{0}^{\infty}e^{-x-ix\xi}dx+\int_{-\infty}^0e^{x-ix\xi}dx\\
  &=&\frac{1}{\sqrt{2\pi}}\int_{0}^{\infty}(e^{-x-ix\xi}-e^{-x+ix\xi})dx\\
  &=&\frac{1}{\sqrt{2\pi}}[\frac{1}{-(1+i\xi)}(-1)-\frac{1}{-1+i\xi}(-1)]\\
  &=&\frac{1}{\sqrt{2\pi}}[\frac{1-i\xi}{1+\xi^2}+\frac{-(1+i\xi)}{1+\xi^2}]\\
  &=&\frac{1}{\sqrt{2\pi}}\frac{-2i\xi}{1+\xi^2}\\
  &=&-\sqrt{\frac{2}{\pi}}\frac{i\xi}{1+\xi^2}
  \end{eqnarray}
  ```

#### Extensions to markdown-it

`tp-markdown` uses markdown-it with additional plugins, TP syntax extensions and browser renderers. The syntax below is not part of unextended markdown-it or portable CommonMark. Ordinary headings, paragraphs, links and lists retain Markdown syntax.

The default plugins add heading anchors, definition lists, attribute blocks and extended tables (including multiline cells, row spans and headerless tables). TP extensions also provide component containers, tabs, examples, references, section numbering, tables of contents, layout helpers and syntax highlighting. These features are configured by the adapter rather than by the document author installing markdown-it plugins.

#### Components and attributes

Use a colon fence to create a component whose body is parsed as Markdown:

```markdown
::: tp-callout {variant="info" heading="Information"}
The workshop starts at **9:00**.
:::
```

Attributes use `{name="value" disabled}`; `#notice` and `.highlight` are shortcuts for an ID and a class. Boolean attributes are written without a value. For nested containers, use a longer outer fence so each closing fence identifies its own container.

```markdown
::::: tp-box
::: tp-callout {variant="info"}
A **nested** component.
:::
:::::
```

Inline elements use `:tag:content{attributes}`. Keep the final braces even when there are no attributes. An icon can have no content:

```markdown
Status: :tp-badge:Ready{variant="success"}.
Choose :tp-icon:{name="check"} to confirm.
```

The same extension accepts standard HTML elements and third-party custom elements. It creates their markup; load custom-element definitions through the autoloader or explicit imports. Use an inline-capable component inside a paragraph.

#### Literal source and raw HTML

A `script` container preserves its body without Markdown conversion. Use it to pass another language to a component, or JavaScript with `type="module"`:

```markdown
::::: tp-asciidoc
::: script {type="tp/asciidoc"}
A paragraph with *AsciiDoc* formatting.
:::
:::::
```

The block forms of `style`, `textarea` and `template` also preserve literal content. Their outer colon fences are delimiters, not part of the content; use fence lengths that do not collide with the embedded source.

A code fence labelled `raw html` or `raw-html` inserts HTML instead of displaying source. An ordinary `html` code fence still displays code. Prefer native component containers when the body should be parsed as Markdown. Literal script preservation and script execution are separate: the receiving viewer's `allow-script` setting controls executable examples.

#### Front matter and optional extensions

A YAML front matter block at the beginning of the document supplies metadata, expression variables and optional extension names. For example:

```markdown
---
extensions:
  - math
---

An inline formula: :latexmath:`E = mc^2`.
```

Optional extensions include mathematical notation, diagrams, music, maps, handwriting, slides, speech and typewriting. Their parsing and browser runtimes are additional TP features; a generic markdown-it renderer will not reproduce them. The component runs the associated browser renderers after conversion. YAML front matter is configuration and is not displayed as document text.

#### Included documents and tabs

`::include{chapter.md}` includes a source file. In `tp-markdown`, relative include URLs resolve from the containing source document; nested includes are supported with a depth limit. The files must be available through browser requests.

Tabs can contain a definition list, where each term names a tab and its definition supplies the content:

```markdown
::: tp-tabs
First
: Content of the first tab.

Second
: Content of the second tab.
:::
```

Includes, interactive tabs and document navigation require the TP rendering environment. The standalone component does not add the navigation shell of [`tp-markdown-multi-pages`](#/components/markdown-multi-pages/index.md).

#### Included documents in another markup language

The component resolves simple standalone inclusion directives before parsing. It detects the included file's language from its extension and converts its content to the containing language. This also works without a viewer or converter.

```markdown
::include{shared/fragment.adoc}
```

Relative paths are resolved against the document loaded with `src`, or the component's source context for inline content. Nested inclusions resolve against their own files. Missing files, cycles and nesting beyond 20 levels display an error. Complete-file inclusions are supported; language-specific filtering and literal-code options retain their existing behavior. This conversion is provided by the TP component, not by the underlying standalone parser.

See the [programmatic conversion API](../markup-converter/index.md#javascript-api) for `convert(code, from, to)` and `convertFile(filename, from, to)`.

### Programming

#### From a programming language

Each program displays the **Basic usage** example for `tp-markdown`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/markdown/markdown.js"></script>
  ```

import
: ```js
  import "/path/to/components/markdown/markdown.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/markdown/markdown.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/markdown/examples/examples.html" }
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

| Loaded on demand | Role |
| --- | --- |
| [`<tp-asciidoc>`](#/components/asciidoc/index.md) | Semantic AsciiDoc rendering component. |
| [`<tp-code-editor>`](#/components/code-editor/index.md) | CodeMirror-based code editor component. |
| [`<tp-icon>`](#/components/icon/index.md) | SVG icon component with inline, URL, and registry sources. |
| [`<tp-iframe>`](#/components/iframe/index.md) | Controlled iframe component. |
| [`<tp-math>`](#/components/math/index.md) | Displays mathematical expressions as inline formulas or separate equations. |
| [`<tp-restructuredtext>`](#/components/restructuredtext/index.md) | reStructuredText rendering component. |
| [`<tp-toc>`](#/components/toc/index.md) | Table of contents component rendered with `<tp-tree>`. |

### External

<!--
@credit tp-markdown https://www.npmjs.com/package/@tp/tp-markdown
@summary Markdown parsing and rendering.
-->
<!--
@credit tp-utilities https://www.npmjs.com/package/@tp/tp-utilities
@summary Shared parsers, games and rendering utilities.
-->

- [tp-markdown](https://www.npmjs.com/package/@tp/tp-markdown) : Markdown parsing and rendering.
- [tp-utilities](https://www.npmjs.com/package/@tp/tp-utilities) : Shared parsers, games and rendering utilities.
<!-- tp-docgen:dependencies:end -->
