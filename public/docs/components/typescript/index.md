<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="typescript" library="components" size="1.25em"></tp-icon> TypeScript

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-typescript>` element provides an interactive TypeScript interpreter.

<!-- tp-docgen:introduction:start -->
``` raw html
<tp-typescript query="square(7)">
  <script type="tp/typescript">
    function square(x: number): number {
      return x * x;
    }
  </script>
</tp-typescript>
```
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-typescript" src="/docs/components/typescript/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::: tp-tabs
no content
: ```html
  <tp-typescript></tp-typescript>
  ```

value attribute
: ```html
  <tp-typescript value="let count = 0;" query="++count"></tp-typescript>
  ```

internal HTML
: Use an internal script for inline source. The next tab shows the accepted script type.

internal script
: ```html
  <tp-typescript query="square(7)">
    <script type="tp/typescript">
      function square(x: number): number { return x * x; }
    </script>
  </tp-typescript>
  ```

  The component also accepts `tp/typescript` and `tp/tp-typescript`.

external file
: ```html
  <tp-typescript src="/docs/components/typescript/examples/squares.ts" query="square(9)"></tp-typescript>
  ```

Javascript API
: ```js
  import "/components/typescript/typescript.js";

  const component = document.createElement("tp-typescript");
  component.setAttribute("query", "square(7)");
  const script = document.createElement("script");
  script.setAttribute("type", "tp/typescript");
  script.textContent = "function square(x: number): number {\n  return x * x;\n}";
  component.append(script);
  document.body.append(component);
  ```
:::

### Initial configuration

- To override the displayed source filename, set `filename` to a name such as `example.txt`.
- To choose the presentation mode, set `mode` to `default`, `lite` or `simple`.
- To supply the initial query, set `query` to the query text.
- To load a TypeScript program, set `src` to its URL.
- To enable tracing the current source and query in a drawer initially 75% wide, add the boolean `tracer` attribute.
- To supply program inline, set `value` to its text.
- To use a specific API manifest for component help, set `data-tp-help-src` to the manifest URL.
- To resolve relative help links against a source document, set `data-tp-markdown-source` to the document URL.
- To control the text direction, set `dir` to `ltr`, `rtl` or `auto`.
- To identify the language of the component content, set `lang` to a language tag such as `fr`.

### Keyboard shortcuts

<kbd>Mod</kbd> means <kbd>Ctrl</kbd> on Windows and Linux, or <kbd>Cmd</kbd> on macOS.

- To recall the previous command, press <kbd>ArrowUp</kbd> in the query field.
- To recall a newer command or restore the draft, press <kbd>ArrowDown</kbd> in the query field.
- To reload modified source and execute the query, press <kbd>Enter</kbd>/<kbd>Shift</kbd>+<kbd>Enter</kbd> in the query field.

### Authoring

#### Configuration

`mode="default"` (the default) and `mode="lite"` show the normal interface. `mode="simple"` opens the source editor and hides the interpreter header, welcome and engine information, and buttons below the query. The query and output remain available: use Return or Shift+Return to reload changed source before executing. Changing mode preserves the source, query and session.

The Run button, <kbd>Return</kbd> and <kbd>Shift</kbd>+<kbd>Return</kbd> in the query field reload the program if its source has changed, then execute the current query. An unchanged program keeps its existing session. A changed program starts a fresh session, so previous runtime state is discarded; the query text is retained. A source-loading error is shown without executing the query. A successful reload displays “> Program reloaded.” before the query; unchanged source produces no reload message.

#### Source and commands

Use `src` for an external TypeScript file, `value` for a program string, or an inline `<script type="tp/typescript">`. Source precedence is `src`, then `value`, then script. Inline sources are dedented. The source runs once before the first command. `filename` sets the toolbar and editor filename; otherwise the external basename or `program.ts` is used.

Set `query` to prefill the prompt. Select Run or press <kbd>Enter</kbd> to execute it. The command remains available for editing, copying or clearing. <kbd>ArrowUp</kbd> and <kbd>ArrowDown</kbd> recall commands. Variables, functions, classes and objects persist until Reset or a source reload. The value of the last expression is displayed; statements without a final expression display `undefined`. Console messages appear in the transcript.

#### Toolbar and session

Edit source opens a `tp-code-editor`. Run reloads modified source in a fresh session before executing the query. Reset restores the originally loaded program and initial command. Clear removes the transcript while keeping variables and history. Color, theme and fullscreen apply to this interpreter.

#### Engine information

The engine banner appears only on the first interpreter of this language opened in the page. It is not repeated after Reset, a source reload, or when another interpreter of the same language is opened. Reloading the page allows it to appear again.

The Engine line identifies JavaScript through the browser name and version reported by its user-agent string. TypeScript also displays the installed compiler version, read from its package metadata. This information is shown only by the first interpreter of this language opened in the page; Reset and a source reload do not repeat it. The browser version is informational: it is not an ECMAScript edition or an exact JavaScript engine version, and browser identification may be reduced or overridden. See [Navigator.userAgent](https://developer.mozilla.org/en-US/docs/Web/API/Navigator/userAgent).

#### Execution model

TypeScript is transpiled to JavaScript before execution in a separate browser realm. Type annotations, interfaces, type aliases, generics, enums and classes are supported. Syntax errors are reported before execution. This is a transpilation-based interpreter, not a semantic type checker: type mismatches are not checked, and types do not validate runtime data. Each command is transpiled independently; runtime variables persist, while type declarations have no runtime representation. The component and its controls use light DOM. Source code is trusted browser code, not a security sandbox. It can access the containing page through `parent.document`; its own `document` belongs to the execution realm. Reset removes that realm and its timers; author-created changes in the containing page remain.

Promise results and `await` expressions are supported. Static module imports/exports and top-level `await` declarations are not supported in this script session; use dynamic `import()` in an expression. A synchronous infinite loop blocks the page, as with ordinary browser JavaScript. Declaring the same `let` or `const` twice follows normal script semantics and reports an error; assign to a variable or Reset instead.

#### Execution trace

The boolean `tracer` attribute enables Trace execution. It is absent by default: no trace button is shown and `openTrace()` does nothing. Add `tracer` to enable it, for example `<tp-typescript tracer>`. Removing the attribute stops any recording, closes its drawer and removes the button. It can also be changed with the `tracer` boolean property. The button appears in the toolbar in default and lite modes. In simple mode, it appears next to the query while the toolbar remains hidden.

Trace execution opens a drawer initially 75% wide containing `tp-typescript-tracer`. It records the current source, including unsaved editor changes, followed by the current query, in an independent Worker. It does not change the interpreter session or carry over earlier queries. Closing the drawer stops recording; reopening it uses the latest source and query and retains a resized drawer's width.

`openTrace()` provides the same action when `tracer` is present. The tracer supports synchronous programs; see [TypeScript tracer](#/components/typescript-tracer/index.md) for its scope and limits.

### Programming

#### JavaScript API

`run(code?)` executes the supplied command or current prompt. `clear()`, `reset()` and `toggleSource()` expose the corresponding controls. `applySource()` remains available to reload the editor source without executing a query. The shared interpreter interface handles source loading, the toolbar, the source editor, prompt history and session lifecycle. TypeScript delegates execution to the same JavaScript engine after transpilation. Prolog shares the source loader and presentation styles while retaining its solution-specific commands.

#### From a programming language

Each program displays the **Basic usage** example for `tp-typescript`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/typescript/typescript.js"></script>
  ```

