<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="mastermind" library="components" size="1.25em"></tp-icon> Mastermind

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-mastermind>` element displays an interactive Mastermind game.

<!-- tp-docgen:introduction:start -->
<tp-mastermind solution="red blue green yellow" attempts="8"></tp-mastermind>
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-mastermind" src="/docs/components/mastermind/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::::: tp-tabs
no content
: ```html
  <tp-mastermind></tp-mastermind>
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
  import "/components/mastermind/mastermind.js";

  const component = document.createElement("tp-mastermind");
  component.setAttribute("solution", "red blue green yellow");
  component.setAttribute("attempts", "8");
  document.body.append(component);
  ```
:::::

### Initial configuration

- To limit the number of guesses, set `attempts` to the maximum attempt count.
- To choose the available colors, set `colors` to a space- or comma-separated list.
- To supply the secret color sequence, set `solution` to space- or comma-separated color names.
- To use a specific API manifest for component help, set `data-tp-help-src` to the manifest URL.
- To resolve relative help links against a source document, set `data-tp-markdown-source` to the document URL.
- To control the text direction, set `dir` to `ltr`, `rtl` or `auto`.
- To identify the language of the component content, set `lang` to a language tag such as `fr`.

### Keyboard shortcuts

This component has no dedicated keyboard shortcuts.

### Authoring

Set `solution` to the secret sequence, with colors separated by spaces or commas. The default palette contains `red`, `blue`, `green`, `yellow`, `orange`, and `purple`.

```html
<tp-mastermind
  solution="red blue green yellow"
  attempts="8"
></tp-mastermind>
```

Use `colors` to customize the available palette. Supported colors are `red`, `blue`, `green`, `yellow`, `orange`, `purple`, `pink`, and `cyan`. A solution can contain between two and eight pegs, and the number of attempts can range from one to twenty.

Select colors to fill the current guess, then choose **Play** on the right of the active row. A filled peg can be replaced by selecting a color and clicking that peg.

The chronometer starts with the first peg and pauses when the code is cracked or the final attempt is used. Its controls are hidden. Undo and redo use icon buttons. Reset keeps the current secret code. The Help dropdown offers **Show next peg**, **Show the solution**, and **Start with another code**, which generates a new code of the same length.

### Programming

#### From a programming language

Each program displays the **Basic usage** example for `tp-mastermind`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/mastermind/mastermind.js"></script>
  ```

import
: ```js
  import "/path/to/components/mastermind/mastermind.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/mastermind/mastermind.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/mastermind/examples/examples.html" }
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
@tp-dependency tp-button
@summary Button component that supports native button and link rendering.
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
- [`<tp-button>`](#/components/button/index.md) : Button component that supports native button and link rendering.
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
@summary No external dependency.
-->
No external dependency
<!-- tp-docgen:dependencies:end -->
