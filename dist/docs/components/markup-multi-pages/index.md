<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="markup-multi-pages" library="components" size="1.25em"></tp-icon> Markup multi-pages

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-markup-multi-pages>` element presents documents in multiple markup languages with navigation between pages.

<!-- tp-docgen:introduction:start -->
<tp-iframe src="/docs/components/markup-multi-pages/examples/introduction-frame.html" title="tp-markup-multi-pages — Basic usage" style="display: flow-root; inline-size: auto; height: 32rem;"></tp-iframe>
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-markup-multi-pages" src="/docs/components/markup-multi-pages/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::::: tp-tabs
no content
: ```html
  <tp-markup-multi-pages></tp-markup-multi-pages>
  ```

value attribute
: This component does not use a `value` attribute for initial content.

internal HTML
: This component does not use child HTML for its initial content.

internal script
: This component does not read its initial content from an internal script.

external file
: ```html
  <tp-markup-multi-pages repository="/docs/components/markup-multi-pages/docs"></tp-markup-multi-pages>
  ```

  The `repository` directory supplies the guide’s documents.

Javascript API
: ```js
  import "/components/markup-multi-pages/markup-multi-pages.js";

  const component = document.createElement("tp-markup-multi-pages");
  component.setAttribute("repository", "/docs/components/markup-multi-pages/docs");
  document.body.append(component);
  ```
:::::

### Initial configuration

- To continue numbering across pages in sidebar order, add `numbering`. To select series and their scopes, supply a JSON mapping, for example `numbering='{"section":{},"figure":{},"exercise":{"within":false}}'`. A direct link uses the same numbers as sequential navigation.
- To retain a legacy brand setting, set `brand` to the legacy preset; use the toolbar to change the appearance.
- To link the toolbar to the source repository, set `git` to the repository URL.
- To title the document toolbar, set `label` to the title text.
- To offer a choice of document languages, set `langs` to comma-separated language codes such as `en,fr`.
- To customize the toolbar logo, set `logo` to a TP icon name or SVG URL.
- To choose where the toolbar logo links, set `logo-href` to the destination URL.
- To open the navigation sidebar, add the boolean `menu` attribute.
- To load the documentation, set `repository` to the directory path.
- To retain a legacy theme setting, set `theme` to the legacy preset; use the toolbar to change the appearance.
- To choose the toolbar controls, set `toolbar` to a comma-separated list of control names.
- To use a specific API manifest for component help, set `data-tp-help-src` to the manifest URL.
- To resolve relative help links against a source document, set `data-tp-markdown-source` to the document URL.
- To control the text direction, set `dir` to `ltr`, `rtl` or `auto`.
- To identify the language of the component content, set `lang` to a language tag such as `fr`.
- To make matching sections collapsible, set `data-tp-collapsible` to a heading selector such as `h2,h3`.

### Keyboard shortcuts

<kbd>Mod</kbd> means <kbd>Ctrl</kbd> on Windows and Linux, or <kbd>Cmd</kbd> on macOS.

- To scroll to the next result, wrapping to the first, press <kbd>Enter</kbd> in sidebar search.
- To close and clear search, then return focus to its button, press <kbd>Escape</kbd> in sidebar search.
- To select the focused annotation target, press <kbd>Enter</kbd> in target selection mode.
- To cancel annotation target selection, press <kbd>Escape</kbd>.

### Authoring

For HTML pages, including pre-rendered Markdown pages, component definitions and `tp-math` formulas are prepared before the content is displayed. This avoids showing raw mathematical notation followed by successive layout shifts. Formula updates remain interactive after the page is displayed.

Use `<tp-markup-multi-pages>` as shown below.

```html
<tp-markup-multi-pages repository="/docs/components/markup-multi-pages/docs"></tp-markup-multi-pages>
```

#### Configuration

The language selector appears only when `langs` declares at least two distinct comma-separated language codes (for example, `langs="fr,en"`). Without `langs`, or with a single language, it stays hidden. Changes to `langs` update the selector immediately; translation-file availability does not control its visibility.

Select **Code** to edit the original source in a side drawer. **Play** renders the draft in the page using its original language, even when the published page is pre-rendered HTML. **Reset** restores the original source and the published view. **Save as** saves a local copy of the current draft without changing the site.

Closing the drawer keeps your edits. Drafts and applied previews are stored separately for each page until you reload the document. Use `playSource()` and `resetSource()` for the same actions from JavaScript.

The default toolbar places Search, Clock, Language (only when multiple languages are declared), Color, Theme and Fullscreen on the right, and Home, Menu, Save as ZIP, Code, Calculator and Personal annotations on the left, in that order. The document title stays between these groups.

Set `logo="/docs/medias/logos/logo-tp.svg"` to display a `tp-icon` at the start of the toolbar, at the default icon-button size (`2em`). Changing the attribute updates the logo; removing it or setting it to an empty value hides it. The logo is decorative and has no click action. Single-page documents also require the `toolbar` attribute.

Repository paths starting with `./` or `../` resolve relative to the document base URL, including when deployed under a subdirectory. Root paths such as `/docs` remain rooted at the site origin.

#### Toolbar selection

Set `toolbar="home,menu,code,theme,fullscreen"` to select the visible commands. Supported names are `home`, `menu`, `search`, `zip`, `code`, `calc`, `postit`, `clock`, `lang`, `color`, `theme`, `screen` and `fullscreen`. Names are comma-separated and case-insensitive; duplicates and unknown names are ignored. Controls keep their standard order.

Use `toolbar="zip"` to show only **Save as ZIP**, or `toolbar="zip,code"` for both source commands. The public method `saveArchive()` opens the same file picker. The archive preserves local paths and includes the entry page, document sources, pending edits and local resources. External sites and the TP runtime are excluded.

**Recommended layout.** Keep all authored content under `public/docs/`, including pages, translations, `figures/`, `data/`, styles and attachments. Use relative links between files. Keep the application entry point `index.html` at the project root.

Add `documentArchive()` from `@tp/tp-components/document-archive` to the Vite plugins to include every file under `public/docs/`, even if no page links to it. For existing layouts, `include` lists top-level public paths and `extraFiles` lists additional published files. Without this inventory the reader follows known document pages and recognizable resource references.

Unlike single-page documents, omitting `toolbar` keeps the complete multi-page toolbar for backward compatibility. An empty value also enables every command; `toolbar="none"` hides all commands. The title, logo and repository link remain available. The language selector additionally requires at least two configured languages. Changing the attribute updates visibility without reloading the current page or resetting the sidebar.

#### Local navigation bar

An optional `navbar` file supplies a list of links displayed directly as buttons on the right of the main toolbar, before the vertical `tp-divider` and global controls. Authored `tp-button` and `tp-icon-button` elements are preserved; ordinary links become `tp-button` elements. No menu or list wrapper is added to the toolbar. Use `navbar.md`, `navbar.adoc`, `navbar.rst` or `navbar.html`, matching the document format. Both ordered and unordered lists are accepted. A missing file or a file without a list adds no controls.

Place it at the root of `repository`, beside `sidebar` and `cover`. Internal document links use the existing page navigation and remain available on every page. Changing the repository reloads the navbar.

For a Markdown navbar:

```markdown
- [Playlist](playlist/playlist.md)
- [Scores](partitions/partitions.md)
```

#### Linked toolbar logo

Use `logo="logo.svg"` with `logo-href="https://example.org/"` to display the logo as a borderless `tp-button`, with a fixed height of `2em` and a width that follows the logo’s proportions, that opens the associated website in the current tab. Relative destinations resolve against the page URL. When `logo-href` is omitted or empty, it defaults to `./` (the current directory). An invalid or non-HTTP(S) destination leaves the logo visible but inactive. Both attributes update immediately. Single-page documents also require `toolbar` to display the toolbar.

The `logo` attribute accepts an icon name from the `tp` library, such as `logo="logo-tp"`, or an SVG URL. An empty value hides the logo.

#### Collapsible sections

Set a default heading selector for every page on the reader in `index.html`.

```html
<tp-markup-multi-pages repository="./docs" data-tp-collapsible="h2"></tp-markup-multi-pages>
```

A page can override this default with a declaration near the beginning of its content. Use `<template data-tp-collapsible=""></template>` to disable folding for that page.

```html
<template data-tp-collapsible="h2"></template>

