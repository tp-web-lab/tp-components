/** @module components/table-editor */
/**
 * @tp-dependency tp-base
 * @summary Shared base class for tp-* components.
 */
/**
 * @tp-dependency tp-button
 * @summary Button component that supports native button and link rendering.
 */
/**
 * @tp-dependency tp-checkbox-list
 * @summary Transforms a list into a group of checkboxes.
 */
/**
 * @tp-dependency tp-color
 * @summary Brand color preset controller scoped to the containing element.
 */
/**
 * @tp-dependency tp-contextmenu
 * @summary Accessible context menu built from a nested list.
 */
/**
 * @tp-dependency tp-datefield
 * @summary Native date field with labels, constraints, picker access, and clearing.
 */
/**
 * @tp-dependency tp-divider
 * @summary Visual separator for menus, dropdowns, toolbars, and layouts.
 */
/**
 * @tp-dependency tp-dropdown
 * @summary Dropdown menu component.
 */
/**
 * @tp-dependency tp-fullscreen
 * @summary Fullscreen controller button.
 */
/**
 * @tp-dependency tp-icon
 * @summary SVG icon component with inline, URL, and registry sources.
 */
/**
 * @tp-dependency tp-icon-button
 * @summary Accessible icon button component.
 */
/**
 * @tp-dependency tp-mathfield
 * @summary Mathematical expression field with live LaTeX or AsciiMath rendering.
 */
/**
 * @tp-dependency tp-menu
 * @summary Accessible menu component.
 */
/**
 * @tp-dependency tp-numberfield
 * @summary Numeric field with an optional native range slider.
 */
/**
 * @tp-dependency tp-save-image
 * @summary Downloads an anchored image as SVG, PNG or WebP.
 */
/**
 * @tp-dependency tp-screen
 * @summary Responsive page preview in selectable device viewports.
 */
/**
 * @tp-dependency tp-tabs
 * @summary Accessible tabs component with keyboard and reorder support.
 */
/**
 * @tp-dependency tp-textfield
 * @summary Single-line and automatically growing multiline text field.
 */
/**
 * @tp-dependency tp-theme
 * @summary Parent-scoped light/dark/auto theme controller with embedded UI.
 */
/**
 * @tp-dependency tp-timefield
 * @summary Native time field with labels, constraints, picker access, and clearing.
 */
/**
 * @tp-dependency tp-toolbar
 * @summary Sticky toolbar with start / center / end sections,
 */
/**
 * @credit tp-utilities https://www.npmjs.com/package/@tp/tp-utilities
 * @summary Shared parsers, games and rendering utilities.
 */
/**
 * @credit highlight.js https://highlightjs.org/
 * @summary Source-code syntax highlighting.
 */
/**
 * @credit SheetJS https://sheetjs.com/
 * @summary XLSX workbook import and export.
 */
