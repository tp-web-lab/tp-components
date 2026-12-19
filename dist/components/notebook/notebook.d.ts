/**
 * @module components/notebook
 * @summary Interactive notebook combining markup and executable code cells.
 * @tp-dependency tp-icon-button
 * @summary Icon-only button component backed by tp-icon.
 * @tp-dependency tp-button
 * @summary Button component that supports native button and link rendering.
 * @tp-dependency tp-icon
 * @summary SVG icon component with inline, URL, and registry sources.
 * @tp-dependency tp-dropdown
 * @summary Displays an anchored dropdown menu.
 * @tp-dependency tp-divider
 * @summary Draws a horizontal or vertical separator.
 * @tp-dependency tp-html-viewer
 * @summary Displays editable HTML code and its rendered result.
 * @tp-dependency tp-asciidoc-viewer
 * @summary Displays editable AsciiDoc code and its rendered result.
 * @tp-dependency tp-markdown-viewer
 * @summary Displays editable Markdown code and its rendered result.
 * @tp-dependency tp-restructuredtext-viewer
 * @summary Displays editable reStructuredText code and its rendered result.
 * @tp-dependency tp-javascript
 * @summary Displays and runs one JavaScript example in a compact interface.
 * @tp-dependency tp-typescript
 * @summary Displays and runs one TypeScript example in a compact interface.
 * @tp-dependency tp-python
 * @summary Displays and runs one Python example in a compact interface.
 * @tp-dependency tp-prolog
 * @summary Displays and runs one Prolog example in a compact interface.
 * @tp-dependency tp-sql-viewer
 * @summary Displays and runs one SQL example in a compact interface.
 */
import "../toolbar/toolbar.js";
import "../base/base.js";
import "../icon-button/icon-button.js";
import "../button/button.js";
import "../icon/icon.js";
import "../dropdown/dropdown.js";
import "../divider/divider.js";
import "../html-viewer/html-viewer.js";
import "../asciidoc-viewer/asciidoc-viewer.js";
import "../latex-viewer/latex-viewer.js";
import "../latex/latex.js";
import "../markdown-viewer/markdown-viewer.js";
import "../restructuredtext-viewer/restructuredtext-viewer.js";
import "../javascript/javascript.js";
import "../typescript/typescript.js";
import "../python/python.js";
import "../scheme/scheme.js";
import "../ocaml/ocaml.js";
import "../prolog/prolog.js";
import "../sql-viewer/sql-viewer.js";
import { type TpComponentStyle, TpRenderable } from "../base/base.js";
type NotebookLanguage = "javascript" | "typescript" | "python" | "scheme" | "ocaml" | "prolog" | "sql";
/** Resolves the loader used by a standalone notebook preview. */
export declare function getNotebookLoaderUrl(moduleHref?: string): string;
/**
 * The custom `<tp-notebook>` element combines editable markup cells and executable programming-language cells.
 *
 * @tagname tp-notebook
 * @cssprop [--tp-notebook-add-icon-size=1.25rem] Size of the add-cell icon.
 * @cssprop [--tp-notebook-language-icon-size=1.25em] Size of language icons in cell controls.
 * @cssprop [--tp-notebook-menu-offset=4px] Distance between the dropdown and its anchor.
 * @cssprop [--tp-notebook-title-icon-size=1.75em] Size of the component title icon.
 * @cssprop [--tp-notebook-export-brand=unset] Brand seed captured from the computed --tp-brand-seed when exporting standalone HTML. Written on the exported body only when a seed is available, as a fallback for its color theme.
 * @summary Combines editable markup cells and executable programming-language cells.
 * @attr {string} language = "javascript" - Programming language enforced by a specialized notebook.
 * @attr {string} src = "" - JSON notebook file.
 * @attr {string} label = "Generic Notebook" - Title displayed in the center of the exported HTML toolbar. Defaults to the notebook type name; an empty value hides it.
 * @attr {string} logo = "notebook" - TP icon name or SVG URL displayed in a borderless button at the start of the exported HTML toolbar, with a fixed height of 2em and proportional width. Defaults to the notebook type icon; an empty value hides it.
 * @attr {string} repository = "" - Directory containing project.json and .files.json.
 * @attr {boolean} readonly = false - Makes all notebook editors read-only and disables structural changes.
 * @event tp-notebook-load Emitted after inline, src, or repository cells are loaded.
 * @eventdetail tp-notebook-load { source: "inline" | "src" | "repository" | "file"; cells: number }
 * @event tp-notebook-change Emitted after the cell collection changes.
 * @eventdetail tp-notebook-change { cells: number }
 * @keyboard {Shift+Enter} Reload changed source and execute the current cell query, or render the current markup cell.
 * @example
 * <tp-notebook>
 *   <script type="tp/markdown">
 *     # Notebook example
 *     Here is a notebook that combines AsciiDoc, HTML, LaTeX, Markdown and reStructuredText as markup languages, and Python and JavaScript as programming languages.
 *
 *     ## Calculation
 *     We perform a simple multiplication in Python to demonstrate the calculation.
 *   </script>
 *   <script type="tp/python" query="x">
 *     x = 6 * 7
 *   </script>
 *   <script type="tp/restructuredtext" doctest="">
 *     .. h2::
 *
 *        Verification
 *
 *     We use the doctest blocks in reStructuredText to verify the output of the Python code.
 *
 *     >>> print(6 * 7)
 *     42
 *   </script>
 *   <script type="tp/html">
 *     In JavaScript, we would have written the following code:
 *   </script>
 *   <script type="tp/javascript" query="x">
 *     const x = 6 * 7;
 *   </script>
 *   <script type="tp/asciidoc">
 *     == Result
 *     The result of the multiplication is displayed using Asciidoc and Mathjax:
 *
 *     latexmath:[x = 6 * 7 = 42]
 *   </script>
 *   <script type="tp/latex">
 *     \section*{LaTeX and TP styles}
 *     The same result can be written in LaTeX: $6 \times 7 = 42$.
 *
 *     \begin{itemize}
 *       \item Ordinary lists use the shared TP styles.
 *       \item Nested lists keep their hierarchy.
 *         \begin{itemize}
 *           \item This is a nested item.
 *         \end{itemize}
 *     \end{itemize}
 *
 *     \wcTpCallout[variant=info,heading=LaTeX inside a component]{
 *       \textbf{The component controls its appearance.}
 *       \begin{itemize}
 *         \item Keep the LaTeX source readable.
 *         \item Reuse the same TP typography and list styles.
 *       \end{itemize}
 *     }
 *   </script>
 * </tp-notebook>
 */
