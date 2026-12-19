<!-- tp-docgen:page-layout:v2 -->
<!-- -->
# <tp-icon name="map" library="components" size="1.25em"></tp-icon> Map

<tp-toc position="end" expand-all></tp-toc>

The custom `<tp-map>` element displays an interactive map with GeoJSON regions, markers and GPX tracks.

<!-- tp-docgen:introduction:start -->
<tp-map lat="48.3904" lon="-4.4861" zoom="13" title="Brest, Brittany, France" marker="" toolbar=""></tp-map>
<!-- tp-docgen:introduction:end -->

<!-- -->
## Component viewer

<tp-component-viewer tag="tp-map" src="/docs/components/map/examples/introduction.html"></tp-component-viewer>

<!-- -->
## Usage

### Initial content

::::: tp-tabs
no content
: ```html
  <tp-map></tp-map>
  ```

value attribute
: This component does not use a `value` attribute for initial content.

internal HTML
: Use a description list for markers. Each `<dt>` supplies a label and the following `<dd>` gives latitude and longitude.

  ```html
  <tp-map>
    <dl>
      <dt>Brest</dt><dd>48.39, -4.49</dd>
    </dl>
  </tp-map>
  ```

internal script
: Use a child script of type `tp/map` or `tp/tp-map` containing GPX XML or a polygon GeoJSON FeatureCollection. The type `tp/geojson` is also accepted.

external file
: ```html
  <tp-map src="/docs/components/map/examples/brest-track.gpx"></tp-map>
  ```

Javascript API
: ```js
  import "/components/map/map.js";

  const component = document.createElement("tp-map");
  component.setAttribute("lat", "48.3904");
  component.setAttribute("lon", "-4.4861");
  component.setAttribute("zoom", "13");
  component.setAttribute("title", "Brest, Brittany, France");
  component.setAttribute("marker", "");
  component.setAttribute("toolbar", "");
  document.body.append(component);
  ```
:::::

The shared reader uses the first available source in this order: **`src` → `value` → internal script → direct or predefined content**.

### Initial configuration

- To display all tools, add `toolbar`. To show a subset, list groups separated by spaces or commas, e.g. `toolbar="navigation measure history"`. Omit the attribute to hide the toolbar. Every visible toolbar includes **Fullscreen**. Use `toolbar="fullscreen"` for this button alone. The map fills the space below its controls and temporarily hides the elevation profile. With `fit-content` or `fit-markers`, the map refits on entry and exit. Call `map.toggleFullscreen()` from a user gesture or press **Escape** to exit.
- To choose the route profile, set `routing` to `driving` (default), `cycling` or `walking`.
- To use a custom Photon search endpoint, set `geocoder` to its search URL.
- To use a custom OSRM endpoint, set `router` to its URL prefix up to the profile, without the coordinates. The optional `{profile}` token expands to `car`, `bike` or `foot`.
- To show GPX altitude in metres against cumulative distance in kilometres below the map, add the boolean `elevation-profile` attribute.
- To fit markers, GeoJSON regions and GPX geometry together, add the boolean `fit-content` attribute.
- To fit the viewport to the markers when their locations change or fitting is enabled, add the boolean `fit-markers` attribute.
- To position the map north or south, set `lat` to the latitude from −90 to 90.
- To position the map east or west, set `lon` to the longitude from −180 to 180.
- To display compact points instead of pins, set `marker-style` to `dot`. Click a point or call `openMarker(index)` with its zero-based position in the location list to show its title.
- To show a marker at the configured coordinates when no location list is supplied, add the boolean `marker` attribute.
- To hide all tiles and place regions on a plain background, set `basemap` to `silent`. The default is `osm`. For built-in country outlines, choose `world`, `europe`, `africa`, `america`, `asia`, `oceania` or `middle-east`.
- To enable region selection initially, add `selectable`. When regions are loaded, the **Select regions** button appears in toolbars with `basemap` or `navigation`. Use it or call `toggleSelectable()` to pause and resume selection without losing your choices. In Explore mode, click a region or press Enter or Space on a focused region to select or deselect it.
- To load a GPX track or GeoJSON regions, set `src` to its URL.
- To name the map and its optional marker popup, set `title` to the location name.
- To set the map zoom, set `zoom` to a level from 0 to 19.
- To use a specific API manifest for component help, set `data-tp-help-src` to the manifest URL.
- To resolve relative help links against a source document, set `data-tp-markdown-source` to the document URL.
- To control the text direction, set `dir` to `ltr`, `rtl` or `auto`.
- To identify the language of the component content, set `lang` to a language tag such as `fr`.
- To display a globe, set `projection` to `globe`. The default is `flat`.
- To start automatic rotation of the globe, add `rotating`.
- To display a grid of meridians and parallels on the globe, add `graticule`.
- To mark the equator, tropics, polar circles and meridians at 0° and 180°, add `parallels`.
- To shade the night hemisphere at a solstice or equinox, set `season` to `march`, `june`, `september` or `december`.
- To show selected region names and IDs on hover or focus, add `region-info`.

