import { afterEach, expect, it, vi } from "vitest";
import { clearComponentDocCache } from "../../utilities/component-doc.js";
import codeEditorApi from "../code-editor/code-editor.json";
import globalListApi from "../global-listof/global-listof.json";
import { TpComponentViewer } from "./component-viewer.js";

const api = {
	tagname: "tp-button",
	classname: "TpButton",
	attributes: [
		{
			name: "disabled",
			type: "boolean",
			default: "false",
			description: "Disable the button.",
		},
		{ name: "variant", type: "TpVariantType", default: "neutral" },
		{ name: "href", type: "string", default: '""' },
	],
	examples: [{ code: "<tp-button>Try me</tp-button>" }],
	events: [{ name: "click", detail: "void", description: "Activation." }],
	methods: [],
	cssproperties: [{ name: "--tp-button-accent", default: "blue" }],
};
function mockFetch() {
	return vi.spyOn(globalThis, "fetch").mockImplementation(async (input) => {
		const url = String(input);
		if (url.endsWith("/api/component-pages.json"))
			return Response.json({
				"tp-button": "classes/components_button.TpButton.html",
			});
		if (url.endsWith(".html"))
			return new Response('<tp-button href="next.html">From file</tp-button>');
		return new Response(JSON.stringify(api));
	});
}
async function mount(
	source = '<tp-component-viewer tag="tp-button"></tp-component-viewer>',
	expectedTag = "tp-button",
) {
	document.body.innerHTML = source;
	const viewer = document.querySelector(
		"tp-component-viewer",
	) as TpComponentViewer;
	await vi.waitFor(() =>
		expect(viewer.querySelector("[data-component-mode]")).not.toBeNull(),
	);
	viewer
		.querySelectorAll<HTMLInputElement>("[data-component-mode] input")[1]
		?.click();
	await vi.waitFor(() => expect(viewer.querySelector("iframe")).not.toBeNull());
	viewer
		.querySelectorAll<HTMLInputElement>("[data-component-mode] input")[1]
		?.click();
	await vi.waitFor(() =>
		expect(viewer.querySelector("iframe")?.srcdoc).toContain(expectedTag),
	);
	return viewer;
}
function preview(viewer: TpComponentViewer) {
	const frame = viewer.querySelector("iframe");
	if (!frame?.contentDocument) throw new Error("Missing preview frame");
	frame.contentDocument.body.innerHTML = "<tp-button>Try me</tp-button>";
	frame.dispatchEvent(new Event("load"));
	const target = frame.contentDocument.querySelector("tp-button");
	if (!target) throw new Error("Missing preview component");
	return target;
}
afterEach(() => {
	clearComponentDocCache();
	document.body.replaceChildren();
	vi.restoreAllMocks();
});
it("loads API tables, typed controls and the introductory preview from tag alone", async () => {
	mockFetch();
	const viewer = await mount();
	expect(viewer).toBeInstanceOf(TpComponentViewer);
	expect(
		viewer.querySelector(".tp-component-viewer-docs")?.textContent,
	).toContain("Events");
	const cssRow = viewer.querySelector(
		'[data-api-table="css properties"] tbody tr',
	);
	expect(cssRow?.querySelector('[data-api-column="name"]')?.textContent).toBe(
		"--tp-button-accent",
	);
	expect(
		cssRow?.querySelector('[data-api-column="default"]')?.textContent,
	).toBe("blue");
	expect(
		viewer.querySelector('[data-component-setting="variant"]')?.localName,
	).toBe("tp-radio-list");
	expect(viewer.querySelector("iframe")?.srcdoc).toContain("Try me");
});
it("infers the component from an inline script and preserves supplied attributes", async () => {
	mockFetch();
	const viewer = await mount(
		'<tp-component-viewer><script type="tp/html"><tp-button variant="danger">Custom</tp-button></script></tp-component-viewer>',
	);
	expect(viewer.querySelector("iframe")?.srcdoc).toContain('variant="danger"');
	expect(viewer.querySelector("iframe")?.srcdoc).toContain("Custom");
});
it("resolves external files and their relative resources from the author source", async () => {
	const fetch = mockFetch();
	const viewer = await mount(
		'<div data-tp-source="https://example.test/course/index.md"><tp-component-viewer src="examples/button.html"></tp-component-viewer></div>',
	);
	expect(fetch).toHaveBeenCalledWith(
		"https://example.test/course/examples/button.html",
		expect.anything(),
	);
	expect(viewer.querySelector("iframe")?.srcdoc).toContain(
		"https://example.test/course/examples/",
	);
	expect(viewer.querySelector("iframe")?.srcdoc).toContain("From file");
});
it("changes boolean attributes by presence and synchronizes changes from the preview", async () => {
	mockFetch();
	const viewer = await mount();
	const target = preview(viewer);
	const control = viewer.querySelector(
		"[data-component-booleans]",
	) as HTMLElement & { value: string };
	control.value = "1";
	control.dispatchEvent(new Event("change"));
	expect(target.getAttribute("disabled")).toBe("");
	control.value = "";
	control.dispatchEvent(new Event("change"));
	expect(target.hasAttribute("disabled")).toBe(false);
	target.setAttribute("disabled", "");
	await vi.waitFor(() => expect(control.value).toBe("1"));
});
it("clears text attributes without refilling controls and resets documented defaults", async () => {
	mockFetch();
	const viewer = await mount();
	const target = preview(viewer);
	const control = viewer.querySelector(
		'[data-component-setting="href"]',
	) as HTMLElement & { value: string };
	control.value = "/next";
	control.dispatchEvent(new Event("change"));
	expect(target.getAttribute("href")).toBe("/next");
	control.value = "";
	control.dispatchEvent(new Event("change"));
	await Promise.resolve();
	expect(target.hasAttribute("href")).toBe(false);
	expect(control.value).toBe("");
	viewer.resetDefaults();
	await vi.waitFor(() =>
		expect(viewer.querySelector("iframe")?.srcdoc).toContain(
			'variant="neutral"',
		),
	);
});
it("recovers from a missing manifest and shows Methods for a contextual example", async () => {
	const fetch = mockFetch();
	fetch.mockResolvedValue(new Response("", { status: 404 }));
	document.body.innerHTML =
		'<tp-component-viewer tag="tp-unknown"></tp-component-viewer>';
	const viewer = document.querySelector(
		"tp-component-viewer",
	) as TpComponentViewer;
	await vi.waitFor(() =>
		expect(viewer.querySelector('[role="alert"]')?.textContent).toContain(
			"API manifest unavailable",
		),
	);
	fetch.mockImplementation(async () => Response.json(globalListApi));
	viewer.tag = "tp-global-listof";
	await vi.waitFor(() =>
		expect(viewer.querySelector("[data-component-mode]")).not.toBeNull(),
	);
	expect(
		viewer.querySelector('[data-api-table="methods"]')?.textContent,
	).toContain("refresh()");
	expect(viewer.querySelector("[data-component-controls]")).toBeNull();
	viewer
		.querySelectorAll<HTMLInputElement>("[data-component-mode] input")[1]
		?.click();
	await vi.waitFor(() => expect(viewer.querySelector("iframe")).not.toBeNull());
});
it("keeps instances independent and reconnects without reading its generated UI as source", async () => {
	mockFetch();
	const first = await mount();
	const second = document.createElement(
		"tp-component-viewer",
	) as TpComponentViewer;
	second.tag = "tp-button";
	document.body.append(second);
	await vi.waitFor(() =>
		expect(second.querySelector("[data-component-mode]")).not.toBeNull(),
	);
	second
		.querySelectorAll<HTMLInputElement>("[data-component-mode] input")[1]
		?.click();
	await vi.waitFor(() => expect(second.querySelector("iframe")).not.toBeNull());
	const target1 = preview(first);
	const target2 = preview(second);
	target1.setAttribute("disabled", "");
	await Promise.resolve();
	expect(target2.hasAttribute("disabled")).toBe(false);
	first.remove();
	document.body.append(first);
	await vi.waitFor(() =>
		expect(first.querySelector("iframe")?.srcdoc).toContain("Try me"),
	);
});

