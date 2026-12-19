/**
 * @module components/datefield
 * @summary Native date field with labels, constraints, picker access, and clearing.
 */

// tp-docgen:dependencies:start
/**
 * @tp-dependency tp-base
 * @summary Shared base class for tp-* components.
 */
/**
 * @tp-dependency tp-copy-code
 * @summary Copy-to-clipboard button component.
 */
/**
 * @tp-dependency tp-icon-button
 * @summary Accessible icon button component.
 */
// tp-docgen:dependencies:end

import { initializeFieldName } from "../../utilities/field-name.js";
import { TpCopyCode } from "../copy-code/copy-code.js";
import style from "./datefield.css?inline";
import "../icon-button/icon-button.js";
import { type TpComponentStyle, TpRenderable } from "../base/base.js";

export type TpDatefieldLabelPosition = "top" | "bottom" | "start" | "end";
const LABEL_POSITIONS = new Set<TpDatefieldLabelPosition>([
	"top",
	"bottom",
	"start",
	"end",
]);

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
export class TpDatefield extends TpRenderable {
	protected static override readonly componentStyle: TpComponentStyle = {
		id: "tp-datefield-styles",
		cssText: style,
	};

	private field: HTMLInputElement | null = null;
	private clearButton: HTMLElement | null = null;
	private pickerButton: HTMLElement | null = null;

	/** Whether copy buttons are shown. */
	public get copyCode(): boolean {
		return this.hasAttribute("copy-code");
	}
	public set copyCode(value: boolean) {
		this.toggleAttribute("copy-code", value);
	}

	/** Return the current value for clipboard actions. */
	public getValue(): string {
		return this.value;
	}

	public static get observedAttributes(): string[] {
		return [
			"label",
			"label-position",
			"value",
			"min",
			"max",
			"step",
			"name",
			"autocomplete",
			"placeholder",
			"required",
			"readonly",
			"disabled",
			"copy-code",
			"clearable",
		];
	}

	/** Visible label associated with the native date input. */
	public get label(): string {
		return this.getStringAttribute("label");
	}
	public set label(value: string) {
		this.setStringAttribute("label", value);
	}

	/** Position of the visible label around its field. */
	public get labelPosition(): TpDatefieldLabelPosition {
		const value = this.getAttribute(
			"label-position",
		) as TpDatefieldLabelPosition | null;
		return value !== null && LABEL_POSITIONS.has(value) ? value : "top";
	}
	public set labelPosition(value: TpDatefieldLabelPosition) {
		this.setStringAttribute("label-position", value);
	}

	/** Selected date in `YYYY-MM-DD` format. */
	public get value(): string {
		return this.field?.value ?? this.getStringAttribute("value");
	}
	public set value(value: string) {
		this.setStringAttribute("value", value);
	}

	/** Earliest selectable date. */
	public get min(): string {
		return this.getStringAttribute("min");
	}
	public set min(value: string) {
		this.setStringAttribute("min", value);
	}

	/** Latest selectable date. */
	public get max(): string {
		return this.getStringAttribute("max");
	}
	public set max(value: string) {
		this.setStringAttribute("max", value);
	}

	/** Date interval in days. */
	public get step(): number {
		const value = Number(this.getAttribute("step") ?? "1");
		return Number.isFinite(value) && value > 0 ? value : 1;
	}
	public set step(value: number) {
		this.setStringAttribute("step", String(value));
	}

	/** Hint forwarded to the native input; browser support depends on input type. */
	public get placeholder(): string {
		return this.getStringAttribute("placeholder");
	}
	public set placeholder(value: string) {
		this.setStringAttribute("placeholder", value);
	}

	/** Name submitted with the containing form; defaults to the initial inline content when omitted. */
	public get name(): string {
		return this.getStringAttribute("name");
	}
	public set name(value: string) {
		this.setStringAttribute("name", value);
	}

	/** Native autocomplete hint. */
	public get autocomplete(): string {
		return this.getStringAttribute("autocomplete");
	}
	public set autocomplete(value: string) {
		this.setStringAttribute("autocomplete", value);
	}

	/** Whether a value is required. */
	public get required(): boolean {
		return this.getBooleanAttribute("required");
	}
	public set required(value: boolean) {
		this.setBooleanAttribute("required", value);
	}

	/** Whether the value cannot be edited. */
	public get readOnly(): boolean {
		return this.getBooleanAttribute("readonly");
	}
	public set readOnly(value: boolean) {
		this.setBooleanAttribute("readonly", value);
	}

	/** Whether the field is disabled. */
	public get disabled(): boolean {
		return this.getBooleanAttribute("disabled");
	}
	public set disabled(value: boolean) {
		this.setBooleanAttribute("disabled", value);
	}

	/** Whether the embedded clear button can be displayed. */
	public get clearable(): boolean {
		return this.getBooleanAttribute("clearable");
	}
	public set clearable(value: boolean) {
		this.setBooleanAttribute("clearable", value);
	}

