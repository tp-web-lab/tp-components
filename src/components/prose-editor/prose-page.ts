/**
 * @module components/prose-editor/prose-page
 * @summary Separates page resources from the editable body of a prose document.
 */

export type PageSource = "code" | "css" | "javascript" | "head";

export const pageLabels = {
	code: "HTML code",
	css: "CSS styles",
	javascript: "JavaScript",
	head: "Head",
};

const defaultHead = `<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>prose-editor</title>`;

export function isPage(source: string): boolean {
	if (/<(?:!doctype\s+html|html|head|body)(?:\s|>)/i.test(source)) return true;
	if (!/<(?:style|title|meta|link|base|script)(?:\s|>)/i.test(source))
		return false;
	const template = document.createElement("template");
	template.innerHTML = source;
	return Array.from(template.content.children).some((item) =>
		item.matches("style, title, meta, link, base, script:not([type^='tp/'])"),
	);
}

/** Page metadata is parsed in an inert document. It never becomes part of the editor DOM. */
export class ProsePage {
	head = defaultHead;
	css = "";
	javascript = "";
	private htmlOpen = '<html lang="en">';
	private bodyOpen = "<body>";
	private styleOpen = "<style>";
	private scriptOpen = '<script type="module">';
	private scriptInHead = false;

	get needsFrame(): boolean {
		return !!(
			this.css ||
			this.javascript ||
			this.head !== defaultHead ||
			this.bodyOpen !== "<body>" ||
			this.htmlOpen !== '<html lang="en">'
		);
	}

	read(source: string): string {
		const doc = new DOMParser().parseFromString(source, "text/html");
		const opening = (element: Element) => {
			const empty = element.cloneNode(false) as Element;
			return empty.outerHTML.slice(0, -`</${element.localName}>`.length);
		};
		this.htmlOpen = opening(doc.documentElement);
		this.bodyOpen = opening(doc.body);
		for (const runtime of doc.querySelectorAll("script[data-tp-prose-runtime]"))
			runtime.remove();
		const style = doc.querySelector(
			"head > style:not([media]), body > style:not([media])",
		);
		if (style) {
			this.css = style.textContent ?? "";
			this.styleOpen = opening(style);
			style.remove();
		}
		const scripts = Array.from(
			doc.querySelectorAll(
				"head > script:not([src]), body > script:not([src])",
			),
		).filter((script) =>
			/^(?:module|(?:text|application)\/(?:java|ecma)script)?$/i.test(
				script.getAttribute("type")?.trim() ?? "",
			),
		);
		const script =
			scripts.find((item) => doc.body.contains(item)) ?? scripts[0];
		if (script) {
			this.javascript = script.textContent ?? "";
			this.scriptInHead = doc.head.contains(script);
			this.scriptOpen = opening(script);
			script.remove();
		}
		// Keep additional resources, including external dependencies, out of ProseMirror.
		for (const resource of doc.body.querySelectorAll(
			"body > style, body > link, body > script:not([type^='tp/'])",
		)) {
			doc.head.append(resource);
		}
		this.head = doc.head.innerHTML.trim();
		return doc.body.innerHTML;
	}

	document(
		body: string,
		runtime: string,
		head = this.head,
		css = this.css,
		js = this.javascript,
	): string {
		const style = css
			? `${this.styleOpen}${css.replace(/<\/style/gi, "<\\/style")}</style>`
			: "";
		const script = js
			? `${this.scriptOpen}${js.replace(/<\/script/gi, "<\\/script")}</script>`
			: "";
		return [
			"<!doctype html>",
			this.htmlOpen,
			"<head>",
			head,
			style,
			this.scriptInHead ? script : "",
			"</head>",
			this.bodyOpen,
			body,
			runtime,
			this.scriptInHead ? "" : script,
			"</body>",
			"</html>",
			"",
		].join("\n");
	}
}

let scopeNumber = 0;

/** Apply qualified style rules only inside this editing surface. Global rules stay in the preview. */
export function applyPageStyles(surface: HTMLElement, css: string): void {
	surface.querySelector(":scope > style[data-page-css]")?.remove();
	if (!css.trim()) return;
	surface.dataset.pageScope ??= String(++scopeNumber);
	const scope = surface.dataset.pageScope;
	const style = document.createElement("style");
	style.dataset.pageCss = "";
	surface.append(style);
	if (!style.sheet || typeof CSSStyleSheet.prototype.replaceSync !== "function")
		return;
	const parsed = new CSSStyleSheet();
	parsed.replaceSync(css);
	const root = `[data-page-scope="${scope}"] > .ProseMirror`;
	for (const rule of parsed.cssRules) {
		if (
			!(
				rule instanceof CSSStyleRule ||
				rule instanceof CSSMediaRule ||
				rule instanceof CSSSupportsRule
			)
		)
			continue;
		try {
			const text =
				rule instanceof CSSStyleRule
					? rule.selectorText.replace(
							/(^|,\s*)(?:html\s+body|body|html|:root)(?=[\s>+~.#:[,]|$)/g,
							"$1:scope",
						) + rule.cssText.slice(rule.selectorText.length)
					: rule.cssText;
			style.sheet.insertRule(
				`@scope (${root}) { ${text} }`,
				style.sheet.cssRules.length,
			);
		} catch {
			// Unsupported scope or selector. Never fall back to global styles.
		}
	}
}
