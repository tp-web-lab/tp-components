import { afterEach, expect, it, vi } from "vitest";
import { clearComponentDocCache } from "../../utilities/component-doc.js";
import "./component-doc.js";
import "../copy-code/copy-code.js";

afterEach(() => {
	document.body.replaceChildren();
	clearComponentDocCache();
	vi.restoreAllMocks();
});
it("loads one section without creating a viewer or interactive preview", async () => {
	const fetch = vi.spyOn(globalThis, "fetch").mockImplementation(async () =>
		Response.json({
			tagname: "tp-button",
			attributes: [{ name: "href" }],
			methods: [{ name: "click()" }],
			examples: [{ code: "<tp-button>Go</tp-button>" }],
		}),
	);
	const doc = document.createElement("tp-component-doc");
	doc.tag = "tp-button";
	doc.section = "attributes";
	document.body.append(doc);
	await vi.waitFor(() => expect(doc.textContent).toContain("href"));
	expect(
		doc.querySelector("tp-component-viewer, tp-component-editor, iframe"),
	).toBeNull();
	expect(doc.textContent).not.toContain("click()");
	doc.section = "methods";
	expect(doc.textContent).toContain("click()");
	doc.section = "examples";
	expect(doc.querySelector("code")?.textContent).toContain("<tp-button>");
	expect(doc.querySelector("tp-button")).toBeNull();
	expect(fetch).toHaveBeenCalledTimes(1);
});

it("shows the six initial content tabs for flip cards without executing the sample HTML", async () => {
	const { default: api } = await import("../flip-card/flip-card.json");
	vi.spyOn(globalThis, "fetch").mockImplementation(async () =>
		Response.json(api),
	);
	const doc = document.createElement("tp-component-doc");
	doc.tag = "tp-flip-card";
	doc.setAttribute("initial-tab", "initial-content");
	document.body.append(doc);
	await vi.waitFor(
		() =>
			expect(
				doc.querySelector("[data-component-initial-content] [role=tab]"),
			).toBeTruthy(),
		{ timeout: 10000 },
	);
	const selected = doc.querySelector("[role=tab][aria-selected=true]");
	expect(selected?.textContent?.trim()).toBe("Initial content");
	const initial = doc.querySelector("[data-component-initial-content]");
	const labels = Array.from(
		initial?.querySelectorAll("[role=tab]") ?? [],
		(el) => el.textContent?.trim(),
	);
	expect(labels).toEqual([
		"no content",
		"value attribute",
		"internal HTML",
		"internal script",
		"external file",
		"Javascript API",
	]);
	expect(initial?.textContent).toContain("<ol>");
	expect(initial?.textContent).toContain("backward compatibility");
	expect(initial?.querySelector("tp-flip-card")).toBeNull();
	doc.section = "initial-content";
	await vi.waitFor(() =>
		expect(doc.textContent).toContain("backward compatibility"),
	);
	expect(doc.querySelector("[data-api-table]")).toBeNull();
}, 15000);
