/** @module scripts/sync-flip-card-examples */
/** Rebuild the five flip-card catalogs from the introduction and authored HTML examples. */
import { readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { exampleFile, markupExample } from "./component-basic-examples.mjs";
import { javascriptExample } from "./component-javascript-examples.mjs";
import { readExamples } from "./standardize-component-examples.mjs";
import { synchronizeLatexExamples } from "./sync-latex-examples.mjs";

const directory = resolve(
	import.meta.dirname,
	"../public/docs/components/flip-card/examples",
);
const basic = readFileSync(
	resolve(directory, "introduction.html"),
	"utf8",
).trim();
const sources = new Map([
	["Basic usage", basic],
	[
		"Javascript API",
		javascriptExample(basic, new Map([["tp-flip-card", "flip-card"]])),
	],
]);
const examples = readExamples("flip-card", "html");
for (const language of ["html", "md", "adoc", "rst"]) {
	const catalog = examples.map((example) => {
		const source = sources.get(example.label) ?? example.source;
		return {
			...example,
			source: language === "html" ? source : markupExample(language, source),
		};
	});
	writeFileSync(
		resolve(directory, `examples.${language}`),
		exampleFile(language, "tp-flip-card", catalog),
	);
}
synchronizeLatexExamples(false, "flip-card");
