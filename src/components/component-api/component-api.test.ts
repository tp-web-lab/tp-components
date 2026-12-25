import { afterEach, expect, it, vi } from "vitest";
import { clearComponentDocCache } from "../../utilities/component-doc.js";
import "./component-api.js";

afterEach(() => {
	document.body.replaceChildren();
	clearComponentDocCache();
	vi.unstubAllGlobals();
});
function mount(pages: Record<string, string>) {
	vi.stubGlobal(
		"fetch",
		vi.fn(async (url: string) =>
			Response.json(
				url.endsWith("component-pages.json")
					? pages
					: { tagname: "tp-button", classname: "TpButton", attributes: [] },
			),
		),
	);
	const api = document.createElement("tp-component-api");
	api.tag = "tp-button";
	document.body.append(api);
	return api;
}
it("loads the mapped TypeDoc page with its class title", async () => {
	const api = mount({ "tp-button": "classes/TpButton.html" });
	await vi.waitFor(() =>
		expect(api.querySelector("iframe")?.title).toBe("API · TpButton"),
	);
	expect(api.querySelector("iframe")?.src).toMatch(
		/\/api\/classes\/TpButton.html$/,
	);
	expect(api.querySelector("[aria-busy]")).toBeNull();
	api.tag = "";
	expect(api.querySelector("iframe")).toBeNull();
});
it("reports a missing page and clears the busy state", async () => {
	const api = mount({});
	await vi.waitFor(() =>
		expect(api.textContent).toContain(
			"Unable to load the full API for tp-button",
		),
	);
	expect(api.querySelector("iframe, [aria-busy]")).toBeNull();
});
