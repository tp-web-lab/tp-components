# Code quality

All TypeScript files, including `.test.ts` files, must comply with Biome's formatting and lint rules. Tests are not exempt: do not exclude them, weaken rules for them, or add suppressions solely to make checks pass.

Use the installed `@biomejs/biome` through `pnpm exec biome check` on every changed TypeScript file before completing a change. A successful TypeScript compilation or Vitest run does not replace this check. Review automatic formatting changes; fix remaining diagnostics explicitly. Prefer `for...of` for iteration. Also run `pnpm exec biome lint --only=complexity/noForEach --error-on-warnings` on the changed TypeScript files to catch this editor diagnostic.

Run focused tests when appropriate. Do not run global accessibility or coverage reports unless the user requests them.

# Light DOM only

All TP custom elements must render in light DOM. Do not call `attachShadow`, create declarative shadow roots or introduce Shadow DOM through a component framework. Scope component styles with the custom-element selector and use shared TP tokens. Identify generated presentation nodes explicitly and exclude them from markup conversion so author content is not duplicated.

# Reuse library components

When a component supplies a default CSS dimension to a child, expose it as a parent-owned `--TAGNAME-*` property. Define the default in the parent stylesheet, use the variable when configuring the child, and document its role and default with `@cssprop`.

For `tp-*field` components, the clear button must be hidden unless the boolean `clearable` attribute is present. Preserve the field-type markers independently of the clear button and cover dynamic addition/removal of `clearable` in tests.

Use existing `tp-*` components whenever they meet the need, both in implementations and in documentation examples. Prefer their built-in attributes and behaviors (for example, `tp-textfield clearable`) over recreating equivalent native controls or custom code. Reuse existing shared styles rather than duplicating them.

For viewer and playground rendering changes, always verify that both the native render iframe and its containing panel adapt dynamically to their content: initial loading, asynchronous growth, shrinking, replacement and width changes. Avoid fixed minimum heights or stretched containers that leave empty space before the console.

Apply the same checks to code editors and their tab panels/work areas: use the editor's intrinsic height synchronization instead of forcing a fixed splitter height or overriding measured heights with `100% !important`. Verify typing, deletion, file switches, toolbar changes and line wrapping after width changes.

# Conversions between markup languages

Language parsers produce semantic HTML using native elements. Default typography, table and code-block presentation belong to the shared TP base stylesheet, not parser-injected fallback styles. Preserve explicit author formatting separately from default presentation. Generated markup must be readable and indented without changing literal code, whitespace-sensitive content or inline text spacing.

For every conversion between markup languages, prefer the target language's native syntax whenever it preserves the content, semantics and intended rendering. This applies to imports, exports, shared converters, generated documentation and examples, including rich cell content.

Use native constructs for formatting, links, lists, tables, images, video and audio wherever supported. Keep native table syntax when its cells can contain the required content. Use TP extensions or custom-element directives only for features that native syntax cannot represent faithfully; reserve raw HTML and passthrough escapes for indispensable cases. This rule takes precedence over the general preference for TP components when choosing the syntax of converted content.

Preserve content and supported layout properties when selecting a fallback, and describe any unavoidable losses. Validate the generated content with the target renderer, rather than checking only its source syntax.

# Component source language

Write component TypeScript, comments, and built-in interface labels in English. Use locale-aware APIs for date and number formatting. Keep authored content in its original language.

# Documentation language

In every component's `public/docs/components/NAME/interactions.md`, provide exactly two tables under the headings Mouse interactions and Keyboard interactions. Describe each visible button, menu action or gesture and its result for end users, without authoring details. Explicitly state when there is no component-specific interaction. Include Ctrl+? in every keyboard table: help targets the component under the pointer, falling back to the focused component; Shift may be needed to type ?. Distinguish toolbar buttons from palette commands, and verify shortcuts against the implementation.

Each `TpName` class must have only one `@example`, matching the complete introductory documentation example. Do not append additional class examples; put complementary scenarios in the documentation Examples section.

Ctrl+? opens a tp-component-viewer in the drawer titled `User help`, with Doc, Demo and API panels. Capture the targeted instance when help is requested and use its author content and current public attributes for an independent demo. Keep `interactions.md` specific and current: the component manifest includes this text and display name as `userHelp`, together with declared `@keyboard` shortcuts.

Do not add an Accessibility section to component documentation pages. Keep accessibility reporting in the transversal appendix and relevant interaction instructions in Usage; retain accessibility source metadata and tests.

Each component class JSDoc/TSDoc opens with the exact introductory sentence from its documentation page. Keep them aligned with `node scripts/sync-component-introductions.mjs` and verify with `--check`.

Component `@summary` comments describe the functionality without repeating the component's own tag name or mentioning light DOM. Keep meaningful references to other components when they explain integration.

Declare radio-list example choices with a `ul` containing `li` items, not `dl`/`dt`/`dd`. In native markup examples, use the corresponding unordered-list syntax. Name radio and checkbox groups with their `label` attribute; use `label-position="start"` for an inline group label rather than an external paragraph or a fieldset.

