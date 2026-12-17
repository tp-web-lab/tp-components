<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="turtle" library="components" size="1.25em"></tp-icon> Turtle

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-turtle>` element provides a turtle DSL rendering component.

<!-- tp-docgen:introduction:start -->
``` raw html
<tp-turtle width="420" height="220" label="A square">
    <script type="tp/turtle">
      turtle x=0 y=0 heading=0 speed=6
      forward 80
      right 90
      forward 80
      right 90
      forward 80
      right 90
      forward 80
    </script>
  </tp-turtle>
```
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-turtle" src="/docs/components/turtle/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::: tp-tabs
no content
: ```html
  <tp-turtle></tp-turtle>
  ```

value attribute
: This component does not use a `value` attribute for initial content.

internal HTML
: Use an internal script for inline source. The next tab shows the accepted script type.

internal script
: ```html
  <tp-turtle width="420" height="220" label="A square">
    <script type="tp/turtle">
      turtle x=0 y=0 heading=0 speed=6
      forward 80
      right 90
      forward 80
    </script>
  </tp-turtle>
  ```

  The component also accepts `tp/turtle` and `tp/tp-turtle`.

external file
: ```html
  <tp-turtle src="./drawing.turtle"></tp-turtle>
  ```

Javascript API
: ```js
  import "/components/turtle/turtle.js";

  const component = document.createElement("tp-turtle");
  component.setAttribute("width", "420");
  component.setAttribute("height", "220");
  component.setAttribute("label", "A square");
  const script = document.createElement("script");
  script.setAttribute("type", "tp/turtle");
  script.textContent = "turtle x=0 y=0 heading=0 speed=6\nforward 80\nright 90\nforward 80\nright 90\nforward 80\nright 90\nforward 80";
  component.append(script);
  document.body.append(component);
  ```
:::

The shared reader uses the first available source in this order: **`src` → `value` → internal script → direct or predefined content**.

### Initial configuration

- To change the drawing background, set `background` to a CSS color.
- To name the downloaded image, set `download-name` to the preferred filename.
- To set the drawing’s coordinate height, set `height` to a positive number.
- To caption the drawing, set `label` to the caption text.
- To label the replay button, set `replay-label` to the button label.
- To label the image export menu, set `save-label` to the button label.
- To load a Turtle program, set `src` to its URL.
- To set the drawing’s coordinate width, set `width` to a positive number.
- To use a specific API manifest for component help, set `data-tp-help-src` to the manifest URL.
- To resolve relative help links against a source document, set `data-tp-markdown-source` to the document URL.
- To control the text direction, set `dir` to `ltr`, `rtl` or `auto`.
- To identify the language of the component content, set `lang` to a language tag such as `fr`.

### Keyboard shortcuts

This component has no dedicated keyboard shortcuts.

### Authoring

Use **Replay** on the left to restart the drawing. **Save image** on the right exports the complete drawing as SVG, PNG or WebP.

#### Turtle language and grammar

A turtle has a position and a heading. It starts at `(0, 0)` facing along the positive x-axis. Each instruction acts on the current turtle. For example, the introductory square can be written as a loop. Each iteration draws one side and turns through a quarter turn.

```text
repeat(4) {
  forward 80
  right 90
}
```

##### Drawing commands

| Instruction | Effect |
| --- | --- |
| `grid` | Add a square grid to the scene. Set its background and line colors with `grid background=white color=silver`. |
| `forward distance` | Draw a segment along the current heading. A negative distance draws backwards. |
| `move distance` | Travel along the current heading with the pen lifted for this movement. |
| `left angle` / `right angle` | Add to / subtract from the heading, in degrees. In the SVG, positive x points right and positive y points down. |
| `goto(x, y)` / `goto(x, y, draw)` | Move to absolute coordinates and keep the heading. Drawing defaults to `true`. Use `goto(0, 0, false)` to return to the origin with the pen lifted. |
| `push` / `pop` | Save / restore the current turtle’s position and heading. Use a pair to draw a branch and resume where it started. |
| `turtle` | Create and select a turtle. Supply optional settings, for example `turtle name=pen x=10 color=navy`. |
| `use name` | Select a previously named turtle and resume from its own position and heading. Turtle names are case-sensitive. |
| `style` / `set` | Change the current turtle’s settings, for example `style color=teal strokeWidth=3`. |

Separate settings with spaces and write each as a single `key=value` token. A declaration also accepts braces on the same line, for example `turtle { name=pen heading=90 }`.

| Settings | Accepted by | Meaning |
| --- | --- | --- |
| `name`, `x`, `y`, `heading` | `turtle` | Optional name, starting coordinates and initial angle in degrees. |
| `color`, `strokeWidth` | `turtle`, `style`, `set` | Stroke color and line width. Use a color name or a compact CSS function such as `rgb(20,90,160)`. The DSL treats `#` as a comment, including in a hex color. |
| `shape`, `shapeSize` | `turtle`, `style`, `set` | Head shape and size. Shapes are `triangle`, `square`, `circle`, `arrow`, `turtle`, `rabbit` and `none`. |
| `z-index` | `turtle`, `style`, `set` | Paint order of the whole turtle, including its existing strokes and head. Defaults to `0`. |
| `speed` | `turtle`, `style`, `set` | Replay speed from 1 (slowest) to 10 (fastest). The default is 6. |
| `duration`, `begin` | `turtle`, `style`, `set` | Base duration and start offset in milliseconds for the underlying animated SVG renderer. The component’s Replay button uses `speed` for timing. |

