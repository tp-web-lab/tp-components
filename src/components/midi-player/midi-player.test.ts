import { readFileSync } from "node:fs";
import { afterEach, expect, it, vi } from "vitest";
import { required } from "../../test-helpers/required.js";
import { parseMidi } from "./midi.js";
import { TpMidiPlayer } from "./midi-player.js";

const song = new Uint8Array(
	readFileSync("public/docs/components/midi-player/examples/frere-jacques.mid"),
);
function file(...events: number[]) {
	const bytes = [...events, 0, 255, 47, 0];
	return Uint8Array.from([
		77,
		84,
		104,
		100,
		0,
		0,
		0,
		6,
		0,
		0,
		0,
		1,
		0,
		96,
		77,
		84,
		114,
		107,
		0,
		0,
		0,
		bytes.length,
		...bytes,
	]);
}
afterEach(() => {
	document.body.replaceChildren();
	vi.unstubAllGlobals();
	vi.useRealTimers();
});
it("merges the tempo and melody tracks of Frère Jacques", () => {
	const score = parseMidi(song);
	expect(score.duration).toBeCloseTo(32 / 3);
	expect(score.notes.map((n) => n.pitch)).toEqual([
		60, 62, 64, 60, 60, 62, 64, 60, 64, 65, 67, 64, 65, 67, 67, 69, 67, 65, 64,
		60, 67, 69, 67, 65, 64, 60, 60, 55, 60, 60, 55, 60,
	]);
});
it("handles running status, chords, sustain, program and tempo changes", () => {
	const { notes } = parseMidi(
		file(
			0,
			192,
			73,
			0,
			144,
			60,
			100,
			0,
			64,
			100,
			96,
			60,
			0,
			0,
			176,
			64,
			127,
			0,
			128,
			64,
			0,
			0,
			255,
			81,
			3,
			15,
			66,
			64,
			96,
			176,
			64,
			0,
		),
	);
	expect(notes[0]).toMatchObject({ instrument: 73, start: 0, end: 0.5 });
	expect(notes[1]).toMatchObject({ start: 0, end: 1.5 });
});
it("rejects malformed, unsupported and empty files", () => {
	for (const data of [
		song.slice(0, 35),
		file(),
		file(0, 60, 70),
		file(255, 255, 255, 255),
		file(0, 144, 255, 1),
	])
		expect(() => parseMidi(data)).toThrow();
	const unsupported = file();
	unsupported[9] = 2;
	expect(() => parseMidi(unsupported)).toThrow(/format/);
});
async function setup() {
	vi.stubGlobal(
		"fetch",
		vi.fn(async () => new Response(song)),
	);
	const player = new TpMidiPlayer();
	player.src = "./test.mid";
	document.body.append(player);
	await vi.waitFor(() => expect(player.duration).toBeGreaterThan(10));
	return player;
}
it("plays, seeks, changes speed and pitch, pauses and rewinds from the controls", async () => {
	const p = await setup();
	vi.useFakeTimers();
	const voices: { frequency: { value: number }; type: string }[] = [];
	const close = vi.fn();
	const ramp = vi.fn();
	const setPeriodicWave = vi.fn();
	const context = {
		currentTime: 0,
		createPeriodicWave: vi.fn(() => ({})),
		resume: vi.fn(),
		close,
		createOscillator() {
			const voice = {
				type: "",
				setPeriodicWave,
				frequency: { value: 0 },
				connect: (gain: unknown) => gain,
				start: vi.fn(),
				stop: vi.fn(),
			};
			voices.push(voice);
			return voice;
		},
		createGain: () => ({
			gain: { setValueAtTime: vi.fn(), linearRampToValueAtTime: ramp },
			connect: vi.fn(),
		}),
	};
	vi.stubGlobal(
		"AudioContext",
		class {
			constructor() {
				Object.assign(this, context);
				Object.defineProperty(this, "currentTime", {
					get: () => context.currentTime,
				});
			}
		},
	);
	const play = required(p.querySelector<HTMLElement>('[name="play"]'));
	play.click();
	await vi.advanceTimersByTimeAsync(1);
	expect(p.playing).toBe(true);
	expect(voices[0]?.frequency.value).toBeCloseTo(261.63, 1);
	const programs = required(p.querySelector("select"));
	expect(programs.selectedOptions[0]?.text).toBe("From file (Piano)");
	expect(setPeriodicWave).toHaveBeenCalledTimes(1);
	expect(ramp.mock.calls[0]?.[1]).toBeCloseTo(0.003, 4);
	programs.value = "0";
	programs.dispatchEvent(new Event("change"));
	expect(setPeriodicWave).toHaveBeenCalledTimes(2);
	expect(context.createPeriodicWave).toHaveBeenCalledTimes(1);
	context.currentTime = 0.1;
	ramp.mockClear();
	programs.value = "73";
	programs.dispatchEvent(new Event("change"));
	expect(p.instrument).toBe(73);
	expect(voices.at(-1)?.type).toBe("sine");
	expect(voices.at(-1)?.frequency.value).toBeCloseTo(261.63, 1);
	expect(ramp.mock.calls[0]?.[1]).toBeCloseTo(0.155, 4);
	expect(setPeriodicWave).toHaveBeenCalledTimes(2);
	p.transpose = 12;
	p.tempo = 50;
	expect(voices.at(-1)?.type).toBe("sine");
	expect(voices.at(-1)?.frequency.value).toBeCloseTo(523.25, 1);
	context.currentTime = 0.3;
	play.click();
	expect(p.playing).toBe(false);
	expect(p.currentTime).toBeCloseTo(0.2);
	const field = required(
		p.querySelector(".tp-midi-transport tp-numberfield[range]"),
	);
	const slider = required(
		field.querySelector<HTMLInputElement>('input[type="range"]'),
	);
	expect(slider.valueAsNumber).toBeCloseTo(0.2);
	expect(slider.max).toBe(String(p.duration));
	p.lite = true;
	expect(field.closest(".tp-midi-settings")).toBeNull();
	slider.value = "5";
	slider.dispatchEvent(new Event("input"));
	expect(p.currentTime).toBe(5);
	expect(slider.getAttribute("aria-valuetext")).toBe("0:10 / 0:21");
	required(p.querySelector<HTMLElement>('[name="undo"]')).click();
	expect(p.currentTime).toBe(0);
	expect(slider.valueAsNumber).toBe(0);
	await p.play();
	context.currentTime = 30;
	await vi.advanceTimersByTimeAsync(100);
	expect(p.playing).toBe(false);
	expect(p.currentTime).toBe(p.duration);
	p.remove();
	expect(close).toHaveBeenCalled();
});
it("resolves document-relative URLs and recovers after a failed request", async () => {
	const fetch = vi
		.fn()
		.mockResolvedValueOnce(new Response("", { status: 404 }))
		.mockResolvedValueOnce(new Response(song));
	vi.stubGlobal("fetch", fetch);
	const player = new TpMidiPlayer();
	player.setAttribute(
		"data-tp-source",
		"https://example.test/docs/fr/intro.md",
	);
	player.src = "../missing.mid";
	document.body.append(player);
	await vi.waitFor(() => expect(player.textContent).toContain("404"));
	expect(fetch.mock.calls[0]?.[0]).toBe(
		"https://example.test/docs/missing.mid",
	);
	player.src = "../song.mid";
	await vi.waitFor(() => expect(player.duration).toBeGreaterThan(0));
	expect(player.textContent).not.toContain("404");
});
