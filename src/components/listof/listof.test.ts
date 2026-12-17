import { afterEach, expect, it, vi } from "vitest";
import "./listof.js";
import "../ref/ref.js";

const settle = async () => {
	await Promise.resolve();
	await Promise.resolve();
	await Promise.resolve();
};
afterEach(() => document.body.replaceChildren());

it("lists matching labelled elements in document order and preserves their anchors", async () => {
	document.body.innerHTML = `<main><tp-listof selector="figure, table, section"></tp-listof><figure id="first"><figcaption>Figure one</figcaption></figure><table><caption>Results</caption></table><section title="Title" label="Other"></section><section label="Label"></section><section ref="ref-only"></section><section caption="Caption"></section><section figcaption="Figcaption"></section><section>No name</section><article><figure title="Nested"></figure></article></main>`;
	await settle();
	const links = Array.from(document.querySelectorAll("tp-listof li a"));
	expect(links.map((e) => e.textContent)).toEqual([
		"Figure one",
		"Results",
		"Title",
		"Label",
		"ref-only",
		"Caption",
		"Figcaption",
	]);
	expect(links[0]?.getAttribute("href")).toBe("#first");
	for (const link of links)
		expect(
			document.getElementById(
				decodeURIComponent(link.getAttribute("href")?.slice(1) ?? ""),
			),
		).not.toBeNull();
});

it("uses heading text when an example has no explicit label", async () => {
	document.body.innerHTML = `<main><h3 class="example" id="inline">Inline <em>elements</em></h3><h3 class="example" label="Short">Long title</h3><tp-listof selector=".example"></tp-listof></main>`;
	await settle();
	const links = Array.from(document.querySelectorAll("tp-listof a"));
	expect(links.map((link) => link.textContent)).toEqual([
		"Inline elements",
		"Short",
	]);
	expect(links[0]?.getAttribute("href")).toBe("#inline");
});

it("renders full hidden definitions and updates copies after edits", async () => {
	document.body.innerHTML = `<div data-tp-reference-scope><tp-listof selector="tp-note, tp-biblio, tp-glossary"></tp-listof><tp-note ref="n"><p id="unique">A <strong>note</strong></p></tp-note><tp-biblio ref="b">Book</tp-biblio><tp-glossary ref="g" title="Term">Definition</tp-glossary></div>`;
	await settle();
	const list = document.querySelector("tp-listof");
	expect(list?.querySelectorAll("ol > li, dl > dd")).toHaveLength(3);
	expect(list?.querySelector("li strong")?.textContent).toBe("note");
	expect(document.querySelectorAll("#unique")).toHaveLength(1);
	const note = document.querySelector("tp-note");
	if (!note) throw new Error("Missing note");
	note.innerHTML = "<p>Updated</p>";
	await settle();
	expect(list?.textContent).toContain("Updated");
	note.remove();
	await settle();
	expect(list?.querySelectorAll("ol > li, dl > dd")).toHaveLength(2);
});

it("handles selectors, late additions, labels and list removal without selecting its own output", async () => {
	document.body.innerHTML =
		'<div data-tp-reference-scope><tp-listof selector="[title]"></tp-listof></div>';
	const list = document.querySelector("tp-listof");
	if (!list) throw new Error("Missing list");
	const target = document.createElement("div");
	target.title = "Added";
	list.parentElement?.append(target);
	await settle();
	expect(list.textContent).toBe("Added");
	target.title = "Changed";
	await settle();
	expect(list.textContent).toBe("Changed");
	list.selector = "[";
	await settle();
	expect(list.hasAttribute("data-invalid-selector")).toBe(true);
	expect(list.querySelectorAll("li")).toHaveLength(0);
	list.selector = "*";
	await settle();
	expect(list.querySelectorAll("li")).toHaveLength(1);
	expect(list.hasAttribute("data-invalid-selector")).toBe(false);
	list.selector = "";
	expect(list.querySelectorAll("li")).toHaveLength(0);
	list.remove();
	list.selector = "[title]";
	document.querySelector("[data-tp-reference-scope]")?.append(list);
	await settle();
	expect(list.textContent).toBe("Changed");
});

