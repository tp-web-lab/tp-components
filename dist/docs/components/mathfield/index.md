<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="mathfield" library="components" size="1.25em"></tp-icon> Math field

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-mathfield>` element provides a mathematical expression field with live LaTeX or AsciiMath rendering.

<!-- tp-docgen:introduction:start -->
<tp-mathfield label="Formula" value="E = mc^2" clearable=""></tp-mathfield>
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-mathfield" src="/docs/components/mathfield/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::::: tp-tabs
no content
: ```html
  <tp-mathfield></tp-mathfield>
  ```

value attribute
: ```html
  <tp-mathfield value="E = mc^2"></tp-mathfield>
  ```

internal HTML
: This component does not use child HTML for its initial content.

internal script
: This component does not read its initial content from an internal script.

external file
: This component does not load its initial content from an external file.

Javascript API
: ```js
  import "/components/mathfield/mathfield.js";

  const component = document.createElement("tp-mathfield");
  component.setAttribute("label", "Formula");
  component.setAttribute("value", "E = mc^2");
  component.setAttribute("clearable", "");
  document.body.append(component);
  ```
:::::

### Initial configuration

- To suggest an autofill category to the browser, set `autocomplete` to a native autocomplete token.
- To show the clear button, add the boolean `clearable` attribute.
- To show copy buttons for the current value (and rendered SVG for mathematical fields), add the boolean `copy-code` attribute.
- To disable the field, add the boolean `disabled` attribute.
- To display a label for the field, set `label` to the label text.
- To position the label, set `label-position` to `top`, `bottom`, `start` or `end`.
- To offer a visual MathLive editor in LaTeX mode, loaded on first opening, add the boolean `mathlive` attribute.
- To choose mathematical notation, set `mode` to `latexmath` or `asciimath`.
- To use a multiline editor and display-style rendering, add the boolean `multiline` attribute.
- To name the field in form data, set `name` to the field name.
- To show a hint when the field is empty, set `placeholder` to the hint text.
- To open the rendered MathJax preview panel, add the boolean `preview` attribute.
- To prevent value editing, add the boolean `readonly` attribute.
- To mark the field as required, add the boolean `required` attribute.
- To keep a minimum number of lines visible, set `rows` to the row count.
- To supply a formula inline, set `value` to the expression.
- To use a specific API manifest for component help, set `data-tp-help-src` to the manifest URL.
- To resolve relative help links against a source document, set `data-tp-markdown-source` to the document URL.
- To control the text direction, set `dir` to `ltr`, `rtl` or `auto`.
- To identify the language of the component content, set `lang` to a language tag such as `fr`.

### Keyboard shortcuts

<kbd>Mod</kbd> means <kbd>Ctrl</kbd> on Windows and Linux, or <kbd>Cmd</kbd> on macOS.

- To close the visual editor when its menus are closed, press <kbd>Escape</kbd> in the visual editor.
- To open the visual LaTeX editor, press <kbd>Enter</kbd>/<kbd>Space</kbd> on the pencil.
- To clear the expression using its focused clear button, press <kbd>Enter</kbd>/<kbd>Space</kbd>.
- To open the notation menu from the focused field mark, press <kbd>Enter</kbd>/<kbd>Space</kbd>.

### Authoring

All fields use the same inline convention: ``:tp-mathfield:`identifier`{value="E = mc^2" placeholder="…"}``. The inline content initializes `name` only; it never sets `id`, `label` or `value`. An explicit `name` takes precedence. Use `value` for initial content and `placeholder` for a hint; omitting `value` keeps the component's normal default. The HTML equivalent is `<tp-mathfield name="identifier" value="E = mc^2" placeholder="…"></tp-mathfield>`.

The `mathfield-mark` icon on the right is a button that opens a `tp-dropdown` notation menu. Its `latexmath` and `asciimath` entries show a check before the active mode. The check also follows programmatic changes to `mode`. Add `clearable` to show its clear button; without this attribute the button is hidden. When visible, the button is disabled if the expression is empty, readonly or disabled. Preview remains available alongside these markers; add `copy-code` to show copy controls.

The default `mode="latexmath"` interprets the value as LaTeX and displays the placeholder `Type LaTeX formula...`. Set `mode="asciimath"` to enter an AsciiMath expression and use the corresponding default placeholder. The source remains editable in a `tp-textfield`. With `copy-code`, a `tp-copy-code` action copies the formula source between the optional Clear button and the always-visible Eye button. Select Eye, or set `preview`, to reveal a MathJax rendering prepared in advance through `tp-markdown`; when `copy-code` is present, its own copy action copies the generated SVG. The preview shows the formula and its copy action, without a notation prefix. With `multiline`, the panel appears below the field.

Add `mathlive` to offer a pencil icon button between source copy and Eye in LaTeX mode. It opens a MathLive `<math-field>` with a virtual keyboard; edits update the LaTeX source and preview immediately, and source edits update the visual editor. MathLive and its fonts load locally on the first opening. The icon changes to a crossed-out pencil while the editor is open. Close it using that icon or Escape. Changing to AsciiMath, removing `mathlive`, or making the field readonly or disabled closes it.

The preview uses MathJax through `tp-markdown`; visual editing uses MathLive. When the field belongs to an open [`tp-fill-blank-question`](../fill-blank-question/index.md), mathematical answer checking is handled by that question using CortexJS Compute Engine, loaded only when a mathematical answer is checked. A standalone `tp-mathfield` does not load Compute Engine.

Without `multiline`, the editor is single-line, the formula is rendered inline, and the component can occur inside a prose line. Add `multiline` to use an automatically growing editor and display-style mathematical rendering.

The field also supports `label`, `label-position`, `placeholder`, `required`, `readonly`, `disabled`, and `clearable` in the same way as `tp-textfield`.

#### Configuration

Add the boolean attribute `copy-code` to show a `tp-copy-code` button that copies the current value. Copy buttons are hidden by default. The JavaScript property `copyCode` also enables or disables them dynamically. For `tp-mathfield`, this controls both source and rendered SVG copy buttons.

#### Configuration

Click the mathfield mark to choose `latexmath` or `asciimath`. A check marks the active notation. Changing notation updates `mode` and the preview without converting the expression source; the selector is disabled when the field is readonly or disabled.

### Programming

#### Events and programmatic interactions

| Interaction | Result |
| --- | --- |
| Edit the expression | Updates `value`, emits `input`, and refreshes the MathJax preview. |
| Commit the expression | Emits `change`. |
| Choose a different notation in the menu | Updates `mode`, refreshes the placeholder and preview, and emits `change`. The source in `value` is preserved; no LaTeX/AsciiMath conversion is performed. |
| Set `mode` programmatically | Updates the menu check, default placeholder and preview without emitting `change`. An explicit `placeholder` is preserved. |
| Select the clear button | Clears the expression and emits `input`, `change`, and `tp-mathfield-clear`. |
| Select the formula copy button | Copies the mathematical source. |
| Select the Eye button | Opens or closes the rendered preview panel. Inline formulas are aligned to the start; multiline formulas are centered. |
| Select the rendered copy button | Copies the generated MathJax SVG. |
| MathJax finishes rendering | Emits `tp-mathfield-rendered`. |

#### From a programming language

Each program displays the **Basic usage** example for `tp-mathfield`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/mathfield/mathfield.js"></script>
  ```

