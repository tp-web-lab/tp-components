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
import { Converter, JSX, ReflectionKind } from 'typedoc';

/** Makes a lone @summary tag the visible TypeDoc description. */
export function load(application) {
  application.renderer.postRenderAsyncJobs.push(async ({ outputDirectory }) => {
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
    return JSX.createElement('tp-component-viewer', { tag, 'data-typedoc-doc': '' });
  });

  application.converter.on(Converter.EVENT_RESOLVE, (_context, reflection) => {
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
