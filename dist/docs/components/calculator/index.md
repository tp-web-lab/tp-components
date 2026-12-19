<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="calculator" library="components" size="1.25em"></tp-icon> Calculator

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-calculator>` element provides a scientific calculator with an editable expression and degree/radian modes.

<!-- tp-docgen:introduction:start -->
<tp-calculator></tp-calculator>
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-calculator" src="/docs/components/calculator/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::::: tp-tabs
no content
: ```html
  <tp-calculator></tp-calculator>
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
  import "/components/calculator/calculator.js";

  const component = document.createElement("tp-calculator");
  document.body.append(component);
  component.insert("42");
  ```
:::::

### Initial configuration

- To choose the layout direction, set `orientation` to `horizontal` or `vertical`.
- To use a specific API manifest for component help, set `data-tp-help-src` to the manifest URL.
- To resolve relative help links against a source document, set `data-tp-markdown-source` to the document URL.
- To control the text direction, set `dir` to `ltr`, `rtl` or `auto`.
- To identify the language of the component content, set `lang` to a language tag such as `fr`.

### Keyboard shortcuts

<kbd>Mod</kbd> means <kbd>Ctrl</kbd> on Windows and Linux, or <kbd>Cmd</kbd> on macOS.

- To evaluate the expression, press <kbd>Enter</kbd>/<kbd>=</kbd> in the expression.
- To clear the expression and message, press <kbd>Escape</kbd> in the expression.

### Authoring

Use the icon button at the top right to switch orientation without clearing the calculation or changing Deg/Rad. The button updates the `orientation` attribute, and its icon and accessible label indicate the next orientation.

The calculator starts in degree mode. Use Deg/Rad to switch the input angle unit for sin, cos and tan and the result unit for asin, acos and atan. For example, asin(0.5) gives 30 in degree mode or approximately 0.523599 in radian mode. Hyperbolic and inverse hyperbolic functions are independent of Deg/Rad. Horizontal orientation places scientific and numeric keys side by side when space permits; vertical orientation stacks them. Narrow horizontal panels also stack automatically.

Press **Inv**, then **sin**, **cos**, **tan**, **sinh**, **cosh** or **tanh** to apply the corresponding inverse function. Inv is highlighted while armed and resets after that function; press Inv again or AC to cancel. Inverse function names remain available when typing expressions directly and through `applyFunction()`.

#### Expressions and functions

Use parentheses and explicit multiplication (`2*pi`, not `2pi`). Powers are right-associative: `2^3^2` means `2^(3^2)`. Unary minus follows powers: `-2^2` is `-4`. Decimal numbers use a dot; the comma separates function arguments. Scientific notation such as `1e-3` is accepted.

| Key or expression | Meaning |
| --- | --- |
| `+`, `-`, `*`, `/`, `(`, `)`, `=` | Arithmetic, grouping and evaluation. |
| `%` | Divide by 100: `200*15%` is 30; `200+15%` is 200.15. |
| x², xⁿ | Square or raise to a chosen power. |
| eˣ, 10ⁿ, 1/x | Exponential, power of ten and reciprocal. |
| √x, `sqrt(x)` | Square root. |
| ʸ√x, `sqrt(x,y)` | The y-th root of x. For example, `sqrt(27,3)` is 3. |
| ceil, floor, round | Round toward positive infinity, toward negative infinity, or to the nearest integer. round breaks ties toward positive infinity: round(-1.5) = -1. |
| ln, log | Natural and base-ten logarithms. |
| n!, `fact(n)` | Factorial of an integer from 0 to 170. |
| sin, cos, tan | Trigonometric functions in the selected angle unit. |
| asin, acos, atan | Inverse trigonometric functions returning angles in the selected unit. asin and acos require an argument between -1 and 1. |
| sinh, cosh, tanh | Hyperbolic functions. |
| asinh, acosh, atanh | Inverse hyperbolic functions, independent of Deg/Rad. acosh requires x ≥ 1; atanh requires -1 < x < 1. |
| e, π | Euler's number and pi. |
| Rand, `rand()` | A random number greater than or equal to 0 and less than 1. |

A function key wraps the selected text, or the whole expression when no text is selected. With an empty field it inserts a function with the caret inside its parentheses. For ʸ√x, enter x first, press the key, then enter the root degree. After a result, an operator continues the calculation; a digit or constant begins a new expression. AC clears the expression and messages without changing Deg/Rad.

Results use JavaScript floating-point arithmetic. Undefined real results, division by zero and overflow produce a message while preserving the expression for correction.

### Programming

#### From a programming language

Each program displays the **Basic usage** example for `tp-calculator`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/calculator/calculator.js"></script>
  ```

import
: ```js
  import "/path/to/components/calculator/calculator.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/calculator/calculator.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/calculator/examples/examples.html" }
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
@tp-dependency tp-icon-button
@summary Accessible icon button component.
-->
<!--
@tp-dependency tp-textfield
@summary Single-line and automatically growing multiline text field.
-->

- [`<tp-base>`](#/components/base/index.md) : Shared base class for tp-* components.
- [`<tp-button>`](#/components/button/index.md) : Button component that supports native button and link rendering.
- [`<tp-icon-button>`](#/components/icon-button/index.md) : Accessible icon button component.
- [`<tp-textfield>`](#/components/textfield/index.md) : Single-line and automatically growing multiline text field.

### External

<!--
@summary No external dependency.
-->
No external dependency
<!-- tp-docgen:dependencies:end -->
