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
 *     levels), way 1483956902 (Lofts East, 10 levels), ways 401086004 and 401086007 (the pavilions on the deck), the
 *     Delano Court ways (182034544, 445359457, 1029341655/6, 1422967714/6, 1561934372), gardens 1483956912, 1483956952,
 *     1292665711 and playground 401085982. Simplified by hand to the vertices below (within about 1 m).
 *   - Heights, 2022 Cook County LiDAR (ISGS DSM minus 180.66 m), on a 6 m grid (model-library/roosevelt-collection/refs/lidar-grid.txt):
 *     the deck (Delano Court, the lawn) 8.4 m; the Roosevelt Road viaduct beside it 7.5-8 m; the north block 25 m and the
 *     cinema's auditoriums 28 m; the outer shop ranges along Wells St and the east side 20 m; both loft buildings 40 m,
 *     with a 45.5 m section across each (z 50-70); the ground in the open north-west corner and along Wells 0.
 * ASSUMED
 *   - Shop levels 5.6 m (storefront band), loft floors 3.15 m, parapets 0.9 m; where the storefront band ends and the
 *     brick, terracotta and precast begin. The 45.5 m sections are drawn as glass (amenity floors), unverified.
 *   - Facades from two 2008 renderings and one construction photo (David Wilson, CC BY 2.0): red-brown brick lofts with
 *     punched windows, terracotta-red at the north (cinema) end with vertical slots, buff precast on the outer shop
 *     ranges, a concrete podium with parking openings. No signs, logos or names.
 *   - Trees on the deck (64, in rows along Delano Court and round the north circle), rooftop units, the lawn's extent
 *     inside the loop. The podium is drawn as a wall from street grade to the deck all round, including along Roosevelt
 *     Road, where the real deck meets the viaduct (the film's streets are flat).
 *   - No surface parking is drawn (the cars park under the deck), so there is no parking option to turn off.
 *
 * Sources: model-library/roosevelt-collection/roosevelt-collection.md. Counts (model-library/roosevelt-collection/refs/generator/export-glb.mjs): 3,203
 * triangles counting the trees' and rooftop units' instances, 15 materials, one mesh per material, 6 canvas textures of
 * 512 px or less; builds in about 10 ms.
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
const NORTH = [[-21.6, -3], [-23, -59.8], [-25.1, -61.8], [-26.9, -64.4], [-28.3, -67.9], [-29.1, -71.7], [-29.1, -75.5], [-28.6, -79.2],
  [-26.9, -83.1], [-23.7, -86.6], [-21.6, -89.8], [-17.5, -92.6], [-13.1, -93.9], [-9, -94.4], [-3.5, -94.1], [1, -92.2], [3.1, -90.5],
  [5.3, -88.4], [8.3, -85], [10.1, -81.3], [11.3, -76.9], [11.5, -73.4], [10.9, -68.4], [10.2, -65.9], [8.6, -62.8], [12, -38.8],
  [16.3, -8], [54.4, -8], [53.8, -12.9], [48.5, -50.5], [46, -68.4], [43.5, -86.1], [39.3, -116.2], [38, -125.4], [1.7, -124.5],
  [-24.7, -124], [-24.5, -96.7], [-62.8, -96], [-62.1, -69], [-61.5, -44.9], [-60.5, -6.4], [-60.4, -3]];
const CINEMA = [[3, -124.6], [38, -125.4], [39.3, -116.2], [43.5, -86.1], [44.7, -77], [11.3, -77], [10.1, -81.3], [8.3, -85], [5.3, -88.4], [3, -90.6]];
const WEST_LOW = [[-21.6, -3], [-60.4, -3], [-60.3, 5], [-60.2, 14], [-59.8, 33.2], [-59.6, 53], [-59.2, 68.8], [-58.2, 114.3], [-45.7, 113.9],
  [-46.6, 69], [-52.4, 69], [-53, 50.3], [-44, 50], [-44.2, 36.9], [-44.9, 4.7], [-24.9, 4.3], [-21.4, 4.3]];
const EAST_LOW = [[16.3, -8], [54.4, -8], [56.7, 7.5], [62.1, 44.7], [64.8, 63.2], [68.1, 86.3], [70, 99.7], [71.8, 112.3], [59.5, 114], [52, 61],
  [55.5, 60.4], [53.1, 46], [52.4, 41.7], [46.4, 42.3], [41.7, 9.7], [39.9, -2.5], [20.1, 0.2], [17.3, 0.5]];
const WEST_LOFTS = [[-46.6, 69], [-52.4, 69], [-53, 50.3], [-44, 50], [-44.2, 36.9], [-44.9, 4.7], [-24.9, 4.3], [-24.2, 36.5], [-23.8, 60.6],
  [-29.5, 60.8], [-29.3, 68.3], [-27.1, 68.3], [-26.8, 85.9], [-26.1, 118.5], [-26.3, 123.6], [-27.2, 127.8], [-28.4, 132.9], [-57.7, 133.6],
  [-57.9, 127.7], [-58.2, 114.3], [-45.7, 113.9]];
const EAST_LOFTS = [[20.1, 0.2], [39.9, -2.5], [41.7, 9.7], [46.4, 42.3], [52.4, 41.7], [53.1, 46], [55.5, 60.4], [52, 61], [59.5, 114], [71.8, 112.3],
  [74.4, 131.1], [45.8, 131.6], [42.2, 124.2], [40.7, 118.1], [39.3, 108.5], [37.4, 94.8], [36.2, 86.2], [35, 76.7], [34, 72.4], [32.7, 62.9],
  [35.5, 62.6], [34.4, 55.7], [27.5, 56.6], [26.9, 51.9], [24.8, 36.2], [21.7, 12.5]];
const WEST_TALL = [[-53, 50.3], [-24.4, 50.2], [-23.8, 60.6], [-29.5, 60.8], [-29.3, 68.3], [-52.4, 69]];
const EAST_TALL = [[28.5, 50.5], [52.8, 46.8], [54.8, 60.6], [33.6, 64]];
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
// rooftop units [x, z, roof y]
const UNITS = [[-35, 18, 40], [-34, 34, 40], [-36, 84, 40], [-36, 100, 40], [-44, 124, 40], [31, 18, 40], [33, 32, 40], [45, 84, 40], [48, 100, 40],
  [60, 122, 40], [-44, -50, 25], [-40, -28, 25], [-48, -75, 25], [-8, -112, 25], [26, -40, 25], [30, -20, 25], [22, -108, 28.3], [30, -92, 28.3],
  [-52, 30, 20], [-52, 92, 20], [60, 80, 20], [50, 20, 20]];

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
// each texture: [metres wide, metres tall, draw(g, w, h, px per metre)]; the canvas's bottom is the band's bottom
const TEX = {
  store: [12, STORE, (g, w, h, s, r) => {                       // storefront glass under a sign band
    g.fillStyle = "#3a3632"; g.fillRect(0, 0, w, h);
    g.fillStyle = "#46535c"; g.fillRect(0, 1.4 * s, w, 3.9 * s);
    for (let x = 0; x < w; x += 1.5 * s) { g.fillStyle = "#2a2a2a"; g.fillRect(x, 1.4 * s, 0.12 * s, 4.2 * s); }
    g.fillStyle = "rgba(255,255,255,0.10)"; for (let x = 0; x < w; x += 3 * s) g.fillRect(x + 0.3 * s, 1.6 * s, 0.8 * s, 3.4 * s);
    for (let x = 0; x < w; x += 4 * s) { const k = r(); g.fillStyle = k < 0.3 ? "#d8cfbd" : k < 0.55 ? "#7d2a24" : k < 0.75 ? "#24384a" : "#3a3632"; g.fillRect(x + 0.5 * s, 0.35 * s, 3 * s, 0.7 * s); }
    g.fillStyle = "#77736c"; g.fillRect(0, h - 0.3 * s, w, 0.3 * s);
  }],
  buff: [12, 5.6, (g, w, h, s) => {                             // upper shop level: buff precast, ribbon windows
    g.fillStyle = "#c6b391"; g.fillRect(0, 0, w, h);
    for (let x = 0; x < w; x += 4 * s) { g.fillStyle = "#4a5661"; g.fillRect(x + 0.5 * s, 1.5 * s, 3 * s, 2.4 * s); g.fillStyle = "#b29e7c"; g.fillRect(x, 0, 0.15 * s, h); }
    g.fillStyle = "#a8957a"; g.fillRect(0, 0, w, 0.5 * s);
  }],
  terra: [9, 5.5, (g, w, h, s) => {                             // north (cinema) end: terracotta with vertical slots
    g.fillStyle = "#9a4733"; g.fillRect(0, 0, w, h);
    g.fillStyle = "#8a3d2b"; for (let y = 0; y < h; y += 1.1 * s) g.fillRect(0, y, w, 0.05 * s);
    for (let x = 0.7 * s; x < w; x += 2.25 * s) { g.fillStyle = "#38434b"; g.fillRect(x, 0.6 * s, 0.9 * s, 4.1 * s); }
  }],
  brick: [12.8, 6.3, (g, w, h, s, r) => {                       // the lofts: red-brown brick, punched windows, two floors
    g.fillStyle = "#874a37"; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 900; i++) { g.fillStyle = r() < 0.5 ? "rgba(60,25,15,0.18)" : "rgba(200,140,110,0.12)"; g.fillRect(r() * w, r() * h, 0.5 * s, 0.1 * s); }
    for (let f = 0; f < 2; f++) for (let b = 0; b < 4; b++) {
      const x = b * 3.2 * s + 0.65 * s, y = h - (f * 3.15 + 0.7 + 2.1) * s, wide = (b + f) % 3 === 0;
      g.fillStyle = "#d5cfc4"; g.fillRect(x - 0.08 * s, y - 0.08 * s, (wide ? 2.3 : 1.9) * s + 0.16 * s, 2.26 * s);
      g.fillStyle = "#38434c"; g.fillRect(x, y, (wide ? 2.3 : 1.9) * s, 2.1 * s);
      g.fillStyle = "rgba(255,255,255,0.12)"; g.fillRect(x + 0.15 * s, y + 0.15 * s, 0.5 * s, 1.6 * s);
    }
  }],
  glass: [6, 3.15, (g, w, h, s) => {                            // the 45.5 m sections: curtain wall
    g.fillStyle = "#5a6e7c"; g.fillRect(0, 0, w, h);
    g.fillStyle = "#33404a"; g.fillRect(0, h - 0.6 * s, w, 0.6 * s);
    g.fillStyle = "#c9ccce"; for (let x = 0; x < w; x += 1.5 * s) g.fillRect(x, 0, 0.08 * s, h);
  }],
  garage: [12, DECK, (g, w, h, s) => {                          // the podium: concrete with two parking levels' openings
    g.fillStyle = "#a39e95"; g.fillRect(0, 0, w, h);
    for (const y0 of [1.0, 5.2]) for (let x = 0; x < w; x += 6 * s) { g.fillStyle = "#2f3031"; g.fillRect(x + 0.45 * s, h - (y0 + 2.4) * s, 5.1 * s, 2.4 * s); }
    g.fillStyle = "#8e8981"; g.fillRect(0, h - 0.4 * s, w, 0.4 * s);
  }],
};

