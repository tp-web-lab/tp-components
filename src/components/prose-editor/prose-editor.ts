/**
 * @module components/prose-editor
 * @summary ProseMirror-based rich text editor component.
 */

import { reportToolLoaded, tpPackageCdn } from "@tp/tp-utilities";
import { componentScriptSelector } from "../../utilities/component-script.js";
import { htmlToMarkup } from "../../utilities/markup-conversion.js";
import { chooseSaveTarget, saveBlob } from "../../utilities/save-file.js";
import { fetchSourceFile } from "../../utilities/source-file.js";
import {
	applyPageStyles,
	isPage,
	type PageSource,
	ProsePage,
	pageLabels,
} from "./prose-page.js";
import type {
	StandaloneComponent,
	StandaloneDependency,
	StandaloneReport,
} from "./prose-standalone.js";
// tp-docgen:dependencies:start
/**
 * @tp-dependency tp-accordion
 * @summary Collapsible multi-panels element.
 */
/**
 * @tp-dependency tp-asciidoc
 * @summary Semantic AsciiDoc rendering component.
 */
/**
 * @tp-dependency tp-base
 * @summary Shared base class for tp-* components.
 */
/**
 * @tp-dependency tp-button
 * @summary Button component that supports native button and link rendering.
 */
/**
 * @tp-dependency tp-checkbox-list
 * @summary Transforms a list into a group of checkboxes.
 */
/**
 * @tp-dependency tp-code-editor
 * @summary CodeMirror-based code editor component.
 */
/**
 * @tp-dependency tp-color
 * @summary Brand color preset controller scoped to the containing element.
 */
/**
 * @tp-dependency tp-component-doc
 * @summary Standalone documentation for a TP component.
 */
/**
 * @tp-dependency tp-component-editor
 * @summary Configure an example using its component manifest and an isolated live preview.
 */
/**
 * @tp-dependency tp-dialog
 * @summary Displays a confirm/cancel dialog.
 */
/**
 * @tp-dependency tp-drawer
 * @summary Drawer overlay component.
 */
/**
 * @tp-dependency tp-dropdown
 * @summary Dropdown menu component.
 */
/**
 * @tp-dependency tp-emoji-picker
 * @summary Unicode Emoji 17.0 picker.
 */
/**
 * @tp-dependency tp-fullscreen
 * @summary Fullscreen controller button.
 */
/**
 * @tp-dependency tp-icon
 * @summary SVG icon component with inline, URL, and registry sources.
 */
/**
 * @tp-dependency tp-icon-button
 * @summary Accessible icon button component.
 */
/**
 * @tp-dependency tp-icon-picker
 * @summary Icon picker that lists built-in icons from `icon-internal`
 */
/**
 * @tp-dependency tp-markdown
 * @summary Markdown rendering component.
 */
/**
 * @tp-dependency tp-math
 * @summary Displays mathematical expressions as inline formulas or separate equations.
 */
/**
 * @tp-dependency tp-mathfield
 * @summary Mathematical expression field with live LaTeX or AsciiMath rendering.
 */
/**
 * @tp-dependency tp-menu
 * @summary Accessible menu component.
 */
/**
 * @tp-dependency tp-radio-list
 * @summary Transforms a list into a group of radio buttons.
 */
/**
 * @tp-dependency tp-restructuredtext
 * @summary reStructuredText rendering component.
 */
/**
 * @tp-dependency tp-symbol-picker
 * @summary HTML named-character symbol picker.
 */
/**
 * @tp-dependency tp-textfield
 * @summary Single-line and automatically growing multiline text field.
 */
/**
 * @tp-dependency tp-theme
 * @summary Parent-scoped light/dark/auto theme controller with embedded UI.
 */
/**
 * @tp-dependency tp-toolbar
 * @summary Sticky toolbar with start / center / end sections,
 */
/**
 * @credit tp-latex https://www.npmjs.com/package/@tp/tp-latex
 * @summary LaTeX.js conversion and patched TikZJax assets.
 */
/**
 * @credit tp-utilities https://www.npmjs.com/package/@tp/tp-utilities
 * @summary Shared parsers, games and rendering utilities.
 */
/**
 * @credit ProseMirror https://prosemirror.net/
 * @summary Rich-text editing.
 */
/**
 * @credit MathJax https://www.mathjax.org/
 * @summary Mathematical notation rendering.
 */
// tp-docgen:dependencies:end

import {
	baseKeymap,
	chainCommands,
	setBlockType,
	toggleMark,
	wrapIn,
} from "prosemirror-commands";
import { history, redo, undo } from "prosemirror-history";
import { keymap } from "prosemirror-keymap";
import {
	type DOMOutputSpec,
	DOMSerializer,
	Fragment,
	type MarkSpec,
	type MarkType,
	type NodeSpec,
	type NodeType,
	DOMParser as ProseMirrorDOMParser,
	type Node as ProseMirrorNode,
	Schema,
	Slice,
} from "prosemirror-model";
import { schema as basicSchema } from "prosemirror-schema-basic";
import {
	addListNodes,
	splitListItem,
	wrapInList,
} from "prosemirror-schema-list";
import {
	SearchQuery,
	search as searchPlugin,
	setSearchState,
} from "prosemirror-search";
import {
	AllSelection,
	EditorState,
	NodeSelection,
	Selection,
	TextSelection,
	type Transaction,
} from "prosemirror-state";
import {
	addColumnAfter,
	addRowAfter,
	columnResizing,
	deleteColumn,
	deleteRow,
	deleteTable,
	goToNextCell,
	TableView,
	tableEditing,
	tableNodes,
	updateColumnsOnResize,
} from "prosemirror-tables";
import {
	Decoration,
	DecorationSet,
	EditorView,
	type NodeView,
} from "prosemirror-view";
import { type TpComponentStyle, TpRenderable } from "../base/base.js";
import "../checkbox-list/checkbox-list.js";
import { renderAsciidocInto } from "../asciidoc/asciidoc.js";
import "../button/button.js";
import "../accordion/accordion.js";
import "../dialog/dialog.js";
import "../code-editor/code-editor.js";
import "../color/color.js";
import type { TpComponentEditor } from "../component-editor/component-editor.js";
import "../component-editor/component-editor.js";
import "../component-doc/component-doc.js";
import type { TpDrawer } from "../drawer/drawer.js";
import "../drawer/drawer.js";
import "../dropdown/dropdown.js";
import "../emoji-picker/emoji-picker.js";
import "../fullscreen/fullscreen.js";
import "../icon/icon.js";
import "../icon-button/icon-button.js";
import type { TpIconPicker } from "../icon-picker/icon-picker.js";
import "../icon-picker/icon-picker.js";
import "../mathfield/mathfield.js";
import "../math/math.js";
import "../menu/menu.js";
import "../radio-list/radio-list.js";
import "../textfield/textfield.js";
import "../symbol-picker/symbol-picker.js";
import { renderRestructuredTextInto } from "../restructuredtext/restructuredtext.js";
import "../theme/theme.js";
import "../toolbar/toolbar.js";
import { getLanguageFromFilename } from "../../utilities/code.js";
import {
	collectTpComponentTags,
	getTpComponentModuleUrl,
	importTpComponentsIn,
	isCustomElementName,
} from "../../utilities/component-imports.js";
import { formatHtmlForDisplay } from "../../utilities/html-code.js";
import {
	getComponentSourceBaseUrl,
	resolveComponentSourceUrl,
} from "../../utilities/source-url.js";
import {
	renderMarkdownInto,
	renderMarkdownRuntimeIn,
} from "../markdown/markdown.js";
import style from "./prose-editor.css?inline";

const nodesWithLists = addListNodes(basicSchema.spec.nodes, "block+", "block");

const inlineIconCaretAnchor = "\u200B";

const MATHJAX_URL = "https://cdn.jsdelivr.net/npm/mathjax@4/tex-svg.js";
let mathJaxLoadPromise: Promise<void> | null = null;

type MathJaxApi = {
	startup?: {
		promise?: Promise<unknown>;
		typeset?: boolean;
	};
	tex2svgPromise?: (
		tex: string,
		options: { display: boolean },
	) => Promise<HTMLElement>;
};

type MathJaxWindow = Window & {
	MathJax?: MathJaxApi & Record<string, unknown>;
};

type FileSystemWritableFileStreamLike = {
	close: () => Promise<void>;
	write: (data: Blob | string) => Promise<void>;
};

type FileSystemFileHandleLike = {
	createWritable: () => Promise<FileSystemWritableFileStreamLike>;
};

type WindowWithSaveFilePicker = Window & {
	showSaveFilePicker?: (options?: {
		suggestedName?: string;
		types?: Array<{
			accept: Record<string, string[]>;
			description: string;
		}>;
	}) => Promise<FileSystemFileHandleLike>;
};

type SerializeDocumentOptions = {
	renderComponents?: boolean;
};

const CODE_BLOCK_LANGUAGES = [
	"abc",
	"css",
	"html",
	"javascript",
	"json",
	"markdown",
	"prolog",
	"python",
	"sql",
	"text",
	"typescript",
	"yaml",
] as const;

const CODE_BLOCK_THEME_CLASSES = ["tp-light", "tp-dark"] as const;
const CODE_BLOCK_COLOR_CLASSES = [
	"tp-default",
	"tp-red",
	"tp-orange",
	"tp-amber",
	"tp-yellow",
	"tp-lime",
	"tp-green",
	"tp-emerald",
	"tp-teal",
	"tp-glaz",
	"tp-cyan",
	"tp-sky",
	"tp-blue",
	"tp-indigo",
	"tp-violet",
	"tp-purple",
	"tp-fuchsia",
	"tp-pink",
	"tp-rose",
	"tp-zinc",
	"tp-ivory",
	"tp-stone",
] as const;

function normalizeCodeBlockLanguage(value: unknown): string {
	const language =
		typeof value === "string" && value.trim() !== ""
			? value.trim().toLowerCase()
			: "html";

	return language === "plaintext" ? "text" : language;
}

function normalizeCodeBlockTheme(value: unknown): string | null {
	if (typeof value !== "string") {
		return null;
	}

	const theme = value.trim();
	return CODE_BLOCK_THEME_CLASSES.includes(
		theme as (typeof CODE_BLOCK_THEME_CLASSES)[number],
	)
		? theme
		: null;
}

function normalizeCodeBlockColor(value: unknown): string | null {
	if (typeof value !== "string") {
		return null;
	}

	const color = value.trim();
	return CODE_BLOCK_COLOR_CLASSES.includes(
		color as (typeof CODE_BLOCK_COLOR_CLASSES)[number],
	)
		? color
		: null;
}

function findCodeBlockClass(
	elements: Array<Element | null>,
	candidates: readonly string[],
): string | null {
	for (const element of elements) {
		if (element === null) {
			continue;
		}

		for (const className of candidates) {
			if (element.classList.contains(className)) {
				return className;
			}
		}
	}

	return null;
}

function getCodeBlockTheme(elements: Array<Element | null>): string | null {
	return normalizeCodeBlockTheme(
		findCodeBlockClass(elements, CODE_BLOCK_THEME_CLASSES),
	);
}

function getCodeBlockColor(elements: Array<Element | null>): string | null {
	return normalizeCodeBlockColor(
		findCodeBlockClass(elements, CODE_BLOCK_COLOR_CLASSES),
	);
}

function applyCodeBlockVisualClasses(
	element: HTMLElement,
	theme: unknown,
	color: unknown,
): void {
	const normalizedTheme = normalizeCodeBlockTheme(theme);
	const normalizedColor = normalizeCodeBlockColor(color);

	element.classList.remove(
		...CODE_BLOCK_THEME_CLASSES,
		...CODE_BLOCK_COLOR_CLASSES,
	);

	if (normalizedTheme !== null) {
		element.classList.add(normalizedTheme);
	}

	if (normalizedColor !== null) {
		element.classList.add(normalizedColor);
	}
}

function getCodeBlockVisualClassName(
	theme: unknown,
	color: unknown,
): string | null {
	const classNames = [
		normalizeCodeBlockTheme(theme),
		normalizeCodeBlockColor(color),
	].filter((className): className is string => className !== null);

	return classNames.length === 0 ? null : classNames.join(" ");
}

function getCodeEditorThemeMode(editor: HTMLElement): string | null {
	return (
		editor
			.querySelector<HTMLElement>("tp-theme[data-tp-code-editor-theme]")
			?.getAttribute("mode") ?? null
	);
}

function syncCodeEditorThemeControl(editor: HTMLElement, theme: unknown): void {
	const themeControl = editor.querySelector<HTMLElement>(
		"tp-theme[data-tp-code-editor-theme]",
	);

	if (themeControl === null) {
		return;
	}

	const normalizedTheme = normalizeCodeBlockTheme(theme);

	if (normalizedTheme === "tp-dark") {
		themeControl.setAttribute("mode", "dark");
	} else if (normalizedTheme === "tp-light") {
		themeControl.setAttribute("mode", "light");
	} else {
		themeControl.setAttribute("mode", "auto");
	}
}

function isFetchableCodeSource(value: string): boolean {
	return /^(?:https?:|data:|blob:|\/|\.\/|\.\.\/)/.test(value.trim());
}

const codeBlockNodeSpec: NodeSpec = {
	...basicSchema.spec.nodes.get("code_block"),
	attrs: {
		language: { default: "html" },
		src: { default: null },
		theme: { default: null },
		color: { default: null },
	},
	parseDOM: [
		{
			tag: "pre",
			preserveWhitespace: "full",
			getAttrs(dom: HTMLElement | string):
				| false
				| {
						color: string | null;
						language: string;
						src: string | null;
						theme: string | null;
				  } {
				if (!(dom instanceof HTMLElement)) {
					return false;
				}

				const code = dom.querySelector("code");
				const languageClass = Array.from(code?.classList ?? []).find(
					(className) => className.startsWith("language-"),
				);

				return {
					language: normalizeCodeBlockLanguage(
						code?.getAttribute("data-language") ??
							(languageClass === undefined
								? null
								: languageClass.slice("language-".length)),
					),
					src:
						dom.getAttribute("data-src") ??
						code?.getAttribute("data-src") ??
						null,
					theme: getCodeBlockTheme([code, dom]),
					color: getCodeBlockColor([code, dom]),
				};
			},
		},
	],
	toDOM(node: ProseMirrorNode): DOMOutputSpec {
		const language = normalizeCodeBlockLanguage(node.attrs.language);
		const src =
			typeof node.attrs.src === "string" && node.attrs.src.trim() !== ""
				? node.attrs.src.trim()
				: null;
		const preAttrs: Record<string, string> = {};
		const visualClassName = getCodeBlockVisualClassName(
			node.attrs.theme,
			node.attrs.color,
		);

		if (src !== null) {
			preAttrs["data-src"] = src;
		}

		if (visualClassName !== null) {
			preAttrs.class = visualClassName;
		}

		const codeClassName = [
			language === "html" ? null : `language-${language}`,
			visualClassName,
		]
			.filter((className): className is string => className !== null)
			.join(" ");
		const codeAttrs: Record<string, string> = {};

		if (codeClassName !== "") {
			codeAttrs.class = codeClassName;
		}

		if (language !== "html") {
			codeAttrs["data-language"] = language;
		}

		return ["pre", preAttrs, ["code", codeAttrs, 0]];
	},
};

function hasCssToken(value: unknown, token: string): boolean {
	return typeof value === "string" && value.split(/\s+/).includes(token);
}

const underlineMarkSpec: MarkSpec = {
	parseDOM: [
		{ tag: "u" },
		{
			style: "text-decoration",
			getAttrs: (value) => (hasCssToken(value, "underline") ? null : false),
		},
		{
			style: "text-decoration-line",
			getAttrs: (value) => (hasCssToken(value, "underline") ? null : false),
		},
	],
	toDOM: () => ["u", 0],
};

const strikethroughMarkSpec: MarkSpec = {
	parseDOM: [
		{ tag: "s" },
		{ tag: "strike" },
		{ tag: "del" },
		{
			style: "text-decoration",
			getAttrs: (value) => (hasCssToken(value, "line-through") ? null : false),
		},
		{
			style: "text-decoration-line",
			getAttrs: (value) => (hasCssToken(value, "line-through") ? null : false),
		},
	],
	toDOM: () => ["s", 0],
};

const subscriptMarkSpec: MarkSpec = {
	excludes: "superscript",
	parseDOM: [{ tag: "sub" }],
	toDOM: () => ["sub", 0],
};

const superscriptMarkSpec: MarkSpec = {
	excludes: "subscript",
	parseDOM: [{ tag: "sup" }],
	toDOM: () => ["sup", 0],
};

function getMediaSource(dom: HTMLElement): string {
	return (
		dom.getAttribute("src") ??
		dom.querySelector("source")?.getAttribute("src") ??
		""
	);
}

function getMediaDimension(
	dom: HTMLElement,
	name: "height" | "width",
): string | null {
	const attribute = dom.getAttribute(name);

	if (attribute !== null && attribute.trim() !== "") {
		return attribute;
	}

	const styleValue = dom.style.getPropertyValue(name);
	return styleValue.trim() === "" ? null : styleValue.trim();
}

function setMediaDimensionAttribute(
	attrs: Record<string, string>,
	name: "height" | "width",
	value: unknown,
): void {
	if (typeof value !== "string" || value.trim() === "") {
		return;
	}

	attrs[name] = value.trim();
}

function createMediaFigure(media: HTMLElement, caption: unknown): HTMLElement {
	const figure = document.createElement("figure");
	figure.append(media);

	if (typeof caption === "string" && caption.trim() !== "") {
		const figcaption = document.createElement("figcaption");
		figcaption.textContent = caption;
		figure.append(figcaption);
	}

	return figure;
}

const imageNodeSpec: NodeSpec = {
	attrs: {
		inFigure: { default: false },
		alt: { default: null },
		height: { default: null },
		src: {},
		title: { default: null },
		width: { default: null },
	},
	group: "block",
	atom: true,
	selectable: true,
	draggable: true,
	parseDOM: [
		{
			tag: "img[src]",
			getAttrs(dom: HTMLElement | string): false | Record<string, unknown> {
				if (!(dom instanceof HTMLElement)) {
					return false;
				}

				return {
					inFigure: dom.parentElement?.localName === "figure",
					alt: dom.getAttribute("alt"),
					height: getMediaDimension(dom, "height"),
					src: dom.getAttribute("src"),
					title: dom.getAttribute("title"),
					width: getMediaDimension(dom, "width"),
				};
			},
		},
	],
	toDOM(node: ProseMirrorNode): DOMOutputSpec {
		const attrs: Record<string, string> = { src: String(node.attrs.src) };

		if (typeof node.attrs.alt === "string") {
			attrs.alt = node.attrs.alt;
		}

		if (typeof node.attrs.title === "string" && node.attrs.title !== "") {
			attrs.title = node.attrs.title;
		}

		setMediaDimensionAttribute(attrs, "width", node.attrs.width);
		setMediaDimensionAttribute(attrs, "height", node.attrs.height);
		const image = document.createElement("img");
		for (const [name, value] of Object.entries(attrs)) {
			image.setAttribute(name, value);
		}

		return node.attrs.inFigure
			? image
			: createMediaFigure(image, node.attrs.alt);
	},
};

const videoNodeSpec: NodeSpec = {
	attrs: {
		inFigure: { default: false },
		autoplay: { default: false },
		controls: { default: true },
		height: { default: null },
		poster: { default: null },
		caption: { default: null },
		src: {},
		title: { default: null },
		width: { default: null },
	},
	group: "block",
	atom: true,
	selectable: true,
	draggable: true,
	parseDOM: [
		{
			tag: "video",
			getAttrs(dom: HTMLElement | string): false | Record<string, unknown> {
				if (!(dom instanceof HTMLElement)) {
					return false;
				}

				const src = getMediaSource(dom);

				if (src.trim() === "") {
					return false;
				}

				return {
					inFigure: dom.parentElement?.localName === "figure",
					autoplay: dom.hasAttribute("autoplay"),
					caption: null,
					controls: dom.hasAttribute("controls"),
					height: getMediaDimension(dom, "height"),
					poster: dom.getAttribute("poster"),
					src,
					title: dom.getAttribute("title"),
					width: getMediaDimension(dom, "width"),
				};
			},
		},
	],
	toDOM(node: ProseMirrorNode): DOMOutputSpec {
		const attrs: Record<string, string> = { src: String(node.attrs.src) };

		if (node.attrs.autoplay === true) {
			attrs.autoplay = "";
		}

		if (node.attrs.controls === true) {
			attrs.controls = "";
		}

		if (typeof node.attrs.poster === "string" && node.attrs.poster !== "") {
			attrs.poster = node.attrs.poster;
		}

		if (typeof node.attrs.title === "string" && node.attrs.title !== "") {
			attrs.title = node.attrs.title;
		}

		setMediaDimensionAttribute(attrs, "width", node.attrs.width);
		setMediaDimensionAttribute(attrs, "height", node.attrs.height);
		const video = document.createElement("video");
		for (const [name, value] of Object.entries(attrs)) {
			video.setAttribute(name, value);
		}

		return node.attrs.inFigure
			? video
			: createMediaFigure(video, node.attrs.caption);
	},
};

const audioNodeSpec: NodeSpec = {
	attrs: {
		inFigure: { default: false },
		autoplay: { default: false },
		caption: { default: null },
		controls: { default: true },
		src: {},
		title: { default: null },
	},
	group: "block",
	atom: true,
	selectable: true,
	draggable: true,
	parseDOM: [
		{
			tag: "audio",
			getAttrs(dom: HTMLElement | string): false | Record<string, unknown> {
				if (!(dom instanceof HTMLElement)) {
					return false;
				}

				const src = getMediaSource(dom);

				if (src.trim() === "") {
					return false;
				}

				return {
					inFigure: dom.parentElement?.localName === "figure",
					autoplay: dom.hasAttribute("autoplay"),
					caption: null,
					controls: dom.hasAttribute("controls"),
					src,
					title: dom.getAttribute("title"),
				};
			},
		},
	],
	toDOM(node: ProseMirrorNode): DOMOutputSpec {
		const attrs: Record<string, string> = { src: String(node.attrs.src) };

		if (node.attrs.autoplay === true) {
			attrs.autoplay = "";
		}

		if (node.attrs.controls === true) {
			attrs.controls = "";
		}

		if (typeof node.attrs.title === "string" && node.attrs.title !== "") {
			attrs.title = node.attrs.title;
		}

		const audio = document.createElement("audio");
		for (const [name, value] of Object.entries(attrs)) {
			audio.setAttribute(name, value);
		}

		if (!node.attrs.inFigure && node.attrs.controls === true) {
			return createMediaFigure(audio, node.attrs.caption);
		}

		return audio;
	},
};

// Layout elements contain editable blocks. Interactive widgets keep their authored HTML.
function elementAttributes(element: HTMLElement) {
	return Object.fromEntries(
		Array.from(element.attributes, ({ name, value }) => [name, value]),
	);
}

// Markup renderers wrap inline labels in paragraphs. Keep their marks and icons
// inside the text block instead of letting the schema split them into siblings.
function inlineContent(element: HTMLElement): HTMLElement {
	const paragraphs = element.querySelectorAll(":scope > p");
	for (const [index, paragraph] of paragraphs.entries()) {
		if (index > 0) paragraph.before(document.createElement("br"));
		paragraph.replaceWith(...paragraph.childNodes);
	}
	return element;
}

function editableElement(tags: string[], content: string): NodeSpec {
	return {
		group: "block",
		content,
		defining: true,
		attrs: { tag: {}, attributes: {} },
		parseDOM: tags.map((tag) => ({
			tag: tag === "div" ? "div[dir], div[class], div[id]" : tag,
			priority: tag === "div" ? 20 : 50,
			contentElement: content === "inline*" ? inlineContent : undefined,
			getAttrs: (element) => ({ tag, attributes: elementAttributes(element) }),
		})),
		toDOM: (node) => [node.attrs.tag, node.attrs.attributes, 0],
	};
}

function authoredTag(node: ProseMirrorNode): string | undefined {
	if (node.attrs.tag) return node.attrs.tag;
	if (["custom_element", "custom_inline", "tp_icon"].includes(node.type.name))
		return /^<([^\s/>]+)/.exec(node.attrs.html)?.[1];
	return undefined;
}

// Keep visual guides out of the document, clipboard and undo history.
function structureGuides() {
	let previous: ProseMirrorNode | undefined;
	let guides = DecorationSet.empty;
	return ({ doc }: EditorState) => {
		if (doc === previous) return guides;
		const blocks: Decoration[] = [];
		doc.descendants((node, pos) => {
			if (
				["custom_element", "custom_inline", "tp_icon"].includes(node.type.name)
			) {
				// Read the authored tag, not the editor wrapper or the live component DOM.
				const tag = authoredTag(node);
				if (tag)
					blocks.push(
						Decoration.node(pos, pos + node.nodeSize, {
							"data-tp-prose-block": "",
							"data-tp-prose-tag": tag,
						}),
					);
				return false;
			}
			if (!node.isBlock || node.isAtom || node.type.spec.code) return false;
			const attrs: Record<string, string> = { "data-tp-prose-block": "" };
			const output = node.type.spec.toDOM?.(node);
			if (Array.isArray(output)) attrs["data-tp-prose-tag"] = output[0];
			if (node.type.name === "layout") attrs["data-tp-prose-layout"] = "";
			blocks.push(Decoration.node(pos, pos + node.nodeSize, attrs));
			return true;
		});
		previous = doc;
		guides = DecorationSet.create(doc, blocks);
		return guides;
	};
}

function layoutView(node: ProseMirrorNode): NodeView {
	const dom = document.createElement(node.attrs.tag);
	for (const [key, value] of Object.entries(node.attrs.attributes))
		dom.setAttribute(key, String(value));
	return {
		dom,
		contentDOM: dom,
		ignoreMutation: (mutation) =>
			mutation.type === "attributes" && mutation.target === dom,
	};
}

// Keep native controls and live navigation out of the editable text surface.
const buttonVariants = [
	"neutral",
	"brand",
	"success",
	"warning",
	"danger",
	"info",
];
const buttonSizes = ["xxs", "xs", "s", "m", "l", "xl", "xxl"];

function editableButton(node: ProseMirrorNode): NodeView {
	const dom = document.createElement("span");
	dom.dataset.tpProseEditorButton = "";
	const { variant, size, outlined } = node.attrs.attributes;
	if (buttonVariants.includes(variant)) {
		dom.style.setProperty(
			"--tp-prose-editor-button-fill",
			`var(--tp-${variant}-fill-loud)`,
		);
		dom.style.setProperty(
			"--tp-prose-editor-button-text",
			`var(--tp-${variant}-text-on-loud)`,
		);
	}
	const index = buttonSizes.indexOf(size);
	if (index >= 0) dom.style.fontSize = `${1 + (index - 3) * 0.125}em`;
	dom.toggleAttribute("data-outlined", outlined !== undefined);
	dom.className = node.attrs.attributes.class ?? "";
	dom.title = "Double-click to edit button properties";
	return { dom, contentDOM: dom };
}

const customElementNodeSpec: NodeSpec = {
	attrs: {
		html: {},
	},
	group: "block",
	atom: true,
	isolating: true,
	selectable: true,
	draggable: false,
	parseDOM: [
		{
			tag: "*",
			priority: 10,
			getAttrs(dom: HTMLElement | string): false | { html: string } {
				if (
					!(dom instanceof HTMLElement) ||
					!isCustomElementName(dom.localName)
				) {
					return false;
				}

				return { html: dom.outerHTML };
			},
		},
	],
	toDOM(node: ProseMirrorNode): DOMOutputSpec {
		const template = document.createElement("template");
		template.innerHTML = String(node.attrs.html);
		const element = template.content.firstElementChild;

		if (element !== null) {
			return element;
		}

		return ["div", { "data-tp-prose-editor-custom-element": "" }];
	},
};

// Keep third-party elements inside their original paragraph or heading.
const customInlineNodeSpec: NodeSpec = {
	...customElementNodeSpec,
	group: "inline",
	inline: true,
	parseDOM: [
		{
			tag: "*",
			priority: 11,
			context:
				"paragraph/|heading/|summary/|figcaption/|button_label/|output/|definition_term/",
			getAttrs(dom) {
				if (
					!(dom instanceof HTMLElement) ||
					dom.localName.startsWith("tp-") ||
					!isCustomElementName(dom.localName)
				)
					return false;
				return { html: dom.outerHTML };
			},
		},
	],
};

const tpIconNodeSpec: NodeSpec = {
	attrs: {
		html: {},
	},
	group: "inline",
	inline: true,
	atom: true,
	selectable: true,
	parseDOM: [
		{
			tag: "tp-icon, tp-icon-button[inert]",
			priority: 60,
			getAttrs(dom: HTMLElement | string): false | { html: string } {
				return dom instanceof HTMLElement ? { html: dom.outerHTML } : false;
			},
		},
	],
	toDOM(node: ProseMirrorNode): DOMOutputSpec {
		const template = document.createElement("template");
		template.innerHTML = String(node.attrs.html);
		return template.content.firstElementChild ?? ["span"];
	},
};

const markdownBlockNodeSpec: NodeSpec = {
	attrs: {
		html: { default: "" },
		language: { default: "markdown" },
		markdown: { default: "" },
		view: { default: "both" },
	},
	group: "block",
	atom: true,
	isolating: true,
	selectable: true,
	draggable: false,
	parseDOM: [
		{
			tag: "[data-tp-prose-editor-markdown-block]",
			getAttrs(dom: HTMLElement | string):
				| false
				| {
						html: string;
						language: string;
						markdown: string;
						view: string;
				  } {
				if (!(dom instanceof HTMLElement)) {
					return false;
				}

				return {
					html: dom.innerHTML,
					language: dom.getAttribute("data-language") ?? "markdown",
					markdown: dom.getAttribute("data-markdown") ?? "",
					view: dom.getAttribute("data-view") ?? "both",
				};
			},
		},
	],
	toDOM(node: ProseMirrorNode): DOMOutputSpec {
		const element = document.createElement("div");
		element.dataset.tpProseEditorMarkdownBlock = "";
		element.dataset.language = normalizeMarkupBlockLanguage(
			node.attrs.language,
		);
		element.dataset.markdown = String(node.attrs.markdown);
		element.dataset.view = normalizeMarkdownBlockViewMode(node.attrs.view);
		element.innerHTML = String(node.attrs.html);
		return element;
	},
};

