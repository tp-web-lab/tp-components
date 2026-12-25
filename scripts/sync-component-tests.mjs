import { readFileSync, writeFileSync } from 'node:fs';
import { componentTestNames } from './component-test-target.mjs';

const file = new URL('../package.json', import.meta.url);
const pkg = JSON.parse(readFileSync(file, 'utf8'));
const scripts = {};
const runner = pkg.scripts['test:component'];
for (const [key, command] of Object.entries(pkg.scripts)) {
  if (key.startsWith('test:') && command === `${runner} ${key.slice(5)}`) continue;
  scripts[key] = command;
  if (key !== 'test:component') continue;
  for (const name of componentTestNames()) {
    // Keep the existing Python and Vitest suite for the Python tracer.
    if (name === 'python-tracer') continue;
    const alias = `test:${name}`;
    const expected = `${runner} ${name}`;
    if (pkg.scripts[alias] && pkg.scripts[alias] !== expected) {
      throw new Error(`Existing script conflicts with ${alias}`);
    }
    scripts[alias] = expected;
  }
}
pkg.scripts = scripts;
writeFileSync(file, JSON.stringify(pkg, null, 2) + '\n');
