<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="datefield" library="components" size="1.25em"></tp-icon> Date field

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-datefield>` element collects a date within optional limits.

<!-- tp-docgen:introduction:start -->
<tp-datefield label="Date" value="2026-09-03" clearable=""></tp-datefield>
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-datefield" src="/docs/components/datefield/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::::: tp-tabs
no content
: ```html
  <tp-datefield></tp-datefield>
  ```

value attribute
: ```html
  <tp-datefield value="2026-09-03"></tp-datefield>
  ```

internal HTML
: This component does not use child HTML for its initial content.

internal script
: This component does not read its initial content from an internal script.

external file
: This component does not load its initial content from an external file.

Javascript API
: ```js
  import "/components/datefield/datefield.js";

  const component = document.createElement("tp-datefield");
  component.setAttribute("label", "Date");
  component.setAttribute("value", "2026-09-03");
  component.setAttribute("clearable", "");
  document.body.append(component);
  ```
:::::

### Initial configuration

- To suggest an autofill category to the browser, set `autocomplete` to a native autocomplete token.
- To show an embedded clear button while the field has a value, add the boolean `clearable` attribute.
- To show a button to copy the current value, add the boolean `copy-code` attribute.
- To disable the field and its action buttons, add the boolean `disabled` attribute.
- To display a label for the field, set `label` to the label text.
- To position the label, set `label-position` to `top`, `bottom`, `start` or `end`.
- To limit the selectable date range, set `max` to the maximum date in `YYYY-MM-DD` format.
- To limit the selectable date range, set `min` to the minimum date in `YYYY-MM-DD` format.
- To name the field in form data, set `name` to the field name.
- To show a hint when the field is empty, set `placeholder` to the hint text.
- To prevent value editing, add the boolean `readonly` attribute.
- To mark the field as required, add the boolean `required` attribute.
- To adjust the interval between selectable dates, set `step` to the number of days.
- To preselect a date, set `value` to the date in `YYYY-MM-DD` format.
- To use a specific API manifest for component help, set `data-tp-help-src` to the manifest URL.
- To resolve relative help links against a source document, set `data-tp-markdown-source` to the document URL.
- To control the text direction, set `dir` to `ltr`, `rtl` or `auto`.
- To identify the language of the component content, set `lang` to a language tag such as `fr`.

### Keyboard shortcuts

<kbd>Mod</kbd> means <kbd>Ctrl</kbd> on Windows and Linux, or <kbd>Cmd</kbd> on macOS.

- To clear the field, press <kbd>Enter</kbd>/<kbd>Space</kbd> on the clear button.

### Authoring

All fields use the same inline convention: `:tp-datefield:\`identifier\`{value="2026-10-05" placeholder="…"}`. The inline content initializes `name` only; it never sets `id`, `label` or `value`. An explicit `name` takes precedence. Use `value` for initial content and `placeholder` for a hint; omitting `value` keeps the component's normal default. The HTML equivalent is `<tp-datefield name="identifier" value="2026-10-05" placeholder="…"></tp-datefield>`.

Native date and time controls may ignore `placeholder` and show their browser-provided date/time hint instead.

Use `value`, `min`, and `max` with the native `YYYY-MM-DD` format. The browser displays and edits the date according to the user's locale. `step` expresses an interval in days.

Set `label` to associate a visible label with the date input. `label-position` accepts `top`, `bottom`, `start`, and `end`. Add `clearable` to let the user remove the selected date. A required field displays a colored `*` after its label, or inside the start corner of the control when no label is present. Native form validation remains active in both cases.

#### Configuration

Add the boolean attribute `copy-code` to show a `tp-copy-code` button that copies the current value. It is hidden by default. The JavaScript property `copyCode` enables or disables it dynamically.

### Programming

#### Events and programmatic interactions

| Interaction | Result |
| --- | --- |
| Select or type a date | Updates `value` and emits `input`. |
| Commit the date | Emits `change`. |
| Select the calendar button | Opens the browser's native date picker. |
| Select the clear button | Clears `value` and emits `input`, `change`, and `tp-datefield-clear`. |

#### From a programming language

Each program displays the **Basic usage** example for `tp-datefield`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/datefield/datefield.js"></script>
  ```

import
: ```js
  import "/path/to/components/datefield/datefield.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/datefield/datefield.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/datefield/examples/examples.html" }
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
@tp-dependency tp-icon-button
@summary Accessible icon button component.
-->

- [`<tp-base>`](#/components/base/index.md) : Shared base class for tp-* components.
- [`<tp-copy-code>`](#/components/copy-code/index.md) : Copy-to-clipboard button component.
- [`<tp-icon-button>`](#/components/icon-button/index.md) : Accessible icon button component.

### External

<!--
@summary No external dependency.
-->
No external dependency
<!-- tp-docgen:dependencies:end -->
