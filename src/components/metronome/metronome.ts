/**
 * @module components/metronome
 * @summary Plays regular clicks with an accented first beat.
 */
// tp-docgen:dependencies:start
/**
 * @tp-dependency tp-base
 * @summary Shared base class for tp-* components.
 */
/**
 * @tp-dependency tp-checkbox-list
 * @summary Transforms a list into a group of checkboxes.
 */
/**
 * @tp-dependency tp-divider
 * @summary Visual separator for menus, dropdowns, toolbars, and layouts.
 */
/**
 * @tp-dependency tp-dropdown
 * @summary Dropdown menu component.
 */
/**
 * @tp-dependency tp-fullscreen
 * @summary Fullscreen controller button.
 */
/**
 * @tp-dependency tp-icon
 * @summary SVG icon component with inline, URL, and registry sources.
 */
/**
 * @tp-dependency tp-icon-button
 * @summary Accessible icon button component.
 */
/**
 * @tp-dependency tp-numberfield
 * @summary Numeric field with an optional native range slider.
 */
/**
 * @tp-dependency tp-radio-list
 * @summary Transforms a list into a group of radio buttons.
 */
/**
 * @credit tp-utilities https://www.npmjs.com/package/@tp/tp-utilities
 * @summary Shared parsers, games and rendering utilities.
 */
// tp-docgen:dependencies:end

import { TpDeclarativeTextSource } from "../../utilities/declarative-text-source.js";
import { SelectionMenu } from "../../utilities/selection-toolbar.js";
import style from "./metronome.css?inline";
import {
	fadeMilliseconds,
	gapBeats,
	isTempoUnit,
	type Meter,
	type PromptSheet,
	parseAccentuation,
	parsePrompts,
	parseSignature,
	positiveInteger,
	type TempoUnit,
	tempoUnits,
} from "./prompts.js";
import "../fullscreen/fullscreen.js";
import "../icon-button/icon-button.js";
import "../icon/icon.js";
import "../numberfield/numberfield.js";
import "../radio-list/radio-list.js";
import { type TpComponentStyle, TpRenderable } from "../base/base.js";

const settingsChoices = [
	{ name: "timer", label: "Tempo" },
	{ name: "music-note-quarter", label: "Unit" },
	{ name: "format-list-numbered", label: "Signature" },
	{ name: "volume-high", label: "Accentuation" },
	{ name: "numeric-1", label: "Tick" },
	{ name: "loop", label: "Loop" },
	{ name: "fullscreen", label: "Fullscreen" },
];
const settingNames = settingsChoices.map(({ label }) => label.toLowerCase());

export type MetronomeSetting =
	| "tempo"
	| "tempo-unit"
	| "signature"
	| "accentuation"
	| "loop";

const unitNames = Object.keys(tempoUnits) as TempoUnit[];

// A triangle wave has less energy than a sine wave at the same peak gain.
const clicks = {
	measure: { type: "triangle", frequency: 1500, peak: 0.52 },
	group: { type: "sine", frequency: 1200, peak: 0.31 },
	ordinaryDownbeat: { type: "sine", frequency: 1500, peak: 0.35 },
	weak: { type: "sine", frequency: 900, peak: 0.22 },
} as const;

