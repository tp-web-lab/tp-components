### User interactions

#### Mouse interactions

| Control or gesture | Result |
| --- | --- |
| :tp-icon:{name="menu" size="1.25em"} Minimize / Restore toolbar | Hides or restores all editing tools, keeping the menu button accessible and the document editable. |
| Using the component | Edit the document directly and use the toolbar to format text, insert content, undo or redo changes. |
| :tp-icon:{name="file" size="1.25em"} Files | Opens Import and Export as submenus for AsciiDoc, HTML, LaTeX, Markdown and reStructuredText. Import inserts the rendered file at the selection; Export as saves the whole document with a chosen filename. |
| :tp-icon:{name="format-title" size="1.25em"} Types | Inserts paragraphs, headings, quotations, code, AsciiDoc/HTML/LaTeX/Markdown/reStructuredText blocks, math, and horizontal rules. |
| :tp-icon:{name="view-grid-outline" size="1.25em"} Types → Layout | Wrap selected blocks in `div`, `main`, `article`, `section`, `aside`, `header`, `hgroup`, `nav`, `footer`, `figure` or `details`. Choose `figure` and fill in **Caption** to add an editable `figcaption` below the content. Leave it blank for a figure without a caption. Use `aside` for related content and `hgroup` for a heading with a subtitle or tagline. For details, enter a **Summary** and click **Apply**. Edit the title and body directly in the open disclosure. Use **HTML → Rendered HTML** to test folding. Every layout accepts an optional **ID**. Clear it to remove the attribute. Choose an existing container to change its element, ID or CSS classes, unwrap its contents or add a paragraph after it. |
| :tp-icon:{name="logo-tp" size="1.25em"} TP components | Choose a category and a component. Configure the preview in the component editor. Apply inserts the component. Cancel leaves the document unchanged. |
| Double-click a third-party element | Edit its attributes and content. For example, import an HTML fragment with `<sl-button>` or insert one using **HTML → HTML code → Run**. The component library is loaded separately by the host page. |
| :tp-icon:{name="help" size="1.25em"} Component documentation | Open the selected component’s reference on the Attributes tab. Drag the drawer edge to resize it. Close the drawer or press <kbd>Escape</kbd> to return to the pending edits. |
| :tp-icon:{name="close" size="1.25em"} Close / Cancel | Close the component editor without applying changes. |
| Apply | Insert or update the configured component. |
| Unwrap | Remove the selected wrapper and retain its contents. |
| Paragraph after | Insert a paragraph immediately after the selected block. |
| List → Add list item | Insert a new item after the current ordered or unordered list item, even from a nested layout. |
| TP components → Edit component | Edit a selected component or choose its enclosing TP container. Double-click a button or widget to open its settings. Single-click a button to edit the label directly. |
| :tp-icon:{name="letter-f" size="1.25em"} Format | Applies inline text, math, and link formatting. |
| :tp-icon:{name="list-down" size="1.25em"} :tp-icon:{name="table" size="1.25em"} :tp-icon:{name="multimedia" size="1.25em"} Lists / Table / Media | Inserts and edits structured or media content. |
| :tp-icon:{name="emoticon-happy-outline" size="1.25em"} :tp-icon:{name="shapes" size="1.25em"} :tp-icon:{name="symbol" size="1.25em"} Emoji / Icon / Symbol | Opens a compact picker and inserts the selected item inline. |
| Select an inline icon, then open Icon | Change size, color, scale, rotation, flips or animation. Choose **Apply to selected icon** to keep the current symbol, or choose another symbol to replace it. |
| :tp-icon:{name="undo" size="1.25em"} :tp-icon:{name="redo" size="1.25em"} Undo / Redo | Navigates the editing history. |
| :tp-icon:{name="copy" size="1.25em"} :tp-icon:{name="cut" size="1.25em"} :tp-icon:{name="paste" size="1.25em"} :tp-icon:{name="select-all" size="1.25em"} Copy / Cut / Paste / Select all | Applies the corresponding clipboard or selection operation. |
| :tp-icon:{name="format-clear" size="1.25em"} Clear formatting | Removes formatting from the selection. |
| :tp-icon:{name="file-tree" size="1.25em"} Show HTML structure | Toggle dashed outlines around blocks. Nested blocks are inset. Hover over a block, custom element or inline icon to see its tag in the upper-right corner. Generated controls inside a component are excluded. These guides are off by default and appear only in the visual editor. They are excluded from rendered and exported HTML. |
| :tp-icon:{name="language-html" size="1.25em"} HTML | Opens the body, CSS, JavaScript, head and preview views. |
| :tp-icon:{name="search" size="1.25em"} Search | Finds and highlights matching text. |
| :tp-icon:{name="dots-vertical" size="1.25em"} More | Shows or hides the secondary formatting toolbar. |
| :tp-icon:{name="keyboard-f1" size="1.25em"} Editor toolbar | Shows or hides the toolbar of the visible code or markup block editor. |
| :tp-icon:{name="close" size="2em"} Clear search | Clear the search query and highlights. |
| :tp-icon:{name="paragraph" size="2em"} Paragraph | Insert a paragraph at the selection. |
| :tp-icon:{name="format-quote-open" size="2em"} Blockquote | Insert a blockquote at the selection. |
| :tp-icon:{name="format-header-1" size="2em"} Heading 1 | Change the current block to heading 1. |
| :tp-icon:{name="format-header-2" size="2em"} Heading 2 | Change the current block to heading 2. |
| :tp-icon:{name="format-header-3" size="2em"} Heading 3 | Change the current block to heading 3. |
| :tp-icon:{name="code-block" size="2em"} Code block | Open a full-width code editor at the selection. |
| :tp-icon:{name="function-block" size="2em"} Math block | Open a full-width multiline math field with the selected expression. Double-click an existing formula to edit it. |
| :tp-icon:{name="horizontal-line" size="2em"} Horizontal rule | Insert a horizontal rule at the selection. |
| :tp-icon:{name="format-list-bulleted" size="2em"} Unordered list | Insert an unordered list at the selection. |
| :tp-icon:{name="format-list-numbered" size="2em"} Ordered list | Insert an ordered list at the selection. |
| :tp-icon:{name="format-list-text" size="2em"} Definition list | Insert a definition list at the selection. |
| :tp-icon:{name="image-plus" size="2em"} Image | Insert an image at the selection. |
| :tp-icon:{name="video-plus" size="2em"} Video | Insert a video at the selection. |
| :tp-icon:{name="music-note-plus" size="2em"} Audio | Insert an audio at the selection. |
| :tp-icon:{name="format-bold" size="2em"} Bold | Apply bold formatting to the selection. |
| :tp-icon:{name="format-italic" size="2em"} Italic | Apply italic formatting to the selection. |
| :tp-icon:{name="format-underline" size="2em"} Underline | Apply underline formatting to the selection. |
| :tp-icon:{name="format-strikethrough" size="2em"} Strikethrough | Apply strikethrough formatting to the selection. |
| :tp-icon:{name="format-subscript" size="2em"} Subscript | Apply subscript formatting to the selection. |
| :tp-icon:{name="format-superscript" size="2em"} Superscript | Apply superscript formatting to the selection. |
| :tp-icon:{name="format-code" size="2em"} Code | Apply code formatting to the selection. |
| :tp-icon:{name="function" size="2em"} Math | Apply math formatting to the selection. |
| :tp-icon:{name="link" size="2em"} Link | Apply link formatting to the selection. |
| :tp-icon:{name="file" size="2em"} Code file | Import or export the selected code block. |
| :tp-icon:{name="code" size="2em"} Code language | Choose the language of the selected code block. |
| :tp-icon:{name="palette-swatch" size="2em"} Color | Choose an accent color. |
| :tp-icon:{name="theme-light-dark" size="2em"} Theme | Choose the light, dark or automatic theme. |
| :tp-icon:{name="fullscreen" size="2em"} :tp-icon:{name="fullscreen-exit" size="2em"} Fullscreen | Enter or leave fullscreen. |
| :tp-icon:{name="file_type_asciidoc" library="languages" size="2em"} Files → Import → AsciiDoc | Import the document in AsciiDoc format. |
| :tp-icon:{name="file_type_asciidoc" library="languages" size="2em"} Files → Export as → AsciiDoc | Export the document in AsciiDoc format. |
| :tp-icon:{name="file_type_html" library="languages" size="2em"} Files → Import → HTML | Import the document in HTML format. |
| :tp-icon:{name="file"} Files → Export as → HTML → Local | Load TP modules from the adjacent distribution. |
| :tp-icon:{name="link"} Files → Export as → HTML → CDN | Load TP modules from the configured CDN. |
| :tp-icon:{name="file-download"} Files → Export as → HTML → Standalone | Review the file size, **TP components** and **External dependencies**, then choose Confirm to save or Cancel to stop. |
| :tp-icon:{name="file_type_latex" library="languages" size="2em"} Files → Import → LaTeX | Import the document in LaTeX format. |
| :tp-icon:{name="file_type_latex" library="languages" size="2em"} Files → Export as → LaTeX | Export the document in LaTeX format. |
| :tp-icon:{name="file_type_markdown" library="languages" size="2em"} Files → Import → Markdown | Import the document in Markdown format. |
| :tp-icon:{name="file_type_markdown" library="languages" size="2em"} Files → Export as → Markdown | Export the document in Markdown format. |
| :tp-icon:{name="file_type_restructuredtext" library="languages" size="2em"} Files → Import → reStructuredText | Import the document in reStructuredText format. |
| :tp-icon:{name="file_type_restructuredtext" library="languages" size="2em"} Files → Export as → reStructuredText | Export the document in reStructuredText format. |
| :tp-icon:{name="file-import" size="2em"} Import | Open the import choices. |
| :tp-icon:{name="file-upload-as" size="2em"} Export as | Open the export as choices. |
| :tp-icon:{name="format-heading-hash" size="2em"} Headings | Open the headings choices. |
| :tp-icon:{name="text-block" size="2em"} Markup block | Choose AsciiDoc, HTML, LaTeX, Markdown or reStructuredText in either toolbar to open a full-width source editor. |
| :tp-icon:{name="table-settings" size="2em"} Insert table | Insert table. |
| :tp-icon:{name="text-short" size="2em"} Add caption | Add a caption to the selected table. |
| :tp-icon:{name="table-row-plus-after" size="2em"} Insert row | Insert row. |
| :tp-icon:{name="table-column-plus-after" size="2em"} Insert column | Insert column. |
| :tp-icon:{name="table-row-remove" size="2em"} Delete row | Delete row. |
| :tp-icon:{name="table-column-remove" size="2em"} Delete column | Delete column. |
| :tp-icon:{name="table-remove" size="2em"} Delete table | Delete table. |
| :tp-icon:{name="application-edit-outline" size="2em"} Editor | Apply any pending HTML edits and return to visual editing. |
| :tp-icon:{name="cellphone-screenshot" size="2em"} Rendered HTML | Try links, buttons and embedded components. Return to Editor to continue writing. Runtime controls are excluded from the HTML source. |
| :tp-icon:{name="code" size="2em"} HTML code | Edit the body fragment in a full-width `tp-code-editor`. |
| :tp-icon:{name="language-css" size="2em"} CSS styles | Edit the stylesheet applied to the writing surface and the exported page. |
| :tp-icon:{name="language-javascript" size="2em"} JavaScript | Edit the page script. Run opens the isolated preview. |
| :tp-icon:{name="cog" size="2em"} Head | Edit metadata, the title and external dependencies. |
| :tp-icon:{name="reset" size="2em"} Reset | Restore the source shown when the panel opened. |
| :tp-icon:{name="play" size="2em"} Run | Apply changes and return to visual editing, or open the preview for JavaScript. |
| :tp-icon:{name="close" size="2em"} Close | Discard pending source changes and return to visual editing. |
| :tp-icon:{name="file_type_asciidoc" library="languages" size="2em"} Types → Markup block → AsciiDoc | Insert an AsciiDoc block. |
| :tp-icon:{name="file_type_html" library="languages" size="2em"} Types → Markup block → HTML | Insert an HTML block. |
| :tp-icon:{name="file_type_latex" library="languages" size="2em"} Types → Markup block → LaTeX | Insert a LaTeX block. |
| :tp-icon:{name="file_type_markdown" library="languages" size="2em"} Types → Markup block → Markdown | Insert a Markdown block. |
| :tp-icon:{name="file_type_restructuredtext" library="languages" size="2em"} Types → Markup block → reStructuredText | Insert a reStructuredText block. |

#### Keyboard interactions

| Key or gesture | Result |
| --- | --- |
| <kbd>Tab</kbd> / <kbd>Shift</kbd>+<kbd>Tab</kbd> | Move between the available controls. |
| Focused controls | Use each control’s standard keyboard interaction.  |
| <kbd>Ctrl</kbd>+<kbd>?</kbd> | Open User Help for the component under the pointer, or the focused component if none is hovered. Include <kbd>Shift</kbd> if needed to type <kbd>?</kbd>. |
| <kbd>Ctrl</kbd>+<kbd>Alt</kbd>+<kbd>?</kbd> | Choose a component from the hierarchy under the pointer, or around the focused component, then open its help. <kbd>Alt</kbd> is <kbd>Option</kbd> on macOS; include <kbd>Shift</kbd> if needed to type <kbd>?</kbd>. |
