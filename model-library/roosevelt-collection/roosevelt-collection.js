/*
 * Roosevelt Collection, 150 W. Roosevelt Rd., South Loop: the open-air shopping centre with lofts (opened 2010) on the
 * north side of Roosevelt Road between Wells Street and the old railroad diagonal west of Clark Street. Two long wings of
 * shops (two levels) with a 10-storey loft building on each (Lofts at Roosevelt Collection West and East), joined at the
 * north end by a block holding the AMC Roosevelt Collection 16 cinema, all standing on a parking podium whose roof is the
 * centre's "street": Delano Court, a drop-off loop round a long lawn and gardens, level with the Roosevelt Road viaduct.
 * Only Phase 1 was built; the taller towers once proposed for the site were not (none stand there in the 2022 LiDAR).
 *
 * Coordinates: local metres round ROOSEVELT_COLLECTION_CENTRE, x east, y up, z south; the builder places the group at the
 * centre's offset from `origin` (the film's origin by default). y = 0 is the grade of Wells Street and 11th Street beside
 * the site, 180.66 m NAVD88 (median LiDAR bare earth on the streets round it).
 *
 * MEASURED
 *   - Footprints: OpenStreetMap (2026-12-04): way 185528583 (the shops, 5 levels), relation 20270753 (Lofts West, 10
 *     levels), way 1483956902 (Lofts East, 10 levels), ways 401086004 and 401086007 (the pavilions), the Delano Court
 *     ways, gardens 1483956912, 1483956952, 1292665711 and playground 401085982. Simplified by hand (within about 1 m).
 *   - Heights, 2022 Cook County LiDAR above 180.66 m: the deck 8.4 m; the shops' outer ranges 20 m; the north block 25 m,
 *     the cinema 27.6 m; the lofts 40 m; the set-back upper boxes 45.6 m; the ground along Wells St 0.
 *   - Roofs, traced from the 2025 county aerial: sedum fields, lawns, terraces, 32 air handlers, cooling plant, curbs, the
 *     cinema's west and south edges, the upper boxes' plans; and the deck's crosswalks, lawns, pools, ramp and beds.
 * FROM PHOTOS (2017 and 2026; roosevelt-collection.md)
 *   - Seven loft floors over two shop floors; brick window bays with limestone lintels between recessed balcony bays under
 *     dark red canopies; glass south ends and middle bays; shop piers in brick (east) and limestone (west).
 *   - Gray corrugated metal with louver strips on Wells St and by the tracks, over a concrete podium; white fins; the
 *     cinema's glass lobby, the red, maroon, gray and white walls beside it.
 * ASSUMED
 *   - Shop floors 10.25 m together, loft floors 3.05 m, balcony depth 1.5 m, the order of bays along each wall, where the
 *     fins and panels stand, the lofts' outer walls (as the avenue side), the avenue's east wall north of the lofts and
 *     the 11th St wall (plain metal), awning places, light aging.
 *   - Trees, hedges, planters, lamps, cars, roof vents, patio dividers, the ramp's trellis and the circle's five light
 *     masts are plausible placings. No signs, logos or names: banners and fascias are plain.
 *   - The podium is drawn from street grade to the deck all round, also along Roosevelt Rd, where the film's viaduct model
 *     covers it. Cars park along the drive only; there is no surface lot to turn off.
 *
 * Sources: model-library/roosevelt-collection/roosevelt-collection.md. Counts (tools/model-views.mjs --check): about 40,000
 * triangles with the trees' instances, 37 materials, one mesh per material, canvas textures of 1024 px or less; builds in
 * about 35 ms.
 */
export const ROOSEVELT_COLLECTION_CENTRE = [-87.63262, 41.8687];
const FILM_ORIGIN = [-87.620063, 41.863968];
const KX = 111320 * Math.cos(ROOSEVELT_COLLECTION_CENTRE[1] * Math.PI / 180), KZ = 111070;
export const ROOSEVELT_COLLECTION_GROUND_NAVD88 = 180.66;
const DECK = 8.4, STORE = 5.6, PARAPET = 0.9;

// ---------- footprints, local metres [x, z] round the centre (OSM, simplified) ----------
const BASE = [[-57.7, 133.6], [-58.2, 114.3], [-59.2, 68.8], [-59.6, 53], [-60.2, 14], [-60.5, -6.4], [-61.5, -44.9], [-62.1, -69],
  [-62.8, -96], [-24.5, -96.7], [-24.7, -124], [1.7, -124.5], [38, -125.4], [39.3, -116.2], [43.5, -86.1], [48.5, -50.5], [53.8, -12.9],
  [56.7, 7.5], [62.1, 44.7], [64.8, 63.2], [68.1, 86.3], [71.8, 112.3], [74.4, 131.1]];
const NORTH = [[-21.6, -3], [-21.85, -13], [-22.4, -36], [-23, -59.8], [-25.1, -61.8], [-26.9, -64.4], [-28.3, -67.9], [-29.1, -71.7], [-29.1, -75.5], [-28.6, -79.2],
  [-26.9, -83.1], [-23.7, -86.6], [-21.6, -89.8], [-17.5, -92.6], [-13.1, -93.9], [-9, -94.4], [-3.5, -94.1], [1, -92.2], [3.1, -90.5],
  [5.3, -88.4], [8.3, -85], [10.1, -81.3], [11.3, -76.9], [11.5, -73.4], [10.9, -68.4], [10.2, -65.9], [8.6, -62.8], [12, -38.8],
  [16.3, -7.7], [53.8, -12.9], [48.5, -50.5], [46, -68.4], [43.5, -86.1], [39.3, -116.2], [38, -125.4], [1.7, -124.5],
  [-24.7, -124], [-24.5, -96.7], [-62.8, -96], [-62.1, -69], [-61.5, -44.9], [-60.5, -6.4], [-60.4, -3]];
const CINEMA = [[0, -124.47], [1.7, -124.5], [38, -125.4], [39.3, -116.2], [43.5, -86.1], [44.93, -76], [11.5, -73.4], [11.3, -76.9], [10.1, -81.3], [8.3, -85], [5.3, -88.4], [3.1, -90.5]];
const WEST_LOW = [[-21.6, -3], [-60.4, -3], [-60.3, 5], [-60.2, 14], [-59.8, 33.2], [-59.6, 53], [-59.2, 68.8], [-58.2, 114.3], [-45.7, 113.9],
  [-46.6, 69], [-52.4, 69], [-53, 50.3], [-44, 50], [-44.2, 36.9], [-44.9, 4.7], [-24.9, 4.3], [-21.4, 4.3]];
const EAST_LOW = [[16.3, -7.7], [53.8, -12.9], [56.7, 7.5], [62.1, 44.7], [64.8, 63.2], [68.1, 86.3], [70, 99.7], [71.8, 112.3], [59.5, 114], [52, 61],
  [55.5, 60.4], [53.1, 46], [52.4, 41.7], [46.4, 42.3], [41.7, 9.7], [39.9, -2.5], [20.1, 0.2], [17.3, 0.5]];
const WEST_LOFTS = [[-46.6, 69], [-52.4, 69], [-53, 50.3], [-44, 50], [-44.2, 36.9], [-44.9, 4.7], [-24.9, 4.3], [-24.2, 36.5], [-23.97, 50.3], [-23.8, 60.6],
  [-29.5, 60.8], [-29.3, 68.3], [-27.1, 68.3], [-26.8, 85.9], [-26.33, 108], [-26.1, 118.5], [-26.3, 123.6], [-27.2, 127.8], [-28.4, 132.9], [-57.7, 133.6],
  [-57.9, 127.7], [-58.2, 114.3], [-45.7, 113.9]];
const EAST_LOFTS = [[20.1, 0.2], [39.9, -2.5], [41.7, 9.7], [46.4, 42.3], [52.4, 41.7], [53.1, 46], [55.5, 60.4], [52, 61], [59.5, 114], [71.8, 112.3],
  [74.4, 131.1], [45.8, 131.6], [42.2, 124.2], [40.7, 118.1], [39.3, 108.5], [37.4, 94.8], [36.2, 86.2], [35, 76.7], [34, 72.4], [32.7, 62.9],
  [35.5, 62.6], [34.4, 55.7], [27.5, 56.6], [26.9, 51.9], [26.2, 46.6], [24.8, 36.2], [21.7, 12.5]];
const WEST_TALL = [[-52, 50.9], [-30, 50.9], [-30, 67.8], [-51.6, 68.4]];
const EAST_TALL = [[35.2, 45.6], [52, 43.2], [54.6, 59.9], [36.5, 62]];
const PAVILIONS = [[[-1.9, 80.5], [11.1, 80.5], [11.1, 85.1], [-1.9, 85.1]],
  [[-12.8, -67.3], [-8.9, -67.5], [-8.8, -66.5], [-5.5, -67.3], [-4.3, -68], [-2, -52.1], [-12.5, -51.2]]];