const mathInlineNodeSpec: NodeSpec = {
	attrs: {
		tex: { default: "" },
	},
	group: "inline",
	inline: true,
	atom: true,
	selectable: true,
	parseDOM: [
		{
			tag: "[data-tp-prose-editor-math-inline]",
			getAttrs(dom: HTMLElement | string): false | { tex: string } {
				if (!(dom instanceof HTMLElement)) {
					return false;
				}

				return {
					tex: dom.getAttribute("data-mathjax-tex") ?? dom.textContent ?? "",
				};
			},
		},
		{
			tag: '[data-mathjax-tex][data-mathjax-display="false"]',
			getAttrs(dom: HTMLElement | string): false | { tex: string } {
				if (!(dom instanceof HTMLElement)) {
					return false;
				}

				return { tex: dom.getAttribute("data-mathjax-tex") ?? "" };
			},
		},
	],
	toDOM(node: ProseMirrorNode): DOMOutputSpec {
		return [
			"span",
			{
				class: "tp-prose-editor-math-inline",
				"data-mathjax-display": "false",
				"data-mathjax-tex": String(node.attrs.tex),
				"data-tp-prose-editor-math-inline": "",
			},
		];
	},
};

const mathBlockNodeSpec: NodeSpec = {
	attrs: {
		tex: { default: "" },
		mode: { default: "latexmath" },
	},
	group: "block",
	atom: true,
	isolating: true,
	selectable: true,
	parseDOM: [
		{
			tag: "[data-tp-prose-editor-math-block]",
			getAttrs(dom: HTMLElement | string) {
				if (!(dom instanceof HTMLElement)) {
					return false;
				}

				return {
					tex:
						dom.getAttribute("data-mathjax-asciimath") ??
						dom.getAttribute("data-mathjax-tex") ??
						dom.textContent ??
						"",
					mode: dom.hasAttribute("data-mathjax-asciimath")
						? "asciimath"
						: "latexmath",
				};
			},
		},
		{
			tag: '[data-mathjax-tex][data-mathjax-display="true"]',
			getAttrs(dom: HTMLElement | string) {
				if (!(dom instanceof HTMLElement)) {
					return false;
				}

				return { tex: dom.getAttribute("data-mathjax-tex") ?? "" };
			},
		},
	],
	toDOM(node: ProseMirrorNode): DOMOutputSpec {
		return [
			"div",
			{
				class: "tp-prose-editor-math-block",
				"data-mathjax-display": "true",
				[node.attrs.mode === "asciimath"
					? "data-mathjax-asciimath"
					: "data-mathjax-tex"]: String(node.attrs.tex),
				"data-tp-prose-editor-math-block": "",
			},
		];
	},
};

const definitionListNodeSpec: NodeSpec = {
	content: "(definition_term | definition_description)+",
	group: "block",
	parseDOM: [{ tag: "dl" }],
	toDOM: () => ["dl", 0],
};

const definitionTermNodeSpec: NodeSpec = {
	content: "inline*",
	defining: true,
	parseDOM: [{ tag: "dt" }],
	toDOM: () => ["dt", 0],
};

const definitionDescriptionNodeSpec: NodeSpec = {
	content: "block+",
	defining: true,
	parseDOM: [{ tag: "dd" }],
	toDOM: () => ["dd", 0],
};

const tableNodeSpecs = tableNodes({
	tableGroup: "block",
	cellContent: "block+",
	cellAttributes: {},
});
tableNodeSpecs.table = {
	...tableNodeSpecs.table,
	attrs: {
		caption: { default: null },
	},
	parseDOM: [
		{
			tag: "table",
			getAttrs(dom: HTMLElement | string): false | { caption: string | null } {
				if (!(dom instanceof HTMLElement)) {
					return false;
				}

				return {
					caption:
						dom.querySelector(":scope > caption")?.textContent?.trim() ?? null,
				};
			},
		},
	],
	toDOM(node: ProseMirrorNode): DOMOutputSpec {
		const caption =
			typeof node.attrs.caption === "string" ? node.attrs.caption.trim() : "";

		if (caption !== "") {
			return ["table", ["caption", caption], ["tbody", 0]];
		}

		return ["table", ["tbody", 0]];
	},
};

class CaptionedTableView extends TableView {
	private captionElement: HTMLTableCaptionElement | null = null;

	public constructor(node: ProseMirrorNode, defaultCellMinWidth: number) {
		super(node, defaultCellMinWidth);
		this.syncCaption(node);
	}

	public override update(node: ProseMirrorNode): boolean {
		if (node.type !== this.node.type) {
			return false;
		}

		this.node = node;
		updateColumnsOnResize(
			node,
			this.colgroup,
			this.table,
			this.defaultCellMinWidth,
		);
		this.syncCaption(node);
		return true;
	}

	private syncCaption(node: ProseMirrorNode): void {
		const caption =
			typeof node.attrs.caption === "string" ? node.attrs.caption.trim() : "";

		if (caption === "") {
			this.captionElement?.remove();
			this.captionElement = null;
			return;
		}

		if (this.captionElement === null) {
			this.captionElement = document.createElement("caption");
			this.table.insertBefore(this.captionElement, this.colgroup);
		}

		this.captionElement.textContent = caption;
	}
}

const layoutIcon = "view-grid-outline";
const layoutTags = [
	"div",
	"main",
	"article",
	"section",
	"aside",
	"header",
	"hgroup",
	"nav",
	"footer",
	"figure",
	"details",
];
const tpLayouts = ["tp-stack", "tp-cluster", "tp-center", "tp-box"];
const componentGroups = [
	{ label: "Layout", tags: tpLayouts },
	{
		label: "Buttons and icons",
		tags: ["tp-button", "tp-icon-button", "tp-icon", "tp-badge"],
	},
	{
		label: "Content",
		tags: ["tp-flip-card", "tp-include", "tp-callout", "tp-divider"],
	},
	{
		label: "Maps and diagrams",
		tags: [
			"tp-map",
			"tp-graph-geometry",
			"tp-graph-geometric-optics",
			"tp-diagram-viewer",
			"tp-lsystem-viewer",
			"tp-word-cloud-viewer",
			"tp-xy-plot-viewer",
			"tp-turtle-viewer",
		],
	},
	{
		label: "Audio and music",
		tags: [
			"tp-abc-music-viewer",
			"tp-metronome-viewer",
			"tp-midi-player",
			"tp-text-to-speech",
		],
	},
	{ label: "Programming", tags: ["tp-code-editor", "tp-sql-viewer"] },
	{
		label: "Questions",
		tags: ["tp-single-choice-question", "tp-typescript-interpreter-question"],
	},
];

const schema = new Schema({
	nodes: nodesWithLists
		.update("list_item", {
			...nodesWithLists.get("list_item"),
			attrs: { attributes: { default: {} } },
			parseDOM: [
				{
					tag: "li",
					getAttrs: (element) => ({ attributes: elementAttributes(element) }),
				},
			],
			toDOM: (node) => ["li", node.attrs.attributes, 0],
		})
		.update("ordered_list", {
			...nodesWithLists.get("ordered_list"),
			attrs: { order: { default: 1 }, attributes: { default: {} } },
			parseDOM: [
				{
					tag: "ol",
					getAttrs: (element) => {
						const attributes = elementAttributes(element);
						const order = Number(attributes.start ?? 1);
						delete attributes.start;
						return { attributes, order };
					},
				},
			],
			toDOM: (node) => [
				"ol",
				{
					...node.attrs.attributes,
					start: node.attrs.order === 1 ? null : node.attrs.order,
				},
				0,
			],
		})
		.update("paragraph", {
			...basicSchema.spec.nodes.get("paragraph"),
			attrs: { attributes: { default: {} } },
			parseDOM: [
				{
					tag: "p",
					getAttrs: (element) => ({ attributes: elementAttributes(element) }),
				},
			],
			toDOM: (node) => ["p", node.attrs.attributes, 0],
		})
		.update("code_block", codeBlockNodeSpec)
		.update("image", imageNodeSpec)
		.append(tableNodeSpecs)
		.append({
			audio: audioNodeSpec,
			layout: editableElement([...layoutTags, ...tpLayouts], "block+"),
			summary: editableElement(["summary"], "inline*"),
			figcaption: editableElement(["figcaption"], "inline*"),
			output: editableElement(["output"], "inline*"),
			button_label: editableElement(["tp-button"], "inline*"),
			custom_element: customElementNodeSpec,
			custom_inline: customInlineNodeSpec,
			definition_description: definitionDescriptionNodeSpec,
			definition_list: definitionListNodeSpec,
			definition_term: definitionTermNodeSpec,
			math_block: mathBlockNodeSpec,
			math_inline: mathInlineNodeSpec,
			markdown_block: markdownBlockNodeSpec,
			tp_icon: tpIconNodeSpec,
			video: videoNodeSpec,
		}),
	marks: basicSchema.spec.marks.append({
		kbd: { parseDOM: [{ tag: "kbd" }], toDOM: () => ["kbd", 0] },
		underline: underlineMarkSpec,
		strikethrough: strikethroughMarkSpec,
		subscript: subscriptMarkSpec,
		superscript: superscriptMarkSpec,
	}),
});

const MARKDOWN_RENDER_TIMEOUT = 1500;

function escapeHtml(value: string): string {
	return value
		.replaceAll("&", "&amp;")
		.replaceAll("<", "&lt;")
		.replaceAll(">", "&gt;")
		.replaceAll('"', "&quot;")
		.replaceAll("'", "&#39;");
}

function getNodeType(name: string): NodeType {
	const nodeType = schema.nodes[name];

	if (nodeType === undefined) {
		throw new Error(`Missing ProseMirror node type: ${name}`);
	}

	return nodeType;
}

function getMarkType(name: string): MarkType {
	const markType = schema.marks[name];

	if (markType === undefined) {
		throw new Error(`Missing ProseMirror mark type: ${name}`);
	}

	return markType;
}

export type HtmlExportMode = "local" | "cdn" | "standalone";

type TpProseEditorCommand =
	| "layout"
	| "components"
	| "markup"
	| "files"
	| "copy"
	| "cut"
	| "html"
	| "emoji-picker"
	| "icon-picker"
	| "symbol-picker"
	| "format-bold"
	| "format-clear"
	| "format-code"
	| "format-code-block"
	| "format-color-highlight"
	| "format-color-text"
	| "format-header-1"
	| "format-header-2"
	| "format-header-3"
	| "format-header-4"
	| "format-header-5"
	| "format-header-6"
	| "format-italic"
	| "format-list-checkbox"
	| "format-list-bulleted"
	| "format-list-numbered"
	| "insert-list-item"
	| "format-list-text"
	| "format-math"
	| "format-quote-open"
	| "format-strikethrough"
	| "format-subscript"
	| "format-superscript"
	| "format-text"
	| "format-underline"
	| "insert-horizontal-rule"
	| "insert-math-block"
	| "insert-markdown-block"
	| "insert-markup-asciidoc"
	| "insert-markup-html"
	| "insert-markup-latex"
	| "insert-markup-markdown"
	| "insert-markup-restructuredtext"
	| "insert-image"
	| "insert-audio"
	| "insert-video"
	| "link"
	| "list"
	| "load-html"
	| "media"
	| "more"
	| "paste"
	| "save-html"
	| "save-html-as"
	| "save-html-cdn"
	| "save-html-standalone"
	| "select-all"
	| "structure"
	| "types"
	| "insert-table"
	| "format"
	| "import-markdown"
	| `import-${MarkupBlockLanguage}`
	| `export-${MarkupBlockLanguage}`
	| "redo"
	| "search"
	| "undo";

type ProseMirrorCommand = (
	state: EditorState,
	dispatch?: (tr: Transaction) => void,
	view?: EditorView,
) => boolean;

type TpDropdownElement = HTMLElement & {
	hide: () => void;
	open: boolean;
	toggle: () => void;
};

type TpCodeEditorElement = HTMLElement & {
	getValue: () => string;
	readonly: boolean;
	setValue: (value: string) => void;
	toolbar: boolean;
};

type MediaFileKind = "audio" | "image" | "video";

type MediaBooleanAttributes = {
	autoplay: boolean;
	controls: boolean;
};

type MediaAttributes = MediaBooleanAttributes & {
	alt: string;
	caption: string;
	height: string | null;
	lockRatio: boolean;
	poster: string;
	title: string;
	width: string | null;
};

type MarkdownBlockViewMode = "both" | "source" | "preview";
export type MarkupBlockLanguage =
	| "asciidoc"
	| "html"
	| "latex"
	| "markdown"
	| "restructuredtext";

const proseMarkupFormats = [
	{
		language: "asciidoc",
		label: "AsciiDoc",
		extension: "adoc",
		accept: ".adoc,.asciidoc",
		icon: "file_type_asciidoc",
	},
	{
		language: "html",
		label: "HTML",
		extension: "html",
		accept: ".html,.htm",
		icon: "file_type_html",
	},
	{
		language: "latex",
		label: "LaTeX",
		extension: "tex",
		accept: ".tex,.latex",
		icon: "file_type_latex",
	},
	{
		language: "markdown",
		label: "Markdown",
		extension: "md",
		accept: ".md,.markdown",
		icon: "file_type_markdown",
	},
	{
		language: "restructuredtext",
		label: "reStructuredText",
		extension: "rst",
		accept: ".rst,.rest",
		icon: "file_type_restructuredtext",
	},
] as const;

function normalizeMarkupBlockLanguage(value: unknown): MarkupBlockLanguage {
	if (
		value === "asciidoc" ||
		value === "html" ||
		value === "latex" ||
		value === "restructuredtext"
	)
		return value;
	return "markdown";
}

function normalizeMarkdownBlockViewMode(value: unknown): MarkdownBlockViewMode {
	if (value === "source" || value === "preview") {
		return value;
	}

	return "both";
}

/**
 * The custom `<tp-prose-editor>` element edits rich text with formatting, lists, tables and embedded media.
 *
 * @summary Edits rich text with formatting, lists, tables and embedded media.
 * @tagname tp-prose-editor
 * @cssprop [--tp-prose-editor-button-fill=var(--tp-neutral-fill-loud)] Background and border color of the button in the editable document.
 * @cssprop [--tp-prose-editor-button-text=var(--tp-neutral-text-on-loud)] Label color of the filled button in the editable document.
 * @cssprop [--tp-prose-editor-menu-offset=4px] Distance between the dropdown and its anchor.
 * @cssprop --tp-icon-size Size of the icon inside the control.
 * @attr {string} cdn-base = "" - Distribution root for CDN exports. Defaults to the TP Components runtime on jsDelivr.
 * @attr {string} placeholder = "Type your prose..." - Text displayed while the editor is empty.
 * @attr {boolean} readonly = false - Prevents the user from editing the prose.
 * @attr {string} src = "" - URL of an external document loaded into the editor.
 * @attr {string} value = "" - Initial HTML content of the editor.
 *  @event tp-prose-editor-input Emitted after an editing transaction or editor command updates the document. value contains the current HTML serialization.
 * @eventdetail tp-prose-editor-input { value: string }
 * @event tp-prose-editor-change Emitted immediately after tp-prose-editor-input for the same edit; it does not wait for blur. value contains the current HTML serialization.
 * @eventdetail tp-prose-editor-change { value: string }
 * @event tp-prose-editor-error Emitted when a markup file import or export fails. The error is available in detail.error.
 * @example
 * <tp-prose-editor>
 *   <h2>A short editable document</h2>
 *   <p>Select a word and use the toolbar to change its <strong>formatting</strong>.</p>
 *   <ul><li>Write a draft</li><li>Review the content</li></ul>
 * </tp-prose-editor>
 */
export class TpProseEditor extends TpRenderable {
	protected static override readonly componentStyle: TpComponentStyle = {
		id: "tp-prose-editor-styles",
		cssText: style,
	};

	private toggleToolbarAction: () => void | Promise<void> = () => {};

	private static nextId = 0;

	private editorView: EditorView | null = null;
	private fileButtonId = "";
	private fileDropdownElement: TpDropdownElement | null = null;
	private formatButtonId = "";
	private formatDropdownElement: TpDropdownElement | null = null;
	private htmlButtonId = "";
	private htmlDropdownElement: TpDropdownElement | null = null;
	private htmlFileInputElement: HTMLInputElement | null = null;
	private page = new ProsePage();
	private sourceKind: PageSource = "code";

	private get htmlMode(): boolean {
		return this.htmlSourceElement !== null;
	}
	private htmlSourcePanel: HTMLDivElement | null = null;
	private htmlRenderMode = false;
	private htmlRenderedElement: HTMLDivElement | null = null;
	private htmlSourceElement: HTMLElementTagNameMap["tp-code-editor"] | null =
		null;
	private secondaryToolbarElement: HTMLElement | null = null;
	private imageFileInputElement: HTMLInputElement | null = null;
	private listButtonId = "";
	private listDropdownElement: TpDropdownElement | null = null;
	private markdownFileInputElement: HTMLInputElement | null = null;
	private mediaButtonId = "";
	private mediaDropdownElement: TpDropdownElement | null = null;
	private audioFileInputElement: HTMLInputElement | null = null;
	private searchClearButtonElement: HTMLElement | null = null;
	private searchControlElement: HTMLElement | null = null;
	private searchInputElement: HTMLInputElement | null = null;
	private surfaceElement: HTMLDivElement | null = null;
	private tableDropdownElement: TpDropdownElement | null = null;
	private toolbarElement: HTMLElement | null = null;
	private emojiPickerDropdownElement: TpDropdownElement | null = null;
	private iconPickerDropdownElement: TpDropdownElement | null = null;
	private symbolPickerDropdownElement: TpDropdownElement | null = null;
	private tableButtonId = "";
	private typeButtonId = "";
	private markupDropdown: TpDropdownElement | null = null;
	private componentDropdown: TpDropdownElement | null = null;
	private typeDropdownElement: TpDropdownElement | null = null;
	private videoFileInputElement: HTMLInputElement | null = null;
	private selectedTableColumns = 3;
	private selectedTableRows = 3;
	private internalValueUpdate = false;
	private initialHTML = "";
	private srcLoadToken = 0;

	public static get observedAttributes(): string[] {
		return [
			...TpRenderable.observedAttributes,
			"placeholder",
			"readonly",
			"src",
			"value",
		];
	}

	public get value(): string {
		return this.getHTML();
	}

	public set value(value: string) {
		this.setHTML(value);
	}

	public get placeholder(): string {
		return this.getStringAttribute("placeholder", "Type your prose...");
	}

	public set placeholder(value: string) {
		this.setStringAttribute("placeholder", value);
	}

	public get readonly(): boolean {
		return this.getBooleanAttribute("readonly");
	}

	public set readonly(value: boolean) {
		this.setBooleanAttribute("readonly", value);
	}

	public get src(): string {
		return this.getAttribute("src") ?? "";
	}

	public set src(value: string) {
		if (value.trim() === "") {
			this.removeAttribute("src");
			return;
		}

		this.setAttribute("src", value);
	}

	protected connectedCallback(): void {
		super.connectedCallback();

		if (this.editorView !== null) {
			return;
		}

		this.initialHTML =
			this.getAttribute("value") ??
			this.querySelector(componentScriptSelector(this))?.textContent ??
			this.innerHTML.trim();
		this.render();
		this.createEditor(this.readBody(this.initialHTML));
		this.syncPageStyles();
		if (this.src.trim() !== "") {
			void this.loadSrcDocument();
		}
	}

	public disconnectedCallback(): void {
		this.exportDialog?.close();
		this.editorView?.destroy();
		this.editorView = null;
		this.fileDropdownElement = null;
		this.formatDropdownElement = null;
		this.htmlDropdownElement = null;
		this.htmlFileInputElement = null;
		this.htmlRenderedElement = null;
		this.htmlSourceElement = null;
		this.htmlSourcePanel = null;
		this.htmlRenderMode = false;
		this.secondaryToolbarElement = null;
		this.listDropdownElement = null;
		this.markdownFileInputElement = null;
		this.mediaDropdownElement = null;
		this.emojiPickerDropdownElement = null;
		this.iconPickerDropdownElement = null;
		this.symbolPickerDropdownElement = null;
		this.searchClearButtonElement = null;
		this.searchControlElement = null;
		this.searchInputElement = null;
		this.surfaceElement = null;
		this.tableDropdownElement = null;
		this.toolbarElement = null;
		this.markupDropdown = null;
		this.componentDropdown = null;
		this.typeDropdownElement = null;
	}

	protected attributeChangedCallback(
		name: string,
		oldValue: string | null,
		newValue: string | null,
	): void {
		if (oldValue === newValue) {
			return;
		}

		if (name === "value" && !this.internalValueUpdate) {
			const body = this.readBody(newValue ?? "");
			this.replaceDocument(body);
			this.syncHTMLSurfaces(body);
			return;
		}

		if (name === "readonly") {
			this.editorView?.setProps({ editable: () => !this.readonly });
			this.syncSourceReadonly();
			for (const field of this.querySelectorAll(
				".tp-prose-editor-math-block > tp-mathfield",
			))
				field.toggleAttribute("readonly", this.readonly);
			return;
		}

		if (name === "placeholder") {
			this.syncPlaceholder();
			return;
		}

		if (name === "src" && this.isConnected) {
			void this.loadSrcDocument();
		}
	}

	/**
	 * @summary Focuses the active editing surface, forwarding optional browser FocusOptions.
	 */
	public focus(options?: FocusOptions): void {
		if (this.htmlSourceElement) {
			this.htmlSourceElement.focus();
			return;
		}
		if (this.htmlRenderMode) {
			this.htmlRenderedElement?.focus(options);
			return;
		}

		if (options !== undefined) {
			this.editorView?.dom.focus(options);
			return;
		}

		this.editorView?.focus();
	}

	/** Converts the document to one of the five markup languages, preferring native syntax. */
	public async getMarkup(
		language: MarkupBlockLanguage = "html",
	): Promise<string> {
		if (!proseMarkupFormats.some((format) => format.language === language))
			throw new TypeError("Unsupported markup language");
		if (language === "html") return this.getHTML();
		const root = document.createElement("div");
		if (this.editorView && !this.htmlMode && !this.htmlRenderMode)
			root.append(
				DOMSerializer.fromSchema(schema).serializeFragment(
					this.editorView.state.doc.content,
				),
			);
		else root.innerHTML = this.getHTML();
		for (const block of root.querySelectorAll<HTMLElement>(
			"[data-tp-prose-editor-markdown-block]",
		)) {
			const rendered = document.createElement("div");
			await this.renderMarkupInto(
				block.dataset.markdown ?? "",
				normalizeMarkupBlockLanguage(block.dataset.language),
				rendered,
			);
			block.replaceWith(...rendered.childNodes);
		}
		return htmlToMarkup(root.innerHTML, language);
	}
	/** Saves the document in the requested markup language. */
	async downloadMarkup(language: MarkupBlockLanguage): Promise<void> {
		if (language === "html") return this.downloadHTMLAs();
		const format = proseMarkupFormats.find(
			(format) => format.language === language,
		);
		if (!format) return;
		const target = await chooseSaveTarget({
			suggestedName: `prose-editor.${format.extension}`,
			extension: `.${format.extension}`,
			mimeType: "text/plain",
			description: format.label,
		});
		if (!target) return;
		const source = await this.getMarkup(language);
		await saveBlob(
			new Blob([source], { type: "text/plain;charset=utf-8" }),
			target,
		);
	}

	/**
	 * @summary Returns the current HTML from the active source, rendered or rich-text mode; before initialization, returns the configured initial HTML.
	 */
	public getHTML(): string {
		if (this.htmlSourceElement && this.sourceKind === "code")
			return this.htmlSourceElement.getValue();

		if (this.editorView === null) {
			return this.getAttribute("value") ?? this.initialHTML;
		}

		return this.serializeDocument(this.editorView.state.doc);
	}

	/**
	 * @summary Replaces the document from HTML, synchronizes active source/rendered views and reflects the supplied text in value.
	 */
	public setHTML(value: string): void {
		value = this.readBody(value);
		this.replaceDocument(value);
		this.syncHTMLSurfaces(value);
		this.internalValueUpdate = true;
		this.setStringAttribute("value", value);
		this.internalValueUpdate = false;
	}

	private readBody(value: string): string {
		if (!isPage(value)) return value;
		this.finishHtmlCode(false);
		if (this.surfaceElement && !this.htmlRenderMode)
			this.surfaceElement.hidden = false;
		this.page = new ProsePage();
		return this.page.read(value);
	}

	private syncPageStyles(): void {
		if (this.surfaceElement)
			applyPageStyles(this.surfaceElement, this.page.css);
	}

	private getPageSource(kind: Exclude<PageSource, "code">): string {
		return this.htmlSourceElement && this.sourceKind === kind
			? this.htmlSourceElement.getValue()
			: this.page[kind];
	}

	private setPageSource(
		kind: Exclude<PageSource, "code">,
		value: string,
	): void {
		this.page[kind] = value;
		if (this.htmlSourceElement && this.sourceKind === kind) {
			this.htmlSourceElement.setInitialValue(value);
			this.htmlSourceElement.setValue(value);
		}
		if (kind === "css") this.syncPageStyles();
		if (this.htmlRenderMode) this.setHTMLRenderMode();
	}

	/** Returns the page stylesheet without its style tags. */
	public getCSS(): string {
		return this.getPageSource("css");
	}
	/** Replaces the page stylesheet and updates the scoped editing styles. */
	public setCSS(value: string): void {
		this.setPageSource("css", value);
	}
	/** Returns the page script without its script tags. */
	public getJavaScript(): string {
		return this.getPageSource("javascript");
	}
	/** Replaces the page script. It runs only in the isolated preview or exported page. */
	public setJavaScript(value: string): void {
		this.setPageSource("javascript", value);
	}
	/** Returns the head markup excluding the separately edited style and script. */
	public getHead(): string {
		return this.getPageSource("head");
	}
	/** Sets the title, metadata, links and other head markup. */
	public setHead(value: string): void {
		this.setPageSource("head", value);
	}
	/** Returns a complete HTML page with its head, stylesheet, body and scripts. */
	public getHTMLDocument(mode: "local" | "cdn" = "local"): string {
		return this.createHTMLDocument(this.getHTML(), mode);
	}

	/** Distribution root used by CDN exports, including its trailing slash. */
	public get cdnBase(): string {
		const value =
			this.getAttribute("cdn-base")?.trim() ||
			tpPackageCdn("@tp/tp-components");
		const url = new URL(value);
		if (!["https:", "http:"].includes(url.protocol))
			throw new TypeError("Invalid CDN base URL.");
		if (!url.pathname.endsWith("/")) url.pathname += "/";
		return url.href;
	}

	public set cdnBase(value: string) {
		this.setStringAttribute("cdn-base", value);
	}

	/** Collects the page assets and JavaScript modules in a single HTML file. */
	public async getStandaloneHTMLDocument(
		onDependencies?: StandaloneReport,
	): Promise<string> {
		const html = this.getHTMLDocument();
		const source = this.src.trim()
			? this.resolveSourceUrl(this.src).href
			: getComponentSourceBaseUrl(this);
		const base = getTpComponentModuleUrl("base");
		const runtime = new URL(
			base.endsWith(".ts") ? "../../../dist/" : "../../",
			base,
		);
		const { standalonePage } = await import("./prose-standalone.js");
		return standalonePage(html, source, runtime.href, onDependencies);
	}
	/** Loads a complete HTML page, replacing previous page resources. */
	public setHTMLDocument(value: string): void {
		this.finishHtmlCode(false);
		this.page = new ProsePage();
		const body = this.page.read(value);
		this.replaceDocument(body);
		this.syncHTMLSurfaces(body);
		this.internalValueUpdate = true;
		this.setStringAttribute("value", body);
		this.internalValueUpdate = false;
		if (!this.htmlRenderMode && this.surfaceElement)
			this.surfaceElement.hidden = false;
		this.updateToolbarState();
	}

	/**
	 * @summary Replaces the current selection with a table of rows by columns and focuses it. Returns false if no editor or valid table can be created.
	 */
	public insertTable(rows = 3, columns = 3): boolean {
		if (this.editorView === null) {
			return false;
		}

		const table = this.createTableNode(rows, columns);

		if (table === null) {
			return false;
		}

		const transaction = this.editorView.state.tr
			.replaceSelectionWith(table)
			.scrollIntoView();
		this.editorView.dispatch(transaction);
		this.editorView.focus();
		return true;
	}

	/**
	 * @summary Adds a row after the selected table row; returns true when the command applies, or false when unavailable for the current editor state.
	 */
	public addTableRowAfter(): boolean {
		return this.runTableCommand(addRowAfter);
	}

	/**
	 * @summary Adds a column after the selected table column; returns true when the command applies, or false when unavailable for the current editor state.
	 */
	public addTableColumnAfter(): boolean {
		return this.runTableCommand(addColumnAfter);
	}

	/**
	 * @summary Deletes the selected table row; returns true when the command applies, or false when unavailable for the current editor state.
	 */
	public deleteTableRow(): boolean {
		return this.runTableCommand(deleteRow);
	}

	/**
	 * @summary Deletes the selected table column; returns true when the command applies, or false when unavailable for the current editor state.
	 */
	public deleteTableColumn(): boolean {
		return this.runTableCommand(deleteColumn);
	}

	/**
	 * @summary Deletes the table containing the current selection; returns true when the command applies, or false when unavailable for the current editor state.
	 */
	public deleteTable(): boolean {
		return this.runTableCommand(deleteTable);
	}

	/**
	 * @summary Sets the search text and optional matching options on the rich-text editor; does nothing before initialization.
	 */
	public setSearchQuery(
		value: string,
		options: Omit<ConstructorParameters<typeof SearchQuery>[0], "search"> = {},
	): void {
		if (this.editorView === null) {
			return;
		}

		const query = new SearchQuery({ ...options, search: value });
		const transaction = setSearchState(this.editorView.state.tr, query);
		this.editorView.dispatch(transaction);
	}

	/**
	 * @summary Finds and selects the next matching text, optionally replacing the current query with value. Returns whether a match was selected.
	 */
	public findNext(value?: string): boolean {
		return this.findSearchMatch(value, "next");
	}

	/**
	 * @summary Finds and selects the previous matching text, optionally replacing the current query with value. Returns whether a match was selected.
	 */
	public findPrevious(value?: string): boolean {
		return this.findSearchMatch(value, "previous");
	}

