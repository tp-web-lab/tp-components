import { afterEach, describe, expect, it, vi } from "vitest";
import "./markup-multi-slides.js";
import "../menu/menu.js";
import "../latex-multi-slides/latex-multi-slides.js";
import "../html-multi-slides/html-multi-slides.js";
import "../markdown-multi-slides/markdown-multi-slides.js";
import "../asciidoc-multi-slides/asciidoc-multi-slides.js";
import "../restructuredtext-multi-slides/restructuredtext-multi-slides.js";
import { renderMarkdownToHtml } from "../markdown/markdown.js";
import type { TpNumberfield } from "../numberfield/numberfield.js";

function invoke(target: object, name: string, event: Event): void {
	const handler = Reflect.get(target, name) as (value: Event) => void;
	handler.call(target, event);
}

describe("<tp-markup-multi-slides>", () => {
	afterEach(() => {
		document.body.innerHTML = "";
		window.history.replaceState(null, "", "/");
		vi.restoreAllMocks();
	});

	it.each([
		"tp-markup-multi-slides",
		"tp-markdown-multi-slides",
		"tp-asciidoc-multi-slides",
		"tp-html-multi-slides",
		"tp-latex-multi-slides",
		"tp-restructuredtext-multi-slides",
	])(
		"provides presentation modes and current-note controls in %s",
		async (tag) => {
			vi.spyOn(globalThis, "fetch").mockImplementation(
				async () => new Response("", { status: 404 }),
			);
			const deck = document.createElement(tag);
			document.body.append(deck);
			await new Promise((resolve) => setTimeout(resolve, 200));
			const menu = deck.querySelector("[data-slide-mode-menu]");
			expect(menu).not.toBeNull();
			const select = (selector: string) =>
				menu?.querySelector<HTMLElement>(selector)?.click();
			expect(menu?.querySelector('[aria-current="true"]')?.textContent).toBe(
				"Manual",
			);
			select('[data-mode="timing"]');
			expect(deck.getAttribute("auto")).toBe("timing");
			select('[data-mode="notes"]');
			expect(deck.getAttribute("auto")).toBe("notes");
			select('[data-mode="manual"]');
			expect(deck.hasAttribute("auto")).toBe(false);
			const noteItem = menu?.querySelector('[data-action="toggle-note"]');
			expect(noteItem?.getAttribute("aria-disabled")).toBe("true");
			const note = document.createElement("tp-slide-note");
			deck
				.querySelector(".tp-markup-multi-pages-content")
				?.replaceChildren(note);
			await new Promise((resolve) => setTimeout(resolve, 20));
			expect(noteItem?.getAttribute("aria-disabled")).toBe("false");
			select('[data-action="toggle-note"]');
			expect(note.hasAttribute("open")).toBe(true);
			expect(noteItem?.getAttribute("aria-expanded")).toBe("true");
			select('[data-action="toggle-note"]');
			expect(note.hasAttribute("open")).toBe(false);
			note.remove();
			await new Promise((resolve) => setTimeout(resolve, 20));
			expect(noteItem?.getAttribute("aria-disabled")).toBe("true");
			expect(deck.querySelectorAll("[data-slide-mode-menu]")).toHaveLength(1);
		},
	);

	it("restores the URL mode and retains other URL parameters when changing it", async () => {
		vi.spyOn(globalThis, "fetch").mockImplementation(
			async () => new Response("", { status: 404 }),
		);
		window.history.replaceState(
			{ retained: true },
			"",
			"/examples/demo/?mode=manual&theme=dark",
		);
		const deck = document.createElement("tp-markup-multi-slides");
		deck.setAttribute("auto", "notes");
		deck.setAttribute("repository", "./docs");
		document.body.append(deck);
		expect(deck.auto).toBe("");
		expect(Reflect.get(deck, "repositoryBasePath")).toBe(
			"/examples/demo/docs/",
		);
		await new Promise((resolve) => setTimeout(resolve, 200));
		deck
			.querySelector<HTMLElement>('[data-slide-mode-menu] [data-mode="timing"]')
			?.click();
		const url = new URL(document.URL);
		expect(url.searchParams.get("mode")).toBe("timing");
		expect(url.searchParams.get("theme")).toBe("dark");
		expect(window.history.state).toEqual({ retained: true });
		expect(deck.auto).toBe("timing");
		deck.setAttribute("repository", "../slides");
		expect(Reflect.get(deck, "repositoryBasePath")).toBe("/examples/slides/");
	});

	it.each([
		[
			"tp-html-multi-slides",
			"html",
			"<h1>Title</h1><figure><figcaption>Map</figcaption></figure>",
		],
		["tp-markdown-multi-slides", "md", "# Title"],
		["tp-markup-multi-slides", "md", "# Title"],
		["tp-asciidoc-multi-slides", "adoc", "[discrete]\n= Title"],
		[
			"tp-latex-multi-slides",
			"tex",
			"\\documentclass{report}\n\\begin{document}\n\\chapter*{Title}\n\\end{document}",
		],
		[
			"tp-restructuredtext-multi-slides",
			"rst",
			".. heading-level:: 1\n\nTitle\n=====",
		],
	] as const)(
		"continues numbering when entering and revisiting slides in %s",
		async (tag, extension, source) => {
			const first = `first.${extension}`;
			const second = `second.${extension}`;
			const files = new Map([
				[
					`sidebar.${extension}`,
					{
						html: '<ul><li><a href="first.html">First</a></li><li><a href="second.html">Second</a></li></ul>',
						md: "- [First](first.md)\n- [Second](second.md)",
						adoc: "* link:first.adoc[First]\n* link:second.adoc[Second]",
						tex: "\\usepackage{hyperref}\n\\begin{itemize}\n\\item \\href{first.tex}{First}\n\\item \\href{second.tex}{Second}\n\\end{itemize}",
						rst: "* `First <first.rst>`_\n* `Second <second.rst>`_",
					}[extension],
				],
				[first, source.replace("Title", "First")],
				[second, source.replace("Title", "Later")],
			]);
			if (extension === "html")
				files.set(
					first,
					`${files.get(first)}<p data-slide-step="4">Details</p>`,
				);
			vi.spyOn(globalThis, "fetch").mockImplementation(async (input) => {
				const body = files.get(String(input).split("/").pop() ?? "");
				return new Response(body, { status: body === undefined ? 404 : 200 });
			});
			window.history.replaceState(null, "", `/#/${second}`);
			const deck = document.createElement(tag);
			deck.setAttribute("repository", "/slides");
			if (extension === "rst") {
				// Published reStructuredText decks can use HTML generated at build time.
				files.set(
					"sidebar.html",
					'<ul><li><a href="first.rst">First</a></li><li><a href="second.rst">Second</a></li></ul>',
				);
				files.set("first.html", "<h1>First</h1>");
				files.set("second.html", "<h1>Later</h1>");
				deck.setAttribute(
					"data-tp-prerendered",
					JSON.stringify({
						"/slides/sidebar.rst": "/slides/sidebar.html",
						"/slides/first.rst": "/slides/first.html",
						"/slides/second.rst": "/slides/second.html",
					}),
				);
			}
			deck.setAttribute(
				"numbering",
				'{"section":{"start":5},"figure":{"within":false}}',
			);
			document.body.append(deck);
			const heading = () => deck.querySelector("main h1")?.textContent;
			await vi.waitFor(() => expect(heading()).toBe("6 Later"));
			if (extension === "html")
				expect(deck.querySelector("main figcaption")?.textContent).toBe(
					"Figure 2. Map",
				);
			expect(deck.rewindProgress()).toBe(true);
			await vi.waitFor(() => expect(heading()).toBe("5 First"));
			if (extension === "html") {
				const detail = deck.querySelector("main [data-slide-step]");
				expect(detail?.textContent).toBe("Details");
				expect(detail?.hasAttribute("aria-hidden")).toBe(false);
				expect(deck.rewindProgress()).toBe(true);
				expect(detail?.getAttribute("aria-hidden")).toBe("true");
				expect(deck.rewindProgress()).toBe(false);
				expect(deck.advanceProgress()).toBe(true);
				expect(detail?.hasAttribute("aria-hidden")).toBe(false);
			}
			expect(deck.advanceProgress()).toBe(true);
			await vi.waitFor(() => expect(heading()).toBe("6 Later"));
			if (extension === "html")
				expect(deck.querySelector("main figcaption")?.textContent).toBe(
					"Figure 2. Map",
				);
		},
	);

	it("reuses multi-pages loading and replaces page links with slide controls", async () => {
		vi.spyOn(globalThis, "fetch").mockImplementation(async (input) => {
			const url = String(input);
			if (url.endsWith("/sidebar.md")) {
				return new Response("- [One](one.md)\n- [Two](two.adoc)", {
					status: 200,
					headers: { "content-type": "text/markdown" },
				});
			}
			if (url.endsWith("/cover.md")) {
				return new Response("# Cover", {
					status: 200,
					headers: { "content-type": "text/markdown" },
				});
			}
			if (url.endsWith("/one.md")) {
				return new Response("# One", {
					status: 200,
					headers: { "content-type": "text/markdown" },
				});
			}
			if (url.endsWith("/two.adoc")) {
				return new Response("= Two", {
					status: 200,
					headers: { "content-type": "text/asciidoc" },
				});
			}
			return new Response("", { status: 404 });
		});

		window.history.replaceState(null, "", "/#/one.md");
		const presentation = document.createElement("tp-markup-multi-slides");
		presentation.setAttribute("repository", "/presentation");
		document.body.append(presentation);

		for (
			let attempt = 0;
			attempt < 50 &&
			presentation.querySelector(".tp-markup-multi-slides-navigation") === null;
			attempt += 1
		) {
			await new Promise((resolve) => setTimeout(resolve, 10));
		}

		expect(presentation.querySelector("tp-toolbar")).not.toBeNull();
		expect(presentation.querySelector("tp-splitter")).not.toBeNull();
		expect(
			presentation.querySelector(".tp-markup-multi-pages-page-nav"),
		).toBeNull();
		expect(
			presentation.querySelector(".tp-markup-multi-slides-navigation")
				?.parentElement,
		).toBe(presentation.querySelector("tp-splitter"));
		expect(
			presentation.querySelector<HTMLInputElement>(
				'.tp-markup-multi-slides-navigation input[type="range"]',
			)?.value,
		).toBe("1");
		expect(
			presentation.querySelector(".tp-markup-multi-slides-counter")
				?.textContent,
		).toBe("1/2");
		expect(
			presentation.querySelectorAll(
				".tp-markup-multi-slides-controls > tp-icon-button",
			),
		).toHaveLength(2);

		const controller = presentation.querySelector<
			HTMLElementTagNameMap["tp-control"]
		>('[data-slide-direction="next"] + tp-control');
		if (!controller) throw new Error("Missing slide controllers");
		expect(controller.nextElementSibling?.localName).toBe("tp-slide-control");
		expect(controller.value).toBe("");
		expect(controller.querySelector("tp-fullscreen")).toBeNull();
		expect(document.querySelector(controller.anchor)).toBe(presentation);
		await vi.waitFor(() =>
			expect(
				controller.querySelector("tp-dropdown")?.getAttribute("placement"),
			).toBe("top"),
		);
		controller.value = "theme";
		expect(controller.querySelector("tp-theme")?.getAttribute("anchor")).toBe(
			controller.anchor,
		);
		const slider = presentation.querySelector<TpNumberfield>(
			".tp-markup-multi-slides-navigation tp-numberfield",
		);
		expect(slider?.range).toBe(true);
		expect(slider?.clearable).toBe(false);
		expect(slider?.min).toBe("1");
		expect(slider?.max).toBe("2");
		const native = slider?.querySelector("input");
		if (!native) throw new Error("Missing slide slider");
		expect(native.list).toBe(
			presentation.querySelector(".tp-markup-multi-slides-navigation datalist"),
		);
		expect(
			Array.from(native.list?.options ?? [], (option) => option.value),
		).toEqual(["1", "2"]);
		native.value = "2";
		native.dispatchEvent(new Event("input", { bubbles: true }));
		await vi.waitFor(() =>
			expect(
				presentation.querySelector(".tp-markup-multi-slides-counter")
					?.textContent,
			).toBe("2/2"),
		);
		expect(
			presentation.querySelector(
				".tp-markup-multi-slides-navigation tp-numberfield",
			),
		).toBe(slider);
		expect(
			presentation.querySelector(
				".tp-markup-multi-slides-controls > tp-control",
			),
		).toBe(controller);
		expect(controller.value).toBe("theme");
		native.value = "1";
		native.dispatchEvent(new Event("input", { bubbles: true }));
		await vi.waitFor(() =>
			expect(
				presentation.querySelector(".tp-markup-multi-slides-counter")
					?.textContent,
			).toBe("1/2"),
		);

		document.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowRight" }));
		for (
			let attempt = 0;
			attempt < 50 &&
			presentation.querySelector(".tp-markup-multi-slides-counter")
				?.textContent !== "2/2";
			attempt += 1
		) {
			await new Promise((resolve) => setTimeout(resolve, 10));
		}
		expect(
			presentation.querySelector(".tp-markup-multi-slides-counter")
				?.textContent,
		).toBe("2/2");

		document.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowLeft" }));
		for (
			let attempt = 0;
			attempt < 50 &&
			presentation.querySelector(".tp-markup-multi-slides-counter")
				?.textContent !== "1/2";
			attempt += 1
		) {
			await new Promise((resolve) => setTimeout(resolve, 10));
		}
		expect(
			presentation.querySelector(".tp-markup-multi-slides-counter")
				?.textContent,
		).toBe("1/2");

		const content = presentation.querySelector<HTMLElement>(
			".tp-markup-multi-pages-content",
		);
		const firstStep = document.createElement("p");
		firstStep.dataset.slideStep = "1";
		const secondStep = document.createElement("p");
		secondStep.dataset.slideStep = "2";
		content?.append(firstStep, secondStep);
		await new Promise((resolve) => setTimeout(resolve, 10));
		expect(firstStep.hasAttribute("data-slide-fragment-hidden")).toBe(true);
		expect(secondStep.hasAttribute("data-slide-fragment-hidden")).toBe(true);
		expect(firstStep.getAttribute("aria-hidden")).toBe("true");

		const position = () =>
			presentation.querySelector(".tp-markup-multi-slides-counter")
				?.textContent;
		expect(position()).toBe("1.1/2");
		const modes = document.createElement("tp-menu");
		modes.setAttribute("orientation", "horizontal");
		modes.innerHTML = "<ul><li>Manual</li><li>Narration</li></ul>";
		document.body.append(modes);
		const modeItem = modes.querySelector("li");
		for (const key of ["ArrowRight", "ArrowLeft", "Enter", " "]) {
			modeItem?.dispatchEvent(
				new KeyboardEvent("keydown", { key, bubbles: true, cancelable: true }),
			);
		}
		expect(firstStep.hasAttribute("data-slide-fragment-hidden")).toBe(true);
		expect(secondStep.hasAttribute("data-slide-fragment-hidden")).toBe(true);
		modes.remove();

		presentation
			.querySelector<HTMLElement>('[data-slide-direction="next"]')
			?.click();
		expect(firstStep.hasAttribute("data-slide-fragment-hidden")).toBe(false);
		expect(firstStep.hasAttribute("aria-hidden")).toBe(false);
		expect(secondStep.hasAttribute("data-slide-fragment-hidden")).toBe(true);

		document.dispatchEvent(new KeyboardEvent("keydown", { key: " " }));
		expect(position()).toBe("1.3/2");
		expect(secondStep.hasAttribute("data-slide-fragment-hidden")).toBe(false);

		document.dispatchEvent(new KeyboardEvent("keydown", { key: "Backspace" }));
		expect(position()).toBe("1.2/2");
		expect(secondStep.hasAttribute("data-slide-fragment-hidden")).toBe(true);

		content?.dispatchEvent(
			new MouseEvent("contextmenu", { bubbles: true, cancelable: true }),
		);
		expect(firstStep.hasAttribute("data-slide-fragment-hidden")).toBe(true);

		document.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter" }));
		presentation
			.querySelector<HTMLElement>('[data-slide-direction="next"]')
			?.click();
		presentation
			.querySelector<HTMLElement>('[data-slide-direction="next"]')
			?.click();
		for (
			let attempt = 0;
			attempt < 50 &&
			presentation.querySelector(".tp-markup-multi-slides-counter")
				?.textContent !== "2/2";
			attempt += 1
		) {
			await new Promise((resolve) => setTimeout(resolve, 10));
		}
		expect(
			presentation.querySelector(".tp-markup-multi-slides-counter")
				?.textContent,
		).toBe("2/2");
	});

	it("renders an empty multi-pages Markdown directive", async () => {
		const html = await renderMarkdownToHtml(
			'::: tp-markup-multi-pages { repository="/docs/components/markup-multi-pages/docs" }\n:::',
		);
		expect(html).toContain("<tp-markup-multi-pages");
		expect(html).toContain(
			'repository="/docs/components/markup-multi-pages/docs"',
		);
	});

	it.each([
		"tp-html-multi-slides",
		"tp-markdown-multi-slides",
		"tp-asciidoc-multi-slides",
		"tp-restructuredtext-multi-slides",
	] as const)("shares the non-clearable number slider with %s", (tag) => {
		const presentation = document.createElement(tag);
		presentation.innerHTML =
			'<div class="tp-markup-multi-pages"><aside class="tp-markup-multi-pages-sidebar"><a href="#one" aria-current="page">One</a><a href="#two">Two</a></aside></div>';
		const sync = Reflect.get(presentation, "syncNavigation") as () => void;
		sync.call(presentation);
		const slider = presentation.querySelector("tp-numberfield");
		expect(slider?.range).toBe(true);
		expect(slider?.clearable).toBe(false);
		expect(slider?.value).toBe("1");
		expect(slider?.min).toBe("1");
		expect(slider?.max).toBe("2");
		expect(slider?.getAttribute("aria-label")).toBe("Current slide");
		const ticks = presentation.querySelector("datalist");
		expect(ticks?.id).toBe(slider?.list);
		expect(ticks?.options.length).toBe(2);
		presentation
			.querySelector(".tp-markup-multi-pages-sidebar")
			?.insertAdjacentHTML("beforeend", '<a href="#three">Three</a>');
		sync.call(presentation);
		expect(ticks?.options.length).toBe(3);
		expect(slider?.max).toBe("3");
	});

	it.each([
		"tp-markup-multi-slides",
		"tp-html-multi-slides",
		"tp-markdown-multi-slides",
		"tp-asciidoc-multi-slides",
		"tp-restructuredtext-multi-slides",
	] as const)("inherits opt-in auto and validated step timing in %s", (tag) => {
		const presentation = document.createElement(tag);
		expect(presentation.auto).toBe("");
		expect(presentation.timing).toBe(5000);
		presentation.setAttribute("auto", "notes");
		expect(presentation.auto).toBe("notes");
		presentation.auto = "timing";
		expect(presentation.getAttribute("auto")).toBe("timing");
		presentation.timing = 1250;
		expect(presentation.timing).toBe(1250);
		for (const value of ["0", "-1", "NaN", "Infinity", "1.5", "2147483648"]) {
			presentation.setAttribute("timing", value);
			expect(presentation.timing).toBe(5000);
		}
		presentation.setAttribute("auto", "unknown");
		expect(presentation.auto).toBe("");
		presentation.auto = "";
		expect(presentation.hasAttribute("auto")).toBe(false);
	});

	it("preserves slide progression attributes on standard Markdown directives", async () => {
		const html = await renderMarkdownToHtml(`::: p {data-slide-step="6"}
The last slide is intentionally missing to test that the \`slide-not-found\` file is used.
:::`);

		expect(html).toContain('<p data-slide-step="6">');
		expect(html).toContain("<code>slide-not-found</code>");
		const root = document.createElement("div");
		root.innerHTML = html;
		expect(root.querySelector('[data-slide-step="6"]')?.textContent).toContain(
			"The last slide is intentionally missing",
		);
	});

	it("leaves unrelated keys and interactive pointer targets untouched", () => {
		const presentation = document.createElement("tp-markup-multi-slides");
		const content = document.createElement("main");
		content.className = "tp-markup-multi-pages-content";
		const button = document.createElement("button");
		content.append(button);
		presentation.append(content);

		const escapeEvent = new KeyboardEvent("keydown", {
			key: "Escape",
			cancelable: true,
		});
		invoke(presentation, "handleKeydown", escapeEvent);
		expect(escapeEvent.defaultPrevented).toBe(false);

		const keyboard = new KeyboardEvent("keydown", {
			key: "ArrowRight",
			cancelable: true,
		});
		Object.defineProperty(keyboard, "target", { value: button });
		invoke(presentation, "handleKeydown", keyboard);
		expect(keyboard.defaultPrevented).toBe(false);

		for (const name of ["handleProgressClick", "handleProgressContextMenu"]) {
			const outside = new MouseEvent(
				name === "handleProgressClick" ? "click" : "contextmenu",
				{
					cancelable: true,
				},
			);
			Object.defineProperty(outside, "target", {
				value: document.createElement("div"),
			});
			invoke(presentation, name, outside);
			expect(outside.defaultPrevented).toBe(false);

			const interactive = new MouseEvent("click", { cancelable: true });
			Object.defineProperty(interactive, "target", { value: button });
			invoke(presentation, name, interactive);
			expect(interactive.defaultPrevented).toBe(false);
		}
	});
});
