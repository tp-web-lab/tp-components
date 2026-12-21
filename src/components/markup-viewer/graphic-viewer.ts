/** @module components/markup-viewer/graphic-viewer */
import { dedent } from "../../utilities/code.js";
import { TpMarkupViewer } from "./markup-viewer.js";

type Output = "render" | "html";

/** Shares the editable text source and live component preview of graphical viewers. */
export abstract class TpGraphicViewer extends TpMarkupViewer<Output> {
	protected readonly sourceLanguage = "text";
	protected readonly outputModes = [
		{ value: "render", label: "Preview" },
		{ value: "html", label: "Generated HTML" },
	] as const;
	protected abstract readonly rendererTag: string;
	protected abstract readonly options: readonly string[];
	private preview?: { container: HTMLElement; mode: Output };

	static override get observedAttributes() {
		return [...TpMarkupViewer.observedAttributes, "value"];
	}

	/** Initial source. Use getValue() to read edits. */
	get value() {
		return this.getAttribute("value") ?? "";
	}
	set value(text: string) {
		this.setAttribute("value", text);
	}
	protected override get initialValue() {
		return this.value.trim() ? this.value : null;
	}
	protected override attributeChangedCallback(name: string) {
		if (name === "value" && this.src.trim()) return;
		if (this.options.includes(name)) {
			const current = this.preview;
			if (current && this.contains(current.container))
				void this.renderOutput(
					this.getValue(),
					current.mode,
					current.container,
				);
			return;
		}
		super.attributeChangedCallback(name);
	}
	protected readInlineSource() {
		const type = this.rendererTag.slice(3);
		const script = this.querySelector(
			`script[type="tp/${type}"],script[type="tp/${type}-viewer"],script[type="tp/tp-${type}-viewer"]`,
		);
		return {
			label: this.sourceLabel,
			source: dedent(script?.textContent ?? this.textContent ?? ""),
			context: undefined,
		};
	}
	protected createExternalContext() {
		return undefined;
	}
	protected override disposeViewer() {
		this.preview = undefined;
	}
	protected setContent(renderer: HTMLElement, source: string) {
		renderer.setAttribute("value", source);
	}
	protected async renderOutput(
		source: string,
		mode: Output,
		container: HTMLElement,
	) {
		const live = this.contains(container);
		const current = { mode, container };
		if (live) this.preview = current;
		const renderer = document.createElement(this.rendererTag);
		for (const name of this.options) {
			const value = this.getAttribute(name);
			if (value !== null) renderer.setAttribute(name, value);
		}
		this.setContent(renderer, source);
		if (mode === "render") {
			if (source.trim()) container.replaceChildren(renderer);
			else container.replaceChildren();
			return;
		}
		await import("../code-editor/code-editor.js");
		if (live && this.preview !== current) return;
		const editor = document.createElement("tp-code-editor");
		editor.language = "html";
		editor.readonly = true;
		editor.setValue(renderer.outerHTML.replaceAll("\n", "&#10;"));
		container.replaceChildren(editor);
		this.resyncEditorHeight(editor);
	}
}
