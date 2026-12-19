/**
 * @module components/markdown
 * @summary Markdown rendering component.
 */

import { pageNumbering } from "../../utilities/book-numbering.js";
import { componentScriptSelector } from "../../utilities/component-script.js";
import { DeferredVisibility } from "../../utilities/deferred-visibility.js";
import { resolveMarkdownIncludes } from "../../utilities/markdown-includes.js";
import { expandMarkupIncludes } from "../../utilities/markup-includes.js";
import { fetchSourceFile } from "../../utilities/source-file.js";
// tp-docgen:dependencies:start
/**
 * @tp-dependency tp-base
 * @summary Shared base class for tp-* components.
 */
/**
 * @credit tp-markdown https://www.npmjs.com/package/@tp/tp-markdown
 * @summary Markdown parsing and rendering.
 */
/**
 * @credit tp-utilities https://www.npmjs.com/package/@tp/tp-utilities
 * @summary Shared parsers, games and rendering utilities.
 */
// tp-docgen:dependencies:end

import type { TpMarkdownParser } from "@tp/tp-markdown/markdown/engine/markdown";
import { executeAllowedScripts } from "@tp/tp-markdown/markdown/engine/markdown-execute-allowed-scripts";
import {
	createTpMarkdownParser,
	renderProtectedMarkdown,
} from "../../utilities/markdown-source.js";

export {
	createTpMarkdownParser,
	parseMarkdownToTokens,
	renderMarkdownToHtml,
} from "../../utilities/markdown-source.js";

import { dedent } from "../../utilities/code.js";
import { prepareDocumentLayout } from "../../utilities/document-layout.js";
import { labelMathSvg } from "../../utilities/math-accessibility.js";
import {
	getComponentSourceBaseUrl,
	resolveComponentSourceUrl,
} from "../../utilities/source-url.js";
import { type TpComponentStyle, TpRenderable } from "../base/base.js";
import style from "./markdown.css?inline";

const STYLE_ID = "tp-markdown-styles";

type TpMarkdownParserInstance = InstanceType<typeof TpMarkdownParser>;
type TpMarkdownRuntimeOptions = Parameters<
	TpMarkdownParserInstance["renderRuntime"]
>[1];
type MarkdownRuntimeTask = () => Promise<void>;

let markdownRuntimeQueue = Promise.resolve();

function escapeHtml(value: string): string {
	return value
		.replaceAll("&", "&amp;")
		.replaceAll("<", "&lt;")
		.replaceAll(">", "&gt;")
		.replaceAll('"', "&quot;")
		.replaceAll("'", "&#39;");
}

export async function renderMarkdownInto(
	source: string,
	root: HTMLElement,
	path = "/index.md",
): Promise<void> {
	const parser = createTpMarkdownParser(path);
	const content = await prepareMarkdownContent(parser, source);
	root.replaceChildren(content);
	await runMarkdownRuntime(parser, root);
}

/** Prepares external Markdown fields, including math, without activating custom elements. */
export async function renderMarkdownFragment(
	source: string,
	path = "/index.md",
): Promise<DocumentFragment> {
	return prepareMarkdownContent(createTpMarkdownParser(path), source);
}

/** Completes formulas in inert content before custom elements copy their answers. */
async function prepareMarkdownContent(
	parser: TpMarkdownParserInstance,
	source: string,
): Promise<DocumentFragment> {
	const template = document.createElement("template");
	template.innerHTML = await renderProtectedMarkdown(parser, source);
	if (
		template.content.querySelector(
			"[data-mathjax-tex], [data-mathjax-asciimath]",
		)
	) {
		await parser.renderRuntime(template.content, { only: ["math"] });
		labelMathSvg(template.content);
	}
	await prepareDocumentLayout(template.content);
	// A preview can paint before its iframe load handler installs observers.
	for (const code of template.content.querySelectorAll(
		"pre:not([tabindex]) > code:not([tabindex])",
	)) {
		code.setAttribute("tabindex", "0");
	}
	return template.content;
}

export async function renderMarkdownRuntimeIn(
	root: ParentNode,
	path = "/index.md",
): Promise<void> {
	await runMarkdownRuntime(createTpMarkdownParser(path), root);
}

/**
 * The custom `<tp-markdown>` element renders Markdown documents.
 *
 * @summary Renders Markdown documents.
 * @tagname tp-markdown
 * @attr {string} src = "" - URL of a Markdown source file to fetch and render; relative paths resolve against the containing source document when available.
 *  @event tp-markdown-rendered Emitted after Markdown and its runtime extensions are rendered, or after a source/conversion error is displayed. This event alone does not indicate successful conversion.
 * @eventdetail tp-markdown-rendered void
 * @example
 * <tp-markdown>
 *   <script type="tp/markdown">
 * ## A short document
 *
 * This paragraph uses **Markdown**.
 *
 * - Write content
 * - Add components
 * - Publish the page
 *   </script>
 * </tp-markdown>
 */
export class TpMarkdown extends TpRenderable {
	protected static override readonly componentStyle: TpComponentStyle = {
		id: STYLE_ID,
		cssText: style,
	};

	public static get observedAttributes(): string[] {
		return ["src"];
	}

	private readonly outputElement = document.createElement("div");
	private renderToken = 0;
	private inlineSourceSnapshot = "";
	private safeSource: string | null = null;

	/** Renders generated Markdown with restricted formatting and source-backed formulas only. */
	public async setSafeMarkdown(source: string): Promise<void> {
		this.safeSource = source;
		if (this.isConnected) await this.render();
	}

	protected override connectedCallback(): void {
		super.connectedCallback();
		this.classList.add("tp-markdown");
		this.outputElement.className = "tp-markdown-output";
		this.inlineSourceSnapshot = this.readInlineSource();
		this.replaceChildren(this.outputElement);
		void this.render();
	}

