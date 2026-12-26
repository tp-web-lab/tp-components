/** @module components/metronome-viewer */
// tp-docgen:dependencies:start
/**
 * @tp-dependency tp-base
 * @summary Shared base class for tp-* components.
 */
/**
 * @tp-dependency tp-divider
 * @summary Visual separator for menus, dropdowns, toolbars, and layouts.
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
 * @tp-dependency tp-metronome
 * @summary Plays regular clicks with an accented first beat.
 */
/**
 * @tp-dependency tp-switcher
 * @summary Switches between horizontal and vertical layouts based on available space.
 */
/**
 * @tp-dependency tp-toolbar
 * @summary Sticky toolbar with start / center / end sections,
 */
/**
 * @credit tp-utilities https://www.npmjs.com/package/@tp/tp-utilities
 * @summary Shared parsers, games and rendering utilities.
 */
// tp-docgen:dependencies:end

import { chooseSaveTarget, saveBlob } from "../../utilities/save-file.js";
import { TpGraphicViewer } from "../markup-viewer/graphic-viewer.js";
import {
	configureLanguageHelp,
	showViewerLanguageHelp,
} from "../markup-viewer/language-help.js";
import { type MetronomeSetting, TpMetronome } from "../metronome/metronome.js";
import { syncSetting } from "./sync-setting.js";

const help = `
<article>
<h3>Prompt sheet</h3>
<pre><code>song: Rehearsal
tempo: 120 n
signature: 5/4 (3+2)
accentuation: 0.5
start: 10
anticipation: 2
increment: 5
fade: 500
gap: 1
loop: false
words:
  First verse: 0
  Chorus: 8</code></pre>
<p>After the tempo, use <code>q</code> or <code>n</code> for a quarter, <code>dq</code> or <code>np</code> for a dotted quarter, and <code>e</code> or <code>c</code> for an eighth. For example, <code>tempo: 60 np</code> counts 60 dotted quarters per minute.</p>
<p>Alternatively, choose <code>tempo-unit: 1/4</code> (quarter, default), <code>3/8</code> (dotted quarter) or <code>1/8</code> (eighth). In 6/8 at 60 dotted quarters per minute, three clicks take one second. The first click is tick 0. <code>start</code> counts full ticks before singing (default: two measures). Set <code>start: 0</code> for no count-in. The words appear in gray <code>anticipation</code> ticks earlier (1 or 2, default 2) and switch to the normal text color on the singing beat.</p>
<p>In <code>5/4 (3+2)</code>, beat 1 has the strongest, brightest click and beat 4 has a secondary accent. Set <code>accentuation</code> from 0 (silent) to 1 (normal) for other beats. The default is 0.5. In Settings, enter <code>3+2</code> in Groups without parentheses. Clear the field for ordinary playback.</p>
<p>Each line below <code>words</code> is one phrase. The first phrase defaults to offset 0. Each later number counts beats from the previous singing onset to this one. Omit it to use <code>increment</code> (one measure by default).</p>
<p>Use <code>: 5</code> for five beats without singing or <code>:</code> for the default number of beats. The clicks continue.</p>
<p>Set <code>fade</code> for the fade-out in milliseconds and <code>gap</code> in beats with no visible prompt. Enable <code>loop</code> to repeat from the count-in.</p>
<p>Choose Run to apply editor changes. Open the Settings drawer next to Play. Changes apply immediately. Show tick displays the song tick from zero, or the tick within the measure without lyrics. During playback, BPM, Unit, Signature, Groups, Accentuation, Anticipation, Start, Increment, Fade, Gap and Loop update the editable source automatically. Choose Save as to keep your changes.</p>
</article>`;

/**
 * The custom `<tp-metronome-viewer>` element lets you edit a prompt sheet and rehearse with a metronome.
 *
 * @summary Lets you edit a prompt sheet and rehearse with a metronome.
 * @tagname tp-metronome-viewer
 * @accessibility The editable source provides a text alternative to the preview.
 * @accessibilityresponsibility Explain the significant features of the result in adjacent text.
 * @cssprop [--tp-metronome-viewer-language-icon-size=1.5em] Toolbar icon size.
 * @cssprop [--tp-metronome-viewer-language-help-width=min(34rem, 100vw)] Width of the syntax cheat sheet.
 * @cssprop [--tp-metronome-viewer-panel-gap=0] Space between the editor and preview.
 * @cssprop [--tp-metronome-viewer-panel-threshold=60rem] Width below which panels stack.
 * @attr {number} anticipation = 2 - Override the gray preview duration in ticks (1 or 2).
 * @attr {string} song = "" - Override the song title in the prompt sheet.
 * @attr {"1/4" | "3/8" | "1/8"} tempo-unit = "1/4" - Override the tempo unit in the prompt sheet.
 * @attr {number} accentuation = 0.5 - Relative volume of weak beats in a grouped meter, from 0 (silent) to 1 (normal).
 * @attr {boolean} readonly = false - Prevents source edits while keeping the viewer controls available.
 * @attr {string} src = "" - Comma-separated URLs of source files.
 * @attr {string} value = "" - Initial source text.
 * @attr {boolean} lite = false - Use compact controls.
 * @attr {"default" | "lite" | "simple"} mode = "default" - Viewer presentation.
 * @attr {boolean} show-code = false - Open the source editor on load.
 * @keyboard {Shift+Enter} Run the current source.
 * @example
 * <tp-metronome-viewer show-code src="/docs/components/metronome/examples/prompts.song"></tp-metronome-viewer>
 */