it("preserves edits made before the preview finishes loading", async () => {
	mockFetch();
	const viewer = await mount();
	const original = viewer.querySelector("iframe");
	viewer
		.querySelector<HTMLInputElement>('[data-component-setting="variant"] input')
		?.click();
	expect(viewer.querySelector("iframe")).toBe(original);
	const target = preview(viewer);
	expect(target.getAttribute("variant")).toBe("success");
	expect(
		(
			viewer.querySelector(
				'[data-component-setting="variant"]',
			) as HTMLElement & { value: string }
		).value,
	).toBe("1");
});
it("reads values after native checkbox and radio change handlers have run", async () => {
	mockFetch();
	const viewer = await mount();
	const target = preview(viewer);
	viewer
		.querySelector<HTMLInputElement>("[data-component-booleans] input")
		?.click();
	expect(target.hasAttribute("disabled")).toBe(true);
	viewer
		.querySelector<HTMLInputElement>('[data-component-setting="variant"] input')
		?.click();
	expect(target.getAttribute("variant")).toBe("success");
});
it("does not let an obsolete response replace the latest selection", async () => {
	let resolveOld: (response: Response) => void = () => {};
	const old = new Promise<Response>((resolve) => {
		resolveOld = resolve;
	});
	vi.spyOn(globalThis, "fetch").mockImplementation(async (input) =>
		String(input).includes("old.html")
			? old
			: new Response(JSON.stringify(api)),
	);
	const viewer = document.createElement("tp-component-viewer");
	viewer.src = "old.html";
	viewer.tag = "tp-button";
	document.body.append(viewer);
	viewer.src = "";
	await vi.waitFor(() =>
		expect(viewer.querySelector("[data-component-mode]")).not.toBeNull(),
	);
	viewer
		.querySelectorAll<HTMLInputElement>("[data-component-mode] input")[1]
		?.click();
	await vi.waitFor(() => expect(viewer.querySelector("iframe")).not.toBeNull());
	viewer
		.querySelectorAll<HTMLInputElement>("[data-component-mode] input")[1]
		?.click();
	await vi.waitFor(() =>
		expect(viewer.querySelector("iframe")?.srcdoc).toContain("Try me"),
	);
	resolveOld(new Response("<tp-button>Obsolete content</tp-button>"));
	await Promise.resolve();
	await Promise.resolve();
	expect(viewer.querySelector("iframe")?.srcdoc).toContain("Try me");
	expect(viewer.querySelector("iframe")?.srcdoc).not.toContain(
		"Obsolete content",
	);
});

