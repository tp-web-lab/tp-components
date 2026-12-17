<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="logiku" library="components" size="1.25em"></tp-icon> Logiku

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-logiku>` element displays a room-based detective puzzle in which players place suspects and identify the murderer.

<!-- tp-docgen:introduction:start -->
<tp-logiku>
  <dl>
    <dt>Zones</dt>
    <dd>
      <dl>
        <dt>Study</dt>
        <dd>a1a2c2c1</dd>
        <dt>Gallery</dt>
        <dd>a3c3</dd>
      </dl>
    </dd>
    <dt>Permitted</dt>
    <dd>
      <dl>
        <dt>Armchair</dt>
        <dd>a1</dd>
        <dt>Rug</dt>
        <dd>b2</dd>
      </dl>
    </dd>
    <dt>Blocked</dt>
    <dd>
      <dl>
        <dt>Plant</dt>
        <dd>a2</dd>
        <dt>Table</dt>
        <dd>b3</dd>
      </dl>
    </dd>
    <dt>Clues</dt>
    <dd>
      <dl>
        <dt>A</dt>
        <dd>I was sitting in the armchair.</dd>
        <dt>B</dt>
        <dd>I was in the gallery.</dd>
      </dl>
    </dd>
    <dt>Openings</dt>
    <dd>
      <dl>
        <dt>Door</dt>
        <dd>b2:E</dd>
        <dt>Window</dt>
        <dd>a1:N</dd>
      </dl>
    </dd>
    <dt>Solution</dt>
    <dd>
      <ul>
        <li>a1</li>
        <li>c3</li>
        <li>b2</li>
      </ul>
    </dd>
  </dl>
</tp-logiku>
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-logiku" src="/docs/components/logiku/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::::: tp-tabs
no content
: ```html
  <tp-logiku></tp-logiku>
  ```

  Supply a definition list with named investigation sections. An empty game displays an authoring message.

value attribute
: This component does not use a `value` attribute for initial content.

internal HTML
: Place the description list directly inside the **`<tp-logiku>`** element.

  ```html
  <tp-logiku>
    <dl>
      <dt>Zones</dt>
      <dd>
        <dl>
          <dt>Study</dt>
          <dd>a1a2c2c1</dd>
          <dt>Gallery</dt>
          <dd>a3c3</dd>
        </dl>
      </dd>
      <dt>Permitted</dt>
      <dd>
        <dl>
          <dt>Armchair</dt>
          <dd>a1</dd>
          <dt>Rug</dt>
          <dd>b2</dd>
        </dl>
      </dd>
      <dt>Blocked</dt>
      <dd>
        <dl>
          <dt>Plant</dt>
          <dd>a2</dd>
          <dt>Table</dt>
          <dd>b3</dd>
        </dl>
      </dd>
      <dt>Clues</dt>
      <dd>
        <dl>
          <dt>A</dt>
          <dd>I was sitting in the armchair.</dd>
          <dt>B</dt>
          <dd>I was in the gallery.</dd>
        </dl>
      </dd>
      <dt>Openings</dt>
      <dd>
        <dl>
          <dt>Door</dt>
          <dd>b2:E</dd>
          <dt>Window</dt>
          <dd>a1:N</dd>
        </dl>
      </dd>
      <dt>Solution</dt>
      <dd>
        <ul>
          <li>a1</li>
          <li>c3</li>
          <li>b2</li>
        </ul>
      </dd>
    </dl>
  </tp-logiku>
  ```

internal script
: This component does not read its initial content from an internal script.

external file
: This component does not load its initial content from an external file.

Javascript API
: ```js
  import "/components/logiku/logiku.js";

  const puzzle = document.createElement("tp-logiku");
  function definitions(entries) {
    const list = document.createElement("dl");
    for (const [name, value] of entries) {
      const term = document.createElement("dt");
      const definition = document.createElement("dd");
      term.textContent = name;
      definition.append(value);
      list.append(term, definition);
    }
    return list;
  }
  puzzle.append(definitions([
    ["Zones", definitions([["Study", "a1a2b2b1"]])],
    ["Permitted", definitions([["Cushion:🛋️", "a1"]])],
    ["Blocked", definitions([["Vase:🏺", "a2"]])],
    ["Clues", definitions([["A", "I was on the cushion."]])]
  ]));
  document.body.append(puzzle);
  ```
:::::

### Initial configuration

- To require an occupant in every room in a legacy positional investigation, add the boolean `all-rooms` attribute.
- To use a specific API manifest for component help, set `data-tp-help-src` to the manifest URL.
- To resolve relative help links against a source document, set `data-tp-markdown-source` to the document URL.
- To control the text direction, set `dir` to `ltr`, `rtl` or `auto`.
- To identify the language of the component content, set `lang` to a language tag such as `fr`.

### Keyboard shortcuts

Mod means <kbd>Ctrl</kbd> on Windows and Linux or <kbd>Cmd</kbd> on macOS.

- To move between cells in either grid, press <kbd>↑</kbd>/<kbd>↓</kbd>/<kbd>←</kbd>/<kbd>→</kbd>. In both grids, the arrow keys skip cells blocked by furniture and wrap to the opposite end of the same row or column.
- To place a person, focus an available tile and press its letter (<kbd>A</kbd> through <kbd>L</kbd>, or <kbd>V</kbd>).
- To toggle a candidate, switch the notes grid to **Note** and press the character’s letter on an available cell.
- To erase a placement or clear the candidates in Note mode, press <kbd>Backspace</kbd>/<kbd>Delete</kbd> on its tile.

### Authoring

#### Taking notes

Open **Notes grid** to work on the floor plan without furniture icons. Neutral shading marks cells where an object blocks placement. The selected cell highlights its row and column. In **Game**, typing a new letter on an occupied cell replaces its occupant in one move. The Reset, Undo and Redo buttons in the notes toolbar share the game header’s history. Placing a person updates both grids and crosses out every other cell in that row and column on the notes grid. Use the arrow keys or click to select a cell on either grid, then type the character’s letter. The notes toolbar sits just above the grid, with Game / Note on the left and Reset, Undo and Redo on the right. In **Note**, type each candidate’s letter to add or remove it. The cell shows three rows of four icons. If all twelve suspects and V are marked, scroll inside the cell to see the thirteenth icon. Moving or erasing a person recalculates the crosses and reveals any earlier candidates in newly available cells. Reset clears both grids and returns to Game.

Check a witness statement or assertion after verifying it against your placements. Click again to uncheck it. Reset clears all checkmarks.

#### Defining an investigation

Use one outer `dl`. Each section name is a `dt` and its content goes inside the matching `dd`.

| Section | Content |
| --- | --- |
| Zones | A nested definition list of zone names and outlines through cell centres, as in Suguru. For example, `a1a2c2c1` covers the first two columns of three rows. |
| Permitted | A nested definition list of objects that can share a tile with a person. Each definition lists coordinates such as `a2c1c3`. |
| Blocked | The same syntax for objects that prevent placement. Each tile holds at most one object. |
| Clues | A nested definition list with one witness statement for each suspect A through L. V and the victim’s clue are added automatically. |
| Openings (optional) | A nested definition list for Door or Window. List edges such as `b2:E a1:N` on an outside wall or between rooms. |
| Assertions (optional) | A `ul` with one additional written clue per `li`. An empty definition adds no clue. |
| Solution (optional) | A `ul` containing one coordinate per `li`, in the order of the suspects under Clues. The last item always belongs to V. |

In Permitted and Blocked, a catalog name uses its built-in icon. To introduce an object, write its name and emoji together, for example `Cushion:🛋️` or `Vase:🏺`. The section determines whether a person can use the tile.

Rows start at `a` at the top and columns at `1` on the left. Use one row and one column per person, including V. Every tile belongs to one room.

| Occupancy | Object names (English or French) |
| --- | --- |
| A person can share the tile | Chair / chaise, armchair / fauteuil, rug / tapis, bed / lit, car / voiture, oil slick / tache d’huile, mud / tache de boue |
| Blocks placement | Plant / plante, table, shelf / étagères, television / téléviseur, box / carton, cash register / caisse enregistreuse, rock / rocher, rubble / gravats, statue, locker / casier, punching bag / sac de frappe, gas pump / pompe à essence, tree / arbre, crate / caisse, bin / poubelle |

A solution must use available tiles in distinct rows and columns. Exactly one suspect must share V’s zone. Only the entries in Assertions supply additional clues. Include “No room was empty.” there to require an occupant in every zone. Without a solution, players check the written statements themselves. Existing investigations using separate room, object and witness lists are also supported.

### Programming

#### From a programming language

Each program displays the **Basic usage** example for `tp-logiku`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/logiku/logiku.js"></script>
  ```

