<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="pickers" library="components" size="1.25em"></tp-icon> Pickers

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-pickers>` element selects which picker buttons appear beside a menu.

<!-- tp-docgen:introduction:start -->
<tp-pickers value="emoji,symbol"></tp-pickers>
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-pickers" src="/docs/components/pickers/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::::: tp-tabs
no content
: ```html
  <tp-pickers></tp-pickers>
  ```

value attribute
: Set `value` to a comma-separated selection.

internal script
: This component does not read its initial content from an internal script.

external file
: This component does not load its initial content from an external file.

Javascript API
: ```js
  import "/components/pickers/pickers.js";

  const component = document.createElement("tp-pickers");
  component.setAttribute("value", "color,emoji");
  document.body.append(component);
  ```
:::::

### Initial configuration

- To arrange buttons in a row, set `position` to `right` (default) or `left`. For a column above or below the menu, use `top` or `down`, respectively.
- To show buttons initially, set `value` to a comma-separated selection from `color`, `emoji`, `formula`, `icon` and `symbol`. The default selection is empty.
- To use a specific API manifest for component help, set `data-tp-help-src` to the manifest URL.
- To resolve relative help links against a source document, set `data-tp-markdown-source` to the document URL.
- To control the text direction, set `dir` to `ltr`, `rtl` or `auto`.
- To identify the language of the component content, set `lang` to a language tag such as `fr`.

### Keyboard shortcuts

<kbd>Mod</kbd> means <kbd>Ctrl</kbd> on Windows and Linux, or <kbd>Cmd</kbd> on macOS.

- To open the menu or activate a button, press <kbd>Enter</kbd>/<kbd>Space</kbd>.
- To toggle the focused choice, press <kbd>Space</kbd>.
- To close the menu and return focus to its button, press <kbd>Escape</kbd>.

### Authoring

Add the following markup to your document.

```html
<tp-pickers value="emoji,symbol"></tp-pickers>
```

### Programming

#### Importing

::: tp-tabs
script
: Autoloading:

  ```html
  <script type="module" src="tp-loader.js"></script>
  ```

  Cherry picking:

  ```html
  <script type="module" src="/path/to/components/pickers/pickers.js"></script>
  ```

import
: ```js
  import "/path/to/components/pickers/pickers.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/pickers/pickers.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/pickers/examples/examples.html" }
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
@tp-dependency tp-checkbox-list
@summary Transforms a list into a group of checkboxes.
-->
<!--
@tp-dependency tp-color-picker
@summary Viewer for base color tokens defined in `components/base/tp.css`.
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
@tp-dependency tp-emoji-picker
@summary Unicode Emoji 17.0 picker.
-->
<!--
@tp-dependency tp-formula-picker
@summary Browses and selects spreadsheet functions.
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
@tp-dependency tp-icon-picker
@summary Icon picker that lists built-in icons from `icon-internal`
-->
<!--
@tp-dependency tp-symbol-picker
@summary HTML named-character symbol picker.
-->
<!--
@tp-dependency tp-toolbar
@summary Sticky toolbar with start / center / end sections,
-->

- [`<tp-base>`](#/components/base/index.md) : Shared base class for tp-* components.
- [`<tp-checkbox-list>`](#/components/checkbox-list/index.md) : Transforms a list into a group of checkboxes.
- [`<tp-color-picker>`](#/components/color-picker/index.md) : Viewer for base color tokens defined in `components/base/tp.css`.
- [`<tp-divider>`](#/components/divider/index.md) : Visual separator for menus, dropdowns, toolbars, and layouts.
- [`<tp-drawer>`](#/components/drawer/index.md) : Drawer overlay component.
- [`<tp-dropdown>`](#/components/dropdown/index.md) : Dropdown menu component.
- [`<tp-emoji-picker>`](#/components/emoji-picker/index.md) : Unicode Emoji 17.0 picker.
- [`<tp-formula-picker>`](#/components/formula-picker/index.md) : Browses and selects spreadsheet functions.
- [`<tp-icon>`](#/components/icon/index.md) : SVG icon component with inline, URL, and registry sources.
- [`<tp-icon-button>`](#/components/icon-button/index.md) : Accessible icon button component.
- [`<tp-icon-picker>`](#/components/icon-picker/index.md) : Icon picker that lists built-in icons from `icon-internal`
- [`<tp-symbol-picker>`](#/components/symbol-picker/index.md) : HTML named-character symbol picker.
- [`<tp-toolbar>`](#/components/toolbar/index.md) : Sticky toolbar with start / center / end sections,

### External

<!--
@summary No external dependency.
-->
No external dependency
<!-- tp-docgen:dependencies:end -->
