<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="scheme-tracer" library="components" size="1.25em"></tp-icon> Scheme tracer

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-scheme-tracer>` element records and replays Scheme execution with variables, call frames and object references.

<!-- tp-docgen:introduction:start -->
<tp-scheme-tracer src="/docs/components/scheme-tracer/examples/recursion.scm"></tp-scheme-tracer>
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-scheme-tracer" src="/docs/components/scheme-tracer/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::::: tp-tabs
no content
: ```html
  <tp-scheme-tracer></tp-scheme-tracer>
  ```

value attribute
: ```html
  <tp-scheme-tracer value="(+ 40 2)"></tp-scheme-tracer>
  ```

  Loading source initializes the editor without executing the program.

internal HTML
: Use an internal script for inline source. The next tab shows the accepted script type.

internal script
: ```html
  <tp-scheme-tracer>
    <script type="tp/scheme">
      (+ 40 2)
    </script>
  </tp-scheme-tracer>
  ```

  Common indentation is removed from the inline source.

  The component also accepts `tp/scheme-tracer` and `tp/tp-scheme-tracer`.

external file
: ```html
  <tp-scheme-tracer src="/docs/components/scheme-tracer/examples/closures.scm"></tp-scheme-tracer>
  ```

  Set `trace` to load a saved JSON recording in place of the source program.

Javascript API
: ```js
  import "/components/scheme-tracer/scheme-tracer.js";

  const component = document.createElement("tp-scheme-tracer");
  component.setAttribute("src", "/docs/components/scheme-tracer/examples/recursion.scm");
  document.body.append(component);
  ```
:::::

The shared reader uses the first available source in this order: **`src` → `value` → internal script → direct or predefined content**.

### Initial configuration

- To override the displayed source filename, set `filename` to a name such as `example.txt`.
- To supply the initial query, set `query` to the query text.
- To load a Scheme program, set `src` to its URL.
- To replay a saved recording, set `trace` to the URL of its JSON trace.
- To supply Scheme source inline, set `value` to its text.
- To use a specific API manifest for component help, set `data-tp-help-src` to the manifest URL.
- To resolve relative help links against a source document, set `data-tp-markdown-source` to the document URL.
- To control the text direction, set `dir` to `ltr`, `rtl` or `auto`.
- To identify the language of the component content, set `lang` to a language tag such as `fr`.

### Keyboard shortcuts

This component has no dedicated keyboard shortcuts.

### Authoring

#### Recording and navigation

Record execution runs the current editor source in a fresh Worker. The editor is initially hidden; Edit source opens it. Source and Output share the first column, Variables and Call stack the second, and Objects the third. First, Previous, Next and Last navigate recorded snapshots without executing Scheme again. Stop recording terminates the Worker.

Non-void top-level expression results appear in Output, together with explicit `display`, `write` and `newline` output, as in an interpreter. Errors retain the failing call and use the danger color. A step is captured before evaluating a source expression; several expressions may share one source line. When original source positions are available, the exact sub-expression is highlighted, including when several expressions share a line or one expression spans several lines. For `(+ (* 3 5) (- 10 6))`, the highlight distinguishes `(* 3 5)` and `(- 10 6)` before displaying `19`.

Consecutive steps with the same highlighted expression, variables, objects, call stack and output are grouped. An internal event-name change alone does not require another click. Calls, returns, mutations, output and errors remain separate whenever they change the displayed state. The compact recording is saved as JSON; grouped snapshots retain a `grouped_steps` count. Replaying an older recording also groups identical consecutive states, but retains whole-line highlighting if exact source positions were not recorded. Internally generated expressions without an original source position also fall back to line highlighting.

The budget accommodates numerical fixed-point iterations and the extra intermediate-value snapshots. Grouping changes presentation, not Scheme execution or safety limits: the recorder still counts up to 12,000 raw events before grouping and 20,000,000 internal operations. It does not skip repeated loop iterations when their state or evaluated expression changes.

#### Program and query

The optional `query` attribute separates program loading from query evaluation. With `query` present, the program is still executed and recorded, but its returned values are not echoed. Explicit `display`, `write` and `newline` output remains visible. The query's results are then displayed. An empty query loads the program without echoing its returned values. Without this attribute, each top-level result is displayed as before.

For example, `<tp-scheme-tracer value="(+ 1 2) (define x 40)" query="(+ x 2)"></tp-scheme-tracer>` displays `42`, without the setup result `3`. A trace opened from `tp-scheme` automatically uses the current program and query separately. Saved recordings preserve this distinction for replay and re-recording.

Reader primitives such as `read` may be stored in a primitive table or passed as values. Calling them remains unsupported, including calls through aliases, `apply` or callbacks. User-defined procedures named `read` are ordinary Scheme procedures. The recorder distinguishes the event-count limit from its 20,000,000 internal-operation limit; exceeding either yields an incomplete trace.

#### Procedures and environments

Ordinary recursive calls show their parameters and return values. Proper tail calls replace the current frame instead of growing the active stack; the earlier calls remain accessible in the recorded steps. Local bindings are visible in their lexical scope. A closure retains its defining environment after the creating procedure returns. Captured bindings remain live: `set!` changes the original binding rather than copying its value.

#### Pairs, vectors and mutation

Each pair has its own object box with `car` and `cdr` references. Shared tails and cycles point to the same object, including after `set-car!` and `set-cdr!`. Vectors show indexed elements; `vector-set!` preserves object identity. The empty list is shown as `()`, booleans as `#t` and `#f`, and symbols without string quotes. Exact numbers retain their Scheme representation, including fractions and large integers.

