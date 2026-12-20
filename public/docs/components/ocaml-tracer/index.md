<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="ocaml-tracer" library="components" size="1.25em"></tp-icon> OCaml tracer

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-ocaml-tracer>` element records and replays OCaml execution with variables, call frames and object references.

<!-- tp-docgen:introduction:start -->
<tp-ocaml-tracer src="/docs/components/ocaml-tracer/examples/recursion.ml"></tp-ocaml-tracer>
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-ocaml-tracer" src="/docs/components/ocaml-tracer/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::::: tp-tabs
no content
: ```html
  <tp-ocaml-tracer></tp-ocaml-tracer>
  ```

value attribute
: ```html
  <tp-ocaml-tracer value="let x = 42;;"></tp-ocaml-tracer>
  ```

  Loading source initializes the editor without executing the program.

internal HTML
: Use an internal script for inline source. The next tab shows the accepted script type.

internal script
: ```html
  <tp-ocaml-tracer>
    <script type="tp/ocaml">
      let x = 42;;
    </script>
  </tp-ocaml-tracer>
  ```

  The component also accepts `tp/ocaml-tracer` and `tp/tp-ocaml-tracer`.

external file
: ```html
  <tp-ocaml-tracer src="/docs/components/ocaml-tracer/examples/caught.ml"></tp-ocaml-tracer>
  ```

  Set `trace` to load a saved JSON recording in place of the source program. Replaying the recording does not start the OCaml runtime.

Javascript API
: ```js
  import "/components/ocaml-tracer/ocaml-tracer.js";

  const component = document.createElement("tp-ocaml-tracer");
  component.setAttribute("src", "/docs/components/ocaml-tracer/examples/recursion.ml");
  document.body.append(component);
  ```
:::::

The shared reader uses the first available source in this order: **`src` → `value` → internal script → direct or predefined content**.

### Initial configuration

- To override the displayed source filename, set `filename` to a name such as `example.txt`.
- To supply the initial query, set `query` to the query text.
- To load an OCaml program, set `src` to its URL.
- To replay a saved recording, set `trace` to the URL of its JSON trace.
- To supply OCaml source inline, set `value` to its text.
- To use a specific API manifest for component help, set `data-tp-help-src` to the manifest URL.
- To resolve relative help links against a source document, set `data-tp-markdown-source` to the document URL.
- To control the text direction, set `dir` to `ltr`, `rtl` or `auto`.
- To identify the language of the component content, set `lang` to a language tag such as `fr`.

### Keyboard shortcuts

This component has no dedicated keyboard shortcuts.

### Authoring

#### Recording and navigation

Record execution runs the program in an isolated Worker using the real OCaml compiler and Js_of_ocaml runtime. Next and Previous move between visible states; the Source panel highlights the original subexpression. Consecutive unchanged source/state snapshots are grouped. Global bindings, local variables, call frames, output and shared objects use the common tracer visualizer.

Save trace saves the complete JSON recording; Load trace and `trace` replay it without executing OCaml. Edit source opens the initially hidden editor. Stop recording terminates the Worker.

#### Supported code and limits

The initial recorder supports synchronous expressions, let bindings, recursive functions, anonymous functions, conditionals, loops, pattern matching, lists, tuples, arrays, references and exceptions. Arrays and references retain their identity through mutations. Record and variant values are displayed as generic tagged blocks; their original field or constructor names are not yet reconstructed. Values with unresolved polymorphic types use their runtime representation.

Modules, classes, local modules, local exceptions, effect handlers, extensions and toplevel directives are rejected explicitly. DOM access and asynchronous callbacks are outside this isolated recording environment. Instrumentation adds observation calls, so it does not preserve tail-call optimization or provide performance measurements. Source is limited to 20,000 characters and recording to 1,000 internal events before grouping, with the common Worker timeout.

#### Semantic navigation

**Step over** skips the internal steps of an invocation. On a Call step, it advances past that call; before a call, it stays in the current invocation until the called function returns. **Step out** advances until the current invocation returns to its caller. Recursive calls are identified separately, even when their names are identical. Retained closure environments are not active calls. A jump stops at an exception or recording-limit notification rather than silently hiding it.

**Start at query** jumps to the first step of the explicitly supplied `query`. It does not rerun the program. The source initialization remains available through First and Previous. Interpreters provide the current source and query automatically when opening their trace drawer. A standalone tracer can also use `query` with its `src`, `value` or embedded script.

These commands only change the displayed position: they do not delete or filter snapshots, returned values or output. Previous can revisit a skipped step; Save trace retains the same complete recording. Ordinary Next retains its existing grouping of consecutive states without visible changes. Calls and returns remain distinct navigation boundaries.

Saved recordings with a query contain `source`, `query` and their combined `code`. Older recordings without this metadata keep normal navigation; Start at query is disabled because the boundary cannot be reliably guessed. Step out is disabled outside an identifiable call frame. Scheme tail calls are followed through their continuation; they do not create an artificial return to the caller.

The corresponding public methods are `stepOver()`, `stepOut()` and `startQuery()`. They perform the same actions as the buttons and leave the recording unchanged.

#### Expression values

After an observed expression finishes, Source highlights its original text and shows its **Expression value** below. Temporary objects remain inspectable through the same reference links as variables. Values are recorded once from the real evaluation: operands, calls and side effects are not repeated, and short-circuit branches stay unevaluated.

Previous revisits intermediate values. Save trace and Load trace retain them without running the program; older recordings without expression values remain readable but cannot reconstruct them. Additional snapshots count toward the existing 1,000-event limit.

The recorder uses the typed result supplied by the OCaml evaluator. Follow the engine order shown in the trace, rather than assuming left-to-right evaluation: in the constant-expression example the arithmetic results are 3, 9, 8, 8, 16, 48 and 57.

### Programming

#### JavaScript API

`refresh()` reloads the declared source or trace. `record()` starts recording; `stop()` terminates it. `goTo(index)` selects a zero-based step, `toggleSource()` shows or hides the editor, `getCode()` returns the recording as a JSON string and `saveAs()` saves it. Wait for recording to finish before reading the complete JSON.

#### From a programming language

Each program displays the **Basic usage** example for `tp-ocaml-tracer`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/ocaml-tracer/ocaml-tracer.js"></script>
  ```

