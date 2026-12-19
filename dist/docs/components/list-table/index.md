<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="list-table" library="components" size="1.25em"></tp-icon> List table

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-list-table>` element displays structured list content as a table.

<!-- tp-docgen:introduction:start -->
<tp-list-table heading="">
  <ul>
    <li><ul><li>Country</li><li>Capital</li></ul></li>
    <li><ul><li>Estonia</li><li>Tallinn</li></ul></li>
    <li><ul><li>Latvia</li><li>Riga</li></ul></li>
    <li><ul><li>Lithuania</li><li>Vilnius</li></ul></li>
  </ul>
</tp-list-table>
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-list-table" src="/docs/components/list-table/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::::: tp-tabs
no content
: ```html
  <tp-list-table></tp-list-table>
  ```

value attribute
: This component does not use a `value` attribute for initial content.

internal HTML
: Place the unordered list directly inside the **`<tp-list-table>`** element.

  ```html
  <tp-list-table heading="">
    <ul>
      <li><ul><li>Country</li><li>Capital</li></ul></li>
      <li><ul><li>Estonia</li><li>Tallinn</li></ul></li>
      <li><ul><li>Latvia</li><li>Riga</li></ul></li>
      <li><ul><li>Lithuania</li><li>Vilnius</li></ul></li>
    </ul>
  </tp-list-table>
  ```

internal script
: This component does not read its initial content from an internal script.

external file
: This component does not load its initial content from an external file.

Javascript API
: ```js
  import "/components/list-table/list-table.js";

  const component = document.createElement("tp-list-table");
  component.setAttribute("heading", "");
  const ul = document.createElement("ul");
  const li = document.createElement("li");
  const ul2 = document.createElement("ul");
  const li2 = document.createElement("li");
  li2.textContent = "Country";
  ul2.append(li2);
  const li3 = document.createElement("li");
  li3.textContent = "Capital";
  ul2.append(li3);
  li.append(ul2);
  ul.append(li);
  const li4 = document.createElement("li");
  const ul3 = document.createElement("ul");
  const li5 = document.createElement("li");
  li5.textContent = "Estonia";
  ul3.append(li5);
  const li6 = document.createElement("li");
  li6.textContent = "Tallinn";
  ul3.append(li6);
  li4.append(ul3);
  ul.append(li4);
  const li7 = document.createElement("li");
  const ul4 = document.createElement("ul");
  const li8 = document.createElement("li");
  li8.textContent = "Latvia";
  ul4.append(li8);
  const li9 = document.createElement("li");
  li9.textContent = "Riga";
  ul4.append(li9);
  li7.append(ul4);
  ul.append(li7);
  const li10 = document.createElement("li");
  const ul5 = document.createElement("ul");
  const li11 = document.createElement("li");
  li11.textContent = "Lithuania";
  ul5.append(li11);
  const li12 = document.createElement("li");
  li12.textContent = "Vilnius";
  ul5.append(li12);
  li10.append(ul5);
  ul.append(li10);
  component.append(ul);
  document.body.append(component);
  ```
:::::

### Initial configuration

- To use the first row as column headings, add the boolean `heading` attribute.
- To use a specific API manifest for component help, set `data-tp-help-src` to the manifest URL.
- To resolve relative help links against a source document, set `data-tp-markdown-source` to the document URL.
- To control the text direction, set `dir` to `ltr`, `rtl` or `auto`.
- To identify the language of the component content, set `lang` to a language tag such as `fr`.

### Keyboard shortcuts

This component has no dedicated keyboard shortcuts.

### Authoring

Supply one `ul` or `ol`. Each direct list item represents a row; a nested `ul` or `ol` supplies its cells. Mix ordered and unordered lists freely. A simple list produces one column. Cell content, including images and existing `tp-*` controls, is moved into the table without cloning. Keep each row limited to its cell list. The list is captured at initialization; recreate the component to replace its source structure.

Add the boolean `heading` attribute to use the first row as column headings (`th scope="col"` in `thead`). Without it, all rows contain data cells. Boolean attributes are true when present and false when absent. Missing cells in shorter rows are padded with empty cells. Both components reuse the library’s native table styles.

### Programming

#### Programming notes

Change `heading` to update the header row.

#### From a programming language

Each program displays the **Basic usage** example for `tp-list-table`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/list-table/list-table.js"></script>
  ```

import
: ```js
  import "/path/to/components/list-table/list-table.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/list-table/list-table.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/list-table/examples/examples.html" }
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
@tp-dependency tp-callout
@summary Callout component for highlighted contextual content.
-->

- [`<tp-base>`](#/components/base/index.md) : Shared base class for tp-* components.
- [`<tp-callout>`](#/components/callout/index.md) : Callout component for highlighted contextual content.

### External

<!--
@summary No external dependency.
-->
No external dependency
<!-- tp-docgen:dependencies:end -->
