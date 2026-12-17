<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="draft" library="components" size="1.25em"></tp-icon> Draft

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-draft>` element displays a framed text stamp on a transparent background.

<!-- tp-docgen:introduction:start -->
<tp-box>
  <tp-lorem-ipsum id="draft-preview" length="5" seed="42"></tp-lorem-ipsum>
  <tp-draft for="draft-preview" rotate="-8" style="--tp-draft-width: 100%">DRAFT</tp-draft>
</tp-box>
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-draft" src="/docs/components/draft/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::::: tp-tabs
no content
: ```html
  <tp-draft></tp-draft>
  ```

  Set the label as direct text, for example `<tp-draft>DRAFT</tp-draft>`. An empty stamp has no label.

value attribute
: The draft takes its label from child text.

internal HTML
: Place the content directly inside the **`<tp-draft>`** element.

  ```html
  <p id="draft-text">Workshop notes</p>
  <tp-draft for="draft-text">DRAFT</tp-draft>
  ```

internal script
: This component does not read its initial content from an internal script.

external file
: This component does not load its initial content from an external file.

Javascript API
: ```js
  import "/components/draft/draft.js";

  const component = document.createElement("tp-draft");
  component.setAttribute("rotate", "-8");
  component.textContent = "DRAFT";
  document.body.append(component);
  ```
:::::

### Initial configuration

- To center the stamp over an element, set `for` to its ID, such as `draft-preview` or `#draft-preview`.
- To round both ends of the frame, add the boolean `pill` attribute, as in `<tp-draft pill>APPROVED</tp-draft>`.
- To rotate the stamp clockwise, set `rotate` to an angle in degrees. Negative values rotate counterclockwise.
- To resize the stamp at its natural width, set `scale` to a positive factor.
- To use a specific API manifest for component help, set `data-tp-help-src` to the manifest URL.
- To resolve relative help links against a source document, set `data-tp-markdown-source` to the document URL.
- To control the text direction, set `dir` to `ltr`, `rtl` or `auto`.
- To identify the language of the component content, set `lang` to a language tag such as `fr`.

### Keyboard shortcuts

This component has no dedicated keyboard shortcuts.

### Authoring

#### Styling and saving

The introductory stamp spans the full width of its target and follows the center of the Lorem ipsum text as the page scrolls or the text changes size. With `for`, a percentage stamp width is relative to the target. The underlying text and links remain interactive. A stamp with an unresolved target stays hidden until that element appears. Omit `for` to display the stamp inline.

Set `--tp-draft-width: 100%` to fit the stamp to the available width, preserving its proportions. The default width fits the text and frame. Set `--tp-draft-color` for the ink. Use `--tp-draft-border-color`, `--tp-draft-border-width` and `--tp-draft-border-dasharray` to customize the outline.

Give the stamp an ID and point a `tp-save-image` control at it with `anchor="#stamp"`. The **Full-width stamp and export** example saves the transparent drawing as SVG, PNG or WebP. JavaScript callers can obtain the standalone SVG string with `exportSvg()`.

### Programming

#### From a programming language

Each program displays the **Basic usage** example for `tp-draft`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/draft/draft.js"></script>
  ```

import
: ```js
  import "/path/to/components/draft/draft.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/draft/draft.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/draft/examples/examples.html" }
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

#### See also

- [`<tp-save-image>`](#/components/save-image/index.md) : Saves the stamp in SVG, PNG or WebP format.

### External

<!--
@summary No external dependency.
-->
No external dependency
<!-- tp-docgen:dependencies:end -->
