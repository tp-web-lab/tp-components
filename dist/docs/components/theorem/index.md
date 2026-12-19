<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="theorem" library="components" size="1.25em"></tp-icon> Theorem

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-theorem>` element presents theorems, lemmas, propositions, corollaries, definitions, examples, remarks and proofs with optional titles, numbering and references.

<!-- tp-docgen:introduction:start -->
<tp-theorem type="theorem" heading="Nonnegativity" number="1" id="square">
  <p>The square of every real number is nonnegative.</p>
</tp-theorem>
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-theorem" src="/docs/components/theorem/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::::: tp-tabs
no content
: ```html
  <tp-theorem></tp-theorem>
  ```

value attribute
: This component does not use a `value` attribute for initial content.

internal HTML
: Place the content directly inside the **`<tp-theorem>`** element.

  ```html
  <tp-theorem type="theorem" heading="Nonnegativity" number="1" id="square">
    <p>The square of every real number is nonnegative.</p>
  </tp-theorem>
  ```

internal script
: This component does not read its initial content from an internal script.

external file
: This component does not load its initial content from an external file.

Javascript API
: ```js
  import "/components/theorem/theorem.js";

  const component = document.createElement("tp-theorem");
  component.setAttribute("type", "theorem");
  component.setAttribute("heading", "Nonnegativity");
  component.setAttribute("number", "1");
  component.setAttribute("id", "square");
  const p = document.createElement("p");
  p.textContent = "The square of every real number is nonnegative.";
  component.append(p);
  document.body.append(component);
  ```
:::::

### Initial configuration

- To share numbering between statements, set `counter` to the same counter name.
- To add a heading above the content, set `heading` to the heading text.
- To replace the default type label, set `label` to the replacement text.
- To override the displayed number, set `number` to the desired number.
- To choose how statements are numbered, set `numbering` to `none`, `document`, `section` or `subsection`.
- To change the symbol at the end of a statement, set `qed` to the symbol to display.
- To choose the statement type, set `type` to a type such as `theorem` or `proof`.
- To choose the color treatment, set `variant` to a supported variant such as `brand`.
- To use a specific API manifest for component help, set `data-tp-help-src` to the manifest URL.
- To resolve relative help links against a source document, set `data-tp-markdown-source` to the document URL.
- To control the text direction, set `dir` to `ltr`, `rtl` or `auto`.
- To identify the language of the component content, set `lang` to a language tag such as `fr`.

### Keyboard shortcuts

This component has no dedicated keyboard shortcuts.

### Authoring

#### Statement types

The `type` attribute accepts `theorem`, `lemma`, `proposition`, `corollary`, `definition`, `example`, `remark` and `proof`. `heading` adds a complementary title; `label` replaces the usual type name. Use a native `id` and a link to reference a statement.

#### Rich headings

The `heading` attribute supplies plain text. For links, references, emphasis or formulas, provide an inline child such as `<span slot="heading">…</span>`. This content takes precedence over `heading` and stays in the light DOM. Its actual nodes are moved into the generated heading, so links and reference tooltips retain their behavior when the statement number changes. Removing the child restores the plain-text heading.

Native LaTeX optional titles containing commands or mathematics are parsed into this heading slot. A citation such as `\begin{proposition}[Companion input, {\cite[p. 12]{guide}}]` stays in the title. Exports preserve the authored heading content and use the native optional title in LaTeX.

#### Background color

`variant="none"` is the default: no border, background or inner padding. Choose `neutral`, `brand`, `info`, `success`, `warning` or `danger` for a colored panel. Background, text and accent use the matching TP tokens and follow light/dark mode. The `brand` variant follows the current brand color.

#### Numbering

`numbering="document"` is the default, except for proofs (`none`). Each type has an independent counter. Give statements the same `counter` to share a sequence. `numbering="section"` resets at each preceding `h1` or `h2`; `subsection` additionally resets at `h3`. Numbers follow document order within the same document or document fragment and update when statements are inserted, removed or changed.

An explicit `number` takes priority and does not consume the automatic counter. `number=""` or `numbering="none"` hides the number. `displayNumber` exposes the resolved number. For predictable independent documents, use separate viewers; `counter` names distinguish independent sequences within one document.

#### Ending symbols and author content

The `qed` attribute appends an ending character or short text to any statement type. When `qed` is omitted, it defaults to an empty string, except for `type="proof"`, which uses `□`. Any explicit value takes priority, including `qed=""` to hide the proof symbol. For example, `type="theorem" qed="◆"` displays a diamond, while `type="proof" qed=""` has no ending symbol. An explicit symbol survives a change of type. Native LaTeX proof environments are converted with an explicit `qed="□"`. Generated labels and proof symbols are identified presentation nodes in the light DOM. Conversions omit these generated nodes and preserve the author's content without duplicate titles or symbols. Native links and nested components keep their usual behavior. Presentation uses shared TP color tokens in light and dark modes.

#### Markup conversion

The HTML pivot uses `tp-theorem`. Markdown, AsciiDoc and reStructuredText use their native custom-element syntax. LaTeX uses `amsthm` declarations and theorem/proof environments, with TP attribute metadata when needed to preserve explicit numbers, IDs and settings. Automatic numbers are resolved when converting a whole document. Source labels and shared/reset counter metadata survive; the converter does not reconstruct arbitrary TeX macros or original declaration spelling.

### Programming

#### From a programming language

Each program displays the **Basic usage** example for `tp-theorem`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/theorem/theorem.js"></script>
  ```

import
: ```js
  import "/path/to/components/theorem/theorem.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/theorem/theorem.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/theorem/examples/examples.html" }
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

- [`<tp-base>`](#/components/base/index.md) : Shared base class for tp-* components.

### External

<!--
@summary No external dependency.
-->
No external dependency
<!-- tp-docgen:dependencies:end -->
