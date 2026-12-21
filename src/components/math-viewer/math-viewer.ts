/**
 * @module components/math-viewer
 * @summary Editable mathematical expressions with a formula preview.
 */
// tp-docgen:dependencies:start
/**
 * @tp-dependency tp-base
 * @summary Shared base class for tp-* components.
 */
/**
 * @tp-dependency tp-button
 * @summary Button component that supports native button and link rendering.
 */
/**
 * @tp-dependency tp-divider
 * @summary Visual separator for menus, dropdowns, toolbars, and layouts.
 */
/**
 * @tp-dependency tp-drawer
 * @summary Drawer overlay component.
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
 * @tp-dependency tp-math
 * @summary Displays mathematical expressions as inline formulas or separate equations.
 */
/**
 * @tp-dependency tp-switcher
 * @summary Switches between horizontal and vertical layouts based on available space.
 */
/**
 * @tp-dependency tp-toolbar
 * @summary Sticky toolbar with start / center / end sections,
 */
/**
 * @credit tp-utilities https://www.npmjs.com/package/@tp/tp-utilities
 * @summary Shared parsers, games and rendering utilities.
 */
// tp-docgen:dependencies:end

import "../button/button.js";
import { dedent } from "../../utilities/code.js";
import { componentScriptSelector } from "../../utilities/component-script.js";
import {
	configureLanguageHelp,
	showViewerLanguageHelp,
} from "../markup-viewer/language-help.js";
import {
	type MarkupViewerExample,
	TpMarkupViewer,
} from "../markup-viewer/markup-viewer.js";
import { TpMath, type TpMathMode } from "../math/math.js";
import { mathHelp } from "./math-help.js";

/**
 * The custom `<tp-math-viewer>` element displays editable LaTeX or AsciiMath source alongside its typeset formula.
 *
 * @summary Displays editable LaTeX or AsciiMath source alongside its typeset formula.
 * @tagname tp-math-viewer
 * @accessibility The formula has an accessible name and the editor and run command are keyboard accessible.
 * @accessibilityresponsibility Provide a readable label for complex mathematical expressions.
 * @cssprop [--tp-math-viewer-language-icon-size=1.5em] Size of the language icon in the toolbar.
 * @cssprop [--tp-math-viewer-language-help-width=min(34rem, 100vw)] Width of the math cheat sheet.
 * @cssprop [--tp-math-viewer-panel-gap=0] Space between the two panels.
 * @cssprop [--tp-math-viewer-panel-threshold=60rem] Width below which the panels stack.
 * @attr {string} value = "" - Initial expression without math delimiters.
 * @attr {string} src = "" - Comma-separated URLs of expression files.
 * @attr {"latexmath" | "asciimath"} notation = "latexmath" - Mathematical input notation.
 * @attr {boolean} displaystyle = false - Centers the formula in display style.
 * @attr {string} label = "" - Accessible description of the formula.
 * @attr {boolean} readonly = false - Prevents source edits while keeping the viewer controls available.
 * @attr {boolean} show-code = false - Initially display the editor alongside the formula.
 * @attr {boolean} lite = false - Compact single-example viewer.
 * @attr {"default" | "lite" | "simple"} mode = "default" - Viewer presentation.
 * @event tp-math-viewer-notation-change Emitted when toggleNotation switches input syntax. Cancel to supply a matching expression instead of running the current source.
 * @eventdetail tp-math-viewer-notation-change { notation: TpMathMode; previousNotation: TpMathMode; source: string }
 * @keyboard {Shift+Enter} Run the current source.
 * @see tp-math - Display a formula without a source editor.
 * @see tp-mathfield - Enter mathematics with a visual formula editor.
 * @see tp-latex-viewer - Edit a complete LaTeX document.
 * @example
 * <tp-math-viewer show-code displaystyle><script type="tp/math">\frac{1}{2}+\frac{1}{3}=\frac{5}{6}</script></tp-math-viewer>
 */
