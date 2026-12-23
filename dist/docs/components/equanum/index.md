<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="equanum" library="components" size="1.25em"></tp-icon> Equation number

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-equanum>` element associates an equation with its number and reference previews.

<!-- tp-docgen:introduction:start -->
<div data-tp-reference-scope="">
  <tp-equanum ref="energy" label="Mass–energy equivalence" number="2.1">
    <tp-math displaystyle value="E = mc^2"></tp-math>
  </tp-equanum>
  <p>See equation <tp-ref href="=energy"></tp-ref>.</p>
</div>
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-equanum" src="/docs/components/equanum/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::::: tp-tabs
no content
: ```html
  <tp-equanum></tp-equanum>
  ```

value attribute
: This component does not use a `value` attribute for initial content.

internal HTML
: Place the content directly inside the **`<tp-equanum>`** element.

  ```html
  <tp-equanum ref="energy" label="Mass–energy equivalence" number="2.1">
    <tp-math displaystyle value="E = mc^2"></tp-math>
  </tp-equanum>
  ```

internal script
: This component does not read its initial content from an internal script.

external file
: This component does not load its initial content from an external file.

Javascript API
: ```js
  import "/components/equanum/equanum.js";

  const component = document.createElement("tp-equanum");
  component.setAttribute("ref", "energy");
  component.setAttribute("label", "Mass–energy equivalence");
  component.setAttribute("number", "2.1");
  component.textContent = "E = mc²";
  document.body.append(component);
  ```
:::::

### Initial configuration

- To give the equation a descriptive name in local and global equation lists, set `label` to a short description.
- To override the displayed number, set `number` to the desired number.
- To give the entry a reference key, set `ref` to an identifier unique within its scope.
- To refer to an existing numbered equation, set `target` to its ID selector.
- To use a specific API manifest for component help, set `data-tp-help-src` to the manifest URL.
- To resolve relative help links against a source document, set `data-tp-markdown-source` to the document URL.
- To control the text direction, set `dir` to `ltr`, `rtl` or `auto`.
- To identify the language of the component content, set `lang` to a language tag such as `fr`.

### Keyboard shortcuts

This component has no dedicated keyboard shortcuts.

### Authoring

#### Numbered equations

Put a display `tp-math` inside `tp-equanum`. Set `ref` to a document-local identifier and `number` to the explicit number, without parentheses. The component displays the number at the right edge. It does not invent a numbering sequence.

Use `tp-ref href="=energy"` to display `(2.1)` and preview the equation on hover or keyboard focus. A `label` on the reference overrides that text. References use the same document boundaries as notes and bibliography entries; unresolved references remain disabled.

#### Reference scope

The Basic usage example wraps the equation and its reference in `div[data-tp-reference-scope]`. This attribute defines a local reference boundary: `tp-ref` resolves `energy` inside that boundary, allowing independent examples to reuse the same identifier. The empty attribute value is intentional; its presence defines the boundary.

The wrapper is optional when an enclosing document already provides the intended scope, such as an `article`, `main` or a TP markup output. Without such a boundary, references use the document body. The `div` adds no visual presentation.

See [Reference scope](#/components/references.md) for `data-tp-reference-scope`, nested boundaries and an editable example with repeated identifiers.

#### Existing MathJax numbers

Set `target="#formula-id"` to associate the definition with an existing equation. This form is hidden and adds no number. TP LaTeX uses it to preserve MathJax tags and aligned multi-row environments; references to align, alignat, flalign, gather and eqnarray rows preview only the labelled row and its number. A multline equation retains its complete-group preview. Multiple labels may target the same group.

#### Native LaTeX conversion

Simple wrappers export as `equation` with `tag` and `label`; references export as `ref` or `eqref`. TP LaTeX's equation groups retain their native environment, row tags and labels. Markdown, AsciiDoc and reStructuredText retain the preview association through TP custom elements because their native mathematical notation does not describe this interaction. Unsupported rich wrappers, AsciiMath and unresolved targets retain their custom-element form.

### Programming

#### From a programming language

Each program displays the **Basic usage** example for `tp-equanum`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/equanum/equanum.js"></script>
  ```

import
: ```js
  import "/path/to/components/equanum/equanum.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/equanum/equanum.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/equanum/examples/examples.html" }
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

#### See also

- [`<tp-math>`](#/components/math/index.md) : Renders the mathematical expression.
- [`<tp-ref>`](#/components/ref/index.md) : Displays an equation preview for an equals-prefixed reference.

### External

<!--
@summary No external dependency.
-->
No external dependency
<!-- tp-docgen:dependencies:end -->
