# Component reuse audit

Source review of the 246 registered elements, 27 November 2026. The review covered element creation, HTML templates, shared renderers, inheritance and runtime imports. The findings describe implementation choices. Each linked component page lists its current internal dependencies, including components loaded on demand.

## Shared command bars

| Location | Components using it |
| --- | --- |
| Game header with history, help, chronometer and display controllers | All 16 games in the [Games catalogue](#/components/games.md) use the same `tp-toolbar.tp-game-header`. Game-specific controls and playback keep their own labels. |
| Graph editing, tool palette and simulator commands | `tp-graph-editor` provides the toolbars and vertical dividers to its eight simulator subclasses. |
| Graph preview, zoom and source editing | `tp-xy-plot` uses toolbars in the upper and lower positions of the graph and its zoom dialog, and for definition editing. |
| Document and programming viewers | The markup viewer's full and compact modes and the programming-viewer layout use embedded toolbars. |
| Solution action | The shared question factory creates a `tp-button` for matching, multiple-choice and single-choice results. |

## Component inventory

The middle column lists eager internal dependencies, including imports through shared helpers. The common base is omitted for readability. A dependency can be a superclass, controller or utility as well as a rendered child. The last column records source-review findings. Layout substitutions and modal or palette changes require interaction and visual checks before adoption.

| Component | Current internal dependencies other than `tp-base` (eager) | Finding |
| --- | --- | --- |
| [tp-accordion](#/components/accordion/index.md) | — | No additional reuse candidate identified in this review. |
| [tp-alarm](#/components/alarm/index.md) | `tp-icon`, `tp-icon-button` | No additional reuse candidate identified in this review. |
| [tp-animation](#/components/animation/index.md) | — | No additional reuse candidate identified in this review. |
| [tp-asciidoc](#/components/asciidoc/index.md) | — | Consider `tp-callout` around the formatted error diagnostic. Preserve escaping, line breaks and alert announcements. |
| [tp-asciidoc-blog](#/components/asciidoc-blog/index.md) | `tp-markup-blog` | No additional reuse candidate identified in this review. |
| [tp-asciidoc-multi-pages](#/components/asciidoc-multi-pages/index.md) | `tp-markup-multi-pages` | No additional reuse candidate identified in this review. |
| [tp-asciidoc-multi-slides](#/components/asciidoc-multi-slides/index.md) | `tp-markup-multi-slides` | No additional reuse candidate identified in this review. |
| [tp-asciidoc-playground](#/components/asciidoc-playground/index.md) | `tp-button`, `tp-code-editor`, `tp-console`, `tp-drawer`, `tp-dropdown`, `tp-filesystem`, `tp-fullscreen`, `tp-icon`, `tp-icon-button`, `tp-iframe`, `tp-menu`, `tp-splitter`, `tp-switcher`, `tp-tabs`, `tp-toolbar` | No additional reuse candidate identified in this review. |
| [tp-asciidoc-single-page](#/components/asciidoc-single-page/index.md) | `tp-markup-single-page` | No additional reuse candidate identified in this review. |
| [tp-asciidoc-viewer](#/components/asciidoc-viewer/index.md) | `tp-asciidoc`, `tp-divider`, `tp-fullscreen`, `tp-html-viewer`, `tp-icon`, `tp-icon-button`, `tp-object-tree`, `tp-switcher`, `tp-toolbar` | Uses the shared viewer toolbar. |
| [tp-asciidoc-viewer-question](#/components/asciidoc-viewer-question/index.md) | `tp-asciidoc-viewer`, `tp-console`, `tp-iframe`, `tp-question` | No additional reuse candidate identified in this review. |
| [tp-audio-playlist](#/components/audio-playlist/index.md) | `tp-button-group`, `tp-icon-button`, `tp-typewriting` | Evaluate `tp-cluster` for the existing control row. Preserve wrapping, labels and game or media status. |
| [tp-audio-recorder](#/components/audio-recorder/index.md) | `tp-button`, `tp-button-group` | No additional reuse candidate identified in this review. |
| [tp-avatar](#/components/avatar/index.md) | `tp-icon` | No additional reuse candidate identified in this review. |
| [tp-avatar-group](#/components/avatar-group/index.md) | `tp-avatar` | No additional reuse candidate identified in this review. |
| [tp-badge](#/components/badge/index.md) | — | No additional reuse candidate identified in this review. |
| [tp-base](#/components/base/index.md) | — | No additional reuse candidate identified in this review. |
| [tp-biblio](#/components/biblio/index.md) | — | No additional reuse candidate identified in this review. |
| [tp-bibtex](#/components/bibtex/index.md) | `tp-code-editor` | No additional reuse candidate identified in this review. |
| [tp-binary](#/components/binary/index.md) | `tp-chronometer`, `tp-color`, `tp-divider`, `tp-drawer`, `tp-dropdown`, `tp-fullscreen`, `tp-icon`, `tp-icon-button`, `tp-theme`, `tp-toolbar` | Uses the shared game header. |
| [tp-blank](#/components/blank/index.md) | `tp-datefield`, `tp-icon-button`, `tp-mathfield`, `tp-numberfield`, `tp-textfield`, `tp-timefield` | No additional reuse candidate identified in this review. |
| [tp-box](#/components/box/index.md) | — | No additional reuse candidate identified in this review. |
| [tp-button](#/components/button/index.md) | — | The native control implements the component’s activation and keyboard behaviour. |
| [tp-button-group](#/components/button-group/index.md) | `tp-button` | No additional reuse candidate identified in this review. |
| [tp-calculator](#/components/calculator/index.md) | `tp-button`, `tp-icon-button`, `tp-textfield` | No additional reuse candidate identified in this review. |
| [tp-callout](#/components/callout/index.md) | `tp-icon`, `tp-icon-button` | No additional reuse candidate identified in this review. |
| [tp-card](#/components/card/index.md) | — | No additional reuse candidate identified in this review. |
| [tp-carousel](#/components/carousel/index.md) | `tp-icon-button`, `tp-slider` | No additional reuse candidate identified in this review. |
| [tp-center](#/components/center/index.md) | — | No additional reuse candidate identified in this review. |
| [tp-checkbox-list](#/components/checkbox-list/index.md) | — | Native form controls supply input, focus and editing semantics. |
| [tp-checkers](#/components/checkers/index.md) | `tp-button`, `tp-chronometer`, `tp-color`, `tp-divider`, `tp-drawer`, `tp-dropdown`, `tp-fullscreen`, `tp-icon`, `tp-icon-button`, `tp-theme`, `tp-toolbar` | Uses the shared game header. Game commands and move playback each use a separate toolbar. |
| [tp-chess](#/components/chess/index.md) | `tp-button`, `tp-chronometer`, `tp-color`, `tp-divider`, `tp-drawer`, `tp-dropdown`, `tp-fullscreen`, `tp-icon`, `tp-icon-button`, `tp-theme`, `tp-toolbar` | Uses the shared game header. Game commands and move playback each use a separate toolbar. |
| [tp-chronometer](#/components/chronometer/index.md) | `tp-icon`, `tp-icon-button` | No additional reuse candidate identified in this review. |
| [tp-clock](#/components/clock/index.md) | `tp-tooltip` | No additional reuse candidate identified in this review. |
| [tp-cluster](#/components/cluster/index.md) | — | No additional reuse candidate identified in this review. |
| [tp-code-comment](#/components/code-comment/index.md) | `tp-callout`, `tp-code-editor`, `tp-icon` | No additional reuse candidate identified in this review. |
| [tp-code-editor](#/components/code-editor/index.md) | `tp-badge`, `tp-button`, `tp-copy-code`, `tp-divider`, `tp-dropdown`, `tp-fullscreen`, `tp-icon`, `tp-icon-button`, `tp-theme`, `tp-tooltip` | No additional reuse candidate identified in this review. |
| [tp-color](#/components/color/index.md) | `tp-divider`, `tp-dropdown`, `tp-icon`, `tp-icon-button` | No additional reuse candidate identified in this review. |
| [tp-color-picker](#/components/color-picker/index.md) | — | No additional reuse candidate identified in this review. |
| [tp-compare](#/components/compare/index.md) | — | No additional reuse candidate identified in this review. |
| [tp-component-viewer](#/components/component-viewer/index.md) | `tp-button`, `tp-checkbox-list`, `tp-cluster`, `tp-code-editor`, `tp-datefield`, `tp-divider`, `tp-html-viewer`, `tp-icon`, `tp-icon-button`, `tp-markdown`, `tp-numberfield`, `tp-radio-list`, `tp-tabs`, `tp-textfield`, `tp-timefield` | No additional reuse candidate identified in this review. |
| [tp-console](#/components/console/index.md) | `tp-copy-code`, `tp-icon-button`, `tp-object-tree`, `tp-theme` | Consider `tp-badge` for log-level labels. Preserve per-level styling and selectable message text. |
| [tp-contextmenu](#/components/contextmenu/index.md) | — | No additional reuse candidate identified in this review. |
| [tp-control](#/components/control/index.md) | `tp-checkbox-list`, `tp-clock`, `tp-color`, `tp-dir`, `tp-divider`, `tp-dropdown`, `tp-fullscreen`, `tp-icon-button`, `tp-lang`, `tp-screen`, `tp-theme`, `tp-toolbar` | No additional reuse candidate identified in this review. |
| [tp-copy-code](#/components/copy-code/index.md) | `tp-animation`, `tp-icon-button` | No additional reuse candidate identified in this review. |
| [tp-cover](#/components/cover/index.md) | — | No additional reuse candidate identified in this review. |
| [tp-crossword](#/components/crossword/index.md) | `tp-chronometer`, `tp-color`, `tp-divider`, `tp-drawer`, `tp-dropdown`, `tp-fullscreen`, `tp-icon`, `tp-icon-button`, `tp-theme`, `tp-toolbar` | Uses the shared game header. |
| [tp-cryptarithm](#/components/cryptarithm/index.md) | `tp-chronometer`, `tp-color`, `tp-divider`, `tp-drawer`, `tp-dropdown`, `tp-fullscreen`, `tp-icon`, `tp-icon-button`, `tp-theme`, `tp-toolbar` | Uses the shared game header. |
| [tp-csv-table](#/components/csv-table/index.md) | `tp-callout` | No additional reuse candidate identified in this review. |
| [tp-datefield](#/components/datefield/index.md) | `tp-copy-code`, `tp-icon-button` | No additional reuse candidate identified in this review. |
| [tp-diagram](#/components/diagram/index.md) | — | No additional reuse candidate identified in this review. |
| [tp-dialog](#/components/dialog/index.md) | `tp-button` | The native dialog supplies modal behaviour. Footer actions use `tp-button`. |
| [tp-diff-code-editor](#/components/diff-code-editor/index.md) | `tp-code-editor`, `tp-color`, `tp-divider`, `tp-fullscreen`, `tp-icon`, `tp-icon-button`, `tp-theme`, `tp-toolbar` | Uses `tp-toolbar` for the command row. |
| [tp-dir](#/components/dir/index.md) | `tp-divider`, `tp-dropdown`, `tp-icon`, `tp-icon-button` | No additional reuse candidate identified in this review. |
| [tp-divider](#/components/divider/index.md) | — | No additional reuse candidate identified in this review. |
| [tp-dragdrop](#/components/dragdrop/index.md) | — | No additional reuse candidate identified in this review. |
| [tp-drawer](#/components/drawer/index.md) | `tp-divider`, `tp-icon-button` | No additional reuse candidate identified in this review. |
| [tp-dropdown](#/components/dropdown/index.md) | — | No additional reuse candidate identified in this review. |
| [tp-emoji-picker](#/components/emoji-picker/index.md) | `tp-radio-list` | Palette choices are native buttons. Assess focus navigation and large-palette rendering before adopting `tp-button` for each choice. |
| [tp-equanum](#/components/equanum/index.md) | — | No additional reuse candidate identified in this review. |
| [tp-exercise](#/components/exercise/index.md) | `tp-button`, `tp-icon`, `tp-mask`, `tp-question`, `tp-timer` | No additional reuse candidate identified in this review. |
| [tp-file-tree](#/components/file-tree/index.md) | `tp-icon`, `tp-tree` | No additional reuse candidate identified in this review. |
| [tp-filesystem](#/components/filesystem/index.md) | `tp-file-tree` | No additional reuse candidate identified in this review. |
| [tp-fill-blank](#/components/fill-blank/index.md) | `tp-blank` | No additional reuse candidate identified in this review. |
| [tp-fill-blank-question](#/components/fill-blank-question/index.md) | `tp-blank`, `tp-button`, `tp-button-group`, `tp-callout`, `tp-divider`, `tp-dragdrop`, `tp-fill-blank`, `tp-mathfield`, `tp-question`, `tp-sidebar`, `tp-textfield` | The closed-answer bank supplies a native control to `tp-button`, which adopts an existing button child. Preserve rich answer content. |
| [tp-flip-card](#/components/flip-card/index.md) | `tp-icon-button` | No additional reuse candidate identified in this review. |
| [tp-formula-picker](#/components/formula-picker/index.md) | — | No additional reuse candidate identified in this review. |
| [tp-frame](#/components/frame/index.md) | — | No additional reuse candidate identified in this review. |
| [tp-fullscreen](#/components/fullscreen/index.md) | `tp-icon-button` | No additional reuse candidate identified in this review. |
| [tp-game-life](#/components/game-life/index.md) | `tp-button`, `tp-button-group`, `tp-toolbar` | Uses `tp-toolbar` for the command row. |
| [tp-global-listof](#/components/global-listof/index.md) | `tp-accordion`, `tp-theorem` | No additional reuse candidate identified in this review. |
| [tp-glossary](#/components/glossary/index.md) | — | No additional reuse candidate identified in this review. |
| [tp-graph-analog-circuit](#/components/graph-analog-circuit/index.md) | `tp-button-group`, `tp-graph-editor`, `tp-icon-button`, `tp-markdown` | Inherits the graph editor toolbars. The analog-specific voltage/current buttons remain candidates for `tp-button`. |
| [tp-graph-dfa](#/components/graph-dfa/index.md) | `tp-graph-editor`, `tp-icon-button` | Inherits the graph editor toolbars. |
| [tp-graph-editor](#/components/graph-editor/index.md) | `tp-accordion`, `tp-button-group`, `tp-code-editor`, `tp-color`, `tp-divider`, `tp-dropdown`, `tp-fullscreen`, `tp-icon-button`, `tp-save-image`, `tp-theme`, `tp-toolbar` | The palette controls, graph tools and domain commands use `tp-toolbar`. Vertical dividers separate edit, zoom and file commands. |
| [tp-graph-geometric-optics](#/components/graph-geometric-optics/index.md) | `tp-graph-editor`, `tp-markdown` | Inherits the graph editor toolbars. |
| [tp-graph-geometry](#/components/graph-geometry/index.md) | `tp-button`, `tp-button-group`, `tp-callout`, `tp-code-editor`, `tp-divider`, `tp-dropdown`, `tp-icon`, `tp-icon-button`, `tp-radio-list`, `tp-save-image`, `tp-textfield`, `tp-theme`, `tp-toolbar` | View and source actions use `tp-toolbar`. Evaluate `tp-modal` for the native zoom dialog after checking focus and dismissal. |
| [tp-graph-logical-circuit](#/components/graph-logical-circuit/index.md) | `tp-graph-editor`, `tp-icon-button`, `tp-markdown` | Inherits the graph editor toolbars. |
| [tp-graph-nfa](#/components/graph-nfa/index.md) | `tp-graph-editor`, `tp-icon-button` | Inherits the graph editor toolbars. |
| [tp-graph-petri](#/components/graph-petri/index.md) | `tp-graph-editor`, `tp-icon-button` | Inherits the graph editor toolbars. |
| [tp-graph-query-tree](#/components/graph-query-tree/index.md) | `tp-graph-editor` | Inherits the graph editor toolbars. |
| [tp-graph-sequential-circuit](#/components/graph-sequential-circuit/index.md) | `tp-graph-logical-circuit`, `tp-icon-button` | Inherits the graph editor toolbars. |
| [tp-grid](#/components/grid/index.md) | — | No additional reuse candidate identified in this review. |
| [tp-html-blog](#/components/html-blog/index.md) | `tp-markup-blog` | No additional reuse candidate identified in this review. |
| [tp-html-multi-pages](#/components/html-multi-pages/index.md) | `tp-markup-multi-pages` | No additional reuse candidate identified in this review. |
| [tp-html-multi-slides](#/components/html-multi-slides/index.md) | `tp-markup-multi-slides` | No additional reuse candidate identified in this review. |
| [tp-html-playground](#/components/html-playground/index.md) | `tp-button`, `tp-code-editor`, `tp-console`, `tp-drawer`, `tp-dropdown`, `tp-filesystem`, `tp-fullscreen`, `tp-icon`, `tp-icon-button`, `tp-iframe`, `tp-menu`, `tp-splitter`, `tp-switcher`, `tp-tabs`, `tp-toolbar` | No additional reuse candidate identified in this review. |
| [tp-html-single-page](#/components/html-single-page/index.md) | `tp-markup-single-page` | No additional reuse candidate identified in this review. |
| [tp-html-viewer](#/components/html-viewer/index.md) | `tp-divider`, `tp-fullscreen`, `tp-icon`, `tp-icon-button`, `tp-object-tree`, `tp-switcher`, `tp-toolbar` | Uses the shared viewer toolbar. |
| [tp-html-viewer-question](#/components/html-viewer-question/index.md) | `tp-console`, `tp-html-viewer`, `tp-iframe`, `tp-question` | No additional reuse candidate identified in this review. |
| [tp-icon](#/components/icon/index.md) | — | No additional reuse candidate identified in this review. |
| [tp-icon-button](#/components/icon-button/index.md) | `tp-icon` | The native control implements the component’s activation and keyboard behaviour. |
| [tp-icon-picker](#/components/icon-picker/index.md) | `tp-icon`, `tp-radio-list` | Palette choices are native buttons. Assess focus navigation and large-palette rendering before adopting `tp-button` for each choice. Clipboard commands serialize selections, exported markup or icon representations. A `tp-copy-code` migration would need a target exposing that exact text. |
| [tp-iframe](#/components/iframe/index.md) | — | No additional reuse candidate identified in this review. |
| [tp-include](#/components/include/index.md) | — | No additional reuse candidate identified in this review. |
| [tp-index](#/components/index/index.md) | — | No additional reuse candidate identified in this review. |
| [tp-inline](#/components/inline/index.md) | — | No additional reuse candidate identified in this review. |
| [tp-javascript](#/components/javascript/index.md) | `tp-color`, `tp-divider`, `tp-fullscreen`, `tp-icon`, `tp-icon-button`, `tp-textfield`, `tp-theme`, `tp-toolbar` | No additional reuse candidate identified in this review. |
| [tp-javascript-interpreter-question](#/components/javascript-interpreter-question/index.md) | `tp-console`, `tp-iframe`, `tp-javascript`, `tp-javascript-playground`, `tp-question` | No additional reuse candidate identified in this review. |
| [tp-javascript-notebook](#/components/javascript-notebook/index.md) | `tp-notebook` | Uses the notebook command toolbar. |
| [tp-javascript-playground](#/components/javascript-playground/index.md) | `tp-button`, `tp-code-editor`, `tp-console`, `tp-drawer`, `tp-dropdown`, `tp-filesystem`, `tp-fullscreen`, `tp-icon`, `tp-icon-button`, `tp-iframe`, `tp-menu`, `tp-splitter`, `tp-switcher`, `tp-tabs`, `tp-toolbar` | No additional reuse candidate identified in this review. |
| [tp-javascript-playground-question](#/components/javascript-playground-question/index.md) | `tp-console`, `tp-iframe`, `tp-javascript-playground`, `tp-question` | No additional reuse candidate identified in this review. |
| [tp-javascript-tracer](#/components/javascript-tracer/index.md) | `tp-code-editor`, `tp-color`, `tp-divider`, `tp-fullscreen`, `tp-icon`, `tp-icon-button`, `tp-theme`, `tp-toolbar` | No additional reuse candidate identified in this review. |
| [tp-javascript-viewer](#/components/javascript-viewer/index.md) | `tp-javascript-playground` | Uses the shared viewer toolbar. |
| [tp-javascript-viewer-question](#/components/javascript-viewer-question/index.md) | `tp-console`, `tp-iframe`, `tp-javascript-viewer`, `tp-question` | No additional reuse candidate identified in this review. |
| [tp-kakuro](#/components/kakuro/index.md) | `tp-button`, `tp-chronometer`, `tp-color`, `tp-divider`, `tp-drawer`, `tp-dropdown`, `tp-fullscreen`, `tp-icon`, `tp-icon-button`, `tp-theme`, `tp-toolbar` | Uses the shared game header. Game-specific commands use an additional toolbar. |
| [tp-lang](#/components/lang/index.md) | `tp-divider`, `tp-dropdown`, `tp-icon`, `tp-icon-button` | No additional reuse candidate identified in this review. |
| [tp-latex](#/components/latex/index.md) | `tp-biblio`, `tp-code-editor`, `tp-listof`, `tp-math`, `tp-ref`, `tp-theorem`, `tp-tikz` | No additional reuse candidate identified in this review. |
| [tp-latex-multi-pages](#/components/latex-multi-pages/index.md) | `tp-markup-multi-pages` | No additional reuse candidate identified in this review. |
| [tp-latex-multi-slides](#/components/latex-multi-slides/index.md) | `tp-markup-multi-slides` | No additional reuse candidate identified in this review. |
| [tp-latex-playground](#/components/latex-playground/index.md) | `tp-button`, `tp-code-editor`, `tp-console`, `tp-drawer`, `tp-dropdown`, `tp-filesystem`, `tp-fullscreen`, `tp-html-viewer`, `tp-icon`, `tp-icon-button`, `tp-iframe`, `tp-menu`, `tp-splitter`, `tp-switcher`, `tp-tabs`, `tp-toolbar` | No additional reuse candidate identified in this review. |
| [tp-latex-single-page](#/components/latex-single-page/index.md) | `tp-markup-single-page` | No additional reuse candidate identified in this review. |
| [tp-latex-viewer](#/components/latex-viewer/index.md) | `tp-divider`, `tp-fullscreen`, `tp-html-viewer`, `tp-icon`, `tp-icon-button`, `tp-switcher`, `tp-toolbar` | Uses the shared viewer toolbar. |
| [tp-list-table](#/components/list-table/index.md) | `tp-callout` | No additional reuse candidate identified in this review. |
| [tp-listof](#/components/listof/index.md) | `tp-biblio`, `tp-glossary`, `tp-index`, `tp-note` | No additional reuse candidate identified in this review. |
| [tp-logigram](#/components/logigram/index.md) | `tp-button`, `tp-checkbox-list`, `tp-chronometer`, `tp-color`, `tp-divider`, `tp-drawer`, `tp-dropdown`, `tp-fullscreen`, `tp-icon`, `tp-icon-button`, `tp-theme`, `tp-toolbar` | Uses the shared game header. |
| [tp-lorem-ipsum](#/components/lorem-ipsum/index.md) | `tp-callout` | No additional reuse candidate identified in this review. |
| [tp-loto](#/components/loto/index.md) | `tp-button`, `tp-chronometer`, `tp-color`, `tp-divider`, `tp-drawer`, `tp-dropdown`, `tp-fullscreen`, `tp-icon`, `tp-icon-button`, `tp-switcher`, `tp-theme`, `tp-toolbar` | Uses the shared game header. The standalone command uses `tp-button`. |
| [tp-lsystem](#/components/lsystem/index.md) | `tp-button`, `tp-button-group`, `tp-callout`, `tp-save-image` | No additional reuse candidate identified in this review. |
| [tp-map](#/components/map/index.md) | `tp-button-group`, `tp-callout`, `tp-icon-button`, `tp-xy-plot` | No additional reuse candidate identified in this review. |
| [tp-markdown](#/components/markdown/index.md) | — | Consider `tp-callout` around the formatted error diagnostic. Preserve escaping, line breaks and alert announcements. |
| [tp-markdown-blog](#/components/markdown-blog/index.md) | `tp-markup-blog` | No additional reuse candidate identified in this review. |
| [tp-markdown-multi-pages](#/components/markdown-multi-pages/index.md) | `tp-button`, `tp-calculator`, `tp-clock`, `tp-color`, `tp-divider`, `tp-drawer`, `tp-fullscreen`, `tp-global-listof`, `tp-icon`, `tp-icon-button`, `tp-lang`, `tp-markdown`, `tp-post-it-editor`, `tp-screen`, `tp-source`, `tp-splitter`, `tp-textfield`, `tp-theme`, `tp-toolbar`, `tp-tree` | No additional reuse candidate identified in this review. |
| [tp-markdown-multi-slides](#/components/markdown-multi-slides/index.md) | `tp-markup-multi-slides` | No additional reuse candidate identified in this review. |
| [tp-markdown-playground](#/components/markdown-playground/index.md) | `tp-button`, `tp-code-editor`, `tp-console`, `tp-drawer`, `tp-dropdown`, `tp-filesystem`, `tp-fullscreen`, `tp-icon`, `tp-icon-button`, `tp-iframe`, `tp-menu`, `tp-splitter`, `tp-switcher`, `tp-tabs`, `tp-toolbar` | No additional reuse candidate identified in this review. |
| [tp-markdown-single-page](#/components/markdown-single-page/index.md) | `tp-markup-single-page` | No additional reuse candidate identified in this review. |
| [tp-markdown-viewer](#/components/markdown-viewer/index.md) | `tp-divider`, `tp-fullscreen`, `tp-html-viewer`, `tp-icon`, `tp-icon-button`, `tp-markdown`, `tp-object-tree`, `tp-switcher`, `tp-toolbar` | Uses the shared viewer toolbar. |
| [tp-markdown-viewer-question](#/components/markdown-viewer-question/index.md) | `tp-console`, `tp-iframe`, `tp-markdown-viewer`, `tp-question` | No additional reuse candidate identified in this review. |
| [tp-markup-blog](#/components/markup-blog/index.md) | `tp-button`, `tp-radio-list` | No additional reuse candidate identified in this review. |
| [tp-markup-converter](#/components/markup-converter/index.md) | `tp-asciidoc-viewer`, `tp-color`, `tp-divider`, `tp-dropdown`, `tp-fullscreen`, `tp-html-viewer`, `tp-icon`, `tp-icon-button`, `tp-latex-viewer`, `tp-markdown-viewer`, `tp-menu`, `tp-restructuredtext-viewer`, `tp-tabs`, `tp-theme`, `tp-toolbar` | No additional reuse candidate identified in this review. |
| [tp-markup-multi-pages](#/components/markup-multi-pages/index.md) | `tp-button`, `tp-calculator`, `tp-clock`, `tp-color`, `tp-divider`, `tp-drawer`, `tp-fullscreen`, `tp-global-listof`, `tp-icon`, `tp-icon-button`, `tp-lang`, `tp-post-it-editor`, `tp-screen`, `tp-source`, `tp-splitter`, `tp-textfield`, `tp-theme`, `tp-toolbar`, `tp-tree` | No additional reuse candidate identified in this review. |
| [tp-markup-multi-slides](#/components/markup-multi-slides/index.md) | `tp-icon-button`, `tp-markup-multi-pages`, `tp-menu`, `tp-numberfield`, `tp-slide-note`, `tp-text-to-speech` | No additional reuse candidate identified in this review. |
| [tp-markup-single-page](#/components/markup-single-page/index.md) | `tp-button`, `tp-divider`, `tp-icon`, `tp-icon-button` | No additional reuse candidate identified in this review. |
| [tp-mask](#/components/mask/index.md) | — | No additional reuse candidate identified in this review. |
| [tp-mastermind](#/components/mastermind/index.md) | `tp-button`, `tp-chronometer`, `tp-color`, `tp-divider`, `tp-drawer`, `tp-dropdown`, `tp-fullscreen`, `tp-icon`, `tp-icon-button`, `tp-theme`, `tp-toolbar` | Uses the shared game header. The standalone command uses `tp-button`. |
| [tp-matching](#/components/matching/index.md) | `tp-callout`, `tp-dragdrop`, `tp-icon-button` | No additional reuse candidate identified in this review. |
| [tp-matching-question](#/components/matching-question/index.md) | `tp-callout`, `tp-matching`, `tp-question` | Uses the shared `tp-button` solution action. |
| [tp-math](#/components/math/index.md) | `tp-callout` | No additional reuse candidate identified in this review. |
| [tp-mathfield](#/components/mathfield/index.md) | `tp-copy-code`, `tp-dropdown`, `tp-icon-button`, `tp-textfield` | Evaluate `tp-button` for the mode selector while preserving the dropdown anchor, accessible name and focus. |
| [tp-memory](#/components/memory/index.md) | `tp-chronometer`, `tp-color`, `tp-divider`, `tp-drawer`, `tp-dropdown`, `tp-flip-card`, `tp-fullscreen`, `tp-icon`, `tp-icon-button`, `tp-switcher`, `tp-theme`, `tp-toolbar` | Uses the shared game header. |
| [tp-menu](#/components/menu/index.md) | — | No additional reuse candidate identified in this review. |
| [tp-modal](#/components/modal/index.md) | — | No additional reuse candidate identified in this review. |
| [tp-multi-choice-question](#/components/multi-choice-question/index.md) | `tp-checkbox-list`, `tp-markdown`, `tp-question` | Uses the shared `tp-button` solution action. |
| [tp-note](#/components/note/index.md) | — | No additional reuse candidate identified in this review. |
| [tp-notebook](#/components/notebook/index.md) | `tp-asciidoc-viewer`, `tp-button`, `tp-divider`, `tp-dropdown`, `tp-html-viewer`, `tp-icon`, `tp-icon-button`, `tp-javascript`, `tp-latex`, `tp-latex-viewer`, `tp-markdown-viewer`, `tp-ocaml`, `tp-prolog`, `tp-python`, `tp-restructuredtext-viewer`, `tp-scheme`, `tp-sql-viewer`, `tp-toolbar`, `tp-typescript` | Uses the notebook command toolbar. |
| [tp-numberfield](#/components/numberfield/index.md) | `tp-copy-code`, `tp-icon`, `tp-icon-button` | Native form controls supply input, focus and editing semantics. |
| [tp-object-tree](#/components/object-tree/index.md) | `tp-tree` | No additional reuse candidate identified in this review. |
| [tp-ocaml](#/components/ocaml/index.md) | `tp-color`, `tp-divider`, `tp-fullscreen`, `tp-icon`, `tp-icon-button`, `tp-textfield`, `tp-theme`, `tp-toolbar` | No additional reuse candidate identified in this review. |
| [tp-ocaml-interpreter-question](#/components/ocaml-interpreter-question/index.md) | `tp-console`, `tp-iframe`, `tp-ocaml`, `tp-ocaml-playground`, `tp-question` | No additional reuse candidate identified in this review. |
| [tp-ocaml-notebook](#/components/ocaml-notebook/index.md) | `tp-notebook` | Uses the notebook command toolbar. |
| [tp-ocaml-playground](#/components/ocaml-playground/index.md) | `tp-button`, `tp-code-editor`, `tp-console`, `tp-drawer`, `tp-dropdown`, `tp-filesystem`, `tp-fullscreen`, `tp-icon`, `tp-icon-button`, `tp-iframe`, `tp-menu`, `tp-splitter`, `tp-switcher`, `tp-tabs`, `tp-toolbar` | No additional reuse candidate identified in this review. |
| [tp-ocaml-playground-question](#/components/ocaml-playground-question/index.md) | `tp-console`, `tp-iframe`, `tp-ocaml-playground`, `tp-question` | No additional reuse candidate identified in this review. |
| [tp-ocaml-tracer](#/components/ocaml-tracer/index.md) | `tp-code-editor`, `tp-color`, `tp-divider`, `tp-fullscreen`, `tp-icon`, `tp-icon-button`, `tp-theme`, `tp-toolbar` | No additional reuse candidate identified in this review. |
| [tp-ocaml-viewer](#/components/ocaml-viewer/index.md) | `tp-ocaml-playground` | Uses the shared viewer toolbar. |
| [tp-ocaml-viewer-question](#/components/ocaml-viewer-question/index.md) | `tp-console`, `tp-iframe`, `tp-ocaml-viewer`, `tp-question` | No additional reuse candidate identified in this review. |
| [tp-popover](#/components/popover/index.md) | — | No additional reuse candidate identified in this review. |
| [tp-post-it](#/components/post-it/index.md) | `tp-box`, `tp-color`, `tp-icon-button` | No additional reuse candidate identified in this review. |
| [tp-post-it-editor](#/components/post-it-editor/index.md) | `tp-box`, `tp-button`, `tp-button-group`, `tp-cluster`, `tp-color`, `tp-dropdown`, `tp-icon`, `tp-icon-button`, `tp-numberfield`, `tp-post-it`, `tp-stack`, `tp-textfield` | No additional reuse candidate identified in this review. |
| [tp-prolog](#/components/prolog/index.md) | `tp-color`, `tp-divider`, `tp-dropdown`, `tp-fullscreen`, `tp-icon`, `tp-icon-button`, `tp-menu`, `tp-textfield`, `tp-theme`, `tp-toolbar` | No additional reuse candidate identified in this review. |
| [tp-prolog-interpreter-question](#/components/prolog-interpreter-question/index.md) | `tp-console`, `tp-iframe`, `tp-prolog`, `tp-prolog-playground`, `tp-question` | No additional reuse candidate identified in this review. |
| [tp-prolog-notebook](#/components/prolog-notebook/index.md) | `tp-notebook` | Uses the notebook command toolbar. |
| [tp-prolog-playground](#/components/prolog-playground/index.md) | `tp-button`, `tp-code-editor`, `tp-console`, `tp-drawer`, `tp-dropdown`, `tp-filesystem`, `tp-fullscreen`, `tp-icon`, `tp-icon-button`, `tp-iframe`, `tp-menu`, `tp-splitter`, `tp-switcher`, `tp-tabs`, `tp-toolbar` | No additional reuse candidate identified in this review. |
| [tp-prolog-playground-question](#/components/prolog-playground-question/index.md) | `tp-console`, `tp-iframe`, `tp-prolog-playground`, `tp-question` | No additional reuse candidate identified in this review. |
| [tp-prolog-tracer](#/components/prolog-tracer/index.md) | `tp-code-editor`, `tp-color`, `tp-divider`, `tp-fullscreen`, `tp-icon`, `tp-icon-button`, `tp-textfield`, `tp-theme`, `tp-toolbar` | No additional reuse candidate identified in this review. |
| [tp-prolog-viewer](#/components/prolog-viewer/index.md) | `tp-prolog-playground` | Uses the shared viewer toolbar. |
| [tp-prolog-viewer-question](#/components/prolog-viewer-question/index.md) | `tp-console`, `tp-iframe`, `tp-prolog-viewer`, `tp-question` | No additional reuse candidate identified in this review. |
| [tp-prose-editor](#/components/prose-editor/index.md) | `tp-asciidoc`, `tp-checkbox-list`, `tp-code-editor`, `tp-color`, `tp-dropdown`, `tp-emoji-picker`, `tp-fullscreen`, `tp-icon`, `tp-icon-button`, `tp-icon-picker`, `tp-markdown`, `tp-menu`, `tp-restructuredtext`, `tp-symbol-picker`, `tp-theme`, `tp-toolbar` | Code block controls use `tp-toolbar`. Evaluate `tp-dialog` for native dialog-form prompts. |
| [tp-puzzle](#/components/puzzle/index.md) | `tp-button`, `tp-chronometer`, `tp-color`, `tp-divider`, `tp-drawer`, `tp-dropdown`, `tp-fullscreen`, `tp-icon`, `tp-icon-button`, `tp-theme`, `tp-toolbar` | Uses the shared game header. Game-specific commands use an additional toolbar. |
| [tp-python](#/components/python/index.md) | `tp-color`, `tp-divider`, `tp-fullscreen`, `tp-icon`, `tp-icon-button`, `tp-textfield`, `tp-theme`, `tp-toolbar` | No additional reuse candidate identified in this review. |
| [tp-python-interpreter-question](#/components/python-interpreter-question/index.md) | `tp-console`, `tp-iframe`, `tp-python`, `tp-python-playground`, `tp-question` | No additional reuse candidate identified in this review. |
| [tp-python-notebook](#/components/python-notebook/index.md) | `tp-notebook` | Uses the notebook command toolbar. |
| [tp-python-playground](#/components/python-playground/index.md) | `tp-button`, `tp-code-editor`, `tp-console`, `tp-drawer`, `tp-dropdown`, `tp-filesystem`, `tp-fullscreen`, `tp-icon`, `tp-icon-button`, `tp-iframe`, `tp-menu`, `tp-splitter`, `tp-switcher`, `tp-tabs`, `tp-toolbar` | No additional reuse candidate identified in this review. |
| [tp-python-playground-question](#/components/python-playground-question/index.md) | `tp-console`, `tp-iframe`, `tp-python-playground`, `tp-question` | No additional reuse candidate identified in this review. |
| [tp-python-tracer](#/components/python-tracer/index.md) | `tp-code-editor`, `tp-color`, `tp-divider`, `tp-fullscreen`, `tp-icon`, `tp-icon-button`, `tp-theme`, `tp-toolbar` | No additional reuse candidate identified in this review. |
| [tp-python-viewer](#/components/python-viewer/index.md) | `tp-python-playground` | Uses the shared viewer toolbar. |
| [tp-python-viewer-question](#/components/python-viewer-question/index.md) | `tp-console`, `tp-iframe`, `tp-python-viewer`, `tp-question` | No additional reuse candidate identified in this review. |
| [tp-question](#/components/question/index.md) | `tp-badge`, `tp-button`, `tp-button-group`, `tp-callout`, `tp-copy-code`, `tp-icon`, `tp-icon-button`, `tp-mask`, `tp-switcher`, `tp-tabs`, `tp-timer` | The solution action uses `tp-button`. Evaluate `tp-copy-code` for the AI prompt. |
| [tp-radio-list](#/components/radio-list/index.md) | — | Native form controls supply input, focus and editing semantics. |
| [tp-ref](#/components/ref/index.md) | `tp-biblio`, `tp-button`, `tp-equanum`, `tp-glossary`, `tp-index`, `tp-note`, `tp-tooltip` | No additional reuse candidate identified in this review. |
| [tp-restructuredtext](#/components/restructuredtext/index.md) | — | Consider `tp-callout` around the formatted error diagnostic. Preserve escaping, line breaks and alert announcements. |
| [tp-restructuredtext-blog](#/components/restructuredtext-blog/index.md) | `tp-markup-blog` | No additional reuse candidate identified in this review. |
| [tp-restructuredtext-multi-pages](#/components/restructuredtext-multi-pages/index.md) | `tp-markup-multi-pages` | No additional reuse candidate identified in this review. |
| [tp-restructuredtext-multi-slides](#/components/restructuredtext-multi-slides/index.md) | `tp-markup-multi-slides` | No additional reuse candidate identified in this review. |
| [tp-restructuredtext-playground](#/components/restructuredtext-playground/index.md) | `tp-button`, `tp-code-editor`, `tp-console`, `tp-drawer`, `tp-dropdown`, `tp-filesystem`, `tp-fullscreen`, `tp-icon`, `tp-icon-button`, `tp-iframe`, `tp-menu`, `tp-splitter`, `tp-switcher`, `tp-tabs`, `tp-toolbar` | No additional reuse candidate identified in this review. |
| [tp-restructuredtext-single-page](#/components/restructuredtext-single-page/index.md) | `tp-markup-single-page` | No additional reuse candidate identified in this review. |
| [tp-restructuredtext-viewer](#/components/restructuredtext-viewer/index.md) | `tp-divider`, `tp-fullscreen`, `tp-html-viewer`, `tp-icon`, `tp-icon-button`, `tp-object-tree`, `tp-restructuredtext`, `tp-switcher`, `tp-toolbar` | Uses the shared viewer toolbar. |
| [tp-restructuredtext-viewer-question](#/components/restructuredtext-viewer-question/index.md) | `tp-console`, `tp-iframe`, `tp-question`, `tp-restructuredtext-viewer` | No additional reuse candidate identified in this review. |
| [tp-save-audio](#/components/save-audio/index.md) | `tp-dropdown`, `tp-icon`, `tp-icon-button` | No additional reuse candidate identified in this review. |
| [tp-save-image](#/components/save-image/index.md) | `tp-dropdown`, `tp-icon`, `tp-icon-button` | No additional reuse candidate identified in this review. |
| [tp-scheme](#/components/scheme/index.md) | `tp-color`, `tp-divider`, `tp-fullscreen`, `tp-icon`, `tp-icon-button`, `tp-textfield`, `tp-theme`, `tp-toolbar` | No additional reuse candidate identified in this review. |
| [tp-scheme-interpreter-question](#/components/scheme-interpreter-question/index.md) | `tp-console`, `tp-iframe`, `tp-question`, `tp-scheme`, `tp-scheme-playground` | No additional reuse candidate identified in this review. |
| [tp-scheme-notebook](#/components/scheme-notebook/index.md) | `tp-notebook` | Uses the notebook command toolbar. |
| [tp-scheme-playground](#/components/scheme-playground/index.md) | `tp-button`, `tp-code-editor`, `tp-console`, `tp-drawer`, `tp-dropdown`, `tp-filesystem`, `tp-fullscreen`, `tp-icon`, `tp-icon-button`, `tp-iframe`, `tp-menu`, `tp-splitter`, `tp-switcher`, `tp-tabs`, `tp-toolbar` | No additional reuse candidate identified in this review. |
| [tp-scheme-playground-question](#/components/scheme-playground-question/index.md) | `tp-console`, `tp-iframe`, `tp-question`, `tp-scheme-playground` | No additional reuse candidate identified in this review. |
| [tp-scheme-tracer](#/components/scheme-tracer/index.md) | `tp-code-editor`, `tp-color`, `tp-divider`, `tp-fullscreen`, `tp-icon`, `tp-icon-button`, `tp-theme`, `tp-toolbar` | No additional reuse candidate identified in this review. |
| [tp-scheme-viewer](#/components/scheme-viewer/index.md) | `tp-scheme-playground` | Uses the shared viewer toolbar. |
| [tp-scheme-viewer-question](#/components/scheme-viewer-question/index.md) | `tp-console`, `tp-iframe`, `tp-question`, `tp-scheme-viewer` | No additional reuse candidate identified in this review. |
| [tp-screen](#/components/screen/index.md) | `tp-button`, `tp-icon-button`, `tp-iframe`, `tp-menu`, `tp-modal`, `tp-toolbar` | Preview settings and confirmation actions use separate toolbars. |
| [tp-sidebar](#/components/sidebar/index.md) | — | No additional reuse candidate identified in this review. |
| [tp-single-choice-question](#/components/single-choice-question/index.md) | `tp-markdown`, `tp-question`, `tp-radio-list` | Uses the shared `tp-button` solution action. |
| [tp-skeleton](#/components/skeleton/index.md) | — | No additional reuse candidate identified in this review. |
| [tp-slide-note](#/components/slide-note/index.md) | `tp-text-to-speech` | No additional reuse candidate identified in this review. |
| [tp-slider](#/components/slider/index.md) | — | No additional reuse candidate identified in this review. |
| [tp-slope-simulator](#/components/slope-simulator/index.md) | `tp-badge`, `tp-button`, `tp-code-editor`, `tp-dropdown`, `tp-icon-button`, `tp-numberfield`, `tp-radio-list`, `tp-toolbar` | Profile editor commands use `tp-toolbar`. The movable point retains slider semantics. |
| [tp-solitaire](#/components/solitaire/index.md) | `tp-chronometer`, `tp-color`, `tp-divider`, `tp-dragdrop`, `tp-drawer`, `tp-dropdown`, `tp-fullscreen`, `tp-icon`, `tp-icon-button`, `tp-theme`, `tp-toolbar` | Uses the shared game header. |
| [tp-source](#/components/source/index.md) | `tp-icon-button` | No additional reuse candidate identified in this review. |
| [tp-speech-to-text](#/components/speech-to-text/index.md) | `tp-audio-recorder`, `tp-button`, `tp-button-group`, `tp-stack`, `tp-textfield` | No additional reuse candidate identified in this review. |
| [tp-splitter](#/components/splitter/index.md) | — | No additional reuse candidate identified in this review. |
| [tp-spreadsheet-editor](#/components/spreadsheet-editor/index.md) | `tp-color`, `tp-dropdown`, `tp-formula-picker`, `tp-fullscreen`, `tp-icon`, `tp-icon-button`, `tp-menu`, `tp-theme`, `tp-toolbar` | Clipboard commands serialize selections, exported markup or icon representations. A `tp-copy-code` migration would need a target exposing that exact text. |
| [tp-sql-notebook](#/components/sql-notebook/index.md) | `tp-notebook` | Uses the notebook command toolbar. |
| [tp-sql-playground](#/components/sql-playground/index.md) | `tp-button`, `tp-code-editor`, `tp-console`, `tp-drawer`, `tp-dropdown`, `tp-filesystem`, `tp-fullscreen`, `tp-icon`, `tp-icon-button`, `tp-iframe`, `tp-menu`, `tp-splitter`, `tp-switcher`, `tp-tabs`, `tp-toolbar` | No additional reuse candidate identified in this review. |
| [tp-sql-viewer](#/components/sql-viewer/index.md) | `tp-sql-playground` | Uses the shared viewer toolbar. |
| [tp-stack](#/components/stack/index.md) | — | No additional reuse candidate identified in this review. |
| [tp-sudoku](#/components/sudoku/index.md) | `tp-button`, `tp-chronometer`, `tp-color`, `tp-divider`, `tp-drawer`, `tp-dropdown`, `tp-fullscreen`, `tp-icon`, `tp-icon-button`, `tp-theme`, `tp-toolbar` | Uses the shared game header. |
| [tp-switcher](#/components/switcher/index.md) | — | No additional reuse candidate identified in this review. |
| [tp-symbol-picker](#/components/symbol-picker/index.md) | `tp-radio-list` | Palette choices are native buttons. Assess focus navigation and large-palette rendering before adopting `tp-button` for each choice. |
| [tp-table-editor](#/components/table-editor/index.md) | `tp-button`, `tp-checkbox-list`, `tp-color`, `tp-contextmenu`, `tp-datefield`, `tp-divider`, `tp-dropdown`, `tp-fullscreen`, `tp-icon`, `tp-icon-button`, `tp-mathfield`, `tp-menu`, `tp-numberfield`, `tp-save-image`, `tp-screen`, `tp-tabs`, `tp-textfield`, `tp-theme`, `tp-timefield`, `tp-toolbar` | Native controls represent interactive board cells, editor cells or movable points. Preserve their focus and selection behaviour. Clipboard commands serialize selections, exported markup or icon representations. A `tp-copy-code` migration would need a target exposing that exact text. |
| [tp-tabs](#/components/tabs/index.md) | `tp-icon` | No additional reuse candidate identified in this review. |
| [tp-tangram](#/components/tangram/index.md) | `tp-button-group`, `tp-chronometer`, `tp-color`, `tp-divider`, `tp-drawer`, `tp-dropdown`, `tp-fullscreen`, `tp-icon`, `tp-icon-button`, `tp-theme`, `tp-toolbar` | Uses the shared game header. The selected-piece commands form a separate contextual group. |
| [tp-text-to-speech](#/components/text-to-speech/index.md) | `tp-button`, `tp-button-group`, `tp-dropdown`, `tp-icon`, `tp-icon-button`, `tp-typewriting` | No additional reuse candidate identified in this review. |
| [tp-textfield](#/components/textfield/index.md) | `tp-copy-code`, `tp-icon`, `tp-icon-button` | Native form controls supply input, focus and editing semantics. |
| [tp-theme](#/components/theme/index.md) | `tp-divider`, `tp-dropdown`, `tp-icon`, `tp-icon-button` | No additional reuse candidate identified in this review. |
| [tp-theorem](#/components/theorem/index.md) | — | No additional reuse candidate identified in this review. |
| [tp-tikz](#/components/tikz/index.md) | — | No additional reuse candidate identified in this review. |
| [tp-timefield](#/components/timefield/index.md) | `tp-copy-code`, `tp-icon-button` | No additional reuse candidate identified in this review. |
| [tp-timeline](#/components/timeline/index.md) | `tp-callout`, `tp-icon` | No additional reuse candidate identified in this review. |
| [tp-timer](#/components/timer/index.md) | `tp-icon`, `tp-icon-button` | No additional reuse candidate identified in this review. |
| [tp-toc](#/components/toc/index.md) | `tp-tree` | No additional reuse candidate identified in this review. |
| [tp-toolbar](#/components/toolbar/index.md) | `tp-divider` | No additional reuse candidate identified in this review. |
| [tp-tooltip](#/components/tooltip/index.md) | — | No additional reuse candidate identified in this review. |
| [tp-tree](#/components/tree/index.md) | `tp-dragdrop`, `tp-icon-button` | Consider `tp-button` and `tp-divider` for context-menu actions and separators. Check disabled actions, shortcut labels and focus. |
| [tp-turtle](#/components/turtle/index.md) | `tp-button`, `tp-toolbar` | Replay and Save SVG use `tp-button` inside `tp-toolbar`. Evaluate `tp-save-image` against the current export contract. |
| [tp-typescript](#/components/typescript/index.md) | `tp-color`, `tp-divider`, `tp-fullscreen`, `tp-icon`, `tp-icon-button`, `tp-textfield`, `tp-theme`, `tp-toolbar` | No additional reuse candidate identified in this review. |
| [tp-typescript-interpreter-question](#/components/typescript-interpreter-question/index.md) | `tp-console`, `tp-iframe`, `tp-question`, `tp-typescript`, `tp-typescript-playground` | No additional reuse candidate identified in this review. |
| [tp-typescript-notebook](#/components/typescript-notebook/index.md) | `tp-notebook` | Uses the notebook command toolbar. |
| [tp-typescript-playground](#/components/typescript-playground/index.md) | `tp-button`, `tp-code-editor`, `tp-console`, `tp-drawer`, `tp-dropdown`, `tp-filesystem`, `tp-fullscreen`, `tp-icon`, `tp-icon-button`, `tp-iframe`, `tp-menu`, `tp-splitter`, `tp-switcher`, `tp-tabs`, `tp-toolbar` | No additional reuse candidate identified in this review. |
| [tp-typescript-playground-question](#/components/typescript-playground-question/index.md) | `tp-console`, `tp-iframe`, `tp-question`, `tp-typescript-playground` | No additional reuse candidate identified in this review. |
| [tp-typescript-tracer](#/components/typescript-tracer/index.md) | `tp-code-editor`, `tp-color`, `tp-divider`, `tp-fullscreen`, `tp-icon`, `tp-icon-button`, `tp-theme`, `tp-toolbar` | No additional reuse candidate identified in this review. |
| [tp-typescript-viewer](#/components/typescript-viewer/index.md) | `tp-typescript-playground` | Uses the shared viewer toolbar. |
| [tp-typescript-viewer-question](#/components/typescript-viewer-question/index.md) | `tp-console`, `tp-iframe`, `tp-question`, `tp-typescript-viewer` | No additional reuse candidate identified in this review. |
| [tp-typewriting](#/components/typewriting/index.md) | — | No additional reuse candidate identified in this review. |
| [tp-video-player](#/components/video-player/index.md) | `tp-button`, `tp-frame` | No additional reuse candidate identified in this review. |
| [tp-wari](#/components/wari/index.md) | `tp-button`, `tp-chronometer`, `tp-color`, `tp-divider`, `tp-drawer`, `tp-dropdown`, `tp-fullscreen`, `tp-icon`, `tp-icon-button`, `tp-theme`, `tp-toolbar` | Uses the shared game header. Game commands and move playback each use a separate toolbar. |
| [tp-word-cloud](#/components/word-cloud/index.md) | `tp-icon` | No additional reuse candidate identified in this review. |
| [tp-xy-plot](#/components/xy-plot/index.md) | `tp-icon-button`, `tp-save-image`, `tp-theme`, `tp-toolbar` | Both pairs of graph controls and the definition editor use `tp-toolbar`. The zoom header retains its native dialog submission form. |
| [tp-yakazu](#/components/yakazu/index.md) | `tp-button`, `tp-chronometer`, `tp-color`, `tp-divider`, `tp-drawer`, `tp-dropdown`, `tp-fullscreen`, `tp-icon`, `tp-icon-button`, `tp-theme`, `tp-toolbar` | Uses the shared game header. |
