import { afterEach, expect, it } from "vitest";
import "./tools.js";

afterEach(() => document.body.replaceChildren());
it("offers the five document tools and remembers the calculator", () => {
	const host = document.createElement("tp-tools");
	host.setAttribute("url", "https://github.com/tp-web-lab/tp-components");
	document.body.append(host);
	const bar = host.querySelector("tp-toolbar");
	const icons = host.querySelectorAll<HTMLElement>(
		':scope > tp-dropdown label > input + span > tp-icon[library="components"][aria-hidden="true"]',
	);
	expect(Array.from(icons, (icon) => icon.getAttribute("name"))).toEqual([
		"tools",
		"sources",
		"calculator",
		"post-it",
		"code-viewer",
		"zip-archive",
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
	host.toggleMenu();
	icons[1]?.click();
	expect(host.value).toBe("sources");
	icons[0]?.click();
	expect(host.value).toBe("sources,calculator,post-it,code,zip");
	expect(host.querySelector("tp-sources")?.url).toBe(host.getAttribute("url"));
	expect(host.querySelector("tp-post-it-editor tp-icon-button")).toBeTruthy();
	expect(host.querySelector("tp-code-viewer")).toBeTruthy();
	expect(host.querySelector("tp-zip-archive")).toBeTruthy();
	host.querySelector<HTMLElement>('tp-icon-button[name="calculator"]')?.click();
	const calculator = host.querySelector("tp-drawer[open] tp-calculator");
	expect(calculator).toBeTruthy();
	host.selectTools("zip-archive,code-viewer");
	expect(host.value).toBe("code,zip");
	host.selectTools("zip");
	expect(host.querySelector("tp-drawer[open]")).toBeNull();
	host.value = "calculator";
	host.toggleCalculator();
	expect(host.querySelector("tp-drawer[open] tp-calculator")).toBe(calculator);
});
