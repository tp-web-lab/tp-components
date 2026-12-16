import { afterEach, expect, it } from "vitest";
import { TpGraphGeometricOptics } from "./graph-geometric-optics.js";

afterEach(() => document.body.replaceChildren());

it.each([
	"optics-medium",
	"optics-plane-interface",
	"optics-water-drop",
	"optics-biconvex-lens",
	"optics-grin-medium",
])(
	"toggles spectral refraction and restores it with undo for %s",
	async (type) => {
		const editor = new TpGraphGeometricOptics();
		editor.value = {
			version: 1,
			edges: [],
			data: { axisY: 240 },
			nodes: [
				{
					id: "source",
					type: "optics-point-source",
					x: 100,
					y: 200,
					data: { rayCount: 1, orientationAngle: -8 },
				},
				{
					id: "medium",
					type,
					x: 450,
					y: 240,
					data: {
						dispersive: false,
						radius: 110,
						height: 160,
						thickness: 60,
						radius1: 150,
						radius2: -150,
					},
				},
			],
		};
		document.body.append(editor);
		await new Promise<void>((resolve) =>
			requestAnimationFrame(() => resolve()),
		);
		editor.dispatchEvent(
			new CustomEvent("tp-graph-editor-selection-change", {
				detail: { id: "medium" },
			}),
		);
		const control = () => {
			const field = editor.querySelector<HTMLInputElement>(
				"[data-optics-dispersive]",
			);
			if (!field) throw new Error("Missing dispersion checkbox");
			return field;
		};
		expect(control().disabled).toBe(false);
		expect(control().checked).toBe(false);
		const points = () =>
			Array.from(
				editor.querySelectorAll(".tp-optics-overlay polyline"),
				(ray) => ray.getAttribute("points"),
			);
		const monochrome = points();
		control().checked = true;
		control().dispatchEvent(new Event("change"));
		expect(editor.value.nodes[1]?.data?.dispersive).toBe(true);
		expect(points().length).toBeGreaterThan(monochrome.length);
		expect(new Set(points()).size).toBeGreaterThan(monochrome.length);
		editor.undo();
		expect(editor.value.nodes[1]?.data?.dispersive).toBe(false);
		expect(points()).toEqual(monochrome);
		editor.redo();
		expect(control().checked).toBe(true);
		editor.updateDispersion(false);
		expect(points()).toEqual(monochrome);
		editor.readonly = true;
		editor.updateDispersion(true);
		expect(editor.value.nodes[1]?.data?.dispersive).toBe(false);
	},
);
