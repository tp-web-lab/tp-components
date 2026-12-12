import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { TpTikz } from "./tikz.js";

beforeEach(() => {
	vi.stubGlobal("IntersectionObserver", undefined);
});

afterEach(() => {
	document.body.replaceChildren();
	vi.unstubAllGlobals();
});
function frame(el: TpTikz): HTMLIFrameElement {
	const result = el.querySelector("iframe");
	if (!result) throw new Error("Missing frame");
	if (!result.contentWindow)
		Object.defineProperty(result, "contentWindow", {
			value: Object.create(window),
		});
	return result;
}
describe("tp-tikz", () => {
	it("keeps Unicode source and accepts size messages only from the current isolated frame", () => {
		const el = new TpTikz();
		el.value = String.raw`\begin{tikzpicture}\node{Début, Pépé};\end{tikzpicture}`;
		document.body.append(el);
		const first = frame(el);
		expect(el.shadowRoot).toBeNull();
		expect(el.contains(first)).toBe(true);
		expect(first.getAttribute("sandbox")).toBe("allow-scripts");
		expect(first.srcdoc).toContain("Pépé");
		const rendered = vi.fn();
		el.addEventListener("tp-tikz-rendered", rendered);
		window.dispatchEvent(
			new MessageEvent("message", {
				source: first.contentWindow,
				data: { type: "tp-tikz", ready: true, height: 240 },
			}),
		);
		expect(rendered).toHaveBeenCalledOnce();
		expect(first.style.height).toBe("240px");
		window.dispatchEvent(
			new MessageEvent("message", {
				source: first.contentWindow,
				data: { type: "tp-tikz", height: 80 },
			}),
		);
		expect(first.style.height).toBe("80px");
		el.value = String.raw`\begin{tikzpicture}\draw (0,0)--(1,1);\end{tikzpicture}`;
		const second = frame(el);
		expect(second).not.toBe(first);
		window.dispatchEvent(
			new MessageEvent("message", {
				source: first.contentWindow,
				data: { type: "tp-tikz", error: "Old error", height: 999 },
			}),
		);
		expect(frame(el)).toBe(second);
		el.remove();
		expect(el.querySelector("iframe")).toBeNull();
		document.body.append(el);
		expect(frame(el).srcdoc).toContain("draw");
	});
	it("reads inline source and recovers after invalid libraries", () => {
		const el = new TpTikz();
		el.innerHTML = String.raw`<script type="tp/tikz">\begin{tikzpicture}\draw (0,0)--(1,1);\end{tikzpicture}</script>`;
		document.body.append(el);
		expect(frame(el).srcdoc).toContain("draw");
		expect(el.querySelector('script[type="tp/tikz"]')?.textContent).toContain(
			"draw",
		);
		el.libraries = "bad}";
		expect(el.querySelector("[role=alert]")).not.toBeNull();
		el.libraries = "calc";
		expect(frame(el).srcdoc).toContain("calc");
		el.value = "";
		expect(el.querySelector("iframe")).toBeNull();
		expect(el.hasAttribute("aria-busy")).toBe(false);
	});
});

it("resizes the current drawing without recompiling and normalizes invalid scales", () => {
	const el = new TpTikz();
	el.scale = 1.8;
	el.value = String.raw`\begin{tikzpicture}\node{Scale};\end{tikzpicture}`;
	document.body.append(el);
	const current = frame(el);
	expect(current.srcdoc).toContain("let scale = 1.8;");
	const frameWindow = current.contentWindow;
	if (!frameWindow) throw new Error("Missing frame window");
	const post = vi.spyOn(frameWindow, "postMessage");
	el.scale = 0.75;
	expect(el.scale).toBe(0.75);
	expect(frame(el)).toBe(current);
	expect(post).toHaveBeenLastCalledWith(
		{ type: "tp-tikz-scale", scale: 0.75 },
		"*",
	);
	current.dispatchEvent(new Event("load"));
	expect(post).toHaveBeenLastCalledWith(
		{ type: "tp-tikz-scale", scale: 0.75 },
		"*",
	);
	for (const value of ["", "0", "-2", "NaN", "Infinity", "invalid"]) {
		el.setAttribute("scale", value);
		expect(el.scale).toBe(1);
		expect(frame(el)).toBe(current);
		expect(post).toHaveBeenLastCalledWith(
			{ type: "tp-tikz-scale", scale: 1 },
			"*",
		);
	}
	el.removeAttribute("scale");
	expect(el.scale).toBe(1);
	post.mockRestore();
});