	protected override render(): void {
		this.replaceChildren();

		if (this.id.trim() === "") {
			this.id = this.createToolbarId("root");
		}
		this.dataset.tpColorScope = "";
		this.dataset.tpThemeScope = "";

		if (this.fileButtonId === "") {
			this.fileButtonId = this.createToolbarId("files");
		}

		if (this.typeButtonId === "") {
			this.typeButtonId = this.createToolbarId("types");
		}

		if (this.formatButtonId === "") {
			this.formatButtonId = this.createToolbarId("format");
		}

		if (this.listButtonId === "") {
			this.listButtonId = this.createToolbarId("list");
		}

		if (this.tableButtonId === "") {
			this.tableButtonId = this.createToolbarId("table");
		}

		if (this.mediaButtonId === "") {
			this.mediaButtonId = this.createToolbarId("media");
		}

		if (this.htmlButtonId === "") {
			this.htmlButtonId = this.createToolbarId("html");
		}

		const tableGridCells = Array.from({ length: 6 }, (_, rowIndex) =>
			Array.from({ length: 6 }, (_, columnIndex) => {
				const rows = rowIndex + 1;
				const columns = columnIndex + 1;
				return `
          <button
            type="button"
            data-table-grid-cell
            data-table-rows="${String(rows)}"
            data-table-columns="${String(columns)}"
            aria-label="Insert ${String(rows)} by ${String(columns)} table"
          ></button>
        `;
			}).join(""),
		).join("");
		const menuLabel = (icon: string, label: string, library = ""): string => `
      <span data-tp-prose-editor-menu-label>
        <tp-icon${icon === "" ? "" : ` name="${icon}"`}${library === "" ? "" : ` library="${library}"`} aria-hidden="true"></tp-icon>
        <span>${label}</span>
      </span>
    `;
		const menuItem = (
			icon: string,
			label: string,
			attributes = "",
			library = "",
		): string =>
			`<li${attributes === "" ? "" : ` ${attributes}`}>${menuLabel(icon, label, library)}</li>`;
		const markupItems = `
                ${menuItem("file_type_asciidoc", "AsciiDoc", 'data-menu-command="insert-markup-asciidoc"', "languages")}
                ${menuItem("file_type_html", "HTML", 'data-menu-command="insert-markup-html"', "languages")}
                ${menuItem("file_type_latex", "LaTeX", 'data-menu-command="insert-markup-latex"', "languages")}
                ${menuItem("file_type_markdown", "Markdown", 'data-menu-command="insert-markup-markdown"', "languages")}
                ${menuItem("file_type_restructuredtext", "reStructuredText", 'data-menu-command="insert-markup-restructuredtext"', "languages")}
`;
		const headingItems = Array.from({ length: 6 }, (_, index) => index + 1)
			.map(
				(level) => `
        <li data-menu-command="format-header-${String(level)}" title="Heading ${String(level)}">
          <tp-icon name="format-header-${String(level)}" label="Heading ${String(level)}"></tp-icon>
        </li>
      `,
			)
			.join("");

		const toolbar = document.createElement("tp-toolbar");
		toolbar.dataset.tpProseEditorToolbar = "";
		toolbar.setAttribute("placement", "top");
		toolbar.innerHTML = `
      <tp-icon-button section="start" name="menu" label="${this.hasAttribute("data-toolbar-collapsed") ? "Restore toolbar" : "Minimize toolbar"}" data-toolbar-toggle aria-expanded="${!this.hasAttribute("data-toolbar-collapsed")}" data-help-description="Minimize or restore all editing tools."></tp-icon-button>
      <tp-icon-button section="start" id="${this.fileButtonId}" name="file" label="Files" data-command="files" aria-haspopup="menu" aria-expanded="false"></tp-icon-button>
      <tp-dropdown section="start" data-tp-prose-editor-file-dropdown anchor="#${this.fileButtonId}" placement="bottom" offset="var(--tp-prose-editor-menu-offset)" outside-click>
        <tp-menu data-tp-prose-editor-file-menu>
          <ul>
            <li>${menuLabel("file-import", "Import")}<ul>
              ${proseMarkupFormats.map((format) => menuItem(format.icon, format.label, `data-file-action="${format.language === "html" ? "load-html" : `import-${format.language}`}"`, "languages")).join("")}
            </ul></li>
            <li>${menuLabel("file-upload-as", "Export as")}<ul>
              ${proseMarkupFormats
								.map((format) =>
									format.language === "html"
										? `<li>${menuLabel(format.icon, "HTML", "languages")}<ul>
                    ${menuItem("file", "Local", 'data-file-action="save-html-as"')}
                    ${menuItem("link", "CDN", 'data-file-action="save-html-cdn"')}
                    ${menuItem("file-download", "Standalone", 'data-file-action="save-html-standalone"')}
                  </ul></li>`
										: menuItem(
												format.icon,
												format.label,
												`data-file-action="export-${format.language}"`,
												"languages",
											),
								)
								.join("")}
            </ul></li>
          </ul>
        </tp-menu>
      </tp-dropdown>
      <input section="start" type="file" accept=".html,.htm,text/html" data-tp-prose-editor-html-file hidden />
      <input section="start" type="file" accept=".md,.markdown,text/markdown,text/plain" data-tp-prose-editor-markdown-file hidden />
      <input section="start" type="file" accept="image/*" data-tp-prose-editor-image-file hidden />
      <input section="start" type="file" accept="video/*" data-tp-prose-editor-video-file hidden />
      <input section="start" type="file" accept="audio/*" data-tp-prose-editor-audio-file hidden />
      <span section="start" data-tp-prose-editor-separator aria-hidden="true"></span>
      <tp-icon-button section="start" id="${this.typeButtonId}" name="format-title" label="Types" data-command="types" aria-haspopup="menu" aria-expanded="false"></tp-icon-button>
      <tp-dropdown section="start" data-tp-prose-editor-type-dropdown anchor="#${this.typeButtonId}" placement="bottom" offset="var(--tp-prose-editor-menu-offset)" outside-click>
        <tp-menu data-tp-prose-editor-menu data-menu-kind="type">
          <ul>
            ${menuItem(layoutIcon, "Layout…", 'data-menu-command="layout"')}
            ${menuItem("paragraph", "Paragraph", 'data-menu-command="format-text"')}
            ${menuItem("format-quote-open", "Blockquote", 'data-menu-command="format-quote-open"')}
            <li>${menuLabel("format-heading-hash", "Headings")}<ul data-tp-prose-editor-horizontal-submenu>${headingItems}</ul></li>
            ${menuItem("code-block", "Code block", 'data-menu-command="format-code-block"')}
            ${menuItem("function-block", "Math block", 'data-menu-command="insert-math-block"')}
            <li>${menuLabel("text-block", "Markup block")}
              <ul>
                ${markupItems}
              </ul>
            </li>
            ${menuItem("horizontal-line", "Horizontal rule", 'data-menu-command="insert-horizontal-rule"')}
          </ul>
        </tp-menu>
      </tp-dropdown>
      <tp-icon-button section="start" id="${this.id}-components-button" library="tp" name="logo-tp" label="TP components" data-command="components" aria-haspopup="menu" aria-expanded="false"></tp-icon-button>
      <tp-dropdown section="start" data-tp-prose-editor-components-dropdown anchor="#${this.id}-components-button" placement="bottom" offset="var(--tp-prose-editor-menu-offset)" outside-click>
        <tp-menu data-tp-prose-editor-menu data-menu-kind="components">
          <ul>
            ${menuItem("logo-tp", "Edit component…", "data-edit-component")}
            ${componentGroups.map(({ label, tags }) => `<li>${menuLabel(tags[0]?.slice(3) ?? "", label, "components")}<ul>${tags.map((tag) => menuItem(tag.slice(3), tag, `data-insert-component="${tag}"`, "components")).join("")}</ul></li>`).join("")}
          </ul>
        </tp-menu>
      </tp-dropdown>
      <span section="start" data-tp-prose-editor-separator aria-hidden="true"></span>
      <tp-icon-button section="start" id="${this.formatButtonId}" name="letter-f" label="Format" data-command="format" aria-haspopup="menu" aria-expanded="false"></tp-icon-button>
      <tp-dropdown section="start" data-tp-prose-editor-format-dropdown anchor="#${this.formatButtonId}" placement="bottom" offset="var(--tp-prose-editor-menu-offset)" outside-click>
        <tp-menu data-tp-prose-editor-menu data-menu-kind="format">
          <ul>
            ${menuItem("format-bold", "Bold", 'data-menu-command="format-bold"')}
            ${menuItem("format-italic", "Italic", 'data-menu-command="format-italic"')}
            ${menuItem("format-underline", "Underline", 'data-menu-command="format-underline"')}
            ${menuItem("format-strikethrough", "Strikethrough", 'data-menu-command="format-strikethrough"')}
            ${menuItem("format-subscript", "Subscript", 'data-menu-command="format-subscript"')}
            ${menuItem("format-superscript", "Superscript", 'data-menu-command="format-superscript"')}
            ${menuItem("format-code", "Code", 'data-menu-command="format-code"')}
            ${menuItem("function", "Math", 'data-menu-command="format-math"')}
            ${menuItem("link", "Link", 'data-menu-command="link"')}
          </ul>
        </tp-menu>
      </tp-dropdown>
      <tp-icon-button section="start" id="${this.listButtonId}" name="list-down" label="List" data-command="list" aria-haspopup="menu" aria-expanded="false"></tp-icon-button>
      <tp-dropdown section="start" data-tp-prose-editor-list-dropdown anchor="#${this.listButtonId}" placement="bottom" offset="var(--tp-prose-editor-menu-offset)" outside-click>
        <tp-menu data-tp-prose-editor-menu data-menu-kind="list">
          <ul>
            ${menuItem("format-list-bulleted", "Unordered list", 'data-menu-command="format-list-bulleted"')}
            ${menuItem("format-list-numbered", "Ordered list", 'data-menu-command="format-list-numbered"')}
            ${menuItem("plus", "Add list item", 'data-menu-command="insert-list-item"')}
            ${menuItem("format-list-text", "Definition list", 'data-menu-command="format-list-text"')}
          </ul>
        </tp-menu>
      </tp-dropdown>
      <tp-icon-button section="start" id="${this.tableButtonId}" name="table" label="Table" data-command="insert-table" aria-haspopup="menu" aria-expanded="false"></tp-icon-button>
      <tp-dropdown section="start" data-tp-prose-editor-table-dropdown anchor="#${this.tableButtonId}" placement="bottom" offset="var(--tp-prose-editor-menu-offset)" outside-click>
        <tp-menu data-tp-prose-editor-table-menu>
          <ul>
            <li data-table-picker>
              ${menuLabel("table-settings", "Insert table")}
              <ul data-tp-prose-editor-table-picker-submenu>
                <li data-table-picker-content>
                  <div data-tp-prose-editor-table-picker>
                    <output data-tp-prose-editor-table-picker-size>${String(this.selectedTableRows)} x ${String(this.selectedTableColumns)}</output>
                    <div data-tp-prose-editor-table-picker-grid role="grid" aria-label="Table size">
                      ${tableGridCells}
                    </div>
                  </div>
                </li>
              </ul>
            </li>
            ${menuItem("text-short", "Add caption", 'data-table-action="add-caption"')}
            ${menuItem("table-row-plus-after", "Insert row", 'data-table-action="add-row"')}
            ${menuItem("table-column-plus-after", "Insert column", 'data-table-action="add-column"')}
            <li data-tp-menu-divider aria-disabled="true"></li>
            ${menuItem("table-row-remove", "Delete row", 'data-table-action="delete-row"')}
            ${menuItem("table-column-remove", "Delete column", 'data-table-action="delete-column"')}
            ${menuItem("table-remove", "Delete table", 'data-table-action="delete-table"')}
          </ul>
        </tp-menu>
      </tp-dropdown>
      <tp-icon-button section="start" id="${this.mediaButtonId}" name="multimedia" label="Medias" data-command="media" aria-haspopup="menu" aria-expanded="false"></tp-icon-button>
      <tp-dropdown section="start" data-tp-prose-editor-media-dropdown anchor="#${this.mediaButtonId}" placement="bottom" offset="var(--tp-prose-editor-menu-offset)" outside-click>
        <tp-menu data-tp-prose-editor-menu data-menu-kind="media">
          <ul>
            ${menuItem("image-plus", "Image", 'data-menu-command="insert-image"')}
            ${menuItem("video-plus", "Video", 'data-menu-command="insert-video"')}
            ${menuItem("music-note-plus", "Audio", 'data-menu-command="insert-audio"')}
          </ul>
        </tp-menu>
      </tp-dropdown>
      <tp-icon-button section="start" id="${this.id}-emoji-picker-button" name="emoticon-happy-outline" label="Emoji" data-command="emoji-picker" aria-haspopup="dialog" aria-expanded="false"></tp-icon-button>
      <tp-dropdown section="start" data-tp-prose-editor-emoji-picker-dropdown anchor="#${this.id}-emoji-picker-button" placement="bottom" offset="var(--tp-prose-editor-menu-offset)" outside-click>
        <tp-emoji-picker compact filter="face"></tp-emoji-picker>
      </tp-dropdown>
      <tp-icon-button section="start" id="${this.id}-icon-picker-button" name="shapes" label="Icon" data-command="icon-picker" aria-haspopup="dialog" aria-expanded="false"></tp-icon-button>
      <tp-dropdown section="start" data-tp-prose-editor-icon-picker-dropdown anchor="#${this.id}-icon-picker-button" placement="bottom" offset="var(--tp-prose-editor-menu-offset)" outside-click>
        <button type="button" data-apply-icon hidden>Apply to selected icon</button>
        <tp-icon-picker compact copy="tp-icon"></tp-icon-picker>
      </tp-dropdown>
      <tp-icon-button section="start" id="${this.id}-symbol-picker-button" name="symbol" label="Symbol" data-command="symbol-picker" aria-haspopup="dialog" aria-expanded="false"></tp-icon-button>
      <tp-dropdown section="start" data-tp-prose-editor-symbol-picker-dropdown anchor="#${this.id}-symbol-picker-button" placement="bottom" offset="var(--tp-prose-editor-menu-offset)" outside-click>
        <tp-symbol-picker compact></tp-symbol-picker>
      </tp-dropdown>
      <span section="center" data-tp-prose-editor-separator data-tp-prose-editor-center-boundary="start" aria-hidden="true"></span>
      <tp-icon-button section="center" name="undo" label="Undo" data-command="undo"></tp-icon-button>
      <tp-icon-button section="center" name="redo" label="Redo" data-command="redo"></tp-icon-button>
      <span section="center" data-tp-prose-editor-separator aria-hidden="true"></span>
      <tp-icon-button section="center" name="copy" label="Copy" data-command="copy"></tp-icon-button>
      <tp-icon-button section="center" name="cut" label="Cut" data-command="cut"></tp-icon-button>
      <tp-icon-button section="center" name="paste" label="Paste" data-command="paste"></tp-icon-button>
      <tp-icon-button section="center" name="select-all" label="Select all" data-command="select-all"></tp-icon-button>
      <span section="center" data-tp-prose-editor-separator aria-hidden="true"></span>
      <tp-icon-button section="center" name="format-clear" label="Clear formatting" data-command="format-clear"></tp-icon-button>
      <tp-icon-button section="center" name="file-tree" label="Show HTML structure" data-command="structure" aria-pressed="false"></tp-icon-button>
      <tp-icon-button section="center" id="${this.htmlButtonId}" name="language-html" label="HTML" data-command="html" aria-haspopup="menu" aria-expanded="false"></tp-icon-button>
      <tp-dropdown section="center" data-tp-prose-editor-html-dropdown anchor="#${this.htmlButtonId}" placement="bottom" offset="var(--tp-prose-editor-menu-offset)" outside-click>
        <tp-menu data-tp-prose-editor-menu data-menu-kind="html">
          <ul>
            ${menuItem("application-edit-outline", "Editor", 'data-html-action="editor"')}
            ${menuItem("cellphone-screenshot", "Rendered HTML", 'data-html-action="render"')}
            ${menuItem("code", "HTML code", 'data-html-action="code"')}
            ${menuItem("language-css", "CSS styles", 'data-html-action="css"')}
            ${menuItem("language-javascript", "JavaScript", 'data-html-action="javascript"')}
            ${menuItem("cog", "Head", 'data-html-action="head"')}
          </ul>
        </tp-menu>
      </tp-dropdown>
      <span section="center" data-tp-prose-editor-separator data-tp-prose-editor-center-boundary="end" aria-hidden="true"></span>
      <tp-icon-button section="end" name="search" label="Search" data-command="search"></tp-icon-button>
      <span section="end" data-tp-prose-editor-search-control hidden>
        <input type="search" data-tp-prose-editor-search-input hidden aria-label="Search text" />
        <tp-icon-button name="close" size="xs" label="Clear search" data-tp-prose-editor-search-clear></tp-icon-button>
      </span>
      <tp-icon-button section="end" name="dots-vertical" label="More formatting tools" data-command="more" aria-pressed="false"></tp-icon-button>
      <tp-fullscreen section="end" anchor="#${this.id}"></tp-fullscreen>
      <tp-color section="end" anchor="#${this.id}"></tp-color>
      <tp-theme section="end" anchor="#${this.id}"></tp-theme>
    `;
		const secondaryToolbar = document.createElement("tp-toolbar");
		secondaryToolbar.dataset.tpProseEditorSecondaryToolbar = "";
		secondaryToolbar.setAttribute("placement", "top");
		secondaryToolbar.hidden = true;
		secondaryToolbar.innerHTML = `
      <tp-icon-button section="start" name="paragraph" label="Paragraph" data-command="format-text"></tp-icon-button>
      <tp-icon-button section="start" name="format-quote-open" label="Blockquote" data-command="format-quote-open"></tp-icon-button>
      <tp-icon-button section="start" name="format-header-1" label="Heading 1" data-command="format-header-1"></tp-icon-button>
      <tp-icon-button section="start" name="format-header-2" label="Heading 2" data-command="format-header-2"></tp-icon-button>
      <tp-icon-button section="start" name="format-header-3" label="Heading 3" data-command="format-header-3"></tp-icon-button>
      <tp-icon-button section="start" name="code-block" label="Code block" data-command="format-code-block"></tp-icon-button>
      <tp-icon-button section="start" name="function-block" label="Math block" data-command="insert-math-block"></tp-icon-button>
      <tp-icon-button section="start" id="${this.id}-markup-button" name="text-block" label="Markup block" data-command="markup" aria-haspopup="menu" aria-expanded="false"></tp-icon-button>
      <tp-dropdown section="start" data-tp-prose-editor-markup-dropdown anchor="#${this.id}-markup-button" placement="bottom" offset="var(--tp-prose-editor-menu-offset)" outside-click>
        <tp-menu data-tp-prose-editor-menu data-menu-kind="markup"><ul>${markupItems}</ul></tp-menu>
      </tp-dropdown>
      <tp-icon-button section="start" name="horizontal-line" label="Horizontal rule" data-command="insert-horizontal-rule"></tp-icon-button>
      <span section="center" data-tp-prose-editor-separator data-tp-prose-editor-center-boundary="start" aria-hidden="true"></span>
      <tp-icon-button section="center" name="format-list-bulleted" label="Unordered list" data-command="format-list-bulleted"></tp-icon-button>
      <tp-icon-button section="center" name="format-list-numbered" label="Ordered list" data-command="format-list-numbered"></tp-icon-button>
      <tp-icon-button section="center" name="format-list-text" label="Definition list" data-command="format-list-text"></tp-icon-button>
      <span section="center" data-tp-prose-editor-separator aria-hidden="true"></span>
      <tp-icon-button section="center" name="image-plus" label="Image" data-command="insert-image"></tp-icon-button>
      <tp-icon-button section="center" name="video-plus" label="Video" data-command="insert-video"></tp-icon-button>
      <tp-icon-button section="center" name="music-note-plus" label="Audio" data-command="insert-audio"></tp-icon-button>
      <span section="center" data-tp-prose-editor-separator data-tp-prose-editor-center-boundary="end" aria-hidden="true"></span>
      <tp-icon-button section="end" name="format-bold" label="Bold" data-command="format-bold"></tp-icon-button>
      <tp-icon-button section="end" name="format-italic" label="Italic" data-command="format-italic"></tp-icon-button>
      <tp-icon-button section="end" name="format-underline" label="Underline" data-command="format-underline"></tp-icon-button>
      <tp-icon-button section="end" name="format-strikethrough" label="Strikethrough" data-command="format-strikethrough"></tp-icon-button>
      <tp-icon-button section="end" name="format-subscript" label="Subscript" data-command="format-subscript"></tp-icon-button>
      <tp-icon-button section="end" name="format-superscript" label="Superscript" data-command="format-superscript"></tp-icon-button>
      <tp-icon-button section="end" name="format-code" label="Code" data-command="format-code"></tp-icon-button>
      <tp-icon-button section="end" name="function" label="Math" data-command="format-math"></tp-icon-button>
      <tp-icon-button section="end" name="link" label="Link" data-command="link"></tp-icon-button>
    `;
		this.toggleToolbarAction = () => {
			const collapsed = this.toggleAttribute("data-toolbar-collapsed");
			const toggle = toolbar.querySelector("[data-toolbar-toggle]");
			toggle?.setAttribute(
				"label",
				collapsed ? "Restore toolbar" : "Minimize toolbar",
			);
			toggle?.setAttribute("aria-expanded", String(!collapsed));
			if (collapsed) {
				for (const dropdown of this.querySelectorAll<TpDropdownElement>(
					"tp-dropdown",
				))
					dropdown.hide();
			}
		};
		toolbar
			.querySelector("[data-toolbar-toggle]")
			?.addEventListener("click", () => {
				void this.toggleToolbar();
			});
		toolbar.addEventListener("mousedown", this.handleToolbarMouseDown);
		secondaryToolbar.addEventListener("mousedown", this.handleToolbarMouseDown);
		toolbar.addEventListener("click", this.handleToolbarClick);
		secondaryToolbar.addEventListener("click", this.handleToolbarClick);
		toolbar.addEventListener("tp-menu-item-select", this.handleMenuItemSelect);
		secondaryToolbar.addEventListener(
			"tp-menu-item-select",
			this.handleMenuItemSelect,
		);
		const menuElements = [
			...toolbar.querySelectorAll<HTMLElement>(
				"[data-tp-prose-editor-menu], [data-tp-prose-editor-file-menu]",
			),
			...secondaryToolbar.querySelectorAll<HTMLElement>(
				"[data-tp-prose-editor-menu], [data-tp-prose-editor-file-menu]",
			),
		];
		for (const menu of menuElements) {
			menu.addEventListener("keydown", this.handleGenericMenuKeydown);
		}
		const searchInput = toolbar.querySelector<HTMLInputElement>(
			"[data-tp-prose-editor-search-input]",
		);
		searchInput?.addEventListener("input", this.handleSearchInput);
		searchInput?.addEventListener("keydown", this.handleSearchInputKeydown);
		const searchControl = toolbar.querySelector<HTMLElement>(
			"[data-tp-prose-editor-search-control]",
		);
		const searchClearButton = toolbar.querySelector<HTMLElement>(
			"[data-tp-prose-editor-search-clear]",
		);
		searchClearButton?.addEventListener("click", this.handleSearchClearClick);
		const fileDropdown = toolbar.querySelector<TpDropdownElement>(
			"[data-tp-prose-editor-file-dropdown]",
		);
		fileDropdown?.addEventListener(
			"tp-dropdown-toggle",
			this.handleFileDropdownToggle,
		);
		this.markupDropdown = secondaryToolbar.querySelector<TpDropdownElement>(
			"[data-tp-prose-editor-markup-dropdown]",
		);
		this.markupDropdown?.addEventListener("tp-dropdown-toggle", () =>
			this.syncDropdownButton("markup", this.markupDropdown),
		);
		this.componentDropdown = toolbar.querySelector<TpDropdownElement>(
			"[data-tp-prose-editor-components-dropdown]",
		);
		this.componentDropdown?.addEventListener("tp-dropdown-toggle", () =>
			this.syncDropdownButton("components", this.componentDropdown),
		);
		const typeDropdown = toolbar.querySelector<TpDropdownElement>(
			"[data-tp-prose-editor-type-dropdown]",
		);
		typeDropdown?.addEventListener(
			"tp-dropdown-toggle",
			this.handleTypeDropdownToggle,
		);
		const formatDropdown = toolbar.querySelector<TpDropdownElement>(
			"[data-tp-prose-editor-format-dropdown]",
		);
		formatDropdown?.addEventListener(
			"tp-dropdown-toggle",
			this.handleFormatDropdownToggle,
		);
		const htmlDropdown = toolbar.querySelector<TpDropdownElement>(
			"[data-tp-prose-editor-html-dropdown]",
		);
		htmlDropdown?.addEventListener(
			"tp-dropdown-toggle",
			this.handleHTMLDropdownToggle,
		);
		const listDropdown = toolbar.querySelector<TpDropdownElement>(
			"[data-tp-prose-editor-list-dropdown]",
		);
		listDropdown?.addEventListener(
			"tp-dropdown-toggle",
			this.handleListDropdownToggle,
		);
		const tableDropdown = toolbar.querySelector<TpDropdownElement>(
			"[data-tp-prose-editor-table-dropdown]",
		);
		const tableMenu = toolbar.querySelector<HTMLElement>(
			"[data-tp-prose-editor-table-menu]",
		);
		tableMenu?.addEventListener("keydown", this.handleTableMenuKeydown);
		tableMenu?.addEventListener(
			"pointerover",
			this.handleTablePickerPointerOver,
		);
		tableMenu?.addEventListener("click", this.handleTablePickerClick, {
			capture: true,
		});
		tableDropdown?.addEventListener(
			"tp-dropdown-toggle",
			this.handleTableDropdownToggle,
		);
		const mediaDropdown = toolbar.querySelector<TpDropdownElement>(
			"[data-tp-prose-editor-media-dropdown]",
		);
		mediaDropdown?.addEventListener(
			"tp-dropdown-toggle",
			this.handleMediaDropdownToggle,
		);
		const emojiPickerDropdown = toolbar.querySelector<TpDropdownElement>(
			"[data-tp-prose-editor-emoji-picker-dropdown]",
		);
		const iconPickerDropdown = toolbar.querySelector<TpDropdownElement>(
			"[data-tp-prose-editor-icon-picker-dropdown]",
		);
		const symbolPickerDropdown = toolbar.querySelector<TpDropdownElement>(
			"[data-tp-prose-editor-symbol-picker-dropdown]",
		);
		emojiPickerDropdown
			?.querySelector("tp-emoji-picker")
			?.addEventListener(
				"tp-emoji-picker-select",
				this.handleEmojiPickerSelect,
			);
		iconPickerDropdown
			?.querySelector("[data-apply-icon]")
			?.addEventListener("click", () => this.applySelectedIconOptions());
		iconPickerDropdown
			?.querySelector("tp-icon-picker")
			?.addEventListener("tp-icon-picker-select", this.handleIconPickerSelect);
		symbolPickerDropdown
			?.querySelector("tp-symbol-picker")
			?.addEventListener(
				"tp-symbol-picker-select",
				this.handleSymbolPickerSelect,
			);
		const htmlFileInput = toolbar.querySelector<HTMLInputElement>(
			"[data-tp-prose-editor-html-file]",
		);
		htmlFileInput?.addEventListener("change", this.handleHtmlFileChange);
		const markdownFileInput = toolbar.querySelector<HTMLInputElement>(
			"[data-tp-prose-editor-markdown-file]",
		);
		markdownFileInput?.addEventListener(
			"change",
			this.handleMarkdownFileChange,
		);
		const imageFileInput = toolbar.querySelector<HTMLInputElement>(
			"[data-tp-prose-editor-image-file]",
		);
		imageFileInput?.addEventListener("change", this.handleImageFileChange);
		const videoFileInput = toolbar.querySelector<HTMLInputElement>(
			"[data-tp-prose-editor-video-file]",
		);
		videoFileInput?.addEventListener("change", this.handleVideoFileChange);
		const audioFileInput = toolbar.querySelector<HTMLInputElement>(
			"[data-tp-prose-editor-audio-file]",
		);
		audioFileInput?.addEventListener("change", this.handleAudioFileChange);

		const surface = document.createElement("div");
		surface.dataset.tpProseEditorSurface = "";
		const htmlSource = document.createElement("div");
		htmlSource.dataset.tpProseEditorHtmlSource = "";
		htmlSource.hidden = true;
		const htmlRendered = document.createElement("div");
		htmlRendered.dataset.tpProseEditorHtmlRendered = "";
		htmlRendered.hidden = true;
		htmlRendered.tabIndex = -1;

		this.toolbarElement = toolbar;
		this.fileDropdownElement = fileDropdown;
		this.formatDropdownElement = formatDropdown;
		this.htmlDropdownElement = htmlDropdown;
		this.htmlFileInputElement = htmlFileInput;
		this.imageFileInputElement = imageFileInput;
		this.listDropdownElement = listDropdown;
		this.markdownFileInputElement = markdownFileInput;
		this.mediaDropdownElement = mediaDropdown;
		this.emojiPickerDropdownElement = emojiPickerDropdown;
		this.iconPickerDropdownElement = iconPickerDropdown;
		this.symbolPickerDropdownElement = symbolPickerDropdown;
		this.audioFileInputElement = audioFileInput;
		this.searchClearButtonElement = searchClearButton;
		this.searchControlElement = searchControl;
		this.searchInputElement = searchInput;
		this.secondaryToolbarElement = secondaryToolbar;
		this.surfaceElement = surface;
		this.tableDropdownElement = tableDropdown;
		this.htmlRenderedElement = htmlRendered;
		this.htmlSourcePanel = htmlSource;
		this.typeDropdownElement = typeDropdown;
		this.videoFileInputElement = videoFileInput;
		this.append(toolbar, secondaryToolbar, surface, htmlSource, htmlRendered);
	}

	private createToolbarId(name: string): string {
		TpProseEditor.nextId += 1;
		return `tp-prose-editor-${name}-${String(TpProseEditor.nextId)}`;
	}

