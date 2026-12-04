import { existsSync, readdirSync, readFileSync } from "node:fs";
import { expect, it, vi } from "vitest";
import "../icon/icon.js";
import {
	isDocumentedButton,
	mouseInstructions,
} from "../../utilities/game-help.js";

it("resolves every documented button icon and keeps button rows out of Mouse", async () => {
	const icons = new Map<string, HTMLElement>();
	const container = document.createElement("section");
	for (const name of readdirSync("src/components")) {
		const path = `src/components/${name}/${name}.json`;
		if (!existsSync(path)) continue;
		const { tagname, userHelp } = JSON.parse(readFileSync(path, "utf8"));
		const instructions = userHelp?.interactions;
		if (!instructions) continue;
		const mouseRows = (source: string) =>
			source
				.split("#### Mouse interactions")[1]
				?.split("#### Keyboard interactions")[0]
				?.split("\n")
				.filter((line) => line.startsWith("|")) ?? [];
		for (const row of mouseRows(mouseInstructions(tagname, instructions))) {
			expect(
				isDocumentedButton(tagname, row.split("|")[1] ?? ""),
				tagname,
			).toBe(false);
		}
		for (const row of mouseRows(instructions)) {
			const label = row.split("|")[1] ?? "";
			for (const match of label.matchAll(/:tp-icon:\{([^}]+)\}/g)) {
				const name = /name="([^"]+)"/.exec(match[1] ?? "")?.[1];
				if (!name) throw new Error(`Missing icon name in ${tagname}: ${label}`);
				const library = /library="([^"]+)"/.exec(match[1] ?? "")?.[1] ?? "tp";
				const key = `${library}/${name}`;
				if (icons.has(key)) continue;
				const icon = document.createElement("tp-icon");
				icon.name = name;
				icon.library = library;
				icons.set(key, icon);
				container.append(icon);
			}
		}
	}
	document.body.append(container);
	try {
		expect(icons.size).toBeGreaterThan(0);
		await vi.waitFor(
			() => {
				const missing = [...icons].filter(
					([, icon]) => !icon.querySelector("svg"),
				);
				expect(missing.map(([key]) => key)).toEqual([]);
			},
			{ timeout: 10000 },
		);
	} finally {
		container.remove();
	}
});
