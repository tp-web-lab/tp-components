import { readdirSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { expect, expectTypeOf, it } from "vitest";
import type { TpRenderable } from "../components/base/base.js";

it("keeps every TP component implementation in light DOM", () => {
	const root = resolve(process.cwd(), "src/components");
	const violations = readdirSync(root, { recursive: true })
		.map(String)
		.filter((name) => name.endsWith(".ts") && !name.endsWith(".test.ts"))
		.filter((name) =>
			/\battachShadow\s*\(|\bshadowrootmode\s*=|\bextends\s+LitElement\b/.test(
				readFileSync(resolve(root, name), "utf8"),
			),
		);
	expect(violations).toEqual([]);
});

it("requires the render contract for every TP element with its own presentation", () => {
	// tp-adocviewer belongs to the standalone @tp/tp-asciidoc package.
	type Tag = Exclude<
		Extract<keyof HTMLElementTagNameMap, `tp-${string}`>,
		"tp-adocviewer"
	>;
	type WithoutRender = {
		[K in Tag]: HTMLElementTagNameMap[K] extends TpRenderable ? never : K;
	}[Tag];
	expectTypeOf<WithoutRender>().toEqualTypeOf<
		"tp-base" | "tp-biblio" | "tp-glossary" | "tp-index" | "tp-note"
	>();
});
