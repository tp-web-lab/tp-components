<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="restructuredtext-viewer-question" library="components" size="1.25em"></tp-icon> reStructuredText viewer question

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-restructuredtext-viewer-question>` element presents and grades exercises based on rendered reStructuredText documents.

<!-- tp-docgen:introduction:start -->
<tp-restructuredtext-viewer-question open="" src="/docs/components/markup-viewer-question/examples/emphasis.rst" test="/docs/components/markup-viewer-question/examples/emphasis.test.js">
  <dl>
    <dt>Title</dt><dd>Semantic emphasis</dd>
    <dt>Prompt</dt><dd>Mark Hello with strong emphasis. Open Code to edit, then submit.</dd>
    <dt>Solution</dt><dd>Use the language's strong-emphasis syntax.</dd>
  </dl>
</tp-restructuredtext-viewer-question>
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-restructuredtext-viewer-question" src="/docs/components/restructuredtext-viewer-question/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::::: tp-tabs
no content
: ```html
  <tp-restructuredtext-viewer-question></tp-restructuredtext-viewer-question>
  ```

value attribute
: This component does not use a `value` attribute for initial content.

internal HTML
: Place a description list (`<dl>`) directly inside `<tp-restructuredtext-viewer-question>`.

  ```html
  <tp-restructuredtext-viewer-question open="" src="/docs/components/markup-viewer-question/examples/emphasis.rst" test="/docs/components/markup-viewer-question/examples/emphasis.test.js">
    <dl>
      <dt>Title</dt><dd>Semantic emphasis</dd>
      <dt>Prompt</dt><dd>Mark Hello with strong emphasis. Open Code to edit, then submit.</dd>
      <dt>Solution</dt><dd>Use the language's strong-emphasis syntax.</dd>
    </dl>
  </tp-restructuredtext-viewer-question>
  ```

internal script
: Use a child script of type `tp/restructuredtext-viewer-question` or `tp/tp-restructuredtext-viewer-question` containing restructuredtext.

external file
: ```html
  <tp-restructuredtext-viewer-question src="/docs/components/markup-viewer-question/examples/emphasis.rst"></tp-restructuredtext-viewer-question>
  ```

Javascript API
: ```js
  import "/components/restructuredtext-viewer-question/restructuredtext-viewer-question.js";

  const component = document.createElement("tp-restructuredtext-viewer-question");
  component.setAttribute("open", "");
  component.setAttribute("src", "/docs/components/markup-viewer-question/examples/emphasis.rst");
  component.setAttribute("test", "/docs/components/markup-viewer-question/examples/emphasis.test.js");
  const dl = document.createElement("dl");
  const dt = document.createElement("dt");
  dt.textContent = "Title";
  dl.append(dt);
  const dd = document.createElement("dd");
  dd.textContent = "Semantic emphasis";
  dl.append(dd);
  const dt2 = document.createElement("dt");
  dt2.textContent = "Prompt";
  dl.append(dt2);
  const dd2 = document.createElement("dd");
  dd2.textContent = "Mark Hello with strong emphasis. Open Code to edit, then submit.";
  dl.append(dd2);
  const dt3 = document.createElement("dt");
  dt3.textContent = "Solution";
  dl.append(dt3);
  const dd3 = document.createElement("dd");
  dd3.textContent = "Use the language's strong-emphasis syntax.";
  dl.append(dd3);
  component.append(dl);
  document.body.append(component);
  ```
:::::

### Initial configuration

- To allow sending AI prompts to the selected provider, add the boolean `ai-api` attribute.
- To choose an AI provider and model, set `ai-assistant` to a provider name or a `provider/model` pair.
- To load a saved Markdown explanation, set `ai-explanation-src` to its URL.
- To enable AI explanations for solutions, set `ai-help` to a supported assistance mode such as `solution`.
- To choose how blanks accept answers, set `mode` to `opened`, `closed` or `mixed`.
- To open the question’s input or output panel, set `open` to `input`, `output` or `both`.
- To display the numerical score in submission feedback, add the boolean `score` attribute.
- To load the exercise source, set `src` to its URL.
- To supply a legacy test file, set `test` to its URL.
- To limit the time allowed, set `timing` to a nonzero duration in `hh:mm:ss` format.
- To use a specific API manifest for component help, set `data-tp-help-src` to the manifest URL.
- To resolve relative help links against a source document, set `data-tp-markdown-source` to the document URL.
- To control the text direction, set `dir` to `ltr`, `rtl` or `auto`.
- To identify the language of the component content, set `lang` to a language tag such as `fr`.

### Keyboard shortcuts

<kbd>Mod</kbd> means <kbd>Ctrl</kbd> on Windows and Linux, or <kbd>Cmd</kbd> on macOS.

- To expand or collapse the question, press <kbd>Enter</kbd>/<kbd>Space</kbd> on the question title.

### Authoring

The inherited `timing="hh:mm:ss"` attribute enables the [timed-question flow](../question/index.md). Start begins the countdown; Continue restores access after expiry without clearing the response.

The tag fixes the language to reStructuredText and embeds [tp-restructuredtext-viewer](../restructuredtext-viewer/index.md). Inherited `src` is one markup file, `test` is a trusted JavaScript test file; both default to an empty string. Inherited `open` is false when absent. Declare Title, Prompt and optional Solution with a definition list. Form and test Feedback are generated.

Tests use Mocha/Chai through `@tp/test` and query `document` in an isolated rendering of the current markup, including edits not yet previewed with Run. They check semantic HTML, not exact source spelling. See the [shared markup question contract](../markup-viewer-question/index.md).

The initial paragraph deliberately fails both tests. Give Hello strong emphasis and submit again. Reset restores the paragraph. Every submission rerenders a snapshot without changing the visible viewer. Changing src or test discards edits. Browser-side tests are formative, not secure grading, and have no timeout for infinite loops. Source scripts are not executed in the test document.

#### External source (`src`)

`src` is the URL of the markup file to edit. The component selects the markup language. `test` is a separate JavaScript test file that checks the rendered document.

The default is an empty string. Relative URLs are resolved from the containing document. Changing `src` loads a new exercise source and cancels the previous test report. It does not load the question’s Title, Prompt or Solution: these remain in the question’s description list.

### Programming

#### Programming notes

Extends `TpMarkupViewerQuestion<TpRestructuredTextViewer>`. The inherited `tp-question-submit` event carries the current markup string in `detail.value`. Test loading, cancellation, output isolation and repeated submissions are shared with programming questions.

#### From a programming language

Each program displays the **Basic usage** example for `tp-restructuredtext-viewer-question`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/restructuredtext-viewer-question/restructuredtext-viewer-question.js"></script>
  ```

