<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="animation" library="components" size="1.25em"></tp-icon> Animation

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-animation>` element animates a target element and provides playback controls.

<!-- tp-docgen:introduction:start -->
<tp-animation in="shakeX" trigger="click" autoplay duration="1200ms" iterations="3">
  <tp-box>This box shakes three times on load. Click to replay.</tp-box>
</tp-animation>
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-animation" src="/docs/components/animation/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::::: tp-tabs
no content
: ```html
  <tp-animation></tp-animation>
  ```

value attribute
: This component does not use a `value` attribute for initial content.

internal HTML
: Place the content directly inside the **`<tp-animation>`** element.

  ```html
  <tp-animation in="shakeX" trigger="click" autoplay duration="1200ms" iterations="3">
    <tp-box>This box shakes three times on load. Click to replay.</tp-box>
  </tp-animation>
  ```

internal script
: This component does not read its initial content from an internal script.

external file
: This component does not load its initial content from an external file.

Javascript API
: ```js
  import "/components/animation/animation.js";
  import "/components/box/box.js";

  const component = document.createElement("tp-animation");
  component.setAttribute("in", "shakeX");
  component.setAttribute("trigger", "click");
  component.setAttribute("autoplay", "");
  component.setAttribute("duration", "1200ms");
  component.setAttribute("iterations", "3");
  const box = document.createElement("tp-box");
  box.textContent = "This box shakes three times on load. Click to replay.";
  component.append(box);
  document.body.append(component);
  ```
:::::

### Initial configuration

- To play the entrance on connection while retaining the selected interaction trigger for replay, add the boolean `autoplay` attribute.
- To delay the start of the animation, set `delay` to a CSS time such as `200ms`.
- To change the length of one animation cycle, set `duration` to a time such as `500ms`.
- To change the animation pacing, set `easing` to a CSS timing function such as `ease-in-out`.
- To keep animation styles before or after playback, set `fill` to the desired fill mode.
- To choose the entrance animation, set `in` to an Animate.css animation name.
- To repeat the animation, set `iterations` to the number of cycles or `infinite`.
- To limit automatic click, hover/focus and intersection triggers to their first playback, add the boolean `once` attribute.
- To choose the exit animation, set `out` to an Animate.css animation name.
- To pause playback, add the boolean `paused` attribute.
- To adjust the viewport margin used to trigger playback, set `root-margin` to a CSS margin such as `100px`.
- To animate a specific descendant, set `target` to its CSS selector.
- To choose when visibility triggers playback, set `threshold` to a number from 0 to 1 or a comma-separated list of thresholds.
- To choose what starts playback, set `trigger` to a trigger such as `click`.
- To use a specific API manifest for component help, set `data-tp-help-src` to the manifest URL.
- To resolve relative help links against a source document, set `data-tp-markdown-source` to the document URL.
- To control the text direction, set `dir` to `ltr`, `rtl` or `auto`.
- To identify the language of the component content, set `lang` to a language tag such as `fr`.

### Keyboard shortcuts

<kbd>Mod</kbd> means <kbd>Ctrl</kbd> on Windows and Linux, or <kbd>Cmd</kbd> on macOS.

- To start a click-triggered animation when its target is not a native control, press <kbd>Enter</kbd>/<kbd>Space</kbd>.

### Authoring

The animate.css stylesheet is loaded automatically with the component, including when importing it individually.

Add `autoplay` to start the entrance on load while retaining another trigger: `trigger="click" autoplay` starts automatically and lets readers click to replay.

Choose an animate.css name with `in` or `out`, then select a `load`, `click`, `hover`, `manual`, or `intersection` trigger.

```html
<tp-animation in="fadeIn" trigger="load" duration="800ms">
  <tp-box>Animated content</tp-box>
</tp-animation>
```

#### Choosing an animation

`tp-animation` uses [Animate.css](https://animate.style/). Visit its **interactive animation catalogue** to preview effects and choose their names. The stylesheet is included automatically with the component.

Pass the name directly, for example `in="bounceInLeft"` or `out="fadeOutRight"`, **without the `animate__` prefix**. `in` identifies the effect played by the trigger or `playIn()`; `out` is played by `playOut()` and does not run automatically after an entrance.

| Family | Example names | Effect |
| --- | --- | --- |
| Attention | `bounce`, `shakeX`, `pulse`, `heartBeat` | Rebound, shake or pulse |
| Fade | `fadeIn`, `fadeInLeft`, `fadeOutRight` | Change opacity, optionally with movement |
| Slide | `slideInLeft`, `slideOutRight` | Move in or out |
| Bounce | `bounceInDown`, `bounceOutUp` | Enter or leave with rebounds |
| Zoom | `zoomIn`, `zoomOut` | Change scale |
| Rotation | `rotateIn`, `rotateOut` | Rotate while appearing or disappearing |
| Flip | `flipInX`, `flipInY` | Rotate around a three-dimensional axis |
| Special | `jackInTheBox`, `rollIn`, `hinge` | Combined or unusual movements |

Set `duration="1200ms"` to control the duration, `delay="300ms"` for a delayed start, and `iterations="3"` to repeat an effect. `trigger="click"` and `trigger="hover"` make demonstrations easy to replay; `trigger="manual"` lets separate controls invoke `playIn()`, `playOut()` and `cancel()`. `pause()` freezes the current animation; `resume()` continues from the same playback time. Unlike `play()` or `restart()`, `resume()` does not start over. Setting `paused` and then removing it has the same pause/resume effect. Reduced-motion preferences display the final state immediately.

### Programming

#### From a programming language

Each program displays the **Basic usage** example for `tp-animation`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/animation/animation.js"></script>
  ```

import
: ```js
  import "/path/to/components/animation/animation.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/animation/animation.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/animation/examples/examples.html" }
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
