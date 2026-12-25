import { afterEach, expect, it, vi } from "vitest";
import "./ocaml-playground-question.js";

afterEach(() => {
	document.body.replaceChildren();
	vi.unstubAllGlobals();
});

it("opens the OCaml playground with the exercise source", async () => {
	vi.stubGlobal("requestAnimationFrame", () => 0);
	const question = document.createElement("tp-ocaml-playground-question");
	question.innerHTML =
		'<dl><dt>Title</dt><dd>Answer</dd></dl><script type="tp/ocaml" filename="main.ml">let answer = 42;;</script>';
	question.open = true;
	document.body.append(question);
	const control = question.querySelector("tp-ocaml-playground");
	await vi.waitFor(() =>
		expect(control?.getProject().findFile("/main.ml")?.content.trim()).toBe(
			"let answer = 42;;",
		),
	);
	expect(
		control?.querySelector("[data-tp-programming-viewer-root]") !== null,
	).toBe(false);
	expect(question.querySelectorAll("tp-ocaml-playground")).toHaveLength(1);
});
