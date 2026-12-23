<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="math" library="components" size="1.25em"></tp-icon> Math

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-math>` element displays mathematical expressions as inline formulas or separate equations.

<!-- tp-docgen:introduction:start -->
<p>The identity <tp-math value="a^2 + b^2 = c^2" label="a squared plus b squared equals c squared"></tp-math> describes a right triangle.</p>
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-math" src="/docs/components/math/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::::: tp-tabs
no content
: ```html
  <tp-math></tp-math>
  ```

value attribute
: ```html
  <tp-math value="a^2 + b^2 = c^2"></tp-math>
  ```

internal HTML
: Direct child text is read as source. Use an internal script to preserve literal markup.

internal script
: ```html
  <tp-math>
    <script type="tp/math">
      a^2 + b^2 = c^2
    </script>
  </tp-math>
  ```

  The component also accepts `tp/math` and `tp/tp-math`.

external file
: ```html
  <tp-math src="/docs/components/math/examples/identity.txt"></tp-math>
  ```

Javascript API
: ```js
  import "/components/math/math.js";

  const component = document.createElement("tp-math");
  component.setAttribute("value", "a^2 + b^2 = c^2");
  component.setAttribute("label", "a squared plus b squared equals c squared");
  document.body.append(component);
  ```
:::::

The shared reader uses the first available source in this order: **`src` → `value` → internal script → direct or predefined content**.

### Initial configuration

- To center the formula in its own display block, add the boolean `displaystyle` attribute.
- To provide a spoken description of the formula, set `label` to a plain-text description.
- To choose mathematical notation, set `mode` to `latexmath` or `asciimath`.
- To load an expression from a file, set `src` to its URL.
- To supply a mathematical expression, set `value` to the expression without surrounding delimiters.
- To use a specific API manifest for component help, set `data-tp-help-src` to the manifest URL.
- To resolve relative help links against a source document, set `data-tp-markdown-source` to the document URL.
- To control the text direction, set `dir` to `ltr`, `rtl` or `auto`.
- To identify the language of the component content, set `lang` to a language tag such as `fr`.

### Keyboard shortcuts

This component has no dedicated keyboard shortcuts.

### Authoring

Use `mode="latexmath"` (default) for LaTeX, or `mode="asciimath"` for AsciiMath. Supply the expression without surrounding `$`, `\(`, `\[` or backtick delimiters. Unknown modes fall back to LaTeX. The default SVG stays inline with the surrounding sentence. Add the boolean `displaystyle` attribute for a centered block with display-style fractions, sums and integrals; remove it to return inline. Boolean attributes use presence=true, absence=false.

Source precedence follows [TpDeclarativeTextSource](../../../api/classes/utilities_components_declarative-text-source.TpDeclarativeTextSource.html): nonempty `src`, explicit `value`, an internal `tp/math` or `tp/txt` script, then direct text. Use scripts for source that contains HTML-sensitive characters. Their inert `tp/` type prevents JavaScript execution. Inline source is preserved across rendering and reconnection; change `value` or `src` to update the formula rather than editing generated SVG nodes. Empty input produces no formula.

```html
<tp-math displaystyle>
  <script type="tp/math">\frac{1}{2\sqrt{x}}</script>
</tp-math>
<tp-math src="/docs/components/math/examples/identity.txt"></tp-math>
```

`label` supplies a human-readable accessible description; otherwise the source expression names the SVG. MathJax 4 is loaded lazily by `@tp/tp-utilities/mathjax`, which shares the runtime with Markdown and reStructuredText in the same document. Loading and rendering failures show a warning and emit `tp-math-error`. Changing attributes retries rendering; obsolete requests cannot replace newer results. Rendering needs access to the MathJax CDN unless the page has already loaded a compatible runtime.

For editing an expression, use [tp-mathfield](../mathfield/index.md). This component only displays it.

#### Configuration

Published documents can include a pre-rendered SVG with the original expression and rendering parameters. Matching output is reused without downloading MathJax, including copies in notes and reference lists. Changing the expression or rendering parameters loads the renderer on demand. The source remains available when an attribute override is removed.

### Programming

#### Programming notes

Set `value`, `mode`, `displaystyle`, `label` or `src` to update the formula. Listen for `tp-math-rendered` after a successful nonempty render, or `tp-math-error` for a loading or rendering failure. Updates are asynchronous and consecutive attribute changes are grouped into one render.

#### From a programming language

Each program displays the **Basic usage** example for `tp-math`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/math/math.js"></script>
  ```

import
: ```js
  import "/path/to/components/math/math.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/math/math.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/math/examples/examples.html" }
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
@tp-dependency tp-callout
@summary Callout component for highlighted contextual content.
-->

- [`<tp-base>`](#/components/base/index.md) : Shared base class for tp-* components.
- [`<tp-callout>`](#/components/callout/index.md) : Callout component for highlighted contextual content.

### External

<!--
@credit MathJax https://www.mathjax.org/
@summary Mathematical notation rendering.
-->
<!--
@credit tp-utilities https://www.npmjs.com/package/@tp/tp-utilities
@summary Shared parsers, games and rendering utilities.
-->

- [MathJax](https://www.mathjax.org/) : Mathematical notation rendering.
- [tp-utilities](https://www.npmjs.com/package/@tp/tp-utilities) : Shared parsers, games and rendering utilities.
<!-- tp-docgen:dependencies:end -->