	private createEditor(value: string): void {
		if (this.surfaceElement === null) {
			return;
		}

		const view = new EditorView(this.surfaceElement, {
			state: EditorState.create({
				doc: this.parseHTML(value),
				plugins: [
					history(),
					searchPlugin(),
					columnResizing({ View: CaptionedTableView }),
					tableEditing(),
					keymap({
						"Mod-b": toggleMark(getMarkType("strong")),
						"Mod-i": toggleMark(getMarkType("em")),
						"Mod-`": toggleMark(getMarkType("code")),
						"Mod-z": undo,
						"Mod-y": redo,
						"Shift-Mod-z": redo,
						"Alt-Enter": () => this.exitContainer(),
						"Shift-Alt-Enter": () => this.exitContainer("before"),
						Enter: chainCommands(
							this.exitDefinitionListPlaceholder,
							this.insertDefinitionPairAfterDescription,
							splitListItem(getNodeType("list_item")),
						),
						Tab: goToNextCell(1),
						"Shift-Tab": goToNextCell(-1),
					}),
					keymap(baseKeymap),
				],
			}),
			dispatchTransaction: (transaction: Transaction): void => {
				let nextState = view.state.apply(transaction);
				if (this.requiresTrailingEditableBlock(nextState.doc.lastChild)) {
					const paragraph = getNodeType("paragraph").createAndFill();
					if (paragraph !== null) {
						const trailingTransaction = nextState.tr
							.insert(nextState.doc.content.size, paragraph)
							.setMeta("addToHistory", false);
						nextState = nextState.apply(trailingTransaction);
					}
				}
				view.updateState(nextState);
				this.syncPlaceholder(view);

				if (transaction.docChanged) {
					this.dispatchInputEvent();
				}

				this.updateToolbarState();
			},
			editable: () => !this.readonly,
			nodeViews: {
				paragraph: (node) => {
					const dom = document.createElement("p");
					for (const [name, value] of Object.entries(node.attrs.attributes)) {
						if (name !== "contenteditable")
							dom.setAttribute(name, String(value));
					}
					return { dom, contentDOM: dom };
				},
				video: (node) => {
					const dom = DOMSerializer.fromSchema(schema).serializeNode(
						node,
					) as HTMLElement;
					const video =
						dom instanceof HTMLVideoElement ? dom : dom.querySelector("video");
					if (video && !this.readonly) {
						video.autoplay = false;
						video.setAttribute("inert", "");
					}
					return { dom };
				},
				audio: (node: ProseMirrorNode): NodeView =>
					this.createAudioNodeView(node),
				code_block: (
					node: ProseMirrorNode,
					view: EditorView,
					getPos: (() => number | undefined) | boolean,
				): NodeView => this.createCodeBlockNodeView(node, view, getPos),
				layout: (node) => {
					const layout = layoutView(node);
					if (!this.readonly && layout.dom instanceof HTMLDetailsElement)
						layout.dom.open = true;
					return layout;
				},
				button_label: (node) =>
					this.readonly ? layoutView(node) : editableButton(node),
				tp_icon: (node) => {
					const icon = DOMSerializer.fromSchema(node.type.schema).serializeNode(
						node,
					);
					if (!(icon instanceof HTMLElement))
						return { dom: document.createElement("span") };
					if (this.readonly || icon.nodeName !== "TP-ICON-BUTTON")
						return { dom: icon };
					const dom = document.createElement("span");
					dom.dataset.tpProseEditorWidget = "";
					dom.title = "Double-click to edit tp-icon-button";
					dom.append(icon);
					return { dom, ignoreMutation: () => true };
				},
				custom_inline: (node: ProseMirrorNode): NodeView =>
					this.createCustomElementNodeView(node),
				custom_element: (node: ProseMirrorNode): NodeView =>
					this.createCustomElementNodeView(node),
				markdown_block: (
					node: ProseMirrorNode,
					view: EditorView,
					getPos: (() => number | undefined) | boolean,
				): NodeView => this.createMarkdownBlockNodeView(node, view, getPos),
				math_block: (
					node: ProseMirrorNode,
					view: EditorView,
					getPos: (() => number | undefined) | boolean,
				): NodeView => this.createMathNodeView(node, view, getPos, true),
				math_inline: (
					node: ProseMirrorNode,
					view: EditorView,
					getPos: (() => number | undefined) | boolean,
				): NodeView => this.createMathNodeView(node, view, getPos, false),
			},
		});

		view.dom.addEventListener("dblclick", (event) => {
			const widget =
				event.target instanceof Element &&
				event.target.closest("[data-tp-prose-editor-widget],tp-icon");
			if (widget && !this.readonly && widget.parentNode) {
				const pos = view.posAtDOM(
					widget.parentNode,
					Array.from(widget.parentNode.childNodes).indexOf(widget),
				);
				const node = view.state.doc.nodeAt(pos);
				if (
					!node ||
					!["tp_icon", "custom_element", "custom_inline"].includes(
						node.type.name,
					)
				)
					return;
				event.preventDefault();
				view.dispatch(
					view.state.tr.setSelection(NodeSelection.create(view.state.doc, pos)),
				);
				this.openComponentDialog();
				return;
			}
			const button =
				event.target instanceof Element &&
				event.target.closest("[data-tp-prose-editor-button]");
			if (!button || this.readonly) return;
			event.preventDefault();
			view.dispatch(
				view.state.tr.setSelection(
					TextSelection.create(view.state.doc, view.posAtDOM(button, 0)),
				),
			);
			this.openButtonDialog();
		});
		const preventNavigation = (event: Event) => {
			if (
				!this.readonly &&
				event.target instanceof Element &&
				event.target.closest("a, summary")
			) {
				event.preventDefault();
				event.stopPropagation();
			}
		};
		view.dom.addEventListener("click", preventNavigation, true);
		view.dom.addEventListener("auxclick", preventNavigation, true);
		view.dom.setAttribute("aria-label", "Rich text editor");
		view.dom.setAttribute("role", "textbox");
		view.dom.setAttribute("aria-multiline", "true");
		this.editorView = view;
		this.syncPlaceholder(view);
		this.updateToolbarState();
		this.loadRenderedTpComponents();
	}

	private replaceDocument(value: string): void {
		if (this.editorView === null) {
			this.initialHTML = value;
			return;
		}

		const nextState = EditorState.create({
			doc: this.parseHTML(value),
			plugins: this.editorView.state.plugins,
		});
		this.editorView.updateState(nextState);
		this.syncPlaceholder();
		this.updateToolbarState();
		this.loadRenderedTpComponents();
	}

	private syncPlaceholder(view = this.editorView): void {
		if (this.htmlSourceElement !== null) {
			this.htmlSourceElement.placeholder = this.placeholder;
		}
		if (view === null) return;

		view.dom.dataset.placeholder = this.placeholder;
		const doc = view.state.doc;
		const isEmpty =
			doc.childCount === 1 &&
			doc.firstChild?.isTextblock === true &&
			doc.firstChild.content.size === 0;
		view.dom.toggleAttribute("data-tp-prose-editor-empty", isEmpty);
	}

	private insertHTMLWithHistory(value: string): void {
		if (this.htmlMode && this.sourceKind !== "code") this.restoreEditorMode();
		if (this.htmlSourceElement !== null) {
			this.insertTextInHTMLSource(value);
			return;
		}

		if (this.editorView === null) {
			this.setHTML(value);
			return;
		}

		const nextDoc = this.parseHTML(value);
		const transaction = this.editorView.state.tr.replaceSelection(
			new Slice(nextDoc.content, 0, 0),
		);

		this.editorView.dispatch(transaction);

		this.updateToolbarState();
		this.loadRenderedTpComponents();
		this.editorView.focus();
	}

	private async loadSrcDocument(): Promise<void> {
		const rawSrc = this.src.trim();
		const token = ++this.srcLoadToken;

		if (rawSrc === "") {
			return;
		}

		try {
			const sourceUrl = this.resolveSourceUrl(rawSrc);
			const response = await fetchSourceFile(sourceUrl.href, {
				cache: "no-store",
			});

			if (!response.ok) {
				throw new Error(
					`Unable to load ${sourceUrl.pathname} (${String(response.status)})`,
				);
			}

			const source = await response.text();

			if (token !== this.srcLoadToken || !this.isConnected) {
				return;
			}

			if (this.isMarkdownSource(sourceUrl)) {
				await this.replaceDocumentWithMarkdownSource(source, sourceUrl);
				return;
			}

			this.setHTML(await this.renderSourceDocument(source, sourceUrl));
		} catch (error: unknown) {
			if (token !== this.srcLoadToken || !this.isConnected) {
				return;
			}

			const message = error instanceof Error ? error.message : String(error);
			this.setHTML(`<pre><code>${escapeHtml(message)}</code></pre>`);
		}
	}

	private async renderSourceDocument(
		source: string,
		sourceUrl: URL,
	): Promise<string> {
		const extension = this.getSourceExtension(sourceUrl);

		if (extension === "html" || extension === "htm") {
			return source;
		}

		return `<pre><code>${escapeHtml(source)}</code></pre>`;
	}

	private async replaceDocumentWithMarkdownSource(
		markdown: string,
		sourceUrl: URL,
	): Promise<void> {
		const root = document.createElement("div");
		await renderMarkdownInto(markdown, root, sourceUrl.pathname);
		const html = this.serializeRenderedElement(root);
		const markdownBlock = getNodeType("markdown_block").create({
			html,
			markdown,
			view: "preview",
		});
		const doc = this.ensureTrailingEditableBlock(
			schema.topNodeType.create(null, [markdownBlock]),
		);

		this.replaceDocumentNode(doc);
		this.syncHTMLSurfaces(html);
		this.internalValueUpdate = true;
		this.setStringAttribute("value", html);
		this.internalValueUpdate = false;
		this.dispatchInputEvent();
	}

	private serializeRenderedElement(root: HTMLElement): string {
		this.syncFormControlAttributes(root);
		return root.innerHTML;
	}

	private async renderMarkupInto(
		source: string,
		language: MarkupBlockLanguage,
		root: HTMLElement,
	): Promise<void> {
		if (language === "latex") {
			await import("../latex/latex.js");
			const { renderLatexToFragment } = await import("@tp/tp-latex");
			root.classList.add("tp-latex-output");
			root.replaceChildren(renderLatexToFragment(source));
			for (const [selector, tag] of [
				["span.bf", "strong"],
				["span.it", "em"],
				["span.tt", "code"],
			] as const) {
				for (const span of root.querySelectorAll(selector)) {
					const replacement = document.createElement(tag);
					replacement.append(...span.childNodes);
					span.replaceWith(replacement);
				}
			}
			return;
		}
		if (language === "html") {
			root.innerHTML = source;
			return;
		}
		if (language === "asciidoc") {
			await renderAsciidocInto(source, root);
			return;
		}
		if (language === "restructuredtext") {
			await renderRestructuredTextInto(source, root);
			return;
		}
		// Keep relative includes and assets anchored to the loaded document after edits.
		const url = this.src.trim() ? this.resolveSourceUrl(this.src) : null;
		await renderMarkdownInto(
			source,
			root,
			url && this.isMarkdownSource(url)
				? url.pathname
				: "/tp-prose-editor-markup-block.md",
		);
	}

	private syncFormControlAttributes(root: ParentNode): void {
		for (const input of root.querySelectorAll<HTMLInputElement>("input")) {
			if (input.type === "checkbox" || input.type === "radio") {
				input.toggleAttribute("checked", input.checked);
			} else {
				input.setAttribute("value", input.value);
			}
		}

		for (const textarea of root.querySelectorAll<HTMLTextAreaElement>(
			"textarea",
		)) {
			textarea.textContent = textarea.value;
		}

		for (const select of root.querySelectorAll<HTMLSelectElement>("select")) {
			for (const option of select.options) {
				option.toggleAttribute("selected", option.selected);
			}
		}
	}

	private replaceDocumentNode(doc: ProseMirrorNode): void {
		if (this.editorView === null) {
			return;
		}

		const nextState = EditorState.create({
			doc,
			plugins: this.editorView.state.plugins,
		});
		this.editorView.updateState(nextState);
		this.updateToolbarState();
		this.loadRenderedTpComponents();
	}

	private syncHTMLSurfaces(value: string): void {
		this.syncPageStyles();
		if (this.htmlSourceElement !== null && this.sourceKind === "code") {
			this.htmlSourceElement.setInitialValue(value);
			this.htmlSourceElement.setValue(value);
		}
		if (this.htmlRenderMode && this.htmlRenderedElement !== null) {
			this.setHTMLRenderMode();
		}
	}

	private isMarkdownSource(sourceUrl: URL): boolean {
		const extension = this.getSourceExtension(sourceUrl);
		return extension === "md" || extension === "markdown";
	}

	private getSourceExtension(sourceUrl: URL): string {
		const filename = sourceUrl.pathname.split("/").pop() ?? "";
		const extensionIndex = filename.lastIndexOf(".");

		if (extensionIndex < 0) {
			return "";
		}

		return filename.slice(extensionIndex + 1).toLowerCase();
	}

	private resolveSourceUrl(src: string): URL {
		return resolveComponentSourceUrl(this, src);
	}

	private parseHTML(value: string): ProseMirrorNode {
		// Keep custom elements inert until their authored markup has been captured.
		const template = document.createElement("template");
		// Full HTML exports also contain a head whose title is not editable prose.
		if (/^\s*<(?:!doctype\s+html|html|head|body)[\s>]/i.test(value)) {
			value = new DOMParser().parseFromString(value, "text/html").body
				.innerHTML;
		}
		template.innerHTML = value.trim() === "" ? "<p></p>" : value;
		return this.ensureTrailingEditableBlock(
			ProseMirrorDOMParser.fromSchema(schema).parse(template.content),
		);
	}

	private serializeDocument(
		doc: ProseMirrorNode,
		options: SerializeDocumentOptions = {},
	): string {
		const container = document.createElement("div");
		const nodes = Array.from(this.iterateChildNodes(doc));

		for (const [index, node] of nodes.entries()) {
			if (this.shouldSkipTrailingEditableBlock(nodes, index)) {
				continue;
			}

			if (this.shouldSkipEmptyParagraphBeforeMedia(nodes, index)) {
				continue;
			}

			if (node.type === getNodeType("markdown_block")) {
				const template = document.createElement("template");
				template.innerHTML = String(node.attrs.html);
				container.append(template.content.cloneNode(true));
				continue;
			}

			if (
				options.renderComponents === true &&
				node.type === getNodeType("code_block")
			) {
				container.append(this.serializeCodeBlockAsComponent(node));
				continue;
			}

			container.append(DOMSerializer.fromSchema(schema).serializeNode(node));
		}

		for (const icon of container.querySelectorAll("tp-icon")) {
			const sibling = icon.nextSibling;
			if (
				sibling instanceof Text &&
				sibling.data.startsWith(inlineIconCaretAnchor)
			) {
				sibling.data = sibling.data.slice(inlineIconCaretAnchor.length);
				if (sibling.data === "") sibling.remove();
			}
		}
		return container.innerHTML;
	}

	private serializeCodeBlockAsComponent(node: ProseMirrorNode): HTMLElement {
		const editor = document.createElement("tp-code-editor");
		const script = document.createElement("script");
		const language = normalizeCodeBlockLanguage(node.attrs.language);
		const src = typeof node.attrs.src === "string" ? node.attrs.src.trim() : "";

		editor.setAttribute("language", language);
		editor.setAttribute("line-numbers", "");
		editor.setAttribute("word-wrap", "");
		applyCodeBlockVisualClasses(editor, node.attrs.theme, node.attrs.color);
		editor.addEventListener(
			"tp-code-editor-ready",
			() => {
				syncCodeEditorThemeControl(editor, node.attrs.theme);
				applyCodeBlockVisualClasses(editor, node.attrs.theme, node.attrs.color);
			},
			{ once: true },
		);

		if (src !== "") {
			editor.setAttribute("filename", src);
			if (isFetchableCodeSource(src)) {
				editor.setAttribute("src", src);
			}
			script.setAttribute("filename", src);
		}

		script.type = `tp/${language}`;
		script.textContent = node.textContent;
		editor.append(script);
		return editor;
	}

	private ensureTrailingEditableBlock(doc: ProseMirrorNode): ProseMirrorNode {
		if (!this.requiresTrailingEditableBlock(doc.lastChild)) {
			return doc;
		}

		const paragraph = getNodeType("paragraph").createAndFill();

		if (paragraph === null) {
			return doc;
		}

		return doc.copy(doc.content.append(Fragment.from(paragraph)));
	}

	private shouldSkipTrailingEditableBlock(
		nodes: ProseMirrorNode[],
		index: number,
	): boolean {
		if (index !== nodes.length - 1) {
			return false;
		}

		const node = nodes[index];
		const previousNode = nodes[index - 1];

		return (
			node !== undefined &&
			previousNode !== undefined &&
			this.isEmptyParagraph(node) &&
			this.requiresTrailingEditableBlock(previousNode)
		);
	}

	private shouldSkipEmptyParagraphBeforeMedia(
		nodes: ProseMirrorNode[],
		index: number,
	): boolean {
		const node = nodes[index];
		const nextNode = nodes[index + 1];

		return (
			node !== undefined &&
			nextNode !== undefined &&
			this.isEmptyParagraph(node) &&
			(nextNode.type === getNodeType("image") ||
				nextNode.type === getNodeType("video"))
		);
	}

	private isEmptyParagraph(node: ProseMirrorNode): boolean {
		return node.type === getNodeType("paragraph") && node.content.size === 0;
	}

	private requiresTrailingEditableBlock(node: ProseMirrorNode | null): boolean {
		if (node === null) {
			return false;
		}

		return (
			node.type === getNodeType("bullet_list") ||
			node.type === getNodeType("definition_list") ||
			node.type === getNodeType("ordered_list") ||
			node.type === getNodeType("table") ||
			node.type === getNodeType("code_block") ||
			node.type === getNodeType("custom_element") ||
			node.type === getNodeType("markdown_block") ||
			node.type === getNodeType("math_block") ||
			node.type === getNodeType("image") ||
			node.type === getNodeType("video") ||
			node.type === getNodeType("audio")
		);
	}

	private *iterateChildNodes(node: ProseMirrorNode): Iterable<ProseMirrorNode> {
		for (let index = 0; index < node.childCount; index += 1) {
			yield node.child(index);
		}
	}

	private loadRenderedTpComponents(
		root: ParentNode | null = this.surfaceElement,
	): void {
		if (root === null) {
			return;
		}

		void importTpComponentsIn(root).catch((error: unknown) => {
			console.error("Unable to load tp components in prose editor", error);
		});
	}

	private loadRenderedHTMLComponents(): void {
		if (this.htmlRenderedElement === null) {
			return;
		}

		void this.refreshRenderedHTML(this.htmlRenderedElement);
	}

	private async refreshRenderedHTML(root: HTMLElement): Promise<void> {
		try {
			await importTpComponentsIn(root);
			await this.waitForRenderedMarkdownElements(root);
			await renderMarkdownRuntimeIn(root, "/tp-prose-editor-html-render.md");
			await this.renderMathElements(root);
		} catch (error: unknown) {
			console.error("Unable to refresh prose editor HTML render", error);
		}
	}

	private async waitForRenderedMarkdownElements(
		root: ParentNode,
	): Promise<void> {
		const markdownElements = root.querySelectorAll("tp-markdown");

		await Promise.all(
			Array.from(markdownElements, (element) =>
				this.waitForRenderedMarkdownElement(element),
			),
		);
	}

	private waitForRenderedMarkdownElement(element: Element): Promise<void> {
		if (element.hasAttribute("data-tp-markdown-rendered")) {
			return Promise.resolve();
		}

		return new Promise((resolve) => {
			const timeout = window.setTimeout(() => {
				element.removeEventListener("tp-markdown-rendered", handleRendered);
				resolve();
			}, MARKDOWN_RENDER_TIMEOUT);

			const handleRendered = (): void => {
				window.clearTimeout(timeout);
				resolve();
			};

			element.addEventListener("tp-markdown-rendered", handleRendered, {
				once: true,
			});
		});
	}

	private async ensureMathJax(): Promise<MathJaxApi> {
		const currentWindow = window as MathJaxWindow;

		if (typeof currentWindow.MathJax?.tex2svgPromise === "function") {
			await currentWindow.MathJax.startup?.promise;
			return currentWindow.MathJax;
		}

		if (mathJaxLoadPromise !== null) {
			await mathJaxLoadPromise;
			return currentWindow.MathJax ?? {};
		}

		mathJaxLoadPromise = new Promise<void>((resolve, reject) => {
			currentWindow.MathJax = {
				...currentWindow.MathJax,
				loader: {
					load: ["input/tex", "output/svg"],
				},
				tex: {
					packages: {
						"[+]": [],
					},
				},
				svg: {
					fontCache: "local",
				},
				startup: {
					typeset: false,
				},
			};

			const script = document.createElement("script");
			script.async = true;
			script.src = MATHJAX_URL;
			script.addEventListener(
				"load",
				() => {
					void Promise.resolve(currentWindow.MathJax?.startup?.promise).then(
						() => {
							reportToolLoaded(
								"mathjax",
								"MathJax",
								String(currentWindow.MathJax?.version ?? "4"),
								"SVG",
							);
							resolve();
						},
					);
				},
				{ once: true },
			);
			script.addEventListener(
				"error",
				() => {
					reject(new Error("Unable to load MathJax"));
				},
				{ once: true },
			);
			document.head.append(script);
		}).catch((error: unknown) => {
			mathJaxLoadPromise = null;
			throw error;
		});

		await mathJaxLoadPromise;
		return currentWindow.MathJax ?? {};
	}

	private async renderMathElements(root: ParentNode): Promise<void> {
		const elements = root.querySelectorAll<HTMLElement>(
			"[data-mathjax-tex], [data-tp-prose-editor-math-block][data-mathjax-asciimath]",
		);

		for (const element of elements) {
			await this.renderMathElement(element);
		}
	}

	private async renderMathElement(element: HTMLElement): Promise<void> {
		if (element.hasAttribute("data-mathjax-asciimath")) {
			const formula = document.createElement("tp-math");
			formula.setAttribute("mode", "asciimath");
			formula.setAttribute("displaystyle", "");
			formula.setAttribute(
				"value",
				element.getAttribute("data-mathjax-asciimath") ?? "",
			);
			element.replaceChildren(formula);
			return;
		}
		const tex = element.getAttribute("data-mathjax-tex") ?? "";

		if (tex.trim() === "") {
			element.textContent = "";
			return;
		}

		element.textContent =
			element.getAttribute("data-mathjax-display") === "true"
				? `$$${tex}$$`
				: `$${tex}$`;

		try {
			const mathJax = await this.ensureMathJax();

			if (typeof mathJax.tex2svgPromise !== "function") {
				return;
			}

			const svg = await mathJax.tex2svgPromise(tex, {
				display: element.getAttribute("data-mathjax-display") === "true",
			});
			if (element.querySelector(":scope > tp-mathfield")) return;
			element.replaceChildren(svg);
			element.setAttribute("data-mathjax-rendered", "true");
		} catch (error: unknown) {
			console.warn("Unable to render MathJax formula", error);
		}
	}

	private readonly mathEditors = new WeakMap<Node, () => void>();

	private createMathNodeView(
		node: ProseMirrorNode,
		view: EditorView,
		getPos: (() => number | undefined) | boolean,
		display: boolean,
	): NodeView {
		let currentNode = node;
		const dom = document.createElement(display ? "div" : "span");
		dom.className = display
			? "tp-prose-editor-math-block"
			: "tp-prose-editor-math-inline";
		dom.toggleAttribute("data-tp-prose-editor-math-block", display);
		dom.toggleAttribute("data-tp-prose-editor-math-inline", !display);
		dom.setAttribute("data-mathjax-display", String(display));
		dom.contentEditable = "false";

		let field: HTMLElementTagNameMap["tp-mathfield"] | undefined;
		const updateAttributes = (): void => {
			const mode =
				currentNode.attrs.mode === "asciimath" ? "asciimath" : "latexmath";
			const tex = String(currentNode.attrs.tex);
			dom.removeAttribute(
				mode === "asciimath" ? "data-mathjax-tex" : "data-mathjax-asciimath",
			);
			dom.setAttribute(
				mode === "asciimath" ? "data-mathjax-asciimath" : "data-mathjax-tex",
				tex,
			);
			if (!field) {
				void this.renderMathElement(dom);
				return;
			}
			if (field.mode !== mode) field.mode = mode;
			if (field.value !== tex) field.value = tex;
		};
		const syncField = (): void => {
			if (!field || this.readonly || typeof getPos !== "function") return;
			const pos = getPos();
			if (
				pos === undefined ||
				(field.value === currentNode.attrs.tex &&
					field.mode === currentNode.attrs.mode)
			)
				return;
			view.dispatch(
				view.state.tr.setNodeMarkup(pos, undefined, {
					tex: field.value,
					mode: field.mode,
				}),
			);
		};
		const editFormula = (): void => {
			if (this.readonly || typeof getPos !== "function") {
				return;
			}

			const position = getPos();

			if (typeof position !== "number") {
				return;
			}

			if (display) {
				if (field) return;
				field = document.createElement("tp-mathfield");
				field.clearable = true;
				field.mathlive = true;
				field.multiline = true;
				field.setAttribute("label", "Math block");
				updateAttributes();
				field.addEventListener("input", syncField);
				field.addEventListener("change", syncField);
				dom.replaceChildren(field);
				queueMicrotask(() => field?.focus());
				return;
			}
			const nextTex = window.prompt("Math", String(currentNode.attrs.tex));

			if (nextTex === null) {
				return;
			}

			view.dispatch(
				view.state.tr.setNodeMarkup(position, undefined, {
					tex: nextTex,
				}),
			);
		};

		if (display) this.mathEditors.set(dom, editFormula);
		dom.addEventListener("dblclick", editFormula);
		updateAttributes();

		return {
			dom,
			stopEvent: (event: Event): boolean =>
				!!field || event.type === "dblclick",
			ignoreMutation: (): boolean => true,
			update: (nextNode: ProseMirrorNode): boolean => {
				if (nextNode.type !== currentNode.type) {
					return false;
				}

				currentNode = nextNode;
				updateAttributes();
				return true;
			},
			destroy: (): void => {
				this.mathEditors.delete(dom);
				field?.removeEventListener("input", syncField);
				field?.removeEventListener("change", syncField);
				dom.removeEventListener("dblclick", editFormula);
			},
		};
	}

