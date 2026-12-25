/** @module utilities/selection-toolbar */
import "../components/checkbox-list/checkbox-list.js";
import "../components/divider/divider.js";
import { TpDropdown } from "../components/dropdown/dropdown.js";
import "../components/icon-button/icon-button.js";
import "../components/icon/icon.js";
import "../components/toolbar/toolbar.js";

let nextId = 0;

export function selectionPosition(host: HTMLElement) {
	const position = host.getAttribute("position");
	return position === "top" || position === "down" || position === "left"
		? position
		: "right";
}

export function selectedNames(names: readonly string[], value: string) {
	const selected = new Set(value.split(/[\s,]+/));
	return names.filter((name) => selected.has(name));
}

export function commandButton(name: string, label: string, action: () => void) {
	const button = document.createElement("tp-icon-button");
	button.setAttribute("library", "components");
	button.setAttribute("name", name);
	button.setAttribute("label", label);
	button.dataset.tpGenerated = "";
	button.addEventListener("click", action);
	return button;
}

/** Keep the decorative icon and its text together in the checkbox label's second column. */
export function componentChoices(
	choices: readonly { name: string; label: string }[],
	library = "components",
) {
	const list = document.createElement("ul");
	for (const { name, label } of choices) {
		const item = document.createElement("li");
		const content = document.createElement("span");
		const icon = document.createElement("tp-icon");
		icon.setAttribute("library", library);
		icon.setAttribute("name", name);
		icon.setAttribute("aria-hidden", "true");
		icon.setAttribute("size", "1.25em");
		content.append(icon, " ", label);
		item.append(content);
		list.append(item);
	}
	return list;
}

/** Checkbox menu shared by toolbars with independently visible controls. */
export class SelectionMenu {
	readonly menu = new TpDropdown();
	private readonly all = document.createElement("tp-checkbox-list");
	private readonly choices = document.createElement("tp-checkbox-list");
	readonly trigger: HTMLElement;
	private available: readonly string[] = [];
	constructor(
		host: HTMLElement,
		label: string,
		protected readonly names: readonly string[],
		choices: readonly { name: string; label: string }[],
		toggle: () => void,
		select: (value: string) => void,
		library = "components",
	) {
		const id = `${host.localName}-${++nextId}`;
		const group = label.toLowerCase();
		this.trigger = commandButton(group, label, toggle);
		this.trigger.setAttribute("library", library);
		this.trigger.id = id;
		this.trigger.dataset.helpDescription = `Choose which ${group} are visible.`;
		this.menu.id = `${id}-menu`;
		this.menu.setAttribute("anchor", `#${id}`);
		this.menu.setAttribute("outside-click", "");
		this.menu.setAttribute("role", "dialog");
		this.menu.setAttribute("aria-label", label);
		this.all.append(
			componentChoices([{ name: group, label: `All ${group}` }], library),
		);
		this.choices.append(componentChoices(choices, library));
		this.choices.setAttribute("aria-label", label);
		this.menu.append(
			this.all,
			document.createElement("tp-divider"),
			this.choices,
		);
		this.menu.addEventListener("tp-dropdown-toggle", () => this.syncTrigger());
		this.menu.addEventListener("keydown", (event) => {
			if (event.key === "Escape") {
				event.preventDefault();
				event.stopPropagation();
				this.menu.hide();
				this.trigger.querySelector("button")?.focus();
			}
		});
		this.all.addEventListener("change", (event) => {
			event.stopPropagation();
			select(
				this.all.querySelector("input")?.checked
					? this.available.join(",")
					: "",
			);
		});
		this.choices.addEventListener("change", (event) => {
			event.stopPropagation();
			const inputs = this.choices.querySelectorAll("input");
			select(
				names
					.filter(
						(_, index) => inputs[index]?.checked && !inputs[index]?.disabled,
					)
					.join(","),
			);
		});
		this.menu.dataset.tpGenerated = "";
	}
	private syncTrigger() {
		for (const target of [this.trigger, this.trigger.querySelector("button")]) {
			target?.setAttribute("aria-expanded", String(this.menu.open));
			target?.setAttribute("aria-controls", this.menu.id);
			target?.setAttribute("aria-haspopup", "dialog");
		}
	}
	toggle() {
		this.menu.open = !this.menu.open;
		if (this.menu.open) this.all.querySelector("input")?.focus();
	}
	syncSelection(value: string, available: readonly string[] = this.names) {
		this.available = available;
		const selected = selectedNames(available, value);
		for (const [index, input] of this.choices
			.querySelectorAll("input")
			.entries()) {
			input.disabled = !available.includes(this.names[index] ?? "");
		}
		this.syncTrigger();
		this.all.value =
			selected.length > 0 && selected.length === available.length ? "1" : "";
		const check = this.all.querySelector("input");
		if (check) {
			check.disabled = available.length === 0;
			check.indeterminate =
				selected.length > 0 && selected.length < available.length;
		}
		this.choices.value = selected
			.map((name) => this.names.indexOf(name) + 1)
			.join(",");
		return selected;
	}
}

/** Keep mounted commands and their state across changes. */
export class SelectionToolbar extends SelectionMenu {
	private readonly bar = document.createElement("tp-toolbar");
	private readonly buttons = new Map<string, HTMLElement>();
	constructor(
		host: HTMLElement,
		label: string,
		names: readonly string[],
		choices: readonly { name: string; label: string }[],
		toggle: () => void,
		select: (value: string) => void,
	) {
		super(host, label, names, choices, toggle, select);
		const group = label.toLowerCase();
		this.bar.setAttribute("role", "toolbar");
		this.bar.setAttribute("aria-label", `Visible ${group}`);
		this.bar.dataset.tpGenerated = "";
		host.append(this.trigger, this.menu, this.bar);
	}
	update(
		value: string,
		position: string,
		create: (name: string) => HTMLElement,
		keepMounted: readonly string[] = [],
		available: readonly string[] = this.names,
	) {
		const orientation =
			position === "top" || position === "down" ? "vertical" : "horizontal";
		this.bar.orientation = orientation;
		this.bar.setAttribute("aria-orientation", orientation);
		const selected = this.syncSelection(value, available);
		this.bar.hidden = !selected.length;
		const zone = this.bar.querySelector("[data-toolbar-start]") ?? this.bar;
		let next: HTMLElement | null = null;
		for (const name of [...this.names].reverse()) {
			let item = this.buttons.get(name);
			if (!item && (selected.includes(name) || keepMounted.includes(name))) {
				item = create(name);
				this.buttons.set(name, item);
				zone.insertBefore(item, next);
			}
			if (item) {
				item.hidden = !selected.includes(name);
				next = item;
			}
		}
	}
}
