/** @module components/metronome-playlist */
// tp-docgen:dependencies:start
/**
 * @tp-dependency tp-base
 * @summary Shared base class for tp-* components.
 */
/**
 * @tp-dependency tp-icon-button
 * @summary Accessible icon button component.
 */
/**
 * @tp-dependency tp-metronome
 * @summary Plays regular clicks with an accented first beat.
 */
/**
 * @tp-dependency tp-radio-list
 * @summary Transforms a list into a group of radio buttons.
 */
/**
 * @credit tp-utilities https://www.npmjs.com/package/@tp/tp-utilities
 * @summary Shared parsers, games and rendering utilities.
 */
// tp-docgen:dependencies:end

import { fetchSourceFile } from "../../utilities/source-file.js";
import { resolveComponentSourceUrl } from "../../utilities/source-url.js";
import { type TpComponentStyle, TpRenderable } from "../base/base.js";
import "../icon-button/icon-button.js";
import "../metronome/metronome.js";
import { parsePrompts } from "../metronome/prompts.js";
import "../radio-list/radio-list.js";
import {
	readSongDirectory,
	songUrls,
} from "../metronome-player/song-directory.js";
import style from "./metronome-playlist.css?inline";

async function readTitles(songs: Map<string, string>, signal: AbortSignal) {
	const entries = songs.entries();
	const titles = new Map<string, string>();
	// Limit concurrent requests even for a large song directory.
	async function worker() {
		for (const [path, url] of entries) {
			if (signal.aborted) return;
			let title: string | undefined;
			try {
				const response = await fetchSourceFile(url, { signal });
				if (response.ok) title = parsePrompts(await response.text()).song;
			} catch {
				// Keep unreadable sheets selectable so the metronome can retry and report errors.
			}
			titles.set(path, title || fallbackTitle(path));
		}
	}
	await Promise.all(Array.from({ length: Math.min(6, songs.size) }, worker));
	return titles;
}

function fallbackTitle(path: string) {
	return (
		path.slice(path.lastIndexOf("/") + 1).replace(/\.(song|txt)$/i, "") || path
	);
}

/**
 * The custom `<tp-metronome-playlist>` element lists songs from a directory and its subdirectories in one list for rehearsal with a metronome.
 *
 * @summary Lists songs from a directory and its subdirectories in one list for rehearsal with a metronome.
 * @tagname tp-metronome-playlist
 * @attr {number} anticipation = 2 - Override the gray preview duration in ticks (1 or 2).
 * @attr {string} dir-songs = "" - URL of the song directory.
 * @see tp-metronome-player - Browse folders and edit song files in a viewer.
 * @example
 * <tp-metronome-playlist dir-songs="/docs/components/metronome-player/examples/songs"></tp-metronome-playlist>
 */
export class TpMetronomePlaylist extends TpRenderable {
	protected static override readonly componentStyle: TpComponentStyle = {
		id: "tp-metronome-playlist-styles",
		cssText: style,
	};
	static override get observedAttributes() {
		return ["dir-songs", "data-tp-markdown-source", "anticipation"];
	}
	private readonly metronome = document.createElement("tp-metronome");
	private readonly previous = document.createElement("tp-icon-button");
	private readonly next = document.createElement("tp-icon-button");
	private readonly status = document.createElement("div");
	private request?: AbortController;
	private songs = new Map<string, string>();
	private paths: string[] = [];
	private choices?: HTMLElementTagNameMap["tp-radio-list"];

	/** Directory containing the songs. */
	get dirSongs() {
		return this.getAttribute("dir-songs") ?? "";
	}
	set dirSongs(value: string) {
		this.setAttribute("dir-songs", value);
	}

