/** @module components/python-playground-question */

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
 * @tp-dependency tp-python-playground
 * @summary Python playground component.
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
import { TpPythonPlayground } from "../python-playground/python-playground.js";

/**
 * The custom `<tp-python-playground-question>` element presents and grades Python programming exercises.
 *
 * @summary Presents and grades Python programming exercises.
 * @tagname tp-python-playground-question
 * @accessibility Reuses TpQuestion's disclosure, actions and feedback tabs.
 * @keyboard {Enter / Space} Expands the question or activates a focused action.
 * @example
 * <tp-python-playground-question open="" src="/docs/components/playground-question/examples/python/double.py">
 *   <dl>
 *     <dt>Title</dt><dd>Double a number</dd>
 *     <dt>Prompt</dt><dd>Complete double so it returns twice its argument. Edit the source, then submit to run the tests.</dd>
 *     <dt>Feedback</dt><dd>/docs/components/playground-question/examples/python/double.test.py</dd>
 *     <dt>Solution</dt><dd>Return value * 2.</dd>
 *   </dl>
 * </tp-python-playground-question>
 */
export class TpPythonPlaygroundQuestion extends TpPlaygroundQuestion<TpPythonPlayground> {
	/** Creates the fixed python playground; no language or mode attributes are needed. */
	protected override createPlayground(): TpPythonPlayground {
		return new TpPythonPlayground();
	}
}
if (!customElements.get("tp-python-playground-question"))
	customElements.define(
		"tp-python-playground-question",
		TpPythonPlaygroundQuestion,
	);
declare global {
	interface HTMLElementTagNameMap {
		"tp-python-playground-question": TpPythonPlaygroundQuestion;
	}
}
