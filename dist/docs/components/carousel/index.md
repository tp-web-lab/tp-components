<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="carousel" library="components" size="1.25em"></tp-icon> Carousel

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-carousel>` element displays images one at a time in a horizontal or vertical carousel.

<!-- tp-docgen:introduction:start -->
<tp-carousel aria-label="Outdoor activities" height="18rem">
  <img src="/docs/medias/images/canoe.svg" alt="Canoe">
  <img src="/docs/medias/images/basketball.svg" alt="Basketball">
  <img src="/docs/medias/images/walking-shoe.svg" alt="Walking shoe">
</tp-carousel>
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-carousel" src="/docs/components/carousel/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::::: tp-tabs
no content
: ```html
  <tp-carousel></tp-carousel>
  ```

value attribute
: This component does not use a `value` attribute for initial content.

internal HTML
: Place the images directly inside the **`<tp-carousel>`** element.

  ```html
  <tp-carousel aria-label="Outdoor activities" height="18rem">
    <img src="/docs/medias/images/canoe.svg" alt="Canoe">
    <img src="/docs/medias/images/basketball.svg" alt="Basketball">
    <img src="/docs/medias/images/walking-shoe.svg" alt="Walking shoe">
  </tp-carousel>
  ```

internal script
: This component does not read its initial content from an internal script.

external file
: This component does not load its initial content from an external file.

Javascript API
: ```js
  import "/components/carousel/carousel.js";

  const component = document.createElement("tp-carousel");
  component.setAttribute("aria-label", "Outdoor activities");
  component.setAttribute("height", "18rem");
  const img = document.createElement("img");
  img.setAttribute("src", "/docs/medias/images/canoe.svg");
  img.setAttribute("alt", "Canoe");
  component.append(img);
  const img2 = document.createElement("img");
  img2.setAttribute("src", "/docs/medias/images/basketball.svg");
  img2.setAttribute("alt", "Basketball");
  component.append(img2);
  const img3 = document.createElement("img");
  img3.setAttribute("src", "/docs/medias/images/walking-shoe.svg");
  img3.setAttribute("alt", "Walking shoe");
  component.append(img3);
  document.body.append(component);
  ```
:::::

### Initial configuration

- To advance automatically, set `auto` to the interval in milliseconds.
- To change the viewport background, set `bg-color` to a CSS color, palette token or CSS variable.
- To set the viewport height, set `height` to a CSS length.
- To hide both navigation buttons and the image counter, add the boolean `hide-controls` attribute.
- To show a particular image first, set `index` to its zero-based index.
- To wrap from the last image to the first and back, add the boolean `loop` attribute.
- To choose the layout direction, set `orientation` to `horizontal` or `vertical`.
- To choose the slide travel direction, set `transition` to the transition direction.
- To use a specific API manifest for component help, set `data-tp-help-src` to the manifest URL.
- To resolve relative help links against a source document, set `data-tp-markdown-source` to the document URL.
- To control the text direction, set `dir` to `ltr`, `rtl` or `auto`.
- To identify the language of the component content, set `lang` to a language tag such as `fr`.

### Keyboard shortcuts

<kbd>Mod</kbd> means <kbd>Ctrl</kbd> on Windows and Linux, or <kbd>Cmd</kbd> on macOS.

- To select the adjacent image in the indicated direction, press <kbd>ArrowLeft</kbd>/<kbd>ArrowRight</kbd> in the horizontal viewport.
- To select the adjacent image in the indicated direction, press <kbd>ArrowUp</kbd>/<kbd>ArrowDown</kbd> in the vertical viewport.
- To select the first image, press <kbd>Home</kbd> in the viewport.
- To select the last image, press <kbd>End</kbd> in the viewport.

### Authoring

Place images inside the carousel and provide meaningful `alt` text. A `picture` or a `figure` with an image and caption can also represent a slide. Give the carousel an `aria-label` that identifies its contents.

Set `orientation="vertical"` for vertical navigation; the default is `horizontal`. Set `height` to the image viewport height (default `20rem`). Images retain their proportions and fit inside this viewport.

`index` selects an image by its zero-based position. Add the boolean `loop` attribute to let the Previous and Next commands wrap between the first and last images. Navigation is manual by default. Set `auto="2000"` to advance every 2,000 milliseconds and automatically wrap from the last image to the first, even without `loop`. Set `auto="0"` (the default) or remove the attribute to stop automatic navigation. Negative and non-finite values also disable it. Changing the interval takes effect immediately. Manual navigation remains available. Hovering over the carousel pauses both automatic navigation and any running transition. Moving the pointer away resumes the movement from the same position, with the remaining time before the next image.

```html
<tp-carousel auto="2000" height="3em" aria-label="TP markup languages">
  <img src="/docs/medias/logos/tp-html-logo.svg" alt="TP HTML">
  <img src="/docs/medias/logos/tp-markdown-logo.svg" alt="TP Markdown">
  <img src="/docs/medias/logos/tp-latex-logo.svg" alt="TP LaTeX">
