import { expect, it, vi } from "vitest";
import { DocumentSearch } from "./document-search.js";

it("opens a section on an unvisited page using a single index request", async () => {
	const host = document.createElement("main");
	const control = document.createElement("span");
	host.append(control);
	document.body.append(host);
	const request = vi.fn(async (_url: string) =>
		Response.json({
			version: 1,
			pages: {
				"Programming/prolog": [
					{ title: "Prolog", fragment: "prolog", pageTitle: true },
					{ title: "Writing Prolog queries", fragment: "queries" },
					{ title: "Keyboard shortcuts", fragment: "shortcuts" },
				],
				"notebook.md": [
					{
						title: "Prolog Notebook",
						fragment: "prolog-notebook",
						pageTitle: true,
					},
				],
				"sudoku.md": [
					{ title: "Keyboard shortcuts", fragment: "keyboard-shortcuts" },
				],
			},
		}),
	);
	vi.stubGlobal("fetch", request);
	const navigate = vi.fn();
	const search = new DocumentSearch(
		host,
		control,
		() => "/guide/",
		() => [
			{ title: "Sudoku", href: "/guide/sudoku.md", level: 1 },
			{ title: "Programming", href: "/guide/programming", level: 1 },
			{ title: "Notebooks", href: "/guide/notebooks", level: 2 },
			{ title: "Prolog", href: "/guide/notebook.md", level: 3 },
			...["Programming", "Questions"].flatMap((group) => [
				{ title: group, href: "/guide/" + group, level: 1 },
				{ title: "Viewers", href: "/guide/" + group + "/viewers", level: 2 },
				{ title: "Prolog", href: "/guide/" + group + "/prolog", level: 3 },
			]),
		],
		navigate,
	);
	try {
		search.toggle();
		const input = control.querySelector("input")!;
		input.value = "sudoku keyboard";
		input.dispatchEvent(new Event("input"));
		await vi.waitFor(() =>
			expect(control.querySelector("a")?.textContent).toBe(
				"Sudoku › Keyboard shortcuts",
			),
		);
		input.dispatchEvent(
			new KeyboardEvent("keydown", { key: "ArrowDown", altKey: true }),
		);
		input.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter" }));
		expect(navigate).toHaveBeenCalledWith(
			"/guide/sudoku.md#keyboard-shortcuts",
		);
		search.toggle();
		input.value = "prolog";
		input.dispatchEvent(new Event("input", { bubbles: true }));
		expect(
			[...control.querySelectorAll("a")].map((link) => link.textContent),
		).toEqual([
			"Programming › Notebooks › Prolog",
			"Questions › Viewers › Prolog",
			"Programming › Viewers › Prolog › Writing Prolog queries",
		]);
		input.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowUp" }));
		expect(input.value).toBe("sudoku keyboard");
		input.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowDown" }));
		expect(input.value).toBe("prolog");
		const field = control.querySelector("tp-textfield")!;
		expect(field.clearable).toBe(true);
		field.clear();
		expect(input.value).toBe("");
		input.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowUp" }));
		expect(input.value).toBe("prolog");
		expect(request.mock.calls.map((call) => call[0])).toEqual([
			"/guide/search-index.json",
		]);
	} finally {
		search.dispose();
		host.remove();
		vi.unstubAllGlobals();
	}
});