##### Grid and drawing order

The optional grid covers the viewport at a fixed `z-index` of `-1`, with lines every 24 SVG units. Its default background is transparent and its default line color is `lightgray`. A second `grid` declaration replaces the first. The component’s `background` attribute supplies the backdrop beneath all layers.

Higher layers appear in front of lower ones. A turtle at `-2` draws beneath the grid. At `-1` it draws over the grid lines. Turtles on the same layer paint their strokes in program order. In **Olympic flag**, the white turtle uses layer `0` and the ring turtles use layer `1`, so the fabric can be painted while the rings are being drawn.

##### Syntax and control flow

Write one instruction per line. Blank lines and indentation are ignored. A `#` starts a comment that runs to the end of the line. Command names and setting keys are case-insensitive. Numeric arguments accept decimal numbers, parentheses, unary signs and the four arithmetic operators with their usual precedence.

In the grammar below, quoted tokens are literal, brackets mark optional parts, braces mark repetition, and `NL` means a line break.

```ebnf
program     = { (statement | definition) NL } ;
statement   = command | loop | call | conditional ;
command     = ("forward" | "move" | "left" | "right") expr
            | "goto" "(" expr "," expr [ "," boolean ] ")"
            | "push" | "pop" | "use" name
            | "turtle" (settings | "{" settings "}")
            | ("grid" | "style" | "set") settings ;
settings    = { key "=" value } ;
loop        = "repeat" "(" expr "," command ")"
            | "repeat" "(" expr ")" "{" NL { statement NL } "}" ;
definition  = "define" id "(" [ id { "," id } ] ")" "{" NL { statement NL } "}" ;
call        = "call" id "(" [ argument { "," argument } ] ")" ;
conditional = "if" "(" expr "," branch "," branch ")" ;
expr        = term { ("+" | "-") term } ;
term        = factor { ("*" | "/") factor } ;
factor      = number | ("+" | "-") factor | "(" expr ")" ;
boolean     = "true" | "yes" | "1" | "false" | "no" | "0" ;
```

A repeat count must evaluate to a non-negative integer. Use `repeat(3, forward 10)` for one drawing command. For several instructions or nested loops, put the opening brace on the header line and the closing brace on its own line.

A macro identifier (`id`) starts with a letter or underscore and may contain digits after the first character. A call substitutes its comma-separated arguments for the corresponding parameters in the body. In `if(test, then, else)`, zero selects the last branch and any other number selects the first. Each branch is one instruction or macro call and may be enclosed in quotes. Calls and conditionals expand before repeats.

This macro draws a regular polygon. Calling it with three sides produces a triangle. The second call draws a square from a new starting point.

```text
define polygon(sides, length) {
  repeat(sides) {
    forward length
    right 360/sides
  }
}

turtle name=pen color=navy
call polygon(3, 60)
goto(100, 0, false)
style color=teal
call polygon(4, 40)
```

##### Recursion

A macro can call itself directly or through another macro. Use an integer counter and an `if` branch that ends the chain. In **Recursive square spiral**, the last call draws the eighth side, then chooses `move 0` instead of calling itself again. In **Recursive tree**, depth zero draws one final segment. At greater depths, `fork` calls `tree` twice at the next smaller depth. Each `push` / `pop` pair brings the turtle back to the fork.

### Programming

#### From a programming language

Each program displays the **Basic usage** example for `tp-turtle`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/turtle/turtle.js"></script>
  ```

import
: ```js
  import "/path/to/components/turtle/turtle.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/turtle/turtle.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/turtle/examples/examples.html" }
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
@tp-dependency tp-save-image
@summary Downloads an anchored image as SVG, PNG or WebP.
-->
<!--
@tp-dependency tp-toolbar
@summary Sticky toolbar with start / center / end sections,
-->

- [`<tp-base>`](#/components/base/index.md) : Shared base class for tp-* components.
- [`<tp-icon-button>`](#/components/icon-button/index.md) : Accessible icon button component.
- [`<tp-save-image>`](#/components/save-image/index.md) : Downloads an anchored image as SVG, PNG or WebP.
- [`<tp-toolbar>`](#/components/toolbar/index.md) : Sticky toolbar with start / center / end sections,

### External

<!--
@credit tp-utilities https://www.npmjs.com/package/@tp/tp-utilities
@summary Shared parsers, games and rendering utilities.
-->

- [tp-utilities](https://www.npmjs.com/package/@tp/tp-utilities) : Shared parsers, games and rendering utilities.
<!-- tp-docgen:dependencies:end -->
