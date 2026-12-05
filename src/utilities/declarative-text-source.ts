/**
 * @module utilities/components/declarative-text-source
 * @summary Capture and loading of component text from attributes, files and inline content.
 */

import { fetchSourceFile } from "./source-file.js";
import {
	componentScriptTypes,
	selectComponentSource,
} from "./component-script.js";
import { dedent } from "./code.js";
import { resolveComponentSourceUrl } from "./source-url.js";

/** Controls which inline content a component can use as its source. */
export type TpDeclarativeTextSourceOptions = {
	/** Additional accepted script MIME types, each beginning with `tp/`. */
	scriptTypes: readonly string[];
	/** Whether to read author text when an accepted script is absent. */
	textContentFallback?: boolean;
	/** Generated UI subtrees that must never become author content. */
	ignoreSelector?: string;
};

/**
 * Reads and preserves textual component content declared either in an inline
 * script or through `src`. The observer handles custom elements upgraded while
 * the HTML parser is still adding their children.
 */
export class TpDeclarativeTextSource {
	private snapshot: string | null = null;
	private onInlineSource: (() => void) | null = null;
	private readonly observer = new MutationObserver(() => {
		if (!this.capture()) return;
		this.observer.disconnect();
		this.onInlineSource?.();
	});

	/** Associates a host with its inline source policy and validates the script types. */
	public constructor(
		private readonly host: HTMLElement,
		private readonly options: TpDeclarativeTextSourceOptions,
	) {
		if (options.scriptTypes.some((type) => !type.startsWith("tp/"))) {
			throw new TypeError(
				'Declarative component script types must begin with "tp/".',
			);
		}
	}

	/** Starts watching for an inline script that the HTML parser may add later. */
	public observe(onInlineSource: () => void): void {
		this.onInlineSource = onInlineSource;
		if (selectComponentSource(this.host).kind !== "inline") return;
		if (this.capture()) return;
		this.observer.observe(this.host, {
			childList: true,
			characterData: true,
			subtree: true,
		});
	}

	/** Captures author content before the host replaces its light DOM. */
	public capture(): boolean {
		if (this.snapshot !== null) return true;
		const acceptedTypes = new Set([
			...componentScriptTypes(this.host),
			...this.options.scriptTypes,
		]);
		const script = Array.from(this.host.querySelectorAll("script")).find(
			(candidate) =>
				acceptedTypes.has(candidate.type) &&
				(!this.options.ignoreSelector ||
					!candidate.closest(this.options.ignoreSelector)),
		);
		const inline =
			script?.textContent ??
			(this.options.textContentFallback === true ? this.authorText() : null);
		if (inline === null || inline.trim() === "") return false;
		this.snapshot = dedent(inline);
		return true;
	}

	/** Reads text while excluding explicitly marked generated controls and output. */
	private authorText(): string {
		const selector = this.options.ignoreSelector;
		if (!selector) return this.host.textContent ?? "";
		const walker = this.host.ownerDocument.createTreeWalker(
			this.host,
			NodeFilter.SHOW_TEXT,
		);
		let text = "";
		for (let node = walker.nextNode(); node; node = walker.nextNode()) {
			if (!node.parentElement?.closest(selector))
				text += node.textContent ?? "";
		}
		return text;
	}

	/** Returns the preserved inline source, if one has been captured. */
	public get inlineSource(): string | null {
		this.capture();
		return this.snapshot;
	}

	/** Reads the host using the common `src`, `value`, script, text precedence. */
	public async read(init?: RequestInit): Promise<string> {
		const selected = selectComponentSource(this.host);
		if (selected.kind === "inline") return this.inlineSource ?? "";
		if (selected.kind === "value") return selected.text;
		const rawSrc = selected.text;

		const sourceUrl = resolveComponentSourceUrl(this.host, rawSrc);
		const response = await fetchSourceFile(sourceUrl.href, init);
		if (!response.ok) {
			throw new Error(
				`Failed to fetch "${rawSrc}" (${String(response.status)})`,
			);
		}
		return await response.text();
	}

	/** Stops observing inline content and releases the change callback. */
	public disconnect(): void {
		this.observer.disconnect();
		this.onInlineSource = null;
	}
}
