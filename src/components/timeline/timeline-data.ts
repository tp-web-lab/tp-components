/** @module components/timeline/types
 * Imports chronological data for the native timeline player.
 */
import DOMPurify from "dompurify";
import { renderMarkupSource } from "../../utilities/render-markup-source.js";
import { parseCsv } from "../csv-table/csv.js";

type Parts = Partial<
	Record<
		"year" | "month" | "day" | "hour" | "minute" | "second" | "millisecond",
		number | string
	>
> & { display_date?: string };
interface ImportedEvent {
	start_date?: Parts;
	end_date?: Parts;
	text?: { headline?: string; text?: string };
	media?: { url?: string; alt?: string; caption?: string; credit?: string };
}

/** A dated slide with its localized display label and chronological coordinate. */
export interface TimelineSlide extends ImportedEvent {
	label: string;
	point?: number;
}

/** Reads an ISO year/date or a 24-hour clock value used in a Time field. */
export function timelineCoordinate(value: string): number | undefined {
	const clock = /^(\d{1,2}):(\d{2})(?::(\d{2}))?$/.exec(value);
	if (clock)
		return (
			Number(clock[1]) * 3600 + Number(clock[2]) * 60 + Number(clock[3] || 0)
		);
	if (/^[+-]?\d+$/.test(value)) return dateParts({ year: value }, "en").point;
	const ms = /^\d{4}-\d{2}-\d{2}/.test(value) ? Date.parse(value) : Number.NaN;
	return Number.isFinite(ms) ? ms : undefined;
}

function dateParts(d: Parts, locale: string) {
	const year = Number(d.year);
	if (d.year == null || !Number.isSafeInteger(year))
		throw Error("Invalid timeline year");
	const date = new Date(0);
	date.setUTCFullYear(year, Number(d.month ?? 1) - 1, Number(d.day ?? 1));
	date.setUTCHours(
		Number(d.hour ?? 0),
		Number(d.minute ?? 0),
		Number(d.second ?? 0),
		Number(d.millisecond ?? 0),
	);
	const ms = date.valueOf();
	const point = Number.isFinite(ms) ? ms : (year - 1970) * 31556952000;
	if (
		Number.isFinite(ms) &&
		(date.getUTCFullYear() !== year ||
			date.getUTCMonth() !== Number(d.month ?? 1) - 1 ||
			date.getUTCDate() !== Number(d.day ?? 1))
	)
		throw Error("Invalid timeline date");
	const label =
		d.display_date ||
		(!Number.isFinite(ms) || d.month == null
			? String(year)
			: new Intl.DateTimeFormat(locale, {
					timeZone: "UTC",
					year: "numeric",
					month: "long",
					day: d.day != null ? "numeric" : undefined,
					hour: d.hour != null ? "2-digit" : undefined,
					minute: d.minute != null ? "2-digit" : undefined,
					second: d.second != null ? "2-digit" : undefined,
					era: year <= 0 ? "short" : undefined,
				}).format(date));
	return { point, label };
}

function csvData(source: string) {
	const [headers, ...rows] = parseCsv(source, ",");
	if (!headers) throw Error("Missing CSV header");
	const keys = headers.map((key) => key.toLowerCase().trim());
	const events: ImportedEvent[] = [];
	let title: ImportedEvent | undefined;
	for (const row of rows) {
		const cell = (key: string) => row[keys.indexOf(key)]?.trim() || undefined;
		const date = (prefix: string): Parts | undefined => {
			const year = cell(`${prefix}year`);
			if (!year) return undefined;
			const [hour, minute, second] = cell(`${prefix}time`)?.split(":") ?? [];
			return {
				year,
				month: cell(`${prefix}month`),
				day: cell(`${prefix}day`),
				hour,
				minute,
				second,
				display_date: prefix ? undefined : cell("display date"),
			};
		};
		const entry = {
			start_date: date(""),
			end_date: date("end "),
			text: { headline: cell("headline"), text: cell("text") },
			media: {
				url: cell("media"),
				caption: cell("media caption"),
				credit: cell("media credit"),
			},
		};
		if (cell("type")?.toLowerCase() === "title") title = entry;
		else if (cell("type")?.toLowerCase() !== "era") events.push(entry);
	}
	return { events, title };
}

