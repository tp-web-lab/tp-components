<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="multi-choice-question" library="components" size="1.25em"></tp-icon> Multi-choice question

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-multi-choice-question>` element presents and grades a question with multiple selectable answers.

<!-- tp-docgen:introduction:start -->
<tp-multi-choice-question answer="1,3,5" random="">
  <dl>
    <dt>Title</dt><dd>Web languages</dd>
    <dt>Prompt</dt><dd>Select the styling languages, including CSS preprocessors.</dd>
    <dt>Form</dt><dd><ul><li>CSS</li><li>HTML</li><li>Sass</li><li>JavaScript</li><li>Less</li></ul></dd>
    <dt>Feedback</dt><dd><ul><li>Correct. CSS describes presentation.</li><li>HTML structures content.</li><li>Correct. Sass is a CSS preprocessor.</li><li>JavaScript is a programming language.</li><li>Correct. Less is a CSS preprocessor.</li></ul></dd>
    <dt>Solution</dt><dd>CSS, Sass and Less are used to define styles.</dd>
  </dl>
</tp-multi-choice-question>
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-multi-choice-question" src="/docs/components/multi-choice-question/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::::: tp-tabs
no content
: ```html
  <tp-multi-choice-question></tp-multi-choice-question>
  ```

value attribute
: Set `value` to a comma-separated list of 1-based option indexes to preselect answers.

internal HTML
: Place a description list (`<dl>`) directly inside `<tp-multi-choice-question>`.

  ```html
  <tp-multi-choice-question answer="1,3,5" random="">
    <dl>
      <dt>Title</dt><dd>Web languages</dd>
      <dt>Prompt</dt><dd>Select the styling languages, including CSS preprocessors.</dd>
      <dt>Form</dt><dd><ul><li>CSS</li><li>HTML</li><li>Sass</li><li>JavaScript</li><li>Less</li></ul></dd>
      <dt>Feedback</dt><dd><ul><li>Correct. CSS describes presentation.</li><li>HTML structures content.</li><li>Correct. Sass is a CSS preprocessor.</li><li>JavaScript is a programming language.</li><li>Correct. Less is a CSS preprocessor.</li></ul></dd>
      <dt>Solution</dt><dd>CSS, Sass and Less are used to define styles.</dd>
    </dl>
  </tp-multi-choice-question>
  ```

internal script
: Use a child script of type `tp/multi-choice-question` or `tp/tp-multi-choice-question` containing a JSON question definition.

external file
: ```html
  <tp-multi-choice-question src="/docs/components/multi-choice-question/examples/attributes-src-file1.json"></tp-multi-choice-question>
  ```

Javascript API
: ```js
  import "/components/multi-choice-question/multi-choice-question.js";

  const component = document.createElement("tp-multi-choice-question");
  component.setAttribute("answer", "1,3,5");
  component.setAttribute("random", "");
  const dl = document.createElement("dl");
  const dt = document.createElement("dt");
  dt.textContent = "Title";
  dl.append(dt);
  const dd = document.createElement("dd");
  dd.textContent = "Web languages";
  dl.append(dd);
  const dt2 = document.createElement("dt");
  dt2.textContent = "Prompt";
  dl.append(dt2);
  const dd2 = document.createElement("dd");
  dd2.textContent = "Select the styling languages, including CSS preprocessors.";
  dl.append(dd2);
  const dt3 = document.createElement("dt");
  dt3.textContent = "Form";
  dl.append(dt3);
  const dd3 = document.createElement("dd");
  const ul = document.createElement("ul");
  const li = document.createElement("li");
  li.textContent = "CSS";
  ul.append(li);
  const li2 = document.createElement("li");
  li2.textContent = "HTML";
  ul.append(li2);
  const li3 = document.createElement("li");
  li3.textContent = "Sass";
  ul.append(li3);
  const li4 = document.createElement("li");
  li4.textContent = "JavaScript";
  ul.append(li4);
  const li5 = document.createElement("li");
  li5.textContent = "Less";
  ul.append(li5);
  dd3.append(ul);
  dl.append(dd3);
  const dt4 = document.createElement("dt");
  dt4.textContent = "Feedback";
  dl.append(dt4);
  const dd4 = document.createElement("dd");
  const ul2 = document.createElement("ul");
  const li6 = document.createElement("li");
  li6.textContent = "Correct. CSS describes presentation.";
  ul2.append(li6);
  const li7 = document.createElement("li");
  li7.textContent = "HTML structures content.";
  ul2.append(li7);
  const li8 = document.createElement("li");
  li8.textContent = "Correct. Sass is a CSS preprocessor.";
  ul2.append(li8);
  const li9 = document.createElement("li");
  li9.textContent = "JavaScript is a programming language.";
  ul2.append(li9);
  const li10 = document.createElement("li");
  li10.textContent = "Correct. Less is a CSS preprocessor.";
  ul2.append(li10);
  dd4.append(ul2);
  dl.append(dd4);
  const dt5 = document.createElement("dt");
  dt5.textContent = "Solution";
  dl.append(dt5);
  const dd5 = document.createElement("dd");
  dd5.textContent = "CSS, Sass and Less are used to define styles.";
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
- To identify the correct answers, set `answer` to their comma-separated 1-based indexes in the original list.
- To choose how blanks accept answers, set `mode` to `opened`, `closed` or `mixed`.
- To name the field in form data, set `name` to the field name.
- To open the question’s input or output panel, set `open` to `input`, `output` or `both`.
- To choose the layout direction, set `orientation` to `horizontal` or `vertical`.
- To shuffle items on connection and reset, add the boolean `random` attribute.
- To display the numerical score in submission feedback, add the boolean `score` attribute.
- To load a question definition, set `src` to its URL.
- To limit the time allowed, set `timing` to a nonzero duration in `hh:mm:ss` format.
- To preselect several options, set `value` to comma-separated 1-based indexes such as `1,3`.
- To use a specific API manifest for component help, set `data-tp-help-src` to the manifest URL.
- To resolve relative help links against a source document, set `data-tp-markdown-source` to the document URL.
- To control the text direction, set `dir` to `ltr`, `rtl` or `auto`.
- To identify the language of the component content, set `lang` to a language tag such as `fr`.

