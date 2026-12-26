/** Ordered prompts allow repeated words and an optional beat count per line. */
export type PromptSheet = {
    song?: string;
    tempo?: number;
    tempoUnit?: TempoUnit;
    signature?: Meter;
    accentuation?: number;
    start?: number;
    anticipation?: 1 | 2;
    increment?: number;
    fade?: number;
    gap?: number;
    loop?: boolean;
    words: {
        text: string;
        /** Delay before singing, or duration for a rest. */
        beats?: number;
    }[];
};
export type Meter = {
    signature: string;
    beats: number;
    denominator: number;
    groups?: string;
    groupStarts?: Set<number>;
};
/** Duration of one BPM pulse in whole notes. */
export declare const tempoUnits: {
    readonly "1/4": {
        readonly icon: "music-note-quarter";
        readonly en: "q";
        readonly fr: "n";
        readonly label: "Quarter";
        readonly duration: number;
    };
    readonly "3/8": {
        readonly icon: "music-note-quarter-dotted";
        readonly en: "dq";
        readonly fr: "np";
        readonly label: "Dotted quarter";
        readonly duration: number;
    };
    readonly "1/8": {
        readonly icon: "music-note-eighth";
        readonly en: "e";
        readonly fr: "c";
        readonly label: "Eighth";
        readonly duration: number;
    };
};
export type TempoUnit = keyof typeof tempoUnits;
export declare function isTempoUnit(value: string | null): value is TempoUnit;
/** One-based group starts, e.g. beats 1 and 4 for 5/4 (3+2). */
export declare function parseSignature(signature: string): Meter | undefined;
export declare function parseAccentuation(value: string | null): number | undefined;
export declare function positiveInteger(value: string | null): number | undefined;
/** Count-in, first offset and gap may all be zero. */
export declare function nonnegativeInteger(value: string | null): number | undefined;
/** A zero duration switches prompts instantly. */
export declare function fadeMilliseconds(value: string | null): number | undefined;
/** Parse the line-oriented format without treating repeated phrases as mapping keys. */
export declare function parsePrompts(source: string): PromptSheet;
