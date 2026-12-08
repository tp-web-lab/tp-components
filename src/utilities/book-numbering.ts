/** @module utilities/markup/book-numbering
 * @summary Applies a reader's counters before a page's interactive content mounts.
 */
import {
	applyDocumentNumbering,
	type DocumentNumberingState,
	namedNumbering,
	readNumbering,
} from "@tp/tp-utilities";
import { type GlobalListHost, globalListDocument } from "./global-listof.js";

/** Pre-mount numbering callbacks for the native markup renderers. */
export const pageNumbering = new WeakMap<Element, (root: ParentNode) => void>();

/** Numbers an inert HTML fragment when its renderer belongs to a numbered book. */
export function numberPageHtml(viewer: Element, html: string): string {
	const apply = pageNumbering.get(viewer);
	if (!apply) return html;
	const template = document.createElement("template");
	template.innerHTML = html;
	apply(template.content);
	return template.innerHTML;
}

/** Tracks publication counters in the sidebar order of one reader. */
export class BookNumbering {
	private ends = new Map<string, DocumentNumberingState>();
	constructor(private readonly host: GlobalListHost) {}

	/** Starts a new indexing pass when page order or rules change. */
	public reset(): void {
		this.ends = new Map();
	}

	/** Gets an independent starting point so revisiting a page never advances its numbers. */
	public async forPage(
		href: string,
	): Promise<((root: ParentNode) => void) | undefined> {
		const setting = this.host.getAttribute("numbering");
		if (setting === null) return;
		const pages = this.host.getGlobalListPages();
		const index = pages.findIndex((page) => page.href === href);
		if (index < 0) return;
		const rules = namedNumbering(
			setting.trim()
				? JSON.parse(setting)
				: {
						section: {},
						figure: {},
						table: {},
						code: {},
						equation: {},
						exercise: {},
						example: {},
					},
		);
		const ends = this.ends;
		const previous = pages[index - 1];
		if (previous && !ends.has(previous.href))
			await globalListDocument(this.host, previous.href);
		const start = previous ? ends.get(previous.href) : undefined;
		return (root) => {
			const state = { ...start };
			const config = { ...rules };
			for (const [kind, local] of Object.entries(readNumbering(root) ?? {}))
				config[kind] = { ...rules[kind], ...local };
			applyDocumentNumbering(root, config, state);
			ends.set(href, state);
		};
	}

	/** Attaches numbering before the visible document is upgraded. */
	public async prepare(
		viewer: HTMLElement,
		href: string,
		html = false,
	): Promise<HTMLElement> {
		try {
			const apply = await this.forPage(href);
			if (apply) {
				if (html) apply(viewer);
				else pageNumbering.set(viewer, apply);
			}
		} catch (error) {
			const message = document.createElement("p");
			message.setAttribute("role", "alert");
			message.textContent = `Unable to number this page: ${error instanceof Error ? error.message : String(error)}`;
			return message;
		}
		return viewer;
	}
}
