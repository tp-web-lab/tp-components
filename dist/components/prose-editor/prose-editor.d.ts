/**
 * @module components/prose-editor
 * @summary ProseMirror-based rich text editor component.
 */
import type { StandaloneReport } from "./prose-standalone.js";
import { SearchQuery } from "prosemirror-search";
import { type TpComponentStyle, TpRenderable } from "../base/base.js";
import "../checkbox-list/checkbox-list.js";
import "../button/button.js";
import "../accordion/accordion.js";
import "../dialog/dialog.js";
import "../code-editor/code-editor.js";
import "../color/color.js";
import "../component-editor/component-editor.js";
import "../component-doc/component-doc.js";
import "../drawer/drawer.js";
import "../dropdown/dropdown.js";
import "../emoji-picker/emoji-picker.js";
import "../fullscreen/fullscreen.js";
import "../icon/icon.js";
import "../icon-button/icon-button.js";
import "../icon-picker/icon-picker.js";
import "../mathfield/mathfield.js";
import "../math/math.js";
import "../menu/menu.js";
import "../radio-list/radio-list.js";
import "../textfield/textfield.js";
import "../symbol-picker/symbol-picker.js";
import "../theme/theme.js";
import "../toolbar/toolbar.js";
export type HtmlExportMode = "local" | "cdn" | "standalone";
export type MarkupBlockLanguage = "asciidoc" | "html" | "latex" | "markdown" | "restructuredtext";
/**
 * The custom `<tp-prose-editor>` element edits rich text with formatting, lists, tables and embedded media.
 *
 * @summary Edits rich text with formatting, lists, tables and embedded media.
 * @tagname tp-prose-editor
 * @cssprop [--tp-prose-editor-button-fill=var(--tp-neutral-fill-loud)] Background and border color of the button in the editable document.
 * @cssprop [--tp-prose-editor-button-text=var(--tp-neutral-text-on-loud)] Label color of the filled button in the editable document.
 * @cssprop [--tp-prose-editor-menu-offset=4px] Distance between the dropdown and its anchor.
 * @cssprop --tp-icon-size Size of the icon inside the control.
 * @attr {string} cdn-base = "" - Distribution root for CDN exports. Defaults to the TP Components runtime on jsDelivr.
 * @attr {string} placeholder = "Type your prose..." - Text displayed while the editor is empty.
 * @attr {boolean} readonly = false - Prevents the user from editing the prose.
 * @attr {string} src = "" - URL of an external document loaded into the editor.
 * @attr {string} value = "" - Initial HTML content of the editor.
 *  @event tp-prose-editor-input Emitted after an editing transaction or editor command updates the document. value contains the current HTML serialization.
 * @eventdetail tp-prose-editor-input { value: string }
 * @event tp-prose-editor-change Emitted immediately after tp-prose-editor-input for the same edit; it does not wait for blur. value contains the current HTML serialization.
 * @eventdetail tp-prose-editor-change { value: string }
 * @event tp-prose-editor-error Emitted when a markup file import or export fails. The error is available in detail.error.
 * @example
 * <tp-prose-editor>
 *   <h2>A short editable document</h2>
 *   <p>Select a word and use the toolbar to change its <strong>formatting</strong>.</p>
 *   <ul><li>Write a draft</li><li>Review the content</li></ul>
 * </tp-prose-editor>
 */
