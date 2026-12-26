### User interactions

#### Mouse interactions

| Control or gesture | Result |
| --- | --- |
| :tp-icon:{name="settings" size="2em"} Settings | Open the settings drawer. Changes apply immediately and closing the drawer keeps them. |
| Show tick | Show or hide the counter next to the phrase number. |
| BPM | Type a tempo or use the arrows to change the pulse during playback. |
| Unit | Choose a quarter note, dotted quarter or eighth note as the BPM unit. |
| Start | Set the number of count-in ticks. Use 0 to begin immediately. |
| Increment | Set the default spacing between sung phrases in whole ticks (at least 1). |
| Fade | Set the fade-out in milliseconds. Use 0 to disable it. |
| Gap | Set the number of blank ticks before the next preview. |
| Anticipation | Choose 1 or 2 ticks of gray preview. The text changes instantly on the singing beat. |
| Accentuation | Drag to adjust the relative volume of weak beats in grouped measures from 0 to 1 in steps of 0.1. |
| Groups | Enter group sizes such as `3+2` whose sum equals the numerator. Clear the field to remove grouping. |
| Signature | Choose a time signature to start a new measure without stopping. The menu shows only the fraction. Groups in the source still control the accents. |
| :tp-icon:{name="play" size="2em"} Start metronome | Start the pulse from tick 0. After the final measure, playback stops or repeats from the count-in when looping is enabled. |
| :tp-icon:{name="stop" size="2em"} Stop metronome | Stop the pulse, clear the prompt and reset both counters. |
| :tp-icon:{name="loop" size="2em"} Loop | Turn repetition on or off before or during playback. When highlighted, repeat the count-in and prompts after the final measure. |
| :tp-icon:{name="fullscreen" size="2em"} :tp-icon:{name="fullscreen-exit" size="2em"} Fullscreen / Exit fullscreen | Enlarge the prompts or return to the page without interrupting playback. |

#### Keyboard interactions

| Key or gesture | Result |
| --- | --- |
| <kbd>Esc</kbd> | Close the settings drawer or leave fullscreen. |
| <kbd>Tab</kbd> / <kbd>Shift</kbd>+<kbd>Tab</kbd> | Move between the available controls. |
| <kbd>↑</kbd> / <kbd>↓</kbd> | Adjust BPM, accentuation or the selected timing value, or move through the open unit, signature or anticipation menu. |
| <kbd>Enter</kbd> / <kbd>Space</kbd> | Activate the focused button. |
| <kbd>Ctrl</kbd>+<kbd>?</kbd> | Open User Help for the component under the pointer, or the focused component if none is hovered. Include <kbd>Shift</kbd> if needed to type <kbd>?</kbd>. |
| <kbd>Ctrl</kbd>+<kbd>Alt</kbd>+<kbd>?</kbd> | Choose a component from the hierarchy under the pointer, or around the focused component, then open its help. <kbd>Alt</kbd> is <kbd>Option</kbd> on macOS; include <kbd>Shift</kbd> if needed to type <kbd>?</kbd>. |
