import { expect, it, vi } from "vitest";
import { connectIframeLinks } from "./iframe-links.js";

it("resolves local and parent anchors without navigating the iframe", () => {
	const host = document.createElement("div");
	const target = document.createElement("h2");
	target.id = "paragraphs";
	target.scrollIntoView = vi.fn();
	document.body.append(host, target);
	const frame = document.implementation.createHTMLDocument();
	frame.body.innerHTML = '<a href="#paragraphs">Paragraphs</a>';
	const stop = connectIframeLinks(host, frame);
	const click = () => {
		const event = new MouseEvent("click", { bubbles: true, cancelable: true });
		frame.querySelector("a")?.dispatchEvent(event);
		return event;
	};
	expect(click().defaultPrevented).toBe(true);
	expect(target.scrollIntoView).toHaveBeenCalledOnce();
	const local = document.createElement("h2");
	local.id = "paragraphs";
	local.scrollIntoView = vi.fn();
	frame.body.append(local);
	click();
	expect(local.scrollIntoView).toHaveBeenCalledOnce();
	expect(target.scrollIntoView).toHaveBeenCalledOnce();
	stop();
	expect(click().defaultPrevented).toBe(false);
	host.remove();
	target.remove();
});

it("routes cross-references through the containing reader's history", () => {
	const reader = Object.assign(document.createElement("div"), {
		navigateToFragment: vi.fn(),
	});
	reader.className = "tp-markup-multi-pages-host";
	reader.innerHTML =
		'<h2 id="section-titles">Sections</h2><tp-asciidoc-viewer></tp-asciidoc-viewer>';
	document.body.append(reader);
	const frame = document.implementation.createHTMLDocument();
	frame.body.innerHTML = '<a href="#section-titles">sections</a>';
	const stop = connectIframeLinks(
		reader.querySelector("tp-asciidoc-viewer") ?? reader,
		frame,
	);
	try {
		frame.querySelector("a")?.click();
		const origin = reader.querySelector("tp-asciidoc-viewer");
		expect(reader.navigateToFragment).toHaveBeenCalledWith(
			"#section-titles",
			origin,
		);
		const local = frame.createElement("span");
		local.id = "section-titles";
		local.scrollIntoView = vi.fn();
		frame.body.append(local);
		frame.querySelector("a")?.click();
		expect(reader.navigateToFragment).toHaveBeenLastCalledWith("", origin);
		expect(local.scrollIntoView).toHaveBeenCalledOnce();
	} finally {
		stop();
		reader.remove();
	}
});
