import { afterEach, beforeEach, expect, it, vi } from "vitest";
import "./lsystem-viewer.js";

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

it("applies and removes the iteration override without editing the definition", async () => {
	const viewer = document.createElement("tp-lsystem-viewer");
	viewer.value = "axiom: F\niterations: 2\nrule: F => FF";
	viewer.setAttribute("iterations", "3");
	document.body.append(viewer);
	const preview = () => viewer.querySelector("tp-lsystem")?.textContent;
	await vi.waitFor(() => expect(preview()).toContain("Iteration 3 / 3"));
	viewer.removeAttribute("iterations");
	await vi.waitFor(() => expect(preview()).toContain("Iteration 2 / 2"));
	expect(viewer.getValue()).toBe(viewer.value);
});
it("clears the previous drawing when the source becomes empty", async () => {
	const viewer = document.createElement("tp-lsystem-viewer");
	viewer.value = "axiom: F\nrule: F => FF";
	document.body.append(viewer);
	await vi.waitFor(() =>
		expect(viewer.querySelector("tp-lsystem svg")).toBeTruthy(),
	);
	await viewer.setValue("");
	expect(viewer.querySelector("tp-lsystem")).toBeNull();
});
