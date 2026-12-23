<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="avatar" library="components" size="1.25em"></tp-icon> Avatar

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-avatar>` element displays an image, initials or an icon in a circle or square.

<!-- tp-docgen:introduction:start -->
<tp-cluster>
  <tp-avatar src="/docs/medias/logos/logo-tp.svg" label="tp-components"></tp-avatar>
  <tp-avatar initials="AL" label="Ada Lovelace"></tp-avatar>
  <tp-avatar icon="user" shape="square" label="Guest"></tp-avatar>
</tp-cluster>
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-avatar" src="/docs/components/avatar/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::::: tp-tabs
no content
: ```html
  <tp-avatar></tp-avatar>
  ```

value attribute
: This component does not use a `value` attribute for initial content.

internal HTML
: This component does not use child HTML for its initial content.

internal script
: This component does not read its initial content from an internal script.

external file
: ```html
  <tp-avatar src="/docs/medias/logos/logo-tp.svg"></tp-avatar>
  ```

Javascript API
: ```js
  import "/components/avatar/avatar.js";

  const component = document.createElement("tp-avatar");
  component.setAttribute("src", "/docs/medias/logos/logo-tp.svg");
  component.setAttribute("label", "tp-components");
  document.body.append(component);
  ```
:::::

### Initial configuration

- To choose a fallback icon, set `icon` to its registered name.
- To show initials when the image is unavailable, set `initials` to the initials.
- To provide an accessible name, set `label` to a short descriptive label.
- To choose the icon library, set `library` to its registered name.
- To change the avatar shape, set `shape` to `circle` or `square`.
- To change the control size, set `size` to a size preset such as `s` or `l`.
- To load an avatar image, set `src` to its URL.
- To use a specific API manifest for component help, set `data-tp-help-src` to the manifest URL.
- To resolve relative help links against a source document, set `data-tp-markdown-source` to the document URL.
- To control the text direction, set `dir` to `ltr`, `rtl` or `auto`.
- To identify the language of the component content, set `lang` to a language tag such as `fr`.

### Keyboard shortcuts

This component has no dedicated keyboard shortcuts.

### Authoring

Set `src` for an image, `initials` for text, or `icon` and `library` for a `tp-icon`. The priority is image, initials, then icon. A failed image automatically falls back to initials or the icon (default: `user` from the `tp` library). Changing `src` retries image loading.

Use `shape="circle"` (default) or `shape="square"`. The shared sizes `xxs`, `xs`, `s`, `m` (default), `l`, `xl` and `xxl` occupy 1, 1.5, 2, 3, 4, 5 and 6 rem respectively. Icons occupy approximately 83% of the avatar width and height. Images fill the shape with `object-fit: cover`; use short initials, usually one or two letters. For `xxs` and `xs`, prefer a photo or an icon with the name in adjacent text. Use `s` or larger for initials. Set `label` to the full name when the avatar alone identifies the person. All attributes update the display dynamically.

`src` accepts an image URL, for example `src="/images/portrait.jpg"`; its default is an empty string (no image). The Attributes example restricts this setting to two reviewed local images and a deliberately missing image. These are demonstration choices, not special values understood by the component. Select “Missing image (test fallback)” to see the initials, or the icon when no initials are provided.

Provide `label` with the full name when the avatar conveys identity. Omit it when adjacent text already identifies the person: the avatar is then decorative. Initials are treated as plain text, not HTML. Content is configured through attributes; child nodes are reserved for the generated rendering.

### Programming

#### From a programming language

Each program displays the **Basic usage** example for `tp-avatar`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/avatar/avatar.js"></script>
  ```

import
: ```js
  import "/path/to/components/avatar/avatar.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/avatar/avatar.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/avatar/examples/examples.html" }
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
@tp-dependency tp-icon
@summary SVG icon component with inline, URL, and registry sources.
-->

- [`<tp-base>`](#/components/base/index.md) : Shared base class for tp-* components.
- [`<tp-icon>`](#/components/icon/index.md) : SVG icon component with inline, URL, and registry sources.

### External

<!--
@credit tp-utilities https://www.npmjs.com/package/@tp/tp-utilities
@summary Shared parsers, games and rendering utilities.
-->

- [tp-utilities](https://www.npmjs.com/package/@tp/tp-utilities) : Shared parsers, games and rendering utilities.
<!-- tp-docgen:dependencies:end -->
