<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="radio-list" library="components" size="1.25em"></tp-icon> Radio list

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-radio-list>` element presents a list of mutually exclusive choices.

<!-- tp-docgen:introduction:start -->
<tp-radio-list name="theme" value="2" orientation="horizontal">
    <ul><li>Light</li><li>Automatic</li><li>Dark</li></ul>
  </tp-radio-list>
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-radio-list" src="/docs/components/radio-list/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::::: tp-tabs
no content
: ```html
  <tp-radio-list></tp-radio-list>
  ```

value attribute
: ```html
  <tp-radio-list name="theme" value="2" orientation="horizontal">
      <ul><li>Light</li><li>Automatic</li><li>Dark</li></ul>
    </tp-radio-list>
  ```

  Set `value` to the 1-based index of an option to preselect an option.

internal HTML
: Place the unordered list directly inside the **`<tp-radio-list>`** element.

  ```html
  <tp-radio-list name="theme" value="2" orientation="horizontal">
      <ul><li>Light</li><li>Automatic</li><li>Dark</li></ul>
    </tp-radio-list>
  ```

internal script
: This component does not read its initial content from an internal script.

external file
: This component does not load its initial content from an external file.

Javascript API
: ```js
  import "/components/radio-list/radio-list.js";

  const component = document.createElement("tp-radio-list");
  component.setAttribute("name", "theme");
  component.setAttribute("value", "2");
  component.setAttribute("orientation", "horizontal");
  const ul = document.createElement("ul");
  const li = document.createElement("li");
  li.textContent = "Light";
  ul.append(li);
  const li2 = document.createElement("li");
  li2.textContent = "Automatic";
  ul.append(li2);
  const li3 = document.createElement("li");
  li3.textContent = "Dark";
  ul.append(li3);
  component.append(ul);
  document.body.append(component);
  ```
:::::

### Initial configuration

- To display radio choices inside a `tp-dropdown`, add the boolean `select` attribute (absent by default). Remove it, or set the JavaScript `select` property to `false`, to restore individual radio buttons.

- To display a label for the group, set `label` to the label text.
- To position the label, set `label-position` to `top`, `bottom`, `start` or `end`.
- To name the field in form data, set `name` to the field name.
- To choose the layout direction, set `orientation` to `horizontal` or `vertical`.
- To preselect a radio option, set `value` to its 1-based index.
- To use a specific API manifest for component help, set `data-tp-help-src` to the manifest URL.
- To resolve relative help links against a source document, set `data-tp-markdown-source` to the document URL.
- To control the text direction, set `dir` to `ltr`, `rtl` or `auto`.
- To identify the language of the component content, set `lang` to a language tag such as `fr`.

### Keyboard shortcuts

<kbd>Mod</kbd> means <kbd>Ctrl</kbd> on Windows and Linux, or <kbd>Cmd</kbd> on macOS.

- To select the focused option, press <kbd>Space</kbd>.
- To select another enabled radio option, press <kbd>ArrowLeft</kbd>/<kbd>ArrowUp</kbd>/<kbd>ArrowRight</kbd>/<kbd>ArrowDown</kbd> in the group.

### Authoring

Group choices by placing a `tp-divider` in its own list item. The separator runs across a vertical list and stands upright in a horizontal list. It works in `select` mode, receives no focus and does not count towards the two required choices. Here, `value="2"` selects Europe.

```html
<tp-radio-list label="Basemap" select value="2">
  <ul>
    <li>OpenStreetMap</li>
    <li><tp-divider></tp-divider></li>
    <li>Europe</li>
    <li>Africa</li>
  </ul>
</tp-radio-list>
```

In `select` mode, keep the same direct `ul` or `ol` and `li` choices. The original inputs and rich labels are automatically placed inside a `tp-dropdown`. Its trigger summarizes the selected choices. The checkbox dropdown stays open for multiple changes; the radio dropdown closes after a choice. Item indexes, disabled choices, `value`, change events and `reset()` keep their existing meaning. `orientation` also applies inside the dropdown. Like other HTML boolean attributes, `select="false"` still enables the mode: remove the attribute to disable it.

Set `label` to display a name for the whole group. `label-position` accepts `top` (default), `bottom`, `start`, or `end`; use `label-position="start"` to place it beside the choices. Start and end follow the writing direction. The label names the group through `aria-labelledby`, and clicking it focuses the selected option or the first available option. No `fieldset` is created; keep the choices in the component's direct `ul`. Removing `label` restores the unlabeled layout without changing the selection.

The `value` attribute is the one-based index of the selected item. Listen for `tp-radio-list-change` to receive the selected value and label.

```html
<tp-radio-list name="theme" value="2" orientation="horizontal">
  <ul><li>Light</li><li>Automatic</li><li>Dark</li></ul>
</tp-radio-list>
```

### Programming

#### From a programming language

Each program displays the **Basic usage** example for `tp-radio-list`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/radio-list/radio-list.js"></script>
  ```

import
: ```js
  import "/path/to/components/radio-list/radio-list.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/radio-list/radio-list.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/radio-list/examples/examples.html" }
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
@tp-dependency tp-divider
@summary Visual separator for menus, dropdowns, toolbars, and layouts.
-->
<!--
@tp-dependency tp-dropdown
@summary Dropdown menu component.
-->

- [`<tp-base>`](#/components/base/index.md) : Shared base class for tp-* components.
- [`<tp-button>`](#/components/button/index.md) : Button component that supports native button and link rendering.
- [`<tp-divider>`](#/components/divider/index.md) : Visual separator for menus, dropdowns, toolbars, and layouts.
- [`<tp-dropdown>`](#/components/dropdown/index.md) : Dropdown menu component.

### External

<!--
@summary No external dependency.
-->
No external dependency
<!-- tp-docgen:dependencies:end -->
