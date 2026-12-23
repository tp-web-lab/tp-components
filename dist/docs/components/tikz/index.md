<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="tikz" library="components" size="1.25em"></tp-icon> TikZ

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-tikz>` element renders TikZ drawings.

<!-- tp-docgen:introduction:start -->
``` raw html
<tp-tikz scale="1.8" label="Linear, sine and exponential functions"><script type="tp/tikz">\begin{tikzpicture}[domain=0:4]
  \draw[very thin,color=gray] (-0.1,-1.1) grid (3.9,3.9);

  \draw[->] (-0.2,0) -- (4.2,0) node[right] {$x$};
  \draw[->] (0,-1.2) -- (0,4.2) node[above] {$f(x)$};

  \draw[color=red]    plot (\x,\x)             node[right] {$f(x) =x$};
  % \x r means to convert '\x' from degrees to _r_adians:
  \draw[color=blue]   plot (\x,{sin(\x r)})    node[right] {$f(x) = \sin x$};
  \draw[color=orange] plot (\x,{0.05*exp(\x)}) node[right] {$f(x) = \frac{1}{20} \mathrm e^x$};
\end{tikzpicture}</script></tp-tikz>
```
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-tikz" src="/docs/components/tikz/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::: tp-tabs
no content
: ```html
  <tp-tikz></tp-tikz>
  ```

value attribute
: Set `value` with a source string. An empty value clears the output.

internal HTML
: This component does not use child HTML for its initial content.

internal script
: Use a `script` with `type="tp/tikz"` to preserve backslashes and literal source.

  The component also accepts `tp/tikz` and `tp/tp-tikz`.

external file
: Set `src` to a `.tex` file. A nonempty `src` takes precedence over the other inputs.

Javascript API
: ```js
  import "/components/tikz/tikz.js";

  const component = document.createElement("tp-tikz");
  component.setAttribute("scale", "1.8");
  component.setAttribute("label", "Linear, sine and exponential functions");
  const script = document.createElement("script");
  script.setAttribute("type", "tp/tikz");
  script.textContent = "\\begin{tikzpicture}[domain=0:4]\n  \\draw[very thin,color=gray] (-0.1,-1.1) grid (3.9,3.9);\n\n  \\draw[->] (-0.2,0) -- (4.2,0) node[right] {$x$};\n  \\draw[->] (0,-1.2) -- (0,4.2) node[above] {$f(x)$};\n\n  \\draw[color=red]    plot (\\x,\\x)             node[right] {$f(x) =x$};\n  % \\x r means to convert '\\x' from degrees to _r_adians:\n  \\draw[color=blue]   plot (\\x,{sin(\\x r)})    node[right] {$f(x) = \\sin x$};\n  \\draw[color=orange] plot (\\x,{0.05*exp(\\x)}) node[right] {$f(x) = \\frac{1}{20} \\mathrm e^x$};\n\\end{tikzpicture}";
  component.append(script);
  document.body.append(component);
  ```
:::

### Initial configuration

- To load and compile immediately, even offscreen or inside a hidden panel, add the boolean `eager` attribute.
- To provide an accessible name, set `label` to a short descriptive label.
- To load additional TikZ libraries, set `libraries` to their comma-separated names.
- To scale the complete drawing, set `scale` to a positive scale factor.
- To load a TikZ drawing, set `src` to its URL.
- To supply TikZ source inline, set `value` to its text.
- To use a specific API manifest for component help, set `data-tp-help-src` to the manifest URL.
- To resolve relative help links against a source document, set `data-tp-markdown-source` to the document URL.
- To control the text direction, set `dir` to `ltr`, `rtl` or `auto`.
- To identify the language of the component content, set `lang` to a language tag such as `fr`.

### Keyboard shortcuts

This component has no dedicated keyboard shortcuts.

### Authoring

By default, strokes and labels follow the surrounding text color. Use `brand`, `neutral`, `success`, `warning`, `danger` or `info` directly in TikZ options. For example, `\draw[brand,thick] (0,0) -- (1,1);` follows the selected brand color without recompiling. The background is transparent. Try `brand!50` to mix equal parts brand and white, or `brand!70!danger` to mix two theme colors. Both update when the palette changes. A fixed color such as `red` stays red. Use `text=tpforeground` to restore the default label color on a colored path.

#### Configuration

By default, the source file and the TikZ engine are loaded only when the drawing enters the viewport, including inside a scrolling chapter or panel. Drawings in hidden panels wait until they are shown. Once started, compilation continues even if you scroll away; returning to the drawing reuses its frame without recompiling. Changes to a source that has not yet been shown are applied when it first appears. Add `eager` to prepare a drawing immediately (for example before printing). Browsers without `IntersectionObserver` load immediately.

Set `scale="1.8"` to enlarge the complete SVG, including labels, strokes and animations. The default is `1`; positive values below `1` reduce the drawing. Invalid or nonpositive values use `1`. The drawing fits within the available width. Changing `scale` resizes the existing SVG without recompiling or restarting its animation.

Provide a literal source in a `script[type="tp/tikz"]`, set `value`, or load a file with `src`. Source precedence is `src`, then `value`, then inline content. An empty `value` clears the output. Relative file URLs resolve against the containing document. Source changes replace the previous result; stale requests are discarded.

Use a tikzpicture environment, with definitions inside the source. The libraries attribute loads comma-separated TikZ libraries. Compilation takes place in an isolated frame. Initial compilation requires the remote TikZJax WebAssembly engine and TeX core; later updates compile again. Only south, north, east and west fading presets are supported by the patched renderer.

### Programming

#### From a programming language

Each program displays the **Basic usage** example for `tp-tikz`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/tikz/tikz.js"></script>
  ```

import
: ```js
  import "/path/to/components/tikz/tikz.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/tikz/tikz.js";
  ```
:::

<!-- -->
## Examples

The examples below include illustrations from the official documentation for [tikz](https://tikz.dev/tikz) and a metallic discs drawing.

::: tp-markup-converter { lite src="/docs/components/tikz/examples/examples.html" }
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

- [`<tp-latex>`](#/components/latex/index.md) : Render a complete LaTeX document containing TikZ figures.

### External

<!--
@credit TikZJax https://tikzjax.com/
@summary WebAssembly TeX engine, core dump and SVG conversion.
-->
<!--
@credit tp-latex https://www.npmjs.com/package/@tp/tp-latex
@summary LaTeX.js conversion and patched TikZJax assets.
-->
<!--
@credit tp-utilities https://www.npmjs.com/package/@tp/tp-utilities
@summary Shared parsers, games and rendering utilities.
-->

- [TikZJax](https://tikzjax.com/) : WebAssembly TeX engine, core dump and SVG conversion.
- [tp-latex](https://www.npmjs.com/package/@tp/tp-latex) : LaTeX.js conversion and patched TikZJax assets.
- [tp-utilities](https://www.npmjs.com/package/@tp/tp-utilities) : Shared parsers, games and rendering utilities.
<!-- tp-docgen:dependencies:end -->
