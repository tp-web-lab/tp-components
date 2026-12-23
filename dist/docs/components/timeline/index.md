<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="timeline" library="components" size="1.25em"></tp-icon> Timeline

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-timeline>` element arranges chronological events on a vertical or horizontal timeline.

<!-- tp-docgen:introduction:start -->
<tp-timeline>
  <dl>
    <dt>Time</dt><dd>09:00</dd>
    <dt>Icon</dt><dd><tp-icon name="home"></tp-icon></dd>
    <dt>Title</dt><dd>Welcome</dd>
    <dt>Content</dt><dd>Meet the team and explore the project.</dd>
  </dl>
  <dl>
    <dt>Time</dt><dd>10:00</dd>
    <dt>Title</dt><dd>Workshop</dd>
    <dt>Content</dt><dd>Build your first component together.</dd>
  </dl>
  <dl>
    <dt>Time</dt><dd>12:00</dd>
    <dt>Title</dt><dd>Closing session</dd>
  </dl>
</tp-timeline>
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-timeline" src="/docs/components/timeline/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::::: tp-tabs
no content
: ```html
  <tp-timeline></tp-timeline>
  ```

value attribute
: Set `value` to TimelineJS JSON or TL3 CSV to activate the data player.

internal HTML
: Place a description list (`<dl>`) directly inside `<tp-timeline>`.

  ```html
  <tp-timeline>
    <dl>
      <dt>Time</dt><dd>09:00</dd>
      <dt>Icon</dt><dd><tp-icon name="home"></tp-icon></dd>
      <dt>Title</dt><dd>Welcome</dd>
      <dt>Content</dt><dd>Meet the team and explore the project.</dd>
    </dl>
    <dl>
      <dt>Time</dt><dd>10:00</dd>
      <dt>Title</dt><dd>Workshop</dd>
      <dt>Content</dt><dd>Build your first component together.</dd>
    </dl>
    <dl>
      <dt>Time</dt><dd>12:00</dd>
      <dt>Title</dt><dd>Closing session</dd>
    </dl>
  </tp-timeline>
  ```

internal script
: Use a script of type `tp/timeline` for data. For a static timeline, place the description list directly inside the **`<tp-timeline>`** element.

  ```html
  <tp-timeline>
    <dl>
      <dt>Time</dt><dd>09:00</dd>
      <dt>Icon</dt><dd><tp-icon name="home"></tp-icon></dd>
      <dt>Title</dt><dd>Welcome</dd>
      <dt>Content</dt><dd>Meet the team and explore the project.</dd>
    </dl>
    <dl>
      <dt>Time</dt><dd>10:00</dd>
      <dt>Title</dt><dd>Workshop</dd>
      <dt>Content</dt><dd>Build your first component together.</dd>
    </dl>
    <dl>
      <dt>Time</dt><dd>12:00</dd>
      <dt>Title</dt><dd>Closing session</dd>
    </dl>
  </tp-timeline>
  ```

external file
: Set `src` to a TimelineJS JSON or TL3 CSV file, or to a timeline written in HTML (.html), AsciiDoc (.adoc), LaTeX (.tex), Markdown (.md) or reStructuredText (.rst). In markup files, provide definition lists with **Time** and **Title** for each event, and optional **Icon** and **Content** fields. The player retains their authored order. Relative image URLs resolve against the source file.

Javascript API
: ```js
  import "/components/timeline/timeline.js";
  import "/components/icon/icon.js";

  const component = document.createElement("tp-timeline");
  const dl = document.createElement("dl");
  const dt = document.createElement("dt");
  dt.textContent = "Time";
  dl.append(dt);
  const dd = document.createElement("dd");
  dd.textContent = "09:00";
  dl.append(dd);
  const dt2 = document.createElement("dt");
  dt2.textContent = "Icon";
  dl.append(dt2);
  const dd2 = document.createElement("dd");
  const icon = document.createElement("tp-icon");
  icon.setAttribute("name", "home");
  dd2.append(icon);
  dl.append(dd2);
  const dt3 = document.createElement("dt");
  dt3.textContent = "Title";
  dl.append(dt3);
  const dd3 = document.createElement("dd");
  dd3.textContent = "Welcome";
  dl.append(dd3);
  const dt4 = document.createElement("dt");
  dt4.textContent = "Content";
  dl.append(dt4);
  const dd4 = document.createElement("dd");
  dd4.textContent = "Meet the team and explore the project.";
  dl.append(dd4);
  component.append(dl);
  const dl2 = document.createElement("dl");
  const dt5 = document.createElement("dt");
  dt5.textContent = "Time";
  dl2.append(dt5);
  const dd5 = document.createElement("dd");
  dd5.textContent = "10:00";
  dl2.append(dd5);
  const dt6 = document.createElement("dt");
  dt6.textContent = "Title";
  dl2.append(dt6);
  const dd6 = document.createElement("dd");
  dd6.textContent = "Workshop";
  dl2.append(dd6);
  const dt7 = document.createElement("dt");
  dt7.textContent = "Content";
  dl2.append(dt7);
  const dd7 = document.createElement("dd");
  dd7.textContent = "Build your first component together.";
  dl2.append(dd7);
  component.append(dl2);
  const dl3 = document.createElement("dl");
  const dt8 = document.createElement("dt");
  dt8.textContent = "Time";
  dl3.append(dt8);
  const dd8 = document.createElement("dd");
  dd8.textContent = "12:00";
  dl3.append(dd8);
  const dt9 = document.createElement("dt");
  dt9.textContent = "Title";
  dl3.append(dt9);
  const dd9 = document.createElement("dd");
  dd9.textContent = "Closing session";
  dl3.append(dd9);
  component.append(dl3);
  document.body.append(component);
  ```
:::::

#### Interactive chronology

<tp-timeline interactive>
  <dl>
    <dt>Time</dt><dd><time datetime="1665">1665</time></dd>
    <dt>Title</dt><dd>Grimaldi</dd>
    <dt>Content</dt><dd><p>Diffraction of light.</p></dd>
  </dl>
  <dl>
    <dt>Time</dt><dd><time datetime="1704">1704</time></dd>
    <dt>Title</dt><dd>Newton</dd>
    <dt>Content</dt><dd><p>Publication of <em>Opticks</em>.</p></dd>
  </dl>
</tp-timeline>

Add `interactive` to browse the same events one at a time. Entries retain their authored order and HTML in both views. In the interactive view, the optional Icon appears immediately before the title text. To place the title inside a custom layout, put `<slot name="title"></slot>` in the Content field where the Title should appear. The date strip accepts any Time label. Recognizable chronological values in ascending order produce a proportional axis. Other labels use evenly spaced markers. An optional HTML time element can supply a machine-readable value independently of the visible label. Click the axis or drag its circular cursor to select the nearest event. Navigate with `selectEvent(index)`, `previousEvent()` and `nextEvent()`, and read `selectedIndex` for the current position. Indices start at zero.

### Initial configuration

- To browse authored entries one at a time, add **`interactive`**.
- To load a data file, set **`src`** to its URL.
- To supply data directly, set **`value`** to a JSON or CSV string. Source priority is `src`, `value`, internal script, then description lists.
- To choose the layout direction, set `orientation` to `horizontal` or `vertical`.
- To use a specific API manifest for component help, set `data-tp-help-src` to the manifest URL.
- To resolve relative help links against a source document, set `data-tp-markdown-source` to the document URL.
- To control the text direction, set `dir` to `ltr`, `rtl` or `auto`.
- To identify the language of the component content, set `lang` to a language tag such as `fr`.

### Keyboard shortcuts

<kbd>Mod</kbd> means <kbd>Ctrl</kbd> on Windows and Linux, or <kbd>Cmd</kbd> on macOS.

- To select a date on the focused cursor or date strip, press <kbd>←</kbd>/<kbd>→</kbd> or <kbd>Home</kbd>/<kbd>End</kbd>.
- To scroll the event list left, press <kbd>ArrowLeft</kbd> on the timeline.
- To scroll the event list right, press <kbd>ArrowRight</kbd> on the timeline.

### Authoring

Declare one direct `dl` per event. Each `dt` names a field and its following `dd` supplies the content:

- `Time` (required): a date, time or milestone label; use a native `time` element with `datetime` when a machine-readable date is useful.
- `Icon` (optional): a decorative marker, typically a `tp-icon`. Without it, the marker is an empty circle. Do not put interactive controls or essential information here: markers are hidden from assistive technology.
- `Title` (required): the event title.
- `Content` (optional): explanatory text, markup, links or other components.

Field names are case-insensitive and their order inside an event does not matter. Events remain in author order; they are not automatically sorted by date. The original content nodes are preserved when the definition lists become an ordered list. New direct event lists appended after initialization are also converted.

In native markup, consecutive definition lists may be merged by the parser. You can therefore also use one list with repeated groups: start every event with `Time`, followed by its other fields.

Timelines default to horizontal. Interactive timelines automatically switch to vertical when the viewport or the component is 768 px wide or narrower. In vertical mode the date buttons run down the right side of the event. The full-height axis separates the content from the buttons. Set `orientation="vertical"` or `orientation="horizontal"` to fix the axis. Use the up and down arrow keys on a vertical date strip, or left and right on a horizontal one. Invalid orientation values fall back to horizontal. In right-to-left documents, the layout follows the reading direction.

### Programming

#### From a programming language

Each program displays the **Basic usage** example for `tp-timeline`. Select **Code** to see or edit the program.

::::: tp-tabs
JavaScript
:

  ::: tp-javascript-viewer { src="./examples/languages/javascript.json" }
  :::

OCaml
:

  ::: tp-ocaml-viewer { src="./examples/languages/ocaml.json" }
  :::

Prolog
:

  ::: tp-prolog-viewer { src="./examples/languages/prolog.json" }
  :::

Python
:

  ::: tp-python-viewer { src="./examples/languages/python.json" }
  :::

Scheme
:

  ::: tp-scheme-viewer { src="./examples/languages/scheme.json" }
  :::

TypeScript
:

  ::: tp-typescript-viewer { src="./examples/languages/typescript.json" }
  :::

:::::

#### Importing

::: tp-tabs
script
: Autoloading:

  ```html
  <script type="module" src="tp-loader.js"></script>
  ```

  Cherry picking:

  ```html
  <script type="module" src="/path/to/components/timeline/timeline.js"></script>
  ```

import
: ```js
  import "/path/to/components/timeline/timeline.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/timeline/timeline.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/timeline/examples/examples.html" }
