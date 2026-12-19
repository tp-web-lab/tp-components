<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="dragdrop" library="components" size="1.25em"></tp-icon> Drag and drop

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-dragdrop>` element enables content to be dragged and dropped between locations.

<!-- tp-docgen:introduction:start -->
``` raw html
<tp-box id="dragdrop-board" data-dragdrop-demo="" data-allow-script="">
  <p>Drag a task to <strong>To do</strong> or <strong>Done</strong>, including an empty column. The Move button sends a task to the other column without dragging.</p>
  <p>Keyboard: focus a card, press Enter, use the arrow keys to choose another card, then press Enter to drop before or after it. Escape cancels.</p>
  <tp-grid min-width="16rem" gap="1rem">
    <tp-box data-zone="To do" role="group" aria-label="To do" style="min-height: 12rem;">
      <h3>To do</h3>
      <tp-stack gap="0.5rem" data-tasks="">
        <tp-box data-task="" aria-label="Write the introduction"><p>Write the introduction</p><tp-button data-move="" size="s" aria-label="Move Write the introduction to the other column">Move</tp-button></tp-box>
        <tp-box data-task="" aria-label="Review the examples"><p>Review the examples</p><tp-button data-move="" size="s" aria-label="Move Review the examples to the other column">Move</tp-button></tp-box>
      </tp-stack>
    </tp-box>
    <tp-box data-zone="Done" role="group" aria-label="Done" style="min-height: 12rem;">
      <h3>Done</h3>
      <tp-stack gap="0.5rem" data-tasks="">
        <tp-box data-task="" aria-label="Choose a title"><p>Choose a title</p><tp-button data-move="" size="s" aria-label="Move Choose a title to the other column">Move</tp-button></tp-box>
      </tp-stack>
    </tp-box>
  </tp-grid>
  <p data-demo-status="" role="status" aria-live="polite">Move a task to change its column.</p>
  <tp-dragdrop root="#dragdrop-board" items="[data-task]"></tp-dragdrop>
  <script src="/docs/components/dragdrop/examples/task-board.js"></script>
</tp-box>
```
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-dragdrop" src="/docs/components/dragdrop/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::::: tp-tabs
no content
: ```html
  <tp-dragdrop></tp-dragdrop>
  ```

value attribute
: This component does not use a `value` attribute for initial content.

internal HTML
: This component does not use child HTML for its initial content.

internal script
: This component does not read its initial content from an internal script.

external file
: This component does not load its initial content from an external file.

Javascript API
: ```js
  import "/components/dragdrop/dragdrop.js";

  const section = document.createElement("section");
  section.setAttribute("id", "tasks");
  const p = document.createElement("p");
  p.setAttribute("data-task", "");
  p.textContent = "Draft";
  section.append(p);
  const p2 = document.createElement("p");
  p2.setAttribute("data-task", "");
  p2.textContent = "Review";
  section.append(p2);
  const component = document.createElement("tp-dragdrop");
  component.setAttribute("root", "#tasks");
  component.setAttribute("items", "[data-task]");
  section.append(component);
  document.body.append(section);
  ```
:::::

### Initial configuration

- To restrict dragging to a handle, set `handle` to its CSS selector.
- To choose which elements can be dragged or targeted, set `items` to a CSS selector within the root.
- To choose the container that accepts interactions, set `root` to its CSS selector.
- To use a specific API manifest for component help, set `data-tp-help-src` to the manifest URL.
- To resolve relative help links against a source document, set `data-tp-markdown-source` to the document URL.
- To control the text direction, set `dir` to `ltr`, `rtl` or `auto`.
- To identify the language of the component content, set `lang` to a language tag such as `fr`.

### Keyboard shortcuts

<kbd>Mod</kbd> means <kbd>Ctrl</kbd> on Windows and Linux, or <kbd>Cmd</kbd> on macOS.

- To grab the item, press <kbd>Enter</kbd>/<kbd>Space</kbd> on an item.
- To cancel dragging, press <kbd>Escape</kbd>.
- To move the card to the other column, including when it is empty, press <kbd>Enter</kbd>/<kbd>Space</kbd> on Move.
- To choose a drop target, press <kbd>ArrowLeft</kbd>/<kbd>ArrowUp</kbd>/<kbd>ArrowRight</kbd>/<kbd>ArrowDown</kbd> while an item is grabbed.

### Authoring

Set `root` to the CSS selector of an existing root element and `items` to the draggable-item selector within it. Both are required to enable interaction. The component is an invisible controller: put visible content in the root, not inside `tp-dragdrop`. `handle` optionally restricts where a drag can start.

Listen for `tp-dragdrop-drop` and use its `source`, `target` and `position` to update your content. The controller deliberately does not move nodes itself. The introductory board uses the same [example script](examples/task-board.js) in all four languages. That script also accepts drops on empty columns and implements the Move buttons; these are example behaviors, not additional component attributes. Give each board a unique root ID when placing several boards in the same document.

The documentation marks this trusted example with `data-allow-script` so its external script is executed when Markdown content is inserted dynamically. Only enable script execution for content you trust.

```html
<ol id="sortable-list"><li>First item</li><li>Second item</li><li>Third item</li></ol>
<tp-dragdrop root="#sortable-list" items="li"></tp-dragdrop>
```

This minimal declaration only enables drag events; add a drop handler to actually reorder the list, as in Basic usage.

### Programming

#### From a programming language

Each program displays the **Basic usage** example for `tp-dragdrop`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/dragdrop/dragdrop.js"></script>
  ```

import
: ```js
  import "/path/to/components/dragdrop/dragdrop.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/dragdrop/dragdrop.js";
  ```
:::

<!-- -->
## Examples

**Basic usage** moves tasks between two columns. **Sortable list** reorders entries within a single numbered list, using drag and drop, the keyboard, or Up and Down buttons. **Reset order** restores the initial sequence. The [sorting script](examples/sortable-list.js) moves the existing list entries in response to the controller's events; it never nests one entry inside another.

While sorting, an outline highlights the entry after which the selected item will be inserted, with a thick line along its bottom edge. For insertion at the very beginning, the first entry is highlighted along its top edge instead. This preview remains visible until the destination changes, the item is dropped, or the move is cancelled. The status also describes the insertion point.

**Tree drag and drop** demonstrates how [`tp-tree`](../tree/index.md) uses an internal `tp-dragdrop` controller: move files between folders, reorder siblings, or move a complete subtree. Enable `draggable` on the tree; do not attach a second controller to the same nodes. The tree retains its hierarchy rules, drop markers, permissions, and `tp-tree-node-move-request` event. Unlike the first two examples, this integration preserves the tree's keyboard behavior and does not provide a keyboard grab/drop workflow.

For component integrations, the programmatic `adapter` property accepts a local root and callbacks for item resolution, drag permissions, drop position, and transferred text. In this mode, the owning component manages item attributes, focus, keyboard interactions, and DOM mutations; standalone controllers retain their existing selector-based and keyboard behavior.

::: tp-markup-converter { lite src="/docs/components/dragdrop/examples/examples.html" }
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
