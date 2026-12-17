<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="restructuredtext" library="components" size="1.25em"></tp-icon> reStructuredText

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-restructuredtext>` element renders reStructuredText documents.

<!-- tp-docgen:introduction:start -->
``` raw html
<tp-restructuredtext>
  <script type="tp/restructuredtext">
    Hello, **Docutils**!
  </script>
</tp-restructuredtext>
```
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-restructuredtext" src="/docs/components/restructuredtext/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::: tp-tabs
no content
: ```html
  <tp-restructuredtext></tp-restructuredtext>
  ```

  An empty component produces an empty document.

value attribute
: This component does not use a `value` attribute for initial content.

internal HTML
: Direct child text is read as source. Use an internal script to preserve literal markup.

internal script
: ```html
  <tp-restructuredtext>
    <script type="tp/restructuredtext">
      Document title
      ==============

      Hello, **Docutils**!
    </script>
  </tp-restructuredtext>
  ```

  Place the source in a direct `<script type="tp/restructuredtext">` child. The script prevents
  the browser from interpreting markup-like content before the component is initialized. Its
  indentation is removed before the source is passed to Docutils.

  The component also accepts `tp/restructuredtext` and `tp/tp-restructuredtext`.

external file
: ```html
  <tp-restructuredtext src="./example.rst"></tp-restructuredtext>
  ```

  Set `src` to load an external `.rst`, `.rest`, or text file. Relative URLs are resolved from the
  current documentation source.

Javascript API
: ```js
  import "/components/restructuredtext/restructuredtext.js";

  const component = document.createElement("tp-restructuredtext");
  const script = document.createElement("script");
  script.setAttribute("type", "tp/restructuredtext");
  script.textContent = "Hello, **Docutils**!";
  component.append(script);
  document.body.append(component);
  ```
:::

### Initial configuration

- To run Python doctest blocks and report their results, add the boolean `doctest` attribute.
- To load a reStructuredText document, set `src` to its URL.
- To use a specific API manifest for component help, set `data-tp-help-src` to the manifest URL.
- To resolve relative help links against a source document, set `data-tp-markdown-source` to the document URL.
- To control the text direction, set `dir` to `ltr`, `rtl` or `auto`.
- To identify the language of the component content, set `lang` to a language tag such as `fr`.

### Keyboard shortcuts

This component has no dedicated keyboard shortcuts.

### Authoring

Mathematical formulas use MathJax 4 with SVG output, through the rendering runtime shared with `@tp/tp-markdown`. Inline and display formulas are rendered before nested components capture their content.

Use the `latexmath` role or directive for LaTeX and `asciimath` for AsciiMath; no extension flag is needed. The standard Docutils `math` role and directive remain available, and `latexmath` is their alias. Roles render inline within a sentence, while directives render a separate display formula.

```rst
Inline LaTeX: :latexmath:`\displaystyle \frac{1}{\cos^2(x)}`.
Inline AsciiMath: :asciimath:`1/(cos(x))^2`.

.. latexmath::

   f'(x) = \frac{1}{\cos^2(x)}

.. asciimath::

   f'(x) = 1/(cos(x))^2
```

#### Python doctests

Add the boolean `doctest` attribute to run standard reStructuredText doctest blocks. The expected
output remains part of the source: Python executes the prompt and compares its actual output with
the following lines. The component marks every block as passed or failed; a failed result can be
opened to inspect the standard `Expected`/`Got` report.

<tp-html-viewer lite>
  <template>
    <tp-restructuredtext doctest>
      <script type="tp/restructuredtext">
        >>> print(6 * 7)
        42
      </script>
    </tp-restructuredtext>
  </template>
</tp-html-viewer>

Execution is opt-in because a doctest runs Python code. Variables are shared between the doctest
blocks of one document. After the checks, `tp-restructuredtext-doctest` exposes the totals and the
result of each block in `event.detail`.

#### Extensions to Docutils

`tp-restructuredtext` runs the Python Docutils parser in the browser through Pyodide. It adds HTML and custom-element directives and roles, mathematical notation aliases, source viewers and optional doctest execution. These additions are not automatically available in an ordinary Docutils installation or in Sphinx.

The generated result is an embeddable HTML fragment without Docutils' automatic `main` wrapper. Document titles, subtitles and content are preserved, as is an explicitly authored `main` element. Shared TP styles control its presentation.

#### Component directives and attributes

Use the component's tag name as a directive. Write attributes as options and leave a blank line before the indented body:

```rst
.. tp-callout::
   :variant: info
   :heading: Information
   :closable:

   The workshop starts at **9:00**.
```

An option without a value creates a boolean HTML attribute. The body is parsed as reStructuredText and can contain nested directives. Keep all options and body lines indented relative to their directive; inconsistent indentation can produce Docutils errors or unintended block quotes.

Standard HTML elements and third-party custom elements can use the same syntax. The directive creates markup; load the required custom-element definitions with the autoloader or explicit imports.

#### Inline roles

Use a direct role for a simple inline component. Define a derived role when attributes are needed:

```rst
A badge: :tp-badge:`Ready`.

.. role:: success-badge(tp-badge)
   :variant: success
   :pill:

Status: :success-badge:`Ready`.

.. role:: check-icon(tp-icon)
   :name: check

Choose :check-icon:`icon` to confirm.
```

Interpreted-text roles require nonempty content. Use a placeholder such as `icon` for `tp-icon`, which replaces that content when rendered. Use inline-capable components inside paragraphs; block structure belongs in directives.

#### Literal scripts and source data

A `script` directive preserves its indented body literally rather than parsing it as reStructuredText:

```rst
.. tp-asciidoc::

   .. script::
      :type: tp/asciidoc

      == A section

      A paragraph with *AsciiDoc* formatting.
