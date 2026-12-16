import { readFileSync } from "node:fs";
import abcjs from "abcjs";
import { afterEach, expect, it, vi } from "vitest";
import "./abc-music.js";

const abc = "X:1\nK:C\nC D E F G A B c|B A G F E D C2|";
afterEach(() => {
	document.body.replaceChildren();
	vi.restoreAllMocks();
	vi.unstubAllGlobals();
});
function connection(online: boolean) {
	vi.spyOn(navigator, "onLine", "get").mockReturnValue(online);
	window.dispatchEvent(new Event(online ? "online" : "offline"));
}
function create() {
	const el = document.createElement("tp-abc-music");
	el.value = abc;
	document.body.append(el);
	return el;
}
it("engraves the HTML value with encoded newlines and no audio controls by default", () => {
	document.body.innerHTML =
		'<tp-abc-music value="' +
		abc.replaceAll("\n", "&#10;") +
		'"></tp-abc-music>';
	expect(document.querySelector("[data-score] svg path")).toBeTruthy();
	expect(
		document.querySelector<HTMLElement>("[data-tp-abc-player]")?.hidden,
	).toBe(true);
});
it("reads an indented internal script after removing the overriding value", () => {
	const render = vi.spyOn(abcjs, "renderAbc");
	const el = create();
	const script = document.createElement("script");
	script.type = "tp/abc";
	script.textContent = "\n    X:2\n    K:G\n    G4|\n";
	el.append(script);
	expect(render.mock.lastCall?.[1]).toBe(abc);
	el.removeAttribute("value");
	expect(render.mock.lastCall?.[1]).toBe("X:2\nK:G\nG4|");
	expect(el.querySelector("[data-score] svg")).toBeTruthy();
});
it("prioritizes the external file and ignores stale responses", async () => {
	const render = vi.spyOn(abcjs, "renderAbc");
	let release!: (v: Response) => void;
	vi.stubGlobal(
		"fetch",
		vi
			.fn()
			.mockReturnValueOnce(
				new Promise((r) => {
					release = r;
				}),
			)
			.mockResolvedValueOnce(new Response("X:2\nK:G\nG4|")),
	);
	const el = create();
	el.src = "slow.abc";
	el.src = "file.abc";
	await vi.waitFor(() =>
		expect(render.mock.lastCall?.[1]).toBe("X:2\nK:G\nG4|"),
	);
	release(new Response(abc));
	await new Promise((r) => setTimeout(r, 0));
	expect(render.mock.lastCall?.[1]).toBe("X:2\nK:G\nG4|");
});
it("plays only on request and stops on source change or removal", async () => {
	const seek = vi.fn();
	const init = vi.fn(async () => ({ error: [] }));
	const start = vi.fn(),
		stop = vi.fn();
	vi.spyOn(abcjs.synth, "CreateSynth").mockImplementation(
		class {
			init = init;
			prime = async () => ({});
			start = start;
			getAudioBuffer = () => undefined;
			pause = () => 1;
			resume = vi.fn();
			seek = seek;
			stop = stop;
		} as unknown as typeof abcjs.synth.CreateSynth,
	);
	vi.spyOn(abcjs.synth, "registerAudioContext").mockReturnValue(true);
	let time = 0;
	let tick: FrameRequestCallback = () => {};
	vi.stubGlobal("requestAnimationFrame", (cb: FrameRequestCallback) => {
		tick = cb;
		return 1;
	});
	vi.stubGlobal("cancelAnimationFrame", vi.fn());
	vi.spyOn(abcjs.synth, "activeAudioContext").mockReturnValue({
		get currentTime() {
			return time;
		},
		resume: async () => {},
	} as AudioContext);
	const el = create();
	connection(true);
	await el.start();
	el.play = true;
	expect(el.cursor).toBe(false);
	expect(el.hideMeasure).toBe(false);
	el.cursor = true;
	el.hideMeasure = true;
	el.value =
		"X:1\nM:4/4\nL:1/4\nQ:1/4=120\nK:C\n|: C D E F | G A B c :| E D C2 |\nw: do d e f g a b c e d c";
	expect(start).not.toHaveBeenCalled();
	const button = el.querySelector<HTMLElement>('[name="play"]');
	expect(button?.title).toContain("Play");
	button?.click();
	await vi.waitFor(() => expect(start).toHaveBeenCalledOnce());
	expect(button?.title).toContain("Pause");
	const cursor = () => el.querySelector("[data-tp-abc-music-cursor]");
	const x = () => Number(cursor()?.getAttribute("x1"));
	expect(init).toHaveBeenCalledWith(
		expect.objectContaining({
			options: expect.objectContaining({ program: 0 }),
		}),
	);
	const original = el.value;
	const active = () => el.querySelector(".abcjs-note[data-tp-abc-active]");
	const previous = () => el.querySelector(".abcjs-note[data-tp-abc-previous]");
	const lyric = () =>
		el.querySelector("[data-tp-abc-active] .abcjs-lyric tspan");
	const firstLyric = lyric();
	if (!firstLyric) throw new Error("Missing active syllable");
	expect(firstLyric.textContent).toBe("do");
	expect(getComputedStyle(firstLyric).fill).toBe(
		getComputedStyle(active() as Element).fill,
	);
	const first = active();
	expect(first).toBeTruthy();
	expect(previous()).toBeNull();
	const initial = x();
	expect(initial).toBeGreaterThan(0);
	time = 1;
	tick(0);
	expect(x()).toBeGreaterThan(initial);
	expect(active()).not.toBe(first);
	expect(lyric()?.textContent).toBe("e");
	expect(firstLyric.closest("[data-tp-abc-active]")).toBeNull();
	const held = x();
	el.lite = true;
	expect(x()).toBe(held);
	expect(button?.title).toBe("Pause");
	button?.click();
	expect(button?.title).toBe("Resume");
	el.lite = false;
	expect(button?.title).toBe("Resume");
	time = 11;
	tick(0);
	expect(x()).toBe(held);
	expect(
		el.querySelector<HTMLInputElement>("input[type=range]")?.valueAsNumber,
	).toBe(1);
	await el.start();
	expect(x()).toBe(held);
	const slider = el.querySelector<HTMLInputElement>("input[type=range]");
	if (!slider) throw new Error("Missing timeline");
	slider.value = "2.5";
	slider.dispatchEvent(new Event("input"));
	expect(seek).toHaveBeenLastCalledWith(2.5, "seconds");
	expect(previous()).toBe(first);
	expect(slider.valueAsNumber).toBe(2.5);
	el.seek(1);
	expect(lyric()?.textContent).toBe("e");
	expect(x()).toBe(held);
	time = 12.1;
	tick(0);
	expect(previous()).toBe(first);
	const line = cursor();
	if (!first || !line) throw new Error("Missing engraved note or cursor");
	expect(getComputedStyle(first).visibility).toBe("hidden");
	el.cursor = false;
	expect(getComputedStyle(line).display).toBe("none");
	expect(getComputedStyle(first).visibility).toBe("hidden");
	el.hideMeasure = false;
	expect(getComputedStyle(first).visibility).toBe("visible");
	el.cursor = true;
	expect(getComputedStyle(line).display).not.toBe("none");
	expect(getComputedStyle(first).visibility).toBe("visible");
	el.hideMeasure = true;
	const second = active();
	time = 14.1;
	tick(0);
	expect(active()).toBe(first);
	expect(lyric()).toBe(firstLyric);
	expect(previous()).toBe(second);
	expect(first?.hasAttribute("data-tp-abc-previous")).toBe(false);
	el.querySelector<HTMLElement>('[title="Return to start"]')?.click();
	expect(
		el.querySelector<HTMLInputElement>("input[type=range]")?.valueAsNumber,
	).toBe(0);
	el.value = original + "\n";
	expect(previous()).toBeNull();
	expect(active()).toBeNull();
	expect(stop).toHaveBeenCalledOnce();
	expect(cursor()).toBeNull();
	const pending = el.start();
	el.stop();
	await pending;
	expect(start).toHaveBeenCalledOnce();
	await el.start();
	expect(x()).toBe(initial);
	time = 100;
	tick(0);
	expect(cursor()).toBeNull();
	const svg = el.querySelector("svg");
	el.instrument = 40;
	expect(stop).toHaveBeenCalledTimes(2);
	expect(el.querySelector("svg")).toBe(svg);
	await el.start();
	expect(init).toHaveBeenLastCalledWith(
		expect.objectContaining({
			options: expect.objectContaining({ program: 40 }),
		}),
	);
	el.remove();
	expect(stop).toHaveBeenCalledTimes(3);
});

