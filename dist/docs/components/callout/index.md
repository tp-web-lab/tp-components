<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="callout" library="components" size="1.25em"></tp-icon> Callout

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-callout>` element highlights a short message with an optional heading, icon and close button.

<!-- tp-docgen:introduction:start -->
<tp-callout variant="info" heading="Information">
  The workshop starts at 9:00.
</tp-callout>
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-callout" src="/docs/components/callout/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::::: tp-tabs
no content
: ```html
  <tp-callout></tp-callout>
  ```

value attribute
: This component does not use a `value` attribute for initial content.

internal HTML
: To highlight a fragment of HTML, simply wrap it in the **`<tp-callout>`** element.

  ```html
  <tp-callout>
    <p>Here is a paragraph enclosed within the <code>tp-callout</code> element.</p>
  </tp-callout>
  ```

internal script
: This component does not read its initial content from an internal script.

external file
: This component does not load its initial content from an external file.

Javascript API
: ```js
  import "/components/callout/callout.js";

  const component = document.createElement("tp-callout");
  component.setAttribute("variant", "info");
  component.setAttribute("heading", "Information");
  component.textContent = "The workshop starts at 9:00.";
  document.body.append(component);
  ```
:::::

### Initial configuration

- To show a close button, add the boolean `closable` attribute.
- To add a heading above the content, set `heading` to the heading text.
- To display an icon before the label, set `icon` to its registered name.
- To choose the icon library, set `library` to its registered name.
- To remove the filled background, add the boolean `outlined` attribute.
- To supply the callout title, set `title` to the title text.
- To choose the color treatment, set `variant` to a supported variant such as `brand`.
- To use a specific API manifest for component help, set `data-tp-help-src` to the manifest URL.
- To resolve relative help links against a source document, set `data-tp-markdown-source` to the document URL.
- To control the text direction, set `dir` to `ltr`, `rtl` or `auto`.
- To identify the language of the component content, set `lang` to a language tag such as `fr`.

### Keyboard shortcuts

<kbd>Mod</kbd> means <kbd>Ctrl</kbd> on Windows and Linux, or <kbd>Cmd</kbd> on macOS.

- To dismiss the callout, press <kbd>Enter</kbd>/<kbd>Space</kbd> on its close button.

### Authoring

Add the following markup to your document.

```html
<tp-callout variant="info" heading="Information">
  The workshop starts at 9:00.
</tp-callout>
```

### Programming

#### From a programming language

Each program displays the **Basic usage** example for `tp-callout`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/callout/callout.js"></script>
  ```

import
: ```js
  import "/path/to/components/callout/callout.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/callout/callout.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/callout/examples/examples.html" }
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
@tp-dependency tp-icon
@summary SVG icon component with inline, URL, and registry sources.
-->
<!--
@tp-dependency tp-icon-button
@summary Accessible icon button component.
-->

- [`<tp-base>`](#/components/base/index.md) : Shared base class for tp-* components.
- [`<tp-icon>`](#/components/icon/index.md) : SVG icon component with inline, URL, and registry sources.
- [`<tp-icon-button>`](#/components/icon-button/index.md) : Accessible icon button component.

### External

<!--
@summary No external dependency.
-->
No external dependency
<!-- tp-docgen:dependencies:end -->
