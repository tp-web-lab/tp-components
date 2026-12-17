import { afterEach, describe, expect, it, onTestFinished, vi } from "vitest";
import {
	flush,
	setupProseEditorTests,
} from "../../test-helpers/prose-editor.js";
import "./prose-editor.js";
import { standalonePage } from "./prose-standalone.js";

const source = "https://example.test/docs/index.html";
const runtime = "https://example.test/dist/";

describe("HTML export", () => {
	setupProseEditorTests();
	afterEach(() => vi.unstubAllGlobals());

	it("shows the final UTF-8 size and saves the measured blob only after confirmation", async () => {
		const editor = document.createElement("tp-prose-editor");
		document.body.append(editor);
		await flush();
		const save = vi.fn();
		const picker = vi.fn(async () => ({
			createWritable: async () => ({ write: save, close: vi.fn() }),
		}));
		vi.stubGlobal("showSaveFilePicker", picker);
		const html = "é".repeat(1500);
		const build = vi
			.spyOn(editor, "getStandaloneHTMLDocument")
			.mockImplementation(async (report) => {
				report?.(
					[
						{ name: "b.png", bytes: 42 },
						{ name: "lib.js", bytes: 12500 },
						{ name: "a.css", bytes: 42 },
					],
					[
						{ name: "tp-button", description: "A button." },
						{ name: "tp-map", description: "An interactive map." },
					],
				);
				return html;
			});
		const proto = HTMLDialogElement.prototype;
		for (const method of ["showModal", "close"] as const) {
			const descriptor = Object.getOwnPropertyDescriptor(proto, method);
			Object.defineProperty(proto, method, {
				configurable: true,
				value: vi.fn(),
			});
			onTestFinished(() => {
				if (descriptor) Object.defineProperty(proto, method, descriptor);
				else Reflect.deleteProperty(proto, method);
			});
		}
		const cancel = editor.downloadHTMLAs("standalone");
		const dialog = editor.querySelector("tp-dialog");
		expect(dialog?.textContent).toContain("Calculating file size");
		expect(
			dialog
				?.querySelector("tp-button[variant=brand]")
				?.hasAttribute("disabled"),
		).toBe(true);
		await flush();
		expect(dialog?.textContent).toContain("3.00 kB (3,000 bytes)");
		const details = dialog?.querySelector("tp-accordion");
		const headers = details?.querySelectorAll("dt");
		expect(Array.from(headers ?? [], (header) => header.textContent)).toEqual([
			"TP components (2)",
			"External dependencies (3)",
		]);
		expect(details?.querySelectorAll("dd[hidden]")).toHaveLength(2);
		headers?.[0]?.click();
		expect(
			Array.from(
				details?.querySelectorAll("dd:not([hidden]) li") ?? [],
				(item) => item.textContent,
			),
		).toEqual(["tp-button — A button.", "tp-map — An interactive map."]);
		headers?.[1]?.click();
		expect(details?.querySelectorAll("dd:not([hidden])")).toHaveLength(1);
		expect(details?.querySelector("dd:not([hidden]) table")).toBeTruthy();
		expect(
			Array.from(
				details?.querySelectorAll<HTMLTableRowElement>("tbody tr") ?? [],
				(row) => Array.from(row.cells, (cell) => cell.textContent),
			),
		).toEqual([
			["lib.js", "12,500"],
			["a.css", "42"],
			["b.png", "42"],
		]);
		expect(
			dialog
				?.querySelector("tp-button[variant=brand]")
				?.hasAttribute("disabled"),
		).toBe(false);
		expect(dialog?.textContent).toContain("Confirm");
		expect(dialog?.textContent).toContain("Cancel");
		expect(picker).not.toHaveBeenCalled();
		dialog?.close("cancel");
		await cancel;
		expect(picker).not.toHaveBeenCalled();
		expect(build).toHaveBeenCalledTimes(1);
		build.mockClear();
		const confirm = editor.downloadHTMLAs("standalone");
		await flush();
		editor.querySelector("tp-dialog")?.close("confirm");
		await confirm;
		expect(picker).toHaveBeenCalledTimes(1);
		expect(build).toHaveBeenCalledTimes(1);
		expect(save).toHaveBeenCalledTimes(1);
		expect(save.mock.calls[0]?.[0].size).toBe(3000);
		expect(editor.querySelector("tp-dialog")).toBeNull();
	});

	it("keeps only the fixed basemap, or all choices when the picker is available", async () => {
		const read = vi.fn(
			async (url: string) =>
				new Response(
					url.endsWith("/basemaps.js")
						? 'import("../../chunks/world.js");import("../../chunks/europe.js")'
						: "export default 1",
				),
		);
		vi.stubGlobal("fetch", read);
		for (const toolbar of ["navigation", "basemap"]) {
			read.mockClear();
			await standalonePage(
				`<tp-map toolbar="${toolbar}" basemap="europe"></tp-map><script type="module" src="${runtime}components/map/basemaps.js"></script>`,
				source,
				runtime,
			);
			const paths = read.mock.calls.map(([url]) => url);
			expect(paths).toContain(`${runtime}chunks/europe.js`);
			expect(paths.includes(`${runtime}chunks/world.js`)).toBe(
				toolbar === "basemap",
			);
		}
	});

	it("keeps relative imports by default and supports a configurable CDN", async () => {
		const editor = document.createElement("tp-prose-editor");
		document.body.append(editor);
		await flush();
		editor.setHTML("<tp-button>Hello</tp-button>");
		const path = "components/button/button.js";
		expect(editor.getHTMLDocument()).toContain(`./${path}`);
		expect(editor.getHTMLDocument("cdn")).toContain(
			"https://cdn.jsdelivr.net/gh/tp-web-lab/tp-components@runtime/dist/" +
				path,
		);
		editor.cdnBase = "https://cdn.example.test/v1";
		expect(editor.getHTMLDocument("cdn")).toContain(
			`https://cdn.example.test/v1/${path}`,
		);
		expect(editor.getHTMLDocument("local")).toBe(editor.getHTMLDocument());
	});

	it("groups embedded libraries credited by loaded components only", async () => {
		const files: Record<string, string> = {
			"/dist/components/prose-editor/standalone-dependencies.json":
				JSON.stringify({
					documented: {
						"components/button/button.js": ["Lit", "Missing"],
						"chunks/button.js": ["Lit"],
						"components/unused/unused.js": ["Unused"],
					},
					sizes: {
						"chunks/button.js": { Lit: 12 },
						"chunks/vendor.js": { Lit: 50, Unused: 40, Other: 25 },
						"chunks/missing.js": { Missing: 500 },
					},
				}),
			"/dist/components/button/button.js":
				'import "../../chunks/button.js"; import "../../chunks/vendor.js";',
			"/dist/chunks/button.js": 'export default "internal";',
			"/dist/chunks/vendor.js": 'export default "third-party";',
			"/docs/main.js": 'export default "page";',
		};
		vi.stubGlobal(
			"fetch",
			async (url: string) => new Response(files[new URL(url).pathname] ?? ""),
		);
		const report = vi.fn();
		const html = await standalonePage(
			`<script type="module" src="${runtime}components/button/button.js"></script><script type="module" src="main.js"></script>`,
			source,
			runtime,
			report,
		);
		expect(html.match(/data:text\/javascript;base64,/g)).toHaveLength(4);
		expect(report).toHaveBeenCalledWith([{ name: "Lit", bytes: 62 }], []);
	});

	it("embeds cyclic modules once and resolves nested CSS and image paths", async () => {
		const files: Record<string, string> = {
			"/docs/a.js": 'import "./b.js"',
			"/docs/b.js": 'export * from "./a.js"',
			"/docs/css/main.css": "p{background:url(../photo.png)}",
			"/docs/photo.png": "imagé",
		};
		const read = vi.fn(async (url: string) => {
			const content = files[new URL(url).pathname];
			return new Response(content, {
				status: content ? 200 : 404,
				headers: {
					"Content-Type": url.endsWith(".png") ? "image/png" : "text/plain",
				},
			});
		});
		vi.stubGlobal("fetch", read);
		const report = vi.fn();
		const html = await standalonePage(
			'<link rel="stylesheet" href="css/main.css"><script type="module" src="a.js"></script><img src="photo.png">',
			source,
			runtime,
			report,
		);
		expect(read).toHaveBeenCalledTimes(4);
		expect(report).toHaveBeenCalledWith([], []);
		expect(html).toContain('src="data:image/png;base64,');
		expect(html).toContain('href="data:text/css;base64,');
		expect(html.indexOf("charset")).toBeLessThan(html.indexOf("importmap"));
		expect(html.match(/data:text\/javascript;base64,/g)).toHaveLength(2);
	});

	it("embeds grading files and isolated runtimes from an included exercise", async () => {
		const fetchFile = vi.fn(async (url: string) => {
			if (url.endsWith("standalone-dependencies.json"))
				return Response.json({
					descriptions: {
						"tp-include": "Includes a file.",
						"tp-sql-viewer": "Shows SQL.",
						"tp-typescript-interpreter-question": "A question.",
					},
					documented: {
						"components/typescript-playground/typescript-playground.js": [
							"Mocha",
							"Chai",
						],
					},
					sizes: {},
				});
			if (url.endsWith("quiz.html"))
				return new Response(
					'<tp-typescript-interpreter-question><dl><dt>Feedback</dt><dd><a href="shuffle.test.ts">Tests</a></dd></dl></tp-typescript-interpreter-question><tp-sql-viewer></tp-sql-viewer>',
				);
			return new Response(
				url.endsWith("shuffle.test.ts") ? "tests" : "/* library */",
			);
		});
		vi.stubGlobal("fetch", fetchFile);
		const report = vi.fn();
		const html = await standalonePage(
			'<tp-sql-viewer></tp-sql-viewer><tp-include src="examples/quiz.html"></tp-include><script type="module" src="/dist/components/typescript-playground/typescript-playground.js"></script>',
			source,
			runtime,
			report,
		);
		expect(report.mock.calls[0]?.[0]).toHaveLength(2);
		expect(report).toHaveBeenCalledWith(
			expect.arrayContaining(
				["Chai", "Mocha"].map((name) => expect.objectContaining({ name })),
			),
			[
				{ name: "tp-include", description: "Includes a file." },
				{ name: "tp-sql-viewer", description: "Shows SQL." },
				{
					name: "tp-typescript-interpreter-question",
					description: "A question.",
				},
			],
		);
		const doc = new DOMParser().parseFromString(html, "text/html");
		expect(fetchFile).toHaveBeenCalledWith(
			"https://example.test/docs/examples/shuffle.test.ts",
			expect.anything(),
		);
		const payload = doc
			.querySelector("tp-include")
			?.getAttribute("src")
			?.split(",")[1];
		expect(atob(payload ?? "")).toContain(
			"data:text/plain;base64,dGVzdHM=#filename=shuffle.test.ts",
		);
		for (const name of ["sql", "mocha", "chai"])
			expect(
				doc.querySelector(`script[data-tp-runtime="${name}"]`)?.textContent,
			).toMatch(/^data:text\/javascript;base64,/);
	});

	it("keeps TeX, AsciiMath and assistive MathML resources inside the export", async () => {
		vi.stubGlobal("fetch", async () => new Response("/* library */"));
		const html = await standalonePage(
			'<span data-mathjax-tex="x"></span><span data-mathjax-asciimath="y"></span>',
			source,
			runtime,
		);
		expect(html).toContain("a11y/assistive-mml.js");
		expect(html).toContain("input/asciimath.js");
		expect(html).toContain("svg/dynamic/arrows.js");
		expect(html).toContain("tex/extensions/cancel.js");
		const doc = new DOMParser().parseFromString(html, "text/html");
		expect(
			doc.querySelector("#tp-mathjax-script")?.getAttribute("src"),
		).toMatch(/^data:text\/javascript;base64,/);
		expect(html).not.toContain("cdn.jsdelivr.net");
	});

	it("identifies missing assets before saving", async () => {
		vi.stubGlobal("fetch", async () => new Response(null, { status: 404 }));
		await expect(
			standalonePage('<img src="missing.png">', source, runtime),
		).rejects.toThrow("https://example.test/docs/missing.png (HTTP 404)");
	});
});