function observeVisibility() {
	const observers: {
		show: (visible: boolean) => void;
		disconnect: ReturnType<typeof vi.fn>;
	}[] = [];
	vi.stubGlobal(
		"IntersectionObserver",
		class {
			disconnect = vi.fn();
			constructor(callback: IntersectionObserverCallback) {
				observers.push({
					disconnect: this.disconnect,
					show: (visible: boolean) =>
						callback(
							[{ isIntersecting: visible } as IntersectionObserverEntry],
							this as unknown as IntersectionObserver,
						),
				});
			}
			observe() {}
		},
	);
	return observers;
}

it("defers source fetch and compilation until visible, using the latest attributes only once", async () => {
	const observers = observeVisibility();
	const fetch = vi
		.fn()
		.mockResolvedValue(
			new Response(
				String.raw`\begin{tikzpicture}\node{Latest};\end{tikzpicture}`,
			),
		);
	vi.stubGlobal("fetch", fetch);
	const el = new TpTikz();
	el.src = "/old.tex";
	document.body.append(el);
	el.src = "/latest.tex";
	el.libraries = "calc";
	expect(fetch).not.toHaveBeenCalled();
	expect(el.querySelector("iframe")).toBeNull();
	expect(el.hasAttribute("aria-busy")).toBe(false);
	expect(observers).toHaveLength(1);
	observers[0]?.show(false);
	expect(fetch).not.toHaveBeenCalled();
	observers[0]?.show(true);
	await vi.waitFor(() => expect(el.querySelector("iframe")).not.toBeNull());
	expect(fetch).toHaveBeenCalledOnce();
	expect(String(fetch.mock.calls[0]?.[0])).toMatch(/\/latest\.tex$/);
	expect(frame(el).srcdoc).toContain("Latest");
	expect(frame(el).srcdoc).toContain("calc");
	const current = frame(el);
	observers[0]?.show(false);
	observers[0]?.show(true);
	expect(frame(el)).toBe(current);
	expect(fetch).toHaveBeenCalledOnce();
	expect(observers[0]?.disconnect).toHaveBeenCalledOnce();
});

it("supports eager activation of a pending hidden drawing without a second compilation", () => {
	const observers = observeVisibility();
	const panel = document.createElement("div");
	panel.hidden = true;
	const el = new TpTikz();
	el.value = "A drawing";
	panel.append(el);
	document.body.append(panel);
	expect(el.querySelector("iframe")).toBeNull();
	el.eager = true;
	const current = frame(el);
	expect(observers[0]?.disconnect).toHaveBeenCalledOnce();
	observers[0]?.show(true);
	el.eager = false;
	expect(frame(el)).toBe(current);
	const immediate = new TpTikz();
	immediate.eager = true;
	immediate.value = "Another drawing";
	panel.append(immediate);
	expect(frame(immediate).srcdoc).toContain("Another drawing");
	expect(observers).toHaveLength(1);
});

it("cancels visibility callbacks on removal and waits again after reconnection", () => {
	const observers = observeVisibility();
	const el = new TpTikz();
	el.innerHTML = '<script type="tp/tikz">Inline drawing</script>';
	document.body.append(el);
	el.remove();
	observers[0]?.show(true);
	expect(el.querySelector("iframe")).toBeNull();
	document.body.append(el);
	observers[0]?.show(true);
	expect(el.querySelector("iframe")).toBeNull();
	observers[1]?.show(true);
	expect(frame(el).srcdoc).toContain("Inline drawing");
	el.remove();
	document.body.append(el);
	expect(el.querySelector("iframe")).toBeNull();
	expect(el.hasAttribute("aria-busy")).toBe(false);
	observers[2]?.show(true);
	expect(frame(el).srcdoc).toContain("Inline drawing");
});
