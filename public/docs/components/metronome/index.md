<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="metronome" library="components" size="1.25em"></tp-icon> Metronome

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-metronome>` element marks a steady pulse and accents the first beat of each measure.

<!-- tp-docgen:introduction:start -->
<tp-metronome tempo="120" signature="4/4"></tp-metronome>
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-metronome" src="/docs/components/metronome/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::: tp-tabs
no content
: ```html
  <tp-metronome tempo="120" signature="4/4"></tp-metronome>
  ```

value attribute
: Use line breaks or `&#10;` between prompts.

  ```html
  <tp-metronome value="words:&#10;  quel ... tourment: 5&#10;  quel ... ennui"></tp-metronome>
  ```

internal script
: ```html
  <tp-metronome>
    <script type="tp/metronome">
      tempo: 120
      signature: 5/4
      start: 10
      increment: 5
      fade: 500
      gap: 1
      loop: false
      words:
        quel ... tourment: 5
        quel ... ennui: 5
        quel est-ce tourment
        quel est cet ennui
        il est parti...loin d'ici
        il est ... ici
    </script>
  </tp-metronome>
  ```

external file
: Load a [plain text prompt sheet](examples/prompts.song).

  ```html
  <tp-metronome loop fade="750" gap="2" src="/docs/components/metronome/examples/prompts.song"></tp-metronome>
  ```

Javascript API
: ```js
  import "/components/metronome/metronome.js";

  const component = document.createElement("tp-metronome");
  component.signature = "5/4";
  component.start = 10;
  component.increment = 5;
  component.fade = 500;
  component.gap = 1;
  component.loop = true;
  component.value = "words:\n  quel ... tourment: 5\n  quel ... ennui";
  document.body.append(component);
  ```
:::

The shared reader uses the first available source in this order: **`src` → `value` → internal script → direct or predefined content**.

### Initial configuration

- To supply a prompt sheet directly, set `value` to its text.
- To load prompts from a file, set `src` to its URL.
- To choose the first prompt beat, set `start` to a positive integer counting from 1. The default is the last beat of measure two.
- To repeat the entire sequence after the final measure, add the boolean `loop` attribute. Looping is off by default.
- To leave blank beats between prompts, set `gap` to a nonnegative integer (default 1). Use `0` for no blank beat.
- To adjust the duration of each fade, set `fade` to a duration in milliseconds (default 500). Use `0` for instant changes.
- To space prompts evenly, set `increment` to the number of beats between them. The default is one measure.
- To display a title next to the metronome icon, set `song` to the title. This overrides the `song:` line in the prompt sheet.
- To set the number of tempo units per minute, set `tempo` to a number from 1 to 600 (default 120).
- To choose the BPM unit, set `tempo-unit` to `1/4` for a quarter note (default), `3/8` for a dotted quarter or `1/8` for an eighth note.
- To set the measure, set `signature` to a time signature (default `4/4`). The numerator sets the number of clicks (1–99). The denominator sets the note value (1, 2, 4, 8, 16, 32 or 64). In `6/8`, six eighth-note clicks form a measure, with a higher, louder first click.
- To adjust the volume between group starts, set `accentuation` to a value from `0` to `1` (default `0.5`). It has no effect on ungrouped measures.
- To use a specific API manifest for component help, set `data-tp-help-src` to the manifest URL.
- To resolve relative help links against a source document, set `data-tp-markdown-source` to the document URL.
- To control the text direction, set `dir` to `ltr`, `rtl` or `auto`.
- To identify the language of the component content, set `lang` to a language tag such as `fr`.

### Keyboard shortcuts

This component has no dedicated keyboard shortcuts.

### Authoring

Open **Settings** next to **Play** and check the tools you want to see. **Tick** shows the current beat. **All settings** shows or hides all seven tools. The tools stay in the toolbar when you close the menu. You can also call `showSettings("tempo,tick,loop")` or `showSettings("")` to hide them all.

Change **BPM**, **Unit** or **Signature** while the metronome plays. Drag the **Accentuation** slider to adjust weak beats in steps of 0.1 from 0 to 1. A new signature starts a fresh measure on the next unscheduled click.

Check **Fullscreen** in **Settings**, then click the fullscreen button to center the current prompt horizontally and vertically on the screen. The controls remain available during playback. Press <kbd>Esc</kbd> or choose **Exit fullscreen** to return to the page.

#### Tempo unit

The **Unit** menu sets the note value counted by BPM. The time signature still determines how many clicks make up a measure. In `6/8`, each click represents an eighth note.

```html
<tp-metronome tempo="60" tempo-unit="3/8" signature="6/8 (3+3)"></tp-metronome>
```

In a prompt sheet, add an English or French abbreviation after the tempo. The default unit is a quarter note unless another unit has been specified. The separate `tempo-unit` setting remains available.

