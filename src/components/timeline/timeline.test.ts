import { afterEach, describe, expect, it, vi } from "vitest";
import { TpTimeline } from "./timeline.js";

// The browser loads Docutils through Pyodide. Exercise the component boundary in jsdom.
vi.mock("../restructuredtext/restructuredtext.js", () => ({
	renderRestructuredTextToHtml(source: string) {
		expect(source).toBe("Time\n   1900\n\nTitle\n   Welcome");
		return '<dl class="simple"><dt>Time</dt><dd><p>1900</p></dd><dt>Title</dt><dd><p>Welcome</p></dd></dl>';
	},
}));

/** Creates an event with optional rich content. */
function event(content = ""): string {
	return `<dl><dt>Time</dt><dd>09:00</dd><dt>Title</dt><dd>Welcome</dd>${content}</dl>`;
}

/** Connects a timeline with declarative source. */
function mount(source = event()): TpTimeline {
	const element = document.createElement("tp-timeline");
	element.innerHTML = source;
	document.body.append(element);
	return element;
}

afterEach(() => document.body.replaceChildren());

describe("tp-timeline", () => {
	it("scrolls the horizontal list with arrows without handling nested controls", () => {
		const element = mount(
			event("<dt>Content</dt><dd><button>Action</button></dd>"),
		);
		element.orientation = "horizontal";
		const list = element.querySelector("ol");
		if (!list) throw new Error("Missing list");
		list.dispatchEvent(
			new KeyboardEvent("keydown", {
				key: "ArrowRight",
				bubbles: true,
				cancelable: true,
			}),
		);
		expect(list.scrollLeft).toBe(80);
		element.scrollPage(-1);
		expect(list.scrollLeft).toBe(0);
		element.scrollPage(1);
		expect(list.scrollLeft).toBe(80);
		list.dispatchEvent(
			new KeyboardEvent("keydown", { key: "ArrowLeft", bubbles: true }),
		);
		expect(list.scrollLeft).toBe(0);
		list.dispatchEvent(
			new KeyboardEvent("keydown", { key: "Enter", bubbles: true }),
		);
		list.dispatchEvent(
			new KeyboardEvent("keydown", {
				key: "ArrowRight",
				ctrlKey: true,
				bubbles: true,
			}),
		);
		element
			.querySelector("button")
			?.dispatchEvent(
				new KeyboardEvent("keydown", { key: "ArrowRight", bubbles: true }),
			);
		expect(list.scrollLeft).toBe(0);
		element.orientation = "vertical";
		list.dispatchEvent(
			new KeyboardEvent("keydown", { key: "ArrowRight", bubbles: true }),
		);
		expect(list.scrollLeft).toBe(0);
		element.orientation = "horizontal";
		element.remove();
		list.dispatchEvent(
			new KeyboardEvent("keydown", { key: "ArrowRight", bubbles: true }),
		);
		expect(list.scrollLeft).toBe(0);
	});
	it("splits repeated Time groups emitted by native markup parsers", () => {
		const element = mount(
			`<dl>${event().replace(/<\/?dl>/g, "")}${event().replace(/<\/?dl>/g, "")}</dl>`,
		);
		expect(element.querySelectorAll("ol > li")).toHaveLength(2);
	});
	it("does not consume a partially invalid grouped source or blank required fields", () => {
		const element = mount(
			"<dl><dt>Time</dt><dd>Today</dd><dt>Title</dt><dd>First</dd><dt>Time</dt><dd>Tomorrow</dd><dt>Title</dt><dd> </dd></dl>",
		);
		expect(element.querySelector("ol")).toBeNull();
		expect(element.querySelectorAll("dl dd")).toHaveLength(4);
	});
	it("registers and defaults to horizontal with inherited attributes", () => {
		expect(customElements.get("tp-timeline")).toBe(TpTimeline);
		expect(TpTimeline.observedAttributes).toEqual([
			"dir",
			"lang",
			"orientation",
			"src",
			"value",
			"interactive",
		]);
		const element = mount();
		expect(element.orientation).toBe("horizontal");
		expect(element.dataset.orientation).toBe("horizontal");
		expect(element.querySelector("ol")?.tabIndex).toBe(0);
		expect(element.querySelectorAll("ol > li")).toHaveLength(1);
		expect(element.querySelector("dl")).toBeNull();
	});

	it("places times and content in separate areas and supplies an empty circle", () => {
		const element = mount(
			`${event("<dt>Content</dt><dd><strong>Meet the team.</strong></dd>")}${event()}`,
		);
		expect(element.querySelectorAll("ol > li")).toHaveLength(2);
		expect(element.querySelector(".tp-timeline-time")?.textContent).toBe(
			"09:00",
		);
		expect(element.querySelector(".tp-timeline-title")?.textContent).toBe(
			"Welcome",
		);
		expect(
			element.querySelector(".tp-timeline-content strong")?.textContent,
		).toBe("Meet the team.");
		expect(element.querySelector(".tp-timeline-icon")?.childNodes).toHaveLength(
			0,
		);
		expect(
			element.querySelector(".tp-timeline-marker")?.getAttribute("aria-hidden"),
		).toBe("true");
		expect(element.querySelectorAll(".tp-timeline-content")).toHaveLength(1);
	});

	it("preserves original nodes, nested lists and event listeners", () => {
		const element = document.createElement("tp-timeline");
		element.innerHTML = event(
			'<dt>Icon</dt><dd><tp-icon name="home"></tp-icon></dd><dt>Content</dt><dd><button>Try</button><dl><dt>Nested</dt><dd>Kept</dd></dl></dd>',
		);
		const button = element.querySelector("button");
		const clicked = vi.fn();
		button?.addEventListener("click", clicked);
		document.body.append(element);
		expect(element.querySelector("button")).toBe(button);
		button?.click();
		expect(clicked).toHaveBeenCalledOnce();
		expect(
			element.querySelector(".tp-timeline-icon tp-icon")?.getAttribute("name"),
		).toBe("home");
		expect(element.querySelector(".tp-timeline-content dl")?.textContent).toBe(
			"NestedKept",
		);
		expect(element.getAttribute("data-source")).toContain("<dt>Time</dt>");
	});

	it("changes orientation before and after connection without replacing events", () => {
		const element = document.createElement("tp-timeline");
		element.orientation = "horizontal";
		element.innerHTML = event();
		document.body.append(element);
		const item = element.querySelector("li");
		expect(element.querySelector("ol")?.tabIndex).toBe(0);
		element.orientation = "vertical";
		expect(element.querySelector("li")).toBe(item);
		expect(element.querySelector("ol")?.hasAttribute("tabindex")).toBe(false);
		element.setAttribute("orientation", "unknown");
		expect(element.orientation).toBe("horizontal");
		element.removeAttribute("orientation");
		expect(element.dataset.orientation).toBe("horizontal");
	});

	it("accepts trimmed case-insensitive field names and multiple descriptions", () => {
		const element = mount(
			"<dl><dd>Ignored</dd><dt> TITLE </dt><dd>First</dd><dd> second</dd><dt> time </dt><dd>Today</dd><dt>Unknown</dt><dd>Ignored</dd></dl>",
		);
		expect(element.querySelector(".tp-timeline-title")?.textContent).toBe(
			"First second",
		);
		expect(element.querySelector(".tp-timeline-time")?.textContent).toBe(
			"Today",
		);
	});

	it("handles empty content and late insertion without duplicate events", async () => {
		const element = mount("");
		expect(element.querySelector("ol")).toBeNull();
		element.insertAdjacentHTML("beforeend", event());
		await Promise.resolve();
		expect(element.querySelectorAll("li")).toHaveLength(1);
		element.insertAdjacentHTML("beforeend", event());
		await Promise.resolve();
		expect(element.querySelectorAll("li")).toHaveLength(2);
	});

	it("retains invalid source with an informative warning", () => {
		const element = mount("<dl><dt>Title</dt><dd>Missing time</dd></dl>");
		expect(element.querySelector("dl")).not.toBeNull();
		expect(element.querySelector("tp-callout")?.textContent).toContain(
			"requires Time and Title",
		);
		expect(element.querySelector("ol")).toBeNull();
	});

	it("resumes after reconnection and clears resolved diagnostics", async () => {
		const element = mount("<dl><dt>Time</dt><dd>Today</dd></dl>");
		element.remove();
		element
			.querySelector("dl")
			?.insertAdjacentHTML("beforeend", "<dt>Title</dt><dd>Fixed</dd>");
		await Promise.resolve();
		expect(element.querySelector("ol")).toBeNull();
		document.body.append(element);
		expect(element.querySelector("tp-callout")).toBeNull();
		expect(element.querySelectorAll("li")).toHaveLength(1);
		element.remove();
		document.body.append(element);
		expect(element.querySelectorAll("li")).toHaveLength(1);
	});

	it("shares one stylesheet between instances", () => {
		mount();
		mount();
		expect(document.querySelectorAll("#tp-timeline-styles")).toHaveLength(1);
	});
});

