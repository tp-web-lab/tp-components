import "../components/button/button.js";
import { TpDropdown } from "../components/dropdown/dropdown.js";

let nextId = 0;

/** Present the original choice inputs in an anchored dropdown, without cloning them. */
export function syncChoiceSelect(
	host: HTMLElement,
	list: HTMLUListElement | HTMLOListElement,
	inputs: HTMLInputElement[],
): void {
	let dropdown = host.querySelector<TpDropdown>(
		":scope > tp-dropdown[data-tp-choice-select]",
	);
	let trigger = host.querySelector<HTMLElement>(
		":scope > tp-button[data-tp-choice-select]",
	);
	if (!host.hasAttribute("select")) {
		const focused =
			!!trigger?.contains(document.activeElement) ||
			!!dropdown?.contains(document.activeElement);
		if (dropdown) {
			dropdown.hide();
			dropdown.before(list);
			dropdown.remove();
		}
		trigger?.remove();
		if (focused)
			(
				inputs.find((input) => input.checked && !input.disabled) ??
				inputs.find((input) => !input.disabled)
			)?.focus();
		return;
	}
	const focusedInput = inputs.includes(
		document.activeElement as HTMLInputElement,
	);
	if (!dropdown || !trigger) {
		nextId += 1;
		trigger = document.createElement("tp-button");
		trigger.id = `tp-choice-trigger-${nextId}`;
		trigger.setAttribute("data-tp-choice-select", "");
		trigger.setAttribute("variant", "brand");
		trigger.setAttribute("outlined", "");
		const summary = document.createElement("span");
		summary.setAttribute("data-tp-choice-summary", "");
		trigger.append(summary);
		const arrow = document.createElement("span");
		arrow.textContent = " ▾";
		arrow.setAttribute("aria-hidden", "true");
		trigger.append(arrow);
		dropdown = new TpDropdown();
		dropdown.id = `tp-choice-dropdown-${nextId}`;
		dropdown.setAttribute("data-tp-choice-select", "");
		dropdown.anchor = `#${trigger.id}`;
		dropdown.outsideClick = true;
		// A wrapper keeps dropdown menu decoration away from native choice inputs.
		const content = document.createElement("div");
		list.before(trigger, dropdown);
		content.append(list);
		dropdown.append(content);
		const popup = dropdown;
		const button = trigger;
		trigger.addEventListener("click", () => popup.toggle());
		dropdown.addEventListener("tp-dropdown-toggle", () => {
			const control = button.querySelector("button");
			control?.setAttribute("aria-expanded", String(popup.open));
			if (popup.open) {
				const choices = Array.from(
					list.querySelectorAll<HTMLInputElement>("input:not(:disabled)"),
				);
				(choices.find((input) => input.checked) ?? choices[0])?.focus();
			} else if (popup.contains(document.activeElement)) control?.focus();
		});
		dropdown.addEventListener("change", (event) => {
			if (
				event.target instanceof HTMLInputElement &&
				event.target.type === "radio"
			)
				popup.hide();
		});
	}
	const summary = trigger.querySelector("[data-tp-choice-summary]");
	const text =
		inputs
			.filter((input) => input.checked)
			.map(
				(input) =>
					input.parentElement?.textContent?.replace(/\s+/g, " ").trim() ?? "",
			)
			.join(", ") || "Choose…";
	if (summary) {
		summary.textContent = text;
		// Copy the selected icon's attributes, leaving its generated SVG to tp-icon.
		const icon = inputs
			.find((input) => input.checked && input.type === "radio")
			?.parentElement?.querySelector("tp-icon[data-tp-choice-icon]");
		if (icon) summary.prepend(icon.cloneNode(false));
	}
	const updateControl = () => {
		const control = trigger?.querySelector("button");
		control?.setAttribute("aria-expanded", String(dropdown?.open ?? false));
		control?.setAttribute("aria-controls", dropdown?.id ?? "");
		const label = host.getAttribute("aria-label") || host.getAttribute("label");
		if (label) control?.setAttribute("aria-label", `${label}: ${text}`);
		else control?.removeAttribute("aria-label");
		if (focusedInput && !dropdown?.open) control?.focus();
	};
	updateControl();
	if (!trigger.querySelector("button")) queueMicrotask(updateControl);
}