### Keyboard shortcuts

<kbd>Mod</kbd> means <kbd>Ctrl</kbd> on Windows and Linux, or <kbd>Cmd</kbd> on macOS.

- To submit an address search, press <kbd>Enter</kbd> in the search field.
- To close the planner, press <kbd>Escape</kbd> in the panel or on the map.
- To finish a line, path or polygon on the focused map, press <kbd>Enter</kbd>.
- To discard the draft and return to navigation, press <kbd>Escape</kbd> on the map.
- To remove the last unfinished vertex or undo the last edit, press <kbd>Mod</kbd>+<kbd>Z</kbd> on the map.
- To redo an edit, press <kbd>Mod</kbd>+<kbd>Shift</kbd>+<kbd>Z</kbd> on the map.
- To toggle a focused selectable region, press <kbd>Enter</kbd> or <kbd>Space</kbd>.
- To pan the focused map, press <kbd>ArrowLeft</kbd>/<kbd>ArrowUp</kbd>/<kbd>ArrowRight</kbd>/<kbd>ArrowDown</kbd>.
- To close an open popup or the enlarged elevation profile, press <kbd>Escape</kbd>.
- To open a focused map marker, press <kbd>Enter</kbd>.
- To zoom in, press <kbd>+</kbd> on the map.
- To zoom out, press <kbd>-</kbd> on the map.

### Authoring

Supply `lat` and `lon` in decimal degrees, `zoom` from 0 to 19, and a meaningful `title`. The defaults show Paris at zoom 13. Invalid or empty numeric values use their defaults; finite values are clamped to their supported ranges and zoom is rounded down on the OpenStreetMap background. Silent maps support fractional zoom. The map projection cannot display the poles.

Add the boolean `marker` attribute to show the configured point. Without it, no marker is drawn. `title` names the map region and the marker popup; its content is plain text, not HTML. Provide a nearby textual description when a geographic relationship is essential to understanding the page.

For multiple markers, place a `dl` directly inside the component. Each `dt` provides a marker's plain-text title and its following `dd` contains `latitude, longitude` in decimal degrees. The list replaces the single-marker configuration, even when `marker` is absent or the list is empty. The component retains the original list without displaying it and updates the markers when its entries change. Invalid or incomplete pairs are skipped with a warning, rather than silently moving a marker to a default location.

Add `fit-markers` to frame all valid markers with padding. Fitting runs on initialization, when the marker coordinates change, or when this attribute is enabled; it does not prevent subsequent manual panning or zooming. A single location is framed at a maximum zoom of 16. Without `fit-markers`, `lat`, `lon` and `zoom` control the initial viewport. With a list, `title` names the map as a whole; the individual titles come from the `dt` entries. Geolocation recenters the viewport without changing the authored list.

