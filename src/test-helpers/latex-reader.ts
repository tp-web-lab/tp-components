import { afterEach, expect, it, vi } from "vitest";
import cover from "../../public/docs/components/_shared/intro-documents/latex/cover.tex?raw";
import sidebar from "../../public/docs/components/_shared/intro-documents/latex/sidebar.tex?raw";

export function testLatexReader(
	tag: "tp-latex-multi-pages" | "tp-latex-multi-slides",
) {
	const title = document.title;
	const url = location.href;
	afterEach(() => {
		document.body.replaceChildren();
		history.replaceState(null, "", url);
		document.title = title;
		vi.unstubAllGlobals();
	});
	it("loads the LaTeX sidebar and renders the cover in the document reader", async () => {
		const paths: string[] = [];
		vi.stubGlobal("fetch", async (input: string | URL) => {
			const path = new URL(input, document.baseURI).pathname;
			paths.push(path);
			if (path === "/course/sidebar.latex") return new Response(sidebar);
			if (path === "/course/cover.tex") return new Response(cover);
			return new Response("", { status: 404 });
		});
		const reader = document.createElement(tag);
		reader.repository = "/course";
		document.body.append(reader);
		await vi.waitFor(
			() =>
				expect(reader.querySelector("main tp-latex")?.textContent).toContain(
					"A small guide",
				),
			{ timeout: 5000 },
		);
		expect(paths.filter((path) => path.startsWith("/course/sidebar."))).toEqual(
			["/course/sidebar.tex", "/course/sidebar.latex"],
		);
		expect(reader.getGlobalListPages().map((page) => page.title)).toContain(
			"Getting started",
		);
	});
}
