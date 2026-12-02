// Generates packages/react/src/components/WorldMap/world-data.ts, the precomputed dot grid and
// country positions that WorldMap draws (12.9). Run once, by hand, and commit the output:
//   node packages/react/scripts/world-dots.mjs           fetch the sources and write world-data.ts
//   node packages/react/scripts/world-dots.mjs --ascii   also print the grid as text, to eyeball it
// Nothing here runs in an app or in the build: there is no geo library at runtime, and the source
// GeoJSON is fetched only when this script runs (pinned to a Natural Earth release tag).
//
// Sources (both public domain, https://www.naturalearthdata.com/about/terms-of-use/):
//   land:      Natural Earth 1:110m physical "land" (ne_110m_land), v5.1.2
//   countries: Natural Earth 1:50m cultural "admin 0 countries" (ne_50m_admin_0_countries), v5.1.2.
//              50m, not 110m: 110m leaves out small states such as Singapore, Bahrain and Malta.
//              Each country sits at its LABEL_X / LABEL_Y point, which Natural Earth places inside
//              the main landmass (a true centroid can fall in the sea, or between France and Guiana).
//
// Projection: Miller cylindrical, cropped to 84°N–58°S (no Antarctica, which only adds an empty
// white band for a map of where tenants are). Miller keeps Europe readable without Mercator's
// polar blow-up. The grid is even in projected space: 180 columns of 2° longitude, and rows at the
// same spacing in projected y, so dots are evenly spaced on screen.
import { writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const TAG = 'v5.1.2';
const BASE = `https://raw.githubusercontent.com/nvkelso/natural-earth-vector/${TAG}/geojson`;
const LAND_URL = `${BASE}/ne_110m_land.geojson`;
const COUNTRIES_URL = `${BASE}/ne_50m_admin_0_countries.geojson`;

const COLS = 180; // 2° of longitude each
const CELL = 4; // viewBox units between dot centres
const NORTH = 84;
const SOUTH = -58;

const rad = (d) => (d * Math.PI) / 180;
const millerY = (lat) => 1.25 * Math.log(Math.tan(Math.PI / 4 + 0.4 * rad(lat)));
const millerLat = (y) => ((Math.atan(Math.exp(y / 1.25)) - Math.PI / 4) / 0.4) * (180 / Math.PI);

const step = (2 * Math.PI) / COLS; // projected units per column (and per row)
const yTop = millerY(NORTH);
const ROWS = Math.floor((yTop - millerY(SOUTH)) / step);
const WIDTH = COLS * CELL;
const HEIGHT = ROWS * CELL;

/** lon/lat → viewBox x/y (the same mapping the grid uses: cell centres at (c + 0.5) * CELL). */
const project = (lon, lat) => [((lon + 180) / 360) * WIDTH, ((yTop - millerY(lat)) / step) * CELL];

async function get(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${url}: ${res.status}`);
  return res.json();
}

/* ── Land mask ─────────────────────────────────────────────────────────────── */

function rings(geometry) {
  if (geometry.type === 'Polygon') return [geometry.coordinates];
  if (geometry.type === 'MultiPolygon') return geometry.coordinates;
  return [];
}

function inRing(lon, lat, ring) {
  let inside = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const [xi, yi] = ring[i];
    const [xj, yj] = ring[j];
    if (yi > lat !== yj > lat && lon < ((xj - xi) * (lat - yi)) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
}

function landTester(land) {
  const polys = land.features.flatMap((f) => rings(f.geometry)).map((poly) => {
    const xs = poly[0].map((p) => p[0]);
    const ys = poly[0].map((p) => p[1]);
    return { poly, box: [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)] };
  });
  return (lon, lat) =>
    polys.some(({ poly, box }) =>
      lon >= box[0] && lon <= box[2] && lat >= box[1] && lat <= box[3] &&
      inRing(lon, lat, poly[0]) && !poly.slice(1).some((hole) => inRing(lon, lat, hole)),
    );
}

/* ── Encoding ──────────────────────────────────────────────────────────────── */

// Run lengths over the grid, row by row, alternating sea and land (sea first). One character per
// run; a run longer than the alphabet is split by an empty run of the other kind.
const ALPHABET = '0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ-_';
const MAX = ALPHABET.length - 1;

function encodeRuns(cells) {
  let out = '';
  let kind = false;
  let i = 0;
  while (i < cells.length) {
    let n = 0;
    while (i + n < cells.length && cells[i + n] === kind) n++;
    i += n;
    while (n > MAX) {
      out += ALPHABET[MAX] + ALPHABET[0];
      n -= MAX;
    }
    out += ALPHABET[n];
    kind = !kind;
  }
  return out;
}

/* ── Main ──────────────────────────────────────────────────────────────────── */

const [land, countries] = await Promise.all([get(LAND_URL), get(COUNTRIES_URL)]);
const isLand = landTester(land);

// A cell is land when its centre is, or when at least two of four points around the centre are:
// small islands (Japan, New Zealand, the UK) keep a dot without fattening every coast.
const cells = [];
for (let r = 0; r < ROWS; r++) {
  const yc = yTop - (r + 0.5) * step;
  const lat = millerLat(yc);
  const latN = millerLat(yc + step / 4);
  const latS = millerLat(yc - step / 4);
  for (let c = 0; c < COLS; c++) {
    const lon = -180 + (c + 0.5) * 2;
    const hits = [isLand(lon - 0.5, latN), isLand(lon + 0.5, latN), isLand(lon - 0.5, latS), isLand(lon + 0.5, latS)];
    cells.push(isLand(lon, lat) || hits.filter(Boolean).length >= 2);
  }
}

// One position per ISO 3166-1 alpha-2 code. ISO_A2_EH fills the codes ISO_A2 leaves as -99
// (France, Norway, Kosovo). Where two features share a code (Australia and the Ashmore and
// Cartier Islands), the more populous one wins.
const byCode = new Map();
for (const { properties: p } of countries.features) {
  const code = /^[A-Z]{2}$/.test(p.ISO_A2_EH) ? p.ISO_A2_EH : /^[A-Z]{2}$/.test(p.ISO_A2) ? p.ISO_A2 : null;
  if (!code) continue; // disputed areas with no code (Somaliland, N. Cyprus, Siachen)
  const prev = byCode.get(code);
  if (prev && prev.POP_EST >= p.POP_EST) continue;
  byCode.set(code, p);
}
// Antarctica (AQ) is off the cropped map, so it has no position and is ignored like an unknown code.
const centroids = [...byCode.entries()]
  .filter(([, p]) => p.LABEL_Y >= SOUTH && p.LABEL_Y <= NORTH)
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([code, p]) => {
    const [x, y] = project(p.LABEL_X, p.LABEL_Y);
    return `${code}${Math.round(x)} ${Math.round(y)}`;
  })
  .join('');

const out = `// Generated by packages/react/scripts/world-dots.mjs (12.9). Do not edit; rerun the script.
//
// Land: Natural Earth 1:110m land (ne_110m_land), ${TAG}. Countries: Natural Earth 1:50m admin 0
// countries (ne_50m_admin_0_countries), ${TAG}, at each country's LABEL_X / LABEL_Y point.
// Natural Earth is in the public domain: https://www.naturalearthdata.com/about/terms-of-use/
//
// Miller cylindrical projection, 84°N to 58°S (Antarctica cropped). ${COLS} columns × ${ROWS} rows,
// ${CELL} viewBox units apart: the map's viewBox is 0 0 ${WIDTH} ${HEIGHT}.

export const COLS = ${COLS};
export const ROWS = ${ROWS};
export const CELL = ${CELL};

/** Run lengths over the grid, row by row, sea and land in turn (sea first), one character each in RUN_ALPHABET. */
export const RUN_ALPHABET = '${ALPHABET}';
export const LAND = '${encodeRuns(cells)}';

/** Each country's ISO 3166-1 alpha-2 code, then its viewBox x and y, back to back: "…SG568 227SH…". */
export const CENTROIDS = '${centroids}';
`;

const target = join(dirname(fileURLToPath(import.meta.url)), '../src/components/WorldMap/world-data.ts');
writeFileSync(target, out);
console.log(`${ROWS}×${COLS} grid, ${cells.filter(Boolean).length} land dots, ${centroids.match(/[A-Z]{2}/g).length} countries → ${target}`);

if (process.argv.includes('--ascii')) {
  for (let r = 0; r < ROWS; r++) console.log(cells.slice(r * COLS, (r + 1) * COLS).map((l) => (l ? '•' : ' ')).join(''));
}
