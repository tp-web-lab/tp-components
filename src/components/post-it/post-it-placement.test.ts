import { expect, it, vi } from "vitest";
import { TpPostIt } from "./post-it.js";

it("opens toward the center of the article and folds back onto the attachment", () => {
	const page = document.createElement("article");
	document.body.append(page);
	const note = new TpPostIt();
	note.lite = true;
	page.append(note);
	try {
		vi.spyOn(page, "getBoundingClientRect").mockReturnValue(
			new DOMRect(100, 0, 400, 300),
		);
		const left = () =>
			Number.parseFloat(note.style.getPropertyValue("--tp-post-it-x")) || 0;
		vi.spyOn(note, "getBoundingClientRect").mockImplementation(
			() => new DOMRect(left(), 0, note.lite ? 20 : 100, 40),
		);
		const pin = note.querySelector<HTMLElement>("[data-post-it-pin]");
		if (!pin) throw new Error("Missing pin");
		vi.spyOn(pin, "getBoundingClientRect").mockImplementation(
			() => new DOMRect(left(), 0, 20, 20),
		);
		for (const [offset, openedLeft] of [
			[100, 190],
			[300, 310],
		] as const) {
			note.attachTo(page, offset, 10);
			note.toggle();
			expect(left()).toBe(openedLeft);
			note.toggle();
			expect(left()).toBe(100 + offset - 10);
		}
	} finally {
		page.remove();
	}
});
