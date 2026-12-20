<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="markup-blog" library="components" size="1.25em"></tp-icon> Markup blog

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-markup-blog>` element lists dated articles with summaries, category and tag filters, pagination and a reader.

<!-- tp-docgen:introduction:start -->
``` raw html
<tp-markup-blog page-size="2">
  <script type="tp/markdown">
    ## A small garden

    Id
    : garden

    Date
    : 2026-06-03

    Summary
    : Three ideas for a greener balcony.

    Categories
    : Life

    Tags
    : plants, outdoors

    Start with herbs, choose a sunny spot, and water regularly.

    ## Learning together

    Id
    : learning

    Date
    : 2026-06-02

    Summary
    : Notes from our first workshop.

    Categories
    : Learning

    Tags
    : community, ideas

    A short shared exercise makes a good starting point for discussion.

    ## Welcome

    Id
    : welcome

    Date
    : 2026-06-01

    Summary
    : What you will find in this blog.

    Categories
    : Life

    Tags
    : community

    We share practical ideas and small discoveries. Come back for the next article.
  </script>
</tp-markup-blog>
```
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-markup-blog" src="/docs/components/markup-blog/examples/introduction.html"></tp-component-viewer>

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
: Place the index in a `<script type="tp/markdown">` child, as in the introduction.

  The component also accepts `tp/markup-blog` and `tp/tp-markup-blog`.

external file
: Use `src="articles.md"`. Article and image paths resolve relative to that file.

Javascript API
: ```js
  import "/components/markup-blog/markup-blog.js";

  const component = document.createElement("tp-markup-blog");
  component.setAttribute("page-size", "2");
  const script = document.createElement("script");
  script.setAttribute("type", "tp/markdown");
  script.textContent = "## A small garden\n\nId\n: garden\n\nDate\n: 2026-06-03\n\nSummary\n: Three ideas for a greener balcony.\n\nCategories\n: Life\n\nTags\n: plants, outdoors\n\nStart with herbs, choose a sunny spot, and water regularly.\n\n## Learning together\n\nId\n: learning\n\nDate\n: 2026-06-02\n\nSummary\n: Notes from our first workshop.\n\nCategories\n: Learning\n\nTags\n: community, ideas\n\nA short shared exercise makes a good starting point for discussion.\n\n## Welcome\n\nId\n: welcome\n\nDate\n: 2026-06-01\n\nSummary\n: What you will find in this blog.\n\nCategories\n: Life\n\nTags\n: community\n\nWe share practical ideas and small discoveries. Come back for the next article.";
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

Each program displays the **Basic usage** example for `tp-markup-blog`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/markup-blog/markup-blog.js"></script>
  ```

import
: ```js
  import "/path/to/components/markup-blog/markup-blog.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/markup-blog/markup-blog.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/markup-blog/examples/examples.html" }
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
@tp-dependency tp-button
@summary Button component that supports native button and link rendering.
-->
<!--
@tp-dependency tp-radio-list
@summary Transforms a list into a group of radio buttons.
-->

- [`<tp-base>`](#/components/base/index.md) : Shared base class for tp-* components.
- [`<tp-button>`](#/components/button/index.md) : Button component that supports native button and link rendering.
- [`<tp-radio-list>`](#/components/radio-list/index.md) : Transforms a list into a group of radio buttons.

| Loaded on demand | Role |
| --- | --- |
| [`<tp-asciidoc>`](#/components/asciidoc/index.md) | Semantic AsciiDoc rendering component. |
| [`<tp-markdown>`](#/components/markdown/index.md) | Markdown rendering component. |
| [`<tp-restructuredtext>`](#/components/restructuredtext/index.md) | reStructuredText rendering component. |

#### See also

- [`<tp-asciidoc-blog>`](#/components/asciidoc-blog/index.md) : Browse and read articles written in asciidoc.
- [`<tp-html-blog>`](#/components/html-blog/index.md) : Browse and read articles written in html.
- [`<tp-markdown-blog>`](#/components/markdown-blog/index.md) : Browse and read articles written in markdown.
- [`<tp-restructuredtext-blog>`](#/components/restructuredtext-blog/index.md) : Browse and read articles written in restructuredtext.

### External

<!--
@credit tp-utilities https://www.npmjs.com/package/@tp/tp-utilities
@summary Shared parsers, games and rendering utilities.
-->

- [tp-utilities](https://www.npmjs.com/package/@tp/tp-utilities) : Shared parsers, games and rendering utilities.
<!-- tp-docgen:dependencies:end -->
