<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="crossword" library="components" size="1.25em"></tp-icon> Crossword

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-crossword>` element displays an interactive crossword puzzle.

<!-- tp-docgen:introduction:start -->
<tp-crossword>
  <dl>
    <dt>solution</dt><dd><ol><li>BALL</li><li>AREA</li><li>LEAD</li><li>LADY</li></ol></dd>
    <dt>across</dt><dd><ol><li>A. A round toy used in many sports</li><li>B. The size of a surface</li><li>C. A heavy metal</li><li>D. A polite word for a woman</li></ol></dd>
    <dt>down</dt><dd><ol><li>1. A round toy used in many sports</li><li>2. The size of a surface</li><li>3. A heavy metal</li><li>4. A polite word for a woman</li></ol></dd>
  </dl>
</tp-crossword>
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-crossword" src="/docs/components/crossword/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::::: tp-tabs
no content
: ```html
  <tp-crossword></tp-crossword>
  ```

value attribute
: This component does not use a `value` attribute for initial content.

internal HTML
: Place the description list directly inside the **`<tp-crossword>`** element.

  ```html
  <tp-crossword>
    <dl>
      <dt>solution</dt><dd><ol><li>BALL</li><li>AREA</li><li>LEAD</li><li>LADY</li></ol></dd>
      <dt>across</dt><dd><ol><li>A. A round toy used in many sports</li><li>B. The size of a surface</li><li>C. A heavy metal</li><li>D. A polite word for a woman</li></ol></dd>
      <dt>down</dt><dd><ol><li>1. A round toy used in many sports</li><li>2. The size of a surface</li><li>3. A heavy metal</li><li>4. A polite word for a woman</li></ol></dd>
    </dl>
  </tp-crossword>
  ```

internal script
: This component does not read its initial content from an internal script.

external file
: This component does not load its initial content from an external file.

Javascript API
: ```js
  import "/components/crossword/crossword.js";

  const component = document.createElement("tp-crossword");
  const dl = document.createElement("dl");
  const dt = document.createElement("dt");
  dt.textContent = "solution";
  dl.append(dt);
  const dd = document.createElement("dd");
  const ol = document.createElement("ol");
  const li = document.createElement("li");
  li.textContent = "BALL";
  ol.append(li);
  const li2 = document.createElement("li");
  li2.textContent = "AREA";
  ol.append(li2);
  const li3 = document.createElement("li");
  li3.textContent = "LEAD";
  ol.append(li3);
  const li4 = document.createElement("li");
  li4.textContent = "LADY";
  ol.append(li4);
  dd.append(ol);
  dl.append(dd);
  const dt2 = document.createElement("dt");
  dt2.textContent = "across";
  dl.append(dt2);
  const dd2 = document.createElement("dd");
  const ol2 = document.createElement("ol");
  const li5 = document.createElement("li");
  li5.textContent = "A. A round toy used in many sports";
  ol2.append(li5);
  const li6 = document.createElement("li");
  li6.textContent = "B. The size of a surface";
  ol2.append(li6);
  const li7 = document.createElement("li");
  li7.textContent = "C. A heavy metal";
  ol2.append(li7);
  const li8 = document.createElement("li");
  li8.textContent = "D. A polite word for a woman";
  ol2.append(li8);
  dd2.append(ol2);
  dl.append(dd2);
  const dt3 = document.createElement("dt");
  dt3.textContent = "down";
  dl.append(dt3);
  const dd3 = document.createElement("dd");
  const ol3 = document.createElement("ol");
  const li9 = document.createElement("li");
  li9.textContent = "1. A round toy used in many sports";
  ol3.append(li9);
  const li10 = document.createElement("li");
  li10.textContent = "2. The size of a surface";
  ol3.append(li10);
  const li11 = document.createElement("li");
  li11.textContent = "3. A heavy metal";
  ol3.append(li11);
  const li12 = document.createElement("li");
  li12.textContent = "4. A polite word for a woman";
  ol3.append(li12);
  dd3.append(ol3);
  dl.append(dd3);
  component.append(dl);
  document.body.append(component);
  ```
:::::

### Initial configuration

- To supply the crossword puzzle, set `data-crossword-puzzle` to the puzzle definition.
- To mute the crossword, set `data-crossword-silent` to `true`.
- To enable silent mode, add the boolean `silent` attribute.
- To use a specific API manifest for component help, set `data-tp-help-src` to the manifest URL.
- To resolve relative help links against a source document, set `data-tp-markdown-source` to the document URL.
- To control the text direction, set `dir` to `ltr`, `rtl` or `auto`.
- To identify the language of the component content, set `lang` to a language tag such as `fr`.

### Keyboard shortcuts

This component has no dedicated keyboard shortcuts.

### Authoring

Use `<tp-crossword>` as shown below.

```html
<tp-crossword>
<dl>
<dt>solution</dt>
<dd>
<ol>
<li>CHAT</li>
<li>HIER</li>
<li>AIRE</li>
<li>TRES</li>
</ol>
</dd>
<dt>across</dt>
<dd>
<ol>
<li>A. Félin domestique</li>
<li>B. Le jour précédent</li>
<li>C. Surface</li>
<li>D. Beaucoup</li>
</ol>
</dd>
<dt>down</dt>
<dd>
<ol>
<li>1. Félin domestique</li>
<li>2. Le jour précédent</li>
<li>3. Purifie</li>
<li>4. Beaucoup</li>
</ol>
</dd>
</dl>
</tp-crossword>
```

### Programming

#### From a programming language

Each program displays the **Basic usage** example for `tp-crossword`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/crossword/crossword.js"></script>
  ```

