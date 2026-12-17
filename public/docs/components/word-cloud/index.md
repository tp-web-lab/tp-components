<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="word-cloud" library="components" size="1.25em"></tp-icon> Word cloud

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-word-cloud>` element generates a responsive SVG word cloud inside a chosen silhouette.

<!-- tp-docgen:introduction:start -->
<tp-word-cloud shape="circle" color="glaz" bg-color="glaz" scale="1" rotate="0">
  <ol>
    <li><tp-icon name="logo-tp" aria-label="tp logo"></tp-icon></li>
    <li></li>
    <li>quizzes, playgrounds, viewers, notebooks</li>
    <li>simulators, plots, games</li>
    <li></li>
    <li>documentations, editors, pickers, controllers, feedbacks</li>
    <li>markdown, asciidoc, latex, restructuredtext</li>
    <li>forms, overlays, medias, times</li>
    <li></li>
    <li>utilities</li>
  </ol>
</tp-word-cloud>
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-word-cloud" src="/docs/components/word-cloud/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::::: tp-tabs
no content
: ```html
  <tp-word-cloud></tp-word-cloud>
  ```

value attribute
: This component does not use a `value` attribute for initial content.

internal HTML
: Place the ordered list directly inside the **`<tp-word-cloud>`** element.

  ```html
  <tp-word-cloud shape="circle" color="glaz" bg-color="glaz" scale="1" rotate="0">
    <ol>
      <li><tp-icon name="logo-tp" aria-label="tp logo"></tp-icon></li>
      <li></li>
      <li>quizzes, playgrounds, viewers, notebooks</li>
      <li>simulators, plots, games</li>
      <li></li>
      <li>documentations, editors, pickers, controllers, feedbacks</li>
      <li>markdown, asciidoc, latex, restructuredtext</li>
      <li>forms, overlays, medias, times</li>
      <li></li>
      <li>utilities</li>
    </ol>
  </tp-word-cloud>
  ```

internal script
: This component does not read its initial content from an internal script.

external file
: This component does not load its initial content from an external file.

Javascript API
: ```js
  import "/components/word-cloud/word-cloud.js";

  const component = document.createElement("tp-word-cloud");
  const ol = document.createElement("ol");
  const li = document.createElement("li");
  li.textContent = "Web components";
  ol.append(li);
  const li2 = document.createElement("li");
  li2.textContent = "HTML, CSS, JavaScript";
  ol.append(li2);
  component.append(ol);
  document.body.append(component);
  ```
:::::

### Initial configuration

- To choose the cloud background, set `bg-color` to a brand palette name.
- To color the words using a shared palette, set `color` to the palette name.
- To control how far words can rotate, set `rotate` to the maximum angle in degrees.
- To scale the word sizes, set `scale` to a multiplier from 0.1 to 4.
- To choose the word cloud outline, set `shape` to a shape name such as `circle`.
- To use a specific API manifest for component help, set `data-tp-help-src` to the manifest URL.
- To resolve relative help links against a source document, set `data-tp-markdown-source` to the document URL.
- To control the text direction, set `dir` to `ltr`, `rtl` or `auto`.
- To identify the language of the component content, set `lang` to a language tag such as `fr`.

### Keyboard shortcuts

This component has no dedicated keyboard shortcuts.

### Authoring

#### Ranked words

Supply an ordered list directly inside the component. Separate words or phrases with commas. All words in the same item share one size; subsequent items have progressively smaller sizes. Empty comma-separated entries produce no words. Empty list items still count as size ranks: insert an empty item before a group to make that group and all following groups smaller; remove it to make them larger. A blank source line alone is not an item: use `<li></li>` in HTML or an empty list marker in native markup. Changing the list or any attribute redraws the cloud automatically.

#### Icons and images

Place a `tp-icon` inside a list item to use it as a cloud item, for example `<li><tp-icon name="logo-tp" aria-label="tp logo"></tp-icon>, quizzes, viewers</li>`. Each icon is independent of neighboring words and uses its group's size and the cloud rotation. Empty items still consume a size rank. Supply an accessible label for meaningful icons.

Place an image in the same ranked list with `<li><img src="diagram.png" alt="Diagram"></li>`. The image is centered inside its allocated square and keeps its aspect ratio. An image or icon in the first item occupies the center of the cloud.

Icons reuse `tp-icon` inside an SVG `foreignObject`, including its asynchronous source loading and fallback. The cloud controls their size and rotation; icon `size`, `scale`, `rotate` and `spin` settings are not used. Explicit icon colors are preserved; otherwise icons inherit the word palette. Export consumers must support SVG `foreignObject` and custom elements.

#### Appearance

- `shape`: `circle` (default), `triangle`, `square`, `pentagon`, `hexagon`, `cloud`, `heart` or `puzzle`. Only English names are supported.
- `color`: a built-in brand palette such as `teal`, `blue` or `purple`; default: `glaz` (the default brand). Words alternate among palette levels 500, 600, 700 and 800.
- `bg-color`: a built-in brand palette for the shape background, independently of the words. Uses palette level 100. Default: `glaz` (the default brand). Omitted or invalid values use `glaz`; an explicit `bg-color=""` leaves the background transparent.
- `scale`: positive font-size multiplier (default 1, range 0.1–4). Dense clouds shrink all words together until they fit, preserving size ratios.
- `rotate`: rotation in degrees (default 0, range −90–90). Words alternate between horizontal, positive and negative rotation.

Invalid values use their defaults; finite numeric values are clamped to the documented ranges. The silhouette constrains the complete bounds of each word, icon and image, including the concave edges of the cloud, heart and puzzle piece. Placement is deterministic and avoids overlaps. Short lists may not fill the silhouette. The SVG adapts to the available width. The original list remains available to screen readers. Above 500 words, or if placement cannot complete, the original list is displayed instead.

### Programming

#### From a programming language

Each program displays the **Basic usage** example for `tp-word-cloud`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/word-cloud/word-cloud.js"></script>
  ```

import
: ```js
  import "/path/to/components/word-cloud/word-cloud.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/word-cloud/word-cloud.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/word-cloud/examples/examples.html" }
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
