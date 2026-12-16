/**
 * Regenerate the world and five companion maps from the same public-domain Natural Earth
 * 1:50m release as the original Europe exercise. Run with Node and a local
 * copy of https://github.com/nvkelso/natural-earth-vector/blob/master/geojson/ne_50m_admin_0_countries.geojson
 * as the first argument. This is an offline maintenance step, not a build hook.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';

const bytes = readFileSync(process.argv[2]);
const sha = createHash('sha1').update(`blob ${bytes.length}\0`).update(bytes).digest('hex');
if (sha !== '9d99f26dc470fcdbd08b062c813005acbdf73ccb') throw new Error('Unexpected Natural Earth release. Review regional groupings before updating.');
const regions = { world: new Map(), africa: new Map(), america: new Map(), asia: new Map(), oceania: new Map(), 'middle-east': new Map() };
const middleEast = new Set('BH CY EG IR IQ IL JO KW LB OM PS QA SA SY TR AE YE'.split(' '));
const round = value => Math.round(value * 1000) / 1000;

// Limit mainland Russia to the eastern part of the map at 56° E.
// The source mainland ring crosses this meridian exactly twice.
function eastOfCut(ring) {
  const output = [];
  let previous = ring.at(-1);
  for (const point of ring) {
    const [x,y] = point;
    const [a,b] = previous;
    if ((x < 56) !== (a < 56)) output.push([56, b + (y-b)*(56-a)/(x-a)]);
    if (x >= 56) output.push(point);
    previous = point;
  }
  if (output.length) output.push(output[0]);
  return output;
}

function add(region, id, polygon) {
  const groups = regions[region];
  if (!groups.has(id)) groups.set(id, []);
  groups.get(id).push(polygon.map(ring => ring.map(([x,y]) => [round(x),round(y)])));
}

for (const {properties, geometry} of JSON.parse(bytes).features) {
  const {CONTINENT: continent, ADMIN: name, ISO_A2_EH: code} = properties;
  const id = name === 'Northern Cyprus' ? 'CY' : name === 'Somaliland' ? 'SO' : code;
  const polygons = geometry.type === 'Polygon' ? [geometry.coordinates] : geometry.coordinates;
  for (const polygon of polygons) {
    // Use the full source polygons, never the clipped or overlapping regional extracts.
    // Keep the source identifier for the disputed area without an ISO code.
    add('world', id === '-99' ? properties.ADM0_A3 : id, polygon);
    if (id === '-99') continue;
    const [[ [x,y] ]] = polygon;
    if (id === 'FR') {
      if (x < -50) add('america', y < 10 ? 'GF' : y < 15 ? 'MQ' : 'GP', polygon);
      if (x > 40) add('africa', x < 50 ? 'YT' : 'RE', polygon);
    }
    if (middleEast.has(id)) add('middle-east', id, polygon);
    if (continent === 'Africa' || ['MU','SC','SH'].includes(id)) add('africa', id, polygon);
    if (continent.endsWith(' America')) add('america', id, polygon);
    if (continent === 'Oceania') add('oceania', id, polygon);
    if ((continent === 'Asia' && id !== 'AU') || id === 'MV') add('asia', id, polygon);
    if (id === 'RU') {
      if (x < 0 || polygon[0].every(([lon]) => lon >= 56)) add('asia', id, polygon);
      else if (polygon[0].some(([lon]) => lon >= 56)) add('asia', id, polygon.map(eastOfCut).filter(ring => ring.length));
    }
  }
}

for (const [region, groups] of Object.entries(regions)) {
  const features = Array.from(groups, ([id, coordinates]) => ({
    type: 'Feature', id, properties: {}, geometry: { type: 'MultiPolygon', coordinates }
  }));
  const source = `Natural Earth 1:50m Admin 0 Countries, nvkelso/natural-earth-vector geojson/ne_50m_admin_0_countries.geojson (blob ${sha}). Regional selection: ${region}. Coordinates rounded to 0.001 degrees.`;
  const file = new URL(`../src/components/map/basemaps/${region}.geojson`, import.meta.url);
  writeFileSync(file, JSON.stringify({ type: 'FeatureCollection', source, features })+'\n');
  console.log(region, features.length);
}
