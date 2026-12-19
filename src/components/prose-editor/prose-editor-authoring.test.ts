import { NodeSelection } from "prosemirror-state";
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

describe("<tp-prose-editor>", () => {
	setupProseEditorTests();

	it("edits a selected icon in place without losing the label", async () => {
		document.body.innerHTML = "<tp-prose-editor></tp-prose-editor>";
		const editor = getEditor();
		editor.setHTML(
			'<p><tp-icon name="logo-tp" size="2.6em"></tp-icon> TP Web Ecosystem</p>',
		);
		await flush();
		const view = (editor as unknown as { editorView: EditorView }).editorView;
		view.dispatch(
			view.state.tr.setSelection(NodeSelection.create(view.state.doc, 1)),
		);
		required(
			editor.querySelector<HTMLElement>('[data-command="icon-picker"]'),
		).click();
		const size = required(
			editor.querySelector<HTMLInputElement>(
				'[data-tp-icon-picker-option="size"]',
			),
		);
		expect(size.value).toBe("2.6em");
		size.value = "3em";
		required(editor.querySelector<HTMLElement>("[data-apply-icon]")).click();
		expect(editor.getHTML()).toContain(
			'<tp-icon name="logo-tp" size="3em"></tp-icon> TP Web Ecosystem',
		);
	});

	it("recreates an empty header line with an inline icon and editable text", async () => {
		document.body.innerHTML = "<tp-prose-editor></tp-prose-editor>";
		const editor = getEditor();
		editor.setHTML(
			'<article><header><tp-cluster class="intro-kicker"><p><tp-icon name="star"></tp-icon> Old</p></tp-cluster></header></article>',
		);
		await flush();
		const view = (editor as unknown as { editorView: EditorView }).editorView;
		const line = required(view.dom.querySelector(".intro-kicker p"));
		const start = view.posAtDOM(line, 0);
		selectRange(editor, start, view.posAtDOM(line, line.childNodes.length));
		view.dispatch(view.state.tr.deleteSelection());
		required(editor.querySelector("tp-icon-picker")).dispatchEvent(
			new CustomEvent("tp-icon-picker-select", {
				detail: { value: '<tp-icon name="logo-tp"></tp-icon>' },
			}),
		);
		view.dispatch(view.state.tr.insertText(" TP Web Ecosystem"));
		await flush();
		expect(editor.getHTML()).toContain(
			'<tp-cluster class="intro-kicker"><p><tp-icon name="logo-tp"></tp-icon> TP Web Ecosystem</p></tp-cluster>',
		);
	});

	function chooseLayoutTag(dialog: HTMLDialogElement, name: string) {
		const item = Array.from(
			dialog.querySelectorAll('tp-radio-list[name="tag"] li'),
		).find((item) => item.textContent?.trim() === name);
		required(item?.querySelector("input") ?? null).click();
	}

	it.each(["main", "aside", "hgroup", "figure"])(
		"wraps, reopens and exits a %s layout",
		async (tag) => {
			document.body.innerHTML = "<tp-prose-editor></tp-prose-editor>";
			const editor = required(document.querySelector("tp-prose-editor"));
			const view = (editor as unknown as { editorView: EditorView }).editorView;
			const content = "<h2>Title</h2><p>Subtitle</p>";
			editor.setHTML(content);
			selectRange(editor, 1, view.state.doc.content.size - 1);
			selectMenuCommand(editor, "layout");
			await flush();
			const dialog = required(
				editor.querySelector<HTMLDialogElement>("dialog[open]"),
			);
			chooseLayoutTag(dialog, tag);
			editor.closeLayoutDialog("apply");
			await flush();
			const wrapped = `<${tag}>${content}</${tag}>`;
			expect(editor.getHTML()).toBe(wrapped);
			editor.setHTML(wrapped);
			for (const shiftKey of [true, false]) {
				const pos = view.posAtDOM(
					required(view.dom.querySelector(`${tag} p`)),
					1,
				);
				selectRange(editor, pos, pos);
				const key = new KeyboardEvent("keydown", {
					key: "Enter",
					altKey: true,
					shiftKey,
				});
				expect(
					view.someProp("handleKeyDown", (handler) => handler(view, key)),
				).toBe(true);
				view.dispatch(view.state.tr.insertText(shiftKey ? "Before" : "After"));
			}
			expect(editor.getHTML()).toBe(`<p>Before</p>${wrapped}<p>After</p>`);
		},
	);

	it("creates, changes and clears a layout ID independently of CSS classes", async () => {
		document.body.innerHTML = "<tp-prose-editor><p>Body</p></tp-prose-editor>";
		await flush();
		const editor = required(document.querySelector("tp-prose-editor"));
		for (const [previous, next] of [
			["", "first"],
			["first", "second"],
			["second", ""],
		] as const) {
			editor.openLayoutDialog();
			await flush();
			const dialog = required(
				editor.querySelector<HTMLDialogElement>("dialog[open]"),
			);
			expect(
				dialog.querySelector(
					"[data-layout-fields] tp-textfield:not([clearable])",
				),
			).toBeNull();
			if (previous) {
				const containers = required(dialog.querySelector("tp-radio-list"));
				expect(containers.textContent).toContain(`section#${previous}.intro`);
				containers.selectChoice(2);
			} else {
				chooseLayoutTag(dialog, "section");
				required(
					dialog.querySelector<HTMLElementTagNameMap["tp-textfield"]>(
						'tp-textfield[name="classes"]',
					),
				).value = "intro";
			}
			const id = required(
				dialog.querySelector<HTMLElementTagNameMap["tp-textfield"]>(
					'tp-textfield[name="id"]',
				),
			);
			expect(id.value).toBe(previous);
			id.value = ` ${next} `;
			editor.closeLayoutDialog("apply");
			await flush();
			const html = editor.getHTML();
			expect(html).toBe(
				`<section${next ? ` id="${next}"` : ""} class="intro"><p>Body</p></section>`,
			);
			editor.setHTML(html);
		}
	});

	it("edits a figure caption separately from the image alt text", async () => {
		document.body.innerHTML = "<tp-prose-editor></tp-prose-editor>";
		const editor = required(document.querySelector("tp-prose-editor"));
		const view = (editor as unknown as { editorView: EditorView }).editorView;
		editor.setHTML("<p>Diagram</p>");
		selectMenuCommand(editor, "layout");
		await flush();
		const panel = () =>
			required(editor.querySelector<HTMLDialogElement>("dialog[open]"));
		const caption = () =>
			required(
				panel().querySelector<HTMLElementTagNameMap["tp-textfield"]>(
					'tp-textfield[name="caption"]',
				),
			);
		expect(caption().hidden).toBe(true);
		chooseLayoutTag(panel(), "figure");
		expect(caption().hidden).toBe(false);
		caption().value = "Legend";
		editor.closeLayoutDialog("apply");
		await flush();
		expect(editor.getHTML()).toBe(
			"<figure><p>Diagram</p><figcaption>Legend</figcaption></figure>",
		);
		const img = '<img src="diagram.png" alt="Description">';
		const html = `<main><figure class="demo">${img}<figcaption><em>Legend</em></figcaption></figure></main>`;
		editor.setHTML(html);
		expect(editor.getHTML()).toBe(html);
		const pos = view.posAtDOM(
			required(view.dom.querySelector("figcaption")),
			0,
		);
		selectRange(editor, pos, pos);
		selectMenuCommand(editor, "layout");
		await flush();
		const containers = required(panel().querySelector("tp-radio-list"));
		containers.selectChoice(3);
		expect(caption().value).toBe("Legend");
		caption().value = "New caption";
		editor.closeLayoutDialog("apply");
		await flush();
		expect(editor.getHTML()).toBe(
			html.replace("<em>Legend</em>", "New caption"),
		);
	});

	it("wraps the selected explanation in details with an editable summary", async () => {
		document.body.innerHTML = "<tp-prose-editor></tp-prose-editor>";
		const editor = getEditor();
		editor.setHTML(
			"<tp-stack><p>Triangle</p><p>Half the rectangle.</p></tp-stack>",
		);
		const view = (editor as unknown as { editorView: EditorView }).editorView;
		const body = required(view.dom.querySelector("tp-stack p:last-child"));
		const pos = view.posAtDOM(body, 0);
		selectRange(editor, pos, pos + 4);
		selectMenuCommand(editor, "layout");
		await flush();
		const dialog = required(
			editor.querySelector<HTMLDialogElement>("dialog[open]"),
		);
		const title = required(
			dialog.querySelector<HTMLElementTagNameMap["tp-textfield"]>(
				'tp-textfield[name="summary"]',
			),
		);
		expect(dialog.querySelector('tp-radio-list[name="container"]')).toBeNull();
		expect(
			dialog
				.querySelector('tp-radio-list[name="tag"] input:checked')
				?.closest("li")
				?.textContent?.trim(),
		).toBe("article");
		expect(title.hidden).toBe(true);
		chooseLayoutTag(dialog, "details");
		expect(title.hidden).toBe(false);
		title.value = "Why?";
		required(
			dialog.querySelector<HTMLElement>('footer tp-button[value="apply"]'),
		).click();
		await flush();
		const details = required(view.dom.querySelector("details"));
		expect(details.open).toBe(true);
		const summary = required(details.querySelector("summary"));
		view.dispatch(view.state.tr.insertText("But ", view.posAtDOM(summary, 0)));
		expect(editor.getHTML()).toBe(
			"<tp-stack><p>Triangle</p><details><summary>But Why?</summary><p>Half the rectangle.</p></details></tp-stack>",
		);
	});

	it("builds the introduction from a blank paragraph and edits its button without following a link", async () => {
		vi.spyOn(globalThis, "fetch").mockImplementation(async (input) => {
			const name = String(input).includes("/cluster/") ? "cluster" : "button";
			return Response.json({
				tagname: `tp-${name}`,
				attributes: name === "button" ? [{ name: "href", type: "string" }] : [],
			});
		});
		document.body.innerHTML = "<tp-prose-editor></tp-prose-editor>";
		await flush();
		const editor = getEditor();
		const view = (editor as unknown as { editorView: EditorView }).editorView;
		const dialog = () =>
			required(editor.querySelector<HTMLDialogElement>("dialog[open]"));
		function field(name: string) {
			return required(
				dialog().querySelector<HTMLElementTagNameMap["tp-textfield"]>(
					`[name="${name}"]`,
				),
			);
		}
		function close(action: string) {
			const element = dialog();
			element.returnValue = action;
			element.dispatchEvent(new Event("close"));
		}
		for (const [tag, classes] of [
			["article", "tp-intro"],
			["section", "intro-hero"],
			["header", ""],
		] as const) {
			selectMenuCommand(editor, "layout");
			await flush();
			chooseLayoutTag(dialog(), tag);
			field("classes").value = classes;
			close("apply");
		}
		const setting = (selector: string) =>
			required(
				dialog().querySelector<HTMLElement & { value: string }>(selector),
			);
		async function configure(tag?: string) {
			const item = required(
				editor.querySelector(
					tag ? `[data-insert-component="${tag}"]` : "[data-edit-component]",
				),
			);
			item.dispatchEvent(
				new CustomEvent("tp-menu-item-select", {
					bubbles: true,
					detail: { item },
				}),
			);
			expect(
				dialog()
					.querySelector('footer > tp-button[value="apply"]')
					?.hasAttribute("disabled"),
			).toBe(true);
			await waitFor(() =>
				Boolean(dialog().querySelector("[data-component-content]")),
			);
		}
		function change(selector: string, value: string, event = "change") {
			const control = setting(selector);
			control.value = value;
			control.dispatchEvent(new Event(event));
		}
		async function pressFooter(action: string) {
			const current = dialog();
			const button = required(
				current.querySelector<HTMLButtonElement>(
					`footer > tp-button[value="${action}"] button`,
				),
			);
			expect(button.disabled).toBe(false);
			button.click();
			await waitFor(() => !current.isConnected);
		}
		await configure("tp-cluster");
		change('[data-component-setting="class"]', "intro-kicker");
		await pressFooter("apply");
		view.dispatch(view.state.tr.insertText("TP Web Ecosystem"));
		await configure();
		expect(setting('[data-component-setting="class"]').value).toBe(
			"intro-kicker",
		);
		await pressFooter("after");
		await configure("tp-button");
		change("[data-component-content]", "Explore", "input");
		const originalEditor = required(
			dialog().querySelector("tp-component-editor"),
		);
		const help = required(
			dialog().querySelector<HTMLElement>("[data-component-help]"),
		);
		help.click();
		await waitFor(
			() => !!dialog().querySelector("tp-component-doc [data-api-table]"),
		);
		const drawer = required(
			dialog().querySelector("tp-drawer[data-component-doc]"),
		);
		expect(drawer.hasAttribute("open")).toBe(true);
		expect(help.getAttribute("aria-expanded")).toBe("true");
		expect(drawer.querySelector("tp-component-doc")?.tag).toBe("tp-button");
		expect(
			drawer
				.querySelector('[role="tab"][aria-selected="true"]')
				?.textContent?.trim(),
		).toBe("Attributes");
		expect(drawer.querySelector("[data-tp-drawer-resize]")).not.toBeNull();
		drawer.setAttribute("width", "480px");
		required(
			drawer.querySelector<HTMLElement>("[data-tp-drawer-close]"),
		).click();
		expect(drawer.hasAttribute("open")).toBe(false);
		expect(help.getAttribute("aria-expanded")).toBe("false");
		help.click();
		expect(drawer.getAttribute("width")).toBe("480px");
		const escapeKey = new KeyboardEvent("keydown", {
			key: "Escape",
			bubbles: true,
			cancelable: true,
		});
		drawer.dispatchEvent(escapeKey);
		expect(escapeKey.defaultPrevented).toBe(true);
		expect(drawer.hasAttribute("open")).toBe(false);
		expect(help.getAttribute("aria-expanded")).toBe("false");
		expect(dialog().querySelector("tp-component-editor")).toBe(originalEditor);
		expect(setting("[data-component-content]").value).toBe("Explore");
		change('[data-component-setting="href"]', "../components/");
		await pressFooter("apply");
		const button = required(
			view.dom.querySelector("[data-tp-prose-editor-button]"),
		);
		button.dispatchEvent(new MouseEvent("dblclick", { bubbles: true }));
		await waitFor(() =>
			Boolean(dialog().querySelector("[data-component-content]")),
		);
		expect(setting('[data-component-setting="href"]').value).toBe(
			"../components/",
		);
		expect(
			Array.from(dialog().querySelectorAll("footer > tp-button"), (button) =>
				button.textContent?.trim(),
			),
		).toEqual(["Apply", "Cancel", "Unwrap", "Paragraph after"]);
		const unchanged = editor.getHTML();
		change("[data-component-content]", "Discard this", "input");
		const current = dialog();
		required(
			current.querySelector<HTMLButtonElement>(
				'header > tp-icon-button[name="close"]:last-child button',
			),
		).click();
		await waitFor(() => !current.isConnected);
		expect(editor.getHTML()).toBe(unchanged);
		await configure();
		change("[data-component-content]", "Cancel this", "input");
		await pressFooter("cancel");
		expect(editor.getHTML()).toBe(unchanged);
		await configure();
		change("[data-component-content]", "Explore the components", "input");
		await pressFooter("apply");
		expect(editor.getHTML()).toContain(
			'<article class="tp-intro"><section class="intro-hero"><header><tp-cluster class="intro-kicker"><p>TP Web Ecosystem</p></tp-cluster><tp-button variant="brand" href="../components/"',
		);
		expect(editor.getHTML()).toContain(
			">Explore the components</tp-button></header>",
		);
		expect(view.dom.querySelector("a, button")).toBeNull();
		const source = editor.getHTML();
		required(
			view.dom.querySelector("[data-tp-prose-editor-button]"),
		).dispatchEvent(new MouseEvent("dblclick", { bubbles: true }));
		await waitFor(() =>
			Boolean(dialog().querySelector("[data-component-content]")),
		);
		await pressFooter("unwrap");
		expect(editor.getHTML()).toContain("<p>Explore the components</p>");
		expect(editor.getHTML()).not.toContain("<tp-button");
		editor.setHTML(source);
		await flush();
		required(
			editor.querySelector<HTMLElement>('[data-html-action="render"]'),
		).click();
		await flush();
		const rendered = required(
			editor.querySelector("[data-tp-prose-editor-html-rendered]"),
		);
		expect(rendered.querySelector("tp-button")?.getAttribute("href")).toBe(
			"../components/",
		);
		expect(editor.getHTML()).toBe(source);
		required(
			editor.querySelector<HTMLElement>('[data-html-action="code"]'),
		).click();
		expect(editor.getHTML()).not.toContain("data-tp-base-host");
	});

	it("applies pending Markdown to a button without dropping its inline label", async () => {
		vi.spyOn(globalThis, "fetch").mockImplementation(async () =>
			Response.json({ tagname: "tp-button", attributes: [] }),
		);
		document.body.innerHTML = "<tp-prose-editor></tp-prose-editor>";
		const outer = required(document.querySelector("tp-prose-editor"));
		outer.setHTML(
			'<tp-button><p><tp-icon name="help"></tp-icon> Original</p></tp-button>',
		);
		await flush();
		expect(outer.getHTML()).toContain(
			'<tp-button><tp-icon name="help"></tp-icon> Original</tp-button>',
		);
		selectRange(outer, 1, 1);
		outer.openComponentDialog();
		await waitFor(() => !!outer.querySelector("[data-component-content]"));
		const panel = required(outer.querySelector("tp-component-editor"));
		await panel.setContentLanguage("markdown");
		required(panel.querySelector("[data-component-content]")).dispatchEvent(
			new CustomEvent("tp-code-editor-input", {
				detail: { value: "**Check Markdown**" },
			}),
		);
		await outer.closeComponentDialog("apply");
		await waitFor(() => !panel.isConnected);
		expect(outer.getHTML()).toContain(
			"<strong>Check Markdown</strong></tp-button>",
		);
	}, 15000);

	it("edits component content through text, code and nested prose without changing the outer document before Apply", async () => {
		vi.spyOn(globalThis, "fetch").mockImplementation(async () =>
			Response.json({ tagname: "tp-flip-card", attributes: [] }),
		);
		document.body.innerHTML = "<tp-prose-editor></tp-prose-editor>";
		await flush();
		const outer = required(document.querySelector("tp-prose-editor"));
		const html =
			'<tp-flip-card><ol class="steps"><li id="one"><tp-stack><p>First</p></tp-stack></li></ol></tp-flip-card>';
		outer.setHTML(html);
		const view = (outer as unknown as { editorView: EditorView }).editorView;
		view.dispatch(
			view.state.tr.setSelection(NodeSelection.create(view.state.doc, 0)),
		);
		outer.openComponentDialog();
		await waitFor(() => !!outer.querySelector("[data-component-content]"));
		const panel = required(outer.querySelector("tp-component-editor"));
		const content = () =>
			required(
				panel.querySelector<HTMLElement & { value: string }>(
					"[data-component-content]",
				),
			);
		expect(content().localName).toBe("tp-textfield");
		const selector = required(
			panel.querySelector<HTMLSelectElement>("[data-content-editor]"),
		);
		selector.value = "tp-code-editor";
		selector.dispatchEvent(new Event("change"));
		expect(content().localName).toBe("tp-code-editor");
		const code = required(
			panel.querySelector<HTMLElementTagNameMap["tp-code-editor"]>(
				"tp-code-editor[data-component-content]",
			),
		);
		const original = code.value;
		code.setValue("Draft");
		panel.resetDefaults();
		expect(code.getValue()).toBe(original);
		const value = original.replace("First", "Changed");
		content().dispatchEvent(
			new CustomEvent("tp-code-editor-input", {
				bubbles: true,
				detail: { value },
			}),
		);
		await panel.setContentEditor("tp-prose-editor");
		await flush();
		const inner = required(panel.querySelector("tp-prose-editor"));
		expect(inner.getHTML()).toBe(value);
		const nested = (inner as unknown as { editorView: EditorView }).editorView;
		const paragraph = required(nested.dom.querySelector("tp-stack p"));
		const pos = nested.posAtDOM(paragraph, 0);
		selectRange(inner, pos, pos);
		selectMenuCommand(inner, "insert-list-item");
		nested.dispatch(nested.state.tr.insertText("Second"));
		expect(outer.getHTML()).toBe(html);
		expect(panel.getConfiguredHTML()).toContain("<p>Second</p>");
		await panel.setContentEditor("tp-textfield");
		expect(content().value).toContain("</tp-stack></li><li><p>Second</p></li>");
		outer.closeComponentDialog("apply");
		await flush();
		expect(outer.getHTML()).toContain(
			'<ol class="steps"><li id="one"><tp-stack><p>Changed</p></tp-stack></li><li><p>Second</p></li></ol>',
		);
	}, 20000);

	it("edits authored text while preserving display attributes and inline controls", async () => {
		document.body.innerHTML = "<tp-prose-editor></tp-prose-editor>";
		await flush();
		const editor = getEditor();
		editor.setHTML(
			'<div dir="ltr"><p contenteditable="false" class="legend">Press <kbd>A</kbd><tp-icon-button inert name="help"></tp-icon-button></p><output>Result</output></div>',
		);
		const view = (editor as unknown as { editorView: EditorView }).editorView;
		expect(
			view.dom.querySelector("p.legend")?.hasAttribute("contenteditable"),
		).toBe(false);
		expect(
			view.dom.querySelector("[data-tp-prose-editor-widget] > tp-icon-button"),
		).toBeTruthy();
		view.dispatch(view.state.tr.insertText("Please "));
		expect(editor.getHTML()).toContain("Please Press <kbd>A</kbd>");
		expect(editor.getHTML()).toContain('contenteditable="false"');
		expect(editor.getHTML()).toContain("<output>Result</output>");
		expect(editor.getHTML()).toContain('<div dir="ltr">');
	});

	it("imports editable HTML without saving generated controls or expanding includes", async () => {
		document.body.innerHTML = "<tp-prose-editor></tp-prose-editor>";
		const editor = getEditor();
		const html =
			'<tp-stack><p>Play <tp-icon-button name="play" label="Run" inert=""></tp-icon-button></p><ol><li><tp-include src="./example.html"></tp-include></li></ol></tp-stack>';
		const input = required(
			editor.querySelector("[data-tp-prose-editor-html-file]"),
		);
		const page = `<!doctype html><html><head><title>prose-editor</title></head><body>${html}<script type="module">import "./components/base/base.js";</script></body></html>`;
		Object.defineProperty(input, "files", {
			value: [{ text: async () => page }],
		});
		input.dispatchEvent(new Event("change"));
		await flush();
		const view = (editor as unknown as { editorView: EditorView }).editorView;
		const paragraph = required(view.dom.querySelector("tp-stack p"));
		view.dispatch(
			view.state.tr.insertText("Now ", view.posAtDOM(paragraph, 0)),
		);
		const saved = editor.getHTML();
		expect(saved).toBe(html.replace("Play", "Now Play"));
		editor.setHTML(saved);
		expect(editor.getHTML()).toBe(saved);
	});

	it("edits headings and button labels and preserves component content without serializing widget controls", async () => {
		await import("../flip-card/flip-card.js");
		document.body.innerHTML = "<tp-prose-editor></tp-prose-editor>";
		const editor = getEditor();
		editor.setHTML(
			'<article class="intro"><section><header><h1>Title</h1><tp-button href="./">More</tp-button></header><tp-flip-card><ol><li><tp-stack><p>First</p></tp-stack></li><li><p>Second</p></li></ol></tp-flip-card></section></article>',
		);
		await flush();
		const surface = required(editor.querySelector(".ProseMirror"));
		const view = (editor as unknown as { editorView: EditorView }).editorView;
		for (const selector of ["h1", "[data-tp-prose-editor-button]"]) {
			const text = required(surface.querySelector(selector));
			view.dispatch(view.state.tr.insertText("New ", view.posAtDOM(text, 0)));
		}
		expect(editor.getHTML()).toContain("<h1>New Title</h1>");
		expect(editor.getHTML()).toContain("New More");
		expect(editor.getHTML()).toContain("<ol><li><tp-stack><p>First</p>");
		expect(editor.getHTML()).not.toContain("tp-flip-card-scene");
	});
});
