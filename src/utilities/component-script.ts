/**
 * @module utilities/components/component-script
 * @summary Declarative script names, selectors and source precedence for custom elements.
 */

/** Both declarative script names of the actual host, including derived components. */
export function componentScriptTypes(host: Element): string[] {
	return [`tp/${host.localName}`, `tp/${host.localName.replace(/^tp-/, "")}`];
}

/** Select author scripts in document order, including component-specific formats. */
export function componentScriptSelector(
	host: Element,
	...formats: string[]
): string {
	return [...componentScriptTypes(host), ...formats]
		.map((type) => `:scope > script[type="${type}"]`)
		.join(", ");
}

/** A host-named script inherits the language of its component or file. */
export function componentScriptLanguage(
	host: Element,
	script: HTMLScriptElement,
	fallback: string,
): string {
	return componentScriptTypes(host).includes(script.type)
		? fallback
		: script.type.slice(3);
}

/** Forward source scripts to the concrete editor embedded by a question. */
export function copyComponentScripts(host: Element, editor: Element): void {
	for (const script of host.querySelectorAll<HTMLScriptElement>(
		':scope > script[type^="tp/"]',
	)) {
		const copy = script.cloneNode(true) as HTMLScriptElement;
		if (componentScriptTypes(host).includes(copy.type))
			copy.type = `tp/${editor.localName}`;
		editor.append(copy);
	}
}

/** Choose the declared input. An explicit empty value can clear inline content. */
export function selectComponentSource(
	host: Element,
): { kind: "src" | "value"; text: string } | { kind: "inline" } {
	const src = host.getAttribute("src")?.trim();
	if (src) return { kind: "src", text: src };
	const value = host.getAttribute("value");
	return value === null ? { kind: "inline" } : { kind: "value", text: value };
}
