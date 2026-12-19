<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="formula-picker" library="components" size="1.25em"></tp-icon> Formula picker

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-formula-picker>` element browses and selects spreadsheet functions.

<!-- tp-docgen:introduction:start -->
<tp-formula-picker></tp-formula-picker>
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-formula-picker" src="/docs/components/formula-picker/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::: tp-tabs
no content
: ```html
  <tp-formula-picker></tp-formula-picker>
  ```

value attribute
: This component does not use a `value` attribute for initial content.

internal HTML
: This component does not use child HTML for its initial content.

internal script
: This component does not read its initial content from an internal script.

external file
: This component does not load its initial content from an external file.

Javascript API
: ```js
  import "/components/formula-picker/formula-picker.js";

  const component = document.createElement("tp-formula-picker");
  document.body.append(component);
  ```
:::

### Initial configuration

- To use a specific API manifest for component help, set `data-tp-help-src` to the manifest URL.
- To resolve relative help links against a source document, set `data-tp-markdown-source` to the document URL.
- To control the text direction, set `dir` to `ltr`, `rtl` or `auto`.
- To identify the language of the component content, set `lang` to a language tag such as `fr`.

### Keyboard shortcuts

This component has no dedicated keyboard shortcuts.

### Authoring

Listen for `tp-formula-picker-select` to insert the selected formula into an input or an editor. The event provides the complete formula and the range occupied by its parameters.

```html
<tp-formula-picker id="formula-picker"></tp-formula-picker>
<input id="formula" aria-label="Formula" />

<script type="module">
  const picker = document.querySelector("#formula-picker");
  const input = document.querySelector("#formula");

  picker.addEventListener("tp-formula-picker-select", (event) => {
    const { formula, selectionStart, selectionEnd } = event.detail;
    input.value = formula;
    input.focus();
    input.setSelectionRange(selectionStart, selectionEnd);
  });
</script>
```

For example, selecting `ABS(number)` produces `=ABS(number)` and selects `number`. Variadic functions use descriptive placeholders such as `=SUM(number1, …)`. This lets the user immediately replace the proposed arguments.

The picker is integrated into `<tp-spreadsheet-editor>`, where the selected signature is inserted into the formula bar.

### Programming

#### From a programming language

Each program displays the **Basic usage** example for `tp-formula-picker`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/formula-picker/formula-picker.js"></script>
  ```

import
: ```js
  import "/path/to/components/formula-picker/formula-picker.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/formula-picker/formula-picker.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/formula-picker/examples/examples.html" }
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

- [`<tp-base>`](#/components/base/index.md) : Shared base class for tp-* components.

### External

<!--
@credit Formula.js https://formulajs.info/
@summary Excel-compatible formula functions.
-->

- [Formula.js](https://formulajs.info/) : Excel-compatible formula functions.
<!-- tp-docgen:dependencies:end -->
