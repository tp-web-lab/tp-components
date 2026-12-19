/** @module components/markup-multi-slides/slide-playback */
import type { TpTextToSpeech } from "../text-to-speech/text-to-speech.js";
/** Source of automatic slide advance: narration, timing or disabled. */
export type SlideAutoMode = "" | "notes" | "timing";
/** Current transport state of automatic slide playback. */
export type SlidePlaybackState = "stopped" | "playing" | "paused";
type AdvanceResult = "step" | "slide" | "end";
/** Coordinates one presentation's clock and current speaker notes. */
export declare class SlidePlayback {
    private readonly advance;
    private readonly changed;
    private readonly restartNotes;
    /** Current playback state reported to the slide controls. */
    state: SlidePlaybackState;
    private mode;
    private duration;
    private page;
    private waitingPage;
    private reader;
    private ready;
    private narrated;
    private timer;
    private remaining;
    private startedAt;
    private commanding;
    /** Connects playback to slide navigation and state-change notifications. */
    constructor(advance: () => AdvanceResult, changed: () => void, restartNotes?: () => void);
    /** Updates the auto-advance mode and slide duration. */
    configure(mode: SlideAutoMode, duration: number): void;
    /** Synchronizes playback with the displayed slide and its narration reader. */
    sync(page: Element | null, reader: TpTextToSpeech | null, ready: boolean): void;
    /** Starts or resumes automatic slide advance for the configured mode. */
    play(): void;
    /** Suspends playback until it is resumed or stopped. */
    pause(): void;
    /** Stops playback and clears the pending slide advance. */
    stop(): void;
    /** Stops playback and detaches the narration reader. */
    dispose(): void;
    private run;
    private next;
    private clearTimer;
    private releaseReader;
    private listenReader;
    private trigger;
    private readyReader;
    private endReader;
    private startReader;
    private pauseReader;
    private resumeReader;
    private stopReader;
}
export {};
