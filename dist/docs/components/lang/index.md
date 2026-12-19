<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="lang" library="components" size="1.25em"></tp-icon> Language

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-lang>` element provides a documentation language selector.

<!-- tp-docgen:introduction:start -->
<tp-iframe src="/docs/components/lang/examples/introduction-frame.html" title="tp-lang — Basic usage" style="display: flow-root; inline-size: auto; height: 32rem;"></tp-iframe>
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-lang" src="/docs/components/lang/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::::: tp-tabs
no content
: ```html
  <tp-lang></tp-lang>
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
  import "/components/lang/lang.js";

  const component = document.createElement("tp-lang");
  component.setAttribute("langs", "en,fr");
  component.setAttribute("repository", "/docs/components/lang/examples");
  document.body.append(component);
  ```
:::::

### Initial configuration

- To control the text direction, set `dir` to `ltr`, `rtl` or `auto`.
- To disable the language trigger, add the boolean `disabled` attribute.
- To identify the language of the component content, set `lang` to a language tag such as `fr`.
- To offer a choice of document languages, set `langs` to comma-separated language codes such as `en,fr`.
- To load the documentation, set `repository` to the directory path.
- To change the control size, set `size` to a size preset such as `s` or `l`.
- To choose the color treatment, set `variant` to a supported variant such as `brand`.
- To use a specific API manifest for component help, set `data-tp-help-src` to the manifest URL.
- To resolve relative help links against a source document, set `data-tp-markdown-source` to the document URL.

### Keyboard shortcuts

<kbd>Mod</kbd> means <kbd>Ctrl</kbd> on Windows and Linux, or <kbd>Cmd</kbd> on macOS.

- To apply the focused language, press <kbd>Enter</kbd>/<kbd>Space</kbd>.

### Authoring

`<tp-lang>` displays a flag button and a dropdown for switching documentation languages. It is primarily designed for `<tp-markup-multi-pages>` and changes the documentation repository used by the page.

The first language listed in `langs` is the default language. It uses the base repository directly. Other languages use a subdirectory named after the language code.

The controller behaves like an icon button. Use `variant`, `size`, and
`disabled` to configure the internal `<tp-icon-button>`:

```html
<tp-lang langs="en,fr" variant="brand" size="s"></tp-lang>
<tp-lang langs="en,fr" disabled></tp-lang>
```

#### Fixed documentation repository

```html
<tp-lang langs="en,fr" repository="/docs"></tp-lang>
<tp-markup-multi-pages repository="/docs"></tp-markup-multi-pages>
```

With `repository="/docs"` and `langs="en,fr"`:

| Language | Repository |
| --- | --- |
| `en` | `/docs` |
| `fr` | `/docs/fr` |

The component updates the `repository` attribute of the nearest `<tp-markup-multi-pages>`. If it is not inside one, it updates the first compatible multi-page documentation component found in the document.

#### Language modes

The dropdown always exposes `auto` before the explicit languages. `auto` uses the browser language from `navigator.language`.

| Mode | Resolution |
| --- | --- |
| `auto` | Uses the browser language when its base code is listed in `langs`; otherwise uses the first language. |
| `en`, `fr`, ... | Uses the selected language directly. |

For example, with `langs="en,fr,es"` and `navigator.language` set to `fr-FR`, `auto` resolves to `fr`.

#### Inferred repository

When `repository` is omitted, the base path is inferred from the directory that contains the current `index.html`.

```html
<tp-lang langs="en,fr"></tp-lang>
<tp-markup-multi-pages></tp-markup-multi-pages>
```

For a page served at `/guide/index.html`, French documentation is resolved as `/guide/fr`.

#### Directory layout

For `langs="en,fr"` and a default English documentation, a typical layout is:

```txt
docs/
  index.html
  sidebar.md
  cover.md
  components/
    callout/
      index.md
  fr/
    sidebar.md
    cover.md
    components/
      callout/
        index.md
```

The translated tree should keep the same relative paths as the default documentation.

#### Current page

When `<tp-markup-multi-pages>` navigation uses hash URLs such as `#/components/callout/index.md`, changing the language keeps the current document path and only changes the repository.

```txt
/docs + #/components/callout/index.md
/docs/fr + #/components/callout/index.md
```

### Programming

#### From a programming language

Each program displays the **Basic usage** example for `tp-lang`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/lang/lang.js"></script>
  ```

import
: ```js
  import "/path/to/components/lang/lang.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/lang/lang.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/lang/examples/examples.html" }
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
@tp-dependency tp-dropdown
@summary Dropdown menu component.
-->
<!--
@tp-dependency tp-icon
@summary SVG icon component with inline, URL, and registry sources.
-->
<!--
@tp-dependency tp-icon-button
@summary Accessible icon button component.
-->

- [`<tp-base>`](#/components/base/index.md) : Shared base class for tp-* components.
- [`<tp-divider>`](#/components/divider/index.md) : Visual separator for menus, dropdowns, toolbars, and layouts.
- [`<tp-dropdown>`](#/components/dropdown/index.md) : Dropdown menu component.
- [`<tp-icon>`](#/components/icon/index.md) : SVG icon component with inline, URL, and registry sources.
- [`<tp-icon-button>`](#/components/icon-button/index.md) : Accessible icon button component.

### External

<!--
@summary No external dependency.
-->
No external dependency
<!-- tp-docgen:dependencies:end -->
