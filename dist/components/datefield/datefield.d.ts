/**
 * @module components/datefield
 * @summary Native date field with labels, constraints, picker access, and clearing.
 */
import "../icon-button/icon-button.js";
import { type TpComponentStyle, TpRenderable } from "../base/base.js";
export type TpDatefieldLabelPosition = "top" | "bottom" | "start" | "end";
/**
 * The custom `<tp-datefield>` element collects a date within optional limits.
 *
 * @summary Collects a date within optional limits.
 * @tagname tp-datefield
 * @attr {string} label = "" - Visible label associated with the native date input.
 * @attr {string} label-position = "top" - Label position (`top`, `bottom`, `start`, or `end`).
 * @attr {string} value = "" - Selected date in `YYYY-MM-DD` format.
 * @attr {string} min = "" - Earliest selectable date in `YYYY-MM-DD` format.
 * @attr {string} max = "" - Latest selectable date in `YYYY-MM-DD` format.
 * @attr {number} step = 1 - Date interval in days.
 * @attr {string} placeholder = "" - Hint forwarded to the native input; browsers may ignore it for date and time controls.
 * @attr {string} name = "" - Name submitted with the containing form; defaults to the initial inline content when omitted.
 * @attr {string} autocomplete = "" - Native autocomplete hint.
 * @attr {boolean} required = false - Marks the field as required.
 * @attr {boolean} readonly = false - Prevents value editing.
 * @attr {boolean} disabled = false - Disables the field and its action buttons.
 * @attr {boolean} copy-code = false - Shows a button to copy the current value.
 * @attr {boolean} clearable = false - Shows an embedded clear button while the field has a value.
 * @event input Emitted when the selected date changes while editing.
 * @event change Emitted when the selected date is committed.
 * @event tp-datefield-clear Emitted after the embedded button clears the value.
 *  @cssprop [--tp-datefield-background=var(--tp-paper-color)] Background of the input control, excluding its label.
 * @cssprop [--tp-datefield-border-color=var(--tp-neutral-stroke-soft)] Border color of the input control when it is not focused.
 * @cssprop [--tp-datefield-focus-color=var(--tp-brand-text-colorful)] Border color and translucent outline tint while focus is inside the control.
 * @cssprop [--tp-datefield-inline-size=12.5em] Preferred width of the field, limited by the available container width.
 * @cssprop [--tp-datefield-label-font-weight=500] Font weight of the field label.
 * @cssprop [--tp-datefield-label-gap=0.35em] Space between the label and the input control.
 * @cssprop [--tp-datefield-padding-block=0.6em] Inner spacing above and below the input value.
 * @cssprop [--tp-datefield-padding-inline=0.75em] Inner spacing before and after the input value; additional space is reserved for action buttons.
 * @cssprop [--tp-datefield-radius=var(--tp-border-radius-sm)] Corner radius of the input control.
 * @cssprop [--tp-datefield-required-color=var(--tp-danger-text-colorful)] Color of the asterisk marking a required field.
 * @cssprop [--tp-datefield-value-font-weight=400] Font weight of the displayed input value.
 * @example
 * <tp-datefield label="Date" value="2026-09-03" clearable=""></tp-datefield>
 */
export declare class TpDatefield extends TpRenderable {
    protected static readonly componentStyle: TpComponentStyle;
    private field;
    private clearButton;
    private pickerButton;
    /** Whether copy buttons are shown. */
    get copyCode(): boolean;
    set copyCode(value: boolean);
    /** Return the current value for clipboard actions. */
    getValue(): string;
    static get observedAttributes(): string[];
    /** Visible label associated with the native date input. */
    get label(): string;
    set label(value: string);
    /** Position of the visible label around its field. */
    get labelPosition(): TpDatefieldLabelPosition;
    set labelPosition(value: TpDatefieldLabelPosition);
    /** Selected date in `YYYY-MM-DD` format. */
    get value(): string;
    set value(value: string);
    /** Earliest selectable date. */
    get min(): string;
    set min(value: string);
    /** Latest selectable date. */
    get max(): string;
    set max(value: string);
    /** Date interval in days. */
    get step(): number;
    set step(value: number);
    /** Hint forwarded to the native input; browser support depends on input type. */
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
    protected attributeChangedCallback(name: string, oldValue: string | null, newValue: string | null): void;
    /** Focuses the native date input. */
    focus(options?: FocusOptions): void;
    /** Opens the native date picker when supported by the browser. */
    showPicker(): void;
    /** Clears the selected date and emits `input`, `change`, and `tp-datefield-clear`. */
    clear(): void;
    protected render(): void;
    private createButton;
    private sync;
    private readonly handleInput;
    private readonly handleChange;
    private readonly handleClear;
    private readonly handlePicker;
    private setValue;
}
declare global {
    interface HTMLElementTagNameMap {
        "tp-datefield": TpDatefield;
    }
}
