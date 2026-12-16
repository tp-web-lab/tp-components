import { afterEach, expect, it, vi } from "vitest";
import { clearComponentDocCache, getComponentDoc } from "./component-doc.js";

const manifest = { tagname: "tp-button", attributes: [{ name: "href" }] };
afterEach(() => {
	clearComponentDocCache();
	vi.restoreAllMocks();
});

it("shares requests by manifest location while keeping results independent", async () => {
	const fetch = vi
		.spyOn(globalThis, "fetch")
		.mockImplementation(async () => Response.json(manifest));
	const [a, b] = await Promise.all([
		getComponentDoc("button"),
		getComponentDoc("tp-button"),
	]);
	a.attributes.length = 0;
	expect(b).toEqual(manifest);
	expect(await getComponentDoc("TP-BUTTON")).toEqual(manifest);
	expect(fetch).toHaveBeenCalledTimes(1);
	await getComponentDoc("button", "./custom.json");
	expect(fetch).toHaveBeenCalledTimes(2);
});
it("rejects invalid names and retries after a missing or mismatched manifest", async () => {
	const fetch = vi
		.spyOn(globalThis, "fetch")
		.mockResolvedValueOnce(Response.json({ ...manifest, tagname: "tp-icon" }))
		.mockResolvedValueOnce(Response.json(manifest));
	await expect(getComponentDoc("../button")).rejects.toThrow(TypeError);
	expect(fetch).not.toHaveBeenCalled();
	await expect(getComponentDoc("button", "./doc.json")).rejects.toThrow(
		"unavailable",
	);
	expect(await getComponentDoc("button", "./doc.json")).toEqual(manifest);
});
