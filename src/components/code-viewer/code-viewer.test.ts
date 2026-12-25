import { afterEach, expect, it, vi } from "vitest";
import "./code-viewer.js";

afterEach(() => document.body.replaceChildren());
it("uses the document action from the button and API", async () => {
	const target = Object.assign(document.createElement("section"), {
		id: "doc",
		toggleSourceMode: vi.fn(async () => {}),
	});
	const command = document.createElement("tp-code-viewer");
	command.setAttribute("for", "#doc");
	document.body.append(target, command);
	const button = command.querySelector("tp-icon-button");
	expect(button?.getAttribute("library")).toBe("components");
	expect(button?.getAttribute("name")).toBe("code-viewer");
	button?.click();
	expect(target.toggleSourceMode).toHaveBeenCalledOnce();
	await command.toggleSourceMode();
	expect(target.toggleSourceMode).toHaveBeenCalledTimes(2);
});
it("opens the selected HTML in the converter on its HTML tab", async () => {
	document.body.innerHTML =
		'<p id="text">Example</p><tp-code-viewer for="#text"></tp-code-viewer>';
	const command = document.querySelector("tp-code-viewer");
	await command?.toggleSourceMode();
	const converter = command?.querySelector("tp-markup-converter");
	expect(converter?.language).toBe("html");
	expect(converter?.hasAttribute("show-code")).toBe(true);
	expect(await converter?.getMarkup()).toBe('<p id="text">Example</p>');
	expect(converter?.querySelector("tp-tabs")?.getAttribute("selected")).toBe(
		"0",
	);
	await command?.toggleSourceMode();
	expect(command?.querySelector("tp-drawer[open]")).toBeNull();
});
