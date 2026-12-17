<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="prolog-notebook" library="components" size="1.25em"></tp-icon> Prolog Notebook

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-prolog-notebook>` element combines written explanations and executable Prolog code in an interactive notebook.

<!-- tp-docgen:introduction:start -->
``` raw html
<tp-prolog-notebook>
      <script type="tp/markdown">
        # Family relations

        Select **Run all cells** to execute the program. Edit the program directly in each cell; its query is prefilled.
      </script>
      <script type="tp/prolog" filename="program.pl">
        parent(ada, byron).
        parent(byron, charles).

        grandparent(X, Z) :- parent(X, Y), parent(Y, Z).
      </script>
      <script type="tp/prolog" filename="query.pl">
        grandparent(ada, Grandchild).
      </script>
  </tp-prolog-notebook>
```
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-prolog-notebook" src="/docs/components/prolog-notebook/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::: tp-tabs
no content
: ```html
  <tp-prolog-notebook></tp-prolog-notebook>
  ```

value attribute
: This component does not use a `value` attribute for initial content.

internal HTML
: Use an internal script for inline source. The next tab shows the accepted script type.

internal script
: ```html
  <tp-prolog-notebook>
    <script type="tp/markdown"># Family relations</script>
    <script type="tp/prolog" filename="program.pl">
      parent(ada, byron).
    </script>
    <script type="tp/prolog" filename="query.pl">
      parent(ada, X).
    </script>
  </tp-prolog-notebook>
  ```

  The component also accepts `tp/prolog-notebook` and `tp/tp-prolog-notebook`.

external file
: ```html
  <tp-prolog-notebook src="./notebook.json"></tp-prolog-notebook>
  ```

  ```json
  {
    "name": "Family relations",
    "cells": [
      { "type": "markup", "language": "markdown", "content": "# Family relations" },
      {
        "type": "code",
        "language": "prolog",
        "files": [
          { "filename": "program.pl", "content": "parent(ada, byron)." },
          { "filename": "query.pl", "content": "parent(ada, X)." }
        ]
      }
    ]
  }
  ```

  ```html
  <tp-prolog-notebook repository="./notebook/"></tp-prolog-notebook>
  ```

  The directory contains `project.json`, `.files.json`, and the files referenced by the cells. In `project.json`, a cell `content` or file `content` may contain a repository path instead of inline content.

Javascript API
: ```js
  import "/components/prolog-notebook/prolog-notebook.js";

  const component = document.createElement("tp-prolog-notebook");
  const script = document.createElement("script");
  script.setAttribute("type", "tp/markdown");
  script.textContent = "# Family relations\n\nSelect **Run all cells** to execute the program. Edit the program directly in each cell; its query is prefilled.";
  component.append(script);
  const script2 = document.createElement("script");
  script2.setAttribute("type", "tp/prolog");
  script2.setAttribute("filename", "program.pl");
  script2.textContent = "parent(ada, byron).\nparent(byron, charles).\n\ngrandparent(X, Z) :- parent(X, Y), parent(Y, Z).";
  component.append(script2);
  const script3 = document.createElement("script");
  script3.setAttribute("type", "tp/prolog");
  script3.setAttribute("filename", "query.pl");
  script3.textContent = "grandparent(ada, Grandchild).";
  component.append(script3);
  document.body.append(component);
  ```
:::

### Initial configuration

- To title the exported notebook toolbar, set `label` to the title text.
- To restrict code cells to one programming language, set `language` to the language name.
- To customize the toolbar logo, set `logo` to a TP icon name or SVG URL.
- To prevent edits to notebook cells and structure, add the boolean `readonly` attribute.
- To load the notebook project, set `repository` to the directory path.
- To load a notebook from JSON, set `src` to its URL.
- To use a specific API manifest for component help, set `data-tp-help-src` to the manifest URL.
- To resolve relative help links against a source document, set `data-tp-markdown-source` to the document URL.
- To control the text direction, set `dir` to `ltr`, `rtl` or `auto`.
- To identify the language of the component content, set `lang` to a language tag such as `fr`.

### Keyboard shortcuts

<kbd>Mod</kbd> means <kbd>Ctrl</kbd> on Windows and Linux, or <kbd>Cmd</kbd> on macOS.

- To execute the current programming cell or render the current markup cell, press <kbd>Shift</kbd>+<kbd>Enter</kbd>.

### Authoring

The same interface is available as `<tp-javascript-notebook>`, `<tp-typescript-notebook>`, `<tp-python-notebook>`, and `<tp-sql-notebook>`.

The notebook remains a complete block editor. Preview and Export HTML turn markup cells into rendered HTML while preserving the interactive Prolog viewers.

The exported HTML toolbar stays at the top of the window while scrolling. The clock is visible by default and can be hidden from the Controllers menu. Set `label="My notebook"` to display a title in its center; the default title is the notebook type name (for example, `Generic Notebook` or `Python Notebook`). Set `label=""` to hide it.

Set `logo="logo-tp"` to display a logo in a borderless `tp-button` at the left of the exported HTML toolbar. Its height is fixed at `2em`, and its width preserves the logo’s proportions. The value is a TP icon name or an SVG URL. By default, the icon of this notebook type is displayed. Set `logo=""` to hide it.

#### Configuration

Results, printed messages, JavaScript `console.log`/`console.info`/`console.warn`/`console.error` calls and errors appear in the rendered output. There is no separate console or Console button. This also applies to executable cells in exported HTML notebooks.

Engine versions and documentation links are displayed only in the Prolog interpreter, once per page. This information also appears in the exported standalone HTML notebook.

#### Programs and queries

Set `query` on a programming script to prefill its interpreter prompt, or use a code cell's `query` property in a JSON notebook. Existing `query.*` and `*.query.*` files supply the prompt separately from the program. An empty query leaves the program unexecuted, including with Run all. Several source files in a cell are presented as one editable program; after editing this combined program, it is saved as a single source file.

Run or Return reloads a changed program before evaluating its query; unchanged source retains the current session. Successful reloads display “> Program reloaded.”. Source errors prevent query execution. Reset all restores the initially loaded source and query. Definitions remain available to following executed cells of the same language; a source reload in a shared notebook session does not clear definitions belonging to other cells.

#### SWI-Prolog runtime

Prolog runs on demand with SWI-Prolog WASM (distribution `swipl-wasm` 8.3.1). Execution uses the same runtime in viewers, playgrounds, notebooks, questions and exported HTML notebooks. Prolog source files retain their modules and relative `use_module`/`include` paths.

Use `library(clpfd)` for integer constraints, including `ins`, `#=` and `labeling/2`; `library(clpq)` and `library(clpr)` provide rational and real constraints. Unlabelled answers retain their residual constraints. Programs written for the previous runtime should replace `library(clpz)` with `library(clpfd)`.

