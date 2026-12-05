/**
 * @module utilities/games/game-fullscreen
 * @summary Sizing of game boards in fullscreen mode.
 */

/** Intrinsically sized playing surfaces. SVG and sidebar games use fluid CSS layouts. */
const surfaces: Record<string, string> = {
	"tp-binary": ".tp-game-entry-board",
	"tp-crossword": ".tp-crossword-grid",
	"tp-kakuro": ".tp-kakuro-entry-board",
	"tp-logigram": ".tp-logigram-matrix",
	"tp-loto": ".tp-loto-tickets",
	"tp-mastermind": ".tp-mastermind-board",
	"tp-memory": ".tp-memory-board",
	"tp-solitaire": ".tp-solitaire-board",
	"tp-suguru": ".tp-game-entry-board",
	"tp-yakazu": ".tp-game-entry-board",
};

/** Fit the actual board, including its labels and borders, inside the game viewport. */
export function watchFullscreenBoard(host: HTMLElement): () => void {
	const selector = surfaces[host.localName];
	if (!selector) return () => {};
	let observer: ResizeObserver | undefined;
	let frame = 0;

	const stop = () => {
		observer?.disconnect();
		observer = undefined;
		cancelAnimationFrame(frame);
		frame = 0;
		host.style.removeProperty("--tp-game-board-zoom");
		host.ownerDocument.removeEventListener("fullscreenchange", onExit);
	};
	const fit = () => {
		frame = 0;
		if (host.ownerDocument.fullscreenElement !== host) {
			stop();
			return;
		}
		const board = host.querySelector<HTMLElement>(selector);
		const parent = board?.parentElement;
		if (!board || !parent) return;
		const style = getComputedStyle(host);
		const parentStyle = getComputedStyle(parent);
		const width =
			parent.clientWidth -
			parseFloat(parentStyle.paddingLeft) -
			parseFloat(parentStyle.paddingRight);
		const bounds = board.getBoundingClientRect();
		const top = bounds.top - host.getBoundingClientRect().top + host.scrollTop;
		// Long clue lists and secondary boards remain available below the main grid.
		const footer = host.querySelector(
			host.localName === "tp-suguru"
				? ':scope > [role="status"]'
				: `.${host.localName}-status`,
		);
		const reserve =
			footer && host.localName !== "tp-crossword"
				? Math.max(0, footer.getBoundingClientRect().bottom - bounds.bottom)
				: 0;
		const height =
			host.clientHeight - top - reserve - parseFloat(style.paddingBottom);
		if (width <= 0 || height <= 0) return;

		// A fixed board scales proportionally. Wrapping cards, clues and controls
		// can change the number of rows as they grow, so measure their fitted layout.
		if (!["tp-memory", "tp-loto", "tp-mastermind"].includes(host.localName)) {
			host.style.setProperty("--tp-game-board-zoom", "1");
			const natural = board.getBoundingClientRect();
			if (natural.width && natural.height)
				host.style.setProperty(
					"--tp-game-board-zoom",
					String(Math.min(width / natural.width, height / natural.height)),
				);
			return;
		}
		const fits = (scale: number) => {
			host.style.setProperty("--tp-game-board-zoom", String(scale));
			const rect = board.getBoundingClientRect();
			return (
				rect.width <= width + 0.5 &&
				rect.height <= height + 0.5 &&
				board.scrollWidth <= board.clientWidth + 1
			);
		};
		let low = 0;
		let high = 1;
		while (fits(high) && high < Math.max(width, height)) {
			low = high;
			high *= 2;
		}
		while (high - low > 0.005) {
			const mid = (low + high) / 2;
			if (fits(mid)) low = mid;
			else high = mid;
		}
		host.style.setProperty("--tp-game-board-zoom", String(low || high));
	};
	const schedule = () => {
		if (!frame) frame = requestAnimationFrame(fit);
	};
	const onExit = () => {
		if (host.ownerDocument.fullscreenElement !== host) stop();
	};
	const refresh = () => {
		stop();
		if (host.ownerDocument.fullscreenElement !== host) return;
		host.ownerDocument.addEventListener("fullscreenchange", onExit);
		observer = new ResizeObserver(schedule);
		observer.observe(host);
		// Observe the natural layout, including wrapped toolbars, status text and changing piles.
		const surface = host.querySelector<HTMLElement>(selector);
		for (
			let element = surface;
			element && element !== host;
			element = element.parentElement
		) {
			for (const sibling of element.parentElement?.children ?? [])
				observer.observe(sibling);
		}
		schedule();
	};
	host.addEventListener("fullscreenchange", refresh);
	return refresh;
}
