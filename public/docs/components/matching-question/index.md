<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="matching-question" library="components" size="1.25em"></tp-icon> Matching question

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-matching-question>` element presents and grades a question that matches related items across lists.

<!-- tp-docgen:introduction:start -->
<tp-matching-question>
  <dl>
    <dt>Title</dt><dd>English and French</dd>
    <dt>Prompt</dt><dd>Match each English expression with its French translation.</dd>
    <dt>Form</dt><dd>
      <ul><li>Hello</li><li>Thank you</li><li>Goodbye</li></ul>
      <ol><li>Bonjour</li><li>Merci</li><li>Au revoir</li></ol>
    </dd>
    <dt>Feedback</dt><dd>Distinguish greetings, thanks and farewells.</dd>
    <dt>Solution</dt><dd>Hello — Bonjour; Thank you — Merci; Goodbye — Au revoir.</dd>
  </dl>
</tp-matching-question>
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-matching-question" src="/docs/components/matching-question/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::::: tp-tabs
no content
: ```html
  <tp-matching-question></tp-matching-question>
  ```

value attribute
: This component does not use a `value` attribute for initial content.

internal HTML
: Place a description list (`<dl>`) directly inside `<tp-matching-question>`.

  ```html
  <tp-matching-question>
    <dl>
      <dt>Title</dt><dd>English and French</dd>
      <dt>Prompt</dt><dd>Match each English expression with its French translation.</dd>
      <dt>Form</dt><dd>
        <ul><li>Hello</li><li>Thank you</li><li>Goodbye</li></ul>
        <ol><li>Bonjour</li><li>Merci</li><li>Au revoir</li></ol>
      </dd>
      <dt>Feedback</dt><dd>Distinguish greetings, thanks and farewells.</dd>
      <dt>Solution</dt><dd>Hello — Bonjour; Thank you — Merci; Goodbye — Au revoir.</dd>
    </dl>
  </tp-matching-question>
  ```

internal script
: Use a child script of type `tp/matching-question` or `tp/tp-matching-question` containing a JSON question definition.

external file
: Set `src` to the URL of a question definition.

Javascript API
: ```js
  import "/components/matching-question/matching-question.js";

  const component = document.createElement("tp-matching-question");
  const dl = document.createElement("dl");
  const dt = document.createElement("dt");
  dt.textContent = "Title";
  dl.append(dt);
  const dd = document.createElement("dd");
  dd.textContent = "English and French";
  dl.append(dd);
  const dt2 = document.createElement("dt");
  dt2.textContent = "Prompt";
  dl.append(dt2);
  const dd2 = document.createElement("dd");
  dd2.textContent = "Match each English expression with its French translation.";
  dl.append(dd2);
  const dt3 = document.createElement("dt");
  dt3.textContent = "Form";
  dl.append(dt3);
  const dd3 = document.createElement("dd");
  const ul = document.createElement("ul");
  const li = document.createElement("li");
  li.textContent = "Hello";
  ul.append(li);
  const li2 = document.createElement("li");
  li2.textContent = "Thank you";
  ul.append(li2);
  const li3 = document.createElement("li");
  li3.textContent = "Goodbye";
  ul.append(li3);
  dd3.append(ul);
  const ol = document.createElement("ol");
  const li4 = document.createElement("li");
  li4.textContent = "Bonjour";
  ol.append(li4);
  const li5 = document.createElement("li");
  li5.textContent = "Merci";
  ol.append(li5);
  const li6 = document.createElement("li");
  li6.textContent = "Au revoir";
  ol.append(li6);
  dd3.append(ol);
  dl.append(dd3);
  const dt4 = document.createElement("dt");
  dt4.textContent = "Feedback";
  dl.append(dt4);
  const dd4 = document.createElement("dd");
  dd4.textContent = "Distinguish greetings, thanks and farewells.";
  dl.append(dd4);
  const dt5 = document.createElement("dt");
  dt5.textContent = "Solution";
  dl.append(dt5);
  const dd5 = document.createElement("dd");
  dd5.textContent = "Hello — Bonjour; Thank you — Merci; Goodbye — Au revoir.";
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
- To use the first list as column headings, add the boolean `heading` attribute.
- To choose how blanks accept answers, set `mode` to `opened`, `closed` or `mixed`.
- To open the question’s input or output panel, set `open` to `input`, `output` or `both`.
- To display the numerical score in submission feedback, add the boolean `score` attribute.
- To load a question definition, set `src` to its URL.
- To limit the time allowed, set `timing` to a nonzero duration in `hh:mm:ss` format.
- To use a specific API manifest for component help, set `data-tp-help-src` to the manifest URL.
- To resolve relative help links against a source document, set `data-tp-markdown-source` to the document URL.
- To control the text direction, set `dir` to `ltr`, `rtl` or `auto`.
- To identify the language of the component content, set `lang` to a language tag such as `fr`.

### Keyboard shortcuts

<kbd>Mod</kbd> means <kbd>Ctrl</kbd> on Windows and Linux, or <kbd>Cmd</kbd> on macOS.

- To cancel the pending selection without removing existing pairs, press <kbd>Escape</kbd> inside an item.

### Authoring

Add the inherited boolean `score` attribute to display the numerical grade. It is hidden by default; correction messages and explanations remain available.