`library(wasm)` provides direct JavaScript and DOM access through `:=/2`. `library(dom)` provides HTML creation and event bindings; its DOM is the execution iframe's document. This is SWI-Prolog's native DOM library, not the former TP DOM simulation. For Tau-style predicates such as `get_by_id/2` and `set_html/2`, use `library(dialect/tau/dom)` where supported. See the [SWI-Prolog WASM manual](https://www.swi-prolog.org/pldoc/man?section=wasm-version).

Tests can use [PlUnit](https://www.swi-prolog.org/pldoc/package/plunit.html): load `library(plunit)`, declare a suite with `begin_tests/1` and `end_tests/1`, and write `test/1` or `test/2` clauses. In a notebook query cell, call `run_tests.` explicitly. In playgrounds and question components, the test command runs `run_tests/0` and reports success or failure. Existing TP `:- test(Name, Goal[, Expected]).` directives remain supported in files without a PlUnit suite.

#### Cell presentation and execution

Programming cells use the corresponding interpreter in `mode="simple"`: the source editor, transcript and query field remain visible, without an interpreter header. Prolog retains its query buttons and Libraries dropdown so that Next solution, All solutions and Accept remain accessible; the other interpreters hide their query buttons. A nonempty query is required; a program alone is not executed. Press <kbd>Return</kbd> in the query field or <kbd>Shift</kbd>+<kbd>Return</kbd> in the cell to reload changed source and execute the query. Run all processes cells in document order. SQL retains its specialized viewer.

The HTML export uses the same simple interpreters, mandatory queries and automatic source reloading. Edited source and query text are preserved when saving or exporting. Markup cells remain rendered document content.

### Programming

#### From a programming language

Each program displays the **Basic usage** example for `tp-prolog-notebook`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/prolog-notebook/prolog-notebook.js"></script>
  ```

import
: ```js
  import "/path/to/components/prolog-notebook/prolog-notebook.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/prolog-notebook/prolog-notebook.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/prolog-notebook/examples/examples.html" }
:::

<!-- -->
<!-- tp-docgen:dependencies:start -->
## Dependencies

All tp-components and external tools used by this component are loaded automatically by this component if they have not already been loaded by another component.

### Internal

<!--
@tp-dependency tp-notebook
@summary Interactive notebook combining markup and executable code cells.
-->

- [`<tp-notebook>`](#/components/notebook/index.md) : Interactive notebook combining markup and executable code cells.

### External

<!--
@summary No external dependency.
-->
No external dependency
<!-- tp-docgen:dependencies:end -->