describe("Imported timeline data", () => {
	const data = JSON.stringify({
		events: [
			{ start_date: { year: 1704 }, text: { headline: "Newton" } },
			{
				start_date: { year: 1590 },
				text: {
					headline: "Microscope",
					text: '<em>Lens</em><img src=x onerror="bad()">',
				},
			},
		],
	});
	it("sorts and sanitizes slides and preserves the original list when switching back", () => {
		const el = mount();
		el.value = data;
		expect(el.querySelector("[data-slide]")?.textContent).toContain(
			"Microscope",
		);
		expect(el.querySelector("[data-slide] img")).toBeNull();
		expect(el.querySelector("[data-slide] em")?.textContent).toBe("Lens");
		el.nextEvent();
		expect(el.selectedIndex).toBe(1);
		el.nextEvent();
		expect(el.selectedIndex).toBe(1);
		el.previousEvent();
		expect(el.selectedIndex).toBe(0);
		el.removeAttribute("value");
		expect(el.querySelector("ol")?.textContent).toContain("Welcome");
	});
	it("supports internal JSON and keyboard navigation on dates", () => {
		const el = mount(`<script type="tp/timeline">${data}</script>`);
		expect(el.querySelectorAll("tp-slider > tp-button")).toHaveLength(2);
		el.querySelector("tp-slider > tp-button > button")?.dispatchEvent(
			new KeyboardEvent("keydown", { key: "End" }),
		);
		expect(el.selectedIndex).toBe(1);
		expect(document.activeElement).toBe(
			el.querySelector(
				"tp-slider > tp-button:not([outlined]) > button[aria-current=step]",
			),
		);
		expect(el.querySelector("[data-active]")?.getAttribute("data-tick")).toBe(
			"1",
		);
	});
	it("reports malformed input and recovers on replacement", async () => {
		const el = mount();
		el.value = "{";
		await Promise.resolve();
		expect(el.querySelector('[role="alert"]')).not.toBeNull();
		el.value = data;
		expect(el.selectedIndex).toBe(0);
	});
	it("ignores superseded external loads", async () => {
		let finish: (response: Response) => void = () => {};
		vi.stubGlobal(
			"fetch",
			() =>
				new Promise<Response>((r) => {
					finish = r;
				}),
		);
		try {
			const el = mount();
			el.setAttribute("src", "https://example.org/data.json");
			el.value = data;
			expect(el.selectedIndex).toBe(-1);
			el.removeAttribute("src");
			el.nextEvent();
			finish(new Response(data));
			await new Promise((r) => setTimeout(r, 0));
			expect(el.selectedIndex).toBe(1);
		} finally {
			vi.unstubAllGlobals();
		}
	});
});

