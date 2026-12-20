<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="markup-single-page" library="components" size="1.25em"></tp-icon> Markup single-page

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-markup-single-page>` element renders one Markdown, AsciiDoc, reStructuredText, LaTeX or HTML document.

<!-- tp-docgen:introduction:start -->
``` raw html
<tp-markup-single-page>
  <script type="tp/markdown">
## A short guide

This document is rendered as a single page.

### Getting started

- Read the introduction
- Try a component
  </script>
</tp-markup-single-page>
```
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-markup-single-page" src="/docs/components/markup-single-page/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::: tp-tabs
no content
: ```html
  <tp-markup-single-page></tp-markup-single-page>
  ```

value attribute
: This component does not use a `value` attribute for initial content.

internal HTML
: Use an internal script for inline source. The next tab shows the accepted script type.

internal script
: ```html
  <tp-markup-single-page>
    <script type="tp/markdown">
  ## A short guide
  
  This document is rendered as a single page.
  
  ### Getting started
  
  - Read the introduction
  - Try a component
    </script>
  </tp-markup-single-page>
  ```

  The component also accepts `tp/markup-single-page` and `tp/tp-markup-single-page`.

external file
: ```html
  <tp-markup-single-page src="/docs/components/markup-single-page/examples/initial-content.md"></tp-markup-single-page>
  ```

Javascript API
: ```js
  import "/components/markup-single-page/markup-single-page.js";

  const component = document.createElement("tp-markup-single-page");
  const script = document.createElement("script");
  script.setAttribute("type", "tp/markdown");
  script.textContent = "## A short guide\n\nThis document is rendered as a single page.\n\n### Getting started\n\n- Read the introduction\n- Try a component";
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

The toolbar is hidden by default. Add `toolbar` (or `toolbar=""`) to display all available controls, or give a comma-separated selection. The toolbar updates immediately without reloading the document. Unknown names and duplicates are ignored.

```html
<tp-markup-single-page src="guide.md" toolbar="code,calc,postit,theme,fullscreen" label="My document"></tp-markup-single-page>
```

Set `git="https://github.com/owner/repository"` to add a repository button at the start of the toolbar, before Code. It opens the repository in a new tab. This button is independent of the selection in `toolbar`; an absent or empty `git` hides it. Without a toolbar, no repository button is displayed.

The left group contains `zip`, `code`, `calc`, `postit`; the right group contains `clock`, `lang`, `color`, `theme`, `fullscreen`, in that order regardless of the order in the attribute. Code opens the source editor. Calculator opens a separate drawer.

Use `toolbar="zip"` to show only **Save as ZIP**, or `toolbar="zip,code"` for both source commands. The public method `saveArchive()` opens the same file picker. The archive preserves local paths and includes the entry page, document sources, pending edits and local resources. External sites and the TP runtime are excluded.

**Recommended layout.** Keep all authored content under `public/docs/`, including pages, translations, `figures/`, `data/`, styles and attachments. Use relative links between files. Keep the application entry point `index.html` at the project root.

Add `documentArchive()` from `@tp/tp-components/document-archive` to the Vite plugins to include every file under `public/docs/`, even if no page links to it. For existing layouts, `include` lists top-level public paths and `extraFiles` lists additional published files. Without this inventory the reader follows known document pages and recognizable resource references.

Select **Code** to edit the original source in a side drawer. **Play** renders the draft in the page using its original language, even when the published page is pre-rendered HTML. **Reset** restores the original source and the published view. **Save as** saves a local copy of the current draft without changing the site.

Closing the drawer keeps your edits. Drafts and applied previews are stored separately for each page until you reload the document. Use `playSource()` and `resetSource()` for the same actions from JavaScript.

For translated external documents, provide `langs="en,fr,es"`. The first language uses the source directory (for example `guide.md`); the others use subdirectories with the same filename (`fr/guide.md`, `es/guide.md`). With no `langs`, only `en` is assumed and no translation requests are made. The language control is shown only when `lang` is selected and at least two versions are available. It is hidden for inline documents. A static server must return 404 for missing translation files instead of serving a fallback page.

