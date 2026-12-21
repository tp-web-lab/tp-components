import { afterEach, beforeEach, expect, it, vi } from "vitest";
import "./word-cloud.js";

beforeEach(() => {
	vi.stubGlobal(
		"ResizeObserver",
		class {
			observe() {}
			disconnect() {}
		},
	);
});
afterEach(() => {
	document.body.replaceChildren();
	vi.unstubAllGlobals();
});

it.each([
	["<tp-icon name='logo-tp'></tp-icon>", "foreignObject"],
	["<img src='cloud.png' alt='Cloud'>", "image"],
])(
	"centers the first media item %s in SVG coordinates",
	async (markup, tag) => {
		const cloud = document.createElement("tp-word-cloud");
		cloud.innerHTML = `<ol><li>${markup}</li><li><img src="other.png"></li></ol>`;
		document.body.append(cloud);
		await vi.waitFor(() =>
			expect(cloud.hasAttribute("data-cloud-ready")).toBe(true),
		);
		expect(cloud.querySelector("svg[data-word-cloud].tp-default")).toBeTruthy();
		expect(
			cloud.querySelector("[data-word-cloud-background].tp-default"),
		).toBeTruthy();
		const first = cloud.querySelector(`svg[data-word-cloud] > ${tag}`);
		expect(first).toBeTruthy();
		const size = Number(first?.getAttribute("width"));
		expect(size).toBeGreaterThan(0);
		expect(first?.getAttribute("x")).toBe(String(-size / 2));
		expect(first?.getAttribute("y")).toBe(String(-size / 2));
		const second = cloud.querySelector(
			"svg[data-word-cloud] > image:last-child",
		);
		expect(Number(second?.getAttribute("width"))).toBeLessThan(size);
		expect(second?.getAttribute("preserveAspectRatio")).toBe("xMidYMid meet");
		cloud
			.querySelector("ol li:last-child img")
			?.setAttribute("src", "changed.png");
		await vi.waitFor(() =>
			expect(
				cloud
					.querySelector("svg[data-word-cloud] > image:last-child")
					?.getAttribute("href"),
			).toBe(new URL("changed.png", document.baseURI).href),
		);
	},
);