it("retargets the same axis immediately during rapid navigation", () => {
	const el = mount();
	el.value = JSON.stringify({
		events: [1590, 1611, 1704].map((year) => ({
			start_date: { year },
			text: { headline: String(year) },
		})),
	});
	const axis = el.querySelector<HTMLElement>("[data-axis]");
	const pos = () => axis?.style.getPropertyValue("--tp-timeline-position");
	expect(pos()).toBe("0%");
	el.nextEvent();
	el.nextEvent();
	el.previousEvent();
	expect(el.selectedIndex).toBe(1);
	expect(el.querySelector("[data-axis]")).toBe(axis);
	expect(pos()).toBe(
		axis
			?.querySelector<HTMLElement>('[data-tick="1"]')
			?.style.getPropertyValue("--tp-timeline-tick"),
	);
	expect(el.querySelector("[data-slide]")?.getAttribute("data-direction")).toBe(
		"backward",
	);
	el.nextEvent();
	expect(pos()).toBe("100%");
});

it("aligns the outer button edges and the middle button center with their ticks", () => {
	const el = mount();
	el.value = JSON.stringify({
		events: [1601, 1602, 1605].map((year) => ({ start_date: { year } })),
	});
	const axis = el.querySelector<HTMLElement>("[data-axis]");
	const strip = el.querySelector<HTMLElement>("[data-dates]");
	if (!axis || !strip) throw Error("Missing date navigator");
	vi.spyOn(axis, "getBoundingClientRect").mockReturnValue(
		new DOMRect(10, 0, 400, 2),
	);
	const buttons = strip.querySelectorAll("button");
	const expectedOffsets = [490, 430, 170];
	expect(buttons).toHaveLength(expectedOffsets.length);
	for (const button of buttons) {
		vi.spyOn(button, "getBoundingClientRect").mockReturnValue(
			new DOMRect(500, 0, 80, 24),
		);
	}
	for (const [index, expectedOffset] of expectedOffsets.entries()) {
		strip.scrollLeft = 0;
		el.selectEvent(index);
		expect(strip.scrollLeft).toBeCloseTo(expectedOffset, 0);
	}
});