import
: ```js
  import "/path/to/components/logiku/logiku.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/logiku/logiku.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/logiku/examples/examples.html" }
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
@tp-dependency tp-checkbox-list
@summary Transforms a list into a group of checkboxes.
-->
<!--
@tp-dependency tp-chronometer
@summary Chronometer component with play, pause and stop controls.
-->
<!--
@tp-dependency tp-color
@summary Brand color preset controller scoped to the containing element.
-->
<!--
@tp-dependency tp-divider
@summary Visual separator for menus, dropdowns, toolbars, and layouts.
-->
<!--
@tp-dependency tp-drawer
@summary Drawer overlay component.
-->
<!--
@tp-dependency tp-dropdown
@summary Dropdown menu component.
-->
<!--
@tp-dependency tp-fullscreen
@summary Fullscreen controller button.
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
@tp-dependency tp-theme
@summary Parent-scoped light/dark/auto theme controller with embedded UI.
-->
<!--
@tp-dependency tp-toolbar
@summary Sticky toolbar with start / center / end sections,
-->

- [`<tp-base>`](#/components/base/index.md) : Shared base class for tp-* components.
- [`<tp-button>`](#/components/button/index.md) : Button component that supports native button and link rendering.
- [`<tp-checkbox-list>`](#/components/checkbox-list/index.md) : Transforms a list into a group of checkboxes.
- [`<tp-chronometer>`](#/components/chronometer/index.md) : Chronometer component with play, pause and stop controls.
- [`<tp-color>`](#/components/color/index.md) : Brand color preset controller scoped to the containing element.
- [`<tp-divider>`](#/components/divider/index.md) : Visual separator for menus, dropdowns, toolbars, and layouts.
- [`<tp-drawer>`](#/components/drawer/index.md) : Drawer overlay component.
- [`<tp-dropdown>`](#/components/dropdown/index.md) : Dropdown menu component.
- [`<tp-fullscreen>`](#/components/fullscreen/index.md) : Fullscreen controller button.
- [`<tp-icon>`](#/components/icon/index.md) : SVG icon component with inline, URL, and registry sources.
- [`<tp-icon-button>`](#/components/icon-button/index.md) : Accessible icon button component.
- [`<tp-theme>`](#/components/theme/index.md) : Parent-scoped light/dark/auto theme controller with embedded UI.
- [`<tp-toolbar>`](#/components/toolbar/index.md) : Sticky toolbar with start / center / end sections,

### External

<!--
@summary No external dependency.
-->
No external dependency
<!-- tp-docgen:dependencies:end -->
