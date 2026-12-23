<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="typescript-tracer" library="components" size="1.25em"></tp-icon> TypeScript tracer

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-typescript-tracer>` element records and replays TypeScript execution with variables, call frames and object references.

<!-- tp-docgen:introduction:start -->
<tp-typescript-tracer src="/docs/components/typescript-tracer/examples/nested-arrays.ts"></tp-typescript-tracer>
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-typescript-tracer" src="/docs/components/typescript-tracer/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::::: tp-tabs
no content
: ```html
  <tp-typescript-tracer></tp-typescript-tracer>
  ```

value attribute
: ```html
  <tp-typescript-tracer value="console.log(42);"></tp-typescript-tracer>
  ```

  Loading source initializes the editor without executing the program.

internal HTML
: Use an internal script for inline source. The next tab shows the accepted script type.

internal script
: ```html
  <tp-typescript-tracer>
    <script type="tp/typescript">
      console.log(42);
    </script>
  </tp-typescript-tracer>
  ```

  Common indentation is removed from the inline source.

  The component also accepts `tp/typescript-tracer` and `tp/tp-typescript-tracer`.

external file
: ```html
  <tp-typescript-tracer src="/docs/components/typescript-tracer/examples/caught-exception.ts"></tp-typescript-tracer>
  ```

  Set `trace` to load a saved JSON recording in place of the source program.

Javascript API
: ```js
  import "/components/typescript-tracer/typescript-tracer.js";

  const component = document.createElement("tp-typescript-tracer");
  component.setAttribute("src", "/docs/components/typescript-tracer/examples/nested-arrays.ts");
  document.body.append(component);
  ```
:::::

The shared reader uses the first available source in this order: **`src` → `value` → internal script → direct or predefined content**.

### Initial configuration

- To override the displayed source filename, set `filename` to a name such as `example.txt`.
- To supply the initial query, set `query` to the query text.
- To load a TypeScript program, set `src` to its URL.
- To replay a saved recording, set `trace` to the URL of its JSON trace.
- To supply TypeScript source inline, set `value` to its text.
- To use a specific API manifest for component help, set `data-tp-help-src` to the manifest URL.
- To resolve relative help links against a source document, set `data-tp-markdown-source` to the document URL.
- To control the text direction, set `dir` to `ltr`, `rtl` or `auto`.
- To identify the language of the component content, set `lang` to a language tag such as `fr`.

### Keyboard shortcuts

This component has no dedicated keyboard shortcuts.

### Authoring

#### Expression-level stepping

The Source panel highlights the evaluated subexpression, including expressions sharing a line. Next and Previous skip consecutive snapshots when the highlighted source, variables, call stack, objects and output are unchanged. Calls, mutations, results and errors remain visible; errors and the execution limit are never merged away.

Expression values are recorded without evaluating them twice. Short-circuit branches that do not execute are not highlighted. Statement events precede execution; expression events follow evaluation. Calls, returns and exceptions retain their own snapshots. Internal operand stacks are not displayed. Positions refer to the original TypeScript source before type erasure.

Saved traces retain these positions and grouped-step counts. Loading a trace applies the same grouping without running the program again. Older recordings without expression positions keep line highlighting. The recording limit counts internal events, before grouping.

#### Recording and navigation

Record execution runs the current editor source in a fresh Worker. Statement and expression events follow the evaluation order; function calls, returns and exceptions have separate events. Source and Output share the first column. Variables and Call stack are stacked in the second column; Objects occupy the third.

Variables in the temporal dead zone are hidden: `shared` appears only after its declaration executes, followed by `rows`. A variable initialized to `undefined` remains visible. Function declarations and `var` bindings are initialized when their scope is entered, following TypeScript semantics. The same rule applies to local and captured variables, and navigation back to an earlier step hides variables that were not initialized yet.

Each array or object has a stable identifier during a recording. Shared references point to the same object, including cycles. Arrays use vertical arrow departures and reserve space below their box; attributes and variables use horizontal departures. Hover a dot to highlight its arrow. Rows use alternating soft brand backgrounds, and errors use the danger color.

Edit source opens the initially hidden editor. The toolbar shows the source filename; `filename` overrides it. First, Previous, Next and Last browse snapshots without executing the program again. Stop recording terminates the Worker.

#### Functions, classes and closures

Calls show parameters, local variables, `this` when applicable and return values. Class instances show their own enumerable attributes. Two variables referencing one instance point to one object box. Property getters are not evaluated merely to draw a snapshot.

The **Class and shared instance** example uses `Counter`, a constructor and an instance method. The **Inheritance and super** example adds `StepCounter extends Counter`, calls `super(value)` and overrides `increment()` while calling `super.increment()`. Class boxes list their base class; a derived constructor shows `this` only after `super()` completes.

Functions retain their lexical environment. The Independent closures example shows two separate captured `count` variables after `makeCounter` has returned. Captured environments remain visible while a reachable function refers to them.

A single base class is displayed as `super: Counter`; click the class name to scroll to its object box. Hovering or focusing the link highlights that box. Multiple Python bases are listed under `Bases`. If a saved trace omits the base class, or contains several classes with the same name, its name remains plain text rather than linking to an uncertain target.

#### Exceptions

An exception event displays its type and message in the danger color. A `catch` handler can continue execution, including a `finally` block. An uncaught exception ends the recording; its earlier steps remain available for inspection.

#### Saving and reloading

Save trace opens the common Save as interface and saves the entire recording, including its original source. Load trace or the `trace` attribute replays JSON without creating an execution Worker. Unexecuted editor changes do not replace the recorded source.

The JSON contains `version: 1`, `language: "typescript"`, `code` and `trace`. Python and JavaScript recordings belong in their respective tracers; incompatible or invalid files leave the current recording available. [Download the sample recording](examples/nested-arrays.trace.json).

#### Supported scope and limits

The recorder instruments the original TypeScript syntax tree, then erases types with the TypeScript compiler and executes JavaScript in a Worker. Event line numbers refer to the original TypeScript, not generated JavaScript. Type-only declarations do not create runtime variables or steps. Transpilation reports syntax errors; it does not perform static type checking. Scripts run in strict mode. It supports type annotations, interfaces, type aliases, generics, type assertions, `satisfies`, non-null assertions, access modifiers and constructor parameter properties, as well as declarations, ordinary functions and arrow functions, branches, loops, recursion, plain objects, arrays, public classes, closures and exceptions. Built-in operations execute normally, but their internal implementation is not stepped through. Console messages appear in Output.

Enums, namespaces, decorators, TSX, DOM access, modules, asynchronous functions, promises, timers, generators, dynamic code evaluation, private fields, static initialization blocks and labeled statements are outside this initial implementation. Unsupported constructs produce an explicit error. This is a teaching tool for synchronous scripts, not a general browser debugger.

Object inspection shows own enumerable properties; accessors are marked without being invoked. Specialized objects such as Map, Set, Date and typed arrays do not yet have dedicated memory diagrams. Function source text and native call internals are not traced.

Limits are 20,000 source characters, 1,000 events plus a final limit notification, 300 objects per snapshot and 200 entries per object or array. Oversized collections are truncated in the diagram. Execution times out after 10 seconds; loading source or JSON after 30 seconds. Imported JSON is limited to 10 MB. Recordings can be saved and replayed without loading the TypeScript recorder.

#### Semantic navigation

**Step over** skips the internal steps of an invocation. On a Call step, it advances past that call; before a call, it stays in the current invocation until the called function returns. **Step out** advances until the current invocation returns to its caller. Recursive calls are identified separately, even when their names are identical. Retained closure environments are not active calls. A jump stops at an exception or recording-limit notification rather than silently hiding it.

**Start at query** jumps to the first step of the explicitly supplied `query`. It does not rerun the program. The source initialization remains available through First and Previous. Interpreters provide the current source and query automatically when opening their trace drawer. A standalone tracer can also use `query` with its `src`, `value` or embedded script.

These commands only change the displayed position: they do not delete or filter snapshots, returned values or output. Previous can revisit a skipped step; Save trace retains the same complete recording. Ordinary Next retains its existing grouping of consecutive states without visible changes. Calls and returns remain distinct navigation boundaries.

Saved recordings with a query contain `source`, `query` and their combined `code`. Older recordings without this metadata keep normal navigation; Start at query is disabled because the boundary cannot be reliably guessed. Step out is disabled outside an identifiable call frame. Scheme tail calls are followed through their continuation; they do not create an artificial return to the caller.

The corresponding public methods are `stepOver()`, `stepOut()` and `startQuery()`. They perform the same actions as the buttons and leave the recording unchanged.

#### Expression values

After an observed expression finishes, Source highlights its original text and shows its **Expression value** below. Temporary objects remain inspectable through the same reference links as variables. Values are recorded once from the real evaluation: operands, calls and side effects are not repeated, and short-circuit branches stay unevaluated.

Previous revisits intermediate values. Save trace and Load trace retain them without running the program; older recordings without expression values remain readable but cannot reconstruct them. Additional snapshots count toward the existing 1,000-event limit.

Arithmetic, comparisons, logical and conditional expressions, updates and synchronous calls expose their results. Optional-chain results do not have a separate expression-value step. Type-only syntax is not executed.

### Programming

#### JavaScript API

`refresh()` reloads source or trace. `record()` records the current editor contents; `stop()` terminates recording. `toggleSource()` shows or hides the editor. `goTo(index)` selects a zero-based step. `getCode()` returns the complete recording as a JSON string, and `saveAs()` saves it. Wait for recording to finish before retrieving its complete JSON.

#### From a programming language

Each program displays the **Basic usage** example for `tp-typescript-tracer`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/typescript-tracer/typescript-tracer.js"></script>
  ```

import
: ```js
  import "/path/to/components/typescript-tracer/typescript-tracer.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/typescript-tracer/typescript-tracer.js";
  ```
:::

<!-- -->
## Examples

### Interactive examples

::: tp-markup-converter { lite src="/docs/components/typescript-tracer/examples/examples.html" }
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
@credit tp-utilities https://www.npmjs.com/package/@tp/tp-utilities
@summary Shared parsers, games and rendering utilities.
-->
<!--
@credit TypeScript https://www.typescriptlang.org/
@summary TypeScript parsing and transpilation for synchronous execution tracing.
-->

- [tp-utilities](https://www.npmjs.com/package/@tp/tp-utilities) : Shared parsers, games and rendering utilities.
- [TypeScript](https://www.typescriptlang.org/) : TypeScript parsing and transpilation for synchronous execution tracing.
<!-- tp-docgen:dependencies:end -->
