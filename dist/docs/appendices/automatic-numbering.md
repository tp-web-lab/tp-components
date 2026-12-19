# Automatic document numbering

<tp-toc expand-all position="end"></tp-toc>

Declare a series once and write the document in reading order. Inserting a figure, moving an exercise or adding a chapter then updates its number and the references that use it. A single page owns its counters by default. Multi-pages readers and multi-slides presentations can share counters across the entire publication.

## Number a first document

Each tab shows the source and rendered page for the same two chapters. The first chapter contains two subsections, **5.1 The canoe** and **5.2 Parts of the canoe**. Figures restart with each chapter, while exercises continue from one chapter to the next.

| Heading | Figure | Exercise |
| --- | --- | --- |
| 5 On the water | Figure 5.1 | Exercise 1 |
| 6 On the trail | Figure 6.1 | Exercise 2 |

To try a change in simple mode, edit a heading and press <kbd>Shift</kbd>+<kbd>Enter</kbd> with the cursor in the source editor to refresh the preview.

::::: tp-tabs
html
:

  ::: tp-html-viewer { mode="simple" src="./first-document/example.html" preserve-source }
  :::

tp-asciidoc
:

  ::: tp-asciidoc-viewer { mode="simple" src="./first-document/example.adoc" }
  :::

tp-latex
:

  ::: tp-latex-viewer { mode="simple" src="./first-document/example.tex" }
  :::

tp-markdown
:

  ::: tp-markdown-viewer { mode="simple" src="./first-document/example.md" }
  :::

tp-restructuredtext
:

  ::: tp-restructuredtext-viewer { mode="simple" src="./first-document/example.rst" }
  :::

:::::

## Declare rules in each format

All five examples start the first h1 at **5** and number the first figure in that chapter **Figure 5.1**. In HTML, place the JSON rules in a template in the page body and enable each series explicitly. In Markdown, put the rules in the opening YAML front matter. In AsciiDoc, LaTeX and reStructuredText, put the JSON rules on a single line using the declaration shown below. In these four markup formats, an empty rule such as `figure: {}` enables the series.

| Format | Numbering declaration |
| --- | --- |
| HTML | `<template data-tp-numbering>{"section":{"enabled":true,"start":5},"figure":{"enabled":true}}</template>` |
| AsciiDoc | `:tp-numbering: {"section":{"start":5},"figure":{}}` |
| LaTeX | `% tp-numbering: {"section":{"start":5},"figure":{}}` |
| Markdown | `numbering: {section: {start: 5}, figure: {}}` in YAML front matter delimited by `---` |
| reStructuredText | `.. tp-numbering:: {"section":{"start":5},"figure":{}}` |

Use the rendered HTML heading level when choosing a scope. For example, in TP reStructuredText, place `.. heading-level:: 1` on its own line, followed by a blank line, when the first section should produce an h1.

Existing declarations also work. Markdown supports `sectionNumbering`, `figureNumbering`, `tableNumbering`, `codeNumbering`, `equationNumbering`, `exerciseNumbering` and `exampleNumbering` with `enabled: true`. AsciiDoc supports `:sectnums:` and the TP `:sectnum-start:` attribute. reStructuredText supports `.. sectnum::` with the TP `:start-at:` option. In LaTeX, for a report using chapters, `\setcounter{secnumdepth}{1}` and `\setcounter{chapter}{4}` start the next chapter at 5 and include its sections. The shared mapping is particularly useful for custom series and for setting a different scope on individual series.

### HTML pages and the converter

This HTML fragment applies the rules from the table to a heading, a captioned figure and a link that displays the figure number.

```html
<template data-tp-numbering>
  {"section":{"enabled":true,"start":5},"figure":{"enabled":true}}
</template>
<h1>Reflection</h1>
<figure id="mirror">
  <img src="reflection.svg" alt="Incident and reflected rays">
  <figcaption>Reflection in a plane mirror</figcaption>
</figure>
<p>Compare <a href="#mirror" data-numbering-ref="mirror"></a>.</p>
```

The TP reader displays **5 Reflection**, **Figure 5.1. Reflection in a plane mirror**, and a link labelled **Figure 5.1**. Leave the link empty to derive both the label and number from the target’s numbering rule; changing `label` to `Fig.` also changes the link to **Fig. 5.1**. Authored link text is preserved and receives only the computed number.

