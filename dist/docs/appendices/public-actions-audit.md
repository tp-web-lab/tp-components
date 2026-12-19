# Named public actions audit

Updated December 3, 2026.

Every action owned by a component should be available through a documented, named public method. This includes keyboard shortcuts, pointer gestures and drag-and-drop operations. Embedded editors, trees, dropdowns and fullscreen controls expose their own methods.

## December review

The audit scanned 258 component classes and the manifests and interaction tables for all 249 published components. The command checks cover 94 literal command branches and 123 menu bindings in 12 playgrounds. Reviewing direct click, keyboard, input and pointer handlers identified additional commands outside those checks.

| Component | Examples of actions now available to scripts |
| --- | --- |
| Code editor | Use `toggleEditorPanel()` for F2 and `toggleToolbar()` for F1. |
| Binary, Sudoku and Yakazu | Choose the player with `setPlayer()`. Use `restartPlayback()`, `previousFrame()`, `nextFrame()`, `play()`, `pause()` and `setPlaybackSpeed()` for the solution toolbar. Binary and Yakazu also expose their Create menus through `create()`. |
| Chess and Checkers | Activate a square. Chess also accepts or cancels a pending pawn promotion. |
| Kakuro, Suguru, Logigram and Mastermind | Enter digits or notes, mark a logic-grid cell, select a color, place a peg or check the current guess. |
| Solitaire | Activate a card, move the selection to a tableau pile or foundation, or send an exposed card to its matching foundation. |
| Tree and Dragdrop | Select a tree item, navigate from it in four directions, or start, target, complete and cancel a standalone drag operation. |
| Compare, Splitter, Drawer and Slide note | Position the divider, resize the drawer or toggle speaker notes. |
| Graph editor and Geometry | Select graph elements by identifier. In Geometry, choose and apply a tool, rename an object, open its F2 name editor or change its appearance. |
| Analog circuit, Geometric optics and Query tree | Change selected circuit values and units, optical parameters and profiles, or fields on relational operators. |
| Spreadsheet editor and Table editor | Select, edit and search spreadsheet cells, resize a column, or open a table cell’s context menu at supplied coordinates. |

Run `pnpm api:check-methods` to validate the named action contracts in TypeScript and the published Methods entries. The generated manifests contain 2,738 method signatures including inherited entries. The structural checks examine every component. Behavioral tests exercise selected actions and state transitions. Dynamically assembled controls and browser-specific gestures still require interaction testing to establish complete coverage.

### Button and keyboard follow-up

| Component or family | Public methods for the reviewed interactions |
| --- | --- |
| Radio and checkbox lists | `selectChoice(index)` and `toggleChoice(index)` activate an enabled choice using its one-based index. |
| Binary, Sudoku and Yakazu | `selectCell(row, col)`, `enterDigit(row, col, value)`, `eraseCell(...)` and `moveFocus(...)` use the grid engine's editing and navigation rules. Coordinates are zero-based. |
| Crossword and Cryptarithm | Crossword exposes letter entry, deletion, focus, selection and direction changes. Cryptarithm exposes `selectLetter(letter)` and `setAssignment(letter, value)`. |
| Logiku | `setNoteMode(enabled)`, `enterNoteCell(id, coord)`, `place(id, coord, replace)` and `selectTile(coord, notes)` share the board's entry and selection state. The help menu exposes its four assistance actions. |
| Chess, Checkers, Wari, Logigram, Kakuro and Suguru | `moveFocus(...)` follows the board's navigation rules. Chess and Checkers expose `cancelSelection()`. |
| Puzzle and Tangram | `movePieceBy(id, dx, dy)` moves a piece by the keyboard offset. `cancelInteraction()` cancels the current interaction. |
| Menu, Contextmenu and Dropdown | `focusItem(item)` moves the roving tab stop. `toggleSubmenu(...)` controls a branch. Menu and Contextmenu also expose leaf selection. |
| Slider, Timeline and XY plot | `scrollPage(direction)` scrolls a strip or timeline. Slider also exposes its start and end. XY plot exposes `panView(horizontal, vertical)` alongside its zoom and history commands. |
| Slope simulator | `movePoint(track, effort)`, `endMovement()` and `selectProfile(index)` control route movement and stage selection. |
| Graph and table editors | `moveSelectionBy(dx, dy)` moves selected nodes. Geometry exposes object and animation selection. Table editor exposes `extendSelection(...)` and `resizeColumn(column, width)`. |
| Component viewer, Notebook, Ref and Listof | `selectPanel(panel)`, `selectCell(index)`, `showReference()` / `hideReference()` and `navigateToEntry(target)` expose their respective controls. |

