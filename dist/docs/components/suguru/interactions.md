### User interactions

The header shows the game icon and name on the left. Rounded controls appear on the right, in this order: Reset, Undo, Redo, Help, chronometer, Color, Theme and Fullscreen.

#### Mouse interactions

| Control or gesture | Result |
| --- | --- |
| :tp-icon:{name="refresh"} Reset | Restores the loaded position or puzzle and resets the timer. |
| :tp-icon:{name="undo"} Undo | Takes back the last move. |
| :tp-icon:{name="redo"} Redo | Replays the next undone move. Disabled when there is no recorded continuation. |
| :tp-icon:{name="help"} Help | Opens assistance actions and the rules of Suguru. |
| <!-- button --> Game / Note | Switches between entering an answer and toggling candidate digits in an empty cell. |
| Help → Show all incorrect boxes | Highlights incorrect answers. |
| Help → Clear the incorrect boxes | Clears incorrect answers in one undoable move. |
| Help → Show the box | Reveals the selected editable cell. |
| Help → Show the solution | Fills the board in one undoable move. |
| Help → Rules of the game | Opens a drawer with the rules of this game. |
| Chronometer | Displays elapsed play time; starts with play and pauses on completion. Reset clears it. |
| :tp-icon:{name="palette-swatch"} Color | Changes the brand color of this game only. |
| :tp-icon:{name="sun"} :tp-icon:{name="moon"} Theme | Changes the light, dark or automatic theme of this game only. |
| :tp-icon:{name="fullscreen"} :tp-icon:{name="fullscreen-exit"} Fullscreen | Enters or leaves fullscreen for this game. |
| Click an editable cell | Selects the cell and highlights all cells touching it, including diagonals. Fixed clues cannot be changed. |

#### Keyboard interactions

| Key or gesture | Result |
| --- | --- |
| <kbd>Tab</kbd> / <kbd>Shift</kbd>+<kbd>Tab</kbd> | Move between the available controls. |
| <kbd>1</kbd> to <kbd>5</kbd> | Enter a digit in the focused editable cell. |
| <kbd>Backspace</kbd> / <kbd>Delete</kbd> | Clear the answer in Game mode or the candidates in Note mode. |
| <kbd>←</kbd> / <kbd>→</kbd> / <kbd>↑</kbd> / <kbd>↓</kbd> | Move to the next editable cell in that direction, wrapping at the edge. |
| Focused controls | Use each control’s standard keyboard interaction.  |
| <kbd>Ctrl</kbd>+<kbd>?</kbd> | Open User Help for the component under the pointer, or the focused component if none is hovered. Include <kbd>Shift</kbd> if needed to type <kbd>?</kbd>. |
| <kbd>Ctrl</kbd>+<kbd>Alt</kbd>+<kbd>?</kbd> | Choose a component from the hierarchy under the pointer, or around the focused component, then open its help. <kbd>Alt</kbd> is <kbd>Option</kbd> on macOS; include <kbd>Shift</kbd> if needed to type <kbd>?</kbd>. |