/** Imports JSON events or a TimelineJS CSV sheet, retaining partial dates and intervals. */
export function importTimeline(
	source: string,
	locale: string,
): TimelineSlide[] {
	const data = source.trimStart().startsWith("{")
		? JSON.parse(source)
		: csvData(source);
	if (!Array.isArray(data?.events) || !data.events.length)
		throw Error("No timeline events");
	const convert = (event: ImportedEvent): TimelineSlide => {
		const start = event.start_date && dateParts(event.start_date, locale);
		const end = event.end_date && dateParts(event.end_date, locale);
		return {
			...event,
			point: start?.point,
			label: [start?.label, end?.label].filter(Boolean).join(" – "),
		};
	};
	const slides: TimelineSlide[] = data.events.map((event: ImportedEvent) => {
		if (!event?.start_date) throw Error("Missing event date");
		return convert(event);
	});
	slides.sort((a, b) => (a.point ?? 0) - (b.point ?? 0));
	if (data.title) slides.unshift(convert(data.title));
	return slides;
}

/** Groups definition-list fields into events, including repeated Time entries. */
export function timelineEntries(source: Element) {
	let fields = new Map<string, Node[]>();
	const entries = [fields];
	let key = "";
	for (const child of Array.from(source.children)) {
		if (child.localName === "dt") {
			key = child.textContent?.trim().toLowerCase() ?? "";
			// Native markup may combine consecutive definition lists.
			if (key === "time" && fields.has("time")) {
				fields = new Map<string, Node[]>();
				entries.push(fields);
			}
		} else if (child.localName === "dd") {
			const nodes = fields.get(key) ?? [];
			nodes.push(...Array.from(child.childNodes));
			fields.set(key, nodes);
		}
	}
	return entries;
}

/** Reads authored timeline entries from an external markup document. */
export async function renderTimelineMarkup(
	source: string,
	url: URL,
	extension: string,
): Promise<Element[]> {
	const html = await renderMarkupSource(source, url, extension);
	const template = document.createElement("template");
	template.innerHTML = html;
	// DOMPurify removes name="title" to prevent DOM clobbering. Preserve this
	// specific layout slot without relaxing that protection for other elements.
	for (const slot of template.content.querySelectorAll('slot[name="title"]'))
		slot.setAttribute("name", "tp-timeline-title-slot");
	template.innerHTML = DOMPurify.sanitize(template.innerHTML, {
		USE_PROFILES: { html: true },
		ADD_TAGS: [
			"tp-timeline",
			"tp-sidebar",
			"tp-ref",
			"tp-note",
			"tp-icon",
			"slot",
		],
		ADD_ATTR: ["side-width", "ref", "library"],
		ALLOW_DATA_ATTR: false,
	});
	for (const slot of template.content.querySelectorAll(
		'slot[name="tp-timeline-title-slot"]',
	))
		slot.setAttribute("name", "title");
	const root =
		template.content.querySelector("tp-timeline") ?? template.content;
	const lists = Array.from(root.querySelectorAll("dl")).filter(
		(list) => !list.parentElement?.closest("dl"),
	);
	if (!lists.length) throw Error("No timeline events");
	for (const element of root.querySelectorAll("img[src], a[href]")) {
		const attr = element.localName === "img" ? "src" : "href";
		const value = element.getAttribute(attr);
		if (!value || value.startsWith("#")) continue;
		try {
			element.setAttribute(attr, new URL(value, url).href);
		} catch {
			element.removeAttribute(attr);
		}
	}
	return lists;
}
