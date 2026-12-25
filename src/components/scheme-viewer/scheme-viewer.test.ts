import { afterEach, beforeEach, expect, it, vi } from "vitest";
import "./scheme-viewer.js";

beforeEach(() => {
	vi.stubGlobal("requestAnimationFrame", () => 0);
});
afterEach(() => {
	document.body.replaceChildren();
	vi.unstubAllGlobals();
});

it("uses the named Scheme script as the compact viewer entry", async () => {
	const viewer = document.createElement("tp-scheme-viewer");
	viewer.innerHTML =
		'<script type="tp/scheme" filename="answer.scm">(define answer 42)</script>';
	document.body.append(viewer);
	await vi.waitFor(() => expect(viewer.getProject().entry).toBe("/answer.scm"));
	expect(viewer.getProject().findFile("/answer.scm")?.content.trim()).toBe(
		"(define answer 42)",
	);
	expect(viewer.getProject().findFile("/main.scm")).toBeFalsy();
	expect(
		viewer
			.querySelector("[data-tp-programming-viewer-language]")
			?.getAttribute("name"),
	).toBe("scheme-viewer");
});
it("propagates read-only changes to the code editor", async () => {
	const viewer = document.createElement("tp-scheme-viewer");
	document.body.append(viewer);
	await vi.waitFor(() =>
		expect(viewer.querySelector("tp-code-editor")).toBeTruthy(),
	);
	viewer.readonly = true;
	expect(viewer.querySelector("tp-code-editor")?.readonly).toBe(true);
	viewer.readonly = false;
	expect(viewer.querySelector("tp-code-editor")?.readonly).toBe(false);
});
