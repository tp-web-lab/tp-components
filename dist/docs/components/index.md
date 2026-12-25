# Components

<tp-toc position="end" expand-all></tp-toc>

Each component in the `tp-components` library is a [custom element](https://developer.mozilla.org/en-US/docs/Web/API/Web_components/Using_custom_elements) that complies with HTML standards.
It is used just like any standard HTML element and inserts its content into the main [%DOM] tree ([lightDOM](/docs/appendices/dom/index.md)).

[%DOM]: **DOM**: **D**ocument **O**bject **M**odel. The DOM represents a document as a logical tree. Each branch of the tree ends in a node, and each node contains objects. The DOM’s methods allow the tree to be accessed programmatically. They enable the structure, style or content of the document to be modified.


The components in the `tp-components` library are grouped by their primary purpose. Every documented component appears once in the tables below.

| Theme | Components | Use it for |
| --- | ---: | --- |
| [Base](#base) | 2 | Shared foundations used to build higher-level components. |
| [Controllers](#controllers) | 7 | Direction, color, language, fullscreen, and theme controls. |
| [Documentations](#documentations) | 35 | Component guides, single-page and multi-page documents, references and slides. |
| [Editors](#editors) | 8 | Interactive editors for code, prose, graphs, and spreadsheets. |
| [Feedbacks](#feedbacks) | 3 | Status, messages, and runtime feedback. |
| [Files](#files) | 4 | File trees, file systems, includes, and embedded documents. |
| [Forms](#forms) | 13 | Buttons and reusable form controls. |
| [Games](#games) | 18 | Puzzle and game activities. |
| [Layouts](#layouts) | 21 | Page structure, spacing, alignment, and responsive composition. |
| [Markup Languages](#markup-languages) | 5 | Markup-language rendering components. |
| [Math](#math) | 2 | Mathematical expressions, theorems and proofs. |
| [Medias](#medias) | 11 | Audio and video playback, recording, image comparison, media export and speech tools. |
| [Overlays](#overlays) | 9 | Dialogs, menus, popovers, and floating contextual content. |
| [Pickers](#pickers) | 6 | Visual selection of colors, emoji, formulas, icons, and symbols. |
| [Plots](#plots) | 8 | Geometric constructions, programmatic drawing and mathematical plotting. |
| [Programming](#programming) | 54 | Components in the Programming family. |
| [Questions](#questions) | 27 | Quizzes and programming exercises using viewers or playgrounds. |
| [Simulators](#simulators) | 10 | Interactive automata, circuits, optics, and query simulations. |
| [Time](#time) | 4 | Clocks, alarms, timers, and chronometers. |
| [Tools](#tools) | 6 | Repository links, calculations, annotations, source views and ZIP downloads. |
| [Utilities](#utilities) | 12 | Reusable interaction and content helpers. |
| **Total** | **265** | |
[Classification of the components in `tp-components` by main themes]

## Base

| Component | Description |
| --- | --- |
| <tp-icon name="base" library="components" size="1.25em"></tp-icon> [`<tp-base>`](base/index.md) | Shared base class and custom element foundation for `tp-*` components. |
| <tp-icon name="question" library="components" size="1.25em"></tp-icon> [`<tp-question>`](question/index.md) | Semantic base container shared by interactive question components. |

## Controllers

| Component | Description |
| --- | --- |
| <tp-icon name="color" library="components" size="1.25em"></tp-icon> [`<tp-color>`](color/index.md) | Preset-based color controller. |
| <tp-icon name="control" library="components" size="1.25em"></tp-icon> [`<tp-control>`](control/index.md) | The custom `<tp-control>` element selects which interface controllers appear in a compact toolbar. |
| <tp-icon name="dir" library="components" size="1.25em"></tp-icon> [`<tp-dir>`](dir/index.md) | Parent-scoped reading-direction switcher. |
| <tp-icon name="fullscreen" library="components" size="1.25em"></tp-icon> [`<tp-fullscreen>`](fullscreen/index.md) | Fullscreen controller button scoped to its containing component. |
| <tp-icon name="lang" library="components" size="1.25em"></tp-icon> [`<tp-lang>`](lang/index.md) | Documentation language selector. |
| <tp-icon name="screen" library="components" size="1.25em"></tp-icon> [`<tp-screen>`](screen/index.md) | Open an independent page preview and switch among six viewport presets. The iframe uses the selected width and height in CSS pixels, so media queries and viewport units respond to that device size. The preview scales down visually when needed to fit the available space. Changing devices preserves the loaded page and its local state. |
| <tp-icon name="theme" library="components" size="1.25em"></tp-icon> [`<tp-theme>`](theme/index.md) | Parent-scoped theme switcher. |

## Documentations

| Component | Description |
| --- | --- |
| <tp-icon name="asciidoc-multi-pages" library="components" size="1.25em"></tp-icon> [`<tp-asciidoc-multi-pages>`](asciidoc-multi-pages/index.md) | Renders a navigable repository with tp-asciidoc. |
| <tp-icon name="asciidoc-multi-slides" library="components" size="1.25em"></tp-icon> [`<tp-asciidoc-multi-slides>`](asciidoc-multi-slides/index.md) | Navigable repository of AsciiDoc slides. |
| <tp-icon name="asciidoc-single-page" library="components" size="1.25em"></tp-icon> [`<tp-asciidoc-single-page>`](asciidoc-single-page/index.md) | Renders one document with tp-asciidoc. |
| <tp-icon name="beamer" library="components" size="1.25em"></tp-icon> [`<tp-beamer>`](beamer/index.md) | The custom `<tp-beamer>` element displays a Beamer presentation with slide and overlay navigation. |
| <tp-icon name="biblio" library="components" size="1.25em"></tp-icon> [`<tp-biblio>`](biblio/index.md) | Defines a hidden bibliography entry for reference tooltips and generated lists. |
| <tp-icon name="bibtex" library="components" size="1.25em"></tp-icon> [`<tp-bibtex>`](bibtex/index.md) | The custom `<tp-bibtex>` element converts BibTeX or CSL-JSON entries into tp-biblio or standard LaTeX bibliography source code. |
| <tp-icon name="component-api" library="components" size="1.25em"></tp-icon> [`<tp-component-api>`](component-api/index.md) | The custom `<tp-component-api>` element displays the generated TypeDoc page for a component. |
| <tp-icon name="component-doc" library="components" size="1.25em"></tp-icon> [`<tp-component-doc>`](component-doc/index.md) | The custom `<tp-component-doc>` element displays the reference for a component or one selected section. |
| <tp-icon name="component-editor" library="components" size="1.25em"></tp-icon> [`<tp-component-editor>`](component-editor/index.md) | The custom `<tp-component-editor>` element lets authors configure a component and preview their changes. |
| <tp-icon name="component-viewer" library="components" size="1.25em"></tp-icon> [`<tp-component-viewer>`](component-viewer/index.md) | The custom `<tp-component-viewer>` element documents a component and lets readers try its attributes on a live example. |
| <tp-icon name="equanum" library="components" size="1.25em"></tp-icon> [`<tp-equanum>`](equanum/index.md) | The custom `<tp-equanum>` element associates an equation with its number and reference previews. |
| <tp-icon name="global-listof" library="components" size="1.25em"></tp-icon> [`<tp-global-listof>`](global-listof/index.md) | The custom `<tp-global-listof>` element lists labelled elements across the pages of a multi-page document, with links to their pages and anchors. |
| <tp-icon name="glossary" library="components" size="1.25em"></tp-icon> [`<tp-glossary>`](glossary/index.md) | Defines a hidden glossary entry for reference tooltips and generated lists. |
| <tp-icon name="html-multi-pages" library="components" size="1.25em"></tp-icon> [`<tp-html-multi-pages>`](html-multi-pages/index.md) | Renders a navigable repository as native browser HTML. |
| <tp-icon name="html-multi-slides" library="components" size="1.25em"></tp-icon> [`<tp-html-multi-slides>`](html-multi-slides/index.md) | Navigable repository of native HTML slides. |
| <tp-icon name="html-single-page" library="components" size="1.25em"></tp-icon> [`<tp-html-single-page>`](html-single-page/index.md) | Inserts one HTML document using the browser renderer. |
| <tp-icon name="index" library="components" size="1.25em"></tp-icon> [`<tp-index>`](index/index.md) | The custom `<tp-index>` element defines an alphabetical index entry with optional descriptive content and links to its occurrences. |
| <tp-icon name="latex-multi-pages" library="components" size="1.25em"></tp-icon> [`<tp-latex-multi-pages>`](latex-multi-pages/index.md) | The custom `<tp-latex-multi-pages>` element presents LaTeX documents with navigation between pages. |
| <tp-icon name="latex-multi-slides" library="components" size="1.25em"></tp-icon> [`<tp-latex-multi-slides>`](latex-multi-slides/index.md) | The custom `<tp-latex-multi-slides>` element presents LaTeX documents as a slide deck. |
| <tp-icon name="latex-single-page" library="components" size="1.25em"></tp-icon> [`<tp-latex-single-page>`](latex-single-page/index.md) | The custom `<tp-latex-single-page>` element displays a single LaTeX document. |
| <tp-icon name="listof" library="components" size="1.25em"></tp-icon> [`<tp-listof>`](listof/index.md) | Builds a list of reference entries or links to labelled document elements. |
| <tp-icon name="markdown-multi-pages" library="components" size="1.25em"></tp-icon> [`<tp-markdown-multi-pages>`](markdown-multi-pages/index.md) | Renders a navigable repository of Markdown pages. |
| <tp-icon name="markdown-multi-slides" library="components" size="1.25em"></tp-icon> [`<tp-markdown-multi-slides>`](markdown-multi-slides/index.md) | Navigable repository of Markdown slides. |
| <tp-icon name="markdown-single-page" library="components" size="1.25em"></tp-icon> [`<tp-markdown-single-page>`](markdown-single-page/index.md) | Renders one document with tp-markdown |
| <tp-icon name="markup-multi-pages" library="components" size="1.25em"></tp-icon> [`<tp-markup-multi-pages>`](markup-multi-pages/index.md) | Renders navigable Markdown, AsciiDoc, reStructuredText and HTML pages, inspired by [docsify](https://docsify.js.org/). |
| <tp-icon name="markup-multi-slides" library="components" size="1.25em"></tp-icon> [`<tp-markup-multi-slides>`](markup-multi-slides/index.md) | Multi-format pages as a responsive slide deck. |
| <tp-icon name="markup-single-page" library="components" size="1.25em"></tp-icon> [`<tp-markup-single-page>`](markup-single-page/index.md) | Renders one Markdown, AsciiDoc, reStructuredText or HTML document. |
| <tp-icon name="note" library="components" size="1.25em"></tp-icon> [`<tp-note>`](note/index.md) | Defines a hidden HTML note for reference tooltips and generated lists. |
| <tp-icon name="ref" library="components" size="1.25em"></tp-icon> [`<tp-ref>`](ref/index.md) | Displays an inline reference with the corresponding HTML content in a tooltip. |
| <tp-icon name="restructuredtext-multi-pages" library="components" size="1.25em"></tp-icon> [`<tp-restructuredtext-multi-pages>`](restructuredtext-multi-pages/index.md) | Renders a navigable repository with tp-restructuredtext. |
| <tp-icon name="restructuredtext-multi-slides" library="components" size="1.25em"></tp-icon> [`<tp-restructuredtext-multi-slides>`](restructuredtext-multi-slides/index.md) | Navigable repository of reStructuredText slides. |
| <tp-icon name="restructuredtext-single-page" library="components" size="1.25em"></tp-icon> [`<tp-restructuredtext-single-page>`](restructuredtext-single-page/index.md) | Renders one document with tp-restructuredtext. |
| <tp-icon name="slide-control" library="components" size="1.25em"></tp-icon> [`<tp-slide-control>`](slide-control/index.md) | Selects the playback mode and shows or hides speaker notes. |
| <tp-icon name="slide-note" library="components" size="1.25em"></tp-icon> [`<tp-slide-note>`](slide-note/index.md) | Presents collapsible speaker notes above a presentation's mode menu. |
| <tp-icon name="toc" library="components" size="1.25em"></tp-icon> [`<tp-toc>`](toc/index.md) | Table of contents generated from the current page headings. |

## Editors

| Component | Description |
| --- | --- |
| <tp-icon name="code-comment" library="components" size="1.25em"></tp-icon> [`<tp-code-comment>`](code-comment/index.md) | Associates an ordered annotation list with numbered comments in a code editor. |
| <tp-icon name="code-editor" library="components" size="1.25em"></tp-icon> [`<tp-code-editor>`](code-editor/index.md) | [CodeMirror](https://codemirror.net)-based code editor. |
| <tp-icon name="diff-code-editor" library="components" size="1.25em"></tp-icon> [`<tp-diff-code-editor>`](diff-code-editor/index.md) | The custom `<tp-diff-code-editor>` element compares and edits two source documents side by side. |
| <tp-icon name="graph-editor" library="components" size="1.25em"></tp-icon> [`<tp-graph-editor>`](graph-editor/index.md) | Edits and animates domain-specific graphs. |
| <tp-icon name="post-it-editor" library="components" size="1.25em"></tp-icon> [`<tp-post-it-editor>`](post-it-editor/index.md) | Create and edits persistent personal annotations attached to document elements. |
| <tp-icon name="prose-editor" library="components" size="1.25em"></tp-icon> [`<tp-prose-editor>`](prose-editor/index.md) | [ProseMirror](https://prosemirror.net)-based rich text editor. |
| <tp-icon name="spreadsheet-editor" library="components" size="1.25em"></tp-icon> [`<tp-spreadsheet-editor>`](spreadsheet-editor/index.md) | Editable spreadsheet with Excel-style formulas powered by [Formula.js](https://formulajs.info). |
| <tp-icon name="table-editor" library="components" size="1.25em"></tp-icon> [`<tp-table-editor>`](table-editor/index.md) | The custom `<tp-table-editor>` element builds and edits tables and exports them as markup, spreadsheet data or images. |

## Feedbacks

| Component | Description |
| --- | --- |
| <tp-icon name="badge" library="components" size="1.25em"></tp-icon> [`<tp-badge>`](badge/index.md) | Compact status label. |
| <tp-icon name="callout" library="components" size="1.25em"></tp-icon> [`<tp-callout>`](callout/index.md) | Highlighted contextual content block. |
| <tp-icon name="console" library="components" size="1.25em"></tp-icon> [`<tp-console>`](console/index.md) | Visual console for playground output. |

## Files

| Component | Description |
| --- | --- |
| <tp-icon name="file-tree" library="components" size="1.25em"></tp-icon> [`<tp-file-tree>`](file-tree/index.md) |  A specialised tree structure for files and folders. |
| <tp-icon name="filesystem" library="components" size="1.25em"></tp-icon> [`<tp-filesystem>`](filesystem/index.md) | In-memory file system with a file tree UI. |
| <tp-icon name="iframe" library="components" size="1.25em"></tp-icon> [`<tp-iframe>`](iframe/index.md) | Controlled iframe component. |
| <tp-icon name="include" library="components" size="1.25em"></tp-icon> [`<tp-include>`](include/index.md) | Loads remote HTML into the light DOM. |

## Forms

| Component | Description |
| --- | --- |
| <tp-icon name="blank" library="components" size="1.25em"></tp-icon> [`<tp-blank>`](blank/index.md) | Displays a text, SVG or image answer in a focusable blank. |
| <tp-icon name="button" library="components" size="1.25em"></tp-icon> [`<tp-button>`](button/index.md) | Action button or navigation link with shared sizes, variants and loading states. |
| <tp-icon name="button-group" library="components" size="1.25em"></tp-icon> [`<tp-button-group>`](button-group/index.md) | TODO |
| <tp-icon name="checkbox-list" library="components" size="1.25em"></tp-icon> [`<tp-checkbox-list>`](checkbox-list/index.md) | Transforms list items into checkbox options. |
| <tp-icon name="datefield" library="components" size="1.25em"></tp-icon> [`<tp-datefield>`](datefield/index.md) | Native date field with labels, constraints, picker access, and clearing. |
| <tp-icon name="fill-blank" library="components" size="1.25em"></tp-icon> [`<tp-fill-blank>`](fill-blank/index.md) | Manages inline fields and rich blanks and exposes their values as `FormData`. |
| <tp-icon name="icon-button" library="components" size="1.25em"></tp-icon> [`<tp-icon-button>`](icon-button/index.md) | Button icon. |
| <tp-icon name="matching" library="components" size="1.25em"></tp-icon> [`<tp-matching>`](matching/index.md) | Associates rich content from two or more optionally titled lists without grading the groups. |
| <tp-icon name="mathfield" library="components" size="1.25em"></tp-icon> [`<tp-mathfield>`](mathfield/index.md) | Mathematical expression field with live LaTeX or AsciiMath rendering. |
| <tp-icon name="numberfield" library="components" size="1.25em"></tp-icon> [`<tp-numberfield>`](numberfield/index.md) | Numeric field with an optional native range slider. |
| <tp-icon name="radio-list" library="components" size="1.25em"></tp-icon> [`<tp-radio-list>`](radio-list/index.md) | Transforms list items into grouped radio options. |
| <tp-icon name="textfield" library="components" size="1.25em"></tp-icon> [`<tp-textfield>`](textfield/index.md) | Single-line and automatically growing multiline text field. |
| <tp-icon name="timefield" library="components" size="1.25em"></tp-icon> [`<tp-timefield>`](timefield/index.md) | Native time field with labels, constraints, picker access, and clearing. |

## Games

| Component | Description |
| --- | --- |
| <tp-icon name="binary" library="components" size="1.25em"></tp-icon> [`<tp-binary>`](binary/index.md) | Interactive Binary puzzle. |
| <tp-icon name="checkers" library="components" size="1.25em"></tp-icon> [`<tp-checkers>`](checkers/index.md) | International draughts positions and interactive endgames. |
| <tp-icon name="chess" library="components" size="1.25em"></tp-icon> [`<tp-chess>`](chess/index.md) | Chess positions and interactive endgames. |
| <tp-icon name="crossword" library="components" size="1.25em"></tp-icon> [`<tp-crossword>`](crossword/index.md) | Interactive crossword puzzle. |
| <tp-icon name="cryptarithm" library="components" size="1.25em"></tp-icon> [`<tp-cryptarithm>`](cryptarithm/index.md) | Interactive cryptarithm puzzle. |
| <tp-icon name="kakuro" library="components" size="1.25em"></tp-icon> [`<tp-kakuro>`](kakuro/index.md) | Interactive cross-sum puzzle. |
| <tp-icon name="logigram" library="components" size="1.25em"></tp-icon> [`<tp-logigram>`](logigram/index.md) | Solve a logic-grid puzzle by using written clues to match items across categories. Each item matches exactly one item in every other category. |
| <tp-icon name="logiku" library="components" size="1.25em"></tp-icon> [`<tp-logiku>`](logiku/index.md) | Detective puzzle with named rooms and witness clues. |
| <tp-icon name="loto" library="components" size="1.25em"></tp-icon> [`<tp-loto>`](loto/index.md) | Interactive French loto game. |
| <tp-icon name="mastermind" library="components" size="1.25em"></tp-icon> [`<tp-mastermind>`](mastermind/index.md) | Interactive Mastermind game. |
| <tp-icon name="memory" library="components" size="1.25em"></tp-icon> [`<tp-memory>`](memory/index.md) | Interactive Memory matching game. |
| <tp-icon name="puzzle" library="components" size="1.25em"></tp-icon> [`<tp-puzzle>`](puzzle/index.md) | Image puzzle with movable and rotatable pieces. |
| <tp-icon name="solitaire" library="components" size="1.25em"></tp-icon> [`<tp-solitaire>`](solitaire/index.md) | Interactive Klondike solitaire. |
| <tp-icon name="sudoku" library="components" size="1.25em"></tp-icon> [`<tp-sudoku>`](sudoku/index.md) | Interactive Sudoku puzzle. |
| <tp-icon name="suguru" library="components" size="1.25em"></tp-icon> [`<tp-suguru>`](suguru/index.md) | Suguru logic puzzle with irregular regions. |
| <tp-icon name="tangram" library="components" size="1.25em"></tp-icon> [`<tp-tangram>`](tangram/index.md) | The custom `<tp-tangram>` element presents seven rigid pieces and a central silhouette at exactly the same scale. Reproduce the silhouette without overlapping pieces. |
| <tp-icon name="wari" library="components" size="1.25em"></tp-icon> [`<tp-wari>`](wari/index.md) | Oware Abapa games and interactive endgames. |
| <tp-icon name="yakazu" library="components" size="1.25em"></tp-icon> [`<tp-yakazu>`](yakazu/index.md) | Interactive Yakazu puzzle. |

## Layouts

| Component | Description |
| --- | --- |
| <tp-icon name="accordion" library="components" size="1.25em"></tp-icon> [`<tp-accordion>`](accordion/index.md) | Collapsible multi-panels element. |
| <tp-icon name="box" library="components" size="1.25em"></tp-icon> [`<tp-box>`](box/index.md) | Wrapper with a configurable bordered box. |
| <tp-icon name="card" library="components" size="1.25em"></tp-icon> [`<tp-card>`](card/index.md) | Structured card. |
| <tp-icon name="center" library="components" size="1.25em"></tp-icon> [`<tp-center>`](center/index.md) | Centers content within a configurable maximum inline size. |
| <tp-icon name="cluster" library="components" size="1.25em"></tp-icon> [`<tp-cluster>`](cluster/index.md) | Groups child elements in a configurable flex row. |
| <tp-icon name="cover" library="components" size="1.25em"></tp-icon> [`<tp-cover>`](cover/index.md) | Vertical cover layout with an optional centered heading element. |
| <tp-icon name="flip-card" library="components" size="1.25em"></tp-icon> [`<tp-flip-card>`](flip-card/index.md) | | Control or gesture | Result | |
| <tp-icon name="frame" library="components" size="1.25em"></tp-icon> [`<tp-frame>`](frame/index.md) | Displays content in a fixed-aspect-ratio frame. |
| <tp-icon name="grid" library="components" size="1.25em"></tp-icon> [`<tp-grid>`](grid/index.md) | Auto-fit responsive grid with configurable minimum column width and gap. |
| <tp-icon name="inline" library="components" size="1.25em"></tp-icon> [`<tp-inline>`](inline/index.md) | Inline flex layout component. |
| <tp-icon name="menu" library="components" size="1.25em"></tp-icon> [`<tp-menu>`](menu/index.md) | Turns a nested list into a keyboard-accessible menu. |
| <tp-icon name="object-tree" library="components" size="1.25em"></tp-icon> [`<tp-object-tree>`](object-tree/index.md) | Specialized tree for inspecting JavaScript values. |
| <tp-icon name="sidebar" library="components" size="1.25em"></tp-icon> [`<tp-sidebar>`](sidebar/index.md) | Two-column sidebar and content layout. |
| <tp-icon name="slider" library="components" size="1.25em"></tp-icon> [`<tp-slider>`](slider/index.md) | Horizontally scrollable row with configurable item width, gap, and scrollbar. |
| <tp-icon name="splitter" library="components" size="1.25em"></tp-icon> [`<tp-splitter>`](splitter/index.md) | Splitter layout with two resizable panels. |
| <tp-icon name="stack" library="components" size="1.25em"></tp-icon> [`<tp-stack>`](stack/index.md) | Stacks child elements vertically. |
| <tp-icon name="switcher" library="components" size="1.25em"></tp-icon> [`<tp-switcher>`](switcher/index.md) | Switches between horizontal and vertical layouts based on available space. |
| <tp-icon name="tabs" library="components" size="1.25em"></tp-icon> [`<tp-tabs>`](tabs/index.md) | Tab group. |
| <tp-icon name="timeline" library="components" size="1.25em"></tp-icon> [`<tp-timeline>`](timeline/index.md) | Arranges chronological events on a vertical or horizontal timeline. |
| <tp-icon name="toolbar" library="components" size="1.25em"></tp-icon> [`<tp-toolbar>`](toolbar/index.md) | Sticky, zoned toolbar for tp-* components. |
| <tp-icon name="tree" library="components" size="1.25em"></tp-icon> [`<tp-tree>`](tree/index.md) | Interactive hierarchical tree. |

## Markup Languages

| Component | Description |
| --- | --- |
| <tp-icon name="asciidoc" library="components" size="1.25em"></tp-icon> [`<tp-asciidoc>`](asciidoc/index.md) | Semantic AsciiDoc rendering component. |
| <tp-icon name="latex" library="components" size="1.25em"></tp-icon> [`<tp-latex>`](latex/index.md) | The custom `<tp-latex>` element renders LaTeX documents with interactive components, MathJax formulas and TikZ drawings. |
| <tp-icon name="markdown" library="components" size="1.25em"></tp-icon> [`<tp-markdown>`](markdown/index.md) | Markdown rendering component adapted from [`mardown-it`](https://github.com/markdown-it/markdown-it). |
| <tp-icon name="markup-converter" library="components" size="1.25em"></tp-icon> [`<tp-markup-converter>`](markup-converter/index.md) | The custom `<tp-markup-converter>` element converts documents between HTML, AsciiDoc, LaTeX, Markdown and reStructuredText with source and rendered previews. |
| <tp-icon name="restructuredtext" library="components" size="1.25em"></tp-icon> [`<tp-restructuredtext>`](restructuredtext/index.md) | reStructuredText rendering component. |

## Math

| Component | Description |
| --- | --- |
| <tp-icon name="math" library="components" size="1.25em"></tp-icon> [`<tp-math>`](math/index.md) | Renders LaTeX or AsciiMath expressions as inline or display-style SVG with [MathJax](https://www.mathjax.org). |
| <tp-icon name="theorem" library="components" size="1.25em"></tp-icon> [`<tp-theorem>`](theorem/index.md) | The custom `<tp-theorem>` element presents theorems, lemmas, propositions, corollaries, definitions, examples, remarks and proofs with optional titles, numbering and references. |

## Medias

| Component | Description |
| --- | --- |
| <tp-icon name="abc-music" library="components" size="1.25em"></tp-icon> [`<tp-abc-music>`](abc-music/index.md) | Displays a tune in ABC notation as scalable sheet music with optional playback. |
| <tp-icon name="audio-playlist" library="components" size="1.25em"></tp-icon> [`<tp-audio-playlist>`](audio-playlist/index.md) | Plays a list of audio tracks sequentially or in shuffled order. |
| <tp-icon name="audio-recorder" library="components" size="1.25em"></tp-icon> [`<tp-audio-recorder>`](audio-recorder/index.md) | Records microphone audio locally for replay and download. |
| <tp-icon name="carousel" library="components" size="1.25em"></tp-icon> [`<tp-carousel>`](carousel/index.md) | The custom `<tp-carousel>` element displays images one at a time in a horizontal or vertical carousel. |
| <tp-icon name="compare" library="components" size="1.25em"></tp-icon> [`<tp-compare>`](compare/index.md) | Before-and-after images comparison. |
| <tp-icon name="metronome" library="components" size="1.25em"></tp-icon> [`<tp-metronome>`](metronome/index.md) | Plays regular clicks with an accented first beat. |
| <tp-icon name="midi-player" library="components" size="1.25em"></tp-icon> [`<tp-midi-player>`](midi-player/index.md) | Plays MIDI files in the browser with adjustable tempo, instrument and transposition. |
| <tp-icon name="save-audio" library="components" size="1.25em"></tp-icon> [`<tp-save-audio>`](save-audio/index.md) | Saves audio as MP3, OGG or WAV through an associated component. |
| <tp-icon name="save-image" library="components" size="1.25em"></tp-icon> [`<tp-save-image>`](save-image/index.md) | Downloads an anchored image as SVG, PNG, or WebP. |
| <tp-icon name="speech-to-text" library="components" size="1.25em"></tp-icon> [`<tp-speech-to-text>`](speech-to-text/index.md) | Transcribes microphone speech into editable text using the [Web Speech API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Speech_API). |
| <tp-icon name="text-to-speech" library="components" size="1.25em"></tp-icon> [`<tp-text-to-speech>`](text-to-speech/index.md) | Reads inline or external text aloud with browser speech synthesis. |
| <tp-icon name="video-player" library="components" size="1.25em"></tp-icon> [`<tp-video-player>`](video-player/index.md) | Plays native video files and YouTube videos with a common playback API. |

## Overlays

| Component | Description |
| --- | --- |
| <tp-icon name="contextmenu" library="components" size="1.25em"></tp-icon> [`<tp-contextmenu>`](contextmenu/index.md) | Context menu. |
| <tp-icon name="dialog" library="components" size="1.25em"></tp-icon> [`<tp-dialog>`](dialog/index.md) | Confirm/cancel dialog. |
| <tp-icon name="draft" library="components" size="1.25em"></tp-icon> [`<tp-draft>`](draft/index.md) | Transparent SVG text stamp. |
| <tp-icon name="drawer" library="components" size="1.25em"></tp-icon> [`<tp-drawer>`](drawer/index.md) | Sliding drawer panel. |
| <tp-icon name="dropdown" library="components" size="1.25em"></tp-icon> [`<tp-dropdown>`](dropdown/index.md) | Anchored dropdown menu. |
| <tp-icon name="mask" library="components" size="1.25em"></tp-icon> [`<tp-mask>`](mask/index.md) | Replaces an anchored component with a message while active. |
| <tp-icon name="modal" library="components" size="1.25em"></tp-icon> [`<tp-modal>`](modal/index.md) | Modal content above the page. |
| <tp-icon name="popover" library="components" size="1.25em"></tp-icon> [`<tp-popover>`](popover/index.md) | Anchored popover content. |
| <tp-icon name="tooltip" library="components" size="1.25em"></tp-icon> [`<tp-tooltip>`](tooltip/index.md) | Anchored tooltip content. |

## Pickers

| Component | Description |
| --- | --- |
| <tp-icon name="color-picker" library="components" size="1.25em"></tp-icon> [`<tp-color-picker>`](color-picker/index.md) | Viewer for base color tokens. |
| <tp-icon name="emoji-picker" library="components" size="1.25em"></tp-icon> [`<tp-emoji-picker>`](emoji-picker/index.md) | Unicode Emoji 17.0 picker. |
| <tp-icon name="formula-picker" library="components" size="1.25em"></tp-icon> [`<tp-formula-picker>`](formula-picker/index.md) | Excel-compatible function picker. |
| <tp-icon name="icon-picker" library="components" size="1.25em"></tp-icon> [`<tp-icon-picker>`](icon-picker/index.md) | Picker for predefined icons. |
| <tp-icon name="pickers" library="components" size="1.25em"></tp-icon> [`<tp-pickers>`](pickers/index.md) | The custom `<tp-pickers>` element selects which picker buttons appear beside a menu. |
| <tp-icon name="symbol-picker" library="components" size="1.25em"></tp-icon> [`<tp-symbol-picker>`](symbol-picker/index.md) | HTML5 symbol picker. |

## Plots

| Component | Description |
| --- | --- |
| <tp-icon name="diagram" library="components" size="1.25em"></tp-icon> [`<tp-diagram>`](diagram/index.md) | Accessible diagrams rendered from Mermaid source. |
| <tp-icon name="graph-geometry" library="components" size="1.25em"></tp-icon> [`<tp-graph-geometry>`](graph-geometry/index.md) | Dynamic ruler and compass constructions. |
| <tp-icon name="lsystem" library="components" size="1.25em"></tp-icon> [`<tp-lsystem>`](lsystem/index.md) | L-system fractals. |
| <tp-icon name="map" library="components" size="1.25em"></tp-icon> [`<tp-map>`](map/index.md) | Interactive [Leaflet](https://leafletjs.com)/[OpenStreetMap](https://www.openstreetmap.org/) with named markers and GPX routes or tracks. |
| <tp-icon name="tikz" library="components" size="1.25em"></tp-icon> [`<tp-tikz>`](tikz/index.md) | The custom `<tp-tikz>` element compiles TikZ drawings to SVG, including Unicode labels, text colors and standard directional fading. |
| <tp-icon name="turtle" library="components" size="1.25em"></tp-icon> [`<tp-turtle>`](turtle/index.md) | SVG renderer for the tp turtle drawing language. |
| <tp-icon name="word-cloud" library="components" size="1.25em"></tp-icon> [`<tp-word-cloud>`](word-cloud/index.md) | The custom `<tp-word-cloud>` element generates a responsive SVG word cloud inside a chosen silhouette. |
| <tp-icon name="xy-plot" library="components" size="1.25em"></tp-icon> [`<tp-xy-plot>`](xy-plot/index.md) | Interactive SVG plot generated from the tp XY graph language. |

## Programming

| Component | Description |
| --- | --- |
| <tp-icon name="abc-music-viewer" library="components" size="1.25em"></tp-icon> [`<tp-abc-music-viewer>`](abc-music-viewer/index.md) | Provides an interactive ABC notation editor with a sheet music preview and optional playback. |
| <tp-icon name="asciidoc-playground" library="components" size="1.25em"></tp-icon> [`<tp-asciidoc-playground>`](asciidoc-playground/index.md) | AsciiDoc project playground |
| <tp-icon name="asciidoc-viewer" library="components" size="1.25em"></tp-icon> [`<tp-asciidoc-viewer>`](asciidoc-viewer/index.md) | Interactive AsciiDoc viewer with editable source and parser outputs. |
| <tp-icon name="beamer-viewer" library="components" size="1.25em"></tp-icon> [`<tp-beamer-viewer>`](beamer-viewer/index.md) | The custom `<tp-beamer-viewer>` element displays editable Beamer source alongside an interactive presentation. |
| <tp-icon name="diagram-viewer" library="components" size="1.25em"></tp-icon> [`<tp-diagram-viewer>`](diagram-viewer/index.md) | Lets you edit diagrams and compare Pele and Mermaid renderings. |
| <tp-icon name="html-playground" library="components" size="1.25em"></tp-icon> [`<tp-html-playground>`](html-playground/index.md) | HTML project playground. |
| <tp-icon name="html-viewer" library="components" size="1.25em"></tp-icon> [`<tp-html-viewer>`](html-viewer/index.md) | Interactive HTML viewer with editable source, live rendering, and DOM inspection. |
| <tp-icon name="javascript" library="components" size="1.25em"></tp-icon> [`<tp-javascript>`](javascript/index.md) | The custom `<tp-javascript>` element provides an interactive JavaScript interpreter. |
| <tp-icon name="javascript-notebook" library="components" size="1.25em"></tp-icon> [`<tp-javascript-notebook>`](javascript-notebook/index.md) | Interactive notebook combining markup and executable Javascript cells. |
| <tp-icon name="javascript-playground" library="components" size="1.25em"></tp-icon> [`<tp-javascript-playground>`](javascript-playground/index.md) | JavaScript project playground. |
| <tp-icon name="javascript-tracer" library="components" size="1.25em"></tp-icon> [`<tp-javascript-tracer>`](javascript-tracer/index.md) | The custom `<tp-javascript-tracer>` element records and replays JavaScript execution with variables, call frames and object references. |
| <tp-icon name="javascript-viewer" library="components" size="1.25em"></tp-icon> [`<tp-javascript-viewer>`](javascript-viewer/index.md) | Displays and runs one JavaScript example in a compact interface. |
| <tp-icon name="latex-playground" library="components" size="1.25em"></tp-icon> [`<tp-latex-playground>`](latex-playground/index.md) | The custom `<tp-latex-playground>` element edits and previews LaTeX projects. |
| <tp-icon name="latex-viewer" library="components" size="1.25em"></tp-icon> [`<tp-latex-viewer>`](latex-viewer/index.md) | The custom `<tp-latex-viewer>` element presents editable LaTeX examples with rendered and generated HTML views. |
| <tp-icon name="lsystem-viewer" library="components" size="1.25em"></tp-icon> [`<tp-lsystem-viewer>`](lsystem-viewer/index.md) | Lets you edit rewriting rules and preview L-system fractals. |
| <tp-icon name="markdown-playground" library="components" size="1.25em"></tp-icon> [`<tp-markdown-playground>`](markdown-playground/index.md) | Markdown project playground. |
| <tp-icon name="markdown-viewer" library="components" size="1.25em"></tp-icon> [`<tp-markdown-viewer>`](markdown-viewer/index.md) | Interactive Markdown viewer with editable source and parser outputs. |
| <tp-icon name="math-viewer" library="components" size="1.25em"></tp-icon> [`<tp-math-viewer>`](math-viewer/index.md) | Displays editable LaTeX or AsciiMath source alongside its typeset formula. |
| <tp-icon name="metronome-viewer" library="components" size="1.25em"></tp-icon> [`<tp-metronome-viewer>`](metronome-viewer/index.md) | Lets you edit a prompt sheet and rehearse with a metronome. |
| <tp-icon name="notebook" library="components" size="1.25em"></tp-icon> [`<tp-notebook>`](notebook/index.md) | Interactive notebook combining editable markup cells and executable programming-language cells. |
| <tp-icon name="object-tree-viewer" library="components" size="1.25em"></tp-icon> [`<tp-object-tree-viewer>`](object-tree-viewer/index.md) | Displays editable JSON alongside an interactive tree. |
| <tp-icon name="ocaml" library="components" size="1.25em"></tp-icon> [`<tp-ocaml>`](ocaml/index.md) | The custom `<tp-ocaml>` element provides an interactive OCaml interpreter. |
| <tp-icon name="ocaml-notebook" library="components" size="1.25em"></tp-icon> [`<tp-ocaml-notebook>`](ocaml-notebook/index.md) | The custom `<tp-ocaml-notebook>` element combines written explanations and executable OCaml code in an interactive notebook. |
| <tp-icon name="ocaml-playground" library="components" size="1.25em"></tp-icon> [`<tp-ocaml-playground>`](ocaml-playground/index.md) | The custom `<tp-ocaml-playground>` element edits and runs an OCaml project. |
| <tp-icon name="ocaml-tracer" library="components" size="1.25em"></tp-icon> [`<tp-ocaml-tracer>`](ocaml-tracer/index.md) | The custom `<tp-ocaml-tracer>` element records and replays OCaml execution with variables, call frames and object references. |
| <tp-icon name="ocaml-viewer" library="components" size="1.25em"></tp-icon> [`<tp-ocaml-viewer>`](ocaml-viewer/index.md) | The custom `<tp-ocaml-viewer>` element displays and runs one OCaml example in a compact interface. |
| <tp-icon name="prolog" library="components" size="1.25em"></tp-icon> [`<tp-prolog>`](prolog/index.md) | The custom `<tp-prolog>` element provides an interactive Prolog interpreter. |
| <tp-icon name="prolog-notebook" library="components" size="1.25em"></tp-icon> [`<tp-prolog-notebook>`](prolog-notebook/index.md) | Interactive notebook combining markup and executable Prolog cells. |
| <tp-icon name="prolog-playground" library="components" size="1.25em"></tp-icon> [`<tp-prolog-playground>`](prolog-playground/index.md) | [SWI-Prolog WASM](https://www.swi-prolog.org) project playground. |
| <tp-icon name="prolog-tracer" library="components" size="1.25em"></tp-icon> [`<tp-prolog-tracer>`](prolog-tracer/index.md) | The custom `<tp-prolog-tracer>` element records and replays Prolog execution with the explored resolution tree and backtracking. |
| <tp-icon name="prolog-viewer" library="components" size="1.25em"></tp-icon> [`<tp-prolog-viewer>`](prolog-viewer/index.md) | Displays and runs one Prolog example in a compact interface. |
| <tp-icon name="python" library="components" size="1.25em"></tp-icon> [`<tp-python>`](python/index.md) | The custom `<tp-python>` element provides an interactive Python interpreter. |
| <tp-icon name="python-notebook" library="components" size="1.25em"></tp-icon> [`<tp-python-notebook>`](python-notebook/index.md) | The custom `<tp-python-notebook>` element implements the Python Notebook functionality: interactive notebook combining markup and executable code cells. |
| <tp-icon name="python-playground" library="components" size="1.25em"></tp-icon> [`<tp-python-playground>`](python-playground/index.md) | Python project playground. |
| <tp-icon name="python-tracer" library="components" size="1.25em"></tp-icon> [`<tp-python-tracer>`](python-tracer/index.md) | The custom `<tp-python-tracer>` element records and replays Python execution with variables, call frames and object references. |
| <tp-icon name="python-viewer" library="components" size="1.25em"></tp-icon> [`<tp-python-viewer>`](python-viewer/index.md) | Displays and runs one Python example in a compact interface. |
| <tp-icon name="restructuredtext-playground" library="components" size="1.25em"></tp-icon> [`<tp-restructuredtext-playground>`](restructuredtext-playground/index.md) | reStructuredText project playground. |
| <tp-icon name="restructuredtext-viewer" library="components" size="1.25em"></tp-icon> [`<tp-restructuredtext-viewer>`](restructuredtext-viewer/index.md) | Interactive reStructuredText viewer with editable source and parser outputs. |
| <tp-icon name="scheme" library="components" size="1.25em"></tp-icon> [`<tp-scheme>`](scheme/index.md) | The custom `<tp-scheme>` element provides an interactive Scheme interpreter. |
| <tp-icon name="scheme-notebook" library="components" size="1.25em"></tp-icon> [`<tp-scheme-notebook>`](scheme-notebook/index.md) | The custom `<tp-scheme-notebook>` element combines written explanations and executable Scheme code in an interactive notebook. |
| <tp-icon name="scheme-playground" library="components" size="1.25em"></tp-icon> [`<tp-scheme-playground>`](scheme-playground/index.md) | The custom `<tp-scheme-playground>` element edits and runs a Scheme project with LIPS. |
| <tp-icon name="scheme-tracer" library="components" size="1.25em"></tp-icon> [`<tp-scheme-tracer>`](scheme-tracer/index.md) | The custom `<tp-scheme-tracer>` element records and replays Scheme execution with variables, call frames and object references. |
| <tp-icon name="scheme-viewer" library="components" size="1.25em"></tp-icon> [`<tp-scheme-viewer>`](scheme-viewer/index.md) | The custom `<tp-scheme-viewer>` element displays and runs one Scheme example in a compact interface. |
| <tp-icon name="sql-notebook" library="components" size="1.25em"></tp-icon> [`<tp-sql-notebook>`](sql-notebook/index.md) | Interactive notebook combining markup and executable SQL cells. |
| <tp-icon name="sql-playground" library="components" size="1.25em"></tp-icon> [`<tp-sql-playground>`](sql-playground/index.md) | SQL project playground. |
| <tp-icon name="sql-viewer" library="components" size="1.25em"></tp-icon> [`<tp-sql-viewer>`](sql-viewer/index.md) | Displays and runs one SQL example in a compact interface. |
| <tp-icon name="tikz-viewer" library="components" size="1.25em"></tp-icon> [`<tp-tikz-viewer>`](tikz-viewer/index.md) | The custom `<tp-tikz-viewer>` element displays editable TikZ source alongside its drawing. |
| <tp-icon name="turtle-viewer" library="components" size="1.25em"></tp-icon> [`<tp-turtle-viewer>`](turtle-viewer/index.md) | The custom `<tp-turtle-viewer>` element lets you edit Turtle programs and preview their drawings. |
| <tp-icon name="typescript" library="components" size="1.25em"></tp-icon> [`<tp-typescript>`](typescript/index.md) | The custom `<tp-typescript>` element provides an interactive TypeScript interpreter. |
| <tp-icon name="typescript-notebook" library="components" size="1.25em"></tp-icon> [`<tp-typescript-notebook>`](typescript-notebook/index.md) | Interactive notebook combining markup and executable Typescript cells. |
| <tp-icon name="typescript-playground" library="components" size="1.25em"></tp-icon> [`<tp-typescript-playground>`](typescript-playground/index.md) | TypeScript project playground. |
| <tp-icon name="typescript-tracer" library="components" size="1.25em"></tp-icon> [`<tp-typescript-tracer>`](typescript-tracer/index.md) | The custom `<tp-typescript-tracer>` element records and replays TypeScript execution with variables, call frames and object references. |
| <tp-icon name="typescript-viewer" library="components" size="1.25em"></tp-icon> [`<tp-typescript-viewer>`](typescript-viewer/index.md) | Displays and runs one TypeScript example in a compact interface. |
| <tp-icon name="word-cloud-viewer" library="components" size="1.25em"></tp-icon> [`<tp-word-cloud-viewer>`](word-cloud-viewer/index.md) | Lets you edit ranked words and preview their word cloud. |
| <tp-icon name="xy-plot-viewer" library="components" size="1.25em"></tp-icon> [`<tp-xy-plot-viewer>`](xy-plot-viewer/index.md) | Lets you edit graph definitions and preview curves on coordinate axes. |

## Questions

| Component | Description |
| --- | --- |
| <tp-icon name="asciidoc-viewer-question" library="components" size="1.25em"></tp-icon> [`<tp-asciidoc-viewer-question>`](asciidoc-viewer-question/index.md) | Checks rendered AsciiDoc using a viewer and external JavaScript DOM tests. |
| <tp-icon name="exercise" library="components" size="1.25em"></tp-icon> [`<tp-exercise>`](exercise/index.md) | Shared context and ordered questions with an optional common timer. |
| <tp-icon name="fill-blank-question" library="components" size="1.25em"></tp-icon> [`<tp-fill-blank-question>`](fill-blank-question/index.md) | Fill-in-the-blank open-ended or closed-ended question. |
| <tp-icon name="html-viewer-question" library="components" size="1.25em"></tp-icon> [`<tp-html-viewer-question>`](html-viewer-question/index.md) | Checks rendered HTML using a viewer and external JavaScript DOM tests. |
| <tp-icon name="javascript-interpreter-question" library="components" size="1.25em"></tp-icon> [`<tp-javascript-interpreter-question>`](javascript-interpreter-question/index.md) | The custom `<tp-javascript-interpreter-question>` element presents and grades JavaScript exercises in an interactive interpreter. |
| <tp-icon name="javascript-playground-question" library="components" size="1.25em"></tp-icon> [`<tp-javascript-playground-question>`](javascript-playground-question/index.md) | JavaScript project using its playground and external tests. |
| <tp-icon name="javascript-viewer-question" library="components" size="1.25em"></tp-icon> [`<tp-javascript-viewer-question>`](javascript-viewer-question/index.md) | JavaScript exercise using its viewer and external tests. |
| <tp-icon name="markdown-viewer-question" library="components" size="1.25em"></tp-icon> [`<tp-markdown-viewer-question>`](markdown-viewer-question/index.md) | Checks rendered Markdown using a viewer and external JavaScript DOM tests. |
| <tp-icon name="matching-question" library="components" size="1.25em"></tp-icon> [`<tp-matching-question>`](matching-question/index.md) | Checks groups across two or more optionally titled lists. |
| <tp-icon name="multi-choice-question" library="components" size="1.25em"></tp-icon> [`<tp-multi-choice-question>`](multi-choice-question/index.md) | Multiple-choice question with feedback and a solution. |
| <tp-icon name="ocaml-interpreter-question" library="components" size="1.25em"></tp-icon> [`<tp-ocaml-interpreter-question>`](ocaml-interpreter-question/index.md) | The custom `<tp-ocaml-interpreter-question>` element presents and grades OCaml exercises in an interactive interpreter. |
| <tp-icon name="ocaml-playground-question" library="components" size="1.25em"></tp-icon> [`<tp-ocaml-playground-question>`](ocaml-playground-question/index.md) | The custom `<tp-ocaml-playground-question>` element presents and grades OCaml programming exercises. |
| <tp-icon name="ocaml-viewer-question" library="components" size="1.25em"></tp-icon> [`<tp-ocaml-viewer-question>`](ocaml-viewer-question/index.md) | The custom `<tp-ocaml-viewer-question>` element presents and grades OCaml programming exercises. |
| <tp-icon name="prolog-interpreter-question" library="components" size="1.25em"></tp-icon> [`<tp-prolog-interpreter-question>`](prolog-interpreter-question/index.md) | The custom `<tp-prolog-interpreter-question>` element presents and grades Prolog exercises in an interactive interpreter. |
| <tp-icon name="prolog-playground-question" library="components" size="1.25em"></tp-icon> [`<tp-prolog-playground-question>`](prolog-playground-question/index.md) | Prolog project using its playground and external tests. |
| <tp-icon name="prolog-viewer-question" library="components" size="1.25em"></tp-icon> [`<tp-prolog-viewer-question>`](prolog-viewer-question/index.md) | Prolog exercise using its viewer and external tests. |
| <tp-icon name="python-interpreter-question" library="components" size="1.25em"></tp-icon> [`<tp-python-interpreter-question>`](python-interpreter-question/index.md) | The custom `<tp-python-interpreter-question>` element presents and grades Python exercises in an interactive interpreter. |
| <tp-icon name="python-playground-question" library="components" size="1.25em"></tp-icon> [`<tp-python-playground-question>`](python-playground-question/index.md) | Python project using its playground and external tests. |
| <tp-icon name="python-viewer-question" library="components" size="1.25em"></tp-icon> [`<tp-python-viewer-question>`](python-viewer-question/index.md) | Python exercise using its viewer and external tests. |
| <tp-icon name="restructuredtext-viewer-question" library="components" size="1.25em"></tp-icon> [`<tp-restructuredtext-viewer-question>`](restructuredtext-viewer-question/index.md) | Checks rendered reStructuredText using a viewer and external JavaScript DOM tests. |
| <tp-icon name="scheme-interpreter-question" library="components" size="1.25em"></tp-icon> [`<tp-scheme-interpreter-question>`](scheme-interpreter-question/index.md) | The custom `<tp-scheme-interpreter-question>` element presents and grades Scheme exercises in an interactive interpreter. |
| <tp-icon name="scheme-playground-question" library="components" size="1.25em"></tp-icon> [`<tp-scheme-playground-question>`](scheme-playground-question/index.md) | The custom `<tp-scheme-playground-question>` element presents and grades Scheme programming exercises. |
| <tp-icon name="scheme-viewer-question" library="components" size="1.25em"></tp-icon> [`<tp-scheme-viewer-question>`](scheme-viewer-question/index.md) | The custom `<tp-scheme-viewer-question>` element presents and grades Scheme programming exercises. |
| <tp-icon name="single-choice-question" library="components" size="1.25em"></tp-icon> [`<tp-single-choice-question>`](single-choice-question/index.md) | Single-choice question with feedback and a solution. |
| <tp-icon name="typescript-interpreter-question" library="components" size="1.25em"></tp-icon> [`<tp-typescript-interpreter-question>`](typescript-interpreter-question/index.md) | The custom `<tp-typescript-interpreter-question>` element presents and grades TypeScript exercises in an interactive interpreter. |
| <tp-icon name="typescript-playground-question" library="components" size="1.25em"></tp-icon> [`<tp-typescript-playground-question>`](typescript-playground-question/index.md) | TypeScript project using its playground and external tests. |
| <tp-icon name="typescript-viewer-question" library="components" size="1.25em"></tp-icon> [`<tp-typescript-viewer-question>`](typescript-viewer-question/index.md) | TypeScript exercise using its viewer and external tests. |

## Simulators

| Component | Description |
| --- | --- |
| <tp-icon name="game-life" library="components" size="1.25em"></tp-icon> [`<tp-game-life>`](game-life/index.md) | Interactive Game of Life. |
| <tp-icon name="graph-analog-circuit" library="components" size="1.25em"></tp-icon> [`<tp-graph-analog-circuit>`](graph-analog-circuit/index.md) | Interactive analog-circuit editor and transient simulator. |
| <tp-icon name="graph-dfa" library="components" size="1.25em"></tp-icon> [`<tp-graph-dfa>`](graph-dfa/index.md) | Interactive deterministic finite automata (DFA) simulator. |
| <tp-icon name="graph-geometric-optics" library="components" size="1.25em"></tp-icon> [`<tp-graph-geometric-optics>`](graph-geometric-optics/index.md) | Interactive paraxial geometric-optics bench. |
| <tp-icon name="graph-logical-circuit" library="components" size="1.25em"></tp-icon> [`<tp-graph-logical-circuit>`](graph-logical-circuit/index.md) | Interactive combinational logic circuits simulator. |
| <tp-icon name="graph-nfa" library="components" size="1.25em"></tp-icon> [`<tp-graph-nfa>`](graph-nfa/index.md) | Interactive nondeterministic finite automata (NFA) simulator. |
| <tp-icon name="graph-petri" library="components" size="1.25em"></tp-icon> [`<tp-graph-petri>`](graph-petri/index.md) | Interactive Petri nets simulator. |
| <tp-icon name="graph-query-tree" library="components" size="1.25em"></tp-icon> [`<tp-graph-query-tree>`](graph-query-tree/index.md) | Interactive relational algebra trees simulator. |
| <tp-icon name="graph-sequential-circuit" library="components" size="1.25em"></tp-icon> [`<tp-graph-sequential-circuit>`](graph-sequential-circuit/index.md) | Interactive sequential logic circuits simulator. |
| <tp-icon name="slope-simulator" library="components" size="1.25em"></tp-icon> [`<tp-slope-simulator>`](slope-simulator/index.md) | Move a point along a straight slope and three fictional cycling stages. Equal mouse movements or arrow presses cover less distance uphill and more downhill, in either direction. |

## Time

| Component | Description |
| --- | --- |
| <tp-icon name="alarm" library="components" size="1.25em"></tp-icon> [`<tp-alarm>`](alarm/index.md) | Alarm component with stop control and optional ring. |
| <tp-icon name="chronometer" library="components" size="1.25em"></tp-icon> [`<tp-chronometer>`](chronometer/index.md) | Chronometer component with play, pause and stop controls. |
| <tp-icon name="clock" library="components" size="1.25em"></tp-icon> [`<tp-clock>`](clock/index.md) | The custom `<tp-clock>` Live clock component with digital or analogic display and date tooltip. |
| <tp-icon name="timer" library="components" size="1.25em"></tp-icon> [`<tp-timer>`](timer/index.md) | Countdown timer with stop control and optional ring. |

## Tools

| Component | Description |
| --- | --- |
| <tp-icon name="calculator" library="components" size="1.25em"></tp-icon> [`<tp-calculator>`](calculator/index.md) | Calculate arithmetic and scientific expressions using the keypad or an editable expression field. |
| <tp-icon name="code-viewer" library="components" size="1.25em"></tp-icon> [`<tp-code-viewer>`](code-viewer/index.md) | Open the markup converter on the document’s original language tab. |
| <tp-icon name="post-it" library="components" size="1.25em"></tp-icon> [`<tp-post-it>`](post-it/index.md) | Draggable and collapsible post-it. |
| <tp-icon name="sources" library="components" size="1.25em"></tp-icon> [`<tp-sources>`](sources/index.md) | Source repository link button. |
| <tp-icon name="tools" library="components" size="1.25em"></tp-icon> [`<tp-tools>`](tools/index.md) | The custom `<tp-tools>` element selects which document tools appear beside a menu. |
| <tp-icon name="zip-archive" library="components" size="1.25em"></tp-icon> [`<tp-zip-archive>`](zip-archive/index.md) | Save a document and its local resources as a ZIP archive. |

## Utilities

| Component | Description |
| --- | --- |
| <tp-icon name="animation" library="components" size="1.25em"></tp-icon> [`<tp-animation>`](animation/index.md) | Applies an animation to a target element with [`animate.css`](https://animate.style) for animation names and the [Web Animations API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Animations_API/Web_Animations_API_Concepts) for playback control. |
| <tp-icon name="avatar" library="components" size="1.25em"></tp-icon> [`<tp-avatar>`](avatar/index.md) | Displays an image, initials or an icon in a circle or square. |
| <tp-icon name="avatar-group" library="components" size="1.25em"></tp-icon> [`<tp-avatar-group>`](avatar-group/index.md) | Groups tp-avatar elements with configurable overlap, stacking order and orientation. |
| <tp-icon name="copy-code" library="components" size="1.25em"></tp-icon> [`<tp-copy-code>`](copy-code/index.md) | Copies the textual content of a target component to the clipboard. |
| <tp-icon name="csv-table" library="components" size="1.25em"></tp-icon> [`<tp-csv-table>`](csv-table/index.md) | Creates an HTML table from CSV text or a CSV file. |
| <tp-icon name="divider" library="components" size="1.25em"></tp-icon> [`<tp-divider>`](divider/index.md) | Horizontal or vertical visual separator. |
| <tp-icon name="dragdrop" library="components" size="1.25em"></tp-icon> [`<tp-dragdrop>`](dragdrop/index.md) | Generic drag-and-drop controller. |
| <tp-icon name="icon" library="components" size="1.25em"></tp-icon> [`<tp-icon>`](icon/index.md) | TODO |
| <tp-icon name="list-table" library="components" size="1.25em"></tp-icon> [`<tp-list-table>`](list-table/index.md) | Creates an HTML table from ordered or unordered lists while preserving cell content. |
| <tp-icon name="lorem-ipsum" library="components" size="1.25em"></tp-icon> [`<tp-lorem-ipsum>`](lorem-ipsum/index.md) | Generates placeholder sentences, titles, paragraphs or lists. |
| <tp-icon name="skeleton" library="components" size="1.25em"></tp-icon> [`<tp-skeleton>`](skeleton/index.md) | Renders selected HTML elements as fixed shaded skeleton patterns without executing the source. |
| <tp-icon name="typewriting" library="components" size="1.25em"></tp-icon> [`<tp-typewriting>`](typewriting/index.md) | Progressively reveals text one letter or one word at a time. |

[`tp-components` component library]