it("preserves documentation hash routes when following a generated link", async () => {
	const previous = window.location.hash;
	try {
		window.location.hash = "#/chapter.md";
		document.body.innerHTML =
			'<main><tp-listof selector="figure"></tp-listof><figure id="chart" title="Chart"></figure></main>';
		await settle();
		const target = document.querySelector("figure");
		if (!target) throw new Error("Missing figure");
		const scroll = vi.fn();
		target.scrollIntoView = scroll;
		const link = document.querySelector<HTMLAnchorElement>("tp-listof a");
		expect(link?.getAttribute("href")).toBe("#/chapter.md#chart");
		link?.click();
		expect(window.location.hash).toBe("#/chapter.md#chart");
		expect(scroll).toHaveBeenCalledWith({ block: "start" });
	} finally {
		window.location.hash = previous;
	}
});

it("sorts bibliography and glossary terms alphabetically in description lists", async () => {
	document.body.innerHTML = `<main><tp-listof selector="tp-biblio"></tp-listof><tp-listof selector="tp-glossary"></tp-listof><tp-biblio ref="zulu" title="AAA"><p>Last book</p></tp-biblio><tp-biblio ref="alpha" title="ZZZ"><p>First book</p></tp-biblio><tp-glossary ref="symbole-02" title="Zebra"><span slot="label">Zebra<tp-math value="z"></tp-math></span>Animal</tp-glossary><tp-glossary ref="symbole-17" title="apple">Fruit</tp-glossary></main>`;
	await settle();
	expect(
		Array.from(
			document.querySelectorAll(".tp-listof-biblio > dt"),
			(e) => e.textContent,
		),
	).toEqual(["alpha", "zulu"]);
	expect(
		Array.from(
			document.querySelectorAll(".tp-listof-biblio > dd"),
			(e) => e.textContent,
		),
	).toEqual(["First book", "Last book"]);
	expect(
		Array.from(
			document.querySelectorAll(".tp-listof-glossary > dt"),
			(e) => e.textContent,
		),
	).toEqual(["apple", "Zebra"]);
	expect(
		document
			.querySelector(".tp-listof-glossary dt tp-math")
			?.getAttribute("value"),
	).toBe("z");
	expect(
		document.querySelector('.tp-listof-glossary dd [slot="label"]'),
	).toBeNull();
	const entry = document.querySelector("tp-biblio[ref=zulu]");
	entry?.setAttribute("ref", "aardvark");
	await settle();
	expect(
		Array.from(
			document.querySelectorAll(".tp-listof-biblio > dt"),
			(e) => e.textContent,
		),
	).toEqual(["aardvark", "alpha"]);
	const list = document.querySelector("tp-listof");
	if (!list) throw new Error("Missing list");
	list.selector = "tp-glossary";
	await settle();
	expect(list.querySelector(".tp-listof-biblio")).toBeNull();
	expect(list.querySelectorAll("dl > dt")).toHaveLength(2);
});

it("preserves note numbering when a selector lists only part of the notes", async () => {
	document.body.innerHTML =
		'<main><tp-ref href="^a"></tp-ref><tp-ref href="^b"></tp-ref><tp-note ref="b" class="selected">Second</tp-note><tp-note ref="a">First</tp-note><tp-listof selector="tp-note.selected"></tp-listof></main>';
	await settle();
	expect(
		document.querySelector<HTMLLIElement>("tp-listof ol > li")?.value,
	).toBe(2);
});

it("preserves explicit book note numbers in references and lists", async () => {
	document.body.innerHTML =
		'<main><tp-ref href="^chapter-15"></tp-ref><tp-note ref="chapter-15" number="15">Original note</tp-note><tp-listof selector="tp-note"></tp-listof></main>';
	await settle();
	expect(document.querySelector("tp-ref tp-button")?.textContent).toBe("[15]");
	expect(document.querySelector("tp-listof li")?.getAttribute("value")).toBe(
		"15",
	);
	document.querySelector("tp-note")?.setAttribute("number", "0");
	await settle();
	expect(document.querySelector("tp-listof li")?.getAttribute("value")).toBe(
		"1",
	);
});

it("renders multiple labelled index cross-references and retains unresolved wording", async () => {
	const targets = JSON.stringify([
		{ ref: "a", label: "Original A" },
		{ ref: "b", label: "Original B" },
		{ ref: "missing", label: "Missing original" },
	]).replaceAll('"', "&quot;");
	document.body.innerHTML = `<main><tp-index ref="entry" title="Entry" see="${targets}"></tp-index><tp-index ref="a" title="A"></tp-index><tp-index ref="b" title="B"></tp-index><tp-listof selector="tp-index"></tp-listof></main>`;
	await settle();
	const text = document.querySelector("tp-listof")?.textContent;
	expect(text).toContain("Original A");
	expect(text).toContain("Original B");
	expect(text).toContain("Missing original");
});

