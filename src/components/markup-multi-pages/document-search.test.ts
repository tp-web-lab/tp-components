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

it("lists every matching section and resets scrolling on a new query", async () => {
	const host = document.createElement("main");
	const control = document.createElement("span");
	host.append(control);
	document.body.append(host);
	const sections = Array.from({ length: 32 }, (_, i) => ({
		title: "Match " + i,
		fragment: "match-" + i,
	}));
	vi.stubGlobal("fetch", async () =>
		Response.json({ version: 1, pages: { "page.md": sections } }),
	);
	const navigate = vi.fn();
	const search = new DocumentSearch(
		host,
		control,
		() => "/many/",
		() => [{ title: "Page", href: "/many/page.md", level: 1 }],
		navigate,
	);
	try {
		search.toggle();
		const input = control.querySelector("input")!;
		const panel = control.querySelector<HTMLElement>("[role=listbox]")!;
		const query = (value: string) => {
			input.value = value;
			input.dispatchEvent(new Event("input"));
		};
		query("match");
		await vi.waitFor(() =>
			expect(panel.querySelectorAll("a")).toHaveLength(32),
		);
		panel.scrollTop = 100;
		query("match 2");
		expect(panel.scrollTop).toBe(0);
		query("match");
		input.dispatchEvent(
			new KeyboardEvent("keydown", { key: "ArrowUp", altKey: true }),
		);
		input.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter" }));
		expect(navigate).toHaveBeenCalledWith("/many/page.md#match-31");
	} finally {
		search.dispose();
		host.remove();
		vi.unstubAllGlobals();
	}
});
