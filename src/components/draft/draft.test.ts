import { afterEach, expect, it, vi } from "vitest";
import "./draft.js";
import "../save-image/save-image.js";
import {
	htmlToMarkup,
	markupToHtml,
} from "../../utilities/markup-conversion.js";

afterEach(() => {
	document.body.replaceChildren();
	vi.restoreAllMocks();
});
function stamp() {
	const element = document.createElement("tp-draft");
	element.textContent = "REVIEW";
	document.body.append(element);
	// jsdom does not resolve calc() in SVG stroke-width. Supply a resolved
	// stroke as a browser would when checking standalone serialization.
	const border = element.querySelector("rect");
	if (!border) throw new Error("Missing stamp border");
	border.style.strokeWidth = "4px";
	border.style.stroke = "rgb(22, 80, 36)";
	return element;
}
it("fits a transparent frame to its text and swaps the scaled bounds at a quarter turn", () => {
	const element = stamp();
	const svg = element.querySelector("svg");
	const width = Number(svg?.getAttribute("width"));
	const height = Number(svg?.getAttribute("height"));
	element.rotate = 90;
	element.scale = 2;
	expect(Number(svg?.getAttribute("width"))).toBeCloseTo(2 * height);
	expect(Number(svg?.getAttribute("height"))).toBeCloseTo(2 * width);
	expect(svg?.querySelector("rect")?.getAttribute("fill")).toBe("none");
	element.setAttribute("rotate", "invalid");
	element.scale = -2;
	expect(element.rotate).toBe(0);
	expect(element.scale).toBe(1);
});
it("reflects edited child text without duplicating the label during markup conversion", async () => {
	const element = stamp();
	element.textContent = "R&D";
	await Promise.resolve();
	expect(element.querySelector("svg text")?.textContent).toBe("R&D");
	const html = htmlToMarkup(element.outerHTML, "html");
	expect(html).not.toContain("<svg");
	expect(html.match(/R&amp;D/g)).toHaveLength(1);
	const output = new DOMParser().parseFromString(
		element.exportSvg(),
		"image/svg+xml",
	);
	expect(output.querySelector("parsererror")).toBeNull();
	expect(output.querySelector("rect")?.getAttribute("stroke-width")).toBe(
		"4px",
	);
	expect(output.querySelector("rect")?.getAttribute("stroke")).toBe(
		"rgb(22, 80, 36)",
	);
	expect(output.querySelector("text")?.textContent).toBe("R&D");
});
it("saves an anchored stamp through the public tp-save-image action", async () => {
	const element = stamp();
	element.id = "approval";
	const exporter = vi.spyOn(element, "exportSvg");
	const save = document.createElement("tp-save-image");
	save.anchor = "#approval";
	document.body.append(save);
	vi.spyOn(window, "prompt").mockReturnValue("approval.svg");
	vi.spyOn(URL, "createObjectURL").mockReturnValue("blob:test");
	vi.spyOn(URL, "revokeObjectURL").mockImplementation(() => {});
	vi.spyOn(HTMLAnchorElement.prototype, "click").mockImplementation(() => {});
	await save.save("svg");
	expect(exporter).toHaveBeenCalledOnce();
});

it("follows the center of a late or replaced anchor and returns inline when for is cleared", () => {
	let frame: FrameRequestCallback | undefined;
	vi.spyOn(window, "requestAnimationFrame").mockImplementation((callback) => {
		frame = callback;
		return 1;
	});
	const stamp = document.createElement("tp-draft");
	stamp.htmlFor = "#paragraphs";
	document.body.append(stamp);
	const layer = stamp.querySelector<HTMLElement>(
		":scope > [data-tp-draft-generated]",
	);
	expect(layer?.hidden).toBe(true);
	const target = document.createElement("tp-lorem-ipsum");
	target.id = "paragraphs";
	document.body.prepend(target);
	const rect = vi.spyOn(target, "getBoundingClientRect");
	rect.mockReturnValue(new DOMRect(100, 40, 320, 180));
	frame?.(0);
	expect(layer?.hidden).toBe(false);
	expect(layer?.style.left).toBe("260px");
	expect(layer?.style.top).toBe("130px");
	rect.mockReturnValue(new DOMRect(100, -60, 420, 80));
	frame?.(16);
	expect(layer?.style.left).toBe("310px");
	expect(layer?.style.top).toBe("-20px");
	target.remove();
	frame?.(32);
	expect(layer?.hidden).toBe(true);
	const other = document.createElement("article");
	other.id = "other";
	document.body.prepend(other);
	vi.spyOn(other, "getBoundingClientRect").mockReturnValue(
		new DOMRect(0, 0, 200, 100),
	);
	stamp.htmlFor = "other";
	expect(layer?.style.left).toBe("100px");
	expect(layer?.style.top).toBe("50px");
	stamp.removeAttribute("for");
	expect(stamp.hasAttribute("data-tp-draft-anchored")).toBe(false);
	expect(layer?.hidden).toBe(false);
	expect(layer?.hasAttribute("style")).toBe(false);
});

it("keeps the label inside the frame when a hidden preview reports empty glyph bounds", () => {
	const element = stamp();
	const ink = element.querySelector("text");
	if (!ink) throw new Error("Missing stamp label");
	Object.defineProperty(ink, "getBBox", { value: () => new DOMRect() });
	element.rotate = -8;
	expect(Number(ink.getAttribute("y"))).toBeGreaterThan(24);
});

it("preserves the overlay target on the Lorem ipsum component through LaTeX conversion", async () => {
	const source =
		'<tp-box><tp-lorem-ipsum id="preview"></tp-lorem-ipsum><tp-draft for="preview">DRAFT</tp-draft></tp-box>';
	const template = document.createElement("template");
	template.innerHTML = await markupToHtml(
		htmlToMarkup(source, "latex"),
		"latex",
		document.baseURI,
	);
	expect(template.content.querySelector("tp-box > tp-lorem-ipsum")?.id).toBe(
		"preview",
	);
	expect(template.content.querySelector("tp-draft")?.getAttribute("for")).toBe(
		"preview",
	);
});

it("toggles pill ends on the rendered and exported frame", () => {
	const element = stamp();
	const border = element.querySelector("rect");
	expect(element.pill).toBe(false);
	expect(border?.hasAttribute("rx")).toBe(false);
	element.setAttribute("pill", "");
	expect(element.pill).toBe(true);
	const radius = Number(border?.parentElement?.getAttribute("height")) / 2;
	expect(radius).toBeGreaterThan(0);
	const clip = `inset(0 round ${radius}px) fill-box`;
	expect(border?.getAttribute("clip-path")).toBe(clip);
	expect(border?.getAttribute("rx")).toBe(String(radius));
	const exported = new DOMParser().parseFromString(
		element.exportSvg(),
		"image/svg+xml",
	);
	expect(exported.querySelector("rect")?.getAttribute("rx")).toBe(
		String(radius),
	);
	expect(exported.querySelector("rect")?.getAttribute("clip-path")).toBe(clip);
	element.pill = false;
	expect(border?.hasAttribute("clip-path")).toBe(false);
	expect(element.hasAttribute("pill")).toBe(false);
	expect(border?.hasAttribute("rx")).toBe(false);
});
