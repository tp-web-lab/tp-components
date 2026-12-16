/** @module utilities/markup/markup-content-table */
import { parseCsv } from "../components/csv-table/csv.js";
import { dedent } from "./code.js";
import {
	componentScriptSelector,
	selectComponentSource,
} from "./component-script.js";
import { createContentTable, readListTableRows } from "./content-table.js";
import { fetchSourceFile } from "./source-file.js";

/** Inline external data once for all targets. Browser Docutils disables file access. */
export async function resolveCsvFiles(root: Element): Promise<void> {
	for (const host of root.querySelectorAll("tp-csv-table[src]")) {
		const source = selectComponentSource(host);
		if (source.kind !== "src") continue;
		const response = await fetchSourceFile(source.text);
		if (!response.ok)
			throw new Error(`Unable to read CSV ${source.text} (${response.status})`);
		host.setAttribute("value", await response.text());
		host.removeAttribute("src");
		host.replaceChildren();
	}
}

function csvRows(host: Element): string[][] {
	const source = selectComponentSource(host);
	if (source.kind === "src") return [];
	const script = host.querySelector(
		componentScriptSelector(host, "tp/csv", "tp/txt"),
	);
	const text =
		source.kind === "value"
			? source.text
			: dedent((script ?? host).textContent ?? "");
	const separator = host.getAttribute("separator") || ",";
	return parseCsv(text, separator === "\\t" ? "\t" : separator);
}

/** Convert the declarative inputs to the same table model as ordinary HTML tables. */
export function normalizeContentTables(
	root: DocumentFragment,
	language: string,
): boolean {
	let changed = false;
	for (const host of [
		...root.querySelectorAll("tp-list-table,tp-csv-table"),
	].reverse()) {
		const csv = host.localName === "tp-csv-table";
		const rendered = host.querySelector<HTMLTableElement>(":scope > table");
		if (csv && language === "restructuredtext" && !rendered) continue;
		let table = rendered;
		if (!table) {
			const rows = csv
				? csvRows(host).map((row) =>
						row.map((cell) => [host.ownerDocument.createTextNode(cell)]),
					)
				: readListTableRows(host);
			if (typeof rows === "string" || !rows.length) continue;
			table = createContentTable(
				rows,
				host.hasAttribute("heading"),
				host.ownerDocument,
			);
		}
		table.removeAttribute("data-tp-table-output");
		for (const attr of host.attributes) {
			if (
				!["heading", "src", "separator", "value", "aria-busy"].includes(
					attr.name,
				)
			)
				table.setAttribute(attr.name, attr.value);
		}
		host.replaceWith(table);
		changed = true;
	}
	return changed;
}

/** CSV fields contain literal text, even when they resemble RST markup. */
export function rstCsvTable(host: Element): string | undefined {
	const lines = [".. csv-table::"];
	if (host.id) lines.push(`   :name: ${host.id}`);
	if (host.className) lines.push(`   :class: ${host.className}`);
	if (host.hasAttribute("heading")) lines.push("   :header-rows: 1");
	const source = selectComponentSource(host);
	if (source.kind === "src") {
		const separator = host.getAttribute("separator") || ",";
		if (separator !== ",")
			lines.push(`   :delim: ${separator === "\\t" ? "tab" : separator}`);
		lines.push(
			`   :${/^[a-z]+:/i.test(source.text) ? "url" : "file"}: ${source.text}`,
		);
		return lines.join("\n");
	}
	const rows = csvRows(host);
	if (!rows.length) return undefined;
	if (host.hasAttribute("heading") && rows.length === 1) rows.push([""]);
	lines.push("");
	for (const row of rows) {
		const fields = row.map((value) => {
			const text = value
				.replace(/[\\*`_|<>]/g, "\\$&")
				.replace(/^(\s*)\.\./gm, "$1\\..");
			return /[",\r\n]|^\s|\s$|^$/.test(text)
				? `"${text.replaceAll('"', '""')}"`
				: text;
		});
		lines.push(`   ${fields.join(",").replace(/\r?\n/g, "\n   ")}`);
	}
	return lines.join("\n");
}