it("groups API tables in API and command tabs and only shows custom events created locally", async () => {
	vi.spyOn(globalThis, "fetch").mockImplementation(
		async () =>
			new Response(
				JSON.stringify({
					...api,
					events: [
						{ name: "click", description: "Native activation." },
						{
							name: "tp-button-ghost",
							description: "Only mentioned in documentation.",
						},
						{
							name: "tp-button-ready",
							detail: "{ count: number }",
							emitted: true,
							description: "The button has finished preparing its content.",
						},
						{
							name: "tp-base-ready",
							emitted: true,
							inherited: true,
							description: "Inherited event.",
						},
					],
				}),
			),
	);
	const viewer = await mount();
	const tabs = viewer.querySelector(".tp-component-viewer-docs tp-tabs");
	expect(
		[...(tabs?.querySelectorAll('[role="tab"]') ?? [])]
			.filter((tab) => tab.closest("tp-tabs") === tabs)
			.map((tab) => tab.textContent?.trim()),
	).toEqual([
		"User interactions",
		"Attributes",
		"Methods",
		"Events",
		"CSS Properties",
	]);
	const events = [...(tabs?.querySelectorAll('[role="tabpanel"]') ?? [])].find(
		(panel) =>
			panel.closest("tp-tabs") === tabs &&
			panel.textContent?.includes("tp-button-ready"),
	);
	expect(events?.textContent).toContain("tp-button-ready");
	expect(events?.querySelector('[data-api-column="detail"]')?.textContent).toBe(
		"{ count: number }",
	);
	expect(events?.textContent).not.toContain("click");
	expect(events?.textContent).not.toContain("tp-button-ghost");
	expect(events?.textContent).not.toContain("tp-base-ready");
});
it("orders booleans, enums and wrapping typed fields without rewriting API order", async () => {
	vi.spyOn(globalThis, "fetch").mockImplementation(
		async () =>
			new Response(
				JSON.stringify({
					...api,
					attributes: [
						{ name: "href", type: "string", default: '""' },
						{ name: "count", type: "number", default: "2" },
						{ name: "variant", type: "TpVariantType", default: "neutral" },
						{ name: "day", type: "date", default: '""' },
						{ name: "hour", type: "time", default: '""' },
						{ name: "disabled", type: "boolean", default: "false" },
					],
				}),
			),
	);
	const viewer = await mount();
	expect(
		[
			...(viewer.querySelector("[data-component-controls]")?.children ?? []),
		].map((item) => item.localName),
	).toEqual(["tp-checkbox-list", "tp-cluster"]);
	expect(
		[...(viewer.querySelector("[data-component-fields]")?.children ?? [])].map(
			(item) => item.localName,
		),
	).toEqual([
		"tp-radio-list",
		"tp-textfield",
		"tp-numberfield",
		"tp-datefield",
		"tp-timefield",
	]);
	expect(
		viewer
			.querySelector('[data-component-setting="variant"]')
			?.hasAttribute("select"),
	).toBe(true);
	expect(
		viewer.querySelector("[data-component-mode]")?.hasAttribute("select"),
	).toBe(false);
});
it("suppresses boilerplate descriptions but preserves informative documentation", async () => {
	vi.spyOn(globalThis, "fetch").mockImplementation(
		async () =>
			new Response(
				JSON.stringify({
					...api,
					attributes: [
						{
							name: "disabled",
							type: "boolean",
							description: "Attribute `disabled`.",
						},
						{
							name: "href",
							type: "string",
							description: "Opens the linked resource when activated.",
						},
					],
					methods: [
						{ name: "reload()", description: "API documentation summary." },
					],
					cssproperties: [
						{ name: "--tp-button-radius", description: "Controls the radius." },
					],
				}),
			),
	);
	const viewer = await mount();
	const docs = viewer.querySelector(".tp-component-viewer-docs")?.textContent;
	expect(docs).not.toContain("Attribute `disabled`.");
	expect(docs).not.toContain("API documentation summary.");
	expect(docs).not.toContain("Controls the radius.");
	expect(docs).toContain("Opens the linked resource when activated.");
});

it("starts with Doc and keeps the component title when changing panels without recreating the preview", async () => {
	mockFetch();
	const viewer = document.createElement("tp-component-viewer");
	viewer.tag = "tp-button";
	document.body.append(viewer);
	await vi.waitFor(() =>
		expect(viewer.querySelector("[data-component-title]")?.textContent).toBe(
			"tp-button",
		),
	);
	const docs = viewer.querySelector<HTMLElement>(".tp-component-viewer-docs");
	const demo = viewer.querySelector<HTMLElement>(".tp-component-viewer-demo");
	expect(docs?.hidden).toBe(false);
	expect(demo?.hidden).toBe(true);
	const choices = viewer.querySelectorAll<HTMLInputElement>(
		"[data-component-mode] input",
	);
	choices[1]?.click();
	expect(viewer.querySelector("[data-component-title]")?.textContent).toBe(
		"tp-button",
	);
	expect(docs?.hidden).toBe(true);
	expect(demo?.hidden).toBe(false);
	const original = viewer.querySelector("tp-html-viewer");
	const field = viewer.querySelector(
		'[data-component-setting="href"]',
	) as HTMLElement & { value: string };
	field.value = "/kept";
	field.dispatchEvent(new Event("change"));
	choices[0]?.click();
	choices[1]?.click();
	expect(viewer.querySelector("tp-html-viewer")).toBe(original);
	expect(field.value).toBe("/kept");
});

it("renders command meanings with their assigned shortcuts", async () => {
	vi.spyOn(globalThis, "fetch").mockImplementation(
		async () =>
			new Response(
				JSON.stringify({
					...api,
					userHelp: {
						commands: [
							{
								button: "Copy code button",
								description: "Copy the entire editor content.",
								shortcut: "—",
							},
							{
								button: "Palette: Copy",
								description: "Copy the current selection.",
								shortcut: "Mod C",
							},
						],
					},
				}),
			),
	);
	const viewer = await mount();
	const panel = [
		...viewer.querySelectorAll('.tp-component-viewer-docs [role="tabpanel"]'),
	].at(0);
	expect(panel?.textContent).toContain("Copy the entire editor content.");
	expect(panel?.textContent).toContain("Copy the current selection.");
	expect(panel?.textContent).toContain("Mod C");
});
it("distinguishes no commands from missing command documentation", async () => {
	vi.spyOn(globalThis, "fetch").mockImplementation(
		async () =>
			new Response(JSON.stringify({ ...api, userHelp: { commands: [] } })),
	);
	const viewer = await mount();
	expect(
		viewer.querySelector(".tp-component-viewer-docs")?.textContent,
	).toContain("No component-specific commands.");
});

it("loads the full API lazily and preserves it when changing panels", async () => {
	mockFetch();
	const viewer = await mount();
	expect(
		viewer.querySelector(".tp-component-viewer-api")?.childElementCount,
	).toBe(0);
	const choices = viewer.querySelectorAll<HTMLInputElement>(
		"[data-component-mode] input",
	);
	choices[2]?.click();
	expect(viewer.querySelector("[data-component-title]")?.textContent).toBe(
		"tp-button",
	);
	expect(
		viewer.querySelector<HTMLElement>(".tp-component-viewer-docs")?.hidden,
	).toBe(true);
	expect(
		viewer.querySelector<HTMLElement>(".tp-component-viewer-demo")?.hidden,
	).toBe(true);
	const apiViewer = await vi.waitFor(() => {
		const element = viewer.querySelector(".tp-component-viewer-api > iframe");
		expect(element).not.toBeNull();
		return element;
	});
	expect(apiViewer?.getAttribute("src")).toMatch(
		/api\/classes\/components_button\.TpButton\.html$/,
	);
	choices[0]?.click();
	choices[2]?.click();
	expect(viewer.querySelector(".tp-component-viewer-api > iframe")).toBe(
		apiViewer,
	);
});

it("embeds only the Doc tabs in a TypeDoc class page", async () => {
	mockFetch();
	const viewer = document.createElement("tp-component-viewer");
	viewer.tag = "tp-button";
	viewer.setAttribute("data-typedoc-doc", "");
	document.body.append(viewer);
	await vi.waitFor(() => {
		const tabs = viewer.querySelector(".tp-component-viewer-docs > tp-tabs");
		expect(
			Array.from(
				tabs?.querySelectorAll(":scope > [role=tablist] [role=tab]") ?? [],
				(tab) => tab.textContent?.trim(),
			),
		).toEqual([
			"User interactions",
			"Attributes",
			"Methods",
			"Events",
			"CSS Properties",
		]);
	});
	expect(
		viewer.querySelector(
			"[data-component-mode], .tp-component-viewer-demo, iframe",
		),
	).toBeNull();
});

