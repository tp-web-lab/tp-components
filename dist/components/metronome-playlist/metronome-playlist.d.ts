/** @module components/metronome-playlist */
/**
 * @tp-dependency tp-base
 * @summary Shared base class for tp-* components.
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
 * @tp-dependency tp-radio-list
 * @summary Transforms a list into a group of radio buttons.
 */
/**
 * @credit tp-utilities https://www.npmjs.com/package/@tp/tp-utilities
 * @summary Shared parsers, games and rendering utilities.
 */
import { type TpComponentStyle, TpRenderable } from "../base/base.js";
import "../icon-button/icon-button.js";
import "../metronome/metronome.js";
import "../radio-list/radio-list.js";
/**
 * The custom `<tp-metronome-playlist>` element lists songs from a directory and its subdirectories in one list for rehearsal with a metronome.
 *
 * @summary Lists songs from a directory and its subdirectories in one list for rehearsal with a metronome.
 * @tagname tp-metronome-playlist
 * @attr {number} anticipation = 2 - Override the gray preview duration in ticks (1 or 2).
 * @attr {string} dir-songs = "" - URL of the song directory.
 * @see tp-metronome-player - Browse folders and edit song files in a viewer.
 * @example
 * <tp-metronome-playlist dir-songs="/docs/components/metronome-player/examples/songs"></tp-metronome-playlist>
 */
export declare class TpMetronomePlaylist extends TpRenderable {
    protected static readonly componentStyle: TpComponentStyle;
    static get observedAttributes(): string[];
    private readonly metronome;
    private readonly previous;
    private readonly next;
    private readonly status;
    private request?;
    private songs;
    private paths;
    private choices?;
    /** Directory containing the songs. */
    get dirSongs(): string;
    set dirSongs(value: string);
    protected connectedCallback(): void;
    protected render(): void;
    /** @internal */
    disconnectedCallback(): void;
    protected attributeChangedCallback(name: string, previous: string | null, value: string | null): void;
    /** Refresh the directory and select the first song without starting playback. */
    reloadSongs(): Promise<void>;
    private showSongs;
    private syncNavigation;
    /** Load the preceding song in playlist order, stopping at the first song. */
    previousSong(): void;
    /** Load the following song, or the first song when none is selected. */
    nextSong(): void;
    /** Load a listed song by its path, such as /Practice/Verse.song, without starting playback. */
    openSong(path: string): void;
}
declare global {
    interface HTMLElementTagNameMap {
        "tp-metronome-playlist": TpMetronomePlaylist;
    }
}