	private createCodeBlockNodeView(
		node: ProseMirrorNode,
		view: EditorView,
		getPos: (() => number | undefined) | boolean,
	): NodeView {
		let currentNode = node;
		const dom = document.createElement("div");
		const toolbar = document.createElement("tp-toolbar");
		toolbar.classList.add("tp-toolbar-embedded");
		toolbar.setAttribute("role", "toolbar");
		toolbar.setAttribute("aria-label", "Code block controls");
		const fileButtonId = this.createToolbarId("code-file");
		const languageButtonId = this.createToolbarId("code-language");
		const editor = document.createElement(
			"tp-code-editor",
		) as TpCodeEditorElement;
		const fileInput = document.createElement("input");
		const languageItems = CODE_BLOCK_LANGUAGES.map(
			(language) => `<li data-code-language="${language}">${language}</li>`,
		).join("");

		dom.dataset.tpProseEditorCodeBlockEditor = "";
		toolbar.dataset.tpProseEditorCodeBlockToolbar = "";
		toolbar.innerHTML = `
      <tp-icon-button id="${fileButtonId}" name="file" label="Code file" aria-haspopup="menu" aria-expanded="false"></tp-icon-button>
      <tp-dropdown data-tp-prose-editor-code-file-dropdown anchor="#${fileButtonId}" placement="bottom" offset="var(--tp-prose-editor-menu-offset)" outside-click>
        <tp-menu data-tp-prose-editor-code-menu>
          <ul>
            <li data-code-file-action="load"><span data-tp-prose-editor-menu-label><tp-icon name="file-download" aria-hidden="true"></tp-icon><span>Load</span></span></li>
            <li data-code-file-action="save"><span data-tp-prose-editor-menu-label><tp-icon name="file-upload" aria-hidden="true"></tp-icon><span>Save</span></span></li>
            <li data-code-file-action="save-as"><span data-tp-prose-editor-menu-label><tp-icon name="file-upload-as" aria-hidden="true"></tp-icon><span>Save as</span></span></li>
          </ul>
        </tp-menu>
      </tp-dropdown>
      <tp-icon-button id="${languageButtonId}" name="code" label="Code language" aria-haspopup="menu" aria-expanded="false"></tp-icon-button>
      <tp-dropdown data-tp-prose-editor-code-language-dropdown anchor="#${languageButtonId}" placement="bottom" offset="var(--tp-prose-editor-menu-offset)" outside-click>
        <tp-menu data-tp-prose-editor-code-menu>
          <ul>${languageItems}</ul>
        </tp-menu>
      </tp-dropdown>
      <tp-icon-button data-tp-prose-editor-code-toolbar name="keyboard-f1" label="Toggle editor toolbar" title="Toggle editor toolbar (F1)"></tp-icon-button>
    `;
		editor.dataset.tpProseEditorCodeBlock = "";
		editor.setAttribute("line-numbers", "");
		editor.setAttribute("word-wrap", "");
		editor.readonly = this.readonly;
		fileInput.type = "file";
		fileInput.hidden = true;
		fileInput.dataset.tpProseEditorCodeFile = "";
		dom.append(toolbar, fileInput, editor);
		const fileButton = toolbar.querySelector<HTMLElement>(`#${fileButtonId}`);
		const languageButton = toolbar.querySelector<HTMLElement>(
			`#${languageButtonId}`,
		);
		const editorToolbarButton = toolbar.querySelector<HTMLElement>(
			"[data-tp-prose-editor-code-toolbar]",
		);
		const fileDropdown = toolbar.querySelector<TpDropdownElement>(
			"[data-tp-prose-editor-code-file-dropdown]",
		);
		const languageDropdown = toolbar.querySelector<TpDropdownElement>(
			"[data-tp-prose-editor-code-language-dropdown]",
		);

		const syncEditorAttributes = (): void => {
			const language = normalizeCodeBlockLanguage(currentNode.attrs.language);
			const src =
				typeof currentNode.attrs.src === "string"
					? currentNode.attrs.src.trim()
					: "";

			editor.setAttribute("language", language);
			syncCodeEditorThemeControl(editor, currentNode.attrs.theme);
			applyCodeBlockVisualClasses(
				editor,
				currentNode.attrs.theme,
				currentNode.attrs.color,
			);
			if (src === "") {
				editor.removeAttribute("src");
				editor.removeAttribute("filename");
			} else if (isFetchableCodeSource(src)) {
				editor.setAttribute("src", src);
				editor.removeAttribute("filename");
			} else {
				editor.removeAttribute("src");
				editor.setAttribute("filename", src);
			}
			for (const item of toolbar.querySelectorAll<HTMLElement>(
				"[data-code-language]",
			)) {
				item.toggleAttribute(
					"data-selected",
					item.dataset.codeLanguage === language,
				);
				if (item.dataset.codeLanguage === language) {
					item.setAttribute("aria-current", "true");
				} else {
					item.removeAttribute("aria-current");
				}
			}
		};

		const updateNode = (
			attrs: Record<string, unknown> = currentNode.attrs,
			nextValue = editor.getValue(),
		): void => {
			if (typeof getPos !== "function") {
				return;
			}

			const position = getPos();

			if (typeof position !== "number") {
				return;
			}

			let transaction = view.state.tr.setNodeMarkup(position, undefined, attrs);

			if (nextValue !== currentNode.textContent) {
				const content =
					nextValue === ""
						? Fragment.empty
						: Fragment.from(schema.text(nextValue));
				transaction = transaction.replaceWith(
					position + 1,
					position + currentNode.nodeSize - 1,
					content,
				);
			}

			view.dispatch(transaction);
		};

		const updateVisualAttrsFromEditor = (): void => {
			let nextTheme = getCodeBlockTheme([editor]);
			const nextColor = getCodeBlockColor([editor]);
			const currentTheme = normalizeCodeBlockTheme(currentNode.attrs.theme);
			const themeMode = getCodeEditorThemeMode(editor);

			if (nextTheme !== null && themeMode === "auto") {
				editor.classList.remove(...CODE_BLOCK_THEME_CLASSES);
				if (currentTheme !== null) {
					editor.classList.add(currentTheme);
				}
				nextTheme = currentTheme;
			}

			if (
				nextTheme === currentTheme &&
				nextColor === normalizeCodeBlockColor(currentNode.attrs.color)
			) {
				return;
			}

			updateNode({
				...currentNode.attrs,
				theme: nextTheme,
				color: nextColor,
			});
		};

		const visualObserver = new MutationObserver(updateVisualAttrsFromEditor);
		visualObserver.observe(editor, {
			attributeFilter: ["class"],
			attributes: true,
		});

		const setCodeValue = (nextValue: string): void => {
			if (editor.getValue() !== nextValue) {
				editor.setValue(nextValue);
			}
		};
		setCodeValue(node.textContent);
		syncEditorAttributes();

		const updateDocument = (): void => {
			if (editor.getValue() === currentNode.textContent) {
				return;
			}

			updateNode(currentNode.attrs, editor.getValue());
		};
		const loadSelectedCodeFile = async (): Promise<void> => {
			const file = fileInput.files?.[0];

			if (file === undefined) {
				return;
			}

			const value = await file.text();
			const language = normalizeCodeBlockLanguage(
				getLanguageFromFilename(file.name),
			);
			updateNode(
				{
					...currentNode.attrs,
					language,
					src: file.name,
				},
				value,
			);
			setCodeValue(value);
			editor.setAttribute("language", language);
			editor.removeAttribute("src");
			editor.setAttribute("filename", file.name);
			fileInput.value = "";
		};
		const handleCodeFileChange = (): void => {
			void loadSelectedCodeFile();
		};
		const saveCode = (filename?: string): void => {
			const src =
				typeof currentNode.attrs.src === "string"
					? currentNode.attrs.src.trim()
					: "";
			const fallback =
				filename ??
				(src.split("/").pop() ||
					`code.${normalizeCodeBlockLanguage(currentNode.attrs.language)}`);
			this.downloadTextFile(
				fallback,
				editor.getValue(),
				"text/plain;charset=utf-8",
			);
		};
		const saveCodeAs = (): void => {
			const src =
				typeof currentNode.attrs.src === "string"
					? currentNode.attrs.src.trim()
					: "";
			const fallback =
				src.split("/").pop() ||
				`code.${normalizeCodeBlockLanguage(currentNode.attrs.language)}`;
			void this.saveTextFileAs(
				fallback,
				editor.getValue(),
				"text/plain;charset=utf-8",
			);
		};
		const handleFileMenuSelect = (event: Event): void => {
			const item = (event as CustomEvent<{ item?: HTMLElement }>).detail?.item;
			const action = item?.dataset.codeFileAction;

			if (action === "load") {
				fileInput.value = "";
				fileInput.click();
			} else if (action === "save") {
				saveCode();
			} else if (action === "save-as") {
				saveCodeAs();
			}

			item?.closest<TpDropdownElement>("tp-dropdown")?.hide();
		};
		const handleLanguageMenuSelect = (event: Event): void => {
			const item = (event as CustomEvent<{ item?: HTMLElement }>).detail?.item;
			const language = item?.dataset.codeLanguage;

			if (language === undefined) {
				return;
			}

			updateNode(
				{
					...currentNode.attrs,
					language,
					src: currentNode.attrs.src,
				},
				editor.getValue(),
			);
			item?.closest<TpDropdownElement>("tp-dropdown")?.hide();
		};
		const handleCodeLoad = (): void => {
			updateDocument();
		};
		const handleCodeReady = (): void => {
			syncEditorAttributes();
		};
		const syncCodeDropdownButtons = (): void => {
			fileButton?.setAttribute(
				"aria-expanded",
				String(fileDropdown?.open === true),
			);
			languageButton?.setAttribute(
				"aria-expanded",
				String(languageDropdown?.open === true),
			);
		};
		const toggleCodeDropdown = (
			event: Event,
			dropdown: TpDropdownElement | null,
			otherDropdown: TpDropdownElement | null,
		): void => {
			event.preventDefault();
			event.stopPropagation();

			if (dropdown === null) {
				return;
			}

			otherDropdown?.hide();
			dropdown.toggle();
			syncCodeDropdownButtons();

			if (dropdown.open) {
				dropdown
					.querySelector<HTMLElement>('li[role="menuitem"], li, button, input')
					?.focus();
			} else {
				editor.focus();
			}
		};
		const handleFileButtonClick = (event: Event): void => {
			toggleCodeDropdown(event, fileDropdown, languageDropdown);
		};
		const handleLanguageButtonClick = (event: Event): void => {
			toggleCodeDropdown(event, languageDropdown, fileDropdown);
		};
		const handleCodeDropdownToggle = (): void => {
			syncCodeDropdownButtons();
		};
		const handleEditorToolbarClick = (): void => {
			editor.toolbar = !editor.toolbar;
			editorToolbarButton?.setAttribute("aria-pressed", String(editor.toolbar));
		};

		editor.addEventListener("tp-code-editor-input", updateDocument);
		editor.addEventListener("tp-code-editor-load", handleCodeLoad);
		editor.addEventListener("tp-code-editor-ready", handleCodeReady);
		fileInput.addEventListener("change", handleCodeFileChange);
		fileButton?.addEventListener("click", handleFileButtonClick);
		languageButton?.addEventListener("click", handleLanguageButtonClick);
		editorToolbarButton?.addEventListener("click", handleEditorToolbarClick);
		fileDropdown?.addEventListener(
			"tp-dropdown-toggle",
			handleCodeDropdownToggle,
		);
		languageDropdown?.addEventListener(
			"tp-dropdown-toggle",
			handleCodeDropdownToggle,
		);
		fileDropdown?.addEventListener("tp-menu-item-select", handleFileMenuSelect);
		languageDropdown?.addEventListener(
			"tp-menu-item-select",
			handleLanguageMenuSelect,
		);

		return {
			dom,
			stopEvent: (): boolean => true,
			ignoreMutation: (): boolean => true,
			update: (nextNode: ProseMirrorNode): boolean => {
				if (nextNode.type !== currentNode.type) {
					return false;
				}

				currentNode = nextNode;
				const nextValue = nextNode.textContent;

				setCodeValue(nextValue);
				syncEditorAttributes();
				editor.readonly = this.readonly;
				return true;
			},
			destroy: (): void => {
				visualObserver.disconnect();
				editor.removeEventListener("tp-code-editor-input", updateDocument);
				editor.removeEventListener("tp-code-editor-load", handleCodeLoad);
				editor.removeEventListener("tp-code-editor-ready", handleCodeReady);
				fileInput.removeEventListener("change", handleCodeFileChange);
				fileButton?.removeEventListener("click", handleFileButtonClick);
				languageButton?.removeEventListener("click", handleLanguageButtonClick);
				editorToolbarButton?.removeEventListener(
					"click",
					handleEditorToolbarClick,
				);
				fileDropdown?.removeEventListener(
					"tp-dropdown-toggle",
					handleCodeDropdownToggle,
				);
				languageDropdown?.removeEventListener(
					"tp-dropdown-toggle",
					handleCodeDropdownToggle,
				);
				fileDropdown?.removeEventListener(
					"tp-menu-item-select",
					handleFileMenuSelect,
				);
				languageDropdown?.removeEventListener(
					"tp-menu-item-select",
					handleLanguageMenuSelect,
				);
			},
		};
	}

	private createMarkdownBlockNodeView(
		node: ProseMirrorNode,
		view: EditorView,
		getPos: (() => number | undefined) | boolean,
	): NodeView {
		let currentNode = node;
		const dom = document.createElement("div");
		const header = document.createElement("div");
		const modes = document.createElement("div");
		const editor = document.createElement(
			"tp-code-editor",
		) as TpCodeEditorElement;
		const preview = document.createElement("div");
		let renderToken = 0;
		let viewMode = normalizeMarkdownBlockViewMode(node.attrs.view);
		const language = normalizeMarkupBlockLanguage(node.attrs.language);
		const languageLabel =
			language === "restructuredtext"
				? "reStructuredText"
				: language === "asciidoc"
					? "AsciiDoc"
					: language === "html"
						? "HTML"
						: language === "latex"
							? "LaTeX"
							: "Markdown";

		dom.dataset.tpProseEditorMarkdownBlockEditor = "";
		header.dataset.tpProseEditorMarkdownBlockHeader = "";
		modes.dataset.tpProseEditorMarkdownBlockModes = "";
		modes.setAttribute("role", "group");
		modes.setAttribute("aria-label", `${languageLabel} block display`);
		const modeOptions = [
			["both", "splitscreen", `${languageLabel} + HTML`],
			["source", "splitscreen-top", languageLabel],
			["preview", "splitscreen-bottom", "HTML"],
		] as const;

		for (const [mode, iconName, label] of modeOptions) {
			const button = document.createElement("tp-icon-button");

			button.setAttribute("type", "button");
			button.setAttribute("name", iconName);
			button.setAttribute("label", label);
			button.dataset.markdownView = mode;
			modes.append(button);
		}
		const editorToolbarButton = document.createElement("tp-icon-button");
		editorToolbarButton.setAttribute("name", "keyboard-f1");
		editorToolbarButton.setAttribute("label", "Toggle editor toolbar");
		editorToolbarButton.setAttribute("title", "Toggle editor toolbar (F1)");
		editorToolbarButton.dataset.tpProseEditorMarkupToolbar = "";
		modes.append(editorToolbarButton);
		header.append(modes);
		editor.dataset.tpProseEditorMarkdownSource = "";
		editor.setAttribute("language", language);
		editor.setAttribute("line-numbers", "");
		editor.setAttribute("word-wrap", "");
		editor.readonly = this.readonly;
		editor.setValue(String(node.attrs.markdown));
		preview.dataset.tpProseEditorMarkdownPreview = "";
		preview.toggleAttribute("inert", !this.readonly);
		if (language === "markdown" && this.src.trim())
			preview.dataset.tpSource = this.resolveSourceUrl(this.src).href;
		preview.innerHTML = String(node.attrs.html);
		this.loadRenderedTpComponents(preview);
		dom.append(header, editor, preview);

		const updateMarkdownBlockAttributes = (attrs: {
			html: string;
			language: MarkupBlockLanguage;
			markdown: string;
			view: MarkdownBlockViewMode;
		}): void => {
			if (typeof getPos !== "function") {
				return;
			}

			const position = getPos();

			if (typeof position !== "number") {
				return;
			}

			if (
				currentNode.attrs.markdown === attrs.markdown &&
				currentNode.attrs.html === attrs.html &&
				normalizeMarkdownBlockViewMode(currentNode.attrs.view) === attrs.view
			) {
				return;
			}

			view.dispatch(view.state.tr.setNodeMarkup(position, undefined, attrs));
		};

		const syncViewMode = (
			nextViewMode: MarkdownBlockViewMode,
			shouldUpdateDocument = false,
		): void => {
			viewMode = nextViewMode;
			dom.dataset.viewMode = nextViewMode;
			editor.hidden = nextViewMode === "preview";
			editorToolbarButton.hidden = nextViewMode === "preview";
			preview.hidden = nextViewMode === "source";
			for (const button of modes.querySelectorAll<HTMLElement>(
				"tp-icon-button[data-markdown-view]",
			)) {
				button.setAttribute(
					"aria-pressed",
					String(button.dataset.markdownView === nextViewMode),
				);
			}

			if (shouldUpdateDocument) {
				updateMarkdownBlockAttributes({
					html: String(currentNode.attrs.html),
					language,
					markdown: String(currentNode.attrs.markdown),
					view: nextViewMode,
				});
			}

			if (nextViewMode === "preview") {
				document.getSelection()?.removeAllRanges();
			}
		};

		const renderMarkupBlock = (source: string): void => {
			renderToken += 1;
			const currentToken = renderToken;
			const previewRoot = document.createElement("div");

			void this.renderMarkupInto(source, language, previewRoot)
				.then(() => {
					if (currentToken !== renderToken) {
						return;
					}

					const html = this.serializeRenderedElement(previewRoot);
					updateMarkdownBlockAttributes({
						html,
						language,
						markdown: source,
						view: viewMode,
					});
				})
				.catch((error: unknown) => {
					console.error(
						`Unable to render ${languageLabel} block in prose editor`,
						error,
					);
				});
		};

		const handleInput = (): void => {
			const source = editor.getValue();
			updateMarkdownBlockAttributes({
				html: String(currentNode.attrs.html),
				language,
				markdown: source,
				view: viewMode,
			});
			renderMarkupBlock(source);
		};

		const handleModeMouseDown = (event: MouseEvent): void => {
			const target = event.target;

			if (!(target instanceof Element)) {
				return;
			}

			if (target.closest("tp-icon-button[data-markdown-view]") !== null) {
				event.preventDefault();
			}
		};

		const handleModeClick = (event: MouseEvent): void => {
			const target = event.target;

			if (!(target instanceof Element)) {
				return;
			}

			const button = target.closest<HTMLElement>(
				"tp-icon-button[data-markdown-view]",
			);

			if (button === null) {
				return;
			}

			event.preventDefault();
			syncViewMode(
				normalizeMarkdownBlockViewMode(button.dataset.markdownView),
				true,
			);
		};

		editor.addEventListener("tp-code-editor-input", handleInput);
		editorToolbarButton.addEventListener("click", () => {
			editor.toolbar = !editor.toolbar;
			editorToolbarButton.setAttribute("aria-pressed", String(editor.toolbar));
		});
		modes.addEventListener("mousedown", handleModeMouseDown);
		modes.addEventListener("click", handleModeClick);
		syncViewMode(viewMode);

		if (node.attrs.html === "" && node.attrs.markdown !== "") {
			renderMarkupBlock(String(node.attrs.markdown));
		}

		return {
			dom,
			stopEvent: (): boolean => true,
			ignoreMutation: (): boolean => true,
			update: (nextNode: ProseMirrorNode): boolean => {
				if (nextNode.type !== currentNode.type) {
					return false;
				}

				const previousHTML = currentNode.attrs.html;
				currentNode = nextNode;
				const markdown = String(nextNode.attrs.markdown);
				const html = String(nextNode.attrs.html);
				const nextViewMode = normalizeMarkdownBlockViewMode(
					nextNode.attrs.view,
				);

				if (editor.getValue() !== markdown) {
					editor.setValue(markdown);
				}

				// Embedded components mutate their DOM even when the authored HTML is unchanged.
				if (previousHTML !== html) {
					preview.innerHTML = html;
					this.loadRenderedTpComponents(preview);
				}

				editor.readonly = this.readonly;
				syncViewMode(nextViewMode);
				return true;
			},
			destroy: (): void => {
				renderToken += 1;
				editor.removeEventListener("tp-code-editor-input", handleInput);
				modes.removeEventListener("mousedown", handleModeMouseDown);
				modes.removeEventListener("click", handleModeClick);
			},
		};
	}

	private createCustomElementNodeView(node: ProseMirrorNode): NodeView {
		const dom = this.createCustomElementDOM(node);
		dom.contentEditable = "false";
		dom.dataset.tpProseEditorCustomElement = "";
		dom.toggleAttribute("inert", !this.readonly);
		const wrapper = document.createElement(node.isInline ? "span" : "div");
		wrapper.dataset.tpProseEditorWidget = "";
		if (!this.readonly) wrapper.title = `Double-click to edit ${dom.localName}`;
		wrapper.append(dom);

		void importTpComponentsIn(dom).catch((error: unknown) => {
			console.error("Unable to load tp component node view", error);
		});

		return {
			dom: wrapper,
			stopEvent: (event: Event): boolean =>
				(this.readonly || event.target !== wrapper) &&
				this.shouldIgnoreCustomElementEvent(event),
			ignoreMutation: (): boolean => true,
			update: (nextNode: ProseMirrorNode): boolean => {
				if (
					nextNode.type !== node.type ||
					nextNode.attrs.html !== node.attrs.html
				) {
					return false;
				}

				return true;
			},
		};
	}

	private createAudioNodeView(node: ProseMirrorNode): NodeView {
		if (node.attrs.controls === true) {
			const audio = this.createAudioElement(node);
			audio.toggleAttribute("inert", !this.readonly);
			const figure = node.attrs.inFigure
				? audio
				: createMediaFigure(audio, node.attrs.caption);
			return {
				dom: figure,
				ignoreMutation: (): boolean => true,
			};
		}

		const wrapper = document.createElement("span");
		wrapper.dataset.tpProseEditorAudioButton = "";
		wrapper.toggleAttribute("inert", !this.readonly);
		wrapper.contentEditable = "false";

		const audio = this.createAudioElement(node);
		audio.hidden = true;

		const button = document.createElement("tp-icon-button");
		button.setAttribute("name", "volume-high");
		button.setAttribute("label", String(node.attrs.title || "Play audio"));
		button.addEventListener("click", (event: MouseEvent) => {
			event.preventDefault();
			if (this.readonly) void audio.play();
		});

		wrapper.append(button, audio);
		return {
			dom: wrapper,
			ignoreMutation: (): boolean => true,
			stopEvent: (event: Event): boolean => event.type === "click",
		};
	}

	private createAudioElement(node: ProseMirrorNode): HTMLAudioElement {
		const audio = document.createElement("audio");
		audio.src = String(node.attrs.src);

		if (this.readonly && node.attrs.autoplay === true) {
			audio.autoplay = true;
		}

		if (node.attrs.controls === true) {
			audio.controls = true;
		}

		if (typeof node.attrs.title === "string" && node.attrs.title !== "") {
			audio.title = node.attrs.title;
		}

		return audio;
	}

	private createCustomElementDOM(node: ProseMirrorNode): HTMLElement {
		const template = document.createElement("template");
		template.innerHTML = String(node.attrs.html);
		const element = template.content.firstElementChild;

		if (element instanceof HTMLElement) {
			return element;
		}

		const fallback = document.createElement("div");
		fallback.dataset.tpProseEditorCustomElement = "";
		return fallback;
	}

	private shouldIgnoreCustomElementEvent(event: Event): boolean {
		if (event.type === "focus" || event.type === "blur") {
			return true;
		}

		if (
			event.type === "mousedown" ||
			event.type === "mouseup" ||
			event.type === "click" ||
			event.type === "dblclick" ||
			event.type === "pointerdown" ||
			event.type === "pointerup" ||
			event.type === "keydown" ||
			event.type === "keyup" ||
			event.type === "keypress" ||
			event.type === "input" ||
			event.type === "change"
		) {
			return true;
		}

		const target = event.target;

		if (!(target instanceof Element)) {
			return false;
		}

		return (
			target.closest(
				'input, textarea, select, button, label, [contenteditable="true"]',
			) !== null
		);
	}

	private createTableNode(
		rows: number,
		columns: number,
	): ProseMirrorNode | null {
		const rowCount = Math.max(1, Math.floor(rows));
		const columnCount = Math.max(1, Math.floor(columns));
		const tableCell = getNodeType("table_cell");
		const tableRow = getNodeType("table_row");
		const table = getNodeType("table");

		const rowNodes = Array.from({ length: rowCount }, (): ProseMirrorNode => {
			const cellNodes = Array.from(
				{ length: columnCount },
				(): ProseMirrorNode => {
					const cell = tableCell.createAndFill();

					if (cell === null) {
						throw new Error("Unable to create table cell.");
					}

					return cell;
				},
			);

			return tableRow.create(null, cellNodes);
		});

		return table.create(null, rowNodes);
	}

	private runTableCommand(command: ProseMirrorCommand): boolean {
		if (this.editorView === null) {
			return false;
		}

		return command(
			this.editorView.state,
			this.editorView.dispatch,
			this.editorView,
		);
	}

	private handleToolbarMouseDown = (event: MouseEvent): void => {
		const target = event.target;

		if (!(target instanceof Element)) {
			return;
		}

		const button = target.closest<HTMLElement>(
			'tp-icon-button[data-command="html"]',
		);

		if (button === null || button.hasAttribute("disabled")) {
			return;
		}

		event.preventDefault();
	};

	private handleToolbarClick = (event: MouseEvent): void => {
		const target = event.target;

		if (!(target instanceof Element)) {
			return;
		}

		const button = target.closest<HTMLElement>("tp-icon-button[data-command]");

		if (
			button === null ||
			this.editorView === null ||
			button.hasAttribute("disabled")
		) {
			return;
		}

		event.preventDefault();
		const command = button.dataset.command as TpProseEditorCommand;
		this.runCommand(command);

		if (
			![
				"copy",
				"cut",
				"files",
				"emoji-picker",
				"format",
				"html",
				"insert-table",
				"list",
				"media",
				"icon-picker",
				"more",
				"paste",
				"search",
				"select-all",
				"structure",
				"types",
				"components",
				"markup",
				"symbol-picker",
			].includes(command)
		) {
			this.focus();
		}
	};

	private runCommand(command: TpProseEditorCommand): void {
		if (
			this.querySelector(
				`tp-icon-button[data-command="${command}"]`,
			)?.hasAttribute("disabled")
		)
			return;
		if (this.editorView === null) {
			return;
		}

		if (this.htmlSourceElement && (command === "undo" || command === "redo")) {
			void this.htmlSourceElement[command]();
			return;
		}
		if (command === "structure") {
			this.toggleStructure();
			return;
		}
		if (command === "more") {
			this.toggleSecondaryToolbar();
			return;
		}

		if (this.toggleDropdownCommand(command)) return;

		if (["copy", "cut", "paste", "select-all"].includes(command)) {
			void this.runClipboardCommand(command);
			return;
		}

		const commandMap: Partial<
			Record<TpProseEditorCommand, ProseMirrorCommand>
		> = {
			"format-bold": toggleMark(getMarkType("strong")),
			"format-clear": this.clearFormatting,
			"format-code": toggleMark(getMarkType("code")),
			"format-code-block": setBlockType(getNodeType("code_block")),
			"format-list-bulleted": wrapInList(getNodeType("bullet_list")),
			"format-list-numbered": wrapInList(getNodeType("ordered_list")),
			"format-list-text": this.insertDefinitionList,
			"insert-list-item": (state, dispatch) => {
				const { $from } = state.selection;
				for (let depth = $from.depth; depth > 0; depth--) {
					if ($from.node(depth).type !== getNodeType("list_item")) continue;
					const pos = $from.after(depth);
					const item = getNodeType("list_item").create(
						null,
						getNodeType("paragraph").create(),
					);
					const tr = state.tr.insert(pos, item);
					dispatch?.(
						tr
							.setSelection(TextSelection.create(tr.doc, pos + 2))
							.scrollIntoView(),
					);
					return true;
				}
				return false;
			},
			"format-math": this.insertInlineMath,
			"format-header-1": this.toggleHeading(1),
			"format-header-2": this.toggleHeading(2),
			"format-header-3": this.toggleHeading(3),
			"format-header-4": this.toggleHeading(4),
			"format-header-5": this.toggleHeading(5),
			"format-header-6": this.toggleHeading(6),
			"format-italic": toggleMark(getMarkType("em")),
			"format-quote-open": wrapIn(getNodeType("blockquote")),
			"format-strikethrough": toggleMark(getMarkType("strikethrough")),
			"format-subscript": toggleMark(getMarkType("subscript")),
			"format-superscript": toggleMark(getMarkType("superscript")),
			"format-text": setBlockType(getNodeType("paragraph")),
			"format-underline": toggleMark(getMarkType("underline")),
			"insert-horizontal-rule": this.insertHorizontalRule,
			"insert-math-block": this.insertMathBlock,
			"insert-markdown-block": this.insertMarkdownBlock,
			"insert-markup-asciidoc": this.insertMarkupBlock("asciidoc"),
			"insert-markup-html": this.insertMarkupBlock("html"),
			"insert-markup-latex": this.insertMarkupBlock("latex"),
			"insert-markup-markdown": this.insertMarkupBlock("markdown"),
			"insert-markup-restructuredtext":
				this.insertMarkupBlock("restructuredtext"),
			"insert-audio": this.insertAudio,
			"insert-image": this.insertImage,
			"insert-video": this.insertVideo,
			link: this.toggleLink,
			redo,
			undo,
		};

		if (this.readonly) return;
		commandMap[command]?.(
			this.editorView.state,
			this.editorView.dispatch,
			this.editorView,
		);
		if (command === "format-code-block") {
			const { $from } = this.editorView.state.selection;
			if ($from.parent.type === getNodeType("code_block"))
				this.focusBlockSource($from.before());
		}
		this.updateToolbarState();
	}

	private toggleDropdownCommand(command: TpProseEditorCommand): boolean {
		const dropdownMap: Partial<
			Record<TpProseEditorCommand, TpDropdownElement | null>
		> = {
			files: this.fileDropdownElement,
			"emoji-picker": this.emojiPickerDropdownElement,
			format: this.formatDropdownElement,
			html: this.htmlDropdownElement,
			"insert-table": this.tableDropdownElement,
			list: this.listDropdownElement,
			media: this.mediaDropdownElement,
			"icon-picker": this.iconPickerDropdownElement,
			"symbol-picker": this.symbolPickerDropdownElement,
			types: this.typeDropdownElement,
			components: this.componentDropdown,
			markup: this.markupDropdown,
		};

		const dropdown = dropdownMap[command];

		if (dropdown === undefined) {
			if (command === "search") {
				this.toggleSearch();
				return true;
			}

			return false;
		}

		if (dropdown === null) {
			return true;
		}

		const willOpen = !dropdown.open;
		if (willOpen && command === "components" && this.editorView) {
			const { selection } = this.editorView.state;
			const edit = dropdown.querySelector("[data-edit-component]");
			const available = this.componentTargets(selection).length > 0;
			edit?.setAttribute("aria-disabled", String(!available));
		}
		if (willOpen && command === "icon-picker") {
			const icon = this.selectedInlineIcon();
			const apply = dropdown.querySelector<HTMLElement>("[data-apply-icon]");
			if (apply) apply.hidden = !icon;
			const view = this.editorView;
			const parent = view?.domAtPos(view.state.selection.from).node;
			const size =
				parent instanceof Element
					? getComputedStyle(parent)
							.getPropertyValue("--tp-prose-editor-icon-size")
							.trim()
					: "";
			dropdown
				.querySelector<TpIconPicker>("tp-icon-picker")
				?.setIconOptionsFrom(icon, size || "1em");
		}
		dropdown.toggle();

		if (willOpen) {
			dropdown
				.querySelector<HTMLElement>(
					command === "icon-picker"
						? "tp-icon-picker input"
						: 'li[role="menuitem"], button, input',
				)
				?.focus();
			return true;
		}

		this.editorView?.focus();
		return true;
	}

	/** Moves the caret into a new paragraph before or after the innermost layout or button. */
	public exitContainer(position: "before" | "after" = "after"): boolean {
		const view = this.editorView;
		if (!view || this.readonly || this.htmlMode || this.htmlRenderMode)
			return false;
		const { $from, $to } = view.state.selection;
		for (let depth = $from.sharedDepth($to.pos); depth > 0; depth--) {
			const type = $from.node(depth).type;
			if (
				type !== getNodeType("layout") &&
				type !== getNodeType("button_label")
			)
				continue;
			this.insertParagraphAt(
				view,
				position === "before" ? $from.before(depth) : $from.after(depth),
			);
			view.focus();
			return true;
		}
		return false;
	}

	private insertParagraphAt(view: EditorView, pos: number): void {
		const tr = view.state.tr.insert(pos, getNodeType("paragraph").create());
		view.dispatch(
			tr.setSelection(TextSelection.create(tr.doc, pos + 1)).scrollIntoView(),
		);
	}

	// Direct media children share the layout's figure instead of generating another one.
	private syncFigureContent(
		tr: Transaction,
		layout: ProseMirrorNode,
		start: number,
		figure: boolean,
		value: string,
	): void {
		let captionPos = -1;
		layout.forEach((child, offset) => {
			if (child.type === getNodeType("figcaption")) captionPos = start + offset;
			if ("inFigure" in child.attrs && child.attrs.inFigure !== figure) {
				tr.setNodeMarkup(start + offset, undefined, {
					...child.attrs,
					inFigure: figure,
				});
			}
		});
		const text = value.trim();
		if (captionPos < 0) {
			if (figure && text)
				tr.insert(
					start + layout.content.size,
					getNodeType("figcaption").create(
						{ tag: "figcaption", attributes: {} },
						schema.text(text),
					),
				);
			return;
		}
		const caption = tr.doc.nodeAt(captionPos);
		if (!caption) return;
		if (!figure) {
			tr.setNodeMarkup(captionPos, getNodeType("paragraph"), {
				attributes: caption.attrs.attributes,
			});
		} else if (text !== caption.textContent.trim()) {
			if (text)
				tr.replaceWith(
					captionPos + 1,
					captionPos + caption.nodeSize - 1,
					schema.text(text),
				);
			else tr.delete(captionPos, captionPos + caption.nodeSize);
		}
	}

