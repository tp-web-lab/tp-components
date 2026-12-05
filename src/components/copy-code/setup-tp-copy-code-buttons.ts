/**
 * @module components/copy-code/setup
 * @summary Installs and removes generated copy-code buttons.
 */

import './copy-code.js';
import type { TpCopyCode } from './copy-code.js';

/**
 * Configuration for `setupTpCopyCodeButtons()`.
 *
 * @summary Options for installing copy buttons.
 */
export type SetupTpCopyCodeButtonsOptions = {
  /**
   * Selector matching elements that should receive a copy button.
   *
   * @default 'tp-code-editor, tp-html'
   */
  selector?: string;

  /**
   * Icon displayed before a copy attempt.
   *
   * @default 'copy'
   */
  icon?: string;

  /**
   * Icon displayed after a successful copy.
   *
   * @default 'check'
   */
  successIcon?: string;

  /**
   * Icon displayed after a failed copy.
   *
   * @default 'warning'
   */
  errorIcon?: string;

  /**
   * Tooltip displayed after a successful copy.
   *
   * @default 'Copied!'
   */
  copiedText?: string;

};

/**
 * Configuration for `teardownTpCopyCodeButtons()`.
 *
 * @summary Options for removing generated copy buttons.
 */
export type TeardownTpCopyCodeButtonsOptions = {
  /**
   * Selector matching containers to clean up.
   *
   * @default 'tp-code-editor, tp-html'
   */
  selector?: string;
};

/**
 * Checks whether a target already contains a generated copy button.
 *
 * Only buttons marked with `data-tp-copy-code-generated`
 * count as buttons installed by these helpers.
 *
 * @summary Detects an existing generated button.
 * @param target Target element.
 * @returns True if the target already contains a generated button.
 * @internal
 */
function hasGeneratedCopyButton(target: HTMLElement): boolean {
  return (
    target.querySelector(
      ':scope > tp-copy-code[data-tp-copy-code-generated]',
    ) !== null
  );
}

/**
 * Attaches a copy button to the target.
 *
 * Inserts the button as a direct child so it can be
 * positioned relative to the target.
 *
 * If a generated button already exists, the function skips the target.
 *
 * @summary Attaches a copy button to one target.
 * @param target Target element.
 * @param options Button configuration.
 * @returns The new button, or null if the target already had a generated button.
 */
export function attachTpCopyCodeButton(
  target: HTMLElement,
  options: SetupTpCopyCodeButtonsOptions = {},
): TpCopyCode | null {
  if (hasGeneratedCopyButton(target)) {
    return null;
  }

  const button = document.createElement('tp-copy-code') as TpCopyCode;
  button.setAttribute('data-tp-copy-code-generated', '');

  if (options.icon !== undefined && options.icon !== '') {
    button.setAttribute('icon', options.icon);
  }

  if (options.successIcon !== undefined && options.successIcon !== '') {
    button.setAttribute('success-icon', options.successIcon);
  }

  if (options.errorIcon !== undefined && options.errorIcon !== '') {
    button.setAttribute('error-icon', options.errorIcon);
  }

  if (options.copiedText !== undefined && options.copiedText !== '') {
    button.setAttribute('copied-text', options.copiedText);
  }

  button.forElement = target;
  target.append(button);

  return button;
}

/**
 * Installs a copy button on each target
 * matching the configured selector.
 *
 * Each target receives at most one generated button.
 *
 * @summary Installs copy buttons on matching elements.
 * @param options Installation options.
 * @returns The buttons created by this call.
 */
export function setupTpCopyCodeButtons(
  options: SetupTpCopyCodeButtonsOptions = {},
): TpCopyCode[] {
  const selector = options.selector ?? 'tp-code-editor, tp-html';

  const targets = Array.from(document.querySelectorAll<HTMLElement>(selector));
  const created: TpCopyCode[] = [];

  for (const target of targets) {
    const button = attachTpCopyCodeButton(target, options);

    if (button !== null) {
      created.push(button);
    }
  }

  return created;
}

/**
 * Removes automatically generated copy buttons.
 *
 * Only buttons marked with `data-tp-copy-code-generated`
 * are removed. Copy buttons authored directly in HTML
 * remain in the document.
 *
 * @summary Removes buttons installed by `setupTpCopyCodeButtons()`.
 * @param options Removal options.
 */
export function teardownTpCopyCodeButtons(
  options: TeardownTpCopyCodeButtonsOptions = {},
): void {
  const selector = options.selector ?? 'tp-code-editor, tp-html';
  const targets = document.querySelectorAll<HTMLElement>(selector);

  for (const target of targets) {
    const buttons = target.querySelectorAll<TpCopyCode>(
      ':scope > tp-copy-code[data-tp-copy-code-generated]',
    );

    for (const button of buttons) {
      button.remove();
    }
  }
}