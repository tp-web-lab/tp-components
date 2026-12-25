import { existsSync, readdirSync, readFileSync } from "node:fs";
import { expect, it } from "vitest";
import { initialContentLabels } from "../test-helpers/component-initial-content-labels.js";
import { renderMarkdownToHtml } from "./markdown-source.js";

const docs = "public/docs/components";
const manifestPath = (name: string) => `src/components/${name}/${name}.json`;
const pagePath = (name: string) => `${docs}/${name}/index.md`;
const components = readdirSync(docs).filter(
	(name) =>
		existsSync(pagePath(name)) &&
		(existsSync(manifestPath(name)) ||
			/^### Initial content$/m.test(readFileSync(pagePath(name), "utf8"))),
);
it.each(components)(
	"%s documents initial content in one tab list",
	async (name) => {
		const page = readFileSync(pagePath(name), "utf8");
		const section = page
			.match(/^### Initial content\s*\n([\s\S]*?)(?=^#{1,3} )/m)?.[1]
			?.trim();
		const manifest = JSON.parse(readFileSync(manifestPath(name), "utf8"));
		expect(section).toBe(manifest.initialContent.trim());

		const html = await renderMarkdownToHtml(section ?? "");
		const doc = new DOMParser().parseFromString(html, "text/html");
		const lists = doc.querySelectorAll("tp-tabs > dl");
		expect(lists).toHaveLength(1);
		const tabs = lists.item(0);
		const labels = initialContentLabels(name);
		expect(Array.from(tabs.children, (node) => node.tagName)).toEqual(
			labels.flatMap(() => ["DT", "DD"]),
		);
		expect(
			Array.from(tabs.querySelectorAll(":scope > dt"), (node) =>
				node.textContent.trim().toLowerCase(),
			),
		).toEqual(labels);
		for (const panel of tabs.querySelectorAll(":scope > dd")) {
			expect(panel.innerHTML.trim()).not.toBe("");
		}
	},
);
