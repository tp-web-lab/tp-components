import { afterEach, expect, it, vi } from "vitest";
import "./scheme-viewer-question.js";

afterEach(() => {
	document.body.replaceChildren();
	vi.unstubAllGlobals();
});

it("opens the Scheme viewer with the exercise source", async () => {
	vi.stubGlobal("requestAnimationFrame", () => 0);
	const question = document.createElement("tp-scheme-viewer-question");
	question.innerHTML =
		'<dl><dt>Title</dt><dd>Answer</dd></dl><script type="tp/scheme" filename="main.scm">(define answer 42)</script>';
	question.open = true;
	document.body.append(question);
	const control = question.querySelector("tp-scheme-viewer");
	await vi.waitFor(() =>
		expect(control?.getProject().findFile("/main.scm")?.content.trim()).toBe(
			"(define answer 42)",
		),
	);
	expect(
		control?.querySelector("[data-tp-programming-viewer-root]") !== null,
	).toBe(true);
	expect(question.querySelectorAll("tp-scheme-viewer")).toHaveLength(1);
});
