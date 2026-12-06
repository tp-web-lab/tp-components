<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="flip-card" library="components" size="1.25em"></tp-icon> Flip card

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-flip-card>` element displays a two-sided card.

<!-- tp-docgen:introduction:start -->
<tp-flip-card>
<dl>
  <dt>recto</dt><dd><p>This is the content <strong>recto...</strong></p></dd>
  <dt>verso</dt><dd><p>...and here is the content <strong>verso.</strong></p></dd>
</dl>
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

value attribute
: This component does not use a `value` attribute for initial content.

internal script
: This component does not read its initial content from an internal script. Place the description list directly inside the **`<tp-flip-card>`** element.

  ```html
  <tp-flip-card>
  <dl>
    <dt>recto</dt><dd><p>This is the content <strong>recto...</strong></p></dd>
    <dt>verso</dt><dd><p>...and here is the content <strong>verso.</strong></p></dd>
  </dl>
  </tp-flip-card>
  ```

external file
: This component does not load its initial content from an external file.

Javascript API
: ```js
  import "/components/flip-card/flip-card.js";

  const component = document.createElement("tp-flip-card");
  const dl = document.createElement("dl");
  const dt = document.createElement("dt");
  dt.textContent = "recto";
  dl.append(dt);
  const dd = document.createElement("dd");
  const p = document.createElement("p");
  p.append("This is the content ");
  const strong = document.createElement("strong");
  strong.textContent = "recto...";
  p.append(strong);
  dd.append(p);
  dl.append(dd);
  const dt2 = document.createElement("dt");
  dt2.textContent = "verso";
  dl.append(dt2);
  const dd2 = document.createElement("dd");
  const p2 = document.createElement("p");
  p2.append("...and here is the content ");
  const strong2 = document.createElement("strong");
  strong2.textContent = "verso.";
  p2.append(strong2);
  dd2.append(p2);
  dl.append(dd2);
  component.append(dl);
  document.body.append(component);
  ```
:::::

### Initial configuration

- To position the flip button, set `button-position` to its placement or `none` to hide it.
- To prevent the card from being flipped, add the boolean `disabled` attribute.
- To size the card to fit its back face, add the boolean `fit-content` attribute.
- To show the verso, add the boolean `flipped` attribute.
- To use a specific API manifest for component help, set `data-tp-help-src` to the manifest URL.
- To resolve relative help links against a source document, set `data-tp-markdown-source` to the document URL.
- To control the text direction, set `dir` to `ltr`, `rtl` or `auto`.
- To identify the language of the component content, set `lang` to a language tag such as `fr`.

### Keyboard shortcuts

<kbd>Mod</kbd> means <kbd>Ctrl</kbd> on Windows and Linux, or <kbd>Cmd</kbd> on macOS.

- To flip the focused card, press <kbd>Enter</kbd>/<kbd>Space</kbd>.

### Authoring

Place a definition list inside `<tp-flip-card>`. The `recto` and `verso` entries are both required. Their content can contain text, images, SVG, or other `tp-*` components.

```html
<tp-flip-card>
  <dl>
    <dt>recto</dt><dd>This is the content recto...</dd>
    <dt>verso</dt><dd>...and here is the content verso.</dd>
  </dl>
</tp-flip-card>
```

The flip button is overlaid on the card. Its position combines `top` or `bottom` with `start`, `center`, or `end`. The default is `bottom end`.

```html
<tp-flip-card button-position="top start">
  <dl>
    <dt>recto</dt><dd>This is the content recto...</dd>
    <dt>verso</dt><dd>...and here is the content verso.</dd>
  </dl>
</tp-flip-card>
```

Set `button-position="none"` to hide the button. The card can then be flipped by clicking anywhere on its surface, or with Enter and Space from the keyboard.

```html
<tp-flip-card button-position="none">
  <dl>
    <dt>recto</dt><dd>This is the content recto...</dd>
    <dt>verso</dt><dd>...and here is the content verso.</dd>
  </dl>
</tp-flip-card>
```

The boolean `flipped` attribute controls the visible side. The `flip()` method and the `tp-flip-card-change` event allow game logic to control each card independently. A `tp-grid` or `tp-slider` can therefore contain a 32-card or 52-card deck for a future patience or memory game.

Add the boolean `disabled` attribute to prevent the card from being flipped by the button or by the `flip()` method.

```html
<tp-flip-card disabled>
  <dl>
    <dt>recto</dt><dd>This is the content recto...</dd>
    <dt>verso</dt><dd>...and here is the content verso.</dd>
  </dl>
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

- [`<tp-base>`](#/components/base/index.md) : Shared base class for tp-* components.
- [`<tp-icon-button>`](#/components/icon-button/index.md) : Accessible icon button component.

### External

<!--
@summary No external dependency.
-->
No external dependency
<!-- tp-docgen:dependencies:end -->
