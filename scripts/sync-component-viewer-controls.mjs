import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { attributeControl } from './interactive-attribute-examples.mjs';

const root = resolve(import.meta.dirname, '..');
const catalog = {};
const tags = new Map();
const parents = new Set(["TpBase"]);
for (const component of readdirSync(`${root}/src/components`)) {
  const file = `${root}/src/components/${component}/${component}.json`;
  if (!existsSync(file)) continue;
  const api = JSON.parse(readFileSync(file, 'utf8'));
  tags.set(api.classname, api.tagname);
  parents.add(api.superclass);
  const fixturesFile = `${root}/public/docs/components/${component}/examples/attributes-fixtures.json`;
  const fixtures = existsSync(fixturesFile) ? JSON.parse(readFileSync(fixturesFile, 'utf8')) : {};
  catalog[api.tagname] = Object.fromEntries((api.attributes ?? []).flatMap(attribute => {
    const control = attributeControl(component, attribute);
    const choices = fixtures[attribute.name];
    return choices ? [[attribute.name, { choices }]] : control?.values ? [[attribute.name, { values: control.values }]] : [];
  }));
}
// Only ship the class-to-tag index for components used as parents.
const parentTags = Object.fromEntries([...parents].filter(name => tags.has(name)).sort().map(name => [name, tags.get(name)]));
// Abstract TP parents have their own settings folded into the concrete manifest.
// Continue through TpBase for the shared help and language attributes.
for (const name of parents) {
  if (name?.startsWith('Tp') && !tags.has(name)) parentTags[name] = tags.get('TpBase');
}
for (const [name, data] of [['controls', catalog], ['parent-tags', parentTags]]) {
  const file = `${root}/src/components/component-viewer/${name}.json`;
  const output = `${JSON.stringify(data, null, 2)}\n`;
  if (process.argv.includes('--check')) {
    if (readFileSync(file, 'utf8') !== output) throw new Error('Component viewer controls are stale. Run pnpm viewer:sync-controls.');
  } else writeFileSync(file, output);
}
