import { TextSelection } from "prosemirror-state";
import type { EditorView } from "prosemirror-view";
import { describe, expect, it, vi } from "vitest";
import {
	flush,
	getEditor,
	selectMenuCommand,
	selectRange,
	setupProseEditorTests,
	waitFor,
} from "../../test-helpers/prose-editor.js";
import { required } from "../../test-helpers/required.js";

import "./prose-editor.js";

function stubMathJax(): ReturnType<typeof vi.fn> {
	const tex2svgPromise = vi.fn(async (tex: string) => {
		const element = document.createElement("mjx-container");
		element.dataset.testMathjax = tex;
		return element;
	});

	vi.stubGlobal("MathJax", {
		startup: {
			promise: Promise.resolve(),
		},
		tex2svgPromise,
	});

	return tex2svgPromise;
}

describe("<tp-prose-editor>", () => {
	setupProseEditorTests();

	it("active les boutons heading de la toolbar secondaire comme des toggles", async () => {
		document.body.innerHTML = "<tp-prose-editor><p>Hello</p></tp-prose-editor>";
		await flush();

		const editor = getEditor();
		const moreButton = editor.querySelector<HTMLElement>(
			'tp-icon-button[data-command="more"]',
		);
		const h1Button = editor.querySelector<HTMLElement>(
			'[data-tp-prose-editor-secondary-toolbar] tp-icon-button[data-command="format-header-1"]',
		);
		const h2Button = editor.querySelector<HTMLElement>(
			'[data-tp-prose-editor-secondary-toolbar] tp-icon-button[data-command="format-header-2"]',
		);

		moreButton?.click();
		h1Button?.click();

		expect(editor.getHTML()).toBe("<h1>Hello</h1>");
		expect(h1Button?.getAttribute("aria-pressed")).toBe("true");
		expect(
			h1Button?.querySelector("button")?.getAttribute("aria-pressed"),
		).toBe("true");
		expect(h2Button?.getAttribute("aria-pressed")).toBe("false");
		expect(
			h2Button?.querySelector("button")?.getAttribute("aria-pressed"),
		).toBe("false");

		h1Button?.click();

		expect(editor.getHTML()).toBe("<p>Hello</p>");
		expect(h1Button?.getAttribute("aria-pressed")).toBe("false");
		expect(
			h1Button?.querySelector("button")?.getAttribute("aria-pressed"),
		).toBe("false");
	});

	it("change l’icône fullscreen quand l’éditeur est en plein écran", async () => {
		document.body.innerHTML = "<tp-prose-editor><p>Hello</p></tp-prose-editor>";
		await flush();

		const editor = getEditor();
		const fullscreenButton = editor.querySelector<HTMLElement>(
			"tp-fullscreen > tp-icon-button",
		);
		let fullscreenElement: Element | null = null;

		Object.defineProperty(document, "fullscreenElement", {
			configurable: true,
			get: () => fullscreenElement,
		});
		Object.defineProperty(editor, "requestFullscreen", {
			configurable: true,
			value: vi.fn(async () => {
				fullscreenElement = editor;
				document.dispatchEvent(new Event("fullscreenchange"));
			}),
		});
		Object.defineProperty(document, "exitFullscreen", {
			configurable: true,
			value: vi.fn(async () => {
				fullscreenElement = null;
				document.dispatchEvent(new Event("fullscreenchange"));
			}),
		});

		fullscreenButton?.click();
		await flush();

		expect(fullscreenButton?.getAttribute("name")).toBe("fullscreen-exit");
		expect(fullscreenButton?.getAttribute("aria-pressed")).toBe("true");

		fullscreenButton?.click();
		await flush();

		expect(fullscreenButton?.getAttribute("name")).toBe("fullscreen");
		expect(fullscreenButton?.getAttribute("aria-pressed")).toBe("false");
	});

	it("empêche le mousedown du bouton HTML de sélectionner le contenu", async () => {
		document.body.innerHTML = "<tp-prose-editor><p>Hello</p></tp-prose-editor>";
		await flush();

		const editor = getEditor();
		const htmlButton = editor.querySelector<HTMLElement>(
			'tp-icon-button[name="language-html"]',
		);
		const event = new MouseEvent("mousedown", {
			bubbles: true,
			cancelable: true,
		});

		htmlButton?.dispatchEvent(event);

		expect(event.defaultPrevented).toBe(true);
	});

	it("utilise le contenu HTML initial comme document éditable", async () => {
		document.body.innerHTML =
			"<tp-prose-editor><h1>Hello</h1><p>World</p></tp-prose-editor>";
		await flush();

		expect(getEditor().getHTML()).toBe("<h1>Hello</h1><p>World</p>");
	});

	it("préserve les marques underline, strikethrough, subscript et superscript", async () => {
		document.body.innerHTML = [
			"<tp-prose-editor>",
			"<p><u>Under</u> <s>Strike</s> <sub>Sub</sub> <sup>Sup</sup></p>",
			"</tp-prose-editor>",
		].join("");
		await flush();

		expect(getEditor().getHTML()).toBe(
			"<p><u>Under</u> <s>Strike</s> <sub>Sub</sub> <sup>Sup</sup></p>",
		);
	});

	it("préserve les nœuds video et audio", async () => {
		document.body.innerHTML = [
			"<tp-prose-editor>",
			'<p><img src="/media/demo.png" alt="Demo image" title="Image" width="320" height="240"></p>',
			'<figure><video src="/media/demo.mp4" controls autoplay poster="/media/poster.jpg" title="Demo" width="640" height="360"></video><figcaption>Video caption</figcaption></figure>',
			'<figure><audio src="/media/demo.mp3" controls autoplay title="Audio"></audio><figcaption>Audio caption</figcaption></figure>',
			"</tp-prose-editor>",
		].join("");
		await flush();

		const surface = required(getEditor().querySelector(".ProseMirror"));
		expect(surface.querySelectorAll("video[inert], audio[inert]")).toHaveLength(
			2,
		);
		expect(surface.querySelector("[autoplay]")).toBeNull();
		expect(getEditor().getHTML()).toBe(
			'<figure><img src="/media/demo.png" alt="Demo image" title="Image" width="320" height="240"><figcaption>Demo image</figcaption></figure><figure><video src="/media/demo.mp4" autoplay="" controls="" poster="/media/poster.jpg" title="Demo" width="640" height="360"></video><figcaption>Video caption</figcaption></figure><figure><audio src="/media/demo.mp3" autoplay="" controls="" title="Audio"></audio><figcaption>Audio caption</figcaption></figure>',
		);
	});

	it("préserve les listes de définitions", async () => {
		document.body.innerHTML = [
			"<tp-prose-editor>",
			"<dl>",
			"<dt>Term</dt>",
			"<dd><p>Definition</p></dd>",
			"</dl>",
			"</tp-prose-editor>",
		].join("");
		await flush();

		expect(getEditor().getHTML()).toBe(
			"<dl><dt>Term</dt><dd><p>Definition</p></dd></dl>",
		);
	});

	it("Alt+Enter exits only the nearest layout and leaves its content intact", async () => {
		document.body.innerHTML = "<tp-prose-editor></tp-prose-editor>";
		await flush();
		const editor = required(document.querySelector("tp-prose-editor"));
		const details =
			"<details><summary>Why?</summary><p>Explanation</p></details>";
		editor.setHTML(
			`<article><section>${details}<p>Next</p></section></article>`,
		);
		const view = (editor as unknown as { editorView: EditorView }).editorView;
		const paragraph = required(view.dom.querySelector("details p"));
		const pos = view.posAtDOM(paragraph, 3);
		selectRange(editor, pos, pos);
		const shortcut = () =>
			view.someProp("handleKeyDown", (handler) =>
				handler(
					view,
					new KeyboardEvent("keydown", { key: "Enter", altKey: true }),
				),
			);
		expect(shortcut()).toBe(true);
		view.dispatch(view.state.tr.insertText("Outside"));
		const section = `<section>${details}<p>Outside</p><p>Next</p></section>`;
		expect(editor.getHTML()).toBe(`<article>${section}</article>`);
		expect(editor.exitContainer()).toBe(true);
		view.dispatch(view.state.tr.insertText("After section"));
		expect(editor.getHTML()).toBe(
			`<article>${section}<p>After section</p></article>`,
		);
		editor.readonly = true;
		expect(editor.exitContainer()).toBe(false);
		editor.readonly = false;
		expect(shortcut()).toBe(true);
		view.dispatch(view.state.tr.insertText("After article"));
		expect(editor.getHTML()).toBe(
			`<article>${section}<p>After section</p></article><p>After article</p>`,
		);
		expect(editor.exitContainer()).toBe(false);
	});

	it("Alt+Shift+Enter inserts a paragraph before the nearest container", async () => {
		document.body.innerHTML = "<tp-prose-editor></tp-prose-editor>";
		await flush();
		const editor = required(document.querySelector("tp-prose-editor"));
		const details =
			"<details><summary>Why?</summary><p>Explanation</p></details>";
		editor.setHTML(`<section><p>Intro</p>${details}</section>`);
		const view = (editor as unknown as { editorView: EditorView }).editorView;
		const pos = view.posAtDOM(
			required(view.dom.querySelector("details summary")),
			2,
		);
		selectRange(editor, pos, pos);
		const event = new KeyboardEvent("keydown", {
			key: "Enter",
			altKey: true,
			shiftKey: true,
		});
		expect(
			view.someProp("handleKeyDown", (handler) => handler(view, event)),
		).toBe(true);
		view.dispatch(view.state.tr.insertText("Before"));
		const section = `<section><p>Intro</p><p>Before</p>${details}</section>`;
		expect(editor.getHTML()).toBe(section);
		expect(editor.exitContainer("before")).toBe(true);
		view.dispatch(view.state.tr.insertText("First"));
		expect(editor.getHTML()).toBe(`<p>First</p>${section}`);
		expect(editor.exitContainer("before")).toBe(false);
	});

	it("crée un nouvel item de liste avec Enter", async () => {
		document.body.innerHTML =
			"<tp-prose-editor><ul><li><p>One</p></li></ul></tp-prose-editor>";
		await flush();

		const editor = getEditor();
		const view = (editor as unknown as { editorView: EditorView }).editorView;
		let cursorPosition = 0;

		view.state.doc.descendants((node, position) => {
			if (node.isText && node.text === "One") {
				cursorPosition = position + node.nodeSize;
			}
		});
		view.dispatch(
			view.state.tr.setSelection(
				TextSelection.create(view.state.doc, cursorPosition),
			),
		);

		const handled = view.someProp("handleKeyDown", (handler) =>
			handler(view, new KeyboardEvent("keydown", { key: "Enter" })),
		);

		expect(handled).toBe(true);
		expect(editor.getHTML()).toBe(
			"<ul><li><p>One</p></li><li><p></p></li></ul>",
		);
	});

	it("crée un nouveau couple term/description avec Enter en fin de description", async () => {
		document.body.innerHTML =
			"<tp-prose-editor><dl><dt>Term 1</dt><dd><p>Description 1</p></dd></dl></tp-prose-editor>";
		await flush();

		const editor = getEditor();
		const view = (editor as unknown as { editorView: EditorView }).editorView;
		let cursorPosition = 0;

		view.state.doc.descendants((node, position) => {
			if (node.isText && node.text === "Description 1") {
				cursorPosition = position + node.nodeSize;
			}
		});
		view.dispatch(
			view.state.tr.setSelection(
				TextSelection.create(view.state.doc, cursorPosition),
			),
		);

		const pressEnter = (): boolean =>
			Boolean(
				view.someProp("handleKeyDown", (handler) =>
					handler(view, new KeyboardEvent("keydown", { key: "Enter" })),
				),
			);
		const handled = pressEnter();

		expect(handled).toBe(true);
		expect(editor.getHTML()).toBe(
			"<dl><dt>Term 1</dt><dd><p>Description 1</p></dd><dt>Term</dt><dd><p>Description</p></dd></dl>",
		);
		expect(
			view.state.doc.textBetween(
				view.state.selection.from,
				view.state.selection.to,
			),
		).toBe("Term");

		const exitHandled = pressEnter();

		expect(exitHandled).toBe(true);
		expect(editor.getHTML()).toBe(
			"<dl><dt>Term 1</dt><dd><p>Description 1</p></dd></dl>",
		);
		expect(view.state.selection.$from.parent.type.name).toBe("paragraph");
		expect(view.state.selection.empty).toBe(true);
	});

	it("préserve et rend les formules MathJax inline et block", async () => {
		const tex2svgPromise = stubMathJax();
		document.body.innerHTML = [
			"<tp-prose-editor>",
			'<p>Inline <span data-tp-prose-editor-math-inline data-mathjax-tex="E = mc^2" data-mathjax-display="false"></span></p>',
			'<div data-tp-prose-editor-math-block data-mathjax-tex="x^2" data-mathjax-display="true"></div>',
			"</tp-prose-editor>",
		].join("");
		await waitFor(() => tex2svgPromise.mock.calls.length >= 2);

		const html = getEditor().getHTML();
		expect(html).toContain('data-tp-prose-editor-math-inline=""');
		expect(html).toContain('data-mathjax-tex="E = mc^2"');
		expect(html).toContain('data-tp-prose-editor-math-block=""');
		expect(html).toContain('data-mathjax-tex="x^2"');
		expect(tex2svgPromise).toHaveBeenCalledWith("E = mc^2", { display: false });
		expect(tex2svgPromise).toHaveBeenCalledWith("x^2", { display: true });
		const block = required(
			getEditor().querySelector("[data-tp-prose-editor-math-block]"),
		);
		block.dispatchEvent(new MouseEvent("dblclick", { bubbles: true }));
		expect(
			block
				.querySelector("tp-mathfield[clearable][mathlive][multiline]")
				?.getAttribute("value"),
		).toBe("x^2");
	});

	it("convertit la sélection en formule MathJax inline depuis le menu format", async () => {
		stubMathJax();
		document.body.innerHTML =
			"<tp-prose-editor><p>Inline E = mc^2</p></tp-prose-editor>";
		await flush();

		const editor = getEditor();
		selectRange(editor, 8, 16);
		selectMenuCommand(editor, "format-math");

		expect(editor.getHTML()).toContain('data-tp-prose-editor-math-inline=""');
		expect(editor.getHTML()).toContain('data-mathjax-tex="E = mc^2"');
	});

	it("ne convertit pas automatiquement les délimiteurs $...$", async () => {
		stubMathJax();
		document.body.innerHTML =
			"<tp-prose-editor><p>$E =2,72 $</p></tp-prose-editor>";
		await flush();

		const editor = getEditor();
		expect(editor.getHTML()).toBe("<p>$E =2,72 $</p>");
		expect(editor.getHTML()).not.toContain("data-tp-prose-editor-math-inline");
	});

	it("opens the five markup choices on the secondary toolbar and inserts the chosen source", async () => {
		document.body.innerHTML = "<tp-prose-editor></tp-prose-editor>";
		await flush();
		const editor = getEditor();
		const button = required(
			editor.querySelector<HTMLElement>('[data-command="markup"]'),
		);
		expect(button.getAttribute("label")).toBe("Markup block");
		button.click();
		const dropdown = required(
			editor.querySelector("[data-tp-prose-editor-markup-dropdown]"),
		);
		expect(button.getAttribute("aria-expanded")).toBe("true");
		const commands = (root: Element) =>
			Array.from(
				root.querySelectorAll('[data-menu-command^="insert-markup-"]'),
				(item) => item.getAttribute("data-menu-command"),
			);
		expect(commands(dropdown)).toEqual(
			commands(required(editor.querySelector('[data-menu-kind="type"]'))),
		);
		const item = required(
			dropdown.querySelector('[data-menu-command="insert-markup-html"]'),
		);
		item.dispatchEvent(
			new CustomEvent("tp-menu-item-select", {
				bubbles: true,
				detail: { item },
			}),
		);
		expect(
			editor
				.querySelector("[data-tp-prose-editor-markdown-source]")
				?.getAttribute("language"),
		).toBe("html");
		expect(button.getAttribute("aria-expanded")).toBe("false");
		required(
			editor.querySelector<HTMLElement>('[data-command="format-code-block"]'),
		).click();
		expect(
			editor.querySelector("tp-code-editor[data-tp-prose-editor-code-block]"),
		).not.toBeNull();
		expect(
			editor.querySelector("[data-tp-prose-editor-markdown-source]"),
		).not.toBeNull();
	});

	it("edits a multiline formula at the caret without dropping surrounding text", async () => {
		stubMathJax();
		document.body.innerHTML =
			"<tp-prose-editor><p>BeforeAfter</p></tp-prose-editor>";
		await flush();
		const editor = getEditor();
		selectRange(editor, 7, 7);
		required(
			editor.querySelector<HTMLElement>('[data-command="insert-math-block"]'),
		).click();
		await flush();
		const field = required(editor.querySelector("tp-mathfield"));
		expect(field.matches("[clearable][mathlive][multiline]")).toBe(true);
		expect(field.value).toBe("");
		field.value = "x=1\ny=2";
		field.dispatchEvent(new Event("input", { bubbles: true }));
		expect(editor.querySelector("tp-mathfield")).toBe(field);
		expect(editor.getHTML()).toContain("<p>Before</p>");
		expect(editor.getHTML()).toContain("<p>After</p>");
		expect(editor.getHTML()).toContain('data-mathjax-tex="x=1\ny=2"');
		expect(editor.getHTML()).not.toContain("tp-mathfield");
		field.mode = "asciimath";
		field.dispatchEvent(new Event("change", { bubbles: true }));
		expect(editor.getHTML()).toContain("data-mathjax-asciimath");
	});

	it("convertit la sélection en bloc MathJax depuis le menu types", async () => {
		stubMathJax();
		document.body.innerHTML =
			"<tp-prose-editor><p>E = mc^2</p></tp-prose-editor>";
		await flush();

		const editor = getEditor();
		const view = (editor as unknown as { editorView: EditorView }).editorView;
		selectRange(editor, 1, 9);
		selectMenuCommand(editor, "insert-math-block");
		expect(editor.querySelector("tp-mathfield")?.value).toBe("E = mc^2");

		expect(editor.getHTML()).toContain('data-tp-prose-editor-math-block=""');
		expect(editor.getHTML()).toContain('data-mathjax-tex="E = mc^2"');
		expect(view.state.selection.$from.parent.type.name).toBe("paragraph");
		expect(view.state.selection.empty).toBe(true);
	});

	it("positionne le curseur sans sélectionner le contenu après un bloc MathJax", async () => {
		stubMathJax();
		document.body.innerHTML =
			"<tp-prose-editor><p>E = mc^2</p><p>After</p></tp-prose-editor>";
		await flush();

		const editor = getEditor();
		const view = (editor as unknown as { editorView: EditorView }).editorView;
		selectRange(editor, 1, 9);
		selectMenuCommand(editor, "insert-math-block");

		expect(editor.getHTML()).toContain("<p>After</p>");
		expect(view.state.selection.$from.parent.type.name).toBe("paragraph");
		expect(view.state.selection.empty).toBe(true);
		expect(
			view.state.doc.textBetween(
				view.state.selection.from,
				view.state.selection.to,
			),
		).toBe("");
	});

	it("applique les marques supplémentaires depuis le menu format", async () => {
		document.body.innerHTML = "<tp-prose-editor><p>Marks</p></tp-prose-editor>";
		await flush();

		const editor = getEditor();
		const cases = [
			["format-underline", "<p><u>Marks</u></p>"],
			["format-strikethrough", "<p><s>Marks</s></p>"],
			["format-subscript", "<p><sub>Marks</sub></p>"],
			["format-superscript", "<p><sup>Marks</sup></p>"],
		] as const;

		for (const [command, expectedHTML] of cases) {
			editor.setHTML("<p>Marks</p>");
			selectRange(editor, 1, 6);
			selectMenuCommand(editor, command);

			expect(editor.getHTML()).toBe(expectedHTML);
		}
	});

	it("insère une liste de définitions depuis le menu list", async () => {
		document.body.innerHTML =
			"<tp-prose-editor><p>Glossary</p></tp-prose-editor>";
		await flush();

		const editor = getEditor();
		selectRange(editor, 1, 9);
		selectMenuCommand(editor, "format-list-text");

		const view = (editor as unknown as { editorView: EditorView }).editorView;
		expect(editor.getHTML()).toBe(
			"<dl><dt>Glossary</dt><dd><p>Description</p></dd></dl>",
		);
		expect(view.state.selection.$from.parent.type.name).toBe("paragraph");
		expect(
			view.state.selection.$from.node(view.state.selection.$from.depth - 1).type
				.name,
		).toBe("definition_description");
		expect(
			view.state.doc.textBetween(
				view.state.selection.from,
				view.state.selection.to,
			),
		).toBe("Description");
	});

	it("ajoute un terme et une description dans la liste de définitions courante", async () => {
		document.body.innerHTML = [
			"<tp-prose-editor>",
			"<dl><dt>Term 1</dt><dd><p>Description 1</p></dd></dl>",
			"</tp-prose-editor>",
		].join("");
		await flush();

		const editor = getEditor();
		const view = (editor as unknown as { editorView: EditorView }).editorView;
		view.dispatch(
			view.state.tr.setSelection(TextSelection.create(view.state.doc, 12)),
		);

		selectMenuCommand(editor, "format-list-text");

		expect(editor.getHTML()).toBe(
			"<dl><dt>Term 1</dt><dd><p>Description 1</p></dd><dt>Term</dt><dd><p>Description</p></dd></dl>",
		);
		expect(editor.getHTML().match(/<dl>/g)).toHaveLength(1);
		expect(
			view.state.doc.textBetween(
				view.state.selection.from,
				view.state.selection.to,
			),
		).toBe("Description");
	});
});
