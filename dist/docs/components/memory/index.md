<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="memory" library="components" size="1.25em"></tp-icon> Memory

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-memory>` element creates a memory matching game.

<!-- tp-docgen:introduction:start -->
<tp-memory label="Match the fruits">
  <ol><li>Apple</li><li>Pear</li><li>Plum</li></ol>
</tp-memory>
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-memory" src="/docs/components/memory/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::::: tp-tabs
no content
: ```html
  <tp-memory></tp-memory>
  ```

value attribute
: This component does not use a `value` attribute for initial content.

internal HTML
: Place the ordered list directly inside the **`<tp-memory>`** element.

  ```html
  <tp-memory label="Match the fruits">
    <ol><li>Apple</li><li>Pear</li><li>Plum</li></ol>
  </tp-memory>
  ```

internal script
: This component does not read its initial content from an internal script.

external file
: This component does not load its initial content from an external file.

Javascript API
: ```js
  import "/components/memory/memory.js";

  const component = document.createElement("tp-memory");
  component.setAttribute("label", "Match the fruits");
  const ol = document.createElement("ol");
  const li = document.createElement("li");
  li.textContent = "Apple";
  ol.append(li);
  const li2 = document.createElement("li");
  li2.textContent = "Pear";
  ol.append(li2);
  const li3 = document.createElement("li");
  li3.textContent = "Plum";
  ol.append(li3);
  component.append(ol);
  document.body.append(component);
  ```
:::::

### Initial configuration

- To change the card back, set `back` to an image URL or the preset `blue` or `red`.
- To change how long unmatched cards stay visible, set `mismatch-delay` to the delay in milliseconds.
- To use a specific API manifest for component help, set `data-tp-help-src` to the manifest URL.
- To resolve relative help links against a source document, set `data-tp-markdown-source` to the document URL.
- To control the text direction, set `dir` to `ltr`, `rtl` or `auto`.
- To identify the language of the component content, set `lang` to a language tag such as `fr`.

### Keyboard shortcuts

This component has no dedicated keyboard shortcuts.

### Authoring

Provide one `<li>` for each distinct pair. The list may be an `<ol>` or a `<ul>` and each item can contain text, images, SVG, or other `tp-*` components. With `n` items, `<tp-memory>` creates `2 × n` flip cards.

Memory cards use `button-position="none"`: click directly on a card to turn it over.

```html
<tp-memory>
  <ol>
    <li><img src="/src/components/card/cards/hearts/hk.svg" alt="King of hearts"></li>
    <li><img src="/src/components/card/cards/spades/sq.svg" alt="Queen of spades"></li>
    <li><img src="/src/components/card/cards/clubs/ca.svg" alt="Ace of clubs"></li>
  </ol>
</tp-memory>
```

Cards adapt their width and height to their content. Images and SVGs retain their proportions and are limited to `--tp-memory-card-max-width`.

The default card back is the blue OpenDecks SVG. Use `back="blue"` or `back="red"` for the two bundled playing-card backs, or provide an image URL such as a `logo-tp-*` SVG. Use `mismatch-delay` to change the 1000 ms delay.

#### History

Undo and Redo revisit completed pair attempts without reshuffling the cards. They are unavailable during the unmatched-pair animation. Reset begins a new shuffled game and clears the recorded attempts.

### Programming

#### From a programming language

Each program displays the **Basic usage** example for `tp-memory`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/memory/memory.js"></script>
  ```

import
: ```js
  import "/path/to/components/memory/memory.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/memory/memory.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/memory/examples/examples.html" }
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
@tp-dependency tp-flip-card
@summary Card with a cyclic sequence of faces.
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
@tp-dependency tp-switcher
@summary Switches between horizontal and vertical layouts based on available space.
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
- [`<tp-flip-card>`](#/components/flip-card/index.md) : Card with a cyclic sequence of faces.
- [`<tp-fullscreen>`](#/components/fullscreen/index.md) : Fullscreen controller button.
- [`<tp-icon>`](#/components/icon/index.md) : SVG icon component with inline, URL, and registry sources.
- [`<tp-icon-button>`](#/components/icon-button/index.md) : Accessible icon button component.
- [`<tp-switcher>`](#/components/switcher/index.md) : Switches between horizontal and vertical layouts based on available space.
- [`<tp-theme>`](#/components/theme/index.md) : Parent-scoped light/dark/auto theme controller with embedded UI.
- [`<tp-toolbar>`](#/components/toolbar/index.md) : Sticky toolbar with start / center / end sections,

### External

<!--
@summary No external dependency.
-->
No external dependency
<!-- tp-docgen:dependencies:end -->
