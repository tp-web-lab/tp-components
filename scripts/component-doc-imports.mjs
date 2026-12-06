/** @module scripts/component-doc-imports */

/**
 * Builds and synchronizes the standard Imports section with script, ES-module and bundler
 * examples.
 *
 * Import this helper from a Node.js ES module; it is not a standalone command.
 *
 * @example
 * import { imports } from "./scripts/component-doc-imports.mjs";
 * const markdown = imports("button");
 */

/* Shared Imports section for generated component documentation. */
export function imports(directory) {
  return `::: tp-tabs
script
: Autoloading:

  \`\`\`html
  <script type="module" src="tp-loader.js"></script>
  \`\`\`

  Cherry picking:

  \`\`\`html
  <script type="module" src="/path/to/components/${directory}/${directory}.js"></script>
  \`\`\`

import
: \`\`\`js
  import "/path/to/components/${directory}/${directory}.js";
  \`\`\`

bundle
: \`\`\`js
  import "@tp/tp-components/components/${directory}/${directory}.js";
  \`\`\`
:::`;
}


/** Synchronizes only Imports, preserving subsequent sections and authored prose. */
export function syncImports(markdown, directory) {
  const pattern = /^#{3,4} Import(?:s|ing)[ \t]*\n[\s\S]*?(?=^#{1,4} |^<!-- -->|^<!-- tp-docgen:dependencies:start -->|^<!-- tp-docgen:typedoc:start -->|(?![\s\S]))/m;
  const heading = markdown.includes("<!-- tp-docgen:page-layout:v2 -->") ? "#### Importing" : "### Imports";
  const block = `${heading}\n\n${imports(directory)}\n\n`;
  if (pattern.test(markdown)) return markdown.replace(pattern, (match, offset) =>
    offset + match.length === markdown.length ? `${block.trimEnd()}\n` : block);
  const apiEnd = '<!-- /tp-docgen:api -->';
  if (markdown.includes(apiEnd)) return markdown.replace(apiEnd, `${apiEnd}\n\n${block}`);
  return markdown;
}