it("opens the interpreter class listed in the configured TypeDoc directory", async () => {
	const meta = document.createElement("meta");
	meta.name = "tp-components-api-root";
	meta.content = "/reference/api/";
	document.head.append(meta);
	try {
		const page = "classes/components_prolog.TpProlog.html";
		vi.spyOn(globalThis, "fetch").mockImplementation(async (input) => {
			const url = String(input);
			if (url.endsWith("/reference/api/component-pages.json"))
				return Response.json({ "tp-prolog": page });
			if (url.endsWith(".html")) return new Response("<h1>TpProlog</h1>");
			return Response.json({
				tagname: "tp-prolog",
				classname: "TpProlog",
				attributes: [],
			});
		});
		const viewer = await mount(
			'<tp-component-viewer tag="tp-prolog"></tp-component-viewer>',
			"tp-prolog",
		);
		viewer
			.querySelectorAll<HTMLInputElement>("[data-component-mode] input")[2]
			?.click();
		await vi.waitFor(() =>
			expect(
				viewer
					.querySelector(".tp-component-viewer-api > iframe")
					?.getAttribute("src"),
			).toBe(new URL(`/reference/api/${page}`, document.baseURI).href),
		);
	} finally {
		meta.remove();
	}
});

it("shows the complete mouse and keyboard instructions in the first documentation tab", async () => {
	vi.spyOn(globalThis, "fetch").mockImplementation(
		async () =>
			new Response(
				JSON.stringify({
					...api,
					userHelp: {
						interactions:
							"#### Mouse interactions\n\n| Control | Result |\n| --- | --- |\n| Close | Dismiss the notice. |\n\n#### Keyboard interactions\n\n| Key | Result |\n| --- | --- |\n| <kbd>Ctrl</kbd>+<kbd>Alt</kbd>+<kbd>?</kbd> | Choose a parent component. |",
					},
				}),
			),
	);
	const viewer = await mount();
	await vi.waitFor(() =>
		expect(
			viewer.querySelector("[data-component-interactions]")?.textContent,
		).toContain("Choose a parent component."),
	);
	expect(
		viewer.querySelector("[data-component-interactions]")?.textContent,
	).toContain("Dismiss the notice.");
	expect(
		viewer.querySelectorAll(
			"[data-component-mouse] table, [data-component-keyboard] table",
		),
	).toHaveLength(2);
	expect(
		viewer.querySelectorAll("[data-component-interactions] kbd"),
	).toHaveLength(3);
});

it("shows readonly author HTML and keeps it synchronized with controls, reflected changes and reset", async () => {
	mockFetch();
	const viewer = await mount(
		'<tp-component-viewer><script type="tp/html"><tp-button variant="danger">Keep this label</tp-button></script></tp-component-viewer>',
	);
	let target = preview(viewer);
	const toggle = viewer.querySelector<HTMLElement>(
		"[data-component-source-toggle]",
	);
	expect(
		viewer.querySelector("[data-component-source] tp-code-editor"),
	).toBeNull();
	toggle?.click();
	const editor = viewer.querySelector<HTMLElementTagNameMap["tp-code-editor"]>(
		"[data-component-source] tp-code-editor",
	);
	expect(editor?.hasAttribute("readonly")).toBe(true);
	const editors = viewer.querySelectorAll<
		HTMLElementTagNameMap["tp-code-editor"]
	>("[data-component-source] tp-code-editor");
	expect(editors).toHaveLength(5);
	expect(
		[...viewer.querySelectorAll("[data-component-source] [role=tab]")].map(
			(tab) => tab.textContent?.trim(),
		),
	).toEqual([
		"HTML",
		"tp-asciidoc",
		"tp-latex",
		"tp-markdown",
		"tp-restructuredtext",
	]);
	expect(Array.from(editors, (item) => item.getAttribute("language"))).toEqual([
		"html",
		"asciidoc",
		"latex",
		"markdown",
		"restructuredtext",
	]);
	for (const item of editors) {
		expect(item.hasAttribute("readonly")).toBe(true);
		expect(item.value).toContain("Keep this label");
	}
	expect(editors[1]?.value).toContain("[tp-button]");
	expect(editors[2]?.value).toContain("\\wcTpButton");
	expect(editors[2]?.value).toContain("\\begin{document}");
	expect(editors[3]?.value).toContain("::: tp-button");
	expect(editors[4]?.value).toContain(".. tp-button::");

	expect(editor?.value).toContain("Keep this label");
	expect(editor?.value).not.toContain("data-tp-base-host");
	viewer
		.querySelector<HTMLInputElement>("[data-component-booleans] input")
		?.click();
	expect(editor?.value).toMatch(/<tp-button\b[^>]*\sdisabled(?:\s|>)/);
	expect(editor?.value).not.toContain('disabled=""');
	for (const item of editors) expect(item.value).toContain("disabled");
	target = preview(viewer);
	target.setAttribute("href", "next.html?a=1&b=2");
	await vi.waitFor(() =>
		expect(editor?.value).toContain('href="next.html?a=1&amp;b=2"'),
	);
	target.removeAttribute("disabled");
	await vi.waitFor(() => expect(editor?.value).not.toContain("disabled"));
	toggle?.click();
	expect(
		viewer.querySelector<HTMLElement>("[data-component-source]")?.hidden,
	).toBe(true);
	target.setAttribute("href", "another.html");
	await vi.waitFor(() =>
		expect(
			viewer.querySelector<HTMLInputElement>(
				'[data-component-setting="href"] input',
			)?.value,
		).toBe("another.html"),
	);
	toggle?.click();
	expect(editor?.value).toContain("another.html");
	for (const item of editors) expect(item.value).toContain("another.html");
	viewer.resetDefaults();
	expect(editor?.value).not.toContain("another.html");
	for (const item of editors) expect(item.value).not.toContain("another.html");
	expect(editor?.value).toContain("Keep this label");
});

