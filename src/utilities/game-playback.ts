/**
 * @module utilities/games/game-playback
 * @summary Interactive playback of puzzle solution steps.
 */

const rates = [0.8, 1, 2, 4, 8, 16];
/** Builds the solution toolbar and live frame description for a puzzle. */
export function playbackMarkup(
	game: "binary" | "sudoku" | "yakazu",
	id: number,
) {
	const button = (action: string, name: string, label: string) =>
		`<tp-icon-button section="start" data-playback="${action}" name="${name}" label="${label}" title="${label}" disabled></tp-icon-button>`;
	return `<tp-toolbar class="tp-${game}-playback tp-toolbar-embedded" aria-label="Solution playback">
 ${button("restart", "chevron-left-first", "Back to beginning")}${button("previous", "previous", "Previous frame")}${button("next", "next", "Next frame")}
 <input section="start" id="${game}-speed-${id}" type="range" title="Speed" aria-label="Speed" min="0" max="5" value="1" aria-valuetext="1×"><span section="start" data-rate>1×</span>
 ${button("play", "play", "Play")}${button("pause", "pause", "Pause")}
 </tp-toolbar><output data-playback-frame class="tp-${game}-frame" aria-live="polite"></output>`;
}

/** Controls frame-by-frame or timed playback of a sequence of puzzle moves. */
export class GamePlayback<T> {
	private frame = 0;
	private timer: ReturnType<typeof setTimeout> | undefined;
	private readonly slider: HTMLInputElement;
	private readonly buttons: NodeListOf<HTMLElement>;
	private readonly output: HTMLElement;
	private readonly rateLabel: HTMLElement;
	/** Connects the host's playback controls to the move sequence and rendering callbacks. */
	constructor(
		host: HTMLElement,
		private readonly moves: T[],
		private readonly draw: (moves: T[]) => void,
		private readonly describe: (move: T) => string,
		private readonly duration?: (move: T) => number,
	) {
		this.buttons = host.querySelectorAll("[data-playback]");
		const slider = host.querySelector<HTMLInputElement>(
			"input[type=range][title=Speed]",
		);
		const output = host.querySelector<HTMLElement>("[data-playback-frame]");
		const rateLabel = host.querySelector<HTMLElement>("[data-rate]");
		if (!slider || !output || !rateLabel)
			throw new Error("Missing playback controls.");
		this.rateLabel = rateLabel;
		this.slider = slider;
		this.output = output;
		this.slider.oninput = () =>
			this.setSpeed(rates[this.slider.valueAsNumber] ?? 1);
		for (const btn of this.buttons)
			btn.onclick = () => this.activate(btn.dataset.playback ?? "");

		this.sync();
	}
	/** Updates the playback multiplier and its displayed value. */
	setSpeed(rate: number): void {
		const index = rates.indexOf(rate);
		if (index < 0) throw new RangeError("Choose 0.8, 1, 2, 4, 8 or 16.");
		this.slider.value = String(index);
		this.slider.setAttribute("aria-valuetext", `${rate}×`);
		this.rateLabel.textContent = `${rate}×`;
		if (this.timer !== undefined) this.schedule();
	}
	/** Invokes a playback command if its control is enabled. */
	activate(action: string): void {
		const button = Array.from(this.buttons).find(
			(btn) => btn.dataset.playback === action,
		);
		if (button && !button.hasAttribute("disabled")) this.command(action);
	}
	/** Whether the player can step back one frame. */
	get canPrevious() {
		return this.frame > 0;
	}
	/** Whether the player can advance one frame. */
	get canNext() {
		return this.frame < this.moves.length;
	}
	/** Cancels timed playback at the current frame. */
	stop() {
		clearTimeout(this.timer);
		this.timer = undefined;
	}
	private schedule() {
		this.stop();
		const current = this.moves[this.frame - 1];
		const delay =
			current !== undefined && this.duration ? this.duration(current) : 1700;
		if (this.canNext)
			this.timer = setTimeout(
				() => this.command("play"),
				delay / (rates[this.slider.valueAsNumber] ?? 1),
			);
	}
	/** Applies a transport command and updates the board and controls. */
	command(action: string) {
		this.stop();
		if (action === "restart") this.frame = 0;
		if (action === "end") this.frame = this.moves.length;
		if (action === "previous" && this.canPrevious) this.frame--;
		if ((action === "next" || action === "play") && this.canNext) this.frame++;
		if (action === "play") this.schedule();
		if (action !== "pause") this.draw(this.moves.slice(0, this.frame));
		this.sync();
	}
	private sync() {
		const disabled: Record<string, boolean> = {
			restart: !this.canPrevious,
			previous: !this.canPrevious,
			next: !this.canNext,
			play: !this.canNext || this.timer !== undefined,
			pause: this.timer === undefined,
		};
		for (const btn of this.buttons) {
			btn.toggleAttribute(
				"disabled",
				disabled[btn.dataset.playback ?? ""] ?? true,
			);
		}
		const last = this.moves[this.frame - 1];
		this.output.textContent = last
			? `Step ${this.frame} of ${this.moves.length}. ${this.describe(last)}`
			: `Step 0 of ${this.moves.length}.`;
	}
}
