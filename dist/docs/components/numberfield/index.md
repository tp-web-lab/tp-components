<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="numberfield" library="components" size="1.25em"></tp-icon> Number field

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-numberfield>` element provides a numeric field with an optional native range slider.

<!-- tp-docgen:introduction:start -->
<tp-cluster>
  <tp-numberfield label="Quantity" value="3" min="0" max="10" clearable=""></tp-numberfield>
  <tp-numberfield label="Level" value="40" min="0" max="100" step="5" range="" clearable=""></tp-numberfield>
</tp-cluster>
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-numberfield" src="/docs/components/numberfield/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::::: tp-tabs
no content
: ```html
  <tp-numberfield></tp-numberfield>
  ```

value attribute
: ```html
  <tp-numberfield value="3"></tp-numberfield>
  ```

internal HTML
: This component does not use child HTML for its initial content.

internal script
: This component does not read its initial content from an internal script.

external file
: This component does not load its initial content from an external file.

Javascript API
: ```js
  import "/components/numberfield/numberfield.js";

  const component = document.createElement("tp-numberfield");
  component.setAttribute("label", "Quantity");
  component.setAttribute("value", "3");
  component.setAttribute("min", "0");
  component.setAttribute("max", "10");
  component.setAttribute("clearable", "");
  document.body.append(component);
  ```
:::::

### Initial configuration

- To provide an accessible name, set `aria-label` to a short descriptive label.
- To show a button that empties a number or resets a slider to its native midpoint, add the boolean `clearable` attribute.
- To show a button to copy the current value, add the boolean `copy-code` attribute.
- To disable editing, clearing and form submission, add the boolean `disabled` attribute.
- To mark each step on the slider, add the boolean `dots` attribute with `range`.
- To display a label for the field, set `label` to the label text.
- To position the label, set `label-position` to `top`, `bottom`, `start` or `end`.
- To offer numeric suggestions or slider ticks, set `list` to the ID of a datalist.
- To place the minimum and maximum on either side of the slider, add the boolean `lite` attribute alongside `range`.
- To limit the numeric range, set `max` to the maximum permitted value.
- To limit the numeric range, set `min` to the minimum permitted value.
- To name the field in form data, set `name` to the field name.
- To show a hint when the field is empty, set `placeholder` to the hint text.
- To display the numeric field as a slider, add the boolean `range` attribute.
- To prevent editing, add the boolean `readonly` attribute.
- To require a value in number mode, add the boolean `required` attribute.
- To choose the input increment, set `step` to a positive number or `any`.
- To set the initial numeric value, set `value` to the desired number.
- To use a specific API manifest for component help, set `data-tp-help-src` to the manifest URL.
- To resolve relative help links against a source document, set `data-tp-markdown-source` to the document URL.
- To control the text direction, set `dir` to `ltr`, `rtl` or `auto`.
- To identify the language of the component content, set `lang` to a language tag such as `fr`.

### Keyboard shortcuts

<kbd>Mod</kbd> means <kbd>Ctrl</kbd> on Windows and Linux, or <kbd>Cmd</kbd> on macOS.

- To select the minimum value, press <kbd>Home</kbd> on the slider.
- To select the maximum value, press <kbd>End</kbd> on the slider.
- To clear the field, press <kbd>Enter</kbd>/<kbd>Space</kbd> on the clear button.

### Authoring

All fields use the same inline convention: `:tp-numberfield:\`identifier\`{value="12" placeholder="…"}`. The inline content initializes `name` only; it never sets `id`, `label` or `value`. An explicit `name` takes precedence. Use `value` for initial content and `placeholder` for a hint; omitting `value` keeps the component's normal default. The HTML equivalent is `<tp-numberfield name="identifier" value="12" placeholder="…"></tp-numberfield>`.

Declare `<tp-numberfield>` in HTML or use the native component extension in `@tp/tp-markdown`, `@tp/tp-asciidoc` or `@tp/tp-restructuredtext`. See [Examples](#examples) for all four languages. Boolean attributes are true when present and false when absent.

The default editor is `<input type="number">`. Add `range` to use `<input type="range">` (there is no HTML `<range>` element). Use `min`, `max` and `step` for both representations; `step="any"` permits unrestricted fractional values. Supply numeric strings with a decimal point in attributes. Number inputs preserve out-of-bounds values for native form validation; sliders clamp their values to their limits.

The number field starts empty. Following the [native range rules](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/input/range), a slider always has a value: its default bounds are 0 and 100 and its initial value is 50. An empty value resets it to the midpoint of its current bounds. `placeholder` and `required` apply only to number mode. A readonly slider is disabled internally, with a hidden input preserving its value for form submission; `disabled` excludes it from submission entirely.

Set `label` or `aria-label` for an accessible name, and optionally `label-position` to `top`, `bottom`, `start` or `end`. Add `clearable` to show the clear/reset button. Use `name` for form submission. The native editor is retained when changing settings.

Edits update `value` and emit `input`; committing an edit emits `change`. Clearing/resetting emits `input`, `change` and `tp-numberfield-clear`. Programmatic assignments update the display without emitting user-edit events. The public `focus()` and `clear()` methods are also available.

#### Configuration

Use `range lite` for a borderless slider with the minimum on the left and the maximum on the right. The type icon and current value are hidden. The slider still exposes its value to assistive technology. You can toggle `field.lite` without changing the value. In number mode, `lite` has no effect.

Add `dots` to mark the selectable values from `min` to `max` at each `step`. The five dots below correspond to the five faces of a card. With `step="any"` there are no discrete steps to mark.

::: tp-numberfield {range lite dots min="1" max="5" step="1" value="3" aria-label="Face"}
:::

Add the boolean attribute `copy-code` to show a `tp-copy-code` button that copies the current value. Copy buttons are hidden by default. The JavaScript property `copyCode` also enables or disables them dynamically.

### Programming

#### From a programming language

Each program displays the **Basic usage** example for `tp-numberfield`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/numberfield/numberfield.js"></script>
  ```

import
: ```js
  import "/path/to/components/numberfield/numberfield.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/numberfield/numberfield.js";
  ```
:::

<!-- -->
## Examples

Set `list` to the ID of an external `<datalist>` to provide numeric suggestions or native slider tick marks. In the Attributes example, enter `numberfield-ticks` in `list` and enable `range` to show marks at 0, 25, 50, 75 and 100. Tick appearance follows the browser. Range mode has no surrounding border; its keyboard focus outline remains visible.

::: tp-markup-converter { lite src="/docs/components/numberfield/examples/examples.html" }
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