it("shortens only declared boolean HTML attributes without changing text or script payloads", async () => {
	const payload = JSON.stringify({ example: 'disabled=""' });
	const source = `<tp-button disabled title="">Text disabled=""</tp-button><script type="application/json">${payload}</script>`;
	mockFetch().mockImplementation(
		async (input) =>
			new Response(
				String(input).endsWith(".html") ? source : JSON.stringify(api),
			),
	);
	const viewer = await mount(
		'<tp-component-viewer src="/example.html"></tp-component-viewer>',
	);
	viewer.querySelector<HTMLElement>("[data-component-source-toggle]")?.click();
	const editor = viewer.querySelector<HTMLElementTagNameMap["tp-code-editor"]>(
		'[data-component-source-format="html"]',
	);
	expect(editor?.value).toContain('<tp-button disabled title="">');
	expect(editor?.value).toContain('Text disabled=""');
	expect(editor?.value).toContain(
		`<script type="application/json">${payload}</script>`,
	);
});

it("offers five code languages and keeps textfield content in HTML", async () => {
	// jsdom cannot load the external Pyodide runtime.
	const rst = await import("../restructuredtext/restructuredtext.js");
	const renderRst = vi
		.spyOn(rst, "renderRestructuredTextToHtml")
		.mockResolvedValue("<p><strong>reStructuredText</strong></p>");
	mockFetch();
	const viewer = await mount(
		'<tp-component-viewer><script type="tp/html"><tp-button><p>Original</p></tp-button></script></tp-component-viewer>',
	);
	const panel = viewer.querySelector("tp-component-editor");
	const languages = viewer.querySelector<HTMLSelectElement>(
		"[data-content-language]",
	);
	if (!panel || !languages) throw new Error("Missing content controls");
	const controls = languages.closest(".tp-component-editor-content-controls");
	expect(controls?.previousElementSibling?.textContent).toBe("Content");
	expect(
		controls?.querySelector("label:first-child > [data-content-editor]"),
	).toBeTruthy();
	expect(controls?.querySelector("label + label > select")).toBe(languages);
	const text = panel.querySelector("tp-textfield[data-component-content]");
	expect(text?.hasAttribute("label")).toBe(false);
	expect(text?.querySelector("textarea")?.getAttribute("aria-label")).toBe(
		"Content (HTML)",
	);
	expect(languages.closest("label")?.hidden).toBe(true);
	expect([...languages.options].map((option) => option.value)).toEqual([
		"html",
		"asciidoc",
		"latex",
		"markdown",
		"restructuredtext",
	]);
	await panel.setContentEditor("tp-code-editor");
	expect(languages.closest("label")?.hidden).toBe(false);
	const field = () =>
		panel.querySelector<HTMLElement & { value: string }>(
			"[data-component-content]",
		);
	for (const [language, source] of [
		["markdown", "**Markdown**"],
		["asciidoc", "*AsciiDoc*"],
		["latex", "\\textbf{LaTeX}"],
		["restructuredtext", "**reStructuredText**"],
		["html", "<strong>HTML</strong>"],
	] as const) {
		languages.value = language;
		languages.dispatchEvent(new Event("change"));
		expect(field()?.getAttribute("language")).toBe(language);
		expect(field()?.value).toContain("Original");
		expect(panel.getConfiguredHTML()).toContain("<p>Original</p>");
		field()?.dispatchEvent(
			new CustomEvent("tp-code-editor-input", { detail: { value: source } }),
		);
		await panel.setContentEditor("tp-textfield");
		expect(field()?.localName).toBe("tp-textfield");
		expect(languages.closest("label")?.hidden).toBe(true);
		expect(field()?.value).toMatch(/<(strong|b)\b/i);
		expect(panel.getConfiguredHTML()).toContain(field()?.value);
		await panel.setContentEditor("tp-code-editor");
		expect(field()?.value).toBe(source);
		panel.resetDefaults();
		expect(panel.getConfiguredHTML()).toContain("<p>Original</p>");
	}
	expect(renderRst).toHaveBeenCalledWith(
		"**reStructuredText**",
		expect.anything(),
	);
}, 30000);

it("edits, clears and resets author content while synchronizing all markup sources", async () => {
	mockFetch();
	const viewer = await mount(
		'<tp-component-viewer><script type="tp/html"><tp-button>Original label</tp-button></script></tp-component-viewer>',
	);
	const content = viewer.querySelector<HTMLElementTagNameMap["tp-textfield"]>(
		"[data-component-content]",
	);
	expect(content?.hasAttribute("clearable")).toBe(true);
	expect(content?.value).toBe("Original label");
	viewer.querySelector<HTMLElement>("[data-component-source-toggle]")?.click();
	for (const value of ["Changed label", ""]) {
		if (!content) throw new Error("Missing content field");
		content.value = value;
		content.dispatchEvent(new Event("input", { bubbles: true }));
		const editors = viewer.querySelectorAll<
			HTMLElementTagNameMap["tp-code-editor"]
		>("[data-component-source] tp-code-editor");
		for (const editor of editors) {
			expect(editor.value).not.toContain("Original label");
			if (value) expect(editor.value).toContain(value);
			else expect(editor.value).not.toContain("Changed label");
		}
	}
	expect(content?.querySelector("textarea")?.value).toBe("");
	expect(content?.querySelector("textarea")?.placeholder).toBe(
		"Type some html code...",
	);
	viewer.resetDefaults();
	expect(content?.value).toBe("Original label");
	for (const editor of viewer.querySelectorAll<
		HTMLElementTagNameMap["tp-code-editor"]
	>("[data-component-source] tp-code-editor"))
		expect(editor.value).toContain("Original label");
});