// Delano Court, the drop-off loop on the deck: from its east arm at Roosevelt Rd, round the north circle, to its west arm
const LOOP = [[10.2, 132.5], [10.1, 129.5], [9.8, 115.8], [10.7, 110.1], [12.7, 106.3], [17.2, 101], [21.2, 97.3], [22.3, 92.2], [22.7, 88.3],
  [22.3, 84.8], [18.8, 61.8], [11.2, 9.4], [11, 2.3], [1.4, -63.4], [3.3, -70.6], [3.4, -75], [1.9, -80.6], [-1.6, -83.8], [-5.6, -86],
  [-10.5, -86.2], [-16.2, -84.1], [-19.3, -80.8], [-20.9, -76.5], [-20.7, -72.2], [-19.8, -68.2], [-17.5, -64.7], [-16.6, -61.1], [-16.6, -49],
  [-15.3, 2.9], [-14.8, 10.2], [-13.6, 64.2], [-12.6, 92.3], [-11.7, 95.4], [-8.6, 101.3], [-5.6, 108.1], [-2.9, 115.7], [-1.7, 122.9], [-1.6, 132.5]];
const GARDENS = [
  [[0.5, -47.4], [-12.9, -47.1], [-12.6, -15], [-12.2, 0.3], [-8.2, -1.5], [-8.5, -20.6], [0.4, -20.7], [1.1, -2.6], [4, -1.3], [6.3, -3.2], [5.2, -13.2], [3.7, -16]],
  [[-8.1, 8.4], [-6.5, 10.8], [-2.2, 10.1], [2.2, 10.7], [4.7, 9.3], [4.7, 8.2]],
  [[3.6, 127.4], [6.5, 127.6], [6, 109.8], [7.4, 105.4], [-0.2, 104.6], [-1.2, 106.4], [1.1, 112.6], [3.2, 119.3]]];
const PLAYGROUND = [[-1.9, 34.8], [3, 28.1], [5.1, 20.7], [5.1, 17.6], [3.1, 13.9], [-1.1, 11.7], [-4, 11.9], [-6.9, 15.9], [-6, 20.7], [-2.6, 23.2],
  [-1.2, 23.6], [-2.9, 28.2], [-2.4, 33.6]];
// ---------- roofs, traced from the 2025 county aerial (metres; private/pack/ortho.jpg) ----------
const SEDUM = [[[-60.4, -93.6], [-44.4, -93.6], [-44.4, -76.7], [-60.4, -76.7]],
  [[-41.9, -94], [-35, -94], [-35, -77], [-41.9, -77]],
  [[-59.7, -70.8], [-47.6, -70.8], [-47.6, -56.5], [-59.7, -56.5]],
  [[-45.5, -74.6], [-35, -74.6], [-35, -69], [-45.5, -69]],
  [[-45.5, -66.6], [-33.8, -66.6], [-33.8, -53.5], [-45.5, -53.5]],
  [[-59.1, -47], [-44.4, -47], [-44.4, -32], [-59.1, -32]],
  [[-40.6, -47.2], [-25.3, -47.2], [-25.3, -31.2], [-40.6, -31.2]],
  [[-58.7, -24], [-42.2, -24], [-42.2, -13.3], [-58.7, -13.3]],
  [[-40.1, -25.6], [-25, -25.6], [-25, -13.9], [-40.1, -13.9]],
  [[-57.9, -11.5], [-24.6, -11.5], [-24.6, -5.1], [-57.9, -5.1]],
  [[-23.8, -121.6], [-18.3, -121.6], [-18.3, -113.6], [-23.8, -113.6]],
  [[-15.9, -120.9], [-9.3, -120.9], [-9.3, -114.5], [-15.9, -114.5]],
  [[-6.6, -121.3], [-0.4, -121.3], [-0.4, -115.4], [-6.6, -115.4]],
  [[-23.1, -104.4], [-16.5, -104.4], [-16.5, -92.9], [-23.1, -92.9]],
  [[-14.2, -105.7], [-7.5, -105.7], [-7.5, -96], [-14.2, -96]],
  [[-5, -106.6], [2.5, -106.6], [2.5, -94.6], [-5, -94.6]],
  [[8.6, -121.6], [18.6, -122.6], [21.3, -101], [10.8, -99.7]],
  [[21.1, -121.9], [34.9, -122.7], [38.4, -103.7], [23.7, -101.8]],
  [[11, -98.2], [21.9, -99.3], [24.4, -82.1], [13, -80.7]],
  [[24.1, -99.7], [38.6, -101.5], [41.4, -84.5], [26.6, -82.3]],
  [[12.8, -69.5], [29.4, -71.9], [30.2, -57.6], [20.8, -56.6]],
  [[32.1, -72.2], [42.9, -73.8], [43.9, -65], [32.8, -63]],
  [[12.8, -51.4], [28.5, -53.5], [30.6, -37.3], [15, -34.8]],
  [[32.4, -54.4], [46.3, -56.1], [47.7, -40.3], [34.4, -38.5]],
  [[16.5, -29.2], [32.1, -31.6], [33, -24.2], [17.2, -22]],
  [[17.7, -19.8], [33.5, -21.9], [34.6, -11.2], [19.1, -9.3]],
  [[34.1, -32.3], [49, -34.2], [51.3, -14.7], [36.8, -12.3]]];
const SEDUM_LOW = [[[-58, 6.9], [-50.1, 6.9], [-50.1, 39.7], [-58, 39.7]],
  [[-56.2, 73.8], [-50.9, 73.8], [-50.9, 105.9], [-56.2, 105.9]]];
const LAWN_LOW = [[[47.7, 1.1], [55.5, 1.1], [62.1, 40.2], [53.7, 40.8]],
  [[55.5, 41.8], [59.3, 41.3], [62.6, 57.9], [57.3, 58.7]],
  [[59.8, 60.9], [64.5, 60.5], [70.4, 104.5], [65.2, 104.1]]];
const SEDUM_TOP = [[[-42.4, 31.2], [-39.9, 31.2], [-39.9, 47.8], [-42.4, 47.8]],
  [[-39.4, 32.5], [-32.9, 32.5], [-32.9, 36.3], [-39.4, 36.3]],
  [[-28.9, 30.5], [-24.8, 30.5], [-24.8, 36.3], [-28.9, 36.3]],
  [[-32.7, 46.4], [-24.6, 46.4], [-24.6, 50.4], [-32.7, 50.4]],
  [[26.6, 21], [29.4, 20.8], [32.4, 44], [29.6, 44.9]],
  [[35.2, 21], [43.5, 20.8], [44.3, 29.1], [35.7, 29.8]]];
const TERRACES = [[[-39, 38.4], [-24.9, 38.4], [-24.9, 45.4], [-39, 45.4]],
  [[32.4, 32.4], [45.2, 31], [46.5, 39.6], [33.5, 41]]];
const RTUS = [[-18.5, -109.5], [-11.6, -109.8], [-6.1, -110.5], [-1.1, -110.9], [5.3, -115.8], [7.5, -101.2], [8.6, -94.3], [18, -77.4], [24, -78.2], [31.7, -79.6], [39.9, -80.7], [17.2, -64.3], [17.7, -56.8], [34.9, -61.5], [42.8, -62.3], [-32.8, -88.9], [-32.4, -81.3], [-57.3, -73.5], [-49.4, -74.1], [-32.2, -67], [-31.7, -59.8], [-57.2, -53.2], [-49.8, -53.6], [-31.6, -52.4], [-56.3, -27.8], [-48.2, -28.4], [-37.8, -28.1], [-26.4, -28.8], [20.1, -33.1], [28.5, -34.2], [38, -35.7], [46.5, -37]];
// lofts' plant [x, z, width, depth, height]
const PLANT = [[-33, 15.2, 3.6, 6.5, 2.6], [-38.3, 20, 2.6, 4.8, 1.8], [-40.7, 74.5, 5, 5.6, 3.6], [-31.7, 74.2, 5.2, 5.6, 3.6], [-39.6, 126.3, 4.8, 2.6, 2],
  [31.7, 9.7, 4.4, 5.8, 2.6], [37.3, 13.2, 2.4, 5, 1.8], [41.4, 76.8, 5, 5.8, 3.6], [50.7, 75.9, 5, 5.8, 3.6], [56.6, 122.5, 5, 2.8, 2]];

// the city layer's boxes this replaces (assets/city-wide.js `i`): the shops (1082), the lofts (10351 East, 10700 West),
// OSM's shop units (10352-10374) and the two pavilions (7979, 7980). Their bbox centres all fall inside BASE.
export const ROOSEVELT_COLLECTION_CITY_BOXES = [1082, 10351, 10700, 7979, 7980, ...Array.from({ length: 23 }, (_, k) => 10352 + k)];

