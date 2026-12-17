<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="checkbox-list" library="components" size="1.25em"></tp-icon> Checkbox list

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-checkbox-list>` element presents a list of independently selectable choices.

<!-- tp-docgen:introduction:start -->
<tp-checkbox-list name="topics" value="1,3">
    <ul><li>HTML</li><li>CSS</li><li>JavaScript</li></ul>
  </tp-checkbox-list>
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-checkbox-list" src="/docs/components/checkbox-list/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::::: tp-tabs
no content
: ```html
  <tp-checkbox-list></tp-checkbox-list>
  ```

value attribute
: ```html
  <tp-checkbox-list name="topics" value="1,3">
      <ul><li>HTML</li><li>CSS</li><li>JavaScript</li></ul>
    </tp-checkbox-list>
  ```

  Set `value` to a comma-separated list of 1-based option indexes to preselect options.

internal HTML
: Place the unordered list directly inside the **`<tp-checkbox-list>`** element.

  ```html
  <tp-checkbox-list name="topics" value="1,3">
      <ul><li>HTML</li><li>CSS</li><li>JavaScript</li></ul>
    </tp-checkbox-list>
  ```

internal script
: This component does not read its initial content from an internal script.

external file
: This component does not load its initial content from an external file.

Javascript API
: ```js
  import "/components/checkbox-list/checkbox-list.js";

  const component = document.createElement("tp-checkbox-list");
  component.setAttribute("name", "topics");
  component.setAttribute("value", "1,3");
  const ul = document.createElement("ul");
  const li = document.createElement("li");
  li.textContent = "HTML";
  ul.append(li);
  const li2 = document.createElement("li");
  li2.textContent = "CSS";
  ul.append(li2);
  const li3 = document.createElement("li");
  li3.textContent = "JavaScript";
  ul.append(li3);
  component.append(ul);
  document.body.append(component);
  ```
:::::

### Initial configuration

- To display checkbox choices inside a `tp-dropdown`, add the boolean `select` attribute (absent by default). Remove it, or set the JavaScript `select` property to `false`, to restore individual checkboxes.

- To display a label for the group, set `label` to the label text.
- To position the label, set `label-position` to `top`, `bottom`, `start` or `end`.
- To name the field in form data, set `name` to the field name.
- To choose the layout direction, set `orientation` to `horizontal` or `vertical`.
- To preselect several options, set `value` to comma-separated 1-based indexes such as `1,3`.
- To use a specific API manifest for component help, set `data-tp-help-src` to the manifest URL.
- To resolve relative help links against a source document, set `data-tp-markdown-source` to the document URL.
- To control the text direction, set `dir` to `ltr`, `rtl` or `auto`.
- To identify the language of the component content, set `lang` to a language tag such as `fr`.

### Keyboard shortcuts

<kbd>Mod</kbd> means <kbd>Ctrl</kbd> on Windows and Linux, or <kbd>Cmd</kbd> on macOS.

- To select or clear the focused checkbox, press <kbd>Space</kbd>.

### Authoring

In `select` mode, keep the same direct `ul` or `ol` and `li` choices. The original inputs and rich labels are automatically placed inside a `tp-dropdown`. Its trigger summarizes the selected choices. The checkbox dropdown stays open for multiple changes; the radio dropdown closes after a choice. Item indexes, disabled choices, `value`, change events and `reset()` keep their existing meaning. `orientation` also applies inside the dropdown. Like other HTML boolean attributes, `select="false"` still enables the mode: remove the attribute to disable it.

Set `label` to display a name for the whole group. `label-position` accepts `top` (default), `bottom`, `start`, or `end`; use `label-position="start"` to place it beside the choices. Start and end follow the writing direction. The label names the group through `aria-labelledby`, and clicking it focuses the selected option or the first available option. No `fieldset` is created; keep the choices in the component's direct `ul`. Removing `label` restores the unlabeled layout without changing the selection.

The `value` attribute contains comma-separated, one-based item indexes. Listen for `tp-checkbox-list-change` to receive the current value and label.

```html
<tp-checkbox-list name="topics" value="1,3">
  <ul><li>HTML</li><li>CSS</li><li>JavaScript</li></ul>
</tp-checkbox-list>
```

### Programming

#### From a programming language

Each program displays the **Basic usage** example for `tp-checkbox-list`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/checkbox-list/checkbox-list.js"></script>
  ```

import
: ```js
  import "/path/to/components/checkbox-list/checkbox-list.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/checkbox-list/checkbox-list.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/checkbox-list/examples/examples.html" }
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
@tp-dependency tp-dropdown
@summary Dropdown menu component.
-->

- [`<tp-base>`](#/components/base/index.md) : Shared base class for tp-* components.
- [`<tp-button>`](#/components/button/index.md) : Button component that supports native button and link rendering.
- [`<tp-dropdown>`](#/components/dropdown/index.md) : Dropdown menu component.

### External

<!--
@summary No external dependency.
-->
No external dependency
<!-- tp-docgen:dependencies:end -->
