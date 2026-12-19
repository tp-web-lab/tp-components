import { TextSelection } from "prosemirror-state";
import type { EditorView } from "prosemirror-view";
import { describe, expect, it, vi } from "vitest";
import {
	flush,
	getEditor,
	selectMenuCommand,
	setupProseEditorTests,
	waitFor,
} from "../../test-helpers/prose-editor.js";
import { required } from "../../test-helpers/required.js";

import "./prose-editor.js";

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
