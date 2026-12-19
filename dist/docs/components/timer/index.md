<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="timer" library="components" size="1.25em"></tp-icon> Timer

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-timer>` element counts down a duration and signals when it expires.

<!-- tp-docgen:introduction:start -->
<tp-timer></tp-timer>
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-timer" src="/docs/components/timer/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::::: tp-tabs
no content
: ```html
  <tp-timer></tp-timer>
  ```

value attribute
: This component does not use a `value` attribute for initial content.

internal HTML
: This component does not use child HTML for its initial content.

internal script
: This component does not read its initial content from an internal script.

external file
: This component does not load its initial content from an external file.

Javascript API
: ```js
  import "/components/timer/timer.js";

  const component = document.createElement("tp-timer");
  component.setAttribute("duration", "60");
  document.body.append(component);
  ```
:::::

### Initial configuration

- To set the countdown length, set `duration` to the duration in seconds.
- To wait for an explicit call to `start()` before starting, add the boolean `manual` attribute.
- To hide duration editing and buttons, add the boolean `no-controls` attribute.
- To disable sound playback, add the boolean `silent` attribute.
- To resize the display and its icons, set `size` to a CSS font size such as `1.5rem`.
- To use a specific API manifest for component help, set `data-tp-help-src` to the manifest URL.
- To resolve relative help links against a source document, set `data-tp-markdown-source` to the document URL.
- To control the text direction, set `dir` to `ltr`, `rtl` or `auto`.
- To identify the language of the component content, set `lang` to a language tag such as `fr`.

### Keyboard shortcuts

This component has no dedicated keyboard shortcuts.

### Authoring

By default, the countdown starts when connected. Add `manual` to wait for the Start timer button or the public `start()` method. `reset()` stops the countdown and restores the configured duration.

Add `no-controls` to hide the duration input and buttons and display `hh:mm:ss`; this display has no direct mouse or keyboard interaction. Combine `manual no-controls silent` when another component controls the countdown, as in timed questions. The `tp-timer-elapsed` event fires when the countdown reaches zero.

Use `<tp-timer>` as shown below.

```html
<tp-timer></tp-timer>
```

#### Configuration

The timer starts with the theme’s green `success` background. As time elapses, the red `danger` color fills it from left to right while the green portion shrinks. At zero, the background is fully red. Stop or reset restores green; the numerical countdown remains visible throughout. This also applies to timers embedded in questions and exercises.

### Programming

#### From a programming language

Each program displays the **Basic usage** example for `tp-timer`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/timer/timer.js"></script>
  ```

import
: ```js
  import "/path/to/components/timer/timer.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/timer/timer.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/timer/examples/examples.html" }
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
@tp-dependency tp-icon
@summary SVG icon component with inline, URL, and registry sources.
-->
<!--
@tp-dependency tp-icon-button
@summary Accessible icon button component.
-->

- [`<tp-base>`](#/components/base/index.md) : Shared base class for tp-* components.
- [`<tp-icon>`](#/components/icon/index.md) : SVG icon component with inline, URL, and registry sources.
- [`<tp-icon-button>`](#/components/icon-button/index.md) : Accessible icon button component.

### External

<!--
@summary No external dependency.
-->
No external dependency
<!-- tp-docgen:dependencies:end -->
