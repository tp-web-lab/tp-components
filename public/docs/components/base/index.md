<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="base" library="components" size="1.25em"></tp-icon> Base

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-base>` element provides shared styling, attributes and contextual help for the component library.

<!-- tp-docgen:introduction:start -->
<tp-base>This element provides the common tp-components foundation.</tp-base>
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-base" src="/docs/components/base/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::::: tp-tabs
no content
: ```html
  <tp-base></tp-base>
  ```

value attribute
: This component does not use a `value` attribute for initial content.

internal HTML
: Place the content directly inside the **`<tp-base>`** element.

  ```html
  <tp-base>This element provides the common tp-components foundation.</tp-base>
  ```

internal script
: This component does not read its initial content from an internal script.

external file
: This component does not load its initial content from an external file.

Javascript API
: ```js
  import "/components/base/base.js";

  const component = document.createElement("tp-base");
  component.textContent = "This element provides the common tp-components foundation.";
  document.body.append(component);
  ```
:::::

### Initial configuration

- To use a specific API manifest for component help, set `data-tp-help-src` to the manifest URL.
- To resolve relative help links against a source document, set `data-tp-markdown-source` to the document URL.
- To control the text direction, set `dir` to `ltr`, `rtl` or `auto`.
- To identify the language of the component content, set `lang` to a language tag such as `fr`.

### Keyboard shortcuts

<kbd>Mod</kbd> means <kbd>Ctrl</kbd> on Windows and Linux, or <kbd>Cmd</kbd> on macOS.

- To open help for the component under the pointer or the focused component, press <kbd>Ctrl</kbd>+<kbd>?</kbd>, holding <kbd>Shift</kbd> if your layout requires it to type <kbd>?</kbd>.
- To choose which component in the hierarchy to inspect, press <kbd>Ctrl</kbd>+<kbd>Alt</kbd>+<kbd>?</kbd>, holding <kbd>Shift</kbd> if your layout requires it to type <kbd>?</kbd>.

### Authoring

`<tp-base>` is primarily an extension point for component authors. Application interfaces should normally use one of its specialized subclasses.

Declare the component’s light DOM stylesheet on the class. For example, a component built with Vite can import its CSS as a string. Scope its selectors to the component tag.

```ts
import { TpBase, type TpComponentStyle } from "@tp/tp-components";
import cssText from "./notice.css?inline";

