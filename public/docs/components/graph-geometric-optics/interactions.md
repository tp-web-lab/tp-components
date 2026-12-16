### User interactions

#### Mouse interactions

| Control or gesture | Result |
| --- | --- |
| :tp-icon:{name="center" size="2em"} Center graph | Fit the entire drawing below the title. A predefined graph is fitted on first display and again on entering fullscreen. Leaving fullscreen restores the previous view. |
| Drag | Drag optical components from the palette and move them along the bench. Click or drag inside a rectangular medium to select or move it; its outline is not the only target. Ray segments remain selectable. |
| Select | Select any optical element to edit its X and Y coordinates using the sliders. Positive Y is above the optical axis. Lenses, interfaces, mirrors and screens start at a height of 400 bench units. Select one to adjust its height from 100 to 500. Curved surfaces increase their radius or lens thickness if needed to accommodate the aperture. Select the object to edit its height, a lens to edit its signed focal length, a homogeneous medium to edit its refractive index, or a plane interface to edit its left and right indices. |
| :tp-icon:{library="geometry" name="ray" size="2em"} Select ray | Click a traced segment to highlight it. Click it again to clear the selection. |
| :tp-icon:{library="geometry" name="intersection" size="2em"} Intersection point | Select an impact or two crossing ray segments to define a named point. |
| :tp-icon:{library="geometry" name="length" size="2em"} Length | Measure a segment or the distance between two points. |
| :tp-icon:{library="geometry" name="area" size="2em"} Area | Select the vertices in order, then select the first vertex again to close the polygon. |
| :tp-icon:{library="geometry" name="angle" size="2em"} Angle | Measure the angle between two intersecting segments or through three points with the vertex second. |
| :tp-icon:{library="geometry" name="perpendicular" size="2em"} Measure optical angles | Choose a marked impact on the bench or in the Impact list to see the local normal and the angles of incidence, reflection and refraction for the traced branches. |
| Support | Choose between overlapping rays or points. |
| Drag a measurement value | Reposition an angle, length or area label relative to its measurement. Undo restores its previous position. |
| Dispersive | Enable or disable wavelength-dependent refraction for the selected medium, interface or thick lens. Water drops start with this option enabled. |
| Parameter slider | Drag to adjust the selected optical element and watch the rays move. Use the arrow keys to adjust by one step. |
| :tp-icon:{name="table" size="2em"} Optical analysis | Open or close the analysis panel below the bench. It starts closed. |
| Using the component | Rays are computed automatically and are not graph edges. |
| Using the component | Each thin lens participates in the trace only while its center is on the optical axis. |
| Using the component | Moving one lens vertically away from the axis hides only its own focal points and optical effect; aligned lenses and plane interfaces remain active. |
| :tp-icon:{name="keyboard-f1" size="2em"} Toggle editor toolbar | Toggle editor toolbar. |
| :tp-icon:{name="sync" size="2em"} Synchronize graph and JSON | Synchronize graph and JSON. |
| :tp-icon:{name="arrow-expand-vertical" size="2em"} Expand all | Expand all. |
| :tp-icon:{name="arrow-collapse-vertical" size="2em"} Collapse all | Collapse all. |
| :tp-icon:{name="menu-close" size="2em"} Show palette / :tp-icon:{name="menu-open" size="2em"} Hide palette | Show or hide the optical shape palette. |
| :tp-icon:{name="undo" size="2em"} Undo | Undo. |
| :tp-icon:{name="redo" size="2em"} Redo | Redo. |
| :tp-icon:{name="select" size="2em"} Select area | Select area. |
| :tp-icon:{name="content-copy" size="2em"} Copy | Copy. |
| :tp-icon:{name="content-cut" size="2em"} Cut | Cut. |
| :tp-icon:{name="content-paste" size="2em"} Paste | Paste. |
| :tp-icon:{name="text-short" size="2em"} Label | Label. |
| :tp-icon:{name="format-title" size="2em"} Graph title | Graph title. |
| :tp-icon:{name="magnify-minus-outline" size="2em"} Zoom out | Zoom out. |
| :tp-icon:{name="magnify-plus-outline" size="2em"} Zoom in | Zoom in. |
| :tp-icon:{name="grid" size="2em"} Show or hide grid | Show or hide grid. |
| :tp-icon:{name="file-upload" size="2em"} Import JSON | Import JSON. |
| :tp-icon:{name="file-download" size="2em"} Export JSON | Export JSON. |
| :tp-icon:{name="language-json" size="2em"} Show or hide graph JSON | Show or hide graph JSON. |
| :tp-icon:{name="palette-swatch" size="2em"} Color | Choose an accent color. |
| :tp-icon:{name="theme-light-dark" size="2em"} Theme | Choose the light, dark or automatic theme. |
| :tp-icon:{name="fullscreen" size="2em"} :tp-icon:{name="fullscreen-exit" size="2em"} Fullscreen | Expand the optical bench and its tools to fill the screen. The figure scales to fit. Leave fullscreen to return to the paraxial analysis. |
| :tp-icon:{name="image-download" size="2em"} Save image | Save the content as an image. |

#### Keyboard interactions

| Key or gesture | Result |
| --- | --- |
| <kbd>Tab</kbd> / <kbd>Shift</kbd>+<kbd>Tab</kbd> | Move between the available controls. |
| <kbd>←</kbd> / <kbd>→</kbd> | Adjust a focused parameter slider by one step. |
| Focused controls | Use each control’s standard keyboard interaction.  |
| <kbd>Ctrl</kbd>+<kbd>?</kbd> | Open User Help for the component under the pointer, or the focused component if none is hovered. Include <kbd>Shift</kbd> if needed to type <kbd>?</kbd>. |
| <kbd>Ctrl</kbd>+<kbd>Alt</kbd>+<kbd>?</kbd> | Choose a component from the hierarchy under the pointer, or around the focused component, then open its help. <kbd>Alt</kbd> is <kbd>Option</kbd> on macOS; include <kbd>Shift</kbd> if needed to type <kbd>?</kbd>. |