	protected attributeChangedCallback(): void {
		if (!this.isConnected) return;
		void this.render();
	}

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

	private readonly pendingVisibility = new DeferredVisibility(this, () => {
		void this.render();
	});

	protected disconnectedCallback(): void {
		this.renderToken++;
		this.pendingVisibility.disconnect();
	}

	protected override async render(): Promise<void> {
		const token = ++this.renderToken;
		await Promise.resolve();
		if (token !== this.renderToken || !this.isConnected) return;
		if (
			this.hasAttribute("data-tp-defer-visibility") &&
			this.pendingVisibility.defer()
		)
			return;
		this.removeAttribute("data-tp-markdown-rendered");

		try {
			if (this.safeSource !== null) {
				const { safeMarkdownContent } = await import(
					"../../utilities/safe-markdown.js"
				);
				await import("../math/math.js");
				if (token !== this.renderToken) return;
				this.outputElement.replaceChildren(
					safeMarkdownContent(this.safeSource),
				);
				this.setAttribute("data-tp-markdown-rendered", "");
				this.dispatchEvent(
					new CustomEvent("tp-markdown-rendered", { bubbles: true }),
				);
				return;
			}
			const { source, currentUrl } = await this.getMarkdownSource();
			const includedSource = await expandMarkupIncludes(
				source,
				"markdown",
				currentUrl.href,
			);
			if (token !== this.renderToken || !this.isConnected) return;
			const resolvedSource = await this.resolveIncludes(
				includedSource,
				currentUrl,
				Number(this.getAttribute("data-tp-include-depth") ?? 0),
			);

			if (token !== this.renderToken) return;
			this.setAttribute("data-tp-markdown-source", currentUrl.pathname);
			const parser = createTpMarkdownParser(this.src.trim() || "/index.md");
			const content = await prepareMarkdownContent(parser, resolvedSource);
			if (token !== this.renderToken) return;
			// Resolve audio before insertion, while the fragment is still inert.
			for (const audio of content.querySelectorAll(
				"audio[src], audio source[src]",
			)) {
				const src = audio.getAttribute("src");
				if (src && URL.canParse(src, currentUrl))
					audio.setAttribute("src", new URL(src, currentUrl).href);
			}
			pageNumbering.get(this)?.(content);
			this.outputElement.replaceChildren(content);

			void this.renderMarkdownRuntime(parser)
				.then(() => {
					if (token !== this.renderToken) return;
					this.setAttribute("data-tp-markdown-rendered", "");
					this.dispatchEvent(
						new CustomEvent("tp-markdown-rendered", {
							bubbles: true,
						}),
					);
				})
				.catch((error: unknown) => {
					console.error("Unable to run markdown runtime extensions", error);
				});
		} catch (error) {
			if (token !== this.renderToken) return;
			const message = error instanceof Error ? error.message : String(error);
			this.outputElement.innerHTML = `<pre class="tp-markdown-error" role="alert"><code>${escapeHtml(message)}</code></pre>`;
			this.setAttribute("data-tp-markdown-rendered", "");
			this.dispatchEvent(
				new CustomEvent("tp-markdown-rendered", {
					bubbles: true,
				}),
			);
		}
	}

	private async getMarkdownSource(): Promise<{
		source: string;
		currentUrl: URL;
	}> {
		const rawSrc = this.src.trim();

		if (rawSrc !== "") {
			const currentUrl = this.resolveSourceUrl(rawSrc);
			const response = await fetchSourceFile(currentUrl.href, {
				cache: "no-store",
			});
			if (!response.ok) {
				throw new Error(
					`Unable to load Markdown file: ${currentUrl.pathname} (${String(response.status)})`,
				);
			}
			return {
				source: await response.text(),
				currentUrl,
			};
		}

		return {
			source: this.inlineSourceSnapshot,
			currentUrl: new URL(getComponentSourceBaseUrl(this)),
		};
	}

	private resolveSourceUrl(src: string): URL {
		return resolveComponentSourceUrl(this, src);
	}

	private readInlineSource(): string {
		const script = this.querySelector(
			componentScriptSelector(this, "tp/markdown"),
		);
		if (script instanceof HTMLScriptElement && script.textContent !== null) {
			return dedent(script.textContent);
		}

		const code = this.querySelector(":scope > pre > code");
		if (code instanceof HTMLElement && code.textContent !== null) {
			return dedent(code.textContent);
		}

		return this.innerHTML.trim();
	}

	private async renderMarkdownRuntime(
		parser: TpMarkdownParserInstance,
	): Promise<void> {
		await runMarkdownRuntime(parser, this.outputElement);
	}

	private resolveIncludes(
		markdown: string,
		currentUrl: URL,
		depth = 0,
	): Promise<string> {
		return resolveMarkdownIncludes(markdown, currentUrl, depth);
	}
}

if (!customElements.get("tp-markdown")) {
	customElements.define("tp-markdown", TpMarkdown);
}

async function runMarkdownRuntime(
	parser: TpMarkdownParserInstance,
	root: ParentNode,
	options?: TpMarkdownRuntimeOptions,
): Promise<void> {
	await enqueueMarkdownRuntime(async () => {
		await parser.renderRuntime(root, options);
		// Match parser.renderInto(): only explicitly trusted, connected containers
		// may activate scripts. Inert content preparation must never execute them.
		if (root instanceof HTMLElement && root.isConnected && !options?.only) {
			executeAllowedScripts(root);
		}
	});
}

async function enqueueMarkdownRuntime(
	task: MarkdownRuntimeTask,
): Promise<void> {
	const run = markdownRuntimeQueue.then(task);
	markdownRuntimeQueue = run.catch(() => {});
	await run;
}
