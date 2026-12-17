<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="prolog" library="components" size="1.25em"></tp-icon> Prolog

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-prolog>` element provides an interactive Prolog interpreter.

<!-- tp-docgen:introduction:start -->
``` raw html
<tp-prolog>
  <script type="tp/prolog">
    color(red).
    color(green).
    color(blue).
  </script>
</tp-prolog>
```
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-prolog" src="/docs/components/prolog/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::::: tp-tabs
no content
: ```html
  <tp-prolog></tp-prolog>
  ```

value attribute
: ```html
  <tp-prolog value="square(X, Y) :- Y is X * X."></tp-prolog>
  ```

internal HTML
: Use an internal script for inline source. The next tab shows the accepted script type.

internal script
: ```html
  <tp-prolog>
    <script type="tp/prolog">
      square(X, Y) :- Y is X * X.
    </script>
  </tp-prolog>
  ```

  The component also accepts `tp/prolog` and `tp/tp-prolog`.

external file
: ```html
  <tp-prolog src="/docs/components/prolog/examples/colors.pl"></tp-prolog>
  ```

  The external program takes precedence over `value` and the inline script. Reset loads changes.

Javascript API
: ```js
  import "/components/prolog/prolog.js";

  const component = document.createElement("tp-prolog");
  const script = document.createElement("script");
  script.setAttribute("type", "tp/prolog");
  script.textContent = "color(red).\ncolor(green).\ncolor(blue).";
  component.append(script);
  document.body.append(component);
  ```
:::::

### Initial configuration

- To override the displayed source filename, set `filename` to a name such as `example.txt`.
- To choose the presentation mode, set `mode` to `default`, `lite` or `simple`.
- To supply the initial Prolog goal, set `query` to the Prolog goal text.
- To load a Prolog program, set `src` to its URL.
- To consult supporting files before the editable program, list their URLs in load order in `preload`, separated by spaces.
- To set the inference budget for an answer, set `inference-limit` to a positive integer.
- To enable recording the current program and query in a drawer initially 75% wide, add the boolean `tracer` attribute.
- To supply Prolog program inline, set `value` to its text.
- To use a specific API manifest for component help, set `data-tp-help-src` to the manifest URL.
- To resolve relative help links against a source document, set `data-tp-markdown-source` to the document URL.
- To control the text direction, set `dir` to `ltr`, `rtl` or `auto`.
- To identify the language of the component content, set `lang` to a language tag such as `fr`.

### Keyboard shortcuts

<kbd>Mod</kbd> means <kbd>Ctrl</kbd> on Windows and Linux, or <kbd>Cmd</kbd> on macOS.

- To accept the current Prolog answer, press <kbd>Escape</kbd> at the continuation prompt.
- To open the libraries menu or load the focused library, press <kbd>Enter</kbd>/<kbd>Space</kbd>.
- To request the next solution, press <kbd>;</kbd> then <kbd>Enter</kbd>.
- To accept the current answer, press <kbd>.</kbd> then <kbd>Enter</kbd>.
- To recall the previous command, press <kbd>ArrowUp</kbd> in the query field.
- To recall a newer command or restore the draft, press <kbd>ArrowDown</kbd> in the query field.
- To reload modified source and execute the query, press <kbd>Enter</kbd>/<kbd>Shift</kbd>+<kbd>Enter</kbd> in the query field.

### Authoring

#### Configuration

`mode="default"` (the default) and `mode="lite"` show the normal interface. `mode="simple"` opens the source editor and hides the interpreter header, welcome and engine information. The query buttons and Libraries dropdown remain available, including Next solution, All solutions and Accept. The query and output remain available: use Return or Shift+Return to reload changed source before executing. Changing mode preserves the source, query and session.

The Run button, <kbd>Return</kbd> and <kbd>Shift</kbd>+<kbd>Return</kbd> in the query field reload the program if its source has changed, then execute the current query. An unchanged program keeps its existing session. A changed program starts a fresh session, so previous runtime state is discarded; the query text is retained. A source-loading error is shown without executing the query. A successful reload displays “> Program reloaded.” before the query; unchanged source produces no reload message.

The engine banner appears only on the first interpreter of this language opened in the page. Reset, a source reload and other instances do not repeat it. Reloading the page allows it to appear again.

Set `query` to prefill the query field, for example `<tp-prolog query="member(X, [a, b])."></tp-prolog>`. Run retains the entered query so it can be rerun or edited directly. The query field provides copy and clear buttons to copy its current value or empty it. In library examples, the introductory Query field is read-only and also provides a copy button. Accept also retains it; Reset restores the initial query. The library examples prefill their demonstration query so it can be run directly; only examples that need an explicit import ask you to use the libraries menu first.

The **Libraries** dropdown, opened with the SWI-Prolog icon below the query field, loads SWI-Prolog libraries with `use_module`. Select several libraries successively; a check before each name identifies a loaded library, including libraries loaded by the source or a manual query. Loading a library closes any pending query but preserves the query field. Clear keeps the libraries; Reset and a source reload start a fresh session. The menu includes aggregate, apply, assoc, clpfd, clpq, clpr, dcg/basics, dif, dom, lists, ordsets, pairs, plunit, random, wasm and when. CLP(Q) and CLP(R) cannot be imported together; reset before switching between them.

#### Automatic library loading

SWI-Prolog can load an indexed library when an undefined predicate is first called; this does not mean that every library is loaded at startup. See the [SWI-Prolog autoloading documentation](https://www.swi-prolog.org/pldoc/man?section=autoload). The following behavior was verified with the documented examples in SWI-Prolog 10.1.21 / swipl-wasm 8.3.1:

| Libraries | Action needed for these examples |
| --- | --- |
| `aggregate`, `apply`, `assoc`, `dif`, `dom`, `lists`, `ordsets`, `pairs`, `random`, `when` | Click Run directly. The required predicates are autoloadable; some libraries may already be loaded by the runtime or another dependency. |
| `wasm` | Click Run directly; the runtime provides it at initialization. |
| `plunit` | Click Run directly; the example source imports it before declaring the test suite. |
| `clpfd` | Select it in the dropdown before Run, so operators such as `ins` and `#<` are defined when reading the query. |
| `clpq`, `clpr` | Select the intended solver in the dropdown before Run; the `{}/1` constraint predicate is not autoloaded in these examples. Use separate sessions for the two solvers. |
| `dcg/basics` | Select it in the dropdown before Run; the example's `integer//1` grammar rule is not autoloaded in this distribution. |