it("engraves the labels supplied by the documented ABC scale", () => {
	const el = create();
	expect(el.querySelector("svg text")).toBeNull();
	el.value = readFileSync(
		"public/docs/components/abc-music/examples/scale.abc",
		"utf8",
	);
	const labels = Array.from(el.querySelectorAll("svg text"), (t) =>
		t.textContent?.trim(),
	);
	expect(labels).toEqual("c d e f g a b c b a g f e d c".split(" "));
});

it("reflects zero-based MIDI programs and defaults invalid programs to piano", () => {
	const el = create();
	for (const program of [0, 40, 73, 127]) {
		el.instrument = program;
		expect(el.instrument).toBe(program);
		expect(el.getAttribute("instrument")).toBe(String(program));
	}
	for (const raw of ["-1", "128", "1.5", "bad", ""]) {
		el.setAttribute("instrument", raw);
		expect(el.instrument).toBe(0);
	}
});

it("synchronizes player settings with attributes and transposes from the original score", () => {
	const render = vi.spyOn(abcjs, "renderAbc");
	connection(false);
	const el = create();
	const settings = el.querySelector<HTMLElement>("[data-tp-abc-settings]");
	const shift = el.querySelector("tp-numberfield");
	const select = el.querySelector<HTMLSelectElement>(
		"[data-tp-abc-settings] select",
	);
	if (!settings || !shift || !select) throw new Error("Missing settings");
	expect(settings.hidden).toBe(true);
	el.play = true;
	expect(settings.hidden).toBe(false);
	expect(Array.from(select.options, (o) => o.text)).toEqual([
		"Piano",
		"Flute",
		"Violin",
		"Clarinet",
	]);
	el.instrument = 73;
	expect(select.selectedOptions[0]?.text).toBe("Flute");
	connection(true);
	expect(select.value).toBe("73");
	expect(select.options.length).toBe(128);
	connection(false);
	expect(select.options.length).toBe(4);
	expect(el.instrument).toBe(73);
	connection(true);
	select.value = "40";
	select.dispatchEvent(new Event("change"));
	expect(el.instrument).toBe(40);
	el.instrument = 73;
	expect(select.value).toBe("73");
	shift.value = "2";
	shift.dispatchEvent(new Event("change"));
	expect(el.transpose).toBe(2);
	for (const offset of [2, -2, 0]) {
		el.transpose = offset;
		expect(shift.value).toBe(String(offset));
		expect(render.mock.lastCall?.[2]?.visualTranspose).toBe(offset);
		const tune = render.mock.results.at(-1)?.value[0];
		const audio = tune.setUpAudio({ midiTranspose: offset });
		expect(
			audio.tracks[0].find((e: { cmd: string }) => e.cmd === "note").pitch,
		).toBe(60 + offset);
		expect(el.value).toBe(abc);
	}
});