<h2 id="figures">Figures</h2>
<p>Figures in this book</p>

<h2 id="tables">Tables</h2>
<p>Tables in this book</p>
```

The reader puts each matching heading in a native `summary` and groups its following siblings up to the next heading of the same or higher level. Sections start closed. Add `open` to the template to expand them initially. Use `h2,h3` for nested sections or `h2:not(.fixed)` to leave selected headings visible. The selector applies to headings in the rendered document. Numbering and the local table of contents keep the original headings. Following a fragment or selecting a search result opens the enclosing sections.

#### Continuous numbering across pages

When the reader enables section numbering, the sidebar automatically prefixes page links with the first `h1` number and fragment links with the target heading number. Appendix letters follow the same counters. Unnumbered headings keep their original link text. Write the sidebar titles without numbers. The reader indexes the pages in the background using the global list cache.

Set the reader’s `numbering` attribute to share counters in sidebar order. For example:

```html
<tp-markup-multi-pages repository="./course"
  numbering='{"section":{"start":5},"figure":{},"exercise":{"within":false}}'>
</tp-markup-multi-pages>
```

If chapter 5 ends with Figure 5.2, a continuation page starting at h2 receives Figure 5.3. The next h1 starts chapter 6 and Figure 6.1. Exercises marked with `data-numbering="exercise"` continue across both chapters. A bare `numbering` enables all built-in series. Opening a chapter directly loads preceding pages as needed and yields the same numbers.

[Automatic document numbering](../../appendices/automatic-numbering.md#continuous-numbering-across-pages)

#### Internal links and browser history

Internal links to a section, another page, or a section on another page create browser history entries. Sidebar links and the Home, Previous page and Next page controls use the same history. Back restores the previous page and reading position; Forward returns to the destination. This also works when the guide is embedded in another document, without changing the parent document’s address.

The reading position is also saved when leaving the document for another site or guide. Repeated Back and Forward actions restore the full page URL, including its anchor, and the last horizontal and vertical reading position. A saved reading position takes precedence over the initial anchor location. This is automatic; no page-specific script or attribute is required. Pages visited internally before leaving also retain their saved positions after the document reloads. Each multi-pages instance has its own saved position. Give instances stable, unique IDs if their order can change between visits.

Restoration follows asynchronous content layout and stops as soon as the reader scrolls, touches, clicks or types, so later rendering cannot pull the reader back. It preserves reading navigation, not arbitrary unsaved editor state. See the [cross-browser reading-history verification](../../appendices/multi-pages-reading-history.md) for tested scenarios, measured positions and reproduction commands.

For an embedded guide, the current local page and fragment are also restored after a full-document return. Its navigation leaves the parent URL unchanged, and both reading panels keep their own scroll positions. Use a unique stable `id` for each guide. See the [nested-guide browser verification](../../appendices/multi-pages-nested-history.md).

#### Keeping the current page visible

The navigation tree automatically opens the branches leading to the current page and scrolls the sidebar just enough to keep its selected link visible. This also applies to direct links, browser history, reopening the menu and resizing the sidebar. Other branches opened by the reader stay open, and the reading pane is not scrolled by this adjustment.

#### Search across pages

Open **Search documentation** in the toolbar or press **Ctrl+K** (**Cmd+K** on macOS). Type a page or section title, use **Alt+↓** or **Alt+↑** to select a result and press **Enter** to navigate. Use **↑** and **↓** to recall earlier searches in this tab. The clear button erases the field. **Escape** closes the search. The sidebar has its own title filter.

The toolbar reads `search-index.json` beside the sidebar on first use. Page titles remain searchable when the index is absent. The `tp-components` development and build commands generate these files automatically. For a separate publication, run `node scripts/generate-document-search.mjs <publication-directory>` from the package checkout before deploying the documents.

### Programming

#### From a programming language

Each program displays the **Basic usage** example for `tp-markup-multi-pages`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/markup-multi-pages/markup-multi-pages.js"></script>
  ```

