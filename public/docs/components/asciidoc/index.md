<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="asciidoc" library="components" size="1.25em"></tp-icon> AsciiDoc

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-asciidoc>` element renders AsciiDoc documents.

<!-- tp-docgen:introduction:start -->
``` raw html
<tp-asciidoc>
  <script type="tp/asciidoc">
== A short document

This paragraph uses *AsciiDoc*.

* Write content
* Add components
* Publish the page
  </script>
</tp-asciidoc>
```
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-asciidoc" src="/docs/components/asciidoc/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::: tp-tabs
no content
: ```html
  <tp-asciidoc></tp-asciidoc>
  ```

  Nothing’s happening.

value attribute
: This component does not use a `value` attribute for initial content.

internal HTML
: Direct child text is read as source. Use an internal script to preserve literal markup.

internal script
: ``` html
  <tp-asciidoc>
    <script type="tp/asciidoc">
      |===
      | Language | Purpose
      | AsciiDoc | Technical writing
      | HTML     | Web documents
      |===
    </script>
  </tp-asciidoc>
  ```

  Place the AsciiDoc source in a `<script type="tp/asciidoc">` child. Keeping the source in a script
  element prevents the browser from interpreting it as HTML before the component is initialized.

  The component also accepts `tp/asciidoc` and `tp/tp-asciidoc`.

external file
: ```html
  <tp-asciidoc src="./example.adoc"></tp-asciidoc>
  ```

  Set `src` to load an external `.adoc` or `.asciidoc` file. Relative URLs are resolved from the
  current documentation source.

Javascript API
: ```js
  import "/components/asciidoc/asciidoc.js";

  const component = document.createElement("tp-asciidoc");
  const script = document.createElement("script");
  script.setAttribute("type", "tp/asciidoc");
  script.textContent = "== A short document\n\nThis paragraph uses *AsciiDoc*.\n\n* Write content\n* Add components\n* Publish the page";
  component.append(script);
  document.body.append(component);
  ```
:::

### Initial configuration

- To load an AsciiDoc document, set `src` to its URL.
- To use a specific API manifest for component help, set `data-tp-help-src` to the manifest URL.
- To resolve relative help links against a source document, set `data-tp-markdown-source` to the document URL.
- To control the text direction, set `dir` to `ltr`, `rtl` or `auto`.
- To identify the language of the component content, set `lang` to a language tag such as `fr`.

### Keyboard shortcuts

This component has no dedicated keyboard shortcuts.

### Authoring

TeX and AsciiMath formulas use MathJax 4 with SVG output, matching the Markdown and reStructuredText components. The component initializes MathJax for dynamically inserted content and reuses an already loaded instance.

#### Extensions to Asciidoctor.js

`tp-asciidoc` uses Asciidoctor.js with a semantic HTML converter and TP extensions. Ordinary AsciiDoc headings, lists, links, attributes and formatting remain available. The component syntax below is provided by the adapter and should not be assumed to work with an unextended Asciidoctor.js instance.

The converter removes presentational wrappers or replaces them with semantic elements. Its HTML structure therefore differs from the default Asciidoctor HTML5 output; styles that depend on Asciidoctor's wrapper hierarchy may need adapting. A CSS `style` attribute on a paragraph is preserved:

```asciidoc
[style="margin-bottom:1rem;"]
A paragraph with *AsciiDoc* formatting.
```

#### Components and attributes

Name an element in the block attribute list, followed by a delimited body parsed as AsciiDoc:

```asciidoc
[tp-callout,variant=info,heading=Information]
--
The workshop starts at *9:00*.
--
```

Use named attributes such as `variant=info`, `.notice` for a class, `#notice` for an ID, and `%closable` for a boolean option. A bare open block without an element name becomes a `div`. Both standard HTML tags and custom-element names are supported.

Inline elements use `[tag,attributes]#content#`:

```asciidoc
Status: [tp-badge,variant=success,pill]#Ready#.
Choose [tp-icon,name=check]#icon# to confirm.
```

Inline syntax requires content between the `#` delimiters. For `tp-icon`, use a placeholder such as `icon`; the component replaces it with its icon. HTML void elements such as `input` and `img` discard their placeholder rather than producing child content.