Use the same description-list sections as [tp-question](../question/index.md): Title, Prompt, Form, Feedback and Solution. In Form, provide two or more nonempty direct `ul`/`ol` lists with equal numbers of `li` items. The author must order all lists correctly: first with first, second with second, and so on. An explicitly authored `tp-matching` is also accepted in Form. To title the columns, use a `dl` inside it: each `dt` is a heading and its following `dd` contains a `ul` or `ol`. A bare titled `dl` is also accepted. Each complete group contains one item per column; incomplete groups cannot be submitted.

The question automatically wraps bare lists in [tp-matching](../matching/index.md). Items may contain text, images, SVG, audio, video and `tp-*` components. The underlying form keeps the original rank of each item, so scoring is independent of presentation order. Use an unordered list followed by an ordered list in native markup to keep the two lists distinct without HTML passthrough.

Every list is independently shuffled on initialization and Reset by `tp-matching`. Randomization is always active; there is no `random` attribute. Reconnecting the same question preserves the current order and associations. A random shuffle can occasionally produce the same order.

An answer is correct only when every complete group joins equal original ranks across all columns. Wrong answers show general Feedback; fully correct answers show congratulations. The numerical grade is added only with `score` without repeating remedial feedback. Supply Solution explicitly; it is not generated from item contents. This is a learning activity, not a secure examination mechanism: expected pairings remain available in the authored content or source file.

The inherited `src` attribute can load a reviewed JSON definition at initialization. Use two or more equally sized arrays for `form`; their corresponding entries define the correct groups. Optional `headers` contains one heading per list, in the same order. Optional `markup` accepts `markdown` (default), `md`, `html` or `none` and applies to strings. Only load trusted HTML. Recreate or reload the question to change its source definition.

```json
{
  "title": "Translations",
  "prompt": "Match each word with its translation.",
  "markup": "none",
  "form": [["Hello", "Goodbye"], ["Bonjour", "Au revoir"]],
  "feedback": "Distinguish greetings and farewells.",
  "solution": "Hello — Bonjour; Goodbye — Au revoir."
}
```

#### Configuration

`src` selects the source format from the URL extension: `.json`, `.html`/`.htm`, `.md`/`.markdown`, `.rst`/`.rest`, or `.adoc`/`.asciidoc`. Extension matching ignores case, query parameters and fragments. URLs without a file extension retain the JSON behavior.

JSON uses this component's question schema. Other formats use the same definition list and native component syntax as an inline question, either as a bare definition list or inside the matching question component. For example, `src="/docs/exercises/general.md"` loads a Markdown definition. Attributes on the receiving question, such as `mode` and `partial`, remain authoritative. Changing `src` reloads the question; unsupported extensions and loading errors appear in the form.

With the boolean `heading` attribute (absent by default), the first list contains one title per following column. It is excluded from shuffling, associations and scoring; item ranks start at 1 in each remaining list. The title count must equal the number of columns, independently of their item count. Rich title content is preserved. Changing `heading` reinterprets the original lists and clears existing associations. A `dl` with named columns remains supported and already supplies its own headings.

The question passes `heading` to its internal `tp-matching`. With a JSON source, the first `form` array supplies titles when `heading` is present and no separate `headers` array is supplied.

```html
<tp-matching-question heading>
<dl><dt>Prompt</dt><dd>Match each expression with its translation.</dd><dt>Form</dt><dd>
<ul><li>English</li><li>French</li></ul>
<ul><li>Hello</li><li>Thank you</li><li>Goodbye</li></ul>
<ol><li>Bonjour</li><li>Merci</li><li>Au revoir</li></ol>
</dd><dt>Solution</dt><dd>Hello — Bonjour; Thank you — Merci; Goodbye — Au revoir.</dd></dl>
</tp-matching-question>
```

### Programming

#### Programming notes

The inherited `tp-question-submit` event exposes `event.detail.value` as an array of `{ left, right }` objects. Both ranks refer to the original author lists and are one-based. Only complete, changed responses emit this event, whether correct or incorrect. Read or restore the embedded `tp-matching.value` when needed; assigning it does not submit the question.

#### From a programming language

Each program displays the **Basic usage** example for `tp-matching-question`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/matching-question/matching-question.js"></script>
  ```

import
: ```js
  import "/path/to/components/matching-question/matching-question.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/matching-question/matching-question.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/matching-question/examples/examples.html" }
:::

<!-- -->
<!-- tp-docgen:dependencies:start -->
## Dependencies

All tp-components and external tools used by this component are loaded automatically by this component if they have not already been loaded by another component.

### Internal

<!--
@tp-dependency tp-callout
@summary Callout component for highlighted contextual content.
-->
<!--
@tp-dependency tp-matching
@summary Groups related items from two or more lists.
-->
<!--
@tp-dependency tp-question
@summary Base description-list container for question components.
-->

- [`<tp-callout>`](#/components/callout/index.md) : Callout component for highlighted contextual content.
- [`<tp-matching>`](#/components/matching/index.md) : Groups related items from two or more lists.
- [`<tp-question>`](#/components/question/index.md) : Base description-list container for question components.

### External

<!--
@credit Zod https://zod.dev/
@summary Runtime schema validation.
-->

- [Zod](https://zod.dev/) : Runtime schema validation.
<!-- tp-docgen:dependencies:end -->
