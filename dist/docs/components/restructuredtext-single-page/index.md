<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="restructuredtext-single-page" library="components" size="1.25em"></tp-icon> reStructuredText single-page

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-restructuredtext-single-page>` element displays a single reStructuredText document.

<!-- tp-docgen:introduction:start -->
``` raw html
<tp-restructuredtext-single-page>
  <script type="tp/restructuredtext">
A short guide
========================================

This document is rendered as a single page.

Getting started
----------------------------------------

* Read the introduction
* Try a component
  </script>
</tp-restructuredtext-single-page>
```
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-restructuredtext-single-page" src="/docs/components/restructuredtext-single-page/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::: tp-tabs
no content
: ```html
  <tp-restructuredtext-single-page></tp-restructuredtext-single-page>
  ```

value attribute
: This component does not use a `value` attribute for initial content.

internal HTML
: Use an internal script for inline source. The next tab shows the accepted script type.

internal script
: ```html
  <tp-restructuredtext-single-page>
    <script type="tp/restructuredtext">
  A short guide
  ========================================
  
  This document is rendered as a single page.
  
  Getting started
  ----------------------------------------
  
  * Read the introduction
  * Try a component
    </script>
  </tp-restructuredtext-single-page>
  ```

  The component also accepts `tp/restructuredtext-single-page` and `tp/tp-restructuredtext-single-page`.

external file
: ```html
  <tp-restructuredtext-single-page src="/docs/components/restructuredtext-single-page/examples/initial-content.rst"></tp-restructuredtext-single-page>
  ```

Javascript API
: ```js
  import "/components/restructuredtext-single-page/restructuredtext-single-page.js";

  const component = document.createElement("tp-restructuredtext-single-page");
  const script = document.createElement("script");
  script.setAttribute("type", "tp/restructuredtext");
  script.textContent = "A short guide\n========================================\n\nThis document is rendered as a single page.\n\nGetting started\n----------------------------------------\n\n* Read the introduction\n* Try a component";
  component.append(script);
  document.body.append(component);
  ```
:::

### Initial configuration

- To link the toolbar to the source repository, set `git` to the repository URL.
- To title the toolbar, set `label` to the title text.
- To offer a choice of document languages, set `langs` to comma-separated language codes such as `en,fr`.
- To customize the toolbar logo, set `logo` to a TP icon name or SVG URL.
- To choose where the toolbar logo links, set `logo-href` to the destination URL.
- To load a document using its file extension to select the renderer, set `src` to its URL.
- To choose the toolbar controls, set `toolbar` to a comma-separated list of control names.
- To use a specific API manifest for component help, set `data-tp-help-src` to the manifest URL.
- To resolve relative help links against a source document, set `data-tp-markdown-source` to the document URL.
- To control the text direction, set `dir` to `ltr`, `rtl` or `auto`.
- To identify the language of the component content, set `lang` to a language tag such as `fr`.

### Keyboard shortcuts

<kbd>Mod</kbd> means <kbd>Ctrl</kbd> on Windows and Linux, or <kbd>Cmd</kbd> on macOS.

- To select the focused annotation target, press <kbd>Enter</kbd> in target selection mode.
- To cancel annotation target selection, press <kbd>Escape</kbd>.

### Authoring

Use `label="My document"` to display a title in the center of the toolbar. Its default is an empty string. Changing or removing the label updates only the title, without reloading the document or closing its tools. Without a toolbar, the label is not displayed.

Omit `toolbar` to hide the toolbar. Add `toolbar` or `toolbar=""` to show [Tools](../tools/index.md) on the left and [Controllers](../control/index.md) on the right, with both menus closed and no buttons selected. A nonempty list preselects commands and disables every unlisted tool. **All tools** changes only enabled choices. Controller choices remain independent.

```html
<tp-restructuredtext-single-page src="guide.rst" toolbar="code,calc,postit,theme,fullscreen" label="My document"></tp-restructuredtext-single-page>
```

Set `git="https://github.com/owner/repository"` to choose the destination of Sources. Include `sources` when specifying a nonempty toolbar list.

Tools accepts `sources`, `calculator` (or `calc`), `post-it` (or `postit`), `code` and `zip`. Controllers accepts `clock`, `lang`, `dir`, `color`, `theme`, `screen` and `fullscreen`. Each menu appears when the list includes its name (`tools` or `controls`) or one of its commands.

Use `toolbar="zip"` to enable only **Save as ZIP** in Tools, or `toolbar="zip,code"` for both source commands. The public method `saveArchive()` opens the same file picker. The archive preserves local paths and includes the entry page, document sources, pending edits and local resources. External sites and the TP runtime are excluded.

**Recommended layout.** Keep all authored content under `public/docs/`, including pages, translations, `figures/`, `data/`, styles and attachments. Use relative links between files. Keep the application entry point `index.html` at the project root.

Add `documentArchive()` from `@tp/tp-components/document-archive` to the Vite plugins to include every file under `public/docs/`, even if no page links to it. For existing layouts, `include` lists top-level public paths and `extraFiles` lists additional published files. Without this inventory the reader follows known document pages and recognizable resource references.

For translated external documents, provide `langs="en,fr,es"`. The first language uses the source directory (for example `guide.md`); the others use subdirectories with the same filename (`fr/guide.md`, `es/guide.md`). With no `langs`, only `en` is assumed and no translation requests are made. The language control is shown only when `lang` is selected and at least two versions are available. It is hidden for inline documents. A static server must return 404 for missing translation files instead of serving a fallback page.

#### Local navigation bar

An optional `navbar` file supplies a list of links displayed directly as buttons on the right of the main toolbar, before the vertical `tp-divider` and global controls. Authored `tp-button` and `tp-icon-button` elements are preserved; ordinary links become `tp-button` elements. No menu or list wrapper is added to the toolbar. Use `navbar.md`, `navbar.adoc`, `navbar.rst` or `navbar.html`, matching the document format. Both ordered and unordered lists are accepted. A missing file or a file without a list adds no controls.

Place it beside the `src` document (or beside the host page for inline content). Enable `toolbar` to show it. Links resolve relative to the navbar file. Changing the source or recreating the toolbar reloads the navbar.

For a Markdown navbar:

```markdown
- [Playlist](playlist/playlist.md)
- [Scores](partitions/partitions.md)
```

#### Linked toolbar logo

Use `logo="logo.svg"` with `logo-href="https://example.org/"` to display the logo as a borderless `tp-button`, with a fixed height of `2em` and a width that follows the logo’s proportions, that opens the associated website in the current tab. Relative destinations resolve against the page URL. When `logo-href` is omitted or empty, it defaults to `./` (the current directory). An invalid or non-HTTP(S) destination leaves the logo visible but inactive. Both attributes update immediately. Single-page documents also require `toolbar` to display the toolbar.

### Programming

#### From a programming language

Each program displays the **Basic usage** example for `tp-restructuredtext-single-page`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/restructuredtext-single-page/restructuredtext-single-page.js"></script>
  ```

import
: ```js
  import "/path/to/components/restructuredtext-single-page/restructuredtext-single-page.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/restructuredtext-single-page/restructuredtext-single-page.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/restructuredtext-single-page/examples/examples.html" }
:::

<!-- -->
<!-- tp-docgen:dependencies:start -->
## Dependencies

All tp-components and external tools used by this component are loaded automatically by this component if they have not already been loaded by another component.

### Internal

<!--
@tp-dependency tp-markup-single-page
@summary Single-page renderer selecting HTML, Markdown, AsciiDoc or reStructuredText.
-->

- [`<tp-markup-single-page>`](#/components/markup-single-page/index.md) : Single-page renderer selecting HTML, Markdown, AsciiDoc or reStructuredText.

### External

<!--
@summary No external dependency.
-->
No external dependency
<!-- tp-docgen:dependencies:end -->
