import { afterEach, expect, it, vi } from "vitest";
import "./zip-archive.js";

afterEach(() => document.body.replaceChildren());
it("uses the document action from the button and API", async () => {
	const target = Object.assign(document.createElement("section"), {
		id: "doc",
		saveArchive: vi.fn(async () => {}),
	});
	const command = document.createElement("tp-zip-archive");
	command.setAttribute("for", "#doc");
	document.body.append(target, command);
	command.querySelector<HTMLElement>("tp-icon-button")?.click();
	expect(target.saveArchive).toHaveBeenCalledOnce();
	await command.saveArchive();
	expect(target.saveArchive).toHaveBeenCalledTimes(2);
});
it("archives an embedded page without fetching an about URL", async () => {
	const { collectDocumentFiles } = await import(
		"../../utilities/document-archive.js"
	);
	const doc = document.implementation.createHTMLDocument("Example");
	doc.body.innerHTML =
		"<p>Example</p><tp-zip-archive><button data-tp-generated></button></tp-zip-archive>";
	const files = await collectDocumentFiles(doc.body, { sources: [] });
	expect(new TextDecoder().decode(files.get("index.html"))).toContain(
		"<p>Example</p><tp-zip-archive></tp-zip-archive>",
	);
});