	protected override connectedCallback() {
		super.connectedCallback();
		this.render();
	}
	protected override render() {
		if (!this.contains(this.metronome)) {
			this.metronome.dataset.tpGenerated = "";
			this.status.dataset.tpGenerated = "";
			this.status.setAttribute("role", "status");
			this.append(this.metronome, this.status);
			this.previous.name = "previous";
			this.previous.label = "Previous song";
			this.previous.dataset.helpDescription =
				"Load the previous song in the numbered list.";
			this.previous.addEventListener("click", () => this.previousSong());
			this.next.name = "next";
			this.next.label = "Next song";
			this.next.dataset.helpDescription =
				"Load the next song in the numbered list.";
			this.next.addEventListener("click", () => this.nextSong());
			this.metronome
				.querySelector("[data-tp-metronome-heading]")
				?.after(this.previous, this.next);
			const settings = this.metronome.querySelector(
				'[data-tp-metronome-toolbar] > tp-icon-button[name="settings"]',
			);
			if (settings)
				this.metronome
					.querySelector("[data-tp-metronome-output]")
					?.after(settings);
		}
		void this.reloadSongs();
	}
	/** @internal */
	disconnectedCallback() {
		this.request?.abort();
	}
	protected override attributeChangedCallback(
		name: string,
		previous: string | null,
		value: string | null,
	) {
		if (name === "anticipation") {
			if (value === null) this.metronome.removeAttribute(name);
			else this.metronome.setAttribute(name, value);
			return;
		}
		if (previous !== value && this.isConnected && this.contains(this.metronome))
			void this.reloadSongs();
	}
	/** Refresh the directory and select the first song without starting playback. */
	async reloadSongs(): Promise<void> {
		this.request?.abort();
		const controller = new AbortController();
		this.request = controller;
		if (this.metronome.src) this.metronome.stop();
		this.metronome.removeAttribute("src");
		this.choices?.remove();
		this.choices = undefined;
		this.songs.clear();
		this.paths = [];
		this.syncNavigation();
		this.status.removeAttribute("data-error");
		const dir = this.dirSongs.trim();
		this.status.textContent = dir ? "Loading songs…" : "";
		if (!dir) return;
		try {
			const url = resolveComponentSourceUrl(this, dir);
			if (!url.pathname.endsWith("/")) url.pathname += "/";
			const nodes = await readSongDirectory(url, controller.signal);
			if (controller.signal.aborted) return;
			const songs = songUrls(nodes, url);
			const titles = await readTitles(songs, controller.signal);
			if (controller.signal.aborted) return;
			this.songs = songs;
			this.status.textContent = this.songs.size ? "" : "No songs found.";
			if (this.songs.size) this.showSongs(titles);
		} catch (error) {
			if (controller.signal.aborted) return;
			this.status.dataset.error = "";
			this.status.textContent =
				error instanceof Error ? error.message : "Unable to load songs.";
		}
	}
	private showSongs(titles: Map<string, string>) {
		const compare = new Intl.Collator(undefined, {
			numeric: true,
			sensitivity: "base",
		}).compare;
		const entries = [...titles].sort(
			([pathA, a], [pathB, b]) => compare(a, b) || compare(pathA, pathB),
		);
		const counts = new Map<string, number>();
		for (const [, title] of entries)
			counts.set(title, (counts.get(title) ?? 0) + 1);
		const choices = document.createElement("tp-radio-list");
		choices.dataset.tpGenerated = "";
		choices.label = "Songs";
		choices.orientation = "vertical";
		const list = document.createElement("ol");
		for (const [path, title] of entries) {
			const item = document.createElement("li");
			item.textContent =
				counts.get(title) === 1 ? title : `${title} (${path.slice(1)})`;
			list.append(item);
		}
		choices.append(list);
		choices.addEventListener("tp-radio-list-change", () => {
			const path = entries[Number(choices.value) - 1]?.[0];
			if (path) this.openSong(path);
		});
		this.paths = entries.map(([path]) => path);
		this.choices = choices;
		this.append(choices);
		const first = this.paths[0];
		if (first) this.openSong(first);
	}
	private syncNavigation() {
		const position = Number(this.choices?.value || 0);
		this.previous.disabled = position <= 1;
		this.next.disabled = position >= this.paths.length;
	}
	/** Load the preceding song in playlist order, stopping at the first song. */
	previousSong(): void {
		const path = this.paths[Number(this.choices?.value) - 2];
		if (path) this.openSong(path);
	}
	/** Load the following song, or the first song when none is selected. */
	nextSong(): void {
		const path = this.paths[Number(this.choices?.value)];
		if (path) this.openSong(path);
	}
	/** Load a listed song by its path, such as /Practice/Verse.song, without starting playback. */
	openSong(path: string): void {
		const url = this.songs.get(path);
		if (!url || !this.choices || this.metronome.src === url) return;
		if (this.metronome.src) this.metronome.stop();
		this.metronome.src = url;
		const index = this.paths.indexOf(path);
		this.choices.value = String(index + 1);
		this.syncNavigation();
	}
}
if (!customElements.get("tp-metronome-playlist"))
	customElements.define("tp-metronome-playlist", TpMetronomePlaylist);
declare global {
	interface HTMLElementTagNameMap {
		"tp-metronome-playlist": TpMetronomePlaylist;
	}
}