it("engraves tablature independently of playback and MIDI instrument", () => {
	const el = create();
	const numbers = () =>
		Array.from(el.querySelectorAll("svg text"), (t) =>
			t.textContent?.trim(),
		).filter((t) => /^\d+$/.test(t ?? ""));
	expect(numbers()).toHaveLength(0);
	el.setAttribute("tablature", "");
	expect(el.tablature).toBe("guitar");
	expect(numbers()).toHaveLength(15);
	const guitar = numbers();
	el.transpose = 2;
	expect(numbers()).not.toEqual(guitar);
	el.transpose = 0;
	el.instrument = 40;
	el.play = true;
	const select = el.querySelectorAll<HTMLSelectElement>(
		"[data-tp-abc-settings] select",
	)[1];
	if (!select) throw Error("Missing tablature selector");
	for (const name of ["mandolin", "violin", "fiddle"]) {
		select.value = name;
		select.dispatchEvent(new Event("change"));
		expect(el.tablature).toBe(name);
		expect(numbers()).toHaveLength(15);
		expect(el.instrument).toBe(40);
	}
	el.tablature = "none";
	expect(select.value).toBe("none");
	expect(numbers()).toHaveLength(0);
	expect(el.value).toBe(abc);
});

it("renders the documented Sleepers Awake quartet with four tablatures and four musical parts", () => {
	const source = readFileSync(
		"public/docs/components/abc-music/examples/examples.html",
		"utf8",
	);
	const holder = document.createElement("div");
	holder.innerHTML = source;
	const el = holder
		.querySelector("template")
		?.content.querySelector<TpScore>(
			'tp-abc-music[tablature="string-quartet"]',
		);
	type TpScore = HTMLElementTagNameMap["tp-abc-music"];
	if (!el) throw Error("Missing quartet");
	const render = vi.spyOn(abcjs, "renderAbc");
	document.body.append(el);
	const svg = el.querySelector("svg");
	expect(svg?.textContent).toContain("Sleepers Awake");
	for (const part of ["Violin I", "Violin II", "Viola", "Cello"])
		expect(svg?.textContent).toContain(part);
	const tracks = () =>
		render.mock.results
			.at(-1)
			?.value[0].setUpAudio({ program: 48 })
			.tracks.map((t: { cmd: string; pitch: number }[]) =>
				t.filter((n) => n.cmd === "note").map((n) => n.pitch),
			)
			.filter((t: number[]) => t.length);
	const sequence = tracks();
	expect(sequence).toHaveLength(4);
	expect(render.mock.lastCall?.[2]?.tablature).toHaveLength(4);
	const digits = () =>
		Array.from(el.querySelectorAll("svg text")).filter((n) =>
			/^\d+$/.test(n.textContent?.trim() ?? ""),
		).length;
	const count = digits();
	expect(count).toBeGreaterThan(20);
	el.tablature = "none";
	expect(digits()).toBeLessThan(count);
	expect(tracks()).toEqual(sequence);
});