#### Configuration

Set `logo="/docs/medias/logos/logo-tp.svg"` to display a `tp-icon` at the start of the toolbar, at the default icon-button size (`2em`). Changing the attribute updates the logo; removing it or setting it to an empty value hides it. The logo is decorative and has no click action. Single-page documents also require the `toolbar` attribute.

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

The `logo` attribute accepts an icon name from the `tp` library, such as `logo="logo-tp"`, or an SVG URL. An empty value hides the logo.

### Programming

#### From a programming language

Each program displays the **Basic usage** example for `tp-markup-single-page`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/markup-single-page/markup-single-page.js"></script>
  ```

import
: ```js
  import "/path/to/components/markup-single-page/markup-single-page.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/markup-single-page/markup-single-page.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/markup-single-page/examples/examples.html" }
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
@tp-dependency tp-divider
@summary Visual separator for menus, dropdowns, toolbars, and layouts.
-->
<!--
@tp-dependency tp-icon
@summary SVG icon component with inline, URL, and registry sources.
-->
<!--
@tp-dependency tp-icon-button
@summary Accessible icon button component.
-->

- [`<tp-base>`](#/components/base/index.md) : Shared base class for tp-* components.
- [`<tp-button>`](#/components/button/index.md) : Button component that supports native button and link rendering.
- [`<tp-divider>`](#/components/divider/index.md) : Visual separator for menus, dropdowns, toolbars, and layouts.
- [`<tp-icon>`](#/components/icon/index.md) : SVG icon component with inline, URL, and registry sources.
- [`<tp-icon-button>`](#/components/icon-button/index.md) : Accessible icon button component.

| Loaded on demand | Role |
| --- | --- |
| [`<tp-asciidoc>`](#/components/asciidoc/index.md) | Semantic AsciiDoc rendering component. |
| [`<tp-calculator>`](#/components/calculator/index.md) | Provides a scientific calculator with an editable expression and degree/radian modes. |
| [`<tp-clock>`](#/components/clock/index.md) | Live clock component with digital or analogic display and date tooltip. |
| [`<tp-code-editor>`](#/components/code-editor/index.md) | CodeMirror-based code editor component. |
| [`<tp-color>`](#/components/color/index.md) | Brand color preset controller scoped to the containing element. |
| [`<tp-drawer>`](#/components/drawer/index.md) | Drawer overlay component. |
| [`<tp-fullscreen>`](#/components/fullscreen/index.md) | Fullscreen controller button. |
| [`<tp-lang>`](#/components/lang/index.md) | Documentation language selector. |
| [`<tp-latex>`](#/components/latex/index.md) | Renders LaTeX documents and Beamer presentations with interactive components, MathJax formulas and TikZ figures. |
| [`<tp-markdown>`](#/components/markdown/index.md) | Markdown rendering component. |
| [`<tp-post-it-editor>`](#/components/post-it-editor/index.md) | Creates and edits persistent personal annotations attached to document elements. |
| [`<tp-restructuredtext>`](#/components/restructuredtext/index.md) | reStructuredText rendering component. |
| [`<tp-screen>`](#/components/screen/index.md) | Responsive page preview in selectable device viewports. |
| [`<tp-source>`](#/components/source/index.md) | Source repository link button. |
| [`<tp-theme>`](#/components/theme/index.md) | Parent-scoped light/dark/auto theme controller with embedded UI. |
| [`<tp-toolbar>`](#/components/toolbar/index.md) | Sticky toolbar with start / center / end sections, |

### External

<!--
@credit tp-utilities https://www.npmjs.com/package/@tp/tp-utilities
@summary Shared parsers, games and rendering utilities.
-->

- [tp-utilities](https://www.npmjs.com/package/@tp/tp-utilities) : Shared parsers, games and rendering utilities.
<!-- tp-docgen:dependencies:end -->