	/** Wraps selected blocks or edits a container around the cursor. */
	public openLayoutDialog(): void {
		const view = this.editorView;
		if (!view || this.readonly || this.htmlMode || this.htmlRenderMode) return;
		const { $from, to } = view.state.selection;
		const dialog = document.createElement("dialog");
		dialog.dataset.tpProseEditorAuthor = "";
		dialog.setAttribute("aria-label", "Layout");
		dialog.innerHTML = `
			<header>
				<strong data-layout-title><tp-icon name="${layoutIcon}" aria-hidden="true"></tp-icon>Layout</strong>
				<tp-icon-button name="close" label="Close"></tp-icon-button>
			</header>
			<div data-layout-fields>
				<tp-radio-list name="container" label="Container" orientation="horizontal" value="1"><ul><li>Wrap selection in a new container</li></ul></tp-radio-list>
				<tp-radio-list name="tag" label="Element" orientation="horizontal"><ul>${layoutTags.map((name) => `<li>${name}</li>`).join("")}</ul></tp-radio-list>
				<tp-textfield name="summary" label="Summary" placeholder="Details" clearable hidden></tp-textfield>
				<tp-textfield name="caption" label="Caption" placeholder="Optional figure caption" clearable hidden></tp-textfield>
				<tp-textfield name="id" label="ID" placeholder="Optional unique identifier" clearable></tp-textfield>
				<tp-textfield name="classes" label="CSS classes" placeholder="Optional space-separated class names" clearable></tp-textfield>
			</div>
			<footer>
				<tp-button variant="brand" value="apply">Apply</tp-button>
				<tp-button value="cancel" outlined>Cancel</tp-button>
				<tp-button value="remove" outlined>Unwrap</tp-button>
				<tp-button value="after" outlined>Paragraph after</tp-button>
			</footer>`;
		const [container, tag] = dialog.querySelectorAll("tp-radio-list");
		const [summary, caption, id, classes] =
			dialog.querySelectorAll("tp-textfield");
		const list = container?.querySelector("ul");
		if (!container || !list || !tag || !summary || !caption || !id || !classes)
			return;
		const depths = [0];
		const currentDepth = () => depths[Number(container.value) - 1] ?? 0;
		const currentTag = () => layoutTags[Number(tag.value) - 1] ?? "article";
		const updateLayoutFields = () => {
			const depth = currentDepth();
			const first = depth ? $from.node(depth).firstChild : null;
			caption.hidden = currentTag() !== "figure";
			summary.hidden =
				currentTag() !== "details" || first?.type === getNodeType("summary");
		};
		tag.addEventListener("tp-radio-list-change", updateLayoutFields);
		for (let depth = 1; depth <= $from.depth; depth++) {
			const node = $from.node(depth);
			if (
				node.type !== getNodeType("layout") ||
				!layoutTags.includes(node.attrs.tag) ||
				to > $from.end(depth)
			)
				continue;
			const label = [
				node.attrs.attributes.id
					? `${node.attrs.tag}#${node.attrs.attributes.id}`
					: node.attrs.tag,
				...(node.attrs.attributes.class || "").split(/\s+/).filter(Boolean),
			].join(".");
			const item = document.createElement("li");
			item.textContent = label;
			list.append(item);
			depths.push(depth);
		}
		if (depths.length === 1) container.remove();
		dialog
			.querySelector("tp-icon-button")
			?.addEventListener("click", () => this.closeLayoutDialog());
		const actions = dialog.querySelectorAll("tp-button");
		for (const action of ["apply", "cancel", "remove", "after"] as const) {
			dialog
				.querySelector(`footer > tp-button[value="${action}"]`)
				?.addEventListener("click", () => this.closeLayoutDialog(action));
		}
		const refresh = () => {
			const depth = currentDepth();
			const node = depth ? $from.node(depth) : null;
			tag.value = String(layoutTags.indexOf(node?.attrs.tag ?? "article") + 1);
			id.value = node?.attrs.attributes.id ?? "";
			classes.value = node?.attrs.attributes.class ?? "";
			caption.value =
				node?.children.find((child) => child.type === getNodeType("figcaption"))
					?.textContent ?? "";
			updateLayoutFields();
			for (const button of actions) {
				if (button.matches('[value="remove"], [value="after"]'))
					button.hidden = !depth;
			}
		};
		container.addEventListener("tp-radio-list-change", refresh);
		this.showAuthorDialog(dialog, (action) => {
			const depth = currentDepth();
			const attributes = depth ? { ...$from.node(depth).attrs.attributes } : {};
			if (id.value.trim()) attributes.id = id.value.trim();
			else delete attributes.id;
			if (classes.value.trim()) attributes.class = classes.value.trim();
			else delete attributes.class;
			const attrs = { tag: currentTag(), attributes };
			const applyLayout = (tr: Transaction, pos: number) => {
				const layout = tr.doc.nodeAt(pos);
				if (!layout) return;
				this.syncFigureContent(
					tr,
					layout,
					pos + 1,
					attrs.tag === "figure",
					caption.value,
				);
				const first = tr.doc.nodeAt(pos)?.firstChild;
				if (attrs.tag === "details" && first?.type !== getNodeType("summary")) {
					const title = summary.value.trim();
					const heading = getNodeType("summary").create(
						{ tag: "summary", attributes: {} },
						schema.text(title || "Details"),
					);
					tr.insert(pos + 1, heading);
					if (!title)
						tr.setSelection(
							TextSelection.create(tr.doc, pos + 2, pos + heading.nodeSize),
						);
				} else if (
					attrs.tag !== "details" &&
					first?.type === getNodeType("summary")
				) {
					tr.setNodeMarkup(pos + 1, getNodeType("paragraph"), {
						attributes: first.attrs.attributes,
					});
				}
				view.dispatch(tr.scrollIntoView());
			};
			if (!depth) {
				const range = $from.blockRange(view.state.selection.$to);
				if (range)
					wrapIn(getNodeType("layout"), attrs)(view.state, (tr) =>
						applyLayout(tr, range.start),
					);
			} else if (action === "after") {
				this.insertParagraphAt(view, $from.after(depth));
			} else if (action === "remove") {
				const pos = $from.before(depth);
				const node = $from.node(depth);
				const tr = view.state.tr.replaceWith(
					pos,
					$from.after(depth),
					node.content,
				);
				this.syncFigureContent(tr, node, pos, false, "");
				if (node.firstChild?.type === getNodeType("summary")) {
					tr.setNodeMarkup(pos, getNodeType("paragraph"), {
						attributes: node.firstChild.attrs.attributes,
					});
				}
				view.dispatch(tr);
			} else {
				const pos = $from.before(depth);
				applyLayout(view.state.tr.setNodeMarkup(pos, undefined, attrs), pos);
			}
		});
		refresh();
	}

	/** Closes the component editor, discarding pending changes unless an action is specified. */
	public async closeComponentDialog(
		action: "apply" | "cancel" | "unwrap" | "after" = "cancel",
	): Promise<void> {
		const dialog = this.querySelector<HTMLDialogElement>(
			":scope > dialog[data-tp-prose-editor-component][open]",
		);
		if (!dialog) return;
		const button = dialog.querySelector<HTMLElementTagNameMap["tp-button"]>(
			`:scope > footer > tp-button[value="${action}"]`,
		);
		if (!button || button.disabled || button.hidden) return;
		if (action === "apply") {
			const editor = dialog.querySelector("tp-component-editor");
			if (
				!editor ||
				!(await editor.flushContent()) ||
				!dialog.open ||
				!editor.isConnected
			)
				return;
		}
		this.finishAuthorDialog(dialog, action);
	}

	/** Applies or cancels a layout edit, unwraps the container or adds a paragraph after it. */
	public closeLayoutDialog(
		action: "apply" | "cancel" | "remove" | "after" = "cancel",
	): void {
		const dialog = this.querySelector<HTMLDialogElement>(
			":scope > dialog[data-tp-prose-editor-author][open]",
		);
		const button = dialog?.querySelector<HTMLElement>(
			`footer > tp-button[value="${action}"]`,
		);
		if (dialog && button && !button.hidden)
			this.finishAuthorDialog(dialog, action);
	}

	private finishAuthorDialog(dialog: HTMLDialogElement, action: string): void {
		if (typeof dialog.close === "function") dialog.close(action);
		else {
			dialog.returnValue = action;
			dialog.removeAttribute("open");
			dialog.dispatchEvent(new Event("close"));
		}
	}

	/** Shows or hides the reference for the component being edited. */
	public toggleComponentDoc(): void {
		const dialog = this.querySelector<HTMLDialogElement>(
			":scope > dialog[data-tp-prose-editor-component]",
		);
		const drawer = dialog?.querySelector<TpDrawer>(
			":scope > tp-drawer[data-component-doc]",
		);
		const editor = dialog?.querySelector("tp-component-editor");
		if (!drawer || !editor?.tag.startsWith("tp-")) return;
		if (drawer.open) {
			drawer.hide();
			return;
		}
		const doc = document.createElement("tp-component-doc");
		doc.tag = editor.tag;
		doc.setAttribute("initial-tab", "attributes");
		drawer.label = `Component documentation · ${editor.tag}`;
		drawer.setContent(doc);
		drawer.show();
		drawer.querySelector<HTMLElement>("[data-tp-drawer-close]")?.focus();
	}

	/** Opens the markup block language menu on the secondary toolbar. */
	public openMarkupBlocks(): void {
		this.runCommand("markup");
	}

	/** Opens the categorized TP component menu. */
	public openComponents(): void {
		this.runCommand("components");
	}

	/** Opens the component viewer for the current button or creates a button from the paragraph. */
	public openButtonDialog(): void {
		this.openComponentDialog(
			this.editorView?.state.selection.$from.parent.type ===
				getNodeType("button_label")
				? undefined
				: "tp-button",
		);
	}

	private componentTargets(selection: Selection) {
		const targets: { node: ProseMirrorNode; pos: number; tag: string }[] = [];
		const add = (node: ProseMirrorNode, pos: number) => {
			const tag = authoredTag(node);
			if (tag && isCustomElementName(tag)) targets.push({ tag, pos, node });
		};
		if (selection instanceof NodeSelection) add(selection.node, selection.from);
		const { $from } = selection;
		for (let depth = $from.depth; depth > 0; depth--)
			add($from.node(depth), $from.before(depth));
		return targets;
	}

	/** Inserts a component by tag, or edits the component at the selection when no tag is supplied. */
	public openComponentDialog(tag?: string): void {
		const view = this.editorView;
		if (!view || this.readonly || this.htmlMode || this.htmlRenderMode) return;
		const { doc, selection } = view.state;
		const { $from, $to } = selection;
		const targets = tag ? [] : this.componentTargets(selection);
		if (
			tag
				? !isCustomElementName(tag) ||
					(tag.startsWith("tp-") &&
						!componentGroups.some((group) => group.tags.includes(tag)))
				: !targets.length
		)
			return;

		const dialog = document.createElement("dialog");
		dialog.dataset.tpProseEditorComponent = "";
		dialog.setAttribute(
			"aria-label",
			tag ? "Insert component" : "Edit component",
		);
		dialog.innerHTML = `<header><strong></strong><select aria-label="Component"></select>
			<tp-icon-button name="help" label="Component documentation" data-component-help aria-expanded="false"></tp-icon-button>
			<tp-icon-button name="close" label="Close" data-component-close></tp-icon-button></header>
			<div data-component-host></div>
			<footer>
				<tp-button variant="brand" value="apply" disabled>Apply</tp-button>
				<tp-button value="cancel" outlined>Cancel</tp-button>
				<tp-button value="unwrap" outlined>Unwrap</tp-button>
				<tp-button value="after" outlined>Paragraph after</tp-button>
			</footer>
			<tp-drawer data-component-doc placement="end" width="min(42rem, 92vw)"></tp-drawer>`;
		dialog
			.querySelector("[data-component-close]")
			?.addEventListener("click", () => this.closeComponentDialog());
		for (const action of ["apply", "cancel", "unwrap", "after"] as const) {
			dialog
				.querySelector(`footer > tp-button[value="${action}"]`)
				?.addEventListener("click", () => this.closeComponentDialog(action));
		}
		const help = dialog.querySelector<HTMLElement>("[data-component-help]");
		const drawer = dialog.querySelector<TpDrawer>(
			":scope > tp-drawer[data-component-doc]",
		);
		if (!help || !drawer) return;
		help.addEventListener("click", () => this.toggleComponentDoc());
		drawer.addEventListener("tp-drawer-toggle", (event) => {
			if (event.target !== drawer) return;
			help.setAttribute("aria-expanded", String(drawer.open));
			if (!drawer.open && drawer.querySelector("tp-component-doc")) {
				drawer.setContent([]);
				help.focus();
			}
		});
		dialog.addEventListener("keydown", (event) => {
			if (event.key !== "Escape" || !drawer.open || event.defaultPrevented)
				return;
			event.preventDefault();
			event.stopPropagation();
			drawer.hide();
		});
		const chooser = dialog.querySelector("select");
		const heading = dialog.querySelector("strong");
		const host = dialog.querySelector("[data-component-host]");
		const unwrap = dialog.querySelector<HTMLElementTagNameMap["tp-button"]>(
			'footer > tp-button[value="unwrap"]',
		);
		const after = dialog.querySelector<HTMLElementTagNameMap["tp-button"]>(
			'footer > tp-button[value="after"]',
		);
		const apply = dialog.querySelector<HTMLElementTagNameMap["tp-button"]>(
			'footer > tp-button[value="apply"]',
		);
		if (!chooser || !heading || !host || !unwrap || !after || !apply) return;
		for (const [index, target] of targets.entries())
			chooser.append(new Option(target.tag, String(index)));
		chooser.hidden = targets.length < 2;
		const range = $from.blockRange($to);
		const paragraph =
			$from.sameParent($to) && $from.parent.type === getNodeType("paragraph");
		let viewer: TpComponentEditor;
		const load = () => {
			const target = targets[chooser.selectedIndex];
			const name = tag ?? target?.tag;
			if (!name) return;
			heading.textContent = (tag ? "Insert " : "Edit ") + name;
			help.hidden = !name.startsWith("tp-");
			if (help.hidden && drawer.open) drawer.hide();
			unwrap.hidden =
				!target || !["layout", "button_label"].includes(target.node.type.name);
			after.hidden = !target || target.node.isInline;
			apply.disabled = true;
			viewer = document.createElement(
				"tp-component-editor",
			) as TpComponentEditor;
			viewer.setAttribute("tag", name);
			const original =
				target && DOMSerializer.fromSchema(schema).serializeNode(target.node);
			let source = original instanceof Element ? original.outerHTML : undefined;
			if (!source && tpLayouts.includes(name) && range) {
				const wrapper = document.createElement("template");
				wrapper.content.append(
					DOMSerializer.fromSchema(schema).serializeFragment(
						doc.slice(range.start, range.end).content,
					),
				);
				source = `<${name}>${wrapper.innerHTML}</${name}>`;
			} else if (!source && name === "tp-button") {
				const wrapper = document.createElement("template");
				if (paragraph)
					wrapper.content.append(
						DOMSerializer.fromSchema(schema).serializeFragment(
							$from.parent.content,
						),
					);
				source = `<tp-button variant="brand">${wrapper.innerHTML || "Button"}</tp-button>`;
			}
			if (source) {
				const script = document.createElement("script");
				script.type = "tp/html";
				script.textContent = source;
				viewer.append(script);
			}
			viewer.addEventListener(
				"tp-component-editor-ready",
				(event) => {
					apply.disabled = !(event as CustomEvent<{ editable: boolean }>).detail
						.editable;
				},
				{ once: true },
			);
			host.replaceChildren(viewer);
			const reference = drawer.querySelector("tp-component-doc");
			if (reference && !help.hidden) {
				drawer.label = `Component documentation · ${name}`;
				reference.tag = name;
			}
		};
		chooser.addEventListener("change", load);
		this.showAuthorDialog(dialog, (action) => {
			const target = targets[chooser.selectedIndex];
			const tr = view.state.tr;
			if (target && action === "after") {
				const pos = target.pos + target.node.nodeSize;
				tr.insert(pos, getNodeType("paragraph").create());
				tr.setSelection(TextSelection.create(tr.doc, pos + 1));
			} else if (target && action === "unwrap") {
				tr.replaceWith(
					target.pos,
					target.pos + target.node.nodeSize,
					target.node.isTextblock
						? getNodeType("paragraph").create(null, target.node.content)
						: target.node.content,
				);
			} else {
				const html = viewer.getConfiguredHTML();
				if (!html) return;
				if (!target && tag === "tp-icon") {
					this.insertInlineIcon(html);
					return;
				}
				const parsed = this.parseHTML(
					target?.node.isInline ? `<p>${html}</p>` : html,
				).firstChild;
				if (!parsed) return;
				if (target) {
					const replacement = target.node.isInline
						? parsed.firstChild?.mark(target.node.marks)
						: parsed;
					if (!replacement) return;
					tr.replaceWith(
						target.pos,
						target.pos + target.node.nodeSize,
						replacement,
					);
				} else if (tag && tpLayouts.includes(tag) && range) {
					tr.replaceWith(range.start, range.end, parsed);
					tr.setSelection(Selection.near(tr.doc.resolve(range.start + 1)));
				} else if (
					paragraph &&
					(tag === "tp-button" || !$from.parent.content.size)
				) {
					tr.replaceWith($from.before(), $from.after(), parsed);
				} else tr.replaceSelectionWith(parsed);
			}
			view.dispatch(tr.scrollIntoView());
			this.loadRenderedTpComponents();
		});
		load();
	}

	private showAuthorDialog(
		dialog: HTMLDialogElement,
		apply: (action: string) => void,
	): void {
		const state = this.editorView?.state;
		dialog.addEventListener(
			"close",
			() => {
				dialog.remove();
				if (
					this.editorView?.state.doc === state?.doc &&
					["apply", "remove", "unwrap", "after"].includes(dialog.returnValue)
				)
					apply(dialog.returnValue);
				this.editorView?.focus();
			},
			{ once: true },
		);
		this.append(dialog);
		if (typeof dialog.showModal === "function") dialog.showModal();
		else dialog.setAttribute("open", "");
	}

	private handleMenuItemSelect = (event: Event): void => {
		const customEvent = event as CustomEvent<{ item?: Element }>;
		const item = customEvent.detail.item;

		if (!(item instanceof HTMLElement)) {
			return;
		}

		if (item.getAttribute("aria-disabled") === "true") {
			return;
		}

		const menuCommand = item.dataset.menuCommand as
			| TpProseEditorCommand
			| undefined;
		const fileAction = item.dataset.fileAction as
			| TpProseEditorCommand
			| undefined;
		const htmlAction = item.dataset.htmlAction;
		const tableAction = item.dataset.tableAction;

		if (
			item.hasAttribute("data-edit-component") ||
			item.dataset.insertComponent
		) {
			item.closest<TpDropdownElement>("tp-dropdown")?.hide();
			this.openComponentDialog(item.dataset.insertComponent);
			return;
		}
		if (menuCommand === "layout") {
			item.closest<TpDropdownElement>("tp-dropdown")?.hide();
			this.openLayoutDialog();
			return;
		}

		if (menuCommand !== undefined) {
			this.runCommand(menuCommand);
			item.closest<TpDropdownElement>("tp-dropdown")?.hide();
			this.editorView?.focus();
			return;
		}

		if (fileAction !== undefined) {
			this.runFileAction(fileAction);
			item.closest<TpDropdownElement>("tp-dropdown")?.hide();
			return;
		}

		if (htmlAction !== undefined) {
			this.runHTMLAction(htmlAction);
			item.closest<TpDropdownElement>("tp-dropdown")?.hide();
			return;
		}

		if (tableAction !== undefined) {
			this.runTableAction(tableAction);
		}
	};

	private handleGenericMenuKeydown = (event: KeyboardEvent): void => {
		if (event.key !== "Escape") {
			return;
		}

		event.preventDefault();
		(event.currentTarget as HTMLElement | null)
			?.closest<TpDropdownElement>("tp-dropdown")
			?.hide();
		this.editorView?.focus();
	};

	private runFileAction(action: TpProseEditorCommand): void {
		if (action.startsWith("import-")) {
			const format = proseMarkupFormats.find(
				(format) => action === `import-${format.language}`,
			);
			if (format && this.markdownFileInputElement) {
				this.markdownFileInputElement.accept = format.accept;
				this.markdownFileInputElement.dataset.importLanguage = format.language;
				this.openFileInput(this.markdownFileInputElement);
			}
			return;
		}
		if (action.startsWith("export-")) {
			const format = proseMarkupFormats.find(
				(format) => action === `export-${format.language}`,
			);
			if (format)
				void this.downloadMarkup(format.language).catch((error) =>
					this.dispatchEvent(
						new CustomEvent("tp-prose-editor-error", {
							bubbles: true,
							detail: { error },
						}),
					),
				);
			return;
		}
		switch (action) {
			case "load-html":
				this.htmlFileInputElement?.click();
				break;
			case "import-markdown":
				this.markdownFileInputElement?.click();
				break;
			case "save-html":
				this.downloadHTML("prose-editor.html");
				break;
			case "save-html-as":
			case "save-html-cdn":
			case "save-html-standalone":
				void this.saveHTMLFromMenu(
					action === "save-html-as"
						? "local"
						: action === "save-html-cdn"
							? "cdn"
							: "standalone",
				);
				break;
		}
	}

	private openFileInput(input: HTMLInputElement | null): void {
		if (input === null) {
			return;
		}

		input.value = "";
		input.click();
	}

	private runHTMLAction(action: string): void {
		switch (action) {
			case "editor":
				this.restoreEditorMode();
				break;
			case "render":
				this.setHTMLRenderMode();
				break;
			case "code":
			case "css":
			case "javascript":
			case "head":
				this.setHTMLCodeMode(action);
				break;
		}
	}

	private handleHtmlFileChange = (event: Event): void => {
		void this.loadSelectedHTMLFile(event);
	};

	private handleMarkdownFileChange = (event: Event): void => {
		void this.loadSelectedMarkdownFile(event).catch((error) =>
			this.dispatchEvent(
				new CustomEvent("tp-prose-editor-error", {
					bubbles: true,
					detail: { error },
				}),
			),
		);
	};

	private handleImageFileChange = (event: Event): void => {
		void this.loadSelectedMediaFile(event, "image");
	};

	private handleVideoFileChange = (event: Event): void => {
		void this.loadSelectedMediaFile(event, "video");
	};

	private handleAudioFileChange = (event: Event): void => {
		void this.loadSelectedMediaFile(event, "audio");
	};

	private handleSearchInput = (): void => {
		const query = this.searchInputElement?.value.trim() ?? "";
		this.syncSearchClearButton();

		if (query === "") {
			this.setSearchQuery("");
			return;
		}

		this.findNext(query);
	};

	private handleSearchClearClick = (event: MouseEvent): void => {
		event.preventDefault();
		event.stopPropagation();
		this.clearSearch();
	};

	private handleFileDropdownToggle = (): void =>
		this.syncDropdownButton("files", this.fileDropdownElement);
	private handleTypeDropdownToggle = (): void =>
		this.syncDropdownButton("types", this.typeDropdownElement);
	private handleFormatDropdownToggle = (): void =>
		this.syncDropdownButton("format", this.formatDropdownElement);
	private handleHTMLDropdownToggle = (): void =>
		this.syncDropdownButton("html", this.htmlDropdownElement);
	private handleListDropdownToggle = (): void =>
		this.syncDropdownButton("list", this.listDropdownElement);
	private handleMediaDropdownToggle = (): void =>
		this.syncDropdownButton("media", this.mediaDropdownElement);
	/** Shows or hides dashed HTML block outlines and container names in the visual editor. */
	public toggleStructure(): void {
		const view = this.editorView;
		if (!view || this.htmlMode || this.htmlRenderMode) return;
		view.setProps({
			decorations: view.props.decorations ? undefined : structureGuides(),
		});
		this.updateToolbarState();
	}

	/** Minimizes or restores the secondary toolbar. */
	toggleSecondaryToolbar(): void {
		if (this.secondaryToolbarElement === null) {
			return;
		}

		const willShow = this.secondaryToolbarElement.hidden;
		this.secondaryToolbarElement.hidden = !willShow;

		if (!willShow) {
			this.typeDropdownElement?.hide();
			this.componentDropdown?.hide();
			this.markupDropdown?.hide();
			this.formatDropdownElement?.hide();
			this.listDropdownElement?.hide();
		}

		this.updateToolbarState();
	}

	private syncDropdownButton(
		command: TpProseEditorCommand,
		dropdown: TpDropdownElement | null,
	): void {
		const buttons = this.querySelectorAll<HTMLElement>(
			`tp-icon-button[data-command="${command}"]`,
		);

		for (const button of buttons) {
			button.setAttribute("aria-expanded", String(dropdown?.open === true));
		}
	}

	private syncSearchClearButton(): void {
		if (
			this.searchClearButtonElement === null ||
			this.searchInputElement === null
		) {
			return;
		}

		this.searchClearButtonElement.hidden = false;
		this.searchClearButtonElement.setAttribute(
			"label",
			this.searchInputElement.value.trim() === ""
				? "Close search"
				: "Clear search",
		);
	}

	/** Clears the search query and matches. */
	clearSearch(): void {
		if (this.searchInputElement === null) {
			return;
		}

		if (this.searchInputElement.value.trim() === "") {
			this.searchInputElement.hidden = true;
			if (this.searchControlElement !== null) {
				this.searchControlElement.hidden = true;
			}
			this.editorView?.focus();
			return;
		}

		this.searchInputElement.value = "";
		this.setSearchQuery("");
		this.syncSearchClearButton();
		this.searchInputElement.focus();
	}

	/** Closes the table commands dropdown. */
	closeTableMenu(): void {
		if (this.tableDropdownElement === null) {
			return;
		}

		this.tableDropdownElement.hide();
	}

	private handleTableDropdownToggle = (): void => {
		this.toolbarElement
			?.querySelector<HTMLElement>(
				'tp-icon-button[data-command="insert-table"]',
			)
			?.setAttribute(
				"aria-expanded",
				String(this.tableDropdownElement?.open === true),
			);
		this.syncTablePicker();
	};

	private runTableAction(action: string): void {
		switch (action) {
			case "insert":
				this.insertTable(this.readTableRows(), this.readTableColumns());
				this.closeTableMenu();
				break;
			case "add-caption":
				this.addTableCaption();
				this.closeTableMenu();
				this.editorView?.focus();
				break;
			case "add-row":
				this.addTableRowAfter();
				this.editorView?.focus();
				break;
			case "add-column":
				this.addTableColumnAfter();
				this.editorView?.focus();
				break;
			case "delete-row":
				this.deleteTableRow();
				this.editorView?.focus();
				break;
			case "delete-column":
				this.deleteTableColumn();
				this.editorView?.focus();
				break;
			case "delete-table":
				this.deleteTable();
				this.closeTableMenu();
				this.editorView?.focus();
				break;
		}
	}

	/** Adds or edits the selected table caption, respecting readonly mode. */
	public addTableCaption(): boolean {
		if (this.readonly) return false;
		if (this.editorView === null) {
			return false;
		}

		const { state } = this.editorView;
		const table = this.findTableForCaption();

		if (table === null) {
			return false;
		}

		const currentCaption =
			typeof table.node.attrs.caption === "string"
				? table.node.attrs.caption
				: "";
		const caption = window.prompt("Table caption", currentCaption);

		if (caption === null) {
			return false;
		}

		const nextAttrs = {
			...table.node.attrs,
			caption: caption.trim() === "" ? null : caption.trim(),
		};
		this.editorView.dispatch(
			state.tr
				.setNodeMarkup(table.position, undefined, nextAttrs)
				.scrollIntoView(),
		);
		return true;
	}

	private findTableForCaption(): {
		node: ProseMirrorNode;
		position: number;
	} | null {
		if (this.editorView === null) {
			return null;
		}

		const tableType = getNodeType("table");
		const { state } = this.editorView;
		const { $from } = state.selection;

		for (let depth = $from.depth; depth > 0; depth -= 1) {
			const node = $from.node(depth);

			if (node.type === tableType) {
				return { node, position: $from.before(depth) };
			}
		}

		let nearestTable: {
			distance: number;
			node: ProseMirrorNode;
			position: number;
		} | null = null;

		state.doc.descendants((node, position) => {
			if (node.type !== tableType) {
				return true;
			}

			const distance = Math.min(
				Math.abs(position - state.selection.from),
				Math.abs(position + node.nodeSize - state.selection.from),
			);

			if (nearestTable === null || distance < nearestTable.distance) {
				nearestTable = { distance, node, position };
			}

			return false;
		});

		return nearestTable;
	}

	private handleTableMenuKeydown = (event: KeyboardEvent): void => {
		if (event.key !== "Escape") {
			return;
		}

		event.preventDefault();
		this.closeTableMenu();
		this.editorView?.focus();
	};

	private handleTablePickerPointerOver = (event: PointerEvent): void => {
		const cell = this.getTablePickerCell(event.target);

		if (cell === null) {
			return;
		}

		this.selectTablePickerCell(cell);
	};

	private handleTablePickerClick = (event: MouseEvent): void => {
		const cell = this.getTablePickerCell(event.target);

		if (cell === null) {
			return;
		}

		event.preventDefault();
		this.selectTablePickerCell(cell);
		this.insertTable(this.readTableRows(), this.readTableColumns());
		this.closeTableMenu();
	};

	private getTablePickerCell(target: EventTarget | null): HTMLElement | null {
		if (!(target instanceof Element)) {
			return null;
		}

		return target.closest<HTMLElement>("[data-table-grid-cell]");
	}

	private selectTablePickerCell(cell: HTMLElement): void {
		this.selectedTableRows = this.readPositiveInteger(
			cell.dataset.tableRows ?? "",
			this.selectedTableRows,
		);
		this.selectedTableColumns = this.readPositiveInteger(
			cell.dataset.tableColumns ?? "",
			this.selectedTableColumns,
		);
		this.syncTablePicker();
	}

	private syncTablePicker(): void {
		const picker = this.toolbarElement?.querySelector<HTMLElement>(
			"[data-tp-prose-editor-table-picker]",
		);

		if (picker === null || picker === undefined) {
			return;
		}

		picker
			.querySelector<HTMLOutputElement>(
				"[data-tp-prose-editor-table-picker-size]",
			)
			?.replaceChildren(
				`${String(this.selectedTableRows)} x ${String(this.selectedTableColumns)}`,
			);

		const cells = picker.querySelectorAll<HTMLElement>(
			"[data-table-grid-cell]",
		);
		for (const cell of cells) {
			const rows = this.readPositiveInteger(cell.dataset.tableRows ?? "", 0);
			const columns = this.readPositiveInteger(
				cell.dataset.tableColumns ?? "",
				0,
			);
			const selected =
				rows <= this.selectedTableRows && columns <= this.selectedTableColumns;
			cell.toggleAttribute("data-selected", selected);
			cell.setAttribute(
				"aria-pressed",
				String(
					rows === this.selectedTableRows &&
						columns === this.selectedTableColumns,
				),
			);
		}
	}

	private readTableRows(): number {
		return this.selectedTableRows;
	}

	private readTableColumns(): number {
		return this.selectedTableColumns;
	}

	private readPositiveInteger(rawValue: string, fallback: number): number {
		const value = Number.parseInt(rawValue, 10);

		if (!Number.isFinite(value) || value < 1) {
			return fallback;
		}

		return value;
	}

