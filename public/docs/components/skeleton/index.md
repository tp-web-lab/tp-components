<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="skeleton" library="components" size="1.25em"></tp-icon> Skeleton

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-skeleton>` element displays a simplified placeholder representation of content.

<!-- tp-docgen:introduction:start -->
``` raw html
<tp-skeleton label="Article layout preview">
  <script type="tp/html">
    <main>
      <nav>Home · Articles · About</nav>
      <h1>Building accessible interfaces</h1>
      <p>An introduction to the article.</p>
      <figure><img src="portrait.jpg" alt="Portrait"><figcaption>Caption</figcaption></figure>
      <h2>Key ideas</h2>
      <ul><li>Clear structure</li><li>Consistent interactions</li></ul>
      <table><tr><th>Feature</th><th>Status</th></tr><tr><td>Keyboard</td><td>Ready</td></tr></table>
      <blockquote>A useful quotation.</blockquote>
    </main>
  </script>
</tp-skeleton>
```
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-skeleton" src="/docs/components/skeleton/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::: tp-tabs
no content
: ```html
  <tp-skeleton></tp-skeleton>
  ```

value attribute
: ```html
  <tp-skeleton value="&lt;main>&#10;      &lt;nav>Home · Articles · About&lt;/nav>&#10;      &lt;h1>Building accessible interfaces&lt;/h1>&#10;      &lt;p>An introduction to the article.&lt;/p>&#10;      &lt;figure>&lt;img src=&quot;portrait.jpg&quot; alt=&quot;Portrait&quot;>&lt;figcaption>Caption&lt;/figcaption>&lt;/figure>&#10;      &lt;h2>Key ideas&lt;/h2>&#10;      &lt;ul>&lt;li>Clear structure&lt;/li>&lt;li>Consistent interactions&lt;/li>&lt;/ul>&#10;      &lt;table>&lt;tr>&lt;th>Feature&lt;/th>&lt;th>Status&lt;/th>&lt;/tr>&lt;tr>&lt;td>Keyboard&lt;/td>&lt;td>Ready&lt;/td>&lt;/tr>&lt;/table>&#10;      &lt;blockquote>A useful quotation.&lt;/blockquote>&#10;    &lt;/main>"></tp-skeleton>
  ```

internal HTML
: Use an internal script for inline source. The next tab shows the accepted script type.

internal script
: ```html
  <tp-skeleton label="Article layout preview">
    <script type="tp/html">
      <main>
        <nav>Home · Articles · About</nav>
        <h1>Building accessible interfaces</h1>
        <p>An introduction to the article.</p>
        <figure><img src="portrait.jpg" alt="Portrait"><figcaption>Caption</figcaption></figure>
        <h2>Key ideas</h2>
        <ul><li>Clear structure</li><li>Consistent interactions</li></ul>
        <table><tr><th>Feature</th><th>Status</th></tr><tr><td>Keyboard</td><td>Ready</td></tr></table>
        <blockquote>A useful quotation.</blockquote>
      </main>
    </script>
  </tp-skeleton>
  ```

  The component also accepts `tp/skeleton` and `tp/tp-skeleton`.

external file
: ```html
  <tp-skeleton src="/docs/components/skeleton/examples/initial-content.html"></tp-skeleton>
  ```

Javascript API
: ```js
  import "/components/skeleton/skeleton.js";

  const component = document.createElement("tp-skeleton");
  component.setAttribute("label", "Article layout preview");
  const script = document.createElement("script");
  script.setAttribute("type", "tp/html");
  script.textContent = "<main>\n  <nav>Home · Articles · About</nav>\n  <h1>Building accessible interfaces</h1>\n  <p>An introduction to the article.</p>\n  <figure><img src=\"portrait.jpg\" alt=\"Portrait\"><figcaption>Caption</figcaption></figure>\n  <h2>Key ideas</h2>\n  <ul><li>Clear structure</li><li>Consistent interactions</li></ul>\n  <table><tr><th>Feature</th><th>Status</th></tr><tr><td>Keyboard</td><td>Ready</td></tr></table>\n  <blockquote>A useful quotation.</blockquote>\n</main>";
  component.append(script);
  document.body.append(component);
  ```
:::

The shared reader uses the first available source in this order: **`src` → `value` → internal script → direct or predefined content**.

### Initial configuration

- To describe the layout to assistive technology, set `label` to an accessible description.
- To load HTML from a file, set `src` to its URL.
- To supply HTML directly, set `value` to the HTML source.
- To use a specific API manifest for component help, set `data-tp-help-src` to the manifest URL.
- To resolve relative help links against a source document, set `data-tp-markdown-source` to the document URL.
- To control the text direction, set `dir` to `ltr`, `rtl` or `auto`.
- To identify the language of the component content, set `lang` to a language tag such as `fr`.

### Keyboard shortcuts

This component has no dedicated keyboard shortcuts.

### Authoring

Supply HTML in a `script` of type `tp/html` or `tp/skeleton`, through the `value` attribute, or through a `src` URL. The library's precedence is `src`, then explicit `value`, then the preserved inline script. The script stores HTML as inert source data; it is not executable JavaScript. There is no need to declare rectangles, shapes or individual skeleton bars.

Only the following elements are recognized:

| Element | Fixed representation | Inspect descendants? |
| --- | --- | --- |
| `p` | Three text bars, the last one shorter | No |
| `ul`, `ol` | Three list rows, with round or square markers | No |
| `dl` | Two term-and-description pairs | No |
| `h1`–`h6` | One bar with a level-dependent height and width | No |
| `blockquote` | Three bars with a leading border | No |
| `figure` | An image area and a caption bar | No |
| `nav` | Three horizontal navigation bars | No |
| `table` | A fixed grid of four rows and three columns | No |
| `main` | A container for the recognized child patterns | Yes |
| `iframe` | A framed nested preview, or an image-area placeholder | Yes, when HTML is available |

The same tag always receives the same pattern, regardless of text length, item count, table dimensions, inline styles or classes. For example, neither list items nor table cells are traversed. Unrecognized elements are ignored **with their entire subtree**: a paragraph inside a `div` is therefore skipped; place recognized elements at the source root or inside `main`.

An iframe's `srcdoc` takes precedence over its `src`. For `src`, only HTTP(S) documents from the same origin as the preview page are fetched; relative URLs resolve against the containing HTML file. Cross-origin, missing, cyclic or unreadable frames keep a fixed placeholder. Nesting is limited to eight container levels. The HTML is parsed in an inert template: no author scripts run, no images load and no author custom elements are instantiated. An iframe is never mounted as a live browsing context.

Use `label` to describe the overall preview. Changing `src`, `value` or `label` updates it. Missing or empty HTML displays a heading-sized shaded rectangle with “No HTML source provided.” A failed source request displays the same rectangle with “Unable to load HTML.” and the error details. These messages remain readable and are exposed as status text to assistive technology. Obsolete requests are cancelled when the source changes or the component disconnects. The preview uses shared neutral theme colors.

When the source contains no representable elements, the rectangle says “No supported HTML content found.” This also covers development servers that return an unrelated fallback page instead of a missing-file error.

In Attributes, “Inline HTML” previews the introduction with navigation, a figure, a list, a table and a quotation. “Article HTML” is deliberately simpler: two headings and three paragraphs. “Reference HTML with iframe” shows lists and an embedded document. Changing only the text would not change the skeleton: the recognized element sequence determines its appearance.

### Programming

#### From a programming language

Each program displays the **Basic usage** example for `tp-skeleton`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/skeleton/skeleton.js"></script>
  ```

import
: ```js
  import "/path/to/components/skeleton/skeleton.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/skeleton/skeleton.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/skeleton/examples/examples.html" }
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
@credit tp-utilities https://www.npmjs.com/package/@tp/tp-utilities
@summary Shared parsers, games and rendering utilities.
-->

- [tp-utilities](https://www.npmjs.com/package/@tp/tp-utilities) : Shared parsers, games and rendering utilities.
<!-- tp-docgen:dependencies:end -->
