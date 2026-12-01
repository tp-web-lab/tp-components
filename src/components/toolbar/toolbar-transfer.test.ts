import { expect, it } from "vitest";
import "./toolbar.js";

it("leaves a command with its new owner when it moves before distribution", async () => {
	const toolbar = document.createElement("tp-toolbar");
	const owner = document.createElement("section");
	document.body.append(toolbar, owner);
	try {
		const command = document.createElement("button");
		toolbar.append(command);
		owner.append(command);
		await Promise.resolve();
		expect(command.parentElement).toBe(owner);
	} finally {
		toolbar.remove();
		owner.remove();
	}
});

it("keeps an embedded toolbar independent when its parent connects", () => {
	const inner = document.createElement("tp-toolbar");
	const outer = document.createElement("tp-toolbar");
	const command = document.createElement("button");
	document.body.append(inner);
	inner.append(command);
	outer.append(inner);
	document.body.append(outer);
	try {
		expect(
			outer.querySelector(":scope > [data-toolbar-start] > tp-toolbar"),
		).toBe(inner);
		expect(inner.querySelector(":scope > [data-toolbar-start] > button")).toBe(
			command,
		);
	} finally {
		outer.remove();
	}
});
