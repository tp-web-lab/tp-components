/**
 * @module components/markup-multi-pages/document-search
 */

import "../textfield/textfield.js";
/** Search only the sidebar and the generated heading index. Pages load on selection. */
type Page = { title: string; href: string; level?: number };
type Heading = { title: string; fragment: string; pageTitle?: boolean };
type Index = Record<string, Heading[]>;
let sequence = 0;

const normalize = (text: string) =>
	text.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();

/** Locate an indexed heading in formats whose headings have no stable HTML id. */
export function indexedHeading(
	root: HTMLElement | null,
	fragment: string,
): HTMLElement | undefined {
	const match = /^tp-search-(\d+):(.+)$/.exec(fragment);
	if (!root || !match) return;
	return Array.from(
		root.querySelectorAll<HTMLElement>("h1,h2,h3,h4,h5,h6"),
	).filter(
		(heading) =>
			normalize(heading.textContent?.trim() ?? "") ===
			normalize(match[2] ?? ""),
	)[Number(match[1])];
}

/** Show just enough ancestry to distinguish identically named sidebar links. */
function contextualPages(pages: Page[]) {
	const stack: Page[] = [];
	const groups = new Map<string, string[][]>();
	const paths = pages.map((page) => {
		while (stack.length && (stack.at(-1)?.level ?? 1) >= (page.level ?? 1))
			stack.pop();
		stack.push(page);
		const path = stack.map((item) => item.title);
		const group = groups.get(page.title) ?? [];
		group.push(path);
		groups.set(page.title, group);
		return path;
	});
	const depths = new Map<string, number>();
	for (const [title, peers] of groups) {
		let depth = 1;
		const maxDepth = Math.max(...peers.map((path) => path.length));
		while (
			depth < maxDepth &&
			new Set(peers.map((path) => path.slice(-depth).join(" › "))).size <
				peers.length
		)
			depth++;
		depths.set(title, depth);
	}
	return pages.map((page, i) => ({
		...page,
		label:
			paths[i]?.slice(-(depths.get(page.title) ?? 1)).join(" › ") ?? page.title,
	}));
}

/** Manages the toolbar search field, indexed matches and keyboard navigation. */
export class DocumentSearch {
	private readonly field = document.createElement("tp-textfield");
	private readonly input: HTMLInputElement;
	private history: string[] = [];
	private cursor = 0;
	private draft = "";
	private previousValue = "";
	private historyKey = "";
	private readonly results = document.createElement("ul");
	private readonly trigger = document.createElement("tp-icon-button");
	private selected = -1;
	private indexUrl = "";
	private index: Index = {};
	private readonly abort = new AbortController();

	/** Connects the reader's toolbar search to the document index and navigation callback. */
	constructor(
		host: HTMLElement,
		control: HTMLElement,
		private base: () => string,
		private pages: () => Page[],
		private navigate: (href: string) => void,
	) {
		this.trigger.setAttribute("name", "search");
		this.trigger.setAttribute("label", "Search documentation");
		this.field.clearable = true;
		this.field.placeholder = "Search documentation";
		this.field.setAttribute("aria-label", "Search documentation");
		control.replaceChildren(this.trigger, this.field, this.results);
		const nativeInput = this.field.querySelector("input");
		if (!nativeInput) throw new Error("Missing documentation search field");
		this.input = nativeInput;
		this.input.setAttribute("role", "combobox");
		this.input.setAttribute("aria-autocomplete", "list");
		this.results.id = `tp-document-results-${++sequence}`;
		this.results.setAttribute("role", "listbox");
		this.input.setAttribute("aria-controls", this.results.id);

		this.close();
		this.trigger.onclick = () => this.toggle();
		this.field.oninput = () => {
			if (!this.field.value) this.remember(this.previousValue);
			this.previousValue = this.field.value;
			this.cursor = this.history.length;
			this.update();
		};
		this.input.onkeydown = (event) => {
			const items = this.results.querySelectorAll<HTMLAnchorElement>("a");
			if (event.key === "Escape") {
				event.preventDefault();
				this.close();
				this.trigger.querySelector("button")?.focus();
			} else if (
				!event.altKey &&
				["ArrowUp", "ArrowDown"].includes(event.key)
			) {
				event.preventDefault();
				if (this.cursor === this.history.length) this.draft = this.field.value;
				this.cursor = Math.max(
					0,
					Math.min(
						this.history.length,
						this.cursor + (event.key === "ArrowUp" ? -1 : 1),
					),
				);
				this.field.value = this.history[this.cursor] ?? this.draft;
				this.previousValue = this.field.value;
				this.update();
			} else if (
				event.altKey &&
				items.length &&
				["ArrowUp", "ArrowDown"].includes(event.key)
			) {
				event.preventDefault();
				const next =
					event.key === "ArrowDown"
						? this.selected + 1
						: this.selected <= 0
							? items.length - 1
							: this.selected - 1;
				this.selected = next % items.length;
				for (const [i, link] of Array.from(items).entries())
					link.setAttribute("aria-selected", String(i === this.selected));
				const selected = items.item(this.selected);
				this.input.setAttribute("aria-activedescendant", selected.id);
				selected.scrollIntoView?.({ block: "nearest" });
			} else if (event.key === "Enter" && items.length) {
				event.preventDefault();
				items.item(Math.max(0, this.selected)).click();
			}
		};
		control.addEventListener(
			"focusout",
			(event) => {
				if (
					!(event.relatedTarget instanceof Node) ||
					!control.contains(event.relatedTarget)
				)
					this.close();
			},
			{ signal: this.abort.signal },
		);
		host.ownerDocument.addEventListener(
			"keydown",
			(event) => {
				if (
					control.hidden ||
					event.defaultPrevented ||
					event.isComposing ||
					event.shiftKey ||
					event.altKey ||
					!(event.ctrlKey || event.metaKey) ||
					event.key.toLowerCase() !== "k"
				)
					return;
				const selector =
					".tp-markup-multi-pages-host, .tp-markdown-multi-pages-host";
				const owner =
					event.target instanceof Element
						? event.target.closest(selector)
						: null;
				if ((owner ?? host.ownerDocument.querySelector(selector)) !== host)
					return;
				event.preventDefault();
				this.open();
			},
			{ signal: this.abort.signal },
		);
		host.addEventListener(
			host.localName === "tp-markdown-multi-pages"
				? "tp-markdown-multi-pages-page-list-change"
				: "tp-markup-multi-pages-page-list-change",
			() => {
				if (!this.field.hidden) this.open();
			},
			{ signal: this.abort.signal },
		);
	}

