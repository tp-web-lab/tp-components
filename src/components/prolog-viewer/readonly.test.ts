import { afterEach, expect, it, vi } from "vitest";
import { TpPrologViewer } from "./prolog-viewer.js";

afterEach(() => {
	document.body.replaceChildren();
	vi.unstubAllGlobals();
});
it("locks the program and query together and restores individual file permissions", async () => {
	vi.stubGlobal(
		"requestAnimationFrame",
		vi.fn(() => 0),
	);
	const viewer = new TpPrologViewer();
	viewer.readonly = true;
	viewer.innerHTML =
		'<script type="tp/prolog" filename="/program.pl">fact(a).</script><script type="tp/prolog" filename="/query.pl">fact(X).</script>';
	document.body.append(viewer);
	const editors = () => Array.from(viewer.querySelectorAll("tp-code-editor"));
	await vi.waitFor(() => expect(editors()).toHaveLength(2));
	expect(editors().map((e) => e.readonly)).toEqual([true, true]);
	viewer.readonly = false;
	expect(editors().map((e) => e.readonly)).toEqual([false, false]);
	const project = viewer.getProject();
	const file = project.findFile("/query.pl");
	if (!file) throw Error("Missing query");
	file.readonly = true;
	viewer.setProject(project);
	viewer.readonly = true;
	viewer.removeAttribute("readonly");
	await vi.waitFor(() =>
		expect(
			editors()
				.filter((e) => e.readonly)
				.map((e) => e.getAttribute("filename")),
		).toEqual(["/query.pl"]),
	);
});
