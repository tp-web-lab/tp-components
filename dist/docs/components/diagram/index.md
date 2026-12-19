<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="diagram" library="components" size="1.25em"></tp-icon> Diagram

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-diagram>` element renders flowcharts, sequence diagrams, class diagrams and the other diagram types supported by [Mermaid](https://mermaid.js.org/).

<!-- tp-docgen:introduction:start -->
``` raw html
<tp-diagram label="Request flow">
  <script type="tp/diagram">
    flowchart LR
      Browser --> Server
      Server --> Database
  </script>
</tp-diagram>
```
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-diagram" src="/docs/components/diagram/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::: tp-tabs
no content
: ```html
  <tp-diagram></tp-diagram>
  ```

value attribute
: This component does not use a `value` attribute for initial content.

internal HTML
: Use an internal script for inline source. The next tab shows the accepted script type.

internal script
: ```html
  <tp-diagram label="Request flow">
    <script type="tp/diagram">
      flowchart LR
        Browser --> Server
        Server --> Database
    </script>
  </tp-diagram>
  ```

  The component also accepts `tp/diagram` and `tp/tp-diagram`.

external file
: ```html
  <tp-diagram src="/docs/components/diagram/examples/initial-content.txt"></tp-diagram>
  ```

Javascript API
: ```js
  import "/components/diagram/diagram.js";

  const component = document.createElement("tp-diagram");
  component.setAttribute("label", "Request flow");
  const script = document.createElement("script");
  script.setAttribute("type", "tp/diagram");
  script.textContent = "flowchart LR\n  Browser --> Server\n  Server --> Database";
  component.append(script);
  document.body.append(component);
  ```
:::

The shared reader uses the first available source in this order: **`src` → `value` → internal script → direct or predefined content**.

### Initial configuration

- To render diagrams with Mermaid, set `engine` to `mermaid`.
- To provide an accessible name, set `label` to a short descriptive label.
- To load a Mermaid diagram, set `src` to its URL.
- To use a specific API manifest for component help, set `data-tp-help-src` to the manifest URL.
- To resolve relative help links against a source document, set `data-tp-markdown-source` to the document URL.
- To control the text direction, set `dir` to `ltr`, `rtl` or `auto`.
- To identify the language of the component content, set `lang` to a language tag such as `fr`.

### Keyboard shortcuts

This component has no dedicated keyboard shortcuts.

### Authoring

::: tp-tabs
internal script
: ```html
  <tp-diagram label="Request flow">
    <script type="tp/diagram">
      flowchart LR
        Browser --> Server
        Server --> Database
    </script>
  </tp-diagram>
  ```
  As for every declarative component source, the script type follows the library’s `tp/` namespace convention.

external file
: ```html
  <tp-diagram
    src="architecture.mmd"
    label="Application architecture">
  </tp-diagram>
  ```
  Mermaid source files conventionally use the `.mmd` extension.
:::

Relative URLs are resolved from the containing documentation source, including documents loaded through `tp-include`, `tp-markup-single-page`, or `tp-markup-multi-pages`.

#### Rendering engine

Pele is the default renderer. Use `engine="mermaid"` to load Mermaid on demand, or `engine="pele"` to select Pele explicitly. Changing the attribute redraws the same source. Missing, empty or unsupported values use Pele and do not load Mermaid.

Pele keeps Mermaid syntax but uses its own layout and CSS theme variables. Pele does not render arbitrary HTML labels or JavaScript callbacks; this component disables Pele links and images. Math labels require a typesetter and currently remain TeX source with Pele.

### Programming

#### From a programming language

Each program displays the **Basic usage** example for `tp-diagram`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/diagram/diagram.js"></script>
  ```

import
: ```js
  import "/path/to/components/diagram/diagram.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/diagram/diagram.js";
  ```
:::

<!-- -->
## Examples

The same examples are provided in every markup language and cover every diagram syntax exposed by the installed Mermaid version. Each specific diagram example displays the same source twice: Mermaid first with `engine="mermaid"`, then Pele with `engine="pele"`.

::: tp-markup-converter { lite src="/docs/components/diagram/examples/examples.html" }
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
@credit tp-utilities https://www.npmjs.com/package/@tp/tp-utilities
@summary Shared parsers, games and rendering utilities.
-->

- [tp-utilities](https://www.npmjs.com/package/@tp/tp-utilities) : Shared parsers, games and rendering utilities.
<!-- tp-docgen:dependencies:end -->
