/** @module components/abc-music/wav */

/** Encode a Web Audio buffer as interleaved little-endian 16-bit PCM. */
export function encodeWav(audio: AudioBuffer): Blob {
	const channels = Array.from({ length: audio.numberOfChannels }, (_, i) =>
		audio.getChannelData(i),
	);
	const frameBytes = 2 * channels.length;
	const dataBytes = audio.length * frameBytes;
	const bytes = new Uint8Array(44 + dataBytes);
	const view = new DataView(bytes.buffer);
	bytes.set(new TextEncoder().encode("RIFF"), 0);
	view.setUint32(4, 36 + dataBytes, true);
	bytes.set(new TextEncoder().encode("WAVEfmt "), 8);
	view.setUint32(16, 16, true);
	view.setUint16(20, 1, true);
	view.setUint16(22, channels.length, true);
	view.setUint32(24, audio.sampleRate, true);
	view.setUint32(28, audio.sampleRate * frameBytes, true);
	view.setUint16(32, frameBytes, true);
	view.setUint16(34, 16, true);
	bytes.set(new TextEncoder().encode("data"), 36);
	view.setUint32(40, dataBytes, true);
	let offset = 44;
	for (let i = 0; i < audio.length; i++) {
		for (const channel of channels) {
			const sample = Math.max(-1, Math.min(1, channel[i] ?? 0));
			view.setInt16(
				offset,
				Math.round(sample * (sample < 0 ? 32768 : 32767)),
				true,
			);
			offset += 2;
		}
	}
	return new Blob([bytes], { type: "audio/wav" });
}