it("documents all declared controls independently of changes in the demo", async () => {
	mockFetch().mockImplementation(
		async () =>
			new Response(
				JSON.stringify({
					...api,
					tagname: "tp-console",
					userHelp: {
						interactions:
							'#### Mouse interactions\n\n| Control or gesture | Result |\n| --- | --- |\n| :tp-icon:{name="copy"} Copy console | Copy displayed messages. |\n| :tp-icon:{name="close"} Clear console | Remove displayed messages. |\n\n#### Keyboard interactions',
					},
					examples: [
						{ code: "<tp-console><tp-button>Try me</tp-button></tp-console>" },
					],
				}),
			),
	);
	const viewer = await mount(
		'<tp-component-viewer tag="tp-console"><script type="tp/html"><tp-console><tp-button>Try me</tp-button></tp-console></script></tp-component-viewer>',
	);
	const frame = viewer.querySelector("iframe");
	if (!frame?.contentDocument) throw new Error("Missing frame");
	frame.contentDocument.body.innerHTML = "<tp-console></tp-console>";
	frame.dispatchEvent(new Event("load"));
	const target = frame.contentDocument.querySelector("tp-console");
	if (!target) throw new Error("Missing console");
	target.innerHTML =
		'<tp-copy-code title="Copy console" data-help-description="Copy displayed messages."><button>Copy code</button></tp-copy-code><tp-icon-button label="Clear console" name="close" data-help-description="Remove displayed messages."></tp-icon-button>';
	await vi.waitFor(() =>
		expect(
			viewer.querySelector("[data-component-buttons]")?.textContent,
		).toContain("Clear console"),
	);
	const legend = viewer.querySelector("[data-component-buttons]");
	expect(
		Array.from(
			viewer.querySelectorAll("[data-component-interaction-tabs] [role=tab]"),
			(tab) => tab.textContent?.trim(),
		),
	).toEqual(["Buttons", "Mouse", "Keyboard"]);
	expect(legend?.textContent).toContain("Copy displayed messages.");
	expect(legend?.querySelectorAll("tbody tr")).toHaveLength(2);
	expect(
		legend?.querySelector("button, tp-copy-code, tp-icon-button"),
	).toBeNull();
	target.replaceChildren();
	await vi.waitFor(() =>
		expect(legend?.textContent).toContain("Clear console"),
	);
});

it("offers closed API unions without catalog entries and keeps open unions editable", async () => {
	vi.spyOn(globalThis, "fetch").mockImplementation(
		async () =>
			new Response(
				JSON.stringify({
					...api,
					attributes: [
						{ name: "bg-color", type: '"" | "teal" | "blue"', default: '""' },
						{ name: "color", type: "'teal' | 'blue'", default: '"teal"' },
						{
							name: "shape",
							type: '"circle" | "triangle" | "square" | "pentagon" | "hexagon"',
							default: '"circle"',
						},
						{ name: "custom", type: '"small" | string', default: '""' },
					],
				}),
			),
	);
	const viewer = await mount();
	const target = preview(viewer);
	for (const name of ["bg-color", "color", "shape"]) {
		expect(
			viewer.querySelector(`[data-component-setting="${name}"]`)?.localName,
		).toBe("tp-radio-list");
	}
	expect(
		viewer.querySelector('[data-component-setting="custom"]')?.localName,
	).toBe("tp-textfield");
	const background = viewer.querySelector(
		'[data-component-setting="bg-color"]',
	);
	expect(
		[...(background?.querySelectorAll("li") ?? [])].map(
			(item) => item.textContent,
		),
	).toEqual(["Default", "teal", "blue"]);
	background?.querySelectorAll<HTMLInputElement>("input")[2]?.click();
	expect(target.getAttribute("bg-color")).toBe("blue");
	background?.querySelectorAll<HTMLInputElement>("input")[0]?.click();
	expect(target.hasAttribute("bg-color")).toBe(false);
	const shapes = viewer.querySelector('[data-component-setting="shape"]');
	expect(shapes?.querySelectorAll("input").length).toBe(5);
	shapes?.querySelectorAll<HTMLInputElement>("input")[4]?.click();
	expect(target.getAttribute("shape")).toBe("hexagon");
});

it("offers inherited multi-page attributes in slide demos", async () => {
	vi.spyOn(globalThis, "fetch").mockImplementation(
		async () =>
			new Response(
				JSON.stringify({
					...api,
					tagname: "tp-latex-multi-slides",
					examples: [
						{
							code: '<tp-latex-multi-slides label="My slides"></tp-latex-multi-slides>',
						},
					],
					attributes: [
						{ name: "label", type: "string", default: '""', inherited: true },
						{
							name: "timing",
							type: "number",
							default: "5000",
							inherited: true,
						},
					],
				}),
			),
	);
	const viewer = await mount(
		'<tp-component-viewer tag="tp-latex-multi-slides"></tp-component-viewer>',
		"tp-latex-multi-slides",
	);
	expect(
		viewer.querySelector("[data-component-controls]")?.textContent,
	).toContain("label");
	expect(
		viewer.querySelector("[data-component-controls]")?.textContent,
	).toContain("timing");
	expect(viewer.querySelector("iframe")?.srcdoc).toContain('label="My slides"');
});

it("shows game button names and every state icon without listing mouse gestures", async () => {
	mockFetch().mockImplementation(
		async () =>
			new Response(
				JSON.stringify({
					...api,
					tagname: "tp-binary",
					userHelp: {
						interactions:
							'#### Mouse interactions\n\n| Control or gesture | Result |\n| --- | --- |\n| :tp-icon:{name="refresh"} Reset | Restores the puzzle. |\n| :tp-icon:{name="sun"} :tp-icon:{name="moon"} Theme | Changes the theme. |\n| :tp-icon:{name="binary" library="components"} Game | Shows the game. |\n| Help → Rules of the game | Opens the rules. |\n| Click a cell | Selects a cell. |\n\n#### Keyboard interactions',
					},
					examples: [{ code: "<tp-binary></tp-binary>" }],
				}),
			),
	);
	const viewer = await mount(
		'<tp-component-viewer tag="tp-binary"></tp-component-viewer>',
		"tp-binary",
	);
	await vi.waitFor(() =>
		expect(
			viewer.querySelector("[data-component-buttons]")?.textContent,
		).toContain("Reset"),
	);
	const legend = viewer.querySelector("[data-component-buttons]");
	const cells = Array.from(
		legend?.querySelectorAll("tbody tr td:first-child") ?? [],
	);
	expect(cells.map((cell) => cell.textContent?.trim())).toEqual([
		"Reset",
		"Theme",
		"Game",
		"Help → Rules of the game",
	]);
	expect(
		Array.from(cells[1]?.querySelectorAll("tp-icon") ?? [], (icon) =>
			icon.getAttribute("name"),
		),
	).toEqual(["sun", "moon"]);
	expect(cells[1]?.querySelector("tp-divider")).not.toBeNull();
	expect(cells[2]?.querySelector("tp-icon")?.getAttribute("library")).toBe(
		"components",
	);
	expect(legend?.textContent).not.toContain("Click a cell");
	await vi.waitFor(() =>
		expect(
			viewer.querySelector("[data-component-mouse]")?.textContent,
		).toContain("Click a cell"),
	);
	const mouse = viewer.querySelector("[data-component-mouse]");
	expect(mouse?.textContent).not.toContain("Reset");
	expect(mouse?.textContent).not.toContain("Rules of the game");
	expect(mouse?.querySelectorAll("tbody tr")).toHaveLength(1);
});

