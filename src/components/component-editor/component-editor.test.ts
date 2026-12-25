import { afterEach, expect, it, vi } from "vitest";
import { required } from "../../test-helpers/required.js";
import "./component-editor.js";

afterEach(() => {
	document.body.replaceChildren();
	vi.unstubAllGlobals();
});
it("edits author attributes and restores the original custom element", async () => {
	vi.stubGlobal("requestAnimationFrame", () => 0);
	const editor = document.createElement("tp-component-editor");
	const source = '<x-card title="First"><strong>Example</strong></x-card>';
	editor.innerHTML = `<script type="tp/html">${source}</script>`;
	document.body.append(editor);
	await vi.waitFor(() => expect(editor.getConfiguredHTML()).toBe(source));
	const field = required(
		editor.querySelector<HTMLElementTagNameMap["tp-textfield"]>(
			'[data-component-setting="title"]',
		),
	);
	field.value = "A & B";
	field.dispatchEvent(new Event("input"));
	expect(editor.getConfiguredHTML()).toBe(source.replace("First", "A &amp; B"));
	editor.resetDefaults();
	expect(editor.getConfiguredHTML()).toBe(source);
});
it("rejects plain HTML without an editable custom element", async () => {
	const editor = document.createElement("tp-component-editor");
	editor.innerHTML = '<script type="tp/html"><p>Text</p></script>';
	document.body.append(editor);
	await vi.waitFor(() =>
		expect(editor.querySelector("[role=alert]")?.textContent).toContain(
			"custom element",
		),
	);
	expect(editor.getConfiguredHTML()).toBe("");
});
