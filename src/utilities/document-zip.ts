/**
 * @module utilities/document-zip
 * @summary ZIP32 writer for UTF-8 document paths and binary resources.
 */

const crcTable = Uint32Array.from({ length: 256 }, (_, value) => {
	for (let bit = 0; bit < 8; bit++)
		value = (value >>> 1) ^ (value & 1 ? 0xedb88320 : 0);
	return value;
});

/** Use raw DEFLATE where supported and store incompressible files unchanged. */
async function compress(bytes: Uint8Array<ArrayBuffer>) {
	if (
		bytes.length < 128 ||
		typeof CompressionStream === "undefined" ||
		typeof Blob.prototype.stream !== "function"
	)
		return bytes;
	let stream: CompressionStream;
	try {
		stream = new CompressionStream("deflate-raw");
	} catch {
		return bytes;
	}
	const compressed = await new Response(
		new Blob([bytes]).stream().pipeThrough(stream),
	).arrayBuffer();
	return compressed.byteLength < bytes.length
		? new Uint8Array(compressed)
		: bytes;
}

/** Assemble local file records, central directory and end record (PKWARE APPNOTE §4.3). */
export async function documentZip(
	files: Map<string, Uint8Array<ArrayBuffer>>,
): Promise<Blob> {
	if (files.size >= 0xffff) throw new Error("Too many files for ZIP32.");
	const data: BlobPart[] = [];
	const directory: BlobPart[] = [];
	const encoder = new TextEncoder();
	let offset = 0;
	let size = 0;
	const now = new Date();
	for (const [path, bytes] of files) {
		const name = encoder.encode(path);
		if (name.length > 65535 || bytes.length >= 0xffffffff)
			throw new Error("ZIP32 entry too large.");
		const packed = await compress(bytes);
		let crc = 0xffffffff;
		for (const byte of bytes)
			crc = (crc >>> 8) ^ (crcTable[(crc ^ byte) & 255] ?? 0);
		const local = new DataView(new ArrayBuffer(30));
		local.setUint32(0, 0x04034b50, true);
		local.setUint16(4, 20, true);
		local.setUint16(6, 0x800, true);
		local.setUint16(8, packed === bytes ? 0 : 8, true);
		local.setUint16(
			10,
			(now.getHours() << 11) |
				(now.getMinutes() << 5) |
				(now.getSeconds() >> 1),
			true,
		);
		local.setUint16(
			12,
			((now.getFullYear() - 1980) << 9) |
				((now.getMonth() + 1) << 5) |
				now.getDate(),
			true,
		);
		local.setUint32(14, ~crc, true);
		local.setUint32(18, packed.length, true);
		local.setUint32(22, bytes.length, true);
		local.setUint16(26, name.length, true);
		data.push(local.buffer, name, packed);
		const central = new DataView(new ArrayBuffer(46));
		central.setUint32(0, 0x02014b50, true);
		central.setUint16(4, 20, true);
		new Uint8Array(central.buffer, 6, 26).set(new Uint8Array(local.buffer, 4));
		central.setUint32(42, offset, true);
		directory.push(central.buffer, name);
		offset += 30 + name.length + packed.length;
		size += 46 + name.length;
		if (offset + size >= 0xffffffff)
			throw new Error("Document too large for ZIP32.");
	}
	const end = new DataView(new ArrayBuffer(22));
	end.setUint32(0, 0x06054b50, true);
	end.setUint16(8, files.size, true);
	end.setUint16(10, files.size, true);
	end.setUint32(12, size, true);
	end.setUint32(16, offset, true);
	return new Blob([...data, ...directory, end.buffer], {
		type: "application/zip",
	});
}
