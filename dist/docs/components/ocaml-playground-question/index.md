<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="ocaml-playground-question" library="components" size="1.25em"></tp-icon> OCaml Playground Question

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-ocaml-playground-question>` element presents and grades OCaml programming exercises.

<!-- tp-docgen:introduction:start -->
<tp-ocaml-playground-question open src="/docs/components/ocaml-playground/examples/double.ml">
  <dl>
    <dt>Title</dt><dd>Double a number</dd>
    <dt>Prompt</dt><dd>Complete double so it returns twice its argument. Edit the source, then submit to run the tests.</dd>
    <dt>Feedback</dt><dd>/docs/components/ocaml-playground/examples/double.test.ml</dd>
    <dt>Solution</dt><dd>Return x * 2.</dd>
  </dl>
</tp-ocaml-playground-question>
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-ocaml-playground-question" src="/docs/components/ocaml-playground-question/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::::: tp-tabs
no content
: ```html
  <tp-ocaml-playground-question></tp-ocaml-playground-question>
  ```

value attribute
: This component does not use a `value` attribute for initial content.

internal HTML
: Place a description list (`<dl>`) directly inside `<tp-ocaml-playground-question>`.

  ```html
  <tp-ocaml-playground-question open src="/docs/components/ocaml-playground/examples/double.ml">
    <dl>
      <dt>Title</dt><dd>Double a number</dd>
      <dt>Prompt</dt><dd>Complete double so it returns twice its argument. Edit the source, then submit to run the tests.</dd>
      <dt>Feedback</dt><dd>/docs/components/ocaml-playground/examples/double.test.ml</dd>
      <dt>Solution</dt><dd>Return x * 2.</dd>
    </dl>
  </tp-ocaml-playground-question>
  ```

internal script
: ```html
  <tp-ocaml-playground-question>
    <script type="tp/ocaml">
      let square x = x * x;;
    </script>
  </tp-ocaml-playground-question>
  ```

  The component also accepts `tp/ocaml-playground-question` and `tp/tp-ocaml-playground-question`.

external file
: ```html
  <tp-ocaml-playground-question src="/docs/components/ocaml-playground/examples/double.ml"></tp-ocaml-playground-question>
  ```

Javascript API
: ```js
  import "/components/ocaml-playground-question/ocaml-playground-question.js";

  const component = document.createElement("tp-ocaml-playground-question");
  component.setAttribute("open", "");
  component.setAttribute("src", "/docs/components/ocaml-playground/examples/double.ml");
  const dl = document.createElement("dl");
  const dt = document.createElement("dt");
  dt.textContent = "Title";
  dl.append(dt);
  const dd = document.createElement("dd");
  dd.textContent = "Double a number";
  dl.append(dd);
  const dt2 = document.createElement("dt");
  dt2.textContent = "Prompt";
  dl.append(dt2);
  const dd2 = document.createElement("dd");
  dd2.textContent = "Complete double so it returns twice its argument. Edit the source, then submit to run the tests.";
  dl.append(dd2);
  const dt3 = document.createElement("dt");
  dt3.textContent = "Feedback";
  dl.append(dt3);
  const dd3 = document.createElement("dd");
  dd3.textContent = "/docs/components/ocaml-playground/examples/double.test.ml";
  dl.append(dd3);
  const dt4 = document.createElement("dt");
  dt4.textContent = "Solution";
  dl.append(dt4);
  const dd4 = document.createElement("dd");
  dd4.textContent = "Return x * 2.";
  dl.append(dd4);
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
- To load a program, JSON project or Markdown exercise, set `src` to its URL.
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

#### External source (`src`)

`src` is the URL of a source file or a JSON project to edit. It is forwarded to the embedded playground or viewer. `test` is the separate test file used when submitting the current program.

The default is an empty string. Relative URLs are resolved from the containing document. Changing `src` loads a new exercise source and cancels the previous test report. A `.md` or `.markdown` file instead supplies the complete exercise as a definition list: **Title**, **Prompt**, **Solution**, plus **Program** (a fenced source block) or **Source** (a link to a program/project), **Query** and optionally **Feedback** (the test filename; **Test** remains a legacy alias). Without a test file, submission runs no tests and does not certify correctness. An optional **Context** link sets the original document base for resources in the prompt.

Results, printed messages, JavaScript console calls (including `console.log`, warnings and errors), DOM event messages and asynchronous errors appear directly in the rendered output. There is no separate console.

#### Exercise and tests

Set `src` to the learner's `.ml` file or project JSON and add an optional Feedback filename to an external `.test.ml` file. Use a description list for Title, Prompt, an optional Feedback test filename and Solution. The initial example intentionally fails; replace its function body with `x * 2` and submit again.

