import { describe, expect, it, vi } from "vitest";
import {
	flush,
	setupProseEditorTests,
} from "../../test-helpers/prose-editor.js";
import { required } from "../../test-helpers/required.js";
import "./prose-editor.js";

describe("HTML page editing", () => {
	setupProseEditorTests();

	it("keeps the body separate and round-trips metadata, styles and module code", async () => {
		const editor = document.createElement("tp-prose-editor");
		document.body.append(editor);
		await flush();
		const html =
			'<!doctype html><html lang="fr"><head><title>Essai</title><link rel="stylesheet" href="theme.css"><style>p { color: red }</style></head><body class="demo"><p>Bonjour</p><script type="module">document.title = "Runtime"</script></body></html>';
		editor.setHTMLDocument(html);
		expect(editor.getHTML()).toBe("<p>Bonjour</p>");
		expect(editor.getCSS()).toBe("p { color: red }");
		expect(editor.getHead()).toContain('href="theme.css"');
		expect(editor.getJavaScript()).toBe('document.title = "Runtime"');
		expect(document.title).not.toBe("Runtime");
		const page = editor.getHTMLDocument();
		expect(page).toContain('<html lang="fr">');
		expect(page).toContain('<body class="demo">');
		editor.setHTMLDocument(page);
		expect(
			editor.getHTMLDocument().match(/data-tp-prose-runtime/g),
		).toHaveLength(1);
		expect(editor.getHTML()).toBe("<p>Bonjour</p>");
		editor.showRenderedHtml();
		const frame = required(editor.querySelector("iframe"));
		expect(frame.getAttribute("sandbox")).toBe("allow-scripts");
		expect(frame.srcdoc).toContain('document.title = "Runtime"');
		editor.showEditor();
		expect(frame.isConnected).toBe(false);
		editor.setHTMLDocument("<html><body><p>New</p></body></html>");
		expect(editor.getJavaScript()).toBe("");
		expect(editor.getCSS()).toBe("");
		expect(editor.getHead()).not.toContain("Essai");
	});

	it("resolves preview modules and includes from the source directory without changing exports", async () => {
		const editor = document.createElement("tp-prose-editor");
		const html =
			'<html><head><script type="module">import "./map.js"</script></head><body><tp-include src="./example.html"></tp-include></body></html>';
		vi.stubGlobal("fetch", async () => new Response(html));
		try {
			editor.src = "https://example.test/docs/page.html";
			document.body.append(editor);
			await flush();
			editor.showRenderedHtml();
			const frame = required(editor.querySelector("iframe"));
			expect(frame.srcdoc).toContain(
				'<base href="https://example.test/docs/page.html">',
			);
			expect(frame.srcdoc).toContain("tp-include-load");
			expect(editor.getHTMLDocument()).not.toContain("<base ");
			expect(editor.getHTMLDocument("cdn")).toContain(
				"/dist/utilities/component-imports.js",
			);
		} finally {
			vi.unstubAllGlobals();
		}
	});

	it("switches source editors, resets, discards and applies each independent section", async () => {
		const editor = document.createElement("tp-prose-editor");
		editor.setHTML("<p>Hello</p>");
		document.body.append(editor);
		await flush();
		const code = () =>
			required(
				editor
					.querySelector("[data-tp-prose-editor-html-source]")
					?.querySelector("tp-code-editor") ?? null,
			);
		for (const [action, language, text] of [
			["css", "css", "p { color: green }"],
			["javascript", "javascript", "console.log('hello')"],
			["head", "html", "<title>Page</title>"],
		] as const) {
			required(
				editor.querySelector<HTMLElement>(`[data-html-action="${action}"]`),
			).click();
			expect(code().language).toBe(language);
			const original = code().getValue();
			code().setValue("discard");
			editor.resetHtmlCode();
			expect(code().getValue()).toBe(original);
			code().setValue(text);
			expect(editor.getHTML()).toBe("<p>Hello</p>");
			editor.runHtmlCode();
			expect(editor.getHTMLDocument()).toContain(text);
		}
		editor.showCSS();
		code().setValue("discard");
		editor.closeHtmlCode();
		expect(editor.getCSS()).toBe("p { color: green }");
		editor.showJavaScript();
		code().setValue("console.log(2)");
		editor.showHead();
		expect(code().getValue()).toBe("<title>Page</title>");
		expect(editor.getJavaScript()).toBe("console.log(2)");
		editor.closeHtmlCode();
		editor.setHead("<title>Changed</title>");
		editor.setCSS("h1 {color: red}");
		editor.setJavaScript("document.title = 'ok'");
		expect(editor.getHTMLDocument()).toContain("<title>Changed</title>");
		expect(editor.getHTMLDocument()).toContain(
			"<style>h1 {color: red}</style>",
		);
		expect(editor.getHTMLDocument()).toContain(
			"<script type=\"module\">document.title = 'ok'</script>",
		);
	});

	it("keeps TP data scripts and third-party slots inside their components", () => {
		const editor = document.createElement("tp-prose-editor");
		const body =
			'<tp-code-editor><script type="tp/javascript">1 + 1</script></tp-code-editor><sl-card><p slot="header">Title</p></sl-card>';
		editor.setHTMLDocument(
			`<html><head><title>Demo</title></head><body>${body}</body></html>`,
		);
		document.body.append(editor);
		expect(editor.getHTML()).toBe(body);
		expect(editor.getJavaScript()).toBe("");
		expect(editor.getHTMLDocument()).toContain(
			'import "./components/code-editor/code-editor.js";',
		);
	});
});
