<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="binary" library="components" size="1.25em"></tp-icon> Binary

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-binary>` element displays an interactive Binary puzzle.

<!-- tp-docgen:introduction:start -->
<tp-binary>
        <ol>
          <li>1010110!0</li>
          <li>01!01!0011!</li>
          <li>0010101!1!</li>
          <li>11!01!0100</li>
          <li>10011001!</li>
          <li>0!110!1010</li>
          <li>0110!0!101</li>
          <li>10!0101!10</li>
        </ol>
      </tp-binary>
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-binary" src="/docs/components/binary/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::::: tp-tabs
no content
: ```html
  <tp-binary></tp-binary>
  ```

value attribute
: This component does not use a `value` attribute for initial content.

internal HTML
: Place the ordered list directly inside the **`<tp-binary>`** element.

  ```html
  <tp-binary>
          <ol>
            <li>1010110!0</li>
            <li>01!01!0011!</li>
            <li>0010101!1!</li>
            <li>11!01!0100</li>
            <li>10011001!</li>
            <li>0!110!1010</li>
            <li>0110!0!101</li>
            <li>10!0101!10</li>
          </ol>
        </tp-binary>
  ```

internal script
: This component does not read its initial content from an internal script.

external file
: This component does not load its initial content from an external file.

Javascript API
: ```js
  import "/components/binary/binary.js";

  const puzzle = document.createElement("tp-binary");
  const rows = [
    "1010110!0",
    "01!01!0011!",
    "0010101!1!",
    "11!01!0100",
    "10011001!",
    "0!110!1010",
    "0110!0!101",
    "10!0101!10",
  ];
  puzzle.setAttribute("puzzle", rows.join("\n"));
  document.body.append(puzzle);
  ```
:::::

### Initial configuration

- To initialize the puzzle grid, set `puzzle` to the rows separated by newlines.
- To use a specific API manifest for component help, set `data-tp-help-src` to the manifest URL.
- To resolve relative help links against a source document, set `data-tp-markdown-source` to the document URL.
- To control the text direction, set `dir` to `ltr`, `rtl` or `auto`.
- To identify the language of the component content, set `lang` to a language tag such as `fr`.

### Keyboard shortcuts

This component has no dedicated keyboard shortcuts.

### Authoring

Set `puzzle` to an even number of rows separated by line breaks. The number of rows and columns must be identical. In HTML attributes, use `&#10;` to preserve each line break.

Digits `0` and `1` define the solution. Add `!` after a digit to display it as a fixed clue when the game starts; digits without `!` remain hidden and must be found by the player.

```html
<tp-binary
  puzzle="1010110!0&#10;01!01!0011!&#10;0010101!1!&#10;11!01!0100&#10;10011001!&#10;0!110!1010&#10;0110!0!101&#10;10!0101!10"
></tp-binary>
```

The same puzzle can also be provided as an ordered or unordered list:

```html
<tp-binary>
  <ol>
    <li>1010110!0</li>
    <li>01!01!0011!</li>
    <li>0010101!1!</li>
    <li>11!01!0100</li>
    <li>10011001!</li>
    <li>0!110!1010</li>
    <li>0110!0!101</li>
    <li>10!0101!10</li>
  </ol>
</tp-binary>
```

Click an editable square, then enter `0` or `1`. The controls let you undo or redo moves and request assistance.

### Programming

#### From a programming language

Each program displays the **Basic usage** example for `tp-binary`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/binary/binary.js"></script>
  ```

import
: ```js
  import "/path/to/components/binary/binary.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/binary/binary.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/binary/examples/examples.html" }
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
@credit tp-utilities https://www.npmjs.com/package/@tp/tp-utilities
@summary Shared parsers, games and rendering utilities.
-->

- [tp-utilities](https://www.npmjs.com/package/@tp/tp-utilities) : Shared parsers, games and rendering utilities.
<!-- tp-docgen:dependencies:end -->
