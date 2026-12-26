/** @module components/metronome-player */
/**
 * @tp-dependency tp-base
 * @summary Shared base class for tp-* components.
 */
/**
 * @tp-dependency tp-file-tree
 * @summary Displays an interactive file and folder tree.
 */
/**
 * @tp-dependency tp-metronome-viewer
 * @summary Lets you edit a prompt sheet and rehearse with a metronome.
 */
/**
 * @tp-dependency tp-sidebar
 * @summary Sidebar layout component.
 */
/**
 * @tp-dependency tp-splitter
 * @summary Splitter component with two resizable panels.
 */
/**
 * @credit tp-utilities https://www.npmjs.com/package/@tp/tp-utilities
 * @summary Shared parsers, games and rendering utilities.
 */
import { type TpComponentStyle, TpRenderable } from "../base/base.js";
import "../file-tree/file-tree.js";
import "../sidebar/sidebar.js";
/**
 * The custom `<tp-metronome-player>` element lets you browse a song directory and rehearse the selected song with a metronome.
 *
 * @summary Lets you browse a song directory and rehearse the selected song with a metronome.
 * @tagname tp-metronome-player
 * @attr {number} anticipation = 2 - Override the gray preview duration in ticks (1 or 2).
 * @attr {string} dir-songs = "" - URL of the song directory.
 * @attr {string} song = "" - Override the song title in the prompt sheet.
 * @attr {"1/4" | "3/8" | "1/8"} tempo-unit = "1/4" - Override the tempo unit in the prompt sheet.
 * @attr {number} accentuation = 0.5 - Relative volume of weak beats in a grouped meter.
 * @attr {boolean} readonly = false - Prevent source edits in the viewer.
 * @attr {string} src = "" - Initial source URL or comma-separated URLs.
 * @attr {string} value = "" - Initial prompt sheet text.
 * @attr {boolean} lite = false - Use compact viewer controls.
 * @attr {"default" | "lite" | "simple"} mode = "default" - Viewer presentation.
 * @attr {boolean} show-code = false - Open the source editor on load.
 * @cssprop [--tp-metronome-player-side-width=25%] Initial percentage of the player width reserved for the song tree.
 * @example
 * <tp-metronome-player dir-songs="/docs/components/metronome-player/examples/songs"></tp-metronome-player>
 */
export declare class TpMetronomePlayer extends TpRenderable {
    protected static readonly componentStyle: TpComponentStyle;
    static get observedAttributes(): string[];
    private readonly tree;
    private readonly viewer;
    private readonly status;
    private request?;
    private songs;
    private selected?;
    /** Directory containing the songs. */
    get dirSongs(): string;
    set dirSongs(value: string);
    protected connectedCallback(): void;
    protected render(): void;
    /** @internal */
    disconnectedCallback(): void;
    protected attributeChangedCallback(name: string, previous: string | null, value: string | null): void;
    private forward;
    private resetSelection;
    /** Load the directory again, discarding any older request. */
    reloadSongs(): Promise<void>;
    /** Open a listed song by its tree path, such as /Practice/Verse.song. */
    openSong(path: string): void;
}
declare global {
    interface HTMLElementTagNameMap {
        "tp-metronome-player": TpMetronomePlayer;
    }
}