Tests execute after the current learner source in an isolated session. `test_equal` takes a label, expected value and actual value; `test_assert` takes a label and a condition. Each assertion is reported in the shared test-results table in Feedback. No assertions is an error, not a successful test run.

```ocaml
test_equal "Positive number" 6 (double 3);;
test_equal "Zero" 0 (double 0);;
test_assert "Negative number" (double (-2) = -4);;
```

#### OCaml execution

The engine is an OCaml 5.5.2 toplevel compiled with [Js_of_ocaml 6.5.0](https://ocsigen.org/js_of_ocaml/). The runtime and standard library are distributed with tp-components and loaded on demand; a CDN is not required. Sessions are independent, except for cells in the same notebook. When rebundling the library into an application, copy the distributed `runtimes/ocaml` directory into the application’s public assets at the deployment root. Keep its license and source files alongside the runtime.

Expressions display their value and inferred type. `print_endline` and `Printf.printf` write to the output. Type errors and exceptions do not discard earlier definitions. Use `;;` to separate successive toplevel phrases. Sources can also use ordinary `.ml` file syntax.

Browser bindings are available through `Js_of_ocaml`. Use `Tp_dom.document ()` and `Tp_dom.window ()` to access the containing interpreter page or the active project/cell preview. Standard OCaml calls such as `Dom.appendChild` and `Dom_html.addEventListener` work without preprocessing. PPX syntax such as `##` is not enabled. This browser runtime does not install arbitrary opam packages or provide operating-system processes. Run trusted code: browser bindings can modify the page, and a synchronous infinite loop can block it.

#### Optional test feedback

The Basic usage and Explicit Feedback file examples start with the same deliberate error in all six languages: `double(x)` computes `x + 1`. The tests check `double(3) = 6`, `double(0) = 0` and `double(-2) = -4`: all three initially fail, including zero. Change the calculation to `x * 2` and submit again; all three pass.

The **Explicit Feedback file** example provides the editable program directly in a `script` with its `tp/` language type. Its **Feedback** entry gives the test filename or path. It uses neither `src` nor a `test` attribute. Submit, correct `double`, then submit again to compare failing and passing results.

In the question's definition list, **Feedback** can contain the filename or path of an external test file. The file is optional. The existing `test` attribute and **Test** field are also accepted; the Feedback field takes precedence.

```html
<dt>Feedback</dt>
<dd>double.test.ml</dd>
```

In a Markdown exercise loaded with `src`:

```markdown
Feedback
: double.test.ml
```

Links are also accepted for compatibility. Relative filenames and links resolve from the document containing the question, or from the exercise file when it is loaded with `src`. Submit fetches the tests and runs them on a snapshot of the learner's current editor contents, including unsaved changes. It does not reload the initial program or use the Solution. Edits made while tests are loading belong to the next submission. Every submission starts a fresh test execution and replaces the previous report; Reset cancels an unfinished run.

Feedback displays the test results and final summary in the console, without an additional table. Scheme reports each test name and status, with failure details. Loading or execution errors are reported in Feedback. Without a test file, Submit displays “No tests provided.” and does not mark the answer as correct.

### Programming

#### From a programming language

Each program displays the **Basic usage** example for `tp-ocaml-playground-question`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/ocaml-playground-question/ocaml-playground-question.js"></script>
  ```

import
: ```js
  import "/path/to/components/ocaml-playground-question/ocaml-playground-question.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/ocaml-playground-question/ocaml-playground-question.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/ocaml-playground-question/examples/examples.html" }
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
@tp-dependency tp-ocaml-playground
@summary Edits and runs an OCaml project.
-->
<!--
@tp-dependency tp-question
@summary Base description-list container for question components.
-->

- [`<tp-console>`](#/components/console/index.md) : Displays structured console output.
- [`<tp-iframe>`](#/components/iframe/index.md) : Controlled iframe component.
- [`<tp-ocaml-playground>`](#/components/ocaml-playground/index.md) : Edits and runs an OCaml project.
- [`<tp-question>`](#/components/question/index.md) : Base description-list container for question components.

| Loaded on demand | Role |
| --- | --- |
| [`<tp-markdown>`](#/components/markdown/index.md) | Markdown rendering component. |

### External

<!--
@credit tp-utilities https://www.npmjs.com/package/@tp/tp-utilities
@summary Shared parsers, games and rendering utilities.
-->

- [tp-utilities](https://www.npmjs.com/package/@tp/tp-utilities) : Shared parsers, games and rendering utilities.
<!-- tp-docgen:dependencies:end -->
