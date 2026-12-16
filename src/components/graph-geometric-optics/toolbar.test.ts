import { afterEach, expect, it } from "vitest";
import { TpGraphGeometricOptics } from "./graph-geometric-optics.js";

afterEach(() => document.body.replaceChildren());

it("switches between a bare bench, selected groups and the full toolbar", async () => {
	const editor = new TpGraphGeometricOptics();
	editor.innerHTML =
		'<script type="tp/graph">{"version":1,"nodes":[],"edges":[]}</script>';
	document.body.append(editor);
	await new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));
	const top = () => editor.querySelector<HTMLElement>(".tp-graph-toolbar");
	const bottom = () =>
		editor.querySelector<HTMLElement>(".tp-graph-specific-toolbar");
	expect(top()?.hidden).toBe(true);
	expect(bottom()?.hidden).toBe(true);
	editor.toolbar = "view, analysis fullscreen";
	expect(top()?.hidden).toBe(false);
	expect(bottom()?.hidden).toBe(true);
	for (const selector of [
		'[data-action="toggle-grid"]',
		'[data-action="toggle-analysis"]',
		"tp-fullscreen",
	]) {
		expect(
			top()?.querySelector(selector)?.hasAttribute("data-optics-omitted"),
		).toBe(false);
	}
	expect(
		top()
			?.querySelector('[data-action="undo"]')
			?.hasAttribute("data-optics-omitted"),
	).toBe(true);
	editor.toolbar = "parameters";
	expect(top()?.hidden).toBe(true);
	expect(bottom()?.hidden).toBe(false);
	editor.toolbar = null;
	expect(bottom()?.hidden).toBe(true);
	editor.toolbar = "";
	expect(top()?.hidden).toBe(false);
	expect(bottom()?.hidden).toBe(false);
	expect(top()?.querySelector("[data-optics-omitted]")).toBeNull();
});
