<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="timefield" library="components" size="1.25em"></tp-icon> Time field

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-timefield>` element collects a time within optional limits.

<!-- tp-docgen:introduction:start -->
<tp-timefield label="Time" value="14:30" clearable=""></tp-timefield>
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-timefield" src="/docs/components/timefield/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::::: tp-tabs
no content
: ```html
  <tp-timefield></tp-timefield>
  ```

value attribute
: ```html
  <tp-timefield value="14:30"></tp-timefield>
  ```

internal HTML
: This component does not use child HTML for its initial content.

internal script
: This component does not read its initial content from an internal script.

external file
: This component does not load its initial content from an external file.

Javascript API
: ```js
  import "/components/timefield/timefield.js";

  const component = document.createElement("tp-timefield");
  component.setAttribute("label", "Time");
  component.setAttribute("value", "14:30");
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
- To limit the selectable time range, set `max` to the maximum time in `HH:mm` or `HH:mm:ss` format.
- To limit the selectable time range, set `min` to the minimum time in `HH:mm` or `HH:mm:ss` format.
- To name the field in form data, set `name` to the field name.
- To show a hint when the field is empty, set `placeholder` to the hint text.
- To prevent value editing, add the boolean `readonly` attribute.
- To mark the field as required, add the boolean `required` attribute.
- To adjust the selectable time interval, set `step` to the step in seconds.
- To preselect a time, set `value` to a time in `HH:mm` or `HH:mm:ss` format.
- To use a specific API manifest for component help, set `data-tp-help-src` to the manifest URL.
- To resolve relative help links against a source document, set `data-tp-markdown-source` to the document URL.
- To control the text direction, set `dir` to `ltr`, `rtl` or `auto`.
- To identify the language of the component content, set `lang` to a language tag such as `fr`.

### Keyboard shortcuts

<kbd>Mod</kbd> means <kbd>Ctrl</kbd> on Windows and Linux, or <kbd>Cmd</kbd> on macOS.

- To clear the field, press <kbd>Enter</kbd>/<kbd>Space</kbd> on the clear button.

### Authoring

All fields use the same inline convention: `:tp-timefield:\`identifier\`{value="14:30" placeholder="…"}`. The inline content initializes `name` only; it never sets `id`, `label` or `value`. An explicit `name` takes precedence. Use `value` for initial content and `placeholder` for a hint; omitting `value` keeps the component's normal default. The HTML equivalent is `<tp-timefield name="identifier" value="14:30" placeholder="…"></tp-timefield>`.

Native date and time controls may ignore `placeholder` and show their browser-provided date/time hint instead.

Use `value`, `min`, and `max` with the native `HH:mm` or `HH:mm:ss` format. The browser displays and edits the time according to the user's locale. `step` expresses an interval in seconds and defaults to 60.

Set `label` to associate a visible label with the time input. `label-position` accepts `top`, `bottom`, `start`, and `end`. Add `clearable` to let the user remove the selected time. A required field displays a colored `*` after its label, or inside the start corner of the control when no label is present. Native form validation remains active in both cases.

#### Configuration

Add the boolean attribute `copy-code` to show a `tp-copy-code` button that copies the current value. It is hidden by default. The JavaScript property `copyCode` enables or disables it dynamically.

### Programming

#### Events and programmatic interactions

| Interaction | Result |
| --- | --- |
| Select or type a time | Updates `value` and emits `input`. |
| Commit the time | Emits `change`. |
| Select the clock button | Opens the browser's native time picker. |
| Select the clear button | Clears `value` and emits `input`, `change`, and `tp-timefield-clear`. |

#### From a programming language

Each program displays the **Basic usage** example for `tp-timefield`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/timefield/timefield.js"></script>
  ```

import
: ```js
  import "/path/to/components/timefield/timefield.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/timefield/timefield.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/timefield/examples/examples.html" }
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
