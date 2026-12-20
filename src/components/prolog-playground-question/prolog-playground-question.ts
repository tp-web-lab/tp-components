/** @module components/prolog-playground-question */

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
 * @tp-dependency tp-prolog-playground
 * @summary Prolog playground component.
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
import { TpPrologPlayground } from "../prolog-playground/prolog-playground.js";

/**
 * The custom `<tp-prolog-playground-question>` element presents and grades Prolog programming exercises.
 *
 * @summary Presents and grades Prolog programming exercises.
 * @tagname tp-prolog-playground-question
 * @accessibility Reuses TpQuestion's disclosure, actions and feedback tabs.
 * @keyboard {Enter / Space} Expands the question or activates a focused action.
 * @example
 * <tp-prolog-playground-question open="" src="/docs/components/playground-question/examples/prolog/double.pl">
 *   <dl>
 *     <dt>Title</dt><dd>Double a number</dd>
 *     <dt>Prompt</dt><dd>Complete double so it returns twice its argument. Edit the source, then submit to run the tests.</dd>
 *     <dt>Feedback</dt><dd>/docs/components/playground-question/examples/prolog/double.test.pl</dd>
 *     <dt>Solution</dt><dd>Use Result is Value * 2.</dd>
 *   </dl>
 * </tp-prolog-playground-question>
 */
export class TpPrologPlaygroundQuestion extends TpPlaygroundQuestion<TpPrologPlayground> {
	/** Creates the fixed prolog playground; no language or mode attributes are needed. */
	protected override createPlayground(): TpPrologPlayground {
		return new TpPrologPlayground();
	}
}
if (!customElements.get("tp-prolog-playground-question"))
	customElements.define(
		"tp-prolog-playground-question",
		TpPrologPlaygroundQuestion,
	);
declare global {
	interface HTMLElementTagNameMap {
		"tp-prolog-playground-question": TpPrologPlaygroundQuestion;
	}
}
