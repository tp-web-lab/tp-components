import { afterEach, expect, it, vi } from "vitest";
import { TpExercise } from "./exercise.js";

const html =
	'<dl><dt>Title</dt><dd>Light</dd><dt>Context</dt><dd><img src="mirror.svg"></dd><dt>Questions</dt><dd><tp-question><dl><dt>Title</dt><dd>Reflection</dd></dl></tp-question></dd></dl>';
const rst = "Title\n   Light\n\nContext\n   Observe the mirror.";
// Pyodide runs Docutils in the browser.
vi.mock("../restructuredtext/restructuredtext.js", () => ({
	renderRestructuredTextToHtml(source: string) {
		expect(source).toBe(rst);
		return "<dl><dt>Title</dt><dd><p>Light</p></dd><dt>Context</dt><dd><p>Observe the mirror.</p></dd></dl>";
	},
}));
afterEach(() => {
	document.body.replaceChildren();
	vi.unstubAllGlobals();
});

it.each([
	["html", "<tp-exercise>" + html + "</tp-exercise>"],
	["md", "Title\n: Light\n\nContext\n: Observe the mirror."],
	["adoc", "Title:: Light\nContext:: Observe the mirror."],
	[
		"latex",
		String.raw`\begin{description}
\item[{Title}] Light
\item[{Context}] Observe the mirror.
\end{description}`,
	],
	["rst", rst],
])("loads a .%s exercise definition", async (extension, source) => {
	vi.stubGlobal(
		"fetch",
		vi.fn(async () => new Response(source)),
	);
	const e = new TpExercise();
	e.src = "https://example.org/optics/exercise." + extension + "?v=1";
	e.open = true;
	document.body.append(e);
	await vi.waitFor(() =>
		expect(
			e.querySelector("[data-tp-exercise-title]")?.textContent?.trim(),
		).toBe("Light"),
	);
	expect(e.querySelector("details")?.open).toBe(true);
	if (extension === "html") {
		expect(e.querySelector("img")?.src).toBe(
			"https://example.org/optics/mirror.svg",
		);
		expect(e.querySelector("tp-question > details > summary")).not.toBeNull();
	}
});

it("ignores an obsolete fetch and restores the inline exercise when src is removed", async () => {
	let finish!: (response: Response) => void;
	vi.stubGlobal(
		"fetch",
		vi
			.fn()
			.mockImplementationOnce(
				() =>
					new Promise<Response>((resolve) => {
						finish = resolve;
					}),
			)
			.mockResolvedValueOnce(new Response(html)),
	);
	const e = new TpExercise();
	e.innerHTML = "<dl><dt>Title</dt><dd>Inline</dd></dl>";
	document.body.append(e);
	const original = e.querySelector("details");
	e.src = "/old.html";
	e.src = "/current.html";
	await vi.waitFor(() =>
		expect(e.querySelector("[data-tp-exercise-title]")?.textContent).toBe(
			"Light",
		),
	);
	finish(new Response("<dl><dt>Title</dt><dd>Old</dd></dl>"));
	await new Promise((resolve) => setTimeout(resolve, 0));
	expect(e.querySelector("[data-tp-exercise-title]")?.textContent).toBe(
		"Light",
	);
	e.removeAttribute("src");
	expect(e.querySelector("details")).toBe(original);
	expect(e.querySelector("[data-tp-exercise-title]")?.textContent).toBe(
		"Inline",
	);
});
