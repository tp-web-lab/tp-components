/** @module components/typescript-tracer */

// tp-docgen:dependencies:start
/**
 * @tp-dependency tp-base
 * @summary Shared base class for tp-* components.
 */
/**
 * @tp-dependency tp-code-editor
 * @summary CodeMirror-based code editor component.
 */
/**
 * @tp-dependency tp-color
 * @summary Brand color preset controller scoped to the containing element.
 */
/**
 * @tp-dependency tp-divider
 * @summary Visual separator for menus, dropdowns, toolbars, and layouts.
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
 * @tp-dependency tp-theme
 * @summary Parent-scoped light/dark/auto theme controller with embedded UI.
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
 * @credit TypeScript https://www.typescriptlang.org/
 * @summary TypeScript parsing and transpilation for synchronous execution tracing.
 */
// tp-docgen:dependencies:end

import { TpDeclarativeTextSource } from "../../utilities/declarative-text-source.js";
import { type TpComponentStyle, TpRenderable } from "../base/base.js";
import interpreterStyles from "../interpreter/interpreter.css?inline";
import styles from "../trace/trace.css?inline";
import { createTraceRuntime } from "./typescript-tracer-runtime.js";
import "../toolbar/toolbar.js";
import "../code-editor/code-editor.js";
import "../icon-button/icon-button.js";
import "../divider/divider.js";
import "../icon/icon.js";
import "../color/color.js";
import "../theme/theme.js";
import "../fullscreen/fullscreen.js";

/**
 * The custom `<tp-typescript-tracer>` element records and replays TypeScript execution with variables, call frames and object references.
 *
 * @summary Records and replays TypeScript execution with variables, call frames and object references.
 * @tagname tp-typescript-tracer
 * @accessibility The TypeScript trace controls can be focused and activated from the keyboard.
 * @accessibilityresponsibility Explain significant execution steps in text, including relationships represented by arrows.
 * @keyboard {Enter / Space} Activate the focused trace command.
 * @attr {string} src = "" - TypeScript source URL; loaded without executing the program.
 * @attr {string} trace = "" - Complete JSON recording URL; takes precedence over src and inline source without executing TypeScript.
 * @attr {string} filename = "" - Display filename override; defaults to the loaded source or trace basename, or program.ts.
 * @attr {string} query = "" - Optional query recorded after source initialization.
 * @attr {string} value = "" - TypeScript source used when src and trace are absent.
 * @example
 * <tp-typescript-tracer src="/docs/components/typescript-tracer/examples/nested-arrays.ts"></tp-typescript-tracer>
 */
export class TpTypescriptTracer extends TpRenderable {
	protected static override readonly componentStyle: TpComponentStyle = [
		{ id: "tp-trace-styles", cssText: styles },
		{ id: "tp-interpreter-style", cssText: interpreterStyles },
	];

	private runtime?: ReturnType<typeof createTraceRuntime>;
	private readonly source = new TpDeclarativeTextSource(this, {
		scriptTypes: ["tp/typescript"],
		ignoreSelector: "[data-tp-typescript-tracer-generated]",
	});
	static get observedAttributes(): string[] {
		return ["src", "trace", "value", "filename", "query"];
	}
	/** TypeScript source URL. */
	get src(): string {
		return this.getAttribute("src") ?? "";
	}
	set src(value: string) {
		this.setAttribute("src", value);
	}
	/** Saved JSON recording URL, taking precedence over the source. */
	get trace(): string {
		return this.getAttribute("trace") ?? "";
	}
	set trace(value: string) {
		this.setAttribute("trace", value);
	}
	/** Inline TypeScript source, when no source URL or trace URL is supplied. */
	get value(): string {
		return this.getAttribute("value") ?? "";
	}
	set value(value: string) {
		this.setAttribute("value", value);
	}
	/** Overrides the filename displayed in the toolbar. */
	get filename(): string {
		return this.getAttribute("filename") ?? "";
	}
	set filename(value: string) {
		this.setAttribute("filename", value);
	}

	/** Optional query evaluated after the source in the same recording. */
	get query(): string {
		return this.getAttribute("query") ?? "";
	}
	set query(value: string) {
		this.setAttribute("query", value);
	}

	protected override connectedCallback(): void {
		super.connectedCallback();
		this.source.capture();
		if (!this.runtime)
			this.runtime = createTraceRuntime(this, (init: RequestInit) =>
				this.source.read(init),
			);
		this.source.observe(() => {
			void this.refresh();
		});
		void this.refresh();
	}
	protected disconnectedCallback(): void {
		this.source.disconnect();
		this.runtime?.destroy();
		this.runtime = undefined;
	}
	protected attributeChangedCallback(name: string): void {
		if (name === "filename") this.runtime?.updateFilename();
		else if (this.isConnected) void this.refresh();
	}
	/** Reloads the trace or source according to attribute precedence. */
	async refresh(): Promise<void> {
		return this.render();
	}

	protected override async render(): Promise<void> {
		await this.runtime?.loadAttributes();
	}
	/** Shows or hides the TypeScript editor without changing the recording. */
	toggleSource(): void {
		this.runtime?.toggleSource();
	}
	/** Records the current editor source in a fresh TypeScript Worker. */
	record(): void {
		this.runtime?.record();
	}
	/** Terminates the current recording Worker. */
	stop(): void {
		this.runtime?.stop();
	}
	/** Opens Save as for the complete recording, including its original source. */
	async saveAs(): Promise<void> {
		await this.runtime?.saveAs();
	}
	/** Returns the complete versioned JSON recording as a string. */
	getCode(): string {
		return this.runtime?.getCode() ?? "";
	}
	/** Displays a zero-based snapshot index, clamped to the available steps. */
	goTo(index: number): void {
		this.runtime?.goTo(index);
	}

	/** Restores the first displayed step. */
	firstStep(): void {
		this.runtime?.firstStep();
	}

	/** Displays the preceding step. */
	previousStep(): void {
		this.runtime?.previousStep();
	}

	/** Displays the following step. */
	nextStep(): void {
		this.runtime?.nextStep();
	}

	/** Advances past an invocation without deleting its recorded steps. */
	stepOver(): void {
		this.runtime?.stepOver();
	}
	/** Advances until the current invocation returns to its caller. */
	stepOut(): void {
		this.runtime?.stepOut();
	}
	/** Displays the first recorded query step, retaining initialization steps. */
	startQuery(): void {
		this.runtime?.startQuery();
	}

	/** Displays the final recorded step. */
	lastStep(): void {
		this.runtime?.lastStep();
	}

	/** Opens the saved trace file chooser without starting the language engine. */
	loadTrace(): void {
		this.runtime?.loadTrace();
	}

	/** Expands or collapses the trace JSON panel. */
	toggleJson(): void {
		this.runtime?.toggleJson();
	}
}
if (!customElements.get("tp-typescript-tracer"))
	customElements.define("tp-typescript-tracer", TpTypescriptTracer);
declare global {
	interface HTMLElementTagNameMap {
		"tp-typescript-tracer": TpTypescriptTracer;
	}
}
