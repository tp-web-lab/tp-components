import { readFileSync } from "node:fs";
import { afterEach, expect, it } from "vitest";
import { required } from "../../test-helpers/required.js";
import { TpGraphGeometricOptics } from "./graph-geometric-optics.js";

afterEach(() => document.body.replaceChildren());

it("fixes the lens and keeps the magnifying glass object on axis", async () => {
	const bench = new TpGraphGeometricOptics();
	bench.toolbar = "view parameters";
	bench.value = JSON.parse(
		readFileSync(
			"public/docs/components/graph-geometric-optics/examples/magnifying-glass.json",
			"utf8",
		),
	);
	document.body.append(bench);
	await new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));
	const drag = (selector: string, x: number, y: number) => {
		const target = required(bench.querySelector(selector));
		target.dispatchEvent(
			new MouseEvent("pointerdown", {
				bubbles: true,
				clientX: 10,
				clientY: 20,
			}),
		);
		for (const type of ["pointermove", "pointerup"])
			bench.dispatchEvent(
				new MouseEvent(type, {
					bubbles: true,
					clientX: 10 + x,
					clientY: 20 + y,
				}),
			);
	};
	drag('[data-node-id="lens"]', 80, 35);
	bench.updateParameter("focalLength", 50);
	expect(bench.moveSelectionBy(20, 40)).toBe(false);
	drag('[data-node-id="object"] .tp-graph-label', 200, 70);
	expect(bench.value.nodes[0]).toMatchObject({ x: 200, y: 240 });
	expect(bench.analyze().imageKind).toBe("afocal");
	expect(
		bench
			.querySelector('[data-optics-parameter="y"]')
			?.hasAttribute("disabled"),
	).toBe(true);
	bench.updateParameter("y", 50);
	expect(bench.moveSelectionBy(0, 5)).toBe(false);
	bench.selectMany(["object", "lens"]);
	expect(bench.moveSelectionBy(40, 8)).toBe(true);
	expect(bench.value.nodes[0]).toMatchObject({ x: 240, y: 240 });
	expect(bench.value.nodes[1]).toMatchObject({
		x: 300,
		y: 240,
		data: { focalLength: 100 },
	});
	expect(bench.analyze().imageKind).toBe("virtual");
	expect(bench.undo()).toBe(true);
	expect(bench.value.nodes[0]).toMatchObject({ x: 200, y: 240 });
});