class TpNotice extends TpBase {
  protected static override readonly componentStyle: TpComponentStyle = {
    id: "tp-notice-styles",
    cssText,
  };
}
customElements.define("tp-notice", TpNotice);
```

On connection, `TpBase` installs the styles in the host’s document, including when the host is in an iframe. Each stylesheet ID identifies one sheet per document. A subclass inherits its ancestors’ sheets and can declare additional ones. To supply multiple sheets, use an array of `{ id, cssText }` entries in the desired cascade order.

When creating a child control, expose its default visual dimensions through CSS properties named after the parent component. For example, `tp-callout` declares `--tp-callout-size: 1.75em` in its stylesheet and passes `var(--tp-callout-size)` to its heading icon’s `size` attribute. For a child attribute that requires a number, such as a text field’s `rows`, read the parent’s computed property at initialization and validate the number before assigning it.

A component only needs a `connectedCallback()` for additional setup. An override must call `super.connectedCallback()`. Code that needs the CSS before connection can call `this.ensureComponentStyles()`. Values that depend on an individual instance, such as a padding attribute mapped to a CSS variable, belong on that instance.

The host page can set `tp-components-docs-root` and `tp-components-api-root` meta elements to locate the author guides and TypeDoc output. Their defaults are `/docs/components/` and `/api/`. Generate the API with `pnpm docs:api` to include `component-pages.json`, which maps component tags to their actual TypeDoc class pages. In `tp-docs`, these locations are configured automatically; run the components documentation server alongside another guide when using Author help or Developer help in development.

#### Configuration

`<tp-base>` installs the global reset, design tokens, and common tp-components styles once in the document. Every component that extends `TpBase` therefore starts from the same visual foundation without loading those styles again.

It also provides the shared user help system. Press Ctrl+? on a hovered or focused component to open “User help” in a tp-component-viewer with Doc, Demo and API panels. The drawer opens in the outer page even when the target is inside an embedded preview. Its header provides color and theme selectors, Expand, Collapse and Close controls. The demo starts from an independent copy of the targeted instance, preserving its content and current attributes at the time help is requested.

The help drawer header offers three buttons for the selected component:

- **User help** shows its independent preview and interaction instructions.
- **Author help** opens its component documentation in the drawer.
- **Developer help** opens its generated TypeDoc class reference in the drawer.

The drawer opens on User help. Switching views keeps the originally selected component.

#### Tables and code

Tables use the same content-sized layout, cell spacing, neutral heading background and borders in all markup renderers. Explicit column widths and cell formatting take precedence.

Native `pre`/`code` blocks remain native HTML. They share the syntax colors, font, line height and content padding of `tp-code-editor`, without an outer border. Both follow the surrounding light or dark theme; explicit code palettes remain available. Language-tagged blocks are highlighted lazily and retain their hover copy button.

### Programming

#### Rendering with `TpRenderable`

To build a component that updates its own light DOM, extend `TpRenderable`. This abstract subclass of `TpBase` adds the following rendering contract:

```ts
protected abstract render(): void | Promise<void>;
```

Each concrete subclass implements `render()` or inherits an implementation. The method is protected so the component and its subclasses can call it. It reads the component’s current state and updates the DOM. A synchronous implementation returns `void`. An asynchronous implementation, such as the one in `tp-markdown`, returns a promise that resolves when its work is complete.

The component chooses when to call `this.render()`. For example, `tp-callout` calls it during connection after setting up its heading:

```ts
protected override connectedCallback(): void {
  super.connectedCallback();
  this.migrateNativeTitleAttribute();
  this.ensureHeadingElement();
  this.render();
}

protected override render(): void {
  this.setAttribute("variant", this.variant);
  this.syncHeading();
}
```

Here `super.connectedCallback()` installs the shared and component styles. The explicit `this.render()` call then applies the current variant and synchronizes the heading. When an observed attribute such as `heading` changes, the callout calls `this.render()` again to update its presentation. Declarative components such as `tp-note` can extend `TpBase` directly because they leave presentation to the components that display their content.

#### From a programming language

Each program displays the **Basic usage** example for `tp-base`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/base/base.js"></script>
  ```

import
: ```js
  import "/path/to/components/base/base.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/base/base.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/base/examples/examples.html" }
:::

<!-- -->
<!-- tp-docgen:dependencies:start -->
## Dependencies

All tp-components and external tools used by this component are loaded automatically by this component if they have not already been loaded by another component.

### Internal

No eager internal dependency.

| Loaded on demand | Role |
| --- | --- |
| [`<tp-color>`](#/components/color/index.md) | Brand color preset controller scoped to the containing element. |
| [`<tp-component-viewer>`](#/components/component-viewer/index.md) | API tables and interactive attribute controls for a component preview. |
| [`<tp-copy-code>`](#/components/copy-code/index.md) | Copy-to-clipboard button component. |
| [`<tp-drawer>`](#/components/drawer/index.md) | Drawer overlay component. |
| [`<tp-dropdown>`](#/components/dropdown/index.md) | Dropdown menu component. |
| [`<tp-icon>`](#/components/icon/index.md) | SVG icon component with inline, URL, and registry sources. |
| [`<tp-theme>`](#/components/theme/index.md) | Parent-scoped light/dark/auto theme controller with embedded UI. |

### External

<!--
@credit highlight.js https://highlightjs.org/
@summary Source-code syntax highlighting.
-->
<!--
@credit tp-utilities https://www.npmjs.com/package/@tp/tp-utilities
@summary Shared parsers, games and rendering utilities.
-->

- [highlight.js](https://highlightjs.org/) : Source-code syntax highlighting.
- [tp-utilities](https://www.npmjs.com/package/@tp/tp-utilities) : Shared parsers, games and rendering utilities.
<!-- tp-docgen:dependencies:end -->
