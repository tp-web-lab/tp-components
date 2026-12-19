import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { expect, test } from "vitest";
import { renderMarkdownToHtml } from "../src/components/markdown/markdown.js";
import { documentedComponents } from "./standardize-component-examples.mjs";
import {
	sections,
	shortcutIntroduction,
} from "./sync-component-doc-layout.mjs";

const expectedLabels = [
	"no content",
	"value attribute",
	"internal HTML",
	"internal script",
	"external file",
	"Javascript API",
];

test("every viewer exposes the six documented initial content modes in order", async () => {
	for (const name of documentedComponents()) {
		const api = JSON.parse(
			readFileSync(`src/components/${name}/${name}.json`, "utf8"),
		);
		const page = readFileSync(
			`public/docs/components/${name}/index.md`,
			"utf8",
		);
		const section = sections(page, 3).find(
			(entry) => entry.title === "Initial content",
		);
		expect(api.initialContent, name).toBe(section?.text.trim());
		const template = document.createElement("template");
		template.innerHTML = await renderMarkdownToHtml(api.initialContent);
		expect(template.innerHTML, name).not.toMatch(/<p>:{3,}<\/p>/);
		const labels = Array.from(
			template.content.querySelectorAll("tp-tabs > dl > dt"),
			(node) => node.textContent?.trim().toLowerCase(),
		);
		expect(labels, name).toEqual(
			expectedLabels.map((label) => label.toLowerCase()),
		);
		for (const panel of template.content.querySelectorAll("tp-tabs > dl > dd"))
			expect(panel.textContent?.trim(), name).toBeTruthy();
	}
}, 60000);

type AttributeManifest = {
	classname: string;
	attributes: { name: string }[];
};

