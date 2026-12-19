<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="alarm" library="components" size="1.25em"></tp-icon> Alarm

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-alarm>` element signals when a specified time is reached.

<!-- tp-docgen:introduction:start -->
<tp-alarm></tp-alarm>
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-alarm" src="/docs/components/alarm/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::::: tp-tabs
no content
: ```html
  <tp-alarm></tp-alarm>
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
  import "/components/alarm/alarm.js";

  const component = document.createElement("tp-alarm");
  component.setAttribute("time", "08:30");
  document.body.append(component);
  ```
:::::

### Initial configuration

- To disable sound playback, add the boolean `silent` attribute.
- To resize the display and its icons, set `size` to a CSS font size such as `1.5rem`.
- To set the alarm time, set `time` to a time in `HH:MM` or `HH:MM:SS` format.
- To use a specific API manifest for component help, set `data-tp-help-src` to the manifest URL.
- To resolve relative help links against a source document, set `data-tp-markdown-source` to the document URL.
- To control the text direction, set `dir` to `ltr`, `rtl` or `auto`.
- To identify the language of the component content, set `lang` to a language tag such as `fr`.

### Keyboard shortcuts

This component has no dedicated keyboard shortcuts.

### Authoring

Use `<tp-alarm>` as shown below.

```html
<tp-alarm></tp-alarm>
```

### Programming

#### From a programming language

Each program displays the **Basic usage** example for `tp-alarm`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/alarm/alarm.js"></script>
  ```

import
: ```js
  import "/path/to/components/alarm/alarm.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/alarm/alarm.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/alarm/examples/examples.html" }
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
