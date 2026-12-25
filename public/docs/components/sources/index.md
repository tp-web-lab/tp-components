<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="sources" library="components" size="1.25em"></tp-icon> Sources

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-sources>` element links to the project’s source repository.

<!-- tp-docgen:introduction:start -->
<tp-box>
  <p>Open the source repository for this library.</p>
  <tp-sources url="https://github.com/tp-web-lab/tp-components"></tp-sources>
</tp-box>
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-sources" src="/docs/components/sources/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::::: tp-tabs
no content
: ```html
  <tp-sources></tp-sources>
  ```

value attribute
: This component does not use a `value` attribute for initial content.

internal HTML
: This component does not use child HTML for its initial content.

internal script
: This component does not read its initial content from an internal script.

external file
: This component does not load its initial content from an external file.

Javascript API
: ```js
  import "/components/sources/sources.js";

  const component = document.createElement("tp-sources");
  component.setAttribute("url", "https://github.com/tp-web-lab/tp-components");
  document.body.append(component);
  ```
:::::

### Initial configuration

- To link to the source repository, set `url` to the repository URL.
- To use a specific API manifest for component help, set `data-tp-help-src` to the manifest URL.
- To resolve relative help links against a source document, set `data-tp-markdown-source` to the document URL.
- To control the text direction, set `dir` to `ltr`, `rtl` or `auto`.
- To identify the language of the component content, set `lang` to a language tag such as `fr`.

### Keyboard shortcuts

This component has no dedicated keyboard shortcuts.

### Authoring

`<tp-sources>` displays a repository button when `url` is available. It chooses the icon from the URL: GitHub, GitLab, Bitbucket, or a generic Git icon.

```html
<tp-sources url="https://github.com/tp-web-lab/tp-components"></tp-sources>
```

If `url` is empty or missing, the component is not displayed.

### Programming

#### From a programming language

Each program displays the **Basic usage** example for `tp-sources`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/sources/sources.js"></script>
  ```

import
: ```js
  import "/path/to/components/sources/sources.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/sources/sources.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/sources/examples/examples.html" }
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
@tp-dependency tp-icon-button
@summary Accessible icon button component.
-->

- [`<tp-base>`](#/components/base/index.md) : Shared base class for tp-* components.
- [`<tp-icon-button>`](#/components/icon-button/index.md) : Accessible icon button component.

### External

<!--
@summary No external dependency.
-->
No external dependency
<!-- tp-docgen:dependencies:end -->
