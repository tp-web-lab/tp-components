<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="tools" library="components" size="1.25em"></tp-icon> Tools

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-tools>` element selects which document tools appear beside a menu.

<!-- tp-docgen:introduction:start -->
<tp-tools value="sources,calculator,post-it,code,zip" url="https://github.com/tp-web-lab/tp-components"></tp-tools>
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-tools" src="/docs/components/tools/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::::: tp-tabs
no content
: ```html
  <tp-tools></tp-tools>
  ```

value attribute
: Set `value` to a comma-separated selection.

internal script
: This component does not read its initial content from an internal script.

external file
: This component does not load its initial content from an external file.

Javascript API
: ```js
  import "/components/tools/tools.js";

  const component = document.createElement("tp-tools");
  component.setAttribute("value", "calculator,code");
  document.body.append(component);
  ```
:::::

### Initial configuration

- To arrange buttons in a row, set `position` to `right` (default) or `left`. For a column above or below the menu, use `top` or `down`, respectively.
- To limit the choices, set `available` to a comma-separated list of tool names. Omit it to allow all five. An empty list disables every checkbox.
- To show buttons initially, set `value` to a comma-separated selection from `sources`, `calculator`, `post-it`, `code` and `zip`. The default selection is empty. The names `code-viewer` and `zip-archive` are also accepted for `code` and `zip`.
- To choose a document, set `for` to its CSS selector. By default the nearest page component or the current page is used.
- To open a specific repository, set `url` to its address. Sources otherwise uses the document Git link or the page URL.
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

The menu controls which buttons appear. The five buttons keep the same order regardless of the order of the names in `value`.

| Tool | Name in `value` | Action |
| --- | --- | --- |
| :tp-icon:{name="github" size="1.5em"} [Sources](../sources/index.md) | `sources` | Open the repository in a new tab. The icon follows the hosting service. |
| :tp-icon:{name="calculator" library="components" size="1.5em"} [Calculator](../calculator/index.md) | `calculator` | Open the scientific calculator and return to the current calculation. |
| :tp-icon:{name="post-it-editor" library="components" size="1.5em"} [Post-it](../post-it-editor/index.md) | `post-it` | Attach notes to page elements and manage personal annotations. |
| :tp-icon:{name="code-viewer" library="components" size="1.5em"} [Code](../code-viewer/index.md) | `code` | Open the markup converter on the original language tab. |
| :tp-icon:{name="folder-zip" size="1.5em"} [Save as ZIP](../zip-archive/index.md) | `zip` | Save the document and local resources together. |

Use `value` to show all five buttons initially.

```html
<tp-tools value="sources,calculator,post-it,code,zip" url="https://github.com/tp-web-lab/tp-components"></tp-tools>
```

To offer only Code and ZIP while displaying just Code initially, use the following configuration. **All tools** then toggles only these two commands.

```html
<tp-tools available="code,zip" value="code"></tp-tools>
```

In a single-page or multi-page document, a nonempty `toolbar` list sets both the available tools and the initial selection. For example, `toolbar="calc,code,theme"` enables Calculator and Code in Tools and preselects Theme in Controllers.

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
  <script type="module" src="/path/to/components/tools/tools.js"></script>
  ```

import
: ```js
  import "/path/to/components/tools/tools.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/tools/tools.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/tools/examples/examples.html" }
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
@tp-dependency tp-calculator
@summary Provides a scientific calculator with an editable expression and degree/radian modes.
-->
<!--
@tp-dependency tp-checkbox-list
@summary Transforms a list into a group of checkboxes.
-->
<!--
@tp-dependency tp-code-viewer
@summary Opens the markup converter on the source language of a document.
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
@tp-dependency tp-icon
@summary SVG icon component with inline, URL, and registry sources.
-->
<!--
@tp-dependency tp-icon-button
@summary Accessible icon button component.
-->
<!--
@tp-dependency tp-post-it-editor
@summary Creates and edits persistent personal annotations attached to document elements.
-->
<!--
@tp-dependency tp-sources
@summary Source repository link button.
-->
<!--
@tp-dependency tp-toolbar
@summary Sticky toolbar with start / center / end sections,
-->
<!--
@tp-dependency tp-zip-archive
@summary Saves a document and its local resources as a zip archive.
-->

- [`<tp-base>`](#/components/base/index.md) : Shared base class for tp-* components.
- [`<tp-calculator>`](#/components/calculator/index.md) : Provides a scientific calculator with an editable expression and degree/radian modes.
- [`<tp-checkbox-list>`](#/components/checkbox-list/index.md) : Transforms a list into a group of checkboxes.
- [`<tp-code-viewer>`](#/components/code-viewer/index.md) : Opens the markup converter on the source language of a document.
- [`<tp-divider>`](#/components/divider/index.md) : Visual separator for menus, dropdowns, toolbars, and layouts.
- [`<tp-drawer>`](#/components/drawer/index.md) : Drawer overlay component.
- [`<tp-dropdown>`](#/components/dropdown/index.md) : Dropdown menu component.
- [`<tp-icon>`](#/components/icon/index.md) : SVG icon component with inline, URL, and registry sources.
- [`<tp-icon-button>`](#/components/icon-button/index.md) : Accessible icon button component.
- [`<tp-post-it-editor>`](#/components/post-it-editor/index.md) : Creates and edits persistent personal annotations attached to document elements.
- [`<tp-sources>`](#/components/sources/index.md) : Source repository link button.
- [`<tp-toolbar>`](#/components/toolbar/index.md) : Sticky toolbar with start / center / end sections,
- [`<tp-zip-archive>`](#/components/zip-archive/index.md) : Saves a document and its local resources as a zip archive.

### External

<!--
@summary No external dependency.
-->
No external dependency
<!-- tp-docgen:dependencies:end -->
