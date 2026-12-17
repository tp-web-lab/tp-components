/**
 * @module components/prose-editor/standalone-runtimes
 * @summary Embed runtime scripts loaded outside the ES module graph.
 */
import chaiAsset from "chai/index.js?url&no-inline";
import assistiveAsset from "mathjax/a11y/assistive-mml.js?url&no-inline";
import asciiAsset from "mathjax/input/asciimath.js?url&no-inline";
import mathAsset from "mathjax/tex-svg.js?url&no-inline";
import mochaAsset from "mocha/mocha.js?url&no-inline";
import sqlAsset from "sql.js/dist/sql-asm.js?url&no-inline";
import { dataUrl } from "./standalone-modules.js";

const mathAssets = import.meta.glob(
	[
		"../../../node_modules/@mathjax/mathjax-newcm-font/svg/dynamic/*.js",
		"../../../node_modules/mathjax/input/tex/extensions/*.js",
	],
	{ eager: true, import: "default", query: "?url&no-inline" },
) as Record<string, string>;

/** Add only the engines used by the page and its includes. */
export async function embedRuntimes(
	doc: Document,
	tags: Set<string>,
	formulas: Formula[],
	text: (url: string, label?: string) => Promise<string>,
) {
	// Child execution frames cannot inherit the parent's import map.
	async function library(name: string, path: string, label: string) {
		const script = doc.createElement("script");
		script.type = "application/octet-stream";
		script.dataset.tpRuntime = name;
		script.textContent = dataUrl(
			"text/javascript",
			await text(new URL(path, import.meta.url).href, label),
		);
		doc.head.append(script);
	}
	const names = [...tags];
	const math = formulas.length > 0;
	const ascii = formulas.some((item) => item.ascii);
	if (names.some((name) => name.startsWith("tp-sql-")))
		await library("sql", sqlAsset, "sql.js");
	if (
		names.some((name) =>
			/^tp-(?:javascript|typescript)-(?:interpreter-question|viewer|playground)/.test(
				name,
			),
		)
	)
		await Promise.all([
			library("mocha", mochaAsset, "Mocha"),
			library("chai", chaiAsset, "Chai"),
		]);
	if (
		math ||
		names.some(
			(name) => name.startsWith("tp-graph-") || name.endsWith("-question"),
		)
	) {
		const config = doc.createElement("script");
		const engine = doc.createElement("script");
		config.dataset.tpProseRuntime = "";
		engine.dataset.tpProseRuntime = "";
		engine.id = "tp-mathjax-script";
		const scriptUrl = async (path: string) =>
			dataUrl(
				"text/javascript",
				await text(new URL(path, import.meta.url).href, "MathJax"),
			);
		const sources: Record<string, string> = {};
		const include = async (name: string, path: string) => {
			sources[name] = await scriptUrl(path);
		};
		await include("a11y/assistive-mml.js", assistiveAsset);
		if (ascii) await include("input/asciimath.js", asciiAsset);
		if (math) {
			const files = await mathFiles(formulas, ascii);
			while (files.length)
				await Promise.all(
					files.splice(0, 8).map(([name, path]) => include(name, path)),
				);
		}
		// MathJax resolves extensions and supplemental SVG glyphs on demand.
		// Apply the mapping after MathJax expands its package names and extensions.
		config.textContent = mathConfig(sources, ascii);
		engine.src = await scriptUrl(mathAsset);
		doc.head.prepend(config, engine);
		if (math) {
			const render = doc.createElement("script");
			render.type = "module";
			render.dataset.tpProseRuntime = "";
			render.textContent = `await MathJax.startup.promise;
for (const item of document.querySelectorAll("[data-mathjax-tex], [data-mathjax-asciimath]")) {
 const options = {display:item.dataset.mathjaxDisplay==="true"};
 const svg = item.hasAttribute("data-mathjax-tex")
   ? await MathJax.tex2svgPromise(item.dataset.mathjaxTex,options)
   : await MathJax.asciimath2svgPromise(item.dataset.mathjaxAsciimath,options);
 item.replaceChildren(svg);
 item.dataset.mathjaxRendered="true";
}`;
			doc.body.append(render);
		}
	}
}

type Formula = { source: string; ascii: boolean; display: boolean };

function mathConfig(sources: Record<string, string>, ascii: boolean) {
	return `{
 const files=${JSON.stringify(sources)};
 window.MathJax={
  startup:{typeset:false},
  svg:{fontCache:"local"},
  options:{menuOptions:{settings:{speech:false,braille:false,assistiveMml:true}},renderActions:{attachSpeech:[]}},
  loader:{
   paths:{mathjax:"data:,#mathjax",fonts:"data:,#fonts"},
   load:${JSON.stringify(ascii ? ["input/asciimath"] : [])},
   pathFilters:[[(path)=>{
    const parts=path.name.split("/");
    const file=files[parts.slice(-3).join("/")] || files[parts.slice(-2).join("/")];
    if(file){path.name=file;window.usedFiles?.add(file);}
    return true;
   },40]]
  }
 };
}`;
}

// Let the same MathJax engine resolve commands and glyphs in a disposable,
// opaque frame. Only formula strings cross the boundary, never author scripts.
async function mathFiles(
	formulas: Formula[],
	ascii: boolean,
): Promise<[string, string][]> {
	const files = Object.entries(mathAssets).map(
		([name, path]): [string, string] => [
			name.split("/").slice(-3).join("/"),
			new URL(path, import.meta.url).href,
		],
	);
	if (!/^https?:/.test(import.meta.url)) return files;
	const sources = Object.fromEntries(files);
	sources["a11y/assistive-mml.js"] = new URL(
		assistiveAsset,
		import.meta.url,
	).href;
	if (ascii)
		sources["input/asciimath.js"] = new URL(asciiAsset, import.meta.url).href;
	const frame = document.createElement("iframe");
	frame.hidden = true;
	frame.setAttribute("sandbox", "allow-scripts");
	frame.title = "Checking formula dependencies";
	return new Promise((resolve) => {
		const finish = (used?: Set<string>) => {
			window.clearTimeout(timer);
			window.removeEventListener("message", receive);
			frame.remove();
			resolve(used ? files.filter(([, url]) => used.has(url)) : files);
		};
		const receive = (event: MessageEvent) => {
			if (
				event.source !== frame.contentWindow ||
				event.data?.type !== "tp-math-files"
			)
				return;
			finish(
				Array.isArray(event.data.files) ? new Set(event.data.files) : undefined,
			);
		};
		// Keep all resources if a browser policy prevents the probe.
		const timer = window.setTimeout(() => finish(), 5000);
		window.addEventListener("message", receive);
		frame.srcdoc = `<!doctype html><meta charset="utf-8"><script>
 window.usedFiles=new Set();
 ${mathConfig(sources, ascii)}
 </script><script src="${new URL(mathAsset, import.meta.url).href}"></script>
 <script>
 (async()=>{
 await MathJax.startup.promise;
 for(const f of ${JSON.stringify(formulas).replaceAll("<", "\\u003c")}){
 const convert=f.ascii?MathJax.asciimath2svgPromise:MathJax.tex2svgPromise;
 await convert(f.source,{display:f.display});
 }
 parent.postMessage({type:"tp-math-files",files:[...usedFiles]},"*");
 })().catch(()=>parent.postMessage({type:"tp-math-files"},"*"));
 </script>`;
		document.body.append(frame);
	});
}
