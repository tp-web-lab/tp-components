<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="include" library="components" size="1.25em"></tp-icon> Include

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-include>` element loads remote markup content and displays it as HTML.

<!-- tp-docgen:introduction:start -->
<tp-include src="/docs/components/include/examples/welcome.html" loading="Loading the shared notice…"></tp-include>
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-include" src="/docs/components/include/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::::: tp-tabs
no content
: ```html
  <tp-include></tp-include>
  ```

value attribute
: This component does not use a `value` attribute for initial content.

internal HTML
: Use an internal script for inline source. The next tab shows the accepted script type.

internal script
: Use a child script of type `tp/include` or `tp/tp-include` containing HTML.

external file
: ```html
  <tp-include src="/docs/components/include/examples/welcome.html"></tp-include>
  ```

Javascript API
: ```js
  import "/components/include/include.js";

  const component = document.createElement("tp-include");
  component.setAttribute("src", "/docs/components/include/examples/welcome.html");
  component.setAttribute("loading", "Loading the shared notice…");
  document.body.append(component);
  ```
:::::

### Initial configuration

- To allow included scripts to run, add the boolean `allow-scripts` attribute.
- To keep included `<style>` and stylesheet links, add the boolean `allow-styles` attribute.
- To load content immediately, even offscreen or inside a hidden panel, add the boolean `eager` attribute (default: absent).
- To show alternative content if loading fails, set `fallback` to a CSS selector for the fallback element.
- To control how the source is fetched, set `fetch-mode` to `cors`, `no-cors` or `same-origin`.
- To display a message while loading, set `loading` to the message text.
- To choose how the included file is interpreted, set `mode` to `auto` or `raw`.
- To sanitize included HTML with DOMPurify, add the boolean `sanitize` attribute.
- To load a markup document, set `src` to its URL.
- To use a specific API manifest for component help, set `data-tp-help-src` to the manifest URL.
- To resolve relative help links against a source document, set `data-tp-markdown-source` to the document URL.
- To control the text direction, set `dir` to `ltr`, `rtl` or `auto`.
- To identify the language of the component content, set `lang` to a language tag such as `fr`.

### Keyboard shortcuts

This component has no dedicated keyboard shortcuts.

### Authoring

Use `src` to load a markup document into the current page. The introductory example loads a shared notice from a local file.

```html
<tp-include src="/docs/components/include/examples/welcome.html" loading="Loading the shared notice…"></tp-include>
```

#### Immediate loading

By default, inclusion waits until the component is near the viewport and its panel is visible. Add `eager` when content must be available as soon as the component is connected, for example bibliography entries referenced earlier in a document.

```html
<tp-include src="shared/bibliography.html" eager></tp-include>
```

In JavaScript, set `component.eager = true` to start a deferred inclusion immediately. Setting it to `false` removes the attribute and restores visibility-based loading for subsequent requests; content already displayed is retained. Like every boolean HTML attribute, `eager="false"` still enables the option: remove the attribute to disable it.

#### Automatic markup conversion

In the default `mode="auto"`, the file extension selects the source language: `.md`/`.markdown`, `.adoc`/`.asciidoc`, `.tex`/`.latex`, or `.rst`. The included content is converted to HTML before insertion, using the shared `convert` API. HTML files and URLs with other or no extensions retain the existing HTML inclusion behavior.

```html
<tp-include src="shared/notice.md"></tp-include>
<tp-include src="shared/notice.adoc"></tp-include>
<tp-include src="shared/notice.tex"></tp-include>
<tp-include src="shared/notice.rst"></tp-include>
```

Simple nested document inclusions are resolved relative to their source files and converted by extension. Missing files and circular inclusions use the normal fallback and `tp-include-error` event. Conversion finishes before `tp-include-load` fires; an obsolete response cannot replace a more recently requested document.

`mode="raw"` skips markup conversion. The existing `sanitize`, `allow-scripts` and `allow-styles` controls also apply to converted HTML.

### Programming

#### From a programming language

Each program displays the **Basic usage** example for `tp-include`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/include/include.js"></script>
  ```

import
: ```js
  import "/path/to/components/include/include.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/include/include.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/include/examples/examples.html" }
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
| [`<tp-asciidoc>`](#/components/asciidoc/index.md) | Semantic AsciiDoc rendering component. |
| [`<tp-restructuredtext>`](#/components/restructuredtext/index.md) | reStructuredText rendering component. |

### External

<!--
@credit DOMPurify https://github.com/cure53/DOMPurify
@summary HTML sanitization.
-->
<!--
@credit tp-utilities https://www.npmjs.com/package/@tp/tp-utilities
@summary Shared parsers, games and rendering utilities.
-->

- [DOMPurify](https://github.com/cure53/DOMPurify) : HTML sanitization.
- [tp-utilities](https://www.npmjs.com/package/@tp/tp-utilities) : Shared parsers, games and rendering utilities.

| Library loaded on demand | Role |
| --- | --- |
| [`@tp/tp-latex`](https://www.npmjs.com/package/@tp/tp-latex) | LaTeX-to-HTML conversion for included .tex and .latex files. |
| [`@tp/tp-markdown`](https://www.npmjs.com/package/@tp/tp-markdown) | Markdown-to-HTML conversion for included .md and .markdown files. |
<!-- tp-docgen:dependencies:end -->
