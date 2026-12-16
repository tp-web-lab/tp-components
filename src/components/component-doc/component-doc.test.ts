import { afterEach, expect, it, vi } from "vitest";
import { clearComponentDocCache } from "../../utilities/component-doc.js";
import "./component-doc.js";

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