export class TpMathViewer extends TpMarkupViewer<"render"> {
	protected readonly viewerClassName = "tp-math-viewer";
	protected readonly outputModes = [
		{ value: "render", label: "Formula" },
	] as const;
	protected get sourceLanguage(): string {
		return this.notation === "asciimath" ? "text" : "stex";
	}
	protected override get sourceLabel(): string {
		return "Math";
	}
	public static override get observedAttributes(): string[] {
		return [
			...TpMarkupViewer.observedAttributes,
			"value",
			"notation",
			"displaystyle",
			"label",
		];
	}
	/** Initial expression, independent of unsaved edits. */
	public get value(): string {
		return this.getAttribute("value") ?? "";
	}
	public set value(value: string) {
		this.setAttribute("value", value);
	}
	/** Notation passed to the formula renderer independently of the viewer mode. */
	public get notation(): TpMathMode {
		return this.getAttribute("notation") === "asciimath"
			? "asciimath"
			: "latexmath";
	}
	public set notation(value: TpMathMode) {
		this.setAttribute("notation", value);
	}
	/** Switch between LaTeXMath and AsciiMath and render the current expression. */
	public async toggleNotation(): Promise<void> {
		const previousNotation = this.notation;
		const source = this.getValue();
		this.notation =
			previousNotation === "latexmath" ? "asciimath" : "latexmath";
		const runCurrent = this.dispatchEvent(
			new CustomEvent("tp-math-viewer-notation-change", {
				bubbles: true,
				cancelable: true,
				detail: { notation: this.notation, previousNotation, source },
			}),
		);
		if (runCurrent && this.isConnected) await this.run();
	}
	/** Open the LaTeXMath and AsciiMath reference alongside the editor. */
	public showLanguageHelp(): void {
		showViewerLanguageHelp(this, mathHelp);
	}
	protected override configureControls(controls: HTMLElement) {
		configureLanguageHelp(this, "Math cheat sheet", () =>
			this.showLanguageHelp(),
		);
		const button = document.createElement("tp-button");
		button.dataset.role = "notation";
		button.setAttribute("variant", "brand");
		button.setAttribute("size", "s");
		const label = document.createElement("span");
		label.dataset.notationLabel = "";
		button.append(label);
		button.addEventListener("click", () => void this.toggleNotation());
		controls.append(button);
		this.syncNotationButton();
	}
	private syncNotationButton(): void {
		const button = this.querySelector<HTMLElement>('[data-role="notation"]');
		const label = button?.querySelector("[data-notation-label]");
		if (!button || !label) return;
		const ascii = this.notation === "asciimath";
		label.textContent = ascii ? "AsciiMath ⇄" : "LaTeXMath ⇄";
		button.title = ascii ? "Switch to LaTeXMath" : "Switch to AsciiMath";
	}
	/** Whether the formula uses display style. */
	public get displaystyle(): boolean {
		return this.hasAttribute("displaystyle");
	}
	public set displaystyle(value: boolean) {
		this.toggleAttribute("displaystyle", value);
	}
	/** Accessible description of the rendered formula. */
	public get label(): string {
		return this.getAttribute("label") ?? "";
	}
	public set label(value: string) {
		this.setAttribute("label", value);
	}

	protected override attributeChangedCallback(name: string): void {
		if (name === "notation" || name === "displaystyle" || name === "label") {
			const math = this.querySelector('[data-role="output"] > tp-math');
			if (math instanceof TpMath) this.configure(math);
			if (name === "notation") {
				this.syncNotationButton();
				const editor = this.querySelector(
					'[data-role="source"] tp-code-editor',
				);
				if (editor) editor.setAttribute("language", this.sourceLanguage);
			}
			return;
		}
		super.attributeChangedCallback(name);
	}
	protected override get initialValue(): string | null {
		return this.getAttribute("value");
	}
	protected readInlineSource(): MarkupViewerExample {
		const script = this.querySelector(
			componentScriptSelector(this, "tp/math", "tp/txt"),
		);
		return {
			label: "Example",
			source: dedent(script?.textContent ?? this.textContent ?? ""),
			context: undefined,
		};
	}
	protected createExternalContext(): undefined {
		return undefined;
	}
	// Expressions are literal input, not documents with include directives.
	protected override async resolveIncludes(source: string): Promise<string> {
		return source;
	}
	private configure(math: TpMath): void {
		math.mode = this.notation;
		math.displaystyle = this.displaystyle;
		math.label = this.label;
	}
	protected async renderOutput(
		source: string,
		_mode: "render",
		container: HTMLElement,
	): Promise<void> {
		if (!source.trim()) {
			container.replaceChildren();
			return;
		}
		const math = document.createElement("tp-math");
		this.configure(math);
		math.value = source;
		container.replaceChildren(math);
		if (!container.isConnected) await TpMath.prepare(container);
	}
}
if (!customElements.get("tp-math-viewer"))
	customElements.define("tp-math-viewer", TpMathViewer);
declare global {
	interface HTMLElementTagNameMap {
		"tp-math-viewer": TpMathViewer;
	}
}