import
: ```js
  import "/path/to/components/mathfield/mathfield.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/mathfield/mathfield.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/mathfield/examples/examples.html" }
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
@tp-dependency tp-copy-code
@summary Copy-to-clipboard button component.
-->
<!--
@tp-dependency tp-dropdown
@summary Dropdown menu component.
-->
<!--
@tp-dependency tp-icon-button
@summary Accessible icon button component.
-->
<!--
@tp-dependency tp-textfield
@summary Single-line and automatically growing multiline text field.
-->

- [`<tp-base>`](#/components/base/index.md) : Shared base class for tp-* components.
- [`<tp-copy-code>`](#/components/copy-code/index.md) : Copy-to-clipboard button component.
- [`<tp-dropdown>`](#/components/dropdown/index.md) : Dropdown menu component.
- [`<tp-icon-button>`](#/components/icon-button/index.md) : Accessible icon button component.
- [`<tp-textfield>`](#/components/textfield/index.md) : Single-line and automatically growing multiline text field.

| Loaded on demand | Role |
| --- | --- |
| [`<tp-markdown>`](#/components/markdown/index.md) | Markdown rendering component. |

### External

<!--
@credit MathJax https://www.mathjax.org/
@summary Mathematical notation rendering.
-->
<!--
@credit MathLive https://mathlive.io/
@summary Visual LaTeX editing and mathematical keyboard, loaded on demand.
-->
<!--
@credit tp-utilities https://www.npmjs.com/package/@tp/tp-utilities
@summary Shared parsers, games and rendering utilities.
-->

- [MathJax](https://www.mathjax.org/) : Mathematical notation rendering.
- [MathLive](https://mathlive.io/) : Visual LaTeX editing and mathematical keyboard, loaded on demand.
- [tp-utilities](https://www.npmjs.com/package/@tp/tp-utilities) : Shared parsers, games and rendering utilities.
<!-- tp-docgen:dependencies:end -->