	/** Opens or closes search. */
	toggleSearch(): void {
		if (this.searchInputElement === null) {
			return;
		}

		if (this.searchInputElement.hidden) {
			if (this.searchControlElement !== null) {
				this.searchControlElement.hidden = false;
			}
			this.searchInputElement.hidden = false;
			const selectedText = this.getSelectedText();

			if (selectedText !== "") {
				this.searchInputElement.value = selectedText;
			}

			this.syncSearchClearButton();
			this.searchInputElement.focus();
			this.searchInputElement.select();
			return;
		}

		if (this.searchInputElement.value.trim() !== "") {
			this.findNext(this.searchInputElement.value);
			return;
		}

		this.searchInputElement.hidden = true;
		if (this.searchControlElement !== null) {
			this.searchControlElement.hidden = true;
		}
		this.editorView?.focus();
	}

	private handleSearchInputKeydown = (event: KeyboardEvent): void => {
		if (this.searchInputElement === null) {
			return;
		}

		if (event.key === "Escape") {
			event.preventDefault();
			this.searchInputElement.hidden = true;
			if (this.searchControlElement !== null) {
				this.searchControlElement.hidden = true;
			}
			this.editorView?.focus();
			return;
		}

		if (event.key !== "Enter") {
			return;
		}

		event.preventDefault();
		const query = this.searchInputElement.value.trim();

		if (query === "") {
			return;
		}

		if (event.shiftKey) {
			this.findPrevious(query);
			return;
		}

		this.findNext(query);
	};

	private findSearchMatch(
		value: string | undefined,
		direction: "next" | "previous",
	): boolean {
		if (this.editorView === null) {
			return false;
		}

		const search = (value ?? this.searchInputElement?.value ?? "").trim();
		const query = new SearchQuery({ search });
		const { state } = this.editorView;
		const { from, to } = state.selection;
		let result =
			direction === "next"
				? query.findNext(state, to)
				: query.findPrev(state, from);

		if (result === null) {
			result =
				direction === "next"
					? query.findNext(state, 0, from)
					: query.findPrev(state, state.doc.content.size, to);
		}

		let transaction = setSearchState(state.tr, query);

		if (result !== null) {
			transaction = transaction
				.setSelection(
					TextSelection.create(transaction.doc, result.from, result.to),
				)
				.scrollIntoView();
		}

		this.editorView.dispatch(transaction);
		return result !== null;
	}

	private getSelectedText(): string {
		if (this.editorView === null) {
			return "";
		}

		const { from, to, empty } = this.editorView.state.selection;

		if (empty) {
			return "";
		}

		return this.editorView.state.doc.textBetween(from, to, " ").trim();
	}

	private updateToolbarState(): void {
		if (this.editorView === null || this.toolbarElement === null) {
			return;
		}

		const activeCommands = new Set<TpProseEditorCommand>();

		if (this.isMarkActive("strong")) {
			activeCommands.add("format-bold");
		}

		if (this.isMarkActive("em")) {
			activeCommands.add("format-italic");
		}

		if (this.isMarkActive("code")) {
			activeCommands.add("format-code");
		}

		if (this.isMarkActive("underline")) {
			activeCommands.add("format-underline");
		}

		if (this.isMarkActive("strikethrough")) {
			activeCommands.add("format-strikethrough");
		}

		if (this.isMarkActive("subscript")) {
			activeCommands.add("format-subscript");
		}

		if (this.isMarkActive("superscript")) {
			activeCommands.add("format-superscript");
		}

		const parentNode = this.editorView.state.selection.$from.parent;
		if (
			parentNode.type === getNodeType("heading") &&
			parentNode.attrs.level === 1
		) {
			activeCommands.add("format-header-1");
		}

		if (
			parentNode.type === getNodeType("heading") &&
			parentNode.attrs.level === 2
		) {
			activeCommands.add("format-header-2");
		}

		if (
			parentNode.type === getNodeType("heading") &&
			parentNode.attrs.level === 3
		) {
			activeCommands.add("format-header-3");
		}

		if (
			parentNode.type === getNodeType("heading") &&
			parentNode.attrs.level === 4
		) {
			activeCommands.add("format-header-4");
		}

		if (
			parentNode.type === getNodeType("heading") &&
			parentNode.attrs.level === 5
		) {
			activeCommands.add("format-header-5");
		}

		if (
			parentNode.type === getNodeType("heading") &&
			parentNode.attrs.level === 6
		) {
			activeCommands.add("format-header-6");
		}

		if (parentNode.type === getNodeType("paragraph")) {
			activeCommands.add("format-text");
		}

		if (this.isSelectAllActive()) {
			activeCommands.add("select-all");
		}

		const commandButtons = this.querySelectorAll<HTMLElement>(
			"tp-icon-button[data-command]",
		);
		const secondaryToolbarIsOpen =
			this.secondaryToolbarElement?.hidden === false;

		for (const button of commandButtons) {
			const command = button.dataset.command as TpProseEditorCommand;
			if (command === "structure") {
				const unavailable = this.htmlMode || this.htmlRenderMode;
				button.toggleAttribute("disabled", unavailable);
				if (!unavailable && this.editorView.props.decorations)
					activeCommands.add("structure");
			}
			const isToggle = [
				"format-bold",
				"format-code",
				"format-header-1",
				"format-header-2",
				"format-header-3",
				"format-header-4",
				"format-header-5",
				"format-header-6",
				"format-italic",
				"format-strikethrough",
				"format-subscript",
				"format-superscript",
				"format-text",
				"format-underline",
				"html",
				"more",
				"structure",
				"select-all",
			].includes(command);
			if (isToggle) {
				const pressed =
					activeCommands.has(command) ||
					(command === "html" && (this.htmlMode || this.htmlRenderMode)) ||
					(command === "more" && secondaryToolbarIsOpen)
						? "true"
						: "false";

				button.setAttribute("aria-pressed", pressed);
				button
					.querySelector(":scope > button")
					?.setAttribute("aria-pressed", pressed);
			} else {
				button.removeAttribute("aria-pressed");
				button
					.querySelector(":scope > button")
					?.removeAttribute("aria-pressed");
			}
		}
	}

	private isSelectAllActive(): boolean {
		if (this.htmlRenderMode && this.htmlRenderedElement !== null) {
			const selection = window.getSelection();

			if (selection === null || selection.rangeCount === 0) {
				return false;
			}

			return (
				selection.getRangeAt(0).commonAncestorContainer ===
				this.htmlRenderedElement
			);
		}

		if (this.htmlSourceElement !== null) {
			return this.htmlSourceElement.isAllSelected();
		}

		if (this.editorView === null) {
			return false;
		}

		const selection = this.editorView.state.selection;
		return selection instanceof AllSelection;
	}

	private isMarkActive(
		markName:
			| "code"
			| "em"
			| "strikethrough"
			| "strong"
			| "subscript"
			| "superscript"
			| "underline",
	): boolean {
		if (this.editorView === null) {
			return false;
		}

		const markType = getMarkType(markName);
		const { empty, $from, from, to } = this.editorView.state.selection;

		if (empty) {
			return (
				markType.isInSet(this.editorView.state.storedMarks ?? $from.marks()) !==
				undefined
			);
		}

		return this.editorView.state.doc.rangeHasMark(from, to, markType);
	}

	private clearFormatting: ProseMirrorCommand = (
		state: EditorState,
		dispatch?: (tr: Transaction) => void,
	): boolean => {
		if (dispatch === undefined) {
			return true;
		}

		const { from, to } = state.selection;
		let transaction = state.tr;

		for (const markType of Object.values(schema.marks)) {
			transaction = transaction.removeMark(from, to, markType);
		}

		transaction = transaction.setBlockType(from, to, getNodeType("paragraph"));
		dispatch(transaction);
		return true;
	};

	private insertHorizontalRule: ProseMirrorCommand = (
		state: EditorState,
		dispatch?: (tr: Transaction) => void,
	): boolean => {
		if (dispatch === undefined) {
			return true;
		}

		dispatch(
			state.tr
				.replaceSelectionWith(getNodeType("horizontal_rule").create())
				.scrollIntoView(),
		);
		return true;
	};

	private toggleHeading(level: number): ProseMirrorCommand {
		return (
			state: EditorState,
			dispatch?: (tr: Transaction) => void,
		): boolean => {
			const parentNode = state.selection.$from.parent;
			const isActiveHeading =
				parentNode.type === getNodeType("heading") &&
				parentNode.attrs.level === level;
			const nextType = isActiveHeading
				? getNodeType("paragraph")
				: getNodeType("heading");
			const nextAttrs = isActiveHeading ? null : { level };

			return setBlockType(nextType, nextAttrs)(state, dispatch);
		};
	}

	private insertInlineMath: ProseMirrorCommand = (
		state: EditorState,
		dispatch?: (tr: Transaction) => void,
	): boolean => {
		const tex = this.getSelectedTextOrPrompt(state, "Math");

		if (tex === null) {
			return false;
		}

		if (dispatch === undefined) {
			return true;
		}

		dispatch(
			state.tr
				.replaceSelectionWith(getNodeType("math_inline").create({ tex }))
				.scrollIntoView(),
		);
		return true;
	};

	private insertMathBlock: ProseMirrorCommand = (
		state: EditorState,
		dispatch?: (tr: Transaction) => void,
	): boolean => {
		const tex = state.doc
			.textBetween(state.selection.from, state.selection.to, "\n")
			.trim()
			.replace(/^\${1,2}|\${1,2}$/g, "")
			.trim();

		if (dispatch === undefined) {
			return true;
		}

		const { $from, $to } = state.selection;
		const replaceWholeParagraph =
			$from.parent.type === getNodeType("paragraph") &&
			$to.parent.type === getNodeType("paragraph") &&
			$from.before() === $to.before() &&
			$from.parentOffset === 0 &&
			$to.parentOffset === $to.parent.content.size;
		const from = replaceWholeParagraph ? $from.before() : state.selection.from;
		const to = replaceWholeParagraph ? $from.after() : state.selection.to;
		const mathBlock = getNodeType("math_block").create({ tex });
		const transaction = state.tr.replaceWith(from, to, mathBlock);
		const pos = this.prepareBlockSelection(transaction, mathBlock);
		if (pos === undefined) return false;
		dispatch(transaction.scrollIntoView());
		const dom = this.editorView?.nodeDOM(pos);
		if (dom) this.mathEditors.get(dom)?.();
		return true;
	};

	private getSelectedTextOrPrompt(
		state: EditorState,
		label: string,
	): string | null {
		const selectedText = state.doc
			.textBetween(state.selection.from, state.selection.to, "\n", "\n")
			.trim();

		if (selectedText !== "") {
			return selectedText
				.replace(/^\${1,2}/, "")
				.replace(/\${1,2}$/, "")
				.trim();
		}

		const prompted = window.prompt(label, "");

		if (prompted === null || prompted.trim() === "") {
			return null;
		}

		return prompted
			.trim()
			.replace(/^\${1,2}/, "")
			.replace(/\${1,2}$/, "")
			.trim();
	}

	private insertMarkdownBlock: ProseMirrorCommand = (
		state: EditorState,
		dispatch?: (tr: Transaction) => void,
	): boolean => {
		if (dispatch === undefined) {
			return true;
		}

		return this.insertMarkupBlock("markdown")(state, dispatch);
	};

	/** Keep a prose caret after the new block while its embedded editor has focus. */
	private prepareBlockSelection(
		tr: Transaction,
		block: ProseMirrorNode,
	): number | undefined {
		let position: number | undefined;
		tr.doc.descendants((node, pos) => {
			if (node === block) position = pos;
			return position === undefined;
		});
		if (position === undefined) return;
		const after = position + block.nodeSize;
		if (after === tr.doc.content.size) {
			tr.insert(after, getNodeType("paragraph").create());
		}
		tr.setSelection(TextSelection.near(tr.doc.resolve(after), 1));
		return position;
	}

	private focusBlockSource(position: number): void {
		const dom = this.editorView?.nodeDOM(position);
		if (!(dom instanceof HTMLElement)) return;
		const editor = dom.querySelector<HTMLElement>(":scope > tp-code-editor");
		if (!editor) return;
		const focus = () => {
			if (editor.isConnected) editor.focus();
		};
		editor.addEventListener("tp-code-editor-ready", focus, { once: true });
		queueMicrotask(focus);
	}

	private insertMarkupBlock =
		(language: MarkupBlockLanguage): ProseMirrorCommand =>
		(state: EditorState, dispatch?: (tr: Transaction) => void): boolean => {
			if (dispatch === undefined) return true;
			const block = getNodeType("markdown_block").create({
				html: "",
				language,
				markdown: "",
				view: "both",
			});
			const tr = state.tr.replaceSelectionWith(block);
			const pos = this.prepareBlockSelection(tr, block);
			dispatch(tr.scrollIntoView());
			if (pos !== undefined) this.focusBlockSource(pos);
			return true;
		};

	private insertDefinitionList: ProseMirrorCommand = (
		state: EditorState,
		dispatch?: (tr: Transaction) => void,
	): boolean => {
		const descriptionText = "Description";
		const paragraph = getNodeType("paragraph").create(
			null,
			schema.text(descriptionText),
		);

		if (dispatch === undefined) {
			return true;
		}

		const selectedText = state.doc
			.textBetween(state.selection.from, state.selection.to, " ")
			.trim();
		const termText = selectedText === "" ? "Term" : selectedText;
		const definitionPair = [
			getNodeType("definition_term").create(null, schema.text(termText)),
			getNodeType("definition_description").create(null, paragraph),
		];
		const currentDefinitionList = this.findCurrentDefinitionList(state);
		let transaction: Transaction;
		let selectionAnchor: number;

		if (currentDefinitionList === null) {
			const definitionList = getNodeType("definition_list").create(
				null,
				definitionPair,
			);
			transaction = state.tr.replaceSelectionWith(definitionList);
			selectionAnchor = transaction.mapping.map(state.selection.from, 1);
		} else {
			selectionAnchor =
				currentDefinitionList.position +
				currentDefinitionList.node.nodeSize -
				1;
			transaction = state.tr.insert(
				selectionAnchor,
				Fragment.fromArray(definitionPair),
			);
		}

		let descriptionDistance = Number.POSITIVE_INFINITY;
		let descriptionSelectionFrom = -1;
		let descriptionSelectionTo = -1;

		transaction.doc.descendants((node, position) => {
			if (node.type === getNodeType("definition_description")) {
				const from = position + 2;
				const to = from + descriptionText.length;
				const distance = Math.abs(position - selectionAnchor);

				if (distance < descriptionDistance) {
					descriptionDistance = distance;
					descriptionSelectionFrom = from;
					descriptionSelectionTo = to;
				}

				return false;
			}

			return true;
		});

		if (descriptionSelectionTo >= transaction.doc.content.size) {
			const trailingParagraph = getNodeType("paragraph").createAndFill();

			if (trailingParagraph !== null) {
				transaction = transaction.insert(
					transaction.doc.content.size,
					trailingParagraph,
				);
			}
		}

		if (descriptionSelectionFrom < 0 || descriptionSelectionTo < 0) {
			dispatch(transaction.scrollIntoView());
			return true;
		}

		dispatch(
			transaction
				.setSelection(
					TextSelection.create(
						transaction.doc,
						descriptionSelectionFrom,
						descriptionSelectionTo,
					),
				)
				.scrollIntoView(),
		);
		return true;
	};

	private findCurrentDefinitionList(
		state: EditorState,
	): { node: ProseMirrorNode; position: number } | null {
		const definitionListType = getNodeType("definition_list");
		const { $from } = state.selection;

		for (let depth = $from.depth; depth > 0; depth -= 1) {
			const node = $from.node(depth);

			if (node.type === definitionListType) {
				return { node, position: $from.before(depth) };
			}
		}

		return null;
	}

	private insertDefinitionPairAfterDescription: ProseMirrorCommand = (
		state: EditorState,
		dispatch?: (tr: Transaction) => void,
	): boolean => {
		if (!state.selection.empty) {
			return false;
		}

		const { $from } = state.selection;

		if ($from.parentOffset !== $from.parent.content.size) {
			return false;
		}

		let descriptionDepth = -1;

		for (let depth = $from.depth; depth > 0; depth -= 1) {
			if ($from.node(depth).type === getNodeType("definition_description")) {
				descriptionDepth = depth;
				break;
			}
		}

		if (descriptionDepth < 0) {
			return false;
		}

		if (dispatch === undefined) {
			return true;
		}

		const termText = "Term";
		const descriptionText = "Description";
		const paragraph = getNodeType("paragraph").create(
			null,
			schema.text(descriptionText),
		);
		const definitionPair = Fragment.fromArray([
			getNodeType("definition_term").create(null, schema.text(termText)),
			getNodeType("definition_description").create(null, paragraph),
		]);
		const insertPosition = $from.after(descriptionDepth);
		const transaction = state.tr.insert(insertPosition, definitionPair);

		transaction
			.setSelection(
				TextSelection.create(
					transaction.doc,
					insertPosition + 1,
					insertPosition + 1 + termText.length,
				),
			)
			.scrollIntoView();

		dispatch(transaction);
		return true;
	};

	private exitDefinitionListPlaceholder: ProseMirrorCommand = (
		state: EditorState,
		dispatch?: (tr: Transaction) => void,
	): boolean => {
		const placeholderPair = this.findDefinitionPlaceholderPair(state);

		if (placeholderPair === null) {
			return false;
		}

		if (dispatch === undefined) {
			return true;
		}

		const paragraph = getNodeType("paragraph").createAndFill();

		if (paragraph === null) {
			return false;
		}

		let transaction: Transaction;
		let selectionPosition: number;

		if (placeholderPair.removeList) {
			transaction = state.tr.delete(
				placeholderPair.listStart,
				placeholderPair.listEnd,
			);
			const nextNode = transaction.doc.nodeAt(placeholderPair.listStart);

			if (nextNode !== null && this.isEmptyParagraph(nextNode)) {
				selectionPosition = placeholderPair.listStart + 1;
			} else {
				transaction = transaction.insert(placeholderPair.listStart, paragraph);
				selectionPosition = placeholderPair.listStart + 1;
			}
		} else {
			transaction = state.tr.delete(
				placeholderPair.pairStart,
				placeholderPair.pairEnd,
			);
			const paragraphPosition = transaction.mapping.map(
				placeholderPair.listEnd,
				-1,
			);
			const nextNode = transaction.doc.nodeAt(paragraphPosition);

			if (nextNode !== null && this.isEmptyParagraph(nextNode)) {
				selectionPosition = paragraphPosition + 1;
			} else {
				transaction = transaction.insert(paragraphPosition, paragraph);
				selectionPosition = paragraphPosition + 1;
			}
		}

		dispatch(
			transaction
				.setSelection(TextSelection.create(transaction.doc, selectionPosition))
				.scrollIntoView(),
		);
		return true;
	};

	private findDefinitionPlaceholderPair(state: EditorState): {
		listEnd: number;
		listStart: number;
		pairEnd: number;
		pairStart: number;
		removeList: boolean;
	} | null {
		const { $from, $to } = state.selection;
		let listDepth = -1;

		for (let depth = $from.depth; depth > 0; depth -= 1) {
			if ($from.node(depth).type === getNodeType("definition_list")) {
				listDepth = depth;
				break;
			}
		}

		if (listDepth < 0 || !$to.sameParent($from)) {
			return null;
		}

		const listNode = $from.node(listDepth);
		const childIndex = $from.index(listDepth);
		const currentNode = listNode.child(childIndex);
		let termIndex = -1;

		if (currentNode.type === getNodeType("definition_term")) {
			termIndex = childIndex;
		} else if (currentNode.type === getNodeType("definition_description")) {
			termIndex = childIndex - 1;
		}

		if (termIndex < 0 || termIndex + 1 >= listNode.childCount) {
			return null;
		}

		const termNode = listNode.child(termIndex);
		const descriptionNode = listNode.child(termIndex + 1);

		if (
			termNode.type !== getNodeType("definition_term") ||
			descriptionNode.type !== getNodeType("definition_description")
		) {
			return null;
		}

		const termText = termNode.textContent.trim();
		const descriptionText = descriptionNode.textContent.trim();

		if (
			(termText !== "" && termText !== "Term") ||
			(descriptionText !== "" && descriptionText !== "Description")
		) {
			return null;
		}

		let pairStart = $from.before(listDepth) + 1;

		for (let index = 0; index < termIndex; index += 1) {
			pairStart += listNode.child(index).nodeSize;
		}

		const pairEnd = pairStart + termNode.nodeSize + descriptionNode.nodeSize;

		if (state.selection.from < pairStart || state.selection.to > pairEnd) {
			return null;
		}

		const listStart = $from.before(listDepth);
		return {
			listEnd: listStart + listNode.nodeSize,
			listStart,
			pairEnd,
			pairStart,
			removeList: listNode.childCount === 2,
		};
	}

	private insertImage: ProseMirrorCommand = (
		_state: EditorState,
		dispatch?: (tr: Transaction) => void,
	): boolean => {
		if (dispatch === undefined) {
			return true;
		}

		this.openFileInput(this.imageFileInputElement);
		return true;
	};

	private insertVideo: ProseMirrorCommand = (
		_state: EditorState,
		dispatch?: (tr: Transaction) => void,
	): boolean => {
		if (dispatch === undefined) {
			return true;
		}

		this.openFileInput(this.videoFileInputElement);
		return true;
	};

	private insertAudio: ProseMirrorCommand = (
		_state: EditorState,
		dispatch?: (tr: Transaction) => void,
	): boolean => {
		if (dispatch === undefined) {
			return true;
		}

		this.openFileInput(this.audioFileInputElement);
		return true;
	};

	private toggleLink: ProseMirrorCommand = (
		state: EditorState,
		dispatch?: (tr: Transaction) => void,
		view?: EditorView,
	): boolean => {
		const linkType = getMarkType("link");
		const { empty, from, to } = state.selection;

		if (!empty && state.doc.rangeHasMark(from, to, linkType)) {
			return toggleMark(linkType)(state, dispatch, view);
		}

		const href = window.prompt("Link URL");

		if (href === null || href.trim() === "") {
			return false;
		}

		return toggleMark(linkType, { href: href.trim(), title: null })(
			state,
			dispatch,
			view,
		);
	};

	private async runClipboardCommand(
		command: TpProseEditorCommand,
	): Promise<void> {
		if (command === "select-all") {
			this.selectAllContent();
			return;
		}

		if (this.htmlSourceElement) {
			if (command === "copy") await this.htmlSourceElement.copySelection();
			if (command === "cut") await this.htmlSourceElement.cutSelection();
			if (command === "paste") await this.htmlSourceElement.paste();
			return;
		}
		const activeEditable = this.htmlRenderMode
			? this.htmlRenderedElement
			: this.editorView?.dom;
		activeEditable?.focus();

		switch (command) {
			case "copy":
				document.execCommand("copy");
				return;
			case "cut":
				document.execCommand("cut");
				return;
			case "paste":
				await this.pasteClipboardText();
				return;
		}
	}

	/** Selects the complete editable document. */
	selectAllContent(): void {
		if (this.isSelectAllActive()) {
			this.clearSelectAllContent();
			return;
		}

		if (this.htmlRenderMode && this.htmlRenderedElement !== null) {
			this.htmlRenderedElement.focus();
			const range = document.createRange();
			range.selectNodeContents(this.htmlRenderedElement);
			const selection = window.getSelection();
			selection?.removeAllRanges();
			selection?.addRange(range);
			this.updateToolbarState();
			return;
		}

		if (this.htmlSourceElement !== null) {
			this.htmlSourceElement.focus();
			void this.htmlSourceElement.selectAll();
			this.updateToolbarState();
			return;
		}

		if (this.editorView === null) {
			return;
		}

		this.editorView.focus();
		this.editorView.dispatch(
			this.editorView.state.tr.setSelection(
				new AllSelection(this.editorView.state.doc),
			),
		);
		this.updateToolbarState();
	}

	private clearSelectAllContent(): void {
		if (this.htmlRenderMode && this.htmlRenderedElement !== null) {
			window.getSelection()?.removeAllRanges();
			this.htmlRenderedElement.focus();
			this.updateToolbarState();
			return;
		}

		if (this.htmlSourceElement !== null) {
			this.htmlSourceElement.focus();
			this.htmlSourceElement.moveToStart();
			this.updateToolbarState();
			return;
		}

		if (this.editorView === null) {
			return;
		}

		this.editorView.focus();
		this.editorView.dispatch(
			this.editorView.state.tr.setSelection(
				TextSelection.create(this.editorView.state.doc, 1),
			),
		);
		this.updateToolbarState();
	}

	private handleEmojiPickerSelect = (event: Event): void => {
		const value = (event as CustomEvent<{ value?: string }>).detail?.value;
		if (typeof value !== "string") return;
		this.insertPickerText(value);
		this.emojiPickerDropdownElement?.hide();
	};

	private handleSymbolPickerSelect = (event: Event): void => {
		const value = (event as CustomEvent<{ value?: string }>).detail?.value;
		if (typeof value !== "string") return;
		this.insertPickerText(value);
		this.symbolPickerDropdownElement?.hide();
	};

	private selectedInlineIcon(): Element | null {
		const selection = this.editorView?.state.selection;
		if (
			this.htmlMode ||
			!(selection instanceof NodeSelection) ||
			selection.node.type !== getNodeType("tp_icon")
		)
			return null;
		const template = document.createElement("template");
		template.innerHTML = String(selection.node.attrs.html);
		return template.content.querySelector("tp-icon");
	}

	/** Updates the selected inline icon from the picker without replacing surrounding text. */
	public applySelectedIconOptions(): void {
		const view = this.editorView;
		const icon = this.selectedInlineIcon();
		const picker =
			this.iconPickerDropdownElement?.querySelector<TpIconPicker>(
				"tp-icon-picker",
			);
		if (this.readonly || !view || !icon || !picker) return;
		picker.applyIconOptionsTo(icon);
		view.dispatch(
			view.state.tr.setNodeMarkup(view.state.selection.from, undefined, {
				html: icon.outerHTML,
			}),
		);
		this.iconPickerDropdownElement?.hide();
		view.focus();
	}

	private handleIconPickerSelect = (event: Event): void => {
		const value = (event as CustomEvent<{ value?: string }>).detail?.value;
		if (typeof value !== "string") return;
		this.insertInlineIcon(value);
		this.iconPickerDropdownElement?.hide();
	};

	/** Inserts an inline icon at the current selection. */
	public insertInlineIcon(value: string): void {
		if (this.readonly) return;
		if (this.htmlSourceElement !== null) {
			this.insertTextInHTMLSource(value);
			return;
		}
		if (this.editorView === null) return;

		const template = document.createElement("template");
		template.innerHTML = value;
		const icon = template.content.querySelector("tp-icon");
		if (!(icon instanceof HTMLElement)) return;

		const node = getNodeType("tp_icon").create({ html: icon.outerHTML });
		let transaction = this.editorView.state.tr.replaceSelectionWith(node);
		transaction = transaction.insertText(
			inlineIconCaretAnchor,
			transaction.selection.from,
		);
		this.editorView.dispatch(transaction.scrollIntoView());
		this.loadRenderedTpComponents();
		this.editorView.focus();
	}

	/** Inserts the selected symbol or emoji at the current selection. */
	public insertPickerText(value: string): void {
		if (this.readonly) return;
		if (this.htmlSourceElement !== null) {
			this.insertTextInHTMLSource(value);
			return;
		}
		if (this.editorView === null) return;
		this.editorView.dispatch(
			this.editorView.state.tr.insertText(value).scrollIntoView(),
		);
		this.editorView.focus();
	}

	private async pasteClipboardText(): Promise<void> {
		try {
			const text = await navigator.clipboard.readText();

			if (this.htmlSourceElement !== null) {
				this.insertTextInHTMLSource(text);
				return;
			}

			if (this.editorView !== null) {
				this.editorView.dispatch(
					this.editorView.state.tr.insertText(text).scrollIntoView(),
				);
			}
		} catch {
			document.execCommand("paste");
		}
	}

	private insertTextInHTMLSource(text: string): void {
		this.htmlSourceElement?.replaceSelection(text);
	}

	private syncSourceReadonly(): void {
		if (!this.htmlSourceElement) return;
		this.htmlSourceElement.readonly = this.readonly;
		for (const button of this.htmlSourcePanel?.querySelectorAll(
			'[data-html-source-action]:not([data-html-source-action="close"])',
		) ?? [])
			button.toggleAttribute("disabled", this.readonly);
	}

	private setHTMLCodeMode(kind: PageSource = "code"): void {
		const panel = this.htmlSourcePanel;
		if (!panel || !this.surfaceElement || !this.htmlRenderedElement) return;
		if (this.htmlSourceElement && this.sourceKind === kind) {
			this.htmlSourceElement.focus();
			return;
		}
		this.finishHtmlCode(true);
		this.htmlRenderedElement.replaceChildren();
		this.sourceKind = kind;
		const source =
			kind === "code" ? formatHtmlForDisplay(this.getHTML()) : this.page[kind];
		const editor = document.createElement("tp-code-editor");
		editor.language = kind === "code" || kind === "head" ? "html" : kind;
		editor.lineNumbers = true;
		editor.wordWrap = true;
		editor.placeholder = kind === "code" ? this.placeholder : pageLabels[kind];
		editor.setAttribute("aria-label", pageLabels[kind]);
		editor.setInitialValue(source);
		editor.setValue(source);
		const toolbar = document.createElement("tp-toolbar");
		const title = document.createElement("strong");
		title.textContent = pageLabels[kind];
		title.setAttribute("section", "start");
		toolbar.append(title);
		for (const [action, icon, label, handler] of [
			["reset", "reset", "Reset", () => this.resetHtmlCode()],
			["run", "play", "Run", () => this.runHtmlCode()],
			["close", "close", "Close", () => this.closeHtmlCode()],
		] as const) {
			const button = document.createElement("tp-icon-button");
			button.setAttribute("section", action === "close" ? "end" : "start");
			button.setAttribute("name", icon);
			button.setAttribute("label", label);
			button.dataset.htmlSourceAction = action;
			button.addEventListener("click", handler);
			toolbar.append(button);
		}
		this.htmlSourceElement = editor;
		this.htmlRenderMode = false;
		this.surfaceElement.hidden = true;
		this.htmlRenderedElement.hidden = true;
		panel.hidden = false;
		panel.replaceChildren(toolbar, editor);
		this.syncSourceReadonly();
		editor.focus();
		this.updateToolbarState();
	}

	/** Restores the active source to its initial value. */
	public resetHtmlCode(): void {
		if (!this.htmlSourceElement || this.readonly) return;
		this.htmlSourceElement.reset();
		this.htmlSourceElement.focus();
	}

	/** Applies the active source. JavaScript opens the isolated preview. */
	public runHtmlCode(): void {
		if (!this.htmlMode || this.readonly) return;
		if (this.sourceKind === "javascript") {
			this.setHTMLRenderMode();
			return;
		}
		this.restoreEditorMode();
		this.editorView?.focus();
	}