These instructions concern the predicates and syntax used by each example, not every possible use of these libraries. The dropdown remains available for explicit loading and shows checks for libraries loaded automatically as well.

#### Toolbar

The toolbar displays the native Prolog language icon and name on the left. Color, theme and fullscreen controls on the right apply to this interpreter only. The icon buttons below the prompt run a query, request another solution, display all remaining solutions, accept an answer, clear the transcript or reset the session; hover or focus them to identify each command.

#### Source file and editor

The toolbar shows the source filename: `filename` on the interpreter, then the basename of `src`, then `filename` on its inline Prolog script, or `program.pl` by default. Use **Edit source** in the toolbar to show or hide a `tp-code-editor` with Prolog highlighting, line numbers and its own toolbar.

The Edit source button sits immediately before the vertical divider preceding the color, theme and fullscreen controls.

Edit the program and choose **Run** to consult the changed source in a fresh session and execute the query. Hiding the editor keeps the draft; editing alone does not alter the running session. **Reset** restores the original authored program in both the interpreter and the editor. The editor's save command uses the displayed filename.

#### Queries and session state

Enter `color(X).` at the `?-` prompt. Use **Next solution** or enter `;` to request another answer. **All solutions** can run the entered query directly and display all its answers, without first using Run. With an unchanged or empty prompt, it displays the remaining answers of the current query without restarting it; **Accept** or <kbd>Escape</kbd> can stop this enumeration. **Accept**, an empty prompt or `.` closes the current search. A new query also closes any unfinished search. `false.` means no further solution exists; errors are shown in the transcript and the prompt remains usable.

