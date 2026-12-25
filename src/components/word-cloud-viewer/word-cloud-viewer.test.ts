import { afterEach, beforeEach, expect, it, vi } from "vitest";
import "./word-cloud-viewer.js";

beforeEach(() => {
	vi.stubGlobal(
		"ResizeObserver",
		class {
			observe() {}
			unobserve() {}
			disconnect() {}
		},
	);
	vi.stubGlobal("requestAnimationFrame", () => 0);
	Object.defineProperty(SVGElement.prototype, "getBBox", {
		configurable: true,
		value: () => new DOMRect(0, 0, 45, 18),
	});
});
afterEach(() => {
	document.body.replaceChildren();
	vi.unstubAllGlobals();
	Reflect.deleteProperty(SVGElement.prototype, "getBBox");
});

it.each([
	["12", "-120", "4", "-90"],
	["0", "140", "0.1", "90"],
	["bad", "bad", "1", "0"],
])(
	"normalizes scale %s and rotation %s",
	async (scale, rotate, expectedScale, expectedRotation) => {
		const viewer = document.createElement("tp-word-cloud-viewer");
		viewer.value = `scale = ${scale}\nrotate = ${rotate}\n\nOcean\nWind`;
		document.body.append(viewer);
		await vi.waitFor(() =>
			expect(viewer.querySelector("tp-word-cloud")).toBeTruthy(),
		);
		const cloud = viewer.querySelector("tp-word-cloud");
		expect(cloud?.getAttribute("scale")).toBe(expectedScale);
		expect(cloud?.getAttribute("rotate")).toBe(expectedRotation);
		expect(
			Array.from(
				viewer.querySelectorAll("tp-word-cloud li"),
				(li) => li.textContent,
			),
		).toEqual(["Ocean", "Wind"]);
		expect(viewer.getValue()).toBe(viewer.value);
	},
);
