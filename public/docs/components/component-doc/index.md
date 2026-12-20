<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="component-doc" library="components" size="1.25em"></tp-icon> Component doc

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-component-doc>` element displays the reference for a component or one selected section.

<!-- tp-docgen:introduction:start -->
<tp-component-doc tag="tp-button"></tp-component-doc>
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-component-doc" src="/docs/components/component-doc/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::: tp-tabs
no content
: ```html
  <tp-component-doc></tp-component-doc>
  ```

  Set `tag` to select a component to inspect.

  ```html
  <tp-component-doc tag="tp-button"></tp-component-doc>
  ```

value attribute
: This component does not use a `value` attribute for initial content.

internal HTML
: The reference comes from the component manifest. Select a component with `tag`.

internal script
: This component reads its reference from the manifest.

external file
: Set `api-src` to the URL of a custom JSON manifest.

Javascript API
: ```js
  import "/components/component-doc/component-doc.js";

  const component = document.createElement("tp-component-doc");
  component.setAttribute("tag", "tp-button");
  document.body.append(component);
  ```
:::

### Initial configuration

- To select the component, set `tag` to the custom element name.
- To override the default manifest, set `api-src` to its URL. A custom manifest can supply the Initial content tabs as Markdown in `initialContent`.
- To use a specific API manifest for component help, set `data-tp-help-src` to the manifest URL.
- To resolve relative help links against a source document, set `data-tp-markdown-source` to the document URL.
- To control the text direction, set `dir` to `ltr`, `rtl` or `auto`.
- To identify the language of the component content, set `lang` to a language tag such as `fr`.
- To choose the first visible tab, set `initial-tab` to a tab name such as `attributes`.
- To display one part of the reference, set `section` to its name, for example `initial-content`.

### Keyboard shortcuts

This component has no dedicated keyboard shortcuts.

### Authoring

Omit `section` for the full reference. Use `initial-tab="attributes"` to open Attributes while keeping all tabs available. The default is `interactions`. Use `initial-tab="initial-content"` to show the supported content sources and their examples first. To embed just one part, choose `description`, `interactions`, `attributes`, `initial-content`, `methods`, `events`, `cssproperties` or `examples`.

```html
<tp-component-doc tag="tp-button" section="attributes"></tp-component-doc>
```

Use the same data in your own interface without creating an element.

```js
import { getComponentDoc } from "@tp/tp-components/component-doc";

const button = await getComponentDoc("tp-button");
console.table(button.attributes);
```

The function also accepts `"button"` and an optional second argument for the JSON URL. Concurrent requests share a cached download. Each call returns its own copy. A failed request can be retried.

### Programming

#### From a programming language

Each program displays the **Basic usage** example for `tp-component-doc`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/component-doc/component-doc.js"></script>
  ```

import
: ```js
  import "/path/to/components/component-doc/component-doc.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/component-doc/component-doc.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/component-doc/examples/examples.html" }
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
@tp-dependency tp-divider
@summary Visual separator for menus, dropdowns, toolbars, and layouts.
-->
<!--
@tp-dependency tp-icon
@summary SVG icon component with inline, URL, and registry sources.
-->
<!--
@tp-dependency tp-markdown
@summary Markdown rendering component.
-->
<!--
@tp-dependency tp-tabs
@summary Accessible tabs component with keyboard and reorder support.
-->

- [`<tp-base>`](#/components/base/index.md) : Shared base class for tp-* components.
- [`<tp-divider>`](#/components/divider/index.md) : Visual separator for menus, dropdowns, toolbars, and layouts.
- [`<tp-icon>`](#/components/icon/index.md) : SVG icon component with inline, URL, and registry sources.
- [`<tp-markdown>`](#/components/markdown/index.md) : Markdown rendering component.
- [`<tp-tabs>`](#/components/tabs/index.md) : Accessible tabs component with keyboard and reorder support.

### External

<!--
@credit tp-utilities https://www.npmjs.com/package/@tp/tp-utilities
@summary Shared parsers, games and rendering utilities.
-->

- [tp-utilities](https://www.npmjs.com/package/@tp/tp-utilities) : Shared parsers, games and rendering utilities.
<!-- tp-docgen:dependencies:end -->
