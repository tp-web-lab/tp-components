import { afterEach, expect, it } from "vitest";
import "./ocaml-notebook.js";

afterEach(() => {
	document.body.replaceChildren();
});

it("selects OCaml on connection and keeps a custom title", () => {
	const notebook = document.createElement("tp-ocaml-notebook");
	document.body.append(notebook);
	expect(notebook.language).toBe("ocaml");
	expect(notebook.label).toBe("OCaml Notebook");
	notebook.label = "Exercises";
	notebook.remove();
	document.body.append(notebook);
	expect(notebook.label).toBe("Exercises");
});
it("respects an explicit language when connected", () => {
	const notebook = document.createElement("tp-ocaml-notebook");
	notebook.setAttribute("language", "sql");
	document.body.append(notebook);
	expect(notebook.language).toBe("sql");
});
