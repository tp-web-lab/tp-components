<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="single-choice-question" library="components" size="1.25em"></tp-icon> Single-choice question

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-single-choice-question>` element presents and grades a question with one selectable answer.

<!-- tp-docgen:introduction:start -->
<tp-single-choice-question answer="1" random="">
    <dl>
      <dt>Title</dt><dd>Geography</dd>
      <dt>Prompt</dt><dd>What is the capital of France?</dd>
      <dt>Form</dt><dd><ul><li>Paris</li><li>London</li><li>Berlin</li></ul></dd>
      <dt>Feedback</dt><dd><ul><li>Correct.</li><li>London is in the UK.</li><li>Berlin is in Germany.</li></ul></dd>
      <dt>Solution</dt><dd>Paris</dd>
    </dl>
  </tp-single-choice-question>
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-single-choice-question" src="/docs/components/single-choice-question/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::::: tp-tabs
no content
: ```html
  <tp-single-choice-question></tp-single-choice-question>
  ```

value attribute
: Set `value` to the 1-based index of an option to preselect an answer.

internal HTML
: Place a description list (`<dl>`) directly inside `<tp-single-choice-question>`.

  ```html
  <tp-single-choice-question answer="1" random="">
      <dl>
        <dt>Title</dt><dd>Geography</dd>
        <dt>Prompt</dt><dd>What is the capital of France?</dd>
        <dt>Form</dt><dd><ul><li>Paris</li><li>London</li><li>Berlin</li></ul></dd>
        <dt>Feedback</dt><dd><ul><li>Correct.</li><li>London is in the UK.</li><li>Berlin is in Germany.</li></ul></dd>
        <dt>Solution</dt><dd>Paris</dd>
      </dl>
    </tp-single-choice-question>
  ```

internal script
: Use a child script of type `tp/single-choice-question` or `tp/tp-single-choice-question` containing a JSON question definition.

external file
: ```html
  <tp-single-choice-question src="/docs/components/single-choice-question/examples/attributes-src-file1.json"></tp-single-choice-question>
  ```

Javascript API
: ```js
  import "/components/single-choice-question/single-choice-question.js";

  const component = document.createElement("tp-single-choice-question");
  component.setAttribute("answer", "1");
  component.setAttribute("random", "");
  const dl = document.createElement("dl");
  const dt = document.createElement("dt");
  dt.textContent = "Title";
  dl.append(dt);
  const dd = document.createElement("dd");
  dd.textContent = "Geography";
  dl.append(dd);
  const dt2 = document.createElement("dt");
  dt2.textContent = "Prompt";
  dl.append(dt2);
  const dd2 = document.createElement("dd");
  dd2.textContent = "What is the capital of France?";
  dl.append(dd2);
  const dt3 = document.createElement("dt");
  dt3.textContent = "Form";
  dl.append(dt3);
  const dd3 = document.createElement("dd");
  const ul = document.createElement("ul");
  const li = document.createElement("li");
  li.textContent = "Paris";
  ul.append(li);
  const li2 = document.createElement("li");
  li2.textContent = "London";
  ul.append(li2);
  const li3 = document.createElement("li");
  li3.textContent = "Berlin";
  ul.append(li3);
  dd3.append(ul);
  dl.append(dd3);
  const dt4 = document.createElement("dt");
  dt4.textContent = "Feedback";
  dl.append(dt4);
  const dd4 = document.createElement("dd");
  const ul2 = document.createElement("ul");
  const li4 = document.createElement("li");
  li4.textContent = "Correct.";
  ul2.append(li4);
  const li5 = document.createElement("li");
  li5.textContent = "London is in the UK.";
  ul2.append(li5);
  const li6 = document.createElement("li");
  li6.textContent = "Berlin is in Germany.";
  ul2.append(li6);
  dd4.append(ul2);
  dl.append(dd4);
  const dt5 = document.createElement("dt");
  dt5.textContent = "Solution";
  dl.append(dt5);
  const dd5 = document.createElement("dd");
  dd5.textContent = "Paris";
  dl.append(dd5);
  component.append(dl);
  document.body.append(component);
  ```
:::::

### Initial configuration

- To allow sending AI prompts to the selected provider, add the boolean `ai-api` attribute.
- To choose an AI provider and model, set `ai-assistant` to a provider name or a `provider/model` pair.
- To load a saved Markdown explanation, set `ai-explanation-src` to its URL.
- To enable AI explanations for solutions, set `ai-help` to a supported assistance mode such as `solution`.
- To identify the correct answer, set `answer` to its 1-based index in the original list.
- To choose how blanks accept answers, set `mode` to `opened`, `closed` or `mixed`.
- To name the field in form data, set `name` to the field name.
- To open the question’s input or output panel, set `open` to `input`, `output` or `both`.
- To choose the layout direction, set `orientation` to `horizontal` or `vertical`.
- To shuffle items on connection and reset, add the boolean `random` attribute.
- To display the numerical score in submission feedback, add the boolean `score` attribute.
- To load a question definition, set `src` to its URL.
- To limit the time allowed, set `timing` to a nonzero duration in `hh:mm:ss` format.
- To preselect an answer, set `value` to its 1-based index.
- To use a specific API manifest for component help, set `data-tp-help-src` to the manifest URL.
- To resolve relative help links against a source document, set `data-tp-markdown-source` to the document URL.
- To control the text direction, set `dir` to `ltr`, `rtl` or `auto`.
- To identify the language of the component content, set `lang` to a language tag such as `fr`.

### Keyboard shortcuts

<kbd>Mod</kbd> means <kbd>Ctrl</kbd> on Windows and Linux, or <kbd>Cmd</kbd> on macOS.

- To submit the selected answers, press <kbd>Enter</kbd>/<kbd>Space</kbd> on the Submit button.

### Authoring

Add the inherited boolean `score` attribute to display the numerical grade. It is hidden by default; correction messages and explanations remain available.

The `answer` attribute is the one-based index of the correct item in the original list. Add `random` to shuffle choices. Each choice keeps its original answer and feedback association after shuffling, resetting or moving the question into an exercise. The selected choice’s authored feedback is shown for both correct and incorrect answers.

```html
<tp-single-choice-question answer="1">
  <dl>
    <dt>Title</dt><dd>Geography</dd>
    <dt>Prompt</dt><dd>What is the capital of France?</dd>
    <dt>Form</dt><dd><ul><li>Paris</li><li>London</li><li>Berlin</li></ul></dd>
    <dt>Feedback</dt><dd><ul><li>Correct.</li><li>London is in the UK.</li><li>Berlin is in Germany.</li></ul></dd>
    <dt>Solution</dt><dd>Paris</dd>
  </dl>