Introductory examples must be pure HTML (with CSS/JavaScript when necessary), displayed directly and simple but meaningful: supply the content, source or controls needed to demonstrate the component. An empty content-dependent component is not a useful introduction. Repeat the introduction as the first "Basic usage" example in HTML and equivalent native forms in Markdown, AsciiDoc, LaTeX and reStructuredText. Preserve blank lines and literal code indentation. Use `pnpm examples:sync-basic` to synchronize these five versions and `pnpm examples:check-basic` to verify them; do not normalize away line breaks in this comparison.

All component examples in Markdown, AsciiDoc and reStructuredText must use the corresponding @tp parser's native syntax and component directives/roles, not raw HTML or HTML passthrough blocks. Preserve literal HTML only as explicitly displayed code or as source data for an HTML viewer/editor. Run `pnpm examples:check-native-markup` after changing examples or their generators.

Use the inline form of `tp-icon` by default in AsciiDoc, Markdown and reStructuredText examples, including standalone icons. Keep icons on the same line as their surrounding text; do not introduce separate paragraphs for inline icons. In Markdown, use `:tp-icon:{name="settings"}` without placeholder text or backticks. Only AsciiDoc and reStructuredText require a nonempty inline placeholder, which `tp-icon` removes from its rendered content. Use a block form only when explicitly requested or when an icon must contain structured source content such as inline SVG.

Write documentation prose and examples in English, including prompts, feedback, solutions, placeholders and accessible labels, unless an example explicitly demonstrates another language.

Do not add generic "Additional usage" examples. Remove duplicates of Basic usage; give each distinct example a specific title and an observable purpose, preferably demonstrating an attribute or behavior not already covered.

In reStructuredText, indentation is structural: keep paragraph continuation lines at the same indentation, keep inline literals within their paragraph, and separate directive options from their indented content with a blank line. Validate syntax with the RST parser when changing generated indentation.

Render each component’s Examples section with one tp-markup-converter in lite mode, using its examples/examples.html catalog as the source. Keep each example’s English description in data-description on its HTML wrapper and describe the action and observable result. Run pnpm examples:sync-descriptions and pnpm examples:check-descriptions to synchronize and verify the catalogs.

# Button legends and keyboard notation

User help for every component with button commands must include a Buttons table showing each command icon or text label with a short description. The shared help renderer builds this legend from the current controls; maintain concise, accurate descriptions in the Mouse interactions table, using the actual button labels. Do not duplicate live interactive controls in this legend. Icon commands use explicit tp-icon notation in the Mouse table; mark text-only button rows with `<!-- button -->` in their first cell. Gesture-only rows must not become Buttons entries. Preserve each icon’s library when a row contains several icons. Run `pnpm docs:check-button-icons` after changing controls or their documentation.

Whenever prose or interaction tables mention keyboard keys, wrap each key in `<kbd>` independently: `<kbd>Ctrl</kbd>+<kbd>?</kbd>`, `<kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>Z</kbd>`. Keep literal code examples and machine-readable shortcut metadata unchanged. Existing Mouse interactions and Keyboard interactions tables remain required; the generated Buttons legend is additional.

All user-help tables must use the shared Markdown table presentation (`tp-md-table` inside `tp-markdown-output`), matching the geometry example’s Commands tables. Reuse this style rather than duplicating CSS; command legend icons use `2em`.

Group help command tables by their location or panel, using `data-help-group` on a container (or control). Use `data-help-description` for a concise action description: describe the effect, not the label or shortcut. Keep detailed instructions in the interaction tables.

Component help describes only its own commands. Stop command discovery at functional subcomponents; their internal controls belong to their own Ctrl+? help. Layout containers may carry the parent’s commands. Never annotate a subcomponent’s internal help descriptions from its parent.


# Component documentation structure

Prefix each component-owned CSS custom property with the full custom-element tag, as in `--tp-code-editor-caret`. Consumers and subclasses use the name defined by the owning component. Keep shared theme and family properties common to their consumers. Verify names with `pnpm api:check-css`.

Name component-owned events `<full-tag>-<action>`. Document their trigger with `@event` and their payload shape with `@eventdetail` (use `void` for an event without a payload). Maintain listeners and examples when renaming an event. The Events panel lists the component’s own public events, including those dispatched through helpers.

Use scripts/sync-component-doc-layout.mjs to maintain all component pages. Start with the component icon and usual name, a closed `<tp-toc position="end" expand-all>`, a single introductory sentence beginning “The custom `<tp-NAME>` element” that states only the component’s function (what it does, without usage instructions or implementation details), and a meaningful live introductory example. Reserve space for the expanded TOC without covering the example.

