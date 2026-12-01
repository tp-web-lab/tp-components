/** Check CSS property ownership, descriptions and defaults in the public API. */
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';
const root = resolve(import.meta.dirname, '../src/components');
const problems = [];
// These tokens belong to global styles or a stylesheet shared by several components.
const sharedProperties = new Set([
 '--tp-font-family', '--tp-font-size', '--tp-line-height', '--tp-details-radius',
 '--tp-game-cell-size', '--tp-game-columns', '--tp-game-symbol-font-size', '--tp-game-symbol-font-weight',
 '--tp-filesystem-bg', '--tp-markup-viewer-frame-min-height', '--tp-plot-height',
 '--tp-sidebar-expanded-width', '--reference-gutter', '--reference-exit-space',
]);
const componentProperties = new Set();
const manifests = [];
for (const component of readdirSync(root)) {
 const path = resolve(root, component, `${component}.json`);
 if (!existsSync(path)) continue;
 const manifest = JSON.parse(readFileSync(path, 'utf8'));
 if (!manifest.tagname || !manifest.cssproperties) continue;
 manifests.push(manifest);
 for (const { name } of manifest.cssproperties) {
  if (name.startsWith(`--${manifest.tagname}-`)) componentProperties.add(name);
 }
}
let count = 0;
for (const { tagname: component, cssproperties } of manifests) {
 for (const property of cssproperties) {
  count++;
  if (!componentProperties.has(property.name) && !sharedProperties.has(property.name))
   problems.push(`${component}.${property.name}: prefix component-owned properties with --${component}-`);
  const description = String(property.description ?? '').trim();
  if (!description || /^(?:Controls the\b|CSS custom property\b|Property\b|=)/i.test(description))
   problems.push(`${component}.${property.name}: provide a description of the styled element and the property's effect`);
  if (!String(property.default ?? '').trim())
   problems.push(`${component}.${property.name}: missing default or explicit runtime-only state`);
 }
}
if (problems.length) {
 console.error(problems.join('\n'));
 process.exitCode = 1;
} else console.log(`Verified names, descriptions and defaults of ${count} CSS properties.`);
