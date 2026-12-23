<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="blank" library="components" size="1.25em"></tp-icon> Blank

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-blank>` element provides an answer slot for text, images or drawings.

<!-- tp-docgen:introduction:start -->
<tp-fill-blank-question mode="closed">
  <dl>
    <dt>Title</dt><dd>Match the answers</dd>
    <dt>Prompt</dt><dd>Choose an answer for each blank.</dd>
    <dt>Answers</dt>
    <dd><ol>
      <li>Paris</li>
      <li><svg xmlns="http://www.w3.org/2000/svg" width="48" height="40" viewBox="0 0 48 40" role="img" aria-label="Triangle"><path d="M24 3 45 37H3Z" fill="none" stroke="currentColor" stroke-width="3"></path></svg></li>
      <li><img src="/docs/medias/logos/logo-tp.svg" alt="tp-components logo" width="40" height="40"></li>
    </ol></dd>
    <dt>Form</dt>
    <dd>
      <p>The capital of France: <tp-blank name="capital" aria-label="Capital of France"></tp-blank></p>
      <p>A shape with three sides: <tp-blank name="shape" aria-label="Three-sided shape"></tp-blank></p>
      <p>The library logo: <tp-blank name="logo" aria-label="Library logo"></tp-blank></p>
    </dd>
    <dt>Feedback</dt><dd>Match each answer to its description.</dd>
    <dt>Solution</dt><dd>Paris; the triangle; the tp-components logo.</dd>
  </dl>
</tp-fill-blank-question>
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-blank" src="/docs/components/blank/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::::: tp-tabs
no content
: ```html
  <tp-blank></tp-blank>
  ```

value attribute
: This component does not use a `value` attribute for initial content; assign the answer through the JavaScript `value` property.

internal HTML
: This component does not use child HTML for its initial content.

internal script
: This component does not read its initial content from an internal script.

external file
: This component does not load its initial content from an external file.

Javascript API
: ```js
  import "/components/blank/blank.js";

  const component = document.createElement("tp-blank");
  component.setAttribute("name", "capital");
  component.value = "Paris";
  document.body.append(component);
  ```
:::::

### Initial configuration

- To provide an accessible name, set `aria-label` to a short descriptive label.
- To use an answer-bank destination unless the question overrides the mode, add the boolean `closed` attribute.
- To disable interaction, add the boolean `disabled` attribute.
- To name the field in form data, set `name` to the field name.
- To show a hint when the field is empty, set `placeholder` to the hint text.
- To choose an input type for the blank, set `type` to `text`, `number`, `math`, `date` or `time`.
- To suggest autofill for a compatible open field, set `autocomplete` to a native autocomplete token.
- To offer copying in a compatible open field, add the boolean `copy-code` attribute.
- To prefix an open text field with an icon, set `icon` to the icon name.
- To choose the library for the prefix icon, set `icon-library` to its registered name.
- To label the open field, set `label` to the visible label text.
- To position the open field’s label, set `label-position` to `top`, `bottom`, `start` or `end`.
- To offer suggestions or range ticks on a number field, set `list` to the ID of a datalist.
- To offer a visual LaTeX editor in a math blank, add the boolean `mathlive` attribute.
- To limit a number, date or time blank, set `max` to the largest allowed value in the field’s format.
- To limit a number, date or time blank, set `min` to the smallest allowed value in the field’s format.
- To choose the notation of an open math blank, set `mode` to `latexmath` or `asciimath`.
- To allow multiple lines in a text or math blank, add the boolean `multiline` attribute.
- To open the rendered formula preview in a math blank, add the boolean `preview` attribute.
- To display a numeric answer as a slider, add the boolean `range` attribute.
- To prevent editing an open answer, add the boolean `readonly` attribute.
- To grade an open text answer against a pattern, set `regexp` to the full-answer regular expression.
- To require an answer in an open field that supports validation, add the boolean `required` attribute.
- To set the minimum height of a multiline field, set `rows` to the number of lines.
- To set the interval between numbers, dates or times, set `step` to an increment in numeric units, days or seconds respectively.
- To use a specific API manifest for component help, set `data-tp-help-src` to the manifest URL.
- To resolve relative help links against a source document, set `data-tp-markdown-source` to the document URL.
- To control the text direction, set `dir` to `ltr`, `rtl` or `auto`.
- To identify the language of the component content, set `lang` to a language tag such as `fr`.
- To mark each slider step in a numeric blank, add `dots` with `range`.
- To use compact field controls, add `lite`.

### Keyboard shortcuts

<kbd>Mod</kbd> means <kbd>Ctrl</kbd> on Windows and Linux, or <kbd>Cmd</kbd> on macOS.

- To move from the blank to the answer bank, press <kbd>ArrowRight</kbd>.
- To assign the chosen answer to the highlighted blank, press <kbd>Enter</kbd>/<kbd>Space</kbd>.
- To clear the focused blank, press <kbd>Delete</kbd>/<kbd>Backspace</kbd>.
- To choose an answer, press <kbd>ArrowUp</kbd>/<kbd>ArrowDown</kbd> in the answer bank.
- To cancel the pending answer selection, press <kbd>Escape</kbd>.

### Authoring

- To clear an open answer, use the built-in clear button; the editor enables `clearable` automatically.
- To initialize the answer, set the JavaScript `value` property; the HTML attribute is not forwarded to the field.

A dashed border distinguishes a closed-answer blank from editable fields. Its trailing controls show a clear button followed by `…`; they stay visible alongside assigned text, SVG or image content. Clearing a blank releases its answer in the bank. The clear button is disabled when the blank is empty or disabled.

The bottom border stays 2px thick: neutral when empty and brand-colored when filled. Set `--tp-blank-filled-border-color` to override the filled color, for example `var(--tp-success-stroke-mid)` or `var(--tp-danger-stroke-mid)` when grading answers. Clearing the blank restores its neutral border. The color change indicates that an answer is present; it does not grade the answer.

Use `tp-blank closed` for a closed-answer destination. Without `closed`, the blank creates an editable field. Answer nodes are placed directly inside `tp-blank`, without a button wrapper: SVG formulas retain their natural rendering. The blank itself receives keyboard focus and uses shared design tokens for its outline.

In `tp-fill-blank-question mode="closed"`, write the correct answers in an `Answers` section containing an ordered list. The first item belongs to the first blank, and so on. No author-supplied identifier is required. The answer bank is shuffled, but each item's **one-based original rank** is retained as the rich blank's `value`. The display is cloned from the corresponding list item, so text, SVG formulas and images are supported without comparing their markup.

Use one answer per blank. Give SVGs an accessible name (`role="img"` and `aria-label`) and images an `alt`. Avoid scripts, interactive controls and duplicate document IDs in answer content. Visually identical items still have distinct ranks: do not use indistinguishable alternatives when rank determines correctness.

The question's `mode` attribute accepts `opened`, `closed`, or `mixed` (the default). `closed` closes every blank; `opened` opens every blank; `mixed` follows each blank's boolean `closed` attribute. Overrides never modify the local attributes. Empty or invalid question values fall back to `mixed`; migrate the former boolean question syntax to `mode="closed"`.

Every field generated by an open blank has `clearable`, so students can clear their answer without an additional author attribute.

An open blank uses `type="text"` by default. The other types are `number`, `math`, `date`, and `time`, creating the corresponding `tp-TYPEfield`. Compatible field attributes such as `placeholder`, `label`, `clearable`, `regexp`, `mathlive`, `min`, `max`, and `step` are forwarded, including later changes. `type`, `closed`, and the blank's identity stay on the wrapper; `value` does not prefill the student's answer. A mathematical blank uses LaTeX inside a question.

Keep the expected answers in the question's ordered `Answers` list, including answers to open blanks. Only closed blanks contribute choices to the bank. Text is trimmed and compared, or matched against a full-answer `regexp`; mathematical answers use CortexJS; numbers use numerical equality; dates and times use the field's normalized value. Numeric `step` is an input constraint, not a grading tolerance.

### Programming

#### Programmatic use

```ts
const blank = document.querySelector('tp-blank');
if (blank) {
  blank.setAnswer('1', document.createTextNode('Paris'));
  // For SVG or images, pass an existing Node instead of a text node.
  blank.clear();
}
```

`setAnswer()` clones the supplied node and emits a bubbling `input` event. `clear()` empties the blank and emits the same event. Assigning `value` programmatically is silent; a previously assigned value restores its associated visual content. Unknown values display as plain text. `tp-fill-blank` includes the value under `name` in its `FormData` and clears the display on reset.

#### From a programming language

Each program displays the **Basic usage** example for `tp-blank`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/blank/blank.js"></script>
  ```