/**
 * The custom `<tp-metronome>` element marks a steady pulse and accents the first beat of each measure.
 *
 * @summary Marks a steady pulse and accents the first beat of each measure.
 * @tagname tp-metronome
 * @event tp-metronome-change Emitted when a toolbar control changes a playback setting.
 * @eventdetail tp-metronome-change { name: string, value: string | number | boolean }
 * @attr {number} accentuation = 0.5 - Relative volume of weak beats in a grouped meter, from 0 (silent) to 1 (normal).
 * @attr {number} tempo = 120 - Tempo units per minute, from 1 to 600.
 * @attr {"1/4" | "3/8" | "1/8"} tempo-unit = "1/4" - Note counted by the BPM setting (quarter, dotted quarter or eighth).
 * @attr {string} song = "" - Song title beside the metronome icon. Overrides the prompt sheet title.
 * @attr {string} signature = "4/4" - Time signature, with one click per denominator unit.
 * @attr {string} value = "" - Plain text prompt sheet with optional settings.
 * @attr {string} src = "" - URL of an external plain text prompt sheet.
 * @attr {number} start = 8 - First prompt beat, counting from one. Defaults to the last beat of the second measure.
 * @attr {boolean} loop = false - Repeat the prompt sheet including its count-in after the final measure.
 * @attr {number} gap = 1 - Number of blank beats between prompts. Use 0 for no gap.
 * @attr {number} fade = 500 - Duration of each prompt fade in milliseconds. Use 0 for instant changes.
 * @attr {number} increment = 4 - Default beat count between prompts. Defaults to one measure.
 * @cssprop [--tp-metronome-accentuation-width=18em] Width of the accentuation slider including its label.
 * @cssprop [--tp-metronome-icon-size=2em] Size of the metronome icon.
 * @cssprop [--tp-metronome-prompt-size=clamp(2em, 8vw, 5em)] Size of the current singing prompt.
 * @cssprop [--tp-metronome-tempo-width=10em] Width of the tempo control including its BPM label.
 * @example
 * <tp-metronome tempo="120" signature="4/4"></tp-metronome>
 */
export class TpMetronome extends TpRenderable {
	protected static override readonly componentStyle: TpComponentStyle = {
		id: "tp-metronome-styles",
		cssText: style,
	};
	private readonly source = new TpDeclarativeTextSource(this, {
		scriptTypes: [],
		ignoreSelector: "[data-tp-generated]",
	});
	private sheet: PromptSheet = { words: [] };
	private sheetError = "";
	private attributeMeter?: Meter;
	private get meter(): Meter {
		return (
			this.attributeMeter ??
			this.sheet.signature ?? { signature: "4/4", beats: 4, denominator: 4 }
		);
	}
	private loopDisabled = false;
	private request?: AbortController;
	private totalBeats = 0;
	private promptIndex = -1;
	private promptBeat = 0;
	private prompt?: HTMLElement;
	private entrance?: Animation;
	private exit?: Animation;
	private position?: HTMLElement;
	private context: AudioContext | null = null;
	private timer?: number;
	private indicatorTimer?: number;
	private lastTime: number | null = null;
	private nextTime = 0;
	private beat = 0;
	private button?: HTMLElement;
	private loopButton?: HTMLElement;
	private settingsMenu?: SelectionMenu;
	private settings?: HTMLElement;
	private tempoField?: HTMLElementTagNameMap["tp-numberfield"];
	private accentField?: HTMLElementTagNameMap["tp-numberfield"];
	private unitMenu?: HTMLElementTagNameMap["tp-radio-list"];
	private signatureMenu?: HTMLElementTagNameMap["tp-radio-list"];
	private readonly signatures = [
		"2/2",
		"3/2",
		"4/2",
		"2/4",
		"3/4",
		"4/4",
		"5/4",
		"6/4",
		"7/4",
		"3/8",
		"5/8",
		"6/8",
		"7/8",
		"9/8",
		"10/8",
		"12/8",
	];
	private songTitle?: HTMLElement;
	private indicator?: HTMLElement;
	private error?: HTMLElement;

	/** Attributes that update playback and the display. */
	public static get observedAttributes(): string[] {
		return [
			"tempo",
			"tempo-unit",
			"signature",
			"song",
			"accentuation",
			"start",
			"increment",
			"fade",
			"gap",
			"loop",
			"src",
			"value",
		];
	}

	/** Song title displayed beside the metronome icon. */
	public get song(): string {
		return this.getAttribute("song") ?? this.sheet.song ?? "";
	}
	public set song(value: string) {
		this.setAttribute("song", value);
	}

