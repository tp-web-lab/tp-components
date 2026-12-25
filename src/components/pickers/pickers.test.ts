import { afterEach, expect, it, vi } from "vitest";
import "./pickers.js";

afterEach(() => document.body.replaceChildren());
it("selects individual pickers and all pickers from the keyboard-accessible menu", () => {
	const host = document.createElement("tp-pickers");
	document.body.append(host);
	const bar = host.querySelector("tp-toolbar");
	const icons = host.querySelectorAll<HTMLElement>(
		':scope > tp-dropdown label > input + span > tp-icon[library="components"][aria-hidden="true"]',
	);
	expect(Array.from(icons, (icon) => icon.getAttribute("name"))).toEqual([
		"pickers",
		"color-picker",
		"emoji-picker",
		"formula-picker",
		"icon-picker",
		"symbol-picker",
	]);
	for (const list of host.querySelectorAll(
		":scope > tp-dropdown tp-checkbox-list",
	)) {
		const style = getComputedStyle(list);
		expect(style.getPropertyValue("--tp-checkbox-list-marker-width")).toBe(
			"0px",
		);
		expect(style.getPropertyValue("--tp-checkbox-list-marker-gap")).toBe("0px");
	}
	for (const position of ["top", "down", "left", "right"]) {
		host.position = position;
		expect(host.position).toBe(position);
		const orientation = ["top", "down"].includes(position)
			? "vertical"
			: "horizontal";
		expect(bar?.orientation).toBe(orientation);
		expect(bar?.getAttribute("aria-orientation")).toBe(orientation);
	}
	host.position = "invalid";
	expect(host.position).toBe("right");
	host.removeAttribute("position");
	const change = vi.fn();
	host.addEventListener("tp-pickers-change", change);
	host.querySelector<HTMLElement>(":scope > tp-icon-button")?.click();
	const inputs = host.querySelectorAll<HTMLInputElement>("tp-dropdown input");
	expect(inputs).toHaveLength(6);
	expect(document.activeElement).toBe(inputs[0]);
	icons[2]?.click();
	inputs[5]?.click();
	expect(host.value).toBe("emoji,symbol");
	expect(inputs[0]?.indeterminate).toBe(true);
	icons[0]?.click();
	expect(host.value).toBe("color,emoji,formula,icon,symbol");
	inputs[0]?.click();
	expect(host.value).toBe("");
	expect(change).toHaveBeenCalledTimes(4);
	host.selectPickers("symbol,unknown,color,color");
	expect(host.value).toBe("color,symbol");
	host.position = "left";
	expect(host.getAttribute("position")).toBe("left");
	inputs[0]?.dispatchEvent(
		new KeyboardEvent("keydown", { key: "Escape", bubbles: true }),
	);
	expect(host.querySelector("tp-dropdown")?.hasAttribute("open")).toBe(false);
});
it("reuses the picker drawer across button and method activations", () => {
	const host = document.createElement("tp-pickers");
	host.value = "formula";
	document.body.append(host);
	host
		.querySelector<HTMLElement>('tp-icon-button[name="formula-picker"]')
		?.click();
	const picker = host.querySelector("tp-drawer[open] tp-formula-picker");
	expect(picker).toBeTruthy();
	host.toggleFormulaPicker();
	expect(host.querySelector("tp-drawer[open]")).toBeNull();
	host.toggleFormulaPicker();
	expect(host.querySelector("tp-formula-picker")).toBe(picker);
	host.value = "color,emoji,icon,symbol";
	for (const name of ["color", "emoji", "icon", "symbol"]) {
		host
			.querySelector<HTMLElement>(`tp-icon-button[name="${name}-picker"]`)
			?.click();
		expect(host.querySelectorAll("tp-drawer[open]")).toHaveLength(1);
		expect(
			host.querySelector(`tp-drawer[open] tp-${name}-picker`),
		).toBeTruthy();
	}
	host.value = "";
	expect(host.querySelector("tp-drawer[open]")).toBeNull();
});
it("keeps the selection but excludes generated commands from converted HTML", async () => {
	const { htmlToMarkup } = await import("../../utilities/markup-conversion.js");
	const host = document.createElement("tp-pickers");
	host.value = "symbol";
	document.body.append(host);
	const output = htmlToMarkup(host.outerHTML, "html");
	expect(output).toContain('value="symbol"');
	expect(output).not.toContain("tp-toolbar");
	expect(output).not.toContain("tp-dropdown");
});
