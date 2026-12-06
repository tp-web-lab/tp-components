import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import test from 'node:test';
import { sections, transformPage, dependencyIntroduction } from './sync-component-doc-layout.mjs';
import { documentedComponents, readExamples } from './standardize-component-examples.mjs';

test('component introductions contain only the title, TOC, description and marked example', () => {
  const introduction = /^# [^\n]+\n\n<tp-toc position="end" expand-all><\/tp-toc>\n\nThe custom [^\n]+\n\n<!-- tp-docgen:introduction:start -->\n[\s\S]+?\n<!-- tp-docgen:introduction:end -->\n\n<!-- -->\n## Component viewer$/m;
  for (const name of documentedComponents()) {
    const page = readFileSync(`public/docs/components/${name}/index.md`, 'utf8');
    assert.match(page, introduction, name);
    const title = sections(page, 1)[0]?.title;
    assert.ok(title?.startsWith(`<tp-icon name="${name}" library="components"`), name);
    assert.match(title, /<\/tp-icon> \S/, name);
  }
});

test('every component follows the requested layout and reuses its introductory example', () => {
  for (const name of documentedComponents()) {
    const page = readFileSync(`public/docs/components/${name}/index.md`, 'utf8');
    const parts = sections(page, 2);
    assert.deepEqual(parts.map(s => s.title), ['Component viewer', 'Usage', 'Examples', 'Dependencies'], name);
    assert.equal((page.match(/<!-- tp-docgen:dependencies:start -->/g) ?? []).length, 1, name);
    assert.match(page, /<tp-toc position="end" expand-all><\/tp-toc>/, name);
    assert.match(page, new RegExp('The custom `<tp-' + name + '>` element '), name);
    const usage = sections(parts[1].text, 3);
    assert.deepEqual(usage.map(s => s.title), [
      'Initial content', 'Initial configuration', 'Keyboard shortcuts', 'Authoring', 'Programming',
    ], name);
    const programming = sections(usage.at(-1).text, 4).map(section => section.title);
    assert.deepEqual(programming.slice(-2), ['From a programming language', 'Importing'], name);
    assert.equal(programming.filter(title => title === 'Importing').length, 1, name);
    for (const section of usage) assert.ok(section.text.trim(), `${name}/${section.title}`);
    assert.match(parts[0].text, new RegExp(`<tp-component-viewer tag="tp-${name}"`), name);
    const dependencySections = sections(parts[3].text, 3).map(s => s.title);
    assert.deepEqual(dependencySections, ['Internal', 'External'], name);
    assert.ok(parts[3].text.includes(dependencyIntroduction), name);
    assert.ok(parts[2].text.includes(`::: tp-markup-converter { lite src="/docs/components/${name}/examples/examples.html" }`), name);
    const examples = readExamples(name, 'html');
    assert.deepEqual(examples.slice(0, 2).map(example => example.label), ['Basic usage', 'Javascript API'], name);
    const path = `public/docs/components/${name}/examples/introduction.html`;
    assert.ok(existsSync(path), name);
    assert.equal(readFileSync(path,'utf8').trim(), examples[0].source.trim(), name);
    assert.equal(transformPage(name, page, examples[0].source, examples.map(e=>e.label)), page, name);
    const description = page.match(/^The custom[^\n]+/m)[0];
    assert.doesNotMatch(description, /@example|@tagname|functionality:|provides an? (?:checks|stacks|associates)/, name);
  }
});
