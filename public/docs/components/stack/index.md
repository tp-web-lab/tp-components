<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="stack" library="components" size="1.25em"></tp-icon> Stack

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-stack>` element arranges content vertically with consistent spacing.

<!-- tp-docgen:introduction:start -->
<tp-stack>
  <tp-box>Step 1: Write a draft.</tp-box>
  <tp-box>Step 2: Review the content.</tp-box>
  <tp-box>Step 3: Publish the document.</tp-box>
</tp-stack>
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-stack" src="/docs/components/stack/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::::: tp-tabs
no content
: ```html
  <tp-stack></tp-stack>
  ```

value attribute
: This component does not use a `value` attribute for initial content.

internal HTML
: Place the content directly inside the **`<tp-stack>`** element.

  ```html
  <tp-stack>
    <tp-box>Step 1: Write a draft.</tp-box>
    <tp-box>Step 2: Review the content.</tp-box>
    <tp-box>Step 3: Publish the document.</tp-box>
  </tp-stack>
  ```

internal script
: This component does not read its initial content from an internal script.

external file
: This component does not load its initial content from an external file.

Javascript API
: ```js
  import "/components/stack/stack.js";
  import "/components/box/box.js";

  const component = document.createElement("tp-stack");
  const box = document.createElement("tp-box");
  box.textContent = "Step 1: Write a draft.";
  component.append(box);
  const box2 = document.createElement("tp-box");
  box2.textContent = "Step 2: Review the content.";
  component.append(box2);
  const box3 = document.createElement("tp-box");
  box3.textContent = "Step 3: Publish the document.";
  component.append(box3);
  document.body.append(component);
  ```
:::::

### Initial configuration

- To apply the stack gap to nested siblings, add the boolean `recursive` attribute.
- To insert a flexible gap after a particular child, set `split-after` to its 1-based position.
- To use a specific API manifest for component help, set `data-tp-help-src` to the manifest URL.
- To resolve relative help links against a source document, set `data-tp-markdown-source` to the document URL.
- To control the text direction, set `dir` to `ltr`, `rtl` or `auto`.
- To identify the language of the component content, set `lang` to a language tag such as `fr`.

### Keyboard shortcuts

This component has no dedicated keyboard shortcuts.

### Authoring

`recursive` applies the stack spacing to nested siblings as well as direct children. Without it, only the direct children are spaced.

`split-after` is a one-based child index: `1` inserts flexible space after the first child, `2` after the second. By default the attribute is absent (`""` in the attribute table), so there is no split; the JavaScript property `splitAfter` returns `null`. Leave the Attributes field empty to keep this default. The stack needs extra available height for the effect to be visible, and the index must precede another child.

In Attributes, enable `recursive` to separate the three lines inside the first box. Enter `1` or `2` in `split-after` to push the following boxes toward the bottom of the fixed-height preview. Clear the field to restore normal spacing.

```html
<tp-stack split-after="2" style="height: 30rem">
  <tp-box>Header</tp-box>
  <tp-box>Content</tp-box>
  <tp-box>Footer pushed toward the bottom</tp-box>
</tp-stack>
```

### Programming

#### From a programming language

Each program displays the **Basic usage** example for `tp-stack`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/stack/stack.js"></script>
  ```

import
: ```js
  import "/path/to/components/stack/stack.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/stack/stack.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/stack/examples/examples.html" }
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