</tp-carousel>
```

Add the boolean `hide-controls` attribute to hide both navigation buttons and the counter, without leaving space below the images. Automatic navigation, keyboard navigation and touch scrolling remain available. Remove the attribute to show the controls again. The JavaScript property is `hideControls`.

The viewport background is transparent by default. Set `bg-color="brand"` or `bg-color="neutral"` for a theme-aware TP background, or use a CSS color such as `bg-color="#eeeeee"` or `bg-color="var(--tp-paper-color)"`. Remove the attribute to restore transparency.

Set `transition="start-to-end"` to move each selected slide all the way from outside the left edge to outside the right edge, without stopping in the middle. `transition="end-to-start"` reverses this motion. Directions follow the reading direction; vertical carousels use top-to-bottom and bottom-to-top respectively. With `auto="2000"`, each traversal lasts two seconds at constant speed, then the next slide starts at the entrance edge as soon as the previous image has fully left. The travel distance follows the visible image or icon bounds to avoid off-screen waiting time. The first slide starts moving as soon as the carousel is ready. Without automatic navigation, a manually selected slide traverses in 400 milliseconds. The default `transition="none"` keeps automatic changes immediate. Reduced-motion preferences disable the movement and keep the selected slide visible.

```html
<tp-carousel auto="2000" hide-controls height="3em" bg-color="transparent" transition="start-to-end">
  <figure><tp-icon name="tp-html-logo" library="tp" size="3em" role="img" aria-label="TP HTML"></tp-icon></figure>
  <figure><tp-icon name="tp-markdown-logo" library="tp" size="3em" role="img" aria-label="TP Markdown"></tp-icon></figure>
</tp-carousel>
```

Use `previous()`, `next()` or `goTo(index)` to select an image from JavaScript. The `tp-carousel-change` event provides `{ index, count }` in `event.detail`.

Use [tp-slider](#/components/slider/index.md) for a freely scrolling strip of arbitrary content; use `tp-carousel` for an image gallery with one image per view and navigation controls.

### Programming

#### From a programming language

Each program displays the **Basic usage** example for `tp-carousel`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/carousel/carousel.js"></script>
  ```

import
: ```js
  import "/path/to/components/carousel/carousel.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/carousel/carousel.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/carousel/examples/examples.html" }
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
@tp-dependency tp-icon-button
@summary Accessible icon button component.
-->
<!--
@tp-dependency tp-slider
@summary Arranges content in a horizontally or vertically scrollable strip.
-->

- [`<tp-base>`](#/components/base/index.md) : Shared base class for tp-* components.
- [`<tp-icon-button>`](#/components/icon-button/index.md) : Accessible icon button component.
- [`<tp-slider>`](#/components/slider/index.md) : Arranges content in a horizontally or vertically scrollable strip.

#### See also

- [`<tp-slider>`](#/components/slider/index.md) : Provides the scrollable strip used by the carousel.

### External

<!--
@summary No external dependency.
-->
No external dependency
<!-- tp-docgen:dependencies:end -->