export declare class TpProseEditor extends TpRenderable {
    protected static readonly componentStyle: TpComponentStyle;
    private toggleToolbarAction;
    private static nextId;
    private editorView;
    private fileButtonId;
    private fileDropdownElement;
    private formatButtonId;
    private formatDropdownElement;
    private htmlButtonId;
    private htmlDropdownElement;
    private htmlFileInputElement;
    private page;
    private sourceKind;
    private get htmlMode();
    private htmlSourcePanel;
    private htmlRenderMode;
    private htmlRenderedElement;
    private htmlSourceElement;
    private secondaryToolbarElement;
    private imageFileInputElement;
    private listButtonId;
    private listDropdownElement;
    private markdownFileInputElement;
    private mediaButtonId;
    private mediaDropdownElement;
    private audioFileInputElement;
    private searchClearButtonElement;
    private searchControlElement;
    private searchInputElement;
    private surfaceElement;
    private tableDropdownElement;
    private toolbarElement;
    private emojiPickerDropdownElement;
    private iconPickerDropdownElement;
    private symbolPickerDropdownElement;
    private tableButtonId;
    private typeButtonId;
    private markupDropdown;
    private componentDropdown;
    private typeDropdownElement;
    private videoFileInputElement;
    private selectedTableColumns;
    private selectedTableRows;
    private internalValueUpdate;
    private initialHTML;
    private srcLoadToken;
    static get observedAttributes(): string[];
    get value(): string;
    set value(value: string);
    get placeholder(): string;
    set placeholder(value: string);
    get readonly(): boolean;
    set readonly(value: boolean);
    get src(): string;
    set src(value: string);
    protected connectedCallback(): void;
    disconnectedCallback(): void;
    protected attributeChangedCallback(name: string, oldValue: string | null, newValue: string | null): void;
    /**
     * @summary Focuses the active editing surface, forwarding optional browser FocusOptions.
     */
    focus(options?: FocusOptions): void;
    /** Converts the document to one of the five markup languages, preferring native syntax. */
    getMarkup(language?: MarkupBlockLanguage): Promise<string>;
    /** Saves the document in the requested markup language. */
    downloadMarkup(language: MarkupBlockLanguage): Promise<void>;
    /**
     * @summary Returns the current HTML from the active source, rendered or rich-text mode; before initialization, returns the configured initial HTML.
     */
    getHTML(): string;
    /**
     * @summary Replaces the document from HTML, synchronizes active source/rendered views and reflects the supplied text in value.
     */
    setHTML(value: string): void;
    private readBody;
    private syncPageStyles;
    private getPageSource;
    private setPageSource;
    /** Returns the page stylesheet without its style tags. */
    getCSS(): string;
    /** Replaces the page stylesheet and updates the scoped editing styles. */
    setCSS(value: string): void;
    /** Returns the page script without its script tags. */
    getJavaScript(): string;
    /** Replaces the page script. It runs only in the isolated preview or exported page. */
    setJavaScript(value: string): void;
    /** Returns the head markup excluding the separately edited style and script. */
    getHead(): string;
    /** Sets the title, metadata, links and other head markup. */
    setHead(value: string): void;
    /** Returns a complete HTML page with its head, stylesheet, body and scripts. */
    getHTMLDocument(mode?: "local" | "cdn"): string;
    /** Distribution root used by CDN exports, including its trailing slash. */
    get cdnBase(): string;
    set cdnBase(value: string);
    /** Collects the page assets and JavaScript modules in a single HTML file. */
    getStandaloneHTMLDocument(onDependencies?: StandaloneReport): Promise<string>;
    /** Loads a complete HTML page, replacing previous page resources. */
    setHTMLDocument(value: string): void;
    /**
     * @summary Replaces the current selection with a table of rows by columns and focuses it. Returns false if no editor or valid table can be created.
     */
    insertTable(rows?: number, columns?: number): boolean;
    /**
     * @summary Adds a row after the selected table row; returns true when the command applies, or false when unavailable for the current editor state.
     */
    addTableRowAfter(): boolean;
    /**
     * @summary Adds a column after the selected table column; returns true when the command applies, or false when unavailable for the current editor state.
     */
    addTableColumnAfter(): boolean;
    /**
     * @summary Deletes the selected table row; returns true when the command applies, or false when unavailable for the current editor state.
     */
    deleteTableRow(): boolean;
    /**
     * @summary Deletes the selected table column; returns true when the command applies, or false when unavailable for the current editor state.
     */
    deleteTableColumn(): boolean;
    /**
     * @summary Deletes the table containing the current selection; returns true when the command applies, or false when unavailable for the current editor state.
     */
    deleteTable(): boolean;
    /**
     * @summary Sets the search text and optional matching options on the rich-text editor; does nothing before initialization.
     */
    setSearchQuery(value: string, options?: Omit<ConstructorParameters<typeof SearchQuery>[0], "search">): void;
    /**
     * @summary Finds and selects the next matching text, optionally replacing the current query with value. Returns whether a match was selected.
     */
    findNext(value?: string): boolean;
    /**
     * @summary Finds and selects the previous matching text, optionally replacing the current query with value. Returns whether a match was selected.
     */
    findPrevious(value?: string): boolean;
    protected render(): void;
    private createToolbarId;
    private createEditor;
    private replaceDocument;
    private syncPlaceholder;
    private insertHTMLWithHistory;
    private loadSrcDocument;
    private renderSourceDocument;
    private replaceDocumentWithMarkdownSource;
    private serializeRenderedElement;
    private renderMarkupInto;
    private syncFormControlAttributes;
    private replaceDocumentNode;
    private syncHTMLSurfaces;
    private isMarkdownSource;
    private getSourceExtension;
    private resolveSourceUrl;
    private parseHTML;
    private serializeDocument;
    private serializeCodeBlockAsComponent;
    private ensureTrailingEditableBlock;
    private shouldSkipTrailingEditableBlock;
    private shouldSkipEmptyParagraphBeforeMedia;
    private isEmptyParagraph;
    private requiresTrailingEditableBlock;
    private iterateChildNodes;
    private loadRenderedTpComponents;
    private loadRenderedHTMLComponents;
    private refreshRenderedHTML;
    private waitForRenderedMarkdownElements;
    private waitForRenderedMarkdownElement;
    private ensureMathJax;
    private renderMathElements;
    private renderMathElement;
    private readonly mathEditors;
    private createMathNodeView;
    private createCodeBlockNodeView;
    private createMarkdownBlockNodeView;
    private createCustomElementNodeView;
    private createAudioNodeView;
    private createAudioElement;
    private createCustomElementDOM;
    private shouldIgnoreCustomElementEvent;
    private createTableNode;
    private runTableCommand;
    private handleToolbarMouseDown;
    private handleToolbarClick;
    private runCommand;
    private toggleDropdownCommand;
    /** Moves the caret into a new paragraph before or after the innermost layout or button. */
    exitContainer(position?: "before" | "after"): boolean;
    private insertParagraphAt;
    private syncFigureContent;
    /** Wraps selected blocks or edits a container around the cursor. */
    openLayoutDialog(): void;
    /** Closes the component editor, discarding pending changes unless an action is specified. */
    closeComponentDialog(action?: "apply" | "cancel" | "unwrap" | "after"): Promise<void>;
    /** Applies or cancels a layout edit, unwraps the container or adds a paragraph after it. */
    closeLayoutDialog(action?: "apply" | "cancel" | "remove" | "after"): void;
    private finishAuthorDialog;
    /** Shows or hides the reference for the component being edited. */
    toggleComponentDoc(): void;
    /** Opens the markup block language menu on the secondary toolbar. */
    openMarkupBlocks(): void;
    /** Opens the categorized TP component menu. */
    openComponents(): void;
    /** Opens the component viewer for the current button or creates a button from the paragraph. */
    openButtonDialog(): void;
    private componentTargets;
    /** Inserts a component by tag, or edits the component at the selection when no tag is supplied. */
    openComponentDialog(tag?: string): void;
    private showAuthorDialog;
    private handleMenuItemSelect;
    private handleGenericMenuKeydown;
    private runFileAction;
    private openFileInput;
    private runHTMLAction;
    private handleHtmlFileChange;
    private handleMarkdownFileChange;
    private handleImageFileChange;
    private handleVideoFileChange;
    private handleAudioFileChange;
    private handleSearchInput;
    private handleSearchClearClick;
    private handleFileDropdownToggle;
    private handleTypeDropdownToggle;
    private handleFormatDropdownToggle;
    private handleHTMLDropdownToggle;
    private handleListDropdownToggle;
    private handleMediaDropdownToggle;
    /** Shows or hides dashed HTML block outlines and container names in the visual editor. */
    toggleStructure(): void;
    /** Minimizes or restores the secondary toolbar. */
    toggleSecondaryToolbar(): void;
    private syncDropdownButton;
    private syncSearchClearButton;
    /** Clears the search query and matches. */
    clearSearch(): void;
    /** Closes the table commands dropdown. */
    closeTableMenu(): void;
    private handleTableDropdownToggle;
    private runTableAction;
    /** Adds or edits the selected table caption, respecting readonly mode. */
    addTableCaption(): boolean;
    private findTableForCaption;
    private handleTableMenuKeydown;
    private handleTablePickerPointerOver;
    private handleTablePickerClick;
    private getTablePickerCell;
    private selectTablePickerCell;
    private syncTablePicker;
    private readTableRows;
    private readTableColumns;
    private readPositiveInteger;
    /** Opens or closes search. */
    toggleSearch(): void;
    private handleSearchInputKeydown;
    private findSearchMatch;
    private getSelectedText;
    private updateToolbarState;
    private isSelectAllActive;
    private isMarkActive;
    private clearFormatting;
    private insertHorizontalRule;
    private toggleHeading;
    private insertInlineMath;
    private insertMathBlock;
    private getSelectedTextOrPrompt;
    private insertMarkdownBlock;
    /** Keep a prose caret after the new block while its embedded editor has focus. */
    private prepareBlockSelection;
    private focusBlockSource;
    private insertMarkupBlock;
    private insertDefinitionList;
    private findCurrentDefinitionList;
    private insertDefinitionPairAfterDescription;
    private exitDefinitionListPlaceholder;
    private findDefinitionPlaceholderPair;
    private insertImage;
    private insertVideo;
    private insertAudio;
    private toggleLink;
    private runClipboardCommand;
    /** Selects the complete editable document. */
    selectAllContent(): void;
    private clearSelectAllContent;
    private handleEmojiPickerSelect;
    private handleSymbolPickerSelect;
    private selectedInlineIcon;
    /** Updates the selected inline icon from the picker without replacing surrounding text. */
    applySelectedIconOptions(): void;
    private handleIconPickerSelect;
    /** Inserts an inline icon at the current selection. */
    insertInlineIcon(value: string): void;
    /** Inserts the selected symbol or emoji at the current selection. */
    insertPickerText(value: string): void;
    private pasteClipboardText;
    private insertTextInHTMLSource;
    private syncSourceReadonly;
    private setHTMLCodeMode;
    /** Restores the active source to its initial value. */
    resetHtmlCode(): void;
    /** Applies the active source. JavaScript opens the isolated preview. */
    runHtmlCode(): void;
    /** Discards pending source changes and returns to visual editing. */
    closeHtmlCode(): void;
    private finishHtmlCode;
    private setHTMLRenderMode;
    private restoreEditorMode;
    private loadSelectedHTMLFile;
    private loadSelectedMarkdownFile;
    private loadSelectedMediaFile;
    private insertMediaFile;
    private createMediaNode;
    private getMediaOptionChecked;
    private normalizeDimension;
    private promptMediaAttributes;
    private loadNaturalMediaSize;
    private readFileAsDataURL;
    private exportDialog;
    private standaloneDetails;
    private confirmStandaloneExport;
    private saveHTMLFromMenu;
    /** Shows the prepared file size before choosing a standalone export destination. */
    downloadHTMLAs(mode?: HtmlExportMode): Promise<void>;
    /** Downloads the current editor document in the requested HTML mode. */
    downloadHTML(filename: string, mode?: HtmlExportMode): Promise<void>;
    private downloadTextFile;
    private saveTextFileAs;
    private normalizeHTMLFilename;
    private createHTMLDocument;
    private dispatchInputEvent;
    /** Applies the format bold action to the current editing selection. */
    toggleBold(): void;
    /** Applies the format italic action to the current editing selection. */
    toggleItalic(): void;
    /** Applies the format underline action to the current editing selection. */
    toggleUnderline(): void;
    /** Applies the format strikethrough action to the current editing selection. */
    toggleStrikethrough(): void;
    /** Applies the format subscript action to the current editing selection. */
    toggleSubscript(): void;
    /** Applies the format superscript action to the current editing selection. */
    toggleSuperscript(): void;
    /** Applies the format code action to the current editing selection. */
    toggleCode(): void;
    /** Applies the format text action to the current editing selection. */
    setParagraph(): void;
    /** Applies the format code block action to the current editing selection. */
    setCodeBlock(): void;
    /** Applies the format quote open action to the current editing selection. */
    wrapBlockquote(): void;
    /** Applies the format list bulleted action to the current editing selection. */
    wrapUnorderedList(): void;
    /** Applies the format list numbered action to the current editing selection. */
    wrapOrderedList(): void;
    /** Inserts an empty item after the current ordered or unordered list item, including from a nested layout. */
    insertListItem(): void;
    /** Applies the format list text action to the current editing selection. */
    insertDefinitionListCommand(): void;
    /** Applies the insert horizontal rule action to the current editing selection. */
    insertHorizontalRuleCommand(): void;
    /** Applies the insert math block action to the current editing selection. */
    insertMathBlockCommand(): void;
    /** Applies the format math action to the current editing selection. */
    insertInlineMathCommand(): void;
    /** Applies the insert image action to the current editing selection. */
    openImageDialog(): void;
    /** Applies the insert video action to the current editing selection. */
    openVideoDialog(): void;
    /** Applies the insert audio action to the current editing selection. */
    openAudioDialog(): void;
    /** Applies the link action to the current editing selection. */
    editLink(): void;
    /** Applies the undo action to the current editing selection. */
    undo(): void;
    /** Applies the redo action to the current editing selection. */
    redo(): void;
    /** Applies the files action to the current editing selection. */
    openFiles(): void;
    /** Applies the types action to the current editing selection. */
    openTypes(): void;
    /** Applies the format action to the current editing selection. */
    openFormat(): void;
    /** Applies the list action to the current editing selection. */
    openLists(): void;
    /** Applies the media action to the current editing selection. */
    openMedia(): void;
    /** Applies the emoji picker action to the current editing selection. */
    openEmojiPicker(): void;
    /** Applies the icon picker action to the current editing selection. */
    openIconPicker(): void;
    /** Applies the symbol picker action to the current editing selection. */
    openSymbolPicker(): void;
    /** Applies the html action to the current editing selection. */
    toggleHtml(): void;
    /** Copies the current selection. */
    copy(): Promise<void>;
    /** Cuts the current selection when editing is allowed. */
    cut(): Promise<void>;
    /** Pastes clipboard content at the current selection. */
    paste(): Promise<void>;
    /** Applies or removes the requested heading level. */
    setHeading(level: 1 | 2 | 3 | 4 | 5 | 6): void;
    /** Inserts an editable block in the requested markup language. */
    insertMarkup(language: MarkupBlockLanguage): void;
    /** Opens the file chooser for the requested markup language. */
    openImport(language: MarkupBlockLanguage): void;
    /** Removes formatting from the current selection. */
    clearSelectionFormatting(): void;
    /** Returns from the HTML preview to editing. */
    showEditor(): void;
    /** Shows the rendered HTML document. */
    showRenderedHtml(): void;
    /** Shows the generated HTML source. */
    showHtmlCode(): void;
    /** Opens the page stylesheet editor. */
    showCSS(): void;
    /** Opens the page JavaScript editor. */
    showJavaScript(): void;
    /** Opens the page head editor. */
    showHead(): void;
    /** Minimizes or restores all editing tools without changing the document. */
    toggleToolbar(): Promise<void>;
    /** Opens or closes the table insertion and editing menu. */
    openTableMenu(): void;
}
declare global {
    interface HTMLElementTagNameMap {
        "tp-prose-editor": TpProseEditor;
    }
}
