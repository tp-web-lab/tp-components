import { describe, expect, it, vi } from "vitest";
import {
	flush,
	getEditor,
	setupProseEditorTests,
	waitFor,
} from "../../test-helpers/prose-editor.js";
import { required } from "../../test-helpers/required.js";

import "./prose-editor.js";

describe("<tp-prose-editor>", () => {
	setupProseEditorTests();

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
	it("offers five formats, three HTML export modes and a LaTeX block", async () => {
		document.body.innerHTML =
			"<tp-prose-editor><p>Example</p></tp-prose-editor>";
		await flush();
		const editor = getEditor();
		expect(
			editor.querySelectorAll(
				"[data-tp-prose-editor-file-menu] [data-file-action]",
			),
		).toHaveLength(12);
		for (const action of [
			"load-html",
			"import-asciidoc",
			"import-latex",
			"import-markdown",
			"import-restructuredtext",
			"save-html-as",
			"save-html-cdn",
			"save-html-standalone",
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
});
