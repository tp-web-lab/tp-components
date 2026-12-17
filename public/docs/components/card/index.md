<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="card" library="components" size="1.25em"></tp-icon> Card

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-card>` element displays a structured card.

<!-- tp-docgen:introduction:start -->
<tp-card>
        <dl>
          <dt>header</dt><dd>content header</dd>
          <dt>footer</dt><dd>content footer</dd>
          <dt>main</dt><dd>content body</dd>
        </dl>
      </tp-card>
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-card" src="/docs/components/card/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

Place the card title directly in the header entry. The component applies the `tp-h5` style without adding a heading to the document outline.

::::: tp-tabs
no content
: ```html
  <tp-card></tp-card>
  ```

value attribute
: This component does not use a `value` attribute for initial content.

internal HTML
: Place the description list directly inside the **`<tp-card>`** element.

  ```html
  <tp-card>
    <dl>
      <dt>header</dt><dd>Workshop</dd>
      <dt>main</dt><dd><p>Bring your laptop.</p></dd>
      <dt>footer</dt><dd>Room 2</dd>
    </dl>
  </tp-card>
  ```

internal script
: This component does not read its initial content from an internal script.

external file
: This component does not load its initial content from an external file.

Javascript API
: ```js
  import "/components/card/card.js";

  const component = document.createElement("tp-card");
  const dl = document.createElement("dl");
  const dt = document.createElement("dt");
  dt.textContent = "header";
  dl.append(dt);
  const dd = document.createElement("dd");
  dd.textContent = "content header";
  dl.append(dd);
  const dt2 = document.createElement("dt");
  dt2.textContent = "footer";
  dl.append(dt2);
  const dd2 = document.createElement("dd");
  dd2.textContent = "content footer";
  dl.append(dd2);
  const dt3 = document.createElement("dt");
  dt3.textContent = "main";
  dl.append(dt3);
  const dd3 = document.createElement("dd");
  dd3.textContent = "content body";
  dl.append(dd3);
  component.append(dl);
  document.body.append(component);
  ```
:::::

### Initial configuration

- To choose the header and footer background color, set `variant` to `brand` (default), `neutral`, `info`, `success`, `warning` or `danger`.
- To use a specific API manifest for component help, set `data-tp-help-src` to the manifest URL.
- To resolve relative help links against a source document, set `data-tp-markdown-source` to the document URL.
- To control the text direction, set `dir` to `ltr`, `rtl` or `auto`.
- To identify the language of the component content, set `lang` to a language tag such as `fr`.

### Keyboard shortcuts

This component has no dedicated keyboard shortcuts.

### Authoring

Place a definition list inside `<tp-card>`. Use the terms `header`, `main`, and `footer` to identify each section. Their order in the list does not affect the rendered order of the card.

```html
<tp-card>
  <dl>
    <dt>header</dt><dd>content header</dd>
    <dt>footer</dt><dd>content footer</dd>
    <dt>main</dt><dd>content body</dd>
  </dl>
</tp-card>
```

Sections are optional, but at least one recognized section must be present. Content inside each `<dd>` can contain text, HTML elements, or other `tp-*` components.

When a card has neither a header nor a footer and its `main` section contains only an `<img>` or an `<svg>`, the card adapts to the visual's intrinsic width. The visual fills the body without margin or padding while retaining its proportions. The card never exceeds the available width.

```html
<tp-card>
  <dl>
    <dt>main</dt><dd><img src="landscape.jpg" alt="Landscape"></dd>
  </dl>
</tp-card>
```

The card dimensions can also be set explicitly. The header and footer retain their content height, while the main section alone grows to fill the available space.

```html
<tp-card style="width: 20rem; height: 25rem">
  <dl>
    <dt>header</dt><dd>Card header</dd>
    <dt>footer</dt><dd>Card footer</dd>
    <dt>main</dt><dd><img src="landscape.jpg" alt="Landscape"></dd>
  </dl>
</tp-card>
```

### Programming

#### From a programming language

Each program displays the **Basic usage** example for `tp-card`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/card/card.js"></script>
  ```

import
: ```js
  import "/path/to/components/card/card.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/card/card.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/card/examples/examples.html" }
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
