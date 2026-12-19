/**
 * @module utilities/browser-and-media/youtube-player
 * @summary Loading and control of the YouTube IFrame Player API.
 */
/** Minimal types for the official YouTube IFrame Player API. */
export interface YouTubePlayer {
    /** Starts or resumes video playback. */
    playVideo(): void;
    /** Pauses video playback. */
    pauseVideo(): void;
    /** Seeks to the specified time in seconds, optionally allowing a request for unbuffered content. */
    seekTo(seconds: number, allowSeekAhead: boolean): void;
    /** Returns the current playback position in seconds. */
    getCurrentTime(): number;
    /** Returns the duration of the video in seconds. */
    getDuration(): number;
    /** Returns the YouTube player state code. */
    getPlayerState(): number;
    /** Mutes the player's audio. */
    mute(): void;
    /** Restores the player's audio. */
    unMute(): void;
    /** Returns the iframe containing the player. */
    getIframe(): HTMLIFrameElement;
    /** Removes the player and its iframe. */
    destroy(): void;
}
/** Event delivered by the YouTube IFrame Player API. */
export interface YouTubePlayerEvent {
    /** Player that emitted the event. */
    target: YouTubePlayer;
    /** Numeric state or error code for events that supply one. */
    data?: number;
}
/** Browser API exposed after the YouTube player script loads. */
export interface YouTubeAPI {
    /** Constructs a player on the given element with the supplied settings and callbacks. */
    Player: new (element: HTMLElement, options: {
        videoId?: string;
        width?: string;
        height?: string;
        playerVars?: Record<string, string | number>;
        events: {
            onReady(event: YouTubePlayerEvent): void;
            onStateChange(event: YouTubePlayerEvent): void;
            onError(event: YouTubePlayerEvent): void;
            onAutoplayBlocked(event: YouTubePlayerEvent): void;
        };
    }) => YouTubePlayer;
}
declare global {
    interface Window {
        YT?: YouTubeAPI;
        onYouTubeIframeAPIReady?: () => void;
    }
}
/** Load the shared YouTube API once; failed requests can be retried. */
export declare function loadYouTubeAPI(): Promise<YouTubeAPI>;