| Unit | English | French | Equivalent setting |
| --- | --- | --- | --- |
| Quarter | `tempo: 120 q` | `tempo: 120 n` | `tempo-unit: 1/4` |
| Dotted quarter | `tempo: 120 dq` | `tempo: 120 np` | `tempo-unit: 3/8` |
| Eighth | `tempo: 120 e` | `tempo: 120 c` | `tempo-unit: 1/8` |

At 60 dotted quarters per minute, each group of three eighth notes lasts one second. The measure lasts two seconds. At 60 quarter notes per minute the same measure lasts three seconds. Prompt positions, increments and gaps still count individual clicks, including muted ones. In JavaScript, set `metronome.tempoUnit = "3/8"` to change the unit during playback.

#### Grouping beats

Use parentheses to divide a measure into groups. The first beat of the measure has the loudest, brightest click. Each subsequent group starts with a lower, softer click that still stands out from the remaining beats. Group sizes must be positive integers whose sum equals the numerator.

```html
<tp-metronome signature="5/4 (3+2)" accentuation="0.5"></tp-metronome>
```

In `5/4 (3+2)`, beats **1** and **4** start groups. Beats 2, 3 and 5 play at half their usual gain. Set `accentuation` to `0` to mute these beats or `1` to restore their normal volume. The beat counter and prompts keep advancing even on muted beats. Without groups, `5/4` accents only beat 1 and plays all remaining beats at their usual volume.

#### Singing prompts

Write optional settings before `words:`. Attributes override matching settings in the text. Each line is one prompt. All words in a phrase appear and fade together, even when the phrase wraps onto multiple lines. Use `#` for comments. A positive integer after the final colon sets the number of beats **from this prompt to the next**.

```text
song: Rehearsal
tempo: 120 n
signature: 5/4 (3+2)
accentuation: 0.5
start: 10       # last beat of measure two
increment: 5    # default spacing
fade: 500       # milliseconds
gap: 1          # blank beats between prompts
loop: false     # set to true to repeat the count-in and prompts
words:
  quel ... tourment: 5
  quel ... ennui: 5
  quel est-ce tourment
  quel est cet ennui
  il est parti...loin d'ici
  il est ... ici
```

Press Play and count the very first click as beat 1. The prompts appear on beats 10, 15, 20, 25, 30 and 35. The first phrase finishes fading out on beat 14. The display stays blank for one beat before the next phrase fades in on beat 15. Both fades shorten if needed. A longer gap shortens the current prompt without moving the next cue. Each prompt keeps at least one beat, and the final prompt keeps its full duration. The counter advances even when the phrase repeats. With reduced motion enabled, the words change instantly. The last phrase finishes fading out on beat 40. With `loop: true`, beat 41 is the first beat of the next cycle. The first phrase returns on beat 50.

To keep the metronome clicking without showing words, write `: 5` for five beats or `:` for the default duration (`increment`, or one measure if omitted). Empty lines are ignored.

Use `loop: false` or omit the setting to stop at the end of the last measure. The HTML `loop` attribute enables repetition even if the sheet says `loop: false`. Check **Loop** in **Settings** to display the button. Click the button to toggle repetition during playback. When highlighted, the sequence repeats. Switching it off lets the current sequence finish. Press Stop to end playback at any time. Without prompts, the metronome runs continuously.

Set `--tp-metronome-prompt-size` to adjust the large text for your reading distance.

#### Prompt sheet grammar (EBNF)

The same grammar applies to a UTF-8 `.song` text file, the `value` attribute, an internal script and the editor in `tp-metronome-viewer`. Each setting or prompt occupies one line. The first `words:` line ends the settings section. After it, even a line like `tempo: 90` displays the word “tempo” for 90 beats.

The parser removes everything from the first `#` to the end of each line, trims surrounding whitespace and skips empty lines. Indentation is optional. In the grammar, `EOL` ends a nonempty line. The last line can end at the end of the file.

The grammar shows the recommended decimal notation for numbers. In EBNF, `|` separates alternatives, `[ ]` marks optional parts and `{ }` means zero or more repetitions. A comma joins consecutive parts. Quoted characters appear literally in the source.

