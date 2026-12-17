<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="box" library="components" size="1.25em"></tp-icon> Box

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-box>` element wraps content in a configurable bordered box.

<!-- tp-docgen:introduction:start -->
<tp-box>
      The custom HTML element <code>&lt;tp-box&gt;</code> wraps its content in various ways.
    </tp-box>
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-box" src="/docs/components/box/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::::: tp-tabs
no content
: ```html
  <tp-box></tp-box>
  ```

value attribute
: This component does not use a `value` attribute for initial content.

internal HTML
: Place the content directly inside the **`<tp-box>`** element.

  ```html
  <tp-box>
    <p>The workshop starts at <strong>9 a.m.</strong></p>
  </tp-box>
  ```

internal script
: This component does not read its initial content from an internal script.

external file
: This component does not load its initial content from an external file.

Javascript API
: ```js
  import "/components/box/box.js";

  const component = document.createElement("tp-box");
  const p = document.createElement("p");
  p.textContent = "Installation instructions";
  component.append(p);
  document.body.append(component);
  ```
:::::

### Initial configuration

- To round the box corners, set `border-radius` to a CSS radius.
- To adjust the box border thickness, set `border-width` to a CSS length.
- To use an inverted surface with contrasting text, add the boolean `invert` attribute.
- To adjust the inner spacing, set `padding` to a CSS length.
- To use a specific API manifest for component help, set `data-tp-help-src` to the manifest URL.
- To resolve relative help links against a source document, set `data-tp-markdown-source` to the document URL.
- To control the text direction, set `dir` to `ltr`, `rtl` or `auto`.
- To identify the language of the component content, set `lang` to a language tag such as `fr`.

### Keyboard shortcuts

This component has no dedicated keyboard shortcuts.

### Authoring

To border a fragment of HTML, simply wrap it in the `<tp-box>` element.

``` html
<p>Here is a paragraph.</p>

<tp-box>
  <p>Here is a paragraph enclosed within the <code>tp-box</code> element.</p>
</tp-box>
```

### Programming

#### From a programming language

Each program displays the **Basic usage** example for `tp-box`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/box/box.js"></script>
  ```

import
: ```js
  import "/path/to/components/box/box.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/box/box.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/box/examples/examples.html" }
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
