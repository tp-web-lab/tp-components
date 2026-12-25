import { afterEach, expect, it, vi } from "vitest";
import "./glossary.js";
import "../listof/listof.js";

afterEach(() => document.body.replaceChildren());

it("reflects ref without replacing the authored content", () => {
	const entry = document.createElement("tp-glossary");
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

it("renders the glossary entry in its local list", async () => {
	const entry = document.createElement("tp-glossary");
	const list = document.createElement("tp-listof");
	list.selector = "tp-glossary";
	entry.ref = "first";
	document.body.append(list, entry);
	entry.title = "Angle";
	entry.innerHTML = '<span slot="label"><em>Angle</em></span>Rotation';
	await vi.waitFor(() =>
		expect(list.querySelector("dt em")?.textContent).toBe("Angle"),
	);
	expect(list.querySelector("dd")?.textContent).toBe("Rotation");
});
