/**
 * Tests example title extraction, inline description synchronization and invalid titles.
 *
 * Run with the Node.js test runner from the tp-components package root after installing
 * workspace dependencies.
 *
 * @example
 * node --test scripts/component-example-descriptions.test.mjs
 */

import assert from "node:assert/strict";
import test from "node:test";
import {
	exampleLabels,
	synchronizeCatalog,
} from "./sync-component-example-descriptions.mjs";

test("reads exact titles in order and ignores nested examples", () => {
	const html =
		'<tp-html-viewer><template><div role="example" label="Basic usage"><div role="example" label="Nested"></div></div><div role="example" label="Selected answer with tp-blank"></div></template></tp-html-viewer>';
	assert.deepEqual(exampleLabels(html), [
		"Basic usage",
		"Selected answer with tp-blank",
	]);
});

test("adds missing descriptions and preserves authored metadata and literal content", () => {
	const source =
		'<tp-html-viewer><template><div role="example" label="Basic usage"><pre>  source</pre></div><div role="example" label="Other" data-description="Custom &amp; exact">Other</div></template></tp-html-viewer>';
	const result = synchronizeCatalog(source, "button");
	assert.match(result, /label="Basic usage" data-description="[^"]+"/);
	assert.ok(result.includes("<pre>  source</pre>"));
	assert.ok(result.includes('data-description="Custom &amp; exact"'));
	assert.equal(synchronizeCatalog(result, "button"), result);
});

test("rejects a new example without an editorial description", () => {
	assert.throws(
		() =>
			synchronizeCatalog(
				'<tp-html-viewer><div role="example" label="New example"></div></tp-html-viewer>',
				"fill-blank",
			),
		/Missing editorial description/,
	);
});

test("rejects missing or duplicate example titles", () => {
	assert.throws(
		() => exampleLabels("<tp-html-viewer></tp-html-viewer>"),
		/Expected named/,
	);
	assert.throws(
		() =>
			exampleLabels(
				'<tp-html-viewer><div role="example" label="Same"></div><div role="example" label="Same"></div></tp-html-viewer>',
			),
		/Duplicate/,
	);
});
