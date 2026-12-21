/**
 * @module components/component-doc
 * @summary Standalone documentation for a TP component.
 */

// tp-docgen:dependencies:start
/**
 * @tp-dependency tp-base
 * @summary Shared base class for tp-* components.
 */
/**
 * @tp-dependency tp-divider
 * @summary Visual separator for menus, dropdowns, toolbars, and layouts.
 */
/**
 * @tp-dependency tp-icon
 * @summary SVG icon component with inline, URL, and registry sources.
 */
/**
 * @tp-dependency tp-markdown
 * @summary Markdown rendering component.
 */
/**
 * @tp-dependency tp-tabs
 * @summary Accessible tabs component with keyboard and reorder support.
 */
/**
 * @credit tp-utilities https://www.npmjs.com/package/@tp/tp-utilities
 * @summary Shared parsers, games and rendering utilities.
 */
// tp-docgen:dependencies:end

import {
	type TpComponentManifest as Api,
	type TpComponentDocItem as ApiItem,
	componentAttributes,
	getComponentDoc,
} from "../../utilities/component-doc.js";
import {
	isDocumentedButton,
	mouseInstructions,
} from "../../utilities/game-help.js";
import { createHelpButtonTable } from "../../utilities/help-buttons.js";
import { resolveComponentSourceUrl } from "../../utilities/source-url.js";
import { type TpComponentStyle, TpRenderable } from "../base/base.js";
import "../icon/icon.js";
import "../tabs/tabs.js";
import { formatHelpKeyboard } from "../../utilities/help-keyboard.js";
import { renderMarkdownInto } from "../markdown/markdown.js";
import style from "./component-doc.css?inline";

const escapeHtml = (value: string) =>
	value
		.replaceAll("&", "&amp;")
		.replaceAll("<", "&lt;")
		.replaceAll('"', "&quot;");
