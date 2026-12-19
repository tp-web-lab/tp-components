### User interactions

#### Mouse interactions

| Control or gesture | Result |
| --- | --- |
| HTML | In the output toolbar, **HTML**, **Generated HTML** (the code icon) and **Tree** switch between the rendered page, the parser's generated HTML in a read-only editor, and its syntax tree. |
| Using the component | This is separate from the source-editor toggle and is not available in lite mode. |
| :tp-icon:{name="code" size="1.25em"} Code | The viewer initially displays the result. **Code** shows or hides the source editor; edit the source there, then use **Run** to update the result. **Reset** restores the initial source. |
| :tp-icon:{name="keyboard-f1" size="1.25em"} Editor toolbar | Shows or hides the toolbar of every visible code editor. |
| :tp-icon:{name="eye-outline" size="1.25em"} Render | Shows or hides the rendered output. |
| :tp-icon:{name="refresh" size="1.25em"} Reset | Restores the initially loaded content. |
| :tp-icon:{name="play" size="1.25em"} Run | Renders the current source. |
| :tp-icon:{name="fullscreen" size="2em"} :tp-icon:{name="fullscreen-exit" size="2em"} Fullscreen / Exit fullscreen | Expand the entire component to fullscreen or return to its normal size. |
| :tp-icon:{name="code" size="2em"} Show code | Show code. |
| :tp-icon:{name="eye-outline" size="2em"} Show output | Show output. |
| :tp-icon:{name="keyboard-f1" size="2em"} Toggle editor toolbar | Toggle editor toolbar. |
| :tp-icon:{name="language-html" library="tp" size="2em"} Rendered HTML | Rendered HTML. |
| :tp-icon:{name="code" library="tp" size="2em"} Generated HTML | Generated HTML. |

#### Keyboard interactions

| Key or gesture | Result |
| --- | --- |
| <kbd>Shift</kbd>+<kbd>Enter</kbd> | Run the current source from the viewer, including while editing code. |
| <kbd>Tab</kbd> / <kbd>Shift</kbd>+<kbd>Tab</kbd> | Move between the available controls. |
| Focused controls | Use each control’s standard keyboard interaction.  |
| <kbd>Ctrl</kbd>+<kbd>?</kbd> | Open User Help for the component under the pointer, or the focused component if none is hovered. Include <kbd>Shift</kbd> if needed to type <kbd>?</kbd>. |
| <kbd>Ctrl</kbd>+<kbd>Alt</kbd>+<kbd>?</kbd> | Choose a component from the hierarchy under the pointer, or around the focused component, then open its help. <kbd>Alt</kbd> is <kbd>Option</kbd> on macOS; include <kbd>Shift</kbd> if needed to type <kbd>?</kbd>. |
| <kbd>Esc</kbd> | Exit fullscreen. |