const toLonLat = ([x, z]) => [ROOSEVELT_COLLECTION_CENTRE[0] + x / KX, ROOSEVELT_COLLECTION_CENTRE[1] - z / KZ];
export const ROOSEVELT_COLLECTION_BBOX = (() => {         // [W, S, E, N]
  const ll = BASE.map(toLonLat), lons = ll.map((p) => p[0]), lats = ll.map((p) => p[1]);
  return [Math.min(...lons), Math.min(...lats), Math.max(...lons), Math.max(...lats)].map((v) => +v.toFixed(6));
})();
const offset = (origin) => {
  const k = 111320 * Math.cos(origin[1] * Math.PI / 180);
  return [(ROOSEVELT_COLLECTION_CENTRE[0] - origin[0]) * k, (origin[1] - ROOSEVELT_COLLECTION_CENTRE[1]) * KZ];
};
const ring = (poly, origin) => { const [ox, oz] = offset(origin); const r = poly.flatMap(([x, z]) => [x + ox, z + oz]); return [...r, r[0], r[1]]; };
// The site, as closed rings of local metres [x, z, ...] round origin: clears the city layer's boxes (by bbox centre) and trees
export function rooseveltCollectionSite(origin = FILM_ORIGIN) {
  return [ring(BASE, origin)];
}
// The buildings this replaces on the basemap (OSM 185528583, relation 20270753, 1483956902, the shop units and pavilions
// inside them), as one closed ring of local metres [x, z, ...] round origin: every one of them lies inside it
export function rooseveltCollectionBuildingFootprints(origin = ROOSEVELT_COLLECTION_CENTRE) {
  return [ring(BASE, origin)];
}

// ---------- textures (canvas, seeded) ----------
const rng = (seed) => () => { seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
function canvasTex(THREE, w, h, draw) {
  if (typeof document === "undefined") return null;
  const c = document.createElement("canvas"); c.width = w; c.height = h;
  draw(c.getContext("2d"), w, h);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  return t;
}
// each texture: [metres wide, metres tall, draw(g, w, h, px per metre, random)]; the canvas's bottom is the band's bottom
const FLOOR = 3.05, FLOORS = 7, LOFT0 = 18.65, ROOF = 40;              // seven loft floors over two of shops (photos)
const grime = (g, w, h, r, n, a) => { for (let i = 0; i < n; i++) { const x = r() * w, y = r() * h; g.fillStyle = r() < 0.6 ? "rgba(40,30,25," + a * r() + ")" : "rgba(255,245,230," + a * r() + ")"; g.fillRect(x, y, (0.02 + r() * 0.05) * w, (0.01 + r() * 0.06) * h); } };
const pane = (g, x, y, w, h, s, r, frame = "#29323a") => {                 // a loft window: dark frame, tinted panes, blinds
  g.fillStyle = frame; g.fillRect(x, y, w, h);
  const n = Math.max(2, Math.round(w / (1.1 * s))), pw = w / n, f = 0.07 * s;
  for (let i = 0; i < n; i++) {
    g.fillStyle = ["#6f8d9c", "#5b7889", "#7e9aa6", "#4d6473"][Math.floor(r() * 4)]; g.fillRect(x + i * pw + f, y + f, pw - 2 * f, h - 2 * f);
    if (r() < 0.4) { g.fillStyle = "rgba(214,222,214,0.75)"; g.fillRect(x + i * pw + f, y + f, pw - 2 * f, (0.2 + r() * 0.7) * (h - 2 * f)); }
    g.fillStyle = frame; g.fillRect(x + i * pw, y + h * 0.7, pw, f);
  }
};
const shop = (pier, cap) => [12.8, LOFT0 - DECK, (g, w, h, s, r) => {       // two shop floors between piers
  g.fillStyle = pier; g.fillRect(0, 0, w, h); grime(g, w, h, r, 120, 0.12);
  const Y = (m) => h - m * s;
  for (let b = 0; b < 2; b++) {
    const x = (b * 6.4 + 0.6) * s, ww = 5.2 * s;
    g.fillStyle = "#23292e"; g.fillRect(x, Y(4.6), ww, 4.3 * s);
    for (let i = 0; i < 4; i++) { g.fillStyle = r() < 0.35 ? "#c9a765" : r() < 0.5 ? "#8799a2" : "#566a76"; g.fillRect(x + (i * 1.3 + 0.07) * s, Y(4.45), 1.16 * s, 3.9 * s); }
    g.fillStyle = "#3f474d"; g.fillRect(x, Y(5.6), ww, 0.95 * s);        // sign band, unlettered
    pane(g, x, Y(9.3), ww, 3.5 * s, s, r, "#9aa2a6");
    g.fillStyle = cap; g.fillRect(x - 0.3 * s, Y(9.75), ww + 0.6 * s, 0.45 * s);
  }
  g.fillStyle = cap; g.fillRect(0, Y(0.9), w, 0.12 * s); g.fillRect(0, 0, w, 0.3 * s);
}];
const louvre = (g, x, y, w, h, s) => { g.fillStyle = "#565b61"; g.fillRect(x, y, w, h); g.fillStyle = "#3f4449"; for (let k = 0; k < h; k += 0.22 * s) g.fillRect(x, y + k, w, 0.1 * s); g.fillStyle = "#7b8086"; for (let k = 0; k < w; k += 2 * s) g.fillRect(x + k, y, 0.1 * s, h); };
const ribs = (g, w, h, s, step, c) => { g.fillStyle = c; for (let y = 0; y < h; y += step * s) g.fillRect(0, y, w, step * 0.35 * s); };
const TEX = {
  shopBrick: shop("#83503f", "#cfc6b3"), shopLime: shop("#c9c0ae", "#dad3c4"),
  store: [12, STORE, (g, w, h, s, r) => {                       // plain storefront glass under a fascia (north blocks, pavilions)
    g.fillStyle = "#cfd2d2"; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 8; i++) { g.fillStyle = r() < 0.25 ? "#c2a05f" : r() < 0.5 ? "#71858f" : "#4a5c67"; g.fillRect((i * 1.5 + 0.06) * s, h - 4.2 * s, 1.38 * s, 4 * s); }
    g.fillStyle = "#83888b"; g.fillRect(0, h - 0.2 * s, w, 0.2 * s);
  }],
  windows: [8, FLOOR * FLOORS, (g, w, h, s, r) => {             // red-brown brick, limestone lintels and sills: 2 bays, 7 floors
    g.fillStyle = "#80503f"; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 2600; i++) { g.fillStyle = r() < 0.55 ? "rgba(70,28,18,0.22)" : "rgba(196,120,92,0.16)"; g.fillRect(r() * w, r() * h, 0.4 * s, 0.1 * s); }
    for (let f = 0; f < FLOORS; f++) for (let b = 0; b < 2; b++) {
      const x = (b * 4 + 0.6) * s, y = h - (f * FLOOR + 2.75) * s;
      g.fillStyle = "#c9bfac"; g.fillRect(x - 0.12 * s, y - 0.24 * s, 3.04 * s, 0.24 * s); g.fillRect(x - 0.12 * s, y + 2.05 * s, 3.04 * s, 0.16 * s);
      pane(g, x, y, 2.8 * s, 2.05 * s, s, r);
    }
    grime(g, w, h, r, 60, 0.08);
  }],
  recess: [4, FLOOR, (g, w, h, s) => {                          // the back of a balcony: brick, a glazed door and window
    g.fillStyle = "#64402f"; g.fillRect(0, 0, w, h); g.fillStyle = "#262e35"; g.fillRect(0.5 * s, h - 2.5 * s, 3 * s, 2.5 * s);
    g.fillStyle = "#566c79"; for (let i = 0; i < 3; i++) g.fillRect((0.57 + i) * s, h - 2.42 * s, 0.86 * s, 2.3 * s);
  }],
  curtain: [9, ROOF + 1 - DECK, (g, w, h, s, r) => {            // the glass ends and middle bays: silver spandrels, blue-green glass
    g.fillStyle = "#a7b2b6"; g.fillRect(0, 0, w, h);
    const Y = (m) => h - m * s, row = (y0, hh) => { for (let i = 0; i < 6; i++) { g.fillStyle = ["#7fa3ab", "#6b919d", "#8fb1b4", "#5c8291", "#a9c2bf"][Math.floor(r() * 5)]; g.fillRect((i * 1.5 + 0.06) * s, Y(y0 + hh), 1.38 * s, hh * s); } };
    row(0.3, 4.2); row(5.9, 3.6);
    for (let f = 0; f < FLOORS; f++) { row(LOFT0 - DECK + f * FLOOR + 0.55, 1.55); row(LOFT0 - DECK + f * FLOOR + 2.16, 0.45); }
  }],
  metalLow: [27, 20.9 - DECK, (g, w, h, s, r) => {              // the outer shop ranges: grey corrugated metal, louvre strips
    g.fillStyle = "#8b9096"; g.fillRect(0, 0, w, h); ribs(g, w, h, s, 0.42, "#757a81");
    g.fillStyle = "#7f8288"; g.fillRect(9.2 * s, 0, 8.8 * s, h); g.fillStyle = "#696d74"; for (let y = 0; y < h; y += 0.42 * s) g.fillRect(9.2 * s, y, 8.8 * s, 0.15 * s);
    louvre(g, 0.6 * s, 1.6 * s, w - 1.2 * s, 1.25 * s, s); louvre(g, 0.6 * s, 7 * s, w - 1.2 * s, 1.3 * s, s);
    g.fillStyle = "#4c5157"; for (const x of [0, 9.1, 18]) g.fillRect(x * s, 0, 0.14 * s, h);
    for (let i = 0; i < 4; i++) { g.fillStyle = "#c3cacd"; g.fillRect((20.5 + i * 1.1) * s, 4.1 * s, 0.75 * s, 1.9 * s); g.fillStyle = "#5e7380"; g.fillRect((20.6 + i * 1.1) * s, 4.2 * s, 0.55 * s, 1.7 * s); }
    for (let i = 0; i < 30; i++) { g.fillStyle = "rgba(50,46,42," + 0.1 * r() + ")"; g.fillRect(r() * w, r() * h * 0.5, 0.25 * s, 5 * s); }
  }],
  metalTall: [30, 25.9 - DECK, (g, w, h, s, r) => {             // the north block: lighter grey panels under a white band
    g.fillStyle = "#9b9fa4"; g.fillRect(0, 0, w, h); ribs(g, w, h, s, 0.42, "#868a90");
    g.fillStyle = "#d3d5d6"; g.fillRect(0, 0, w, 3.6 * s); ribs(g, w, 3.6 * s, s, 0.42, "#c3c6c8");
    louvre(g, 1 * s, h - 4.6 * s, w - 2 * s, 1.2 * s, s);
    g.fillStyle = "#6d7278"; for (const x of [0, 10, 20]) g.fillRect(x * s, 0, 0.12 * s, h);
    for (let i = 0; i < 30; i++) { g.fillStyle = "rgba(50,46,42," + 0.09 * r() + ")"; g.fillRect(r() * w, r() * h * 0.5, 0.25 * s, 6 * s); }
  }],
  rib: [6, 6, (g, w, h, s) => { g.fillStyle = "#ffffff"; g.fillRect(0, 0, w, h); ribs(g, w, h, s, 0.5, "#dcdcdc"); g.fillStyle = "#b5b5b5"; g.fillRect(0, 0, 0.08 * s, h); }],
  lobby: [9, 17.5, (g, w, h, s, r) => {                         // the cinema lobby at the head of the circle: white frame, glass
    g.fillStyle = "#e4e7e6"; g.fillRect(0, 0, w, h);
    for (const [y, hh] of [[0.3, 4.4], [6, 3.1], [9.3, 3.1], [12.6, 2.4]]) for (let i = 0; i < 6; i++) { g.fillStyle = ["#6d8893", "#86a0a8", "#57707c", "#9db3b6"][Math.floor(r() * 4)]; g.fillRect((i * 1.5 + 0.07) * s, h - (y + hh) * s, 1.36 * s, hh * s); }
  }],
  podWest: [12.4, DECK, (g, w, h, s, r) => {                    // Wells St: concrete piers with shuttered, flat-arched bays
    g.fillStyle = "#b3aea3"; g.fillRect(0, 0, w, h); grime(g, w, h, r, 160, 0.05);
    for (const x of [0.6, 6.8]) { g.fillStyle = "#4b5056"; g.beginPath(); g.moveTo(x * s, h); g.lineTo(x * s, h - 5.7 * s); g.quadraticCurveTo((x + 2.5) * s, h - 6.6 * s, (x + 5) * s, h - 5.7 * s); g.lineTo((x + 5) * s, h); g.fill(); g.fillStyle = "#666c72"; for (let y = 0.4; y < 5.6; y += 0.4) g.fillRect((x + 0.15) * s, h - y * s, 4.7 * s, 0.16 * s); g.fillStyle = "#b3aea3"; g.fillRect((x + 2.4) * s, h - 6 * s, 0.2 * s, 6 * s); }
    g.fillStyle = "#c8c3b8"; g.fillRect(0, 0, w, 1.2 * s); g.fillStyle = "#908b82"; g.fillRect(0, 1.2 * s, w, 0.12 * s);
  }],
  podEast: [24, DECK, (g, w, h, s, r) => {                      // by the tracks: plain concrete, a few doors and louvres
    g.fillStyle = "#a9a59c"; g.fillRect(0, 0, w, h); grime(g, w, h, r, 220, 0.05);
    g.fillStyle = "#918d85"; for (let x = 0; x < w; x += 6 * s) g.fillRect(x, 0, 0.07 * s, h); g.fillRect(0, 4 * s, w, 0.07 * s);
    louvre(g, 1.2 * s, 1.2 * s, 3 * s, 2 * s, s); louvre(g, 13.4 * s, 1.2 * s, 2.2 * s, 1.6 * s, s);
    g.fillStyle = "#4e5358"; g.fillRect(8 * s, h - 2.5 * s, 2.2 * s, 2.5 * s); g.fillRect(19.6 * s, h - 2.3 * s, 1.1 * s, 2.3 * s);
  }],
  roof: [20, 20, (g, w, h, s, r) => { g.fillStyle = "#b7bdbc"; g.fillRect(0, 0, w, h); grime(g, w, h, r, 150, 0.07); g.fillStyle = "#a6adac"; for (let x = 0; x < w; x += 2 * s) g.fillRect(x, 0, 0.09 * s, h); }],
  sedum: [20, 20, (g, w, h, s, r) => { g.fillStyle = "#7f7d49"; g.fillRect(0, 0, w, h); for (let i = 0; i < 2600; i++) { g.fillStyle = ["#8f8a55", "#6c7038", "#94815a", "#5f6b34"][Math.floor(r() * 4)]; g.fillRect(r() * w, r() * h, 0.5 * s, 0.4 * s); } }],
  paving: [20, 20, (g, w, h, s, r) => { g.fillStyle = "#c3bbab"; g.fillRect(0, 0, w, h); grime(g, w, h, r, 140, 0.06); g.fillStyle = "#b0a898"; for (let k = 0; k < 20; k += 2) { g.fillRect(k * s, 0, 0.08 * s, h); g.fillRect(0, k * s, w, 0.08 * s); } }],
  cross: [9, 3, (g, w, h, s) => { g.fillStyle = "#a8483e"; g.fillRect(0, 0, w, h); g.fillStyle = "#e6e1d8"; for (let x = 0.7; x < 9; x += 1.4) g.fillRect(x * s, 0.35 * s, 0.6 * s, 2.3 * s); }],
};