// ---------- builder ----------
export function buildRooseveltCollection({ THREE, origin = FILM_ORIGIN, trees = true } = {}) {
  const tex = (name, seed) => {
    const [mw, mh, draw] = TEX[name], s = Math.min(512 / mw, 512 / mh);
    return canvasTex(THREE, Math.round(mw * s), Math.round(mh * s), (g, w, h) => draw(g, w, h, s, rng(seed)));
  };
  const mat = (name, color, o = {}) => new THREE.MeshStandardMaterial({ name, color, roughness: 0.85, metalness: 0, side: THREE.DoubleSide, ...o });
  const tm = (name, key, seed, o) => { const map = tex(key, seed); return mat(name, map ? 0xffffff : o.flat, { roughness: o.rough ?? 0.8, ...(map ? { map } : {}) }); };
  const M = {
    store: tm("rc-storefront", "store", 3, { flat: 0x46505a, rough: 0.6 }),
    buff: tm("rc-precast", "buff", 5, { flat: 0xc6b391 }),
    terra: tm("rc-terracotta", "terra", 7, { flat: 0x9a4733 }),
    brick: tm("rc-brick", "brick", 11, { flat: 0x874a37 }),
    glass: tm("rc-glass", "glass", 13, { flat: 0x5a6e7c, rough: 0.5 }),
    garage: tm("rc-podium", "garage", 17, { flat: 0xa39e95 }),
    roof: mat("rc-roof", 0xbdbcb6),
    unit: mat("rc-rooftop-unit", 0x8f9296, { roughness: 0.6, metalness: 0.15 }),
    deck: mat("rc-paving", 0xc8bda9),
    road: mat("rc-drive", 0x6a6966),
    lawn: mat("rc-lawn", 0x62893f, { roughness: 0.95 }),
    bed: mat("rc-planting", 0x47652f, { roughness: 0.95 }),
    play: mat("rc-playground", 0xa9553b, { roughness: 0.9 }),
    trunk: mat("rc-trunk", 0x5a4634),
    crown: mat("rc-crown", 0x4f7a3a, { roughness: 0.9 }),
  };
  const bins = new Map();
  const bin = (m) => { if (!bins.has(m)) bins.set(m, { p: [], uv: [] }); return bins.get(m); };
  const tri = (m, a, b, c, ta, tb, tc) => { const g = bin(m); g.p.push(...a, ...b, ...c); g.uv.push(...ta, ...tb, ...tc); };
  // walls round a polygon from y0 to y1, the texture's band starting at y0 (v = (y - y0) / tile height)
  const walls = (m, poly, y0, y1, tw = 10, th = y1 - y0) => {
    let s = 0;
    for (let i = 0; i < poly.length; i++) {
      const [ax, az] = poly[i], [bx, bz] = poly[(i + 1) % poly.length], L = Math.hypot(bx - ax, bz - az);
      if (L < 0.05) continue;
      const u0 = s / tw, u1 = (s + L) / tw, v1 = (y1 - y0) / th;
      tri(m, [ax, y0, az], [bx, y0, bz], [bx, y1, bz], [u0, 0], [u1, 0], [u1, v1]);
      tri(m, [ax, y0, az], [bx, y1, bz], [ax, y1, az], [u0, 0], [u1, v1], [u0, v1]);
      s += L;
    }
  };
  const cap = (m, poly, y) => {
    const idx = THREE.ShapeUtils.triangulateShape(poly.map(([x, z]) => new THREE.Vector2(x, z)), []);
    for (let [a, b, c] of idx) {
      const A = poly[a], B = poly[b], C = poly[c];
      if ((B[1] - A[1]) * (C[0] - A[0]) - (B[0] - A[0]) * (C[1] - A[1]) < 0) [b, c] = [c, b];
      const P = [poly[a], poly[b], poly[c]];
      tri(m, [P[0][0], y, P[0][1]], [P[1][0], y, P[1][1]], [P[2][0], y, P[2][1]], [P[0][0] / 20, P[0][1] / 20], [P[1][0] / 20, P[1][1] / 20], [P[2][0] / 20, P[2][1] / 20]);
    }
  };
  // a block: storefront band at the deck, then its upper facade to the roof and parapet, and a roof
  const block = (poly, roof, upper, from = DECK, band = true) => {
    const [, th] = TEX[upper === M.brick ? "brick" : upper === M.terra ? "terra" : upper === M.glass ? "glass" : "buff"];
    const tw = TEX[upper === M.brick ? "brick" : upper === M.terra ? "terra" : upper === M.glass ? "glass" : "buff"][0];
    if (band) walls(M.store, poly, from, from + STORE, TEX.store[0], STORE);
    walls(upper, poly, band ? from + STORE : from, roof + PARAPET, tw, th);
    cap(M.roof, poly, roof);
  };

  // the podium and its deck
  walls(M.garage, BASE, 0, DECK, TEX.garage[0], DECK);
  cap(M.deck, BASE, DECK);
  // the wings, the north block and the cinema on it, the lofts and their taller sections
  block(NORTH, 25, M.terra);
  block(CINEMA, 28.3, M.terra, 25, false);
  block(WEST_LOW, 20, M.buff);
  block(EAST_LOW, 20, M.buff);
  block(WEST_LOFTS, 40, M.brick);
  block(EAST_LOFTS, 40, M.brick);
  block(WEST_TALL, 45.5, M.glass, 40, false);
  block(EAST_TALL, 45.5, M.glass, 40, false);
  for (const p of PAVILIONS) { walls(M.store, p, DECK, DECK + 4.5, TEX.store[0], 4.5); cap(M.roof, p, DECK + 4.5); }
  // the deck: the lawn inside Delano Court, the drive, gardens and the playground
  const inner = LOOP.slice(1, -1);
  cap(M.lawn, inner, DECK + 0.1);
  for (const g of GARDENS) cap(M.bed, g, DECK + 0.25);
  cap(M.play, PLAYGROUND, DECK + 0.25);
  const W = 3.2;
  for (let i = 0; i < LOOP.length - 1; i++) {
    const n = (k) => { const [ax, az] = LOOP[Math.max(0, k - 1)], [bx, bz] = LOOP[Math.min(LOOP.length - 1, k + 1)], L = Math.hypot(bx - ax, bz - az); return [-(bz - az) / L, (bx - ax) / L]; };
    const [a, b] = [LOOP[i], LOOP[i + 1]], na = n(i), nb = n(i + 1), y = DECK + 0.18;
    const P = (q, nn, sg) => [q[0] + nn[0] * W * sg, y, q[1] + nn[1] * W * sg];
    tri(M.road, P(a, na, 1), P(b, nb, 1), P(b, nb, -1), [0, 0], [1, 0], [1, 1]);
    tri(M.road, P(a, na, 1), P(b, nb, -1), P(a, na, -1), [0, 0], [1, 1], [0, 1]);
  }

  const group = new THREE.Group();
  group.name = "roosevelt-collection";
  for (const [m, g] of bins) {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(g.p, 3));
    geo.setAttribute("uv", new THREE.Float32BufferAttribute(g.uv, 2));
    geo.computeVertexNormals();
    const mesh = new THREE.Mesh(geo, m); mesh.name = m.name; group.add(mesh);
  }
  // rooftop units
  const ub = new THREE.BoxGeometry(1, 1, 1); ub.translate(0, 0.5, 0);
  const units = new THREE.InstancedMesh(ub, M.unit, UNITS.length); units.name = "rc-rooftop-units";
  const o = new THREE.Object3D(), r = rng(29);
  UNITS.forEach(([x, z, y], k) => { o.position.set(x, y, z); o.rotation.set(0, 0, 0); o.scale.set(3 + r() * 3, 1.6 + r(), 2 + r() * 2); o.updateMatrix(); units.setMatrixAt(k, o.matrix); });
  group.add(units);
  // trees: rows along both sides of Delano Court and round the north circle
  if (trees) {
    const spots = [];
    const along = (from, to, step, side, dist) => {        // walk LOOP between indices, offset to one side
      let carry = 0;
      for (let i = from; i < to; i++) {
        const [ax, az] = LOOP[i], [bx, bz] = LOOP[i + 1], L = Math.hypot(bx - ax, bz - az), nx = -(bz - az) / L, nz = (bx - ax) / L;
        for (let d = carry; d < L; d += step) spots.push([ax + (bx - ax) * d / L + nx * dist * side, az + (bz - az) * d / L + nz * dist * side]);
        carry = (carry - L) % step; if (carry < 0) carry += step;
      }
    };
    along(1, 13, 9, 1, 6.2);       // the east arm, outside (towards the east wing)
    along(1, 12, 12, -1, 5.6);     // the east arm, on the lawn
    along(25, 37, 9, 1, 6.2);      // the west arm, outside
    along(28, 36, 12, -1, 5.6);    // the west arm, on the lawn
    for (let k = 0; k < 8; k++) { const a = 0.35 + k * 0.33; spots.push([-9 + Math.cos(a) * 15.5, -74 - Math.sin(a) * 15.5]); }
    const inPoly = (x, z, p) => { let hit = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) { const [ax, az] = p[i], [bx, bz] = p[j]; if ((az > z) !== (bz > z) && x < (bx - ax) * (z - az) / (bz - az) + ax) hit = !hit; } return hit; };
    const blocked = [NORTH, WEST_LOW, EAST_LOW, WEST_LOFTS, EAST_LOFTS, ...PAVILIONS, PLAYGROUND];
    const ok = spots.filter(([x, z]) => z < 129 && z > -95 && !blocked.some((p) => inPoly(x, z, p)));
    const tg = new THREE.CylinderGeometry(0.16, 0.24, 3.2, 5, 1, true); tg.translate(0, 1.6, 0);
    const cg = new THREE.IcosahedronGeometry(2.3, 0); cg.translate(0, 4.6, 0);
    const trunks = new THREE.InstancedMesh(tg, M.trunk, ok.length), crowns = new THREE.InstancedMesh(cg, M.crown, ok.length);
    trunks.name = "rc-tree-trunks"; crowns.name = "rc-tree-crowns";
    const tr = rng(41);
    ok.forEach(([x, z], k) => {
      const s = 0.85 + tr() * 0.35;
      o.position.set(x, DECK + 0.1, z); o.rotation.set(0, tr() * 6.28, 0); o.scale.set(s, s, s); o.updateMatrix();
      trunks.setMatrixAt(k, o.matrix); crowns.setMatrixAt(k, o.matrix);
    });
    group.add(trunks, crowns);
  }
  const [ox, oz] = offset(origin);
  group.position.set(ox, 0, oz);
  return group;
}
