/**
 * @module components/audio-playlist
 * @summary Plays a list of audio tracks sequentially or in shuffled order.
 */
/**
 * @tp-dependency tp-base
 * @summary Shared base class for tp-* components.
 */
/**
 * @tp-dependency tp-button-group
 * @summary Button group component for organizing multiple buttons.
 */
/**
 * @tp-dependency tp-icon-button
 * @summary Accessible icon button component.
 */
/**
 * @tp-dependency tp-typewriting
 * @summary Progressively reveals text one letter or one word at a time.
 */
/**
 * @credit tp-utilities https://www.npmjs.com/package/@tp/tp-utilities
 * @summary Shared parsers, games and rendering utilities.
 */
import { type TpComponentStyle, TpRenderable } from "../base/base.js";
import "../icon-button/icon-button.js";
import "../button-group/button-group.js";
import "../typewriting/typewriting.js";
/**
 * The custom `<tp-audio-playlist>` element provides an audio playlist with playback controls and an elapsed-time seek bar.
 *
 * @summary Provides an audio playlist with playback controls and an elapsed-time seek bar.
 * @tagname tp-audio-playlist
 * @cssprop [--tp-audio-playlist-title-delay=1500] Delay in milliseconds before the track title animation starts or repeats.
 * @cssprop [--tp-audio-playlist-progress=0%] Filled portion of the playback or volume slider track. Each slider sets its own percentage from the current playback position or volume.
 * @attr {boolean} random = false - Shuffle tracks without repetition; changing this attribute preserves the current track.
 * @attr {string} src = "" - HTML file containing a ul or ol playlist; overrides inline content. Track URLs resolve relative to the file.
 *  @accessibility Preserves list semantics and keyboard-operable track links, marks the current track with aria-current, and announces status changes.
 * @accessibilityresponsibility Supply meaningful track titles and transcripts for spoken content.
 * @example
 * <tp-audio-playlist>
 * <ol>
 * <li>
 * <a href="/docs/components/audio-playlist/examples/track-1.wav">Morning melody</a>
 * </li>
 * <li>
 * <a href="/docs/components/audio-playlist/examples/track-2.wav">Evening melody</a>
 * </li>
 * </ol>
 * </tp-audio-playlist>
 */
export declare class TpAudioPlaylist extends TpRenderable {
    protected static readonly componentStyle: TpComponentStyle;
    private togglePlaybackAction;
    private toggleMuteAction;
    static get observedAttributes(): string[];
    private audio;
    private status;
    private transport;
    private playback;
    private muteButton;
    private position;
    private volumeControl;
    private timeLabel;
    private trackTitle;
    private modes;
    private previous;
    private next;
    private tracks;
    private order;
    private current;
    private generation;
    private remoteList;
    private request;
    private sourceGeneration;
    private loading;
    private hiddenLists;
    private observer;
    get src(): string;
    set src(value: string);
    private get scriptSource();
    private syncInlineVisibility;
    private loadSource;
    private onClick;
    protected connectedCallback(): void;
    disconnectedCallback(): void;
    protected attributeChangedCallback(name: string): void;
    protected render(): void;
    private renderTransport;
    private updateTransport;
    private refresh;
    private reorder;
    /** Selects a track by zero-based source order and optionally starts playback. Invalid indices leave playback unchanged. */
    selectTrack(index: number, play?: boolean): void;
    private move;
    private select;
    private message;
    private update;
    /** Pauses or resumes the current track. */
    togglePlayback(): Promise<void>;
    /** Mutes or restores the current audio. */
    toggleMute(): Promise<void>;
    /** Starts the playlist from the beginning, optionally in shuffled order. */
    play(random?: boolean): void;
    /** Plays the preceding track in the current order. */
    previousTrack(): void;
    /** Plays the following track in the current order. */
    nextTrack(): void;
}
