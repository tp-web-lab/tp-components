import { afterEach, beforeEach, expect, it, vi } from "vitest";
import "./metronome-player.js";

beforeEach(() => {
	vi.stubGlobal(
		"ResizeObserver",
		class {
			observe() {}
			unobserve() {}
			disconnect() {}
		},
	);
	vi.stubGlobal("IntersectionObserver", undefined);
	vi.stubGlobal("requestAnimationFrame", () => 0);
});
afterEach(async () => {
	document.body.replaceChildren();
	await vi.dynamicImportSettled();
	vi.unstubAllGlobals();
});

function mount(dir = "/songs", attrs: Record<string, string> = {}) {
	const player = document.createElement("tp-metronome-player");
	player.dirSongs = dir;
	for (const [key, value] of Object.entries(attrs))
		player.setAttribute(key, value);
	document.body.append(player);
	const tree = player.querySelector("tp-file-tree");
	const viewer = player.querySelector("tp-metronome-viewer");
	if (!tree || !viewer) throw Error("Missing player panel");
	return { player, tree, viewer };
}

it("opens only the clicked file in the existing viewer and encodes each path segment", async () => {
	const fetch = vi.fn(async (url: string) =>
		url.endsWith("index.json")
			? Response.json(["Practice/Été, 2.SONG", "One"])
			: new Response("song: Summer\ntempo: 85"),
	);
	vi.stubGlobal("fetch", fetch);
	const { player, tree, viewer } = mount("/songs", {
		"show-code": "",
		value: "tempo: 90",
	});
	expect(
		player.querySelector(
			"tp-sidebar > tp-file-tree + [role=separator] + tp-metronome-viewer",
		),
	).toBe(viewer);
	await vi.waitFor(() => expect(tree.getNodes()).toHaveLength(2));
	expect(fetch).toHaveBeenCalledTimes(1);
	const actions = viewer.querySelector('[data-role="start-controls"]');
	const toolbar = viewer.querySelector(".tp-markup-viewer-toolbar-start");
	if (!actions || !toolbar) throw Error("Missing toolbar groups");
	expect(getComputedStyle(actions).display).toBe("flex");
	expect(getComputedStyle(actions).gap).toBe(getComputedStyle(toolbar).gap);
	player.openSong("/Practice");
	expect(viewer.src).toBe("");
	const row = tree.querySelector<HTMLElement>(
		'li[data-node-id="/Practice/Été, 2.SONG"] [data-tp-file-tree-label]',
	);
	if (!row) throw Error("Missing song");
	expect(
		row.parentElement?.querySelector(
			'tp-icon[data-tp-file-tree-icon][library="components"][name="metronome"]',
		),
	).toBeTruthy();
	row.click();
	expect(row.isConnected).toBe(true);
	expect(viewer.src).toBe(
		new URL("/songs/Practice/%C3%89t%C3%A9%2C%202.SONG", document.baseURI).href,
	);
	await vi.waitFor(() =>
		expect(viewer.querySelector("tp-metronome")?.song).toBe("Summer"),
	);
	expect(viewer.getValue()).toContain("tempo: 85");
	await vi.waitFor(() =>
		expect(viewer.querySelector("tp-code-editor")?.getValue()).toContain(
			"Summer",
		),
	);
	const grip = player.querySelector<HTMLElement>("[role=separator]");
	if (!grip) throw Error("Missing grip");
	grip.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowRight" }));
	expect(grip.getAttribute("aria-valuenow")).toBe("26");
	const layout = player.querySelector("tp-sidebar");
	if (!layout) throw Error("Missing sidebar");
	vi.spyOn(layout, "getBoundingClientRect").mockReturnValue(
		new DOMRect(10, 0, 800, 400),
	);
	grip.dispatchEvent(new MouseEvent("pointerdown"));
	window.dispatchEvent(new MouseEvent("pointermove", { clientX: 330 }));
	window.dispatchEvent(new MouseEvent("pointerup"));
	expect(grip.getAttribute("aria-valuenow")).toBe("40");
	expect(player.querySelector("tp-metronome-viewer")).toBe(viewer);
	expect(fetch).toHaveBeenCalledTimes(2);
	player.openSong("/One");
	expect(viewer.src).toMatch(/\/songs\/One$/);
	player.dirSongs = "";
	expect(viewer.src).toBe("");
	expect(tree.getNodes()).toEqual([]);
	await vi.waitFor(() =>
		expect(viewer.querySelector("tp-metronome")?.tempo).toBe(90),
	);
});

