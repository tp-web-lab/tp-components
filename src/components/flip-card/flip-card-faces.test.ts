import { afterEach, expect, it, vi } from "vitest";
import { required } from "../../test-helpers/required.js";
import { TpFlipCard } from "./flip-card.js";

afterEach(() => document.body.replaceChildren());

function setup(list: string) {
	const card = new TpFlipCard();
	card.innerHTML = list;
	document.body.append(card);
	return card;
}

it.each(["ul", "ol"])(
	"cycles direct %s items and synchronizes the slider across odd wraps",
	(tag) => {
		const card = setup(
			`<${tag}><li>A<input></li><li>B<ul><li>nested</li></ul></li><li>C</li></${tag}>`,
		);
		const slider = required(card.querySelector("tp-numberfield"));
		const input = required(card.querySelector("input"));
		input.value = "retained";
		const changed = vi.fn();
		card.addEventListener("tp-flip-card-change", changed);
		const faces = Array.from(
			card.querySelectorAll<HTMLElement>(".tp-flip-card-face"),
		);
		expect(faces).toHaveLength(3);
		expect(slider.range).toBe(true);
		expect(slider.lite).toBe(true);
		expect(slider.dots).toBe(true);
		expect([slider.min, slider.max, slider.step]).toEqual(["1", "3", "1"]);
		for (let step = 0; step < 6; step++) {
			const index = step % 3;
			expect(slider.value).toBe(String(index + 1));
			expect(
				faces.filter((face) => !face.inert).map((face) => face.textContent),
			).toEqual([["A", "Bnested", "C"][index]]);
			expect(
				card.querySelector(".tp-flip-card-inner")?.hasAttribute("data-turned"),
			).toBe(step % 2 === 1);
			expect(card.flipped).toBe(index !== 0);
			card.flip();
		}
		expect(changed).toHaveBeenCalledTimes(6);
		expect(slider.value).toBe("1");
		expect(card.querySelector("input")?.value).toBe("retained");
	},
);

it("keeps the original control for two items", () => {
	const card = setup("<ul><li>A</li><li><input></li></ul>");
	card.setAttribute("fit-content", "");
	expect(card.querySelectorAll("input")).toHaveLength(1);
	expect(card.querySelector(".tp-flip-card-series")).toBeTruthy();
	expect(card.querySelector("tp-icon-button")?.getAttribute("name")).toBe(
		"card-flip",
	);
	expect(card.flip()).toBe(true);
	expect(card.flip()).toBe(false);
});

it("supports keyboard navigation, disabled state and reset", () => {
	const card = setup("<ol><li>A</li><li>B</li><li>C</li><li>D</li></ol>");
	card.buttonPosition = "none";
	const scene = required(
		card.querySelector<HTMLElement>(".tp-flip-card-scene"),
	);
	for (const key of ["Enter", " "])
		scene.dispatchEvent(new KeyboardEvent("keydown", { key }));
	card.disabled = true;
	card.flip();
	expect(scene.getAttribute("aria-label")).toBe("Show face 4 of 4");
	card.flipped = false;
	expect(scene.getAttribute("aria-label")).toBe("Show face 2 of 4");
});

it("rotates once per direct jump and keeps the selected face on commit", () => {
	const card = setup(`<ul>${"<li>A</li>".repeat(100)}</ul>`);
	const range = required(
		card.querySelector<HTMLInputElement>('input[type="range"]'),
	);
	const inner = required(card.querySelector(".tp-flip-card-inner"));
	const changed = vi.fn();
	card.addEventListener("tp-flip-card-change", changed);
	range.value = "99";
	range.dispatchEvent(new Event("input"));
	range.dispatchEvent(new Event("change"));
	expect(inner.hasAttribute("data-turned")).toBe(true);
	expect(
		card.querySelector('[aria-hidden="false"][data-side="99"]'),
	).toBeTruthy();
	expect(changed).toHaveBeenCalledTimes(1);
	card.showFace(3);
	expect(range.value).toBe("3");
	expect(inner.hasAttribute("data-turned")).toBe(false);
	for (const n of [0, 101, 1.5, 3]) card.showFace(n);
	card.disabled = true;
	expect(range.disabled).toBe(true);
	card.showFace(1);
	expect(changed).toHaveBeenCalledTimes(2);
	card.flipped = false;
	expect(range.value).toBe("1");
});

it("shows a single item without a flip control", () => {
	const card = setup("<ol><li>A</li></ol>");
	expect(card.querySelector("tp-icon-button")).toBeNull();
	expect(card.flip()).toBe(false);
});
