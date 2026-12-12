/** @module utilities/markup/render-markup-source */

/** Converts an external markup document to HTML using its native reader. */
export async function renderMarkupSource(
	source: string,
	url: URL,
	extension: string,
): Promise<string> {
	let html = source;
	switch (extension) {
		case "md":
		case "markdown": {
			const { renderMarkdownToHtml } = await import("./markdown-source.js");
			html = await renderMarkdownToHtml(source, url.href);
			break;
		}
		case "adoc":
		case "asciidoc": {
			const { renderAsciidocToHtml } = await import(
				"../components/asciidoc/asciidoc.js"
			);
			html = await renderAsciidocToHtml(source, url);
			break;
		}
		case "rst":
		case "rest": {
			const { renderRestructuredTextToHtml } = await import(
				"../components/restructuredtext/restructuredtext.js"
			);
			html = await renderRestructuredTextToHtml(source);
			break;
		}
		case "tex":
		case "latex": {
			const { renderLatexToFragment } = await import("@tp/tp-latex");
			const holder = document.createElement("div");
			holder.append(renderLatexToFragment(source));
			html = holder.innerHTML;
			break;
		}
	}
	return html;
}
