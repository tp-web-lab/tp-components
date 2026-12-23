/** @internal Other audio paths retain ordinary recording playback. */
export declare function noteFilename(audio: string): string | undefined;
/** @internal A RIFF extension preserves the provenance when the file is published. */
export declare function stampWave(wave: Blob, key: string): Promise<Blob>;
/** @internal Resolve a Beamer narration from the published WAV, browser cache or local model. */
export declare function narrationWave(audio: string, text: string, lang: string, voice: string, rate: number, signal: AbortSignal): Promise<Blob>;
