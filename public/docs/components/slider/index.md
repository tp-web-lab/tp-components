<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="slider" library="components" size="1.25em"></tp-icon> Slider

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-slider>` element arranges content in a horizontally or vertically scrollable strip.

<!-- tp-docgen:introduction:start -->
<tp-box style="max-inline-size: 28rem">
  <tp-slider scrollbar="" item-width="10rem" gap="1rem" style="max-block-size: 8rem">
    <tp-box>First</tp-box><tp-box>Second</tp-box><tp-box>Third</tp-box><tp-box>Fourth</tp-box>
  </tp-slider>
</tp-box>
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-slider" src="/docs/components/slider/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::::: tp-tabs
no content
: ```html
  <tp-slider></tp-slider>
  ```

value attribute
: This component does not use a `value` attribute for initial content.

internal HTML
: Place the content directly inside the **`<tp-slider>`** element.

  ```html
  <tp-slider scrollbar="" item-width="10rem" gap="1rem" style="max-block-size: 8rem">
    <tp-box>First</tp-box><tp-box>Second</tp-box><tp-box>Third</tp-box><tp-box>Fourth</tp-box>
  </tp-slider>
  ```

internal script
: This component does not read its initial content from an internal script.

external file
: This component does not load its initial content from an external file.

Javascript API
: ```js
  import "/components/slider/slider.js";
  import "/components/box/box.js";

  const component = document.createElement("tp-slider");
  component.setAttribute("scrollbar", "");
  component.setAttribute("item-width", "10rem");
  component.setAttribute("gap", "1rem");
  component.setAttribute("style", "max-block-size: 8rem");
  const box = document.createElement("tp-box");
  box.textContent = "First";
  component.append(box);
  const box2 = document.createElement("tp-box");
  box2.textContent = "Second";
  component.append(box2);
  const box3 = document.createElement("tp-box");
  box3.textContent = "Third";
  component.append(box3);
  const box4 = document.createElement("tp-box");
  box4.textContent = "Fourth";
  component.append(box4);
  document.body.append(component);
  ```
:::::

### Initial configuration

- To adjust the spacing between items, set `gap` to a CSS length such as `1rem`.
- To set the preferred width of non-image items, set `item-width` to a CSS length.
- To choose the scrolling direction, set `orientation` to `horizontal` or `vertical`.
- To change the scrollbar thumb color, set `scrollback-thumb-color` to a CSS color.
- To keep the scrollbar visible, add the boolean `scrollbar` attribute.
- To change the scrollbar track color, set `scrollbar-track-color` to a CSS color.
- To set the viewport height, set `slider-height` to a CSS length.
- To use a specific API manifest for component help, set `data-tp-help-src` to the manifest URL.
- To resolve relative help links against a source document, set `data-tp-markdown-source` to the document URL.
- To control the text direction, set `dir` to `ltr`, `rtl` or `auto`.
- To identify the language of the component content, set `lang` to a language tag such as `fr`.

### Keyboard shortcuts

<kbd>Mod</kbd> means <kbd>Ctrl</kbd> on Windows and Linux, or <kbd>Cmd</kbd> on macOS.

- To scroll left by 80% of the viewport width, press <kbd>ArrowLeft</kbd> on the horizontal slider.
- To scroll right by 80% of the viewport width, press <kbd>ArrowRight</kbd> on the horizontal slider.
- To scroll up by 80% of the viewport height, press <kbd>ArrowUp</kbd> on the vertical slider.
- To scroll down by 80% of the viewport height, press <kbd>ArrowDown</kbd> on the vertical slider.
- To scroll to the start, press <kbd>Home</kbd> on the slider.
- To scroll to the end, press <kbd>End</kbd> on the slider.

### Authoring

Set `orientation="vertical"` and a `slider-height` to scroll vertically. The default orientation is `horizontal`. For one image at a time with Previous and Next buttons, use [tp-carousel](#/components/carousel/index.md).

Set `item-width`, `gap`, and optionally `slider-height`. The `scrollbar` attribute controls whether the scrollbar is visible.

`tp-slider` arranges children in a scrolling strip, with keyboard navigation and scrollbar visibility and color settings. It is neither a numeric range input nor an automatically advancing slideshow.

`tp-slider` replaces the removed `tp-reel` component. Replace `height` with `slider-height`, and the CSS properties `--tp-reel-gap`, `--tp-reel-item-width` and `--tp-reel-height` with `--tp-slider-gap`, `--tp-slider-item-width` and `block-size`, respectively. Add the boolean `scrollbar` attribute to display the scrollbar. With `slider-height`, direct images and videos follow the container height and keep their aspect ratio.

The defaults are `gap="1rem"`, `item-width="auto"`, `slider-height="auto"`, a transparent scrollbar track and a neutral thumb using the shared theme color `var(--tp-neutral-fill-mid)`. `scrollbar` is a boolean attribute: add it to show the scrollbar and omit it to hide the scrollbar (the default). Do not write textual true/false values. Hiding the scrollbar does not disable scrolling. Browser and operating-system preferences can hide scrollbars until scrolling and limit their visual customization.

```html
<tp-box style="max-inline-size: 28rem">
  <tp-slider scrollbar item-width="10rem" gap="1rem">
    <tp-box>First</tp-box><tp-box>Second</tp-box><tp-box>Third</tp-box><tp-box>Fourth</tp-box>
  </tp-slider>
</tp-box>
```

### Programming

#### From a programming language

Each program displays the **Basic usage** example for `tp-slider`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/slider/slider.js"></script>
  ```

import
: ```js
  import "/path/to/components/slider/slider.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/slider/slider.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/slider/examples/examples.html" }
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