	/** Plain text prompt sheet, overridden by a nonempty src. */
	public get value(): string {
		return this.getAttribute("value") ?? "";
	}
	public set value(value: string) {
		this.setAttribute("value", value);
	}
	/** External prompt sheet URL. */
	public get src(): string {
		return this.getAttribute("src") ?? "";
	}
	public set src(value: string) {
		this.setAttribute("src", value);
	}
	/** First prompt beat, counted from one. */
	public get start(): number {
		return (
			positiveInteger(this.getAttribute("start")) ??
			this.sheet.start ??
			2 * this.meter.beats
		);
	}
	public set start(value: number) {
		this.setAttribute("start", String(value));
	}
	/** Whether to repeat the count-in and prompts after the last measure. */
	public get loop(): boolean {
		return (
			this.hasAttribute("loop") ||
			(!this.loopDisabled && this.sheet.loop === true)
		);
	}
	public set loop(value: boolean) {
		this.setBooleanAttribute("loop", value);
		this.loopDisabled = !value;
		this.syncLoopButton();
	}

	/** Number of blank beats before the next prompt. */
	public get gap(): number {
		return gapBeats(this.getAttribute("gap")) ?? this.sheet.gap ?? 1;
	}
	public set gap(value: number) {
		this.setAttribute("gap", String(value));
	}

	/** Duration of each fade in milliseconds. */
	public get fade(): number {
		return (
			fadeMilliseconds(this.getAttribute("fade")) ?? this.sheet.fade ?? 500
		);
	}
	public set fade(value: number) {
		this.setAttribute("fade", String(value));
	}

	/** Default number of beats until the following prompt. */
	public get increment(): number {
		return (
			positiveInteger(this.getAttribute("increment")) ??
			this.sheet.increment ??
			this.meter.beats
		);
	}
	public set increment(value: number) {
		this.setAttribute("increment", String(value));
	}

	private async loadSheet(): Promise<void> {
		this.request?.abort();
		this.settingsMenu?.menu.hide();
		this.source.disconnect();
		this.source.observe(() => void this.loadSheet());
		if (this.playing) this.stop();
		this.sheet = { words: [] };
		this.loopDisabled = false;
		this.sheetError = "";
		const request = new AbortController();
		this.request = request;
		try {
			let text: string;
			if (this.src.trim()) {
				this.button?.setAttribute("disabled", "");
				this.render();
				text = await this.source.read({ signal: request.signal });
			} else
				text = this.getAttribute("value") ?? this.source.inlineSource ?? "";
			if (request.signal.aborted) return;
			this.sheet = parsePrompts(text);
		} catch (error) {
			if (request.signal.aborted) return;
			this.sheetError =
				error instanceof Error ? error.message : "Unable to read prompts.";
		}
		this.request = undefined;
		this.button?.removeAttribute("disabled");
		this.render();
	}

	private resetPrompts(): void {
		this.clearFades();
		this.promptIndex = -1;
		this.promptBeat = 0;
		if (this.prompt) this.prompt.textContent = "";
		if (this.position) this.position.textContent = "";
	}

	private get nextPromptBeat(): number {
		return this.promptIndex < 0
			? this.start
			: this.promptBeat +
					(this.sheet.words[this.promptIndex]?.increment ?? this.increment);
	}

	private canAnimatePrompt(): boolean {
		return (
			typeof this.prompt?.animate === "function" &&
			!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
		);
	}

	private clearFades(): void {
		this.entrance?.cancel();
		this.exit?.cancel();
		this.entrance = undefined;
		this.exit = undefined;
	}

	// Preserve at least one visible beat and the full final prompt.
	private get promptEndBeat(): number {
		const next = this.nextPromptBeat;
		if (this.promptIndex + 1 >= this.sheet.words.length) return next;
		return Math.max(this.promptBeat + 1, next - this.gap);
	}

