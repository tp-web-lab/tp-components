<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="console" library="components" size="1.25em"></tp-icon> Console

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-console>` element provides a visual console for playground output.

<!-- tp-docgen:introduction:start -->
``` raw html
<tp-box data-intro-action="console" data-allow-script="">
  <p>Inspect these example messages, then use Clear to empty the console.</p>
  <tp-console></tp-console>
  <p data-demo-status="" role="status"></p>
  <script src="/docs/components/_shared/introduction-actions.js"></script>
</tp-box>
```
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-console" src="/docs/components/console/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::::: tp-tabs
no content
: ```html
  <tp-console></tp-console>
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
  import "/components/console/console.js";

  const component = document.createElement("tp-console");
  document.body.append(component);
  component.log("Ready");
  ```
:::::

### Initial configuration

- To choose the presentation mode, set `mode` to `default`, `lite` or `simple`.
- To use a specific API manifest for component help, set `data-tp-help-src` to the manifest URL.
- To resolve relative help links against a source document, set `data-tp-markdown-source` to the document URL.
- To control the text direction, set `dir` to `ltr`, `rtl` or `auto`.
- To identify the language of the component content, set `lang` to a language tag such as `fr`.

### Keyboard shortcuts

This component has no dedicated keyboard shortcuts.

### Authoring

Use `<tp-console>` when you need a visual console. You can write entries directly through the component methods:

``` html
<tp-console id="output"></tp-console>

<script type="module">
  await customElements.whenDefined('tp-console');
  const output = document.querySelector('#output');
  output.log('Loaded');
  output.warn('Missing optional value');
  output.error(new Error('Example error'));
</script>
```

The component can also redirect global `console.log`, `console.info`, `console.warn`, `console.error`, and `console.clear` calls to itself while keeping the native browser console behavior.

#### Presentation modes

| Mode | Toolbar | Level labels and timestamps |
| --- | --- | --- |
| `default` (default) | Visible | Visible |
| `lite` | Hidden | Visible |
| `simple` | Hidden | Hidden: only results remain |

Changing `mode` preserves messages, groups and expanded objects. In `simple` mode, strings are displayed without added quotation marks; quotes and line breaks contained in the original message are preserved. Missing or invalid values use `default`. The console starts with a light theme only in `simple` mode; `default` and `lite` start with a dark theme. Changing modes applies the corresponding initial theme. The Theme control in default mode can change it. A programming viewer automatically applies its own presentation mode to its console, including notebook cells and exported notebooks. Automatic opening on a message or error is unchanged.

### Programming

#### From a programming language

Each program displays the **Basic usage** example for `tp-console`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/console/console.js"></script>
  ```

import
: ```js
  import "/path/to/components/console/console.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/console/console.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/console/examples/examples.html" }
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
@tp-dependency tp-copy-code
@summary Copy-to-clipboard button component.
-->
<!--
@tp-dependency tp-icon-button
@summary Accessible icon button component.
-->
<!--
@tp-dependency tp-object-tree
@summary Specialized tree for inspecting JavaScript values.
-->
<!--
@tp-dependency tp-theme
@summary Parent-scoped light/dark/auto theme controller with embedded UI.
-->

- [`<tp-base>`](#/components/base/index.md) : Shared base class for tp-* components.
- [`<tp-copy-code>`](#/components/copy-code/index.md) : Copy-to-clipboard button component.
- [`<tp-icon-button>`](#/components/icon-button/index.md) : Accessible icon button component.
- [`<tp-object-tree>`](#/components/object-tree/index.md) : Specialized tree for inspecting JavaScript values.
- [`<tp-theme>`](#/components/theme/index.md) : Parent-scoped light/dark/auto theme controller with embedded UI.

### External

<!--
@summary No external dependency.
-->
No external dependency
<!-- tp-docgen:dependencies:end -->
