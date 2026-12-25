import { existsSync, readdirSync, readFileSync } from "node:fs";
import { afterEach, expect, it, vi } from "vitest";
import {
	clearComponentDocCache,
	componentAttributes,
	getComponentDoc,
} from "./component-doc.js";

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

it("matches every Initial configuration instruction to one viewer attribute", async () => {
	const files = new Map<string, string>();
	for (const name of readdirSync("src/components")) {
		const file = `src/components/${name}/${name}.json`;
		if (existsSync(file)) files.set(name, readFileSync(file, "utf8"));
	}
	expect(files.size).toBeGreaterThan(0);
	vi.spyOn(globalThis, "fetch").mockImplementation(async (url) => {
		const name = String(url).split("/").at(-2) ?? "";
		const data = files.get(name);
		return data ? new Response(data) : new Response(null, { status: 404 });
	});
	// Keep all manifests available for inheritance, including classes without a guide.
	for (const name of readdirSync("public/docs/components")) {
		if (!files.has(name)) continue;
		const page = readFileSync(
			`public/docs/components/${name}/index.md`,
			"utf8",
		);
		const section = page.match(
			/^### Initial configuration\s*\n([\s\S]*?)(?=^#{1,3} )/m,
		)?.[1];
		expect(section, name).toBeTruthy();
		const names = section
			?.trim()
			.split(/\r?\n/)
			.filter((line) => line.trim())
			.map((line) => {
				const instruction =
					/^- To .+?, (?:set `([\w-]+)` to .+|add (?:the boolean )?`([\w-]+)`.*)\.$/.exec(
						line,
					);
				expect(instruction, `${name}: ${line}`).toBeTruthy();
				return instruction?.[1] ?? instruction?.[2];
			});
		const attributes = componentAttributes(await getComponentDoc(name));
		expect(names?.sort(), name).toEqual(
			attributes.map((item) => item.name).sort(),
		);
		expect(new Set(names).size, name).toBe(names?.length);
	}
});
