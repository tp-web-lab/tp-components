<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="lsystem" library="components" size="1.25em"></tp-icon> L-system

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-lsystem>` element renders L-system fractals and explores their successive rewriting iterations.

<!-- tp-docgen:introduction:start -->
``` raw html
<tp-lsystem label="Koch curve">
  <script type="tp/lsystem">
    axiom: F
    iterations: 3
    angle: 60
    rule: F => F+F--F+F
  </script>
</tp-lsystem>
```
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-lsystem" src="/docs/components/lsystem/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::: tp-tabs
no content
: ```html
  <tp-lsystem></tp-lsystem>
  ```

value attribute
: This component does not use a `value` attribute for initial content.

internal HTML
: Use an internal script for inline source. The next tab shows the accepted script type.

internal script
: ```html
  <tp-lsystem label="Koch curve">
    <script type="tp/lsystem">
      axiom: F
      iterations: 3
      angle: 60
      rule: F => F+F--F+F
    </script>
  </tp-lsystem>
  ```

  The component also accepts `tp/lsystem` and `tp/tp-lsystem`.

external file
: ```html
  <tp-lsystem src="/docs/components/lsystem/examples/initial-content.txt"></tp-lsystem>
  ```

Javascript API
: ```js
  import "/components/lsystem/lsystem.js";

  const component = document.createElement("tp-lsystem");
  component.setAttribute("label", "Koch curve");
  const script = document.createElement("script");
  script.setAttribute("type", "tp/lsystem");
  script.textContent = "axiom: F\niterations: 3\nangle: 60\nrule: F => F+F--F+F";
  component.append(script);
  document.body.append(component);
  ```
:::

The shared reader uses the first available source in this order: **`src` → `value` → internal script → direct or predefined content**.

### Initial configuration

- To override the turning angle, set `angle` to the angle in degrees.
- To adjust the interval between playback iterations, set `interval` to a duration of at least 100 milliseconds.
- To override the rewriting depth, set `iterations` to an integer from 0 to 12.
- To provide an accessible name, set `label` to a short descriptive label.
- To start with a built-in pattern, set `preset` to the preset name.
- To load a definition from a file, set `src` to its URL.
- To override the drawing step length, set `step` to a positive number.
- To use a specific API manifest for component help, set `data-tp-help-src` to the manifest URL.
- To resolve relative help links against a source document, set `data-tp-markdown-source` to the document URL.
- To control the text direction, set `dir` to `ltr`, `rtl` or `auto`.
- To identify the language of the component content, set `lang` to a language tag such as `fr`.

### Keyboard shortcuts

<kbd>Mod</kbd> means <kbd>Ctrl</kbd> on Windows and Linux, or <kbd>Cmd</kbd> on macOS.

- To close the image export menu, press <kbd>Escape</kbd>.

### Authoring

::: tp-tabs
internal script
: ```html
  <tp-lsystem label="Koch curve">
    <script type="tp/lsystem">
      axiom: F
      iterations: 3
      angle: 60
      rule: F => F+F--F+F
    </script>
  </tp-lsystem>
  ```

external file
: ```html
  <tp-lsystem src="tree.lsys" label="Branching tree"></tp-lsystem>
  ```

preset
: ```html
  <tp-lsystem preset="barnsley-fern" label="Barnsley fern"></tp-lsystem>
  ```
:::

A nonempty `src` takes precedence over an internal script. The script uses the inert type `tp/lsystem` (also accepted: `tp/l-system`), so the browser preserves the definition without executing it as JavaScript. If neither source is supplied, `preset` selects a built-in definition, defaulting to `koch-curve`. Relative source URLs follow the containing document. A failed source file reports an error rather than silently switching to a preset.

`iterations`, `angle` and `step` optionally override the definition; leaving them empty retains its values. `interval` is the delay in milliseconds between iterations, not the drawing speed of individual segments. The initial view shows the final iteration, without autoplay; Reset shows the axiom. Attribute changes pause playback and reload the definition. The responsive SVG fits the available width.

#### Definition language

| Directive | Meaning | Default when omitted |
| --- | --- | --- |
| `axiom: F` | Initial word; required for textual definitions. | None |
| `iterations: 3` | Number of parallel rewriting steps. | `4` |
| `angle: 60` | Turning angle in degrees. | `90` |
| `step: 10` | Forward distance in drawing units. | `10` |
| `orientation: north` | Initial direction: east, north, west or south. | `east` |
| `draw: F,G` | Symbols that move and draw. | `F,G` |
| `move: M` | Symbols that move without drawing. | `M` |
| `rule: F => F+F--F+F` | Replacement applied in parallel at each iteration; repeat for multiple symbols. | None |
| `seed: 42` | Reproducible seed for weighted rules supported by the engine. | `0` |

`+` and `-` turn the turtle, while `[` saves its position and direction and `]` restores them to create branches. `#` starts a comment. Unknown directives and invalid definitions produce a visible warning. The engine also supports its parametric and weighted rule syntax; no JavaScript script execution is needed.

To keep interactive rendering bounded, the component accepts at most 20,000 source characters, 256 characters per rule replacement, and 12 iterations. The shared engine additionally rejects expansions exceeding 200,000 characters. Complex combinations may reach this limit before iteration 12. Provide a descriptive `label` and nearby explanatory text for meaningful fractals.

### Programming

#### Programming notes

Use `step()`, `play()`, `pause()` and `reset()` to control progression. `exportSvg()` returns the current SVG, or an empty string before rendering or after an error. Listen for `tp-lsystem-rendered` to read `detail.iteration` and `detail.iterations`. Source requests and timers are cancelled when the component disconnects; reconnection restores the author definition.

#### From a programming language

Each program displays the **Basic usage** example for `tp-lsystem`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/lsystem/lsystem.js"></script>
  ```

import
: ```js
  import "/path/to/components/lsystem/lsystem.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/lsystem/lsystem.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/lsystem/examples/examples.html" }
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
@tp-dependency tp-button
@summary Button component that supports native button and link rendering.
-->
<!--
@tp-dependency tp-button-group
@summary Button group component for organizing multiple buttons.
-->
<!--
@tp-dependency tp-callout
@summary Callout component for highlighted contextual content.
-->
<!--
@tp-dependency tp-save-image
@summary Downloads an anchored image as SVG, PNG or WebP.
-->

- [`<tp-base>`](#/components/base/index.md) : Shared base class for tp-* components.
- [`<tp-button>`](#/components/button/index.md) : Button component that supports native button and link rendering.
- [`<tp-button-group>`](#/components/button-group/index.md) : Button group component for organizing multiple buttons.
- [`<tp-callout>`](#/components/callout/index.md) : Callout component for highlighted contextual content.
- [`<tp-save-image>`](#/components/save-image/index.md) : Downloads an anchored image as SVG, PNG or WebP.

### External

<!--
@credit tp-utilities https://www.npmjs.com/package/@tp/tp-utilities
@summary Shared parsers, games and rendering utilities.
-->

- [tp-utilities](https://www.npmjs.com/package/@tp/tp-utilities) : Shared parsers, games and rendering utilities.
<!-- tp-docgen:dependencies:end -->
