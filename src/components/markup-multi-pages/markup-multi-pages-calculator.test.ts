import { afterEach, expect, it, vi } from "vitest";
import { TpMarkupMultiPages } from "./markup-multi-pages.js";

afterEach(() => {
	document.body.replaceChildren();
	vi.unstubAllGlobals();
});
it("shares the calculator between the Tools menu and the document API", () => {
	vi.stubGlobal("fetch", () => new Promise<Response>(() => {}));
	const docs = new TpMarkupMultiPages();
	document.body.append(docs);
	docs.toggleCalculator();
	const trigger = docs.querySelector<HTMLElement>(
		'tp-tools tp-icon-button[name="calculator"]',
	);
	if (!trigger) throw new Error("Missing calculator button");
	const drawer = docs.querySelector("tp-tools > tp-drawer");
	const field = drawer?.querySelector("tp-textfield");
	if (!drawer || !field) throw new Error("Missing calculator");
	expect(drawer.hasAttribute("open")).toBe(true);
	field.value = "42";
	trigger.click();
	expect(drawer.hasAttribute("open")).toBe(false);
	trigger.click();
	expect(drawer.hasAttribute("open")).toBe(true);
	expect(field.value).toBe("42");
	expect(drawer.querySelectorAll("tp-calculator")).toHaveLength(1);
});
