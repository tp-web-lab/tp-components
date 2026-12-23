<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="object-tree" library="components" size="1.25em"></tp-icon> Object tree

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-object-tree>` element displays JavaScript values as an expandable tree.

<!-- tp-docgen:introduction:start -->
``` raw html
<tp-object-tree>
  <script type="tp/javascript">
    ({
      course: {
        title: 'Web components',
        lessons: 12,
        published: true
      },
      topics: ['HTML', 'CSS', 'JavaScript']
    })
  </script>
</tp-object-tree>
```
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-object-tree" src="/docs/components/object-tree/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::: tp-tabs
no content
: ```html
  <tp-object-tree></tp-object-tree>
  ```

  The empty tree can be populated later from JavaScript with `setValue(value)`.

value attribute
: This component does not use a `value` attribute for initial content.

internal HTML
: Use an internal script for inline source. The next tab shows the accepted script type.

internal script
: The direct child script must contain a JavaScript expression whose result is the value to inspect.

  ```html
  <tp-object-tree>
    <script type="tp/javascript">
      ({
        component: 'tp-object-tree',
        stable: true,
        versions: [1, 2, 3]
      })
    </script>
  </tp-object-tree>
  ```

  The component also accepts `tp/object-tree` and `tp/tp-object-tree`.

external file
: The `src` attribute loads and inspects a JSON file.

  ```html
  <tp-object-tree src="./component.json"></tp-object-tree>
  ```

  `component.json`:

  ```json
  {
    "component": "tp-object-tree",
    "stable": true,
    "versions": [1, 2, 3]
  }
  ```

  When both are present, `src` takes precedence over the internal script.

Javascript API
: ```js
  import "/components/object-tree/object-tree.js";

  const component = document.createElement("tp-object-tree");
  document.body.append(component);
  component.setValue({ title: "Web components", lessons: 12 });
  ```
:::

### Initial configuration

- To load a JSON object, set `src` to its URL.
- To use a specific API manifest for component help, set `data-tp-help-src` to the manifest URL.
- To resolve relative help links against a source document, set `data-tp-markdown-source` to the document URL.
- To control the text direction, set `dir` to `ltr`, `rtl` or `auto`.
- To identify the language of the component content, set `lang` to a language tag such as `fr`.

### Keyboard shortcuts

This component has no dedicated keyboard shortcuts.

### Authoring

#### Tree operations

The tree is read-only. Expanding, collapsing and sorting branches change only the display. The original JavaScript value stays unchanged. Use `expandAll()`, `collapseAll()` and `sortAll()` to control the display from JavaScript.

To edit JSON alongside the tree, use [`<tp-object-tree-viewer>`](../object-tree-viewer/index.md).

### Programming

#### From a programming language

Each program displays the **Basic usage** example for `tp-object-tree`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/object-tree/object-tree.js"></script>
  ```

import
: ```js
  import "/path/to/components/object-tree/object-tree.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/object-tree/object-tree.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/object-tree/examples/examples.html" }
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
@tp-dependency tp-tree
@summary Generic tree component for interactive hierarchical editing.
-->

- [`<tp-base>`](#/components/base/index.md) : Shared base class for tp-* components.
- [`<tp-tree>`](#/components/tree/index.md) : Generic tree component for interactive hierarchical editing.

### External

<!--
@credit tp-utilities https://www.npmjs.com/package/@tp/tp-utilities
@summary Shared parsers, games and rendering utilities.
-->

- [tp-utilities](https://www.npmjs.com/package/@tp/tp-utilities) : Shared parsers, games and rendering utilities.
<!-- tp-docgen:dependencies:end -->