function description(item: ApiItem): string {
	const text = item.description?.trim() ?? "";
	const name = item.name.replace(/\(.*$/, "");
	const words = name
		.replace(/^--tp-[a-z]+-/, "")
		.replace(/^tp-/, "")
		.replace(/([a-z])([A-Z])/g, "$1 $2")
		.replaceAll("-", " ")
		.toLowerCase();
	if (
		!text ||
		/^(?:API documentation summary|Event|Method|Property)\.?$/i.test(text) ||
		/^Attribute [`'"].+[`'"]\.$/i.test(text) ||
		text.toLowerCase() === `controls the ${words}.` ||
		(text.startsWith("Controls the ") &&
			name.endsWith(`-${text.slice(13, -1).replaceAll(" ", "-")}`)) ||
		text.toLowerCase() === `${words}.` ||
		text.toLowerCase() === `emitted when ${words} occurs.`
	)
		return "—";
	return text;
}
function table(
	title: string,
	items: ApiItem[],
	columns: (keyof ApiItem)[],
): string {
	const body = !items.length
		? `<p>No ${title.toLowerCase()} declared by this component.</p>`
		: `<div class="tp-component-viewer-table" data-api-table="${title.toLowerCase()}"><table><thead><tr>${columns.map((key) => `<th scope="col">${key[0]?.toUpperCase()}${key.slice(1)}</th>`).join("")}</tr></thead><tbody>${items.map((item) => `<tr>${columns.map((key) => `<td data-api-column="${key}">${escapeHtml(key === "description" ? description(item) : String(item[key] ?? ""))}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
	return `<dt>${title}</dt><dd>${body}</dd>`;
}
function commandsTable(api: Api): string {
	const commands = api.userHelp?.commands;
	const content = commands?.length
		? `<p>Mod = ⌘ on macOS, Ctrl elsewhere. — = no assigned shortcut.</p><div class="tp-component-viewer-table"><table><thead><tr><th scope="col">Button / command</th><th scope="col">Action</th><th scope="col">Shortcut</th></tr></thead><tbody>${commands.map((command) => `<tr><td>${escapeHtml(command.button)}</td><td>${escapeHtml(command.description)}</td><td>${escapeHtml(command.shortcut)}</td></tr>`).join("")}</tbody></table></div>`
		: `<p>${commands ? "No component-specific commands." : "No component-specific commands documented."}</p>`;
	return `<dt>User interactions</dt><dd><div data-component-interactions><tp-tabs data-component-interaction-tabs><dl><dt>Buttons</dt><dd><div data-component-buttons>${content}</div></dd><dt>Mouse</dt><dd><div data-component-mouse></div></dd><dt>Keyboard</dt><dd><div data-component-keyboard></div></dd></dl></tp-tabs></div></dd>`;
}

/**
 * The custom `<tp-component-doc>` element displays the reference for a component or one selected section.
 *
 * @tagname tp-component-doc
 * @accessibility Groups reference tables in keyboard-navigable tabs and announces manifest errors as alerts.
 * @summary Displays the reference for a component or one selected section.
 * @attr {string} tag = "" - Documented component.
 * @attr {string} api-src = "" - Override the component manifest URL.
 * @attr {string} initial-tab = "interactions" - Initially selected tab in the full reference (interactions, attributes, initial-content, methods, events or cssproperties).
 * @attr {string} section = "" - Optional description, examples, interactions, attributes, initial-content, methods, events or cssproperties section.
 * @example
 * <tp-component-doc tag="tp-button"></tp-component-doc>
 */
export class TpComponentDoc extends TpRenderable {
	protected static override readonly componentStyle: TpComponentStyle = {
		id: "tp-component-doc-styles",
		cssText: style,
	};

	private api: Api | null = null;
	private revision = 0;
	private get componentTag() {
		return this.api?.tagname ?? "";
	}
	public static override get observedAttributes() {
		return [
			...TpRenderable.observedAttributes,
			"tag",
			"api-src",
			"section",
			"initial-tab",
		];
	}
	public get tag(): string {
		return this.getAttribute("tag") ?? "";
	}
	public set tag(value: string) {
		this.setAttribute("tag", value);
	}
	public get apiSrc(): string {
		return this.getAttribute("api-src") ?? "";
	}
	public set apiSrc(value: string) {
		this.setAttribute("api-src", value);
	}

	get section() {
		return this.getAttribute("section") ?? "";
	}
	set section(value: string) {
		this.setAttribute("section", value);
	}
	protected override connectedCallback() {
		super.connectedCallback();
		void this.load();
	}
	protected override attributeChangedCallback(name: string) {
		if (!this.isConnected) return;
		if ((name === "section" || name === "initial-tab") && this.api)
			this.render();
		else if (name === "tag" || name === "api-src") void this.load();
	}
	protected disconnectedCallback() {
		this.revision++;
	}
	private async load() {
		const revision = ++this.revision;
		this.api = null;
		this.textContent = "Loading component documentation…";
		try {
			const api = await getComponentDoc(
				this.tag,
				this.apiSrc ? resolveComponentSourceUrl(this, this.apiSrc) : undefined,
			);
			if (revision !== this.revision) return;
			this.api = api;
			this.render();
		} catch (error) {
			if (revision !== this.revision) return;
			const alert = document.createElement("p");
			alert.setAttribute("role", "alert");
			alert.textContent =
				error instanceof Error ? error.message : String(error);
			this.replaceChildren(alert);
		}
	}
	protected override render(): void {
		const api = this.api;
		if (!api) return;
		const sections: Record<string, () => string> = {
			interactions: () => commandsTable(api),
			attributes: () =>
				table("Attributes", componentAttributes(api), [
					"name",
					"type",
					"default",
					"description",
				]),
			...(api.initialContent
				? {
						"initial-content": () =>
							"<dt>Initial content</dt><dd><div data-component-initial-content></div></dd>",
					}
				: {}),
			methods: () =>
				table("Methods", api.methods ?? [], ["name", "description"]),
			events: () =>
				table(
					"Events",
					(api.events ?? []).filter(
						(item) => item.emitted === true && !item.inherited,
					),
					["name", "detail", "description"],
				),
			cssproperties: () =>
				table("CSS Properties", api.cssproperties ?? [], [
					"name",
					"default",
					"description",
				]),
		};
		const key = this.section.toLowerCase();
		const initialTab =
			this.getAttribute("initial-tab")?.toLowerCase() ?? "interactions";
		const index = Math.max(0, Object.keys(sections).indexOf(initialTab));
		const summary = api.description
			? `<p>${escapeHtml(api.description)}</p>`
			: "";
		const examples = (api.examples ?? [])
			.map((example) => `<pre><code>${escapeHtml(example.code)}</code></pre>`)
			.join("");
		const selected = Object.hasOwn(sections, key) ? sections[key] : undefined;
		const body =
			key === "description"
				? summary
				: key === "examples"
					? examples
					: key
						? selected
							? `<dl>${selected()}</dl>`
							: "<p role='alert'>Unknown documentation section.</p>"
						: `${summary}<tp-tabs selected="${index}"><dl>${Object.values(
								sections,
							)
								.map((section) => section())
								.join(
									"",
								)}</dl></tp-tabs>${examples ? `<details><summary>Examples</summary>${examples}</details>` : ""}`;
		this.innerHTML = `<section class="tp-component-viewer-docs" aria-label="Component API">${body}</section>`;
		const initial = this.querySelector<HTMLElement>(
			"[data-component-initial-content]",
		);
		if (initial && api.initialContent) {
			void renderMarkdownInto(
				api.initialContent,
				initial,
				`/docs/components/${this.componentTag.slice(3)}/index.md`,
			).catch((error: unknown) => {
				initial.setAttribute("role", "alert");
				initial.textContent =
					error instanceof Error ? error.message : String(error);
			});
		}
		const interactions = this.querySelector<HTMLElement>(
			"[data-component-interactions]",
		);
		if (interactions && api.userHelp?.interactions) {
			const rendered = document.createElement("div");
			void renderMarkdownInto(
				formatHelpKeyboard(
					mouseInstructions(this.componentTag, api.userHelp.interactions),
				),
				rendered,
			).then(() => {
				if (!interactions.isConnected) return;
				let destination = interactions.querySelector("[data-component-mouse]");
				for (const node of Array.from(rendered.childNodes)) {
					if (node instanceof HTMLElement && /^H[1-6]$/.test(node.tagName)) {
						const title = node.textContent?.trim().toLowerCase();
						if (title === "user interactions") continue;
						if (
							title === "mouse interactions" ||
							title === "keyboard interactions"
						) {
							destination = interactions.querySelector(
								title === "mouse interactions"
									? "[data-component-mouse]"
									: "[data-component-keyboard]",
							);
							continue;
						}
					}
					destination?.append(node);
				}
				for (const panel of interactions.querySelectorAll<HTMLElement>(
					"[data-component-mouse], [data-component-keyboard]",
				))
					panel.classList.add("tp-markdown-output");
			});
		}
		this.syncButtonInteractions();
	}
	private syncButtonInteractions(): void {
		const container = this.querySelector("[data-component-buttons]");
		if (!container) return;
		const documented = document.createElement("section");
		// The Doc panel describes the public controls, never the current demo state.
		const instructions = this.api?.userHelp?.interactions ?? "";
		if (!instructions.trim() && !/-multi-pages$/.test(this.componentTag))
			return;
		if (!/-multi-pages$/.test(this.componentTag)) {
			const mouse =
				instructions
					.split(/#{2,4} Mouse interactions/)[1]
					?.split(/#{2,4} Keyboard interactions/)[0] ?? "";
			for (const line of mouse.split("\n")) {
				if (!line.startsWith("|")) continue;
				const cells = line
					.split("|")
					.slice(1, -1)
					.map((cell) => cell.trim());
				if (
					cells.length < 2 ||
					/^(?:-+|Control or gesture|Control|Action)$/.test(cells[0] ?? "")
				)
					continue;
				if (!isDocumentedButton(this.componentTag, cells[0] ?? "")) continue;
				const entry = document.createElement("span");
				entry.dataset.helpLabel = (cells[0] ?? "")
					.replace(/:tp-icon:\{[^}]*\}|<[^>]*>|[*`]/g, "")
					.trim();
				entry.dataset.helpDescription = (cells[1] ?? "").replace(
					/<[^>]*>|[*`]/g,
					"",
				);
				const icons = Array.from(
					(cells[0] ?? "").matchAll(/:tp-icon:\{([^}]*)\}/g),
				);
				const names = icons
					.map((icon) => /name="([^"]+)"/.exec(icon[1] ?? "")?.[1])
					.filter(Boolean);
				if (names.length) entry.dataset.helpIcons = names.join(" ");
				entry.dataset.helpIconLibraries = icons
					.map((icon) => /library="([^"]+)"/.exec(icon[1] ?? "")?.[1] ?? "")
					.join(",");
				documented.append(entry);
			}
		}
		const legend = createHelpButtonTable(
			/-multi-pages$/.test(this.componentTag)
				? document.createElement(this.componentTag)
				: documented,
			instructions,
		);
		if (legend) {
			for (const label of legend.querySelectorAll("h4"))
				if (label.textContent === "Buttons") label.remove();
			container.replaceChildren(legend);
		} else {
			const empty = document.createElement("p");
			empty.textContent = "No component-specific buttons.";
			container.replaceChildren(empty);
		}
	}
}

if (!customElements.get("tp-component-doc"))
	customElements.define("tp-component-doc", TpComponentDoc);
declare global {
	interface HTMLElementTagNameMap {
		"tp-component-doc": TpComponentDoc;
	}
}
