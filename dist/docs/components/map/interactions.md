### User interactions

#### Mouse interactions

| Control or gesture | Result |
| --- | --- |
| <!-- button --> Basemap | Choose OpenStreetMap, Blank, World or a regional map. Switching maps clears the country selection. |
| :tp-icon:{name="map-selectable" size="2em"} Select regions | Enable or disable region selection by click or keyboard. Existing selections are retained. |
| :tp-icon:{name="map-region-info" size="2em"} Show selected region info | Show or hide the name and ID when hovering over or focusing a selected region. |
| :tp-icon:{name="map-globe" size="2em"} Globe view | Switch between the flat world map and the globe. Drag the globe to rotate it. |
| <!-- button --> Season | Shade the night hemisphere at a solstice or equinox. Choose Off to remove the shadow. |
| Hover over the globe | Read the latitude and longitude of the point under the pointer, rounded to two decimal places. |
| :tp-icon:{name="map-spin" size="2em"} Automatic rotation | Start or stop the globe’s eastward rotation. |
| :tp-icon:{name="map-parallels" size="2em"} Major parallels and 0°/180° meridians | Toggle the five major parallels and the 0° and 180° meridians. Hover over a line for its name and latitude or longitude. |
| :tp-icon:{name="map-grid" size="2em"} Meridians and parallels | Toggle the 15° grid on the globe. |
| Fullscreen / Exit fullscreen | Expand the map and its tools to the screen or restore the original layout. |
| Search for an address / Find address | Enter a place or address, submit it and choose a result to center the map. Clear search removes the query and search pin. |
| Plan a route / Close panel | Open the planner or close it while keeping the route on the map. |
| Add stops / Use map locations | Choose an address result or click the map to append a stop. Use map locations replaces the stops with the named location list. |
| Drag a numbered marker / Move stop up / Remove stop | Change the position, order or number of stops. Reverse stops reverses the entire itinerary. |
| Car / Bike / Walk / Calculate route | Choose a profile and calculate the distance, estimated time and route. Changes to stops or profile discard stale results. |
| Download GPX / Clear route | Save the calculated track or remove all route stops and the computed line. |
| :tp-icon:{name="map-add-marker" size="2em"} Add marker | Click the map to place a pin and enter its title and description. |
| <!-- button --> Save marker / Cancel | Keep the pin or discard the pending changes. |
| Click or drag a user pin | Open its information card or move it to a new location. |
| <!-- button --> Edit / Delete | Change the title and description or remove the pin. Undo and redo also apply to pins. |
| <!-- button --> Add to route | Open the planner and append the pin as an independent stop. |
| Explore map | Return to panning and normal marker and region selection. |
| Fit map / Clear selection | Frame visible geometry or deselect all selected regions. |
| Selectable region | Click a region to toggle its selection in navigation mode. |
| Point / Line / Polygon | Click once for a point. For a line or polygon, click successive vertices and finish with the check mark. |
| Circle | Click the center and then its edge to display the radius. |
| Distance / Path length | Click two locations for their distance or add successive points and finish to measure a path. |
| Area | Follow the boundary in order and finish after at least three vertices. |
| Bearing / Coordinates | Click two locations to measure the initial heading, or one to display latitude and longitude. |
| Add annotation | Type the label in the field and click its map location. |
| Move vertices / Erase drawing | Drag a handle to move a vertex or annotation. In erase mode, click the shape or its label. |
| Undo / Redo / Clear all drawings | Remove the last pending vertex, undo or redo edits, or remove all user overlays. |
| Finish drawing / Cancel drawing | Commit the draft or discard it and return to navigation. |
| Drag the map | Explore the surrounding area without moving the configured marker. |
| :tp-icon:{name="minus" size="2em"} :tp-icon:{name="plus" size="2em"} Zoom in / Zoom out | Change the map scale. Controls are disabled at the zoom limits. Double-click also zooms in; touch devices support pinch zoom. |
| :tp-icon:{name="crosshairs-unknown" size="2em"} Use my location | Ask the browser for location permission and center the map on your position. Refusal or unavailability displays a warning and preserves the previous coordinates. |
| Location marker | Open its title popup when a title is provided. Use the popup's close button to dismiss it. |
| Mouse wheel | Scroll the page; it does not zoom the map. |
| Route or track line | Follow the recorded path visually. Separate recording segments are not joined. Lines have no additional click action and do not provide navigation guidance. |
| Elevation profile: Zoom / Close | Open the profile in a larger dialog, then close it to return to the map. |

#### Keyboard interactions

| Key or gesture | Result |
| --- | --- |
| <kbd>Enter</kbd> in the search field | Submit an address search. |
| <kbd>Enter</kbd> in the marker title / <kbd>Escape</kbd> in the marker editor | Save the marker or discard changes. |
| <kbd>Escape</kbd> in the planner or on the map | Close the search or route panel. |
| <kbd>Enter</kbd> on the map | Finish a line or polygon. |
| <kbd>Escape</kbd> on the map | Cancel the active tool and discard its unfinished vertices. |
| <kbd>Ctrl</kbd> or <kbd>Cmd</kbd> + <kbd>Z</kbd> on the map | Remove the last pending vertex or undo an edit. Add <kbd>Shift</kbd> to redo. |
| <kbd>Enter</kbd> or <kbd>Space</kbd> on a region | Toggle its selection. |
| Arrow keys in the Basemap menu | Select another background. Press <kbd>Escape</kbd> to close the menu without changing the current selection. |
| <kbd>Tab</kbd> / <kbd>Shift</kbd>+<kbd>Tab</kbd> | Move between toolbar buttons, the map, its marker and attribution links. |
| <kbd>Enter</kbd> / <kbd>Space</kbd> | Activate a focused toolbar button or the profile's Zoom and Close buttons. <kbd>Enter</kbd> opens a focused marker's popup. |
| <kbd>←</kbd>/<kbd>↑</kbd>/<kbd>→</kbd>/<kbd>↓</kbd> | Pan the focused map or rotate the globe. |
| <kbd>+</kbd> / <kbd>-</kbd> | Zoom the focused map in or out. |
| <kbd>Escape</kbd> | Leave fullscreen or close an open popup or the enlarged elevation profile. |
| <kbd>Ctrl</kbd>+<kbd>?</kbd> | Open User Help for the component under the pointer, falling back to the focused component. Include <kbd>Shift</kbd> if needed to type <kbd>?</kbd>. |
| <kbd>Ctrl</kbd>+<kbd>Alt</kbd>+<kbd>?</kbd> | Choose a component from the hierarchy under the pointer, or around the focused component, then open its help. <kbd>Alt</kbd> is <kbd>Option</kbd> on macOS; include <kbd>Shift</kbd> if needed to type <kbd>?</kbd>. |
