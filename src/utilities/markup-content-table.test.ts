import { expect, it, vi } from "vitest";
import {
	convertMarkup,
	htmlToMarkup,
	markupToHtml,
} from "./markup-conversion.js";

const list =
	"<tp-list-table heading><ul><li><ol><li>City</li><li>Name</li></ol></li><li><ul><li>Paris</li><li><strong>France</strong></li></ul></li></ul></tp-list-table>";
const csv =
	'<tp-csv-table heading separator=";"><script type="tp/csv-table">City;Name\nParis;"France, Europe"</script></tp-csv-table>';

it.each([list, csv])(
	"uses target table syntax for declarative data",
	(html) => {
		for (const [language, syntax] of [
			["html", "<table>"],
			["markdown", "| City | Name |"],
			["asciidoc", "|==="],
			["latex", "\\begin{tblr"],
			[
				"restructuredtext",
				html === list ? ".. list-table::" : ".. csv-table::",
			],
		] as const) {
			const source = htmlToMarkup(html, language);
			expect(source, language).toContain(syntax);
			expect(source).toContain("Paris");
			expect(source).not.toMatch(
				/tp-(csv|list)-table|rawhtml|html-table|wcTp(Csv|List)Table/i,
			);
		}
	},
);
it("preserves CSV headers, separator semantics and literal punctuation in RST", () => {
	expect(htmlToMarkup(csv, "restructuredtext")).toContain(
		'.. csv-table::\n   :header-rows: 1\n\n   City,Name\n   Paris,"France, Europe"',
	);
	expect(
		htmlToMarkup(
			'<tp-csv-table value="a,b&#10;1,2"></tp-csv-table>',
			"restructuredtext",
		),
	).toBe(".. csv-table::\n\n   a,b\n   1,2");
});
it("resolves external CSV relative to the source before conversion", async () => {
	const fetchCsv = vi
		.spyOn(globalThis, "fetch")
		.mockResolvedValue(new Response("x,y\n1,2"));
	try {
		const source = await convertMarkup(
			'<tp-csv-table heading src="data.csv">ignored</tp-csv-table>',
			"html",
			"rst",
			{ baseURL: "https://example.org/book/index.html" },
		);
		expect(fetchCsv.mock.calls[0]?.[0]).toBe(
			"https://example.org/book/data.csv",
		);
		expect(source).toContain("   x,y\n   1,2");
	} finally {
		fetchCsv.mockRestore();
	}
});
it("keeps a labelled table with row headers native", async () => {
	const html =
		'<table class="indices" data-series="pdf" id="indices"><caption>Values</caption><tbody><tr><th>Material</th><td>air</td></tr><tr><th>Index <tp-math value="n"></tp-math></th><td><tp-math value="1"></tp-math></td></tr></tbody></table>';
	for (const language of [
		"restructuredtext",
		"asciidoc",
		"markdown",
		"latex",
	] as const) {
		const source = htmlToMarkup(html, language);
		expect(source, source).not.toMatch(
			/html-table|wcTable|::: table|\[table,|rawhtml/,
		);
		expect(source).toContain("data-series");
		if (language === "restructuredtext")
			expect(source).toContain(":stub-columns: 1");
		else {
			const result = await markupToHtml(source, language, document.baseURI);
			const root = document.createElement("div");
			root.innerHTML = result;
			expect(root.querySelector("table")?.id, `${source} ${result}`).toBe(
				"indices",
			);
		}
	}
});
