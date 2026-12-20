/** @module components/prolog-viewer-question */

// tp-docgen:dependencies:start
/**
 * @tp-dependency tp-console
 * @summary Displays structured console output.
 */
/**
 * @tp-dependency tp-iframe
 * @summary Controlled iframe component.
 */
/**
 * @tp-dependency tp-prolog-viewer
 * @summary Compact Prolog code viewer and runner.
 */
/**
 * @tp-dependency tp-question
 * @summary Base description-list container for question components.
 */
/**
 * @credit tp-utilities https://www.npmjs.com/package/@tp/tp-utilities
 * @summary Shared parsers, games and rendering utilities.
 */
// tp-docgen:dependencies:end

import { TpPlaygroundQuestion } from "../playground-question/playground-question.js";
import { TpPrologViewer } from "../prolog-viewer/prolog-viewer.js";

/**
 * The custom `<tp-prolog-viewer-question>` element presents and grades Prolog programming exercises.
 *
 * @summary Presents and grades Prolog programming exercises.
 * @tagname tp-prolog-viewer-question
 * @accessibility Reuses TpQuestion's disclosure, actions and feedback tabs.
 * @keyboard {Enter / Space} Expands the question or activates a focused action.
 * @example
 * <tp-prolog-viewer-question open="" src="/docs/components/playground-question/examples/prolog/double.pl">
 *   <dl>
 *     <dt>Title</dt><dd>Double a number</dd>
 *     <dt>Prompt</dt><dd>Complete double so it returns twice its argument. Open Code to edit, then submit to run the tests.</dd>
 *     <dt>Feedback</dt><dd>/docs/components/playground-question/examples/prolog/double.test.pl</dd>
 *     <dt>Solution</dt><dd>Use Result is Value * 2.</dd>
 *   </dl>
 * </tp-prolog-viewer-question>
 */
export class TpPrologViewerQuestion extends TpPlaygroundQuestion<TpPrologViewer> {
	/** Creates the fixed prolog viewer; no language or mode attributes are needed. */
	protected override createPlayground(): TpPrologViewer {
		return new TpPrologViewer();
	}
}
if (!customElements.get("tp-prolog-viewer-question"))
	customElements.define("tp-prolog-viewer-question", TpPrologViewerQuestion);
declare global {
	interface HTMLElementTagNameMap {
		"tp-prolog-viewer-question": TpPrologViewerQuestion;
	}
}
