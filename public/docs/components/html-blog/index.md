<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="html-blog" library="components" size="1.25em"></tp-icon> HTML blog

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-html-blog>` element lists dated articles with summaries, category and tag filters, pagination and a reader.

<!-- tp-docgen:introduction:start -->
``` raw html
<tp-html-blog page-size="2">
  <script type="tp/html">
    <h2>A small garden</h2>
    <dl>
      <dt>Id</dt><dd>garden</dd>
      <dt>Date</dt><dd>2026-06-03</dd>
      <dt>Summary</dt><dd>Three ideas for a greener balcony.</dd>
      <dt>Categories</dt><dd>Life</dd>
      <dt>Tags</dt><dd>plants, outdoors</dd>
    </dl>
    <p>Start with herbs, choose a sunny spot, and water regularly.</p>

    <h2>Learning together</h2>
    <dl>
      <dt>Id</dt><dd>learning</dd>
      <dt>Date</dt><dd>2026-06-02</dd>
      <dt>Summary</dt><dd>Notes from our first workshop.</dd>
      <dt>Categories</dt><dd>Learning</dd>
      <dt>Tags</dt><dd>community, ideas</dd>
    </dl>
    <p>A short shared exercise makes a good starting point for discussion.</p>

    <h2>Welcome</h2>
    <dl>
      <dt>Id</dt><dd>welcome</dd>
      <dt>Date</dt><dd>2026-06-01</dd>
      <dt>Summary</dt><dd>What you will find in this blog.</dd>
      <dt>Categories</dt><dd>Life</dd>
      <dt>Tags</dt><dd>community</dd>
    </dl>
    <p>We share practical ideas and small discoveries. Come back for the next article.</p>
  </script>
</tp-html-blog>
```
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-html-blog" src="/docs/components/html-blog/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::: tp-tabs
no content
: Displays “No articles yet.”

value attribute
: Set `value` to the markup index. Escape markup characters in HTML attribute values.

internal HTML
: Use an internal script for inline source. The next tab shows the accepted script type.

internal script
: Place the index in a `<script type="tp/html">` child, as in the introduction.

  The component also accepts `tp/html-blog` and `tp/tp-html-blog`.

external file
: Use `src="articles.html"`. Article and image paths resolve relative to that file.

Javascript API
: ```js
  import "/components/html-blog/html-blog.js";

  const component = document.createElement("tp-html-blog");
  component.setAttribute("page-size", "2");
  const script = document.createElement("script");
  script.setAttribute("type", "tp/html");
  script.textContent = "<h2>A small garden</h2>\n<dl>\n  <dt>Id</dt><dd>garden</dd>\n  <dt>Date</dt><dd>2026-06-03</dd>\n  <dt>Summary</dt><dd>Three ideas for a greener balcony.</dd>\n  <dt>Categories</dt><dd>Life</dd>\n  <dt>Tags</dt><dd>plants, outdoors</dd>\n</dl>\n<p>Start with herbs, choose a sunny spot, and water regularly.</p>\n\n<h2>Learning together</h2>\n<dl>\n  <dt>Id</dt><dd>learning</dd>\n  <dt>Date</dt><dd>2026-06-02</dd>\n  <dt>Summary</dt><dd>Notes from our first workshop.</dd>\n  <dt>Categories</dt><dd>Learning</dd>\n  <dt>Tags</dt><dd>community, ideas</dd>\n</dl>\n<p>A short shared exercise makes a good starting point for discussion.</p>\n\n<h2>Welcome</h2>\n<dl>\n  <dt>Id</dt><dd>welcome</dd>\n  <dt>Date</dt><dd>2026-06-01</dd>\n  <dt>Summary</dt><dd>What you will find in this blog.</dd>\n  <dt>Categories</dt><dd>Life</dd>\n  <dt>Tags</dt><dd>community</dd>\n</dl>\n<p>We share practical ideas and small discoveries. Come back for the next article.</p>";
  component.append(script);
  document.body.append(component);
  ```
:::

The shared reader uses the first available source in this order: **`src` → `value` → internal script → direct or predefined content**.

### Initial configuration

- To open a specific article, set `article` to its identifier.
- To filter articles by category, set `category` to the exact category.
- To choose a fallback language for the index, set `language` to the markup language name.
- To open a specific results page, set `page` to its 1-based page number.
- To limit the number of articles per page, set `page-size` to a positive integer.
- To load the article index, set `src` to its URL.
- To filter articles by tag, set `tag` to the exact tag.
- To supply markup index inline, set `value` to its text.
- To use a specific API manifest for component help, set `data-tp-help-src` to the manifest URL.
- To resolve relative help links against a source document, set `data-tp-markdown-source` to the document URL.
- To control the text direction, set `dir` to `ltr`, `rtl` or `auto`.
- To identify the language of the component content, set `lang` to a language tag such as `fr`.

### Keyboard shortcuts

This component has no dedicated keyboard shortcuts.

### Authoring

#### Article structure

Start each article with a level-two heading, followed by a native definition list and the article body. Use these terms:

| Term | Meaning |
| --- | --- |
| Id | Optional unique identifier for opening an article through the `article` attribute; otherwise the heading ID or a generated identifier is used. |
| Date | Required publication date, in `YYYY-MM-DD` format. The list is sorted newest first. |
| Summary | Short plain-text excerpt shown in the list; defaults to the first content paragraph. |
| Categories | Optional comma-separated categories. |
| Tags | Optional comma-separated tags. |
| Source | Optional article file, loaded when opened; replaces the inline body. A linked heading can also supply its URL. |
| Language | Optional external article language for the generic blog: `html`, `markdown`, `asciidoc` or `restructuredtext`. Specialized blogs always use their fixed language. |

In reStructuredText, begin the index with a document title, then use second-level article headings. Dates and identifiers are validated; an error is displayed rather than silently dropping invalid articles.

#### Selection and pagination

Use `page-size` to set the number of articles per page. `category` and `tag` apply together. `page` selects a list page and `article` opens an article by its identifier. Returning to the list preserves the current page and filters. No browser URL or history is changed, so multiple blogs can coexist.

### Programming

#### From a programming language

Each program displays the **Basic usage** example for `tp-html-blog`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/html-blog/html-blog.js"></script>
  ```

import
: ```js
  import "/path/to/components/html-blog/html-blog.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/html-blog/html-blog.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/html-blog/examples/examples.html" }
:::

<!-- -->
<!-- tp-docgen:dependencies:start -->
## Dependencies

All tp-components and external tools used by this component are loaded automatically by this component if they have not already been loaded by another component.

### Internal

<!--
@tp-dependency tp-markup-blog
@summary Paginated markup articles with category and tag filters.
-->

- [`<tp-markup-blog>`](#/components/markup-blog/index.md) : Paginated markup articles with category and tag filters.

#### See also

- [`<tp-markup-blog>`](#/components/markup-blog/index.md) : Mix article languages and share the blog index format.

### External

<!--
@summary No external dependency.
-->
No external dependency
<!-- tp-docgen:dependencies:end -->
