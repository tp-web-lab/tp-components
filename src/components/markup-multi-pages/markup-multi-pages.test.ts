/**
 * @module markup-multi-pages/test
 * @summary Tests du composant `<tp-markup-multi-pages>`.
 */

import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { TpCodeEditor } from "../code-editor/code-editor.js";
import { TpMarkupMultiPages } from "./markup-multi-pages.js";

// jsdom cannot resolve the switcher's mixed rem/% flex-basis when CodeMirror measures the drawer.
vi.mock("../switcher/switcher.css?inline", () => ({
	default: "tp-switcher > * { flex-basis: 100%; }",
}));

function createLocalStorageMock(): Storage {
	const data = new Map<string, string>();
	return {
		clear: () => {
			data.clear();
		},
		getItem: (key: string) => data.get(String(key)) ?? null,
		key: (index: number) => Array.from(data.keys())[index] ?? null,
		removeItem: (key: string) => {
			data.delete(String(key));
		},
		setItem: (key: string, value: string) => {
			data.set(String(key), String(value));
		},
		get length() {
			return data.size;
		},
	};
}

async function flush(): Promise<void> {
	await Promise.resolve();
	await new Promise<void>((resolve) => {
		window.setTimeout(resolve, 0);
	});
}

async function waitFor(
	predicate: () => boolean,
	timeoutMs = 500,
): Promise<void> {
	const startedAt = Date.now();
	while (!predicate()) {
		if (Date.now() - startedAt > timeoutMs) break;
		await flush();
	}
}

function mockDocsFetch(files: Record<string, string>): void {
	vi.stubGlobal(
		"fetch",
		vi.fn(async (input: RequestInfo | URL) => {
			const url = new URL(String(input), window.location.href);
			const source = files[url.pathname];

			return {
				ok: source !== undefined,
				status: source === undefined ? 404 : 200,
				headers: {
					get: () =>
						url.pathname.endsWith(".html") ? "text/html" : "text/plain",
				},
				text: async () => source ?? "",
			} as unknown as Response;
		}),
	);
}

function mockViteFallbackFetch(files: Record<string, string>): void {
	const fallback = `<!doctype html>
<html>
  <head><title>DEV : tp-components</title></head>
  <body>
    <tp-markup-multi-pages repository="/docs"></tp-markup-multi-pages>
    <script type="module" src="/src/tp-loader.ts"></script>
  </body>
</html>`;

	vi.stubGlobal(
		"fetch",
		vi.fn(async (input: RequestInfo | URL) => {
			const url = new URL(String(input), window.location.href);
			const source = files[url.pathname] ?? fallback;
			const isFallback = files[url.pathname] === undefined;

			return {
				ok: true,
				status: 200,
				headers: {
					get: () =>
						isFallback || url.pathname.endsWith(".html")
							? "text/html"
							: "text/plain",
				},
				text: async () => source,
			} as unknown as Response;
		}),
	);
}

function invoke<T>(target: object, name: string, ...args: unknown[]): T {
	const method = Reflect.get(target, name) as (...values: unknown[]) => T;
	return method.apply(target, args);
}

function setInternal(target: object, name: string, value: unknown): void {
	Reflect.set(target, name, value);
}