import
: ```js
  import "/path/to/components/blank/blank.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/blank/blank.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/blank/examples/examples.html" }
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
@tp-dependency tp-datefield
@summary Native date field with labels, constraints, picker access, and clearing.
-->
<!--
@tp-dependency tp-icon-button
@summary Accessible icon button component.
-->
<!--
@tp-dependency tp-mathfield
@summary Mathematical expression field with live LaTeX or AsciiMath rendering.
-->
<!--
@tp-dependency tp-numberfield
@summary Numeric field with an optional native range slider.
-->
<!--
@tp-dependency tp-textfield
@summary Single-line and automatically growing multiline text field.
-->
<!--
@tp-dependency tp-timefield
@summary Native time field with labels, constraints, picker access, and clearing.
-->

- [`<tp-base>`](#/components/base/index.md) : Shared base class for tp-* components.
- [`<tp-datefield>`](#/components/datefield/index.md) : Native date field with labels, constraints, picker access, and clearing.
- [`<tp-icon-button>`](#/components/icon-button/index.md) : Accessible icon button component.
- [`<tp-mathfield>`](#/components/mathfield/index.md) : Mathematical expression field with live LaTeX or AsciiMath rendering.
- [`<tp-numberfield>`](#/components/numberfield/index.md) : Numeric field with an optional native range slider.
- [`<tp-textfield>`](#/components/textfield/index.md) : Single-line and automatically growing multiline text field.
- [`<tp-timefield>`](#/components/timefield/index.md) : Native time field with labels, constraints, picker access, and clearing.

### External

<!--
@summary No external dependency.
-->
No external dependency
<!-- tp-docgen:dependencies:end -->