:::

<!-- -->
<!-- tp-docgen:dependencies:start -->
## Dependencies

All tp-components and external tools used by this component are loaded automatically by this component if they have not already been loaded by another component.

### Internal

<!--
@tp-dependency tp-base
@summary Shared base class for tp-* components.
-->
<!--
@tp-dependency tp-button
@summary Button component that supports native button and link rendering.
-->
<!--
@tp-dependency tp-callout
@summary Callout component for highlighted contextual content.
-->
<!--
@tp-dependency tp-icon
@summary SVG icon component with inline, URL, and registry sources.
-->
<!--
@tp-dependency tp-icon-button
@summary Accessible icon button component.
-->
<!--
@tp-dependency tp-slider
@summary Arranges content in a horizontally or vertically scrollable strip.
-->

- [`<tp-base>`](#/components/base/index.md) : Shared base class for tp-* components.
- [`<tp-button>`](#/components/button/index.md) : Button component that supports native button and link rendering.
- [`<tp-callout>`](#/components/callout/index.md) : Callout component for highlighted contextual content.
- [`<tp-icon>`](#/components/icon/index.md) : SVG icon component with inline, URL, and registry sources.
- [`<tp-icon-button>`](#/components/icon-button/index.md) : Accessible icon button component.
- [`<tp-slider>`](#/components/slider/index.md) : Arranges content in a horizontally or vertically scrollable strip.

| Loaded on demand | Role |
| --- | --- |
| [`<tp-asciidoc>`](#/components/asciidoc/index.md) | Semantic AsciiDoc rendering component. |
| [`<tp-restructuredtext>`](#/components/restructuredtext/index.md) | reStructuredText rendering component. |

### External

<!--
@credit DOMPurify https://github.com/cure53/DOMPurify
@summary HTML sanitization.
-->
<!--
@credit tp-utilities https://www.npmjs.com/package/@tp/tp-utilities
@summary Shared parsers, games and rendering utilities.
-->

- [DOMPurify](https://github.com/cure53/DOMPurify) : HTML sanitization.
- [tp-utilities](https://www.npmjs.com/package/@tp/tp-utilities) : Shared parsers, games and rendering utilities.
<!-- tp-docgen:dependencies:end -->
