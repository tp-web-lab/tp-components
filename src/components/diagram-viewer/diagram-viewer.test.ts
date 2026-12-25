import { afterEach, beforeEach, expect, it, vi } from "vitest";
import "./diagram-viewer.js";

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
});
afterEach(() => {
	document.body.replaceChildren();
	vi.unstubAllGlobals();
});

it("keeps the engine button and its action in sync with attribute changes", async () => {
	const viewer = document.createElement("tp-diagram-viewer");
	document.body.append(viewer);
	await vi.waitFor(() =>
		expect(viewer.querySelector("[data-engine-label]")).toBeTruthy(),
	);
	const engine = viewer.querySelector<HTMLElement>('[data-role="engine"]');
	viewer.engine = "mermaid";
	expect(engine?.title).toBe("Switch to Pele");
	expect(engine?.textContent).toContain("Mermaid");
	viewer.setAttribute("engine", "unknown");
	expect(viewer.engine).toBe("pele");
	expect(engine?.title).toBe("Switch to Mermaid");
	expect(engine?.textContent).toContain("Pele");
});
it("updates the SVG accessible label without replacing the source", async () => {
	const viewer = document.createElement("tp-diagram-viewer");
	viewer.value = "flowchart LR\nRain --> River";
	document.body.append(viewer);
	await vi.waitFor(() =>
		expect(viewer.querySelector("tp-diagram")).toBeTruthy(),
	);
	viewer.setAttribute("label", "Water cycle");
	await vi.waitFor(() =>
		expect(
			viewer.querySelector("tp-diagram svg")?.getAttribute("aria-label"),
		).toBe("Water cycle"),
	);
	expect(viewer.getValue()).toBe(viewer.value);
});
