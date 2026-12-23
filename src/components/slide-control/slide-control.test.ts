import { afterEach, expect, it, vi } from "vitest";
import * as files from "../text-to-speech/kokoro-files.js";
import "../beamer/beamer.js";
import "./slide-control.js";

afterEach(() => {
	document.body.replaceChildren();
	vi.useRealTimers();
	vi.restoreAllMocks();
	vi.unstubAllGlobals();
});

function presentation() {
	const deck = document.createElement("tp-beamer");
	deck.value = String.raw`\begin{frame}{First}Look.\pause Again.\note{Ask the class.}\end{frame}
\begin{frame}{Second}Compare.\note{Wait for answers.}\end{frame}
\begin{frame}{Third}Discuss.\end{frame}`;
	document.body.append(deck);
	const menu = deck.querySelector("tp-slide-control");
	if (!menu) throw Error("Missing slide control");
	expect(menu.previousElementSibling?.localName).toBe("tp-control");
	return {
		menu,
		deck,
		counter: () => deck.querySelector("output")?.textContent,
	};
}

it("selects a mode by keyboard or API and toggles only the current frame note", () => {
	const { menu, deck, counter } = presentation();
	const changes = vi.fn();
	menu.addEventListener("tp-slide-control-change", changes);
	menu.toggleMenu();
	expect(menu.querySelector("tp-dropdown")?.hasAttribute("open")).toBe(true);
	menu.querySelector('[data-mode="timing"]')?.dispatchEvent(
		new KeyboardEvent("keydown", {
			key: "Enter",
			bubbles: true,
			cancelable: true,
		}),
	);
	expect(menu.value).toBe("timing");
	expect(changes).toHaveBeenCalledOnce();
	menu.selectMode("notes");
	menu.querySelector<HTMLElement>("[data-action]")?.click();
	expect(menu.querySelector("tp-slide-note")?.open).toBe(true);
	expect(menu.querySelector("tp-slide-note")?.getAttribute("value")).toBe(
		"Ask the class.",
	);
	expect(menu.value).toBe("notes");
	expect(counter()).toBe("1.1/3");
	deck.goToFrame(2);
	expect(menu.querySelector("tp-slide-note")?.getAttribute("value")).toBe(
		"Wait for answers.",
	);
	expect(menu.querySelector("tp-slide-note")?.open).toBe(true);
	menu.toggleNote();
	expect(menu.querySelector("tp-slide-note")?.open).toBe(false);
	deck.next();
	expect(
		menu.querySelector("[data-action]")?.getAttribute("aria-disabled"),
	).toBe("true");
	expect(menu.querySelector("tp-slide-note")).toBeNull();
});
it("times each step, pauses, stops on manual navigation and cancels on disconnect", () => {
	vi.useFakeTimers();
	const { menu, deck, counter } = presentation();
	menu.timing = 100;
	menu.selectMode("timing");
	const play = menu.querySelector<HTMLElement>(
		'[data-slide-auto-action="play"]',
	);
	play?.click();
	vi.advanceTimersByTime(100);
	expect(counter()).toBe("1.2/3");
	play?.click();
	vi.advanceTimersByTime(200);
	expect(counter()).toBe("1.2/3");
	menu.playAuto();
	vi.advanceTimersByTime(100);
	expect(counter()).toBe("2/3");
	deck.previous();
	vi.advanceTimersByTime(400);
	expect(counter()).toBe("1.2/3");
	menu.playAuto();
	deck.remove();
	vi.advanceTimersByTime(400);
	expect(counter()).toBe("1.2/3");
});
it("uses the current reader in narration mode and falls back to timing without notes", async () => {
	const { menu, deck, counter } = presentation();
	const note = menu.querySelector("tp-slide-note");
	if (!note) throw Error("Missing note");
	await vi.waitFor(() =>
		expect(note.hasAttribute("data-tp-speech-ready")).toBe(true),
	);
	const speak = vi.spyOn(note, "speak").mockResolvedValue();
	menu.selectMode("notes");
	menu.playAuto();
	expect(speak).toHaveBeenCalledOnce();
	menu.stopAuto();
	deck.goToFrame(3);
	vi.useFakeTimers();
	menu.timing = 100;
	menu.playAuto();
	vi.advanceTimersByTime(100);
	expect(counter()).toBe("3/3");
	expect(
		menu
			.querySelector('[data-slide-auto-action="play"]')
			?.getAttribute("aria-pressed"),
	).toBe("false");
});

it("switches notes and languages between steps in both directions", () => {
	const deck = document.createElement("tp-beamer");
	deck.value = String.raw`\begin{frame}Compare.
\note<1>[lang=en-GB,audio=look.mp3]{Look.}
\note<2>[lang=fr-FR,engine=kokoro,voice=ff_siwis]{Comparez.}
\end{frame}`;
	document.body.append(deck);
	const reader = () => deck.querySelector("tp-slide-note");
	expect(reader()?.lang).toBe("en-GB");
	expect(reader()?.audio).toBe("look.mp3");
	expect(reader()?.engine).toBe("browser");
	expect(reader()?.voice).toBe("");
	expect(reader()?.getAttribute("value")).toBe("Look.");
	deck.querySelector("tp-slide-control")?.toggleNote();
	deck.next();
	expect(reader()?.lang).toBe("fr-FR");
	expect(reader()?.engine).toBe("kokoro");
	expect(reader()?.voice).toBe("ff_siwis");
	expect(reader()?.audio).toBe("");
	expect(reader()?.getAttribute("value")).toBe("Comparez.");
	expect(reader()?.open).toBe(true);
	deck.previous();
	expect(reader()?.lang).toBe("en-GB");
	expect(reader()?.audio).toBe("look.mp3");
	expect(reader()?.engine).toBe("browser");
	expect(reader()?.voice).toBe("");
});

