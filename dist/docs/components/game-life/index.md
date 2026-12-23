<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="game-life" library="components" size="1.25em"></tp-icon> Game of Life

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-game-life>` element simulates Conway’s Game of Life on an editable grid.

<!-- tp-docgen:introduction:start -->
<tp-game-life preset="glider" label="Glider" cell-size="14"></tp-game-life>
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-game-life" src="/docs/components/game-life/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::::: tp-tabs
no content
: ```html
  <tp-game-life></tp-game-life>
  ```

  Supply a preset or a pattern to start the simulation.

value attribute
: This component does not use a `value` attribute for initial content.

internal HTML
: Use an internal script for inline source. The next tab shows the accepted script type.

internal script
: ```html
  <tp-game-life>
    <script type="tp/game-life">
      grid width=3 height=3
      pattern(0,0) {
        .*.
        ***
      }
    </script>
  </tp-game-life>
  ```

  The component also accepts `tp/game-life` and `tp/tp-game-life`.

external file
: ```html
  <tp-game-life src="/docs/components/game-life/examples/blinker.life"></tp-game-life>
  ```

Javascript API
: ```js
  import "/components/game-life/game-life.js";

  const component = document.createElement("tp-game-life");
  component.setAttribute("preset", "glider");
  component.setAttribute("label", "Glider");
  component.setAttribute("cell-size", "14");
  document.body.append(component);
  ```
:::::

The shared reader uses the first available source in this order: **`src` → `value` → internal script → direct or predefined content**.

### Initial configuration

- To change the fill color of living cells, set `alive-color` to a CSS color.
- To start automatic generation playback after initialization or reset, add the boolean `autoplay` attribute.
- To change the grid background, set `background` to a CSS color.
- To round the grid cells, set `cell-radius` to a radius in SVG units.
- To resize the cells, set `cell-size` to the side length in SVG units.
- To change the fill color of dead cells, set `dead-color` to a CSS color.
- To change the grid line color, set `grid-color` to a CSS color.
- To change the grid line thickness, set `grid-stroke-width` to the stroke width in SVG units.
- To adjust the delay between generations, set `interval` to a duration of at least 16 milliseconds.
- To title the game controls, set `label` to the title text.
- To pad the grid, set `padding` to the padding in SVG units.
- To start with a built-in pattern, set `preset` to the preset name.
- To override the preset grid height, set `preset-height` to the number of rows.
- To override the preset grid width, set `preset-width` to the number of columns.
- To offset the starting pattern horizontally, set `preset-x` to the number of grid cells.
- To offset the starting pattern vertically, set `preset-y` to the number of grid cells.
- To load a Game of Life program from a file, set `src` to its URL.
- To advance the simulation before the first display, set `steps` to the number of generations.
- To connect cells across opposite grid edges, add the boolean `wrap` attribute.
- To use a specific API manifest for component help, set `data-tp-help-src` to the manifest URL.
- To resolve relative help links against a source document, set `data-tp-markdown-source` to the document URL.
- To control the text direction, set `dir` to `ltr`, `rtl` or `auto`.
- To identify the language of the component content, set `lang` to a language tag such as `fr`.

### Keyboard shortcuts

This component has no dedicated keyboard shortcuts.

### Authoring

Start with `glider`, `blinker`, `toad`, `beacon`, or `gosper-gun`, or provide a program in `<script type="tp/game-life">`.

```html
<tp-game-life preset="glider" label="Glider" cell-size="14"></tp-game-life>
```

### Programming

#### From a programming language

Each program displays the **Basic usage** example for `tp-game-life`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/game-life/game-life.js"></script>
  ```

import
: ```js
  import "/path/to/components/game-life/game-life.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/game-life/game-life.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/game-life/examples/examples.html" }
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
@tp-dependency tp-button-group
@summary Button group component for organizing multiple buttons.
-->
<!--
@tp-dependency tp-toolbar
@summary Sticky toolbar with start / center / end sections,
-->

- [`<tp-base>`](#/components/base/index.md) : Shared base class for tp-* components.
- [`<tp-button>`](#/components/button/index.md) : Button component that supports native button and link rendering.
- [`<tp-button-group>`](#/components/button-group/index.md) : Button group component for organizing multiple buttons.
- [`<tp-toolbar>`](#/components/toolbar/index.md) : Sticky toolbar with start / center / end sections,

### External

<!--
@credit tp-utilities https://www.npmjs.com/package/@tp/tp-utilities
@summary Shared parsers, games and rendering utilities.
-->

- [tp-utilities](https://www.npmjs.com/package/@tp/tp-utilities) : Shared parsers, games and rendering utilities.
<!-- tp-docgen:dependencies:end -->
