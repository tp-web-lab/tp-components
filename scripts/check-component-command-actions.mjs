/** Structural regression check for named command actions across all component classes.
 * Checks literal switch commands and named public delegates, including inheritance.
 * Does not prove runtime behavior or discover arbitrary dynamic UI construction.
 */

import fs from "node:fs";
import path from "node:path";
import ts from "typescript";

const root = path.resolve(import.meta.dirname, "../src/components");
const delegated = new Map([
	[
		"code-editor.runKeyboardAction.save-as",
		"requestSave delegates to public saveAs with error reporting",
	],
	[
		"object-tree.handleTreeContextAction.toggle-guides",
		"Owned by the embedded tp-tree.toggleGuides",
	],
	[
		"prose-editor.runFileAction.load-html",
		"Legacy alias; current file menu uses public openImport(language)",
	],
	[
		"prose-editor.runFileAction.import-markdown",
		"public openImport(language) constructs the language-specific import action",
	],
	[
		"tree.handleGlobalContextAction.sort-all",
		"public sortAll delegates to sortAllItems",
	],
	[
		"tree.handleNodeContextAction.toggle-guides",
		"Grouped global cases delegate to public tree actions",
	],
	[
		"tree.handleNodeContextAction.sort",
		"public sortNodeChildren delegates to sortChildrenOfItem",
	],
]);
let checked = 0;
const missing = [];
const all = new Map();
for (const d of fs.readdirSync(root)) {
	const f = path.join(root, d, `${d}.ts`);
	if (!fs.existsSync(f)) continue;
	const sf = ts.createSourceFile(f, fs.readFileSync(f, "utf8"), 99, true);
	for (const c of sf.statements.filter(ts.isClassDeclaration)) {
		if (!c.name?.text.startsWith("Tp")) continue;
		all.set(c.name.text, {
			sf,
			c,
			d,
			m: new Map(
				c.members.filter((x) => x.name).map((x) => [x.name.getText(sf), x]),
			),
		});
	}
}
const pub = (m) =>
	!m.modifiers?.some((x) =>
		[ts.SyntaxKind.PrivateKeyword, ts.SyntaxKind.ProtectedKeyword].includes(
			x.kind,
		),
	);
const lifecycle = new Set([
	"connectedCallback",
	"disconnectedCallback",
	"attributeChangedCallback",
	"render",
]);
const isPublicMethod = (member) =>
	ts.isMethodDeclaration(member) &&
	pub(member) &&
	!member.modifiers?.some(
		(modifier) => modifier.kind === ts.SyntaxKind.StaticKeyword,
	);
const walk = (n, f) => {
	f(n);
	ts.forEachChild(n, (x) => walk(x, f));
};
for (const data of all.values()) {
	const { d, m } = data;
	const publicNames = new Set(),
		literals = new Set();
	let cursor = data;
	const seen = new Set();
	while (cursor && !seen.has(cursor)) {
		seen.add(cursor);
		for (const [n, x] of cursor.m)
			if (isPublicMethod(x) && !lifecycle.has(n)) {
				publicNames.add(n);
				walk(x, (y) => {
					if (
						!ts.isCallExpression(y) ||
						!ts.isPropertyAccessExpression(y.expression) ||
						y.expression.expression.kind !== ts.SyntaxKind.ThisKeyword
					)
						return;
					for (const arg of y.arguments) {
						if (ts.isStringLiteral(arg))
							literals.add(`${y.expression.name.text}.${arg.text}`);
					}
				});
			}
		const parent = cursor.c.heritageClauses?.[0]?.types[0]?.expression.getText(
			cursor.sf,
		);
		cursor = all.get(parent);
	}
	for (const [n, x] of m) {
		if (pub(x) || !/(action|command|click|select|key)/i.test(n)) continue;
		walk(x, (node) => {
			if (!ts.isCaseClause(node) || !ts.isStringLiteral(node.expression))
				return;
			const key = node.expression.text;
			checked++;
			if (literals.has(`${n}.${key}`)) return;
			// The tree routes node actions through its shared event-emitting entry point.
			if (
				d === "tree" &&
				n === "handleNodeContextAction" &&
				literals.has(`executeContextAction.${key}`)
			)
				return;
			let covered = false,
				calls = [];
			for (const stmt of node.statements)
				walk(stmt, (y) => {
					if (
						ts.isCallExpression(y) &&
						ts.isPropertyAccessExpression(y.expression) &&
						y.expression.expression.kind === ts.SyntaxKind.ThisKeyword
					) {
						const name = y.expression.name.text;
						calls.push(name);
						if (publicNames.has(name)) covered = true;
					}
				});
			if (
				!covered &&
				node.statements.length &&
				!delegated.has(`${d}.${n}.${key}`)
			)
				missing.push(
					`${d}.${n}: ${key} (calls ${calls.join(", ") || "inline implementation"})`,
				);
		});
	}
}

