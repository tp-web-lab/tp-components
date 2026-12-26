/** @module components/metronome-viewer */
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
import { TpGraphicViewer } from "../markup-viewer/graphic-viewer.js";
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
export declare class TpMetronomeViewer extends TpGraphicViewer {
    protected readonly viewerClassName = "tp-metronome-viewer";
    protected readonly rendererTag = "tp-metronome";
    protected get sourceLabel(): string;
    protected readonly options: string[];
    static get observedAttributes(): string[];
    private loadButton?;
    private fileInput?;
    private revision;
    protected attributeChangedCallback(name: string): void;
    protected disposeViewer(): void;
    protected setContent(renderer: HTMLElement, source: string): void;
    protected configureControls(controls: HTMLElement): void;
    /** Save the current editor text, including changes not yet applied to the preview. */
    saveAs(): Promise<void>;
    /** Open the text file chooser or read a supplied .song or legacy .txt file and refresh the preview. */
    load(file?: File): Promise<void>;
    /** Open the prompt sheet syntax reference. */
    showLanguageHelp(): void;
}
declare global {
    interface HTMLElementTagNameMap {
        "tp-metronome-viewer": TpMetronomeViewer;
    }
}
