<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="yakazu" library="components" size="1.25em"></tp-icon> Yakazu

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-yakazu>` element presents a Yakazu number puzzle with pencil marks, validation and undo controls.

<!-- tp-docgen:introduction:start -->
<tp-yakazu>
      <ol>
      <li>25431#9#4!</li>
      <li>1#1524673</li>
      <li>#13!2#12#2</li>
      <li>2#563274!1</li>
      <li>12674385!#</li>
      <li>34!21!5#1!2#</li>
      <li>#1#412563</li>
      <li>2!31#2!#312</li>
      <li>1#21#2431</li>
      </ol>
      </tp-yakazu>
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-yakazu" src="/docs/components/yakazu/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::::: tp-tabs
no content
: ```html
  <tp-yakazu></tp-yakazu>
  ```

value attribute
: This component does not use a `value` attribute for initial content.

internal script
: This component does not read its initial content from an internal script.

external file
: This component does not load its initial content from an external file.

Javascript API
: ```js
  import "/components/yakazu/yakazu.js";

  const puzzle = document.createElement("tp-yakazu");
  const rows = [
    "25431#9#4!",
    "1#1524673",
    "#13!2#12#2",
    "2#563274!1",
    "12674385!#",
    "34!21!5#1!2#",
    "#1#412563",
    "2!31#2!#312",
    "1#21#2431",
  ];
  const list = document.createElement("ol");
  for (const row of rows) {
    const item = document.createElement("li");
    item.textContent = row;
    list.append(item);
  }
  puzzle.append(list);
  document.body.append(puzzle);
  ```
:::::

### Initial configuration

- To use a specific API manifest for component help, set `data-tp-help-src` to the manifest URL.
- To resolve relative help links against a source document, set `data-tp-markdown-source` to the document URL.
- To control the text direction, set `dir` to `ltr`, `rtl` or `auto`.
- To identify the language of the component content, set `lang` to a language tag such as `fr`.

### Keyboard shortcuts

This component has no dedicated keyboard shortcuts.

### Authoring

Use `<tp-yakazu>` as shown below.

```html
<tp-yakazu>
<ol>
<li>25431#9#4!</li>
<li>1#1524673</li>
<li>#13!2#12#2</li>
<li>2#563274!1</li>
<li>12674385!#</li>
<li>34!21!5#1!2#</li>
<li>#1#412563</li>
<li>2!31#2!#312</li>
<li>1#21#2431</li>
</ol>
</tp-yakazu>
```

### Importing

::: tp-tabs
script
: Autoloading:

  ```html
  <script type="module" src="tp-loader.js"></script>
  ```

  Cherry picking:

  ```html
  <script type="module" src="/path/to/components/yakazu/yakazu.js"></script>
  ```

import
: ```js
  import "/path/to/components/yakazu/yakazu.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/yakazu/yakazu.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/yakazu/examples/examples.html" }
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
