import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import "./metronome.js";

const clicks: { time: number; frequency: number }[] = [];
const peaks: number[] = [];
const timbres: string[] = [];
const close = vi.fn();

class TestAudio {
	state = "running";
	get currentTime() {
		return Date.now() / 1000;
	}
	close = close;
	createGain() {
		return {
			connect: vi.fn(),
			gain: {
				setValueAtTime: vi.fn(),
				linearRampToValueAtTime: (gain: number) => peaks.push(gain),
				exponentialRampToValueAtTime: vi.fn(),
			},
		};
	}
	createOscillator() {
		const frequency = { value: 0 };
		return {
			frequency,
			type: "sine",
			connect: vi.fn(),
			start(time: number) {
				timbres.push(this.type);
				clicks.push({ time, frequency: frequency.value });
			},
			stop: vi.fn(),
		};
	}
}

describe("tp-metronome", () => {
	let element: HTMLElementTagNameMap["tp-metronome"];
	beforeEach(() => {
		vi.useFakeTimers();
		vi.setSystemTime(0);
		vi.stubGlobal("AudioContext", TestAudio);
		clicks.length = 0;
		peaks.length = 0;
		timbres.length = 0;
		close.mockClear();
		element = document.createElement("tp-metronome");
		document.body.append(element);
	});
	afterEach(() => {
		element.remove();
		vi.unstubAllGlobals();
		vi.useRealTimers();
	});

	it("shows the component icon and valid defaults without autoplay", () => {
		element.tempo = -1;
		element.signature = "3/7";
		expect(element.tempo).toBe(120);
		expect(element.signature).toBe("4/4");
		expect(
			element.querySelector('tp-icon[name="metronome"][library="components"]'),
		).toBeTruthy();
		expect(element.playing).toBe(false);
		expect(clicks).toHaveLength(0);
	});

	it("shows the song as text beside the icon and updates it without stopping", () => {
		const title = element.querySelector(
			'tp-icon[name="metronome"] + [data-tp-metronome-song]',
		);
		expect(title?.textContent).toBe("");
		element.value = "song: Été : <b>Reprise</b> # note\nwords:\nHello";
		expect(title?.textContent).toBe("Été : <b>Reprise</b>");
		expect(title?.children.length).toBe(0);
		element.play();
		element.song = "Encore";
		expect(title?.textContent).toBe("Encore");
		element.removeAttribute("song");
		expect(title?.textContent).toBe("Été : <b>Reprise</b>");
		expect(element.playing).toBe(true);
		element.value = "words:\nHello";
		expect(title?.textContent).toBe("");
	});

	it("opens the settings drawer, filters fields and preserves playback", () => {
		const panel = element.querySelector<HTMLElement>(
			"[data-tp-metronome-settings]",
		);
		const button = element.querySelector<HTMLButtonElement>(
			'tp-icon-button[name="settings"] button',
		);
		if (!panel || !button) throw Error("Missing settings");
		expect(
			element.querySelector(
				'[data-tp-metronome-toolbar] > [data-tp-metronome-heading]:first-child + tp-icon-button[name="settings"] + tp-icon-button[name="play"]:last-child',
			),
		).toBeTruthy();
		expect(element.loop).toBe(false);
		const drawer = panel.closest("tp-drawer");
		if (!drawer) throw Error("Missing settings drawer");
		expect(drawer.hasAttribute("open")).toBe(false);
		expect(button.getAttribute("aria-expanded")).toBe("false");
		element.play();
		button.click();
		expect(button.getAttribute("aria-expanded")).toBe("true");
		expect(drawer.hasAttribute("open")).toBe(true);
		const visible = () =>
			Array.from(panel.children).filter(
				(control) => !control.hasAttribute("hidden"),
			);
		expect(visible()).toHaveLength(13);
		const tick = panel.querySelector<HTMLInputElement>("input[type=checkbox]");
		tick?.click();
		expect(element.querySelector("strong")?.hidden).toBe(false);
		element.toggleSettings();
		expect(button.getAttribute("aria-expanded")).toBe("false");
		element.showSettings("signature,fullscreen");
		expect(visible().map((control) => control.localName)).toEqual([
			"tp-radio-list",
			"tp-fullscreen",
		]);
		element.signature = "13/8 (3+3+3+4)";
		expect(visible()).toHaveLength(2);
		drawer
			.querySelector<HTMLButtonElement>("[data-tp-drawer-close] button")
			?.click();
		expect(drawer.hasAttribute("open")).toBe(false);
		button.click();
		expect(visible()).toHaveLength(13);
		element.showSettings("");
		expect(drawer.hasAttribute("open")).toBe(false);
		expect(element.playing).toBe(true);
	});

	it.each(["3/4", "4/4", "6/8", "10/8"])(
		"accents only the first click in each measure of %s",
		(signature) => {
			element.signature = signature;
			const beats = Number.parseInt(signature, 10);
			element.play();
			element.play();
			const interval = 2 / Number(signature.split("/")[1]);
			vi.advanceTimersByTime(2000 * interval * beats);
			expect(clicks).toHaveLength(beats * 2 + 1);
			for (const [index, click] of clicks.entries()) {
				expect(click.time).toBeCloseTo(index * interval);
				expect(click.frequency).toBe(index % beats === 0 ? 1500 : 900);
				expect(timbres[index]).toBe("sine");
				expect(peaks[index]).toBe(index % beats === 0 ? 0.35 : 0.22);
			}
			expect(element.querySelector("strong")?.textContent).toBe("0");
		},
	);

	it("marks beats 1 and 4 in each 5/4 (3+2) measure and halves the other gains", async () => {
		element.value = "signature: 5/4 (3+2)";
		expect(element.start).toBe(10);
		expect(element.increment).toBe(5);
		expect(element.accentuation).toBe(0.5);
		await Promise.resolve();
		const menu = element.querySelector("tp-radio-list[label=Signature]");
		if (!menu) throw Error("Missing signature menu");
		expect(
			menu.querySelector("[data-tp-choice-select]")?.textContent,
		).toContain("5/4");
		expect(menu.textContent).not.toContain("(3+2)");
		const labels = Array.from(menu.querySelectorAll("li"), (item) =>
			item.textContent?.trim(),
		);
		expect(labels.filter((label) => label === "5/4")).toHaveLength(1);
		expect(element.signature).toBe("5/4 (3+2)");
		element.play();
		vi.advanceTimersByTime(4500);
		const bar = [0.52, 0.11, 0.11, 0.31, 0.11];
		expect(peaks).toEqual([...bar, ...bar]);
		expect(clicks.slice(0, 5).map((click) => click.frequency)).toEqual([
			1500, 900, 900, 1200, 900,
		]);
		element.showSettings("groups");
		const groups = element.querySelector("tp-textfield");
		const input = groups?.querySelector("input");
		if (!groups || !input) throw Error("Missing groups field");
		expect(groups.hidden).toBe(false);
		expect(groups.value).toBe("3+2");
		vi.advanceTimersByTime(600);
		input.value = "2+3";
		input.dispatchEvent(new Event("input", { bubbles: true }));
		expect(element.signature).toBe("5/4 (2+3)");
		vi.advanceTimersByTime(1400);
		expect(clicks.slice(10).map((click) => click.frequency)).toEqual([
			1500, 900, 1200, 900,
		]);
		expect(close).not.toHaveBeenCalled();
	});

	it("keeps the measure distinct from group starts even with weak beats at full gain", () => {
		element.signature = "5/4 (3+2)";
		element.accentuation = 1;
		element.play();
		vi.advanceTimersByTime(2500);
		expect(timbres).toEqual([
			"triangle",
			"sine",
			"sine",
			"sine",
			"sine",
			"triangle",
		]);
		expect(peaks).toEqual([0.52, 0.22, 0.22, 0.31, 0.22, 0.52]);
	});
	it("keeps the counter and prompts on silent beats across a bar line", () => {
		element.value =
			"signature: 5/4 (3+2)\naccentuation: 0\nstart: 2\ngap: 0\nwords:\nFirst\nNext";
		element.play();
		vi.advanceTimersByTime(500);
		expect(element.querySelector("strong")?.textContent).toBe("1");
		expect(
			element.querySelector("[data-tp-metronome-prompt]")?.textContent,
		).toBe("First");
		vi.advanceTimersByTime(2500);
		expect(
			element.querySelector("[data-tp-metronome-prompt]")?.textContent,
		).toBe("Next");
		expect(clicks.map((click) => click.time)).toEqual([0, 1.5, 2.5]);
		expect(timbres).toEqual(["triangle", "sine", "triangle"]);
	});

	it("uses the current attribute over the sheet without restarting the group", () => {
		element.value = "signature: 10/8 ( 3 + 3 + 2 + 2 )\naccentuation: 0.25";
		element.accentuation = 1;
		element.play();
		vi.advanceTimersByTime(250);
		element.removeAttribute("accentuation");
		vi.advanceTimersByTime(2000);
		expect(peaks).toEqual([
			0.52, 0.22, 0.055, 0.31, 0.055, 0.055, 0.31, 0.055, 0.31, 0.055,
		]);
	});

	it("restores normal clicks when switching to an ungrouped signature", () => {
		element.signature = "5/4 (2+3)";
		element.accentuation = 0;
		element.play();
		vi.advanceTimersByTime(1000);
		element.setSignature("5/4");
		vi.advanceTimersByTime(2500);
		expect(clicks.map((click) => click.time)).toEqual([
			0, 1, 1.5, 2, 2.5, 3, 3.5,
		]);
		expect(peaks).toEqual([0.52, 0.31, 0.35, 0.22, 0.22, 0.22, 0.22]);
	});

	it.each([
		"signature: 5/4 (3+3)",
		"signature: 5/4 (3+0+2)",
		"signature: 5/4 (3+)",
		"signature: 5/4 (2.5+2.5)",
		"accentuation: -1",
		"accentuation: 1.1",
		"accentuation: ",
	])(
		"reports %s on its source line and clears the error after correction",
		(setting) => {
			element.value = `tempo: 90\n${setting}`;
			const status = element.querySelector('[role="status"]');
			expect(status?.textContent).toContain("line 2");
			element.value = "signature: 5/4 (3+2)\naccentuation: 0";
			expect(status?.textContent).toBe("");
		},
	);
	it("shows invalid attribute values in the danger color", () => {
		element.signature = "5/4 (2+2)";
		const status = element.querySelector('[role="status"]');
		if (!status) throw new Error("Missing status");
		expect(status.textContent).toContain("signature");
		expect(getComputedStyle(status).color).toContain(
			"--tp-danger-text-colorful",
		);
		element.signature = "5/4 (2+3)";
		element.accentuation = 2;
		expect(status.textContent).toContain("accentuation");
		element.accentuation = 0;
		expect(status.textContent).toBe("");
	});

	it("uses the same start and stop actions for the button and API", () => {
		const button = element.querySelector<HTMLElement>(
			'[data-tp-generated] > tp-icon-button[label="Start metronome"]',
		);
		button?.click();
		expect(element.playing).toBe(true);
		expect(button?.getAttribute("name")).toBe("stop");
		vi.advanceTimersByTime(520);
		button?.click();
		expect(element.playing).toBe(false);
		vi.advanceTimersByTime(1000);
		expect(clicks).toHaveLength(2);
		element.toggle();
		expect(clicks[2]?.frequency).toBe(clicks[0]?.frequency);
		element.remove();
		vi.advanceTimersByTime(1000);
		expect(clicks).toHaveLength(3);
		expect(close).toHaveBeenCalledTimes(2);
	});

	it("changes weak beats live with the accentuation slider", async () => {
		element.value = "signature: 5/4 (3+2)\naccentuation: 0.4";
		await Promise.resolve();
		const slider = element.querySelector<HTMLInputElement>(
			"tp-numberfield[range] input[type=range]",
		);
		if (!slider) throw new Error("Missing range");
		expect([slider.min, slider.max, slider.step, slider.value]).toEqual([
			"0",
			"1",
			"0.1",
			"0.4",
		]);
		element.play();
		slider.value = "0";
		slider.dispatchEvent(new Event("input", { bubbles: true }));
		expect(element.accentuation).toBe(0);
		vi.advanceTimersByTime(500);
		expect(peaks).toEqual([0.52]);
		slider.value = "0.7";
		slider.dispatchEvent(new Event("change", { bubbles: true }));
		expect(element.accentuation).toBe(0.7);
		vi.advanceTimersByTime(1000);
		expect(peaks).toEqual([0.52, 0.22 * 0.7, 0.31]);
		element.accentuation = 1;
		expect(slider.value).toBe("1");
		expect(close).not.toHaveBeenCalled();
	});

	it("switches from gray on the audible eighth-note tick in 6/8 with output latency", () => {
		vi.stubGlobal(
			"AudioContext",
			class extends TestAudio {
				outputLatency = 0.04;
				getOutputTimestamp() {
					return {
						contextTime: Math.max(0, (Date.now() - 40) / 1000),
						performanceTime: performance.now(),
					};
				}
			},
		);
		element.value =
			"tempo: 60\ntempo-unit: 3/8\nsignature: 6/8 (3+3)\nstart: 2\nincrement: 3\nwords:\nSecond group: 1";
		expect(element.tempoUnit).toBe("3/8");
		element.play();
		expect(element.anticipation).toBe(2);
		element.showSettings("anticipation,tick");
		const menu = element.querySelector<HTMLElementTagNameMap["tp-radio-list"]>(
			"tp-radio-list[label=Anticipation]",
		);
		if (!menu) throw Error("Missing anticipation menu");
		expect(menu.hidden).toBe(false);
		expect(menu.value).toBe("2");
		menu.selectChoice(1);
		expect(element.anticipation).toBe(1);
		menu.selectChoice(2);
		expect(element.anticipation).toBe(2);
		vi.advanceTimersByTime(373);
		const prompt = () =>
			element.querySelector("[data-tp-metronome-prompt]")?.textContent;
		expect(prompt()).toBe("");
		vi.advanceTimersByTime(1);
		const display = element.querySelector("[data-tp-metronome-prompt]");
		expect(prompt()).toBe("Second group");
		expect(display?.hasAttribute("data-preview")).toBe(true);
		vi.advanceTimersByTime(626);
		// The click has been rendered at 1 s, but has not reached the output yet.
		expect(display?.hasAttribute("data-preview")).toBe(true);
		vi.advanceTimersByTime(39);
		const tick = element.querySelector("[data-tp-metronome-output] strong");
		expect(tick?.textContent).toBe("2");
		expect(display?.hasAttribute("data-preview")).toBe(true);
		vi.advanceTimersByTime(1);
		expect(tick?.textContent).toBe("3");
		expect(clicks[3]?.time).toBeCloseTo(1);
		expect(display?.hasAttribute("data-preview")).toBe(false);
		expect(prompt()).toBe("Second group");
		vi.advanceTimersByTime(1000);
		expect(clicks).toHaveLength(6);
		for (const [i, click] of clicks.entries())
			expect(click.time).toBeCloseTo(i / 3);
		expect(element.playing).toBe(false);
	});

	it("changes the BPM unit and the signature denominator during playback", async () => {
		element.signature = "6/8";
		expect(element.tempoUnit).toBe("1/4");
		await Promise.resolve();
		const unit = element.querySelector<HTMLElementTagNameMap["tp-radio-list"]>(
			"tp-radio-list[label=Unit]",
		);
		element.play();
		vi.advanceTimersByTime(250);
		unit?.selectChoice(3);
		expect(element.tempoUnit).toBe("1/8");
		vi.advanceTimersByTime(500);
		element.signature = "3/4";
		vi.advanceTimersByTime(1000);
		expect(clicks.map((click) => click.time)).toEqual([0, 0.25, 0.75, 1.75]);
		expect(close).not.toHaveBeenCalled();
	});

	it.each([
		["q", "1/4", "Quarter"],
		["n", "1/4", "Quarter"],
		["dq", "3/8", "Dotted quarter"],
		["np", "3/8", "Dotted quarter"],
		["e", "1/8", "Eighth"],
		["c", "1/8", "Eighth"],
	])(
		"reads tempo suffix %s and selects the corresponding note",
		async (suffix, unit, label) => {
			element.value = `tempo: 120 ${suffix} # BPM\nsignature: 6/8`;
			await Promise.resolve();
			expect(element.querySelector("[role=status]")?.textContent).toBe("");
			expect(element.tempo).toBe(120);
			expect(element.tempoUnit).toBe(unit);
			const menu = element.querySelector("tp-radio-list[label=Unit]");
			expect(menu?.getAttribute("data-tp-tempo-unit")).toBe(unit);
			expect(menu?.querySelector("[data-tp-choice-summary]")?.textContent).toBe(
				label,
			);
			expect(
				menu
					?.querySelector("li[checked] [data-tp-tempo-unit]")
					?.getAttribute("data-tp-tempo-unit"),
			).toBe(unit);
		},
	);
	it("renders the three MDI notes in the menu and the selected note in its summary", async () => {
		await Promise.resolve();
		const menu = element.querySelector<HTMLElementTagNameMap["tp-radio-list"]>(
			"tp-radio-list[label=Unit]",
		);
		if (!menu) throw Error("Missing unit menu");
		const icons = [
			"music-note-quarter",
			"music-note-quarter-dotted",
			"music-note-eighth",
		];
		expect(
			Array.from(menu.querySelectorAll("li tp-icon"), (node) =>
				node.getAttribute("name"),
			),
		).toEqual(icons);
		expect(menu.querySelectorAll("li tp-icon svg path")).toHaveLength(3);
		for (const [index, name] of icons.entries()) {
			menu.selectChoice(index + 1);
			await Promise.resolve();
			expect(
				menu.querySelector(
					`[data-tp-choice-summary] tp-icon[name="${name}"] svg path`,
				),
			).toBeTruthy();
		}
	});
	it("rejects unknown tempo suffixes and restores the default unit for a plain tempo", () => {
		element.value = "tempo: 120 xyz";
		expect(element.querySelector("[role=status]")?.textContent).toContain(
			"line 1",
		);
		element.value = "tempo: 92.5 NP";
		expect(element.tempoUnit).toBe("3/8");
		expect(element.tempo).toBe(92.5);
		element.value = "tempo: 92";
		expect(element.tempoUnit).toBe("1/4");
	});
	it("overrides a sheet unit and reports invalid units", () => {
		element.value = "tempo-unit: 3/8";
		element.tempoUnit = "1/8";
		expect(element.tempoUnit).toBe("1/8");
		element.removeAttribute("tempo-unit");
		expect(element.tempoUnit).toBe("3/8");
		element.value = "tempo-unit: 0/4";
		expect(element.querySelector("[role=status]")?.textContent).toContain(
			"tempo-unit",
		);
	});

	it("applies tempo and meter changes while playing", () => {
		element.tempo = 60;
		element.play();
		vi.advanceTimersByTime(200);
		element.tempo = 120;
		vi.advanceTimersByTime(310);
		element.setAttribute("signature", "2/4");
		vi.advanceTimersByTime(1500);
		expect(clicks.map((click) => click.time)).toEqual([0, 0.5, 1, 1.5, 2]);
		expect(clicks.map((click) => click.frequency)).toEqual([
			1500, 900, 1500, 900, 1500,
		]);
	});

	it("changes the audible tempo and meter from both controls during playback", async () => {
		await Promise.resolve();
		const field = element.querySelector("tp-numberfield");
		const menu = element.querySelector<HTMLElementTagNameMap["tp-radio-list"]>(
			"tp-radio-list[label=Signature]",
		);
		const input = field?.querySelector("input");
		if (!input || !menu) throw new Error("Missing controls");
		expect(menu.select).toBe(true);
		expect(getComputedStyle(menu).marginBottom).toBe("0px");
		expect(getComputedStyle(menu.parentElement as HTMLElement).alignItems).toBe(
			"center",
		);
		element.play();
		vi.advanceTimersByTime(110);
		input.value = "240";
		input.dispatchEvent(new Event("input", { bubbles: true }));
		expect(element.getAttribute("tempo")).toBe("240");
		vi.advanceTimersByTime(160);
		const option = Array.from(menu.querySelectorAll("li")).find(
			(item) => item.textContent?.trim() === "3/4",
		);
		option?.querySelector("input")?.click();
		expect(element.getAttribute("signature")).toBe("3/4");
		vi.advanceTimersByTime(1000);
		expect(clicks.map((click) => click.time)).toEqual([
			0, 0.25, 0.5, 0.75, 1, 1.25,
		]);
		expect(clicks.map((click) => click.frequency)).toEqual([
			1500, 900, 1500, 900, 900, 1500,
		]);
		expect(close).not.toHaveBeenCalled();
	});
	it("synchronizes custom signatures and restores an invalid tempo edit", async () => {
		element.setTempo(90);
		element.setSignature("11/16 (3+3+3+2)");
		await Promise.resolve();
		const input = element.querySelector("tp-numberfield input");
		if (!(input instanceof HTMLInputElement)) throw new Error("Missing input");
		expect(input.value).toBe("90");
		expect(
			element.querySelector(
				"tp-radio-list[label='Signature'] [data-tp-choice-select]",
			)?.textContent,
		).toContain("11/16");
		expect(
			element.querySelector("tp-radio-list[label=Signature]")?.textContent,
		).not.toContain("(3+3+3+2)");
		expect(element.signature).toBe("11/16 (3+3+3+2)");
		input.value = "0";
		input.dispatchEvent(new Event("change", { bubbles: true }));
		expect(input.value).toBe("90");
		element.signature = "6/8";
		expect(
			element.querySelector(
				"tp-radio-list[label='Signature'] [data-tp-choice-select]",
			)?.textContent,
		).toContain("6/8");
	});

	it("ignores a pending audio resume after stop", async () => {
		vi.stubGlobal(
			"AudioContext",
			class extends TestAudio {
				override state = "suspended";
				resume() {
					return Promise.resolve();
				}
			},
		);
		element.play();
		element.stop();
		await Promise.resolve();
		expect(clicks).toHaveLength(0);
	});

	it("reports unavailable audio without leaving playback active", () => {
		vi.stubGlobal("AudioContext", undefined);
		element.play();
		expect(element.playing).toBe(false);
		expect(element.textContent).toContain("Audio unavailable");
	});
	it("previews repeated phrases and marks the exact singing beats", () => {
		element.value = `tempo : 120
signature : 5/4
anticipation: 1
words : # cues
  tourment:0 # on start
  ennui : 10
  tourment # default
  ennui
  loin d'ici
  loin d'ici`;
		expect(element.signature).toBe("5/4");
		expect(element.start).toBe(10);
		expect(element.increment).toBe(5);
		const display = element.querySelector<HTMLElement>(
			"[data-tp-metronome-prompt]",
		);
		if (!display) throw new Error("Missing prompt");
		const animate = vi.fn(
			(_frames: Keyframe[], _options: KeyframeAnimationOptions) => ({
				cancel: vi.fn(),
			}),
		);
		Object.defineProperty(display, "animate", { value: animate });
		expect(element.fade).toBe(500);
		expect(element.gap).toBe(1);
		element.play();
		const prompt = () => display.textContent;
		vi.advanceTimersByTime(4499);
		expect(prompt()).toBe("");
		for (const [tick, text, index, end] of [
			[10, "tourment", 1, 18],
			[20, "ennui", 2, 22],
			[25, "tourment", 3, 26],
			[30, "ennui", 4, 33],
			[35, "loin d'ici", 5, 38],
			[40, "loin d'ici", 6, 45],
		] as const) {
			vi.advanceTimersByTime((tick - 1) * 500 - Date.now() - 1);
			expect(prompt()).toBe("");
			vi.advanceTimersByTime(1);
			expect(prompt()).toBe(text);
			expect(display.hasAttribute("data-preview")).toBe(true);
			expect(animate).toHaveBeenCalledTimes(index - 1);
			vi.advanceTimersByTime(499);
			expect(display.hasAttribute("data-preview")).toBe(true);
			vi.advanceTimersByTime(1);
			expect(prompt()).toBe(text);
			expect(element.querySelector("strong")?.textContent).toBe(String(tick));
			expect(clicks[tick]).toEqual({ time: tick / 2, frequency: 1500 });
			expect(display.hasAttribute("data-preview")).toBe(false);
			expect(
				element.querySelector("[data-tp-metronome-position]")?.textContent,
			).toBe(`${index}/6`);
			const exit = animate.mock.calls.at(-1);
			expect(exit?.[0]).toEqual([{ opacity: 1 }, { opacity: 0 }]);
			const visible = (end - tick) * 500;
			const duration = Math.min(element.fade, visible / 2);
			expect(exit?.[1]).toMatchObject({ duration, delay: visible - duration });
			vi.advanceTimersByTime(visible - 1);
			expect(prompt()).toBe(text);
			expect(element.playing).toBe(true);
			vi.advanceTimersByTime(1);
			expect(prompt()).toBe("");
			if (index === 1) {
				element.fade = 850;
				element.gap = 2;
			}
			if (index === 2) element.gap = 99;
			if (index === 3) element.removeAttribute("gap");
			if (index === 2) element.fade = 4000;
		}
		expect(clicks).toHaveLength(45);
		expect(element.playing).toBe(false);
		expect(close).toHaveBeenCalledOnce();
		expect(
			element.querySelector('tp-icon-button[label="Start metronome"]'),
		).toBeTruthy();
		vi.advanceTimersByTime(1000);
		expect(clicks).toHaveLength(45);
		element.play();
		vi.advanceTimersByTime(4500);
		expect(prompt()).toBe("tourment");
	});
	it("reads a script, honors attribute overrides and resets on stop", () => {
		element.remove();
		element = document.createElement("tp-metronome");
		element.innerHTML =
			'<script type="tp/metronome">tempo: 60\nsignature: 3/4\nstart: 3\nincrement: 2\nanticipation: 1\nfade: 720 # ms\ngap: 2 # beats\nwords:\n  One\n  Two\n  Three: 4</script>';
		document.body.append(element);
		expect(element.tempo).toBe(60);
		expect(element.start).toBe(3);
		expect(element.increment).toBe(2);
		expect(element.fade).toBe(720);
		element.setAttribute("fade", "0");
		expect(element.fade).toBe(0);
		element.removeAttribute("fade");
		expect(element.fade).toBe(720);
		const prompt = () =>
			element.querySelector("[data-tp-metronome-prompt]")?.textContent;
		const display = element.querySelector("[data-tp-metronome-prompt]");
		if (!display) throw new Error("Missing prompt");
		const animate = vi.fn();
		Object.defineProperty(display, "animate", { value: animate });
		vi.stubGlobal(
			"matchMedia",
			vi.fn(() => ({ matches: true })),
		);
		expect(element.gap).toBe(2);
		element.setAttribute("gap", "1");
		expect(element.gap).toBe(1);
		element.anticipation = 2;
		expect(element.anticipation).toBe(2);
		element.removeAttribute("anticipation");
		expect(element.anticipation).toBe(1);
		element.showSettings("start,increment,fade,gap");
		const fields = Array.from(
			element.querySelectorAll("tp-numberfield"),
		).filter((field) => !field.hidden);
		expect(fields.map((field) => field.value)).toEqual(["3", "2", "720", "1"]);
		element.start = 0;
		element.increment = 3;
		expect(fields.map((field) => field.value)).toEqual(["0", "3", "720", "1"]);
		element.play();
		vi.advanceTimersByTime(1);
		expect(prompt()).toContain("One");
		element.tempo = 120;
		vi.advanceTimersByTime(500);
		expect(prompt()).toBe("");
		vi.advanceTimersByTime(500);
		expect(display.hasAttribute("data-preview")).toBe(true);
		vi.advanceTimersByTime(500);
		expect(prompt()).toContain("Two");
		element.removeAttribute("gap");
		expect(element.gap).toBe(2);
		vi.advanceTimersByTime(1000);
		expect(prompt()).toBe("");
		vi.advanceTimersByTime(1000);
		expect(prompt()).toContain("Three");
		expect(animate).not.toHaveBeenCalled();
		element.stop();
		expect(prompt()).not.toContain("Three");
		element.play();
		vi.advanceTimersByTime(1);
		expect(prompt()).toContain("One");
	});
	it("prioritizes src over value and restores inline cues when both are removed", async () => {
		element.remove();
		element = document.createElement("tp-metronome");
		element.innerHTML =
			'<script type="tp/metronome">tempo: 90\nwords:\n  Inline</script>';
		vi.stubGlobal(
			"fetch",
			vi.fn(async () => new Response("tempo: 150\nstart: 0\nwords:\n  File")),
		);
		element.value = "tempo: 100\nwords:\n  Value";
		element.src = "/cues.txt";
		document.body.append(element);
		await vi.waitFor(() => expect(element.tempo).toBe(150));
		element.play();
		vi.advanceTimersByTime(1);
		expect(element.textContent).toContain("File");
		element.removeAttribute("src");
		expect(element.tempo).toBe(100);
		element.removeAttribute("value");
		expect(element.tempo).toBe(90);
	});
	it("accepts a late script and treats prompts as plain text", async () => {
		const script = document.createElement("script");
		script.type = "tp/metronome";
		script.textContent = "start: 0\nwords:\n  <b>Hello</b>";
		element.append(script);
		await Promise.resolve();
		element.play();
		vi.advanceTimersByTime(1);
		expect(
			element.querySelector("[data-tp-metronome-prompt]")?.textContent,
		).toBe("<b>Hello</b>");
	});
	it("repeats complete phrases and the count-in without an extra beat or audio restart", async () => {
		element.value = `signature: 3/4
start: 1
loop: true # repeat
gap: 0
words:
  quel ... tourment: 0
  il est parti...loin d'ici: 2`;
		const prompt = () =>
			element.querySelector("[data-tp-metronome-prompt]")?.textContent;
		expect(element.loop).toBe(true);
		element.showSettings("loop,fullscreen");
		const loop = element.querySelector(
			'[data-tp-metronome-settings] > tp-icon-button[name="loop"]',
		);
		const control = loop?.querySelector("button");
		if (!control) throw new Error("Missing Loop button in Settings");
		const fullscreen = loop?.nextElementSibling;
		expect(fullscreen?.localName).toBe("tp-fullscreen");
		const requestFullscreen = vi.fn(async () => undefined);
		Object.defineProperty(element, "requestFullscreen", {
			configurable: true,
			value: requestFullscreen,
		});
		expect(control.getAttribute("aria-pressed")).toBe("true");
		control.click();
		expect(element.loop).toBe(false);
		expect(loop?.getAttribute("aria-pressed")).toBe("false");
		element.play();
		vi.advanceTimersByTime(500);
		expect(prompt()).toBe("quel ... tourment");
		fullscreen?.querySelector("button")?.click();
		expect(requestFullscreen).toHaveBeenCalledOnce();
		await element.toggleFullscreen();
		expect(requestFullscreen).toHaveBeenCalledTimes(2);
		expect(element.playing).toBe(true);
		expect(prompt()).toBe("quel ... tourment");
		control.click();
		expect(element.loop).toBe(true);
		expect(control.getAttribute("aria-pressed")).toBe("true");
		expect(element.playing).toBe(true);
		expect(prompt()).toBe("quel ... tourment");
		vi.advanceTimersByTime(1000);
		expect(prompt()).toBe("il est parti...loin d'ici");
		vi.advanceTimersByTime(1500);
		expect(prompt()).toBe("quel ... tourment");
		expect(
			element.querySelector("[data-tp-metronome-prompt][data-preview]"),
		).toBeTruthy();
		expect(clicks.map((click) => click.time)).toEqual([
			0, 0.5, 1, 1.5, 2, 2.5, 3,
		]);
		expect(clicks[6]?.frequency).toBe(1500);
		expect(element.querySelector("strong")?.textContent).toBe("0");
		expect(close).not.toHaveBeenCalled();
		vi.advanceTimersByTime(500);
		expect(prompt()).toBe("quel ... tourment");
		expect(
			element.querySelector("[data-tp-metronome-position]")?.textContent,
		).toBe("1/2");
		control.click();
		expect(element.loop).toBe(false);
		expect(control.getAttribute("aria-pressed")).toBe("false");
		expect(close).not.toHaveBeenCalled();
		vi.advanceTimersByTime(2500);
		expect(element.playing).toBe(false);
		expect(clicks).toHaveLength(12);
	});
	it("honors the boolean loop attribute at an exact bar boundary", () => {
		expect(element.loop).toBe(false);
		const button = element.querySelector('tp-icon-button[name="loop"] button');
		expect(button?.getAttribute("aria-pressed")).toBe("false");
		element.toggleLoop();
		expect(button?.getAttribute("aria-pressed")).toBe("true");
		element.toggleLoop();
		expect(button?.getAttribute("aria-pressed")).toBe("false");
		element.setAttribute("loop", "");
		expect(button?.getAttribute("aria-pressed")).toBe("true");
		element.value =
			"start: 0\nloop: false\nwords:\n  Part 1:  two words ... here: 0";
		element.play();
		vi.advanceTimersByTime(1999);
		const prompt = element.querySelector("[data-tp-metronome-prompt]");
		expect(prompt?.textContent).toBe("Part 1:  two words ... here");
		vi.advanceTimersByTime(1);
		expect(prompt?.textContent).toBe("Part 1:  two words ... here");
		expect(clicks[4]).toEqual({ frequency: 1500, time: 2 });
		element.removeAttribute("loop");
		expect(button?.getAttribute("aria-pressed")).toBe("false");
		vi.advanceTimersByTime(2000);
		expect(element.playing).toBe(false);
		expect(clicks).toHaveLength(8);
	});
	it.each([5, 3])(
		"keeps clicking through explicit and default blank prompts (increment %i)",
		(increment) => {
			element.value = `tempo: 120
start: 0
gap: 0
increment: ${increment}
words:
  Before: 0
  : 5
  : # default duration

  After`;
			const display = element.querySelector("[data-tp-metronome-prompt]");
			element.play();
			vi.advanceTimersByTime((increment - 1) * 500 + 1);
			expect(display?.textContent).toBe("Before");
			for (let beat = 0; beat < 5 + increment; beat++) {
				vi.advanceTimersByTime(500);
				const preview = beat >= 3 + increment;
				expect(display?.textContent).toBe(preview ? "After" : "");
				expect(display?.hasAttribute("data-preview")).toBe(preview);
				expect(clicks.at(-1)?.time).toBe((beat + increment) / 2);
			}
			vi.advanceTimersByTime(500);
			expect(display?.textContent).toBe("After");
		},
	);

	it("rejects zero increments and recovers when the source changes", () => {
		element.value = "words:\n  Hello: 0\n  World: 0";
		expect(element.querySelector("[role=status]")?.textContent).toContain(
			"increment",
		);
		element.value = "fade: -1\nwords:\n  Hello";
		expect(element.querySelector("[role=status]")?.textContent).toContain(
			"fade",
		);
		element.value = "anticipation: 3\nwords:\n  Hello";
		expect(element.querySelector("[role=status]")?.textContent).toContain(
			"anticipation",
		);
		element.value = "gap: -1\nwords:\n  Hello";
		expect(element.querySelector("[role=status]")?.textContent).toContain(
			"gap",
		);
		element.value =
			"start: 0\nanticipation: 1\nfade: 0\ngap: 0\nwords:\n  Hello: 0\n  World: 3";
		expect(element.gap).toBe(0);
		expect(element.fade).toBe(0);
		const animate = vi.fn();
		const display = element.querySelector("[data-tp-metronome-prompt]");
		if (!display) throw new Error("Missing prompt");
		Object.defineProperty(display, "animate", { value: animate });
		element.play();
		vi.advanceTimersByTime(1);
		expect(element.textContent).toContain("Hello");
		expect(display.hasAttribute("data-preview")).toBe(false);
		expect(element.querySelector("strong")?.textContent).toBe("0");
		vi.advanceTimersByTime(998);
		expect(display.textContent).toBe("Hello");
		vi.advanceTimersByTime(1);
		expect(display.textContent).toBe("World");
		expect(display.hasAttribute("data-preview")).toBe(true);
		vi.advanceTimersByTime(500);
		expect(display.hasAttribute("data-preview")).toBe(false);
		expect(animate).not.toHaveBeenCalled();
		// World occupies ticks 3–6. Tick 7 completes the bar.
		vi.advanceTimersByTime(2000);
		expect(display.textContent).toBe("");
		expect(element.playing).toBe(true);
		vi.advanceTimersByTime(500);
		expect(element.playing).toBe(false);
		expect(clicks).toHaveLength(8);
		element.value = "start: 0\nwords:\n  Full bar: 0";
		element.play();
		vi.advanceTimersByTime(2000);
		expect(element.playing).toBe(false);
		expect(clicks).toHaveLength(12);
	});
});
