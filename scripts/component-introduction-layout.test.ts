import { readFileSync } from "node:fs";
import { expect, test } from "vitest";
import { renderMarkdownToHtml } from "../src/utilities/markdown-source.js";
import { documentedComponents } from "./standardize-component-examples.mjs";

test("every live introduction can flow beside its local TOC and ends before the component viewer", async () => {
	for (const name of documentedComponents()) {
		const source = readFileSync(
			`public/docs/components/${name}/index.md`,
			"utf8",
		);
		const template = document.createElement("template");
		template.innerHTML = await renderMarkdownToHtml(
			source.split("## Usage")[0] ?? source,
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
		expect(row?.nextElementSibling?.tagName, name).toBe("H2");
	}
}, 60000);
