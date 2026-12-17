import { NodeSelection, TextSelection } from "prosemirror-state";
import type { EditorView } from "prosemirror-view";
import { describe, expect, it, vi } from "vitest";
import { required } from "../../test-helpers/required.js";

import "./prose-editor.js";

import {
	flush,
	getEditor,
	setupProseEditorTests,
	waitFor,
} from "../../test-helpers/prose-editor.js";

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

function selectRange(editor: HTMLElement, from: number, to: number): void {
	const view = (editor as unknown as { editorView: EditorView }).editorView;
	view.dispatch(
		view.state.tr.setSelection(TextSelection.create(view.state.doc, from, to)),
	);
}

function selectMenuCommand(editor: HTMLElement, command: string): void {
	const item = editor.querySelector<HTMLElement>(
		`li[data-menu-command="${command}"]`,
	);

	if (item === null) {
		throw new Error(`Menu command not found: ${command}`);
	}

	item.dispatchEvent(
		new CustomEvent("tp-menu-item-select", {
			bubbles: true,
			detail: { item },
		}),
	);
}

function selectTableAction(editor: HTMLElement, action: string): void {
	const item = editor.querySelector<HTMLElement>(
		`li[data-table-action="${action}"]`,
	);

	if (item === null) {
		throw new Error(`Table action not found: ${action}`);
	}

	item.dispatchEvent(
		new CustomEvent("tp-menu-item-select", {
			bubbles: true,
			detail: { item },
		}),
	);
}