import "../dropdown/dropdown.js";
import "../button/button.js";
import "../checkbox-list/checkbox-list.js";
import "../divider/divider.js";
import "../tabs/tabs.js";
import "../textfield/textfield.js";
import "../numberfield/numberfield.js";
import "../datefield/datefield.js";
import "../timefield/timefield.js";
import "../mathfield/mathfield.js";
import type { TableCellType } from "./table-markup.js";
import "../menu/menu.js";
import "../save-image/save-image.js";
import "../screen/screen.js";
import { type TpComponentStyle, TpRenderable } from "../base/base.js";
import "../icon-button/icon-button.js";
import "../icon/icon.js";
import "../toolbar/toolbar.js";
import "../color/color.js";
import "../theme/theme.js";
import "../fullscreen/fullscreen.js";
import { type TableAlignment, type TableData, type TableFormat, type TableVerticalAlignment } from "./table-markup.js";
/**
 * The custom `<tp-table-editor>` element builds and edits tables and exports them as markup, spreadsheet data or images.
 *
 * @summary Builds and edits tables and exports them as markup, spreadsheet data or images.
 * @tagname tp-table-editor
 * @accessibility Labels cells by row and column and exposes the current width on each keyboard-operable column separator.
 * @accessibilityresponsibility Use meaningful header cells and give the table a descriptive caption.
 * @keyboard {ArrowLeft / ArrowRight} Resize the column at the focused boundary.
 * @cssprop [--tp-table-editor-cell-rows=1] Initial number of rows in a multiline table cell.
 * @cssprop [--tp-table-editor-format-icon-size=1.25em] Size of the table format icons.
 * @cssprop --tp-table-editor-cell-align Horizontal text alignment inside a cell editor.
 * @cssprop --tp-table-editor-cell-vertical Vertical alignment of the multiline cell editor.
 * @cssprop --tp-toolbar-section-gap Spacing between controls in the toolbar section.
 * @cssprop --tp-toolbar-divider-size Length of the toolbar divider.
 * @attr {number} rows = 3 - Number of rows, including the optional header; between 1 and 100.
 * @attr {number} columns = 3 - Number of columns; between 1 and 30.
 * @attr {boolean} heading = false - Uses the first row as column headings; reflects the Heading checkbox.
 * @attr {boolean} no-header = false - Treats the first row as ordinary data instead of column headings.
 * @attr {string} caption = "" - Table caption included in exports.
 * @attr {string} src = "" - URL of an HTML, Markdown, AsciiDoc, LaTeX, reStructuredText, CSV, JSON or XLSX table.
 * @attr {"html" | "markdown" | "asciidoc" | "restructuredtext" | "latex"} format = "markdown" - Selected export format.
 * @attr {boolean} readonly = false - Prevents interactive edits while keeping exports available.
 * @event tp-table-editor-change Emitted after a table edit, reset, undo or redo.
 * @event tp-table-editor-load Fired after a table file is imported.
 * @eventdetail tp-table-editor-load { src: string, data: TableData }
 * @event tp-table-editor-error Fired when a table file cannot be imported.
 * @eventdetail tp-table-editor-error { src: string, message: string }
 * @eventdetail tp-table-editor-change { data: TableData, markup: string }
 * @keyboard {Shift+F10 / ContextMenu} Open the focused cell menu.
 * @keyboard {Tab / Shift+Tab} Move between cell fields and controls.
 * @keyboard {Ctrl+Z / Cmd+Z} Undo a table edit.
 * @keyboard {Ctrl+Shift+Z / Cmd+Shift+Z / Ctrl+Y} Redo a table edit.
 * @see tp-prose-editor - Edits tables as part of rich-text documents.
 * @see tp-spreadsheet-editor - Edits spreadsheet data and formulas.
 * @example
 * <tp-table-editor caption="Workshop schedule">
 *   <table>
 *     <thead><tr><th>Session</th><th>Duration (min)</th><th>Date</th><th>Formula</th></tr></thead>
 *     <tbody>
 *       <tr><td>Introduction</td><td data-type="number" style="vertical-align:middle">20</td><td data-type="date" style="vertical-align:middle">2026-11-14</td><td data-type="math"><script type="tp/latex">\begin{pmatrix}1 & 2 & 3 \\ 4 & 5 & 6 \\ 7 & 8 & 9\end{pmatrix}</script></td></tr>
 *       <tr><td>Practice<br><br>Guided exercises</td><td data-type="number" style="vertical-align:middle">40</td><td data-type="date" style="vertical-align:middle">2026-11-15</td><td data-type="math">E = mc^2</td></tr>
 *     </tbody>
 *   </table>
 * </tp-table-editor>
 */