it("keeps all frames in the sizing grid and activates only the selected frame", () => {
	const el = mount();
	el.value = JSON.stringify({
		events: [
			{ start_date: { year: 1590 }, text: { headline: "Short" } },
			{
				start_date: { year: 1704 },
				text: { headline: "Long", text: "Description ".repeat(100) },
				media: { url: "https://example.org/photo.jpg" },
			},
		],
	});
	const frames = Array.from(el.querySelectorAll("[data-stage] > [data-frame]"));
	expect(frames).toHaveLength(2);
	expect(frames[1]?.querySelector("img")?.hasAttribute("src")).toBe(false);
	for (const i of [1, 0, 1]) {
		el.selectEvent(i);
		expect(el.querySelector("[data-slide]")).toBe(frames[i]);
		expect(el.querySelector("[data-frame][inert][aria-hidden=true]")).toBe(
			frames[1 - i],
		);
		expect(el.querySelectorAll("[data-stage] > [data-frame]")).toHaveLength(2);
	}
	expect(frames[1]?.querySelector("img")?.src).toBe(
		"https://example.org/photo.jpg",
	);
});

it("uses the same rich event nodes in both views and accepts arbitrary time labels", () => {
	const el = mount(
		`${event(
			'<dt>Content</dt><dd><details open><summary>More</summary><input value="draft"></details></dd>',
		)}${event()}`,
	);
	const input = el.querySelector("input");
	if (!input) throw Error("Missing input");
	input.value = "edited";
	const times = el.querySelectorAll(".tp-timeline-time");
	if (times[0]) times[0].textContent = "Before breakfast";
	el.interactive = true;
	expect(el.querySelector("tp-slider button")?.textContent).toBe(
		"Before breakfast",
	);
	expect(el.querySelector("[data-slide] input")).toBe(input);
	el.nextEvent();
	expect(el.selectedIndex).toBe(1);
	el.previousEvent();
	expect(el.querySelector("[data-slide] input")).toBe(input);
	el.interactive = false;
	expect(el.querySelector("ol input")).toBe(input);
	expect(input.value).toBe("edited");
	expect(el.querySelector("[inert]")).toBeNull();
});
it("keeps the title in the authored content column in both views", () => {
	const el = mount(
		event(
			'<dt>Content</dt><dd><tp-sidebar><figure></figure><div><slot name="title"></slot><p>Description</p></div></tp-sidebar></dd>',
		),
	);
	for (const interactive of [false, true, false]) {
		el.interactive = interactive;
		expect(
			el.querySelector("tp-sidebar > div > .tp-timeline-title")?.textContent,
		).toBe("Welcome");
		expect(el.querySelectorAll(".tp-timeline-title")).toHaveLength(1);
	}
});