it("shows declared button icons with their own libraries, excluding gestures", async () => {
	vi.spyOn(globalThis, "fetch").mockImplementation(
		async () =>
			new Response(
				JSON.stringify({
					...api,
					userHelp: {
						interactions: `#### Mouse interactions

| Control or gesture | Result |
| --- | --- |
| Drag the canvas | Move the view. |
| :tp-icon:{name="file"} :tp-icon:{name="file_type_html" library="languages"} Files | Open file options. |
| <!-- button --> Confirm | Apply the selection. |

#### Keyboard interactions
`,
					},
				}),
			),
	);
	const viewer = await mount();
	const legend = viewer.querySelector("[data-component-buttons]");
	expect(legend?.querySelectorAll("tbody tr")).toHaveLength(2);
	expect(legend?.textContent).not.toContain("Drag the canvas");
	expect(legend?.textContent).toContain("Confirm");
	expect(
		[...(legend?.querySelectorAll("tp-icon") ?? [])].map((icon) => [
			icon.getAttribute("name"),
			icon.getAttribute("library"),
			icon.getAttribute("size"),
		]),
	).toEqual([
		["file", null, "var(--tp-component-viewer-help-icon-size)"],
		[
			"file_type_html",
			"languages",
			"var(--tp-component-viewer-help-icon-size)",
		],
	]);
	expect(legend?.querySelector("button,tp-icon-button")).toBeNull();
});

it.each(["javascript", "ocaml", "prolog", "python", "scheme", "typescript"])(
	"shows the %s interpreter palette icon in Buttons only",
	async (language) => {
		const { default: manifest } = await import(
			`../${language}/${language}.json`
		);
		vi.spyOn(globalThis, "fetch").mockImplementation(async () =>
			Response.json(manifest),
		);
		const viewer = document.createElement("tp-component-viewer");
		viewer.tag = manifest.tagname;
		viewer.setAttribute("data-typedoc-doc", "");
		document.body.append(viewer);
		await vi.waitFor(() => {
			const icon = viewer.querySelector(
				'[data-component-buttons] tp-icon[name="palette-swatch"]',
			);
			expect(icon?.closest("tr")?.textContent).toContain("Color");
			expect(icon?.querySelector("svg")).not.toBeNull();
			expect(
				viewer.querySelector("[data-component-mouse]")?.textContent,
			).toContain("No mouse interaction beyond");
			expect(viewer.querySelector("[data-component-mouse] table")).toBeNull();
		});
	},
);

it("does not present reading instructions as buttons", async () => {
	vi.spyOn(globalThis, "fetch").mockImplementation(
		async () =>
			new Response(
				JSON.stringify({
					...api,
					userHelp: {
						interactions:
							"#### Mouse interactions\n\n| Control or gesture | Result |\n| --- | --- |\n| Reading | Read the content. |\n\n#### Keyboard interactions",
					},
				}),
			),
	);
	const viewer = await mount();
	expect(viewer.querySelector("[data-component-buttons]")?.textContent).toBe(
		"No component-specific buttons.",
	);
});

it("limits code-editor Buttons to its toolbar controls, not palette shortcuts", async () => {
	vi.spyOn(globalThis, "fetch").mockImplementation(
		async () => new Response(JSON.stringify(codeEditorApi)),
	);
	const viewer = await mount(
		'<tp-component-viewer tag="tp-code-editor"></tp-component-viewer>',
		"tp-code-editor",
	);
	const legend = viewer.querySelector("[data-component-buttons]");
	expect(
		[...(legend?.querySelectorAll("tbody tr td:first-child") ?? [])].map(
			(cell) => cell.textContent?.trim(),
		),
	).toEqual([
		"Keyboard shortcuts",
		"Toggle toolbar",
		"Toggle editor",
		"Save as",
		"Copy code",
		"Theme",
		"Fullscreen",
	]);
	expect(
		[...(legend?.querySelectorAll("tp-icon") ?? [])].map((icon) =>
			icon.getAttribute("name"),
		),
	).toEqual([
		"keyboard-outline",
		"keyboard-f1",
		"keyboard-f2",
		"file-upload-as",
		"copy",
		"theme-light-dark",
		"fullscreen",
		"fullscreen-exit",
	]);
	expect(legend?.textContent).not.toMatch(
		/Palette:|Language badge|Editor text|Clipboard permission/,
	);
	expect(
		codeEditorApi.userHelp.commands.some((command) =>
			command.button.startsWith("Palette:"),
		),
	).toBe(true);
});

it.each(["interpreter", "playground", "viewer"])(
	"shows inherited src and test in %s question demos",
	async (family) => {
		const tag = `tp-javascript-${family}-question`;
		vi.spyOn(globalThis, "fetch").mockImplementation(
			async () =>
				new Response(
					JSON.stringify({
						...api,
						tagname: tag,
						examples: [
							{
								code: `<${tag} src="/double.js" test="/double.test.js"></${tag}>`,
							},
						],
						attributes: ["src", "test"].map((name) => ({
							name,
							type: "string",
							default: '""',
							inherited: true,
						})),
					}),
				),
		);
		const viewer = await mount(
			`<tp-component-viewer tag="${tag}"></tp-component-viewer>`,
			tag,
		);
		const controls = viewer.querySelector("[data-component-controls]");
		expect(controls?.textContent).toContain("src");
		expect(controls?.textContent).toContain("test");
		expect(viewer.querySelector("iframe")?.srcdoc).toContain(
			'src="/double.js"',
		);
	},
);

const playgroundApis = Object.values(
	import.meta.glob<{
		tagname: string;
		classname: string;
		methods: { name: string; description: string; inherited?: boolean }[];
	}>("../*-playground/*-playground.json", { eager: true, import: "default" }),
);

