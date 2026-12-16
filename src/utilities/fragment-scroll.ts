/**
 * @module utilities/documents/fragment-scroll
 * @summary Alignment of fragment destinations in scrolling readers.
 */

/** Keep a fragment aligned until reader input or an explicit scroll restoration. */
export function followFragment(
	container: HTMLElement,
	target: HTMLElement,
): () => void {
	const pin = target.localName === "tp-post-it";
	let frame = 0;
	let stopped = false;
	const align = (): void => {
		frame = 0;
		if (stopped || !container.contains(target)) return;
		const delta =
			target.getBoundingClientRect().top -
			container.getBoundingClientRect().top -
			container.clientTop -
			(pin
				? Number.parseFloat(getComputedStyle(target).scrollMarginTop) || 0
				: 0);
		if (Math.abs(delta) > 0.5) container.scrollTop += delta;
	};
	const schedule = (): void => {
		if (!stopped && frame === 0) frame = requestAnimationFrame(align);
	};
	const observer =
		typeof ResizeObserver === "undefined" ? null : new ResizeObserver(schedule);
	const stop = (): void => {
		stopped = true;
		container.removeEventListener("scroll", schedule);
		clearTimeout(timer);
		observer?.disconnect();
		cancelAnimationFrame(frame);
		for (const type of [
			"wheel",
			"touchstart",
			"pointerdown",
			"keydown",
			"tp-scroll-restoration",
		]) {
			container.removeEventListener(type, stop);
		}
	};
	for (const type of [
		"wheel",
		"touchstart",
		"pointerdown",
		"keydown",
		"tp-scroll-restoration",
	]) {
		container.addEventListener(type, stop, { passive: true });
	}
	// A delayed scroll from the outgoing list can displace the newly opened paper.
	// Keep the initial alignment only until the first reader input or navigation settles.
	const timer = pin ? setTimeout(stop, 1200) : undefined;
	if (pin) container.addEventListener("scroll", schedule, { passive: true });
	observer?.observe(container);
	for (const child of container.children) observer?.observe(child);
	align();
	return stop;
}
