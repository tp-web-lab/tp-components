import { readFileSync } from "node:fs";
import { expect, test } from "vitest";
import { renderMarkdownToHtml } from "../src/utilities/markdown-source.js";
import { documentedComponents } from "./standardize-component-examples.mjs";

test("every introduction and component viewer can flow beside the local TOC before Usage", async () => {
	for (const name of documentedComponents()) {
		const source = readFileSync(
			`public/docs/components/${name}/index.md`,
			"utf8",
		);
		const template = document.createElement("template");
		template.innerHTML = await renderMarkdownToHtml(
			source.slice(0, source.indexOf("\n## Usage\n") + "\n## Usage\n".length),
		);
		const row = template.content.querySelector(
			".tp-component-doc-introduction",
		);
		expect(
			row?.querySelector(":scope > tp-toc[position=end]"),
			name,
		).toBeTruthy();
		const demo = row?.querySelector(":scope > .tp-component-doc-demonstration");
		expect(demo?.previousElementSibling?.textContent, name).toContain(
			`<tp-${name}>`,
		);
		expect(demo?.firstElementChild, name).toBeTruthy();
		const panel = demo?.nextElementSibling;
		expect(panel?.className, name).toBe("tp-component-doc-viewer");
		expect(panel?.querySelector("h2")?.textContent, name).toContain(
			"Component viewer",
		);
		expect(
			panel?.querySelector("tp-component-viewer")?.getAttribute("tag"),
			name,
		).toBe(`tp-${name}`);
		expect(row?.nextElementSibling?.textContent, name).toContain("Usage");
	}
}, 60000);
