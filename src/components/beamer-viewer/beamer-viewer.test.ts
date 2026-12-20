import { afterEach, expect, it, vi } from "vitest";
import { TpBeamerViewer } from "./beamer-viewer.js";

afterEach(() => {
	document.body.replaceChildren();
	vi.unstubAllGlobals();
});
const frame = "\\begin{frame}{Test}First\\pause Second\\end{frame}";
it("runs edits, resets the selected source and centers without losing navigation", async () => {
	vi.stubGlobal(
		"requestAnimationFrame",
		vi.fn(() => 0),
	);
	const el = new TpBeamerViewer();
	el.setAttribute("show-code", "");
	el.innerHTML = `<script type="tp/beamer">${frame}</script>`;
	document.body.append(el);
	await vi.waitFor(() =>
		expect(el.presentation?.textContent).toContain("First"),
	);
	el.presentation?.next();
	el.centered = true;
	expect(el.presentation?.centered).toBe(true);
	expect(el.presentation?.querySelector("output")?.textContent).toBe("1.2/1");
	await vi.waitFor(() =>
		expect(el.querySelector("tp-code-editor")).toBeTruthy(),
	);
	el.querySelector("tp-code-editor")?.setValue(
		frame.replace("First", "Changed"),
	);
	await el.run();
	expect(el.presentation?.textContent).toContain("Changed");
	el.reset();
	await vi.waitFor(() =>
		expect(el.presentation?.textContent).toContain("First"),
	);
});
it("selects named presentations independently of their frames", async () => {
	const el = new TpBeamerViewer();
	el.value =
		"% !tp-example A\n" +
		frame +
		"\n% !tp-example B\n" +
		frame.replace("First", "Other");
	document.body.append(el);
	await vi.waitFor(() =>
		expect(el.presentation?.textContent).toContain("First"),
	);
	const picker = el.querySelector("select");
	if (!picker) throw Error("Missing example selector");
	picker.value = "B";
	picker.dispatchEvent(new Event("change"));
	await vi.waitFor(() =>
		expect(el.presentation?.textContent).toContain("Other"),
	);
});
