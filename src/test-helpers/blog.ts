import { afterEach, expect, it, vi } from "vitest";
import { required } from "./required.js";

type BlogTag = `tp-${"html" | "asciidoc" | "markdown"}-blog`;

export function testBlog(tag: BlogTag, example: string) {
	afterEach(() => document.body.replaceChildren());
	async function mount() {
		const template = document.createElement("template");
		template.innerHTML = example;
		const blog = required(template.content.querySelector(tag));
		const loaded = vi.fn();
		blog.addEventListener(`${tag}-load`, loaded);
		document.body.append(blog);
		await vi.waitFor(
			() =>
				expect(loaded).toHaveBeenCalledWith(
					expect.objectContaining({ detail: { count: 3 } }),
				),
			{ timeout: 5000 },
		);
		return blog;
	}
	it("parses the native example and preserves pagination through the reader", async () => {
		const blog = await mount();
		expect(blog.querySelectorAll("[data-blog-article]")).toHaveLength(2);
		blog.nextPage();
		expect(blog.querySelector("[data-blog-article]")?.textContent).toBe(
			"Welcome",
		);
		const opened = vi.fn();
		blog.addEventListener(`${tag}-open`, opened);
		blog.openArticle("welcome");
		await vi.waitFor(() =>
			expect(blog.querySelector(".tp-blog-content")?.textContent).toContain(
				"practical ideas",
			),
		);
		expect(opened).toHaveBeenCalledWith(
			expect.objectContaining({ detail: { id: "welcome" } }),
		);
		blog.showArticles();
		expect(blog.getAttribute("page")).toBe("2");
		blog.previousPage();
		expect(blog.querySelector("[data-blog-article]")?.textContent).toBe(
			"A small garden",
		);
	});
	it("intersects category and tag filters and recovers from an empty result", async () => {
		const blog = await mount();
		blog.setAttribute("category", "Life");
		blog.setAttribute("tag", "community");
		expect(blog.querySelectorAll("[data-blog-article]")).toHaveLength(1);
		expect(blog.querySelector("[data-blog-article]")?.textContent).toBe(
			"Welcome",
		);
		blog.setAttribute("tag", "unknown");
		expect(blog.textContent).toContain("No articles match");
		blog.removeAttribute("tag");
		expect(blog.querySelectorAll("[data-blog-article]")).toHaveLength(2);
	});
}