const manifests = new Map<string, AttributeManifest>();
const sharedReaderClasses = new Set<string>();
for (const name of documentedComponents()) {
	const manifest: AttributeManifest = JSON.parse(
		readFileSync(`src/components/${name}/${name}.json`, "utf8"),
	);
	manifests.set(manifest.classname, manifest);
	const source = readFileSync(`src/components/${name}/${name}.ts`, "utf8");
	if (/new\s+TpDeclarativeTextSource\s*\(/.test(source))
		sharedReaderClasses.add(manifest.classname);
}

const modules = import.meta.glob(["../src/components/*/*.ts", "!**/*.test.ts"]);

async function publicAttributes(name: string): Promise<string[]> {
	const tag = `tp-${name}`;
	if (!customElements.get(tag))
		await modules[`../src/components/${name}/${name}.ts`]?.();
	const component = customElements.get(tag);
	expect(component, tag).toBeDefined();
	const names = new Set<string>();
	for (
		let ctor = component;
		ctor && ctor !== HTMLElement;
		ctor = Object.getPrototypeOf(ctor)
	) {
		for (const attr of manifests.get(ctor.name)?.attributes ?? [])
			names.add(attr.name);
		if ("observedAttributes" in ctor) {
			for (const name of ctor.observedAttributes as string[]) names.add(name);
		}
	}
	return [...names].sort();
}

test("every component documents initial content modes and each configurable attribute", async () => {
	for (const name of documentedComponents()) {
		const page = readFileSync(
			`public/docs/components/${name}/index.md`,
			"utf8",
		);
		const usage = sections(page, 2).find(
			(section) => section.title === "Usage",
		);
		assert.ok(usage, `${name}: missing Usage section`);
		const subsections = sections(usage.text, 3);
		const [initial] = subsections;
		const configuration = subsections[1];
		assert.ok(initial, `${name}: missing first Usage subsection`);
		assert.ok(configuration, `${name}: missing second Usage subsection`);
		expect(configuration.title, name).toBe("Initial configuration");
		const shortcuts = subsections[2];
		assert.ok(shortcuts, `${name}: missing Keyboard shortcuts`);
		expect(shortcuts.title, name).toBe("Keyboard shortcuts");
		expect(
			subsections.filter((section) => section.title === shortcuts.title),
			name,
		).toHaveLength(1);
		const shortcutText = shortcuts.text.trim();
		if (
			shortcutText !== "This component has no dedicated keyboard shortcuts."
		) {
			const [intro, ...paragraphs] = shortcutText.split("\n\n");
			expect(intro, name).toBe(shortcutIntroduction);
			expect(paragraphs, name).toHaveLength(1);
			const rows = paragraphs.join("").split("\n");
			const actions = new Set<string>();
			for (const line of rows) {
				const action = line.replace(
					/, press <kbd>[^<]+<\/kbd>(?:[+/]<kbd>[^<]+<\/kbd>)*/u,
					", press",
				);
				expect(actions.has(action), `${name}: ${line}`).toBe(false);
				actions.add(action);
				expect(line, name).not.toContain("<kbd>Cmd</kbd>");
				expect(line, name).toMatch(/^- To .+, press <kbd>[^<]+<\/kbd>.*\.$/);
			}
			const shortcutsTemplate = document.createElement("template");
			shortcutsTemplate.innerHTML = await renderMarkdownToHtml(shortcutText);
			expect(
				shortcutsTemplate.content.querySelectorAll("ul > li"),
				name,
			).toHaveLength(rows.length);
		}
		const attributes = configuration.text
			.trim()
			.split("\n")
			.map((line) => {
				const match = line.match(
					/^-[ ]To .+?, [^\n]*?`([a-z][a-z0-9-]*)`.*\.$/,
				);
				expect(match, `${name}: ${line}`).not.toBeNull();
				return match?.[1];
			});
		expect(attributes.sort(), name).toEqual(await publicAttributes(name));
		expect(initial.title, name).toBe("Initial content");

		const programming = subsections.at(-1);
		assert.ok(programming, `${name}: missing Programming subsection`);
		expect(programming.title, name).toBe("Programming");
		const programmingSections = sections(programming.text, 4);
		expect(
			programmingSections.filter((section) => section.title === "Importing"),
			name,
		).toHaveLength(1);
		const importing = programmingSections.at(-1);
		assert.ok(importing, `${name}: missing final Programming subsection`);
		expect(importing.title, name).toBe("Importing");
		const template = document.createElement("template");
		template.innerHTML = await renderMarkdownToHtml(importing.text);
		expect(
			Array.from(template.content.children, (node) => node.localName),
			name,
		).toEqual(["tp-tabs"]);
		expect(
			Array.from(
				template.content.querySelectorAll("tp-tabs > dl > dt"),
				(node) => node.textContent,
			),
			name,
		).toEqual(["script", "import", "bundle"]);
		const modulePath = `/components/${name}/${name}.js`;
		expect(importing.text, name).toContain(modulePath);
		template.innerHTML = await renderMarkdownToHtml(initial.text);
		const tabs = template.content.querySelector("tp-tabs");
		const siblings = Array.from(template.content.childNodes).filter(
			(node) =>
				node.nodeType === Node.ELEMENT_NODE ||
				(node.nodeType === Node.TEXT_NODE && node.textContent?.trim()),
		);
		let ctor = customElements.get(`tp-${name}`);
		while (ctor && ctor !== HTMLElement && !sharedReaderClasses.has(ctor.name))
			ctor = Object.getPrototypeOf(ctor);
		if (ctor && sharedReaderClasses.has(ctor.name)) {
			const note = tabs?.nextElementSibling;
			expect(note?.localName, name).toBe("p");
			expect(note?.querySelector("strong")?.textContent, name).toBe(
				"src → value → internal script → direct or predefined content",
			);
			expect(siblings, name).toEqual([tabs, note]);
		} else {
			// Components may include authoring notes and examples around the tabs.
			expect(
				siblings.filter((node) => node.nodeName === "TP-TABS"),
				name,
			).toEqual([tabs]);
		}
		const labels = Array.from(tabs?.querySelectorAll(":scope > dl > dt") ?? []);
		expect(
			labels.map((label) => label.textContent?.toLowerCase()),
			name,
		).toEqual(expectedLabels.map((label) => label.toLowerCase()));
		expect(
			Array.from(tabs?.children ?? []).map((node) => node.tagName),
			name,
		).toEqual(["DL"]);
		expect(
			Array.from(tabs?.firstElementChild?.children ?? []).map(
				(node) => node.tagName,
			),
			name,
		).toEqual(expectedLabels.flatMap(() => ["DT", "DD"]));
		for (const label of labels) {
			const panel = label.nextElementSibling;
			expect(panel?.tagName, name).toBe("DD");
			expect(panel?.textContent?.trim(), name).toBeTruthy();
		}
		const code = labels
			.at(-1)
			?.nextElementSibling?.querySelector("pre code")?.textContent;
		expect(code, name).toContain(modulePath);
		expect(code, name).toContain(`document.createElement("tp-${name}")`);
		expect(code, name).toContain("document.body.append(");
	}
});
