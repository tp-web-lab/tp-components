<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="avatar-group" library="components" size="1.25em"></tp-icon> Avatar group

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-avatar-group>` element groups avatars into a compact visual collection.

<!-- tp-docgen:introduction:start -->
<tp-avatar-group>
  <tp-avatar initials="AL" label="Ada Lovelace"></tp-avatar>
  <tp-avatar initials="GH" label="Grace Hopper"></tp-avatar>
  <tp-avatar initials="KT" label="Katherine Johnson"></tp-avatar>
</tp-avatar-group>
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-avatar-group" src="/docs/components/avatar-group/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::::: tp-tabs
no content
: ```html
  <tp-avatar-group></tp-avatar-group>
  ```

value attribute
: This component does not use a `value` attribute for initial content.

internal HTML
: Place the content directly inside the **`<tp-avatar-group>`** element.

  ```html
  <tp-avatar-group>
    <tp-avatar initials="AL" label="Ada Lovelace"></tp-avatar>
    <tp-avatar initials="GH" label="Grace Hopper"></tp-avatar>
    <tp-avatar initials="KT" label="Katherine Johnson"></tp-avatar>
  </tp-avatar-group>
  ```

internal script
: This component does not read its initial content from an internal script.

external file
: This component does not load its initial content from an external file.

Javascript API
: ```js
  import "/components/avatar-group/avatar-group.js";
  import "/components/avatar/avatar.js";

  const component = document.createElement("tp-avatar-group");
  const avatar = document.createElement("tp-avatar");
  avatar.setAttribute("initials", "AL");
  avatar.setAttribute("label", "Ada Lovelace");
  component.append(avatar);
  const avatar2 = document.createElement("tp-avatar");
  avatar2.setAttribute("initials", "GH");
  avatar2.setAttribute("label", "Grace Hopper");
  component.append(avatar2);
  const avatar3 = document.createElement("tp-avatar");
  avatar3.setAttribute("initials", "KT");
  avatar3.setAttribute("label", "Katherine Johnson");
  component.append(avatar3);
  document.body.append(component);
  ```
:::::

### Initial configuration

- To adjust the overlap between avatars, set `offset` to a nonnegative CSS length.
- To choose the avatar stacking order, set `order` to `ltr` or `rtl`.
- To choose the layout direction, set `orientation` to `horizontal` or `vertical`.
- To use a specific API manifest for component help, set `data-tp-help-src` to the manifest URL.
- To resolve relative help links against a source document, set `data-tp-markdown-source` to the document URL.
- To control the text direction, set `dir` to `ltr`, `rtl` or `auto`.
- To identify the language of the component content, set `lang` to a language tag such as `fr`.

### Keyboard shortcuts

This component has no dedicated keyboard shortcuts.

### Authoring

Place `tp-avatar` elements directly inside the group. Each avatar keeps its own image, initials, icon, label, shape and size. The group preserves the original nodes and automatically updates when avatars are added, removed or reordered.

- `offset` is the amount of overlap, not the distance between centers. Its default is `0.75rem`; `0` places avatars side by side. Supply a nonnegative CSS length such as `8px` or `0.5rem`. Percentages, negative values and CSS expressions are not accepted and fall back to the default. Keep the overlap smaller than the avatars to leave them readable.
- `order="ltr"` (default) places each later avatar in front of the preceding one. `order="rtl"` places earlier avatars in front. This controls stacking only, never DOM order.
- `orientation="horizontal"` (default) arranges avatars in a row; `vertical` arranges them from top to bottom, with the same stacking rule.

In a right-to-left document, the horizontal row follows the inherited text direction. The `order` attribute still describes stacking relative to author order, independently of text direction. The group does not wrap.

### Programming

#### From a programming language

Each program displays the **Basic usage** example for `tp-avatar-group`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/avatar-group/avatar-group.js"></script>
  ```

import
: ```js
  import "/path/to/components/avatar-group/avatar-group.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/avatar-group/avatar-group.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/avatar-group/examples/examples.html" }
:::

<!-- -->
<!-- tp-docgen:dependencies:start -->
## Dependencies

All tp-components and external tools used by this component are loaded automatically by this component if they have not already been loaded by another component.

### Internal

<!--
@tp-dependency tp-avatar
@summary Visual identity using an image, initials or an icon.
-->
<!--
@tp-dependency tp-base
@summary Shared base class for tp-* components.
-->

- [`<tp-avatar>`](#/components/avatar/index.md) : Visual identity using an image, initials or an icon.
- [`<tp-base>`](#/components/base/index.md) : Shared base class for tp-* components.

### External

<!--
@summary No external dependency.
-->
No external dependency
<!-- tp-docgen:dependencies:end -->
