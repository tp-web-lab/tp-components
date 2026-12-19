/**
 * @module components/markup-viewer
 * @summary Shared foundation for interactive markup viewers.
 */

import { fetchSourceFile } from "../../utilities/source-file.js";
import "../toolbar/toolbar.js";
import { DeferredVisibility } from "../../utilities/deferred-visibility.js";
import { syncIframeColor } from "../../utilities/iframe-color.js";
import { connectIframeLinks } from "../../utilities/iframe-links.js";
import { IframeOverlayBridge } from "../../utilities/iframe-overlay-bridge.js";
import {
	getComponentSourceBaseUrl,
	resolveComponentSourceUrl,
} from "../../utilities/source-url.js";
import { createViewerFullscreen } from "../../utilities/viewer-fullscreen.js";
import {
	readViewerMode,
	type ViewerMode,
} from "../../utilities/viewer-mode.js";
import { createViewerRunShortcut } from "../../utilities/viewer-run-shortcut.js";
import { type TpComponentStyle, TpRenderable } from "../base/base.js";
import type { TpCodeEditor } from "../code-editor/code-editor.js";
import "../divider/divider.js";
import "../icon/icon.js";
import "../icon-button/icon-button.js";
import "../switcher/switcher.js";
import style from "./markup-viewer.css?inline";
import { sharedViewerExample, shareViewerExample } from "./shared-example.js";

/** Pane layouts supported by every markup viewer. */
export type MarkupViewerLayout = "both" | "source" | "output";

/** Description of an output mode exposed by a markup viewer. */
export interface MarkupViewerMode<TMode extends string> {
	/** Stable value used by the mode selector. */
	value: TMode;
	/** Human-readable selector label. */
	label: string;
}

/** One named source example and its language-specific rendering context. */
export interface MarkupViewerExample<TContext = undefined> {
	label: string;
	source: string;
	context: TContext;
}

const STYLE_ID = "tp-markup-viewer-styles";
const fullscreenObservedDocuments = new WeakSet<Document>();

function escapeHtml(value: string): string {
	return value
		.replaceAll("&", "&amp;")
		.replaceAll("<", "&lt;")
		.replaceAll(">", "&gt;")
		.replaceAll('"', "&quot;")
		.replaceAll("'", "&#39;");
}

function basename(pathname: string): string {
	const cleaned = pathname.trim().replace(/\/+$/, "");
	if (cleaned === "") return "Example";
	return cleaned.split("/").at(-1) ?? "Example";
}

function languageLabel(language: string): string {
	switch (language.toLowerCase()) {
		case "html":
			return "HTML";
		case "tp-turtle":
			return "Turtle";
		case "stex":
			return "LaTeX";
		case "markdown":
			return "Markdown";
		case "asciidoc":
			return "AsciiDoc";
		case "restructuredtext":
			return "reStructuredText";
		default:
			return language;
	}
}

function resyncEditorHeight(editor: TpCodeEditor): void {
	editor.syncHeightToContent();
	queueMicrotask(() => editor.syncHeightToContent());
	requestAnimationFrame(() => editor.syncHeightToContent());
	setTimeout(() => editor.syncHeightToContent(), 0);
}

function measureIframeContentHeight(iframe: HTMLIFrameElement): number {
	const documentNode = iframe.contentDocument;
	if (
		documentNode === null ||
		documentNode.body === null ||
		documentNode.documentElement === null
	)
		return 0;

	// Walk once, carrying ancestor clipping bounds into each subtree. Reading
	// every ancestor again for every descendant makes deeply nested previews
	// expensive, especially while their custom elements are upgrading.
	let renderedContentHeight = 0;
	const pending = Array.from(documentNode.body.children, (element) => ({
		element,
		clipTop: Number.NEGATIVE_INFINITY,
		clipBottom: Number.POSITIVE_INFINITY,
	}));
	while (pending.length > 0) {
		const item = pending.pop();
		if (!item) break;
		const { element, clipTop, clipBottom } = item;
		const style = documentNode.defaultView?.getComputedStyle(element);
		if (
			style?.display === "none" ||
			style?.position === "absolute" ||
			style?.position === "fixed"
		)
			continue;
		const rect = element.getBoundingClientRect();
		const marginBottom = Number.parseFloat(style?.marginBottom ?? "") || 0;
		const visibleTop = Math.max(rect.top, clipTop);
		const visibleBottom = Math.min(rect.bottom + marginBottom, clipBottom);
		if (visibleBottom > visibleTop)
			renderedContentHeight = Math.max(renderedContentHeight, visibleBottom);

		const overflow = style?.overflowY || style?.overflow;
		const clips =
			overflow && ["hidden", "clip", "auto", "scroll"].includes(overflow);
		const childTop = clips ? Math.max(clipTop, rect.top) : clipTop;
		const childBottom = clips ? Math.min(clipBottom, rect.bottom) : clipBottom;
		if (childBottom <= childTop) continue;
		// Closed details expose only their first summary. Out-of-flow overlays
		// and clipped map geometry must never expand the preview viewport.
		const children =
			element.localName === "details" && !element.hasAttribute("open")
				? [
						Array.from(element.children).find(
							(child) => child.localName === "summary",
						),
					]
				: element.children;
		for (const child of children) {
			if (child)
				pending.push({
					element: child,
					clipTop: childTop,
					clipBottom: childBottom,
				});
		}
	}
	// Authored floating notes are demo content, unlike transient menus and tooltips.
	for (const note of documentNode.querySelectorAll(
		"tp-post-it[data-post-it-floating]",
	)) {
		if (note.getClientRects().length === 0) continue;
		const rect = note.getBoundingClientRect();
		const paper = note
			.querySelector("[data-post-it-paper]")
			?.getBoundingClientRect();
		renderedContentHeight = Math.max(
			renderedContentHeight,
			rect.bottom + 8,
			(paper?.bottom ?? 0) + 8,
		);
	}
	const bodyStyle = documentNode.defaultView?.getComputedStyle(
		documentNode.body,
	);
	const bodyPadding =
		(bodyStyle === undefined
			? 0
			: Number.parseFloat(bodyStyle.paddingTop) || 0) +
		(bodyStyle === undefined
			? 0
			: Number.parseFloat(bodyStyle.paddingBottom) || 0);
	const height =
		renderedContentHeight > 0
			? renderedContentHeight + bodyPadding
			: documentNode.body.getBoundingClientRect().height + bodyPadding;

	return Math.ceil(height);
}