	private scheduleFadeOut(remainingMs: number): void {
		this.exit?.cancel();
		this.exit = undefined;
		if (
			!this.prompt?.textContent ||
			!this.fade ||
			remainingMs <= 0 ||
			!this.canAnimatePrompt()
		)
			return;
		const duration = Math.min(
			this.fade,
			(this.promptEndBeat - this.promptBeat) * this.clickInterval * 500,
			remainingMs,
		);
		this.exit = this.prompt.animate([{ opacity: 1 }, { opacity: 0 }], {
			duration,
			delay: remainingMs - duration,
			easing: "ease-in-out",
			fill: "forwards",
		});
	}

	// Prompt changes follow the audible beat, not the scheduler's look-ahead.
	private displayPrompt(tick: number): void {
		const words = this.sheet.words;
		if (
			!this.prompt ||
			!this.position ||
			!words.length ||
			this.promptIndex >= words.length
		)
			return;
		let next = this.nextPromptBeat;
		if (tick < next) {
			if (this.promptIndex >= 0 && tick >= this.promptEndBeat) {
				this.clearFades();
				this.prompt.textContent = "";
			}
			return;
		}
		do {
			this.promptIndex++;
			this.promptBeat = next;
			next += words[this.promptIndex]?.increment ?? this.increment;
		} while (this.promptIndex < words.length && tick >= next);
		const current = words[this.promptIndex];
		this.clearFades();
		const visibleMs = (this.promptEndBeat - tick) * this.clickInterval * 1000;
		this.prompt.textContent = current && visibleMs > 0 ? current.text : "";
		if (this.prompt.textContent && this.fade > 0 && this.canAnimatePrompt()) {
			this.entrance = this.prompt.animate([{ opacity: 0 }, { opacity: 1 }], {
				duration: Math.min(this.fade, visibleMs / 2),
				easing: "ease-in-out",
			});
			this.scheduleFadeOut(visibleMs);
		}
		this.position.textContent = current
			? `${this.promptIndex + 1}/${words.length}`
			: "";
	}

	/** Seconds per denominator note, including silent subdivisions. */
	private get clickInterval(): number {
		return (
			60 /
			(this.tempo *
				tempoUnits[this.tempoUnit].duration *
				this.meter.denominator)
		);
	}

	/** Note value counted by the tempo. */
	public get tempoUnit(): TempoUnit {
		const unit = this.getAttribute("tempo-unit");
		return isTempoUnit(unit) ? unit : (this.sheet.tempoUnit ?? "1/4");
	}
	public set tempoUnit(value: TempoUnit) {
		this.setAttribute("tempo-unit", value);
	}

	/** Tempo units per minute. */
	public get tempo(): number {
		const value = Number(this.getAttribute("tempo") ?? this.sheet.tempo);
		return value >= 1 && value <= 600 ? value : 120;
	}
	public set tempo(value: number) {
		this.setAttribute("tempo", String(value));
	}

	/** Relative gain of the beats between group starts. */
	public get accentuation(): number {
		return (
			parseAccentuation(this.getAttribute("accentuation")) ??
			this.sheet.accentuation ??
			0.5
		);
	}
	public set accentuation(value: number) {
		this.setAttribute("accentuation", String(value));
	}

	/** Time signature with the number of clicks per measure in the numerator. */
	public get signature(): string {
		return this.meter.signature;
	}
	public set signature(value: string) {
		this.setAttribute("signature", value);
	}

	/** Whether playback has started. */
	public get playing(): boolean {
		return this.context !== null;
	}