export declare class TpNotebook extends TpRenderable {
    protected static readonly componentStyle: TpComponentStyle;
    private static nextId;
    private cells;
    private initialCells;
    private cellsEl;
    private selectedIndex;
    private readonly instanceId;
    private executionScopeVersion;
    private notebookName;
    private fileHandle;
    private viewerObservers;
    private runningAll;
    private previewing;
    private markupLanguage;
    private codeLanguage;
    static get observedAttributes(): string[];
    get language(): NotebookLanguage;
    /** Title displayed in the center of the exported HTML toolbar. */
    get label(): string;
    set label(value: string);
    /** Exported toolbar icon; defaults to the notebook type, with empty hiding it. */
    get logo(): string;
    set logo(value: string);
    get readonly(): boolean;
    set readonly(value: boolean);
    private readonly handleRunShortcut;
    connectedCallback(): void;
    disconnectedCallback(): void;
    protected attributeChangedCallback(name: string, oldValue: string | null, value: string | null): void;
    private loadRevision;
    private load;
    private fetchJson;
    private loadRepository;
    private readInlineCells;
    /** Optional runtime information shared with the standalone HTML export. */
    protected getRuntimeInformation(): HTMLElement | null;
    private renderShell;
    private filesMenu;
    /** Opens the file chooser for a saved JSON notebook or exported HTML notebook. */
    chooseNotebookFile(format: "json" | "html"): void;
    /** Imports a notebook file and replaces the current cells. */
    loadNotebookFile(file: File): Promise<void>;
    private importHtmlFile;
    private notebookBlob;
    /** Saves the notebook; true requests a new destination. */
    saveNotebook(saveAs: boolean): Promise<void>;
    private standaloneHtml;
    private createRenderedCell;
    private htmlBlob;
    /** Switches between editing and previewing the notebook. */
    togglePreview(): void;
    private updatePreviewButton;
    /** Exports a standalone interactive HTML notebook. */
    exportHtml(): Promise<void>;
    private configureDropdownTrigger;
    private menuTrigger;
    private languageControls;
    private updateLanguageControls;
    private languageMenu;
    private restrictedLanguageButton;
    private button;
    protected render(): void;
    private renderCell;
    private createViewer;
    private observeViewer;
    private handleAction;
    private performAction;
    /** Adds and selects a markup or code cell in the requested language. */
    addCell(type: "markup" | "code", language: string): void;
    private get executionScope();
    /** Selects a notebook cell by zero-based index and updates its available commands. */
    selectCell(index: number): void;
    private syncSelection;
    private syncEditorToolbarButton;
    private syncReadonly;
    private captureAllCells;
    private captureCell;
    private emitChange;
    /** Runs the run all notebook action on the selected cell or notebook, respecting readonly mode. */
    runAll(): Promise<void>;
    /** Runs the reset notebook action on the selected cell or notebook, respecting readonly mode. */
    reset(): Promise<void>;
    /** Runs the up notebook action on the selected cell or notebook, respecting readonly mode. */
    moveCellUp(): Promise<void>;
    /** Runs the down notebook action on the selected cell or notebook, respecting readonly mode. */
    moveCellDown(): Promise<void>;
    /** Runs the duplicate notebook action on the selected cell or notebook, respecting readonly mode. */
    duplicateCell(): Promise<void>;
    /** Runs the delete notebook action on the selected cell or notebook, respecting readonly mode. */
    deleteCell(): Promise<void>;
    /** Runs the editor toolbar notebook action on the selected cell or notebook, respecting readonly mode. */
    toggleEditorToolbar(): Promise<void>;
    /** Runs the add markup notebook action on the selected cell or notebook, respecting readonly mode. */
    addMarkupCell(): Promise<void>;
    /** Runs the add language notebook action on the selected cell or notebook, respecting readonly mode. */
    addCodeCell(): Promise<void>;
}
declare global {
    interface HTMLElementTagNameMap {
        "tp-notebook": TpNotebook;
    }
}
export {};
