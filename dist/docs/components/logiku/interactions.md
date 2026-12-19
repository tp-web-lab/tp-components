### User interactions

The header shows the game icon and name on the left. Rounded controls appear on the right, in this order: Reset, Undo, Redo, Help, chronometer, Color, Theme and Fullscreen.

#### Mouse interactions

| Control or gesture | Result |
| --- | --- |
| :tp-icon:{name="refresh"} Reset (header or notes grid) | Clears placements and notes and resets the timer. |
| :tp-icon:{name="undo"} Undo (header or notes grid) | Takes back the last move. |
| :tp-icon:{name="redo"} Redo (header or notes grid) | Replays the next undone move. Disabled when there is no recorded continuation. |
| :tp-icon:{name="help"} Help | Opens the assistance menu. Placement hints require an authored solution. |
| Help → Show all incorrect placements | Marks misplaced people on both grids. |
| Help → Clear incorrect placements | Removes misplaced people in one undoable move. |
| Help → Reveal the selected tile | Select a tile in either grid first. Reveals its occupant or tells you it should be empty. Removes conflicting placements. |
| Help → Show the solution | Places everyone, clears candidate notes and identifies the murderer. Undo restores the previous state. |
| Help → Rules of the game | Opens a drawer with the rules of this game. |
| Chronometer | Displays elapsed play time; starts with play and pauses on completion. Reset clears it. |
| :tp-icon:{name="palette-swatch"} Color | Changes the brand color of this game only. |
| :tp-icon:{name="sun"} :tp-icon:{name="moon"} Theme | Changes the light, dark or automatic theme of this game only. |
| :tp-icon:{name="fullscreen"} :tp-icon:{name="fullscreen-exit"} Fullscreen | Enters or leaves fullscreen for this game. |
| Clues and assertions | Check or uncheck each statement as you verify it. Reset clears the checklist. |
| Notes grid | Open or close the blank floor plan. Click to focus a cell and highlight its row and column. Type a letter to enter it. |
| <!-- button --> Game / Note | Switch the notes grid between placing people and toggling candidate letters. Confirmed placements cross out the other cells in the same row and column. |
| Click an available official board tile | Outline the selected tile for keyboard entry. The outline follows arrow-key navigation. |

#### Keyboard interactions

| Key or gesture | Result |
| --- | --- |
| <kbd>Tab</kbd> / <kbd>Shift</kbd>+<kbd>Tab</kbd> | Move between the available controls. |
| <kbd>A</kbd> through <kbd>L</kbd>, <kbd>V</kbd> | Place the named person in Game or toggle a candidate in Note. A new Game letter replaces the occupant on both grids. |
| <kbd>Backspace</kbd> / <kbd>Delete</kbd> | Erase the person in Game or clear the candidates in Note. |
| <kbd>↑</kbd> / <kbd>↓</kbd> / <kbd>←</kbd> / <kbd>→</kbd> | Move within either grid. Skip cells blocked by furniture and wrap to the opposite end of the same row or column. |
| Focused controls | Use each control’s standard keyboard interaction.  |
| <kbd>Ctrl</kbd>+<kbd>?</kbd> | Open User Help for the component under the pointer, or the focused component if none is hovered. Include <kbd>Shift</kbd> if needed to type <kbd>?</kbd>. |
| <kbd>Ctrl</kbd>+<kbd>Alt</kbd>+<kbd>?</kbd> | Choose a component from the hierarchy under the pointer, or around the focused component, then open its help. <kbd>Alt</kbd> is <kbd>Option</kbd> on macOS; include <kbd>Shift</kbd> if needed to type <kbd>?</kbd>. |
