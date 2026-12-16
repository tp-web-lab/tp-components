import { afterEach, expect, it, vi } from "vitest";
import "./checkbox-list/checkbox-list.js";
import "./radio-list/radio-list.js";

afterEach(() => document.body.replaceChildren());

it("activates enabled choices immediately after mounting and preserves their change events", () => {
	const checkbox = document.createElement("tp-checkbox-list");
	const radio = document.createElement("tp-radio-list");
	const choices =
		"<ul><li checked>First</li><li disabled>Locked</li><li>Third</li></ul>";
	for (const control of [checkbox, radio]) {
		control.innerHTML =
			control === radio
				? "<ol><li checked>First</li><li><tp-divider></tp-divider></li><li disabled>Locked</li><tp-divider></tp-divider><li>Third</li></ol>"
				: choices;
		document.body.append(control);
	}
	const radioChanged = vi.fn();
	const checksChanged = vi.fn();
	radio.addEventListener("tp-radio-list-change", radioChanged);
	checkbox.addEventListener("tp-checkbox-list-change", checksChanged);
	radio.selectChoice(2);
	checkbox.toggleChoice(2);
	expect(radioChanged).not.toHaveBeenCalled();
	expect(checksChanged).not.toHaveBeenCalled();
	radio.selectChoice(3);
	checkbox.toggleChoice(3);
	expect(radio.value).toBe("3");
	expect(radio.querySelectorAll("input")).toHaveLength(3);
	expect(radio.querySelector("li:last-child")?.hasAttribute("checked")).toBe(
		true,
	);
	expect(
		radio.querySelector("li:has(> tp-divider)")?.hasAttribute("checked"),
	).toBe(false);
	radio.orientation = "horizontal";
	for (const divider of radio.querySelectorAll("tp-divider"))
		expect(divider.orientation).toBe("vertical");
	radio.orientation = "vertical";
	radio.select = true;
	expect(
		radio.querySelectorAll(
			'tp-dropdown tp-divider[aria-orientation="horizontal"]',
		),
	).toHaveLength(2);
	expect(radio.querySelector("[data-tp-choice-summary]")?.textContent).toBe(
		"Third",
	);
	expect(checkbox.value).toBe("1,3");
	expect(radioChanged).toHaveBeenCalledTimes(1);
	expect(checksChanged).toHaveBeenCalledTimes(1);
	radio.reset();
	checkbox.reset();
	expect(radio.value).toBe("1");
	expect(checkbox.value).toBe("1");
});