import
: ```js
  import "/path/to/components/crossword/crossword.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/crossword/crossword.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/crossword/examples/examples.html" }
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
@tp-dependency tp-chronometer
@summary Chronometer component with play, pause and stop controls.
-->
<!--
@tp-dependency tp-color
@summary Brand color preset controller scoped to the containing element.
-->
<!--
@tp-dependency tp-divider
@summary Visual separator for menus, dropdowns, toolbars, and layouts.
-->
<!--
@tp-dependency tp-drawer
@summary Drawer overlay component.
-->
<!--
@tp-dependency tp-dropdown
@summary Dropdown menu component.
-->
<!--
@tp-dependency tp-fullscreen
@summary Fullscreen controller button.
-->
<!--
@tp-dependency tp-icon
@summary SVG icon component with inline, URL, and registry sources.
-->
<!--
@tp-dependency tp-icon-button
@summary Accessible icon button component.
-->
<!--
@tp-dependency tp-theme
@summary Parent-scoped light/dark/auto theme controller with embedded UI.
-->
<!--
@tp-dependency tp-toolbar
@summary Sticky toolbar with start / center / end sections,
-->

- [`<tp-base>`](#/components/base/index.md) : Shared base class for tp-* components.
- [`<tp-chronometer>`](#/components/chronometer/index.md) : Chronometer component with play, pause and stop controls.
- [`<tp-color>`](#/components/color/index.md) : Brand color preset controller scoped to the containing element.
- [`<tp-divider>`](#/components/divider/index.md) : Visual separator for menus, dropdowns, toolbars, and layouts.
- [`<tp-drawer>`](#/components/drawer/index.md) : Drawer overlay component.
- [`<tp-dropdown>`](#/components/dropdown/index.md) : Dropdown menu component.
- [`<tp-fullscreen>`](#/components/fullscreen/index.md) : Fullscreen controller button.
- [`<tp-icon>`](#/components/icon/index.md) : SVG icon component with inline, URL, and registry sources.
- [`<tp-icon-button>`](#/components/icon-button/index.md) : Accessible icon button component.
- [`<tp-theme>`](#/components/theme/index.md) : Parent-scoped light/dark/auto theme controller with embedded UI.
- [`<tp-toolbar>`](#/components/toolbar/index.md) : Sticky toolbar with start / center / end sections,

### External

<!--
@credit tp-utilities https://www.npmjs.com/package/@tp/tp-utilities
@summary Shared parsers, games and rendering utilities.
-->

- [tp-utilities](https://www.npmjs.com/package/@tp/tp-utilities) : Shared parsers, games and rendering utilities.
<!-- tp-docgen:dependencies:end -->
