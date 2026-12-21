import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { TpObjectTreeViewer } from "./object-tree-viewer.js";

beforeEach(() => {
	vi.stubGlobal("IntersectionObserver", undefined);
	vi.stubGlobal("requestAnimationFrame", () => 0);
});
afterEach(() => {
	document.body.replaceChildren();
	vi.unstubAllGlobals();
});

async function mount(source: string, attributes: Record<string, string> = {}) {
	const viewer = new TpObjectTreeViewer();
	viewer.innerHTML = source;
	for (const [key, value] of Object.entries(attributes))
		viewer.setAttribute(key, value);
	document.body.append(viewer);
	await vi.waitFor(() =>
		expect(viewer.hasAttribute("data-tp-viewer-ready")).toBe(true),
	);
	return viewer;
}

it("reads JSON as data, displays parse errors safely and recovers", async () => {
	const viewer = await mount('<script type="tp/json">{"name":"Ada"}</script>');
	expect(viewer.querySelector("tp-object-tree")?.textContent).toContain("Ada");
	await viewer.setValue('<img src=x onerror="bad()">');
	expect(viewer.querySelector("output")?.textContent).toBeTruthy();
	expect(viewer.querySelector("img")).toBeNull();
	const error = viewer.querySelector("output");
	viewer.querySelector<HTMLElement>('[data-role="language-help"]')?.click();
	const drawer = viewer.querySelector("tp-drawer[data-language-help]");
	expect(drawer?.getAttribute("label")).toBe("JSON cheat sheet");
	expect(drawer?.hasAttribute("open")).toBe(true);
	expect(viewer.querySelector("output")).toBe(error);
	expect(viewer.getValue()).toBe('<img src=x onerror="bad()">');
	const example = drawer?.querySelector("pre code")?.textContent ?? "";
	await viewer.setValue(example);
	expect(viewer.querySelector("tp-object-tree")?.textContent).toContain(
		"Music",
	);
	expect(viewer.querySelector("output")).toBeNull();
	await viewer.setValue("false");
	expect(viewer.querySelector("tp-object-tree")?.textContent).toContain(
		"false",
	);
	await viewer.setValue("");
	expect(viewer.querySelector('[data-role="output"]')?.childElementCount).toBe(
		0,
	);
});

it("prefers value over an internal script and keeps readonly in sync", async () => {
	const viewer = await mount('<script type="application/json">[1]</script>', {
		value: '{"n":2}',
		"show-code": "",
		readonly: "",
	});
	await vi.waitFor(() =>
		expect(viewer.querySelector("tp-code-editor")?.readonly).toBe(true),
	);
	expect(viewer.getValue()).toBe('{"n":2}');
	viewer.showLanguageHelp();
	expect(
		viewer.querySelector("tp-drawer[data-language-help][open]"),
	).toBeTruthy();
	expect(viewer.getValue()).toBe('{"n":2}');
	viewer.readonly = false;
	expect(viewer.querySelector("tp-code-editor")?.readonly).toBe(false);
	const output = viewer.querySelector("tp-object-tree");
	const tree = output?.querySelector("tp-tree");
	const node = tree?.querySelector("li");
	if (!tree || !node) throw new Error("Missing rendered JSON node");
	expect(tree.getAttribute("contenteditable")).toBe("false");
	expect(tree.editable).toBe(false);
	expect(tree.draggableNodes).toBe(false);
	tree.beginRename(node);
	expect(
		output?.querySelector(
			"tp-code-editor, input, textarea, [contenteditable=true]",
		),
	).toBeNull();
	expect(viewer.getValue()).toBe('{"n":2}');
});

it("refreshes live edits and restores the original JSON with Reset", async () => {
	const viewer = await mount("[1]", { "show-code": "" });
	await vi.waitFor(() =>
		expect(viewer.querySelector("tp-code-editor")).not.toBeNull(),
	);
	const editor = viewer.querySelector("tp-code-editor");
	editor?.setValue('["updated"]');
	editor?.dispatchEvent(
		new CustomEvent("tp-code-editor-change", { bubbles: true }),
	);
	await vi.waitFor(() =>
		expect(viewer.querySelector("tp-object-tree")?.textContent).toContain(
			"updated",
		),
	);
	viewer.querySelector<HTMLElement>('[data-role="reset"]')?.click();
	await vi.waitFor(() => expect(viewer.getValue()).toBe("[1]"));
	expect(viewer.querySelector("tp-code-editor")).toBe(editor);
});

it("routes both tree buttons through the public actions", async () => {
	const viewer = await mount('{"items":[1,2]}');
	const tree = viewer.querySelector("tp-object-tree");
	if (!tree) throw new Error("Missing JSON tree");
	for (const [name, method] of [
		["arrow-collapse-vertical", "collapseAll"],
		["arrow-expand-vertical", "expandAll"],
	] as const) {
		const action = vi.spyOn(viewer, method);
		const delegate = vi.spyOn(tree, method);
		viewer
			.querySelector<HTMLElement>(`tp-icon-button[name="${name}"]`)
			?.click();
		expect(action).toHaveBeenCalledOnce();
		expect(delegate).toHaveBeenCalledOnce();
	}
});
