/** @internal Voice IDs correspond to the style files distributed with Kokoro. */
export declare function kokoroVoices(language: string): {
    name: string;
    lang: string;
}[];
/** @internal Serialize access to the shared phonemizer and WASM session. */
export declare function synthesizeKokoro(text: string, language: string, voice: string, speed: number, signal: AbortSignal): Promise<Blob>;
export declare function wave(chunks: Float32Array[]): Blob;
