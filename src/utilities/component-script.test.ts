import { describe, expect, it, vi } from "vitest";
import {
	componentScriptLanguage,
	componentScriptSelector,
	selectComponentSource,
} from "./component-script.js";
import { getCodeFromScript } from "./code.js";
import { TpDeclarativeTextSource } from "./declarative-text-source.js";

describe("component source conventions", () => {
	it.each(["tp/python-tracer", "tp/tp-python-tracer", "tp/python"])(
		"reads %s for a derived host",
		async (type) => {
			const host = document.createElement("tp-python-tracer");
			host.innerHTML = `<script type="${type}" filename="hello.py">print(42)</script>`;
			const script = host.querySelector<HTMLScriptElement>(
				componentScriptSelector(host, "tp/python"),
			);
			expect(script).not.toBeNull();
			expect(componentScriptLanguage(host, script!, "python")).toBe("python");
			expect(getCodeFromScript("python", host)).toMatchObject({
				filename: "hello.py",
				language: "python",
				value: "print(42)",
			});
			const source = new TpDeclarativeTextSource(host, {
				scriptTypes: ["tp/python"],
			});
			expect(await source.read()).toBe("print(42)");
		},
	);

	it("resolves files in the source document and restores value and script in order", async () => {
		const host = document.createElement("tp-fixture");
		host.innerHTML = '<script type="tp/tp-fixture">inline</script>';
		host.setAttribute("data-tp-markdown-source", "/guide/page.md");
		host.setAttribute("src", "source.txt");
		host.setAttribute("value", "");
		const source = new TpDeclarativeTextSource(host, { scriptTypes: [] });
		const fetch = vi
			.spyOn(globalThis, "fetch")
			.mockResolvedValue(new Response("external"));
		try {
			expect(await source.read()).toBe("external");
			expect(fetch.mock.calls[0]?.[0]).toBe(
				new URL("/guide/source.txt", document.baseURI).href,
			);
			host.removeAttribute("src");
			expect(selectComponentSource(host)).toEqual({ kind: "value", text: "" });
			expect(await source.read()).toBe("");
			host.removeAttribute("value");
			expect(await source.read()).toBe("inline");
		} finally {
			fetch.mockRestore();
			source.disconnect();
		}
	});
});
