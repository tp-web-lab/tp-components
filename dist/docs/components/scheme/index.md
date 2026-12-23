<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="scheme" library="components" size="1.25em"></tp-icon> Scheme

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-scheme>` element provides an interactive Scheme interpreter.

<!-- tp-docgen:introduction:start -->
``` raw html
<tp-scheme query="(square 7)">
  <script type="tp/scheme">
    (define (square x)
      (* x x))
  </script>
</tp-scheme>
```
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-scheme" src="/docs/components/scheme/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::: tp-tabs
no content
: ```html
  <tp-scheme></tp-scheme>
  ```

value attribute
: ```html
  <tp-scheme value="(define count 0)" query="(set! count (+ count 1)) count"></tp-scheme>
  ```

internal HTML
: Use an internal script for inline source. The next tab shows the accepted script type.

internal script
: ```html
  <tp-scheme query="(square 7)">
    <script type="tp/scheme">
      (define (square x) (* x x))
    </script>
  </tp-scheme>
  ```

  The component also accepts `tp/scheme` and `tp/tp-scheme`.

external file
: ```html
  <tp-scheme src="/docs/components/scheme/examples/functions.scm" query="(square 7)"></tp-scheme>
  ```

Javascript API
: ```js
  import "/components/scheme/scheme.js";

  const component = document.createElement("tp-scheme");
  component.setAttribute("query", "(square 7)");
  const script = document.createElement("script");
  script.setAttribute("type", "tp/scheme");
  script.textContent = "(define (square x)\n  (* x x))";
  component.append(script);
  document.body.append(component);
  ```
:::

### Initial configuration

- To override the displayed source filename, set `filename` to a name such as `example.txt`.
- To choose the presentation mode, set `mode` to `default`, `lite` or `simple`.
- To supply the initial query, set `query` to the query text.
- To load a Scheme program, set `src` to its URL.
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

The engine banner appears only on the first interpreter of this language opened in the page. Reset, a source reload and other instances do not repeat it. Reloading the page allows it to appear again.

#### Session and source editor

Source precedence is `src`, `value`, then an inline script; inline source is dedented. Wait for loading to finish, then Run the prefilled command. Variables and definitions persist. Clear removes output; Reset restores the authored program and command. Edit source opens a code editor; a source reload creates a fresh session from its contents. Run keeps the command for editing, copying or clearing. Arrow keys recall command history.

The `run(code?)`, `clear()`, `reset()`, `toggleSource()` and `applySource()` methods mirror the controls. Wait until `aria-busy="false"` before calling them during loading.

#### LIPS execution

Scheme runs with [LIPS](https://lips.js.org/docs/intro), pinned to `1.0.0-beta.23.1`, including its standard library. The Engine line displays the loaded LIPS version. The first execution downloads the runtime and standard library. Run trusted code only: Scheme can access JavaScript and the DOM. A synchronous infinite loop can block the page.

`display` and `newline` produce output; the last result uses Scheme notation, including lists and exact rational numbers. Exceptions are reported without preventing subsequent executions. The implementation aims at R7RS compatibility through LIPS; this is not a native operating-system Scheme installation.

Use `document` to access the containing interpreter page or the current project preview. JavaScript methods can be called with dot notation, and a Scheme `lambda` can handle a DOM event. The interface uses light DOM and shared TP components.

#### Execution trace

The boolean `tracer` attribute enables Trace execution. It is absent by default: no trace button is shown and `openTrace()` does nothing. Add `tracer` to enable it, for example `<tp-scheme tracer>`. Removing the attribute stops any recording, closes its drawer and removes the button. It can also be changed with the `tracer` boolean property. The button appears in the toolbar in default and lite modes. In simple mode, it appears next to the query while the toolbar remains hidden.

Trace execution opens a drawer initially 75% wide containing `tp-scheme-tracer`. It records the current source, including unsaved editor changes, followed by the current query, in an independent Worker. Program return values are not echoed during loading; explicit output remains visible, followed by query results. It does not change the interpreter session or carry over earlier queries. Closing the drawer stops recording; reopening it uses the latest source and query and retains a resized drawer's width.

`openTrace()` provides the same action when `tracer` is present. The tracer supports synchronous programs; see [Scheme tracer](#/components/scheme-tracer/index.md) for its scope and limits.

### Programming

#### From a programming language

Each program displays the **Basic usage** example for `tp-scheme`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/scheme/scheme.js"></script>
  ```

import
: ```js
  import "/path/to/components/scheme/scheme.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/scheme/scheme.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/scheme/examples/examples.html" }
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
| [`<tp-scheme-tracer>`](#/components/scheme-tracer/index.md) | Records and replays Scheme execution with variables, call frames and object references. |

### External

<!--
@credit LIPS https://lips.js.org/
@summary Scheme execution in JavaScript with its standard library.
-->
<!--
@credit tp-utilities https://www.npmjs.com/package/@tp/tp-utilities
@summary Shared parsers, games and rendering utilities.
-->

- [LIPS](https://lips.js.org/) : Scheme execution in JavaScript with its standard library.
- [tp-utilities](https://www.npmjs.com/package/@tp/tp-utilities) : Shared parsers, games and rendering utilities.
<!-- tp-docgen:dependencies:end -->
