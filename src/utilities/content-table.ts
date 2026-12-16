/**
 * @module utilities/markup/content-table
 * @summary Extraction and reconstruction of table cell content.
 */

/** Cell contents grouped by row; original nodes can be moved without serialization. */
export type ContentTableRows = Node[][][];

/** Creates a semantic table, padding short rows and optionally promoting its first row. */
export function createContentTable(
	rows: ContentTableRows,
	heading: boolean,
	owner: Document,
): HTMLTableElement {
	const table = owner.createElement("table");
	const columns = Math.max(0, ...rows.map((row) => row.length));
	const body = owner.createElement("tbody");
	for (const [index, row] of rows.entries()) {
		const header = heading && index === 0;
		const tr = owner.createElement("tr");
		for (let column = 0; column < columns; column++) {
			const cell = owner.createElement(header ? "th" : "td");
			if (header) cell.setAttribute("scope", "col");
			cell.append(...(row[column] ?? []));
			tr.append(cell);
		}
		if (header) {
			const head = owner.createElement("thead");
			head.append(tr);
			table.append(head);
		} else body.append(tr);
	}
	table.append(body);
	return table;
}

/** Reads list cells without moving their contents, or returns a validation message. */
export function readListTableRows(host: Element): ContentTableRows | string {
	const lists = host.querySelectorAll(":scope > ul, :scope > ol");
	const list = lists[0];
	const items = list
		? [...list.children].filter((node) => node.tagName === "LI")
		: [];
	if (lists.length !== 1 || !items.length) {
		return "Provide one nonempty ul or ol list to display a table.";
	}
	const rows: ContentTableRows = [];
	for (const item of items) {
		const nested = item.querySelectorAll(":scope > ul, :scope > ol");
		if (
			nested.length > 1 ||
			(nested.length === 1 &&
				[...item.childNodes].some(
					(node) => node !== nested[0] && node.textContent?.trim(),
				))
		) {
			return "Each row must contain only one cell list, or a single cell of content.";
		}
		const cells = nested[0]
			? [...nested[0].children].filter((node) => node.tagName === "LI")
			: [item];
		if (!cells.length) {
			return "Each table row must contain at least one cell.";
		}
		rows.push(cells.map((cell) => [...cell.childNodes]));
	}
	return rows;
}
