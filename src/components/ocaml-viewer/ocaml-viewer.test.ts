import { afterEach, beforeEach, expect, it, vi } from "vitest";
import "./ocaml-viewer.js";

beforeEach(() => {
	vi.stubGlobal("requestAnimationFrame", () => 0);
});
afterEach(() => {
	document.body.replaceChildren();
	vi.unstubAllGlobals();
});

it("uses the named OCaml script as the compact viewer entry", async () => {
	const viewer = document.createElement("tp-ocaml-viewer");
	viewer.innerHTML =
		'<script type="tp/ocaml" filename="answer.ml">let answer = 42;;</script>';
	document.body.append(viewer);
	await vi.waitFor(() => expect(viewer.getProject().entry).toBe("/answer.ml"));
	expect(viewer.getProject().findFile("/answer.ml")?.content.trim()).toBe(
		"let answer = 42;;",
	);
	expect(viewer.getProject().findFile("/main.ml")).toBeFalsy();
	expect(
		viewer
			.querySelector("[data-tp-programming-viewer-language]")
			?.getAttribute("name"),
	).toBe("ocaml-viewer");
});
it("propagates read-only changes to the code editor", async () => {
	const viewer = document.createElement("tp-ocaml-viewer");
	document.body.append(viewer);
	await vi.waitFor(() =>
		expect(viewer.querySelector("tp-code-editor")).toBeTruthy(),
	);
	viewer.readonly = true;
	expect(viewer.querySelector("tp-code-editor")?.readonly).toBe(true);
	viewer.readonly = false;
	expect(viewer.querySelector("tp-code-editor")?.readonly).toBe(false);
});
