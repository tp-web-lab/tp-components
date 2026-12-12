/**
 * @module components/exercise
 * @summary Groups questions around a shared context and optional countdown.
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
 * @tp-dependency tp-icon
 * @summary SVG icon component with inline, URL, and registry sources.
 */
/**
 * @tp-dependency tp-mask
 * @summary Replaces an anchored element with a message while active.
 */
/**
 * @tp-dependency tp-question
 * @summary Base description-list container for question components.
 */
/**
 * @tp-dependency tp-timer
 * @summary Countdown timer with stop control and optional ring.
 */
// tp-docgen:dependencies:end
import { renderMarkupSource } from "../../utilities/render-markup-source.js";
import { fetchSourceFile } from "../../utilities/source-file.js";
import { resolveComponentSourceUrl } from "../../utilities/source-url.js";
import { type TpComponentStyle, TpRenderable } from "../base/base.js";
import { QuestionTiming } from "../question/question-timing.js";
import "../icon/icon.js";
import "../question/question.js";
import style from "./exercise.css?inline";

/**
 * The custom `<tp-exercise>` element groups a shared context and an ordered list of questions, with an optional countdown for the whole activity.
 *
 * @summary Groups a shared context and an ordered list of questions, with an optional countdown for the whole activity.
 * @tagname tp-exercise
 * @cssprop --tp-details-radius Corner radius of the details panel.
 * @attr {string} src = "" - External HTML, Markdown, LaTeX, reStructuredText or AsciiDoc exercise definition.
 * @attr {boolean} open = false - Initially expand the exercise.
 * @attr {string} timing = "" - Optional nonzero time limit in strict hh:mm:ss format.
 *  @accessibility Uses native details and summary for disclosure, preserves the authored title content and ordered questions, and hides the decorative title icon from assistive technology.
 * @accessibility Timed exercises use labelled start controls and tp-mask to make unavailable question content inert; individual questions retain their own controls and feedback.
 * @accessibilityresponsibility Provide a descriptive title, clear instructions and accessible question content. Offer an untimed alternative or appropriate accommodation when imposing a countdown.
 * @example
 * <tp-exercise open="">
 *   <dl>
 *     <dt>Title</dt><dd>A day at the museum</dd>
 *     <dt>Context</dt><dd>The museum opens at 9 a.m. Admission costs 8 euros.</dd>
 *     <dt>Questions</dt><dd><ol class="questions">
 *       <li><tp-question open="input"><dl>
 *         <dt>Title</dt><dd>Opening time</dd>
 *         <dt>Prompt</dt><dd>When does the museum open?</dd>
 *         <dt>Form</dt><dd><tp-textfield label="Your answer"></tp-textfield></dd>
 *         <dt>Feedback</dt><dd>Compare your answer with the opening time in the context.</dd>
 *         <dt>Solution</dt><dd>At 9 a.m.</dd>
 *       </dl></tp-question></li>
 *       <li><tp-question open="input"><dl>
 *         <dt>Title</dt><dd>Admission</dd>
 *         <dt>Prompt</dt><dd>How much do two tickets cost?</dd>
 *         <dt>Form</dt><dd><tp-textfield label="Your answer"></tp-textfield></dd>
 *         <dt>Feedback</dt><dd>Multiply the price of one ticket by two.</dd>
 *         <dt>Solution</dt><dd>16 euros.</dd>
 *       </dl></tp-question></li>
 *     </ol></dd>
 *   </dl>
 * </tp-exercise>
 */
export class TpExercise extends TpRenderable {
	protected static override readonly componentStyle: TpComponentStyle = {
		id: "tp-exercise-styles",
		cssText: style,
	};

	private readonly exerciseTiming = new QuestionTiming(this, "exercise");
	private loadedUrl = "";
	private request: AbortController | null = null;
	private inlineDetails: HTMLDetailsElement | null = null;
	private externalOutput: HTMLElement | null = null;
	private sourceObserver: MutationObserver | null = null;

	public static override get observedAttributes(): string[] {
		return [
			...(TpRenderable.observedAttributes ?? []),
			"open",
			"timing",
			"src",
		];
	}
	/** URL of the external exercise definition. */
	public get src(): string {
		return this.getAttribute("src") ?? "";
	}
	public set src(value: string) {
		this.setAttribute("src", value);
	}
	public get open(): boolean {
		return this.hasAttribute("open");
	}
	public set open(value: boolean) {
		this.toggleAttribute("open", value);
	}
	public get timing(): string {
		return this.getAttribute("timing") ?? "";
	}
	public set timing(value: string) {
		this.setAttribute("timing", value);
	}

	protected override connectedCallback(): void {
		super.connectedCallback();
		if (
			this.externalOutput?.parentElement === this &&
			this.loadedUrl &&
			this.src.trim()
		) {
			try {
				if (
					resolveComponentSourceUrl(this, this.src.trim()).href ===
					this.loadedUrl
				) {
					this.exerciseTiming.configure();
					return;
				}
			} catch {
				/* Report invalid URLs through the regular loader. */
			}
		}
		this.render();
	}

