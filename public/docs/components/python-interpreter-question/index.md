<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="python-interpreter-question" library="components" size="1.25em"></tp-icon> Python interpreter question

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-python-interpreter-question>` element presents and grades Python exercises in an interactive interpreter.

<!-- tp-docgen:introduction:start -->
<tp-python-interpreter-question query="double(3)" open="" src="/docs/components/python-interpreter-question/examples/double.py">
  <dl>
    <dt>Title</dt><dd>Double a number</dd>
    <dt>Prompt</dt><dd>Complete double so it returns twice its argument. Run the query to explore the program, then submit to run the tests.</dd>
    <dt>Feedback</dt><dd>/docs/components/python-interpreter-question/examples/double.test.py</dd>
    <dt>Solution</dt><dd>Return value * 2.</dd>
  </dl>
</tp-python-interpreter-question>
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-python-interpreter-question" src="/docs/components/python-interpreter-question/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::::: tp-tabs
no content
: ```html
  <tp-python-interpreter-question></tp-python-interpreter-question>
  ```

value attribute
: ```html
  <tp-python-interpreter-question value="def square(x):
      return x * x"></tp-python-interpreter-question>
  ```

internal HTML
: Place a description list (`<dl>`) directly inside `<tp-python-interpreter-question>`.

  ```html
  <tp-python-interpreter-question query="double(3)" open="" src="/docs/components/python-interpreter-question/examples/double.py">
    <dl>
      <dt>Title</dt><dd>Double a number</dd>
      <dt>Prompt</dt><dd>Complete double so it returns twice its argument. Run the query to explore the program, then submit to run the tests.</dd>
      <dt>Feedback</dt><dd>/docs/components/python-interpreter-question/examples/double.test.py</dd>
      <dt>Solution</dt><dd>Return value * 2.</dd>
    </dl>
  </tp-python-interpreter-question>
  ```

internal script
: ```html
  <tp-python-interpreter-question>
    <script type="tp/python">
      def square(x):
          return x * x
    </script>
  </tp-python-interpreter-question>
  ```

  The component also accepts `tp/python-interpreter-question` and `tp/tp-python-interpreter-question`.

external file
: ```html
  <tp-python-interpreter-question src="/docs/components/python-interpreter-question/examples/double.py"></tp-python-interpreter-question>
  ```

Javascript API
: ```js
  import "/components/python-interpreter-question/python-interpreter-question.js";

  const component = document.createElement("tp-python-interpreter-question");
  component.setAttribute("query", "double(3)");
  component.setAttribute("open", "");
  component.setAttribute("src", "/docs/components/python-interpreter-question/examples/double.py");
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
  dd2.textContent = "Complete double so it returns twice its argument. Run the query to explore the program, then submit to run the tests.";
  dl.append(dd2);
  const dt3 = document.createElement("dt");
  dt3.textContent = "Feedback";
  dl.append(dt3);
  const dd3 = document.createElement("dd");
  dd3.textContent = "/docs/components/python-interpreter-question/examples/double.test.py";
  dl.append(dd3);
  const dt4 = document.createElement("dt");
  dt4.textContent = "Solution";
  dl.append(dt4);
  const dd4 = document.createElement("dd");
  dd4.textContent = "Return value * 2.";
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
- To supply the initial query, set `query` to the query text.
- To display the numerical score in submission feedback, add the boolean `score` attribute.
- To load a program file or Markdown exercise, set `src` to its URL.
- To supply a legacy test file, set `test` to its URL.
- To limit the time allowed, set `timing` to a nonzero duration in `hh:mm:ss` format.
- To supply program inline, set `value` to its text.
- To use a specific API manifest for component help, set `data-tp-help-src` to the manifest URL.
- To resolve relative help links against a source document, set `data-tp-markdown-source` to the document URL.
- To control the text direction, set `dir` to `ltr`, `rtl` or `auto`.
- To identify the language of the component content, set `lang` to a language tag such as `fr`.

### Keyboard shortcuts

<kbd>Mod</kbd> means <kbd>Ctrl</kbd> on Windows and Linux, or <kbd>Cmd</kbd> on macOS.

- To reload modified source, then execute the query, press <kbd>Enter</kbd>/<kbd>Shift</kbd>+<kbd>Enter</kbd> in the query.
- To expand or collapse the question, press <kbd>Enter</kbd>/<kbd>Space</kbd> on the question title.

