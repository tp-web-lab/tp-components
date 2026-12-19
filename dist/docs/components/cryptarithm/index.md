<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="cryptarithm" library="components" size="1.25em"></tp-icon> Cryptarithm

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-cryptarithm>` element displays an interactive cryptarithm puzzle.

<!-- tp-docgen:introduction:start -->
<tp-cryptarithm equation="SEND + MORE = MONEY" solution="9567 + 1085 = 10652"></tp-cryptarithm>
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-cryptarithm" src="/docs/components/cryptarithm/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::::: tp-tabs
no content
: ```html
  <tp-cryptarithm></tp-cryptarithm>
  ```

value attribute
: This component does not use a `value` attribute for initial content.

internal HTML
: Place the description list directly inside the **`<tp-cryptarithm>`** element.

  ```html
  <tp-cryptarithm>
    <dl>
      <dt>Equation</dt><dd>SEND + MORE = MONEY</dd>
      <dt>Solution</dt><dd>9567 + 1085 = 10652</dd>
    </dl>
  </tp-cryptarithm>
  ```

internal script
: This component does not read its initial content from an internal script.

external file
: This component does not load its initial content from an external file.

Javascript API
: ```js
  import "/components/cryptarithm/cryptarithm.js";

  const component = document.createElement("tp-cryptarithm");
  component.setAttribute("equation", "SEND + MORE = MONEY");
  component.setAttribute("solution", "9567 + 1085 = 10652");
  document.body.append(component);
  ```
:::::

### Initial configuration

- To choose the equation to solve, set `equation` to the equation text.
- To provide the expected numeric solution, set `solution` to the solution matching the equation.
- To use a specific API manifest for component help, set `data-tp-help-src` to the manifest URL.
- To resolve relative help links against a source document, set `data-tp-markdown-source` to the document URL.
- To control the text direction, set `dir` to `ltr`, `rtl` or `auto`.
- To identify the language of the component content, set `lang` to a language tag such as `fr`.

### Keyboard shortcuts

<kbd>Mod</kbd> means <kbd>Ctrl</kbd> on Windows and Linux, or <kbd>Cmd</kbd> on macOS.

- To assign a digit to the focused letter, press <kbd>0–9</kbd>.

### Authoring

Set `equation` to an addition written with letters and `solution` to the matching numeric addition. Both attributes must contain the same number of terms, and every word and its numeric value must have the same length.

```html
<tp-cryptarithm
  equation="SEND + MORE = MONEY"
  solution="9567 + 1085 = 10652">
</tp-cryptarithm>
```

### Programming

#### From a programming language

Each program displays the **Basic usage** example for `tp-cryptarithm`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/cryptarithm/cryptarithm.js"></script>
  ```

import
: ```js
  import "/path/to/components/cryptarithm/cryptarithm.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/cryptarithm/cryptarithm.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/cryptarithm/examples/examples.html" }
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
@tp-dependency tp-chronometer
@summary Chronometer component with play, pause and stop controls.
-->
<!--
@tp-dependency tp-color
@summary Brand color preset controller scoped to the containing element.
-->
<!--
@tp-dependency tp-divider
@summary Visual separator for menus, dropdowns, toolbars, and layouts.
-->
<!--
@tp-dependency tp-drawer
@summary Drawer overlay component.
-->
<!--
@tp-dependency tp-dropdown
@summary Dropdown menu component.
-->
<!--
@tp-dependency tp-fullscreen
@summary Fullscreen controller button.
-->
<!--
@tp-dependency tp-icon
@summary SVG icon component with inline, URL, and registry sources.
-->
<!--
@tp-dependency tp-icon-button
@summary Accessible icon button component.
-->
<!--
@tp-dependency tp-theme
@summary Parent-scoped light/dark/auto theme controller with embedded UI.
-->
<!--
@tp-dependency tp-toolbar
@summary Sticky toolbar with start / center / end sections,
-->

- [`<tp-base>`](#/components/base/index.md) : Shared base class for tp-* components.
- [`<tp-chronometer>`](#/components/chronometer/index.md) : Chronometer component with play, pause and stop controls.
- [`<tp-color>`](#/components/color/index.md) : Brand color preset controller scoped to the containing element.
- [`<tp-divider>`](#/components/divider/index.md) : Visual separator for menus, dropdowns, toolbars, and layouts.
- [`<tp-drawer>`](#/components/drawer/index.md) : Drawer overlay component.
- [`<tp-dropdown>`](#/components/dropdown/index.md) : Dropdown menu component.
- [`<tp-fullscreen>`](#/components/fullscreen/index.md) : Fullscreen controller button.
- [`<tp-icon>`](#/components/icon/index.md) : SVG icon component with inline, URL, and registry sources.
- [`<tp-icon-button>`](#/components/icon-button/index.md) : Accessible icon button component.
- [`<tp-theme>`](#/components/theme/index.md) : Parent-scoped light/dark/auto theme controller with embedded UI.
- [`<tp-toolbar>`](#/components/toolbar/index.md) : Sticky toolbar with start / center / end sections,

### External

<!--
@credit tp-utilities https://www.npmjs.com/package/@tp/tp-utilities
@summary Shared parsers, games and rendering utilities.
-->

- [tp-utilities](https://www.npmjs.com/package/@tp/tp-utilities) : Shared parsers, games and rendering utilities.
<!-- tp-docgen:dependencies:end -->