	/** @internal */
	protected override connectedCallback(): void {
		super.connectedCallback();
		if (!this.button) {
			const group = document.createElement("span");
			group.setAttribute("data-tp-generated", "");
			group.setAttribute("data-help-group", "Playback");
			group.setAttribute("data-tp-metronome-toolbar", "");
			const icon = document.createElement("tp-icon");
			icon.setAttribute("name", "metronome");
			icon.setAttribute("size", "var(--tp-metronome-icon-size, 2em)");
			icon.setAttribute("library", "components");
			icon.setAttribute("aria-hidden", "true");
			const field = document.createElement("tp-numberfield");
			field.label = "BPM";
			field.setAttribute("label-position", "end");
			field.setAttribute("min", "1");
			field.setAttribute("max", "600");
			const updateTempo = () => {
				const tempo = Number(field.value);
				if (tempo >= 1 && tempo <= 600 && tempo !== this.tempo)
					this.changeSetting("tempo", tempo);
			};
			field.addEventListener("input", updateTempo);
			field.addEventListener("change", () => {
				updateTempo();
				field.value = String(this.tempo);
			});
			this.tempoField = field;
			this.unitMenu = this.createMenu(
				"Unit",
				unitNames.map((unit) => {
					const label = document.createElement("span");
					label.dataset.tpTempoUnit = unit;
					const note = document.createElement("tp-icon");
					note.name = tempoUnits[unit].icon;
					note.setAttribute("size", "1.25em");
					note.setAttribute("data-tp-choice-icon", "");
					note.setAttribute("aria-hidden", "true");
					label.append(note, tempoUnits[unit].label);
					return label;
				}),
				unitNames.indexOf(this.tempoUnit),
				(index) => {
					const unit = unitNames[index];
					if (unit && unit !== this.tempoUnit)
						this.changeSetting("tempo-unit", unit);
				},
			);
			const accent = document.createElement("tp-numberfield");
			accent.label = "Accentuation";
			accent.labelPosition = "start";
			accent.min = "0";
			accent.max = "1";
			accent.step = "0.1";
			accent.range = true;
			accent.value = String(this.accentuation);
			accent.title =
				"Volume between group starts. Use a grouped signature such as 5/4 (3+2).";
			const updateAccent = () => {
				const level = parseAccentuation(accent.value);
				if (level !== undefined && level !== this.accentuation)
					this.changeSetting("accentuation", level);
			};
			accent.addEventListener("input", updateAccent);
			accent.addEventListener("change", updateAccent);
			this.accentField = accent;
			this.signatureMenu = this.createSignatureMenu();
			this.indicator = document.createElement("strong");
			this.indicator.setAttribute("aria-hidden", "true");
			this.button = document.createElement("tp-icon-button");
			this.button.addEventListener("click", () => this.toggle());
			this.loopButton = document.createElement("tp-icon-button");
			this.loopButton.setAttribute("name", "loop");
			this.loopButton.setAttribute("label", "Loop");
			this.loopButton.setAttribute(
				"data-help-description",
				"Repeat the count-in and prompts after the final measure.",
			);
			this.loopButton.addEventListener("click", () => this.toggleLoop());
			this.error = document.createElement("span");
			this.error.setAttribute("role", "status");
			this.settings = document.createElement("span");
			this.settings.setAttribute("data-tp-metronome-settings", "");
			this.settings.hidden = true;
			this.settings.append(
				field,
				this.unitMenu,
				this.signatureMenu,
				accent,
				this.indicator,
				this.loopButton,
				document.createElement("tp-fullscreen"),
			);
			this.settingsMenu = new SelectionMenu(
				this,
				"Settings",
				settingNames,
				settingsChoices,
				() => this.toggleSettings(),
				(value) => this.showSettings(value),
				"tp",
			);
			const heading = document.createElement("span");
			heading.setAttribute("data-tp-metronome-heading", "");
			this.songTitle = document.createElement("span");
			this.songTitle.setAttribute("data-tp-metronome-song", "");
			heading.append(icon, this.songTitle);
			group.append(heading, this.settingsMenu.trigger, this.button);
			this.prompt = document.createElement("span");
			this.prompt.setAttribute("data-tp-metronome-prompt", "");
			this.prompt.setAttribute("aria-live", "polite");
			this.position = document.createElement("small");
			this.position.setAttribute("data-tp-metronome-position", "");
			const output = document.createElement("span");
			output.setAttribute("data-tp-generated", "");
			output.setAttribute("data-tp-metronome-output", "");
			output.append(this.error, this.position, this.prompt);
			this.settings.setAttribute("data-tp-generated", "");
			this.append(group, this.settings, output, this.settingsMenu.menu);
			this.showSettings("");
		}
		void this.loadSheet();
	}
	/** @internal */
	public disconnectedCallback(): void {
		this.request?.abort();
		this.settingsMenu?.menu.hide();
		this.source.disconnect();
		this.stop();
	}