### Authoring

#### External source (`src`)

`src` is the URL of the initial program file. It takes precedence over `value` and an inline `script`; JSON projects are not accepted. The program is editable in the interpreter. `query` supplies the initial query. An optional Feedback filename supplies the test file; `test` is retained as an alternative.

The default is an empty string. Relative URLs are resolved from the containing document. Changing `src` loads a new exercise source and cancels the previous test report. A `.md` or `.markdown` file instead supplies the complete exercise as a definition list: **Title**, **Prompt**, **Solution**, plus **Program** (a fenced source block) or **Source** (a link to a program/project), **Query** and optionally **Feedback** (the test filename; **Test** remains a legacy alias). Without a test file, submission runs no tests and does not certify correctness. An optional **Context** link sets the original document base for resources in the prompt.

#### Program, query and tests

Set `src` to a program file and `query` to an initial query. Add a Feedback filename when automated tests are available. Alternatively supply the program with `value` or a `script` with the language's `tp/` type. The question's description list provides Title, Prompt, an optional Feedback test filename and Solution.

The interpreter opens in simple mode with its source editor and query field. Edit the program, then press <kbd>Enter</kbd> or <kbd>Shift</kbd>+<kbd>Enter</kbd> in the query to reload changed source and run it. A reload prints `> Program reloaded.`. Prolog retains Next solution, All solutions and Accept.

Submit runs the current program, including unsaved edits, against the external tests in a separate execution session. The exploratory query is not the grading criterion. Reset restores the original program and query and clears the test report. The initial example deliberately fails: complete `double`, experiment with a query and submit again. The test syntax is the same as for the corresponding playground question.

#### Optional test feedback

The Basic usage and Explicit Feedback file examples start with the same deliberate error in all six languages: `double(x)` computes `x + 1`. The tests check `double(3) = 6`, `double(0) = 0` and `double(-2) = -4`: all three initially fail, including zero. Change the calculation to `x * 2` and submit again; all three pass.

The **Explicit Feedback file** example provides the editable program directly in a `script` with its `tp/` language type. Its **Feedback** entry gives the test filename or path. It uses neither `src` nor a `test` attribute. Submit, correct `double`, then submit again to compare failing and passing results.

In the question's definition list, **Feedback** can contain the filename or path of an external test file. The file is optional. The existing `test` attribute and **Test** field are also accepted; the Feedback field takes precedence.

```html
<dt>Feedback</dt>
<dd>double.test.py</dd>
```

In a Markdown exercise loaded with `src`:

```markdown
Feedback
: double.test.py
```

Links are also accepted for compatibility. Relative filenames and links resolve from the document containing the question, or from the exercise file when it is loaded with `src`. Submit fetches the tests and runs them on a snapshot of the learner's current editor contents, including unsaved changes. It does not reload the initial program or use the Solution. Edits made while tests are loading belong to the next submission. Every submission starts a fresh test execution and replaces the previous report; Reset cancels an unfinished run.

Feedback displays the test results and final summary in the console, without an additional table. Each test occupies one console line: its name, status and a concise failure reason when applicable. A single final line summarizes the suite. Loading or execution errors are reported in Feedback. Without a test file, Submit displays “No tests provided.” and does not mark the answer as correct. The interpreter query remains a way to explore the program; it is not the test file.

### Programming

#### From a programming language

Each program displays the **Basic usage** example for `tp-python-interpreter-question`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/python-interpreter-question/python-interpreter-question.js"></script>
  ```

import
: ```js
  import "/path/to/components/python-interpreter-question/python-interpreter-question.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/python-interpreter-question/python-interpreter-question.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/python-interpreter-question/examples/examples.html" }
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
@tp-dependency tp-python
@summary Provides an interactive Python interpreter.
-->
<!--
@tp-dependency tp-python-playground
@summary Python playground component.
-->
<!--
@tp-dependency tp-question
@summary Base description-list container for question components.
-->

- [`<tp-console>`](#/components/console/index.md) : Displays structured console output.
- [`<tp-iframe>`](#/components/iframe/index.md) : Controlled iframe component.
- [`<tp-python>`](#/components/python/index.md) : Provides an interactive Python interpreter.
- [`<tp-python-playground>`](#/components/python-playground/index.md) : Python playground component.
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
