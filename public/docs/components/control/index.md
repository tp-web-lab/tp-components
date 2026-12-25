<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="control" library="components" size="1.25em"></tp-icon> Control

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-control>` element selects which interface controllers appear in a compact toolbar.

<!-- tp-docgen:introduction:start -->
<tp-box data-tp-color-scope="">
  <tp-control value="color,theme"></tp-control>
  <p>Change the color or theme of this box. The inline code <code>hello(world)</code> uses the selected brand color.</p>
</tp-box>
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-control" src="/docs/components/control/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::::: tp-tabs
no content
: ```html
  <tp-control></tp-control>
  ```

value attribute
: ```html
  <tp-control value="color,theme"></tp-control>
  ```

internal HTML
: This component does not use child HTML for its initial content.

internal script
: This component does not read its initial content from an internal script.

external file
: This component does not load its initial content from an external file.

Javascript API
: ```js
  import "/components/control/control.js";

  const component = document.createElement("tp-control");
  component.setAttribute("value", "color,theme");
  document.body.append(component);
  ```
:::::

### Initial configuration

- To target a specific element for direction, color, theme and fullscreen, set `anchor` to its CSS selector.
- To offer a choice of document languages, set `langs` to comma-separated language codes such as `en,fr`.
- To load the documentation, set `repository` to the directory path.
- To choose the visible controllers, set `value` to their comma-separated names.
- To use a specific API manifest for component help, set `data-tp-help-src` to the manifest URL.
- To resolve relative help links against a source document, set `data-tp-markdown-source` to the document URL.
- To control the text direction, set `dir` to `ltr`, `rtl` or `auto`.
- To identify the language of the component content, set `lang` to a language tag such as `fr`.

### Keyboard shortcuts

<kbd>Mod</kbd> means <kbd>Ctrl</kbd> on Windows and Linux, or <kbd>Cmd</kbd> on macOS.

- To open or close the dropdown, press <kbd>Enter</kbd>/<kbd>Space</kbd> on Controllers.
- To show or hide the corresponding controller, press <kbd>Space</kbd> on a checkbox.
- To close the dropdown and return focus to Controllers, press <kbd>Escape</kbd>.

### Authoring

Add `data-tp-color-scope` to a surrounding `tp-box` to keep color changes local. The introductory example uses this explicit scope; its theme also applies only to the box.

Use `value` to set the initially visible controllers, separated by commas: `clock`, `lang`, `dir`, `color`, `theme`, `screen` and `fullscreen`. An empty value initially hides them all. The menu always offers every controller; `tp-control` itself is excluded.

The toolbar appears to the left of the Controllers button, in this order: Clock, Language, Direction, Color, Theme, Screen, Fullscreen. Hiding a controller preserves its current setting. The color controller shares the nearest existing brand scope, so it follows changes to the page palette; without an existing scope it controls the surrounding content. Direction, theme and fullscreen retain their usual scope through the toolbar and `tp-control` container. Language and screen retain their usual document behavior.

Set `langs` and `repository` to configure the embedded language controller. `langs` defaults to `en`.

Listen to `tp-control-change` for reader selections; `event.detail` contains the comma-separated `value` and the `controllers` array. Updating `value` from JavaScript also updates the toolbar and menu.

### Programming

#### From a programming language

Each program displays the **Basic usage** example for `tp-control`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/control/control.js"></script>
  ```

import
: ```js
  import "/path/to/components/control/control.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/control/control.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/control/examples/examples.html" }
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
@tp-dependency tp-clock
@summary Live clock component with digital or analogic display and date tooltip.
-->
<!--
@tp-dependency tp-color
@summary Brand color preset controller scoped to the containing element.
-->
<!--
@tp-dependency tp-dir
@summary Reading-direction controller (`ltr`/`rtl`/`auto`) with embedded UI.
-->
<!--
@tp-dependency tp-divider
@summary Visual separator for menus, dropdowns, toolbars, and layouts.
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
@tp-dependency tp-lang
@summary Documentation language selector.
-->
<!--
@tp-dependency tp-screen
@summary Responsive page preview in selectable device viewports.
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
- [`<tp-checkbox-list>`](#/components/checkbox-list/index.md) : Transforms a list into a group of checkboxes.
- [`<tp-clock>`](#/components/clock/index.md) : Live clock component with digital or analogic display and date tooltip.
- [`<tp-color>`](#/components/color/index.md) : Brand color preset controller scoped to the containing element.
- [`<tp-dir>`](#/components/dir/index.md) : Reading-direction controller (`ltr`/`rtl`/`auto`) with embedded UI.
- [`<tp-divider>`](#/components/divider/index.md) : Visual separator for menus, dropdowns, toolbars, and layouts.
- [`<tp-dropdown>`](#/components/dropdown/index.md) : Dropdown menu component.
- [`<tp-fullscreen>`](#/components/fullscreen/index.md) : Fullscreen controller button.
- [`<tp-icon>`](#/components/icon/index.md) : SVG icon component with inline, URL, and registry sources.
- [`<tp-icon-button>`](#/components/icon-button/index.md) : Accessible icon button component.
- [`<tp-lang>`](#/components/lang/index.md) : Documentation language selector.
- [`<tp-screen>`](#/components/screen/index.md) : Responsive page preview in selectable device viewports.
- [`<tp-theme>`](#/components/theme/index.md) : Parent-scoped light/dark/auto theme controller with embedded UI.
- [`<tp-toolbar>`](#/components/toolbar/index.md) : Sticky toolbar with start / center / end sections,

### External

<!--
@summary No external dependency.
-->
No external dependency
<!-- tp-docgen:dependencies:end -->
