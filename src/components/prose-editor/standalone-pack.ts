/**
 * @module components/prose-editor/standalone-pack
 * @summary Compress the offline module graph while keeping the page body editable.
 */
import inflate from "tiny-inflate/index.js?raw";
import license from "tiny-inflate/LICENSE?raw";

// A parser-blocking classic script must install the import map before the first
// module. Async decompression at page load would race the author's scripts.
export async function packModules(
	doc: Document,
	modules: Record<string, string>,
): Promise<boolean> {
	if (
		typeof CompressionStream === "undefined" ||
		Object.values(modules).reduce((size, code) => size + code.length, 0) < 65536
	)
		return false;
	let stream: CompressionStream;
	try {
		stream = new CompressionStream("deflate-raw");
	} catch {
		return false;
	}
	const scripts = Array.from(
		doc.head.querySelectorAll<HTMLScriptElement>(
			"script[data-tp-runtime],script[data-tp-prose-runtime]:not([type=module])",
		),
	);
	const extra = scripts.map((script) => ({
		id: script.id,
		library: script.dataset.tpRuntime,
		src: script.getAttribute("src"),
		code: script.textContent,
	}));
	const source = new Blob([JSON.stringify({ modules, extra })]);
	const bytes = new Uint8Array(
		await new Response(source.stream().pipeThrough(stream)).arrayBuffer(),
	);
	let binary = "";
	for (let i = 0; i < bytes.length; i += 32768)
		binary += String.fromCharCode(...bytes.subarray(i, i + 32768));
	const payload = doc.createElement("script");
	payload.type = "application/octet-stream";
	payload.dataset.tpProseRuntime = "";
	payload.textContent = btoa(binary);
	const bootstrap = doc.createElement("script");
	bootstrap.dataset.tpProseRuntime = "";
	bootstrap.textContent = `(() => {
/* tiny-inflate — ${license} */
const module = {};
${inflate}
const loader = document.currentScript;
const payload = loader.previousElementSibling;
function unpack(encoded) {
 const binary = atob(encoded);
 const bytes = new Uint8Array(binary.length);
 for (let i=0; i<binary.length; i++) bytes[i] = binary.charCodeAt(i);
 return bytes;
}
const bytes = unpack(payload.textContent);
const { modules, extra } = JSON.parse(new TextDecoder().decode(module.exports(bytes, new Uint8Array(${source.size}))));
const imports = {};
for (const [key, code] of Object.entries(modules)) {
 imports[key] = URL.createObjectURL(new Blob([code], {type:"text/javascript"}));
}
const map = document.createElement("script");
map.type = "importmap";
map.textContent = JSON.stringify({imports});
loader.before(map);
for (const { id, library, src, code } of extra) {
 const script = document.createElement("script");
 if (id) script.id = id;
 if (library) {
  script.type = "application/octet-stream";
  script.dataset.tpRuntime = library;
 }
 script.textContent = src ? new TextDecoder().decode(unpack(src.split(",")[1])) : code;
 loader.before(script);
}
payload.remove();
loader.remove();
})();`;
	for (const script of scripts) script.remove();
	doc.head.prepend(payload, bootstrap);
	return true;
}