it("imports a quoted CSV event using the same date navigator", () => {
	const el = mount();
	el.value =
		'Year,Headline,Text\n1704,Newton,"Light, colours"\n1665,Grimaldi,Diffraction';
	expect(el.querySelector("[data-slide]")?.textContent).toContain("Grimaldi");
	el.nextEvent();
	expect(el.querySelector("[data-slide]")?.textContent).toContain(
		"Light, colours",
	);
});

it("keeps the active event while changing the interactive navigation axis", () => {
	const el = mount(event() + event() + event());
	el.interactive = true;
	const slider = el.querySelector("tp-slider");
	const nav = el.querySelector("nav");
	const buttons = slider?.querySelectorAll("button");
	expect(slider?.getAttribute("orientation")).toBe("horizontal");
	el.nextEvent();
	el.orientation = "vertical";
	expect(slider?.getAttribute("orientation")).toBe("vertical");
	expect(nav?.querySelector("tp-icon-button")?.getAttribute("name")).toBe(
		"chevron-up",
	);
	buttons?.[1]?.dispatchEvent(
		new KeyboardEvent("keydown", { key: "ArrowDown" }),
	);
	expect(el.selectedIndex).toBe(2);
	expect(document.activeElement).toBe(buttons?.[2]);
	el.orientation = "horizontal";
	expect(el.selectedIndex).toBe(2);
	expect(slider?.getAttribute("orientation")).toBe("horizontal");
});

it("switches the date strip on resize and honors an explicit axis", () => {
	const el = mount(event() + event());
	let resize = () => {};
	let width = 1024;
	let viewport = 600;
	const screenWidth = vi
		.spyOn(document.documentElement, "clientWidth", "get")
		.mockImplementation(() => viewport);
	vi.spyOn(el, "clientWidth", "get").mockImplementation(() => width);
	vi.stubGlobal(
		"ResizeObserver",
		class {
			constructor(private callback: () => void) {}
			observe(target: Element) {
				if (target === el) resize = this.callback;
			}
			disconnect() {}
		},
	);
	try {
		el.interactive = true;
		el.nextEvent();
		const slider = el.querySelector("tp-slider");
		expect(slider?.getAttribute("orientation")).toBe("vertical");
		viewport = 1024;
		for (const size of [769, 768, 640, 1024]) {
			width = size;
			resize();
			expect(slider?.getAttribute("orientation")).toBe(
				size <= 768 ? "vertical" : "horizontal",
			);
			expect(el.selectedIndex).toBe(1);
		}
		el.orientation = "horizontal";
		width = 360;
		resize();
		expect(slider?.getAttribute("orientation")).toBe("horizontal");
		el.removeAttribute("orientation");
		expect(slider?.getAttribute("orientation")).toBe("vertical");
	} finally {
		screenWidth.mockRestore();
		vi.unstubAllGlobals();
	}
});

it("moves the decorative marker into the authored title only in interactive mode", () => {
	const el = mount(
		event(
			'<dt>Icon</dt><dd><tp-icon name="home"></tp-icon></dd><dt>Content</dt><dd><tp-sidebar><figure></figure><div><slot name="title"></slot></div></tp-sidebar></dd>',
		),
	);
	const marker = el.querySelector("li > .tp-timeline-marker");
	expect(marker).not.toBeNull();
	for (const orientation of ["horizontal", "vertical"] as const) {
		el.orientation = orientation;
		el.interactive = true;
		expect(el.querySelector("tp-sidebar .tp-timeline-title")?.firstChild).toBe(
			marker,
		);
		el.interactive = false;
		expect(el.querySelector("li > .tp-timeline-marker")).toBe(marker);
	}
});

