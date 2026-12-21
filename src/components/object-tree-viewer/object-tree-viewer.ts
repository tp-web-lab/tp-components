/**
 * @module components/object-tree-viewer
 * @summary Editable JSON with an interactive tree preview.
 */
// tp-docgen:dependencies:start
/**
 * @tp-dependency tp-base
 * @summary Shared base class for tp-* components.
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
 * @tp-dependency tp-object-tree
 * @summary Specialized tree for inspecting JavaScript values.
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
import { jsonHelp } from "./json-help.js";
import "../object-tree/object-tree.js";

/**
 * The custom `<tp-object-tree-viewer>` element displays editable JSON alongside an interactive tree.
 *
 * @summary Displays editable JSON alongside an interactive tree.
 * @tagname tp-object-tree-viewer
 * @accessibility The JSON editor and tree controls are keyboard accessible. Parse errors appear in a status region.
 * @accessibilityresponsibility Give examples meaningful names and provide context for the data.
 * @cssprop [--tp-object-tree-viewer-language-icon-size=1.5em] Size of the language icon in the viewer toolbar.
 * @cssprop [--tp-object-tree-viewer-language-help-width=min(34rem, 100vw)] Width of the JSON cheat sheet.
 * @cssprop [--tp-object-tree-viewer-panel-gap=0] Space between the two panels.
 * @cssprop [--tp-object-tree-viewer-panel-threshold=60rem] Width below which the panels stack.
 * @attr {boolean} readonly = false - Prevents source edits while keeping tree navigation available.
 * @attr {string} src = "" - Comma-separated URLs of JSON files.
 * @attr {string} value = "" - Initial JSON source.
 * @attr {boolean} show-code = false - Initially display the editor alongside the tree.
 * @attr {boolean} lite = false - Compact single-example viewer.
 * @attr {"default" | "lite" | "simple"} mode = "default" - Viewer presentation.
 * @keyboard {Shift+Enter} Run the current source.
 * @see tp-object-tree - Inspect JavaScript values without a source editor.
 * @example
 * <tp-object-tree-viewer show-code><script type="tp/json">{"name":"Ada","skills":["Math","Music"]}</script></tp-object-tree-viewer>
 */
export class TpObjectTreeViewer extends TpMarkupViewer<"render"> {
	protected readonly sourceLanguage = "json";
	protected readonly viewerClassName = "tp-object-tree-viewer";
	protected readonly outputModes = [
		{ value: "render", label: "Object tree" },
	] as const;
	public static override get observedAttributes(): string[] {
		return [...TpMarkupViewer.observedAttributes, "value"];
	}
	public get value(): string {
		return this.getAttribute("value") ?? "";
	}
	public set value(source: string) {
		this.setAttribute("value", source);
	}
	protected override get initialValue(): string | null {
		return this.getAttribute("value");
	}

	protected override configureControls(): void {
		configureLanguageHelp(this, "JSON cheat sheet", () =>
			this.showLanguageHelp(),
		);
	}

	/** Open the JSON syntax reference alongside the object tree. */
	public showLanguageHelp(): void {
		showViewerLanguageHelp(this, jsonHelp);
	}

	protected readInlineSource(): MarkupViewerExample {
		const script = this.querySelector(
			componentScriptSelector(this, "tp/json", "application/json"),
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
	// JSON strings must remain literal, even when they contain include directives.
	protected override async resolveIncludes(source: string): Promise<string> {
		return source;
	}

	protected override connectedCallback(): void {
		super.connectedCallback();
		this.addEventListener("tp-code-editor-change", this.previewEdit);
		this.addEventListener("tp-markup-viewer-src-load", this.addTreeControls);
	}
	protected override disconnectedCallback(): void {
		this.removeEventListener("tp-code-editor-change", this.previewEdit);
		this.removeEventListener("tp-markup-viewer-src-load", this.addTreeControls);
		super.disconnectedCallback();
	}
	private readonly previewEdit = (event: Event): void => {
		if (
			event.target === this.querySelector('[data-role="source"] tp-code-editor')
		)
			void this.run();
	};
	private readonly addTreeControls = (): void => {
		const actions = this.querySelector('[data-role="editor-actions"]');
		if (!actions || this.mode === "simple") return;
		const controls = document.createElement("span");
		controls.className = "tp-markup-viewer-output-actions";
		controls.dataset.helpGroup = "Tree";
		controls.innerHTML = `<tp-icon-button name="arrow-expand-vertical" size="s" label="Expand all" title="Expand all"></tp-icon-button>
 <tp-icon-button name="arrow-collapse-vertical" size="s" label="Collapse all" title="Collapse all"></tp-icon-button>`;
		controls.firstElementChild?.addEventListener("click", () =>
			this.expandAll(),
		);
		controls.lastElementChild?.addEventListener("click", () =>
			this.collapseAll(),
		);
		actions.before(controls);
	};
	/** Expands every branch of the current JSON tree. */
	public expandAll(): void {
		this.querySelector("tp-object-tree")?.expandAll();
	}
	/** Collapses every branch of the current JSON tree. */
	public collapseAll(): void {
		this.querySelector("tp-object-tree")?.collapseAll();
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
		let value: unknown;
		try {
			value = JSON.parse(source);
		} catch (error) {
			const status = document.createElement("output");
			status.textContent =
				error instanceof Error ? error.message : String(error);
			container.replaceChildren(status);
			return;
		}
		const tree = document.createElement("tp-object-tree");
		container.replaceChildren(tree);
		tree.setValue(value);
	}
}
if (!customElements.get("tp-object-tree-viewer"))
	customElements.define("tp-object-tree-viewer", TpObjectTreeViewer);
declare global {
	interface HTMLElementTagNameMap {
		"tp-object-tree-viewer": TpObjectTreeViewer;
	}
}
