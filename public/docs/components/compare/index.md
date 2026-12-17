<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="compare" library="components" size="1.25em"></tp-icon> Compare

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-compare>` element compares two views of content with an adjustable dividing line.

<!-- tp-docgen:introduction:start -->
<tp-compare position="50%" before-label="Before" after-label="After" style="height: 12rem;">
  <tp-box slot="before" style="height: 100%; background: var(--tp-neutral-fill-softer); color: var(--tp-neutral-text-on-soft);">Before: the original design</tp-box>
  <tp-box slot="after" style="height: 100%; background: var(--tp-brand-fill-softer); color: var(--tp-brand-text-on-soft);">After: the updated design</tp-box>
</tp-compare>
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-compare" src="/docs/components/compare/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::::: tp-tabs
no content
: ```html
  <tp-compare></tp-compare>
  ```

value attribute
: This component does not use a `value` attribute for initial content.

internal HTML
: Place the content directly inside the **`<tp-compare>`** element.

  ```html
  <tp-compare position="50%" before-label="Before" after-label="After" style="height: 12rem;">
    <tp-box slot="before" style="height: 100%; background: var(--tp-neutral-fill-softer); color: var(--tp-neutral-text-on-soft);">Before: the original design</tp-box>
    <tp-box slot="after" style="height: 100%; background: var(--tp-brand-fill-softer); color: var(--tp-brand-text-on-soft);">After: the updated design</tp-box>
  </tp-compare>
  ```

internal script
: This component does not read its initial content from an internal script.

external file
: This component does not load its initial content from an external file.

Javascript API
: ```js
  import "/components/compare/compare.js";
  import "/components/box/box.js";

  const component = document.createElement("tp-compare");
  component.setAttribute("position", "50%");
  component.setAttribute("before-label", "Before");
  component.setAttribute("after-label", "After");
  component.setAttribute("style", "height: 12rem;");
  const box = document.createElement("tp-box");
  box.setAttribute("slot", "before");
  box.setAttribute("style", "height: 100%; background: var(--tp-neutral-fill-softer); color: var(--tp-neutral-text-on-soft);");
  box.textContent = "Before: the original design";
  component.append(box);
  const box2 = document.createElement("tp-box");
  box2.setAttribute("slot", "after");
  box2.setAttribute("style", "height: 100%; background: var(--tp-brand-fill-softer); color: var(--tp-brand-text-on-soft);");
  box2.textContent = "After: the updated design";
  component.append(box2);
  document.body.append(component);
  ```
:::::

### Initial configuration

- To label the after layer, set `after-label` to the label text.
- To label the before layer, set `before-label` to the label text.
- To choose the split direction, set `orientation` to `horizontal` or `vertical`.
- To choose the initial divider position, set `position` to a percentage such as `40%`.
- To persist the position between visits, set `storage-key` to a local storage key.
- To use a specific API manifest for component help, set `data-tp-help-src` to the manifest URL.
- To resolve relative help links against a source document, set `data-tp-markdown-source` to the document URL.
- To control the text direction, set `dir` to `ltr`, `rtl` or `auto`.
- To identify the language of the component content, set `lang` to a language tag such as `fr`.

### Keyboard shortcuts

<kbd>Mod</kbd> means <kbd>Ctrl</kbd> on Windows and Linux, or <kbd>Cmd</kbd> on macOS.

- To move the separator to its minimum position, press <kbd>Home</kbd>.
- To move the separator to its maximum position, press <kbd>End</kbd>.
- To move the separator left by 1 percentage point, press <kbd>ArrowLeft</kbd>.
- To move the separator left by 10 percentage points, press <kbd>Shift</kbd>+<kbd>ArrowLeft</kbd>.
- To move the separator up by 1 percentage point, press <kbd>ArrowUp</kbd>.
- To move the separator up by 10 percentage points, press <kbd>Shift</kbd>+<kbd>ArrowUp</kbd>.
- To move the separator right by 1 percentage point, press <kbd>ArrowRight</kbd>.
- To move the separator right by 10 percentage points, press <kbd>Shift</kbd>+<kbd>ArrowRight</kbd>.
- To move the separator down by 1 percentage point, press <kbd>ArrowDown</kbd>.
- To move the separator down by 10 percentage points, press <kbd>Shift</kbd>+<kbd>ArrowDown</kbd>.

### Authoring

Provide two overlapping children marked with `slot="before"` and `slot="after"`. The handle updates the percentage in `position`.

```html
<tp-compare position="50%" before-label="Before" after-label="After" style="height: 12rem">
  <div slot="before" style="width:100%;height:100%;background:#88b1a1"></div>
  <div slot="after" style="width:100%;height:100%;background:#e08d79"></div>
</tp-compare>
```

### Programming

#### From a programming language

Each program displays the **Basic usage** example for `tp-compare`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/compare/compare.js"></script>
  ```

import
: ```js
  import "/path/to/components/compare/compare.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/compare/compare.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/compare/examples/examples.html" }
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
