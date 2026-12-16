/**
 * @module utilities/document-source-editor
 * @summary Editable source drawer for single-page and multi-page documents.
 */

import type { TpCodeEditor } from "../components/code-editor/code-editor.js";
import type { TpDrawer } from "../components/drawer/drawer.js";

interface PageSource {
	original: string;
	draft: string;
	applied?: string;
}

interface SourceHost extends HTMLElement {
	playSource(): Promise<void>;
	resetSource(): Promise<void>;
}

/** Keeps drafts and explicitly applied previews separate for each document. */
export class DocumentSourceDrawer {
	private drawer: TpDrawer | null = null;
	private pages = new Map<string, PageSource>();
	private active?: { key: string; page: PageSource; editor: TpCodeEditor };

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
				key === this.active?.key ? this.active.editor.getValue() : page.draft;
			if (value !== page.original) drafts.set(key, value);
		}
		return drafts;
	}

	preview(key: string): string | undefined {
		return this.pages.get(key)?.applied;
	}

	apply(key: string, reset: boolean): boolean {
		if (!this.active || this.active.key !== key) return false;
		const { editor, page } = this.active;
		if (reset) {
			editor.reset();
			page.draft = page.original;
			delete page.applied;
		} else {
			page.draft = editor.getValue();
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
			try {
				await import("../components/code-editor/code-editor.js");
			} catch {
				return;
			}
			if (!isCurrent()) return;
			const editor = document.createElement("tp-code-editor") as TpCodeEditor;
			editor.setAttribute("toolbar", "");
			editor.setAttribute("language", language);
			const filename = key.split(/[?#]/, 1)[0]?.split("/").pop();
			if (filename) editor.setAttribute("filename", filename);
			editor.setAttribute("value", page.draft);
			editor.setInitialValue(page.original);
			editor.addEventListener("tp-code-editor-input", () => {
				page.draft = editor.getValue();
			});
			this.active = { key, page, editor };
			const errorBox = document.createElement("div");
			errorBox.setAttribute("role", "alert");
			errorBox.hidden = true;
			drawer.setContent([editor, errorBox]);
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
						if (action === "play") await host.playSource();
						else await host.resetSource();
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