it.each(playgroundApis)(
	"displays inherited interaction methods in $tagname Doc / Methods",
	async (manifest) => {
		vi.spyOn(globalThis, "fetch").mockResolvedValue(
			new Response(
				JSON.stringify({
					...manifest,
					attributes: [],
					examples: [{ code: `<${manifest.tagname}></${manifest.tagname}>` }],
				}),
			),
		);
		const viewer = new TpComponentViewer();
		viewer.setAttribute("tag", manifest.tagname);
		document.body.append(viewer);
		await vi.waitFor(() =>
			expect(
				viewer.querySelector(".tp-component-viewer-docs tp-tabs"),
			).not.toBeNull(),
		);
		const tabs = viewer.querySelector(".tp-component-viewer-docs tp-tabs");
		const methodsTab = Array.from(
			tabs?.querySelectorAll<HTMLElement>('[role="tab"]') ?? [],
		).find((tab) => tab.textContent?.trim() === "Methods");
		expect(methodsTab).toBeDefined();
		methodsTab?.click();
		const panelId = methodsTab?.getAttribute("aria-controls");
		const panel = panelId ? document.getElementById(panelId) : null;
		expect(panel).not.toBeNull();
		expect(panel?.hidden).toBe(false);
		for (const action of [
			"run",
			"test",
			"reset",
			"newProject",
			"clearProject",
			"saveFile",
			"saveFileAs",
			"importProject",
			"exportProject",
			"loadExample",
			"showLanguageHelp",
		]) {
			expect(
				manifest.methods.some((method) => method.name.startsWith(`${action}(`)),
			).toBe(true);
			expect(panel?.textContent).toContain(`${action}(`);
		}
		for (const method of manifest.methods) {
			expect(panel?.textContent).toContain(method.name);
			expect(panel?.textContent).toContain(method.description);
		}
	},
);

it("keeps the ABC headers and melody when a lyric is edited in Demo", async () => {
	const { default: manifest } = await import("../abc-music/abc-music.json");
	await import("../abc-music/abc-music.js");
	vi.spyOn(globalThis, "fetch").mockImplementation(async () =>
		Response.json(manifest),
	);
	const viewer = await mount(
		'<tp-component-viewer tag="tp-abc-music"></tp-component-viewer>',
		"tp-abc-music",
	);
	const frame = viewer.querySelector("iframe");
	const holder = document.createElement("div");
	holder.innerHTML = manifest.examples[0]?.code ?? "";
	const score = holder.querySelector("tp-abc-music");
	if (!frame?.contentDocument || !score)
		throw new Error("Missing score preview");
	frame.contentDocument.body.replaceChildren(score);
	frame.dispatchEvent(new Event("load"));
	const input = viewer.querySelector<HTMLTextAreaElement>(
		'[data-component-setting="value"] textarea',
	);
	if (!input) throw new Error("Missing multiline ABC editor");
	const select = viewer.querySelector<HTMLSelectElement>(
		'select[data-component-setting="instrument"]',
	);
	if (!select) throw new Error("Missing instrument selector");
	expect(select.options.length).toBe(128);
	await vi.waitFor(() =>
		expect(select.options[40]?.textContent).toContain("violin"),
	);
	select.value = "40";
	select.dispatchEvent(new Event("change"));
	expect(score.instrument).toBe(40);
	const original = score.value;
	expect(input.value).toBe(original);
	expect(original.split("\n")).toHaveLength(4);
	const changed = original.replace("w: c ", "w: do ");
	input.value = changed;
	input.dispatchEvent(new Event("input", { bubbles: true }));
	input.dispatchEvent(new Event("change", { bubbles: true }));
	expect(score.value).toBe(changed);
	expect(score.querySelector("svg text")?.textContent?.trim()).toBe("do");
});

it("edits a component without exporting the demo runtime", async () => {
	mockFetch();
	const viewer = document.createElement(
		"tp-component-viewer",
	) as TpComponentViewer;
	viewer.setAttribute("editor", "");
	viewer.tag = "tp-button";
	viewer.innerHTML =
		'<script type="tp/html"><tp-button class="intro" data-doc-site="components">Explore</tp-button></script>';
	const ready = new Promise((resolve) =>
		viewer.addEventListener("tp-component-viewer-ready", resolve, {
			once: true,
		}),
	);
	document.body.append(viewer);
	await ready;
	expect(
		viewer.querySelector("[data-component-mode], .tp-component-viewer-api"),
	).toBeNull();
	expect(
		viewer.querySelector<HTMLElement>(".tp-component-viewer-demo")?.hidden,
	).toBe(false);
	expect(viewer.getConfiguredHTML()).toBe(
		'<tp-button class="intro" data-doc-site="components">Explore</tp-button>',
	);
});

it("keeps the demo and panel selection when readonly changes", async () => {
	mockFetch();
	const viewer = await mount(
		'<tp-component-viewer tag="tp-button" readonly></tp-component-viewer>',
	);
	const preview = viewer.querySelector("tp-html-viewer");
	expect(preview?.hasAttribute("readonly")).toBe(true);
	viewer.readonly = false;
	expect(preview?.hasAttribute("readonly")).toBe(false);
	viewer.readonly = true;
	expect(viewer.querySelector("tp-html-viewer")).toBe(preview);
	expect(preview?.hasAttribute("readonly")).toBe(true);
});

it("lists slide note settings from the note, speech and base manifests exactly once", async () => {
	const manifests = [
		(await import("../slide-note/slide-note.json")).default,
		(await import("../text-to-speech/text-to-speech.json")).default,
		(await import("../base/base.json")).default,
	];
	vi.spyOn(globalThis, "fetch").mockImplementation(async (input) => {
		const api = manifests.find((m) =>
			String(input).endsWith(`/${m.tagname.slice(3)}.json`),
		);
		return api ? Response.json(api) : new Response(null, { status: 404 });
	});
	const viewer = await mount(
		'<tp-component-viewer tag="tp-slide-note"></tp-component-viewer>',
		"tp-slide-note",
	);
	const names = Array.from(
		viewer.querySelectorAll(
			'[data-api-table="attributes"] [data-api-column="name"]',
		),
		(el) => el.textContent,
	);
	expect(names.sort()).toEqual(
		manifests.flatMap((m) => m.attributes.map((a) => a.name)).sort(),
	);
	const controls = viewer.querySelector("[data-component-controls]");
	expect(controls?.textContent).toContain("autoplay");
	expect(controls?.textContent).toContain("engine");
});
