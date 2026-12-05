/** @module scripts/typedoc-summary-plugin */

/**
 * Makes summary-only TypeDoc comments visible and places example blocks before other tags.
 *
 * TypeDoc loads the exported load hook through the plugin setting in typedoc.json; do not run
 * this module as a CLI.
 *
 * @example
 * pnpm exec typedoc
 */

import { readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { publishMultiPages } from './typedoc-multi-pages.mjs';
import { Comment, Converter, JSX, ReflectionKind } from 'typedoc';

/** Makes a lone @summary tag the visible TypeDoc description. */
export function load(application) {
  application.renderer.postRenderAsyncJobs.push(async ({ outputDirectory, pages, project }) => {
    await publishMultiPages(outputDirectory, pages, application.renderer.theme.getNavigation(project), project.name);
    const styles = await Promise.all(['tp-reset.css', 'base.css'].map(name =>
      readFile(new URL(`../src/components/base/${name}`, import.meta.url), 'utf8')));
    await writeFile(join(outputDirectory, 'assets/component-viewer.css'),
      `@scope (tp-component-viewer[data-typedoc-doc]) {
${styles.join('\n')}
}
`);
  });

  application.renderer.hooks.on('comment.afterTags', (context, comment, reflection) => {
    if (context.page.model !== reflection || !reflection.kindOf(ReflectionKind.Class)) return;
    const tag = comment.getTag('@tagname')?.content.map(part => part.text).join('').trim().split(/\s+/)[0];
    if (!tag || !/^tp-[a-z0-9-]+$/.test(tag)) return;

    // TypeDoc restores these rendering flags after assembling the class comment.
    for (const block of comment.blockTags) block.skipRendering = block.tag !== '@example';
    const panels = ['JavaScript', 'OCaml', 'Prolog', 'Python', 'Scheme', 'TypeScript'].flatMap(label => {
      const language = label.toLowerCase();
      const src = context.relativeURL(`../docs/components/${tag.slice(3)}/examples/languages/${language}.json`);
      return [
        JSX.createElement('dt', null, label),
        JSX.createElement('dd', null, JSX.createElement(`tp-${language}-viewer`, { src })),
      ];
    });
    return JSX.createElement(JSX.Fragment, null,
      JSX.createElement('h3', { id: 'component-documentation' }, 'Component documentation'),
      JSX.createElement('tp-component-viewer', { tag, 'data-typedoc-doc': '' }),
      JSX.createElement('section', null,
        JSX.createElement('h3', { id: 'from-a-programming-language' }, 'From a programming language'),
        JSX.createElement('p', null, 'All six languages run entirely in your browser. Select a language to try the Basic usage example.'),
        JSX.createElement('tp-tabs', null, JSX.createElement('dl', null, ...panels)),
      ),
    );
  });

  application.converter.on(Converter.EVENT_RESOLVE, (_context, reflection) => {
    // Keep component folders intact and distinguish the kinds of exports inside each module.
    if (reflection.kindOf(ReflectionKind.Module) &&
        new Set(reflection.children?.filter(child => !child.kindOf(ReflectionKind.Reference)).map(child => child.kind)).size > 1) {
      reflection.comment ??= new Comment();
      reflection.comment.modifierTags.add('@showGroups');
    }
    const comment = reflection.comment;
    if (comment === undefined) return;

    if (comment.summary.length === 0) {
      const summary = comment.getTag('@summary');
      if (summary !== undefined && summary.content.length > 0) {
        comment.summary = summary.content.map((part) => ({ ...part }));
      }
    }

    const examples = comment.blockTags.filter((tag) => tag.tag === '@example');
    if (examples.length > 0) {
      comment.blockTags = [
        ...examples,
        ...comment.blockTags.filter((tag) => tag.tag !== '@example'),
      ];
    }
  });
}
