<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="tree" library="components" size="1.25em"></tp-icon> Tree

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-tree>` element provides an interactive hierarchical tree.

<!-- tp-docgen:introduction:start -->
<tp-tree selectable="" guides="" level="2">
  <ul>
    <li>Project
      <ul>
        <li>Documentation
          <ul><li>Getting started</li><li>Examples</li></ul>
        </li>
        <li>Source code</li>
        <li>README.md</li>
      </ul>
    </li>
  </ul>
</tp-tree>
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-tree" src="/docs/components/tree/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::::: tp-tabs
no content
: ```html
  <tp-tree></tp-tree>
  ```

value attribute
: This component does not use a `value` attribute for initial content.

internal HTML
: Place the unordered list directly inside the **`<tp-tree>`** element.

  ```html
  <tp-tree selectable="" guides="" level="2">
    <ul>
      <li>Project
        <ul>
          <li>Documentation
            <ul><li>Getting started</li><li>Examples</li></ul>
          </li>
          <li>Source code</li>
          <li>README.md</li>
        </ul>
      </li>
    </ul>
  </tp-tree>
  ```

internal script
: This component does not read its initial content from an internal script.

external file
: This component does not load its initial content from an external file.

Javascript API
: ```js
  import "/components/tree/tree.js";

  const component = document.createElement("tp-tree");
  component.setAttribute("selectable", "");
  component.setAttribute("guides", "");
  component.setAttribute("level", "2");
  const ul = document.createElement("ul");
  const li = document.createElement("li");
  li.append("Project ");
  const ul2 = document.createElement("ul");
  const li2 = document.createElement("li");
  li2.append("Documentation ");
  const ul3 = document.createElement("ul");
  const li3 = document.createElement("li");
  li3.textContent = "Getting started";
  ul3.append(li3);
  const li4 = document.createElement("li");
  li4.textContent = "Examples";
  ul3.append(li4);
  li2.append(ul3);
  ul2.append(li2);
  const li5 = document.createElement("li");
  li5.textContent = "Source code";
  ul2.append(li5);
  const li6 = document.createElement("li");
  li6.textContent = "README.md";
  ul2.append(li6);
  li.append(ul2);
  ul.append(li);
  component.append(ul);
  document.body.append(component);
  ```
:::::

### Initial configuration

- To enable node drag and drop, add the boolean `draggable` attribute.
- To enable node editing actions, add the boolean `editable` attribute.
- To show hierarchy guide lines, add the boolean `guides` attribute.
- To control the initial tree expansion, set `level` to the number of levels to expand.
- To enable node selection, add the boolean `selectable` attribute.
- To use a specific API manifest for component help, set `data-tp-help-src` to the manifest URL.
- To resolve relative help links against a source document, set `data-tp-markdown-source` to the document URL.
- To control the text direction, set `dir` to `ltr`, `rtl` or `auto`.
- To identify the language of the component content, set `lang` to a language tag such as `fr`.

### Keyboard shortcuts

<kbd>Mod</kbd> means <kbd>Ctrl</kbd> on Windows and Linux, or <kbd>Cmd</kbd> on macOS.

- To move focus to the previous or next visible item, press <kbd>ArrowUp</kbd> / <kbd>ArrowDown</kbd>.
- To expand the focused branch or move to its first visible child, press <kbd>ArrowRight</kbd>.
- To collapse the focused branch or move to its parent, press <kbd>ArrowLeft</kbd>.
- To select a focused row in a selectable tree, press <kbd>Enter</kbd> / <kbd>Space</kbd>.
- To commit the node name in the rename field, press <kbd>Enter</kbd>.
- To cancel an inline rename or close the context menu, press <kbd>Escape</kbd>.

### Authoring

Set `draggable` to enable node reordering. The tree creates an internal [`tp-dragdrop`](../dragdrop/index.md) controller automatically; do not add another controller to its nodes. The tree continues to manage hierarchy constraints, node permissions, drop markers, and the `tp-tree-node-move-request` event. This integration does not add keyboard grab/drop interactions.

Use `<tp-tree>` as shown below.

```html
<tp-tree></tp-tree>
```

#### Long item labels

Items stay on a single line. When a label or a nested branch exceeds the available width, scroll horizontally inside the tree to read the remaining content. The tree stays within its container.

### Programming

#### From a programming language

Each program displays the **Basic usage** example for `tp-tree`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/tree/tree.js"></script>
  ```

import
: ```js
  import "/path/to/components/tree/tree.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/tree/tree.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/tree/examples/examples.html" }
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
@tp-dependency tp-dragdrop
@summary Generic drag-and-drop controller for content.
-->
<!--
@tp-dependency tp-icon-button
@summary Accessible icon button component.
-->

- [`<tp-base>`](#/components/base/index.md) : Shared base class for tp-* components.
- [`<tp-dragdrop>`](#/components/dragdrop/index.md) : Generic drag-and-drop controller for content.
- [`<tp-icon-button>`](#/components/icon-button/index.md) : Accessible icon button component.

### External

<!--
@summary No external dependency.
-->
No external dependency
<!-- tp-docgen:dependencies:end -->