import
: ```js
  import "/path/to/components/ocaml-tracer/ocaml-tracer.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/ocaml-tracer/ocaml-tracer.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/ocaml-tracer/examples/examples.html" }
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
@tp-dependency tp-code-editor
@summary CodeMirror-based code editor component.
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
- [`<tp-code-editor>`](#/components/code-editor/index.md) : CodeMirror-based code editor component.
- [`<tp-color>`](#/components/color/index.md) : Brand color preset controller scoped to the containing element.
- [`<tp-divider>`](#/components/divider/index.md) : Visual separator for menus, dropdowns, toolbars, and layouts.
- [`<tp-fullscreen>`](#/components/fullscreen/index.md) : Fullscreen controller button.
- [`<tp-icon>`](#/components/icon/index.md) : SVG icon component with inline, URL, and registry sources.
- [`<tp-icon-button>`](#/components/icon-button/index.md) : Accessible icon button component.
- [`<tp-theme>`](#/components/theme/index.md) : Parent-scoped light/dark/auto theme controller with embedded UI.
- [`<tp-toolbar>`](#/components/toolbar/index.md) : Sticky toolbar with start / center / end sections,

### External

<!--
@credit Js_of_ocaml https://ocsigen.org/js_of_ocaml/
@summary OCaml compilation and execution with observation hooks.
-->
<!--
@credit tp-utilities https://www.npmjs.com/package/@tp/tp-utilities
@summary Shared parsers, games and rendering utilities.
-->

- [Js_of_ocaml](https://ocsigen.org/js_of_ocaml/) : OCaml compilation and execution with observation hooks.
- [tp-utilities](https://www.npmjs.com/package/@tp/tp-utilities) : Shared parsers, games and rendering utilities.
<!-- tp-docgen:dependencies:end -->
