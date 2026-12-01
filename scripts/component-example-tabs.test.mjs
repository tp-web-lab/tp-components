/**
 * Tests language-tab delimiter normalization and protection against nested fences.
 *
 * Run with the Node.js test runner from the tp-components package root after installing
 * workspace dependencies.
 *
 * @example
 * node --test scripts/component-example-tabs.test.mjs
 */

import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import test from "node:test";
import { exampleFile } from "./component-basic-examples.mjs";
import {
	exampleConverter,
	EXAMPLE_TABS_FENCE,
	normalizeExampleTabs,
} from "./component-example-tabs.mjs";

test("updates both language-tab delimiters without changing ordinary tabs", () => {
	const ordinary = "::: tp-tabs\nOne\n: Content\n:::";
	const examples =
		"::::::::: tp-tabs\nMarkdown\n: ::include{examples/examples.md}\n:::::::::";
	const result = normalizeExampleTabs(`${ordinary}\n\n${examples}`);
	assert.ok(result.startsWith(ordinary));
	assert.ok(
		result.endsWith(
			`${EXAMPLE_TABS_FENCE} tp-tabs\nMarkdown\n: ::include{examples/examples.md}\n${EXAMPLE_TABS_FENCE}`,
		),
	);
	assert.equal(normalizeExampleTabs(result), result);
});

test("component pages show one lite converter reading their HTML catalog", () => {
	let count = 0;
	for (const name of readdirSync("public/docs/components")) {
		const folder = `public/docs/components/${name}`;
		if (!existsSync(`${folder}/examples/examples.html`)) continue;
		const page = readFileSync(`${folder}/index.md`, "utf8");
		const section = page.split("## Examples\n")[1]?.split("\n## ")[0] ?? "";
		assert.equal(section.match(/^:{3,} tp-markup-converter\b/gm)?.length, 1, name);
		assert.ok(section.includes(exampleConverter(name)), name);
		assert.doesNotMatch(section, /::include\{examples\/examples\./, name);
		count++;
	}
	assert.ok(count >= 246);
});

test("generation rejects example nesting that would close the surrounding language tabs", () => {
	assert.throws(
		() =>
			exampleFile("md", "tp-test", [
				{
					label: "Basic usage",
					source: ":".repeat(13) + "\ncontent\n" + ":".repeat(13),
				},
			]),
		/shorter nested fences/,
	);
});

test("preserves lazy inclusion options when normalizing example tabs", () => {
	const result = normalizeExampleTabs(
		"::: tp-tabs\nMarkdown\n: ::include{examples/examples.md loading=lazy}\n:::",
	);
	assert.equal(
		result,
		`${EXAMPLE_TABS_FENCE} tp-tabs\nMarkdown\n: ::include{examples/examples.md loading=lazy}\n${EXAMPLE_TABS_FENCE}`,
	);
});
