import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { required } from "./required.js";

type Language =
	| "javascript"
	| "typescript"
	| "ocaml"
	| "scheme"
	| "python"
	| "prolog";

export function testInterpreterQuestion(
	language: Language,
	source: string,
	query: string,
	next: string,
) {
	beforeEach(() => {
		vi.stubGlobal("requestAnimationFrame", () => 0);
	});
	afterEach(() => {
		document.body.replaceChildren();
		vi.unstubAllGlobals();
	});
	function mount(value?: string) {
		const question = document.createElement(
			`tp-${language}-interpreter-question` as const,
		);
		question.open = true;
		question.innerHTML = `<dl><dt>Title</dt><dd>Evaluate</dd></dl><script type="tp/${language}">${source}</script>`;
		question.query = query;
		if (value !== undefined) question.setAttribute("value", value);
		document.body.append(question);
		const interpreter = required(
			question.querySelector(`tp-${language}` as const),
		);
		return { question, interpreter };
	}
	it(`loads the inline ${language} program and updates the query in place`, () => {
		const { question, interpreter } = mount();
		expect(interpreter.mode).toBe("simple");
		expect(interpreter.value).toBe(source);
		expect(interpreter.query).toBe(query);
		question.query = next;
		expect(interpreter.query).toBe(next);
	});
	it("gives the value attribute priority and clears it on removal", () => {
		const { question, interpreter } = mount(next);
		expect(interpreter.value).toBe(next);
		question.removeAttribute("value");
		expect(interpreter.value).toBe("");
	});
}
