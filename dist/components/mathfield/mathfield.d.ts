/**
 * @module components/mathfield
 * @summary Mathematical expression field with live LaTeX or AsciiMath rendering.
 */
import "../copy-code/copy-code.js";
import "../icon-button/icon-button.js";
import "../textfield/textfield.js";
import { type TpComponentStyle, TpRenderable } from "../base/base.js";
export type TpMathfieldMode = "latexmath" | "asciimath";
export type TpMathfieldLabelPosition = "top" | "bottom" | "start" | "end";
/**
 * The custom `<tp-mathfield>` element provides a mathematical expression field with live LaTeX or AsciiMath rendering.
 *
 * @summary Provides a mathematical expression field with live LaTeX or AsciiMath rendering.
 * @tagname tp-mathfield
 * @cssprop --tp-textfield-padding-inline Horizontal padding inside the input.
 * @attr {string} mode = "latexmath" - Mathematical notation (`latexmath` or `asciimath`).
 * @attr {boolean} multiline = false - Uses a multiline editor and display-style rendering.
 * @attr {number} rows = 3 - Minimum number of rows in multiline mode.
 * @attr {boolean} mathlive = false - Offers a visual MathLive editor in LaTeX mode, loaded on first opening.
 * @attr {boolean} preview = false - Opens the rendered MathJax preview panel.
 * @attr {string} value = "" - Mathematical expression source.
 * @attr {string} label = "" - Visible label associated with the editing field.
 * @attr {string} label-position = "top" - Label position (`top`, `bottom`, `start`, or `end`).
 * @attr {string} placeholder = "Type LaTeX formula..." - Placeholder shown while the field is empty; defaults to the active notation mode.
 * @attr {string} name = "" - Name submitted with the containing form; defaults to the initial inline content when omitted.
 * @attr {string} autocomplete = "" - Native autocomplete hint.
 * @attr {boolean} required = false - Marks the field as required.
 * @attr {boolean} readonly = false - Prevents value editing.
 * @attr {boolean} disabled = false - Disables the field.
 * @attr {boolean} copy-code = false - Shows copy buttons for the current value (and rendered SVG for mathematical fields).
 * @attr {boolean} clearable = false - Shows the clear button; it is disabled when empty, readonly or disabled.
 * @event input Emitted when the expression changes while editing.
 * @event change Emitted when the expression is committed or a different notation is selected in the menu.
 * @event tp-mathfield-clear Emitted after the embedded button clears the expression.
 *
 *  @cssprop [--tp-mathfield-inline-size=28rem] Preferred width of the math editor, limited by available space; also caps the multiline component width.
 * @cssprop [--tp-mathfield-preview-background=Canvas] Background color of the rendered formula preview.
 * @cssprop [--tp-mathfield-preview-border-color=var(--tp-neutral-stroke-soft)] Border color of the rendered formula preview.
 * @cssprop [--tp-mathfield-preview-padding=0.75rem] Inner spacing around the rendered formula preview.
 * @event tp-mathfield-rendered Emitted when the formula preview reports that rendering has finished; mode is the input notation and value is the current expression.
 * @eventdetail tp-mathfield-rendered { mode: "latexmath" | "asciimath"; value: string }
 * @example
 * <tp-mathfield label="Formula" value="E = mc^2" clearable=""></tp-mathfield>
 */
export declare class TpMathfield extends TpRenderable {
    protected static readonly componentStyle: TpComponentStyle;
    private static nextModeId;
    private modeButton;
    private modeDropdown;
    private editor;
    private previewPanel;
    private previewButton;
    private visualButton;
    private visualPanel;
    private visualEditor;
    private visualRevision;
    private sourceCopyButton;
    /** Whether copy buttons are shown. */
    get copyCode(): boolean;
    set copyCode(value: boolean);
    static get observedAttributes(): string[];
    /** Mathematical notation used by the expression. */
    get mode(): TpMathfieldMode;
    set mode(value: TpMathfieldMode);
    /** Whether a visual LaTeX editor can be opened. */
    get mathlive(): boolean;
    set mathlive(value: boolean);
    /** Whether the editor and rendering use multiline display mode. */
    get multiline(): boolean;
    set multiline(value: boolean);
    /** Whether the rendered MathJax preview is visible. */
    get previewVisible(): boolean;
    set previewVisible(value: boolean);
    /** Mathematical expression source. */
    get value(): string;
    set value(value: string);
    /** Visible label associated with the editing field. */
    get label(): string;
    set label(value: string);
    /** Position of the visible label around the editing field. */
    get labelPosition(): TpMathfieldLabelPosition;
    set labelPosition(value: TpMathfieldLabelPosition);
    /** Placeholder shown while the field is empty. */
    get placeholder(): string;
    set placeholder(value: string);
    /** Name submitted with the containing form; defaults to the initial inline content when omitted. */
    get name(): string;
    set name(value: string);
    /** Native autocomplete hint. */
    get autocomplete(): string;
    set autocomplete(value: string);
    /** Whether a value is required. */
    get required(): boolean;
    set required(value: boolean);
    /** Whether the value cannot be edited. */
    get readOnly(): boolean;
    set readOnly(value: boolean);
    /** Whether the field is disabled. */
    get disabled(): boolean;
    set disabled(value: boolean);
    /** Whether the embedded clear button can be displayed. */
    get clearable(): boolean;
    set clearable(value: boolean);
    protected connectedCallback(): void;
    protected attributeChangedCallback(name: string): void;
    /** Focuses the expression editor. */
    focus(options?: FocusOptions): void;
    /** Clears the expression and emits `input`, `change`, and `tp-mathfield-clear`. */
    clear(): void;
    /** Returns the mathematical expression source. */
    getValue(): string;
    protected disconnectedCallback(): void;
    protected render(): void;
    private syncEditor;
    /** Opens or closes the notation menu unless disabled or readonly. */
    toggleModeMenu(): void;
    /** Selects a math notation, closes the menu and emits change unless readonly or disabled. */
    selectMode(mode: TpMathfieldMode): void;
    private renderPreview;
    private syncVisualEditor;
    /** Closes the visual math editor. */
    closeVisualEditor(): void;
    /** Opens the visual math editor for the current expression. */
    openVisualEditor(): Promise<void>;
    private readonly handleInput;
    private readonly handleChange;
    private readonly handleClear;
    private readonly handlePreviewToggle;
    private readonly handleRendered;
}
declare global {
    interface HTMLElementTagNameMap {
        "tp-mathfield": TpMathfield;
    }
}
