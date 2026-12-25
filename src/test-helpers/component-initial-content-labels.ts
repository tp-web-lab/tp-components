const fiveTabs = new Set([
	"code-viewer",
	"metronome",
	"metronome-player",
	"metronome-playlist",
	"pickers",
	"tools",
	"zip-archive",
]);

export function initialContentLabels(name: string) {
	return [
		"no content",
		"value attribute",
		// Some pages omit the internal HTML tab.
		...(fiveTabs.has(name) ? [] : ["internal html"]),
		"internal script",
		"external file",
		"javascript api",
	];
}
