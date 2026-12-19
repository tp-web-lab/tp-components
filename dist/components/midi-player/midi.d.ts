/** @module components/midi-player/midi
 * @summary Standard MIDI file decoding and tempo-aware note timing.
 */
export interface MidiNote {
    start: number;
    end: number;
    pitch: number;
    volume: number;
    instrument: number;
}
/** Merge simultaneous tracks and convert ticks to seconds using the file's tempo map. */
export declare function parseMidi(bytes: Uint8Array): {
    notes: MidiNote[];
    duration: number;
};