	protected override connectedCallback(): void {
		initializeFieldName(this);
		super.connectedCallback();
		this.render();
	}

	protected attributeChangedCallback(
		name: string,
		oldValue: string | null,
		newValue: string | null,
	): void {
		if (oldValue === newValue || !this.isConnected) return;
		if (name === "label" || name === "copy-code") this.render();
		else this.sync();
	}

	/** Focuses the native date input. */
	public override focus(options?: FocusOptions): void {
		this.field?.focus(options);
	}

	/** Opens the native date picker when supported by the browser. */
	public showPicker(): void {
		if (this.disabled || this.readOnly) return;
		try {
			this.field?.showPicker();
		} catch {
			this.field?.focus();
		}
	}

	/** Clears the selected date and emits `input`, `change`, and `tp-datefield-clear`. */
	public clear(): void {
		if (this.disabled || this.readOnly || this.value === "") return;
		this.setValue("", true);
		this.focus();
		this.dispatchEvent(
			new CustomEvent("tp-datefield-clear", { bubbles: true, composed: true }),
		);
	}

	protected override render(): void {
		const wrapper = document.createElement("span");
		wrapper.setAttribute("data-tp-datefield-control", "");

		this.field = document.createElement("input");
		this.field.type = "date";
		this.field.setAttribute("data-tp-datefield-input", "");
		this.field.addEventListener("input", this.handleInput);
		this.field.addEventListener("change", this.handleChange);

		this.clearButton = this.createButton("close", "Clear date", "clear");
		this.clearButton.addEventListener("click", this.handleClear);
		this.pickerButton = this.createButton(
			"calendar-clock-outline",
			"Open date picker",
			"picker",
		);
		this.pickerButton.addEventListener("click", this.handlePicker);
		wrapper.append(this.field, this.clearButton, this.pickerButton);

		if (this.copyCode) {
			const copy = new TpCopyCode();
			copy.setAttribute("data-tp-datefield-copy", "");
			copy.forElement = this;
			wrapper.append(copy);
		}

		if (this.label === "") this.replaceChildren(wrapper);
		else {
			const label = document.createElement("label");
			label.setAttribute("data-tp-datefield-label", "");
			const text = document.createElement("span");
			text.setAttribute("data-tp-datefield-label-text", "");
			text.textContent = this.label;
			label.append(text, wrapper);
			this.replaceChildren(label);
		}
		this.sync();
	}

	private createButton(name: string, label: string, role: string): HTMLElement {
		const button = document.createElement("tp-icon-button");
		button.setAttribute(`data-tp-datefield-${role}`, "");
		button.setAttribute("name", name);
		button.setAttribute("label", label);
		button.setAttribute("size", "s");
		return button;
	}

	private sync(): void {
		if (
			this.field === null ||
			this.clearButton === null ||
			this.pickerButton === null
		)
			return;
		this.field.ariaLabel = this.getAttribute("aria-label");
		const value = this.getStringAttribute("value");
		if (this.field.value !== value) this.field.value = value;
		this.field.min = this.min;
		this.field.max = this.max;
		this.field.step = String(this.step);
		this.field.name = this.name;
		this.field.placeholder = this.placeholder;
		if (this.autocomplete === "") this.field.removeAttribute("autocomplete");
		else this.field.setAttribute("autocomplete", this.autocomplete);
		this.field.required = this.required;
		this.field.readOnly = this.readOnly;
		this.field.disabled = this.disabled;
		this.clearButton.toggleAttribute(
			"hidden",
			!this.clearable || this.field.value === "",
		);
		this.clearButton.toggleAttribute(
			"disabled",
			this.disabled || this.readOnly,
		);
		this.pickerButton.toggleAttribute(
			"disabled",
			this.disabled || this.readOnly,
		);
		this.toggleAttribute("data-disabled", this.disabled);
	}

	private readonly handleInput = (event: Event): void => {
		event.stopPropagation();
		if (this.field === null) return;
		this.setStringAttribute("value", this.field.value);
		this.dispatchEvent(new Event("input", { bubbles: true, composed: true }));
	};

	private readonly handleChange = (event: Event): void => {
		event.stopPropagation();
		this.dispatchEvent(new Event("change", { bubbles: true, composed: true }));
	};

	private readonly handleClear = (): void => {
		this.clear();
	};
	private readonly handlePicker = (): void => {
		this.showPicker();
	};

	private setValue(value: string, emit: boolean): void {
		this.setStringAttribute("value", value);
		if (this.field !== null) this.field.value = value;
		this.sync();
		if (!emit) return;
		this.dispatchEvent(new Event("input", { bubbles: true, composed: true }));
		this.dispatchEvent(new Event("change", { bubbles: true, composed: true }));
	}
}

if (!customElements.get("tp-datefield"))
	customElements.define("tp-datefield", TpDatefield);

declare global {
	interface HTMLElementTagNameMap {
		"tp-datefield": TpDatefield;
	}
}
