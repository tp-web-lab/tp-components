import { afterEach, expect, it, vi } from "vitest";
import "./metronome-playlist.js";

afterEach(() => {
	document.body.replaceChildren();
	vi.unstubAllGlobals();
});

function mount() {
	const playlist = document.createElement("tp-metronome-playlist");
	playlist.dirSongs = "/songs";
	document.body.append(playlist);
	return playlist;
}

it("numbers songs by title across folders and opens the corresponding file", async () => {
	const fetch = vi.fn(async (url: string) =>
		url.endsWith("index.json")
			? Response.json([
					"B/Verse.song",
					"A/Verse.song",
					"Été #2.song",
					"Encore.song",
				])
			: new Response(
					url.endsWith("Encore.song")
						? "tempo: 90"
						: url.endsWith("Verse.song")
							? "song: Summer"
							: "song: Autumn: Waltz # comment\ntempo: 85",
				),
	);
	vi.stubGlobal("fetch", fetch);
	const playlist = mount();
	await vi.waitFor(() =>
		expect(
			playlist.querySelectorAll(":scope > tp-radio-list input"),
		).toHaveLength(4),
	);
	const list = playlist.querySelector<HTMLElementTagNameMap["tp-radio-list"]>(
		":scope > tp-radio-list",
	);
	const metronome = playlist.querySelector("tp-metronome");
	if (!list || !metronome) throw Error("Missing playlist controls");
	expect(
		Array.from(list.querySelectorAll(":scope > ol > li"), (item) =>
			item.textContent?.trim(),
		),
	).toEqual([
		"Autumn: Waltz",
		"Encore",
		"Summer (A/Verse.song)",
		"Summer (B/Verse.song)",
	]);
	await vi.waitFor(() => expect(metronome.song).toBe("Autumn: Waltz"));
	playlist.setAttribute("anticipation", "1");
	expect(metronome.anticipation).toBe(1);
	playlist.removeAttribute("anticipation");
	expect(metronome.anticipation).toBe(2);
	expect(metronome.playing).toBe(false);
	expect(list.querySelector("input")?.checked).toBe(true);
	const button = (name: string) =>
		metronome.querySelector<HTMLButtonElement>(
			`[data-tp-metronome-toolbar] tp-icon-button[name="${name}"] button`,
		);
	const previous = button("previous");
	const next = button("next");
	if (!previous || !next) throw Error("Missing playlist navigation");
	expect(
		Array.from(
			metronome.querySelectorAll(
				"[data-tp-metronome-toolbar] > tp-icon-button",
			),
			(button) => button.getAttribute("name"),
		),
	).toEqual(["previous", "next", "play"]);
	expect(
		metronome.querySelector(
			':scope > [data-tp-metronome-output] + tp-icon-button[name="settings"]',
		),
	).toBeTruthy();
	expect(list.value).toBe("1");
	expect(previous.disabled).toBe(true);
	next.click();
	expect(list.value).toBe("2");
	expect(metronome.src).toMatch(/Encore.song$/);
	previous.click();
	expect(list.value).toBe("1");
	playlist.nextSong();
	expect(list.value).toBe("2");
	list.querySelector("input")?.click();
	expect(metronome.src).toMatch(/\/songs\/%C3%89t%C3%A9%20%232.song$/);
	await vi.waitFor(() => expect(metronome.tempo).toBe(85));
	playlist.openSong("/B/Verse.song");
	expect(metronome.src).toMatch(/\/songs\/B\/Verse.song$/);
	expect(list.value).toBe("4");
	expect(playlist.querySelector("tp-metronome")).toBe(metronome);
	expect(next.disabled).toBe(true);
	playlist.nextSong();
	expect(list.value).toBe("4");
	playlist.previousSong();
	expect(metronome.src).toMatch(/A\/Verse.song$/);
	expect(next.disabled).toBe(false);
	next.click();
	playlist.openSong("/unknown.song");
	expect(list.value).toBe("4");
	playlist.dirSongs = "";
	expect(previous.disabled).toBe(true);
	expect(next.disabled).toBe(true);
	expect(metronome.src).toBe("");
	expect(
		playlist.querySelector<HTMLElementTagNameMap["tp-radio-list"]>(
			":scope > tp-radio-list",
		),
	).toBeNull();
});
it("ignores an obsolete directory and reports empty and invalid listings", async () => {
	let resolveOld!: (response: Response) => void;
	const old = new Promise<Response>((resolve) => {
		resolveOld = resolve;
	});
	vi.stubGlobal(
		"fetch",
		vi
			.fn()
			.mockReturnValueOnce(old)
			.mockResolvedValueOnce(Response.json([]))
			.mockResolvedValueOnce(Response.json(["../bad.song"])),
	);
	const playlist = mount();
	playlist.dirSongs = "/new";
	await vi.waitFor(() =>
		expect(playlist.textContent).toContain("No songs found."),
	);
	resolveOld(Response.json(["old.song"]));
	await playlist.reloadSongs();
	expect(playlist.querySelector("[data-error]")?.textContent).toContain(
		"Invalid song path",
	);
	expect(
		playlist.querySelector<HTMLElementTagNameMap["tp-radio-list"]>(
			":scope > tp-radio-list",
		),
	).toBeNull();
});
