### User interactions

#### Mouse interactions

| Control or gesture | Result |
| --- | --- |
| :tp-icon:{name="metronome-viewer" library="components" size="1.5em"} Metronome cheat sheet | Open the syntax reference alongside the editor. |
| :tp-icon:{name="file-upload-as" size="1.25em"} Save as | Save the current editor text as a UTF-8 .song file. |
| :tp-icon:{name="file-download" size="1.25em"} Load | Replace the editor text with a local .song or .txt file and refresh the preview. Unavailable in read-only mode. |
| :tp-icon:{name="code" size="1.25em"} Code | **Code** shows or hides the source editor; edit the source there, then use **Run** to update the result. **Reset** restores the initial source. |
| :tp-icon:{name="keyboard-f1" size="1.25em"} Editor toolbar | Shows or hides the toolbar of every visible code editor. |
| :tp-icon:{name="eye-outline" size="1.25em"} Render | Shows or hides the rendered output. |
| :tp-icon:{name="refresh" size="1.25em"} Reset | Restores the initially loaded content. |
| :tp-icon:{name="play" size="1.25em"} Run | Renders the current source. |
| :tp-icon:{name="fullscreen" size="2em"} :tp-icon:{name="fullscreen-exit" size="2em"} Fullscreen / Exit fullscreen | Expand the entire component to fullscreen or return to its normal size. |
| :tp-icon:{name="language-html" library="tp" size="2em"} Rendered HTML | Display the preview. |
| :tp-icon:{name="code" library="tp" size="2em"} Generated HTML | Inspect the HTML that reproduces the preview. |
| :tp-icon:{name="settings" size="2em"} Settings | Open the settings drawer. Changes apply immediately and closing the drawer keeps them. |
| Show tick | Show or hide the counter next to the phrase number. |
| BPM, Unit, Signature, Groups, Accentuation, Anticipation, Start, Increment, Fade, Gap and Loop | Update playback and the editable prompt sheet together. In read-only mode the source stays unchanged. |
| Example selector | Switch between the available source files. |

#### Keyboard interactions

| Key or gesture | Result |
| --- | --- |
| <kbd>Shift</kbd>+<kbd>Enter</kbd> | Run the current source from the viewer, including while editing code. |
| <kbd>Tab</kbd> / <kbd>Shift</kbd>+<kbd>Tab</kbd> | Move between the available controls. |
| Focused controls | Use each control’s standard keyboard interaction.  |
| <kbd>Ctrl</kbd>+<kbd>?</kbd> | Open User Help for the component under the pointer, or the focused component if none is hovered. Include <kbd>Shift</kbd> if needed to type <kbd>?</kbd>. |
| <kbd>Ctrl</kbd>+<kbd>Alt</kbd>+<kbd>?</kbd> | Choose a component from the hierarchy under the pointer, or around the focused component, then open its help. <kbd>Alt</kbd> is <kbd>Option</kbd> on macOS; include <kbd>Shift</kbd> if needed to type <kbd>?</kbd>. |
| <kbd>Esc</kbd> | Close the settings drawer, close the cheat sheet or exit fullscreen. |
