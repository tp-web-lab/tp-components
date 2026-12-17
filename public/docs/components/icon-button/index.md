<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="icon-button" library="components" size="1.25em"></tp-icon> Icon button

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-icon-button>` element provides an icon action button with an accessible text label.

<!-- tp-docgen:introduction:start -->
``` raw html
<tp-box data-intro-action="counter" data-allow-script="">
  <p>Activate the heart button to add a like.</p>
  <tp-icon-button name="heart" label="Like this example" data-demo-trigger=""></tp-icon-button>
  <p data-demo-status="" role="status">Likes: 0</p>
  <script src="/docs/components/_shared/introduction-actions.js"></script>
</tp-box>
```
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-icon-button" src="/docs/components/icon-button/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::::: tp-tabs
no content
: ```html
  <tp-icon-button></tp-icon-button>
  ```

value attribute
: This component does not use a `value` attribute for initial content.

internal HTML
: Use an internal script for inline source. The next tab shows the accepted script type.

internal script
: Use a child script of type `tp/icon-button` or `tp/tp-icon-button` containing SVG.

external file
: ```html
  <tp-icon-button src="/docs/components/icon/examples/attributes-src-file1.svg"></tp-icon-button>
  ```

Javascript API
: ```js
  import "/components/icon-button/icon-button.js";

  const component = document.createElement("tp-icon-button");
  component.setAttribute("name", "heart");
  component.setAttribute("label", "Like this example");
  document.body.append(component);
  ```
:::::

### Initial configuration

- To change the icon color, set `color` to a CSS color.
- To disable the button and prevent link navigation, add the boolean `disabled` attribute.
- To suggest a filename for a link download, set `download` to the filename.
- To mirror the icon horizontally, add the boolean `flip-h` attribute.
- To mirror the icon vertically, add the boolean `flip-v` attribute.
- To make the button navigate to a page, set `href` to the destination URL.
- To give the button an accessible action name, set `label` to text such as `Close`.
- To choose the icon library, set `library` to its registered name.
- To display a spinner while blocking activation, add the boolean `loading` attribute.
- To keep the label visible beside the loading spinner, set `loading-mode` to `inline`.
- To choose the icon to display, set `name` to its registered name.
- To display an outline around the control, add the boolean `outlined` attribute.
- To round the button ends to form a pill, add the boolean `pill` attribute.
- To declare the link relationship, set `rel` to space-separated tokens such as `noopener noreferrer`.
- To rotate the icon, set `rotate` to the desired angle.
- To scale the icon, set `scale` to a positive multiplier.
- To change the control size, set `size` to a size preset such as `s` or `l`.
- To rotate the icon continuously, add the boolean `spin` attribute.
- To load an external icon, set `src` to its URL.
- To open the link in another browsing context, set `target` to `_blank` or a frame name.
- To override the title, set `title` to the title text.
- To choose the button’s form action, set `type` to `button`, `submit` or `reset`.
- To choose the color treatment, set `variant` to a supported variant such as `brand`.
- To use a specific API manifest for component help, set `data-tp-help-src` to the manifest URL.
- To resolve relative help links against a source document, set `data-tp-markdown-source` to the document URL.
- To control the text direction, set `dir` to `ltr`, `rtl` or `auto`.
- To identify the language of the component content, set `lang` to a language tag such as `fr`.

### Keyboard shortcuts

<kbd>Mod</kbd> means <kbd>Ctrl</kbd> on Windows and Linux, or <kbd>Cmd</kbd> on macOS.

- To activate the focused button or follow its link, press <kbd>Enter</kbd>.
- To activate the focused button, press <kbd>Space</kbd> when it is an action button.

### Authoring

Icon buttons use a circular brand-colored border, a brand-colored background on hover and a brand-colored keyboard focus ring. These styles follow the surrounding color and theme, whether the button stands alone or belongs to a toolbar. `aria-pressed="true"` uses the same brand background to indicate a selected toggle, including inside dropdowns and drawers. The `success`, `danger`, `warning` and `info` variants use their corresponding semantic colors.

<tp-icon-button name="delete" label="Delete" color="crimson"></tp-icon-button>

Like `tp-button`, this component supports `href`, `target`, `rel`, `download`, `disabled`, `loading`, `loading-mode`, `outlined`, `pill`, `type`, `variant`, and `size`. A nonempty `href` creates a native link; removing it restores a native button. `loading-mode="replace"` replaces the icon with a spinner; `inline` keeps both visible.

Always provide `label` for an accessible name. Icon attributes such as `library`, `color`, `size`, `scale`, `rotate`, `flip-h`, `flip-v`, and `spin` are forwarded to the internal icon.

```html
<tp-icon-button name="home" href="./" label="Home"></tp-icon-button>
<tp-icon-button name="delete" label="Delete" color="crimson"></tp-icon-button>
```

### Programming

#### From a programming language

Each program displays the **Basic usage** example for `tp-icon-button`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/icon-button/icon-button.js"></script>
  ```

import
: ```js
  import "/path/to/components/icon-button/icon-button.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/icon-button/icon-button.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/icon-button/examples/examples.html" }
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
@summary No external dependency.
-->
No external dependency
<!-- tp-docgen:dependencies:end -->
