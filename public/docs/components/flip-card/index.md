<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="flip-card" library="components" size="1.25em"></tp-icon> Flip card

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-flip-card>` element displays a card that cycles through its faces in order.

<!-- tp-docgen:introduction:start -->
<tp-flip-card>
  <ol>
    <li>What is the capital of France?</li>
    <li>Paris</li>
  </ol>
</tp-flip-card>
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-flip-card" src="/docs/components/flip-card/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::::: tp-tabs
no content
: ```html
  <tp-flip-card></tp-flip-card>
  ```

  A card needs at least one face. An empty card displays an error.

value attribute
: This component does not use a `value` attribute for initial content.

internal HTML
: **Recommended.** Place an ordered list (`<ol>`) directly inside `<tp-flip-card>`. Each direct `<li>` defines one face, in display order. Use this syntax for two faces as well as longer sequences.

  ```html
  <tp-flip-card>
    <ol>
      <li>What is the capital of France?</li>
      <li>Paris</li>
    </ol>
  </tp-flip-card>
  ```

  An unordered list (`<ul>`) also works. The older `<dl>` syntax with both `recto` and `verso` is retained for backward compatibility.

internal script
: This component does not read its initial content from an internal script.

external file
: This component does not load its initial content from an external file.

Javascript API
: ```js
  import "/components/flip-card/flip-card.js";

  const component = document.createElement("tp-flip-card");
  const list = document.createElement("ol");
  for (const text of ["What is the capital of France?", "Paris"]) {
    const item = document.createElement("li");
    item.textContent = text;
    list.append(item);
  }
  component.append(list);
  document.body.append(component);
  ```
:::::

### Initial configuration

- To position the flip button or slider, set `button-position` to its placement or `none` to hide it.
- To prevent the card from being flipped, add the boolean `disabled` attribute.
- To size the card to fit the largest list item (or the verso of a legacy `<dl>`), add the boolean `fit-content` attribute.
- To start on the second face, add the boolean `flipped` attribute.
- To use a specific API manifest for component help, set `data-tp-help-src` to the manifest URL.
- To resolve relative help links against a source document, set `data-tp-markdown-source` to the document URL.
- To control the text direction, set `dir` to `ltr`, `rtl` or `auto`.
- To identify the language of the component content, set `lang` to a language tag such as `fr`.

### Keyboard shortcuts

<kbd>Mod</kbd> means <kbd>Ctrl</kbd> on Windows and Linux, or <kbd>Cmd</kbd> on macOS.

- To flip the focused card, press <kbd>Enter</kbd>/<kbd>Space</kbd>.
- To move one face at a time on the focused slider, press <kbd>←</kbd>/<kbd>→</kbd>.
- To reach the first or last face, press <kbd>Home</kbd>/<kbd>End</kbd>.

### Authoring

Prefer an ordered list (`<ol>`) with one direct `<li>` child per face, even for a two-sided card. Unordered lists (`<ul>`) are also supported. Each flip advances to the next item in document order. After the last item, the card returns to the first.

A single item has no flip button. Two items use the usual flip icon. For three or more items, a slider selects a face by number, starting at 1. Each dot marks one face. The card turns even when you skip a face. In the example below, drag the slider to 3 or call `card.showFace(3)` to reveal the answer directly.

```html
<tp-flip-card>
  <ol>
    <li>What is the speed of light in a vacuum?</li>
    <li>Hint. Light travels about 300 km in one millisecond.</li>
    <li>299,792,458 m/s</li>
  </ol>
</tp-flip-card>
```

The older definition list (`<dl>`) syntax is retained for backward compatibility with two-sided cards. The `recto` and `verso` entries are both required. Their content can contain text, images, SVG, or other `tp-*` components.

```html
<tp-flip-card>
  <dl>
    <dt>recto</dt><dd>This is the content recto...</dd>
    <dt>verso</dt><dd>...and here is the content verso.</dd>
  </dl>
</tp-flip-card>
```

The flip button or slider is overlaid on the card. Its position combines `top` or `bottom` with `start`, `center`, or `end`. The default is `bottom end`.

```html
<tp-flip-card button-position="top start">
  <ol>
    <li>What is the capital of France?</li>
    <li>Paris</li>
  </ol>
</tp-flip-card>
```

Set `button-position="none"` to hide the control. The card can then be flipped by clicking anywhere on its surface, or with <kbd>Enter</kbd> or <kbd>Space</kbd> from the keyboard.

```html
<tp-flip-card button-position="none">
  <ol>
    <li>What is the capital of France?</li>
    <li>Paris</li>
  </ol>
</tp-flip-card>
```

The `flipped` attribute is present whenever the first face is hidden. Remove it to return to the first face. The `flip()` method and the `tp-flip-card-change` event allow game logic to control each card independently. A `tp-grid` or `tp-slider` can therefore contain a 32-card or 52-card deck for a future patience or memory game.

Add the boolean `disabled` attribute to prevent the card from being flipped by the controls, `flip()` or `showFace()`.

```html
<tp-flip-card disabled>
  <ol>
    <li>What is the capital of France?</li>
    <li>Paris</li>
  </ol>
</tp-flip-card>
```

### Programming

#### From a programming language

Each program displays the **Basic usage** example for `tp-flip-card`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/flip-card/flip-card.js"></script>
  ```

import
: ```js
  import "/path/to/components/flip-card/flip-card.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/flip-card/flip-card.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/flip-card/examples/examples.html" }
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
@tp-dependency tp-numberfield
@summary Numeric field with an optional native range slider.
-->

- [`<tp-base>`](#/components/base/index.md) : Shared base class for tp-* components.
- [`<tp-icon-button>`](#/components/icon-button/index.md) : Accessible icon button component.
- [`<tp-numberfield>`](#/components/numberfield/index.md) : Numeric field with an optional native range slider.

### External

<!--
@summary No external dependency.
-->
No external dependency
<!-- tp-docgen:dependencies:end -->
