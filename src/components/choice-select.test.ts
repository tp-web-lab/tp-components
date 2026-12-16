import { afterEach, describe, expect, it, vi } from "vitest";
import "./radio-list/radio-list.js";
import "./checkbox-list/checkbox-list.js";
import { htmlToMarkup } from "../utilities/markup-conversion.js";
import type { TpDropdown } from "./dropdown/dropdown.js";

afterEach(() => document.body.replaceChildren());
describe.each(["tp-radio-list", "tp-checkbox-list"] as const)(
	"%s select presentation",
	(tag) => {
		async function create(active = true) {
			const host = document.createElement(tag);
			host.innerHTML =
				"<ul><li checked>One</li><li disabled>Two</li><li><strong>Three</strong></li></ul>";
			host.name = "choice";
			host.label = "Choose";
			host.select = active;
			document.body.append(host);
			await Promise.resolve();
			return host;
		}

		function trigger(host: HTMLElement) {
			const button = host.querySelector<HTMLButtonElement>(
				"tp-button[data-tp-choice-select] button",
			);
			if (!button) throw new Error("Missing trigger");
			return button;
		}
		function popup(host: HTMLElement) {
			const dropdown = host.querySelector<TpDropdown>("tp-dropdown");
			if (!dropdown) throw new Error("Missing dropdown");
			return dropdown;
		}
		it("preserves original inputs, rich content and values when switching presentation", async () => {
			const host = await create(false);
			const list = host.querySelector("ul");
			const inputs = Array.from(host.querySelectorAll("input"));
			expect(host.select).toBe(false);
			host.select = true;
			await Promise.resolve();
			expect(popup(host).contains(list)).toBe(true);
			expect(Array.from(host.querySelectorAll("input"))).toEqual(inputs);
			expect(trigger(host).textContent).toContain("One");
			expect(inputs[1]?.disabled).toBe(true);
			expect(popup(host).querySelector("strong")?.textContent).toBe("Three");
			expect(popup(host).querySelector('[role="menuitem"]')).toBeNull();
			host.value = "3";
			expect(trigger(host).textContent).toContain("Three");
			host.select = false;
			expect(host.querySelector<TpDropdown>("tp-dropdown")).toBeNull();
			expect(list?.parentElement).toBe(host);
			expect(host.value).toBe("3");
		});
		it("synchronizes clicks, public actions, events, form entries and reset", async () => {
			const host = await create();
			const changed = vi.fn();
			host.addEventListener(`${tag}-change`, changed);
			trigger(host).click();
			expect(popup(host).open).toBe(true);
			host.querySelectorAll("input")[2]?.click();
			expect(host.value).toBe(tag === "tp-radio-list" ? "3" : "1,3");
			expect(changed).toHaveBeenCalledTimes(1);
			expect(popup(host).open).toBe(tag === "tp-checkbox-list");
			expect(trigger(host).getAttribute("aria-expanded")).toBe(
				String(popup(host).open),
			);
			if ("selectChoice" in host) host.selectChoice(1);
			else host.toggleChoice(1);
			expect(host.value).toBe(tag === "tp-radio-list" ? "1" : "3");
			const form = document.createElement("form");
			document.body.append(form);
			form.append(host);
			await Promise.resolve();
			expect(new FormData(form).getAll("choice")).toEqual(["on"]);
			host.reset();
			expect(host.value).toBe("1");
			expect(trigger(host).textContent).toContain("One");
		});
		it("handles empty choices, labels, focus, Escape and outside dismissal", async () => {
			const host = await create();
			host.value = "";
			expect(trigger(host).textContent).toContain("Choose…");
			host.label = "Updated label";
			expect(trigger(host).getAttribute("aria-label")).toContain(
				"Updated label",
			);
			host.querySelector<HTMLElement>("[data-tp-choice-label]")?.click();
			expect(document.activeElement).toBe(trigger(host));
			trigger(host).click();
			expect(document.activeElement).toBe(host.querySelector("input"));
			document.activeElement?.dispatchEvent(
				new KeyboardEvent("keydown", { key: "Escape", bubbles: true }),
			);
			expect(popup(host).open).toBe(false);
			expect(document.activeElement).toBe(trigger(host));
			trigger(host).click();
			document.body.dispatchEvent(new Event("pointerdown", { bubbles: true }));
			expect(popup(host).open).toBe(false);
			host.select = false;
			expect(document.activeElement).toBe(host.querySelector("input"));
			host.select = true;
			await Promise.resolve();
			expect(document.activeElement).toBe(trigger(host));
			host.name = "updated";
			expect(host.querySelector("input")?.name).toBe("updated");
		});
		it("exports the original list without generated dropdown or trigger", async () => {
			const host = await create();
			const exported = htmlToMarkup(host.outerHTML, "html");
			expect(exported).not.toContain("data-tp-choice-select");
			expect(exported).not.toContain("<tp-dropdown");
			expect(exported).not.toContain("<tp-button");
			expect(exported).toContain("<ul>");
			expect(exported).toContain("<strong>Three</strong>");
		});
	},
);
