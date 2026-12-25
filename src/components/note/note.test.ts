import { afterEach, expect, it, vi } from "vitest";
import "./note.js";
import "../listof/listof.js";

afterEach(() => document.body.replaceChildren());

it("reflects ref without replacing the authored content", () => {
	const entry = document.createElement("tp-note");
	const child = document.createElement("strong");
	entry.append(child);
	document.body.append(entry);
	expect(entry.ref).toBe("");
	entry.ref = "key";
	expect(entry.getAttribute("ref")).toBe("key");
	entry.setAttribute("ref", "second");
	expect(entry.ref).toBe("second");
	entry.removeAttribute("ref");
	expect(entry.ref).toBe("");
	expect(entry.contains(child)).toBe(true);
});

it("renders the note entry in its local list", async () => {
	const entry = document.createElement("tp-note");
	const list = document.createElement("tp-listof");
	list.selector = "tp-note";
	entry.ref = "first";
	document.body.append(list, entry);
	entry.innerHTML = '<p id="unique">Read <em>this</em></p>';
	await vi.waitFor(() =>
		expect(list.querySelector("li em")?.textContent).toBe("this"),
	);
	expect(document.querySelectorAll("#unique")).toHaveLength(1);
	entry.textContent = "Revised";
	await vi.waitFor(() => expect(list.textContent).toContain("Revised"));
});
