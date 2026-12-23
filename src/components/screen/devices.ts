/** @module components/screen/devices */
export type TpScreenDevice =
	| "phone-portrait"
	| "phone-landscape"
	| "tablet-portrait"
	| "tablet-landscape"
	| "laptop"
	| "desktop"
	| "default"
	| "16:9"
	| "3:2"
	| "4:3"
	| "1:1"
	| "3:4"
	| "2:3"
	| "9:16";
export const TP_SCREEN_DEVICES = {
	"phone-portrait": { label: "Phone portrait", width: 390, height: 844 },
	"phone-landscape": { label: "Phone landscape", width: 844, height: 390 },
	"tablet-portrait": { label: "Tablet portrait", width: 768, height: 1024 },
	"tablet-landscape": { label: "Tablet landscape", width: 1024, height: 768 },
	laptop: { label: "Laptop", width: 1366, height: 768 },
	desktop: { label: "Desktop", width: 1920, height: 1080 },
	default: { label: "default", width: 0, height: 0 },
	"16:9": { label: "16:9", width: 16, height: 9 },
	"3:2": { label: "3:2", width: 3, height: 2 },
	"4:3": { label: "4:3", width: 4, height: 3 },
	"1:1": { label: "1:1", width: 1, height: 1 },
	"3:4": { label: "3:4", width: 3, height: 4 },
	"2:3": { label: "2:3", width: 2, height: 3 },
	"9:16": { label: "9:16", width: 9, height: 16 },
} as const;

/** Resolve an optional device attribute without loading the preview UI. */
export function screenDevice(value: string | null): TpScreenDevice {
	return value && Object.hasOwn(TP_SCREEN_DEVICES, value)
		? (value as TpScreenDevice)
		: "default";
}