import
: ```js
  import "/path/to/components/markup-multi-pages/markup-multi-pages.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/markup-multi-pages/markup-multi-pages.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/markup-multi-pages/examples/examples.html" }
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
@tp-dependency tp-calculator
@summary Provides a scientific calculator with an editable expression and degree/radian modes.
-->
<!--
@tp-dependency tp-clock
@summary Live clock component with digital or analogic display and date tooltip.
-->
<!--
@tp-dependency tp-color
@summary Brand color preset controller scoped to the containing element.
-->
<!--
@tp-dependency tp-divider
@summary Visual separator for menus, dropdowns, toolbars, and layouts.
-->
<!--
@tp-dependency tp-drawer
@summary Drawer overlay component.
-->
<!--
@tp-dependency tp-fullscreen
@summary Fullscreen controller button.
-->
<!--
@tp-dependency tp-global-listof
@summary Lists labelled elements across the pages of a multi-page document, with links to their pages and anchors.
-->
<!--
@tp-dependency tp-icon
@summary SVG icon component with inline, URL, and registry sources.
-->
<!--
@tp-dependency tp-icon-button
@summary Accessible icon button component.
-->
<!--
@tp-dependency tp-lang
@summary Documentation language selector.
-->
<!--
@tp-dependency tp-post-it-editor
@summary Creates and edits persistent personal annotations attached to document elements.
-->
<!--
@tp-dependency tp-screen
@summary Responsive page preview in selectable device viewports.
-->
<!--
@tp-dependency tp-source
@summary Source repository link button.
-->
<!--
@tp-dependency tp-splitter
@summary Splitter component with two resizable panels.
-->
<!--
@tp-dependency tp-textfield
@summary Single-line and automatically growing multiline text field.
-->
<!--
@tp-dependency tp-theme
@summary Parent-scoped light/dark/auto theme controller with embedded UI.
-->
<!--
@tp-dependency tp-toolbar
@summary Sticky toolbar with start / center / end sections,
-->
<!--
@tp-dependency tp-tree
@summary Generic tree component for interactive hierarchical editing.
-->

- [`<tp-base>`](#/components/base/index.md) : Shared base class for tp-* components.
- [`<tp-button>`](#/components/button/index.md) : Button component that supports native button and link rendering.
- [`<tp-calculator>`](#/components/calculator/index.md) : Provides a scientific calculator with an editable expression and degree/radian modes.
- [`<tp-clock>`](#/components/clock/index.md) : Live clock component with digital or analogic display and date tooltip.
- [`<tp-color>`](#/components/color/index.md) : Brand color preset controller scoped to the containing element.
- [`<tp-divider>`](#/components/divider/index.md) : Visual separator for menus, dropdowns, toolbars, and layouts.
- [`<tp-drawer>`](#/components/drawer/index.md) : Drawer overlay component.
- [`<tp-fullscreen>`](#/components/fullscreen/index.md) : Fullscreen controller button.
- [`<tp-global-listof>`](#/components/global-listof/index.md) : Lists labelled elements across the pages of a multi-page document, with links to their pages and anchors.
- [`<tp-icon>`](#/components/icon/index.md) : SVG icon component with inline, URL, and registry sources.
- [`<tp-icon-button>`](#/components/icon-button/index.md) : Accessible icon button component.
- [`<tp-lang>`](#/components/lang/index.md) : Documentation language selector.
- [`<tp-post-it-editor>`](#/components/post-it-editor/index.md) : Creates and edits persistent personal annotations attached to document elements.
- [`<tp-screen>`](#/components/screen/index.md) : Responsive page preview in selectable device viewports.
- [`<tp-source>`](#/components/source/index.md) : Source repository link button.
- [`<tp-splitter>`](#/components/splitter/index.md) : Splitter component with two resizable panels.
- [`<tp-textfield>`](#/components/textfield/index.md) : Single-line and automatically growing multiline text field.
- [`<tp-theme>`](#/components/theme/index.md) : Parent-scoped light/dark/auto theme controller with embedded UI.
- [`<tp-toolbar>`](#/components/toolbar/index.md) : Sticky toolbar with start / center / end sections,
- [`<tp-tree>`](#/components/tree/index.md) : Generic tree component for interactive hierarchical editing.

| Loaded on demand | Role |
| --- | --- |
| [`<tp-asciidoc>`](#/components/asciidoc/index.md) | Semantic AsciiDoc rendering component. |
| [`<tp-code-editor>`](#/components/code-editor/index.md) | CodeMirror-based code editor component. |
| [`<tp-copy-code>`](#/components/copy-code/index.md) | Copy-to-clipboard button component. |
| [`<tp-latex>`](#/components/latex/index.md) | Renders LaTeX documents and Beamer presentations with interactive components, MathJax formulas and TikZ figures. |
| [`<tp-markdown>`](#/components/markdown/index.md) | Markdown rendering component. |
| [`<tp-math>`](#/components/math/index.md) | Displays mathematical expressions as inline formulas or separate equations. |
| [`<tp-restructuredtext>`](#/components/restructuredtext/index.md) | reStructuredText rendering component. |

### External

<!--
@credit tp-utilities https://www.npmjs.com/package/@tp/tp-utilities
@summary Shared parsers, games and rendering utilities.
-->

- [tp-utilities](https://www.npmjs.com/package/@tp/tp-utilities) : Shared parsers, games and rendering utilities.
<!-- tp-docgen:dependencies:end -->
