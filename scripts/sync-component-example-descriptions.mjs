/** @module scripts/sync-component-example-descriptions */

/**
 * Synchronizes descriptions on canonical HTML example wrappers and checks the page converter.
 *
 * Run from the tp-components package root with workspace dependencies installed. Uses exact
 * example titles and curated descriptions; missing or duplicate titles are errors. Use --check
 * to validate without writing.
 *
 * @example
 * node scripts/sync-component-example-descriptions.mjs
 *
 * @example
 * node scripts/sync-component-example-descriptions.mjs --check
 */

import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { parseFragment } from "parse5";
import { describeExample } from "./component-example-descriptions.mjs";
import { exampleConverter } from "./component-example-tabs.mjs";

const children = (node) => node?.content?.childNodes ?? node?.childNodes ?? [];
const attribute = (node, name) =>
	node.attrs?.find((item) => item.name === name)?.value;

/** Read only top-level selectable examples, never examples nested inside their source. */
function exampleMetadata(source) {
	function findViewer(node) {
		if (node.tagName === "tp-html-viewer") return node;
		for (const child of children(node)) {
			const found = findViewer(child);
			if (found) return found;
		}
	}
	const viewer = findViewer(
		parseFragment(source, { sourceCodeLocationInfo: true }),
	);
	const template = children(viewer).find((node) => node.tagName === "template");
	const wrappers = children(template ?? viewer).filter(
		(node) => node.tagName === "div" && attribute(node, "role") === "example",
	);
	const labels = wrappers.map((node) => attribute(node, "label")?.trim());
	if (!labels.length || labels.some((label) => !label))
		throw new Error("Expected named HTML examples.");
	if (new Set(labels).size !== labels.length)
		throw new Error("Duplicate example titles.");
	return wrappers;
}

export function exampleLabels(source) {
	return exampleMetadata(source).map((node) => attribute(node, "label").trim());
}

/** Fill missing descriptions without serializing or reindenting authored HTML. */
export function synchronizeCatalog(html, component) {
	const wrappers = exampleMetadata(html);
	for (const node of wrappers.reverse()) {
		if (attribute(node, "data-description")?.trim()) continue;
		const label = attribute(node, "label").trim();
		const text = describeExample(component, label)
			.replaceAll("&", "&amp;")
			.replaceAll('"', "&quot;")
			.replaceAll("<", "&lt;");
		const location = node.sourceCodeLocation;
		const previous = location.attrs["data-description"];
		const offset = previous?.startOffset ?? location.startTag.endOffset - 1;
		const attr = `${previous ? "" : " "}data-description="${text}"`;
		html =
			html.slice(0, offset) + attr + html.slice(previous?.endOffset ?? offset);
	}
	return html;
}

function main() {
	const root = resolve(import.meta.dirname, "../public/docs/components");
	const check = process.argv.includes("--check");
	let count = 0;
	let examples = 0;
	const pending = [];
	// Validate everything before writing, so missing descriptions cannot produce a partial update.
	for (const entry of readdirSync(root, { withFileTypes: true })) {
		if (!entry.isDirectory()) continue;
		const path = join(root, entry.name, "index.md");
		const htmlPath = join(root, entry.name, "examples/examples.html");
		let html;
		try {
			html = readFileSync(htmlPath, "utf8");
		} catch (error) {
			if (error.code === "ENOENT") continue;
			throw error;
		}
		const source = readFileSync(path, "utf8");
		const section =
			source.match(
				/^## Examples?[^\S\n]*\n[\s\S]*?(?=^## |$(?![\s\S]))/m,
			)?.[0] ?? "";
		if (
			!section.includes(exampleConverter(entry.name)) ||
			section.match(/^:{3,} tp-markup-converter\b/gm)?.length !== 1 ||
			/::include\{examples\/examples\./.test(section)
		)
			throw new Error(
				`${path}: expected one lite converter with the component HTML catalog.`,
			);
		const next = synchronizeCatalog(html, entry.name);
		if (next !== html) pending.push({ path: htmlPath, next });
		count += 1;
		examples += exampleLabels(html).length;
	}
	if (check && pending.length)
		throw new Error(
			`Outdated example descriptions:\n${pending.map(({ path }) => path).join("\n")}`,
		);
	if (!check) for (const { path, next } of pending) writeFileSync(path, next);
	console.log(
		`${check ? "Checked" : "Synchronized"} ${examples} example descriptions in ${count} component pages; ${pending.length} pages ${check ? "outdated" : "updated"}.`,
	);
}

if (
	process.argv[1] &&
	import.meta.url === pathToFileURL(resolve(process.argv[1])).href
)
	main();