	/** Detaches the search controls' event listeners. */
	dispose(): void {
		this.abort.abort();
	}
	/** Opens the document search field or closes it if already visible. */
	toggle(): void {
		if (this.field.hidden) this.open();
		else this.close();
	}
	private open(): void {
		const key = "tp-document-search:" + this.base();
		if (key !== this.historyKey) {
			this.historyKey = key;
			this.history = [];
			try {
				const saved: unknown = JSON.parse(sessionStorage.getItem(key) ?? "[]");
				if (Array.isArray(saved))
					this.history = saved.filter(
						(v): v is string => typeof v === "string",
					);
			} catch {
				/* Storage is optional in embedded documents. */
			}
			this.cursor = this.history.length;
		}
		this.field.hidden = false;
		this.field.focus();
		const url = this.base() + "search-index.json";
		if (url !== this.indexUrl) {
			this.indexUrl = url;
			this.index = {};
			void fetch(url, { signal: this.abort.signal })
				.then(async (response) => {
					if (!response.ok) return;
					const data = await response.json();
					if (url === this.indexUrl && data?.version === 1 && data.pages) {
						this.index = data.pages;
						this.update();
					}
				})
				.catch(() => {
					/* An unpublished index leaves sidebar title search available. */
				});
		}
		this.update();
	}
	private remember(value: string): void {
		const query = value.trim();
		if (!this.historyKey || !query) return;
		this.history = [
			...this.history.filter((entry) => entry !== query),
			query,
		].slice(-50);
		try {
			sessionStorage.setItem(this.historyKey, JSON.stringify(this.history));
		} catch {
			/* Keep in-memory history. */
		}
	}
	private close(): void {
		this.remember(this.field.value);
		this.cursor = this.history.length;
		this.previousValue = this.draft = "";
		this.field.hidden = this.results.hidden = true;
		this.field.value = "";
		this.input.setAttribute("aria-expanded", "false");
		this.input.removeAttribute("aria-activedescendant");
	}
	private update(): void {
		const words = normalize(this.field.value.trim())
			.split(/\s+/)
			.filter(Boolean);
		this.results.replaceChildren();
		this.selected = -1;
		this.input.removeAttribute("aria-activedescendant");
		this.results.hidden = this.field.hidden || !words.length;
		this.input.setAttribute("aria-expanded", String(!this.results.hidden));
		if (this.results.hidden) return;
		const hits: (Page & { score: number })[] = [];
		for (const page of contextualPages(this.pages())) {
			const path = page.href.slice(this.base().length);
			const sections = this.index[path] ?? [];
			const first = sections[0];
			const pageHeading =
				first &&
				(first.pageTitle === true ||
					(first.pageTitle === undefined &&
						normalize(first.title) === normalize(page.title)))
					? first
					: undefined;
			const context = normalize(
				[page.label, path, pageHeading?.title].join(" "),
			);
			const query = words.join(" ");
			const beforeSections = hits.length;
			for (const section of sections) {
				if (section === pageHeading) continue;
				const heading = normalize(section.title);
				// A page name can qualify a query ("sudoku keyboard"), but cannot
				// make every heading in that page a match on its own.
				if (
					!words.some((word) => heading.includes(word)) ||
					!words.every(
						(word) => heading.includes(word) || context.includes(word),
					)
				)
					continue;
				hits.push({
					title: `${page.label} › ${section.title}`,
					href: page.href + "#" + encodeURIComponent(section.fragment),
					score: heading === query ? 5 : heading.startsWith(query) ? 3 : 2,
				});
			}
			if (
				hits.length === beforeSections &&
				words.every((word) => context.includes(word))
			) {
				const titles = [page.title, pageHeading?.title ?? ""].map(normalize);
				hits.push({
					title: page.label,
					href: page.href,
					score: titles.includes(query)
						? 4
						: titles.some((title) => title.startsWith(query))
							? 3
							: 1,
				});
			}
		}
		const list = document.createDocumentFragment();
		for (const [i, hit] of hits.sort((a, b) => b.score - a.score).entries()) {
			const link = document.createElement("a");
			link.textContent = hit.title;
			link.href = "#/" + hit.href.slice(this.base().length);
			link.id = this.results.id + "-" + i;
			link.setAttribute("role", "option");
			link.onclick = (event) => {
				if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey)
					return;
				event.preventDefault();
				this.close();
				this.navigate(hit.href);
			};
			const li = document.createElement("li");
			li.setAttribute("role", "none");
			li.append(link);
			list.append(li);
		}
		if (!hits.length) {
			const li = document.createElement("li");
			li.textContent = "No results";
			list.append(li);
		}
		this.results.append(list);
		this.results.scrollTop = 0;
	}
}