The [markup converter](../components/markup-converter/index.md) preserves the rules separately from the visible labels in its HTML pivot. On conversion back to a markup language it removes generated numbers and writes the rules into the target source. Exported standalone HTML also includes the resolved labels and a script that recalculates them after DOM edits. A browser displaying a hand-written HTML template alone needs a TP reader or the numbering engine to apply it.

## Choose what gets counted

| Series | Targets and display |
| --- | --- |
| `section` | HTML headings h1 through h6. Numbers reflect the hierarchy. |
| `figure` | A figure with a direct caption, normally `figcaption`. The number appears at the beginning of the caption. |
| `table` | A table with a direct `caption`. A table used purely for layout can remain uncaptioned. |
| `code` | A figure with a direct `pre` child and a caption. It has its own sequence, independent of illustrated figures. |
| `equation` | Display formulas, including block MathML and `tp-math[displaystyle]`. Numbers appear in parentheses. Inline math, explicitly tagged formulas and formulas inside `tp-equanum` are skipped. |
| `exercise`, `example` | Mark the target with `data-numbering="exercise"` or `data-numbering="example"`, or supply a selector. |
| Any author-defined series | Choose a name such as `score` or `experiment`. Match elements by CSS selector or mark each one with `data-numbering`. Each name has a separate counter. |

For a numbered code listing, the following HTML keeps the source itself unchanged:

```html
<figure>
  <pre><code>return angle;</code></pre>
  <figcaption>Return the angle of reflection</figcaption>
</figure>
```

### Options for a series

| Option | Meaning |
| --- | --- |
| `enabled` | A declaration such as `figure: {}` enables the series in the shared mapping. Use `false` to disable it. The HTML template uses explicit activation. |
| `start` | First positive integer, normally 1. In a scoped object series this is the first value **in each new scope**. A section rule also accepts a path such as `[2,3]` for a page beginning at h2 **2.3**. |
| `maxLevel` | Deepest heading with a visible number, from 1 through 6. For example, 2 numbers chapters and sections while leaving h3 titles unlabelled. |
| `within` | Object scope. The default `1` restarts at each h1. Values 2 through 6 follow deeper headings. Boolean `false` keeps a continuous sequence. |
| `label` | Text before an object number, for example `Fig.`, `Tableau` or `Experiment`. An empty string omits the label. Display equations default to the parenthesized number alone. |
| `prefix` | Text attached to the full number. For example, a web-equation series using `prefix: W` gives **W5.1** under chapter 5. |
| `selector` | A CSS selector for an object series, for example `tp-abc-music` or `.optics-lab`. Sections and display equations use their own structural matching. |

Section numbers and object numbers can be used independently. Even when heading numbers are hidden, headings still establish object scopes. Within h2 **5.2**, the first exercise with `within: 2` becomes **Exercise 5.2.1**. If the requested level has not appeared, the engine uses the nearest active higher-level heading. Before any applicable heading it shows the local object number alone.

### Exclude a title or an object

Add the class `unnumbered` to a heading to leave its counter untouched. Apply it separately to the subheadings of front matter. This keeps chapter 1 available for the first chapter of the course.

```html
<h1 class="unnumbered">Presentation</h1>
<h2 class="unnumbered">How to use this book</h2>
```

The same class on a figure, table or its caption skips that object without consuming a number. For the exceptional case where one object must take a particular positive value, set `data-number` on that object. The next object continues from that value plus one.

### Lettered appendices

Use `<h1 data-appendix>Fermat’s principle</h1>` for an appendix. Successive marked h1 headings receive **A**, **B**, and so on. The first h2 in appendix A becomes **A.1** and the first chapter-scoped figure becomes **Figure A.1**. In a multi-page book, enable shared numbering so that the appendix sequence carries across files.

## Define a new series

For example, declare the following rules in Markdown:

```yaml
---
numbering:
  experiment: {selector: ".lab", label: Experiment}
  score: {selector: "tp-abc-music", label: Score, within: false}
---
```

In the corresponding HTML, mark a direct child with `data-numbering-caption` to choose where the label appears:

```html
<section class="lab" id="reflection-lab">
  <h3 data-numbering-caption>Measure the reflected angle</h3>
  <p>Rotate the mirror and record the outgoing angle.</p>
</section>
<tp-abc-music value="X:1&#10;K:C&#10;C D E F|"></tp-abc-music>
```