Hover a reference to highlight its arrow. Pair fields use horizontal arrow departures; vector elements use vertical departures with space below the box. Rows use alternating soft brand backgrounds.

#### Saving and reloading

Save trace opens Save as and stores every snapshot with the original Scheme source. Load trace and the `trace` attribute replay that JSON without loading the evaluator. Unexecuted editor changes do not replace the recorded source. Short recordings use version 1 with `language: "scheme"`, `code` and `trace`. Recordings exceeding 1,000 displayed steps use compact version 2 (`encoding: "tp-trace-pool-v1"`): repeated JSON values are stored once and referenced by index. This is lossless storage, not step filtering. Both versions are accepted on replay. `getCode()` and Save trace use the same format. The JSON panel still shows the complete current snapshot.

When a separate query is supplied, `setup_stdout` and `query_stdout` preserve its output boundary. Output still displays the full history; the distinction allows a book or test harness to compare the query result without mistaking initialization messages for extra results. Invalid files or recordings from another language leave the current recording available.

[Download the example recording](examples/recursion.trace.json).

#### Supported scope and limits

The tracer uses a local copy of [LIPS 1.0.0-beta.23.1](https://github.com/jcubic/lips), the version used by `tp-scheme`. Small observation hooks inspect its existing evaluator; user expressions are not rewritten. The engine and standard library load only when recording, without a connection to a third-party execution service.

The initial scope covers synchronous SICP-style programs: definitions, lambdas, lexical binding, conditions, arithmetic, recursive and higher-order procedures, lists, pairs, vectors, closures and mutation. Built-in operations and standard-library implementation details are not expanded into source steps. Tests compare the examples with LIPS evaluation without observation.

User-defined macros, continuations, multiple values, dynamic evaluation, external file loading, interactive input, DOM/JavaScript interoperability and asynchronous operations are outside this initial scope. Recognized unsupported operations produce an explicit error. This is not a full Scheme debugger or a security sandbox.

Limits are 20,000 source characters, 12,000 snapshots plus a limit notification, 300 objects per snapshot, 200 vector elements and 100,000 output characters. Collections beyond these limits are truncated in the diagram. Execution stops after 30 seconds; source or trace loading after 30 seconds. Imported JSON is limited to 10 MB.

#### Semantic navigation

**Step over** skips the internal steps of an invocation. On a Call step, it advances past that call; before a call, it stays in the current invocation until the called function returns. **Step out** advances until the current invocation returns to its caller. Recursive calls are identified separately, even when their names are identical. Retained closure environments are not active calls. A jump stops at an exception or recording-limit notification rather than silently hiding it.

**Start at query** jumps to the first step of the explicitly supplied `query`. It does not rerun the program. The source initialization remains available through First and Previous. Interpreters provide the current source and query automatically when opening their trace drawer. A standalone tracer can also use `query` with its `src`, `value` or embedded script.

These commands only change the displayed position: they do not delete or filter snapshots, returned values or output. Previous can revisit a skipped step; Save trace retains the same complete recording. Ordinary Next retains its existing grouping of consecutive states without visible changes. Calls and returns remain distinct navigation boundaries.

Saved recordings with a query contain `source`, `query` and their combined `code`. Older recordings without this metadata keep normal navigation; Start at query is disabled because the boundary cannot be reliably guessed. Step out is disabled outside an identifiable call frame. Scheme tail calls are followed through their continuation; they do not create an artificial return to the caller.

The corresponding public methods are `stepOver()`, `stepOut()` and `startQuery()`. They perform the same actions as the buttons and leave the recording unchanged.

#### Expression values

After an observed expression finishes, Source highlights its original text and shows its **Expression value** below. Temporary objects remain inspectable through the same reference links as variables. Values are recorded once from the real evaluation: operands, calls and side effects are not repeated, and short-circuit branches stay unevaluated.

Previous revisits intermediate values. Save trace and Load trace retain them without running the program; older recordings without expression values remain readable but cannot reconstruct them. Additional snapshots count toward the 12,000-event limit.

The recorder observes completed source expressions through LIPS continuations, including evaluated branches of special forms. It does not rewrite the program or evaluate quoted data. The supported synchronous Scheme subset is unchanged.

### Programming

#### JavaScript API

`refresh()` reloads the source or saved trace. `record()` records the editor contents; `stop()` terminates recording. `toggleSource()` opens or closes the editor. `goTo(index)` selects a zero-based snapshot, `getCode()` returns the complete JSON recording, and `saveAs()` saves it. Wait for recording to finish before retrieving the complete JSON.

#### From a programming language

Each program displays the **Basic usage** example for `tp-scheme-tracer`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/scheme-tracer/scheme-tracer.js"></script>
  ```

import
: ```js
  import "/path/to/components/scheme-tracer/scheme-tracer.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/scheme-tracer/scheme-tracer.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/scheme-tracer/examples/examples.html" }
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
@credit LIPS https://lips.js.org/
@summary Pinned LIPS Scheme evaluator with observation hooks, loaded only when recording.
-->
<!--
@credit tp-utilities https://www.npmjs.com/package/@tp/tp-utilities
@summary Shared parsers, games and rendering utilities.
-->

- [LIPS](https://lips.js.org/) : Pinned LIPS Scheme evaluator with observation hooks, loaded only when recording.
- [tp-utilities](https://www.npmjs.com/package/@tp/tp-utilities) : Shared parsers, games and rendering utilities.
<!-- tp-docgen:dependencies:end -->