```ebnf
sheet       = { setting, EOL }, [ "words", ":", EOL, { prompt, EOL } ] ;

setting     = "song",         ":", [ text ]
            | "tempo",        ":", decimal, [ unit ]
            | "tempo-unit",   ":", ( "1/4" | "3/8" | "1/8" )
            | "signature",    ":", meter
            | "accentuation", ":", decimal
            | "start",        ":", positive
            | "increment",    ":", positive
            | "fade",         ":", decimal
            | "gap",          ":", integer
            | "loop",         ":", ( "true" | "false" ) ;

unit        = "q" | "n" | "dq" | "np" | "e" | "c" ;
meter       = count, "/", denominator, [ groups ] ;
denominator = "1" | "2" | "4" | "8" | "16" | "32" | "64" ;
groups      = "(", count, { "+", count }, ")" ;
count       = nonzero, [ digit ] ;

prompt      = phrase, [ ":", positive ] | ":", [ positive ] ;
phrase      = ? nonempty text after removing any final beat count, except a lone colon ? ;
text        = ? one or more characters other than # or a line break ? ;
positive    = { "0" }, nonzero, { digit } ;
decimal     = integer, [ ".", { digit } ] ;
integer     = digit, { digit } ;
digit       = "0" | nonzero ;
nonzero     = "1" | "2" | "3" | "4" | "5" | "6" | "7" | "8" | "9" ;
EOL         = ? line break or end of file ? ;
```

**Reading the settings**

Settings are optional and can appear in any order. If a setting occurs more than once, the last value wins. Use lowercase names. Tempo abbreviations and Boolean values are case-insensitive. Spaces are allowed around `:`, around `+`, inside the parentheses, before a group list and before a tempo abbreviation. Keep fractions together, as in `5/4`.

| Setting | Accepted value | Default |
| --- | --- | --- |
| `song` | Plain text, which may include colons | No title |
| `tempo` | 1–600 units per minute, optionally followed by a unit | 120 |
| `tempo-unit` | Quarter (`1/4`), dotted quarter (`3/8`) or eighth (`1/8`) | `1/4` |
| `signature` | Numerator 1–99. Group sizes must add up to the numerator. | `4/4` |
| `accentuation` | Weak beat volume from 0 to 1 in grouped measures | 0.5 |
| `start` | Beat number of the first prompt, counting from 1 | Last beat of the second measure |
| `increment` | Positive number of whole beats between prompts | One measure |
| `fade` | Nonnegative duration in milliseconds for each fade | 500 |
| `gap` | Whole beats without text before the next prompt | 1 |
| `loop` | `true` or `false` | `false` |

A suffix on `tempo` and a separate `tempo-unit` line both set the unit. The last explicit unit wins. A bare `tempo` changes only the speed.

**Reading prompt lines**

| Line after `words:` | What appears | Beats until the next prompt |
| --- | --- | --- |
| `First verse` | First verse | `increment` |
| `Verse: repeat: 8` | Verse: repeat | 8 |
| `: 5` | Nothing | 5 |
| `:` | Nothing | `increment` |
| Empty line or comment | No new prompt | No beats added |

Only a final colon followed by a number sets a duration. The number must be a positive whole number. A lone colon reserves a blank interval while the clicks continue. In the [sample file](examples/prompts.song), `song: hello world` sets the title and the two consecutive blank prompts reserve ten beats.

### Programming

#### From a programming language

Each program displays the **Basic usage** example for `tp-metronome`. Select **Code** to see or edit the program.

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
  <script type="module" src="/path/to/components/metronome/metronome.js"></script>
  ```

import
: ```js
  import "/path/to/components/metronome/metronome.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/metronome/metronome.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/metronome/examples/examples.html" }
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
@tp-dependency tp-checkbox-list
@summary Transforms a list into a group of checkboxes.
-->
<!--
@tp-dependency tp-divider
@summary Visual separator for menus, dropdowns, toolbars, and layouts.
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
@tp-dependency tp-numberfield
@summary Numeric field with an optional native range slider.
-->
<!--
@tp-dependency tp-radio-list
@summary Transforms a list into a group of radio buttons.
-->

- [`<tp-base>`](#/components/base/index.md) : Shared base class for tp-* components.
- [`<tp-checkbox-list>`](#/components/checkbox-list/index.md) : Transforms a list into a group of checkboxes.
- [`<tp-divider>`](#/components/divider/index.md) : Visual separator for menus, dropdowns, toolbars, and layouts.
- [`<tp-dropdown>`](#/components/dropdown/index.md) : Dropdown menu component.
- [`<tp-fullscreen>`](#/components/fullscreen/index.md) : Fullscreen controller button.
- [`<tp-icon>`](#/components/icon/index.md) : SVG icon component with inline, URL, and registry sources.
- [`<tp-icon-button>`](#/components/icon-button/index.md) : Accessible icon button component.
- [`<tp-numberfield>`](#/components/numberfield/index.md) : Numeric field with an optional native range slider.
- [`<tp-radio-list>`](#/components/radio-list/index.md) : Transforms a list into a group of radio buttons.

### External

<!--
@credit tp-utilities https://www.npmjs.com/package/@tp/tp-utilities
@summary Shared parsers, games and rendering utilities.
-->

- [tp-utilities](https://www.npmjs.com/package/@tp/tp-utilities) : Shared parsers, games and rendering utilities.
<!-- tp-docgen:dependencies:end -->
