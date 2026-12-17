<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="note" library="components" size="1.25em"></tp-icon> Note

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-note>` element defines a hidden HTML note for reference tooltips and generated lists.

<!-- tp-docgen:introduction:start -->
<div data-tp-reference-scope="">
  <p>Read more <tp-ref href="^example"></tp-ref>.</p>
  <tp-note ref="example" title="Example"><p>Additional information with <strong>HTML content</strong>.</p></tp-note>
  <tp-listof selector="tp-note"></tp-listof>
</div>
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-note" src="/docs/components/note/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::::: tp-tabs
no content
: ```html
  <tp-note></tp-note>
  ```

value attribute
: This component does not use a `value` attribute for initial content.

internal HTML
: Place the content directly inside the **`<tp-note>`** element.

  ```html
  <tp-note ref="example" title="Example"><p>Additional information with <strong>HTML content</strong>.</p></tp-note>
  ```

internal script
: This component does not read its initial content from an internal script.

external file
: This component does not load its initial content from an external file.

Javascript API
: ```js
  import "/components/note/note.js";

  const component = document.createElement("tp-note");
  component.setAttribute("ref", "example");
  component.setAttribute("title", "Example");
  const p = document.createElement("p");
  p.append("Additional information with ");
  const strong = document.createElement("strong");
  strong.textContent = "HTML content";
  p.append(strong);
  p.append(".");
  component.append(p);
  document.body.append(component);
  ```
:::::

### Initial configuration

- To override the displayed number, set `number` to the desired number.
- To give the entry a reference key, set `ref` to an identifier unique within its scope.
- To use a specific API manifest for component help, set `data-tp-help-src` to the manifest URL.
- To resolve relative help links against a source document, set `data-tp-markdown-source` to the document URL.
- To control the text direction, set `dir` to `ltr`, `rtl` or `auto`.
- To identify the language of the component content, set `lang` to a language tag such as `fr`.

### Keyboard shortcuts

This component has no dedicated keyboard shortcuts.

### Authoring

Use `ref="identifier"` to identify this entry. Its HTML blocks remain hidden at their original location. A `tp-ref` shows them in a tooltip, and `tp-listof` displays their full content where the list is placed. Note numbers follow the first occurrence of each note in the text; repeated references reuse that number. Bibliography and glossary terms use their `ref` identifier.

An optional `number` attribute preserves an existing positive note number in `tp-ref`, `tp-listof` and `tp-global-listof`. Without it, numbering follows citation order within the reference scope.

The identifier does not include the prefix: use `^identifier` for `tp-note`, `@identifier` for `tp-biblio`, and `%identifier` for `tp-glossary` in a reference's `href`.

References and lists use the nearest `data-tp-reference-scope`, rendered markup document, `article` or `main`, falling back to the page body. Nested document scopes are independent. Identifiers should be unique within each reference kind and scope; the first matching definition is used for duplicates. Changes to definitions, labels and selected elements update existing tooltips and lists automatically.

#### Reference scope

See [Reference scope](#/components/references.md) for `data-tp-reference-scope`, nested boundaries and an editable example with repeated identifiers.

### Programming

#### From a programming language

Each program displays the **Basic usage** example for `tp-note`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/note/note.js"></script>
  ```

import
: ```js
  import "/path/to/components/note/note.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/note/note.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/note/examples/examples.html" }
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
@summary No external dependency.
-->
No external dependency
<!-- tp-docgen:dependencies:end -->
