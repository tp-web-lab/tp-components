import { afterEach, expect, it, vi } from "vitest";
import { TpMarkupMultiPages } from "./markup-multi-pages.js";

afterEach(() => {
	document.body.replaceChildren();
	vi.unstubAllGlobals();
	history.replaceState(null, "", location.pathname);
});

it("waits for the sidebar before numbering a reader upgraded from existing HTML", async () => {
	let releaseSidebar: (response: Response) => void = () => {};
	const sidebar = new Promise<Response>((resolve) => {
		releaseSidebar = resolve;
	});
	const fetch = vi.fn(async (input: RequestInfo | URL) => {
		const path = new URL(String(input), location.href).pathname;
		if (path === "/docs/sidebar.html") return sidebar;
		if (path === "/docs/first.html") return new Response("<h1>First</h1>");
		if (path === "/docs/second.html")
			return new Response(
				"<h1>Second</h1><h2>Section</h2><figure><figcaption>Drawing</figcaption></figure>",
			);
		return new Response("", { status: 404 });
	});
	vi.stubGlobal("fetch", fetch);
	history.replaceState(null, "", "#/second.html");
	document.body.innerHTML = `<tp-startup-numbered-book repository="/docs" numbering='{"section":{},"figure":{}}'></tp-startup-numbered-book>`;
	class StartupBook extends TpMarkupMultiPages {
		protected override get fixedLanguage(): "html" {
			return "html";
		}
	}
	customElements.define("tp-startup-numbered-book", StartupBook);
	const reader = document.querySelector("tp-startup-numbered-book");
	if (!reader) throw new Error("Missing reader");
	await vi.waitFor(() =>
		expect(
			fetch.mock.calls.some(([url]) => String(url).endsWith("sidebar.html")),
		).toBe(true),
	);
	// Let immediate page requests finish while the sidebar remains unavailable.
	await new Promise((resolve) => setTimeout(resolve, 50));
	expect(reader.querySelector("main h1")).toBeNull();
	releaseSidebar(
		new Response(
			'<ul><li><a href="first.html">First</a></li><li><a href="second.html">Second</a></li></ul>',
		),
	);
	await vi.waitFor(() =>
		expect(reader.querySelector("main h1")?.textContent).toBe("2 Second"),
	);
	expect(reader.querySelector("main h2")?.textContent).toBe("2.1 Section");
	expect(reader.querySelector("main figcaption")?.textContent).toBe(
		"Figure 2.1. Drawing",
	);
});
