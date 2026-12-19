<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="post-it" library="components" size="1.25em"></tp-icon> Post-it

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-post-it>` element displays a movable floating paper note that folds into a pushpin.

<!-- tp-docgen:introduction:start -->
<tp-box style="min-block-size: 20rem">
  <p>Drag the note by its header to move it over the page. The pin folds and opens it.</p>
  <tp-post-it heading="Remember">
    <p>Keep examples <strong>simple and meaningful</strong>.</p>
    <ul>
      <li>Show a useful result.</li>
      <li>Try the keyboard controls.</li>
    </ul>
  </tp-post-it>
</tp-box>
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-post-it" src="/docs/components/post-it/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::::: tp-tabs
no content
: ```html
  <tp-post-it></tp-post-it>
  ```

value attribute
: This component does not use a `value` attribute for initial content.

internal HTML
: Place the content directly inside the **`<tp-post-it>`** element.

  ```html
  <tp-post-it heading="Remember">
    <p>Keep examples <strong>simple and meaningful</strong>.</p>
    <ul>
      <li>Show a useful result.</li>
      <li>Try the keyboard controls.</li>
    </ul>
  </tp-post-it>
  ```

internal script
: This component does not read its initial content from an internal script.

external file
: This component does not load its initial content from an external file.

Javascript API
: ```js
  import "/components/post-it/post-it.js";

  const component = document.createElement("tp-post-it");
  component.setAttribute("heading", "Remember");
  const p = document.createElement("p");
  p.append("Keep examples ");
  const strong = document.createElement("strong");
  strong.textContent = "simple and meaningful";
  p.append(strong);
  p.append(".");
  component.append(p);
  const ul = document.createElement("ul");
  const li = document.createElement("li");
  li.textContent = "Show a useful result.";
  ul.append(li);
  const li2 = document.createElement("li");
  li2.textContent = "Try the keyboard controls.";
  ul.append(li2);
  component.append(ul);
  document.body.append(component);
  ```
:::::

### Initial configuration

- To change the note color, set `color` to a palette name such as `yellow`.
- To add a heading above the content, set `heading` to the heading text.
- To fold the note into its pushpin, add the boolean `lite` attribute. The note opens toward the center of the reading area: rightward from the left half and leftward from the right half.
- To adjust the opacity of the note and its pin, set `opacity` to a number from 0 to 1.
- To tilt the note, set `rotation` to an angle from −12 to 12 degrees.
- To use a specific API manifest for component help, set `data-tp-help-src` to the manifest URL.
- To resolve relative help links against a source document, set `data-tp-markdown-source` to the document URL.
- To control the text direction, set `dir` to `ltr`, `rtl` or `auto`.
- To identify the language of the component content, set `lang` to a language tag such as `fr`.

### Keyboard shortcuts

<kbd>Mod</kbd> means <kbd>Ctrl</kbd> on Windows and Linux, or <kbd>Cmd</kbd> on macOS.

- To cancel the movement and restore the starting position, press <kbd>Escape</kbd> during a drag.
- To open the folded note from its focused pin, press <kbd>Enter</kbd>/<kbd>Space</kbd>.
- To move the note left by 10 pixels, press <kbd>ArrowLeft</kbd> on its header or its pin in lite mode.
- To move the note left by 1 pixel, press <kbd>Shift</kbd>+<kbd>ArrowLeft</kbd> on its header or its pin in lite mode.
- To move the note up by 10 pixels, press <kbd>ArrowUp</kbd> on its header or its pin in lite mode.
- To move the note up by 1 pixel, press <kbd>Shift</kbd>+<kbd>ArrowUp</kbd> on its header or its pin in lite mode.
- To move the note right by 10 pixels, press <kbd>ArrowRight</kbd> on its header or its pin in lite mode.
- To move the note right by 1 pixel, press <kbd>Shift</kbd>+<kbd>ArrowRight</kbd> on its header or its pin in lite mode.
- To move the note down by 10 pixels, press <kbd>ArrowDown</kbd> on its header or its pin in lite mode.
- To move the note down by 1 pixel, press <kbd>Shift</kbd>+<kbd>ArrowDown</kbd> on its header or its pin in lite mode.

### Authoring

To postit a fragment of HTML, simply wrap it in the **`<tp-post-it>`** element.

<pre><code class="language-html">&lt;p&gt;Here is a paragraph.&lt;/p&gt;

&lt;tp-post-it&gt;
  &lt;p&gt;Here is a paragraph enclosed within the &lt;code&gt;tp-post-it&lt;/code&gt; element.&lt;/p&gt;
&lt;/tp-post-it&gt;
</code></pre>

### Programming

#### Programming notes

- `toggle()` folds or opens the note while retaining its content. It emits `tp-post-it-toggle` and moves focus to the pin if the focused content becomes hidden.
- `moveTo(x, y)` moves the note to viewport coordinates in pixels and attaches its pin to the element underneath it. Invalid coordinates are ignored.
- `attachTo(element, x, y, initial = false)` attaches the pin to an element, using pixel offsets from that element's top-left corner. The note follows the target when the page scrolls or its layout changes. By default, this changes only the current attachment. Passing `true` as the fourth argument (as in `note.attachTo(target, 20, 30, true)`) also makes this attachment the destination for later calls to `resetPosition()`.
- `resetPosition()` restores the initial attachment without changing the note's content or folded state.

#### From a programming language

Each program displays the **Basic usage** example for `tp-post-it`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/post-it/post-it.js"></script>
  ```

import
: ```js
  import "/path/to/components/post-it/post-it.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/post-it/post-it.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/post-it/examples/examples.html" }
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
@tp-dependency tp-box
@summary Simple box layout component.
-->
<!--
@tp-dependency tp-color
@summary Brand color preset controller scoped to the containing element.
-->
<!--
@tp-dependency tp-icon-button
@summary Accessible icon button component.
-->

- [`<tp-base>`](#/components/base/index.md) : Shared base class for tp-* components.
- [`<tp-box>`](#/components/box/index.md) : Simple box layout component.
- [`<tp-color>`](#/components/color/index.md) : Brand color preset controller scoped to the containing element.
- [`<tp-icon-button>`](#/components/icon-button/index.md) : Accessible icon button component.

#### See also

- [`<tp-post-it-editor>`](#/components/post-it-editor/index.md) : Create a post-it interactively and save it.

### External

<!--
@summary No external dependency.
-->
No external dependency
<!-- tp-docgen:dependencies:end -->