### Keyboard shortcuts

<kbd>Mod</kbd> means <kbd>Ctrl</kbd> on Windows and Linux, or <kbd>Cmd</kbd> on macOS.

- To submit the selected answers, press <kbd>Enter</kbd>/<kbd>Space</kbd> on the Submit button.
- To toggle the focused answer, press <kbd>Space</kbd> in a multiple-choice question.

### Authoring

Add the inherited boolean `score` attribute to display the numerical grade. It is hidden by default; correction messages and explanations remain available.

Submitting without selecting a checkbox is allowed. Use `answer=""` when none of the choices is correct (or `attributes.answer: []` / `""` in an external JSON file). An empty submission is graded normally and counts as an attempt. Single-choice questions still require one selected answer.

The `answer` attribute contains comma-separated, one-based indexes in the original list order. Add `random` to shuffle choices.

```html
<tp-multi-choice-question answer="1,3">
  <dl>
    <dt>Title</dt><dd>Web languages</dd>
    <dt>Prompt</dt><dd>Select the styling languages.</dd>
    <dt>Form</dt><dd><ul><li>CSS</li><li>HTML</li><li>Sass</li></ul></dd>
    <dt>Feedback</dt><dd><ul><li>Correct.</li><li>HTML structures content.</li><li>Correct.</li></ul></dd>
    <dt>Solution</dt><dd>CSS and Sass</dd>
  </dl>
</tp-multi-choice-question>
```

#### Configuration

`src` selects the source format from the URL extension: `.json`, `.html`/`.htm`, `.md`/`.markdown`, `.rst`/`.rest`, or `.adoc`/`.asciidoc`. Extension matching ignores case, query parameters and fragments. URLs without a file extension retain the JSON behavior.

JSON uses this component's question schema. Other formats use the same definition list and native component syntax as an inline question, either as a bare definition list or inside the matching question component. For example, `src="/docs/exercises/general.md"` loads a Markdown definition. Attributes on the receiving question, such as `mode` and `partial`, remain authoritative. Changing `src` reloads the question; unsupported extensions and loading errors appear in the form.

### Programming

#### From a programming language

Each program displays the **Basic usage** example for `tp-multi-choice-question`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/multi-choice-question/multi-choice-question.js"></script>
  ```

import
: ```js
  import "/path/to/components/multi-choice-question/multi-choice-question.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/multi-choice-question/multi-choice-question.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/multi-choice-question/examples/examples.html" }
:::

<!-- -->
<!-- tp-docgen:dependencies:start -->
## Dependencies

All tp-components and external tools used by this component are loaded automatically by this component if they have not already been loaded by another component.

### Internal

<!--
@tp-dependency tp-checkbox-list
@summary Transforms a list into a group of checkboxes.
-->
<!--
@tp-dependency tp-markdown
@summary Markdown rendering component.
-->
<!--
@tp-dependency tp-question
@summary Base description-list container for question components.
-->

- [`<tp-checkbox-list>`](#/components/checkbox-list/index.md) : Transforms a list into a group of checkboxes.
- [`<tp-markdown>`](#/components/markdown/index.md) : Markdown rendering component.
- [`<tp-question>`](#/components/question/index.md) : Base description-list container for question components.

### External

<!--
@credit Zod https://zod.dev/
@summary Runtime schema validation.
-->

- [Zod](https://zod.dev/) : Runtime schema validation.
<!-- tp-docgen:dependencies:end -->