	protected override render(): void {
		this.sourceObserver?.disconnect();
		this.sourceObserver = null;
		this.request?.abort();
		this.request = null;
		this.removeAttribute("aria-busy");
		if (this.externalOutput) {
			this.exerciseTiming.dispose();
			this.externalOutput.remove();
			this.externalOutput = null;
			this.loadedUrl = "";
		}
		const src = this.src.trim();
		this.toggleAttribute("data-external-exercise", Boolean(src));
		if (src) {
			const details = this.querySelector<HTMLDetailsElement>(
				":scope > details[data-tp-exercise-details]",
			);
			if (details) {
				this.exerciseTiming.dispose();
				this.inlineDetails = details;
				details.remove();
			}
			const request = new AbortController();
			this.request = request;
			this.setAttribute("aria-busy", "true");
			void this.loadDefinition(src, request.signal);
			return;
		}
		if (this.inlineDetails) {
			this.inlineDetails.open = this.open;
			this.append(this.inlineDetails);
			this.inlineDetails = null;
		}
		if (!this.tryRenderLayout()) {
			this.sourceObserver = new MutationObserver(() => {
				if (this.tryRenderLayout()) {
					this.sourceObserver?.disconnect();
					this.sourceObserver = null;
				}
			});
			this.sourceObserver.observe(this, { childList: true });
		}
	}
	private async loadDefinition(
		src: string,
		signal: AbortSignal,
	): Promise<void> {
		try {
			const url = resolveComponentSourceUrl(this, src);
			const extension = url.pathname.split(".").pop()?.toLowerCase() ?? "";
			if (
				![
					"html",
					"htm",
					"md",
					"markdown",
					"tex",
					"latex",
					"rst",
					"rest",
					"adoc",
					"asciidoc",
				].includes(extension)
			)
				throw new Error(
					"Expected an HTML, Markdown, LaTeX, reStructuredText or AsciiDoc file.",
				);
			const response = await fetchSourceFile(url.href, { signal });
			if (!response.ok) throw new Error(`HTTP ${response.status}`);
			const source = await response.text();
			if (signal.aborted) return;
			const base = new URL(response.url || url.href);
			const html = await renderMarkupSource(source, base, extension);
			if (signal.aborted) return;
			const template = document.createElement("template");
			template.innerHTML = html;
			const list = template.content.querySelector("dl");
			if (!list)
				throw new Error("Exercise source must contain a definition list.");
			list.setAttribute("data-tp-source", base.href);
			for (const element of list.querySelectorAll(
				"img[src], video[src], audio[src], source[src], a[href], video[poster]",
			)) {
				for (const name of ["src", "href", "poster"]) {
					const value = element.getAttribute(name);
					if (value && !value.startsWith("#"))
						element.setAttribute(name, new URL(value, base).href);
				}
			}
			this.loadedUrl = url.href;
			this.externalOutput = this.createLayout(list);
			this.append(this.externalOutput);
			this.exerciseTiming.configure();
		} catch (error) {
			if (signal.aborted) return;
			const alert = document.createElement("p");
			alert.setAttribute("role", "alert");
			alert.textContent = `Unable to load exercise "${src}": ${error instanceof Error ? error.message : String(error)}`;
			this.externalOutput = alert;
			this.append(alert);
		} finally {
			if (!signal.aborted) this.removeAttribute("aria-busy");
		}
	}
	protected override attributeChangedCallback(
		name: string,
		oldValue: string | null,
		newValue: string | null,
	): void {
		super.attributeChangedCallback(name, oldValue, newValue);
		if (!this.isConnected || oldValue === newValue) return;
		if (name === "src") this.render();
		if (name === "open") {
			const details =
				this.querySelector<HTMLDetailsElement>(":scope > details");
			if (details) details.open = this.open;
		}
		if (name === "timing") this.exerciseTiming.configure();
	}
	public disconnectedCallback(): void {
		this.request?.abort();
		this.removeAttribute("aria-busy");
		this.sourceObserver?.disconnect();
		this.sourceObserver = null;
		this.exerciseTiming.dispose();
	}
	private tryRenderLayout(): boolean {
		if (!this.querySelector(":scope > details > [data-tp-exercise-layout]")) {
			const source = this.querySelector(":scope > dl");
			if (!source) return false;
			this.append(this.createLayout(source));
		}
		this.exerciseTiming.configure();
		return true;
	}
	private createLayout(source: Element): HTMLDetailsElement {
		const details = document.createElement("details");
		details.setAttribute("data-tp-exercise-details", "");
		details.open = this.open;
		const header = document.createElement("summary");
		header.setAttribute("data-tp-exercise-header", "");
		header.setAttribute("data-help-group", "Exercise timer");
		const icon = document.createElement("tp-icon");
		icon.setAttribute("library", "components");
		icon.setAttribute("name", "exercise");
		icon.setAttribute("aria-hidden", "true");
		const title = document.createElement("span");
		title.setAttribute("data-tp-exercise-title", "");
		const term = Array.from(source.children).find(
			(child) =>
				child.tagName === "DT" &&
				child.textContent?.trim().toLowerCase() === "title",
		);
		const description = term?.nextElementSibling;
		if (description?.tagName === "DD") {
			title.append(...description.childNodes);
			description.remove();
			term?.remove();
		}
		if (!title.textContent?.trim()) title.textContent = "Exercise";
		header.append(icon, title);
		const content = document.createElement("div");
		content.setAttribute("data-tp-exercise-layout", "");
		content.append(source);
		details.append(header, content);
		return details;
	}

	/** Starts the timed exercise when its Start action is available. */
	start(): void {
		this.exerciseTiming.start();
	}

	/** Reopens the exercise after its timer expires. */
	continueAfterTimeout(): void {
		this.exerciseTiming.continueAfterTimeout();
	}
}
if (!customElements.get("tp-exercise"))
	customElements.define("tp-exercise", TpExercise);
declare global {
	interface HTMLElementTagNameMap {
		"tp-exercise": TpExercise;
	}
}
