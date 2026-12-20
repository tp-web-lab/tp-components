<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="exercise" library="components" size="1.25em"></tp-icon> Exercise

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-exercise>` element groups a shared context and an ordered list of questions, with an optional countdown for the whole activity.

<!-- tp-docgen:introduction:start -->
<tp-exercise open="">
  <dl>
    <dt>Title</dt><dd>A day at the museum</dd>
    <dt>Context</dt><dd>The museum opens at 9 a.m. Admission costs 8 euros.</dd>
    <dt>Questions</dt><dd><ol class="questions">
      <li><tp-question open="input"><dl>
        <dt>Title</dt><dd>Opening time</dd>
        <dt>Prompt</dt><dd>When does the museum open?</dd>
        <dt>Form</dt><dd><tp-textfield label="Your answer"></tp-textfield></dd>
        <dt>Feedback</dt><dd>Compare your answer with the opening time in the context.</dd>
        <dt>Solution</dt><dd>At 9 a.m.</dd>
      </dl></tp-question></li>
      <li><tp-question open="input"><dl>
        <dt>Title</dt><dd>Admission</dd>
        <dt>Prompt</dt><dd>How much do two tickets cost?</dd>
        <dt>Form</dt><dd><tp-textfield label="Your answer"></tp-textfield></dd>
        <dt>Feedback</dt><dd>Multiply the price of one ticket by two.</dd>
        <dt>Solution</dt><dd>16 euros.</dd>
      </dl></tp-question></li>
    </ol></dd>
  </dl>
</tp-exercise>
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-exercise" src="/docs/components/exercise/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::::: tp-tabs
no content
: ```html
  <tp-exercise></tp-exercise>
  ```

value attribute
: This component does not use a `value` attribute for initial content.

internal HTML
: Place the description list directly inside the **`<tp-exercise>`** element.

  ```html
  <tp-exercise open="">
    <dl>
      <dt>Title</dt><dd>A day at the museum</dd>
      <dt>Context</dt><dd>The museum opens at 9 a.m. Admission costs 8 euros.</dd>
      <dt>Questions</dt><dd><ol class="questions">
        <li><tp-question open="input"><dl>
          <dt>Title</dt><dd>Opening time</dd>
          <dt>Prompt</dt><dd>When does the museum open?</dd>
          <dt>Form</dt><dd><tp-textfield label="Your answer"></tp-textfield></dd>
          <dt>Feedback</dt><dd>Compare your answer with the opening time in the context.</dd>
          <dt>Solution</dt><dd>At 9 a.m.</dd>
        </dl></tp-question></li>
        <li><tp-question open="input"><dl>
          <dt>Title</dt><dd>Admission</dd>
          <dt>Prompt</dt><dd>How much do two tickets cost?</dd>
          <dt>Form</dt><dd><tp-textfield label="Your answer"></tp-textfield></dd>
          <dt>Feedback</dt><dd>Multiply the price of one ticket by two.</dd>
          <dt>Solution</dt><dd>16 euros.</dd>
        </dl></tp-question></li>
      </ol></dd>
    </dl>
  </tp-exercise>
  ```

internal script
: This component does not read its initial content from an internal script.

external file
: Use `src` to load an HTML, Markdown, LaTeX, reStructuredText or AsciiDoc file. Provide the same definition list as for an inline exercise (Title, Context and Questions), optionally wrapped in `tp-exercise`. Set `open` and `timing` on the host.

  ```html
  <tp-exercise src="./exercises/reflection.md" open></tp-exercise>
  ```

Javascript API
: ```js
  import "/components/exercise/exercise.js";

  const component = document.createElement("tp-exercise");
  component.setAttribute("open", "");
  const dl = document.createElement("dl");
  const dt = document.createElement("dt");
  dt.textContent = "Title";
  dl.append(dt);
  const dd = document.createElement("dd");
  dd.textContent = "At the museum";
  dl.append(dd);
  const dt2 = document.createElement("dt");
  dt2.textContent = "Context";
  dl.append(dt2);
  const dd2 = document.createElement("dd");
  dd2.textContent = "Admission costs 8 euros.";
  dl.append(dd2);
  const dt3 = document.createElement("dt");
  dt3.textContent = "Questions";
  dl.append(dt3);
  const dd3 = document.createElement("dd");
  const ol = document.createElement("ol");
  const li = document.createElement("li");
  li.textContent = "How much do two tickets cost?";
  ol.append(li);
  dd3.append(ol);
  dl.append(dd3);
  component.append(dl);
  document.body.append(component);
  ```
:::::

### Initial configuration

- To expand the exercise on load, add the boolean `open` attribute.
- To limit the time allowed, set `timing` to a nonzero duration in `hh:mm:ss` format.
- To use a specific API manifest for component help, set `data-tp-help-src` to the manifest URL.
- To resolve relative help links against a source document, set `data-tp-markdown-source` to the document URL.
- To control the text direction, set `dir` to `ltr`, `rtl` or `auto`.
- To identify the language of the component content, set `lang` to a language tag such as `fr`.
- To load an exercise written in HTML, Markdown, LaTeX, reStructuredText or AsciiDoc, set `src` to its URL.

### Keyboard shortcuts

<kbd>Mod</kbd> means <kbd>Ctrl</kbd> on Windows and Linux, or <kbd>Cmd</kbd> on macOS.

- To expand or collapse the exercise, press <kbd>Enter</kbd>/<kbd>Space</kbd> on the summary.

### Authoring

Use a direct definition list with **Title**, **Context** and **Questions** entries. Put rich content in the Context description, and an ordered list of `tp-question` elements, specialized questions or nested `tp-exercise` elements in Questions. Questions and sub-exercises can be mixed in the same list. Each nested exercise has its own Title, Context, Questions, disclosure state and optional timer. The parent countdown gates the entire activity; collapsing a parent does not pause nested timers. The original content and question elements are retained. Each question handles its own submission, feedback and solution; the exercise does not combine scores or submit answers automatically.

The **Title** description supplies the summary beside the `exercise` icon from the `components` library. It supports rich content and defaults to Exercise when omitted. The exercise uses a native details/summary disclosure, initially collapsed unless the boolean `open` attribute is present. Collapsing it preserves answers and does not pause an active countdown.

Set `timing="00:05:00"` for a five-minute limit. As with questions, hours use two digits and minutes/seconds range from 00 to 59. Missing, invalid and zero durations disable timing. Start reveals the entire context and question list and begins a silent countdown. At expiry, the content is replaced by a message and Continue. Continue reveals the same content and answers without restarting the timer. Changing timing creates a new waiting session; removing it cancels the timer and reveals the content.

The exercise timer controls access to the whole activity. A verified correct answer gives access to that question’s solution immediately, including when the question has its own timer. All other questions keep their solutions locked until the exercise expires and Continue is selected. This shared restriction adds no timer to question headers. For nested exercises or questions with their own timer, all applicable deadlines must be released unless that question has a verified correct answer. Countdowns continue. Questions retain their optional timers; omit individual question timers when only a shared deadline is wanted. Removing and reconnecting the exercise starts a new waiting session.

### Programming

#### From a programming language

Each program displays the **Basic usage** example for `tp-exercise`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/exercise/exercise.js"></script>
  ```

import
: ```js
  import "/path/to/components/exercise/exercise.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/exercise/exercise.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/exercise/examples/examples.html" }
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
@tp-dependency tp-button
@summary Button component that supports native button and link rendering.
-->
<!--
@tp-dependency tp-icon
@summary SVG icon component with inline, URL, and registry sources.
-->
<!--
@tp-dependency tp-mask
@summary Replaces an anchored element with a message while active.
-->
<!--
@tp-dependency tp-question
@summary Base description-list container for question components.
-->
<!--
@tp-dependency tp-timer
@summary Countdown timer with stop control and optional ring.
-->

- [`<tp-base>`](#/components/base/index.md) : Shared base class for tp-* components.
- [`<tp-button>`](#/components/button/index.md) : Button component that supports native button and link rendering.
- [`<tp-icon>`](#/components/icon/index.md) : SVG icon component with inline, URL, and registry sources.
- [`<tp-mask>`](#/components/mask/index.md) : Replaces an anchored element with a message while active.
- [`<tp-question>`](#/components/question/index.md) : Base description-list container for question components.
- [`<tp-timer>`](#/components/timer/index.md) : Countdown timer with stop control and optional ring.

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
