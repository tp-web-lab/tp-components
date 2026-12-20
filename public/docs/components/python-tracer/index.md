<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="python-tracer" library="components" size="1.25em"></tp-icon> Python tracer

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-python-tracer>` element records and replays Python execution with variables, call frames and object references.

<!-- tp-docgen:introduction:start -->
<tp-python-tracer src="/docs/components/python-tracer/examples/students.py"></tp-python-tracer>
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-python-tracer" src="/docs/components/python-tracer/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::::: tp-tabs
no content
: ```html
  <tp-python-tracer></tp-python-tracer>
  ```

value attribute
: ```html
  <tp-python-tracer value="print(42)"></tp-python-tracer>
  ```

  Loading source initializes the editor without executing the program.

internal HTML
: Use an internal script for inline source. The next tab shows the accepted script type.

internal script
: ```html
  <tp-python-tracer>
    <script type="tp/python">
      print(42)
    </script>
  </tp-python-tracer>
  ```

  Common indentation is removed while preserving the relative indentation of Python blocks.

  The component also accepts `tp/python-tracer` and `tp/tp-python-tracer`.

external file
: ```html
  <tp-python-tracer src="/docs/components/python-tracer/examples/caught-exception.py"></tp-python-tracer>
  ```

  Set `trace` to load a saved JSON recording in place of the source program. The first recorded step is displayed. The source URL is not fetched while `trace` is set. Removing it restores the source. Relative URLs resolve against the containing document.

Javascript API
: ```js
  import "/components/python-tracer/python-tracer.js";

  const component = document.createElement("tp-python-tracer");
  component.setAttribute("src", "/docs/components/python-tracer/examples/students.py");
  document.body.append(component);
  ```
:::::

The shared reader uses the first available source in this order: **`src` → `value` → internal script → direct or predefined content**.

### Initial configuration

- To override the displayed source filename, set `filename` to a name such as `example.txt`.
- To supply the initial query, set `query` to the query text.
- To load a Python program, set `src` to its URL.
- To replay a saved recording, set `trace` to the URL of its JSON trace.
- To supply Python source inline, set `value` to its text.
- To use a specific API manifest for component help, set `data-tp-help-src` to the manifest URL.
- To resolve relative help links against a source document, set `data-tp-markdown-source` to the document URL.
- To control the text direction, set `dir` to `ltr`, `rtl` or `auto`.
- To identify the language of the component content, set `lang` to a language tag such as `fr`.

### Keyboard shortcuts

This component has no dedicated keyboard shortcuts.

### Authoring

#### Expression-level stepping

The Source panel highlights the evaluated subexpression, including expressions sharing a line. Next and Previous skip consecutive snapshots when the highlighted source, variables, call stack, objects and output are unchanged. Calls, mutations, results and errors remain visible; errors and the execution limit are never merged away.

Python uses the executed instruction’s source position: the highlight identifies the operation about to execute. Compiler-folded constants may appear as a single expression. Internal operand stacks are not displayed.

Saved traces retain these positions and grouped-step counts. Loading a trace applies the same grouping without running the program again. Older recordings without expression positions keep line highlighting. The recording limit counts internal events, before grouping.

#### Toolbar and filename

The toolbar follows the interpreter layout: the native Python icon and title at the start, the loaded filename in the center, and Edit source, Load trace and Save trace before the divider and the color, theme and fullscreen controls. The editor starts hidden to avoid displaying the code twice. Edit source opens or hides it without discarding code or snapshots. Recording remains available while the editor is hidden. Record execution and Stop recording appear on the navigation row, to the left of First, Previous, Next and Last, separated by an inline vertical `tp-divider`.

The center label uses the basename of the loaded Python or JSON file (including local Load trace files), or `program.py` for inline code. Set `filename` to override this label. Changing only `filename` preserves the current editor and recording. The Python editor retains a `.py` filename when replaying a JSON file.

#### Recording and navigation

Each recording uses a fresh Pyodide Worker. The recorded source, output, global variables, call frames and heap objects are displayed together. Instruction events are captured **before** execution; call and return events have their own labels. Output accumulates up to the selected step.

Arrows connect references to objects; shared references point to the same object. Hover or focus a reference dot to highlight its connection. Source and Output share the first column; Variables and Call stack are stacked in the second column, followed by Objects in the third column. Variable and attribute rows and sequence items have alternating soft brand backgrounds. The layout follows the component width, including inside a drawer: narrower containers place Source/Output above the memory columns, then stack the memory columns on small screens. All panel headings use the same size, and the reference arrows follow the rearrangement. First, Previous, Next and Last browse existing snapshots without running Python. Stop terminates the recording Worker.

#### Classes and instances

Instances show their class name and attributes as named values. Object-valued attributes use the same reference dots and arrows as variables, including shared references and cycles. Class cards show their bases by name and their attributes, including references to methods. A custom `__str__` representation is displayed above the attributes rather than replacing them.

In the Counter example, `counter` and `alias` refer to one instance: its `value` changes from 3 to 4, and the output is `4`, `4`, then `True`. The linked Nodes example shows two instances referring to one another through `next`, with `alias` sharing the first instance.

The **Inheritance and super** example defines `StepCounter(Counter)`. Its constructor calls `super().__init__`, and its overridden `increment` method calls `super().increment()`. Follow `self` through the calls to see the same instance acquire `value` and `step`; its value changes from 3 to 5, then 7. The subclass card lists `Counter` as its base class.

Attributes come from the tracer's `__dict__` snapshot; property evaluation and attributes stored only in `__slots__` are not included. The Trace JSON panel still provides the full serialized snapshot for inspection.

A single base class is displayed as `super: Counter`; click the class name to scroll to its object box. Hovering or focusing the link highlights that box. Multiple Python bases are listed under `Bases`. If a saved trace omits the base class, or contains several classes with the same name, its name remains plain text rather than linking to an uncertain target.

#### Exceptions and closures

An exception event shows its type and message in the danger color next to the current line. With `try/except`, recording continues through the handler and `finally` block. An uncaught exception ends execution; its recorded steps remain available for navigation.

A closure retains the frame containing its captured variables after the enclosing function returns. In **Closure with nonlocal**, inspect `count` in the retained `make_counter` frame: successive calls to `next_value` change it from 0 to 1, then 2. The variable belongs to that parent environment rather than the inner function's local variables.

Anonymous functions appear as lambda frames. Their return value is shown in the active frame, independently of the display name; captured parent frames remain visible.

Floating-point values retain their full Python precision in the recording and during replay. Small values are not rounded to zero. Existing recordings that already contain rounded values cannot recover the lost digits.

#### Saving and reloading

Save trace saves **all** snapshots and their recorded source, regardless of the selected step. It uses the common Save as interface: the browser's file picker where supported, otherwise a filename prompt and download. Unexecuted editor changes are not substituted for the source associated with the recording.

Load trace opens a local JSON file. The `trace` attribute loads the same file by URL. Neither operation starts Python or loads Pyodide. Invalid files leave the previous trace available and display an error. Cancelling Save as leaves the trace unchanged.

A complete recording contains `version: 1`, `code` (Python source) and `trace` (the ordered array of snapshots). Unversioned `{code, trace}` recordings are also accepted. The expandable Trace JSON panel shows only the selected snapshot, not a complete file. [Download the complete sample recording](examples/students.trace.json).

#### Runtime and limits

Recording loads Pyodide 0.29.3 from jsDelivr. Replaying a saved trace requires neither the Python runtime nor the original .py file. The tracer is adapted from Online Python Tutor (Philip J. Guo); its Python sources are bundled locally with the [MIT notice](/licenses/python-tracer/LICENSE.txt) and [provenance](/licenses/python-tracer/UPSTREAM.md). No request is sent to pythontutor.com and no external visualizer or advertising is embedded.

Limits are 20,000 source characters, 1,000 events plus a final limit notification, and a 10 MB imported JSON file. Source/trace loading times out after 30 seconds; Python initialization after 60 seconds and execution after 10 seconds. A new recording can be started after a timeout. Arbitrary packages, DOM integration and asynchronous execution are outside the supported tracing model. The Worker isolates execution from the interface but is not a security sandbox for hostile programs.

#### Semantic navigation

**Step over** skips the internal steps of an invocation. On a Call step, it advances past that call; before a call, it stays in the current invocation until the called function returns. **Step out** advances until the current invocation returns to its caller. Recursive calls are identified separately, even when their names are identical. Retained closure environments are not active calls. A jump stops at an exception or recording-limit notification rather than silently hiding it.

**Start at query** jumps to the first step of the explicitly supplied `query`. It does not rerun the program. The source initialization remains available through First and Previous. Interpreters provide the current source and query automatically when opening their trace drawer. A standalone tracer can also use `query` with its `src`, `value` or embedded script.

These commands only change the displayed position: they do not delete or filter snapshots, returned values or output. Previous can revisit a skipped step; Save trace retains the same complete recording. Ordinary Next retains its existing grouping of consecutive states without visible changes. Calls and returns remain distinct navigation boundaries.

Saved recordings with a query contain `source`, `query` and their combined `code`. Older recordings without this metadata keep normal navigation; Start at query is disabled because the boundary cannot be reliably guessed. Step out is disabled outside an identifiable call frame. Scheme tail calls are followed through their continuation; they do not create an artificial return to the caller.

The corresponding public methods are `stepOver()`, `stepOut()` and `startQuery()`. They perform the same actions as the buttons and leave the recording unchanged.

#### Expression values

Arithmetic and unary operations, comparisons, Boolean expressions and conditional expressions are instrumented before Python compiles the program. This makes constant calculations visible too: the Source panel highlights the evaluated sub-expression and displays its **Expression value** immediately below. Operands are not evaluated again; short-circuit branches remain unevaluated. Referenced objects use the same object links as variables.

Previous revisits intermediate values, and saved JSON retains them for replay. Older recordings without these values remain readable but cannot reconstruct them. Type annotations and structural pattern literals are not instrumented. Function calls retain their existing call/return steps. The additional snapshots count toward the existing 1,000-event recording limit; this is an execution aid, not a timing profiler.

### Programming

#### JavaScript API

`refresh()` reloads the declared input. `record()` records the editor contents; `stop()` terminates that Worker. `toggleSource()` opens or hides the editor. `goTo(index)` selects a zero-based snapshot, clamped to the available range. `getCode()` returns the complete recording as a JSON string, and `saveAs()` opens Save as. Wait for recording or trace loading to complete before exporting; Save trace remains disabled until snapshots are available.

#### From a programming language

Each program displays the **Basic usage** example for `tp-python-tracer`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/python-tracer/python-tracer.js"></script>
  ```

import
: ```js
  import "/path/to/components/python-tracer/python-tracer.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/python-tracer/python-tracer.js";
  ```
:::

<!-- -->
## Examples

### Interactive examples

::: tp-markup-converter { lite src="/docs/components/python-tracer/examples/examples.html" }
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
@credit Online Python Tutor https://github.com/sineagles/OnlinePythonTutor
@summary Local Python tracing engine adapted under the MIT license.
-->
<!--
@credit Pyodide https://pyodide.org/
@summary Python execution in the browser.
-->
<!--
@credit tp-utilities https://www.npmjs.com/package/@tp/tp-utilities
@summary Shared parsers, games and rendering utilities.
-->

- [Online Python Tutor](https://github.com/sineagles/OnlinePythonTutor) : Local Python tracing engine adapted under the MIT license.
- [Pyodide](https://pyodide.org/) : Python execution in the browser.
- [tp-utilities](https://www.npmjs.com/package/@tp/tp-utilities) : Shared parsers, games and rendering utilities.
<!-- tp-docgen:dependencies:end -->