it("forwards viewer attributes at creation, update and removal", async () => {
	const attrs = {
		song: "Song",
		accentuation: "0.3",
		"tempo-unit": "3/8",
		readonly: "",
		mode: "lite",
		lite: "",
		value: "tempo: 96",
		lang: "en",
		dir: "ltr",
		"show-code": "",
	};
	const { viewer, player } = mount("", attrs);
	for (const [key, value] of Object.entries(attrs))
		expect(viewer.getAttribute(key)).toBe(value);
	expect(viewer.hasAttribute("dir-songs")).toBe(false);
	player.setAttribute("song", "New title");
	player.removeAttribute("readonly");
	expect(viewer.readonly).toBe(false);
	await vi.waitFor(() =>
		expect(viewer.querySelector("tp-metronome")?.song).toBe("New title"),
	);
});

it("follows child directories of an HTTP listing without following parents or external links", async () => {
	const fetch = vi.fn(async (url: string) => {
		if (url.endsWith("index.json")) return new Response("", { status: 404 });
		return new Response(
			url.endsWith("/songs/")
				? '<a href="../">up</a><a href="?sort">sort</a><a href="/other/">other</a><a href="https://example.org/songs/x">x</a><a href="Set%201/">set</a>'
				: '<a href="first.txt">First</a>',
		);
	});
	vi.stubGlobal("fetch", fetch);
	const { tree } = mount("/songs/");
	await vi.waitFor(() =>
		expect(tree.getNodes()[0]?.children[0]?.path).toBe("/Set 1/first.txt"),
	);
	expect(fetch).toHaveBeenCalledTimes(3);
});

it("rejects escaping paths and recovers when the directory changes", async () => {
	vi.stubGlobal("fetch", async (url: string) =>
		Response.json(url.includes("/songs/") ? ["../secret"] : ["song.txt"]),
	);
	const { tree, player } = mount();
	await vi.waitFor(() =>
		expect(player.querySelector("[data-error]")?.textContent).toContain(
			"Invalid song path",
		),
	);
	expect(tree.getNodes()).toEqual([]);
	player.dirSongs = "/new";
	await vi.waitFor(() => expect(tree.getNodes()[0]?.name).toBe("song.txt"));
	expect(player.querySelector("[data-error]")).toBeNull();
});

it("ignores an obsolete index after a directory change", async () => {
	let finish!: (response: Response) => void;
	const old = new Promise<Response>((resolve) => {
		finish = resolve;
	});
	vi.stubGlobal("fetch", async (url: string) =>
		url.includes("/songs/") ? old : Response.json(["current"]),
	);
	const { player, tree } = mount();
	player.dirSongs = "/new";
	await vi.waitFor(() => expect(tree.getNodes()[0]?.name).toBe("current"));
	finish(Response.json(["old"]));
	await new Promise((resolve) => setTimeout(resolve, 0));
	expect(tree.getNodes()[0]?.name).toBe("current");
});

it("loads an initial src and restores it after switching directories", async () => {
	const fetch = vi.fn(async (url: string) =>
		url.endsWith("index.json")
			? Response.json(["B.txt"])
			: new Response(url.endsWith("B.txt") ? "song: B" : "song: A"),
	);
	vi.stubGlobal("fetch", fetch);
	const { viewer, player, tree } = mount("./songs", {
		"data-tp-markdown-source": "lesson/page.md",
		src: "initial.txt",
	});
	const title = () => viewer.querySelector("tp-metronome")?.song;
	await vi.waitFor(() => expect(title()).toBe("A"));
	expect(tree.getNodes()).toHaveLength(1);
	expect(fetch.mock.calls.map(([url]) => new URL(url).pathname)).toEqual(
		expect.arrayContaining(["/lesson/initial.txt", "/lesson/songs/index.json"]),
	);
	player.openSong("/B.txt");
	await vi.waitFor(() => expect(title()).toBe("B"));
	player.dirSongs = "/other";
	await vi.waitFor(() => expect(title()).toBe("A"));
	expect(viewer.src).toBe("initial.txt");
});