it.each(["horizontal", "vertical"] as const)(
	"moves the %s cursor between proportional ticks by pointer and keyboard",
	(orientation) => {
		const el = mount();
		el.orientation = orientation;
		el.value = JSON.stringify({
			events: [1600, 1610, 1700].map((year) => ({
				start_date: { year },
				text: { headline: String(year) },
			})),
		});
		const axis = el.querySelector<HTMLElement>('[role="slider"][data-axis]');
		if (!axis) throw Error("Missing timeline cursor");
		vi.spyOn(axis, "getBoundingClientRect").mockReturnValue(
			new DOMRect(10, 10, 100, 100),
		);
		let captured = -1;
		Object.assign(axis, {
			setPointerCapture: (id: number) => {
				captured = id;
			},
			hasPointerCapture: (id: number) => captured === id,
		});
		const point = (type: string, coordinate: number) => {
			const event = new MouseEvent(type, {
				bubbles: true,
				clientX: orientation === "horizontal" ? coordinate : 10,
				clientY: orientation === "vertical" ? coordinate : 10,
			});
			Object.assign(event, { isPrimary: true, pointerId: 1 });
			axis.dispatchEvent(event);
		};
		point("pointerdown", 24);
		expect(el.selectedIndex).toBe(1);
		point("pointermove", 150);
		expect(el.selectedIndex).toBe(2);
		expect(axis.getAttribute("aria-valuenow")).toBe("3");
		for (const [key, index] of [
			[orientation === "vertical" ? "ArrowUp" : "ArrowLeft", 1],
			["Home", 0],
			["End", 2],
		] as const) {
			axis.dispatchEvent(new KeyboardEvent("keydown", { key, bubbles: true }));
			expect(el.selectedIndex).toBe(index);
			expect(document.activeElement).toBe(axis);
		}
	},
);

it.each([
	[
		"json",
		JSON.stringify({
			events: [{ start_date: { year: 1900 }, text: { headline: "Welcome" } }],
		}),
	],
	["csv", "Year,Headline\n1900,Welcome"],
	[
		"html",
		"<tp-timeline><dl><dt>Time</dt><dd>1900</dd><dt>Title</dt><dd>Welcome</dd></dl></tp-timeline>",
	],
	["md", "Time\n: 1900\n\nTitle\n: Welcome"],
	["adoc", "Time:: 1900\nTitle:: Welcome"],
	["rst", "Time\n   1900\n\nTitle\n   Welcome"],
	[
		"tex",
		String.raw`\begin{description}\item[{Time}] 1900
\item[{Title}] Welcome
\end{description}`,
	],
])("loads a .%s timeline through src", async (extension, source) => {
	vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response(source)));
	try {
		const el = document.createElement("tp-timeline");
		el.setAttribute("src", "https://example.org/events." + extension + "?v=1");
		document.body.append(el);
		await vi.waitFor(
			() => {
				expect(el.querySelector('[role="alert"]')?.textContent).toBeUndefined();
				expect(
					el
						.querySelector("[data-slide] :is(.tp-timeline-title, strong)")
						?.textContent?.trim(),
				).toBe("Welcome");
			},
			{ timeout: 10000 },
		);
		expect(el.querySelector("[data-dates] tp-button")?.textContent).toContain(
			"1900",
		);
	} finally {
		vi.unstubAllGlobals();
	}
});

it("retains the authored title slot, references and relative illustrations of an external timeline", async () => {
	const source = event(
		'<dt>Content</dt><dd><tp-sidebar><img src="microscope.jpg"><div><slot name="title"></slot><tp-ref href="^microscope"></tp-ref></div></tp-sidebar></dd>',
	);
	vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response(source)));
	try {
		const el = mount();
		el.setAttribute("src", "https://example.org/optics/history.html");
		await vi.waitFor(() =>
			expect(
				el.querySelector("[data-slide] tp-sidebar .tp-timeline-title")
					?.textContent,
			).toBe("Welcome"),
		);
		expect(el.querySelector("[data-slide] img")?.getAttribute("src")).toBe(
			"https://example.org/optics/microscope.jpg",
		);
		expect(el.querySelector("[data-slide] tp-ref")?.getAttribute("href")).toBe(
			"^microscope",
		);
		el.removeAttribute("src");
		expect(el.querySelector("ol[data-imported]")).toBeNull();
		expect(el.querySelectorAll("ol > li")).toHaveLength(1);
	} finally {
		vi.unstubAllGlobals();
	}
});