import
: ```js
  import "/path/to/components/typescript/typescript.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/typescript/typescript.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/typescript/examples/examples.html" }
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
- [`<tp-fullscreen>`](#/components/fullscreen/index.md) : Fullscreen controller button.
- [`<tp-icon>`](#/components/icon/index.md) : SVG icon component with inline, URL, and registry sources.
- [`<tp-icon-button>`](#/components/icon-button/index.md) : Accessible icon button component.
- [`<tp-textfield>`](#/components/textfield/index.md) : Single-line and automatically growing multiline text field.
- [`<tp-theme>`](#/components/theme/index.md) : Parent-scoped light/dark/auto theme controller with embedded UI.
- [`<tp-toolbar>`](#/components/toolbar/index.md) : Sticky toolbar with start / center / end sections,

| Loaded on demand | Role |
| --- | --- |
| [`<tp-code-editor>`](#/components/code-editor/index.md) | CodeMirror-based code editor component. |
| [`<tp-drawer>`](#/components/drawer/index.md) | Drawer overlay component. |
| [`<tp-typescript-tracer>`](#/components/typescript-tracer/index.md) | Records and replays TypeScript execution with variables, call frames and object references. |

### External

<!--
@credit tp-utilities https://www.npmjs.com/package/@tp/tp-utilities
@summary Shared parsers, games and rendering utilities.
-->
<!--
@credit TypeScript https://www.typescriptlang.org/
@summary TypeScript transpilation and language services.
-->

- [tp-utilities](https://www.npmjs.com/package/@tp/tp-utilities) : Shared parsers, games and rendering utilities.
- [TypeScript](https://www.typescriptlang.org/) : TypeScript transpilation and language services.
<!-- tp-docgen:dependencies:end -->