In chapter 5, the experiment title begins **Experiment 5.1**. The first score in the publication is **Score 1**. A web component that owns its content, such as the score renderer, receives its visible label just before the component. A TP question assigned to a custom series displays the computed label in its question title.

Use lower-case series names beginning with a letter. Digits and hyphens are allowed after the first letter. An explicit `data-numbering` series takes precedence over selectors. When two selectors match, the first declared matching series wins. Use separate names for original material and web supplements to keep their sequences independent.

## References and lists

Keep the target’s ID stable when changing its position. For a figure, table, listing or custom captioned object on the same page, give the link both an `href` and a `data-numbering-ref` containing the target ID without the hash. An empty link receives the complete configured label and number, including its scope and prefix: for example, `<a href="#timeline" data-numbering-ref="timeline"></a>` displays **Figure web 1.1** when the target’s rule has `label: "Figure"` and `prefix: "web "`. No `data-series` attribute is needed on the link. If the link already contains text, that text is preserved and only the number is appended.

For equation previews and bibliography entries, use the reference components. The following rules and targets give an equation **(5.1)** in chapter 5 and a bibliography citation **[H1]**:

```yaml
numbering:
  formula: {selector: "tp-equanum"}
  historical-source: {selector: "tp-biblio.history", within: false, prefix: H}
```

```html
<tp-equanum ref="speed"><tp-math displaystyle value="v=c/n"></tp-math></tp-equanum>
<tp-biblio class="history" ref="opticks">Isaac Newton, Opticks, 1704.</tp-biblio>
<p>See <tp-ref href="=speed"></tp-ref> and <tp-ref href="@opticks"></tp-ref>.</p>
```

The reader supplies the equation’s `number` and the bibliography entry’s `label`. Use `tp-listof` for a reference scope on one page and `tp-global-listof` for the whole reader, for example `<tp-global-listof selector=".lab"></tp-global-listof>`. Global lists link to the original page and use its publication numbering. [References](../components/ref/index.md) · [Local lists](../components/listof/index.md) · [Global lists](../components/global-listof/index.md)

## Continuous numbering across pages

Set `numbering` on the **reader**. A bare attribute enables the seven built-in series. Supply a JSON mapping to choose the series, labels and scopes for the publication. With the attribute absent, each page uses its own rules and starts its own counters.

```html
<tp-html-multi-pages repository="./optics" numbering='{
  "section": {"start": 5, "maxLevel": 2},
  "figure": {},
  "experiment": {"label": "Experiment", "selector": ".lab", "within": false}
}'></tp-html-multi-pages>
```

| Page in sidebar order | First heading | First figure | First experiment |
| --- | --- | --- | --- |
| Reflection | h1 → **5** | Figure 5.1 | Experiment 1 |
| Reflection lab | h2 → **5.1** | Figure 5.2 | Experiment 2 |
| Refraction | h1 → **6** | Figure 6.1 | Experiment 3 |

This example assumes one figure and one experiment per page. A file boundary preserves both the heading hierarchy and the object counters. Only a new applicable heading restarts a scoped series. A local rule can override individual options of the corresponding reader rule on that page.

The reader uses internal pages in sidebar order, counting each destination once. Pages outside that list keep local numbering. A direct link to a later chapter loads preceding pages as needed to establish its starting state. The reader caches that state in memory, so revisiting a chapter or returning from source view keeps its numbers stable. Put a page in the sidebar if it must contribute to the publication counters.

The same attribute works on all six readers: [HTML](../components/html-multi-pages/index.md), [Markdown](../components/markdown-multi-pages/index.md), [AsciiDoc](../components/asciidoc-multi-pages/index.md), [LaTeX](../components/latex-multi-pages/index.md), [reStructuredText](../components/restructuredtext-multi-pages/index.md) and [mixed markup](../components/markup-multi-pages/index.md).

### Continuous numbering across slides

Set `numbering` on a `tp-*-multi-slides` presentation to use the same rules in slide order. This works with HTML, AsciiDoc, LaTeX, Markdown, reStructuredText and mixed-markup decks.

```html
<tp-markup-multi-slides repository="./slides"
  numbering='{"section": {}, "figure": {"within": false}}'>
</tp-markup-multi-slides>
```

With one figure on each slide, the third slide displays **Figure 3** even when opened directly. Revealing a fragment or returning to an earlier slide preserves its numbers.
