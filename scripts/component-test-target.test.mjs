import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { componentTestNames, dedicatedTests, getComponentTestTarget } from './component-test-target.mjs';

test('component shortcuts are synchronized with the available tests', () => {
  const { scripts } = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'));
  const runner = scripts['test:component'];
  const aliases = Object.entries(scripts)
    .filter(([, command]) => command.startsWith(runner + ' '))
    .map(([key, command]) => {
      const name = key.slice('test:'.length);
      assert.equal(command, `${runner} ${name}`);
      return name;
    });
  assert.deepEqual(aliases.sort(), componentTestNames().filter(name => name !== 'python-tracer'),
    'Run pnpm sync:component-tests after adding or removing a component.');
  assert.ok(scripts['test:python-tracer']);
});

test('targeting a component excludes similarly named components and browser suites', () => {
  const { tests } = getComponentTestTarget('tp-button');
  assert.ok(tests.length > 0);
  for (const file of tests) {
    assert.ok(file.startsWith('src/components/button/'));
    assert.doesNotMatch(file, /\.(browser|playwright)\.test\.ts$/);
  }
  assert.throws(() => getComponentTestTarget('../button'));
});

test('every component shortcut has dedicated Vitest tests', () => {
  const missing = componentTestNames().filter(name => dedicatedTests(name).length === 0);
  assert.deepEqual(missing, [], 'Add a dedicated .test.ts file in each listed component directory.');
});
