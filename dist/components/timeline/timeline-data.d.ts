type Parts = Partial<Record<"year" | "month" | "day" | "hour" | "minute" | "second" | "millisecond", number | string>> & {
    display_date?: string;
};
interface ImportedEvent {
    start_date?: Parts;
    end_date?: Parts;
    text?: {
        headline?: string;
        text?: string;
    };
    media?: {
        url?: string;
        alt?: string;
        caption?: string;
        credit?: string;
    };
}
/** A dated slide with its localized display label and chronological coordinate. */
export interface TimelineSlide extends ImportedEvent {
    label: string;
    point?: number;
}
/** Reads an ISO year/date or a 24-hour clock value used in a Time field. */
export declare function timelineCoordinate(value: string): number | undefined;
/** Imports JSON events or a TimelineJS CSV sheet, retaining partial dates and intervals. */
export declare function importTimeline(source: string, locale: string): TimelineSlide[];
/** Groups definition-list fields into events, including repeated Time entries. */
export declare function timelineEntries(source: Element): Map<string, Node[]>[];
/** Reads authored timeline entries from an external markup document. */
export declare function renderTimelineMarkup(source: string, url: URL, extension: string): Promise<Element[]>;
export {};