The initial greeting shows `tp-prolog - enter a query ending with a full stop.`, followed by `Engine: SWI-Prolog 10.1.21 · WASM: swipl-wasm 8.3.1` on the next line. These identify the Prolog engine and the pinned npm WASM distribution, respectively. Each name links to its documentation: the [SWI-Prolog manual](https://www.swi-prolog.org/pldoc/refman/) and the [swipl-wasm GitHub repository](https://github.com/SWI-Prolog/npm-swipl-wasm), opening in a new tab.

The interpreter loads [SWI-Prolog WASM](https://www.swi-prolog.org/pldoc/man?section=wasm-version) on the first query. Each component has its own session. For example, `assertz(likes(ada, prolog)).` followed by `likes(ada, X).` demonstrates persistent facts. **Clear** only clears the transcript; **Reset** discards changes, restores the initial program and displays the welcome message again, without repeating the Engine/WASM links.

#### Initial program

Set `src` to load an external `.pl` file, provide facts, rules and directives in a child `<script type="tp/prolog">`, or set `value` to the program. Precedence is `src`, then `value`, then the script. Relative URLs use the containing document’s source location. Changing the source takes effect after Reset.

Inline scripts use the shared `getCodeFromScript` loader and its `dedent` normalization, so HTML indentation is removed while relative Prolog indentation is preserved. External files use `getCodeFromFile`; their content is preserved as authored. The editor and interpreter share the same resolved source. Files are fetched on first use, and Reset restores the loaded original; loading errors appear in the transcript and can be retried.

Scripts and files are consulted as programs, not automatically executed as queries.

`library(clpfd)`, `library(clpq)`, `library(clpr)` and PlUnit are available. Import a library in the initial program or submit `use_module(library(clpfd)).`. Define PlUnit suites in the program, then submit `run_tests.`. The native libraries operate on the containing document:

- [`library(wasm)`](https://www.swi-prolog.org/pldoc/man?section=wasm-js-call) provides JavaScript access with `:=`, including `document.querySelector(...)`.
- [`library(dom)`](https://www.swi-prolog.org/pldoc/man?section=dom) adds HTML construction with `append_html/2` and `html//1`, and event handlers with `bind/4` and `bind_async/4`. SWI-Prolog autoloads it when these predicates are first called, so loading **dom** from the Libraries menu is optional. The menu reflects its loaded state after execution.

#### Execution limits

This prompt evaluates one query at a time and displays one solution at a time. The default budget is one million Prolog inferences per answer. The prompt reports a resource error if the configured budget is reached. It is a browser query interpreter, not an operating-system terminal: interactive standard input and a terminal debugger are not provided. The runtime needs network access on first load.

#### Execution tracing

Add `tracer` to show Trace execution. It opens `tp-prolog-tracer` in a drawer initially 75% wide, recording the current editor source and query in an independent SWI-Prolog engine. The existing interpreter session and its pending solutions are unchanged. In simple mode the button is beside the query; Next solution and All solutions remain available.

Closing the drawer stops recording. Reopen it after editing the program or query to create a new trace. Removing `tracer` removes the command and closes the drawer. See the [Prolog tracer](components/prolog-tracer/index.md) for the supported recording environment and limits.

### Programming

#### From a programming language

Each program displays the **Basic usage** example for `tp-prolog`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/prolog/prolog.js"></script>
  ```

import
: ```js
  import "/path/to/components/prolog/prolog.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/prolog/prolog.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/prolog/examples/examples.html" }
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
@tp-dependency tp-color
@summary Brand color preset controller scoped to the containing element.
-->
<!--
@tp-dependency tp-divider
@summary Visual separator for menus, dropdowns, toolbars, and layouts.
-->
<!--
@tp-dependency tp-dropdown
@summary Dropdown menu component.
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
@tp-dependency tp-menu
@summary Accessible menu component.
-->
<!--
@tp-dependency tp-textfield
@summary Single-line and automatically growing multiline text field.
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
- [`<tp-color>`](#/components/color/index.md) : Brand color preset controller scoped to the containing element.
- [`<tp-divider>`](#/components/divider/index.md) : Visual separator for menus, dropdowns, toolbars, and layouts.
- [`<tp-dropdown>`](#/components/dropdown/index.md) : Dropdown menu component.
- [`<tp-fullscreen>`](#/components/fullscreen/index.md) : Fullscreen controller button.
- [`<tp-icon>`](#/components/icon/index.md) : SVG icon component with inline, URL, and registry sources.
- [`<tp-icon-button>`](#/components/icon-button/index.md) : Accessible icon button component.
- [`<tp-menu>`](#/components/menu/index.md) : Accessible menu component.
- [`<tp-textfield>`](#/components/textfield/index.md) : Single-line and automatically growing multiline text field.
- [`<tp-theme>`](#/components/theme/index.md) : Parent-scoped light/dark/auto theme controller with embedded UI.
- [`<tp-toolbar>`](#/components/toolbar/index.md) : Sticky toolbar with start / center / end sections,

| Loaded on demand | Role |
| --- | --- |
| [`<tp-code-editor>`](#/components/code-editor/index.md) | CodeMirror-based code editor component. |
| [`<tp-drawer>`](#/components/drawer/index.md) | Drawer overlay component. |
| [`<tp-prolog-tracer>`](#/components/prolog-tracer/index.md) | Records and replays Prolog execution with the explored resolution tree and backtracking. |

### External

<!--
@credit SWI-Prolog WASM https://www.swi-prolog.org/
@summary Prolog execution in the browser.
-->
<!--
@credit tp-utilities https://www.npmjs.com/package/@tp/tp-utilities
@summary Shared parsers, games and rendering utilities.
-->

- [SWI-Prolog WASM](https://www.swi-prolog.org/) : Prolog execution in the browser.
- [tp-utilities](https://www.npmjs.com/package/@tp/tp-utilities) : Shared parsers, games and rendering utilities.
<!-- tp-docgen:dependencies:end -->