it("selects all seven documented tunes by reference after a single request", async () => {
	const source = readFileSync(
		"public/docs/components/abc-music/examples/tune-book.abc",
		"utf8",
	);
	const fetch = vi.fn(async () => new Response(source));
	vi.stubGlobal("fetch", fetch);
	const render = vi.spyOn(abcjs, "renderAbc");
	const el = create();
	el.src = "book.abc";
	el.selectTune(77);
	await vi.waitFor(() => expect(el.tunes.length).toBe(7));
	expect(el.tunes.map((t) => t.id)).toEqual([
		"1",
		"32",
		"49",
		"77",
		"102",
		"232",
		"400",
	]);
	expect(el.querySelector("svg .abcjs-lyric")?.textContent).toContain("Mar");
	const select = el.querySelector<HTMLSelectElement>(
		"[data-tp-abc-book] select",
	);
	if (!select) throw Error("Missing selector");
	expect(select.parentElement?.hidden).toBe(false);
	for (const { id, title } of el.tunes) {
		select.value = id;
		select.dispatchEvent(new Event("change"));
		expect(el.tuneId).toBe(id);
		expect(el.querySelector("svg")?.textContent).toContain(title);
		const tune = render.mock.results.at(-1)?.value[0];
		const tracks = tune
			.setUpAudio({})
			.tracks.filter((track: { cmd: string }[]) =>
				track.some((n) => n.cmd === "note"),
			);
		expect(tracks.length).toBeGreaterThan(0);
		if (id === "102") expect(tracks.length).toBe(3);
		if (id === "232") expect(tracks.length).toBe(4);
	}
	el.tuneId = 999;
	expect(select.value).toBe("1");
	expect(fetch).toHaveBeenCalledOnce();
	el.removeAttribute("src");
	expect(select.parentElement?.hidden).toBe(true);
});

it("retains book directives and selects a tune from an internal script", () => {
	const el = document.createElement("tp-abc-music");
	el.innerHTML =
		'<script type="tp/abc">%%staffwidth 500\nX:1\nT:One\nK:C\nC|\n\nX:7\nT:Two\nK:G\nG|</script>';
	const render = vi.spyOn(abcjs, "renderAbc");
	document.body.append(el);
	el.selectTune(7);
	expect(render.mock.lastCall?.[1]).toContain("%%staffwidth 500");
	expect(el.querySelector("svg")?.textContent).toContain("Two");
});

it("shows only two transport buttons with play lite and restores the book and settings", () => {
	const el = create();
	el.value = abc + "\n\nX:2\nK:G\nG|";
	el.selectTune(2);
	el.setAttribute("lite", "");
	const hidden = (selector: string) =>
		el.querySelector<HTMLElement>(selector)?.hidden;
	expect(el.lite).toBe(true);
	expect(hidden("[data-tp-abc-book]")).toBe(false);
	expect(hidden("[data-tp-abc-player]")).toBe(true);
	el.play = true;
	const svg = el.querySelector("svg");
	const visible = Array.from(
		el.querySelectorAll("[data-tp-abc-player] > :not([hidden])"),
		(e) => [e.localName, e.getAttribute("title")],
	);
	expect(visible).toEqual([
		["tp-icon-button", "Return to start"],
		["tp-icon-button", "Play"],
	]);
	for (const selector of ["[data-tp-abc-settings]", "[data-tp-abc-book]"])
		expect(hidden(selector)).toBe(true);
	el.lite = false;
	for (const selector of [
		"[data-tp-abc-settings]",
		"[data-tp-abc-book]",
		"input[type=range]",
	])
		expect(hidden(selector)).toBe(false);
	expect(el.tuneId).toBe("2");
	expect(el.querySelector("svg")).toBe(svg);
});