```

The indentation identifies the body and is removed by the directive parser; indentation inside the source remains meaningful. Block `style`, `textarea` and `template` elements also preserve literal content. Use `:type: module` for JavaScript source. Script preservation and script execution are separate: executable viewer examples require the viewer's `allow-script` option.

For authored HTML, the standard `raw` directive remains available. Prefer component directives when the body should be parsed as reStructuredText.

#### Directive names and compatibility

Native directives such as `note`, `code-block`, `list-table` and `csv-table` keep their Docutils meaning. However, the adapter prioritizes recognized HTML tag names: `figure` and `table`, for example, become HTML element directives rather than the native Docutils directives of those names. Do not pass an image filename as an argument to `.. figure::` in this syntax; put an `image` directive inside the element instead:

```rst
.. figure::

   .. image:: landscape.jpg
      :alt: Landscape
```

Use `list-table` or `csv-table` when Docutils should construct a table from source data. Sphinx-only directives and roles are not supplied merely because Docutils is available.

#### Source viewers and browser runtime

The `rstviewer` directive presents literal source with its rendered output and can contain named examples:

```rst
.. rstviewer::
   :label: reStructuredText

   .. example:: Paragraph

      A paragraph with **strong text**.

   .. example:: List

      * First item
      * Second item
```

This is an adapter extension, not a native Docutils directive. For the usual TP viewer controls, use [`tp-restructuredtext-viewer`](#/components/restructuredtext-viewer/index.md).

Conversion is asynchronous because the first render loads Python and Docutils. Browser execution does not provide access to local Python installations, arbitrary installed Sphinx extensions or the user's filesystem. Linked resources must be available to the browser. The `doctest` attribute described below adds execution of Python examples; ordinary document conversion does not run doctests.

#### Included documents in another markup language

The component resolves simple standalone inclusion directives before parsing. It detects the included file's language from its extension and converts its content to the containing language. This also works without a viewer or converter.

```rst
.. include:: shared/fragment.md
```

Relative paths are resolved against the document loaded with `src`, or the component's source context for inline content. Nested inclusions resolve against their own files. Missing files, cycles and nesting beyond 20 levels display an error. Complete-file inclusions are supported; language-specific filtering and literal-code options retain their existing behavior. This conversion is provided by the TP component, not by the underlying standalone parser.

See the [programmatic conversion API](../markup-converter/index.md#javascript-api) for `convert(code, from, to)` and `convertFile(filename, from, to)`.

#### Runtime loading

The first conversion loads Pyodide and Docutils. The Pyodide bootstrap script is retried once after a network error or a 15-second timeout. Two failed attempts produce an error rather than leaving later conversions blocked; a new conversion can retry initialization. Runtime initialization also has a 60-second deadline: if WebAssembly loading stalls, the conversion reports an error and a later conversion can initialize the runtime again. The parser API accepts `initializationTimeout` in milliseconds for slower networks. This limits the wait without cancelling Pyodide’s internal requests; late initialization results are ignored. Before converting, the parser also checks that Docutils and Pygments were actually installed. A failed download reports the missing package; retrying after connection recovery preserves the working runtime and restores highlighting. See the [package download recovery audit](../../appendices/restructuredtext-package-loading.md). Package loading has a separate 60-second deadline, configurable as `packageTimeout` through the parser API. After expiration, retrying the same parser creates a fresh runtime so that an unfinished package installation cannot block it. The old internal requests are not cancelled. See the [loading verification](../../appendices/restructuredtext-loading.md).

### Programming

#### Rendering from JavaScript

The module exports helpers for rendering into an existing element, obtaining HTML, or reading the
JSON-compatible Docutils syntax tree.

```js
import {
  parseRestructuredTextToAst,
  renderRestructuredTextInto,
  renderRestructuredTextToHtml,
} from '@tp/tp-components/components/restructuredtext/restructuredtext.js';

const html = await renderRestructuredTextToHtml('Hello, **Docutils**!');
const ast = await parseRestructuredTextToAst('A paragraph.');
await renderRestructuredTextInto('Another paragraph.', document.querySelector('#output'));
```

The first conversion loads the Pyodide runtime and the Docutils Python package. Later conversions
reuse the same browser runtime.

#### From a programming language

Each program displays the **Basic usage** example for `tp-restructuredtext`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/restructuredtext/restructuredtext.js"></script>
  ```

import
: ```js
  import "/path/to/components/restructuredtext/restructuredtext.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/restructuredtext/restructuredtext.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/restructuredtext/examples/examples.html" }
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

### External

<!--
@credit highlight.js https://highlightjs.org/
@summary Source-code syntax highlighting.
-->
<!--
@credit tp-restructuredtext https://www.npmjs.com/package/@tp/tp-restructuredtext
@summary reStructuredText parsing and rendering.
-->
<!--
@credit tp-utilities https://www.npmjs.com/package/@tp/tp-utilities
@summary Shared parsers, games and rendering utilities.
-->

- [highlight.js](https://highlightjs.org/) : Source-code syntax highlighting.
- [tp-restructuredtext](https://www.npmjs.com/package/@tp/tp-restructuredtext) : reStructuredText parsing and rendering.
- [tp-utilities](https://www.npmjs.com/package/@tp/tp-utilities) : Shared parsers, games and rendering utilities.
<!-- tp-docgen:dependencies:end -->