Use `src` to load a [GPX file](https://www.topografix.com/GPX/1/1/) through the library's common URL-resolution and text-loading mechanism. Tracks (`trk`) are drawn as separate `trkseg` lines, routes (`rte`) as independent lines, and waypoints (`wpt`) as markers named by their `name` element. Unnamed waypoints use “Waypoint”. GPX markers supplement those declared in the page; neither `marker` nor a `dl` is required for them. Timestamps and extension data are not displayed. Loading GPX displays the recorded geometry without requesting an itinerary.

Add the boolean `elevation-profile` attribute to display a [`tp-xy-plot`](../xy-plot/index.md) below the map. It plots GPX `ele` values in metres against cumulative horizontal distance in kilometres, calculated from consecutive latitude/longitude pairs using great-circle distances (mean Earth radius 6,371 km). This is an approximate geographic distance, not a terrain-following 3D distance. It does not use `time` or calculate speed. The profile follows the map's configured width; `--tp-map-height` still controls the map viewport only.

Each route or track segment starts a separate profile section at the previous section's cumulative distance: no extra distance or line is invented across recording gaps. Missing or invalid elevations interrupt the profile without discarding the corresponding geographic points from the map or the distance calculation. Zero and negative elevations are valid; isolated valid samples appear as points. Files without usable track/route elevation data show an informational callout. Toggling the profile does not reload the file, and removing or replacing `src` removes the previous profile. In **Attributes**, enable the profile and choose `file2` to use Ouessant's elevations; `file1` demonstrates the missing-elevation message.

The lowest and highest recorded elevations are marked on the profile with **Min** and **Max** labels in metres, including in the enlarged view. When several samples share an extreme elevation, the first occurrence is marked. A flat profile uses a single **Min / Max** marker.

A summary above the chart shows cumulative ascent (**D+**), descent (**D−**, expressed as a positive magnitude), and minimum and maximum elevations in metres. The extrema also remain marked on the curve. Ascent and descent are the sums of positive and negative elevation differences between consecutive valid samples within each continuous section; neither recording gaps nor missing elevations contribute a jump. Values are calculated from the recorded elevations without smoothing, so measurement noise can increase the totals.

Two dashed horizontal lines show the **Mean** and **Median** of the discrete elevation samples, with their values and dashed samples in the legend. The elevation profile remains solid. Every valid sample has equal weight, independently of distance or time. For an even number of samples, the median averages the two central sorted values. Equal mean and median lines overlap. Displayed statistics are rounded to two decimal places, while the plotted lines retain the calculated precision.

`fit-content` frames both the lines and all markers; it takes precedence over `fit-markers`, which continues to frame markers only. Both attributes default to absent (false). After fitting, users can pan and zoom normally. Removing `src` removes the GPX geometry but retains authored markers. Switching sources cancels obsolete requests and removes the previous file's geometry; ordinary zoom, title or marker changes reuse the loaded file without fetching it again. Reassign `src` or use Reload preview to retry a failed file.

GPX 1.0 and 1.1 namespaces, prefixed namespaces and unnamespaced files are supported. The component validates XML and coordinate ranges but does not perform full schema validation. Malformed files, invalid coordinates or files without usable geometry display a warning while authored markers remain available. Segments with fewer than two points are not drawn. Document types and custom entities are rejected; labels are plain text, never executable HTML. Parsing is limited to 5,000,000 text characters and 50,000 points. Files must be served by your site or a remote server allowing CORS; `src` is a URL, not a local file-picker control. The GPX content is parsed in the browser without uploading it to a conversion service; the displayed area still determines the external map-tile requests described below.

In **Attributes**, `file1` is a synthetic two-segment Brest track, `file2` a recorded track in northeastern Ouessant, and `file-unknown` deliberately tests failure. Enable `fit-content` after choosing a file to frame its geometry. These examples do not provide navigation guidance or certify current access conditions. Provide an adjacent textual description for visitors who cannot perceive the route visually.

Changing coordinates recenters the map. Changing zoom preserves the current viewport center. Direct zoom interactions update the `zoom` attribute; dragging does not change the configured coordinates. Set `--tp-map-height` to change the default 24rem viewport height and `--tp-map-width` to change its default width of 100%. The map viewport never exceeds the available container width, including beside the table of contents, and responds to changes in both dimensions.

```css
tp-map {
  --tp-map-width: 40rem;
  --tp-map-height: 25rem;
}
```

The options follow the map extension of `@tp/tp-markdown`, but this component does not request geolocation automatically. Only **Use my location** (or an explicit call to `locate()`) requests it. Geolocation needs a secure context and browser permission; an embedded frame may be restricted by its host's permissions policy.

Leaflet is loaded on demand. Map tiles are requested from OpenStreetMap's public tile service, which receives the visitor's network information and the requested map area. Keep the visible attribution and comply with the [tile usage policy](https://operations.osmfoundation.org/policies/tiles/): no bulk downloading or offline prefetching. The service is best-effort; failed tile requests produce a warning. Account for these external requests in your site's privacy information. Do not disable the browser's Referer header for this service.

#### Interactive markers

Choose **Add marker**, click a location, enter a title and an optional description, then select **Save marker**. Drag the pin to move it. Click it to read the description, edit or delete the pin, or choose **Add to route**. This opens the planner and appends a copy of the title and coordinates. Moving or removing a pin later leaves the route stop in place.

Use `toolbar="markers history"` for pins with undo and redo. The full toolbar and the `draw` group also include **Add marker**. Marker changes and drawing changes share one undo history. **Clear all drawings** leaves the pins intact.

`map.markers` returns a snapshot of interactive pins in creation order. The methods below use zero-based indices in that list. HTML and GPX markers remain separate and use `openMarker(index)`. Listen for `tp-map-markers-change` to read `event.detail.markers` after a change, including undo and redo.

```js
map.addMarker(48.3904, -4.4861, "Brest", "Meeting point");
map.moveMarker(0, 48.39, -4.49);
map.updateMarker(0, "Port", "Meet at the entrance");
map.openUserMarker(0);
map.addMarkerToRoute(0);
```

Use `removeMarker(index)` to delete a pin or `clearMarkers()` to remove all interactive pins in one undoable step.

#### Address search and routing

Use `toolbar="navigation search routing"` to show the address and itinerary controls. Open **Plan a route**, then choose **Use map locations** in the **Multiple markers** example to load Brest and Rennes. Choose a travel mode and press **Calculate route**. Search for another address or click the map to add stops. Reorder the stops with the up arrows. After moving a marker or changing the profile, calculate again to update the line and travel time.

The summary compares the routed distance with the sum of the straight-line distances between successive stops. Download the computed line as a GPX track. Clearing the route preserves authored data and drawings.

The default services are [Photon](https://github.com/komoot/photon) for occasional searches and [OSRM hosted by FOSSGIS](https://routing.openstreetmap.de/about.html) for routing. Search submits the query text. Calculation sends the ordered stop coordinates to the router. Typing, opening a panel and editing stops do not submit requests to either service. Public servers may log requests, limit traffic or be unavailable. For classroom or production traffic, configure your own compatible services with browser access enabled. The OSRM server must be prepared for the selected travel mode.

#### Drawing and measurement

| Toolbar group | Tools |
| --- | --- |
| `basemap` | Switch between OpenStreetMap, a blank canvas, the world and six regional outline maps |
| `navigation` | Zoom, fit content, clear a region selection and locate the user |
| `search` | Find a place or address and center the map |
| `routing` | Plan a route using map clicks, addresses or the location list |
| `markers` | Place and manage draggable pins |
| `draw` | Marker, point, line, polygon and circle |
| `measure` | Two-point distance, path length, enclosed area, initial bearing and coordinates |
| `annotations` | Plain-text labels |
| `history` | Move vertices, erase a drawing, undo, redo and clear drawings |

Choose a tool, then click the map. Finish an open path or polygon with the check mark. For a circle, select the center and a point on the circumference. To annotate the map, enter text before choosing the location. Use the arrow tool to drag vertices or move labels. The pan tool restores normal marker and region interactions.

Lengths add the great-circle distances between successive points. Bearings run clockwise from geographic north. Area estimates use a sphere of radius 6,371 km and assume a simple boundary. Drawings stay separate from the input file. Clearing drawings leaves authored regions, tracks and markers intact.

#### Interactive globe

<tp-map basemap="world" projection="globe" season="june" toolbar="basemap navigation" parallels selectable region-info></tp-map>

```html
<tp-map basemap="world" projection="globe" season="june" toolbar="basemap navigation"
        parallels selectable region-info></tp-map>
```

**Major parallels and 0°/180° meridians** toggles seven reference lines independently of the 15° grid. The solid red line marks the equator, the dashed orange lines mark the tropics at 23.44° N and S, and the dotted blue lines mark the polar circles at 66.56° N and S. The purple dash-dot line forms a full circle through both poles, joining the Greenwich meridian (0°) and its antimeridian (180°). Hover over any line to read its name and coordinate. Add `parallels` to show them initially or call `map.toggleParallels()`.

Choose **Season** to compare the June and December solstices. Watch the Arctic change from continuous daylight to polar night. At either equinox, the day–night boundary passes through both poles. Choose **Off** to return to the unshaded globe.

The model uses solar declinations of +23.44° in June, −23.44° in December and 0° in March and September. It starts with the Sun over 90° E. **Automatic rotation** moves the Earth under fixed sunlight. Dragging changes the viewpoint at the same instant. The model omits twilight and atmospheric refraction.

Set `season` to `none` (default), `march`, `june`, `september` or `december`. Call `map.setSeason("december")` to switch without losing the selection. Customize the shadow with `--tp-map-night`.

Hover over land or water to read the latitude and longitude under the pointer in decimal degrees. Coordinates follow the rotating globe even when the pointer stays still. A selected region’s name, marker title or reference line appears in the same tooltip when available.

Drag the globe or use the arrow keys to rotate it. **Globe view** switches between the orthographic globe and the flat world map without changing the selected countries. The button appears in the `basemap` and `navigation` groups when the background is `world`. Other backgrounds always use a flat map.

Use **Automatic rotation** or add `rotating` to spin the globe. **Meridians and parallels** toggles the 15° grid. Use **Fit map** to restore the initial globe size. Markers on the far hemisphere disappear until they rotate into view. Switch back to the flat map to edit pins, draw, measure, search or plan routes.

```js
map.rotateTo(48.39, -4.49); // Center the globe on Brest.
map.toggleGraticule();
map.toggleRotation();
map.toggleProjection();
```

#### Unlabelled regions

```html
<tp-map basemap="world" toolbar="basemap navigation" selectable></tp-map>
```

Use **Basemap** to switch maps from the full toolbar or include the `basemap` group in a custom toolbar. Changing the background clears the country selection and preserves user pins and drawings. Omit the group to keep a geography exercise on a fixed region.

The component loads only the requested outline map and fits it automatically. No source URL, tile service or API key is required. Add `selectable` to let readers toggle countries. Set `fit-markers` to frame just the pins or `fit-content` to include overlays and tracks.

| Basemap | Coverage | French alias |
| --- | --- | --- |
| `world` | All continents including Antarctica, with islands grouped by feature | `monde` |
| `europe` | European extent of the EU exercise, including Cyprus | `europe` |
| `africa` | Africa and surrounding islands | `afrique` |
| `america` | North, Central and South America, including the Caribbean | `amérique` |
| `asia` | Asia, including Russia east of 56° E | `asie` |
| `oceania` | Australia, New Zealand and Pacific islands across the date line | `océanie` |
| `middle-east` | Bahrain, Cyprus, Egypt, Iran, Iraq, Israel, Jordan, Kuwait, Lebanon, Oman, Palestine, Qatar, Saudi Arabia, Syria, Türkiye, the UAE and Yemen | `moyen-orient` |

The world map uses the plate carrée projection (EPSG:4326) so both poles remain visible. It can zoom out to level −2 on narrow screens. Selecting OpenStreetMap restores Web Mercator.

These teaching maps use [Natural Earth 1:50m country boundaries](https://www.naturalearthdata.com/). Regions overlap. Identifiers represent countries or territories and need not correspond to sovereign states. The French names also work without accents. The `basemap` property returns the English name.

A GPX source overlays the built-in boundaries. To replace the boundaries with your own, supply a GeoJSON FeatureCollection containing Polygon and MultiPolygon geometries in longitude, latitude order. Give each feature a unique `id` such as `FR`. The zero-based feature index is used when the ID is absent. Islands belonging to one feature are selected together. The silent background makes no tile requests.

Use **Show selected region info** next to **Select regions** to reveal a selected country’s name and ID on hover or keyboard focus. Unselected regions stay anonymous. Add `region-info` to enable this initially, set `map.regionInfo` or call `map.toggleRegionInfo()`. Built-in maps use localized country names where available. Custom GeoJSON uses `properties.name` or `properties.NAME`, falling back to the feature ID.

After `tp-map-features-load`, call `selectFeature("FR")` or `selectFeature("FR", false)`. Read `selectedFeatures` for the selected IDs. Each change emits `tp-map-feature-select` with `detail.id` and `detail.selected`. The center and reset controls call `fitToContent()` and `clearSelection()` respectively.

### Programming

The request methods return promises. `searchAddress()` returns up to five locations, and `calculateRoute()` returns a route with distance in metres, duration in seconds and a list of latitude/longitude pairs. The route is null when a request fails or becomes obsolete. The events `tp-map-search-results`, `tp-map-waypoints-change` and `tp-map-route` expose the corresponding snapshots.

```js
// Run from a user action on a connected map.
map.routing = "cycling";
map.setWaypoints([
  { title: "Brest", lat: 48.3904, lon: -4.4861 },
  { title: "Rennes", lat: 48.1173, lon: -1.6778 }
]);
const route = await map.calculateRoute();
if (route) console.log(route.distance, route.duration);
```

Use latitude followed by longitude for each vertex. The `drawings` property returns a snapshot. Committed changes emit `tp-map-drawings-change` with `detail.drawings`.

```js
map.selectTool("distance");
map.addDrawingPoint(48.3904, -4.4861);
map.addDrawingPoint(48.1173, -1.6778);
map.selectTool("text");
map.addDrawingPoint(48.3904, -4.4861, "Brest");
map.cancelDrawing();
map.fitToContent();
```

#### Programming notes

Set `lat`, `lon`, `zoom`, `title` or `marker` to update the map. Consecutive attribute changes are grouped. `locate()` requests the visitor's position; obsolete responses are ignored after removal or a change of coordinates. Removing the component releases the map and its observers; reconnecting it creates a fresh map.

#### From a programming language

Each program displays the **Basic usage** example for `tp-map`. Select **Code** to see or edit the program.

::::: tp-tabs
JavaScript
:

  ::: tp-javascript-viewer { src="./examples/languages/javascript.json" }
  :::

OCaml
:

  ::: tp-ocaml-viewer { src="./examples/languages/ocaml.json" }
  :::

Prolog
:

  ::: tp-prolog-viewer { src="./examples/languages/prolog.json" }
  :::

Python
:

  ::: tp-python-viewer { src="./examples/languages/python.json" }
  :::

Scheme
:

  ::: tp-scheme-viewer { src="./examples/languages/scheme.json" }
  :::

TypeScript
:

  ::: tp-typescript-viewer { src="./examples/languages/typescript.json" }
  :::

:::::

#### Importing

::: tp-tabs
script
: Autoloading:

  ```html
  <script type="module" src="tp-loader.js"></script>
  ```

  Cherry picking:

  ```html
  <script type="module" src="/path/to/components/map/map.js"></script>
  ```

import
: ```js
  import "/path/to/components/map/map.js";
  ```

bundle
: ```js
  import "@tp/tp-components/components/map/map.js";
  ```
:::

<!-- -->
## Examples

::: tp-markup-converter { lite src="/docs/components/map/examples/examples.html" }
:::

<!-- -->
<!-- tp-docgen:dependencies:start -->
## Dependencies

All tp-components and external tools used by this component are loaded automatically by this component if they have not already been loaded by another component.

### Internal

<!--
@tp-dependency tp-base
@summary Shared base class for tp-* components.
-->
<!--
@tp-dependency tp-button
@summary Button component that supports native button and link rendering.
-->
<!--
@tp-dependency tp-callout
@summary Callout component for highlighted contextual content.
-->
<!--
@tp-dependency tp-divider
@summary Visual separator for menus, dropdowns, toolbars, and layouts.
-->
<!--
@tp-dependency tp-fullscreen
@summary Fullscreen controller button.
-->
<!--
@tp-dependency tp-icon-button
@summary Accessible icon button component.
-->
<!--
@tp-dependency tp-radio-list
@summary Transforms a list into a group of radio buttons.
-->
<!--
@tp-dependency tp-textfield
@summary Single-line and automatically growing multiline text field.
-->
<!--
@tp-dependency tp-toolbar
@summary Sticky toolbar with start / center / end sections,
-->
<!--
@tp-dependency tp-xy-plot
@summary XY graph rendering component.
-->

- [`<tp-base>`](#/components/base/index.md) : Shared base class for tp-* components.
- [`<tp-button>`](#/components/button/index.md) : Button component that supports native button and link rendering.
- [`<tp-callout>`](#/components/callout/index.md) : Callout component for highlighted contextual content.
- [`<tp-divider>`](#/components/divider/index.md) : Visual separator for menus, dropdowns, toolbars, and layouts.
- [`<tp-fullscreen>`](#/components/fullscreen/index.md) : Fullscreen controller button.
- [`<tp-icon-button>`](#/components/icon-button/index.md) : Accessible icon button component.
- [`<tp-radio-list>`](#/components/radio-list/index.md) : Transforms a list into a group of radio buttons.
- [`<tp-textfield>`](#/components/textfield/index.md) : Single-line and automatically growing multiline text field.
- [`<tp-toolbar>`](#/components/toolbar/index.md) : Sticky toolbar with start / center / end sections,
- [`<tp-xy-plot>`](#/components/xy-plot/index.md) : XY graph rendering component.

### External

<!--
@credit D3 Geo https://d3js.org/d3-geo
@summary Orthographic projection and spherical geometry for the world globe.
-->
<!--
@credit Leaflet https://leafletjs.com/
@summary Interactive geographic maps.
-->
<!--
@credit OpenStreetMap https://www.openstreetmap.org/copyright
@summary Map tiles and geographic data; attribution required.
-->
<!--
@credit tp-utilities https://www.npmjs.com/package/@tp/tp-utilities
@summary Shared parsers, games and rendering utilities.
-->

- [D3 Geo](https://d3js.org/d3-geo) : Orthographic projection and spherical geometry for the world globe.
- [Leaflet](https://leafletjs.com/) : Interactive geographic maps.
- [OpenStreetMap](https://www.openstreetmap.org/copyright) : Map tiles and geographic data; attribution required.
- [tp-utilities](https://www.npmjs.com/package/@tp/tp-utilities) : Shared parsers, games and rendering utilities.
<!-- tp-docgen:dependencies:end -->
