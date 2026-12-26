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
  <tp-metronome value="words:&#10;  quel ... tourment: 0&#10;  quel ... ennui"></tp-metronome>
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
        quel ... tourment: 0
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
  component.value = "words:\n  quel ... tourment: 0\n  quel ... ennui";
  document.body.append(component);
  ```
:::

The shared reader uses the first available source in this order: **`src` → `value` → internal script → direct or predefined content**.

### Initial configuration

- To preview lyrics in gray before singing, set `anticipation` to `2` ticks (default) or `1` tick. The attribute overrides the song setting.
- To supply a prompt sheet directly, set `value` to its text.
- To load prompts from a file, set `src` to its URL.
- To set the count-in, set `start` to a nonnegative number of whole ticks. The default is two complete measures. Use `0` to start on the first click.
- To repeat the entire sequence after the final measure, add the boolean `loop` attribute. Looping is off by default.
- To leave blank beats between prompts, set `gap` to a nonnegative integer (default 1). Use `0` for no blank beat.
- To adjust the fade-out duration, set `fade` to a duration in milliseconds (default 500). Use `0` for instant changes.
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

Open **Settings** next to **Play** to adjust the metronome in a side drawer. Changes take effect as you edit. Press <kbd>Esc</kbd> or close the drawer to return to the song. **Show tick** displays a counter starting at 0. With lyrics, the counter resets on each loop. Without lyrics, it resets on each measure.

Call `showSettings()` to open the full drawer, `showSettings("start,increment,fade,gap")` to show only timing fields or `showSettings("")` to close it.

Change **BPM**, **Unit** or **Signature** while the metronome plays. Drag the **Accentuation** slider to adjust weak beats in steps of 0.1 from 0 to 1. Choose **Anticipation** to preview the next phrase one or two ticks early. The singing beat stays the same. A new signature starts a fresh measure on the next unscheduled click.

In **Settings**, click **Fullscreen** to center the current prompt horizontally and vertically on the screen. The controls remain available during playback. Press <kbd>Esc</kbd> or choose **Exit fullscreen** to return to the page.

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

Use **Groups** in **Settings**. For a 5/4 measure, type `3+2` or `2+3` without parentheses. A valid edit changes the accents without restarting the current measure. Invalid input leaves the last valid grouping in effect. Clear the field to remove the groups.

Use parentheses to divide a measure into groups. The first beat of the measure has the loudest, brightest click. Each subsequent group starts with a lower, softer click that still stands out from the remaining beats. Group sizes must be positive integers whose sum equals the numerator.

```html
<tp-metronome signature="5/4 (3+2)" accentuation="0.5"></tp-metronome>
```

In `5/4 (3+2)`, beats **1** and **4** start groups. Beats 2, 3 and 5 play at half their usual gain. Set `accentuation` to `0` to mute these beats or `1` to restore their normal volume. The beat counter and prompts keep advancing even on muted beats. Without groups, `5/4` accents only beat 1 and plays all remaining beats at their usual volume.

#### Singing prompts

Adjust phrase timing in the **Settings** drawer. **Start** sets the count-in and applies from the next cycle if singing has already started. **Increment** sets the default spacing in ticks. Explicit phrase offsets take priority. **Fade** sets the fade-out in milliseconds and **Gap** sets the blank ticks before the next preview.

Write optional settings before `words:`. Attributes override matching settings in the text. Each line is one prompt. All words in a phrase appear and fade together, even when the phrase wraps onto multiple lines. Use `#` for comments. A positive integer after the final colon sets the number of beats **from this prompt to the next**.

```text
song: Rehearsal
tempo: 120 n
signature: 5/4 (3+2)
accentuation: 0.5
start: 10       # two complete measures before singing
anticipation: 2 # preview two ticks earlier
increment: 5    # default spacing
fade: 500       # milliseconds
gap: 1          # blank beats between prompts
loop: false     # set to true to repeat the count-in and prompts
words:
  quel ... tourment: 0
  quel ... ennui: 5
  quel est-ce tourment
  quel est cet ennui
  il est parti...loin d'ici
  il est ... ici
```

The first click is tick 0. In 5/4 the first two measures cover ticks 0–4 and 5–9. At 120 BPM the first phrase appears in gray at tick 8 (4 seconds) and turns black at tick 10 (5 seconds), on the downbeat of the third measure. Tick 12 is blank. The second phrase appears in gray at tick 13 and turns black at tick 15. With `anticipation: 1`, the previews start at ticks 9 and 14. The singing ticks remain 10, 15, 20, 25, 30 and 35.