	/** @internal */
	protected attributeChangedCallback(
		name: string,
		previous: string | null,
		value: string | null,
	): void {
		if (previous === value) return;
		if (name === "loop") {
			this.loopDisabled = false;
			this.syncLoopButton();
			return;
		}
		if (name === "src" || name === "value") {
			if (this.isConnected && (name === "src" || !this.src.trim()))
				void this.loadSheet();
			return;
		}
		if (name === "signature") {
			this.attributeMeter = parseSignature(value?.trim() ?? "");
			this.beat = 0;
		}
		if (name === "song" || name === "accentuation") {
			this.render();
			return;
		}
		if (
			(name === "tempo" || name === "tempo-unit" || name === "signature") &&
			this.lastTime !== null &&
			this.context
		) {
			this.nextTime = Math.max(
				this.context.currentTime,
				this.lastTime + this.clickInterval,
			);
		}
		if (this.context && this.lastTime !== null && this.prompt?.textContent) {
			const end = this.promptEndBeat;
			const deadline =
				end <= this.totalBeats
					? this.lastTime
					: this.nextTime + (end - this.totalBeats - 1) * this.clickInterval;
			this.scheduleFadeOut((deadline - this.context.currentTime) * 1000);
		}
		this.render();
	}

	/** Updates the pulse rate without stopping playback. */
	public setTempo(value: number): void {
		this.tempo = value;
	}

	/** Starts the new meter on the next unscheduled click. */
	public setSignature(value: string): void {
		this.signature = value;
	}

	private changeSetting(
		name: Exclude<MetronomeSetting, "loop">,
		value: string | number,
	): void {
		this.setAttribute(name, String(value));
		this.notifySetting(name, value);
	}

	private notifySetting(
		name: MetronomeSetting,
		value: string | number | boolean,
	): void {
		this.dispatchEvent(
			new CustomEvent("tp-metronome-change", {
				bubbles: true,
				detail: { name, value },
			}),
		);
	}

	private createSignatureMenu() {
		if (!this.signatures.includes(this.signature))
			this.signatures.push(this.signature);
		return this.createMenu(
			"Signature",
			this.signatures,
			this.signatures.indexOf(this.signature),
			(index) => {
				const value = this.signatures[index];
				if (value && value !== this.signature)
					this.changeSetting("signature", value);
			},
		);
	}

	private createMenu(
		label: string,
		items: (string | HTMLElement)[],
		selected: number,
		select: (index: number) => void,
	) {
		const menu = document.createElement("tp-radio-list");
		menu.select = true;
		menu.label = label;
		menu.labelPosition = "start";
		const list = document.createElement("ul");
		for (const content of items) {
			const item = document.createElement("li");
			item.append(content);
			list.append(item);
		}
		menu.append(list);
		menu.setAttribute("value", String(selected + 1));
		menu.addEventListener("tp-radio-list-change", () =>
			select(Number(menu.value) - 1),
		);
		return menu;
	}

	/** Starts playback on the first beat. Call from a user gesture. */
	public play(): void {
		if (this.playing || this.request || !this.isConnected) return;
		try {
			const context = new AudioContext();
			this.context = context;
			this.render();
			if (context.state === "suspended") {
				void context
					.resume()
					.then(() => this.begin(context))
					.catch(() => this.fail(context));
			} else this.begin(context);
		} catch {
			this.fail(this.context);
		}
	}

	/** Stops playback and resets the beat counter. */
	public stop(): void {
		window.clearTimeout(this.timer);
		window.clearTimeout(this.indicatorTimer);
		const context = this.context;
		this.lastTime = null;
		this.context = null;
		if (context && context.state !== "closed") void context.close();
		this.beat = 0;
		this.totalBeats = 0;
		this.resetPrompts();
		this.render();
	}

