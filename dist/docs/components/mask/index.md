<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="mask" library="components" size="1.25em"></tp-icon> Mask

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-mask>` element hides an anchored element and displays its own message in its place while active.

<!-- tp-docgen:introduction:start -->
<tp-textfield id="mask-answer" label="Answer" value="Thursday" clearable=""></tp-textfield>
<tp-mask anchor="#mask-answer" active="">The answer is hidden until the review.</tp-mask>
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-mask" src="/docs/components/mask/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::::: tp-tabs
no content
: ```html
  <tp-mask></tp-mask>
  ```

value attribute
: This component does not use a `value` attribute for initial content.

internal HTML
: Place the content directly inside the **`<tp-mask>`** element.

  ```html
  <tp-textfield id="mask-answer" label="Answer" value="Thursday" clearable=""></tp-textfield>
  <tp-mask anchor="#mask-answer" active="">The answer is hidden until the review.</tp-mask>
  ```

internal script
: This component does not read its initial content from an internal script.

external file
: This component does not load its initial content from an external file.

Javascript API
: ```js
  import "/components/textfield/textfield.js";
  import "/components/mask/mask.js";

  const textfield = document.createElement("tp-textfield");
  textfield.setAttribute("id", "mask-answer");
  textfield.setAttribute("label", "Answer");
  textfield.setAttribute("value", "Thursday");
  textfield.setAttribute("clearable", "");
  const component = document.createElement("tp-mask");
  component.setAttribute("anchor", "#mask-answer");
  component.setAttribute("active", "");
  component.textContent = "The answer is hidden until the review.";
  document.body.append(textfield, component);
  ```
:::::

### Initial configuration

- To cover the target with the mask content, add the boolean `active` attribute.
- To mask a specific element, set `anchor` to its CSS selector.
- To use a specific API manifest for component help, set `data-tp-help-src` to the manifest URL.
- To resolve relative help links against a source document, set `data-tp-markdown-source` to the document URL.
- To control the text direction, set `dir` to `ltr`, `rtl` or `auto`.
- To identify the language of the component content, set `lang` to a language tag such as `fr`.

### Keyboard shortcuts

This component has no dedicated keyboard shortcuts.

### Authoring

Set `anchor` to a CSS selector identifying one element in the same document, preferably a unique ID such as `#answer`. Put the replacement message inside the mask. Rich content and other components are supported.

`active` is a boolean attribute, absent by default. Add it to hide the target; remove it to reveal the target. In JavaScript, use `mask.active = true` or `mask.active = false`. Writing `active="false"` still activates the mask because the attribute is present.

The mask temporarily takes the target’s place in the document flow. Its height follows the message rather than reserving the target’s original height. The target is hidden with `display: none` and made inert and hidden from assistive technology. Focus inside it moves to the message on activation. Keep any control used to reveal the target outside that target.

Deactivation, changing the anchor or removing the mask restores the target’s previous display, inert and ARIA state. The target itself is not moved or recreated, preserving its input values and listeners. Its scripts and media are not paused automatically. This is a presentation control, not access control: the underlying content remains in the document.

An empty, invalid or missing selector displays nothing and changes no target. A target inserted later is detected automatically. A resolved target remains bound until it is removed, the anchor changes or the mask is deactivated. Self, ancestor and descendant targets are ignored to avoid hiding the mask itself. Multiple active masks keep their shared target hidden until the last one is released.

### Programming

#### From a programming language

Each program displays the **Basic usage** example for `tp-mask`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/mask/mask.js"></script>
  ```

import
: ```js
  import "/path/to/components/mask/mask.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/mask/mask.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/mask/examples/examples.html" }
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