The command checker also inspects keyboard switch branches. For public methods that delegate with a literal argument, it checks the called handler and the argument together. Methods in the direct-action contracts must also appear in the generated component manifests. The interaction tests exercise selected bindings, including disabled choices, undo, focus and movement.

## November review

## Display regression found after the initial audit

The initial audit checked generated metadata but missed a presentation filter in the Component viewer: `api.methods` was filtered to exclude inherited methods. Consequently, LaTeX playground showed no methods and the other playgrounds showed only their own overrides or additions, despite their complete manifests.

The Doc / Methods table now includes every published public method, whether inherited or declared locally, for every component. Twelve regression cases load the actual playground manifests, open the Methods tab and verify every signature and description in the displayed panel. The complete Component viewer suite passes **43 tests**. A Chromium check also opens the visible Methods panel of all twelve playgrounds and confirms their Run, Reset, project and file-action methods. This corrects the initial audit's insufficient verification of the displayed documentation.

## Corrections

| Component family | Public actions added or completed |
| --- | --- |
| All twelve playgrounds, inherited by their programming viewers | `newProject`, `clearProject`, `openSourceFile`, `importProject`, `saveFile`, `saveFileAs`, `exportProject`, `loadExample`, `showLanguageHelp`, `saveInMemory`, `loadFromMemory`, `clearMemory` |
| HTML, JavaScript and TypeScript playgrounds | `setImportmap`; the HTML menu now applies its previously inactive choices |
| Python playground | `setLibraries` |
| AsciiDoc, Markdown and reStructuredText playgrounds | `setExtensions` |
| SQL playground | Existing `resetActiveDatabase` now returns the rerun promise; DB Reset is included in user help |
| Multi-page readers | `scrollToTop`, `toggleSidebarWidth`, `toggleSidebarSearch` |
| Multi-slide readers | `advanceProgress`, `rewindProgress` |
| Markup viewers | `selectOutputMode` |
| Markup converter | `openImport` |
| Notebook | `chooseNotebookFile` |
| Prose editor | `downloadHTML`, `downloadHTMLAs`, `addTableCaption`, `insertPickerText`, `insertInlineIcon`; editing methods respect readonly |
| Tree and file tree | `addLeaf`, `addBranch`, `duplicateNode`, `deleteNode`, `copyPath`; tree edits retain capability checks and request events |
| Color picker | `copyToken`, `scrollToSection` |
| Mathfield | `selectMode`, `toggleModeMenu` |
| Audio playlist | `selectTrack` |
| Graph editor | `selectShapeType`, `selectCommentColor` |
| Analog circuit | `setMeasurementMode` |
| Component viewer | `renderPreview` |
| Question subclasses | `openSolutionPanel`, retaining the disabled-solution guard |

Browser-memory commands now store one project per playground language. Loading a saved project does not execute it. Clearing browser memory retains the current project. File dialogs still require a user gesture where the browser imposes one.

## November checks

`pnpm api:check-methods` now combines three checks:

- Descriptions of the 2,370 public API signatures in generated manifests, including inherited methods.
- A source inspection of 254 component classes and 93 literal command branches, with explicit explanations for delegated and legacy commands.
- 123 menu bindings in the 12 concrete playgrounds. An unrecognized menu action or missing public method fails the check.

The source inspection covers switch-based command handlers, named public delegates and inheritance. Inline click handlers were also inspected during this review. This is a structural regression check, not proof that every possible dynamically constructed control has been exercised. Runtime tests remain necessary for guards, events, file chooser cancellation and asynchronous completion.

API manifests and TypeDoc were regenerated. The documentation check covers 246 interaction pages, including source-defined button icons and states. The 246 introductions, 1,230 Basic usage examples and 1,230 Javascript API examples remain synchronized.

## November test results and limits

- New playground action and tree-capability tests, with sidebar regression tests: **18 passed**.
- Existing playground specializations and code-editor suite: **61 passed**.
- Targeted prose-editor save, picker, table and file-action tests: **5 passed**.
- A broader jsdom run recorded **162 passing tests**, but did not complete successfully: the prose-editor suite hit an afterEach timeout and its worker eventually exhausted its heap. That run must not be reported as fully passing. The five targeted prose tests passed separately; the full-suite memory failure remains unresolved.
- Final rerun after asynchronous API adjustments: **86 passed** across playground action tests, SQL, the color picker and code editor. These overlap the suites above and are not an additional independent total.
- TypeScript and focused Biome checks passed.

These checks do not rerun native Safari, Firefox or Chrome interaction suites for every button. Prior browser results elsewhere in the audit do not constitute execution coverage for all of the new public methods.
