<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="button" library="components" size="1.25em"></tp-icon> Button

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-button>` element provides an action button or navigation link, with configurable appearance and loading feedback.

<!-- tp-docgen:introduction:start -->
<tp-button href="/#/components/button/index.md#usage">Read the usage guide</tp-button>
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-button" src="/docs/components/button/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::::: tp-tabs
no content
: ```html
  <tp-button></tp-button>
  ```

  Without child text the button has no visible label.

value attribute
: The button takes its label from child text.

internal HTML
: Place the content directly inside the **`<tp-button>`** element.

  ```html
  <tp-button href="/#/components/button/index.md#usage">Read the usage guide</tp-button>
  ```

internal script
: This component does not read its initial content from an internal script.

external file
: This component does not load its initial content from an external file.

Javascript API
: ```js
  import "/components/button/button.js";

  const component = document.createElement("tp-button");
  component.setAttribute("href", "/#/components/button/index.md#usage");
  component.textContent = "Read the usage guide";
  document.body.append(component);
  ```
:::::

### Initial configuration

- To disable the button and prevent link navigation, add the boolean `disabled` attribute.
- To suggest a filename for a link download, set `download` to the filename.
- To make the button navigate to a page, set `href` to the destination URL.
- To display a spinner while blocking activation, add the boolean `loading` attribute.
- To keep the label visible beside the loading spinner, set `loading-mode` to `inline`.
- To display an outline around the control, add the boolean `outlined` attribute.
- To round the button ends to form a pill, add the boolean `pill` attribute.
- To declare the link relationship, set `rel` to space-separated tokens such as `noopener noreferrer`.
- To change the control size, set `size` to a size preset such as `s` or `l`.
- To open the link in another browsing context, set `target` to `_blank` or a frame name.
- To choose the button’s form action, set `type` to `button`, `submit` or `reset`.
- To choose the color treatment, set `variant` to a supported variant such as `brand`.
- To use a specific API manifest for component help, set `data-tp-help-src` to the manifest URL.
- To resolve relative help links against a source document, set `data-tp-markdown-source` to the document URL.
- To control the text direction, set `dir` to `ltr`, `rtl` or `auto`.
- To identify the language of the component content, set `lang` to a language tag such as `fr`.

### Keyboard shortcuts

<kbd>Mod</kbd> means <kbd>Ctrl</kbd> on Windows and Linux, or <kbd>Cmd</kbd> on macOS.

- To activate the focused button or follow its link, press <kbd>Enter</kbd>.
- To activate the focused button, press <kbd>Space</kbd> when it is an action button.

### Authoring

<tp-button outlined>Cancel</tp-button>
<tp-button href="#programming">Read the API</tp-button>

Without `href`, the component creates a native button. With `href`, it creates a link and forwards `target`, `rel`, and `download`.

```html
<tp-button variant="primary">Continue</tp-button>
<tp-button outlined>Cancel</tp-button>
<tp-button href="#programming">Read the API</tp-button>
```

### Programming

#### From a programming language

Each program displays the **Basic usage** example for `tp-button`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/button/button.js"></script>
  ```

import
: ```js
  import "/path/to/components/button/button.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/button/button.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/button/examples/examples.html" }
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
