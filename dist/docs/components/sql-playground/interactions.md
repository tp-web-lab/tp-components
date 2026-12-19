### User interactions

#### Mouse interactions

| Control or gesture | Result |
| --- | --- |
| Select | Select a project file to edit it, then run the project to update the result. |
| Open Engine output | Reveals or hides the detailed SQL test log below the table. |
| Using the component | Use the project and file menus to manage your work. |
| Project | Creates, clears, imports, or exports a complete project. |
| Project > Import from disk / Export to disk | Opens or saves a JSON project containing all files and project settings. Import replaces the current project. |
| File > Open source file… | Opens a local source file, including in an empty playground, and creates its surrounding project automatically. This replaces the current project; choose Run to execute or render it. |
| File > Save | Saves the active editor file, not the whole project. The first save asks for a destination; later saves reuse it where direct file access is supported, or download the file again otherwise. |
| File > Save as… | Chooses a new destination or download filename for the active file. This does not rename files or change imports inside the project. Cancelling leaves the previous destination unchanged. |
| Project > Save in memory / Load from memory / Clear memory | Saves one project for this language in this browser, restores it without running it, or removes the saved copy without changing the current project. |
| DB > Reset DB | Removes the active database saved in this browser and reruns the current project to rebuild it. |
| Examples | Loads one of the bundled example projects. |
| :tp-icon:{name="keyboard-f1" size="1.25em"} Editor toolbar | Shows or hides the active code editor toolbar. |
| :tp-icon:{name="refresh" size="1.25em"} Reset | Restores the initially loaded project. |
| :tp-icon:{name="test-tube-off" size="2em"} :tp-icon:{name="test-tube" size="1.25em"} Test | Compares query results with the JSON test expectations and displays the common suite, test, status and details table. |
| :tp-icon:{name="play" size="1.25em"} Run | Executes or renders the current project. |
| :tp-icon:{name="fullscreen" size="2em"} :tp-icon:{name="fullscreen-exit" size="2em"} Fullscreen / Exit fullscreen | Expand the entire component to fullscreen or return to its normal size. |

#### Keyboard interactions

| Key or gesture | Result |
| --- | --- |
| <kbd>Shift</kbd>+<kbd>Enter</kbd> | Run the current project. |
| <kbd>Tab</kbd> / <kbd>Shift</kbd>+<kbd>Tab</kbd> | Move between the available controls. |
| <kbd>←</kbd>/<kbd>↑</kbd>/<kbd>→</kbd>/<kbd>↓</kbd> / <kbd>Enter</kbd> / <kbd>Space</kbd> / <kbd>Escape</kbd> | Navigate toolbar menus, activate an action, or close a submenu. |
| Focused controls | Use each control’s standard keyboard interaction.  |
| <kbd>Ctrl</kbd>+<kbd>?</kbd> | Open User Help for the component under the pointer, or the focused component if none is hovered. Include <kbd>Shift</kbd> if needed to type <kbd>?</kbd>. |
| <kbd>Ctrl</kbd>+<kbd>Alt</kbd>+<kbd>?</kbd> | Choose a component from the hierarchy under the pointer, or around the focused component, then open its help. <kbd>Alt</kbd> is <kbd>Option</kbd> on macOS; include <kbd>Shift</kbd> if needed to type <kbd>?</kbd>. |
| <kbd>Esc</kbd> | Exit fullscreen. |
