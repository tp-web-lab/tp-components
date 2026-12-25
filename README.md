# TP Components

`@tp/tp-components` provides **269 web components** for interactive technical and educational documents. The documentation includes **1,108 selectable examples**, and Vitest collects **5,894 test cases**.

Write a puzzle, a programming exercise or a complete course using standard HTML elements that render in the light DOM. The component loader also detects elements added by a running program.

[Browse the documentation](https://tp-web-lab.github.io/tp-components/) · [Explore the API](https://tp-web-lab.github.io/tp-components/api/)

## What you can build

- **Documents and presentations.** Author content in HTML, Markdown, AsciiDoc, reStructuredText or LaTeX. Assemble single pages, multi-page courses and slide decks with tables of contents, bibliographies, cross-references and annotations.
- **Executable programming examples.** Embed interpreters, viewers, playgrounds, notebooks and execution tracers for JavaScript, OCaml, Prolog, Python, Scheme and TypeScript. SQL also has a viewer, a playground and a notebook.
- **Exercises and games.** Combine choice, matching and fill-in-the-blank questions with programming exercises. Embed games such as Sudoku, Suguru and Yakazu. Sudoku and Yakazu expose methods to create, evaluate and solve a grid.
- **Diagrams and simulations.** Plot mathematical functions, construct geometric figures, draw with turtle graphics or TikZ, and experiment with automata, Petri nets, circuits and geometric optics.
- **Interactive interfaces.** Compose layouts, forms, toolbars and dialogs with editors for code, prose, graphs and spreadsheets. Shared design tokens control brand colors, spacing and light and dark themes.

## Try a component

With the built library served from `dist/`, this HTML page displays a playable Sudoku. The loader imports the component and the empty element generates its own grid.

```html
<!doctype html>
<html lang="en">
  <meta charset="utf-8">
  <title>Play Sudoku</title>
  <script type="module" src="./dist/tp-loader.js"></script>
  <h1>Play Sudoku</h1>
  <tp-sudoku></tp-sudoku>
</html>
```

Component guides include live examples, initial content and configuration options, and a **From a programming language** section with examples in all six programming languages. The Component viewer documents buttons, mouse actions, keyboard shortcuts, public methods, events and CSS properties. Open contextual help with `Ctrl+?` or use the TypeDoc class pages to follow a method to its source.

## Development

The project uses TypeScript, pnpm and Vite. Biome checks the source, Vitest runs unit tests and measures coverage, and Playwright runs browser tests and axe-core accessibility checks across Chromium, Firefox and WebKit.

### Browse the API locally

Run `pnpm dev:api` from the package directory to open the standalone TypeDoc API at `/api/index.html`. It uses the same Vite server setup as `pnpm dev` and refreshes the generated API at startup if needed.


### Build from source

Version **1.0.0-rc.1** is the first public release candidate. See the
[release notes](https://github.com/tp-web-lab/tp-components/blob/main/CHANGELOG.md). The project uses the **EUPL-1.2** license.
See [LICENSE](https://github.com/tp-web-lab/tp-components/blob/main/LICENSE). Third-party assets retain their own notices.

Development requires the sibling `tp-utilities`, `tp-markdown`, `tp-asciidoc`,
 `tp-restructuredtext` and `tp-latex` packages in a pnpm workspace. The exact CI layout and
pinned revisions are documented in [.github/ci/README.md](https://github.com/tp-web-lab/tp-components/blob/main/.github/ci/README.md).
After installing and building the shared dependencies, run in `tp-components`:

```sh
pnpm build
pnpm release:check
pnpm preview
```

For browser use, serve the complete `dist/` directory and load `tp-loader.js`
as a module. It discovers and loads `tp-*` components automatically:

```html
<script type="module" src="./tp-loader.js"></script>
```

The package root points to `dist/tp-lib.js`, with declarations in
`dist/index.d.ts`. The `@tp/tp-components/tp-loader` and
`@tp/tp-components/tp-loader.js` exports point to the same loader. npm publication
is a separate step; this candidate does not imply registry availability.

### Testing one component

Run `pnpm test:<name>` in `tp-components`, omitting the `tp-` prefix.

```sh
pnpm test:metronome
pnpm test:metronome-viewer
pnpm test:button
```

Each shortcut runs the component's dedicated Vitest files in `src/components/<name>/`.
The existing `pnpm test:python-tracer` also runs the tracer's Python and Node tests.
Use `pnpm test:component tp-metronome` for the generic command.

Include a dedicated `.test.ts` file with each new component. After adding or
removing a component, run `pnpm sync:component-tests` to refresh
the shortcuts in `package.json`.

## Publishing the documentation

The `Documentation Pages` workflow builds and publishes the site at
`https://tp-web-lab.github.io/tp-components/` on pushes to `main`. Manual runs on `main` can publish it too.

Before the first deployment, select **Settings → Pages → Build and deployment →
Source → GitHub Actions** in the repository. The workflow reuses the pinned CI
workspace; shared packages do not need to be published on npm first.

To prepare the same site locally, after building the workspace dependencies:

```sh
pnpm build
node --test scripts/prepare-pages.test.mjs
node scripts/prepare-pages.mjs /tp-components/
```

Upload the contents of `.pages/`, not `public/docs/`. The generated site includes
compiled components, documentation, examples and assets. Preparation rewrites
known local asset URLs for the project subdirectory, maps development `/src/`
URLs to built files and leaves `dist/` untouched for library consumers. Serve
`.pages/` mounted at `/tp-components/` to test it locally; opening HTML through
`file://` does not reproduce HTTP loading. A root-domain deployment can use `/`
as the preparation argument instead (and must update the workflow accordingly).

After publication, the workflow publishes the compiled library (without source
maps) to the `runtime` branch and commits its revision to
`tp-examples/.github/tp-components-revision`. This triggers publication of the
examples home and derivatives course. Never merge runtime or gh-pages into main.

The shared setup uses five repository-specific read-only deploy keys:
`TP_UTILITIES_READ_KEY`, `TP_MARKDOWN_READ_KEY`, `TP_ASCIIDOC_READ_KEY`, `TP_LATEX_READ_KEY` and
`TP_RESTRUCTUREDTEXT_READ_KEY`. Dependencies stay private and pinned. Fork pull
requests skip jobs that need these credentials. `TP_EXAMPLES_UPDATE_KEY` grants
write access only to tp-examples and is used to update its runtime revision.
GitHub Pages must use GitHub Actions, not the historical gh-pages branch.

`pnpm build` also supplies `dist/renderers/markdown.js`, a publication-time
Markdown converter sharing the browser component's source conversion. It is
used with a DOM implementation by the examples build; it does not register web
components or run their interactive rendering. Generated single-page documents
can retain their author source with `data-tp-original-src`, used by the Code
control and the annotation storage scope.

For static multi-page publications, build tooling can add `data-tp-prerendered` to `tp-markup-multi-pages`: a JSON map of original document pathnames to generated HTML pathnames. Routes, navigation and annotation identities keep the original URLs. HTML is loaded for display; Code loads the original document only when requested. This is internal publication metadata, not required in authored pages. The Node renderer also exports `resolveMarkdownIncludes` so builds use the same recursive and raw include rules as `tp-markdown`.

## Accessibility checks

The Accessibility workflow audits changed components and their transitive consumers on pushes to `main` and pull requests. Selection includes component code and documentation examples; dependencies are collected from manifests, imports and custom-element references. Shared styles, utilities, dependency changes, workflow changes and unknown executable paths trigger the complete suite. Navigation-only documentation changes skip the browser audit. Renames include both old and new paths. If the comparison revision is unavailable, the workflow falls back to a complete audit.

Use **Run workflow** in GitHub Actions to request a complete audit, including the shared color-token contract. Local `pnpm test:a11y` also remains a full audit. For example, to check only two components in all three browsers:

```sh
TP_A11Y_COMPONENTS='["console","color-picker"]' pnpm test:a11y components.a11y.test.ts
```

The run summary lists the selected components. The `accessibility-report` artifact contains `config/accessibility-run-results.json` for that execution, including scan errors, and failure contexts. Partial runs do not overwrite or claim to refresh the transversal accessibility report. A complete run still updates it. The emoji and symbol catalogues retain their full contents and all axe rules, with a 180-second test limit because they render thousands of controls; other components retain their existing limits.