import
: ```js
  import "/path/to/components/restructuredtext-viewer-question/restructuredtext-viewer-question.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/restructuredtext-viewer-question/restructuredtext-viewer-question.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/restructuredtext-viewer-question/examples/examples.html" }
:::

<!-- -->
<!-- tp-docgen:dependencies:start -->
## Dependencies

All tp-components and external tools used by this component are loaded automatically by this component if they have not already been loaded by another component.

### Internal

<!--
@tp-dependency tp-console
@summary Displays structured console output.
-->
<!--
@tp-dependency tp-iframe
@summary Controlled iframe component.
-->
<!--
@tp-dependency tp-question
@summary Base description-list container for question components.
-->
<!--
@tp-dependency tp-restructuredtext-viewer
@summary Interactive reStructuredText viewer with editable source and parser outputs.
-->

- [`<tp-console>`](#/components/console/index.md) : Displays structured console output.
- [`<tp-iframe>`](#/components/iframe/index.md) : Controlled iframe component.
- [`<tp-question>`](#/components/question/index.md) : Base description-list container for question components.
- [`<tp-restructuredtext-viewer>`](#/components/restructuredtext-viewer/index.md) : Interactive reStructuredText viewer with editable source and parser outputs.

| Loaded on demand | Role |
| --- | --- |
| [`<tp-markdown>`](#/components/markdown/index.md) | Markdown rendering component. |

### External

<!--
@credit Chai https://www.chaijs.com/
@summary Assertions in browser tests.
-->
<!--
@credit es-module-lexer https://github.com/guybedford/es-module-lexer
@summary ECMAScript module import analysis.
-->
<!--
@credit Lit https://lit.dev/
@summary Web-component examples and import maps.
-->
<!--
@credit Mocha https://mochajs.org/
@summary Browser test execution.
-->
<!--
@credit tp-utilities https://www.npmjs.com/package/@tp/tp-utilities
@summary Shared parsers, games and rendering utilities.
-->

- [Chai](https://www.chaijs.com/) : Assertions in browser tests.
- [es-module-lexer](https://github.com/guybedford/es-module-lexer) : ECMAScript module import analysis.
- [Lit](https://lit.dev/) : Web-component examples and import maps.
- [Mocha](https://mochajs.org/) : Browser test execution.
- [tp-utilities](https://www.npmjs.com/package/@tp/tp-utilities) : Shared parsers, games and rendering utilities.
<!-- tp-docgen:dependencies:end -->
