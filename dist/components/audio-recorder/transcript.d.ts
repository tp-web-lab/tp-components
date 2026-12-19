/**
 * @module components/audio-recorder/transcript
 */
/** One optional transcription session; recording remains independent of recognition. */
export declare class AudioTranscript {
    private readonly host;
    private readonly report;
    private engine;
    private stopping;
    /** Connects recognition output and status reporting to the recorder host. */
    constructor(host: HTMLElement, report: (message: string) => void);
    /** Explains the temporary Safari-only policy without blocking audio recording. */
    checkBrowser(): boolean;
    /** Starts a fresh transcription session and reports recognition availability. */
    start(): void;
    /** Clears the configured destination and ignores late recognition results. */
    clear(): void;
    /** Requests a graceful stop so recognition can deliver final results. */
    stop(): void;
    /** Cancels recognition and releases the current recognition engine. */
    abort(): void;
}
