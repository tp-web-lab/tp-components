import { afterEach, expect, it, vi } from "vitest";
import {
	collectDocumentFiles,
	saveDocumentArchive,
} from "./document-archive.js";
import { chooseSaveTarget, saveBlob } from "./save-file.js";

vi.mock("./save-file.js", () => ({
	chooseSaveTarget: vi.fn(),
	saveBlob: vi.fn(),
}));

afterEach(() => {
	vi.unstubAllGlobals();
	vi.resetAllMocks();
	document.querySelector('meta[name="tp-document-files"]')?.remove();
});

function serve(files: Record<string, string | Uint8Array<ArrayBuffer>>) {
	const fetch = vi.fn(async (value: string) => {
		const path = new URL(value).pathname;
		return new Response(files[path] ?? "", {
			status: files[path] === undefined ? 404 : 200,
		});
	});
	vi.stubGlobal("fetch", fetch);
	return fetch;
}

it("collects nested includes, binary assets and pending edits without following external links", async () => {
	const binary = new Uint8Array([0, 255, 1]);
	const fetch = serve({
		"/": '<script src="/@vite/client"></script><script src="/@tp/tp-components/tp-loader.js"></script><link rel="stylesheet" href="book.css">',
		"/book.css": "body {background:url(figures/été.png)}",
		"/docs/chapter.md": "::include{part.md}",
		"/docs/part.md":
			"![test](../figures/été.png) ![ext](https://example.org/out.png)",
		"/figures/%C3%A9t%C3%A9.png": binary,
	});
	const files = await collectDocumentFiles(document.createElement("div"), {
		sources: ["/docs/chapter.md", "/docs/cover.md"],
		drafts: new Map([["/docs/cover.md", "# Draft"]]),
	});
	expect([...files.keys()].sort()).toEqual([
		"book.css",
		"docs/chapter.md",
		"docs/cover.md",
		"docs/part.md",
		"figures/été.png",
		"index.html",
	]);
	expect(new TextDecoder().decode(files.get("docs/cover.md"))).toBe("# Draft");
	expect(Array.from(files.get("figures/été.png") ?? [])).toEqual([...binary]);
	expect(fetch).toHaveBeenCalledTimes(5);
});

it("offers Save as before fetching any files and honors cancellation", async () => {
	const fetch = serve({});
	vi.mocked(chooseSaveTarget).mockResolvedValue(null);
	const host = document.createElement("div");
	host.setAttribute("label", "Optique");
	await saveDocumentArchive(host, { sources: [] });
	expect(chooseSaveTarget).toHaveBeenCalledWith(
		expect.objectContaining({
			suggestedName: "Optique.zip",
			mimeType: "application/zip",
		}),
	);
	expect(fetch).not.toHaveBeenCalled();
	expect(saveBlob).not.toHaveBeenCalled();
});

it("archives unvisited inventory files and refuses incomplete exports", async () => {
	const meta = document.createElement("meta");
	meta.name = "tp-document-files";
	meta.content = "data/unused.csv";
	document.head.append(meta);
	serve({ "/": "<main></main>", "/data/unused.csv": "a,b" });
	const host = document.createElement("div");
	vi.mocked(chooseSaveTarget).mockResolvedValue({ filename: "book.zip" });
	await saveDocumentArchive(host, { sources: [] });
	const blob = vi.mocked(saveBlob).mock.calls[0]?.[0];
	if (!blob) throw new Error("Missing archive");
	expect(blob.type).toBe("application/zip");
	const reader = new FileReader();
	const result = new Promise<ArrayBuffer>((resolve) => {
		reader.onload = () => resolve(reader.result as ArrayBuffer);
	});
	reader.readAsArrayBuffer(blob);
	const bytes = await result;
	expect(new DataView(bytes).getUint32(0, true)).toBe(0x04034b50);
	expect(new DataView(bytes).getUint16(bytes.byteLength - 12, true)).toBe(2);
	expect(new TextDecoder().decode(bytes)).toContain("data/unused.csv");
	meta.content = "data/missing.csv";
	await expect(saveDocumentArchive(host, { sources: [] })).rejects.toThrow(
		"data/missing.csv",
	);
	expect(saveBlob).toHaveBeenCalledOnce();
});
