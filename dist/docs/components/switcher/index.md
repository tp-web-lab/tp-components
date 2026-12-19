<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="switcher" library="components" size="1.25em"></tp-icon> Switcher

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-switcher>` element switches between horizontal and vertical layouts based on available space.

<!-- tp-docgen:introduction:start -->
<tp-switcher threshold="35rem" gap="1rem">
  <tp-box>1. Plan the content.</tp-box>
  <tp-box>2. Write a draft.</tp-box>
  <tp-box>3. Review the text.</tp-box>
  <tp-box>4. Add illustrations.</tp-box>
  <tp-box>5. Publish the result.</tp-box>
</tp-switcher>
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-switcher" src="/docs/components/switcher/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::::: tp-tabs
no content
: ```html
  <tp-switcher></tp-switcher>
  ```

value attribute
: This component does not use a `value` attribute for initial content.

internal HTML
: Place the content directly inside the **`<tp-switcher>`** element.

  ```html
  <tp-switcher threshold="35rem" gap="1rem">
    <tp-box>1. Plan the content.</tp-box>
    <tp-box>2. Write a draft.</tp-box>
    <tp-box>3. Review the text.</tp-box>
    <tp-box>4. Add illustrations.</tp-box>
    <tp-box>5. Publish the result.</tp-box>
  </tp-switcher>
  ```

internal script
: This component does not read its initial content from an internal script.

external file
: This component does not load its initial content from an external file.

Javascript API
: ```js
  import "/components/switcher/switcher.js";
  import "/components/box/box.js";

  const component = document.createElement("tp-switcher");
  component.setAttribute("threshold", "35rem");
  component.setAttribute("gap", "1rem");
  const box = document.createElement("tp-box");
  box.textContent = "1. Plan the content.";
  component.append(box);
  const box2 = document.createElement("tp-box");
  box2.textContent = "2. Write a draft.";
  component.append(box2);
  const box3 = document.createElement("tp-box");
  box3.textContent = "3. Review the text.";
  component.append(box3);
  const box4 = document.createElement("tp-box");
  box4.textContent = "4. Add illustrations.";
  component.append(box4);
  const box5 = document.createElement("tp-box");
  box5.textContent = "5. Publish the result.";
  component.append(box5);
  document.body.append(component);
  ```
:::::

### Initial configuration

- To adjust the spacing between items, set `gap` to a CSS length such as `1rem`.
- To limit how many items share one row, set `max-horizontal` to the maximum count.
- To stack items below a given width, set `threshold` to the width threshold.
- To use a specific API manifest for component help, set `data-tp-help-src` to the manifest URL.
- To resolve relative help links against a source document, set `data-tp-markdown-source` to the document URL.
- To control the text direction, set `dir` to `ltr`, `rtl` or `auto`.
- To identify the language of the component content, set `lang` to a language tag such as `fr`.

### Keyboard shortcuts

This component has no dedicated keyboard shortcuts.

### Authoring

The default gap is `1rem`, and the default width threshold is `30rem`. Below this available width, the items stack vertically. CSS properties can override these defaults.

`max-horizontal` is absent by default (`""` in the attribute table): there is no per-row limit, and the JavaScript property `maxHorizontal` returns `null`. A positive integer limits the number of items on each row; additional items wrap onto subsequent rows. With five panels, `3` gives a row of three followed by a row of two, and `2` gives rows of two, two and one, provided enough width is available. Items on the last row expand to share its available width. Below `threshold`, the layout still becomes a single column. In Attributes, try `3`, then `2`, and clear the field to remove the per-row limit.

```html
<tp-switcher></tp-switcher>
```

### Programming

#### From a programming language

Each program displays the **Basic usage** example for `tp-switcher`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/switcher/switcher.js"></script>
  ```

import
: ```js
  import "/path/to/components/switcher/switcher.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/switcher/switcher.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/switcher/examples/examples.html" }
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

- [`<tp-base>`](#/components/base/index.md) : Shared base class for tp-* components.

### External

<!--
@summary No external dependency.
-->
No external dependency
<!-- tp-docgen:dependencies:end -->