// These actions also have direct pointer, keyboard or playback bindings outside
// switch statements. Check both the owning class and its published Methods list.
const playback = [
	"restartPlayback",
	"previousFrame",
	"nextFrame",
	"play",
	"pause",
	"setPlaybackSpeed",
];
for (const [owner, methods] of [
	["TpNotebook", ["selectCell"]],
	["TpCheckboxList", ["toggleChoice"]],
	["TpRadioList", ["selectChoice"]],
	["TpListof", ["navigateToEntry"]],
	["TpRef", ["showReference", "hideReference"]],
	["TpComponentViewer", ["selectPanel"]],
	["TpDropdown", ["toggleSubmenu", "focusItem"]],
	["TpContextmenu", ["toggleSubmenu", "selectItem", "focusItem"]],
	["TpMenu", ["toggleSubmenu", "selectItem", "focusItem"]],
	["TpSlider", ["scrollPage", "scrollToStart", "scrollToEnd"]],
	["TpTimeline", ["scrollPage"]],
	["TpXYPlot", ["panView", "zoomIn", "zoomOut", "resetZoom", "undo", "redo"]],
	[
		"TpSlopeSimulator",
		["selectProfile", "movePoint", "endMovement", "restart", "toggleGrid"],
	],
	[
		"TpLogiku",
		[
			"moveSelection",
			"selectTile",
			"setNoteMode",
			"enterNoteCell",
			"place",
			"revealTile",
			"clearIncorrect",
			"showIncorrect",
			"revealSolution",
			"showRules",
			"toggleHelp",
		],
	],
	["TpPuzzle", ["openRotationMenu", "cancelInteraction", "movePieceBy"]],
	["TpWari", ["moveFocus", "activatePit"]],
	[
		"TpCrossword",
		[
			"toggleOrientation",
			"selectCell",
			"clearSelection",
			"enterLetter",
			"eraseCell",
			"moveFocus",
		],
	],
	["TpCryptarithm", ["selectLetter", "setAssignment"]],
	["TpMatching", ["chooseItem", "cancelSelection"]],
	["TpCodeEditor", ["saveAs", "toggleToolbar", "toggleEditorPanel"]],
	[
		"TpBinary",
		[
			"create",
			"setPlayer",
			"toggleEntryMode",
			"enterDigit",
			"eraseCell",
			"selectCell",
			"moveFocus",
			...playback,
		],
	],
	[
		"TpSudoku",
		[
			"create",
			"setPlayer",
			"toggleEntryMode",
			"enterDigit",
			"eraseCell",
			"selectCell",
			"moveFocus",
			...playback,
		],
	],
	[
		"TpYakazu",
		[
			"create",
			"evaluate",
			"solve",
			"setPlayer",
			"toggleEntryMode",
			"enterDigit",
			"eraseCell",
			"selectCell",
			"moveFocus",
			...playback,
		],
	],
	[
		"TpChess",
		[
			"activateSquare",
			"moveFocus",
			"cancelSelection",
			"choosePromotion",
			"cancelPromotion",
		],
	],
	[
		"TpGraphAnalogCircuit",
		[
			"updateSelectedLabel",
			"updateSelectedValue",
			"updateSelectedUnit",
			"updatePotentiometerPosition",
			"updateVoltageSourceFrequency",
			"updateVoltageSourceWaveform",
		],
	],
	[
		"TpGraphGeometricOptics",
		[
			"updateParameter",
			"updateCurvature",
			"updateMirrorShape",
			"updateGrinProfile",
			"updateGrinExpression",
			"updateObjectDirection",
		],
	],
	["TpGraphQueryTree", ["updateSelectedData"]],
	["TpTableEditor", ["openCellMenu", "extendSelection", "resizeColumn"]],
	[
		"TpSpreadsheetEditor",
		["selectCell", "setCellValue", "searchCells", "resizeColumn"],
	],
	["TpKakuro", ["enterDigit", "moveFocus"]],
	["TpSuguru", ["enterDigit", "moveFocus"]],
	["TpCompare", ["setPosition"]],
	["TpSplitter", ["setPosition"]],
	["TpDrawer", ["resizeTo"]],
	["TpSlideNote", ["toggleNotes"]],
	["TpGraphEditor", ["selectMany", "moveSelectionBy"]],
	[
		"TpCheckers",
		["activateSquare", "moveFocus", "cancelSelection", "cancelCapturePath"],
	],
	["TpDragdrop", ["beginMove", "targetMove", "dropMove", "cancelMove"]],
	[
		"TpGraphGeometry",
		[
			"chooseTool",
			"useTool",
			"changeAppearance",
			"editObjectName",
			"renameObject",
			"selectAnimation",
			"selectObject",
		],
	],
	["TpMastermind", ["selectColor", "setPeg", "checkGuess"]],
	["TpLogigram", ["markCell", "moveFocus"]],
	[
		"TpSolitaire",
		[
			"activateCard",
			"moveSelectionToTableau",
			"moveSelectionToFoundation",
			"autoMoveToFoundation",
		],
	],
	[
		"TpTree",
		[
			"toggleGuides",
			"sortAll",
			"sortNodeChildren",
			"selectItem",
			"focusNextItem",
			"focusPreviousItem",
			"focusChild",
			"focusParent",
		],
	],
	["TpProseEditor", ["openImport", "closeTableMenu"]],
	["TpTangram", ["toggleHelp", "cancelInteraction", "movePieceBy"]],
]) {
	const data = all.get(owner);
	const file = data && path.join(root, data.d, `${data.d}.json`);
	const manifest =
		file && fs.existsSync(file)
			? JSON.parse(fs.readFileSync(file, "utf8"))
			: {};
	const published = new Set(
		(manifest.methods ?? []).map((method) => method.name.split("(")[0]),
	);
	for (const name of methods) {
		const method = data?.m.get(name);
		if (!method || !isPublicMethod(method))
			missing.push(`${owner}: missing public delegate ${name}`);
		else if (!published.has(name))
			missing.push(`${owner}: missing Methods entry for ${name}`);
	}
}

if (missing.length) {
	console.error(missing.join("\n"));
	process.exitCode = 1;
} else
	console.log(
		`Verified ${checked} literal command branches across ${all.size} component classes, with documented delegates for embedded/legacy controls.`,
	);
