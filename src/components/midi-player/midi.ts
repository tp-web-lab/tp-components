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
interface Event {
	tick: number;
	status: number;
	a: number;
	b: number;
}

class Reader {
	private offset = 0;
	constructor(private bytes: Uint8Array) {}
	get remaining() {
		return this.bytes.length - this.offset;
	}
	take(size: number) {
		if (size > this.remaining) throw Error("Truncated MIDI file.");
		const start = this.offset;
		this.offset += size;
		return this.bytes.subarray(start, this.offset);
	}
	byte() {
		const n = this.bytes[this.offset++];
		if (n === undefined) throw Error("Truncated MIDI event.");
		return n;
	}
	integer(count: number) {
		let value = 0;
		for (let i = 0; i < count; i++) value = value * 256 + this.byte();
		return value;
	}
	variable() {
		let value = 0;
		for (let i = 0; i < 4; i++) {
			const byte = this.byte();
			value = value * 128 + (byte & 127);
			if (byte < 128) return value;
		}
		throw Error("Invalid MIDI event length.");
	}
	chunk(tag: string) {
		if (String.fromCharCode(...this.take(4)) !== tag)
			throw Error("Invalid MIDI file header or track.");
		return new Reader(this.take(this.integer(4)));
	}
}

function track(reader: Reader, events: Event[]) {
	let tick = 0,
		running = 0;
	while (reader.remaining) {
		tick += reader.variable();
		const byte = reader.byte();
		const status = byte < 128 ? running : byte;
		if (status === 0xff) {
			const type = reader.byte();
			const size = reader.variable();
			if (type === 0x51 && size === 3) {
				const tempo = reader.integer(3);
				if (!tempo) throw Error("Invalid MIDI tempo.");
				events.push({ tick, status, a: tempo, b: 0 });
			} else reader.take(size);
			if (type === 0x2f) break;
		} else if (status === 0xf0 || status === 0xf7) {
			reader.take(reader.variable());
			running = 0;
		} else {
			if (!status || status >= 0xf0) throw Error("Invalid MIDI status.");
			running = status;
			const a = byte < 128 ? byte : reader.byte();
			const b = status >= 0xc0 && status < 0xe0 ? 0 : reader.byte();
			if (a >= 128 || b >= 128) throw Error("Invalid MIDI data byte.");
			events.push({ tick, status, a, b });
		}
	}
	return tick;
}

/** Merge simultaneous tracks and convert ticks to seconds using the file's tempo map. */
export function parseMidi(bytes: Uint8Array) {
	const reader = new Reader(bytes);
	const header = reader.chunk("MThd");
	const format = header.integer(2),
		tracks = header.integer(2),
		division = header.integer(2);
	if (format > 1 || !tracks || (format === 0 && tracks !== 1))
		throw Error("Expected a format 0 or 1 MIDI file.");
	if (!division || division >= 0x8000)
		throw Error("Expected ticks per quarter note (PPQ).");
	const events: Event[] = [];
	let last = 0;
	for (let t = 0; t < tracks; t++)
		last = Math.max(last, track(reader.chunk("MTrk"), events));
	events.sort((a, b) => a.tick - b.tick);
	const notes: MidiNote[] = [];
	const channels = Array.from({ length: 16 }, () => ({
		program: 0,
		pedal: false,
		held: new Map<number, MidiNote>(),
		released: new Set<MidiNote>(),
	}));
	let tick = 0,
		time = 0,
		tempo = 500000;
	function advance(next: number) {
		time += ((next - tick) * tempo) / (division * 1000000);
		tick = next;
	}
	for (const event of events) {
		advance(event.tick);
		const { status, a, b } = event;
		if (status === 0xff) {
			tempo = a;
			continue;
		}
		const index = status & 15;
		const channel = channels[index];
		if (!channel) continue;
		const kind = status >> 4;
		if (kind === 12) channel.program = a;
		if (kind === 11) {
			if (a === 64 || a === 121) channel.pedal = a === 64 && b >= 64;
			if (a === 120 || a === 123) {
				for (const note of channel.held.values()) note.end = time;
				channel.held.clear();
			}
			if (!channel.pedal || a === 120 || a === 123) {
				for (const note of channel.released) note.end = time;
				channel.released.clear();
			}
		}
		if (kind !== 8 && kind !== 9) continue;
		const current = channel.held.get(a);
		if (current) {
			if (channel.pedal) channel.released.add(current);
			else current.end = time;
			channel.held.delete(a);
		}
		if (kind === 9 && b) {
			const note = {
				pitch: a,
				start: time,
				end: Infinity,
				volume: b,
				instrument: index === 9 ? 128 : channel.program,
			};
			channel.held.set(a, note);
			notes.push(note);
		}
	}
	advance(last);
	for (const note of notes) note.end = Math.min(time, note.end);
	const playable = notes.filter((note) => note.end > note.start);
	if (!playable.length) throw Error("No playable notes in this MIDI file.");
	return { notes: playable, duration: time };
}