describe("<tp-markup-multi-pages>", () => {
	beforeEach(() => {
		vi.stubGlobal("localStorage", createLocalStorageMock());
	});

	afterEach(() => {
		vi.unstubAllGlobals();
		document.body.innerHTML = "";
		window.history.replaceState(
			null,
			"",
			`${window.location.pathname}${window.location.search}`,
		);
	});

	it("charge cover.html quand cover.md est absent", async () => {
		mockDocsFetch({
			"/docs/sidebar.md": "- [Home](cover.html)",
			"/docs/cover.html": '<h1 id="home">HTML cover</h1>',
		});

		const element = document.createElement("tp-markup-multi-pages");
		element.setAttribute("repository", "/docs");
		document.body.append(element);

		await waitFor(() => element.querySelector("main h1") !== null, 3000);

		expect(element.querySelector("main h1")?.textContent).toBe("HTML cover");
		expect(element.querySelector("main tp-markdown")).toBeNull();
	});

	it("resolves explicitly relative images from a mounted HTML chapter", async () => {
		mockDocsFetch({
			"/book/docs/sidebar.md": "- [Home](cover.html)",
			"/book/docs/cover.html":
				'<img src="../figures/eye.svg"><img src="logo.svg"><img src="./figures/ray.svg">',
		});
		const page = document.createElement("tp-markup-multi-pages");
		page.setAttribute("repository", "/book/docs");
		document.body.append(page);
		await waitFor(() => page.querySelector("main img") !== null);
		const images = page.querySelectorAll<HTMLImageElement>("main img");
		expect(new URL(images.item(0).src).pathname).toBe("/book/figures/eye.svg");
		expect(images.item(1).getAttribute("src")).toBe("logo.svg");
		expect(new URL(images.item(2).src).pathname).toBe(
			"/book/docs/figures/ray.svg",
		);
	});

	it("keeps numbered headings in the TOC and opens nested sections with reader defaults", async () => {
		mockDocsFetch({
			"/docs/sidebar.md": "- [Home](cover.html)",
			"/docs/cover.html": `<h1>Home</h1><tp-toc expand-all></tp-toc>
			<h2 id="first">First</h2><h3 id="nested">Nested</h3><p id="entry">Text</p>
			<h2 class="fixed">Always visible</h2><p id="outside">Outside</p>
			<h2 id="last" class="unnumbered">Last</h2><p>End</p>`,
		});
		const page = new TpMarkupMultiPages();
		page.setAttribute("repository", "/docs");
		page.setAttribute("data-tp-collapsible", "h2:not(.fixed),h3");
		page.setAttribute("numbering", '{"section":{"maxLevel":2}}');
		document.body.append(page);
		await waitFor(
			() => !!page.querySelector('main tp-toc a[href$="#first"]'),
			3000,
		);
		const panels = page.querySelectorAll<HTMLDetailsElement>(
			"main details[data-tp-collapsible-section]",
		);
		expect(panels).toHaveLength(3);
		expect([...panels].every((panel) => !panel.open)).toBe(true);
		expect(page.querySelector("main summary > #first")?.textContent).toContain(
			"1.1",
		);
		expect(page.querySelector("#outside")?.closest("details")).toBeNull();
		const link = page.querySelector<HTMLAnchorElement>(
			'main tp-toc a[href$="#first"]',
		);
		expect(link).toBeTruthy();
		link?.click();
		expect(panels.item(0).open).toBe(true);
		expect(panels.item(1).open).toBe(false);
		panels.item(0).open = false;
		page.navigateToFragment("#entry");
		expect([...panels].map((panel) => panel.open)).toEqual([true, true, false]);
		page.navigateToFragment("#tp-search-0:Last");
		expect(panels.item(2).open).toBe(true);
	});

	it("applies reader defaults across pages and respects local overrides", async () => {
		mockDocsFetch({
			"/docs/sidebar.md":
				"- [Home](cover.html)\n- [Chapter](chapter.html)\n- [End](end.html)",
			"/docs/chapter.html":
				"<h2>Topic</h2><p>Text</p><section><h2>Appendix</h2><h3>List</h3></section>",
			"/docs/end.html":
				'<template data-tp-collapsible=""></template><h2>End</h2>',
			"/docs/cover.html": `<template data-tp-collapsible="h2" open></template>
			<h2>Start</h2><p>Text</p><h3>Subtopic</h3><details><summary>Manual</summary><h2>Inner</h2></details>
			<h1 id="next">Next chapter</h1>`,
		});
		const page = new TpMarkupMultiPages();
		page.setAttribute("repository", "/docs");
		page.setAttribute("data-tp-collapsible", "h2,h3");
		document.body.append(page);
		await waitFor(() => !!page.querySelector("#next"));
		expect(
			page.querySelectorAll("main details[data-tp-collapsible-section]"),
		).toHaveLength(1);
		expect(
			page.querySelector("main details[open] > summary > h2")?.textContent,
		).toBe("Start");
		expect(page.querySelector("#next")?.closest("details")).toBeNull();
		await invoke<Promise<void>>(page, "navigate", "/docs/chapter.html");
		expect(
			page.querySelectorAll(
				"main details[data-tp-collapsible-section]:not([open])",
			),
		).toHaveLength(3);
		expect(page.querySelector("main section")?.closest("details")).toBeNull();
		await invoke<Promise<void>>(page, "navigate", "/docs/end.html");
		expect(page.querySelector("main h2")?.textContent).toBe("End");
		expect(
			page.querySelector("main details[data-tp-collapsible-section]"),
		).toBeNull();
	});

	it("numbers objects declared by an HTML page on navigation", async () => {
		mockDocsFetch({
			"/docs/sidebar.md": "- [Home](cover.html)",
			"/docs/cover.html": `<template data-tp-numbering>{"score":{"enabled":true,"label":"Partition","selector":".score"}}</template>
				<p class="score">Air</p><p class="score">Valse</p>`,
		});
		const page = document.createElement("tp-markup-multi-pages");
		page.setAttribute("repository", "/docs");
		document.body.append(page);
		await waitFor(() => page.querySelector("main .score") !== null);
		expect(
			Array.from(page.querySelectorAll("main .score"), (el) => el.textContent),
		).toEqual(["Partition 1. Air", "Partition 2. Valse"]);
	});

	it("continues chapter and object numbers on direct, repeated and backward navigation", async () => {
		mockDocsFetch({
			"/docs/sidebar.md":
				"- [First](first.md)\n- [Part](first.md#part)\n- [Continuation](next.html)\n- [Last](last.md)",
			"/docs/first.md":
				"# First\n\n<h2 id=\"part\">Part</h2>\n\n<p class='exercise'>A</p><p class='score'>A</p>",
			"/docs/next.html":
				"<h2>Continuation</h2><p class='exercise'>B</p><p class='score'>B</p>",
			"/docs/last.md":
				"# Last\n\n<p class='exercise'>C</p><p class='score'>C</p>",
		});
		history.replaceState(null, "", "#/last.md");
		const page = document.createElement("tp-markup-multi-pages");
		page.setAttribute("repository", "/docs");
		page.setAttribute(
			"numbering",
			JSON.stringify({
				section: { start: 5 },
				exercise: { selector: ".exercise" },
				score: { selector: ".score", within: false },
			}),
		);
		document.body.append(page);
		const label = (selector: string) =>
			page.querySelector(`main ${selector}`)?.textContent;
		await waitFor(() => label("h1") === "6 Last", 3000);
		expect(label(".exercise")).toBe("Exercise 6.1. C");
		expect(label(".score")).toBe("Score 3. C");
		await invoke<Promise<void>>(page, "navigate", "/docs/next.html");
		expect(label("h2")).toBe("5.2 Continuation");
		expect(label(".exercise")).toBe("Exercise 5.2. B");
		expect(label(".score")).toBe("Score 2. B");
		await invoke<Promise<void>>(page, "navigate", "/docs/last.md");
		await waitFor(() => label("h1") === "6 Last");
		expect(label(".score")).toBe("Score 3. C");
		await waitFor(
			() => page.querySelectorAll("[data-tp-sidebar-number]").length === 3,
			3000,
		);
		expect(
			Array.from(
				page.querySelectorAll('[data-role="sidebar"] a[href^="#/"]'),
				(link) => link.textContent,
			),
		).toEqual(["5 First", "5.1 Part", "Continuation", "6 Last"]);
		page.removeAttribute("numbering");
		expect(page.querySelector("[data-tp-sidebar-number]")).toBeNull();
	});

	it("restores the current link when the sidebar reloads around an unchanged page", async () => {
		mockDocsFetch({
			"/docs/sidebar.md": "- [Home](cover.html)",
			"/docs/cover.html": "<h1>Home</h1>",
		});
		const element = new TpMarkupMultiPages();
		element.setAttribute("repository", "/docs");
		document.body.append(element);
		await waitFor(() => element.querySelector("main h1") !== null);
		await invoke<Promise<void>>(element, "loadSidebar");
		expect(element.querySelector("a[aria-current=page]")).toBeNull();
		await invoke<Promise<void>>(element, "navigate", "/docs/cover.html");
		expect(element.querySelector("a[aria-current=page]")?.textContent).toBe(
			"Home",
		);
	});

	it("positions pre-rendered Markdown notes in a solution on hover and keyboard focus", async () => {
		mockDocsFetch({
			"/docs/sidebar.html": '<a href="cover.md">Slope</a>',
			"/docs/cover.html": `<div data-tp-question-solution-content>
				Un théorème<span class="tp-md-note-ref-wrap"><sup><a href="#note-1"
				class="tp-md-reference-link tp-md-note-link">[1]</a></sup>
				<span class="tp-md-reference-tooltip" role="tooltip">Dérivée</span></span>
				</div><p id="note-1">Dérivée</p>`,
		});
		const element = new TpMarkupMultiPages();
		element.setAttribute("repository", "/docs");
		element.setAttribute(
			"data-tp-prerendered",
			JSON.stringify({
				"/docs/sidebar.md": "/docs/sidebar.html",
				"/docs/cover.md": "/docs/cover.html",
			}),
		);
		document.body.append(element);
		await waitFor(() => !!element.querySelector("main .tp-md-note-link"));
		const link = element.querySelector<HTMLElement>("main .tp-md-note-link");
		const tip = element.querySelector<HTMLElement>(
			"main .tp-md-reference-tooltip",
		);
		if (!link || !tip) throw new Error("Missing Markdown note or tooltip");
		link.dispatchEvent(new Event("pointerenter"));
		await waitFor(() => !!tip.style.top);
		expect(tip.style.left).toBe("12px");
		expect(tip.dataset.open).toBe("true");
		link.dispatchEvent(new Event("pointerleave"));
		expect(tip.dataset.open).toBeUndefined();
		link.focus();
		expect(tip.dataset.open).toBe("true");
		link.blur();
		expect(tip.dataset.open).toBeUndefined();
		expect(link.getAttribute("href")).toBe("#note-1");
	});

	it("loads generated HTML while preserving routes, source and resource bases", async () => {
		mockDocsFetch({
			"/docs/sidebar.html":
				'<ul><li><a href="cover.md">Home</a></li><li><a href="guide/page.md">Page</a></li></ul>',
			"/docs/cover.html": "<h1>Static cover</h1>",
			"/docs/cover.md": "# Original cover\n\n::include{part.md}",
			"/docs/guide/page.html":
				'<h1>Nested page</h1><tp-csv-table src="values.csv"></tp-csv-table>',
		});
		const element = new TpMarkupMultiPages();
		element.setAttribute("repository", "/docs");
		element.setAttribute("langs", "en");
		element.setAttribute(
			"data-tp-prerendered",
			JSON.stringify({
				"/docs/sidebar.md": "/docs/sidebar.html",
				"/docs/cover.md": "/docs/cover.html",
				"/docs/guide/page.md": "/docs/guide/page.html",
			}),
		);
		document.body.append(element);
		await waitFor(() => element.querySelector("main h1") !== null);
		expect(element.querySelector("main h1")?.textContent).toBe("Static cover");
		expect(element.querySelector("main tp-markdown")).toBeNull();
		expect(
			vi
				.mocked(fetch)
				.mock.calls.some(([url]) =>
					/\/(?:cover|sidebar)\.md$/.test(String(url)),
				),
		).toBe(false);
		expect(
			element.querySelector('aside a[href="#/guide/page.md"]'),
		).not.toBeNull();
		const heading = element.querySelector("main h1");
		await invoke<Promise<void>>(element, "toggleSourceMode");
		const editor = element.querySelector(
			"tp-drawer[data-role=source-drawer][open] tp-markup-converter",
		);
		expect(element.querySelector("main h1")).toBe(heading);
		expect(element.querySelector("main tp-code-editor")).toBeNull();
		expect(editor?.closest("tp-drawer")?.getAttribute("placement")).toBe("end");
		expect(editor?.getAttribute("language")).toBe("markdown");
		expect(editor?.getAttribute("value")).toContain("# Original cover");
		await invoke<Promise<void>>(element, "toggleSourceMode");
		expect(
			element.querySelector("tp-drawer[data-role=source-drawer][open]"),
		).toBeNull();
		expect(element.querySelector("main h1")).toBe(heading);
		expect(element.querySelector("main h1")?.textContent).toBe("Static cover");
		await invoke<Promise<void>>(element, "navigate", "/docs/guide/page.md");
		expect(
			element
				.querySelector("main [data-tp-source]")
				?.getAttribute("data-tp-source"),
		).toBe("/docs/guide/page.md");
		expect(Reflect.get(element, "currentHref")).toBe("/docs/guide/page.md");
	});

	it("keeps the applied preview separate from the next draft across chapters", async () => {
		mockDocsFetch({
			"/docs/sidebar.html":
				'<ul><li><a href="cover.md">Home</a></li><li><a href="other.html">Other</a></li></ul>',
			"/docs/cover.html": "<h1>Published</h1>",
			"/docs/cover.md": "# Original",
			"/docs/other.html": "<h1>Other</h1>",
		});
		const element = new TpMarkupMultiPages();
		element.setAttribute("repository", "/docs");
		element.setAttribute(
			"data-tp-prerendered",
			JSON.stringify({
				"/docs/sidebar.md": "/docs/sidebar.html",
				"/docs/cover.md": "/docs/cover.html",
			}),
		);
		document.body.append(element);
		const title = () => element.querySelector("main h1")?.textContent;
		await vi.waitFor(() => expect(title()).toBe("Published"));
		const editor = () => {
			const converter = element.querySelector("tp-drawer tp-markup-converter");
			return converter?.querySelector(
				`[data-converter-format="${converter.getAttribute("language")}"] tp-code-editor`,
			) as TpCodeEditor;
		};
		await element.toggleSourceMode();
		await vi.waitFor(() => expect(editor()).toBeTruthy());
		editor().setValue("# Applied");
		await element.playSource();
		await vi.waitFor(() => expect(title()).toContain("Applied"));
		editor().setValue("# Pending");
		editor().dispatchEvent(new CustomEvent("tp-code-editor-input"));
		await invoke<Promise<void>>(element, "navigate", "/docs/other.html");
		await element.toggleSourceMode();
		await vi.waitFor(() => expect(editor()?.getValue()).toBe("<h1>Other</h1>"));
		await invoke<Promise<void>>(element, "navigate", "/docs/cover.md");
		await vi.waitFor(() => expect(title()).toContain("Applied"));
		await element.toggleSourceMode();
		await vi.waitFor(() => expect(editor()?.getValue()).toBe("# Pending"));
		await element.resetSource();
		expect(title()).toBe("Published");
		await vi.waitFor(() => expect(editor()?.getValue()).toBe("# Original"));
	});

	it("choisit le renderer selon l’extension du fichier", () => {
		const element = new TpMarkupMultiPages();
		const createMarkupViewer = (
			element as unknown as {
				createMarkupViewer(href: string, source?: string): HTMLElement;
			}
		).createMarkupViewer.bind(element);
		const createInlineMarkupViewer = (
			element as unknown as {
				createInlineMarkupViewer(href: string, source: string): HTMLElement;
			}
		).createInlineMarkupViewer.bind(element);

		expect(createMarkupViewer("/docs/page.md").tagName.toLowerCase()).toBe(
			"tp-markdown",
		);
		expect(createMarkupViewer("/docs/page.adoc").tagName.toLowerCase()).toBe(
			"tp-asciidoc",
		);
		expect(createMarkupViewer("/docs/page.rst").tagName.toLowerCase()).toBe(
			"tp-restructuredtext",
		);
		expect(
			createMarkupViewer("/docs/page.html", "<h1>HTML</h1>").innerHTML,
		).toContain("<h1>HTML</h1>");

		const notFound = createInlineMarkupViewer(
			"/docs/page-not-found.rst",
			"Page not found\n==============",
		);
		expect(notFound.tagName.toLowerCase()).toBe("tp-restructuredtext");
		expect(notFound.querySelector("script")?.getAttribute("type")).toBe(
			"tp/restructuredtext",
		);
	});

	it("masque le sélecteur de langue sans attribut langs", async () => {
		mockDocsFetch({
			"/docs/sidebar.md": "- [Home](cover.md)",
			"/docs/cover.md": "# Cover",
		});

		const element = document.createElement("tp-markup-multi-pages");
		element.setAttribute("repository", "/docs");
		document.body.append(element);
		await waitFor(() => element.querySelector("main h1") !== null);

		expect(element.querySelector("tp-lang")).toBeNull();
	});

	it("affiche les langues déclarées sans rechercher de traductions", async () => {
		mockDocsFetch({
			"/docs/sidebar.md": "- [Home](cover.md)",
			"/docs/cover.md": "# Cover",
		});
		const element = document.createElement("tp-markup-multi-pages");
		element.setAttribute("repository", "/docs");
		element.setAttribute("langs", "fr,en");
		document.body.append(element);
		await waitFor(() => element.querySelector("main h1") !== null);
		element.querySelector("tp-control")?.selectControllers("lang");
		expect(element.querySelector<HTMLElement>("tp-lang")?.hidden).toBe(false);
		expect(
			vi
				.mocked(fetch)
				.mock.calls.some(([input]) => String(input).includes("/docs/en/")),
		).toBe(false);
	});

	it("préserve l’ordre documentaire de la sidebar sans commande de tri", async () => {
		mockDocsFetch({
			"/docs/sidebar.md": "- [Zulu](zulu.md)\n- [Alpha](alpha.md)",
			"/docs/cover.md": "# Cover",
		});

		const element = document.createElement("tp-markup-multi-pages");
		element.setAttribute("repository", "/docs");
		document.body.append(element);
		await waitFor(() => element.querySelector("tp-tree") !== null);

		const controls = element.querySelector(
			".tp-markup-multi-pages-sidebar-controls",
		);
		expect(controls?.querySelectorAll(":scope > tp-icon-button")).toHaveLength(
			4,
		);
		expect(
			controls?.querySelector('[name="sort-alphabetical-ascending"]'),
		).toBeNull();

		const tree = element.querySelector("tp-tree") as HTMLElement & {
			contextMenuConfig?: {
				globalActions: Array<{ id: string }>;
				getNodeActions?: (target: {
					hasChildren: boolean;
					expanded: boolean;
				}) => Array<{ id: string }>;
			};
		};
		expect(
			tree.contextMenuConfig?.globalActions.some((action) =>
				action.id.includes("sort"),
			),
		).toBe(false);
		expect(
			tree.contextMenuConfig
				?.getNodeActions?.({ hasChildren: true, expanded: false })
				.some((action) => action.id === "sort"),
		).toBe(false);
	});

	it("opens the converter on the AsciiDoc tab", async () => {
		mockDocsFetch({
			"/docs/sidebar.md": "- [Page](page.adoc)",
			"/docs/cover.md": "# Cover",
			"/docs/page.adoc": "= Page\n:showtitle:",
		});
		window.location.hash = "#/page.adoc";

		const element = document.createElement("tp-markup-multi-pages");
		element.setAttribute("repository", "/docs");
		document.body.append(element);
		await waitFor(() => element.querySelector("main tp-asciidoc") !== null);
		element.querySelector("tp-tools")?.selectTools("code");
		element
			.querySelector<HTMLElement>("tp-tools tp-code-viewer tp-icon-button")
			?.click();
		await waitFor(
			() =>
				element.querySelector(
					"tp-drawer[data-role=source-drawer][open] tp-markup-converter",
				) !== null,
		);
		const editor = element.querySelector(
			"tp-drawer[data-role=source-drawer][open] tp-markup-converter",
		);
		expect(editor?.getAttribute("language")).toBe("asciidoc");
		await vi.waitFor(() =>
			expect(
				editor
					?.querySelector("[data-converter-formats]")
					?.getAttribute("selected"),
			).toBe("1"),
		);
		expect(editor?.getAttribute("value")).toBe("= Page\n:showtitle:");
	});

	it("colorise le code reStructuredText dans l’éditeur", async () => {
		mockDocsFetch({
			"/docs/sidebar.md": "- [Page](page.rst)",
			"/docs/cover.md": "# Cover",
			"/docs/page.rst": "Page\n====\n\n.. tp-sudoku::",
		});
		window.location.hash = "#/page.rst";

		const element = document.createElement("tp-markup-multi-pages");
		element.setAttribute("repository", "/docs");
		document.body.append(element);
		await waitFor(
			() => element.querySelector("main tp-restructuredtext") !== null,
		);
		element.querySelector("tp-tools")?.selectTools("code");
		element
			.querySelector<HTMLElement>("tp-tools tp-code-viewer tp-icon-button")
			?.click();
		await waitFor(
			() =>
				element.querySelector(
					"tp-drawer[data-role=source-drawer][open] tp-markup-converter [data-converter-format=restructuredtext] .cm-line span",
				) !== null,
		);
		const editor = element.querySelector(
			"tp-drawer[data-role=source-drawer][open] tp-markup-converter",
		);
		expect(editor?.getAttribute("language")).toBe("restructuredtext");
		expect(editor?.getAttribute("value")).toBe("Page\n====\n\n.. tp-sudoku::");
		await vi.waitFor(() =>
			expect(
				editor?.querySelector(
					"[data-converter-format=restructuredtext] .cm-line span",
				),
			).toBeTruthy(),
		);
		expect(editor?.querySelector("tp-code-editor tp-sudoku")).toBeNull();
		await invoke<Promise<void>>(element, "navigate", "/docs/cover.md");
		expect(
			element.querySelector(
				"tp-drawer[data-role=source-drawer][open] tp-markup-converter",
			),
		).toBeNull();
		expect(element.querySelector("main tp-markdown")).not.toBeNull();
	});

	it("ne convertit pas les routes html en markdown", () => {
		const element = new TpMarkupMultiPages();
		element.repository = "/docs";
		const resolveDocumentHref = (
			element as unknown as {
				resolveDocumentHref(href: string, baseHref?: string): string;
			}
		).resolveDocumentHref.bind(element);

		expect(
			resolveDocumentHref("./next.html#usage", "/docs/guide/current.adoc"),
		).toBe("/docs/guide/next.html#usage");
		expect(
			resolveDocumentHref("../intro.rst", "/docs/guide/current.html"),
		).toBe("/docs/intro.rst");
	});

	it("garde une sidebar visible avec une position persistée à zéro", async () => {
		localStorage.setItem("tp-markup-multi-pages-sidebar", "0%");
		mockDocsFetch({
			"/docs/sidebar.md": "- [Home](cover.html)",
			"/docs/cover.html": "<h1>Cover</h1>",
		});

		const element = document.createElement("tp-markup-multi-pages");
		element.setAttribute("repository", "/docs");
		element.setAttribute("menu", "");
		document.body.append(element);

		await waitFor(() => element.querySelector("tp-splitter") !== null);

		const splitter = element.querySelector<HTMLElement>("tp-splitter");
		expect(splitter?.getAttribute("position")).toBe("10%");
		expect(splitter?.style.getPropertyValue("--tp-splitter-position")).toBe(
			"10%",
		);
	});

	it("renvoie le bouton home vers le cover réellement disponible", async () => {
		mockDocsFetch({
			"/docs/sidebar.md": "- [Home](cover.html)\n- [Page](guide/page.md)",
			"/docs/cover.html": "<h1>Cover</h1>",
			"/docs/guide/page.md": "# Page",
		});
		window.location.hash = "#/guide/page.md";

		const element = document.createElement("tp-markup-multi-pages");
		element.setAttribute("repository", "/docs");
		document.body.append(element);

		await waitFor(
			() => element.querySelector("main h1")?.textContent === "Page",
		);

		element.querySelector<HTMLElement>('[data-action="home"]')?.click();

		await waitFor(() => window.location.hash === "#/cover.html");
		expect(window.location.hash).toBe("#/cover.html");
	});

	it("ignore le fallback index.html de Vite pour atteindre page-not-found.rst", async () => {
		mockViteFallbackFetch({
			"/docs/sidebar.md": "- [Missing](guide/missing.rst)",
			"/docs/cover.html": "<h1>Cover</h1>",
			"/docs/page-not-found.rst":
				"Page not found\n==============\n\nMissing ``{{ href }}``",
		});
		window.location.hash = "#/guide/missing.rst";

		const element = document.createElement("tp-markup-multi-pages");
		element.setAttribute("repository", "/docs");
		document.body.append(element);

		const readCurrentSource = (): string => {
			return (
				element as unknown as {
					currentSource: string;
				}
			).currentSource;
		};

		await waitFor(() =>
			readCurrentSource().includes("/docs/guide/missing.rst"),
		);

		const viewer = element.querySelector("main tp-restructuredtext");
		const source = readCurrentSource();

		expect(viewer).not.toBeNull();
		expect(source).toContain("Missing ``/docs/guide/missing.rst``");
		expect(source).not.toContain("<!doctype html>");
		expect(source).not.toContain(
			'<script type="module" src="/src/tp-loader.ts">',
		);
	});

	it("reflects its public configuration and applies it to the rendered shell", async () => {
		mockDocsFetch({
			"/guide/sidebar.md": "- [Home](cover.md)",
			"/guide/cover.md": "# Home",
		});
		const element = document.createElement(
			"tp-markup-multi-pages",
		) as TpMarkupMultiPages;
		element.repository = "/guide";
		element.label = "Guide";
		element.git = "https://example.test/repository";
		element.langs = "fr, ar";
		element.menu = true;
		element.theme = "dark";
		element.brand = "glaz";
		document.body.append(element);
		await waitFor(() => element.querySelector("main h1") !== null);

		expect(element.repository).toBe("/guide");
		expect(element.label).toBe("Guide");
		expect(element.git).toBe("https://example.test/repository");
		expect(element.langs).toBe("fr, ar");
		expect(element.menu).toBe(true);
		expect(element.theme).toBe("dark");
		expect(element.brand).toBe("glaz");
		expect(
			element.querySelector(".tp-markup-multi-pages-toolbar-label")
				?.textContent,
		).toBe("Guide");
		expect(element.querySelector("tp-control")?.getAttribute("langs")).toBe(
			"fr,ar",
		);
		expect(
			element
				.querySelector(".tp-markup-multi-pages")
				?.hasAttribute("sidebar-open"),
		).toBe(true);
		expect(element.querySelector("main")?.getAttribute("lang")).toBe("fr");
		expect(element.querySelector("main")?.getAttribute("dir")).toBe("ltr");

		invoke<void>(element, "applyTheme");
		invoke<void>(element, "applyBrand");
		expect(
			element.querySelector<HTMLElement>(".tp-markup-multi-pages")?.dataset
				.theme,
		).toBe("dark");
		expect(
			element.style.getPropertyValue("--tp-markup-multi-pages-brand"),
		).toBe("glaz");

		element.label = "Updated";
		element.langs = "ar,fr";
		element.menu = false;
		expect(
			element.querySelector(".tp-markup-multi-pages-toolbar-label")
				?.textContent,
		).toBe("Updated");
		expect(element.querySelector("main")?.getAttribute("dir")).toBe("rtl");
		expect(
			element
				.querySelector(".tp-markup-multi-pages")
				?.hasAttribute("sidebar-open"),
		).toBe(false);
	});

	it("covers language, route and repository helpers", () => {
		const element = new TpMarkupMultiPages();
		element.repository = "/docs";

		expect(invoke(element, "detectLanguage", "/a.htm")).toBe("html");
		expect(invoke(element, "detectLanguage", "/a.asciidoc")).toBe("asciidoc");
		expect(invoke(element, "detectLanguage", "/a.rest")).toBe(
			"restructuredtext",
		);
		expect(invoke(element, "detectLanguage", "/a.unknown")).toBe("markdown");
		expect(invoke(element, "getViewerTagName", "asciidoc")).toBe("tp-asciidoc");
		expect(invoke(element, "getViewerTagName", "restructuredtext")).toBe(
			"tp-restructuredtext",
		);
		expect(invoke(element, "getViewerTagName", "markdown")).toBe("tp-markdown");
		expect(invoke(element, "getInlineScriptType", "asciidoc")).toBe(
			"tp/asciidoc",
		);
		expect(invoke(element, "getInlineScriptType", "restructuredtext")).toBe(
			"tp/restructuredtext",
		);
		expect(invoke(element, "getInlineScriptType", "markdown")).toBe(
			"tp/markdown",
		);

		for (const language of [
			"asciidoc",
			"restructuredtext",
			"html",
			"markdown",
		]) {
			expect(invoke(element, "getRenderedAttribute", language)).toContain(
				"rendered",
			);
			expect(invoke(element, "getRenderedEvent", language)).toContain(
				"rendered",
			);
			expect(invoke(element, "getOutputSelector", language)).toBeTruthy();
		}
		expect(invoke(element, "detectLanguage", "/a.rst", true)).toBe(
			"restructuredtext",
		);
		expect(invoke(element, "detectLanguage", "/a.adoc")).toBe("asciidoc");
		expect(invoke(element, "detectLanguage", "/a.html")).toBe("html");
		expect(invoke(element, "detectLanguage", "/a.md")).toBe("markdown");

		expect(invoke(element, "normalizeHref", "#/guide/")).toBe("guide");
		expect(invoke(element, "splitHrefFragment", "/page.md#part")).toEqual({
			href: "/page.md",
			fragment: "#part",
		});
		expect(invoke(element, "splitHrefFragment", "/page.md")).toEqual({
			href: "/page.md",
			fragment: "",
		});
		expect(invoke(element, "resolveDocumentHref", "/outside/page.md")).toBe(
			"/outside/page.md",
		);
		expect(invoke(element, "resolveDocumentHref", "/docs")).toBe("/docs/");
		expect(invoke(element, "resolveDocumentHref", "/docs/page.md")).toBe(
			"/docs/page.md",
		);
		expect(invoke(element, "stripRepository", "/docs")).toBe("");
		expect(invoke(element, "stripRepository", "/docs#part")).toBe("#part");
		expect(invoke(element, "stripRepository", "/outside.md#part")).toBe(
			"outside.md#part",
		);
		expect(
			invoke(
				element,
				"resolveRelativeHref",
				"../intro.md",
				"/docs/guide/page.md",
			),
		).toBe("/docs/intro.md");
		expect(
			invoke(element, "resolveRelativeHref", "#part", "/docs/page.md"),
		).toBe("#part");
		expect(invoke(element, "isRepositoryHref", "/docs/page.md")).toBe(true);
		expect(invoke(element, "isRepositoryHref", "/other/page.md")).toBe(false);
	});

	it("classifies links and HTML fallback responses", () => {
		const element = new TpMarkupMultiPages();
		element.repository = "/docs";
		const link = document.createElement("a");

		for (const href of [
			"",
			"#part",
			"https://example.test/a.md",
			"mailto:test@example.test",
		]) {
			expect(invoke(element, "shouldHandleDocumentHref", href)).toBe(false);
		}
		expect(invoke(element, "shouldHandleDocumentHref", "guide.md")).toBe(true);
		expect(invoke(element, "shouldHandleDocumentHref", "/docs/guide.md")).toBe(
			true,
		);
		expect(invoke(element, "shouldHandleDocumentHref", "/other/guide.md")).toBe(
			false,
		);

		link.href = "/docs/page.md";
		expect(
			invoke(element, "shouldHandleDocumentLink", link, "/docs/page.md"),
		).toBe(true);
		link.download = "page.md";
		expect(
			invoke(element, "shouldHandleDocumentLink", link, "/docs/page.md"),
		).toBe(false);
		link.removeAttribute("download");
		link.target = "_blank";
		expect(
			invoke(element, "shouldHandleDocumentLink", link, "/docs/page.md"),
		).toBe(false);
		link.target = "_self";
		expect(
			invoke(element, "shouldHandleDocumentLink", link, "/docs/page.md"),
		).toBe(true);

		const htmlResponse = new Response("", {
			headers: { "content-type": "text/html" },
		});
		const textResponse = new Response("", {
			headers: { "content-type": "text/plain" },
		});
		const shell =
			'<!doctype html><body><script type="module" src="/src/main.ts"></script></body>';
		expect(
			invoke(
				element,
				"isHtmlFallbackResponse",
				"/page.md",
				htmlResponse,
				shell,
			),
		).toBe(true);
		expect(
			invoke(
				element,
				"isHtmlFallbackResponse",
				"/page.md",
				textResponse,
				shell,
			),
		).toBe(false);
		expect(
			invoke(
				element,
				"isHtmlFallbackResponse",
				"/page.md",
				htmlResponse,
				"<p>fragment</p>",
			),
		).toBe(false);
		expect(
			invoke(
				element,
				"isHtmlFallbackResponse",
				"/page.bin",
				htmlResponse,
				shell,
			),
		).toBe(false);
		expect(
			invoke(
				element,
				"isHtmlFallbackResponse",
				"/page.html",
				htmlResponse,
				shell,
			),
		).toBe(true);
		expect(
			invoke(
				element,
				"isHtmlFallbackResponse",
				"/page.html",
				htmlResponse,
				"<html><p>document</p></html>",
			),
		).toBe(false);
		expect(
			invoke(
				element,
				"isLikelyApplicationShell",
				"<tp-markdown-multi-pages></tp-markdown-multi-pages>",
			),
		).toBe(true);
		expect(
			invoke(
				element,
				"isLikelyApplicationShell",
				'<script>import("/src/app.ts")</script>',
			),
		).toBe(true);
	});

	it("extracts, normalizes and rewrites accessible sidebar links", () => {
		const element = new TpMarkupMultiPages();
		element.repository = "/docs";
		const sidebar = document.createElement("aside");
		sidebar.className = "tp-markup-multi-pages-sidebar";
		sidebar.innerHTML =
			'<ul><li><a href="one.md"> One </a><ul><li><a href="two.md#part">Two</a></li></ul></li><li><a href="one.md">Duplicate</a></li><li><a href="#part">Fragment</a></li><li><a href="three.md">   </a></li></ul>';
		setInternal(element, "sidebarElement", sidebar);

		const links = invoke<Array<{ href: string; level: number; title: string }>>(
			element,
			"extractSidebarPageLinks",
			sidebar,
		);
		expect(links).toEqual([
			{ href: "/docs/one.md", level: 1, title: "One" },
			{ href: "/docs/two.md", level: 2, title: "Two" },
		]);
		const markdownLinks = invoke<
			Array<{ href: string; level: number; title: string }>
		>(
			element,
			"extractSidebarPageLinksFromMarkdown",
			"- [**One**](one.md)\n  - [<em>Two</em>](two.md#part)\n- [Duplicate](one.md)\n- [ ](empty.md)\n- [External](https://example.test)",
		);
		expect(markdownLinks).toEqual([
			{ href: "/docs/one.md", level: 1, title: "One" },
			{ href: "/docs/two.md", level: 2, title: "Two" },
		]);

		invoke<void>(element, "rewriteSidebarLinks", sidebar);
		expect(sidebar.querySelector("a")?.getAttribute("href")).toBe("#/one.md");
		element.append(sidebar);
		invoke<void>(element, "updateCurrentLink", "/docs/one.md");
		expect(sidebar.querySelector("a")?.getAttribute("aria-current")).toBe(
			"page",
		);
		invoke<void>(element, "updateCurrentLink", "/docs/two.md");
		expect(sidebar.querySelector("a")?.hasAttribute("aria-current")).toBe(
			false,
		);
	});

	it("builds tree controls and previous/top/next navigation", () => {
		const element = new TpMarkupMultiPages();
		element.repository = "/docs";
		const sidebar = document.createElement("aside");
		sidebar.innerHTML =
			"<p>Navigation</p><div><ul><li>One</li></ul><ol><li>Two</li></ol></div>";
		invoke<void>(element, "wrapSidebarListWithTree", sidebar);
		const tree = sidebar.querySelector("tp-tree") as HTMLElement & {
			expandAll(): void;
			collapseAll(): void;
			contextMenuConfig?: {
				getNodeActions(target: {
					hasChildren: boolean;
					expanded: boolean;
				}): unknown[];
			};
		};
		tree.expandAll = vi.fn();
		tree.collapseAll = vi.fn();
		sidebar
			.querySelector<HTMLElement>('[name="arrow-expand-vertical"]')
			?.click();
		sidebar
			.querySelector<HTMLElement>('[name="arrow-collapse-vertical"]')
			?.click();
		expect(tree.expandAll).toHaveBeenCalledOnce();
		expect(tree.collapseAll).toHaveBeenCalledOnce();
		expect(
			tree.contextMenuConfig?.getNodeActions({
				hasChildren: false,
				expanded: false,
			}),
		).toEqual([]);
		expect(
			tree.contextMenuConfig?.getNodeActions({
				hasChildren: true,
				expanded: false,
			}),
		).toHaveLength(2);

		setInternal(element, "pageLinks", [
			{ href: "/docs/one.md", level: 1, title: "One" },
			{ href: "/docs/two.md", level: 1, title: "Two" },
			{ href: "/docs/three.md", level: 1, title: "Three" },
		]);
		expect(
			invoke(element, "createPageNavigation", "/docs/missing.md"),
		).toBeNull();
		const navigation = invoke<HTMLElement>(
			element,
			"createPageNavigation",
			"/docs/two.md",
		);
		for (const [href, directions] of [
			["/docs/one.md", [null, "top", "next"]],
			["/docs/two.md", ["previous", "top", "next"]],
			["/docs/three.md", ["previous", "top", null]],
		] as const) {
			const footer = invoke<HTMLElement>(element, "createPageNavigation", href);
			expect(Array.from(footer.children, (child) => child.localName)).toEqual(
				directions.filter(Boolean).map(() => "tp-button"),
			);
			document.body.append(footer);
			expect(
				["start", "center", "end"].map(
					(section) =>
						footer
							.querySelector(
								`:scope > [data-toolbar-${section}] > tp-button[section="${section}"]`,
							)
							?.getAttribute("data-direction") ?? null,
				),
			).toEqual(directions);
			footer.remove();
		}
		expect(
			navigation.querySelector('tp-button[data-direction="previous"]')
				?.textContent,
		).toContain("One");
		expect(
			navigation.querySelector('tp-button[data-direction="top"]')?.textContent,
		).toContain("Two");
		expect(
			navigation.querySelector('tp-button[data-direction="next"]')?.textContent,
		).toContain("Three");
	});

	it("renders all source formats and default not-found variants", async () => {
		const element = new TpMarkupMultiPages();
		const markdown = await invoke<Promise<string>>(
			element,
			"renderSourceToHtml",
			"# Title",
			"/page.md",
		);
		const html = await invoke<Promise<string>>(
			element,
			"renderSourceToHtml",
			"<h1>Title</h1>",
			"/page.html",
		);
		expect(markdown).toContain("<h1");
		expect(html).toBe("<h1>Title</h1>");

		for (const [language, marker] of [
			["html", "<h1>"],
			["asciidoc", "= Page"],
			["restructuredtext", "Page not found"],
			["markdown", "# Page"],
			["latex", "\\section*{Page"],
		]) {
			Object.defineProperty(element, "fixedLanguage", {
				configurable: true,
				get: () => language,
			});
			expect(
				invoke<string>(element, "createDefaultNotFoundSource", "<missing>"),
			).toContain(marker);
			expect(
				invoke<string[]>(element, "getSpecialPageHrefs", "cover"),
			).toHaveLength(2);
		}
		Object.defineProperty(element, "fixedLanguage", {
			configurable: true,
			get: () => null,
		});
		expect(
			invoke<string[]>(element, "getSpecialPageHrefs", "cover"),
		).toHaveLength(8);
	});

	it("handles successful, missing and rejected fetches", async () => {
		vi.stubGlobal(
			"fetch",
			vi.fn(async (href: string) => {
				if (href.includes("reject")) throw new Error("offline");
				if (href.includes("missing")) return new Response("", { status: 404 });
				return new Response("source", {
					status: 200,
					headers: { "content-type": "text/plain" },
				});
			}),
		);
		const element = new TpMarkupMultiPages();
		await expect(
			invoke<Promise<string | null>>(element, "fetchText", "/ok.md"),
		).resolves.toBe("source");
		await expect(
			invoke<Promise<string | null>>(element, "fetchText", "/missing.md"),
		).resolves.toBeNull();
		await expect(
			invoke<Promise<string | null>>(element, "fetchText", "/reject.md"),
		).resolves.toBeNull();
	});

	it("handles toolbar commands and disconnected cleanup", async () => {
		const element = new TpMarkupMultiPages();
		const goToCover = vi.fn(async () => {});
		const toggleSourceMode = vi.fn(async () => {});
		setInternal(element, "goToCover", goToCover);
		setInternal(element, "toggleSourceMode", toggleSourceMode);
		setInternal(
			element,
			"initialize",
			vi.fn(async () => {}),
		);
		document.body.append(element);

		element.querySelector<HTMLElement>('[data-action="home"]')?.click();
		element.querySelector<HTMLElement>('[data-action="menu"]')?.click();
		element.querySelector("tp-tools")?.selectTools("code");
		element
			.querySelector<HTMLElement>("tp-tools tp-code-viewer tp-icon-button")
			?.click();
		await flush();

		expect(goToCover).toHaveBeenCalledOnce();
		expect(toggleSourceMode).toHaveBeenCalledOnce();
		expect(element.menu).toBe(true);
		element.disconnectedCallback();
	});

	it("handles content links, fragments and modified clicks", () => {
		const element = new TpMarkupMultiPages();
		element.repository = "/docs";
		const content = document.createElement("main");
		const link = document.createElement("a");
		link.href = "page.md";
		link.innerHTML = "<span>Page</span>";
		content.append(link);
		setInternal(element, "contentElement", content);
		setInternal(element, "currentHref", "/docs/current.md");
		const goTo = vi.fn();
		const goToCurrentFragment = vi.fn();
		setInternal(element, "goTo", goTo);
		setInternal(element, "goToCurrentFragment", goToCurrentFragment);

		const click = (
			target: EventTarget,
			options: MouseEventInit = {},
		): MouseEvent => {
			const event = new MouseEvent("click", {
				bubbles: true,
				cancelable: true,
				...options,
			});
			Object.defineProperty(event, "target", { value: target });
			invoke<void>(element, "handleContentClick", event);
			return event;
		};

		expect(click(link.querySelector("span") as Element).defaultPrevented).toBe(
			true,
		);
		expect(goTo).toHaveBeenCalledWith("page.md", "/docs/current.md");
		for (const options of [
			{ button: 1 },
			{ metaKey: true },
			{ ctrlKey: true },
			{ shiftKey: true },
			{ altKey: true },
		])
			click(link, options);
		expect(goTo).toHaveBeenCalledOnce();
		click(document.createTextNode("text"));
		click(document.createElement("span"));

		link.setAttribute("href", "#section");
		expect(click(link).defaultPrevented).toBe(true);
		expect(goToCurrentFragment).toHaveBeenCalledWith("#section");
		link.setAttribute("href", "https://example.test");
		expect(click(link).defaultPrevented).toBe(false);
	});

	it("updates routes and fragments for empty, identical and new locations", async () => {
		const element = new TpMarkupMultiPages();
		element.repository = "/docs";
		expect(invoke(element, "readCurrentHref")).toBeNull();
		window.location.hash = "#/page.md";
		expect(invoke(element, "readCurrentHref")).toBe("page.md");

		const navigate = vi.fn(async () => {});
		const navigateToCover = vi.fn(async () => {});
		const scrollToFragment = vi.fn();
		setInternal(element, "navigate", navigate);
		setInternal(element, "navigateToCover", navigateToCover);
		setInternal(element, "scrollToFragment", scrollToFragment);
		invoke<void>(element, "handleHashChange");
		expect(navigate).toHaveBeenCalledWith("page.md");
		window.location.hash = "";
		invoke<void>(element, "handleHashChange");
		expect(navigateToCover).toHaveBeenCalledOnce();

		setInternal(element, "currentHref", "");
		invoke<void>(element, "goToCurrentFragment", "#part");
		setInternal(element, "currentHref", "/docs/page.md");
		window.location.hash = "#/page.md#part";
		invoke<void>(element, "goToCurrentFragment", "#part");
		expect(navigate).toHaveBeenLastCalledWith("/docs/page.md#part");
		invoke<void>(element, "goToCurrentFragment", "#other");
		expect(window.location.hash).toBe("#/page.md#other");

		const coverElement = new TpMarkupMultiPages();
		coverElement.repository = "/docs";
		const coverNavigate = vi.fn(async () => {});
		setInternal(coverElement, "navigate", coverNavigate);
		setInternal(
			coverElement,
			"resolveSpecialPageHref",
			vi.fn(async () => null),
		);
		await invoke<Promise<void>>(coverElement, "navigateToCover");
		expect(coverNavigate).toHaveBeenCalledWith("/docs/cover.md");
		const goTo = vi.fn();
		setInternal(coverElement, "goTo", goTo);
		await invoke<Promise<void>>(coverElement, "goToCover");
		expect(goTo).toHaveBeenCalledWith("/docs/cover.md");
	});

	it("places navigation immediately, after rendering, or as a content fallback", () => {
		const element = new TpMarkupMultiPages();
		const content = document.createElement("main");
		setInternal(element, "contentElement", content);
		setInternal(element, "currentHref", "/docs/two.md");
		setInternal(element, "pageLinks", [
			{ href: "/docs/one.md", level: 1, title: "One" },
			{ href: "/docs/two.md", level: 1, title: "Two" },
		]);

		invoke<void>(element, "renderPageNavigation", "/docs/two.md");
		expect(
			content.querySelector('tp-toolbar[role="navigation"]'),
		).not.toBeNull();

		const viewer = document.createElement("tp-markdown");
		const output = document.createElement("div");
		output.className = "tp-markdown-output";
		viewer.append(output);
		content.replaceChildren(viewer);
		invoke<void>(element, "renderPageNavigation", "/docs/two.md");
		expect(output.querySelector('tp-toolbar[role="navigation"]')).toBeNull();
		viewer.dispatchEvent(new CustomEvent("tp-markdown-rendered"));
		expect(
			output.querySelector('tp-toolbar[role="navigation"]'),
		).not.toBeNull();

		viewer.setAttribute("data-tp-markdown-rendered", "");
		invoke<void>(element, "renderPageNavigation", "/docs/two.md");
		expect(
			output.querySelector('tp-toolbar[role="navigation"]'),
		).not.toBeNull();
		invoke<void>(
			element,
			"appendPageNavigationToMultiPages",
			viewer,
			document.createElement("tp-toolbar"),
			"html",
		);
		expect(viewer.lastElementChild?.tagName).toBe("TP-TOOLBAR");
	});

	it("scrolls to encoded fragments before and after renderer completion", () => {
		const element = new TpMarkupMultiPages();
		const content = document.createElement("main");
		const target = document.createElement("h2");
		target.id = "a:b";
		target.scrollIntoView = vi.fn();
		content.append(target);
		setInternal(element, "contentElement", content);
		setInternal(element, "currentHref", "/docs/page.md");

		invoke<void>(element, "scrollToFragment", "");
		invoke<void>(element, "scrollToFragment", "#a%3Ab");
		expect(target.scrollIntoView).toHaveBeenCalledOnce();
		expect(invoke<string>(element, "escapeCssIdentifier", "a:b")).toContain(
			"\\:",
		);

		const viewer = document.createElement("tp-markdown");
		content.replaceChildren(viewer);
		const scroll = vi.fn();
		setInternal(element, "scrollToFragment", scroll);
		invoke<void>(element, "scrollToFragmentAfterRender", "");
		invoke<void>(element, "scrollToFragmentAfterRender", "#later");
		viewer.dispatchEvent(new CustomEvent("tp-markdown-rendered"));
		expect(scroll).toHaveBeenCalledWith("#later");
		viewer.setAttribute("data-tp-markdown-rendered", "");
		invoke<void>(element, "scrollToFragmentAfterRender", "#now");
		expect(scroll).toHaveBeenCalledWith("#now");
	});

	it("updates page-level SEO metadata for every markup language", () => {
		const element = new TpMarkupMultiPages();
		element.label = "tp-components";

		invoke<void>(
			element,
			"updateDocumentMetadata",
			"/docs/guide.md",
			"# Markdown title\n\nA concise Markdown description.",
		);
		expect(document.title).toBe("Markdown title · tp-components");
		expect(
			document.head.querySelector<HTMLMetaElement>('meta[name="description"]')
				?.content,
		).toBe("A concise Markdown description.");

		expect(
			invoke<string>(
				element,
				"extractDocumentTitle",
				"/docs/guide.adoc",
				"= AsciiDoc title\n\nText.",
			),
		).toBe("AsciiDoc title");
		expect(
			invoke<string>(
				element,
				"extractDocumentTitle",
				"/docs/guide.rst",
				"reStructuredText title\n======================\n\nText.",
			),
		).toBe("reStructuredText title");
		expect(
			invoke<string>(
				element,
				"extractDocumentTitle",
				"/docs/guide.html",
				"<title>Fallback</title><h1>HTML title</h1>",
			),
		).toBe("HTML title");
		expect(
			invoke<string>(
				element,
				"extractDocumentTitle",
				"/docs/components/code-editor/index.md",
				'# <tp-icon name="code-editor" library="components" size="1.25em"></tp-icon> Code editor',
			),
		).toBe("Code editor");

		invoke<void>(
			element,
			"updateDocumentMetadata",
			"/docs/missing.md",
			"# Page not found",
		);
		expect(
			invoke<string>(
				element,
				"extractDocumentDescription",
				" ".repeat(170),
				"Fallback",
			).length,
		).toBeLessThanOrEqual(160);

		const nested = new TpMarkupMultiPages();
		document.body.append(element);
		element.append(nested);
		invoke<void>(
			nested,
			"updateDocumentMetadata",
			"/missing.md",
			"# Nested error",
		);
		expect(document.title).toBe("Page not found · tp-components");
	});
});

