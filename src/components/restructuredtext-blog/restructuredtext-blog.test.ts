import { afterEach, expect, it, vi } from "vitest";
import { renderRestructuredTextInto } from "../restructuredtext/restructuredtext.js";
import "./restructuredtext-blog.js";

vi.mock("../restructuredtext/restructuredtext.js", () => ({
	renderRestructuredTextInto: vi.fn(),
}));
afterEach(() => {
	document.body.replaceChildren();
	vi.resetAllMocks();
});

it("passes the index to the RST renderer and opens its article", async () => {
	const source =
		"Blog\n====\n\nGarden\n------\n\nDate\n   2026-03-20\n\nPlant herbs.";
	vi.mocked(renderRestructuredTextInto).mockImplementation(async (_, root) => {
		root.innerHTML =
			'<section><h2 id="garden">Garden</h2><dl><dt>Date</dt><dd>2026-03-20</dd></dl><p>Plant herbs.</p></section>';
	});
	const blog = document.createElement("tp-restructuredtext-blog");
	blog.setAttribute("value", source);
	document.body.append(blog);
	await vi.waitFor(() =>
		expect(blog.querySelector('[data-blog-article="garden"]')).toBeTruthy(),
	);
	expect(renderRestructuredTextInto).toHaveBeenCalledWith(
		source,
		expect.any(HTMLElement),
	);
	blog.openArticle("garden");
	expect(blog.querySelector(".tp-blog-content p")?.textContent).toBe(
		"Plant herbs.",
	);
	expect(blog.querySelector(".tp-blog-content dl")).toBeNull();
});
it("reports a renderer failure and clears the loading state", async () => {
	vi.mocked(renderRestructuredTextInto).mockRejectedValue(
		new Error("RST unavailable"),
	);
	const blog = document.createElement("tp-restructuredtext-blog");
	blog.setAttribute("value", "Blog");
	document.body.append(blog);
	await vi.waitFor(() =>
		expect(blog.querySelector("[role=alert]")?.textContent).toContain(
			"RST unavailable",
		),
	);
	expect(blog.querySelector('[aria-busy="true"]')).toBeNull();
});