The four main sections are Component viewer, Usage, Examples and Dependencies, in that order. The component viewer loads the same introductory example. Start Usage on every component page with Initial content. Its tp-tabs must contain exactly `no content`, `value attribute`, `internal script`, `external file` and `Javascript API`, in that order. For an unsupported mode, give one sentence explaining why it does not apply. The Javascript API panel shows a complete ES module creating, initializing and mounting the component. Put notes about each input mode inside its panel. For components using TpDeclarativeTextSource directly or through inheritance, place the shared source priority immediately below the Initial content tabs: The shared reader uses the first available source in this order: **`src` → `value` → internal script → direct or predefined content**. On every component page, use Initial configuration as the second Usage subsection. Write one how-to bullet for each public attribute, including inherited attributes, and describe each attribute once (for example, “To display the toolbar, add the boolean `toolbar` attribute.”). Use Keyboard shortcuts as the third Usage subsection. Before each shortcut list, explain that Mod means Ctrl on Windows and Linux or Cmd on macOS. Use Mod for cross-platform modifiers and keep literal modifier keys when required by the handler. Write one English how-to bullet per action and focus context. Separate equivalent shortcuts with a slash and wrap each key in its own `<kbd>` element. If the component has no dedicated shortcut, say so in one sentence. Keep the full interaction tables in the component viewer. End Usage with Importing tabs (script with Autoloading and Cherry picking, import, bundle).

In every examples viewer, place Basic usage first and Javascript API second. Javascript API recreates Basic usage programmatically. Place complementary scenarios after this pair and use the same order for their descriptions. The component viewer replaces grouped Attributes examples; do not regenerate those panels. Preserve their legacy fixtures when used by viewer controls. Dependencies starts with “All tp-components and external tools used by this component are loaded automatically by this component if they have not already been loaded by another component.” Then list Internal and External dependencies alphabetically, with links and useful summaries.

The first component-viewer documentation tab is User interactions: include the complete mouse, keyboard and button instructions, with both Ctrl+? and Ctrl+Alt+? contextual help. The Demo HTML source is readonly and must reflect edited and component-reflected public attributes while preserving author content.

Keep User interactions out of Usage. Maintain its source in the adjacent interactions.md file; the API generator embeds it in userHelp for the viewer and contextual help.

Dependencies may end with an optional See also subsection for directly related tp-* components. Declare each relationship on the component class with `@see tp-NAME - A concise description of its relationship or purpose.` The dependency synchronizer generates the links alphabetically; these references are not runtime dependencies. Omit the subsection when no relationships are declared.

# Documentation cover inventory

`pnpm build` automatically runs `pnpm docs:sync-cover` after API metadata generation and before Vite builds. Keep this step in the build script so the built documentation contains current badges and the update date. Do not run the inventory automatically during `pnpm dev`: collecting the full test inventory substantially delays development startup. Use the existing badges during development and run the dedicated command explicitly when needed.

Whenever a component is created, complete its API metadata, documentation, examples and tests, then run `pnpm docs:sync-cover` before finishing the work. Also run this command when adding or removing documented examples or tests, or removing a component. It updates the Components, Examples and Tests badges at the bottom of `public/docs/cover.md` and sets its update date to the current Europe/Paris date in `yyyy/mm/dd` format.

Use the generated counts, never placeholders or hand estimates: documented components with API metadata; distinct selectable examples counted once from canonical HTML, without multiplying language variants; test cases collected by the normal Vitest configuration. The test badge is an inventory, not a count of passing tests. Collection does not execute the tests. Use `pnpm docs:check-cover` to check the inventory without modifying the page; a check does not require changing a valid date every day.

# Named public actions

Every component-owned user action, including buttons, menus, keyboard shortcuts, pointer gestures and drag-and-drop operations, must have a documented, named public method on the component that owns the action. Route a button and its equivalent keyboard shortcut through the same public action so both apply identical state and focus rules. Preserve disabled, read-only and busy guards, emitted events and asynchronous completion. Do not add a generic command-name dispatcher as a substitute for named actions. Embedded functional components own their own commands; do not duplicate their APIs on every parent. Test meaningful button/method equivalence and regenerate API manifests and TypeDoc when adding or changing an action.

# Components sidebar order

Keep the entire Components subtree of `public/docs/sidebar.md` alphabetical at every depth. `pnpm docs:sync-sidebar` sorts sibling entries without changing their links or parents; `pnpm docs:check-sidebar` checks without writing. Both `pnpm dev` and `pnpm build` run the sorter automatically, and Vite also sorts sidebar edits while the development server is running. Keep the automatic hooks when changing documentation scripts. Add new entries under their intended parent; do not move entries to another category to achieve alphabetical order.

# TypeDoc development cache

`pnpm dev` uses `docs:api:dev`: regenerate TypeDoc only when source files, TypeDoc scripts/assets, configuration, dependency versions or generated API output have changed. The cache lives under `node_modules/.cache/tp-components` and is written only after successful generation. Keep documentation-link synchronization and example checks active even on a cache hit. `pnpm docs:api` and `pnpm build` force generation; do not remove this explicit rebuild path.