	/** Opens or closes the settings checklist. */
	public toggleSettings(): void {
		this.settingsMenu?.toggle();
	}

	/** Selects visible controls by comma-separated name. An empty string hides all controls. */
	public showSettings(value: string): void {
		if (!this.settingsMenu || !this.settings) return;
		const selected = this.settingsMenu.syncSelection(value);
		this.settings.hidden = selected.length === 0;
		Array.from(this.settings.children).forEach((control, index) => {
			control.toggleAttribute(
				"hidden",
				!selected.includes(settingNames[index] ?? ""),
			);
		});
	}

	/** Toggles fullscreen for this metronome and its prompts. */
	public async toggleFullscreen(): Promise<void> {
		await this.settings
			?.querySelector<HTMLElementTagNameMap["tp-fullscreen"]>("tp-fullscreen")
			?.toggleFullscreen();
	}

	/** Starts or stops playback. */
	public toggle(): void {
		if (this.playing) this.stop();
		else this.play();
	}

	/** Toggles repetition without interrupting the current measure. */
	public toggleLoop(): void {
		this.loop = !this.loop;
		this.notifySetting("loop", this.loop);
	}

	private syncLoopButton(): void {
		if (!this.loopButton) return;
		const pressed = String(this.loop);
		this.loopButton.setAttribute("aria-pressed", pressed);
		this.loopButton
			.querySelector("button")
			?.setAttribute("aria-pressed", pressed);
		this.loopButton.setAttribute("variant", this.loop ? "brand" : "neutral");
	}

	private fail(context: AudioContext | null): void {
		if (this.context !== context) return;
		this.stop();
		if (this.error) this.error.textContent = "Audio unavailable";
	}

	private begin(context: AudioContext): void {
		if (this.context !== context) return;
		this.nextTime = context.currentTime;
		this.schedule(context);
	}

	// The final prompt occupies beats up to, but excluding, its end beat.
	// Include any cues skipped while the browser throttled the scheduler.
	private hasFinishedMeasure(count: number): boolean {
		const words = this.sheet.words;
		if (!words.length) return false;
		const completed = this.totalBeats - (this.beat % count);
		if (this.promptIndex >= words.length)
			return this.promptBeat <= completed + 1;
		let end = this.nextPromptBeat;
		for (
			let index = this.promptIndex + 1;
			index < words.length && end <= completed + 1;
			index++
		) {
			end += words[index]?.increment ?? this.increment;
		}
		return end <= completed + 1;
	}

	// Schedule on the audio clock. Skip missed beats after a throttled timer.
	private schedule(context: AudioContext): void {
		if (context !== this.context) return;
		const now = context.currentTime;
		const interval = this.clickInterval;
		const { beats: count, groupStarts } = this.meter;
		if (this.nextTime < now - 0.05) {
			const missed = Math.ceil((now - this.nextTime) / interval);
			this.nextTime += missed * interval;
			this.beat += missed;
			this.totalBeats += missed;
		}
		const finished = this.hasFinishedMeasure(count);
		if (finished && !this.loop) {
			// Let the final click ring for its full beat without queuing a downbeat.
			const remaining = Math.round((this.nextTime - now) * 1000);
			if (remaining <= 0) this.stop();
			else
				this.timer = window.setTimeout(
					() => this.schedule(context),
					Math.min(25, remaining),
				);
			return;
		}
		if (this.nextTime <= now + Math.min(0.06, interval / 2)) {
			// Keep the audio clock continuous. Reset the visible prompt only on the downbeat.
			if (finished) {
				this.beat = 0;
				this.totalBeats = 0;
			}
			const beat = (this.beat % count) + 1;
			const time = Math.max(now, this.nextTime);
			this.lastTime = time;
			const click =
				beat === 1
					? groupStarts
						? clicks.measure
						: clicks.ordinaryDownbeat
					: groupStarts?.has(beat)
						? clicks.group
						: clicks.weak;
			const gain = groupStarts && click === clicks.weak ? this.accentuation : 1;
			if (gain > 0) this.clickSound(context, time, click, gain);
			const tick = ++this.totalBeats;
			this.indicatorTimer = window.setTimeout(
				() => {
					if (finished) this.resetPrompts();
					if (this.indicator) this.indicator.textContent = String(beat);
					this.displayPrompt(tick);
				},
				Math.round((time - now) * 1000),
			);
			this.beat = beat;
			this.nextTime += interval;
		}
		this.timer = window.setTimeout(
			() => this.schedule(context),
			Math.min(25, interval * 500),
		);
	}