it("lists numbered equations with their formulas and original anchors", async () => {
	document.body.innerHTML = `<main lang="fr">
		<tp-equanum id="eq-W1-1" ref="eq-W1-1" data-series="web" number="W1.1"><tp-math value="a=b"></tp-math></tp-equanum>
		<tp-equanum id="eq-1-1" ref="eq-1-1" data-series="pdf" number="1.1" label="Vitesse de la lumière"><tp-math value="v=c/n"></tp-math></tp-equanum>
		<tp-listof selector="tp-equanum[data-series]"></tp-listof>
	</main>`;
	await settle();
	const links = [...document.querySelectorAll("tp-listof li a")];
	expect(links.map((link) => link.textContent)).toEqual([
		"Équation (W1.1)",
		"1.1 Vitesse de la lumière",
	]);
	expect(links.map((link) => link.getAttribute("href"))).toEqual([
		"#eq-W1-1",
		"#eq-1-1",
	]);
	expect(
		[...document.querySelectorAll("tp-listof tp-math")].map((math) =>
			math.getAttribute("value"),
		),
	).toEqual(["a=b", "v=c/n"]);
});

it("links folded and open post-its by heading", async () => {
	document.body.innerHTML = `<main>
		<tp-post-it lite heading="History">First note</tp-post-it>
		<tp-post-it heading="Context">Second note</tp-post-it>
		<tp-listof selector="tp-post-it"></tp-listof>
	</main>`;
	await settle();
	const links = [
		...document.querySelectorAll<HTMLAnchorElement>("tp-listof li a"),
	];
	expect(links.map((link) => link.textContent)).toEqual(["History", "Context"]);
	const notes = document.querySelectorAll("tp-post-it");
	for (const [i, link] of links.entries()) {
		expect(document.getElementById(link.hash.slice(1))).toBe(notes[i]);
	}
});

it("opens a folded post-it before scrolling and keeps it open on repeated visits", async () => {
	await import("../post-it/post-it.js");
	const previous = window.location.href;
	try {
		document.body.innerHTML =
			'<main><tp-post-it lite heading="History">Text</tp-post-it><tp-listof selector="tp-post-it"></tp-listof></main>';
		await settle();
		const note = document.querySelector("tp-post-it");
		const link = document.querySelector<HTMLAnchorElement>("tp-listof a");
		if (!note || !link) throw new Error("Missing post-it or list link");
		const toggled = vi.fn();
		note.addEventListener("tp-post-it-toggle", toggled);
		const scroll = vi.fn(() => note.lite);
		note.scrollIntoView = scroll;
		link.click();
		expect(scroll).toHaveReturnedWith(false);
		expect(
			note.querySelector("[data-post-it-content]")?.hasAttribute("hidden"),
		).toBe(false);
		link.click();
		expect(note.lite).toBe(false);
		expect(toggled).toHaveBeenCalledTimes(1);
	} finally {
		history.replaceState(null, "", previous);
	}
});

it("opens the selected post-it before delegating navigation to the book reader", async () => {
	await import("../post-it/post-it.js");
	document.body.innerHTML = `<main class="tp-markup-multi-pages-host">
		<tp-post-it lite heading="History">First</tp-post-it>
		<tp-post-it lite heading="Context">Second</tp-post-it>
		<tp-listof selector="tp-post-it"></tp-listof>
	</main>`;
	await settle();
	const reader = document.querySelector("main");
	const [first, second] = document.querySelectorAll("tp-post-it");
	const link = document.querySelectorAll<HTMLAnchorElement>("tp-listof a")[1];
	if (!reader || !first || !second || !link)
		throw new Error("Missing reader content");
	const navigateToFragment = vi.fn(() => second.lite);
	Object.assign(reader, { navigateToFragment });
	const scroll = vi.fn();
	second.scrollIntoView = scroll;
	link.click();
	await new Promise(requestAnimationFrame);
	expect(scroll).toHaveBeenCalledWith({ block: "start", behavior: "instant" });
	expect(document.activeElement).toBe(
		second.querySelector("[data-post-it-pin] button"),
	);
	expect(navigateToFragment).toHaveBeenCalledWith(`#${second.id}`);
	expect(navigateToFragment).toHaveReturnedWith(false);
	expect(first.lite).toBe(true);
	link.click();
	expect(second.lite).toBe(false);
});