export class TpMetronomeViewer extends TpGraphicViewer {
	protected readonly viewerClassName = "tp-metronome-viewer";
	protected readonly rendererTag = "tp-metronome";
	protected override get sourceLabel() {
		return "Metronome";
	}

	protected readonly options = [
		"accentuation",
		"tempo-unit",
		"song",
		"anticipation",
	];
	static override get observedAttributes() {
		return [
			...TpGraphicViewer.observedAttributes,
			"song",
			"accentuation",
			"tempo-unit",
			"anticipation",
		];
	}
	private loadButton?: HTMLElement;
	private fileInput?: HTMLInputElement;

	private revision = 0;

	protected override attributeChangedCallback(name: string) {
		super.attributeChangedCallback(name);
		if (name === "readonly")
			this.loadButton?.toggleAttribute("disabled", this.readonly);
	}

	protected override disposeViewer() {
		super.disposeViewer();
		this.revision++;
	}

	protected override setContent(renderer: HTMLElement, source: string) {
		super.setContent(renderer, source);
		if (!(renderer instanceof TpMetronome)) return;
		renderer.addEventListener("tp-metronome-change", (event) => {
			if (
				this.readonly ||
				!this.contains(renderer) ||
				event.target !== renderer
			)
				return;
			const { name } = (event as CustomEvent<{ name: MetronomeSetting }>)
				.detail;
			this.syncPreviewSource(syncSetting(this.getValue(), name, renderer));
		});
	}

	protected override configureControls(controls: HTMLElement) {
		configureLanguageHelp(this, "Metronome cheat sheet", () =>
			this.showLanguageHelp(),
		);
		const input = document.createElement("input");
		input.type = "file";
		input.accept = ".song,.txt";
		input.hidden = true;
		this.fileInput = input;
		const message = document.createElement("span");
		message.setAttribute("role", "alert");

		const perform = (action: Promise<void>) => {
			message.textContent = "";
			void action.catch((error: unknown) => {
				message.textContent =
					error instanceof Error ? error.message : String(error);
			});
		};
		input.addEventListener("change", () => {
			const file = input.files?.[0];
			input.value = "";
			if (file) perform(this.load(file));
		});
		const button = (
			name: string,
			label: string,
			action: () => Promise<void>,
		) => {
			const control = document.createElement("tp-icon-button");
			control.setAttribute("name", name);
			control.setAttribute("label", label);
			control.setAttribute("size", "s");
			control.title = label;
			control.addEventListener("click", () => perform(action()));
			return control;
		};
		this.loadButton = button("file-download", "Load", () => this.load());
		this.loadButton.toggleAttribute("disabled", this.readonly);
		controls.append(
			button("file-upload-as", "Save as", () => this.saveAs()),
			this.loadButton,
			input,
			message,
		);
	}

	/** Save the current editor text, including changes not yet applied to the preview. */
	public async saveAs(): Promise<void> {
		const source = this.getValue();
		const target = await chooseSaveTarget({
			suggestedName: "metronome.song",
			description: "Metronome prompt sheet",
			extension: ".song",
			mimeType: "text/plain",
		});
		if (target)
			await saveBlob(
				new Blob([source], { type: "text/plain;charset=utf-8" }),
				target,
			);
	}

	/** Open the text file chooser or read a supplied .song or legacy .txt file and refresh the preview. */
	public async load(file?: File): Promise<void> {
		if (this.readonly) return;
		if (!file) {
			this.fileInput?.click();
			return;
		}
		if (!/\.(?:song|txt)$/i.test(file.name))
			throw new Error("Choose a .song or .txt file.");
		const revision = ++this.revision;
		const source = await file.text();
		if (this.readonly || this.revision !== revision) return;
		await this.setValue(source);
	}

	/** Open the prompt sheet syntax reference. */
	public showLanguageHelp(): void {
		showViewerLanguageHelp(this, help);
	}
}
if (!customElements.get("tp-metronome-viewer"))
	customElements.define("tp-metronome-viewer", TpMetronomeViewer);
declare global {
	interface HTMLElementTagNameMap {
		"tp-metronome-viewer": TpMetronomeViewer;
	}
}