it.each([false, true])(
	"synthesizes locally with connectivity %s when samples are unavailable",
	async (online) => {
		connection(online);
		const source = {
			connect: vi.fn(),
			disconnect: vi.fn(),
			start: vi.fn(),
			stop: vi.fn(),
			buffer: null,
			onended: null,
		};
		const context = {
			resume: vi.fn(),
			currentTime: 0,
			createBufferSource: () => source,
		};
		vi.spyOn(abcjs.synth, "registerAudioContext").mockReturnValue(true);
		vi.spyOn(abcjs.synth, "activeAudioContext").mockReturnValue(
			context as unknown as AudioContext,
		);
		const web = vi.spyOn(abcjs.synth, "CreateSynth").mockImplementation(
			class {
				init = async () => ({ error: ["sample"] });
				prime = vi.fn();
			} as unknown as typeof abcjs.synth.CreateSynth,
		);
		const xhr = vi.spyOn(XMLHttpRequest.prototype, "open");
		const starts = vi.fn();
		class Offline {
			createPeriodicWave = vi.fn(() => ({}));
			createOscillator() {
				return {
					frequency: {},
					setPeriodicWave: vi.fn(),
					connect: (n: GainNode) => n,
					start: starts,
					stop: vi.fn(),
				};
			}
			createGain() {
				return {
					gain: { setValueAtTime: vi.fn(), linearRampToValueAtTime: vi.fn() },
					connect: vi.fn(),
				};
			}
			async startRendering() {
				return { duration: 4 };
			}
		}
		vi.stubGlobal("OfflineAudioContext", Offline);
		const el = create();
		el.value = "X:1\nM:4/4\nL:1/4\nQ:1/4=60\nK:C\n[CEG]4|";
		el.play = true;
		await el.start();
		expect(
			starts.mock.calls.filter(([time]) => time === 0).length,
		).toBeGreaterThanOrEqual(3);
		expect(source.start).toHaveBeenCalledWith(0, 0);
		el.pause();
		el.seek(1);
		await el.start();
		expect(source.start).toHaveBeenLastCalledWith(0, 1);
		el.stop();
		expect(source.stop).toHaveBeenCalledTimes(2);
		expect(xhr).not.toHaveBeenCalled();
		expect(web).toHaveBeenCalledTimes(online ? 1 : 0);
	},
);

it("exports the selected score as SVG, WAV and MIDI without starting playback", async () => {
	const el = create();
	el.value = "X:1\nT:First\nK:C\nC|\n\nX:2\nT:Second\nK:C\nD|";
	el.selectTune(2);
	el.instrument = 73;
	connection(false);
	const files: Blob[] = [];
	const write = async (blob: Blob) => {
		files.push(blob);
	};
	vi.stubGlobal(
		"showSaveFilePicker",
		vi.fn(async ({ suggestedName }) => ({
			name: suggestedName,
			createWritable: async () => ({ write, close: async () => {} }),
		})),
	);
	const { LocalSynth } = await import("./local-synth.js");
	const render = vi.spyOn(LocalSynth, "renderBuffer").mockResolvedValue({
		numberOfChannels: 1,
		length: 3,
		sampleRate: 22050,
		duration: 3 / 22050,
		copyFromChannel: vi.fn(),
		copyToChannel: vi.fn(),
		getChannelData: () => Float32Array.of(0, 0.5, -0.5),
	} as AudioBuffer);
	await el.saveImage();
	await el.querySelector("tp-save-audio")!.save("wav");
	await el.saveMidi();
	expect(files.map((f) => f.type)).toEqual([
		"image/svg+xml",
		"audio/wav",
		"audio/midi",
	]);
	const bytes = async (file: Blob) => {
		const reader = new FileReader();
		const result = new Promise<ArrayBuffer>((resolve) => {
			reader.onload = () => resolve(reader.result as ArrayBuffer);
		});
		reader.readAsArrayBuffer(file);
		return new Uint8Array(await result);
	};
	expect(new TextDecoder().decode(await bytes(files[0]!))).toContain("Second");
	const wav = await bytes(files[1]!);
	expect(new TextDecoder().decode(wav.subarray(8, 12))).toBe("WAVE");
	expect(wav.length).toBe(50);
	expect(render.mock.calls[0]?.[1]?.program).toBe(73);
	const midi = await bytes(files[2]!);
	expect(new TextDecoder().decode(midi.subarray(0, 4))).toBe("MThd");
	expect(midi).toContain(73);
});