Creating component markup does not import its JavaScript definition. Load the components with the autoloader or explicit imports.

#### Nested components and literal source

Use distinct delimiters for nested blocks. A `script` element preserves source literally instead of applying AsciiDoc substitutions:

```asciidoc
[tp-asciidoc]
--
[script,type="tp/asciidoc"]
------
== A section

A paragraph with *AsciiDoc* formatting.
------
--
```

The same literal handling applies to block `style`, `textarea` and `template` elements. Use `[script,type=module]` for JavaScript. The delimiter lines do not become part of the source, and must not collide with lines inside it.

Standard AsciiDoc passthrough blocks (`++++`) remain useful for authored HTML; prefer native component blocks when their bodies should be parsed as AsciiDoc. Preserving a script does not itself grant permission to execute it in a viewer; executable examples use the viewer's `allow-script` option.

#### Mathematics and source viewers

AsciiDoc STEM syntax is retained, with rendering supplied by the shared MathJax runtime. Explicit `latexmath` and `asciimath` forms select the notation:

```asciidoc
Inline: latexmath:[E = mc^2].

[asciimath]
++++
sum_(i=1)^n i
++++
```

The `adocviewer` extension displays source together with its rendered result:

```asciidoc
[adocviewer]
....
A paragraph with *strong text*.
....
```

Its viewer and math behavior require the browser runtime that `tp-asciidoc` initializes. They are not produced by the default Asciidoctor.js converter alone. For a component viewer with the usual TP controls, use [`tp-asciidoc-viewer`](#/components/asciidoc-viewer/index.md).

#### Generated placeholder text

The added `lorem` block macro generates placeholder text or lists. Its target selects `sentence`, `title`, `p`, `dl`, `ol` or `ul`; `length` controls the amount and `seed` makes repeated generation reproducible.

```asciidoc
lorem::p[length=2,seed=42]
```

This macro is registered by the TP adapter, not by standard Asciidoctor.js.

#### Browser rendering limits

The component renders an HTML fragment in the current page. It does not run a local Asciidoctor command, generate a PDF or provide access to the user's filesystem. Source files and linked resources must be available to the browser. Document navigation is provided separately by [`tp-asciidoc-multi-pages`](#/components/asciidoc-multi-pages/index.md).

#### Included documents in another markup language

The component resolves simple standalone inclusion directives before parsing. It detects the included file's language from its extension and converts its content to the containing language. This also works without a viewer or converter.

```asciidoc
include::shared/fragment.md[]
```

Relative paths are resolved against the document loaded with `src`, or the component's source context for inline content. Nested inclusions resolve against their own files. Missing files, cycles and nesting beyond 20 levels display an error. Complete-file inclusions are supported; language-specific filtering and literal-code options retain their existing behavior. This conversion is provided by the TP component, not by the underlying standalone parser.

See the [programmatic conversion API](../markup-converter/index.md#javascript-api) for `convert(code, from, to)` and `convertFile(filename, from, to)`.

### Programming

#### Rendering from JavaScript

The module also exports helpers for rendering into an existing element or obtaining HTML directly.

```js
import {
  renderAsciidocInto,
  renderAsciidocToHtml,
} from '@tp/tp-components/components/asciidoc/asciidoc.js';

const html = await renderAsciidocToHtml('Hello, *Asciidoctor*!');
await renderAsciidocInto('== A section', document.querySelector('#output'));
```

#### From a programming language

Each program displays the **Basic usage** example for `tp-asciidoc`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/asciidoc/asciidoc.js"></script>
  ```

import
: ```js
  import "/path/to/components/asciidoc/asciidoc.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/asciidoc/asciidoc.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/asciidoc/examples/examples.html" }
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

| Loaded on demand | Role |
| --- | --- |
| [`<tp-restructuredtext>`](#/components/restructuredtext/index.md) | reStructuredText rendering component. |

### External

<!--
@credit tp-utilities https://www.npmjs.com/package/@tp/tp-utilities
@summary Shared parsers, games and rendering utilities.
-->

- [tp-utilities](https://www.npmjs.com/package/@tp/tp-utilities) : Shared parsers, games and rendering utilities.
<!-- tp-docgen:dependencies:end -->
