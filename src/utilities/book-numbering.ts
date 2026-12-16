/** @module utilities/markup/book-numbering
 * @summary Applies a reader's counters before a page's interactive content mounts.
 */
import {
	applyDocumentNumbering,
	type DocumentNumberingState,
	namedNumbering,
	readNumbering,
} from "@tp/tp-utilities";
import { collapseSections } from "./collapsible-sections.js";
import { prepareExerciseTitles } from "./exercise-source.js";
import { type GlobalListHost, globalListDocument } from "./global-listof.js";

/** Pre-mount numbering callbacks for the native markup renderers. */
export const pageNumbering = new WeakMap<Element, (root: ParentNode) => void>();

/** Numbers an inert HTML fragment when its renderer belongs to a numbered book. */
export function numberPageHtml(viewer: Element, html: string): string {
	const apply = pageNumbering.get(viewer);
	if (
		!apply ||
		(apply === collapseSections && !html.includes("data-tp-collapsible"))
	)
		return html;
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

	private rules() {
		const setting = this.host.getAttribute("numbering");
		if (setting === null) return;
		return namedNumbering(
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
	}

	/** Reuse the numbered page snapshots without delaying the first visible page. */
	public async numberSidebar(sidebar: HTMLElement): Promise<void> {
		for (const marker of sidebar.querySelectorAll("[data-tp-sidebar-number]"))
			marker.remove();
		try {
			if (!this.rules()?.section?.enabled) return;
		} catch {
			// The page renderer reports invalid numbering settings.
			return;
		}
		const run = this.ends;
		const links = new Map<
			string,
			{ link: HTMLAnchorElement; fragment: string }[]
		>();
		for (const link of sidebar.querySelectorAll<HTMLAnchorElement>(
			'a[href^="#/"]',
		)) {
			const [route, anchor = ""] =
				link.getAttribute("href")?.slice(1).split("#", 2) ?? [];
			if (!route) continue;
			try {
				const group = links.get(route) ?? [];
				group.push({ link, fragment: decodeURIComponent(anchor) });
				links.set(route, group);
			} catch {
				// A malformed escape in one link should not affect the rest.
			}
		}
		for (const { href } of this.host.getGlobalListPages()) {
			const group = links.get(this.host.globalListHref(href).slice(1));
			if (!group) continue;
			// Later page numbers depend on the complete sequence of preceding pages.
			const page = await globalListDocument(this.host, href).catch(() => null);
			if (!page || run !== this.ends) return;
			for (const { link, fragment } of group) {
				const heading = fragment
					? page.getElementById(fragment)
					: page.querySelector("h1");
				const number = heading
					?.querySelector(":scope > [data-section-number]")
					?.textContent?.trim();
				if (!number) continue;
				const marker = sidebar.ownerDocument.createElement("span");
				marker.dataset.tpSidebarNumber = "";
				marker.textContent = `${number} `;
				link.prepend(marker);
			}
		}
	}

	/** Gets an independent starting point so revisiting a page never advances its numbers. */
	public async forPage(
		href: string,
	): Promise<((root: ParentNode) => void) | undefined> {
		const rules = this.rules();
		if (!rules) return;
		const pages = this.host.getGlobalListPages();
		const index = pages.findIndex((page) => page.href === href);
		if (index < 0) return;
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
			if (html && apply) {
				await prepareExerciseTitles(
					viewer,
					new URL(href, this.host.ownerDocument.baseURI).href,
					true,
				);
			}
			const prepare =
				apply || this.host.hasAttribute("data-tp-collapsible")
					? (root: ParentNode) => {
							apply?.(root);
							collapseSections(root, this.host);
						}
					: collapseSections;
			if (html) prepare(viewer);
			else pageNumbering.set(viewer, prepare);
		} catch (error) {
			const message = document.createElement("p");
			message.setAttribute("role", "alert");
			message.textContent = `Unable to number this page: ${error instanceof Error ? error.message : String(error)}`;
			return message;
		}
		return viewer;
	}
}
