/**
 * @module components/dropdown/dropdown-triggers
 * @summary External triggers for the `<tp-dropdown>` component.
 */

import { TpDropdown } from './dropdown.js';

type TpDropdownAction = 'show' | 'hide' | 'toggle';

const initializedRoots = new WeakMap<ParentNode, EventListener>();

/**
 * Checks whether the value is a supported trigger action.
 */
function isTpDropdownAction(value: string): value is TpDropdownAction {
  return value === 'show' || value === 'hide' || value === 'toggle';
}

/**
 * Finds the target dropdown using a CSS selector.
 */
function getTargetDropdown(
  trigger: HTMLElement,
  root: ParentNode = document,
): TpDropdown | null {
  const selector = trigger.getAttribute('data-tp-dropdown-target');

  if (selector === null || selector.trim() === '') {
    return null;
  }

  const rootNode = trigger.getRootNode();
  const scopedTarget =
    rootNode instanceof ShadowRoot || rootNode instanceof Document
      ? rootNode.querySelector(selector)
      : null;

  if (scopedTarget instanceof TpDropdown) {
    return scopedTarget;
  }

  const rootTarget =
    root instanceof Document || root instanceof ShadowRoot
      ? root.querySelector(selector)
      : null;

  if (rootTarget instanceof TpDropdown) {
    return rootTarget;
  }

  const globalTarget = document.querySelector(selector);
  return globalTarget instanceof TpDropdown ? globalTarget : null;
}

/**
 * Returns the dropdowns in the current scope.
 */
function getScopedDropdowns(root: ParentNode = document): TpDropdown[] {
  const elements =
    root instanceof Document || root instanceof ShadowRoot
      ? Array.from(root.querySelectorAll('tp-dropdown'))
      : Array.from(document.querySelectorAll('tp-dropdown'));

  return elements.filter(
    (element): element is TpDropdown => element instanceof TpDropdown,
  );
}

/**
 * Closes other open dropdowns in the current scope.
 */
function closeOtherDropdowns(
  current: TpDropdown,
  root: ParentNode = document,
): void {
  const dropdowns = getScopedDropdowns(root);

  for (const dropdown of dropdowns) {
    if (dropdown !== current && dropdown.open) {
      dropdown.hide();
    }
  }
}

/**
 * Runs the requested action on the target dropdown.
 */
function handleAction(
  trigger: HTMLElement,
  root: ParentNode = document,
): void {
  const action = trigger.getAttribute('data-tp-dropdown-action');

  if (action === null || !isTpDropdownAction(action)) {
    return;
  }

  const dropdown = getTargetDropdown(trigger, root);
  if (dropdown === null) {
    return;
  }

  const exclusive = trigger.hasAttribute('data-tp-dropdown-exclusive');

  if (action === 'show') {
    if (exclusive) {
      closeOtherDropdowns(dropdown, root);
    }

    dropdown.show();
    return;
  }

  if (action === 'hide') {
    dropdown.hide();
    return;
  }

  if (!dropdown.open && exclusive) {
    closeOtherDropdowns(dropdown, root);
  }

  dropdown.toggle();
}

/**
 * Installs delegated dropdown triggers on the supplied root.
 *
 * Required attributes:
 * - `data-tp-dropdown-action="show|hide|toggle"`
 * - `data-tp-dropdown-target="<CSS selector>"`
 *
 * Optional attribute:
 * - `data-tp-dropdown-exclusive`
 */
export function setupTpDropdownTriggers(root: ParentNode = document): void {
  if (initializedRoots.has(root)) {
    return;
  }

  const listener: EventListener = (event) => {
    const target = event.target;

    if (!(target instanceof Element)) {
      return;
    }

    const trigger = target.closest<HTMLElement>('[data-tp-dropdown-action]');
    if (trigger === null) {
      return;
    }

    handleAction(trigger, root);
  };

  root.addEventListener('click', listener);
  initializedRoots.set(root, listener);
}

/**
 * Removes the delegated trigger listeners from the supplied root.
 */
export function teardownTpDropdownTriggers(root: ParentNode = document): void {
  const listener = initializedRoots.get(root);

  if (listener === undefined) {
    return;
  }

  root.removeEventListener('click', listener);
  initializedRoots.delete(root);
}