</tp-single-choice-question>
```

#### Configuration

`src` selects the source format from the URL extension: `.json`, `.html`/`.htm`, `.md`/`.markdown`, `.rst`/`.rest`, or `.adoc`/`.asciidoc`. Extension matching ignores case, query parameters and fragments. URLs without a file extension retain the JSON behavior.

JSON uses this component's question schema. Other formats use the same definition list and native component syntax as an inline question, either as a bare definition list or inside the matching question component. For example, `src="/docs/exercises/general.md"` loads a Markdown definition. Attributes on the receiving question, such as `mode` and `partial`, remain authoritative. Changing `src` reloads the question; unsupported extensions and loading errors appear in the form.

### Programming

#### From a programming language

Each program displays the **Basic usage** example for `tp-single-choice-question`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/single-choice-question/single-choice-question.js"></script>
  ```

import
: ```js
  import "/path/to/components/single-choice-question/single-choice-question.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/single-choice-question/single-choice-question.js";
  ```
:::

<!-- -->
## Examples

All three examples use `random`: choices are shuffled when the question initializes and after each reset. The `answer` index always refers to the original authored order, not the displayed order.

::: tp-markup-converter { lite src="/docs/components/single-choice-question/examples/examples.html" }
:::

<!-- -->
<!-- tp-docgen:dependencies:start -->
## Dependencies

All tp-components and external tools used by this component are loaded automatically by this component if they have not already been loaded by another component.

### Internal

<!--
@tp-dependency tp-markdown
@summary Markdown rendering component.
-->
<!--
@tp-dependency tp-question
@summary Base description-list container for question components.
-->
<!--
@tp-dependency tp-radio-list
@summary Transforms a list into a group of radio buttons.
-->

- [`<tp-markdown>`](#/components/markdown/index.md) : Markdown rendering component.
- [`<tp-question>`](#/components/question/index.md) : Base description-list container for question components.
- [`<tp-radio-list>`](#/components/radio-list/index.md) : Transforms a list into a group of radio buttons.

### External

<!--
@credit Zod https://zod.dev/
@summary Runtime schema validation.
-->

- [Zod](https://zod.dev/) : Runtime schema validation.
<!-- tp-docgen:dependencies:end -->
