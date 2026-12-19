/**
 * @module components/speech-to-text/speech-recognition-types
 */
/** Minimal recognition result contract, including interim hypotheses. */
export interface RecognitionResult {
    /** Whether the recognition engine has finalized this transcript. */
    readonly isFinal: boolean;
    /** Alternative transcript at the given rank, with the most likely alternative first. */
    readonly [index: number]: {
        readonly transcript: string;
    };
}
/** Browser result event: results contains the complete current session. */
export interface RecognitionResultEvent extends Event {
    /** Recognition results delivered with the event. */
    readonly results: ArrayLike<RecognitionResult>;
}
/** Browser recognition error code. */
export interface RecognitionErrorEvent extends Event {
    /** Error code reported by the speech recognition engine. */
    readonly error: string;
}
/** Standard or prefixed browser recognition engine. */
export interface RecognitionEngine extends EventTarget {
    /** Language tag requested for speech recognition. */
    lang: string;
    /** Whether recognition continues after a phrase. */
    continuous: boolean;
    /** Whether the engine reports provisional transcripts. */
    interimResults: boolean;
    /** Starts listening for speech. */
    start(): void;
    /** Stops listening and allows final recognition results to arrive. */
    stop(): void;
    /** Cancels recognition immediately. */
    abort(): void;
}
/** Constructor exposed by supporting browsers. */
export type RecognitionConstructor = new () => RecognitionEngine;
