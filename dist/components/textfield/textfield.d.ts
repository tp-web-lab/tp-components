/**
 * @module components/textfield
 * @summary Single-line and automatically growing multiline text field.
 */
import "../icon/icon.js";
import "../icon-button/icon-button.js";
import { type TpComponentStyle, TpRenderable } from "../base/base.js";
export type TpTextfieldType = "text" | "email" | "password" | "search" | "tel" | "url";
export type TpTextfieldLabelPosition = "top" | "bottom" | "start" | "end";
/**
 * The custom `<tp-textfield>` element provides a single-line and automatically growing multiline text field.
 *
 * @summary Provides a single-line and automatically growing multiline text field.
 * @tagname tp-textfield
 * @cssprop [--tp-textfield-prefix-icon-size=1.25em] Size of the field prefix icon.
 * @cssprop [--tp-textfield-type-icon-size=1.25em] Size of the field type marker.
 * @cssprop --tp-toolbar-section-gap Spacing between controls in the toolbar section.
 * @attr {string} aria-label = "" - Accessible name forwarded to the editing control; use it when the field has no visible label.
 * @attr {string} type = "text" - Input type (`text`, `email`, `password`, `search`, `tel`, or `url`).
 * @attr {boolean} multiline = false - Uses an automatically growing textarea instead of an input.
 * @attr {string} label = "" - Visible label associated with the native input or textarea.
 * @attr {string} label-position = "top" - Label position (`top`, `bottom`, `start`, or `end`).
 * @attr {string} regexp = "" - Optional full-answer regular expression for grading in an open fill-blank question; applied to trimmed text using the question case policy.
 * @attr {string} value = "" - Current field value.
 * @attr {string} name = "" - Name submitted with the containing form; defaults to the initial inline content when omitted.
 * @attr {string} placeholder = "" - Placeholder shown while the field is empty.
 * @attr {string} autocomplete = "" - Native autocomplete hint.
 * @attr {number} rows = 3 - Minimum number of rows in multiline mode.
 * @attr {boolean} required = false - Marks the field as required.
 * @attr {boolean} readonly = false - Prevents value editing.
 * @attr {boolean} disabled = false - Disables the field and its clear button.
 * @attr {boolean} copy-code = false - Shows a button to copy the current value.
 * @attr {boolean} clearable = false - Shows the clear button; it is disabled when empty, readonly or disabled.
 * @attr {string} icon = "" - Prefix icon name.
 * @attr {string} icon-library = "tp" - Prefix icon library.
 * @event input Emitted when the value changes while editing.
 * @event change Emitted when the edited value is committed.
 * @event tp-textfield-clear Emitted after the embedded button clears the value.
 *  @cssprop [--tp-textfield-background=var(--tp-paper-color)] Background of the input control, excluding its label.
 * @cssprop [--tp-textfield-border-color=var(--tp-neutral-stroke-soft)] Border color of the input control when it is not focused.
 * @cssprop [--tp-textfield-focus-color=var(--tp-brand-text-colorful)] Border color and translucent outline tint while focus is inside the control.
 * @cssprop [--tp-textfield-inline-size=calc(20ch + 5rem)] Preferred width of the field, limited by the available container width.
 * @cssprop [--tp-textfield-label-font-weight=500] Font weight of the field label.
 * @cssprop [--tp-textfield-label-gap=0.35em] Space between the label and the input control.
 * @cssprop [--tp-textfield-padding-block=0.6em] Inner spacing above and below the input value.
 * @cssprop [--tp-textfield-padding-inline=0.75em] Inner spacing before and after the input value; additional space is reserved for action buttons.
 * @cssprop [--tp-textfield-radius=var(--tp-border-radius-sm)] Corner radius of the input control.
 * @cssprop [--tp-textfield-required-color=var(--tp-danger-text-colorful)] Color of the asterisk marking a required field.
 * @cssprop [--tp-textfield-value-font-weight=400] Font weight of the displayed input value.
 * @example
 * <tp-textfield label="Single line" placeholder="Type some text..." clearable=""></tp-textfield>
 */
export declare class TpTextfield extends TpRenderable {
    protected static readonly componentStyle: TpComponentStyle;
    private field;
    private sizeObserver;
    private lastWidth;
    private resizeFrame;
    private prefixIcon;
    private clearButton;
    /** Whether copy buttons are shown. */
    get copyCode(): boolean;
    set copyCode(value: boolean);
    static get observedAttributes(): string[];
    /** Optional regular expression used by an open question to grade the whole answer. */
    get regexp(): string;
    set regexp(value: string);
    /** Returns the current text for clipboard integration. */
    getValue(): string;
    /** Native input type used in single-line mode. */
    get type(): TpTextfieldType;
    set type(value: TpTextfieldType);
    /** Whether the control uses an automatically growing textarea. */
    get multiline(): boolean;
    set multiline(value: boolean);
    /** Visible label associated with the native input or textarea. */
    get label(): string;
    set label(value: string);
    /** Position of the visible label around its field. */
    get labelPosition(): TpTextfieldLabelPosition;
    set labelPosition(value: TpTextfieldLabelPosition);
    /** Current field value. */
    get value(): string;
    set value(value: string);
    /** Name submitted with the containing form; defaults to the initial inline content when omitted. */
    get name(): string;
    set name(value: string);
    /** Placeholder shown while the field is empty. */
    get placeholder(): string;
    set placeholder(value: string);
    /** Native autocomplete hint. */
    get autocomplete(): string;
    set autocomplete(value: string);
    /** Minimum number of rows used in multiline mode. */
    get rows(): number;
    set rows(value: number);
    /** Whether a value is required for native form validation. */
    get required(): boolean;
    set required(value: boolean);
    /** Whether the value cannot be edited. */
    get readOnly(): boolean;
    set readOnly(value: boolean);
    /** Whether the complete field is disabled. */
    get disabled(): boolean;
    set disabled(value: boolean);
    /** Whether the embedded clear button is displayed. */
    get clearable(): boolean;
    set clearable(value: boolean);
    /** Prefix icon name. */
    get icon(): string;
    set icon(value: string);
    /** Prefix icon library. */
    get iconLibrary(): string;
    set iconLibrary(value: string);
    protected connectedCallback(): void;
    disconnectedCallback(): void;
    protected attributeChangedCallback(name: string, oldValue: string | null, newValue: string | null): void;
    /** Focuses the native input or textarea. */
    focus(options?: FocusOptions): void;
    /** Selects the complete field value. */
    select(): void;
    /** Clears the field and emits `input`, `change`, and `tp-textfield-clear`. */
    clear(): void;
    protected render(): void;
    private sync;
    private readonly handleInput;
    private readonly handleChange;
    private readonly handleClear;
    private setValue;
    private scheduleTextareaResize;
    private resizeTextarea;
}
declare global {
    interface HTMLElementTagNameMap {
        "tp-textfield": TpTextfield;
    }
}
