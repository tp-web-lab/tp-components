import { afterEach, expect, it } from "vitest";
import "./scheme-notebook.js";

afterEach(() => {
	document.body.replaceChildren();
});

it("selects Scheme on connection and keeps a custom title", () => {
	const notebook = document.createElement("tp-scheme-notebook");
	document.body.append(notebook);
	expect(notebook.language).toBe("scheme");
	expect(notebook.label).toBe("Scheme Notebook");
	notebook.label = "Exercises";
	notebook.remove();
	document.body.append(notebook);
	expect(notebook.label).toBe("Exercises");
});
it("respects an explicit language when connected", () => {
	const notebook = document.createElement("tp-scheme-notebook");
	notebook.setAttribute("language", "sql");
	document.body.append(notebook);
	expect(notebook.language).toBe("sql");
});
