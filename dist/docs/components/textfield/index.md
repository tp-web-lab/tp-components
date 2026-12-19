<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="textfield" library="components" size="1.25em"></tp-icon> Text field

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-textfield>` element provides a single-line and automatically growing multiline text field.

<!-- tp-docgen:introduction:start -->
<tp-textfield label="Single line" placeholder="Type some text..." clearable=""></tp-textfield>
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-textfield" src="/docs/components/textfield/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::::: tp-tabs
no content
: ```html
  <tp-textfield></tp-textfield>
  ```

value attribute
: ```html
  <tp-textfield value="Ada"></tp-textfield>
  ```

internal HTML
: This component does not use child HTML for its initial content.

internal script
: This component does not read its initial content from an internal script.

external file
: This component does not load its initial content from an external file.

Javascript API
: ```js
  import "/components/textfield/textfield.js";

  const component = document.createElement("tp-textfield");
  component.setAttribute("label", "Name");
  component.setAttribute("value", "Ada");
  document.body.append(component);
  ```
:::::

### Initial configuration

- To provide an accessible name, set `aria-label` to a short descriptive label.
- To suggest an autofill category to the browser, set `autocomplete` to a native autocomplete token.
- To show the clear button, add the boolean `clearable` attribute.
- To show a button to copy the current value, add the boolean `copy-code` attribute.
- To disable the field and its clear button, add the boolean `disabled` attribute.
- To display an icon before the label, set `icon` to its registered name.
- To choose the icon library, set `icon-library` to its registered name.
- To display a label for the field, set `label` to the label text.
- To position the label, set `label-position` to `top`, `bottom`, `start` or `end`.
- To use an automatically growing text area, add the boolean `multiline` attribute.
- To name the field in form data, set `name` to the field name.
- To show a hint when the field is empty, set `placeholder` to the hint text.
- To prevent value editing, add the boolean `readonly` attribute.
- To grade the full answer against a pattern, set `regexp` to the regular expression.
- To mark the field as required, add the boolean `required` attribute.
- To keep a minimum number of lines visible, set `rows` to the row count.
- To choose the native input type, set `type` to a type such as `email` or `password`.
- To prefill the field, set `value` to its initial text.
- To use a specific API manifest for component help, set `data-tp-help-src` to the manifest URL.
- To resolve relative help links against a source document, set `data-tp-markdown-source` to the document URL.
- To control the text direction, set `dir` to `ltr`, `rtl` or `auto`.
- To identify the language of the component content, set `lang` to a language tag such as `fr`.

### Keyboard shortcuts

<kbd>Mod</kbd> means <kbd>Ctrl</kbd> on Windows and Linux, or <kbd>Cmd</kbd> on macOS.

- To copy the current text to the clipboard, press <kbd>Enter</kbd>/<kbd>Space</kbd> on Copy code.
- To clear the field, press <kbd>Enter</kbd>/<kbd>Space</kbd> on the clear button.

### Authoring

All fields use the same inline convention: ``:tp-textfield:`identifier`{value="Ada" placeholder="…"}``. The inline content initializes `name` only; it never sets `id`, `label` or `value`. An explicit `name` takes precedence. Use `value` for initial content and `placeholder` for a hint; omitting `value` keeps the component's normal default. The HTML equivalent is `<tp-textfield name="identifier" value="Ada" placeholder="…"></tp-textfield>`.

Use the component without `multiline` for an inline native text input. Its default width reserves space for text and the trailing buttons (`calc(20ch + 5rem)`) and can be changed with `width`, `inline-size`, or `--tp-textfield-inline-size`. The `type` attribute accepts `text`, `email`, `password`, `search`, `tel`, and `url`.

Add `multiline` to create a textarea whose width fills its container and whose height follows its content. `rows` defines its initial minimum height.

`aria-label` is forwarded to the native input or textarea to give it an accessible name when no visible label is supplied. It does not display text. Prefer a visible `label` when possible; the example reads back the native attribute so you can verify its propagation.

[`autocomplete`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/autocomplete) guides browser autofill: `email` identifies an email address, `on` allows generic suggestions, and `off` requests that saved values not be suggested. Other tokens describe names, addresses and similar information. Suggestions depend on the browser, its settings and saved data, and may be unavailable in an embedded viewer; some browsers ignore `off` in particular cases. This is not a custom suggestion list, nor a validation rule. The example displays the hint actually received by the native input.

Set `icon` and optionally `icon-library` to display a prefix. A permanent `t` marker identifies the text field on the right. Add `clearable` to show the clear button beside it; without this attribute the button is hidden. When visible, the button is disabled if the field is empty, readonly or disabled.

Set `label` to display a visible label natively associated with the input or textarea. Selecting the label focuses its field. Use `label-position="top"`, `bottom`, `start`, or `end` to place it around the field; the default is `top`. The logical `start` and `end` positions follow the document writing direction.

A required field displays a colored `*` after its label. Without a label, the marker appears inside the start corner of the control. Native form validation remains active in both cases.

#### Configuration

Add the boolean attribute `copy-code` to show a `tp-copy-code` button that copies the current value. Copy buttons are hidden by default. The JavaScript property `copyCode` also enables or disables them dynamically.

#### Answer matching in open questions

Set `regexp="colou?r"` on a field in an open `tp-fill-blank-question` to accept either “color” or “colour”. Supply the expression without slash delimiters or flags. The question matches the whole trimmed response and applies its `case-sensitive` setting. Keep the expected solution in the question's Answers list for correction display. Without `regexp`, the question compares the trimmed response with that solution. An accepted wording variant receives a comment and the expected answer; differences only in ignored case or outer spaces do not add that comment. An invalid expression reports an author configuration error without grading the response. This attribute does not set native HTML `pattern` validation outside a question.

### Programming

#### Events and programmatic interactions

| Interaction | Result |
| --- | --- |
| Type in the field | Updates `value` and emits `input`. |
| <kbd>Ctrl</kbd>/<kbd>Command</kbd> + <kbd>Z</kbd> | Undoes the last native text edit. |
| <kbd>Ctrl</kbd>/<kbd>Command</kbd> + <kbd>Shift</kbd> + <kbd>Z</kbd>, or <kbd>Ctrl</kbd> + <kbd>Y</kbd> | Redoes the last undone text edit. |
| Commit the value | Emits `change`. |
| Select the clear button | Clears the value and emits `input`, `change`, and `tp-textfield-clear`. |
| Call `focus()` | Focuses the native input or textarea. |
| Call `select()` | Selects the complete value. |

#### From a programming language

Each program displays the **Basic usage** example for `tp-textfield`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/textfield/textfield.js"></script>
  ```

import
: ```js
  import "/path/to/components/textfield/textfield.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/textfield/textfield.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/textfield/examples/examples.html" }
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
@tp-dependency tp-copy-code
@summary Copy-to-clipboard button component.
-->
<!--
@tp-dependency tp-icon
@summary SVG icon component with inline, URL, and registry sources.
-->
<!--
@tp-dependency tp-icon-button
@summary Accessible icon button component.
-->

- [`<tp-base>`](#/components/base/index.md) : Shared base class for tp-* components.
- [`<tp-copy-code>`](#/components/copy-code/index.md) : Copy-to-clipboard button component.
- [`<tp-icon>`](#/components/icon/index.md) : SVG icon component with inline, URL, and registry sources.
- [`<tp-icon-button>`](#/components/icon-button/index.md) : Accessible icon button component.

### External

<!--
@summary No external dependency.
-->
No external dependency
<!-- tp-docgen:dependencies:end -->