	/** Discards pending source changes and returns to visual editing. */
	public closeHtmlCode(): void {
		if (!this.htmlMode) return;
		this.restoreEditorMode(false);
		this.editorView?.focus();
	}

	private finishHtmlCode(apply: boolean): void {
		const editor = this.htmlSourceElement;
		if (!editor) return;
		const source = editor.getValue();
		const changed = source !== editor.getInitialValue();
		this.htmlSourceElement = null;
		if (this.htmlSourcePanel) {
			this.htmlSourcePanel.hidden = true;
			this.htmlSourcePanel.replaceChildren();
		}
		const view = this.editorView;
		// Avoid flattening markup blocks when the formatted source was only inspected.
		if (!apply || this.readonly || !changed || !view) return;
		if (this.sourceKind !== "code") {
			this.setPageSource(this.sourceKind, source);
			this.dispatchInputEvent();
			return;
		}
		const body = this.readBody(source);
		this.syncPageStyles();
		const doc = this.parseHTML(body);
		if (doc.eq(view.state.doc)) {
			if (body !== source) this.dispatchInputEvent();
			return;
		}
		view.dispatch(
			view.state.tr.replaceWith(0, view.state.doc.content.size, doc.content),
		);
		this.loadRenderedTpComponents();
	}

	private setHTMLRenderMode(): void {
		if (!this.surfaceElement || !this.htmlRenderedElement) return;
		this.finishHtmlCode(true);
		const html = this.serializeDocument(
			this.editorView?.state.doc ?? this.parseHTML(""),
			{ renderComponents: true },
		);
		if (this.page.needsFrame) {
			const frame = document.createElement("iframe");
			frame.title = "Rendered HTML";
			frame.setAttribute("sandbox", "allow-scripts");
			frame.srcdoc = this.createHTMLDocument(html, "preview");
			this.htmlRenderedElement.replaceChildren(frame);
		} else {
			this.htmlRenderedElement.innerHTML = html;
		}
		this.htmlRenderMode = true;
		this.surfaceElement.hidden = true;
		this.htmlRenderedElement.hidden = false;
		if (!this.page.needsFrame) this.loadRenderedHTMLComponents();
		this.updateToolbarState();
	}

	private restoreEditorMode(apply = true): void {
		if (!this.surfaceElement || !this.htmlRenderedElement) return;
		this.finishHtmlCode(apply);
		this.htmlRenderMode = false;
		this.htmlRenderedElement.hidden = true;
		this.htmlRenderedElement.replaceChildren();
		this.surfaceElement.hidden = false;
		document.getSelection()?.removeAllRanges();
		this.updateToolbarState();
	}

	private async loadSelectedHTMLFile(event: Event): Promise<void> {
		const input = event.currentTarget as HTMLInputElement | null;

		if (input === null) {
			return;
		}

		const file = input.files?.[0];

		if (file === undefined) {
			return;
		}

		const html = await file.text();
		if (isPage(html)) {
			this.setHTMLDocument(html);
			this.dispatchInputEvent();
		} else this.insertHTMLWithHistory(html);
		input.value = "";
	}

	private async loadSelectedMarkdownFile(event: Event): Promise<void> {
		const input = event.currentTarget as HTMLInputElement | null;

		if (input === null) {
			return;
		}

		const file = input.files?.[0];

		if (file === undefined) {
			return;
		}

		const markdown = await file.text();
		const markdownRoot = document.createElement("div");
		await this.renderMarkupInto(
			markdown,
			normalizeMarkupBlockLanguage(input.dataset.importLanguage),
			markdownRoot,
		);
		const html = markdownRoot.innerHTML;
		this.insertHTMLWithHistory(html);
		input.value = "";
	}

	private async loadSelectedMediaFile(
		event: Event,
		kind: MediaFileKind,
	): Promise<void> {
		const input = event.currentTarget as HTMLInputElement | null;

		if (input === null) {
			return;
		}

		const file = input.files?.[0];

		if (file === undefined) {
			return;
		}

		const src = await this.readFileAsDataURL(file);
		await this.insertMediaFile(kind, src, file);
		input.value = "";
	}

	private async insertMediaFile(
		kind: MediaFileKind,
		src: string,
		file: File,
	): Promise<void> {
		if (this.editorView === null) {
			return;
		}

		const node = await this.createMediaNode(kind, src, file);

		if (node === null) {
			return;
		}

		const insertFrom = this.editorView.state.selection.from;
		let transaction = this.editorView.state.tr.replaceSelectionWith(node);
		const selectionPosition = Math.min(
			insertFrom + node.nodeSize,
			transaction.doc.content.size,
		);

		if (
			this.requiresTrailingEditableBlock(node) &&
			selectionPosition >= transaction.doc.content.size
		) {
			const paragraph = getNodeType("paragraph").createAndFill();

			if (paragraph !== null) {
				transaction = transaction.insert(selectionPosition, paragraph);
			}
		}

		this.editorView.dispatch(
			transaction
				.setSelection(
					Selection.near(transaction.doc.resolve(selectionPosition), 1),
				)
				.scrollIntoView(),
		);
		this.editorView.focus();
	}

	private async createMediaNode(
		kind: MediaFileKind,
		src: string,
		file: File,
	): Promise<ProseMirrorNode | null> {
		const attributes = await this.promptMediaAttributes(kind, file.name, src);

		if (attributes === null) {
			return null;
		}

		if (kind === "image") {
			return getNodeType("image").create({
				alt: attributes.alt,
				height: attributes.height,
				src,
				title: attributes.title,
				width: attributes.width,
			});
		}

		if (kind === "video") {
			return getNodeType("video").create({
				autoplay: attributes.autoplay,
				controls: attributes.controls,
				caption: attributes.caption,
				poster:
					attributes.poster.trim() === "" ? null : attributes.poster.trim(),
				src,
				title: attributes.title,
				width: attributes.width,
				height: attributes.height,
			});
		}

		return getNodeType("audio").create({
			autoplay: attributes.autoplay,
			caption: attributes.caption,
			controls: attributes.controls,
			src,
			title: attributes.title,
		});
	}

	private getMediaOptionChecked(
		dialog: HTMLElement,
		option: string,
		fallback: boolean,
	): boolean {
		const input = dialog.querySelector<HTMLInputElement>(
			`[data-media-option="${option}"] input[type="checkbox"]`,
		);

		return input?.checked ?? fallback;
	}

	private normalizeDimension(value: string): string | null {
		const trimmed = value.trim();

		if (trimmed === "") {
			return null;
		}

		const parsed = Number.parseInt(trimmed, 10);
		return Number.isFinite(parsed) && parsed > 0 ? String(parsed) : null;
	}

	private promptMediaAttributes(
		kind: MediaFileKind,
		filename: string,
		src: string,
	): Promise<MediaAttributes | null> {
		return new Promise((resolve) => {
			const dialog = document.createElement("dialog");
			const hasBooleanAttributes = kind === "audio" || kind === "video";
			const hasSizeAttributes = kind === "image" || kind === "video";
			const checkboxValue =
				kind === "image" ? "1" : kind === "video" ? "1,3" : "1";
			const checkboxItems =
				kind === "image"
					? '<li data-media-option="lock-ratio">Lock ratio</li>'
					: `
          <li data-media-option="controls">controls</li>
          <li data-media-option="autoplay">autoplay</li>
          ${kind === "video" ? '<li data-media-option="lock-ratio">Lock ratio</li>' : ""}
        `;
			dialog.innerHTML = `
        <form method="dialog">
          <label>
            <span>Title</span>
            <input type="text" name="title" value="${escapeHtml(filename)}">
          </label>
          ${
						kind === "image"
							? `
            <label>
              <span>Alternative text</span>
              <input type="text" name="alt" value="">
            </label>
          `
							: ""
					}
          ${
						kind === "video"
							? `
            <label>
              <span>Poster URL</span>
              <input type="text" name="poster" value="">
            </label>
          `
							: ""
					}
          ${
						kind === "audio" || kind === "video"
							? `
            <label>
              <span>Caption</span>
              <input type="text" name="caption" value="">
            </label>
          `
							: ""
					}
          ${
						hasSizeAttributes
							? `
            <label>
              <span>Width</span>
              <input type="number" name="width" min="1" step="1" inputmode="numeric">
            </label>
            <label>
              <span>Height</span>
              <input type="number" name="height" min="1" step="1" inputmode="numeric">
            </label>
          `
							: ""
					}
          ${
						hasBooleanAttributes || hasSizeAttributes
							? `
            <tp-checkbox-list value="${checkboxValue}">
              <ul>
                ${checkboxItems}
              </ul>
            </tp-checkbox-list>
          `
							: ""
					}
          <menu>
            <button type="button" value="cancel">Cancel</button>
            <button type="button" value="ok">OK</button>
          </menu>
        </form>
      `;
			const checkboxList =
				dialog.querySelector<HTMLElement>("tp-checkbox-list");
			const titleInput = dialog.querySelector<HTMLInputElement>(
				'input[name="title"]',
			);
			const altInput =
				dialog.querySelector<HTMLInputElement>('input[name="alt"]');
			const captionInput = dialog.querySelector<HTMLInputElement>(
				'input[name="caption"]',
			);
			const posterInput = dialog.querySelector<HTMLInputElement>(
				'input[name="poster"]',
			);
			const widthInput = dialog.querySelector<HTMLInputElement>(
				'input[name="width"]',
			);
			const heightInput = dialog.querySelector<HTMLInputElement>(
				'input[name="height"]',
			);
			let naturalWidth = 0;
			let naturalHeight = 0;
			let isSyncingDimensions = false;
			const isRatioLocked = (): boolean =>
				this.getMediaOptionChecked(dialog, "lock-ratio", hasSizeAttributes);
			const syncDimension = (changedInput: HTMLInputElement): void => {
				if (
					isSyncingDimensions ||
					!isRatioLocked() ||
					naturalWidth <= 0 ||
					naturalHeight <= 0 ||
					widthInput === null ||
					heightInput === null
				) {
					return;
				}

				const value = Number.parseInt(changedInput.value, 10);

				if (!Number.isFinite(value) || value <= 0) {
					return;
				}

				isSyncingDimensions = true;
				if (changedInput === widthInput) {
					heightInput.value = String(
						Math.round((value * naturalHeight) / naturalWidth),
					);
				} else {
					widthInput.value = String(
						Math.round((value * naturalWidth) / naturalHeight),
					);
				}
				isSyncingDimensions = false;
			};
			const closeDialog = (returnValue: string): void => {
				dialog.returnValue = returnValue;
				dialog.dispatchEvent(new Event("close"));
			};
			const handleClick = (event: MouseEvent): void => {
				const button = (
					event.target as Element | null
				)?.closest<HTMLButtonElement>("button[value]");

				if (button === null || button === undefined) {
					return;
				}

				event.preventDefault();
				closeDialog(button.value);
			};
			const handleClose = (): void => {
				dialog.removeEventListener("click", handleClick);
				dialog.remove();

				if (dialog.returnValue !== "ok") {
					resolve(null);
					return;
				}

				const selectedValue = hasBooleanAttributes
					? checkboxList?.getAttribute("value") || "1"
					: "";
				const selectedValues = new Set(selectedValue.split(","));
				resolve({
					autoplay: this.getMediaOptionChecked(
						dialog,
						"autoplay",
						selectedValues.has("2"),
					),
					controls:
						!hasBooleanAttributes ||
						this.getMediaOptionChecked(
							dialog,
							"controls",
							selectedValues.has("1"),
						),
					alt: altInput?.value ?? "",
					caption: captionInput?.value ?? "",
					height: this.normalizeDimension(heightInput?.value ?? ""),
					lockRatio: this.getMediaOptionChecked(
						dialog,
						"lock-ratio",
						hasSizeAttributes,
					),
					poster: posterInput?.value ?? "",
					title: titleInput?.value ?? "",
					width: this.normalizeDimension(widthInput?.value ?? ""),
				});
			};

			dialog.addEventListener("click", handleClick);
			dialog.addEventListener("close", handleClose, { once: true });
			widthInput?.addEventListener("input", () => {
				syncDimension(widthInput);
			});
			heightInput?.addEventListener("input", () => {
				syncDimension(heightInput);
			});
			this.append(dialog);
			if (hasBooleanAttributes || hasSizeAttributes) {
				checkboxList?.setAttribute("value", checkboxValue);
			}

			if (hasSizeAttributes) {
				void this.loadNaturalMediaSize(kind, src).then((size) => {
					if (size === null) {
						return;
					}

					naturalWidth = size.width;
					naturalHeight = size.height;
					widthInput?.setAttribute("placeholder", String(size.width));
					heightInput?.setAttribute("placeholder", String(size.height));
				});
			}

			if (typeof dialog.showModal === "function") {
				dialog.showModal();
			} else {
				dialog.setAttribute("open", "");
			}
		});
	}

	private loadNaturalMediaSize(
		kind: MediaFileKind,
		src: string,
	): Promise<{ height: number; width: number } | null> {
		if (kind === "image") {
			return new Promise((resolve) => {
				const image = new Image();
				image.addEventListener(
					"load",
					() => {
						resolve({ height: image.naturalHeight, width: image.naturalWidth });
					},
					{ once: true },
				);
				image.addEventListener(
					"error",
					() => {
						resolve(null);
					},
					{ once: true },
				);
				image.src = src;
			});
		}

		if (kind === "video") {
			return new Promise((resolve) => {
				const video = document.createElement("video");
				video.preload = "metadata";
				video.addEventListener(
					"loadedmetadata",
					() => {
						resolve({ height: video.videoHeight, width: video.videoWidth });
					},
					{ once: true },
				);
				video.addEventListener(
					"error",
					() => {
						resolve(null);
					},
					{ once: true },
				);
				video.src = src;
			});
		}

		return Promise.resolve(null);
	}

	private readFileAsDataURL(file: File): Promise<string> {
		return new Promise((resolve, reject) => {
			const reader = new FileReader();
			reader.addEventListener("load", () => {
				if (typeof reader.result === "string") {
					resolve(reader.result);
					return;
				}

				reject(new Error(`Unable to read ${file.name}`));
			});
			reader.addEventListener("error", () => {
				reject(reader.error ?? new Error(`Unable to read ${file.name}`));
			});
			reader.readAsDataURL(file);
		});
	}

	private exportDialog: HTMLElementTagNameMap["tp-dialog"] | null = null;

	private standaloneDetails(
		entries: StandaloneDependency[],
		components: StandaloneComponent[],
	) {
		const accordion = document.createElement("tp-accordion");
		const sections = document.createElement("dl");
		accordion.append(sections);
		const section = (title: string) => {
			const heading = document.createElement("dt");
			heading.textContent = title;
			const content = document.createElement("dd");
			sections.append(heading, content);
			return content;
		};
		if (components.length) {
			const list = document.createElement("ul");
			for (const { name, description } of components) {
				const item = document.createElement("li");
				const tag = document.createElement("code");
				tag.textContent = name;
				item.append(tag);
				if (description) item.append(" — ", description);
				list.append(item);
			}
			section(`TP components (${components.length})`).append(list);
		}
		if (!entries.length) return accordion;
		const details = section(`External dependencies (${entries.length})`);
		details.dataset.standaloneDependencies = "";
		const note = document.createElement("p");
		note.textContent =
			"Only libraries listed in the documentation of the components used are shown. Sizes are before compression and estimated for shared bundles.";
		const table = document.createElement("table");
		const header = table.createTHead().insertRow();
		for (const label of ["Dependency", "Bytes"]) {
			const cell = document.createElement("th");
			cell.scope = "col";
			cell.textContent = label;
			header.append(cell);
		}
		const body = table.createTBody();
		const format = new Intl.NumberFormat("en-US");
		entries.sort(
			(a, b) => b.bytes - a.bytes || a.name.localeCompare(b.name, "en"),
		);
		for (const { name, bytes } of entries) {
			const row = body.insertRow();
			row.insertCell().textContent = name;
			row.insertCell().textContent = format.format(bytes);
		}
		details.append(note, table);
		return accordion;
	}

	private confirmStandaloneExport(): Promise<Blob | null> {
		if (this.exportDialog) return Promise.resolve(null);
		const dialog = document.createElement("tp-dialog");
		this.exportDialog = dialog;
		this.append(dialog);
		const title = "Export standalone HTML?";
		const size = document.createElement("strong");
		size.setAttribute("role", "status");
		size.textContent = "Calculating file size…";
		const message = document.createElement("p");
		message.textContent =
			"The file includes the libraries and resources needed to run offline. It may take time to open or run, especially on slower devices.";
		dialog.setContent({ title, body: [size, message] });
		const native = dialog.querySelector("dialog");
		native?.setAttribute("aria-label", title);
		native?.addEventListener("cancel", (event) => {
			event.preventDefault();
			dialog.close();
		});
		const confirm = dialog.querySelector<HTMLElementTagNameMap["tp-button"]>(
			"tp-button[variant=danger]",
		);
		if (confirm) {
			confirm.setAttribute("variant", "brand");
			confirm.disabled = true;
		}
		return new Promise<Blob | null>((resolve, reject) => {
			let file: Blob | null = null;
			dialog.addEventListener(
				"tp-dialog-close",
				(event) => {
					this.exportDialog = null;
					dialog.remove();
					resolve(event.detail.action === "confirm" ? file : null);
				},
				{ once: true },
			);
			dialog.show();
			void this.getStandaloneHTMLDocument((entries, components) => {
				if (
					this.exportDialog === dialog &&
					(entries.length || components.length)
				)
					message.after(this.standaloneDetails(entries, components));
			})
				.then((html) => {
					if (this.exportDialog !== dialog) return;
					file = new Blob([html], { type: "text/html;charset=utf-8" });
					const bytes = file.size;
					const unit =
						bytes >= 1e9
							? "GB"
							: bytes >= 1e6
								? "MB"
								: bytes >= 1e3
									? "kB"
									: "";
					const scale = bytes >= 1e9 ? 1e9 : bytes >= 1e6 ? 1e6 : 1e3;
					const exact = `${bytes.toLocaleString("en-US")} ${bytes === 1 ? "byte" : "bytes"}`;
					size.textContent = unit
						? `File size: ${(bytes / scale).toFixed(2)} ${unit} (${exact})`
						: `File size: ${exact}`;
					if (confirm) confirm.disabled = false;
				})
				.catch((error) => {
					if (this.exportDialog !== dialog) return;
					reject(error);
					dialog.close();
				});
		});
	}

	private async saveHTMLFromMenu(mode: HtmlExportMode): Promise<void> {
		this.querySelector(":scope > [data-html-export-status]")?.remove();
		try {
			await this.downloadHTMLAs(mode);
		} catch (error) {
			const status = document.createElement("p");
			status.dataset.htmlExportStatus = "";
			this.toolbarElement?.after(status);
			status.setAttribute("role", "alert");
			status.textContent = `HTML export failed. ${error instanceof Error ? error.message : String(error)}`;
			this.dispatchEvent(
				new CustomEvent("tp-prose-editor-error", {
					bubbles: true,
					detail: { error },
				}),
			);
		}
	}

	/** Shows the prepared file size before choosing a standalone export destination. */
	public async downloadHTMLAs(mode: HtmlExportMode = "local"): Promise<void> {
		const content =
			mode === "standalone"
				? await this.confirmStandaloneExport()
				: this.getHTMLDocument(mode);
		if (content === null) return;
		await this.saveTextFileAs(
			mode === "local" ? "prose-editor.html" : `prose-editor-${mode}.html`,
			content,
			"text/html;charset=utf-8",
			(filename) => this.normalizeHTMLFilename(filename),
		);
	}

	/** Downloads the current editor document in the requested HTML mode. */
	public async downloadHTML(
		filename: string,
		mode: HtmlExportMode = "local",
	): Promise<void> {
		const content =
			mode === "standalone"
				? await this.confirmStandaloneExport()
				: this.getHTMLDocument(mode);
		if (content !== null)
			this.downloadTextFile(filename, content, "text/html;charset=utf-8");
	}

	private downloadTextFile(
		filename: string,
		content: string | Blob,
		type: string,
	): void {
		const blob =
			typeof content === "string" ? new Blob([content], { type }) : content;
		const url = URL.createObjectURL(blob);
		const anchor = document.createElement("a");

		anchor.href = url;
		anchor.download = filename;
		anchor.hidden = true;
		document.body.append(anchor);
		anchor.click();
		anchor.remove();
		URL.revokeObjectURL(url);
	}

	private async saveTextFileAs(
		filename: string,
		content: string | Blob,
		type: string,
		normalizeFilename: (filename: string) => string = (value) => value.trim(),
	): Promise<void> {
		const saveFilePicker = (window as WindowWithSaveFilePicker)
			.showSaveFilePicker;
		const suggestedName = normalizeFilename(filename);

		if (suggestedName === "") {
			return;
		}

		if (typeof saveFilePicker !== "function") {
			const fallbackFilename = window.prompt("File name", suggestedName);

			if (fallbackFilename === null || fallbackFilename.trim() === "") {
				return;
			}

			const normalizedFallbackFilename = normalizeFilename(fallbackFilename);

			if (normalizedFallbackFilename === "") {
				return;
			}

			this.downloadTextFile(normalizedFallbackFilename, content, type);
			return;
		}

		try {
			const extension = /\.[a-z0-9]+$/i.exec(suggestedName)?.[0] ?? ".txt";
			const handle = await saveFilePicker.call(window, {
				suggestedName,
				types: [
					{
						description: "Text file",
						accept: {
							[type.split(";")[0] ?? "text/plain"]: [extension],
						},
					},
				],
			});

			const writable = await handle.createWritable();
			await writable.write(
				typeof content === "string" ? new Blob([content], { type }) : content,
			);
			await writable.close();
		} catch (error: unknown) {
			if (error instanceof DOMException && error.name === "AbortError") {
				return;
			}

			throw error;
		}
	}

	private normalizeHTMLFilename(filename: string): string {
		const trimmedFilename = filename.trim();

		if (trimmedFilename === "") {
			return "";
		}

		return /\.(?:html?|xhtml)$/i.test(trimmedFilename)
			? trimmedFilename
			: `${trimmedFilename}.html`;
	}

	private createHTMLDocument(
		html = this.getHTML(),
		mode: "local" | "cdn" | "preview" = "local",
	): string {
		const template = document.createElement("template");
		template.innerHTML = html;
		const tags = new Set<string>();
		const collect = (root: ParentNode): void => {
			for (const tag of collectTpComponentTags(root)) tags.add(tag);
			for (const nested of root.querySelectorAll("template"))
				collect(nested.content);
		};
		collect(template.content);
		const url = (name: string) => {
			if (mode === "preview") return getTpComponentModuleUrl(name);
			const path = `components/${name}/${name}.js`;
			return mode === "cdn" ? new URL(path, this.cdnBase).href : `./${path}`;
		};
		const imports = [...tags]
			.sort()
			.map((tag) => `import ${JSON.stringify(url(tag.slice(3)))};`)
			.join("\n");
		const includeLoader = tags.has("tp-include")
			? `
import { importTpComponentsIn } from ${JSON.stringify(url("base").replace(/components\/base\/base\.(js|ts)$/, "utilities/component-imports.$1"))};
document.addEventListener("tp-include-load", event => importTpComponentsIn(event.target));`
			: "";
		const runtime = `<script type="module" data-tp-prose-runtime>
import { ensureTpBaseStyles } from ${JSON.stringify(url("base"))};
${imports}
ensureTpBaseStyles();${includeLoader}
</script>`;
		let head = this.getHead();
		if (
			mode === "preview" &&
			this.src.trim() &&
			!/<base\s[^>]*href\s*=/i.test(head)
		) {
			head = `<base href="${escapeHtml(this.resolveSourceUrl(this.src).href)}">\n${head}`;
		}
		return this.page.document(
			html,
			mode === "preview" && !tags.size ? "" : runtime,
			head,
			this.getCSS(),
			this.getJavaScript(),
		);
	}

	private dispatchInputEvent(): void {
		const value = this.getHTML();
		this.internalValueUpdate = true;
		this.setStringAttribute("value", value);
		this.internalValueUpdate = false;

		this.dispatchEvent(
			new CustomEvent("tp-prose-editor-input", {
				bubbles: true,
				detail: { value },
			}),
		);
		this.dispatchEvent(
			new CustomEvent("tp-prose-editor-change", {
				bubbles: true,
				detail: { value },
			}),
		);
	}

	/** Applies the format bold action to the current editing selection. */
	toggleBold(): void {
		this.runCommand("format-bold");
	}

	/** Applies the format italic action to the current editing selection. */
	toggleItalic(): void {
		this.runCommand("format-italic");
	}

	/** Applies the format underline action to the current editing selection. */
	toggleUnderline(): void {
		this.runCommand("format-underline");
	}

	/** Applies the format strikethrough action to the current editing selection. */
	toggleStrikethrough(): void {
		this.runCommand("format-strikethrough");
	}

	/** Applies the format subscript action to the current editing selection. */
	toggleSubscript(): void {
		this.runCommand("format-subscript");
	}

	/** Applies the format superscript action to the current editing selection. */
	toggleSuperscript(): void {
		this.runCommand("format-superscript");
	}

	/** Applies the format code action to the current editing selection. */
	toggleCode(): void {
		this.runCommand("format-code");
	}

	/** Applies the format text action to the current editing selection. */
	setParagraph(): void {
		this.runCommand("format-text");
	}

	/** Applies the format code block action to the current editing selection. */
	setCodeBlock(): void {
		this.runCommand("format-code-block");
	}

	/** Applies the format quote open action to the current editing selection. */
	wrapBlockquote(): void {
		this.runCommand("format-quote-open");
	}

	/** Applies the format list bulleted action to the current editing selection. */
	wrapUnorderedList(): void {
		this.runCommand("format-list-bulleted");
	}

	/** Applies the format list numbered action to the current editing selection. */
	wrapOrderedList(): void {
		this.runCommand("format-list-numbered");
	}

	/** Inserts an empty item after the current ordered or unordered list item, including from a nested layout. */
	public insertListItem(): void {
		this.runCommand("insert-list-item");
	}

	/** Applies the format list text action to the current editing selection. */
	insertDefinitionListCommand(): void {
		this.runCommand("format-list-text");
	}

	/** Applies the insert horizontal rule action to the current editing selection. */
	insertHorizontalRuleCommand(): void {
		this.runCommand("insert-horizontal-rule");
	}

	/** Applies the insert math block action to the current editing selection. */
	insertMathBlockCommand(): void {
		this.runCommand("insert-math-block");
	}

	/** Applies the format math action to the current editing selection. */
	insertInlineMathCommand(): void {
		this.runCommand("format-math");
	}

	/** Applies the insert image action to the current editing selection. */
	openImageDialog(): void {
		this.runCommand("insert-image");
	}

	/** Applies the insert video action to the current editing selection. */
	openVideoDialog(): void {
		this.runCommand("insert-video");
	}

	/** Applies the insert audio action to the current editing selection. */
	openAudioDialog(): void {
		this.runCommand("insert-audio");
	}

	/** Applies the link action to the current editing selection. */
	editLink(): void {
		this.runCommand("link");
	}

	/** Applies the undo action to the current editing selection. */
	undo(): void {
		this.runCommand("undo");
	}

	/** Applies the redo action to the current editing selection. */
	redo(): void {
		this.runCommand("redo");
	}

	/** Applies the files action to the current editing selection. */
	openFiles(): void {
		this.runCommand("files");
	}

	/** Applies the types action to the current editing selection. */
	openTypes(): void {
		this.runCommand("types");
	}

	/** Applies the format action to the current editing selection. */
	openFormat(): void {
		this.runCommand("format");
	}

	/** Applies the list action to the current editing selection. */
	openLists(): void {
		this.runCommand("list");
	}

	/** Applies the media action to the current editing selection. */
	openMedia(): void {
		this.runCommand("media");
	}

	/** Applies the emoji picker action to the current editing selection. */
	openEmojiPicker(): void {
		this.runCommand("emoji-picker");
	}

	/** Applies the icon picker action to the current editing selection. */
	openIconPicker(): void {
		this.runCommand("icon-picker");
	}

	/** Applies the symbol picker action to the current editing selection. */
	openSymbolPicker(): void {
		this.runCommand("symbol-picker");
	}

	/** Applies the html action to the current editing selection. */
	toggleHtml(): void {
		this.runCommand("html");
	}

	/** Copies the current selection. */
	async copy(): Promise<void> {
		await this.runClipboardCommand("copy");
	}

	/** Cuts the current selection when editing is allowed. */
	async cut(): Promise<void> {
		await this.runClipboardCommand("cut");
	}

	/** Pastes clipboard content at the current selection. */
	async paste(): Promise<void> {
		await this.runClipboardCommand("paste");
	}

	/** Applies or removes the requested heading level. */
	setHeading(level: 1 | 2 | 3 | 4 | 5 | 6): void {
		this.runCommand(`format-header-${level}`);
	}

	/** Inserts an editable block in the requested markup language. */
	insertMarkup(language: MarkupBlockLanguage): void {
		this.runCommand(`insert-markup-${language}`);
	}

	/** Opens the file chooser for the requested markup language. */
	openImport(language: MarkupBlockLanguage): void {
		if (!this.readonly) this.runFileAction(`import-${language}`);
	}

	/** Removes formatting from the current selection. */
	clearSelectionFormatting(): void {
		this.runCommand("format-clear");
	}

	/** Returns from the HTML preview to editing. */
	showEditor(): void {
		this.runHTMLAction("editor");
	}

	/** Shows the rendered HTML document. */
	showRenderedHtml(): void {
		this.runHTMLAction("render");
	}

	/** Shows the generated HTML source. */
	showHtmlCode(): void {
		this.runHTMLAction("code");
	}

	/** Opens the page stylesheet editor. */
	public showCSS(): void {
		this.setHTMLCodeMode("css");
	}
	/** Opens the page JavaScript editor. */
	public showJavaScript(): void {
		this.setHTMLCodeMode("javascript");
	}
	/** Opens the page head editor. */
	public showHead(): void {
		this.setHTMLCodeMode("head");
	}

	/** Minimizes or restores all editing tools without changing the document. */
	async toggleToolbar(): Promise<void> {
		await this.toggleToolbarAction();
	}

	/** Opens or closes the table insertion and editing menu. */
	openTableMenu(): void {
		this.runCommand("insert-table");
	}
}

if (!customElements.get("tp-prose-editor")) {
	customElements.define("tp-prose-editor", TpProseEditor);
}

declare global {
	interface HTMLElementTagNameMap {
		"tp-prose-editor": TpProseEditor;
	}
}
