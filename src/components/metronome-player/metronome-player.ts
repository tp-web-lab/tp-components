/** @module components/metronome-player */
// tp-docgen:dependencies:start
/**
 * @tp-dependency tp-base
 * @summary Shared base class for tp-* components.
 */
/**
 * @tp-dependency tp-file-tree
 * @summary Displays an interactive file and folder tree.
 */
/**
 * @tp-dependency tp-metronome-viewer
 * @summary Lets you edit a prompt sheet and rehearse with a metronome.
 */
/**
 * @tp-dependency tp-sidebar
 * @summary Sidebar layout component.
 */
/**
 * @tp-dependency tp-splitter
 * @summary Splitter component with two resizable panels.
 */
/**
 * @credit tp-utilities https://www.npmjs.com/package/@tp/tp-utilities
 * @summary Shared parsers, games and rendering utilities.
 */
// tp-docgen:dependencies:end

import { resolveComponentSourceUrl } from "../../utilities/source-url.js";
import { type TpComponentStyle, TpRenderable } from "../base/base.js";
import "../file-tree/file-tree.js";
import { TpMetronomeViewer } from "../metronome-viewer/metronome-viewer.js";
import "../sidebar/sidebar.js";
import { initialSplitterPosition } from "../splitter/splitter.js";
import style from "./metronome-player.css?inline";
import { readSongDirectory, songUrls } from "./song-directory.js";

/**
 * The custom `<tp-metronome-player>` element lets you browse a song directory and rehearse the selected song with a metronome.
 *
 * @summary Lets you browse a song directory and rehearse the selected song with a metronome.
 * @tagname tp-metronome-player
 * @attr {number} anticipation = 2 - Override the gray preview duration in ticks (1 or 2).
 * @attr {string} dir-songs = "" - URL of the song directory.
 * @attr {string} song = "" - Override the song title in the prompt sheet.
 * @attr {"1/4" | "3/8" | "1/8"} tempo-unit = "1/4" - Override the tempo unit in the prompt sheet.
 * @attr {number} accentuation = 0.5 - Relative volume of weak beats in a grouped meter.
 * @attr {boolean} readonly = false - Prevent source edits in the viewer.
 * @attr {string} src = "" - Initial source URL or comma-separated URLs.
 * @attr {string} value = "" - Initial prompt sheet text.
 * @attr {boolean} lite = false - Use compact viewer controls.
 * @attr {"default" | "lite" | "simple"} mode = "default" - Viewer presentation.
 * @attr {boolean} show-code = false - Open the source editor on load.
 * @cssprop [--tp-metronome-player-side-width=25%] Initial percentage of the player width reserved for the song tree.
 * @example
 * <tp-metronome-player dir-songs="/docs/components/metronome-player/examples/songs"></tp-metronome-player>
 */
export class TpMetronomePlayer extends TpRenderable {
	protected static override readonly componentStyle: TpComponentStyle = {
		id: "tp-metronome-player-styles",
		cssText: style,
	};
	static override get observedAttributes() {
		return [
			"dir-songs",
			"data-tp-markdown-source",
			...TpMetronomeViewer.observedAttributes,
		];
	}
	private readonly tree = document.createElement("tp-file-tree");
	private readonly viewer = document.createElement("tp-metronome-viewer");
	private readonly status = document.createElement("div");
	private request?: AbortController;
	private songs = new Map<string, string>();
	private selected?: string;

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
		if (!this.contains(this.viewer)) {
			const splitter = document.createElement("tp-splitter");
			splitter.dataset.tpGenerated = "";
			splitter.position = initialSplitterPosition(
				this,
				"--tp-metronome-player-side-width",
				"25%",
			);
			const layout = document.createElement("tp-sidebar");
			this.status.dataset.tpGenerated = "";
			this.status.setAttribute("role", "status");
			this.tree.setAttribute("aria-label", "Songs");
			this.tree.addEventListener("tp-file-tree-open", (event) =>
				this.openSong(event.detail.path),
			);
			for (const name of TpMetronomeViewer.observedAttributes)
				this.forward(name);
			const script = this.querySelector(
				':scope > script[type="tp/metronome"], :scope > script[type="tp/metronome-player"]',
			);
			if (script) this.viewer.textContent = script.textContent;
			layout.append(this.tree, this.viewer);
			splitter.append(layout);
			this.append(this.status, splitter);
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
		if (previous === value || !this.contains(this.viewer)) return;
		if (name === "dir-songs" || name === "data-tp-markdown-source") {
			// The viewer inherits the document base. Copying a relative base would resolve it twice.
			this.resetSelection();
			if (this.isConnected) void this.reloadSongs();
		} else {
			if (this.selected && name === "src") {
				this.resetSelection();
				return;
			}
			if (name === "value") this.resetSelection();
			this.forward(name);
		}
	}

	private forward(name: string) {
		const value = this.getAttribute(name);
		if (value === null) this.viewer.removeAttribute(name);
		else this.viewer.setAttribute(name, value);
	}

	private resetSelection() {
		if (!this.selected) return;
		this.selected = undefined;
		this.forward("src");
		this.tree.setState({ nodes: this.tree.getNodes() });
	}

	/** Load the directory again, discarding any older request. */
	async reloadSongs(): Promise<void> {
		this.request?.abort();
		const controller = new AbortController();
		this.request = controller;
		this.songs.clear();
		this.tree.setState({ nodes: [] });
		this.status.removeAttribute("data-error");
		this.status.textContent = "";
		if (!this.dirSongs.trim()) return;
		this.status.textContent = "Loading songs…";
		try {
			const url = resolveComponentSourceUrl(this, this.dirSongs.trim());
			if (!url.pathname.endsWith("/")) url.pathname += "/";
			const nodes = await readSongDirectory(url, controller.signal);
			if (controller.signal.aborted) return;
			this.songs = songUrls(nodes, url);
			this.tree.setState({
				nodes,
				activePath: this.selected,
				selectedPath: this.selected,
			});
			this.status.textContent = this.songs.size ? "" : "No songs found.";
		} catch (error) {
			if (controller.signal.aborted) return;
			this.status.dataset.error = "";
			this.status.textContent =
				error instanceof Error ? error.message : "Unable to load songs.";
		}
	}

	/** Open a listed song by its tree path, such as /Practice/Verse.song. */
	openSong(path: string): void {
		const url = this.songs.get(path);
		if (!url) return;
		this.selected = path;
		// A user selection already has focus. Rebuilding the tree would expand every folder.
		const tree = this.tree.querySelector("tp-tree");
		if (tree && tree.getSelectedItem()?.dataset.nodeId !== path) {
			const item = Array.from(tree.querySelectorAll("li")).find(
				(row) => row.dataset.nodeId === path,
			);
			if (item) {
				tree.selectItem(item);
				return;
			}
		}
		this.viewer.querySelector("tp-metronome")?.stop();
		this.viewer.src = url;
	}
}

if (!customElements.get("tp-metronome-player"))
	customElements.define("tp-metronome-player", TpMetronomePlayer);
declare global {
	interface HTMLElementTagNameMap {
		"tp-metronome-player": TpMetronomePlayer;
	}
}