it("waits for recorded narration before advancing to the next step", async () => {
	const recordings: HTMLMediaElement[] = [];
	vi.spyOn(HTMLMediaElement.prototype, "play").mockImplementation(
		async function (this: HTMLMediaElement) {
			recordings.push(this);
			this.dispatchEvent(new Event("playing"));
		},
	);
	vi.spyOn(HTMLMediaElement.prototype, "pause").mockImplementation(() => {});
	vi.spyOn(HTMLMediaElement.prototype, "load").mockImplementation(() => {});
	const deck = document.createElement("tp-beamer");
	deck.value = String.raw`\begin{frame}Compare.
\note<1>[audio=first.mp3]{Look.}
\note<2>[audio=second.mp3]{Count.}
\end{frame}`;
	document.body.append(deck);
	const menu = deck.querySelector("tp-slide-control");
	if (!menu) throw Error("Missing slide control");
	await vi.waitFor(() =>
		expect(menu.querySelector("[data-tp-speech-ready]")).toBeTruthy(),
	);
	vi.useFakeTimers();
	menu.timing = 100;
	menu.selectMode("notes");
	menu.playAuto();
	await vi.advanceTimersByTimeAsync(500);
	expect(recordings.map((media) => media.getAttribute("src"))).toEqual([
		"first.mp3",
	]);
	recordings[0]?.dispatchEvent(new Event("ended"));
	await vi.advanceTimersByTimeAsync(100);
	expect(recordings[1]?.getAttribute("src")).toBe("second.mp3");
	menu.stopAuto();
	expect(recordings[1]?.hasAttribute("src")).toBe(false);
});

it("prepares one Kokoro note ahead and reuses an in-flight result across frames and steps", async () => {
	const recordings: HTMLMediaElement[] = [];
	vi.spyOn(HTMLMediaElement.prototype, "play").mockImplementation(
		async function (this: HTMLMediaElement) {
			recordings.push(this);
			this.dispatchEvent(new Event("playing"));
		},
	);
	vi.spyOn(HTMLMediaElement.prototype, "pause").mockImplementation(() => {});
	vi.spyOn(HTMLMediaElement.prototype, "load").mockImplementation(() => {});
	vi.stubGlobal(
		"URL",
		class extends URL {
			static createObjectURL = vi.fn(() => "blob:note");
			static revokeObjectURL = vi.fn();
		},
	);
	const resolve: ((wav: Blob) => void)[] = [];
	const synth = vi
		.spyOn(files, "narrationWave")
		.mockImplementation(() => new Promise((done) => resolve.push(done)));
	const deck = document.createElement("tp-beamer");
	deck.value = String.raw`\begin{frame}Observe.\note[engine=kokoro,lang=en-GB,voice=bf_alice]{Look.}\end{frame}
\begin{frame}Explain.
\note<1>[engine=kokoro,lang=en-GB,voice=bm_george]{Count.}
\note<2>[engine=kokoro,lang=en-GB,voice=bf_alice]{Four.}
\end{frame}`;
	document.body.append(deck);
	const menu = deck.querySelector("tp-slide-control");
	if (!menu) throw Error("Missing slide control");
	await vi.waitFor(() =>
		expect(menu.querySelector("[data-tp-speech-ready]")).toBeTruthy(),
	);
	vi.useFakeTimers();
	menu.timing = 100;
	menu.selectMode("notes");
	expect(synth).not.toHaveBeenCalled();
	menu.playAuto();
	expect(synth).toHaveBeenCalledTimes(1);
	resolve[0]?.(new Blob());
	await vi.advanceTimersByTimeAsync(0);
	expect(synth.mock.calls.map((args) => args.slice(1, 4))).toEqual([
		["Look.", "en-GB", "bf_alice"],
		["Count.", "en-GB", "bm_george"],
	]);
	expect(menu.querySelector("tp-slide-note")?.value).toBe("Look.");
	expect(recordings).toHaveLength(1);
	recordings[0]?.dispatchEvent(new Event("ended"));
	await vi.advanceTimersByTimeAsync(150);
	expect(menu.querySelector("tp-slide-note")?.value).toBe("Count.");
	expect(synth).toHaveBeenCalledTimes(2);
	expect(recordings).toHaveLength(1);
	resolve[1]?.(new Blob());
	await vi.advanceTimersByTimeAsync(0);
	expect(synth.mock.calls[2]?.[1]).toBe("Four.");
	resolve[2]?.(new Blob());
	await vi.advanceTimersByTimeAsync(0);
	expect(recordings).toHaveLength(2);
	recordings[1]?.dispatchEvent(new Event("ended"));
	await vi.advanceTimersByTimeAsync(150);
	expect(recordings).toHaveLength(3);
	expect(synth).toHaveBeenCalledTimes(3);
	menu.stopAuto();
});
