/** @module components/formula-picker */

// tp-docgen:dependencies:start
/**
 * @tp-dependency tp-base
 * @summary Shared base class for tp-* components.
 */
/**
 * @credit Formula.js https://formulajs.info/
 * @summary Excel-compatible formula functions.
 */
// tp-docgen:dependencies:end

import * as FormulaJs from "@formulajs/formulajs";
import { type TpComponentStyle, TpRenderable } from "../base/base.js";
import style from "./formula-picker.css?inline";

export const spreadsheetFormulaNames = Object.entries(FormulaJs)
	.filter(
		([name, value]) =>
			typeof value === "function" && /^[A-Z][A-Z0-9.]*$/.test(name),
	)
	.map(([name]) => name)
	.sort((left, right) => left.localeCompare(right));

const variadicFormulaParameters: Record<string, string> = {
	AND: "logical1, …",
	AVERAGE: "number1, …",
	CONCATENATE: "text1, …",
	COUNT: "value1, …",
	MAX: "number1, …",
	MIN: "number1, …",
	OR: "logical1, …",
	PRODUCT: "number1, …",
	SUM: "number1, …",
};

export function spreadsheetFormulaSignature(name: string): string {
	const fn = (FormulaJs as unknown as Record<string, unknown>)[name];
	if (typeof fn !== "function") return `${name}(xxx)`;
	const parameters =
		String(fn)
			.match(/^function\s*[^()]*\(([^)]*)\)/)?.[1]
			?.trim() ?? "";
	const signature =
		parameters === "" ? (variadicFormulaParameters[name] ?? "xxx") : parameters;
	return `${name}(${signature})`;
}

/**
 * The custom `<tp-formula-picker>` element browses and selects spreadsheet functions.
 *
 * @summary Browses and selects spreadsheet functions.
 * @tagname tp-formula-picker
 *  @event tp-formula-picker-select Emitted when a spreadsheet function is selected. formula contains the leading = and argument placeholders; selectionStart and selectionEnd are zero-based string offsets delimiting the arguments to select.
 * @eventdetail tp-formula-picker-select { name: string; formula: string; selectionStart: number; selectionEnd: number }
 * @example
 * <tp-formula-picker></tp-formula-picker>
 */
export class TpFormulaPicker extends TpRenderable {
	protected static override readonly componentStyle: TpComponentStyle = {
		id: "tp-formula-picker-styles",
		cssText: style,
	};

	protected override connectedCallback(): void {
		super.connectedCallback();
		this.render();
	}

	protected override render(): void {
		const label = document.createElement("label");
		label.textContent = "Formula";
		const select = document.createElement("select");
		select.setAttribute("aria-label", "Formula");
		const prompt = document.createElement("option");
		prompt.value = "";
		prompt.textContent = "Insert a formula…";
		prompt.selected = true;
		select.append(prompt);
		for (const name of spreadsheetFormulaNames) {
			const option = document.createElement("option");
			option.value = name;
			option.textContent = spreadsheetFormulaSignature(name);
			select.append(option);
		}
		select.addEventListener("change", () => {
			if (select.value === "") return;
			const signature = spreadsheetFormulaSignature(select.value);
			const formula = `=${signature}`;
			this.dispatchEvent(
				new CustomEvent("tp-formula-picker-select", {
					bubbles: true,
					composed: true,
					detail: {
						name: select.value,
						formula,
						selectionStart: formula.indexOf("(") + 1,
						selectionEnd: formula.lastIndexOf(")"),
					},
				}),
			);
			select.value = "";
		});
		label.append(select);
		this.replaceChildren(label);
	}
}

if (!customElements.get("tp-formula-picker"))
	customElements.define("tp-formula-picker", TpFormulaPicker);

declare global {
	interface HTMLElementTagNameMap {
		"tp-formula-picker": TpFormulaPicker;
	}
}
