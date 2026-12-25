### User interactions

The toolbar is optional. The interactions below are available only when the corresponding controls are displayed. Personal annotations are saved per document in this browser's localStorage, without account synchronization. Clearing site data removes them. The [Post-it editor](../post-it-editor/index.md) offers an Annotation language dropdown: adoc, html, md, rst or txt (default). Source and language are saved together; rendered markup is sanitized and scripts are not executed. If a target changes or disappears, use Reattach from the annotations list; no guessed replacement is silently selected. Storage errors are displayed in the editor. Elements inside embedded iframes are outside this page's annotation scope.

#### Mouse interactions

| Control or gesture | Result |
| --- | --- |
| :tp-icon:{name="tools" library="components" size="2em"} Tools | Show or hide document tools. Disabled choices stay unavailable when selecting All tools. |
| :tp-icon:{name="cog-transfert" size="2em"} Controllers | Choose which interface controls to show on the right. |
| Local navigation link (right of the toolbar) | Open the linked document or website. The local navigation stays available when changing pages in a multipage document. |
| :tp-icon:{name="github" size="2em"} :tp-icon:{name="gitlab" size="2em"} :tp-icon:{name="bitbucket" size="2em"} :tp-icon:{name="git" size="2em"} Source repository | Open the linked Git repository in a new tab. |
| :tp-icon:{name="folder-zip" size="2em"} Save as ZIP | Choose a filename and save the document sources and local resources in one archive. |
| :tp-icon:{name="code-viewer" library="components" size="2em"} Code | Open the markup converter on the original language tab. Closing the drawer keeps the draft. |
| <!-- button --> Play (source drawer) | Render the draft in the current page. |
| <!-- button --> Reset (source drawer) | Restore the original code and page. |
| <!-- button --> Files → Export as (markup converter) | Save a local copy in the chosen format. |
| :tp-icon:{name="calculator" library="components" size="2em"} Calculator | Open or close the scientific calculator. |
| Clock | Read the time; hover to display the date. |
| :tp-icon:{name="lang" library="components" size="2em"} Language | Select an available translation of this document. |
| :tp-icon:{name="palette-swatch" size="2em"} Color | Choose the document brand color. |
| :tp-icon:{name="theme-light-dark" size="2em"} Theme | Choose the document appearance. |
| :tp-icon:{name="fullscreen" size="2em"} :tp-icon:{name="fullscreen-exit" size="2em"} Fullscreen | Enter or leave fullscreen for this page. |
| :tp-icon:{name="post-it-editor" library="components" size="2em"} Personal annotations (comment with pencil in the toolbar) | Open the annotation list. Use the large + button to add an annotation, select a document element, enter text and Save. The close icon is at the right of the panel title. |
| Annotation pin | Click to open the note, or drag it to another document element. Its attachment is saved. |
| Edit / Reattach / Delete | Update the selected annotation, choose a new target, or remove it from this browser. Each note has pencil (Edit) and delete-outline (Delete) icon buttons in its bottom-right footer. |
| Annotation appearance | Choose color, heading, opacity (0–1) and rotation (−12–12°). Save stores these settings with the text; Cancel discards edits. Reset appearance defaults restores yellow, an empty heading, opacity 1 and rotation 0 without changing the text. |
| Reading | Read the document and follow its links. |
| Using the component | Use the table of contents and document controls when they are displayed. |

#### Keyboard interactions

| Key or gesture | Result |
| --- | --- |
| Selecting an annotation target | <kbd>Tab</kbd> to a paragraph, heading or other available target, then <kbd>Enter</kbd> to select it. <kbd>Escape</kbd> cancels. |
| Annotation pin arrows | Move the folded annotation; <kbd>Shift</kbd> uses smaller steps. <kbd>Enter</kbd> or <kbd>Space</kbd> opens it. |
| <kbd>Tab</kbd> / <kbd>Shift</kbd>+<kbd>Tab</kbd> | Move between the available controls. |
| Focused controls | Use each control’s standard keyboard interaction.  |
| <kbd>Ctrl</kbd>+<kbd>?</kbd> | Open User Help for the component under the pointer, or the focused component if none is hovered. Include <kbd>Shift</kbd> if needed to type <kbd>?</kbd>. |
| <kbd>Ctrl</kbd>+<kbd>Alt</kbd>+<kbd>?</kbd> | Choose a component from the hierarchy under the pointer, or around the focused component, then open its help. <kbd>Alt</kbd> is <kbd>Option</kbd> on macOS; include <kbd>Shift</kbd> if needed to type <kbd>?</kbd>. |
