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
 * @tp-dependency tp-drawer
 * @summary Drawer overlay component.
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
 * @tp-dependency tp-textfield
 * @summary Single-line and automatically growing multiline text field.
 */
/**
 * @credit tp-utilities https://www.npmjs.com/package/@tp/tp-utilities
 * @summary Shared parsers, games and rendering utilities.
 */
// tp-docgen:dependencies:end

import { TpDeclarativeTextSource } from "../../utilities/declarative-text-source.js";
import { TpDrawer } from "../drawer/drawer.js";
import style from "./metronome.css?inline";
import {
	fadeMilliseconds,
	isTempoUnit,
	type Meter,
	nonnegativeInteger,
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
import "../textfield/textfield.js";
import { type TpComponentStyle, TpRenderable } from "../base/base.js";

const timingSettings = [
	{
		key: "start",
		label: "Start",
		title: "Count-in in ticks",
		parse: nonnegativeInteger,
	},
	{
		key: "increment",
		label: "Increment",
		title: "Default ticks between phrases",
		parse: positiveInteger,
	},
	{
		key: "fade",
		label: "Fade",
		title: "Fade-out duration in milliseconds",
		parse: fadeMilliseconds,
	},
	{
		key: "gap",
		label: "Gap",
		title: "Blank ticks before the next preview",
		parse: nonnegativeInteger,
	},
] as const;
type TimingSetting = (typeof timingSettings)[number]["key"];

let nextSettingsId = 0;
const settingNames = [
	"tempo",
	"unit",
	"signature",
	"groups",
	"accentuation",
	"anticipation",
	...timingSettings.map(({ key }) => key),
	"tick",
	"loop",
	"fullscreen",
];

export type MetronomeSetting =
	| TimingSetting
	| "tempo"
	| "tempo-unit"
	| "signature"
	| "accentuation"
	| "anticipation"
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
 * @attr {number} anticipation = 2 - Show the next phrase in gray one or two ticks before singing.
 * @attr {number} start = 8 - Count-in length in ticks. Defaults to two complete measures. Use 0 to start on the first click.
 * @attr {boolean} loop = false - Repeat the prompt sheet including its count-in after the final measure.
 * @attr {number} gap = 1 - Number of blank beats between prompts. Use 0 for no gap.
 * @attr {number} fade = 500 - Duration of the prompt fade-out in milliseconds. Use 0 to disable it.
 * @attr {number} increment = 4 - Default beat count between prompts. Defaults to one measure.
 * @cssprop [--tp-metronome-accentuation-width=100%] Width of the accentuation slider including its label.
 * @cssprop [--tp-metronome-icon-size=2em] Size of the metronome icon.
 * @cssprop [--tp-metronome-prompt-size=clamp(2em, 8vw, 5em)] Size of the current singing prompt.
 * @cssprop [--tp-metronome-tempo-width=100%] Width of the tempo control including its BPM label.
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
	private exit?: Animation;
	private position?: HTMLElement;
	private context: AudioContext | null = null;
	private timer?: number;
	private readonly indicatorTimers = new Set<number>();
	private lastTime: number | null = null;
	private nextTime = 0;
	private beat = 0;
	private button?: HTMLElement;
	private loopButton?: HTMLElement;
	private settingsDrawer?: TpDrawer;
	private drawerError?: HTMLElement;
	private settings?: HTMLElement;
	private readonly timingFields = new Map<
		TimingSetting,
		HTMLElementTagNameMap["tp-numberfield"]
	>();
	private tempoField?: HTMLElementTagNameMap["tp-numberfield"];
	private groupsField?: HTMLElementTagNameMap["tp-textfield"];
	private groupsError = "";
	private accentField?: HTMLElementTagNameMap["tp-numberfield"];
	private anticipationMenu?: HTMLElementTagNameMap["tp-radio-list"];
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
			"anticipation",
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
	/** Number of ticks of advance notice before a phrase is sung. */
	public get anticipation(): number {
		const value = this.getAttribute("anticipation");
		return value === "2"
			? 2
			: value === "1"
				? 1
				: (this.sheet.anticipation ?? 2);
	}
	public set anticipation(value: number) {
		this.setAttribute("anticipation", String(value));
	}
	/** Count-in length in ticks, with the first click at tick zero. */
	public get start(): number {
		return (
			nonnegativeInteger(this.getAttribute("start")) ??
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
		return nonnegativeInteger(this.getAttribute("gap")) ?? this.sheet.gap ?? 1;
	}
	public set gap(value: number) {
		this.setAttribute("gap", String(value));
	}

	/** Duration of the fade-out in milliseconds. */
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
		this.settingsDrawer?.hide();
		this.source.disconnect();
		this.source.observe(() => void this.loadSheet());
		if (this.playing) this.stop();
		this.sheet = { words: [] };
		this.loopDisabled = false;
		this.sheetError = "";
		this.groupsError = "";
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
		this.cancelFadeOut();
		this.promptIndex = -1;
		this.promptBeat = 0;
		if (this.prompt) {
			this.prompt.textContent = "";
			this.prompt.removeAttribute("data-preview");
		}
		if (this.position) this.position.textContent = "";
	}

	// A phrase specifies its own onset relative to the preceding phrase.
	// A rest instead reserves its duration, then the next phrase can begin.
	private promptDuration(index: number): number {
		const current = this.sheet.words[index];
		const next = this.sheet.words[index + 1];
		const delay = next?.text ? next.beats : undefined;
		if (current && !current.text)
			return (current.beats ?? this.increment) + (delay ?? 0);
		return delay ?? this.increment;
	}

	private get nextPromptBeat(): number {
		const first = this.sheet.words[0];
		return this.promptIndex < 0
			? this.start + (first?.text ? (first.beats ?? 0) : 0)
			: this.promptBeat + this.promptDuration(this.promptIndex);
	}

	private canAnimatePrompt(): boolean {
		return (
			typeof this.prompt?.animate === "function" &&
			!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
		);
	}

	private cancelFadeOut(): void {
		this.exit?.cancel();
		this.exit = undefined;
	}

	// Preserve at least one visible beat and the full final prompt.
	private get promptEndBeat(): number {
		const next = this.nextPromptBeat;
		if (this.promptIndex + 1 >= this.sheet.words.length) return next;
		const lead = this.sheet.words[this.promptIndex + 1]?.text
			? this.anticipation
			: 0;
		return Math.max(this.promptBeat + 1, next - lead - this.gap);
	}

	private scheduleFadeOut(remainingMs: number): void {
		this.exit?.cancel();
		this.exit = undefined;
		if (
			!this.prompt?.textContent ||
			this.prompt.hasAttribute("data-preview") ||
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
			// Keep the singing cursor on the current phrase until the singing beat.
			if (this.promptIndex >= 0 && tick < this.promptEndBeat) return;
			const upcoming = words[this.promptIndex + 1];
			if (upcoming?.text && next - tick <= this.anticipation) {
				if (this.prompt.hasAttribute("data-preview")) return;
				this.cancelFadeOut();
				this.prompt.setAttribute("data-preview", "");
				this.prompt.textContent = upcoming.text;
				this.position.textContent = `${this.promptIndex + 2}/${words.length}`;
			} else {
				this.cancelFadeOut();
				this.prompt.removeAttribute("data-preview");
				this.prompt.textContent = "";
			}
			return;
		}
		do {
			this.promptIndex++;
			this.promptBeat = next;
			next += this.promptDuration(this.promptIndex);
		} while (this.promptIndex < words.length && tick >= next);
		const current = words[this.promptIndex];
		this.cancelFadeOut();
		const visibleMs = (this.promptEndBeat - tick) * this.clickInterval * 1000;
		this.prompt.removeAttribute("data-preview");
		const text = current && visibleMs > 0 ? current.text : "";
		if (this.prompt.textContent !== text) this.prompt.textContent = text;
		this.scheduleFadeOut(visibleMs);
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
			field.labelPosition = "start";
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
			this.anticipationMenu = this.createMenu(
				"Anticipation",
				["1 tick", "2 ticks"],
				this.anticipation - 1,
				(index) => {
					if (index + 1 !== this.anticipation)
						this.changeSetting("anticipation", index + 1);
				},
			);
			this.signatureMenu = this.createSignatureMenu();
			const groups = document.createElement("tp-textfield");
			groups.label = "Groups";
			groups.labelPosition = "start";
			groups.placeholder = "3+2";
			groups.clearable = true;
			groups.title =
				"Enter group sizes separated by +. Clear to remove grouping.";
			groups.addEventListener("input", () => this.updateGroups(groups.value));
			groups.addEventListener("change", () => this.updateGroups(groups.value));
			this.groupsField = groups;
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
			const drawer = new TpDrawer();
			this.settingsDrawer = drawer;
			drawer.id = `tp-metronome-settings-${++nextSettingsId}`;
			drawer.label = "Metronome settings";
			drawer.setAttribute("role", "dialog");
			drawer.setAttribute("aria-label", drawer.label);
			drawer.outsideClick = true;
			drawer.setAttribute("data-tp-generated", "");
			const trigger = document.createElement("tp-icon-button");
			trigger.name = "settings";
			trigger.label = "Settings";
			trigger.dataset.helpDescription = "Open the metronome settings drawer.";
			trigger.addEventListener("click", () => this.toggleSettings());
			drawer.ignoreOutsideClickFor = [trigger];
			const syncTrigger = () => {
				for (const target of [trigger, trigger.querySelector("button")]) {
					target?.setAttribute("aria-expanded", String(drawer.open));
					target?.setAttribute("aria-controls", drawer.id);
					target?.setAttribute("aria-haspopup", "dialog");
				}
			};
			drawer.addEventListener("tp-drawer-toggle", () => {
				syncTrigger();
				if (drawer.open)
					drawer
						.querySelector<HTMLButtonElement>("[data-tp-drawer-close] button")
						?.focus({ preventScroll: true });
				else if (drawer.contains(document.activeElement))
					trigger.querySelector("button")?.focus({ preventScroll: true });
			});
			const tick = document.createElement("label");
			const showTick = document.createElement("input");
			showTick.type = "checkbox";
			this.indicator.hidden = true;
			showTick.addEventListener("change", () => {
				if (this.indicator) this.indicator.hidden = !showTick.checked;
			});
			tick.append(showTick, " Show tick");
			const fullscreen = document.createElement("tp-fullscreen");
			this.dataset.tpMetronomeId = drawer.id;
			fullscreen.anchor = `[data-tp-metronome-id="${drawer.id}"]`;
			fullscreen.addEventListener("click", () => drawer.hide());
			this.settings = document.createElement("div");
			this.settings.setAttribute("data-tp-metronome-settings", "");
			this.settings.append(
				field,
				this.unitMenu,
				this.signatureMenu,
				groups,
				accent,
				this.anticipationMenu,
				...timingSettings.map((setting) => this.createTimingField(setting)),
				tick,
				this.loopButton,
				fullscreen,
			);
			this.drawerError = document.createElement("div");
			this.drawerError.setAttribute("role", "status");
			drawer.setContent([this.settings, this.drawerError]);
			const heading = document.createElement("span");
			heading.setAttribute("data-tp-metronome-heading", "");
			this.songTitle = document.createElement("span");
			this.songTitle.setAttribute("data-tp-metronome-song", "");
			heading.append(icon, this.songTitle);
			group.append(heading, trigger, this.button);
			this.prompt = document.createElement("span");
			this.prompt.setAttribute("data-tp-metronome-prompt", "");
			this.prompt.setAttribute("aria-live", "polite");
			this.position = document.createElement("small");
			this.position.setAttribute("data-tp-metronome-position", "");
			const output = document.createElement("span");
			output.setAttribute("data-tp-generated", "");
			output.setAttribute("data-tp-metronome-output", "");
			output.append(this.error, this.indicator, this.position, this.prompt);
			this.append(group, output, drawer);
			syncTrigger();
		}
		void this.loadSheet();
	}
	/** @internal */
	public disconnectedCallback(): void {
		this.request?.abort();
		this.settingsDrawer?.hide();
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
			const previousLabel = this.signatureLabel;
			this.attributeMeter = parseSignature(value?.trim() ?? "");
			this.groupsError = "";
			if (previousLabel === this.signatureLabel) {
				// Changing accents alone must not restart the measure.
				this.render();
				return;
			}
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
				end < this.totalBeats
					? this.lastTime
					: this.nextTime + (end - this.totalBeats) * this.clickInterval;
			this.scheduleFadeOut(this.outputDelay(this.context, deadline));
		}
		this.render();
	}

	/** Updates the pulse rate without stopping playback. */
	public setTempo(value: number): void {
		this.tempo = value;
	}

	/** Starts the new meter on the next unscheduled click. */
	public setSignature(value: string): void {
		if (value !== this.signature) this.beat = 0;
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

	private get signatureLabel(): string {
		const { beats, denominator } = this.meter;
		return `${beats}/${denominator}`;
	}

	private createTimingField({
		key,
		label,
		title,
		parse,
	}: (typeof timingSettings)[number]) {
		const field = document.createElement("tp-numberfield");
		field.label = label;
		field.labelPosition = "start";
		field.title = title;
		field.min = key === "increment" ? "1" : "0";
		field.step = key === "fade" ? "any" : "1";
		field.value = String(this[key]);
		const update = () => {
			const value = parse(field.value);
			if (value !== undefined && value !== this[key])
				this.changeSetting(key, value);
		};
		field.addEventListener("input", update);
		field.addEventListener("change", () => {
			update();
			field.value = String(this[key]);
		});
		this.timingFields.set(key, field);
		return field;
	}

	private updateGroups(value: string): void {
		const groups = value.trim().replace(/\s*\+\s*/g, "+");
		const signature = groups
			? `${this.signatureLabel} (${groups})`
			: this.signatureLabel;
		this.groupsError = parseSignature(signature)
			? ""
			: `Invalid groups. Enter positive integers separated by + adding up to ${this.meter.beats}.`;
		if (!this.groupsError && signature !== this.signature)
			this.changeSetting("signature", signature);
		else this.render();
	}

	private createSignatureMenu() {
		if (!this.signatures.includes(this.signatureLabel))
			this.signatures.push(this.signatureLabel);
		return this.createMenu(
			"Signature",
			this.signatures,
			this.signatures.indexOf(this.signatureLabel),
			(index) => {
				const value = this.signatures[index];
				if (value && value !== this.signatureLabel)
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
		for (const timer of this.indicatorTimers) window.clearTimeout(timer);
		this.indicatorTimers.clear();
		const context = this.context;
		this.lastTime = null;
		this.context = null;
		if (context && context.state !== "closed") void context.close();
		this.beat = 0;
		this.totalBeats = 0;
		this.resetPrompts();
		this.render();
	}

	/** Opens all settings or closes the drawer. */
	public toggleSettings(): void {
		if (this.settingsDrawer?.open) this.settingsDrawer.hide();
		else this.showSettings();
	}

	/** Opens all settings or a comma-separated subset. An empty string closes the drawer. */
	public showSettings(value = settingNames.join(",")): void {
		if (!this.settingsDrawer || !this.settings) return;
		const selected = new Set(value.split(/[\s,]+/));
		if (!settingNames.some((name) => selected.has(name))) {
			this.settingsDrawer.hide();
			return;
		}
		Array.from(this.settings.children).forEach((control, index) => {
			control.toggleAttribute(
				"hidden",
				!selected.has(settingNames[index] ?? ""),
			);
		});
		this.settingsDrawer.show();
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
		if (this.promptIndex >= words.length) return this.promptBeat <= completed;
		let end = this.nextPromptBeat;
		for (
			let index = this.promptIndex + 1;
			index < words.length && end <= completed;
			index++
		) {
			end += this.promptDuration(index);
		}
		return end <= completed;
	}

	// The audio clock runs ahead of the sound reaching the output device.
	// Map the scheduled click to the performance clock when the browser can.
	private outputDelay(context: AudioContext, time: number): number {
		const stamp = context.getOutputTimestamp?.();
		const renderDelay = time * 1000 - context.currentTime * 1000;
		if (stamp?.contextTime && stamp.performanceTime) {
			const deadline =
				stamp.performanceTime + time * 1000 - stamp.contextTime * 1000;
			return Math.ceil(Math.max(renderDelay, deadline - performance.now()));
		}
		const latency = (context.baseLatency ?? 0) + (context.outputLatency ?? 0);
		return Math.ceil(renderDelay + latency * 1000);
	}

	// Schedule on the audio clock. Skip missed beats after a throttled timer.
	private schedule(context: AudioContext): void {
		if (context !== this.context) return;
		const now = context.currentTime;
		const interval = this.clickInterval;
		const { beats: count, groupStarts } = this.meter;
		if (this.nextTime < now - 0.05 && !this.hasFinishedMeasure(count)) {
			const missed = Math.ceil((now - this.nextTime) / interval);
			this.nextTime += missed * interval;
			this.beat += missed;
			this.totalBeats += missed;
		}
		const finished = this.hasFinishedMeasure(count);
		if (finished && !this.loop) {
			// Let the final click ring for its full beat without queuing a downbeat.
			const remaining = this.outputDelay(context, this.nextTime);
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
			// The first click is tick 0. Musical beat numbers remain one-based for accents.
			const tick = this.totalBeats++;
			const timer = window.setTimeout(
				() => {
					this.indicatorTimers.delete(timer);
					if (finished) this.resetPrompts();
					if (this.indicator)
						this.indicator.textContent = String(
							this.sheet.words.length ? tick : beat - 1,
						);
					this.displayPrompt(tick);
				},
				this.outputDelay(context, time),
			);
			this.indicatorTimers.add(timer);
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
			this.hasAttribute("anticipation") &&
			!["1", "2"].includes(this.getAttribute("anticipation") ?? "")
		)
			return "Invalid anticipation. Choose 1 or 2 ticks.";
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
			!this.groupsField ||
			!this.accentField ||
			!this.anticipationMenu ||
			!this.unitMenu ||
			!this.signatureMenu ||
			!this.indicator ||
			!this.error
		)
			return;
		if (this.songTitle) this.songTitle.textContent = this.song;
		this.error.textContent =
			this.sheetError || this.attributeError() || this.groupsError;
		if (this.drawerError) this.drawerError.textContent = this.groupsError;
		const groups = this.meter.groups ?? "";
		if (!this.groupsError && this.groupsField.value !== groups)
			this.groupsField.value = groups;
		this.syncLoopButton();
		if (this.prompt) this.prompt.hidden = !this.sheet.words.length;
		for (const [key, field] of this.timingFields) {
			if (field.value !== String(this[key])) field.value = String(this[key]);
		}
		if (Number(this.tempoField.value) !== this.tempo)
			this.tempoField.value = String(this.tempo);
		if (Number(this.accentField.value) !== this.accentuation)
			this.accentField.value = String(this.accentuation);
		if (this.anticipationMenu.value !== String(this.anticipation))
			this.anticipationMenu.setAttribute("value", String(this.anticipation));
		this.unitMenu.dataset.tpTempoUnit = this.tempoUnit;
		const unitIndex = String(unitNames.indexOf(this.tempoUnit) + 1);
		if (this.unitMenu.value !== unitIndex)
			this.unitMenu.setAttribute("value", unitIndex);
		const index = this.signatures.indexOf(this.signatureLabel);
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
