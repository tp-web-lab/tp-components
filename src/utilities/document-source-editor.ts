/**
 * @module utilities/document-source-editor
 * @summary Editable source drawer for single-page and multi-page documents.
 */

import type { TpCodeEditor } from "../components/code-editor/code-editor.js";
import type { TpDrawer } from "../components/drawer/drawer.js";
import type { TpHtmlViewer } from "../components/html-viewer/html-viewer.js";
import type { TpMarkupConverter } from "../components/markup-converter/markup-converter.js";
import { resolveComponentSourceUrl } from "./source-url.js";

/** Load the five markup viewers only when a reader opens the source. */
export async function createSourceConverter(
	source: string,
	language: string,
	base: string,
) {
	await import("../components/markup-converter/markup-converter.js");
	const converter = document.createElement("tp-markup-converter");
	converter.dataset.documentSource = base;
	converter.setAttribute("show-code", "");
	converter.setSource(source, language);
	return converter;
}

interface PageSource {
	original: string;
	draft: string;
	applied?: string;
}

interface SourceHost extends HTMLElement {
	playSource?(): Promise<void>;
	resetSource?(): Promise<void>;
}

/** Keeps drafts and explicitly applied previews separate for each document. */
export class DocumentSourceDrawer {
	private drawer: TpDrawer | null = null;
	private pages = new Map<string, PageSource>();
	private active?: {
		key: string;
		page: PageSource;
		editor: TpCodeEditor | TpMarkupConverter;
		language: string;
	};

	hide(): void {
		this.drawer?.hide();
	}

	dispose(): void {
		this.hide();
		this.drawer?.remove();
		this.drawer = null;
		this.active = undefined;
	}

	/** Snapshot all edited sources, including pending changes not yet rendered. */
	drafts(): Map<string, string> {
		const drafts = new Map<string, string>();
		for (const [key, page] of this.pages) {
			const value =
				key === this.active?.key ? this.readDraft(this.active) : page.draft;
			if (value !== page.original) drafts.set(key, value);
		}
		return drafts;
	}

	preview(key: string): string | undefined {
		return this.pages.get(key)?.applied;
	}

	private readDraft(
		active: NonNullable<DocumentSourceDrawer["active"]>,
	): string {
		const { editor, language, page } = active;
		if ("getValue" in editor) return editor.getValue();
		return (
			editor
				.querySelector<TpHtmlViewer>(
					`[data-converter-format="${language}"] [data-converter-viewer]`,
				)
				?.getValue() ?? page.draft
		);
	}

	apply(key: string, reset: boolean): boolean {
		if (!this.active || this.active.key !== key) return false;
		const { editor, page } = this.active;
		if (reset) {
			if ("reset" in editor) editor.reset();
			else editor.setSource(page.original, this.active.language);
			page.draft = page.original;
			delete page.applied;
		} else {
			page.draft = this.readDraft(this.active);
			page.applied = page.draft;
		}
		return true;
	}

	async toggle(
		host: SourceHost,
		key: string,
		language: string | null | undefined,
		load: () => string | Promise<string>,
	): Promise<void> {
		if (this.drawer?.hasAttribute("open")) {
			this.hide();
			return;
		}
		if (!this.drawer) {
			this.drawer = document.createElement("tp-drawer") as TpDrawer;
			this.drawer.setAttribute("label", "Source code");
			this.drawer.setAttribute("placement", "end");
			this.drawer.setAttribute("width", "min(60rem, 100vw)");
			this.drawer.dataset.role = "source-drawer";
			host.append(this.drawer);
		}
		const drawer = this.drawer;
		if (this.active?.key === key) {
			drawer.show();
			return;
		}
		if (this.active) this.active.page.draft = this.readDraft(this.active);
		this.active = undefined;
		const pre = document.createElement("pre");
		const code = document.createElement("code");
		pre.append(code);
		code.textContent = "Loading…";
		drawer.setContent(pre);
		const actions = drawer.querySelector('[data-tp-drawer-actions="end"]');
		for (const button of actions?.querySelectorAll("[data-source-action]") ??
			[])
			button.remove();
		drawer.show();
		const isCurrent = () =>
			drawer === this.drawer &&
			drawer.hasAttribute("open") &&
			drawer.contains(pre);
		try {
			let page = this.pages.get(key);
			if (!page) {
				const result = load();
				const original = typeof result === "string" ? result : await result;
				if (!isCurrent()) return;
				page = { original, draft: original };
				this.pages.set(key, page);
			}
			code.textContent = page.draft;
			if (!language) return;
			let editor: TpCodeEditor | TpMarkupConverter;
			try {
				const base = key
					? resolveComponentSourceUrl(host, key).href
					: host.baseURI;
				const converter = await createSourceConverter(
					page.draft,
					language,
					base,
				);
				if (!isCurrent()) return;
				drawer.setContent(converter);

				editor = converter;
			} catch {
				// Keep the original editable if this source cannot be converted.
				await import("../components/code-editor/code-editor.js");
				if (!isCurrent()) return;
				editor = document.createElement("tp-code-editor");
				editor.setAttribute("toolbar", "");
				editor.setAttribute("language", language);
				const filename = key.split(/[?#]/, 1)[0]?.split("/").pop();
				if (filename) editor.setAttribute("filename", filename);
				editor.setAttribute("value", page.draft);
				editor.setInitialValue(page.original);
				drawer.setContent(editor);
			}
			const active = { key, page, editor, language };
			this.active = active;
			editor.addEventListener(
				"tp-code-editor-input",
				() => {
					page.draft = this.readDraft(active);
				},
				true,
			);
			if (!host.playSource || !host.resetSource) return;
			const errorBox = document.createElement("div");
			errorBox.setAttribute("role", "alert");
			errorBox.hidden = true;
			editor.after(errorBox);
			const buttons = document.createDocumentFragment();
			for (const [action, icon, label] of [
				["reset", "refresh", "Reset"],
				["play", "play", "Play"],
			] as const) {
				const button = document.createElement("tp-icon-button");
				button.dataset.sourceAction = action;
				button.setAttribute("name", icon);
				button.setAttribute("label", label);
				button.setAttribute("title", label);
				button.addEventListener("click", async () => {
					errorBox.hidden = true;
					try {
						if (action === "play") await host.playSource?.();
						else await host.resetSource?.();
					} catch (error) {
						errorBox.textContent =
							error instanceof Error ? error.message : String(error);
						errorBox.hidden = false;
					}
				});
				buttons.append(button);
			}
			actions?.prepend(buttons);
		} catch (error) {
			if (!isCurrent()) return;
			pre.setAttribute("role", "alert");
			code.textContent = error instanceof Error ? error.message : String(error);
		}
	}
}
