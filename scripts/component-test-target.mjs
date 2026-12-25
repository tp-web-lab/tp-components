/** @module scripts/component-test-target */

/**
 * Validates component names and resolves the source directory and dedicated tests for targeted
 * test commands.
 *
 * Import this helper from a Node.js ES module; it is not a standalone command.
 *
 * @example
 * import { getComponentTestTarget } from "./scripts/component-test-target.mjs";
 * const target = getComponentTestTarget("tp-button");
 */

import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join, resolve } from 'node:path';

const root = resolve(import.meta.dirname, '..');

/** Component modules with dedicated tests or a registered custom element. */
export function componentTestNames() {
  return readdirSync(join(root, 'src/components')).filter((name) => {
    const module = join(root, 'src/components', name, name + '.ts');
    return existsSync(module) && (dedicatedTests(name).length > 0 || hasRegistration(name));
  }).sort();
}

function hasRegistration(name) {
  return readFileSync(join(root, 'src/components', name, name + '.ts'), 'utf8').includes('customElements.define(');
}

export function dedicatedTests(name) {
  return readdirSync(join(root, 'src/components', name))
    .filter((file) => file.endsWith('.test.ts') && !/\.(browser|playwright)\.test\.ts$/.test(file))
    .map((file) => `src/components/${name}/${file}`)
    .sort();
}

const componentPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

/** Resolves and validates the component name supplied to a targeted test command. */
export function getComponentTestTarget(argument, { requireExamples = false } = {}) {
  const component = (argument ?? '').replace(/^tp-/, '');
  if (!componentPattern.test(component)) {
    throw new Error('Expected one component name, for example: text-to-speech or tp-text-to-speech.');
  }

  const directory = join(root, 'src/components', component);
  if (!existsSync(join(directory, `${component}.ts`))) {
    throw new Error(`Unknown component: tp-${component}`);
  }

  if (requireExamples && !existsSync(join(root, 'public/docs/components', component, 'examples/examples.html'))) {
    throw new Error(`tp-${component} has no HTML examples to scan with axe-core.`);
  }

  const tests = dedicatedTests(component);
  if (!requireExamples && tests.length === 0) {
    throw new Error(`tp-${component} has no dedicated component test file.`);
  }

  return { component, root, tests };
}
