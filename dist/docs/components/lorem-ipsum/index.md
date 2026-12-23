<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="lorem-ipsum" library="components" size="1.25em"></tp-icon> Lorem ipsum

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-lorem-ipsum>` element generates placeholder sentences, titles, paragraphs or lists.

<!-- tp-docgen:introduction:start -->
<tp-lorem-ipsum length="1" words-per-sentence="8" sentences-per-paragraph="2" seed="42"></tp-lorem-ipsum>
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-lorem-ipsum" src="/docs/components/lorem-ipsum/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::: tp-tabs
no content
: ```html
  <tp-lorem-ipsum></tp-lorem-ipsum>
  ```

value attribute
: This component does not use a `value` attribute for initial content.

internal HTML
: This component does not use child HTML for its initial content.

internal script
: This component does not read its initial content from an internal script.

external file
: This component does not load its initial content from an external file.

Javascript API
: ```js
  import "/components/lorem-ipsum/lorem-ipsum.js";

  const component = document.createElement("tp-lorem-ipsum");
  document.body.append(component);
  ```
:::

### Initial configuration

- To choose the number of paragraphs or list entries, set `length` to a count or inclusive range.
- To generate the same text on each run, set `seed` to an integer seed.
- To choose the number of sentences per paragraph, set `sentences-per-paragraph` to a count or inclusive range.
- To choose the structure of the generated text, set `type` to the output type.
- To choose the number of words per sentence, set `words-per-sentence` to a count or inclusive range.
- To use a specific API manifest for component help, set `data-tp-help-src` to the manifest URL.
- To resolve relative help links against a source document, set `data-tp-markdown-source` to the document URL.
- To control the text direction, set `dir` to `ltr`, `rtl` or `auto`.
- To identify the language of the component content, set `lang` to a language tag such as `fr`.

### Keyboard shortcuts

This component has no dedicated keyboard shortcuts.

### Authoring

Choose `type="p"` (default) for paragraphs, `ul` or `ol` for lists, or `dl` for term/definition pairs. `sentence` and `title` produce inline text, not a paragraph or a heading element. A sentence ends with a period; a title capitalizes each word without final punctuation.

`length` controls the number of paragraphs or list entries and defaults to `3-5`. It is ignored for `sentence` and `title`, which produce one item. `words-per-sentence` defaults to `4-16` and also controls title length. `sentences-per-paragraph` defaults to `3-6` and applies only to paragraphs. Definition-list terms contain one to three words, followed by a sentence as their definition.

Counts accept a fixed integer or an inclusive range such as `2-4`; reversed bounds are accepted. Empty attributes use the published defaults. Other unparseable count strings resolve to one, following the Markdown extension. Zero paragraphs or list entries produce no entries. Requests whose maximum size exceeds 10,000 words or items show a warning instead of allocating excessive content.

`seed` is empty by default, so each generation draws fresh random values. Supply an integer, including zero, for repeatable output. Equal seeds and settings produce equal results across components and reloads. Changing a local attribute regenerates the content; changing presentation attributes such as `lang` does not. The public `regenerate()` method repeats generation without changing settings.

The component and the Markdown extension use the same generator from `@tp/tp-utilities/lorem`. It produces native HTML directly. Tests compare seeded results for all six output types. The generated text replaces the child content and remains pseudo-Latin regardless of `lang`. Replace it with meaningful content before publishing.

### Programming

#### Programming notes

Set `type`, `length`, `wordsPerSentence`, `sentencesPerParagraph` or `seed` to update the content. Consecutive attribute changes are grouped into one render. Call `regenerate()` for an immediate refresh; with a fixed seed, the same output is reproduced.

#### From a programming language

Each program displays the **Basic usage** example for `tp-lorem-ipsum`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/lorem-ipsum/lorem-ipsum.js"></script>
  ```

import
: ```js
  import "/path/to/components/lorem-ipsum/lorem-ipsum.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/lorem-ipsum/lorem-ipsum.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/lorem-ipsum/examples/examples.html" }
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
@tp-dependency tp-callout
@summary Callout component for highlighted contextual content.
-->

- [`<tp-base>`](#/components/base/index.md) : Shared base class for tp-* components.
- [`<tp-callout>`](#/components/callout/index.md) : Callout component for highlighted contextual content.

### External

<!--
@credit tp-utilities https://www.npmjs.com/package/@tp/tp-utilities
@summary Shared parsers, games and rendering utilities.
-->

- [tp-utilities](https://www.npmjs.com/package/@tp/tp-utilities) : Shared parsers, games and rendering utilities.
<!-- tp-docgen:dependencies:end -->
