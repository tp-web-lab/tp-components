<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="fill-blank" library="components" size="1.25em"></tp-icon> Fill in blank

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-fill-blank>` element collects answers in text fields and rich-content blanks.

<!-- tp-docgen:introduction:start -->
<tp-fill-blank>
  <p>The capital of France is <tp-textfield name="capital" placeholder="City name" aria-label="Capital of France" clearable=""></tp-textfield>.</p>
</tp-fill-blank>
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-fill-blank" src="/docs/components/fill-blank/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::::: tp-tabs
no content
: ```html
  <tp-fill-blank></tp-fill-blank>
  ```

value attribute
: This component does not use a `value` attribute for initial content.

internal HTML
: Place the content directly inside the **`<tp-fill-blank>`** element.

  ```html
  <tp-fill-blank>
    <p>The capital of France is <tp-textfield name="capital" placeholder="City name" aria-label="Capital of France" clearable=""></tp-textfield>.</p>
  </tp-fill-blank>
  ```

internal script
: This component does not read its initial content from an internal script.

external file
: This component does not load its initial content from an external file.

Javascript API
: ```js
  import "/components/fill-blank/fill-blank.js";
  import "/components/textfield/textfield.js";

  const component = document.createElement("tp-fill-blank");
  const p = document.createElement("p");
  p.append("The capital of France is ");
  const textfield = document.createElement("tp-textfield");
  textfield.setAttribute("name", "capital");
  textfield.setAttribute("placeholder", "City name");
  textfield.setAttribute("aria-label", "Capital of France");
  textfield.setAttribute("clearable", "");
  p.append(textfield);
  p.append(".");
  component.append(p);
  document.body.append(component);
  ```
:::::

### Initial configuration

- To use a specific API manifest for component help, set `data-tp-help-src` to the manifest URL.
- To resolve relative help links against a source document, set `data-tp-markdown-source` to the document URL.
- To control the text direction, set `dir` to `ltr`, `rtl` or `auto`.
- To identify the language of the component content, set `lang` to a language tag such as `fr`.

### Keyboard shortcuts

This component has no dedicated keyboard shortcuts.

### Authoring

Use named `<tp-textfield>` controls including `multiline` textfields (or other library fields exposing a light DOM input or textarea), selects or rich `<tp-blank>` controls inside the sentence. Missing names are generated automatically. On connection, blanks are cleared and selects receive an empty option if needed. The component collects values; it does not grade answers.

`value` is a JavaScript property of type `FormData`, **not an HTML attribute**. See [Programming](#programming) to read or update the answers.

The “Selected answer with tp-blank” example offers two SVG images, a triangle and a square, to assign an answer with `blank.setAnswer(value, content)`. Unlike a textfield, `tp-blank` is not editable: it displays the selected image and provides a clear button. The surrounding `tp-fill-blank` includes the selected identity (`triangle` or `square`) in its `FormData` under the name `shape`, independently of the displayed SVG image. This example connects `tp-dragdrop` to the answer choices and the blank. Click a shape or drag its image onto the blank; both interactions call `blank.setAnswer(value, content)` and emit the same change event.

### Programming

#### Value property

`element.value` returns a new `FormData` snapshot, with one entry per named blank in document order. Duplicate names are preserved. Editing this snapshot does not change the fields until it is assigned back.

```js
const blanks = document.querySelector("tp-fill-blank");
if (blanks) {
  const answers = blanks.value;
  answers.set("capital", "Paris");
  blanks.value = answers;
}
```

Assignment uses the first string entry for each name, ignores file entries and clears fields missing from the supplied data. An unmatched select value leaves no selection. Assigning `value` or calling `reset()` does not emit change events. `reset()` restores the cleared initialization state, not authored prefilled values.

#### From a programming language

Each program displays the **Basic usage** example for `tp-fill-blank`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/fill-blank/fill-blank.js"></script>
  ```

import
: ```js
  import "/path/to/components/fill-blank/fill-blank.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/fill-blank/fill-blank.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/fill-blank/examples/examples.html" }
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
@tp-dependency tp-blank
@summary Provides an answer slot for text, images or drawings.
-->

- [`<tp-base>`](#/components/base/index.md) : Shared base class for tp-* components.
- [`<tp-blank>`](#/components/blank/index.md) : Provides an answer slot for text, images or drawings.

### External

<!--
@summary No external dependency.
-->
No external dependency
<!-- tp-docgen:dependencies:end -->