// ---------- builder ----------
const inPoly = (x, z, p) => { let hit = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) { const [ax, az] = p[i], [bx, bz] = p[j]; if ((az > z) !== (bz > z) && x < (bx - ax) * (z - az) / (bz - az) + ax) hit = !hit; } return hit; };
export function buildRooseveltCollection({ THREE, origin = FILM_ORIGIN, trees = true } = {}) {
  const maps = {};
  const tex = (name) => maps[name] ??= (() => {
    const [mw, mh, draw] = TEX[name], s = Math.min(1024 / mw, 1024 / mh, 64), seed = 7 + 13 * Object.keys(TEX).indexOf(name);
    return canvasTex(THREE, Math.round(mw * s), Math.round(mh * s), (g, w, h) => draw(g, w, h, s, rng(seed)));
  })();
  const M = {};
  const mat = (name, color, o = {}) => (M[name] = new THREE.MeshStandardMaterial({ name: "rc-" + name, color, roughness: 0.85, metalness: 0, side: THREE.DoubleSide, ...o }));
  const tm = (name, key, flat, rough = 0.8, tint = 0xffffff) => { const map = tex(key); return mat(name, map ? tint : flat, { roughness: rough, ...(map ? { map } : {}) }); };
  tm("shop-brick", "shopBrick", 0x8e4836); tm("shop-limestone", "shopLime", 0xc9c0ae); tm("storefront", "store", 0x5a6a74, 0.6);
  tm("windows", "windows", 0x8a4534); tm("recess", "recess", 0x4d3a35); tm("glass", "curtain", 0x7d9ca4, 0.5); tm("lobby", "lobby", 0x9fb0b4, 0.55);
  tm("metal-low", "metalLow", 0x83888e, 0.65); tm("metal-north", "metalTall", 0x9b9fa4, 0.65);
  tm("panel-white", "rib", 0xe2e4e3, 0.65, 0xe4e6e5); tm("panel-gray", "rib", 0x8e9297, 0.65, 0x9599a0); tm("panel-maroon", "rib", 0x6e2f33, 0.65, 0x73343a); tm("panel-red", "rib", 0xa82c2c, 0.65, 0x9a3634);
  tm("podium-wells", "podWest", 0xb3aea3); tm("podium-tracks", "podEast", 0xa9a59c);
  tm("roof", "roof", 0xb7bdbc, 0.9); tm("sedum", "sedum", 0x7f7d49, 0.95); tm("paving", "paving", 0xc3bbab, 0.9); tm("crosswalk", "cross", 0xb87a70, 0.9);
  mat("brick", 0x7e4e3e); mat("limestone", 0xcfc6b3); mat("canopy", 0x55292a); mat("coping", 0x7a3c37); mat("white", 0xe6e7e4, { roughness: 0.6 });
  mat("steel", 0x9aa1a5, { roughness: 0.6, metalness: 0.15 }); mat("dark", 0x3a4046, { roughness: 0.7 }); mat("rail", 0xb9c4c8, { transparent: true, opacity: 0.5, roughness: 0.55 });
  mat("blue", 0x2c5f9e, { roughness: 0.7 }); mat("gold", 0xc29a45); mat("drive", 0x77767a, { roughness: 0.95 });
  mat("lawn", 0x5f8a3c, { roughness: 0.95 }); mat("hedge", 0x3f5d2c, { roughness: 0.95 }); mat("play", 0x7f9cb8, { roughness: 0.9 }); mat("water", 0x1d2a2e, { roughness: 0.5 });
  mat("copper", 0x8fb3a4, { roughness: 0.7 }); mat("trunk", 0x5a4634); mat("crown", 0x557a3b, { roughness: 0.95 });

  const bins = new Map();
  const bin = (m) => { if (!M[m]) throw new Error("no material " + m); if (!bins.has(m)) bins.set(m, { p: [], uv: [] }); return bins.get(m); };
  const tri = (m, a, b, c, ta, tb, tc) => { const g = bin(m); g.p.push(...a, ...b, ...c); g.uv.push(...ta, ...tb, ...tc); };
  const quad = (m, a, b, c, d, t = [0, 0, 1, 1]) => { tri(m, a, b, c, [t[0], t[1]], [t[2], t[1]], [t[2], t[3]]); tri(m, a, c, d, [t[0], t[1]], [t[2], t[3]], [t[0], t[3]]); };
  // a wall from a to b ([x, z]), the texture's tile (tw x th metres) starting at y0
  const wall = (m, a, b, y0, y1, tw = 6, th = 6, u = 0, v = 0) => { const L = Math.hypot(b[0] - a[0], b[1] - a[1]); quad(m, [a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], [u, v, u + L / tw, v + (y1 - y0) / th]); };
  const cap = (m, poly, y) => {
    const idx = THREE.ShapeUtils.triangulateShape(poly.map(([x, z]) => new THREE.Vector2(x, z)), []);
    for (let [a, b, c] of idx) {
      const A = poly[a], B = poly[b], C = poly[c];
      if ((B[1] - A[1]) * (C[0] - A[0]) - (B[0] - A[0]) * (C[1] - A[1]) < 0) [b, c] = [c, b];
      const P = [poly[a], poly[b], poly[c]];
      tri(m, ...P.map((p) => [p[0], y, p[1]]), ...P.map((p) => [p[0] / 20, p[1] / 20]));
    }
  };
  const FLATS = [0, DECK, 20, 25, 27.6, ROOF, ROOF + 0.25, DECK + 4.6];   // surfaces boxes stand on: no underside there
  // a box centred at (x, z) on y0, sx along the direction d (default east), sz across it
  const box = (m, x, y0, z, sx, sy, sz, d = [1, 0]) => {
    const [dx, dz] = d, P = (i, j, k) => [x + dx * sx * i / 2 - dz * sz * j / 2, y0 + sy * k, z + dz * sx * i / 2 + dx * sz * j / 2];
    for (const [i0, j0, i1, j1] of [[-1, 1, 1, 1], [1, 1, 1, -1], [1, -1, -1, -1], [-1, -1, -1, 1]]) quad(m, P(i0, j0, 0), P(i1, j1, 0), P(i1, j1, 1), P(i0, j0, 1));
    quad(m, P(-1, 1, 1), P(1, 1, 1), P(1, -1, 1), P(-1, -1, 1));
    if (!FLATS.some((f) => Math.abs(y0 - f) < 0.03)) quad(m, P(-1, -1, 0), P(1, -1, 0), P(1, 1, 0), P(-1, 1, 0));
  };
  const strip = (m, a, b, y0, h, t, out = 0) => {                        // a box along a line: curbs, copings, bands
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]), d = [(b[0] - a[0]) / L, (b[1] - a[1]) / L];
    box(m, (a[0] + b[0]) / 2 + d[1] * out, y0, (a[1] + b[1]) / 2 - d[0] * out, L, h, t, d);
  };
  const beam = (m, p, q, w) => {                                          // a square bar between two points
    const D = new THREE.Vector3(q[0] - p[0], q[1] - p[1], q[2] - p[2]).normalize(), U = new THREE.Vector3(Math.abs(D.y) > 0.9 ? 1 : 0, Math.abs(D.y) > 0.9 ? 0 : 1, 0).cross(D).normalize(), V = D.clone().cross(U);
    const c = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([i, j]) => [0, 1, 2].map((k) => (U.getComponent(k) * i + V.getComponent(k) * j) * w / 2));
    const at = (o, k) => o.map((v, i) => v + c[k][i]);
    for (let k = 0; k < 4; k++) quad(m, at(p, k), at(p, (k + 1) % 4), at(q, (k + 1) % 4), at(q, k));
  };
  // each edge of a polygon with its outward normal, length, and whether another block stands against it
  const edges = (poly, others) => {
    let area = 0; poly.forEach(([x, z], i) => { const [X, Z] = poly[(i + 1) % poly.length]; area += x * Z - X * z; });
    const sg = area > 0 ? 1 : -1;
    return poly.map((a, i) => {
      const b = poly[(i + 1) % poly.length], L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1e-6, d = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], n = [d[1] * sg, -d[0] * sg];
      const mid = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
      return { a, b, L, d, n, sg, mid, by: others.find((p) => inPoly(mid[0] + n[0] * 0.4, mid[1] + n[1] * 0.4, p)) };
    }).filter((e) => e.L > 0.05);
  };
  const r = rng(29);

  // ---- the podium and its deck ----
  let run = 0;
  for (const e of edges(BASE, [])) { const w = e.mid[0] < -57, tw = TEX[w ? "podWest" : "podEast"][0]; wall(w ? "podium-wells" : "podium-tracks", e.a, e.b, 0, DECK, tw, DECK, run / tw); run += e.L; }
  cap("paving", BASE, DECK);

  // ---- the north block and the cinema ----
  const LOWS = [WEST_LOW, EAST_LOW], TH = 25.9 - DECK;
  run = 0;
  for (const e of edges(NORTH, LOWS)) {
    const [x, z] = e.mid;
    if (e.by) { wall("panel-white", e.a, e.b, 20, 25.9); continue; }
    if (x < -58 || z < -95 || x > 37) { wall("metal-north", e.a, e.b, DECK, 25.9, 30, TH, run / 30); run += e.L; continue; }
    if (z < -85) { wall("lobby", e.a, e.b, DECK, 25.9, 9, TH, run / 9); run += e.L; strip("white", e.a, e.b, 13.6, 0.35, 1.8, e.sg * 0.9); continue; }  // lobby and its canopy
    const west = x < -10, up = west ? (z > -13 ? "panel-white" : z > -36 ? "panel-gray" : z > -76 ? "panel-maroon" : "panel-red") : z < -62 ? "panel-gray" : z < -38 ? "panel-white" : "panel-gray";
    wall("storefront", e.a, e.b, DECK, DECK + STORE, 12, STORE, run / 12); wall(up, e.a, e.b, DECK + STORE, 25.9); run += e.L;
    if (e.L > 6) {
      strip(west ? "blue" : "steel", e.a, e.b, DECK + 4.5, 0.7, 1.2, e.sg * 0.62);
      if (up !== "panel-maroon") for (let k = 6; k < e.L - 4; k += 11) { const q = (t) => [e.a[0] + e.d[0] * t + e.n[0] * 0.06, e.a[1] + e.d[1] * t + e.n[1] * 0.06]; wall("glass", q(k - 2.5), q(k + 2.5), 16.2, 22, 9, 32.6, 0, 0.19); }
    }
  }
  cap("roof", NORTH, 25);
  for (const e of edges(CINEMA, [NORTH])) wall("panel-gray", e.a, e.b, e.by ? 25 : 25.9, 28.4);
  cap("roof", CINEMA, 27.6);
  for (const [a, b, y] of [[[-24.3, -96], [-23.7, -88], 25], [[-61.4, -49.3], [-23.2, -49.6], 25], [[11, -52], [48, -57.5], 25]]) strip("dark", a, b, y, 0.5, 0.4);
  for (const e of edges(CINEMA, [NORTH])) if (e.L > 5) strip("coping", e.a, e.b, 28.4, 0.18, 0.45, -e.sg * 0.1);

  // ---- the outer shop ranges ----
  run = 0;
  for (const e of edges(WEST_LOW, [WEST_LOFTS, NORTH]).concat(edges(EAST_LOW, [EAST_LOFTS, NORTH]))) {
    if (e.by) continue;
    const outer = e.mid[0] < -57 || e.mid[0] > 50;
    if (outer) { wall("metal-low", e.a, e.b, DECK, 20.9, 27, 20.9 - DECK, run / 27); run += e.L; if (e.L > 1) strip("coping", e.a, e.b, 20.9, 0.2, 0.45, -e.sg * 0.1); }
    else { wall("storefront", e.a, e.b, DECK, DECK + STORE, 12, STORE); wall("brick", e.a, e.b, DECK + STORE, 20.9); }
  }
  cap("roof", WEST_LOW, 20); cap("roof", EAST_LOW, 20);
  // Wells St: white fins, the white corner strip with its shelves, projecting panels
  for (const [z0, y0, h] of [[24, 9.4, 8.6], [70, 9.4, 8.6], [-92, 17.5, 7.6]]) for (let k = 0; k < 4; k++) { const z = z0 + k * (z0 < 0 ? 2.6 : 4.4), x = z < -69 ? -62.6 : -59.2 - (114 - z) * 0.0115 - 0.35; box("white", x - 0.15, y0, z, 0.55, h, 0.4); }
  box("white", -60.68, DECK, -8.5, 0.3, 17.4, 4.4); for (const y of [12.5, 17, 20.5]) box("white", -61.1, y, -9.5, 0.9, 0.25, 6);
  for (const y of [9.2, 13.8, 18.3]) box("dark", -60.6, y, 6, 0.5, 2.5, 2.3);

  // ---- the lofts ----
  const PATTERN = [["w", 4.2], ["b", 3.6], ["w", 4], ["w", 3.4], ["b", 5]];
  const loft = (poly, low, base) => {
    for (const e of edges(poly, [low])) {
      const { a, b, L, d, n, mid } = e, z = mid[1], back = !!e.by, at = (t, o = 0) => [a[0] + d[0] * t + n[0] * o, a[1] + d[1] * t + n[1] * o], P3 = (t, o, y) => { const q = at(t, o); return [q[0], y, q[1]]; };
      const turn = d[0] * n[1] - d[1] * n[0] > 0 ? 1 : -1;                // (box's across direction, outward)
      const put = (m, t, o, y, w, h, dep) => { const q = at(t, o); box(m, q[0], y, q[1], w, h, dep, [d[0] * turn, d[1] * turn]); };
      if (z > 108 || (z > (poly === WEST_LOFTS ? 50.2 : 46.5) && z < 69 && !back)) {      // the glass ends and the glass middle bays
        wall("glass", a, b, DECK, 41, 9, ROOF + 1 - DECK, 0, 0); if (L > 0.8) { put("steel", L / 2, 0.02, 41, L, 0.35, 0.5); put("steel", L / 2, 0.1, 17.6, L, 0.75, 0.3); }
        if (z < 69 && L > 5) for (const t of [0.2, L - 0.2]) put("white", t, 0.08, DECK, 0.45, 32.6, 0.3);
        continue;
      }
      if (!back) {                                                         // two floors of shops: piers, caps, fascia signs, awnings
        const bays = Math.max(1, Math.round(L / 6.4)), w = L / bays;
        wall(base === "brick" ? "shop-brick" : "shop-limestone", a, b, DECK, LOFT0, L / (bays / 2), LOFT0 - DECK);
        if (L > 5) for (let k = 0; k <= bays; k++) { const t = Math.min(L - 0.45, Math.max(0.45, k * w)); put(base, t, 0.17, DECK + 1, 0.9, 8.6, 0.4); put("limestone", t, 0.22, DECK, 1, 1, 0.5); put("limestone", t, 0.22, DECK + 5.6, 1, 0.5, 0.5);
          if (k < bays) { const h = r(), m = h < 0.35 ? "blue" : h < 0.6 ? "canopy" : h < 0.8 ? "dark" : null; if (m) { const y = DECK + 3.7, t0 = t + 0.8, t1 = t0 + w - 1.6; quad(m, P3(t0, 0.05, y + 1), P3(t1, 0.05, y + 1), P3(t1, 1.7, y), P3(t0, 1.7, y)); quad(m, P3(t0, 1.7, y), P3(t1, 1.7, y), P3(t1, 1.7, y - 0.3), P3(t0, 1.7, y - 0.3)); } else put("steel", t + w / 2, 0.75, DECK + 4.4, w - 1.4, 0.18, 1.4); } }
        put("limestone", L / 2, 0.08, LOFT0 - 0.35, L, 0.35, 0.3);
      }
      const bays = [];                                                    // window bays and recessed balcony bays along the edge
      if (L < 7) bays.push(["w", L]); else { let sum = 0, k = Math.floor(r() * 2) * 2; while (sum < L - 1.5) { bays.push([...PATTERN[k++ % 5]]); sum += bays.at(-1)[1]; } if (bays.at(-1)[0] === "b") { bays.push(["w", 3]); sum += 3; } bays.forEach((q) => { q[1] *= L / sum; }); }
      let t = 0;
      for (const [kind, w] of bays) {
        const t1 = t + w, c = (t + t1) / 2;
        if (kind === "w") {
          const u = r() < 0.5 ? 0 : 0.5;
          if (w > 2.2) quad("windows", P3(t, 0, LOFT0), P3(t1, 0, LOFT0), P3(t1, 0, ROOF), P3(t, 0, ROOF), [u, 0, u + 0.5, 1]); else wall("brick", at(t), at(t1), LOFT0, ROOF);
          put("brick", c, -0.15, ROOF, w, 1.05, 0.34); put("limestone", c, -0.13, ROOF + 1.05, w + 0.12, 0.16, 0.5);
        } else {
          const D = 1.5;
          quad("recess", P3(t, -D, LOFT0), P3(t1, -D, LOFT0), P3(t1, -D, ROOF), P3(t, -D, ROOF), [0, 0, 1, FLOORS]);
          for (const q of [t, t1]) quad("brick", P3(q, 0, LOFT0), P3(q, -D, LOFT0), P3(q, -D, ROOF), P3(q, 0, ROOF));
          for (let f = 0; f < FLOORS; f++) {
            const y = LOFT0 + f * FLOOR; if (back && y < 20) continue;
            put("limestone", c, (0.55 - D) / 2, y - 0.02, w - 0.04, 0.24, D + 0.55 - 0.04);
            quad("rail", P3(t + 0.05, 0.5, y + 0.25), P3(t1 - 0.05, 0.5, y + 0.25), P3(t1 - 0.05, 0.5, y + 1.2), P3(t + 0.05, 0.5, y + 1.2)); put("steel", c, 0.5, y + 1.2, w - 0.1, 0.07, 0.07);
          }
          put("brick", c, -0.15, ROOF, w, 0.45, 0.34);                      // a lower parapet with a dark red canopy on brackets
          quad("canopy", P3(t - 0.2, -0.3, ROOF + 0.5), P3(t1 + 0.2, -0.3, ROOF + 0.5), P3(t1 + 0.2, 1.6, ROOF + 1), P3(t - 0.2, 1.6, ROOF + 1)); quad("canopy", P3(t - 0.2, 1.6, ROOF + 1), P3(t1 + 0.2, 1.6, ROOF + 1), P3(t1 + 0.2, 1.6, ROOF + 0.78), P3(t - 0.2, 1.6, ROOF + 0.78));
          for (const q of [t + 0.3, t1 - 0.3]) beam("canopy", P3(q, 0.05, ROOF - 0.7), P3(q, 1.4, ROOF + 0.8), 0.12);
        }
        t = t1;
      }
    }
    cap("roof", poly, ROOF);
  };
  loft(WEST_LOFTS, WEST_LOW, "limestone"); loft(EAST_LOFTS, EAST_LOW, "brick");
  for (const p of [WEST_TALL, EAST_TALL]) { for (const e of edges(p, [])) { wall("panel-white", e.a, e.b, ROOF, 46.2); strip("steel", e.a, e.b, 46.2, 0.2, 0.4); } cap("roof", p, 45.6); }
  // corner balconies where the brick meets the glass ends
  for (const [x, z, s] of [[-25.4, 106.4, 1], [38.2, 106.6, -1]]) for (let f = 0; f < FLOORS; f++) { const y = LOFT0 + f * FLOOR; box("steel", x, y, z, 1.6, 0.3, 3); box("rail", x + s * 0.75, y + 0.3, z, 0.05, 1, 3); }

  // ---- roofs: sedum, terraces, air handlers, vents ----
  const on = (q) => { const x = q.reduce((s, p) => s + p[0], 0) / 4, z = q.reduce((s, p) => s + p[1], 0) / 4; return inPoly(x, z, CINEMA) ? 27.6 : 25; };
  for (const q of SEDUM) cap("sedum", q, on(q) + 0.2);
  for (const q of SEDUM_LOW) cap("sedum", q, 20.2);
  for (const q of LAWN_LOW) cap("lawn", q, 20.2);
  for (const q of SEDUM_TOP) cap("sedum", q, 40.2);
  for (const q of TERRACES) { cap("paving", q, 40.25); q.forEach((a, i) => strip("rail", a, q[(i + 1) % 4], 40.25, 1.1, 0.05)); box("dark", (q[0][0] + q[2][0]) / 2, 40.25, (q[0][1] + q[2][1]) / 2, 5, 0.7, 1.2); }
  for (const [x, z] of RTUS) {
    const y = on([[x, z], [x, z], [x, z], [x, z]]), h = 1.5 + r() * 0.4; box("dark", x, y, z, 2.6, 0.35, 1.8); box("white", x, y + 0.3, z, 3.4, h, 2.4); box("steel", x + 0.7, y + 0.24 + h, z, 1.3, 0.28, 1.3); box("steel", x - 1.1, y + 0.24 + h, z, 0.8, 0.5, 1.6);
    box("steel", x + 2.8 + r(), y, z - 1.5 + r() * 3, 0.6, 0.9, 0.6);
  }
  for (const [x, z, w, d, h] of PLANT) { box("steel", x, ROOF, z, w, h, d); box("dark", x, ROOF + h - 0.1, z, w * 0.62, 0.25, d * 0.62); }
  strip("panel-white", [-45.6, 71], [-27.4, 71], ROOF, 3, 0.3); strip("panel-white", [38, 73.4], [54.4, 71.2], ROOF, 3, 0.3);      // screens by the cooling plant
  for (let k = 0; k < 44; k++) { const w = k % 2, z = 6 + r() * 120, x = w ? -36 + r() * 6 : 30 + z * 0.13 + r() * 8; if (inPoly(x, z, w ? WEST_LOFTS : EAST_LOFTS) && !inPoly(x, z, w ? WEST_TALL : EAST_TALL)) box("steel", x, ROOF, z, 0.45, 0.8, 0.45); }
  // private patios on the shops' roofs, beside the lofts
  for (let z = 6; z < 110; z += 6.6) {
    const xe = 41.2 + (z - 9.7) * 0.158 + (z > 42 ? 6 : 0); if (z < 40 || z > 66) { box("limestone", xe + 2.6, 20.02, z + 3.2, 4.6, 0.16, 5.6); box("dark", xe + 2.6, 20, z, 4.6, 1.5, 0.15); box("hedge", xe + 5.3, 20, z + 3.2, 0.7, 1.1, 4.6); }
    if (z < 44 || z > 70) { box("limestone", -47.2, 20.02, z + 3.2, 3.6, 0.16, 5.6); box("dark", -47.2, 20, z, 3.6, 1.5, 0.15); box("hedge", -49.4, 20, z + 3.2, 0.6, 1.1, 4.6); }
  }

  // ---- the pavilions: a white kitchen block by the circle, a green copper hipped roof by the south lawn ----
  const wallsOf = (m, p, y0, y1, tw, th) => p.forEach((a, i) => wall(m, a, p[(i + 1) % p.length], y0, y1, tw, th));
  wallsOf("storefront", PAVILIONS[1], DECK, DECK + 4.6, 12, STORE); cap("roof", PAVILIONS[1], DECK + 4.6);
  PAVILIONS[1].forEach((a, i) => strip("white", a, PAVILIONS[1][(i + 1) % PAVILIONS[1].length], DECK + 4.4, 0.7, 0.5));
  for (const [x, z] of [[-9.5, -63], [-6, -60], [-9, -56], [-5, -55]]) box("white", x, DECK + 4.6, z, 2, 1.1, 1.7);
  wallsOf("storefront", PAVILIONS[0], DECK, DECK + 3.9, 12, STORE);
  { const [x0, x1, z0, z1, y, t] = [-3, 12.2, 79.4, 86.2, DECK + 3.8, DECK + 5.4], zm = (z0 + z1) / 2, A = [x0, y, z0], B = [x1, y, z0], C = [x1, y, z1], D = [x0, y, z1], E = [x0 + 2.6, t, zm], F = [x1 - 2.6, t, zm];
    quad("copper", D, C, F, E); quad("copper", B, A, E, F); tri("copper", A, D, E, [0, 0], [1, 0], [1, 1]); tri("copper", C, B, F, [0, 0], [1, 0], [1, 1]); cap("white", [[x0, z0], [x1, z0], [x1, z1], [x0, z1]], y - 0.02); }

  // ---- the deck: Delano Court round its islands ----
  const W = 4.7;
  for (let i = 0; i < LOOP.length - 1; i++) {
    const nn = (k) => { const [ax, az] = LOOP[Math.max(0, k - 1)], [bx, bz] = LOOP[Math.min(LOOP.length - 1, k + 1)], L = Math.hypot(bx - ax, bz - az); return [-(bz - az) / L, (bx - ax) / L]; };
    const [a, b] = [LOOP[i], LOOP[i + 1]], na = nn(i), nb = nn(i + 1), P = (q, m, sg) => [q[0] + m[0] * W * sg, DECK + 0.12, q[1] + m[1] * W * sg];
    quad("drive", P(a, na, 1), P(b, nb, 1), P(b, nb, -1), P(a, na, -1));
  }
  const Y = DECK + 0.32;
  for (const q of [[[-5.6, 35], [2.2, 34], [3.2, 58], [-5.6, 58]], [[4.6, 26], [8.6, 25], [11.4, 61], [6, 61]]]) cap("lawn", q, Y);
  cap("play", PLAYGROUND, Y + 0.05);
  beam("gold", [-2, DECK, 15], [-2, DECK + 3, 15], 0.4); beam("panel-red", [0.5, DECK, 18], [3, DECK + 2.6, 20], 0.5); beam("blue", [-3, DECK, 20], [2, DECK + 2.4, 17], 0.4);
  for (const [x, z, w, d] of [[-5.6, 67.6, 5.6, 2], [13.2, 67.4, 5.6, 2], [-5.8, 77.5, 5, 6], [13.6, 77.5, 5, 6], [-5.6, 88, 4.6, 5.4], [14, 87.4, 4.6, 5], [3.4, 89.8, 5, 1.6], [-0.6, 10, 9, 1.4]]) box("hedge", x, DECK, z, w, 0.95, d);
  for (const [x, z] of [[-3.6, 71.6], [12.6, 71.6]]) { box("limestone", x, DECK, z, 4.6, 0.35, 4.6); box("hedge", x, DECK + 0.3, z, 2.4, 0.5, 2.4); }
  for (const [x, z, rx, rz] of [[4.4, 60.5, 3.4, 2.6], [6.8, 96.6, 8.2, 2.9], [4.8, 71.5, 1.8, 3]]) { const el = (k) => Array.from({ length: 20 }, (_, i) => [x + Math.cos(i * Math.PI / 10) * rx * k, z + Math.sin(i * Math.PI / 10) * rz * k]); wallsOf("limestone", el(1), DECK, DECK + 0.5, 1, 1); cap("limestone", el(1), DECK + 0.5); cap(z === 71.5 ? "hedge" : "water", el(0.86), DECK + 0.56); }
  // beds at the Roosevelt Rd end, in low granite curbs
  for (const p of [GARDENS[2], [[17.6, 127], [18.4, 117], [21.5, 109], [24.4, 103.5], [26, 105], [23.2, 112], [21.2, 126]], [[23.6, 126.4], [24.6, 115], [28.6, 118.6], [32, 121.4]], [[-16.6, 122.6], [-14.6, 110], [-12.2, 113], [-9.8, 122.4]], [[-23.6, 127], [-18, 127], [-18, 131], [-23.6, 131]]]) {
    wallsOf("limestone", p, DECK, DECK + 0.5, 1, 1); cap("hedge", p, DECK + 0.5);
  }
  for (const [x, z] of [[-18.6, 113.5], [34.4, 111]]) { box("limestone", x, DECK, z, 2.8, 0.5, 2.8); box("hedge", x, DECK + 0.45, z, 2, 0.5, 2); }
  for (const z of [73.6, 82.6, 92]) { box("hedge", -19.4, DECK, z, 1.5, 0.6, 5); box("hedge", 28.6 + (z - 73) * 0.12, DECK, z - 4, 1.5, 0.6, 4.4); }
  // the garage ramp in the north island, between hedged gardens, and its trellis
  cap("drive", [[-7.4, -20], [0.2, -20], [0.2, -2], [-7.4, -2]], DECK + 0.14); cap("dark", [[-7.4, -31], [0.2, -31], [0.2, -20], [-7.4, -20]], DECK + 0.14);
  for (const x of [-7.5, 0.3]) box("limestone", x, DECK, -17, 0.35, 1.1, 29); box("limestone", -3.6, DECK, -31.4, 8.1, 1.1, 0.35);
  for (let z = -31; z < -20; z += 1.1) box("steel", -3.6, DECK + 3, z, 8.6, 0.16, 0.16); for (const x of [-7.5, 0.3]) for (const z of [-31, -20.4]) box("steel", x, DECK, z, 0.2, 3, 0.2);
  for (const x of [-9.4, 2.4]) for (let z = -44; z < -3; z += 5) box("hedge", x + (x > 0 ? (z + 44) * 0.03 : 0), DECK, z, 2.4, 0.8, 4);
  // the circle's brick island with its five light trees (leaning masts; lights off)
  const disc = Array.from({ length: 24 }, (_, i) => [-9.1 + Math.cos(i * Math.PI / 12) * 7.6, -73.8 + Math.sin(i * Math.PI / 12) * 7.6]);
  wallsOf("limestone", disc, DECK, DECK + 0.3, 1, 1); cap("coping", disc, DECK + 0.3);
  for (let k = 0; k < 5; k++) {
    const a = 0.5 + k * 1.257, x = -9.1 + Math.cos(a) * 4.6, z = -73.8 + Math.sin(a) * 4.6, tx = x + Math.cos(a) * 1.4, tz = z + Math.sin(a) * 1.4;
    beam("steel", [x, DECK, z], [tx, DECK + 9, tz], 0.24);
    for (let j = 0; j < 5; j++) { const b = a + (j - 2) * 0.9, h = DECK + 4.6 + j * 0.8, f = (h - DECK) / 9; beam("white", [x + (tx - x) * f, h, z + (tz - z) * f], [x + (tx - x) * f + Math.cos(b) * 2.2, h + 2.2, z + (tz - z) * f + Math.sin(b) * 2.2], 0.13); }
  }
  // red crosswalks [x, z, length, east-to-south slope]
  for (const [x, z, L, sl] of [[-15.1, 11, 9, 0], [12.7, 9.6, 9, -0.14], [-13.6, 65, 9, 0], [20.6, 62, 9, -0.14], [-10.6, 95.8, 8.4, -0.3], [23.8, 92.6, 7.6, 0.2], [1.6, -62.6, 6.4, 0], [-16.4, -48, 7, 0]]) {
    const c = 1 / Math.hypot(1, sl), d = [c, sl * c], P = (i, j) => [x + d[0] * L * i / 2 - d[1] * 1.5 * j, DECK + 0.22, z + d[1] * L * i / 2 + d[0] * 1.5 * j];
    quad("crosswalk", P(-1, 1), P(1, 1), P(1, -1), P(-1, -1), [0, 0, L / 9, 1]);
  }
  // along the sidewalks: tall lamp masts with plain banners, planters, parked cars
  const side = (z, west, o) => { for (let i = 1; i < LOOP.length - 1; i++) { const [a, b] = [LOOP[i], LOOP[i + 1]], w = i > 20; if (w !== west || (a[1] - z) * (b[1] - z) > 0) continue; const t = (z - a[1]) / ((b[1] - a[1]) || 1), x = a[0] + (b[0] - a[0]) * t, L = Math.hypot(b[0] - a[0], b[1] - a[1]), s = b[1] > a[1] ? 1 : -1; return { x: x + (west ? -o : o), d: [(b[0] - a[0]) / L * s, (b[1] - a[1]) / L * s] }; } return null; };
  for (const west of [true, false]) {
    for (let z = -44; z < 92; z += 17) { const q = side(z, west, -5.6); if (!q) continue; box("dark", q.x, DECK, z, 0.28, 10.5, 0.28); box("steel", q.x, DECK + 10, z, 1.6, 0.3, 0.4); box((z + 44) % 34 ? "gold" : "lawn", q.x + 0.75, DECK + 5, z, 1.1, 4, 0.06); }
    for (let z = -50; z < 100; z += 14) { const q = side(z, west, 5.4); if (!q) continue; const s = west ? 1 : -1; beam("steel", [q.x, DECK, z], [q.x, DECK + 6.6, z], 0.16); beam("steel", [q.x, DECK + 6.6, z], [q.x + s * 2.2, DECK + 7.1, z], 0.14); }
    let k = 0; for (let z = -52; z < 100; z += 7.3) { const q = side(z, west, 8.2); if (q && !inPoly(q.x, z, NORTH)) { const m = ["blue", "gold", "copper"][k++ % 3]; box(m, q.x, DECK, z, 0.95, 0.9, 0.95); box("hedge", q.x, DECK + 0.85, z, 1.1, 0.55, 1.1); } }
    for (const o of [3.6, -3.6]) for (let z = -40; z < 88; z += 6.1) { if (r() < 0.5 || Math.abs(z - 10) < 5 || Math.abs(z - 63) < 6) continue; const q = side(z, west, o); if (!q) continue; const h = r(), m = h < 0.3 ? "white" : h < 0.55 ? "dark" : h < 0.75 ? "steel" : h < 0.9 ? "blue" : "coping"; box(m, q.x, DECK + 0.08, z, 4.4, 0.95, 1.8, q.d); box("water", q.x, DECK + 0.98, z, 2.5, 0.52, 1.6, q.d); }
  }

  const group = new THREE.Group();
  group.name = "roosevelt-collection";
  for (const [m, g] of bins) {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(g.p, 3));
    geo.setAttribute("uv", new THREE.Float32BufferAttribute(g.uv, 2));
    geo.computeVertexNormals();
    const mesh = new THREE.Mesh(geo, M[m]); mesh.name = M[m].name; group.add(mesh);
  }
  // trees: rows along both sides of Delano Court, the north garden, round the circle, and small ones on the shops' roofs
  if (trees) {
    const o = new THREE.Object3D(), spots = [];
    const along = (from, to, step, side_, dist) => {        // walk LOOP between indices, offset to one side
      let carry = 0;
      for (let i = from; i < to; i++) {
        const [ax, az] = LOOP[i], [bx, bz] = LOOP[i + 1], L = Math.hypot(bx - ax, bz - az), nx = -(bz - az) / L, nz = (bx - ax) / L;
        for (let d = carry; d < L; d += step) spots.push([ax + (bx - ax) * d / L + nx * dist * side_, az + (bz - az) * d / L + nz * dist * side_]);
        carry = (carry - L) % step; if (carry < 0) carry += step;
      }
    };
    along(1, 13, 9, 1, 6.6); along(1, 12, 13, -1, 6.4); along(25, 37, 9, 1, 6.6); along(28, 36, 13, -1, 6.4);
    const blocked = [NORTH, WEST_LOW, EAST_LOW, WEST_LOFTS, EAST_LOFTS, ...PAVILIONS, PLAYGROUND, [[-7.6, -32], [0.4, -32], [0.4, 0], [-7.6, 0]], [[-3, 79], [12.4, 79], [12.4, 87], [-3, 87]], [[-2, 93], [15.5, 93], [15.5, 100], [-2, 100]]];
    const all = spots.filter(([x, z]) => z < 128 && z > -60 && !blocked.some((p) => inPoly(x, z, p))).map(([x, z]) => [x, DECK, z, 1]);
    for (let i = all.length - 1; i > 0; i--) if (all.slice(0, i).some((q) => Math.hypot(q[0] - all[i][0], q[2] - all[i][2]) < 5)) all.splice(i, 1);
    for (const x of [-10.5, 2.6]) for (const z of [-42, -36.5, -33]) all.push([x, DECK, z, 1.35]);
    for (let z = 8; z < 108; z += 9) { if (z < 44 || z > 72) all.push([-50.6, 20, z, 0.55]); if (z < 40 || z > 68) all.push([49 + (z - 9.7) * 0.158 + (z > 42 ? 4 : 0), 20, z, 0.5]); }
    const tg = new THREE.CylinderGeometry(0.12, 0.2, 3.4, 5, 1, true); tg.translate(0, 1.7, 0);
    // a crown of three uneven lumps, shaded as one round mass
    const tr = rng(41), cp = [], cn = [], cg = new THREE.BufferGeometry();
    for (const [x, y, z, R] of [[0, 5.6, 0, 1.75], [0.9, 4.5, 0.5, 1.4], [-0.8, 4.4, -0.6, 1.45]]) {
      const g = new THREE.IcosahedronGeometry(R, 1).attributes.position, seen = new Map();
      for (let i = 0; i < g.count; i++) {
        const v = [g.getX(i), g.getY(i), g.getZ(i)], key = v.map((c) => c.toFixed(2)).join(); if (!seen.has(key)) seen.set(key, 0.82 + tr() * 0.36);
        const k = seen.get(key), q = [x + v[0] * k, y + v[1] * k, z + v[2] * k], m = [q[0] + v[0] * 0.8, q[1] - 4.6 + v[1] * 0.8, q[2] + v[2] * 0.8], l = Math.hypot(...m) || 1;
        cp.push(...q); cn.push(m[0] / l, m[1] / l, m[2] / l);
      }
    }
    cg.setAttribute("position", new THREE.Float32BufferAttribute(cp, 3)); cg.setAttribute("normal", new THREE.Float32BufferAttribute(cn, 3));
    const trunks = new THREE.InstancedMesh(tg, M.trunk, all.length), crowns = new THREE.InstancedMesh(cg, M.crown, all.length);
    trunks.name = "rc-tree-trunks"; crowns.name = "rc-tree-crowns";
    all.forEach(([x, y, z, k], i) => {
      const s = k * (0.85 + tr() * 0.35);
      o.position.set(x, y, z); o.rotation.set(0, tr() * 6.28, 0); o.scale.set(s, s, s); o.updateMatrix();
      trunks.setMatrixAt(i, o.matrix); crowns.setMatrixAt(i, o.matrix);
    });
    group.add(trunks, crowns);
  }
  const [ox, oz] = offset(origin);
  group.position.set(ox, 0, oz);
  return group;
}