	private clickSound(
		context: AudioContext,
		time: number,
		click: (typeof clicks)[keyof typeof clicks],
		gain: number,
	): void {
		const tone = context.createOscillator();
		const envelope = context.createGain();
		tone.type = click.type;
		tone.frequency.value = click.frequency;
		envelope.gain.setValueAtTime(0, time);
		envelope.gain.linearRampToValueAtTime(click.peak * gain, time + 0.002);
		envelope.gain.exponentialRampToValueAtTime(0.0001 * gain, time + 0.045);
		tone.connect(envelope);
		envelope.connect(context.destination);
		tone.start(time);
		tone.stop(time + 0.05);
	}

	private attributeError(): string {
		if (
			this.hasAttribute("tempo-unit") &&
			!isTempoUnit(this.getAttribute("tempo-unit"))
		)
			return "Invalid tempo-unit. Choose 1/4, 3/8 or 1/8.";
		if (this.hasAttribute("signature") && !this.attributeMeter)
			return "Invalid signature. Use a meter such as 5/4 or 5/4 (3+2).";
		if (
			this.hasAttribute("accentuation") &&
			parseAccentuation(this.getAttribute("accentuation")) === undefined
		)
			return "Invalid accentuation. Enter a number from 0 to 1.";
		return "";
	}

	protected override render(): void {
		if (
			!this.button ||
			!this.tempoField ||
			!this.accentField ||
			!this.unitMenu ||
			!this.signatureMenu ||
			!this.indicator ||
			!this.error
		)
			return;
		if (this.songTitle) this.songTitle.textContent = this.song;
		this.error.textContent = this.sheetError || this.attributeError();
		this.syncLoopButton();
		if (this.prompt) this.prompt.hidden = !this.sheet.words.length;
		if (Number(this.tempoField.value) !== this.tempo)
			this.tempoField.value = String(this.tempo);
		if (Number(this.accentField.value) !== this.accentuation)
			this.accentField.value = String(this.accentuation);
		this.unitMenu.dataset.tpTempoUnit = this.tempoUnit;
		const unitIndex = String(unitNames.indexOf(this.tempoUnit) + 1);
		if (this.unitMenu.value !== unitIndex)
			this.unitMenu.setAttribute("value", unitIndex);
		const index = this.signatures.indexOf(this.signature);
		if (index < 0) {
			const menu = this.createSignatureMenu();
			menu.hidden = this.signatureMenu.hidden;
			this.signatureMenu.replaceWith(menu);
			this.signatureMenu = menu;
		} else if (this.signatureMenu.value !== String(index + 1)) {
			this.signatureMenu.setAttribute("value", String(index + 1));
		}
		if (!this.playing) this.indicator.textContent = "–";
		this.button.setAttribute("name", this.playing ? "stop" : "play");
		this.button.setAttribute(
			"label",
			this.playing ? "Stop metronome" : "Start metronome",
		);
		this.button.setAttribute(
			"data-help-description",
			this.playing ? "Stop and reset the beat." : "Start on the first beat.",
		);
	}
}
if (!customElements.get("tp-metronome"))
	customElements.define("tp-metronome", TpMetronome);
declare global {
	interface HTMLElementTagNameMap {
		"tp-metronome": TpMetronome;
	}
}
