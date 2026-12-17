<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="accordion" library="components" size="1.25em"></tp-icon> Accordion

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-accordion>` element organizes content into sections that readers can expand and collapse.

<!-- tp-docgen:introduction:start -->
<tp-accordion open-indexes="1">
    <dl>
      <dt>What is HTML?</dt><dd>The language used to structure web pages.</dd>
      <dt>What is CSS?</dt><dd>The language used to style web pages.</dd>
      <dt>What is Javascript?</dt><dd>The language used to define the behaviour of web pages.</dd>
    </dl>
    </tp-accordion>
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-accordion" src="/docs/components/accordion/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::::: tp-tabs
no content
: ```html
  <tp-accordion></tp-accordion>
  ```

value attribute
: This component does not use a `value` attribute for initial content.

internal HTML
: Place the description list directly inside the **`<tp-accordion>`** element.

  ```html
  <tp-accordion>
    <dl>
      <dt>What is HTML?</dt><dd>The language used to structure web pages.</dd>
      <dt>What is CSS?</dt><dd>The language used to style web pages.</dd>
    </dl>
  </tp-accordion>
  ```

internal script
: This component does not read its initial content from an internal script.

external file
: This component does not load its initial content from an external file.

Javascript API
: ```js
  import "/components/accordion/accordion.js";

  const component = document.createElement("tp-accordion");
  component.setAttribute("open-indexes", "1");
  const dl = document.createElement("dl");
  const dt = document.createElement("dt");
  dt.textContent = "What is HTML?";
  dl.append(dt);
  const dd = document.createElement("dd");
  dd.textContent = "The language used to structure web pages.";
  dl.append(dd);
  const dt2 = document.createElement("dt");
  dt2.textContent = "What is CSS?";
  dl.append(dt2);
  const dd2 = document.createElement("dd");
  dd2.textContent = "The language used to style web pages.";
  dl.append(dd2);
  const dt3 = document.createElement("dt");
  dt3.textContent = "What is Javascript?";
  dl.append(dt3);
  const dd3 = document.createElement("dd");
  dd3.textContent = "The language used to define the behaviour of web pages.";
  dl.append(dd3);
  component.append(dl);
  document.body.append(component);
  ```
:::::

### Initial configuration

- To change the appearance of the accordion items, set `appearance` to the appearance preset.
- To allow several sections to remain open simultaneously, add the boolean `multiple` attribute.
- To open specific sections initially, set `open-indexes` to their space-separated, zero-based indexes.
- To use a specific API manifest for component help, set `data-tp-help-src` to the manifest URL.
- To resolve relative help links against a source document, set `data-tp-markdown-source` to the document URL.
- To control the text direction, set `dir` to `ltr`, `rtl` or `auto`.
- To identify the language of the component content, set `lang` to a language tag such as `fr`.

### Keyboard shortcuts

<kbd>Mod</kbd> means <kbd>Ctrl</kbd> on Windows and Linux, or <kbd>Cmd</kbd> on macOS.

- To move focus to the next header, press <kbd>ArrowDown</kbd>.
- To move focus to the previous header, press <kbd>ArrowUp</kbd>.
- To move focus to the first header, press <kbd>Home</kbd>.
- To move focus to the last header, press <kbd>End</kbd>.
- To expand or collapse the focused section, press <kbd>Enter</kbd>/<kbd>Space</kbd>.

### Authoring

Use `multiple` to keep several sections open and `open-indexes` with space-separated, zero-based indexes to choose the initially open sections. Use `appearance="default"` for items separated by horizontal rules, `appearance="outlined"` for framed items, or `appearance="filled"` for framed items filled with the brand color.

```html
<tp-accordion appearance="filled" open-indexes="1">
  <dl>
    <dt>What is HTML?</dt><dd>The language used to structure web pages.</dd>
    <dt>What is CSS?</dt><dd>The language used to style web pages.</dd>
    <dt>What is Javascript?</dt><dd>The language used to define the behaviour of web pages.</dd>
  </dl>
</tp-accordion>
```

### Programming

#### From a programming language

Each program displays the **Basic usage** example for `tp-accordion`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/accordion/accordion.js"></script>
  ```

import
: ```js
  import "/path/to/components/accordion/accordion.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/accordion/accordion.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/accordion/examples/examples.html" }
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