async function submitMediaAttributeDialog(
	editor: HTMLElement,
	options: {
		alt?: string;
		autoplay?: boolean;
		caption?: string;
		controls?: boolean;
		height?: string;
		poster?: string;
		title?: string;
		width?: string;
	} = {},
): Promise<void> {
	await waitFor(() => editor.querySelector("dialog") !== null);
	const dialog = editor.querySelector("dialog");

	if (!(dialog instanceof HTMLElement)) {
		throw new Error("Media attribute dialog not found");
	}

	if (dialog.querySelector("tp-checkbox-list") !== null) {
		await waitFor(
			() =>
				dialog.querySelector('tp-checkbox-list input[type="checkbox"]') !==
				null,
		);
	}

	if (options.title !== undefined) {
		const input = dialog.querySelector<HTMLInputElement>('input[name="title"]');

		if (input === null) {
			throw new Error("Title input not found");
		}

		input.value = options.title;
	}

	if (options.alt !== undefined) {
		const input = dialog.querySelector<HTMLInputElement>('input[name="alt"]');

		if (input === null) {
			throw new Error("Alternative text input not found");
		}

		input.value = options.alt;
	}

	if (options.poster !== undefined) {
		const input = dialog.querySelector<HTMLInputElement>(
			'input[name="poster"]',
		);

		if (input === null) {
			throw new Error("Poster input not found");
		}

		input.value = options.poster;
	}

	if (options.caption !== undefined) {
		const input = dialog.querySelector<HTMLInputElement>(
			'input[name="caption"]',
		);

		if (input === null) {
			throw new Error("Caption input not found");
		}

		input.value = options.caption;
	}

	if (options.width !== undefined) {
		const input = dialog.querySelector<HTMLInputElement>('input[name="width"]');

		if (input === null) {
			throw new Error("Width input not found");
		}

		input.value = options.width;
		input.dispatchEvent(new Event("input", { bubbles: true }));
	}

	if (options.height !== undefined) {
		const input = dialog.querySelector<HTMLInputElement>(
			'input[name="height"]',
		);

		if (input === null) {
			throw new Error("Height input not found");
		}

		input.value = options.height;
		input.dispatchEvent(new Event("input", { bubbles: true }));
	}

	if (options.autoplay === true || options.controls !== undefined) {
		const checkboxList = dialog.querySelector("tp-checkbox-list");

		if (checkboxList === null) {
			throw new Error("Media attribute checkbox list not found");
		}

		const selectedIndexes = Array.from(
			dialog.querySelectorAll<HTMLElement>(
				"tp-checkbox-list li[data-media-option]",
			),
		).flatMap((item, index) => {
			const option = item.dataset.mediaOption;

			if (option === "controls" && options.controls !== false) {
				return [String(index + 1)];
			}

			if (option === "autoplay" && options.autoplay === true) {
				return [String(index + 1)];
			}

			if (option === "lock-ratio") {
				return [String(index + 1)];
			}

			return [];
		});

		checkboxList.setAttribute("value", selectedIndexes.join(","));
		await flush();
	}

	dialog.querySelector<HTMLButtonElement>('button[value="ok"]')?.click();
	await waitFor(() => editor.querySelector("dialog") === null);
}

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

	it("minimizes and restores editing tools without changing the document", async () => {
		document.body.innerHTML =
			"<tp-prose-editor><p>Keep this text.</p></tp-prose-editor>";
		await flush();
		const editor = getEditor();
		const toggle = required(
			editor.querySelector<HTMLElement>("[data-toolbar-toggle]"),
		);
		const original = editor.getHTML();
		toggle.click();
		expect(editor.hasAttribute("data-toolbar-collapsed")).toBe(true);
		expect(toggle.getAttribute("aria-expanded")).toBe("false");
		expect(toggle.getAttribute("label")).toBe("Restore toolbar");
		expect(editor.querySelector("[contenteditable='true']")).not.toBeNull();
		toggle.click();
		expect(editor.hasAttribute("data-toolbar-collapsed")).toBe(false);
		expect(toggle.getAttribute("aria-expanded")).toBe("true");
		await editor.toggleToolbar();
		expect(editor.hasAttribute("data-toolbar-collapsed")).toBe(true);
		await editor.toggleToolbar();
		expect(editor.hasAttribute("data-toolbar-collapsed")).toBe(false);
		expect(editor.getHTML()).toBe(original);
	});
	it("offers five formats in each file submenu and includes a LaTeX block", async () => {
		document.body.innerHTML =
			"<tp-prose-editor><p>Example</p></tp-prose-editor>";
		await flush();
		const editor = getEditor();
		expect(
			editor.querySelectorAll(
				"[data-tp-prose-editor-file-menu] [data-file-action]",
			),
		).toHaveLength(10);
		for (const action of [
			"load-html",
			"import-asciidoc",
			"import-latex",
			"import-markdown",
			"import-restructuredtext",
			"save-html-as",
			"export-asciidoc",
			"export-latex",
			"export-markdown",
			"export-restructuredtext",
		])
			expect(
				editor.querySelector(`[data-file-action="${action}"]`),
			).not.toBeNull();
		editor
			.querySelector<HTMLElement>('[data-menu-command="insert-markup-latex"]')
			?.click();
		await flush();
		expect(
			editor.querySelector('tp-code-editor[language="latex"]'),
		).not.toBeNull();
		const code = required(
			editor.querySelector<HTMLElement & { setValue(value: string): void }>(
				'tp-code-editor[language="latex"]',
			),
		);
		code.setValue("\\textbf{Block bold}");
		code.dispatchEvent(
			new CustomEvent("tp-code-editor-input", { bubbles: true }),
		);
		await waitFor(() =>
			editor.getHTML().includes("<strong>Block bold</strong>"),
		);
	});
	it("exports native document formatting in five markup languages", async () => {
		document.body.innerHTML =
			"<tp-prose-editor><h2>Heading</h2><p><strong>Bold</strong> and <em>italic</em></p><ul><li>First</li></ul></tp-prose-editor>";
		await flush();
		const editor = getEditor() as ReturnType<typeof getEditor> & {
			getMarkup: (language: string) => Promise<string>;
		};
		expect(await editor.getMarkup("html")).toContain("<strong>Bold</strong>");
		expect(await editor.getMarkup("markdown")).toContain("**Bold**");
		expect(await editor.getMarkup("asciidoc")).toContain("*Bold*");
		expect(await editor.getMarkup("restructuredtext")).toContain("**Bold**");
		const latex = await editor.getMarkup("latex");
		expect(latex).toContain("\\section*{Heading}");
		expect(latex).toContain("\\textbf{Bold}");
		expect(latex).toContain("\\begin{itemize}");
		const { renderLatexToFragment } = await import("@tp/tp-latex");
		expect(renderLatexToFragment(latex).textContent).toContain("Bold");
		expect(renderLatexToFragment(latex).querySelector("h2")?.textContent).toBe(
			"Heading",
		);
	});
	it("exports document tables as native LaTeX with merged cells", async () => {
		document.body.innerHTML =
			'<tp-prose-editor><table><tbody><tr><td colspan="2">Merged</td></tr><tr><td>A</td><td>B</td></tr></tbody></table></tp-prose-editor>';
		await flush();
		const editor = getEditor() as ReturnType<typeof getEditor> & {
			getMarkup: (language: string) => Promise<string>;
		};
		const source = await editor.getMarkup("latex");
		expect(source).toContain("\\begin{tblr}");
		const { renderLatexToFragment } = await import("@tp/tp-latex");
		const root = renderLatexToFragment(source);
		expect(root.querySelector("td")?.colSpan).toBe(2);
		expect(root.textContent).toContain("Merged");
	});
	it("imports LaTeX through the file submenu and preserves bold text", async () => {
		document.body.innerHTML = "<tp-prose-editor></tp-prose-editor>";
		await flush();
		const editor = getEditor();
		const input = required(
			editor.querySelector<HTMLInputElement>(
				"[data-tp-prose-editor-markdown-file]",
			),
		);
		vi.spyOn(input, "click").mockImplementation(() => {});
		editor
			.querySelector<HTMLElement>('[data-file-action="import-latex"]')
			?.click();
		expect(input.accept).toBe(".tex,.latex");
		Object.defineProperty(input, "files", {
			configurable: true,
			value: [
				{
					name: "example.tex",
					text: async () => "\\section*{Imported}\\textbf{LaTeX bold}",
				},
			],
		});
		input.dispatchEvent(new Event("change"));
		await waitFor(() =>
			editor.getHTML().includes("<strong>LaTeX bold</strong>"),
		);
		expect(editor.getHTML()).toContain("Imported");
	});
	it("est défini", () => {
		expect(customElements.get("tp-prose-editor")).toBeDefined();
	});

	it("crée la barre d’outils et la surface ProseMirror", async () => {
		document.body.innerHTML = "<tp-prose-editor></tp-prose-editor>";
		await flush();

		const editor = getEditor();

		expect(
			editor.querySelector(":scope > tp-toolbar[data-tp-prose-editor-toolbar]"),
		).toBeTruthy();
		expect(editor.querySelector('tp-icon-button[name="file"]')).toBeTruthy();
		expect(
			editor.querySelector('tp-icon-button[name="format-title"]'),
		).toBeTruthy();
		expect(
			editor.querySelector('tp-icon-button[name="letter-f"]'),
		).toBeTruthy();
		expect(
			editor.querySelector('tp-icon-button[name="list-down"]'),
		).toBeTruthy();
		expect(editor.querySelector('tp-icon-button[name="table"]')).toBeTruthy();
		expect(
			editor.querySelector('tp-icon-button[name="multimedia"]'),
		).toBeTruthy();
		expect(
			editor.querySelector('li[data-menu-command="insert-markup-asciidoc"]')
				?.textContent,
		).toContain("AsciiDoc");
		expect(
			editor.querySelector('li[data-menu-command="insert-markup-html"]')
				?.textContent,
		).toContain("HTML");
		expect(
			editor.querySelector('li[data-menu-command="insert-markup-markdown"]')
				?.textContent,
		).toContain("Markdown");
		expect(
			editor.querySelector(
				'li[data-menu-command="insert-markup-restructuredtext"]',
			)?.textContent,
		).toContain("reStructuredText");
		for (const command of [
			"insert-markup-asciidoc",
			"insert-markup-html",
			"insert-markup-latex",
			"insert-markup-markdown",
			"insert-markup-restructuredtext",
		]) {
			expect(
				editor.querySelector(
					`li[data-menu-command="${command}"] tp-icon[library="languages"]`,
				),
			).not.toBeNull();
		}
		expect(
			editor.querySelector('tp-icon-button[name="emoticon-happy-outline"]'),
		).toBeTruthy();
		expect(editor.querySelector('tp-icon-button[name="shapes"]')).toBeTruthy();
		expect(editor.querySelector('tp-icon-button[name="symbol"]')).toBeTruthy();
		expect(editor.querySelector("tp-emoji-picker[compact]")).toBeTruthy();
		expect(editor.querySelector("tp-icon-picker[compact]")).toBeTruthy();
		expect(editor.querySelector("tp-symbol-picker[compact]")).toBeTruthy();
		expect(editor.querySelector('tp-icon-button[name="copy"]')).toBeTruthy();
		expect(editor.querySelector('tp-icon-button[name="cut"]')).toBeTruthy();
		expect(editor.querySelector('tp-icon-button[name="paste"]')).toBeTruthy();
		expect(
			editor.querySelector('tp-icon-button[name="select-all"]'),
		).toBeTruthy();
		expect(
			editor.querySelector('tp-icon-button[name="language-html"]'),
		).toBeTruthy();
		expect(editor.querySelector('tp-icon-button[name="search"]')).toBeTruthy();
		expect(
			editor.querySelector(
				'tp-icon-button[name="dots-vertical"][section="end"]',
			),
		).toBeTruthy();
		expect(
			editor
				.querySelector('tp-fullscreen[section="end"]')
				?.getAttribute("anchor"),
		).toBe(`#${editor.id}`);
		expect(
			editor
				.querySelector('tp-icon-button[name="file"]')
				?.getAttribute("section"),
		).toBe("start");
		expect(
			editor
				.querySelector('tp-icon-button[name="undo"]')
				?.getAttribute("section"),
		).toBe("center");
		expect(
			editor
				.querySelector('tp-icon-button[name="language-html"]')
				?.getAttribute("section"),
		).toBe("center");
		expect(
			editor.querySelector(
				'[data-tp-prose-editor-toolbar] [data-tp-prose-editor-center-boundary="start"]',
			),
		).toBeTruthy();
		expect(
			editor.querySelector(
				'[data-tp-prose-editor-toolbar] [data-tp-prose-editor-center-boundary="end"]',
			),
		).toBeTruthy();
		expect(
			editor
				.querySelector('tp-icon-button[name="search"]')
				?.getAttribute("section"),
		).toBe("end");
		expect(
			editor
				.querySelector("[data-tp-prose-editor-search-control]")
				?.getAttribute("section"),
		).toBe("end");
		expect(
			editor.querySelector(
				":scope > tp-toolbar[data-tp-prose-editor-secondary-toolbar]",
			),
		).toBeTruthy();
		expect(
			editor
				.querySelector(
					":scope > tp-toolbar[data-tp-prose-editor-secondary-toolbar]",
				)
				?.hasAttribute("hidden"),
		).toBe(true);
		expect(
			editor.querySelector('tp-color[section="end"]')?.getAttribute("anchor"),
		).toBe(`#${editor.id}`);
		expect(
			editor.querySelector('tp-theme[section="end"]')?.getAttribute("anchor"),
		).toBe(`#${editor.id}`);
		expect(editor.hasAttribute("data-tp-color-scope")).toBe(true);
		expect(editor.hasAttribute("data-tp-theme-scope")).toBe(true);
		expect(
			editor.querySelector("[data-tp-prose-editor-file-dropdown]"),
		).toBeTruthy();
		expect(
			editor.querySelector("[data-tp-prose-editor-type-dropdown]"),
		).toBeTruthy();
		expect(
			editor.querySelector("[data-tp-prose-editor-format-dropdown]"),
		).toBeTruthy();
		expect(
			editor.querySelector("[data-tp-prose-editor-list-dropdown]"),
		).toBeTruthy();
		expect(
			editor.querySelector("[data-tp-prose-editor-media-dropdown]"),
		).toBeTruthy();
		expect(
			editor.querySelector("[data-tp-prose-editor-html-dropdown]"),
		).toBeTruthy();
		expect(editor.querySelector('li[data-html-action="editor"]')).toBeTruthy();
		expect(
			editor
				.querySelector('li[data-menu-command="format-underline"]')
				?.hasAttribute("aria-disabled"),
		).toBe(false);
		expect(
			editor.querySelector(":scope > [data-tp-prose-editor-surface]"),
		).toBeTruthy();
		expect(
			editor.querySelector(":scope > [data-tp-prose-editor-html-source]"),
		).toBeTruthy();
		expect(
			editor.querySelector(":scope > [data-tp-prose-editor-html-rendered]"),
		).toBeTruthy();
		expect(editor.querySelector(".ProseMirror")).toBeTruthy();
	});

	it("affiche un placeholder configurable lorsque le document est vide", async () => {
		document.body.innerHTML =
			'<tp-prose-editor placeholder="Write here..."></tp-prose-editor>';
		await flush();
		const editor = getEditor();
		const proseMirror = editor.querySelector<HTMLElement>(".ProseMirror");

		expect(proseMirror?.dataset.placeholder).toBe("Write here...");
		expect(proseMirror?.hasAttribute("data-tp-prose-editor-empty")).toBe(true);

		editor.setHTML("<p>Content</p>");
		expect(proseMirror?.hasAttribute("data-tp-prose-editor-empty")).toBe(false);

		editor.setHTML("");
		editor.setAttribute("placeholder", "Type your prose...");
		expect(proseMirror?.dataset.placeholder).toBe("Type your prose...");
		expect(proseMirror?.hasAttribute("data-tp-prose-editor-empty")).toBe(true);
	});

	it("insère les éléments sélectionnés dans les trois pickers", async () => {
		document.body.innerHTML =
			"<tp-prose-editor><p>Start </p></tp-prose-editor>";
		await flush();
		const editor = getEditor();

		editor.querySelector("tp-emoji-picker")?.dispatchEvent(
			new CustomEvent("tp-emoji-picker-select", {
				bubbles: true,
				detail: { value: "🙂" },
			}),
		);
		editor.querySelector("tp-symbol-picker")?.dispatchEvent(
			new CustomEvent("tp-symbol-picker-select", {
				bubbles: true,
				detail: { value: "∞" },
			}),
		);
		editor.querySelector("tp-icon-picker")?.dispatchEvent(
			new CustomEvent("tp-icon-picker-select", {
				bubbles: true,
				detail: { value: '<tp-icon name="logo-tp" size="1em"></tp-icon>' },
			}),
		);

		expect(editor.getHTML()).toContain("🙂∞");
		const insertedIcon = editor.querySelector(
			'.ProseMirror p > tp-icon[name="logo-tp"]',
		);
		expect(insertedIcon).not.toBeNull();
		expect(insertedIcon?.parentElement?.textContent).toContain("Start");
		expect(insertedIcon?.nextSibling?.textContent?.startsWith("\u200B")).toBe(
			true,
		);
		expect(editor.getHTML()).not.toContain("\u200B");
	});

	it("keeps a registered custom element's runtime content out of HTML exports", async () => {
		if (!customElements.get("demo-runtime"))
			customElements.define(
				"demo-runtime",
				class extends HTMLElement {
					connectedCallback() {
						this.setAttribute("data-runtime", "true");
						this.textContent = "Generated";
					}
				},
			);
		document.body.innerHTML = "<tp-prose-editor></tp-prose-editor>";
		await flush();
		const editor = required(document.querySelector("tp-prose-editor"));
		const original =
			'<demo-runtime id="example"><em>Authored</em></demo-runtime>';
		editor.setHTML(original);
		editor.toggleStructure();
		const widget = required(
			editor.querySelector('[data-tp-prose-tag="demo-runtime"]'),
		);
		expect(widget.textContent).toBe("Generated");
		expect(editor.getHTML()).toBe(original);
		widget.dispatchEvent(new MouseEvent("dblclick", { bubbles: true }));
		await waitFor(() => !!editor.querySelector("[data-component-content]"));
		const panel = required(editor.querySelector("tp-component-editor"));
		expect(panel.getConfiguredHTML()).toBe(original);
		panel.resetDefaults();
		expect(panel.getConfiguredHTML()).toBe(original);
		await editor.closeComponentDialog("cancel");
		await waitFor(() => !panel.isConnected);
		expect(editor.getHTML()).toBe(original);
	}, 15000);

	it("preserves third-party slots and edits inline custom elements without a TP manifest", async () => {
		document.body.innerHTML = "<tp-prose-editor></tp-prose-editor>";
		await flush();
		const editor = required(document.querySelector("tp-prose-editor"));
		const card =
			'<sl-card class="demo"><strong slot="header">Title</strong><my-item data-id="7">Body</my-item></sl-card>';
		const source =
			card +
			'<p>Click <sl-button variant="primary" disabled="">Go</sl-button> now.</p>';
		editor.setHTML(source);
		expect(editor.getHTML()).toBe(source);
		editor.toggleStructure();
		const surface = required(editor.querySelector(".ProseMirror"));
		expect(surface.querySelector('[data-tp-prose-tag="sl-card"]')).toBeTruthy();
		const inline = required(
			surface.querySelector('p [data-tp-prose-tag="sl-button"]'),
		);
		inline.dispatchEvent(new MouseEvent("dblclick", { bubbles: true }));
		await waitFor(() => !!editor.querySelector("[data-component-content]"));
		const panel = required(editor.querySelector("tp-component-editor"));
		expect(panel.tag).toBe("sl-button");
		expect(
			editor.querySelector("[data-component-help]")?.hasAttribute("hidden"),
		).toBe(true);
		const edit = (selector: string, value: string) => {
			const field = required(
				panel.querySelector<HTMLElement & { value: string }>(selector),
			);
			field.value = value;
			field.dispatchEvent(new Event("input", { bubbles: true }));
		};
		edit('[data-component-setting="variant"]', "success");
		required(
			panel.querySelector<HTMLElement>('[label="Remove disabled"]'),
		).click();
		edit("[data-attribute-name]", "size");
		required(panel.querySelector<HTMLElement>("[data-add-attribute]")).click();
		edit('[data-component-setting="size"]', "small");
		edit("[data-component-content]", "<strong>Run</strong>");
		expect(editor.getHTML()).toBe(source);
		await editor.closeComponentDialog("apply");
		await waitFor(() => !panel.isConnected);
		expect(editor.getHTML()).toBe(
			card +
				'<p>Click <sl-button variant="success" size="small"><strong>Run</strong></sl-button> now.</p>',
		);
	}, 15000);

	it("labels authored TP components without exposing their generated DOM", async () => {
		document.body.innerHTML = "<tp-prose-editor></tp-prose-editor>";
		await flush();
		const editor = getEditor();
		editor.setHTML(
			'<tp-stack><p><tp-icon name="help"></tp-icon><tp-icon-button inert name="play"></tp-icon-button></p><tp-button>Go</tp-button><tp-flip-card><ol><li>First</li></ol></tp-flip-card></tp-stack>',
		);
		const html = editor.getHTML();
		const button = required(
			editor.querySelector<HTMLElement>(
				'tp-icon-button[data-command="structure"]',
			),
		);
		button.click();
		expect(
			Array.from(
				editor.querySelectorAll('.ProseMirror [data-tp-prose-tag^="tp-"]'),
				(element) => element.getAttribute("data-tp-prose-tag"),
			),
		).toEqual([
			"tp-stack",
			"tp-icon",
			"tp-icon-button",
			"tp-button",
			"tp-flip-card",
		]);
		expect(editor.getHTML()).toBe(html);
		button.click();
		expect(editor.querySelector("[data-tp-prose-block]")).toBeNull();
	});

	it("shows nested structure guides only in the visual editor", async () => {
		document.body.innerHTML = "<tp-prose-editor></tp-prose-editor>";
		await flush();
		const editor = getEditor();
		editor.setHTML("<article><section><p>Hello</p></section></article>");
		const html = editor.getHTML();
		const button = required(
			editor.querySelector<HTMLElement>(
				'tp-icon-button[data-command="structure"]',
			),
		);
		expect(button.getAttribute("aria-pressed")).toBe("false");
		button.click();
		expect(button.getAttribute("aria-pressed")).toBe("true");
		expect(
			editor.querySelector(
				'[data-tp-prose-tag="article"] > [data-tp-prose-tag="section"] > p[data-tp-prose-tag="p"]',
			),
		).toBeTruthy();
		expect(editor.getHTML()).toBe(html);
		required(
			editor.querySelector<HTMLElement>('[data-html-action="render"]'),
		).click();
		await flush();
		expect(button.hasAttribute("disabled")).toBe(true);
		expect(
			editor.querySelector(
				"[data-tp-prose-editor-html-rendered] [data-tp-prose-block]",
			),
		).toBeNull();
		required(
			editor.querySelector<HTMLElement>('[data-html-action="editor"]'),
		).click();
		await flush();
		expect(button.getAttribute("aria-pressed")).toBe("true");
		button.click();
		expect(editor.querySelector("[data-tp-prose-block]")).toBeNull();
		expect(editor.getHTML()).toBe(html);
	});

	it("affiche la toolbar secondaire depuis le bouton more", async () => {
		document.body.innerHTML = "<tp-prose-editor><p>Hello</p></tp-prose-editor>";
		await flush();

		const editor = getEditor();
		const moreButton = editor.querySelector<HTMLElement>(
			'tp-icon-button[data-command="more"]',
		);
		const secondaryToolbar = editor.querySelector<HTMLElement>(
			"[data-tp-prose-editor-secondary-toolbar]",
		);

		moreButton?.click();

		expect(secondaryToolbar?.hidden).toBe(false);
		expect(moreButton?.getAttribute("aria-pressed")).toBe("true");
		expect(
			secondaryToolbar?.querySelector(
				'tp-icon-button[data-command="format-text"]',
			),
		).toBeTruthy();
		expect(
			secondaryToolbar
				?.querySelector('tp-icon-button[data-command="format-text"]')
				?.getAttribute("section"),
		).toBe("start");
		expect(
			secondaryToolbar?.querySelector(
				'[data-tp-prose-editor-center-boundary="start"]',
			),
		).toBeTruthy();
		expect(
			secondaryToolbar?.querySelector(
				'[data-tp-prose-editor-center-boundary="end"]',
			),
		).toBeTruthy();
		expect(
			secondaryToolbar?.querySelector(
				'tp-icon-button[data-command="format-header-1"]',
			),
		).toBeTruthy();
		expect(
			secondaryToolbar?.querySelector(
				'tp-icon-button[data-command="format-header-2"]',
			),
		).toBeTruthy();
		expect(
			secondaryToolbar?.querySelector(
				'tp-icon-button[data-command="format-header-3"]',
			),
		).toBeTruthy();
		expect(
			secondaryToolbar?.querySelector(
				'tp-icon-button[data-command="format-header-4"]',
			),
		).toBeNull();
		expect(
			secondaryToolbar?.querySelector(
				'tp-icon-button[data-command="format-list-bulleted"]',
			),
		).toBeTruthy();
		expect(
			secondaryToolbar
				?.querySelector('tp-icon-button[data-command="format-list-bulleted"]')
				?.getAttribute("section"),
		).toBe("center");
		expect(
			secondaryToolbar?.querySelector(
				'tp-icon-button[data-command="format-list-numbered"]',
			),
		).toBeTruthy();
		expect(
			secondaryToolbar?.querySelector(
				'tp-icon-button[data-command="format-list-text"]',
			),
		).toBeTruthy();
		expect(
			secondaryToolbar?.querySelector(
				'tp-icon-button[data-command="insert-image"]',
			),
		).toBeTruthy();
		expect(
			secondaryToolbar?.querySelector(
				'tp-icon-button[data-command="insert-video"]',
			),
		).toBeTruthy();
		expect(
			secondaryToolbar?.querySelector(
				'tp-icon-button[data-command="insert-audio"]',
			),
		).toBeTruthy();
		expect(
			secondaryToolbar?.querySelector(
				'tp-icon-button[data-command="format-bold"]',
			),
		).toBeTruthy();
		expect(
			secondaryToolbar
				?.querySelector('tp-icon-button[data-command="format-bold"]')
				?.getAttribute("section"),
		).toBe("end");

		moreButton?.click();

		expect(secondaryToolbar?.hidden).toBe(true);
		expect(moreButton?.getAttribute("aria-pressed")).toBe("false");
	});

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

	it("insère image, video et audio depuis le menu media", async () => {
		document.body.innerHTML = "<tp-prose-editor></tp-prose-editor>";
		await flush();

		const editor = getEditor();
		const imageInput = editor.querySelector<HTMLInputElement>(
			"[data-tp-prose-editor-image-file]",
		);
		const videoInput = editor.querySelector<HTMLInputElement>(
			"[data-tp-prose-editor-video-file]",
		);
		const audioInput = editor.querySelector<HTMLInputElement>(
			"[data-tp-prose-editor-audio-file]",
		);

		if (imageInput === null || videoInput === null || audioInput === null) {
			throw new Error("Media input not found");
		}

		selectMenuCommand(editor, "insert-image");
		Object.defineProperty(imageInput, "files", {
			configurable: true,
			value: [new File(["image"], "image.png", { type: "image/png" })],
		});
		imageInput.dispatchEvent(new Event("change"));
		await submitMediaAttributeDialog(editor, {
			alt: "Image alt",
			height: "240",
			width: "320",
		});
		await waitFor(() => editor.getHTML().includes("data:image/png"));

		expect(editor.getHTML()).toBe(
			'<figure><img src="data:image/png;base64,aW1hZ2U=" alt="Image alt" title="image.png" width="320" height="240"><figcaption>Image alt</figcaption></figure>',
		);

		editor.setHTML("");
		selectMenuCommand(editor, "insert-video");
		Object.defineProperty(videoInput, "files", {
			configurable: true,
			value: [new File(["video"], "video.mp4", { type: "video/mp4" })],
		});
		videoInput.dispatchEvent(new Event("change"));
		await submitMediaAttributeDialog(editor, {
			autoplay: true,
			caption: "Video caption",
			height: "360",
			poster: "/media/poster.jpg",
			title: "Video title",
			width: "640",
		});
		await waitFor(() => editor.getHTML().includes("data:video/mp4"));

		expect(editor.getHTML()).toBe(
			'<figure><video src="data:video/mp4;base64,dmlkZW8=" autoplay="" controls="" poster="/media/poster.jpg" title="Video title" width="640" height="360"></video><figcaption>Video caption</figcaption></figure>',
		);

		editor.setHTML("");
		selectMenuCommand(editor, "insert-audio");
		Object.defineProperty(audioInput, "files", {
			configurable: true,
			value: [new File(["audio"], "audio.mp3", { type: "audio/mpeg" })],
		});
		audioInput.dispatchEvent(new Event("change"));
		await submitMediaAttributeDialog(editor, {
			caption: "Audio caption",
			title: "Audio title",
		});
		await waitFor(() => editor.getHTML().includes("data:audio/mpeg"));

		expect(editor.getHTML()).toBe(
			'<figure><audio src="data:audio/mpeg;base64,YXVkaW8=" controls="" title="Audio title"></audio><figcaption>Audio caption</figcaption></figure>',
		);
	});

	it("affiche un bouton play pour un audio sans contrôles sans remplacer le média précédent", async () => {
		document.body.innerHTML = "<tp-prose-editor></tp-prose-editor>";
		await flush();

		const editor = getEditor();
		const imageInput = editor.querySelector<HTMLInputElement>(
			"[data-tp-prose-editor-image-file]",
		);
		const audioInput = editor.querySelector<HTMLInputElement>(
			"[data-tp-prose-editor-audio-file]",
		);

		if (imageInput === null || audioInput === null) {
			throw new Error("Media input not found");
		}

		selectMenuCommand(editor, "insert-image");
		Object.defineProperty(imageInput, "files", {
			configurable: true,
			value: [new File(["image"], "image.png", { type: "image/png" })],
		});
		imageInput.dispatchEvent(new Event("change"));
		await submitMediaAttributeDialog(editor, { alt: "Image alt" });
		await waitFor(() => editor.getHTML().includes("data:image/png"));

		selectMenuCommand(editor, "insert-audio");
		Object.defineProperty(audioInput, "files", {
			configurable: true,
			value: [new File(["audio"], "audio.mp3", { type: "audio/mpeg" })],
		});
		audioInput.dispatchEvent(new Event("change"));
		await submitMediaAttributeDialog(editor, {
			controls: false,
			title: "Audio title",
		});
		await waitFor(() => editor.getHTML().includes("data:audio/mpeg"));

		expect(editor.getHTML()).toContain("data:image/png");
		expect(editor.getHTML()).toContain(
			'<audio src="data:audio/mpeg;base64,YXVkaW8=" title="Audio title"></audio>',
		);
		expect(
			editor.querySelector(
				'[data-tp-prose-editor-audio-button] tp-icon-button[name="volume-high"]',
			),
		).not.toBeNull();
	});

	it("conserve un point de curseur après une liste suivie d’un composant tp-*", async () => {
		document.body.innerHTML = [
			"<tp-prose-editor>",
			"<p>un petit paragraphe</p>",
			"<ul><li>item 1</li><li>item 2</li></ul>",
			"<tp-markdown>",
			"---",
			"extensions:",
			"- math",
			"---",
			":latexmath:`\\sin(\\sqrt{1 + x^2})`",
			":tp-icon:{name=home}",
			"</tp-markdown>",
			"</tp-prose-editor>",
		].join("");
		await flush();

		const editor = getEditor();
		const view = (editor as unknown as { editorView: EditorView }).editorView;
		const endPosition = view.state.doc.content.size - 1;

		view.dispatch(
			view.state.tr.setSelection(
				TextSelection.create(view.state.doc, endPosition),
			),
		);

		expect(view.state.selection.$from.parent.type.name).toBe("paragraph");
		expect(view.state.doc.lastChild?.type.name).toBe("paragraph");
		expect(editor.getHTML()).toContain("<tp-markdown>");
		expect(editor.getHTML()).not.toMatch(/<p><\/p>$/);
	});

	it("expose getHTML(), setHTML() et value", async () => {
		document.body.innerHTML = "<tp-prose-editor></tp-prose-editor>";
		await flush();

		const editor = getEditor();
		editor.setHTML("<h2>Title</h2><p>Text</p>");

		expect(editor.getHTML()).toBe("<h2>Title</h2><p>Text</p>");
		expect(editor.value).toBe("<h2>Title</h2><p>Text</p>");
		expect(editor.getAttribute("value")).toBe("<h2>Title</h2><p>Text</p>");
	});

	it("met à jour le document quand l’attribut value change", async () => {
		document.body.innerHTML = "<tp-prose-editor></tp-prose-editor>";
		await flush();

		const editor = getEditor();
		editor.setAttribute("value", "<blockquote><p>Quote</p></blockquote>");

		expect(editor.getHTML()).toBe("<blockquote><p>Quote</p></blockquote>");
	});

	it("charge un document HTML depuis src à l’initialisation", async () => {
		vi.stubGlobal(
			"fetch",
			vi.fn(async () => new Response("<h1>Loaded</h1><p>HTML</p>")),
		);

		document.body.innerHTML =
			'<tp-prose-editor src="/doc/example.html"></tp-prose-editor>';
		await waitFor(() => getEditor().getHTML().includes("<h1>Loaded</h1>"));

		expect(fetch).toHaveBeenCalledWith(
			"http://localhost:3000/doc/example.html",
			{ cache: "no-store" },
		);
		expect(getEditor().getHTML()).toBe("<h1>Loaded</h1><p>HTML</p>");
	});

	it("charge et convertit un document Markdown depuis src à l’initialisation", async () => {
		vi.stubGlobal(
			"fetch",
			vi.fn(async () => new Response("# Loaded Markdown")),
		);

		document.body.innerHTML =
			'<tp-prose-editor src="/doc/example.md"></tp-prose-editor>';
		await waitFor(() => getEditor().getHTML().includes("Loaded Markdown"));

		expect(getEditor().getHTML()).toContain(
			'<h1 id="loaded-markdown" tabindex="-1">Loaded Markdown</h1>',
		);
	});

	it("keeps relative includes and the existing preview when switching Markdown views", async () => {
		const initial = "# Introduction\n\n::include{./examples/one.md}";
		vi.stubGlobal(
			"fetch",
			vi.fn(
				async (url: string) =>
					new Response(
						String(url).endsWith("/doc/example.md")
							? initial
							: String(url).endsWith("/doc/examples/one.md")
								? "First example"
								: "Wrong directory",
					),
			),
		);
		document.body.innerHTML =
			'<tp-prose-editor src="/doc/example.md"></tp-prose-editor>';
		const editor = getEditor();
		await waitFor(() => editor.getHTML().includes("First example"));
		const preview = required(
			editor.querySelector<HTMLElement>(
				"[data-tp-prose-editor-markdown-preview]",
			),
		);
		expect(preview.dataset.tpSource).toBe(
			"http://localhost:3000/doc/example.md",
		);
		const heading = required(preview.querySelector("h1"));
		heading.dataset.active = "true";
		required(
			editor.querySelector<HTMLElement>('[data-markdown-view="both"]'),
		).click();
		expect(preview.querySelector("h1")).toBe(heading);
		const source = required(
			editor.querySelector<HTMLElement & { setValue(value: string): void }>(
				"[data-tp-prose-editor-markdown-source]",
			),
		);
		source.setValue(initial.replace("Introduction", "Edited"));
		source.dispatchEvent(
			new CustomEvent("tp-code-editor-input", { bubbles: true }),
		);
		await waitFor(() => preview.querySelector("h1")?.textContent === "Edited");
		expect(preview.textContent).toContain("First example");
	});

	it("préserve les extensions Markdown depuis src dans le rendu ProseMirror", async () => {
		vi.stubGlobal("MathJax", {
			startup: {
				promise: Promise.resolve(),
			},
			tex2svgPromise: vi.fn(async () => {
				const element = document.createElement("mjx-container");
				element.dataset.testMathjax = "latex";
				return element;
			}),
		});
		vi.stubGlobal(
			"fetch",
			vi.fn(
				async () =>
					new Response(
						[
							"---",
							"extensions:",
							"- math",
							"- yakazu",
							"---",
							"",
							"# Extensions",
							"",
							":latexmath:`E = mc^2`",
							"",
							"``` yakazu",
							"- 25431#9#4!",
							"- 1#1524673",
							"- #13!2#12#2",
							"- 2#563274!1",
							"- 12674385!#",
							"- 34!21!5#1!2#",
							"- #1#412563",
							"- 2!31#2!#312",
							"- 1#21#2431",
							"```",
						].join("\n"),
					),
			),
		);

		document.body.innerHTML =
			'<tp-prose-editor src="/doc/extensions.md"></tp-prose-editor>';
		await waitFor(() =>
			getEditor().getHTML().includes('data-test-mathjax="latex"'),
		);

		const editor = getEditor();

		expect(
			editor.querySelector(
				'[data-tp-prose-editor-markdown-preview] mjx-container[data-test-mathjax="latex"]',
			),
		).not.toBeNull();
		expect(
			editor.querySelector(
				"[data-tp-prose-editor-markdown-preview] .tp-yakazu",
			),
		).not.toBeNull();
		await waitFor(
			() =>
				editor.querySelector<HTMLInputElement>(
					"[data-tp-prose-editor-markdown-preview] .tp-yakazu-cell.initial input",
				)?.value === "4",
		);
		expect(
			editor.querySelector<HTMLInputElement>(
				"[data-tp-prose-editor-markdown-preview] .tp-yakazu-cell.initial input",
			)?.value,
		).toBe("4");
		expect(editor.getHTML()).toContain('data-test-mathjax="latex"');
		expect(editor.getHTML()).toContain("tp-yakazu");
		expect(editor.getHTML()).toContain('value="4"');
	});

	it("charge une extension inconnue depuis src dans pre-code", async () => {
		vi.stubGlobal(
			"fetch",
			vi.fn(async () => new Response("<raw>& text")),
		);

		document.body.innerHTML =
			'<tp-prose-editor src="/doc/example.txt"></tp-prose-editor>';
		await waitFor(() => getEditor().getHTML().includes("&lt;raw&gt;"));

		expect(getEditor().getHTML()).toBe(
			"<pre><code>&lt;raw&gt;&amp; text</code></pre>",
		);
	});

	it.each([
		["markdown.md", "/docs/components/prose-editor/markdown.md"],
		["./markdown.md", "/docs/components/prose-editor/markdown.md"],
		[
			"../prose-editor/markdown.md",
			"/docs/components/prose-editor/markdown.md",
		],
		[
			"../../components/prose-editor/markdown.md",
			"/docs/components/prose-editor/markdown.md",
		],
		[
			"/docs/components/prose-editor/markdown.md",
			"/docs/components/prose-editor/markdown.md",
		],
	])(
		'résout src="%s" depuis le document Markdown courant',
		async (src, expectedPath) => {
			const fetch = vi.fn(async () => new Response("# Loaded"));
			vi.stubGlobal("fetch", fetch);

			document.body.innerHTML = `
      <div data-tp-markdown-source="/docs/components/prose-editor/index.md">
        <tp-prose-editor src="${src}"></tp-prose-editor>
      </div>
    `;
			await waitFor(() => getEditor().getHTML().includes("Loaded"));

			const firstCall = fetch.mock.calls[0] as [RequestInfo | URL] | undefined;
			const requestedPath = new URL(
				String(firstCall?.[0]),
				window.location.href,
			).pathname;
			expect(requestedPath).toBe(expectedPath);
		},
	);

	it("désactive l’édition quand readonly est présent", async () => {
		document.body.innerHTML =
			"<tp-prose-editor readonly><p>Read only</p></tp-prose-editor>";
		await flush();

		const proseMirror = getEditor().querySelector(".ProseMirror");

		expect(proseMirror?.getAttribute("contenteditable")).toBe("false");
	});

	it("peut insérer une table", async () => {
		document.body.innerHTML = "<tp-prose-editor></tp-prose-editor>";
		await flush();

		const editor = getEditor();

		expect(editor.insertTable(2, 2)).toBe(true);
		expect(editor.getHTML()).toContain("<table>");
		expect(editor.getHTML()).toContain("<tbody>");
		expect(editor.getHTML().match(/<td/g)).toHaveLength(4);
	});

	it("branche le bouton table sur insertTable()", async () => {
		document.body.innerHTML = "<tp-prose-editor></tp-prose-editor>";
		await flush();

		const editor = getEditor();
		const tableButton = editor.querySelector<HTMLElement>(
			'tp-icon-button[name="table"]',
		);
		const tableDropdown = editor.querySelector<HTMLElement>(
			"[data-tp-prose-editor-table-dropdown]",
		);

		expect(tableDropdown?.hasAttribute("open")).toBe(false);

		tableButton?.click();

		expect(tableDropdown?.hasAttribute("open")).toBe(true);

		editor.querySelector<HTMLElement>("li[data-table-picker]")?.click();

		const cell = editor.querySelector<HTMLElement>(
			'[data-table-grid-cell][data-table-rows="2"][data-table-columns="4"]',
		);
		expect(cell).not.toBeNull();
		cell?.dispatchEvent(new PointerEvent("pointerover", { bubbles: true }));
		cell?.click();

		expect(editor.getHTML()).toContain("<table>");
		expect(editor.getHTML().match(/<td/g)).toHaveLength(8);
	});

	it("ajoute une légende à la table depuis le menu table", async () => {
		const prompt = vi.spyOn(window, "prompt").mockReturnValue("Table caption");
		document.body.innerHTML = "<tp-prose-editor></tp-prose-editor>";
		await flush();

		const editor = getEditor();
		expect(editor.insertTable(2, 2)).toBe(true);

		selectTableAction(editor, "add-caption");

		expect(prompt).toHaveBeenCalledWith("Table caption", "");
		expect(editor.getHTML()).toContain("<caption>Table caption</caption>");
		expect(
			editor.querySelector(".ProseMirror table caption")?.textContent,
		).toBe("Table caption");
	});
});
