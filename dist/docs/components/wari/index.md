<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="wari" library="components" size="1.25em"></tp-icon> Wari

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-wari>` element displays Oware Abapa positions and plays out games and endgames.

<!-- tp-docgen:introduction:start -->
<tp-wari interactive=""></tp-wari>
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-wari" src="/docs/components/wari/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::::: tp-tabs
no content
: ```html
  <tp-wari></tp-wari>
  ```

value attribute
: This component does not use a `value` attribute for initial content.

internal HTML
: This component does not use child HTML for its initial content.

internal script
: This component does not read its initial content from an internal script.

external file
: This component does not load its initial content from an external file.

Javascript API
: ```js
  import "/components/wari/wari.js";

  const component = document.createElement("tp-wari");
  component.setAttribute("position", "S:4,4,4,4,4,4,4,4,4,4,4,4:0,0");
  document.body.append(component);
  ```
:::::

### Initial configuration

- To enable human moves by clicking, tapping or keyboard, add the boolean `interactive` attribute.
- To orient the board, set `orientation` to the side to display at the bottom.
- To restore a Wari game, set `position` to the turn, twelve pit counts and both scores in position notation.
- To use a specific API manifest for component help, set `data-tp-help-src` to the manifest URL.
- To resolve relative help links against a source document, set `data-tp-markdown-source` to the document URL.
- To control the text direction, set `dir` to `ltr`, `rtl` or `auto`.
- To identify the language of the component content, set `lang` to a language tag such as `fr`.

### Keyboard shortcuts

<kbd>Mod</kbd> means <kbd>Ctrl</kbd> on Windows and Linux, or <kbd>Cmd</kbd> on macOS.

- To move focus to the adjacent pit without wrapping, press <kbd>ArrowLeft</kbd>/<kbd>ArrowUp</kbd>/<kbd>ArrowRight</kbd>/<kbd>ArrowDown</kbd>.
- To sow the focused legal pit, press <kbd>Enter</kbd>/<kbd>Space</kbd> when human input is enabled.

### Authoring

#### Awalé and the selected rules

Wari, also known as awalé or oware, has many regional variants. This component uses **Abapa**, with twelve pits and forty-eight seeds. Each player owns six pits, initially containing four seeds each. South starts. See the [Abapa rules](https://oware.org/abapa.asp) for the traditional game.

A turn sows all seeds from one of the active player's nonempty pits counterclockwise, one seed per pit. The source pit is skipped on every subsequent lap. A turn always passes to the opponent after the sowing.

If the last seed lands in an opposing pit containing two or three seeds, that pit is captured. Capture continues backwards through adjacent opposing pits with two or three seeds. If this would take every seed on the opponent's side, the entire capture is cancelled; the sowing remains valid. This is the **void grand slam** rule.

When the opposing row is empty, only moves that feed it are legal. If no such move exists, the game ends and each player collects the seeds remaining on their own side. A player wins upon reaching twenty-five captured seeds; 24–24 is a draw. To make automated play finite, this component also ends on the third occurrence of the same pits, scores and active side, collecting each side's remaining seeds and comparing scores. This automatic repetition convention replaces a manual agreement to end a cycle.

#### Positions

`position` uses the component's compact notation: `S:4,4,4,4,4,4,4,4,4,4,4,4:0,0`. This is **not chess FEN**. The three fields are:

- `S` or `N`: South or North to move.
- Twelve pit counts in sowing order, pits 1–12.
- South's captured-seed score, then North's score.

South owns pits 1–6, displayed left to right along the bottom in the default orientation. North owns pits 7–12, displayed right to left along the top. Sowing follows increasing numbers, wraps from 12 to 1, and skips the source pit. Flipping changes the view, never these identities.

All counts must be nonnegative integers, and pits plus scores must total forty-eight. All zeros represent a cleared, non-playable board. A terminal loaded position is resolved immediately, including final collection when feeding is impossible. Invalid input emits `tp-wari-error` and preserves the current game. Position validation does not prove historical reachability.

The `position` attribute reflects moves and navigation. Loading a new position resets history, repetition counts and move numbering to one. `setPosition({ pits: [4,4,4,4,4,4,4,4,4,4,4,4], scores: [0,0], turn: "south" })` accepts the same information as a JavaScript object. The read-only `scores` property returns an independent South/North pair; `turn` returns the active side.

#### Human input and orientation

`interactive` is a boolean attribute, absent by default. It enables clicking, tapping and keyboard moves. Omit it to lock human input; a value of `"false"` still enables it. API moves remain available when human input is locked. Moves sow a pit's entire contents; there is no piece dragging.

`orientation="south"` (default) puts South at the bottom; `orientation="north"` puts North at the bottom. It does not change the side to move or an existing game's chosen human side.

Legal pits are outlined when human input is available. Every pit displays its exact count; up to twelve decorative seed shapes are shown to keep crowded pits readable. The last source and destination have dashed and solid outlines respectively. The score labels show captured seeds, including any final collection.

#### Playback and history

`user/random` enables human moves for the chosen side; `random/random` plays both sides and locks human input. Random play illustrates legal continuations without seeking the best move. The default interval is two seconds per complete turn. Sowing is applied as one turn, rather than as a draggable or seed-by-seed operation.

The sidebar displays the last move and a numbered history, for example `1. South: 3 → 7` and `1… North: 7 → 12`. Captures add their seed count to the move description. The last move also reports the number of seeds sown, cancelled grand slams and any final collection. Scores retain captured seeds across turns and follow undo/replay.

The five playback buttons sit under the board beside the status. Playing a different move after going back replaces the remaining continuation. Automatic play stops on a game result, a new position, Stop/Pause or disconnection. Reconnecting preserves the board without restarting playback.

### Programming

#### Events

`tp-wari-change` supplies `{ position, pits, scores, turn }` after loading, playing or navigating. `tp-wari-move` supplies `{ number, side, from, to, seeds, path, captures, grandSlam, collected, before, after }` after a complete turn. Each capture contains `{ pit, seeds }`; `path` lists successive receiving pits, including repeated visits, and `collected` gives South/North final-collection amounts. `before` and `after` are serialized positions.

`tp-wari-end` supplies `{ position, result }` when a move ends the game. `tp-wari-error` supplies `{ message }` for invalid positions or play parameters. Events bubble. Invalid moves return false without changing the board.

#### JavaScript API

Import the component before calling its methods. Pit arguments are numbers from 1 to 12, independently of orientation.

| Method | Result |
| --- | --- |
| `start()` | Loads four seeds in every pit with South to move. |
| `setPosition(stringOrObject)` | Loads an exercise, stops playback and clears history; returns a boolean. |
| `move(pit)` | Sows a legal pit and applies captures and final collection; returns a boolean. |
| `legalMove(pit)` | Tests a pit without playing it. |
| `legalMoves()` | Returns the legal pit numbers, including feeding restrictions. |
| `highlightLegalMove(show = true)` | Highlights and returns legal pits; pass false to clear API highlights. |
| `flip()` | Reverses the viewing orientation. |
| `clear()` | Empties the board and both scores and stops play. |
| `reset()` | Restores the loaded exercise and clears its recorded continuation. |
| `play(mode = "user/random", userSide = "south", delay = 2000)` | Starts human versus random or `random/random` play; delay is 100–60000 milliseconds. Returns a boolean. |
| `stop()` / `pause()` | Stops automatic play while preserving history and position. |
| `rewind()` | Returns to the loaded beginning while retaining recorded moves for replay. |
| `previousMove()` | Takes back a complete turn, including captures, scores and repetition state. Returns a boolean. |
| `nextMove()` | Replays one recorded turn, or chooses a random legal move when no recording remains. Returns a boolean. |
| `playToEnd()` | Replays recorded turns and continues randomly until the game ends or playback is paused. |

~~~js
import "/components/wari/wari.js";

const wari = document.createElement("tp-wari");
wari.interactive = true;
document.body.append(wari);
wari.move(3);
wari.previousMove();
wari.play("user/random", "south");
~~~

#### From a programming language

Each program displays the **Basic usage** example for `tp-wari`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/wari/wari.js"></script>
  ```

import
: ```js
  import "/path/to/components/wari/wari.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/wari/wari.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/wari/examples/examples.html" }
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

#### See also

- [`<tp-checkers>`](#/components/checkers/index.md) : Explore international draughts positions with the same playback controls.
- [`<tp-chess>`](#/components/chess/index.md) : Explore chess positions with the same playback controls.

### External

<!--
@summary No external dependency.
-->
No external dependency
<!-- tp-docgen:dependencies:end -->