The gap comes before the next preview. If time is short, the gap and then the preview shrink to keep at least one singing beat. No preview can precede the first click. The preview stays a constant gray and changes color instantly on the singing beat. Only the end of a phrase fades out. This fade shortens to fit and is disabled with reduced motion. The final phrase keeps its full duration and ends at tick 40. With `loop: true`, that click becomes tick 0 of the next cycle. Singing resumes ten ticks later.

To keep the metronome clicking without singing, write `: 5` for five beats or `:` for the default duration (`increment`, or one measure if omitted). The next preview may appear during the last ticks of this rest. Empty lines are ignored.

Use `loop: false` or omit the setting to stop at the end of the last measure. The HTML `loop` attribute enables repetition even if the sheet says `loop: false`. Click **Loop** in **Settings** to toggle repetition during playback. When highlighted, the sequence repeats. Switching it off lets the current sequence finish. Press Stop to end playback at any time. Without prompts, the metronome runs continuously.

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
            | "start",        ":", integer
            | "anticipation", ":", ( "1" | "2" )
            | "increment",    ":", positive
            | "fade",         ":", decimal
            | "gap",          ":", integer
            | "loop",         ":", ( "true" | "false" ) ;

unit        = "q" | "n" | "dq" | "np" | "e" | "c" ;
meter       = count, "/", denominator, [ groups ] ;
denominator = "1" | "2" | "4" | "8" | "16" | "32" | "64" ;
groups      = "(", count, { "+", count }, ")" ;
count       = nonzero, [ digit ] ;

prompt      = phrase, [ ":", integer ] | ":", [ positive ] ;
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
| `start` | Complete ticks before the first phrase offset | Two measures |
| `anticipation` | Ticks of gray preview before singing (1 or 2) | 2 |
| `increment` | Positive number of whole beats between phrase starts | One measure |
| `fade` | Nonnegative duration in milliseconds for the fade-out | 500 |
| `gap` | Whole beats without text before the next preview | 1 |
| `loop` | `true` or `false` | `false` |

A suffix on `tempo` and a separate `tempo-unit` line both set the unit. The last explicit unit wins. A bare `tempo` changes only the speed.

**Reading prompt lines**

| Line after `words:` | What appears | Timing |
| --- | --- | --- |
| `First verse: 0` | First verse | On `start` |
| `Second verse` | Second verse | `increment` beats after the first verse |
| `Verse: repeat: 8` | Verse: repeat | 8 beats after the previous phrase starts |
| `: 5` | Nothing | 5 |
| `:` | Nothing | `increment` |
| Empty line or comment | No new prompt | No beats added |

A number after the last colon sets the singing time of the phrase on that line. The first offset is relative to `start` and defaults to zero. Later offsets are positive whole numbers relative to the start of the preceding phrase. For example, with `start: 10`, offsets of 0, 5 and 3 give singing ticks 10, 15 and 18. After a rest, the next phrase starts when the rest ends unless an explicit offset adds more beats. A lone colon reserves a blank interval while the clicks continue. In the [sample file](examples/prompts.song), `song: herediya` sets the title and the two consecutive blank prompts reserve ten beats.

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
@tp-dependency tp-drawer
@summary Drawer overlay component.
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
<!--
@tp-dependency tp-textfield
@summary Single-line and automatically growing multiline text field.
-->

- [`<tp-base>`](#/components/base/index.md) : Shared base class for tp-* components.
- [`<tp-drawer>`](#/components/drawer/index.md) : Drawer overlay component.
- [`<tp-fullscreen>`](#/components/fullscreen/index.md) : Fullscreen controller button.
- [`<tp-icon>`](#/components/icon/index.md) : SVG icon component with inline, URL, and registry sources.
- [`<tp-icon-button>`](#/components/icon-button/index.md) : Accessible icon button component.
- [`<tp-numberfield>`](#/components/numberfield/index.md) : Numeric field with an optional native range slider.
- [`<tp-radio-list>`](#/components/radio-list/index.md) : Transforms a list into a group of radio buttons.
- [`<tp-textfield>`](#/components/textfield/index.md) : Single-line and automatically growing multiline text field.

### External

<!--
@credit tp-utilities https://www.npmjs.com/package/@tp/tp-utilities
@summary Shared parsers, games and rendering utilities.
-->

- [tp-utilities](https://www.npmjs.com/package/@tp/tp-utilities) : Shared parsers, games and rendering utilities.
<!-- tp-docgen:dependencies:end -->
