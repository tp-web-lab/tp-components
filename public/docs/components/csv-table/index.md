<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="csv-table" library="components" size="1.25em"></tp-icon> CSV table

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-csv-table>` element creates an HTML table from CSV text or a CSV file.

<!-- tp-docgen:introduction:start -->
``` raw html
<tp-csv-table heading="">
  <script type="tp/csv-table">
    Country,Capital
    Estonia,Tallinn
    Latvia,Riga
    Lithuania,Vilnius
  </script>
</tp-csv-table>
```
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-csv-table" src="/docs/components/csv-table/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::: tp-tabs
no content
: ```html
  <tp-csv-table></tp-csv-table>
  ```

value attribute
: This component does not use a `value` attribute for initial content.

internal HTML
: Direct child text is read as source. Use an internal script to preserve literal markup.

internal script
: ```html
  <tp-csv-table heading="">
    <script type="tp/csv-table">
      Country,Capital
      Estonia,Tallinn
      Latvia,Riga
      Lithuania,Vilnius
    </script>
  </tp-csv-table>
  ```

  The component also accepts `tp/csv-table` and `tp/tp-csv-table`.

external file
: ```html
  <tp-csv-table src="/docs/components/csv-table/examples/initial-content.csv"></tp-csv-table>
  ```

Javascript API
: ```js
  import "/components/csv-table/csv-table.js";

  const component = document.createElement("tp-csv-table");
  component.setAttribute("heading", "");
  const script = document.createElement("script");
  script.setAttribute("type", "tp/csv-table");
  script.textContent = "Country,Capital\nEstonia,Tallinn\nLatvia,Riga\nLithuania,Vilnius";
  component.append(script);
  document.body.append(component);
  ```
:::

The shared reader uses the first available source in this order: **`src` → `value` → internal script → direct or predefined content**.

### Initial configuration

- To use the first row as column headings, add the boolean `heading` attribute.
- To choose the field delimiter, set `separator` to one character, or `\t` for a tab.
- To load a CSV table, set `src` to its URL.
- To use a specific API manifest for component help, set `data-tp-help-src` to the manifest URL.
- To resolve relative help links against a source document, set `data-tp-markdown-source` to the document URL.
- To control the text direction, set `dir` to `ltr`, `rtl` or `auto`.
- To identify the language of the component content, set `lang` to a language tag such as `fr`.

### Keyboard shortcuts

This component has no dedicated keyboard shortcuts.

### Authoring

Supply CSV with `src`, an inert `tp/csv-table`, `tp/csv` or `tp/txt` script, or direct text. A nonempty `src` takes precedence over inline content. The shared [TpDeclarativeTextSource](../../../api/classes/utilities_components_declarative-text-source.TpDeclarativeTextSource.html) preserves the original source across updates. `separator` defaults to a comma and accepts one character; write `separator="\t"` for tabs. Quoted fields may contain separators and newlines; double a quote to escape it. Empty physical lines are ignored. Cell values are plain text: HTML in CSV is never executed. Empty, malformed or unavailable sources display a warning.

Add the boolean `heading` attribute to use the first row as column headings (`th scope="col"` in `thead`). Without it, all rows contain data cells. Boolean attributes are true when present and false when absent. Missing cells in shorter rows are padded with empty cells. Both components reuse the library’s native table styles.

### Programming

#### Programming notes

Change `heading` to update the header row. Changing `src` or `separator` renders the preserved source again. Updates are asynchronous; obsolete requests are cancelled.

#### From a programming language

Each program displays the **Basic usage** example for `tp-csv-table`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/csv-table/csv-table.js"></script>
  ```

import
: ```js
  import "/path/to/components/csv-table/csv-table.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/csv-table/csv-table.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/csv-table/examples/examples.html" }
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
@credit tp-utilities https://www.npmjs.com/package/@tp/tp-utilities
@summary Shared parsers, games and rendering utilities.
-->

- [tp-utilities](https://www.npmjs.com/package/@tp/tp-utilities) : Shared parsers, games and rendering utilities.
<!-- tp-docgen:dependencies:end -->
