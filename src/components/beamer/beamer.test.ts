import { afterEach, expect, it, vi } from "vitest";
import { TpBeamer } from "./beamer.js";

afterEach(() => {
	document.body.replaceChildren();
	vi.unstubAllGlobals();
});
const frames =
	"\\begin{frame}{First}One\\pause Two\\end{frame}\\begin{frame}{Second}Three\\end{frame}\\begin{frame}{Third}Four\\end{frame}";
it("shares the cursor between arrows, public actions, keys and slider", () => {
	const el = new TpBeamer();
	el.value = frames;
	document.body.append(el);
	const counter = () =>
		el.querySelector(".tp-beamer-navigation output")?.textContent;
	expect(counter()).toBe("1.1/3");
	const controls = el.querySelector("tp-control");
	expect(controls?.value).toBe("");
	expect(controls?.querySelector("tp-fullscreen")).toBeNull();
	el.next();
	const deck = el.querySelector("article");
	el.device = "4:3";
	expect(deck?.style.getPropertyValue("--tp-beamer-device-ratio")).toBe("4/3");
	el.removeAttribute("device");
	expect(deck?.style.getPropertyValue("--tp-beamer-device-ratio")).toBe("");
	expect(counter()).toBe("1.2/3");
	el.centered = true;
	el.querySelector<HTMLElement>('[label="Next step or slide"]')?.click();
	expect(counter()).toBe("2/3");
	el.previous();
	expect(counter()).toBe("1.2/3");
	el.goToFrame(3);
	el.next();
	expect(counter()).toBe("3/3");
	el.querySelector("article")?.dispatchEvent(
		new KeyboardEvent("keydown", { key: "Home", bubbles: true }),
	);
	expect(counter()).toBe("1.1/3");
	el.goToFrame(1, true);
	expect(counter()).toBe("1.2/3");
	el.goToFrame(0);
	expect(counter()).toBe("1.2/3");
});
it("loads full documents with src before value before the author script", async () => {
	const el = new TpBeamer();
	el.innerHTML = `<script type="tp/beamer">${frames}</script>`;
	el.value = frames.replace("First", "Inline");
	el.src = "slides.tex";
	vi.stubGlobal(
		"fetch",
		vi.fn(
			async () =>
				new Response(
					"\\documentclass{beamer}\\begin{document}" +
						frames.replace("First", "Remote") +
						"\\end{document}",
				),
		),
	);
	const ready = vi.fn();
	el.addEventListener("tp-beamer-rendered", ready);
	document.body.append(el);
	await vi.waitFor(() => expect(ready).toHaveBeenCalledOnce());
	expect(el.textContent).toContain("Remote");
	el.src = "";
	expect(el.textContent).toContain("Inline");
	el.removeAttribute("value");
	expect(el.textContent).toContain("First");
});
it("reports conversion errors and accepts a replacement", () => {
	const el = new TpBeamer();
	const error = vi.fn();
	el.addEventListener("tp-beamer-error", error);
	el.value = "\\documentclass{article}\\begin{document}Article\\end{document}";
	document.body.append(el);
	expect(error).toHaveBeenCalledOnce();
	expect(el.querySelector("[role=alert]")).toBeTruthy();
	el.value = frames;
	expect(el.querySelector("article.beamer")).toBeTruthy();
});