export declare class TpTableEditor extends TpRenderable {
    protected static readonly componentStyle: TpComponentStyle;
    private static nextId;
    private readonly controlId;
    private data;
    private initial;
    private initialized;
    private sourceRequest;
    private sourceRevision;
    private importFormat;
    private reflecting;
    private row;
    private column;
    private selectionEnd;
    private undoStack;
    private redoStack;
    private surface;
    private cellMenu;
    private output;
    private codeKey;
    private spreadsheetKey;
    private spreadsheetRevision;
    private previewKey;
    private previewRevision;
    private captionField;
    private status;
    static get observedAttributes(): string[];
    /** Current number of rows, including the header. @attr rows */
    get rows(): number;
    set rows(value: number);
    /** Current number of columns. @attr columns */
    get columns(): number;
    set columns(value: number);
    /** Current export format. @attr format */
    get format(): "html" | "markdown" | "asciidoc" | "restructuredtext" | "latex";
    set format(value: TableFormat);
    /** Caption included in the table and exports. @attr caption */
    get caption(): string;
    set caption(value: string);
    /** Whether the first row contains column headings. @attr heading */
    get heading(): boolean;
    set heading(value: boolean);
    /** Whether the first row contains ordinary data. @attr no-header */
    get noHeader(): boolean;
    set noHeader(value: boolean);
    /** Prevents interactive changes. @attr readonly */
    get readonly(): boolean;
    set readonly(value: boolean);
    /** URL of the table to import. @attr src */
    get src(): string;
    set src(value: string);
    private loadSource;
    protected disconnectedCallback(): void;
    private dimension;
    protected connectedCallback(): void;
    private readInitialTable;
    protected attributeChangedCallback(name: string, oldValue: string | null, newValue: string | null): void;
    /** Returns an independent snapshot of the table. */
    getData(): TableData;
    /** Replaces the table with rectangular text cells; short rows are padded. */
    setData(cells: string[][]): void;
    /** Returns the current table in the selected or supplied markup format. */
    getMarkup(format?: TableFormat): string;
    /** Returns markup after rendering embedded source blocks for native LaTeX conversion. */
    getMarkupAsync(format?: TableFormat): Promise<string>;
    /** Creates a table only when the editor is empty; returns whether it was inserted. */
    insertTable(rows?: number, columns?: number): boolean;
    /** Removes the complete table; Undo restores its cells and settings. */
    deleteTable(): void;
    /** Merges an inclusive rectangle (zero-based coordinates), preserving all underlying contents and field types. */
    mergeCells(startRow?: number, startColumn?: number, endRow?: number, endColumn?: number): boolean;
    /** Separates the merged region containing this cell; previously covered contents and types reappear. */
    splitCell(row?: number, column?: number): boolean;
    private intersects;
    private mergeRange;
    private canMerge;
    private adjustMerges;
    private updateMergeControls;
    /** Inserts an empty text row before or after the selected row; at most 100 rows. */
    addRow(position?: "before" | "after"): void;
    /** Inserts an empty text column before or after the selected column; at most 30 columns. */
    addColumn(position?: "before" | "after"): void;
    /** Removes the selected row, preserving at least one row. */
    deleteRow(): void;
    /** Removes the selected column, preserving at least one column. */
    deleteColumn(): void;
    /** Returns a cell's field type; row and column indexes are zero-based. */
    getCellType(row: number, column: number): TableCellType;
    /** Changes the editor field. Incompatible values are cleared; undo restores both value and type. */
    setCellType(row: number, column: number, type: TableCellType): boolean;
    private readCellText;
    private acceptsType;
    /** Aligns the selected column horizontally. */
    setColumnAlignment(alignment: TableAlignment): void;
    private canAlignVertically;
    /** Aligns the selected cells vertically. */
    setVerticalAlignment(alignment: TableVerticalAlignment): void;
    private createCellMenu;
    /** Opens the context menu for a cell at the given viewport coordinates. */
    openCellMenu(row: number, column: number, x: number, y: number): void;
    /** Undoes the last table edit. */
    undo(): void;
    /** Reapplies the last undone table edit. */
    redo(): void;
    /** Restores the initial table; the reset can be undone. */
    reset(): void;
    /** Copies the selected markup; returns false if clipboard access fails. */
    copy(): Promise<boolean>;
    /** Saves the current markup after choosing a filename; cancellation leaves files unchanged. */
    download(): Promise<void>;
    /** Saves cell strings (including headings) as CSV, JSON or XLSX after choosing a filename. */
    downloadSpreadsheet(format: "csv" | "json" | "xlsx"): Promise<void>;
    /** Returns the rendered HTML table as a standalone SVG, including formulas and computed theme styles. */
    exportSvg(): Promise<string>;
    private normalizeData;
    private remember;
    private reflect;
    private updateAutomaticAlignments;
    private changed;
    private announce;
    protected render(): void;
    private emitEdit;
    private renderGrid;
    /** Extends the current selection by the given row and column offsets. */
    extendSelection(vertical: number, horizontal: number, row?: number, column?: number): void;
    private columnWidths;
    /** Sets a column width in pixels and records the edit for undo. */
    resizeColumn(column: number, width: number): void;
    private installColumnResize;
    private refreshPreview;
    private refreshSpreadsheet;
    private refresh;
    /** Imports a supported table file, retaining the same validation as the file chooser. */
    importFile(file: File): Promise<void>;
}
declare global {
    interface HTMLElementTagNameMap {
        "tp-table-editor": TpTableEditor;
    }
}
