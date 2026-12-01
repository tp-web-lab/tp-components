# Markup viewer question

<tp-toc position="end" expand-all></tp-toc>

`TpMarkupViewerQuestion<TViewer>` is an abstract base inheriting the shared question lifecycle through `TpEditorQuestion`. It reuses an existing markup viewer and tests the HTML produced by its parser. It does not register a custom element.

| Source language | Concrete component |
| --- | --- |
| AsciiDoc | [tp-asciidoc-viewer-question](../asciidoc-viewer-question/index.md) |
| HTML | [tp-html-viewer-question](../html-viewer-question/index.md) |
| Markdown | [tp-markdown-viewer-question](../markdown-viewer-question/index.md) |
| reStructuredText | [tp-restructuredtext-viewer-question](../restructuredtext-viewer-question/index.md) |

## Shared contract

The inherited `timing="hh:mm:ss"` attribute enables the [timed-question flow](../question/index.md): Start reveals the exercise and begins the countdown; after expiry, Continue restores access without clearing the response.

| Attribute | Default | Role |
| --- | --- | --- |
| `src` | <code>""</code> | One external markup source file to edit in the viewer. |
| `test` | <code>""</code> | Trusted JavaScript tests loaded on each submission. |
| `open` | <code>false</code> | Expand the question initially when present. |

Title, Prompt and Solution use the normal question definition list. Form is the fixed language viewer. Feedback contains the test console and report. `tp-question-submit` exposes the current source string as `detail.value`.

The response viewer is created when the question is first opened. Closing and reopening preserves its content; use `open` to initialize it immediately.

## Testing rendered HTML

The current source is rendered again on each submission, even if the learner has not clicked Run. Tests use Mocha/Chai via `@tp/test`. Their `document` is an isolated HTML snapshot, not the documentation page or the viewer toolbar. Author scripts are removed from this test document; this workflow checks rendered markup, not application JavaScript or runtime-only extensions. Supply trusted sources and tests. Browser-side tests are formative, not secure grading, and have no execution timeout.

```js
import { describe, expect, it } from "@tp/test";

describe("Semantic HTML", () => {
  it("contains strong emphasis", () => {
    expect(document.querySelector("strong")?.textContent.trim()).to.equal("Hello");
  });
});
```

Equivalent strong-emphasis syntax in HTML, Markdown, AsciiDoc or reStructuredText passes the same assertion. Tests can similarly inspect links, lists, tables or attributes without demanding one exact source spelling.

Reset restores the original source. Reset, disconnection or source reconfiguration cancels pending work and prevents stale results from replacing a newer report. The implementation shares this lifecycle with [programming questions](../playground-question/index.md), while retaining separate viewer and playground type constraints.

<!-- tp-docgen:dependencies:start -->
## Dependencies

All tp-components and external tools used by this component are loaded automatically by this component if they have not already been loaded by another component.

### Internal

<!--
@tp-dependency tp-console
@summary Displays structured console output.
-->
<!--
@tp-dependency tp-iframe
@summary Controlled iframe component.
-->
<!--
@tp-dependency tp-question
@summary Base description-list container for question components.
-->

- [`<tp-console>`](#/components/console/index.md) : Displays structured console output.
- [`<tp-iframe>`](#/components/iframe/index.md) : Controlled iframe component.
- [`<tp-question>`](#/components/question/index.md) : Base description-list container for question components.

| Loaded on demand | Role |
| --- | --- |
| [`<tp-markdown>`](#/components/markdown/index.md) | Markdown rendering component. |

### External

<!--
@credit Chai https://www.chaijs.com/
@summary Assertions in browser tests.
-->
<!--
@credit es-module-lexer https://github.com/guybedford/es-module-lexer
@summary ECMAScript module import analysis.
-->
<!--
@credit Lit https://lit.dev/
@summary Web-component examples and import maps.
-->
<!--
@credit Mocha https://mochajs.org/
@summary Browser test execution.
-->
<!--
@credit tp-utilities https://www.npmjs.com/package/@tp/tp-utilities
@summary Shared parsers, games and rendering utilities.
-->

- [Chai](https://www.chaijs.com/) : Assertions in browser tests.
- [es-module-lexer](https://github.com/guybedford/es-module-lexer) : ECMAScript module import analysis.
- [Lit](https://lit.dev/) : Web-component examples and import maps.
- [Mocha](https://mochajs.org/) : Browser test execution.
- [tp-utilities](https://www.npmjs.com/package/@tp/tp-utilities) : Shared parsers, games and rendering utilities.
<!-- tp-docgen:dependencies:end -->