function syncIframeHeight(iframe: HTMLIFrameElement): void {
	if (iframe.hasAttribute("popover")) return;
	const height = measureIframeContentHeight(iframe);
	const nextHeight = height > 0 ? `${String(height)}px` : "";
	if (iframe.style.height === nextHeight) return;
	if (nextHeight !== "") iframe.style.height = nextHeight;
	else iframe.style.removeProperty("height");
}

/**
 * Abstract base class for interactive source/output markup viewers.
 *
 * It owns the common user interface and editing workflow. Concrete viewers
 * provide language-specific source extraction, example discovery, and output
 * rendering.
 *
 * @summary Shared implementation for markup viewer components.
 * @attr {boolean} show-code = false - Initially displays the source code alongside the rendered output.
 * @event tp-markup-viewer-run Cancelable request to render the edited source. A parent converter may handle it to update all formats.
 * @event tp-markup-viewer-reset Cancelable request to restore the initial example. A parent converter may restore its original document instead.
 */
export abstract class TpMarkupViewer<
	TMode extends string,
	TContext = undefined,
> extends TpRenderable {
	protected static override readonly componentStyle: TpComponentStyle = {
		id: STYLE_ID,
		cssText: style,
	};

	private toggleCodeAction: () => void | Promise<void> = () => {};

	private toggleOutputAction: () => void | Promise<void> = () => {};

	private toggleEditorToolbarAction: () => void | Promise<void> = () => {};

	private selectOutputModeAction: (value: string) => Promise<void> =
		async () => {};
	/** Selects the rendered, generated HTML or structural output supported by this viewer. */
	public async selectOutputMode(value: string): Promise<void> {
		await this.selectOutputModeAction(value);
	}

	private runAction: () => void | Promise<void> = () => {};

	private renderToken = 0;
	/** Current source editor, including while its pane is hidden. */
	private responseEditor: TpCodeEditor | null = null;
	private readResponseSource: (() => string) | null = null;
	/** Renders a snapshot without changing the visible preview. */
	private renderResponse: (() => Promise<string>) | null = null;
	/** Restores the selected example's initial source. */
	private resetResponse: (() => void) | null = null;
	private pendingSource: string | undefined;
	private updateResponse: ((source: string) => Promise<void>) | null = null;

	/** Replaces the editable source and refreshes the preview without replacing the editor. */
	public async setValue(source: string): Promise<void> {
		this.pendingSource = source;
		await this.updateResponse?.(source);
	}

	/** Returns the current editable source, including unsaved preview changes. */
	public getValue(): string {
		return (
			this.responseEditor?.getValue() ??
			this.readResponseSource?.() ??
			this.pendingSource ??
			""
		);
	}
	/** Restores the selected example and refreshes its preview. */
	public reset(): void {
		if (
			this.dispatchEvent(
				new CustomEvent("tp-markup-viewer-reset", {
					bubbles: true,
					cancelable: true,
				}),
			)
		)
			this.resetResponse?.();
	}
	/** Creates an independent HTML document from the current source for testing. */
	public async createRenderedDocument(): Promise<string> {
		if (!this.renderResponse) throw new Error("Wait for the source to load.");
		return this.renderResponse();
	}
	private iframeObservationRevision = 0;
	private disconnectIframeLinks: (() => void) | null = null;
	private disconnectIframeColor: (() => void) | null = null;
	private iframeMutationObserver: MutationObserver | null = null;
	private iframeResizeObserver: ResizeObserver | null = null;
	private iframeVisibilityObserver:
		| MutationObserver
		| IntersectionObserver
		| null = null;
	private iframeOverlayBridge: IframeOverlayBridge | null = null;
	private iframeSyncFrame: number | null = null;

	/** Code editor language used for the source pane. */
	protected abstract readonly sourceLanguage: string;

	/** Output modes offered by the viewer. The first mode is selected initially. */
	protected abstract readonly outputModes: readonly MarkupViewerMode<TMode>[];

	/** CSS class added to the concrete viewer host. */
	protected abstract readonly viewerClassName: string;

	/** Whether initial source capture must wait for nested elements to initialize. */
	protected readonly deferInitialRender: boolean = false;

	/** Controls the viewer presentation independently of its source language. */
	public get mode(): ViewerMode {
		return readViewerMode(this);
	}
	public set mode(value: ViewerMode) {
		this.setAttribute("mode", value);
	}

	public static override get observedAttributes(): string[] {
		return [
			...TpRenderable.observedAttributes,
			"lite",
			"mode",
			"src",
			"show-code",
		];
	}

	/** Uses the compact, single-example viewer interface. */
	public get lite(): boolean {
		return this.mode === "lite";
	}

	public set lite(value: boolean) {
		this.toggleAttribute("lite", value);
	}

	/** URL or comma-separated URLs of external source examples. */
	public get src(): string {
		return this.getAttribute("src") ?? "";
	}

	public set src(value: string) {
		if (value.trim() === "") {
			this.removeAttribute("src");
			return;
		}
		this.setAttribute("src", value);
	}

	private readonly handleViewerRunShortcut = createViewerRunShortcut(
		this,
		() => {
			this.querySelector<HTMLElement>('[data-role="run"]')?.click();
		},
	);

	protected override connectedCallback(): void {
		super.connectedCallback();
		if (
			!this.renderedFirstElement ||
			this.renderedFirstElement !== this.firstElementChild
		) {
			this.initialInlineExampleSource = undefined;
		}
		this.addEventListener("keydown", this.handleViewerRunShortcut, true);
		this.classList.add("tp-markup-viewer", this.viewerClassName);
		if (this.deferInitialRender) {
			setTimeout(() => this.requestViewerRender(), 0);
		} else {
			void this.render();
		}
	}

	protected override attributeChangedCallback(name: string): void {
		if (name === "src") this.pendingSource = undefined;
		if ((name === "mode" || name === "lite") && this.readResponseSource)
			this.pendingSource = this.getValue();
		if (this.isConnected) void this.render();
	}

	/** Reads and normalizes source declared inside the component. */
	protected abstract readInlineSource():
		| Promise<MarkupViewerExample<TContext>>
		| MarkupViewerExample<TContext>;

	/**
	 * Extracts named examples from one source document.
	 *
	 * The default implementation treats the document as a single example.
	 */
	protected extractExamples(
		example: MarkupViewerExample<TContext>,
	): MarkupViewerExample<TContext>[] {
		return [example];
	}

	/** Creates context associated with an externally loaded source file. */
	protected abstract createExternalContext(
		url: URL,
	): Promise<TContext> | TContext;

	private async resolveIncludes(source: string): Promise<string> {
		const language =
			this.sourceLanguage === "stex" ? "latex" : this.sourceLanguage;
		if (
			!["html", "asciidoc", "latex", "markdown", "restructuredtext"].includes(
				language,
			)
		)
			return source;
		const { expandMarkupIncludes } = await import(
			"../../utilities/markup-includes.js"
		);
		const base = this.src
			? resolveComponentSourceUrl(this, this.src).href
			: getComponentSourceBaseUrl(this);
		return expandMarkupIncludes(
			source,
			language as import("../../utilities/markup-conversion.js").MarkupLanguage,
			base,
		);
	}

	/** Renders one output mode into the output panel. */
	protected abstract renderOutput(
		source: string,
		mode: TMode,
		container: HTMLElement,
		context: TContext,
	): Promise<void>;

	/** Called when the viewer is disconnected, for language-specific cleanup. */
	protected disposeViewer(): void {}

	/** Synchronizes a code editor height after DOM and layout updates. */
	protected resyncEditorHeight(editor: TpCodeEditor): void {
		resyncEditorHeight(editor);
	}

	/** Returns the source used by Reset for an initialized example. */
	protected getResetSource(example: MarkupViewerExample<TContext>): string {
		return example.source;
	}

	/** Requests a complete reload after programmatic source changes. */
	protected requestViewerRender(): void {
		if (this.isConnected) void this.render();
	}

	private readonly pendingVisibility = new DeferredVisibility(this, () =>
		this.requestViewerRender(),
	);

	protected disconnectedCallback(): void {
		this.removeEventListener("keydown", this.handleViewerRunShortcut, true);
		this.pendingVisibility.disconnect();
		this.renderToken += 1;
		this.disconnectIframeResizeObserver();
		this.disposeViewer();
	}

	protected override async render(): Promise<void> {
		const token = ++this.renderToken;
		// Parent tabs may still be moving panels and applying hidden in this turn.
		await Promise.resolve();
		if (token !== this.renderToken || !this.isConnected) return;
		if (this.pendingVisibility.defer()) return;
		this.removeAttribute("data-tp-viewer-ready");
		this.responseEditor = null;
		this.readResponseSource = null;
		this.renderResponse = null;
		this.resetResponse = null;
		this.updateResponse = null;

		try {
			const loadedExamples = await this.loadExamples();
			if (token !== this.renderToken) return;

			const examples =
				this.mode !== "default" ? loadedExamples.slice(0, 1) : loadedExamples;

			const sharedLabel = sharedViewerExample(
				this,
				examples.map((example) => example.label),
			);
			let currentExample =
				examples.find((example) => example.label === sharedLabel) ??
				examples[0] ??
				(await this.readInlineSource());
			if (this.pendingSource !== undefined)
				currentExample.source = this.pendingSource;
			const initialSourceByLabel = new Map(
				examples.map((example) => [
					example.label,
					this.getResetSource(example),
				]),
			);
			const initialMode = this.outputModes[0];
			if (initialMode === undefined) {
				throw new Error(
					"A markup viewer must define at least one output mode.",
				);
			}

			this.dataset.viewerMode = this.mode;
			this.dataset.layout = "output";
			this.innerHTML = this.createViewerMarkup(initialMode.value);
			this.renderedFirstElement = this.firstElementChild;

			const startControls = this.querySelector<HTMLElement>(
				'[data-role="start-controls"]',
			);
			const sourceContainer = this.querySelector<HTMLElement>(
				'[data-role="source"]',
			);
			const outputContainer = this.querySelector<HTMLElement>(
				'[data-role="output"]',
			);
			const sourceButton = this.querySelector<HTMLElement>(
				'[data-role="toggle-source"]',
			);
			const outputButton = this.querySelector<HTMLElement>(
				'[data-role="toggle-output"]',
			);
			const outputActions = this.querySelector<HTMLElement>(
				'[data-role="output-actions"]',
			);
			const modeButtons = Array.from(
				this.querySelectorAll<HTMLElement>('[data-role="output-mode"]'),
			);
			const editorToolbarButton = this.querySelector<HTMLElement>(
				'[data-role="toggle-editor-toolbar"]',
			);
			const editorActions = this.querySelector<HTMLElement>(
				'[data-role="editor-actions"]',
			);
			const runButton = this.querySelector<HTMLElement>('[data-role="run"]');
			const resetButton = this.querySelector<HTMLElement>(
				'[data-role="reset"]',
			);
			if (
				startControls === null ||
				sourceContainer === null ||
				outputContainer === null ||
				runButton === null ||
				resetButton === null ||
				sourceButton === null ||
				outputButton === null
			)
				return;

			let currentMode = initialMode.value;

			let editor: TpCodeEditor | null = null;
			this.readResponseSource = () => currentExample.source;
			this.renderResponse = async () => {
				const container = document.createElement("div");
				await this.renderOutput(
					await this.resolveIncludes(
						editor?.getValue() ?? currentExample.source,
					),
					initialMode.value,
					container,
					currentExample.context,
				);
				return container.querySelector("iframe")?.srcdoc ?? container.innerHTML;
			};

			const syncSourceEditor = async (): Promise<void> => {
				if (this.dataset.layout === "output") {
					editor?.remove();
					return;
				}
				await import("../code-editor/code-editor.js");
				if (
					token !== this.renderToken ||
					!this.isConnected ||
					this.dataset.layout === "output"
				)
					return;
				if (!editor) {
					editor = document.createElement("tp-code-editor") as TpCodeEditor;
					editor.language = this.sourceLanguage;
					editor.lineNumbers = false;
					editor.wordWrap = true;
					editor.readonly = false;
					editor.setValue(currentExample.source);
					this.responseEditor = editor;
				}
				if (editor.parentElement !== sourceContainer)
					sourceContainer.replaceChildren(editor);
				resyncEditorHeight(editor);
				syncEditorToolbarControl();
			};
			const updateLayout = (): void => {
				const showSource =
					this.mode === "simple" ||
					sourceButton?.getAttribute("aria-pressed") === "true";
				const showOutput =
					this.mode === "simple" ||
					outputButton?.getAttribute("aria-pressed") !== "false";
				this.dataset.layout =
					showSource && showOutput ? "both" : showSource ? "source" : "output";
				editorActions?.toggleAttribute("hidden", !showSource);
				outputActions?.toggleAttribute("hidden", !showOutput);
				void syncSourceEditor();
				queueMicrotask(syncEditorToolbarControl);
			};
			const updateOutput = async (): Promise<void> => {
				this.disconnectIframeResizeObserver();
				const mode = this.mode !== "default" ? initialMode.value : currentMode;
				await this.renderOutput(
					await this.resolveIncludes(currentExample.source),
					mode,
					outputContainer,
					currentExample.context,
				);
				this.activateOutputScripts(outputContainer);
				this.initializeOutputIframe(outputContainer);
				syncEditorToolbarControl();
			};
			const visibleEditors = (): TpCodeEditor[] =>
				Array.from(
					this.querySelectorAll<TpCodeEditor>("tp-code-editor"),
				).filter((candidate) =>
					candidate === editor
						? this.dataset.layout !== "output"
						: this.dataset.layout !== "source",
				);
			const syncEditorToolbarControl = (): void => {
				const editors = visibleEditors();
				editorToolbarButton?.toggleAttribute("hidden", editors.length === 0);
				editorToolbarButton?.setAttribute(
					"aria-pressed",
					String(editors.some((candidate) => candidate.toolbar)),
				);
			};
			const update = async (): Promise<void> => {
				updateLayout();
				await updateOutput();
			};

			if (examples.length > 1) {
				const exampleSelect = document.createElement("select");
				exampleSelect.setAttribute("aria-label", "Example");
				for (const example of examples) {
					const option = document.createElement("option");
					option.value = example.label;
					option.textContent = example.label;
					exampleSelect.append(option);
				}
				exampleSelect.value = currentExample.label;
				const label = document.createElement("label");
				label.append(exampleSelect);
				startControls.append(label);
				exampleSelect.addEventListener("change", () => {
					const selected = examples.find(
						(example) => example.label === exampleSelect.value,
					);
					if (selected === undefined) return;
					shareViewerExample(this, exampleSelect);
					currentExample = { ...selected };
					editor?.setValue(currentExample.source);
					void update();
				});
			}

			this.selectOutputModeAction = async (value) => {
				currentMode = this.readMode(value, initialMode.value);
				for (const candidate of modeButtons)
					candidate.setAttribute(
						"aria-pressed",
						String(candidate.dataset.mode === currentMode),
					);
				await updateOutput();
			};
			for (const button of modeButtons)
				button.addEventListener("click", () => {
					void this.selectOutputMode(button.dataset.mode ?? initialMode.value);
				});

			const togglePane = (
				button: HTMLElement,
				otherButton: HTMLElement,
			): void => {
				const pressed = button.getAttribute("aria-pressed") === "true";
				if (pressed && otherButton.getAttribute("aria-pressed") !== "true")
					return;
				button.setAttribute("aria-pressed", String(!pressed));
				updateLayout();
			};
			if (sourceButton !== null && outputButton !== null) {
				this.toggleCodeAction = () => togglePane(sourceButton, outputButton);
				sourceButton.addEventListener("click", () => {
					void this.toggleCode();
				});
				this.toggleOutputAction = () => togglePane(outputButton, sourceButton);
				outputButton.addEventListener("click", () => {
					void this.toggleOutput();
				});
			}
			this.toggleEditorToolbarAction = () => {
				const editors = visibleEditors();
				const next = !editors.some((candidate) => candidate.toolbar);
				for (const candidate of editors) {
					candidate.toolbar = next;
				}
				syncEditorToolbarControl();
			};
			editorToolbarButton?.addEventListener("click", () => {
				void this.toggleEditorToolbar();
			});
			this.updateResponse = async (source) => {
				currentExample.source = source;
				if (editor?.getValue() !== source) editor?.setValue(source);
				await updateOutput();
			};
			this.runAction = async () => {
				if (
					!this.dispatchEvent(
						new CustomEvent("tp-markup-viewer-run", {
							bubbles: true,
							cancelable: true,
						}),
					)
				)
					return;
				currentExample.source = editor?.getValue() ?? currentExample.source;
				await updateOutput();
			};
			runButton.addEventListener("click", () => {
				void this.run();
			});
			this.resetResponse = () => {
				currentExample.source =
					initialSourceByLabel.get(currentExample.label) ?? "";
				editor?.setValue(currentExample.source);
				void update();
			};
			resetButton.addEventListener("click", () => this.reset());

			await update();
			if (token === this.renderToken) {
				this.setAttribute("data-tp-viewer-ready", "");
				this.dispatchEvent(new CustomEvent("tp-markup-viewer-src-load"));
			}
		} catch (error) {
			if (token !== this.renderToken) return;
			const message = error instanceof Error ? error.message : String(error);
			this.innerHTML = `<pre class="tp-markup-viewer-error"><code>${escapeHtml(message)}</code></pre>`;
		}
	}

	/**
	 * Recreates rendered scripts so the browser executes them when explicitly
	 * allowed. Scripts produced through `innerHTML` are otherwise inert.
	 */
	private activateOutputScripts(container: HTMLElement): void {
		if (!this.hasAttribute("allow-script")) return;

		for (const source of Array.from(container.querySelectorAll("script"))) {
			const script = document.createElement("script");
			for (const attribute of Array.from(source.attributes)) {
				script.setAttribute(attribute.name, attribute.value);
			}
			script.textContent = source.textContent;
			source.replaceWith(script);
		}
	}

	private initializeOutputIframe(container: HTMLElement): void {
		const iframe = container.querySelector(":scope > iframe");
		if (!(iframe instanceof HTMLIFrameElement)) return;

		const deferredDocument = iframe.srcdoc;
		let waitingForVisibility = false;
		const hiddenAncestor = iframe.closest<HTMLElement>("[hidden]");

		const initialize = (): void => {
			if (waitingForVisibility || !iframe.isConnected) return;
			const documentNode = iframe.contentDocument;
			if (documentNode !== null) {
				this.ensureBaseStyles(documentNode);
				if (
					typeof documentNode.addEventListener === "function" &&
					!fullscreenObservedDocuments.has(documentNode)
				) {
					fullscreenObservedDocuments.add(documentNode);
					documentNode.addEventListener("fullscreenchange", () => {
						if (documentNode.fullscreenElement !== null) return;
						iframe.style.removeProperty("height");
						requestAnimationFrame(() => {
							requestAnimationFrame(() => {
								if (iframe.isConnected) syncIframeHeight(iframe);
							});
						});
					});
				}
			}
			this.observeIframeDocument(iframe);
			// A srcdoc preview can finish loading while its parent is laying out
			// other cells. Batch its initial height with the first resize.
			if (deferredDocument === "") syncIframeHeight(iframe);
			this.scheduleIframeHeightSync(iframe);
			this.iframeOverlayBridge?.disconnect();
			this.iframeOverlayBridge = new IframeOverlayBridge(iframe);
			this.iframeOverlayBridge.connect();
		};
		iframe.addEventListener("load", initialize);

		if (
			!this.hasAttribute("data-tp-render-eager") &&
			deferredDocument !== "" &&
			iframe.getClientRects().length === 0 &&
			(hiddenAncestor !== null || typeof IntersectionObserver !== "undefined")
		) {
			waitingForVisibility = true;
			iframe.removeAttribute("srcdoc");
			const show = (): void => {
				this.iframeVisibilityObserver?.disconnect();
				this.iframeVisibilityObserver = null;
				waitingForVisibility = false;
				iframe.srcdoc = deferredDocument;
			};
			if (hiddenAncestor !== null) {
				this.iframeVisibilityObserver = new MutationObserver(() => {
					if (!hiddenAncestor.hidden) show();
				});
				this.iframeVisibilityObserver.observe(hiddenAncestor, {
					attributeFilter: ["hidden"],
					attributes: true,
				});
			} else {
				this.iframeVisibilityObserver = new IntersectionObserver((entries) => {
					if (entries.some((entry) => entry.isIntersecting)) show();
				});
				this.iframeVisibilityObserver.observe(iframe);
			}
			return;
		}

		// A new srcdoc iframe initially exposes an about:blank placeholder.
		// Observe the rendered document after load, not that transient body.
		if (
			deferredDocument === "" ||
			iframe.contentDocument?.URL === "about:srcdoc"
		)
			initialize();
	}

	private observeIframeDocument(iframe: HTMLIFrameElement): void {
		this.disconnectIframeResizeObserver();
		const documentNode = iframe.contentDocument;
		const ElementConstructor = documentNode?.defaultView?.Element;
		if (
			documentNode === null ||
			documentNode.body === null ||
			documentNode.documentElement === null ||
			ElementConstructor === undefined
		)
			return;

		this.disconnectIframeColor = syncIframeColor(this, documentNode);
		this.disconnectIframeLinks = connectIframeLinks(this, documentNode);
		documentNode.documentElement.setAttribute("data-tp-auto-height", "");
		const revision = this.iframeObservationRevision;
		const waitingTags = new Set<string>();
		const synchronizePreviewElements = (root: ParentNode): void => {
			const registry = documentNode.defaultView?.customElements;
			if (registry === undefined) return;
			const elements = Array.from(
				root.querySelectorAll(":not(:defined), pre, pre > code"),
			);
			if (root instanceof ElementConstructor) elements.push(root);
			for (const element of elements) {
				const tagName = element.localName;
				// Fonts and notebook sizing can move overflow between pre and code.
				// Give each block one keyboard stop before its final layout is known.
				if (
					(tagName === "pre" || tagName === "code") &&
					element.matches("pre:not(:has(> code)), pre > code") &&
					!element.hasAttribute("tabindex") &&
					!element.parentElement?.matches("pre[tabindex]")
				)
					element.setAttribute("tabindex", "0");
				if (
					!tagName.includes("-") ||
					registry.get(tagName) ||
					waitingTags.has(tagName)
				)
					continue;
				waitingTags.add(tagName);
				void registry.whenDefined(tagName).then(() => {
					if (revision === this.iframeObservationRevision)
						this.scheduleIframeHeightSync(iframe);
				});
			}
		};

		synchronizePreviewElements(documentNode);
		this.iframeMutationObserver = new MutationObserver((mutations) => {
			for (const mutation of mutations) {
				for (const node of Array.from(mutation.addedNodes)) {
					if (node instanceof ElementConstructor) {
						synchronizePreviewElements(node);
						if (node.matches("tp-post-it"))
							this.iframeResizeObserver?.observe(node);
						for (const note of node.querySelectorAll("tp-post-it"))
							this.iframeResizeObserver?.observe(note);
					}
				}
			}
			this.scheduleIframeHeightSync(iframe);
		});
		this.iframeMutationObserver.observe(documentNode.body, {
			attributes: true,
			characterData: true,
			childList: true,
			subtree: true,
		});

		// Deliver notifications in the preview's layout cycle. Only the parent
		// animation frame may write the iframe height.
		const PreviewResizeObserver = documentNode.defaultView?.ResizeObserver;
		if (PreviewResizeObserver) {
			this.iframeResizeObserver = new PreviewResizeObserver(() => {
				if (revision === this.iframeObservationRevision)
					this.scheduleIframeHeightSync(iframe);
			});
			this.iframeResizeObserver.observe(documentNode.body);
			for (const note of documentNode.querySelectorAll("tp-post-it"))
				this.iframeResizeObserver.observe(note);
		}
	}

	private scheduleIframeHeightSync(iframe: HTMLIFrameElement): void {
		if (this.iframeSyncFrame !== null) return;
		const observedDocument = iframe.contentDocument;
		this.iframeSyncFrame = requestAnimationFrame(() => {
			this.iframeSyncFrame = null;
			if (iframe.isConnected && iframe.contentDocument === observedDocument)
				syncIframeHeight(iframe);
		});
	}

	private disconnectIframeResizeObserver(): void {
		this.disconnectIframeLinks?.();
		this.disconnectIframeLinks = null;
		this.disconnectIframeColor?.();
		this.disconnectIframeColor = null;
		this.iframeObservationRevision += 1;
		if (this.iframeSyncFrame !== null)
			cancelAnimationFrame(this.iframeSyncFrame);
		this.iframeSyncFrame = null;
		this.iframeMutationObserver?.disconnect();
		this.iframeMutationObserver = null;
		this.iframeResizeObserver?.disconnect();
		this.iframeResizeObserver = null;
		this.iframeVisibilityObserver?.disconnect();
		this.iframeVisibilityObserver = null;
		this.iframeOverlayBridge?.disconnect();
		this.iframeOverlayBridge = null;
	}

	private createViewerMarkup(initialMode: TMode): string {
		const prefix = escapeHtml(this.viewerClassName);
		const fullscreen = createViewerFullscreen(this).outerHTML;
		// A demo or subclass tag still uses its canonical viewer's component icon.
		const iconName = escapeHtml(this.viewerClassName.replace(/^tp-/, ""));
		if (this.mode !== "default") {
			return `
        <tp-toolbar class="tp-markup-viewer-lite-toolbar ${prefix}-toolbar tp-toolbar-embedded" role="toolbar" aria-label="Viewer controls">
          <span class="tp-markup-viewer-toolbar-start">
            <tp-icon class="tp-markup-viewer-language" library="components" name="${iconName}" size="var(--${this.localName}-language-icon-size, 1.5em)" role="img" aria-label="${escapeHtml(languageLabel(this.sourceLanguage))}" title="${escapeHtml(languageLabel(this.sourceLanguage))}"></tp-icon>
            <tp-icon-button data-role="toggle-source" name="code" label="Show code" title="Show code" size="s" aria-pressed="${this.hasAttribute("show-code")}"></tp-icon-button>
            <tp-icon-button data-role="toggle-output" name="eye-outline" label="Show output" title="Show output" size="s" aria-pressed="true"></tp-icon-button>
          </span>
          <span class="tp-markup-viewer-start-controls ${prefix}-start-controls" data-role="start-controls"></span>
          <span class="tp-markup-viewer-toolbar-end">
            <span class="tp-markup-viewer-editor-actions" data-role="editor-actions" hidden>
              <tp-icon-button data-role="toggle-editor-toolbar" name="keyboard-f1" label="Toggle editor toolbar" title="Toggle editor toolbar (F1)" size="s"></tp-icon-button>
              <tp-icon-button data-role="reset" name="refresh" label="Reset" title="Reset" size="s"></tp-icon-button>
              <tp-icon-button data-role="run" name="play" label="Run" title="Run" size="s"></tp-icon-button>
            </span>
            ${fullscreen}
          </span>
        </tp-toolbar>
        <tp-switcher class="tp-markup-viewer-layout ${prefix}-layout" gap="var(--${this.localName}-panel-gap, 0)" threshold="var(--${this.localName}-panel-threshold, 60rem)">
          <div class="tp-markup-viewer-start ${prefix}-start ${prefix}-panel ${prefix}-panel-code">
            <div class="tp-markup-viewer-source ${prefix}-source ${prefix}-source-output" data-role="source"></div>
          </div>
          <div class="tp-markup-viewer-end ${prefix}-end ${prefix}-panel ${prefix}-panel-preview">
            <div class="tp-markup-viewer-output ${prefix}-output" data-role="output"></div>
          </div>
        </tp-switcher>
      `;
		}
		const structuralMode = this.outputModes.find(
			(mode) => mode.value !== initialMode && mode.value !== "html",
		);
		const htmlCodeMode = this.outputModes.find((mode) => mode.value === "html");

		return `
      <tp-toolbar class="tp-markup-viewer-toolbar ${prefix}-toolbar tp-toolbar-embedded" role="toolbar" aria-label="Viewer controls">
        <span class="tp-markup-viewer-toolbar-start">
          <tp-icon class="tp-markup-viewer-language" library="components" name="${iconName}" size="var(--${this.localName}-language-icon-size, 1.5em)" role="img" aria-label="${escapeHtml(languageLabel(this.sourceLanguage))}" title="${escapeHtml(languageLabel(this.sourceLanguage))}"></tp-icon>
          <tp-icon-button data-role="toggle-source" name="code" label="Show code" title="Show code" size="s" aria-pressed="${this.hasAttribute("show-code")}"></tp-icon-button>
          <tp-icon-button data-role="toggle-output" name="eye-outline" label="Show output" title="Show output" size="s" aria-pressed="true"></tp-icon-button>
        </span>
        <span class="tp-markup-viewer-start-controls ${prefix}-start-controls" data-role="start-controls"></span>
        <span class="tp-markup-viewer-toolbar-end">
          <span class="tp-markup-viewer-output-actions" data-role="output-actions">
            <tp-icon-button data-role="output-mode" data-mode="${escapeHtml(initialMode)}" name="language-html" library="tp" label="Rendered HTML" title="Rendered HTML" size="s" aria-pressed="true"></tp-icon-button>
            ${htmlCodeMode ? `<tp-icon-button data-role="output-mode" data-mode="${escapeHtml(htmlCodeMode.value)}" name="code" library="tp" label="Generated HTML" title="Generated HTML" size="s" aria-pressed="false"></tp-icon-button>` : ""}
            ${structuralMode ? `<tp-icon-button data-role="output-mode" data-mode="${escapeHtml(structuralMode?.value ?? initialMode)}" name="tree" library="components" label="${escapeHtml(structuralMode?.label ?? "AST")}" title="${escapeHtml(structuralMode?.label ?? "AST")}" size="s" aria-pressed="false"></tp-icon-button>` : ""}
            <tp-divider orientation="vertical"></tp-divider>
          </span>
          <span class="tp-markup-viewer-editor-actions" data-role="editor-actions">
            <tp-icon-button data-role="toggle-editor-toolbar" name="keyboard-f1" label="Toggle editor toolbar" title="Toggle editor toolbar (F1)" size="s"></tp-icon-button>
            <tp-icon-button data-role="reset" name="refresh" label="Reset" title="Reset" size="s"></tp-icon-button>
            <tp-icon-button data-role="run" name="play" label="Run" title="Run" size="s"></tp-icon-button>
          </span>
          ${fullscreen}
        </span>
      </tp-toolbar>
      <tp-switcher class="tp-markup-viewer-layout ${prefix}-layout" gap="var(--${this.localName}-panel-gap, 0)" threshold="var(--${this.localName}-panel-threshold, 60rem)">
        <div class="tp-markup-viewer-start ${prefix}-start ${prefix}-panel ${prefix}-panel-code">
          <div class="tp-markup-viewer-source ${prefix}-source ${prefix}-source-output" data-role="source"></div>
        </div>
        <div class="tp-markup-viewer-end ${prefix}-end ${prefix}-panel ${prefix}-panel-preview">
          <div class="tp-markup-viewer-output ${prefix}-output" data-role="output"></div>
        </div>
      </tp-switcher>
    `;
	}

	private readMode(value: string, fallback: TMode): TMode {
		return (
			this.outputModes.find((mode) => mode.value === value)?.value ?? fallback
		);
	}

	private renderedFirstElement: Element | null = null;
	private initialInlineExampleSource?: MarkupViewerExample<TContext>;

	protected async loadExamples(): Promise<MarkupViewerExample<TContext>[]> {
		this.initialInlineExampleSource ??= await this.readInlineSource();
		const paths = this.src
			.split(",")
			.map((value) => value.trim())
			.filter(Boolean);
		if (paths.length === 0) {
			return this.extractExamples({ ...this.initialInlineExampleSource });
		}

		const examples: MarkupViewerExample<TContext>[] = [];
		for (const path of paths) {
			const url = resolveComponentSourceUrl(this, path);
			const response = await fetchSourceFile(url.href, { cache: "no-store" });
			if (!response.ok) {
				throw new Error(
					`Unable to load example: ${url.pathname} (${String(response.status)})`,
				);
			}
			const externalExample = {
				label: basename(path),
				source: await response.text(),
				context: await this.createExternalContext(url),
			};
			examples.push(...this.extractExamples(externalExample));
		}
		return examples;
	}

	/** Shows or hides the source while retaining a visible panel. */
	async toggleCode(): Promise<void> {
		await this.toggleCodeAction();
	}

	/** Shows or hides the output while retaining a visible panel. */
	async toggleOutput(): Promise<void> {
		await this.toggleOutputAction();
	}

	/** Shows or hides toolbars on the currently visible editors. */
	async toggleEditorToolbar(): Promise<void> {
		await this.toggleEditorToolbarAction();
	}

	/** Renders the edited source, unless the cancelable run event is handled by the parent. */
	async run(): Promise<void> {
		await this.runAction();
	}
}
