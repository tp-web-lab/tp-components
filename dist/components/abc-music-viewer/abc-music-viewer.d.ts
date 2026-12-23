/** @module components/abc-music-viewer
 * @summary Interactive ABC notation editor and score preview.
 */
/**
 * @tp-dependency tp-abc-music
 * @summary Sheet music from ABC notation with optional playback.
 */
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
import { TpMarkupViewer } from "../markup-viewer/markup-viewer.js";
import type { TpSaveImageFormat } from "../save-image/save-image.js";
import "../abc-music/abc-music.js";
type Output = "render" | "html";
/**
 * The custom `<tp-abc-music-viewer>` element provides an interactive ABC notation editor with a sheet music preview and optional playback.
 *
 * @summary Provides an interactive ABC notation editor with a sheet music preview and optional playback.
 * @tagname tp-abc-music-viewer
 * @accessibility The source panel exposes editable ABC notation alongside the rendered score.
 * @accessibilityresponsibility Include a description of the melody and a transcript of any lyrics.
 * @cssprop [--tp-abc-music-viewer-language-icon-size=1.5em] Size of the language icon in the viewer toolbar.
 * @cssprop [--tp-abc-music-viewer-language-help-width=min(34rem, 100vw)] Width of the ABC music cheat sheet.
 * @cssprop [--tp-abc-music-viewer-panel-gap=0] Space between viewer panels.
 * @cssprop [--tp-abc-music-viewer-panel-threshold=60rem] Width below which viewer panels stack.
 * @attr {boolean} readonly = false - Prevents source edits while keeping the viewer controls available.
 * @attr {boolean} lite = false - Uses the compact single-example viewer with rendered HTML output.
 * @attr {string} src = "" - Comma-separated URLs of external ABC example files.
 * @keyboard {Shift+Enter} Run the current source.
 * @attr {"default" | "lite" | "simple"} mode = "default" - Viewer presentation: full controls, compact controls, or only source editor and rendered output.
 * @attr {string} value = "" - ABC notation, taking precedence over an internal script.
 * @attr {boolean} play = false - Enable user-initiated playback.
 * @attr {boolean} cursor = false - Show a vertical cursor and highlight the sounding notes and their lyrics in the brand color during playback.
 * @attr {boolean} hide-measure = false - Hide the most recently completed measure during playback.
 * @attr {number} instrument = 0 - General MIDI program (0–127) used when the tune does not specify its own instrument.
 * @attr {number} transpose = 0 - Transpose the score and playback by a signed number of semitones (−48 to 48).
 * @attr {string} tablature = "none" - Show tablature for guitar, mandolin, violin, fiddle or string-quartet (four staves). Omit the attribute for notation only.
 * @attr {string} tune-id = "" - Select a tune by its ABC X: reference. Defaults to the first tune.
 * @example
 * <tp-abc-music-viewer play cursor value="X:1&#10;K:C&#10;C D E F G A B c|B A G F E D C2|&#10;w: c d e f g a b c b a g f e d c"></tp-abc-music-viewer>
 */
export declare class TpAbcMusicViewer extends TpMarkupViewer<Output> {
    protected readonly sourceLanguage = "abc";
    protected readonly viewerClassName = "tp-abc-music-viewer";
    protected readonly outputModes: readonly [{
        readonly value: "render";
        readonly label: "Score";
    }, {
        readonly value: "html";
        readonly label: "Generated HTML";
    }];
    private preview?;
    protected configureControls(): void;
    /** Open the ABC notation reference and sample tunes alongside the editor. */
    showLanguageHelp(): void;
    static get observedAttributes(): string[];
    /** Initial ABC text. Use getValue() to read the current editor buffer. */
    get value(): string;
    set value(text: string);
    /** Enables playback. */
    get play(): boolean;
    set play(v: boolean);
    /** Show a vertical cursor and highlight the sounding notes and their lyrics in the brand color during playback. */
    get cursor(): boolean;
    set cursor(v: boolean);
    /** Hide the most recently completed measure during playback. */
    get hideMeasure(): boolean;
    set hideMeasure(v: boolean);
    /** General MIDI program (0–127) used when the tune does not specify its own instrument. */
    get instrument(): number;
    set instrument(v: number);
    /** Transpose the score and playback by a signed number of semitones (−48 to 48). */
    get transpose(): number;
    set transpose(v: number);
    /** Show tablature for guitar, mandolin, violin, fiddle or string-quartet (four staves). Omit the attribute for notation only. */
    get tablature(): string;
    set tablature(v: string);
    /** Select a tune by its ABC X: reference. Defaults to the first tune. */
    get tuneId(): string;
    set tuneId(v: string);
    /** Save the currently rendered score as SVG, PNG or WebP. */
    saveImage(format?: TpSaveImageFormat): Promise<void>;
    /** Save the currently rendered tune as a WAV recording. */
    saveAudio(): Promise<boolean>;
    /** Save the currently rendered tune as a Standard MIDI File. */
    saveMidi(): Promise<void>;
    protected attributeChangedCallback(name: string): void;
    private copyOption;
    protected readInlineSource(): {
        label: string;
        source: string;
        context: undefined;
    };
    protected loadExamples(): Promise<import("../markup-viewer/markup-viewer.js").MarkupViewerExample<undefined>[]>;
    protected createExternalContext(): undefined;
    protected disposeViewer(): void;
    protected renderOutput(source: string, mode: Output, container: HTMLElement): Promise<void>;
}
declare global {
    interface HTMLElementTagNameMap {
        "tp-abc-music-viewer": TpAbcMusicViewer;
    }
}
export {};
