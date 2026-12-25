import { afterEach, expect, it, vi } from "vitest";
import "./biblio.js";
import "../listof/listof.js";

afterEach(() => document.body.replaceChildren());

it("reflects ref without replacing the authored content", () => {
	const entry = document.createElement("tp-biblio");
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

it("renders the biblio entry in its local list", async () => {
	const entry = document.createElement("tp-biblio");
	const list = document.createElement("tp-listof");
	list.selector = "tp-biblio";
	entry.ref = "first";
	document.body.append(list, entry);
	entry.title = "Book";
	entry.innerHTML = "<cite>Optics</cite>";
	await vi.waitFor(() =>
		expect(list.querySelector("dt")?.textContent).toBe("first"),
	);
	expect(list.querySelector("dd cite")?.textContent).toBe("Optics");
	entry.ref = "revised";
	await vi.waitFor(() =>
		expect(list.querySelector("dt")?.textContent).toBe("revised"),
	);
});