it("keeps raw HTML detached until its component definitions are ready", async () => {
	const loader = await import("../../tp-loader.js");
	let finish = () => {};
	const gate = new Promise<void>((resolve) => {
		finish = resolve;
	});
	const load = vi
		.spyOn(loader, "loadUsedTpComponents")
		.mockImplementationOnce(async (root) => {
			expect((root as HTMLElement).isConnected).toBe(false);
			await gate;
		});
	const element = new TpMarkupMultiPages();
	const viewer = invoke<HTMLElement>(
		element,
		"createMarkupViewer",
		"/docs/test.html",
		"<h1>Ready</h1>",
	);
	let ready = false;
	const prepared = invoke<Promise<HTMLElement>>(
		element,
		"prepareHtmlViewer",
		viewer,
	).then((value) => {
		ready = true;
		return value;
	});
	await vi.waitFor(() => expect(load).toHaveBeenCalledWith(viewer));
	expect(ready).toBe(false);
	finish();
	expect(await prepared).toBe(viewer);
	load.mockRestore();
});

it("waits for detached mathematical content before presenting an HTML page", async () => {
	const { TpMath } = await import("../math/math.js");
	const loader = await import("../../tp-loader.js");
	const load = vi.spyOn(loader, "loadUsedTpComponents").mockResolvedValueOnce();
	let finish = () => {};
	const gate = new Promise<void>((resolve) => {
		finish = resolve;
	});
	const math = vi
		.spyOn(TpMath, "prepare")
		.mockImplementationOnce(async (root) => {
			expect(root.isConnected).toBe(false);
			await gate;
		});
	const element = new TpMarkupMultiPages();
	const viewer = invoke<HTMLElement>(
		element,
		"createMarkupViewer",
		"/docs/formula.html",
		"<p>A formula: <tp-math>x^2</tp-math>.</p>",
	);
	let ready = false;
	const prepared = invoke<Promise<HTMLElement>>(
		element,
		"prepareHtmlViewer",
		viewer,
	).then(() => {
		ready = true;
	});
	await vi.waitFor(() => expect(math).toHaveBeenCalledWith(viewer));
	expect(ready).toBe(false);
	finish();
	await prepared;
	expect(ready).toBe(true);
	math.mockRestore();
	load.mockRestore();
});
