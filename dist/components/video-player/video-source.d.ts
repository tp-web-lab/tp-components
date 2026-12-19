/**
 * @module components/video-player/video-source
 */
/** Playback provider, resolved URL and optional YouTube video identifier. */
export interface VideoSource {
    /** Playback implementation selected for this URL. */
    provider: "native" | "youtube";
    /** Resolved playback URL. */
    url: string;
    /** YouTube identifier when the source uses that provider. */
    videoId?: string;
}
/** Resolve native media URLs and the supported YouTube watch/share/embed URLs. */
export declare function parseVideoSource(src: string, base: string): VideoSource | null;
