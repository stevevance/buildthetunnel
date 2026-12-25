/*
 * South River Park at Kinzie Park, 400 N Clinton St, Fulton River District, Chicago: the seven-story red brick condominium
 * building at the south edge of the Kinzie Park development, along Kinzie St between the tracks and Canal St. Pappageorge
 * Haymes; The Enterprise Companies with The Habitat Company; about 2000 (sources say 1998 to 2001). 54 homes.
 *
 * What it draws:
 *   - The stepped plan: brick bays set forward and back, balconies in the recesses, the bowed Canal St end, the entry bay on the
 *     private drive (north) with a balcony curving off each side of it.
 *   - A stone first floor, two shades of red brick split by a pale belt under the top floor, windows of two tall sashes over
 *     two short ones with pale sills, and the deep buff steel cornice.
 *   - The roof from Cook County's aerials: elevator penthouse, air handler and its ducts, condensers, flues and hatch.
 *   - Planting beds, the entry walk and canopy, the garage drive. No street trees.
 *
 * Measured: the plan (OpenStreetMap way 210270337, squared up; recess depths and the bow from the 2019, 2024 and 2025 aerials);
 *   roof deck 24.2 m, penthouse 28.6 m, air handler 26.1 m and canopy 3.8 m (2022 LiDAR); roof layout (aerials, about 0.3 m).
 * Scaled from photos (about 0.3 m): 3.25 m floors, window sizes, belt, cornice, the east front's 2 + 5 + 2 windows.
 * Assumed: the window layout of the west wall and of most of the north and south fronts, all of the first floor, the entry bay's
 *   glazing, planting, light wear.
 *
 * Replaces OpenStreetMap way 210270337. The townhouse that touches the west wall (way 210270345) stays on the basemap.
 * About 46,000 triangles, 5 materials. Sources and notes: model-library/south-river-park/south-river-park.md.
 *
 *   import { buildSouthRiverPark } from "./south-river-park.js";
 *   scene.add(buildSouthRiverPark({ THREE, origin }));
 * Local meters: x east, z south, y up. Needs a DOM with <canvas>.
 */
export const SOUTH_RIVER_PARK_CENTRE = [-87.640739, 41.889302];
const LON0 = SOUTH_RIVER_PARK_CENTRE[0], LAT0 = SOUTH_RIVER_PARK_CENTRE[1];
const MX = 111320 * Math.cos(LAT0 * Math.PI / 180), MZ = 111070;
const lonLat = (x, z) => [LON0 + x / MX, LAT0 - z / MZ];
// how far the model reaches, beds and canopy included: [west, south, east, north]
export const SOUTH_RIVER_PARK_BBOX = [...lonLat(-28.1, 13.9), ...lonLat(31.2, -16.3)];
// a function from [lon, lat] to local meters round the given origin
const local = ([lon0, lat0]) => { const k = 111320 * Math.cos(lat0 * Math.PI / 180); return (lon, lat) => [(lon - lon0) * k, (lat0 - lat) * MZ]; };

// the building's outline from OpenStreetMap, in meters from the center
const OSM_RING = [[-20.15, 11.08], [-20.33, 9.66], [-23.92, 9.64], [-24.02, 10.4], [-27.32, 10.36], [-27.55, -3.41], [-27.65, -8.74], [-24.24, -8.81],
  [-24.06, -7.86], [-20.75, -8.21], [-20.74, -9.73], [-7.04, -9.81], [-7.03, -12.07], [6.76, -12.34], [6.84, -9.97], [20.63, -10.24], [20.8, -8.63],
  [24.11, -8.7], [24.02, -9.65], [27.84, -9.8], [27.8, -5.2], [28.11, -3.39], [28.36, -1.84], [28.4, -0.34], [28.47, 0.98], [28.26, 3.25], [27.96, 5.71],
  [28.02, 9.49], [24.15, 9.55], [24.25, 8.7], [20.85, 8.77], [21.02, 10.66], [14.13, 10.51], [14.14, 9.66], [11.02, 9.64], [11.01, 11.43],
  [-10.43, 11.54], [-10.51, 9.65], [-13.91, 9.62], [-13.82, 11.14], [-17.12, 11.11]];

/** The basemap building this model replaces, as one closed ring [x, z, x, z, ...] of local meters round origin. */
export function southRiverParkBuildingFootprints(origin = SOUTH_RIVER_PARK_CENTRE) {
  const L = local(origin);
  return [[...OSM_RING, OSM_RING[0]].flatMap(([x, z]) => L(...lonLat(x, z)))];
}
export const southRiverParkSite = southRiverParkBuildingFootprints;

// heights in meters over the street
const FLOOR = (k) => 4.2 + 3.25 * (k - 2);                 // finished floor of story k, 2 to 7
const DECK = 24.2, CORNICE = 23.6, PARAPET = 24.95, BASE = 4.0, SILL = 0.35, HEAD = 2.58;
// colors
const BRICK_TOP = "#bf7461", BRICK_LOW = "#a8685c", BRICK_SHADE = "#8d544a", STONE = "#c9bea8", BUFF = "#d3cab4", COPING = "#e6e1d5", SILL_C = "#d9d2c3";
const FRAME = "#6d6b65", CONCRETE = "#aca698", RAIL = "#a9a89f", METAL = "#c2c5c4";

export function buildSouthRiverPark({ THREE, origin = SOUTH_RIVER_PARK_CENTRE }) {
  const [ox, oz] = local(origin)(LON0, LAT0), g = new THREE.Group();
  g.name = "south-river-park";
  g.position.set(ox, 0, oz);
  let seed = 41;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };   // the same on every build

  // ======== textures, near white so the vertex colors tint them ========
  const tex = (w, h, draw) => {
    const cv = document.createElement("canvas"); cv.width = w; cv.height = h; draw(cv.getContext("2d"), w, h);
    const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; return t;
  };
  const gray = (v) => "rgb(" + v + "," + v + "," + v + ")";
  // Norman brick: long, thin bricks, 40 courses of 8 cm and 8 bricks of 40 cm in a 3.2 m tile
  const brick = tex(1024, 1024, (c, w, h) => {
    c.fillStyle = "#d9d3cc"; c.fillRect(0, 0, w, h);
    const ch = h / 40, bw = w / 8;
    for (let r = 0; r < 40; r++) for (let i = -1; i < 8; i++) { c.fillStyle = gray(Math.round(218 + rnd() * 37)); c.fillRect(i * bw + (r % 2) * bw / 2 + 2, r * ch + 2, bw - 4, ch - 5); }
  });
  // built-up roofing: long seams, patches and stains, a 12 m tile
  const roofing = tex(1024, 1024, (c, w, h) => {
    c.fillStyle = gray(216); c.fillRect(0, 0, w, h);
    for (let i = 0; i < 60; i++) { c.fillStyle = "rgba(" + (rnd() < 0.5 ? "120,116,108" : "250,248,242") + ",0.07)"; c.fillRect(rnd() * w, rnd() * h, 40 + rnd() * 260, 20 + rnd() * 80); }
    for (let r = 0; r < 12; r++) { c.fillStyle = "rgba(90,88,84,0.45)"; c.fillRect(0, r * h / 12, w, 3); }
  });
  const M = (o) => new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.92, metalness: 0, ...o });
  const mats = { brick: M({ map: brick }), roof: M({ map: roofing }), paint: M({ roughness: 0.85 }), glass: M({ roughness: 0.5, metalness: 0.1 }), ground: M({ roughness: 1 }) };
  const TILE = { brick: 3.2, roof: 12, paint: 1, glass: 1, ground: 1 };
  const bins = Object.fromEntries(Object.keys(mats).map((k) => [k, { p: [], n: [], t: [], c: [] }]));
  const rgb = (hex, k = 1) => { const c = new THREE.Color(hex); return [c.r * k, c.g * k, c.b * k]; };

  // one flat convex face; the winding is turned to match its normal n
  const poly = (mat, pts, n, col, uv) => {
    const b = bins[mat], [a, q, r] = pts, s = TILE[mat];
    const e = [q[0] - a[0], q[1] - a[1], q[2] - a[2]], f = [r[0] - a[0], r[1] - a[1], r[2] - a[2]];
    const flip = (e[1] * f[2] - e[2] * f[1]) * n[0] + (e[2] * f[0] - e[0] * f[2]) * n[1] + (e[0] * f[1] - e[1] * f[0]) * n[2] < 0;
    // walls: distance along the wall and height; flat faces: x and z
    const U = uv || ((p) => Math.abs(n[1]) > 0.7 ? [p[0], p[2]] : [p[0] * -n[2] + p[2] * n[0], p[1]]);
    for (let i = 1; i < pts.length - 1; i++) for (const p of flip ? [a, pts[i + 1], pts[i]] : [a, pts[i], pts[i + 1]]) { const w = U(p); b.p.push(...p); b.n.push(...n); b.t.push(w[0] / s, w[1] / s); b.c.push(...col); }
  };
  // a box between two points on plan, w wide, from y0 to y1; o.top false leaves the top off, o.ends false the ends
  const beam = (mat, [x0, z0], [x1, z1], w, y0, y1, col, o = {}) => {
    const L = Math.hypot(x1 - x0, z1 - z0), d = [(x1 - x0) / L, (z1 - z0) / L], m = [-d[1], d[0]], h = w / 2;
    const P = (s, t, y) => [x0 + d[0] * s + m[0] * t, y, z0 + d[1] * s + m[1] * t];
    for (const t of [h, -h]) { const k = Math.sign(t); poly(mat, [P(0, t, y0), P(L, t, y0), P(L, t, y1), P(0, t, y1)], [m[0] * k, 0, m[1] * k], col); }
    if (o.ends !== false) for (const s of [0, L]) { const k = s ? 1 : -1; poly(mat, [P(s, -h, y0), P(s, h, y0), P(s, h, y1), P(s, -h, y1)], [d[0] * k, 0, d[1] * k], col); }
    if (o.top !== false) poly(o.topMat || mat, [P(0, -h, y1), P(L, -h, y1), P(L, h, y1), P(0, h, y1)], [0, 1, 0], o.topColor || col);
    if (o.bottom) poly(mat, [P(0, -h, y0), P(L, -h, y0), P(L, h, y0), P(0, h, y0)], [0, -1, 0], col);
  };
  const box = (mat, x0, x1, z0, z1, y0, y1, col, o) => beam(mat, [x0, (z0 + z1) / 2], [x1, (z0 + z1) / 2], z1 - z0, y0, y1, col, o);
  // a flat face over any outline (convex or not), facing up or down
  const plate = (mat, ring, y, up, col) => { for (const t of THREE.ShapeUtils.triangulateShape(ring.map(([x, z]) => new THREE.Vector2(x, z)), [])) poly(mat, t.map((i) => [ring[i][0], y, ring[i][1]]), [0, up, 0], col); };
  const slab = (mat, ring, y0, y1, col, sideCol = col) => {
    plate(mat, ring, y1, 1, col); if (y0 > 0.2) plate(mat, ring, y0, -1, sideCol);
    let area = 0; ring.forEach((a, i) => { const b = ring[(i + 1) % ring.length]; area += a[0] * b[1] - b[0] * a[1]; });
    ring.forEach((a, i) => { const b = ring[(i + 1) % ring.length], L = Math.hypot(b[0] - a[0], b[1] - a[1]), k = area > 0 ? 1 : -1;
      poly(mat, [[a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]]], [k * (b[1] - a[1]) / L, 0, -k * (b[0] - a[0]) / L], sideCol); });
  };
  const tube = (mat, x, z, r, y0, y1, col, n = 8) => {
    const P = (i, y) => [x + Math.cos(i * 2 * Math.PI / n) * r, y, z + Math.sin(i * 2 * Math.PI / n) * r];
    for (let i = 0; i < n; i++) { const a = (i + 0.5) * 2 * Math.PI / n; poly(mat, [P(i, y0), P(i + 1, y0), P(i + 1, y1), P(i, y1)], [Math.cos(a), 0, Math.sin(a)], col); }
    poly(mat, Array.from({ length: n }, (_, i) => P(i, y1)), [0, 1, 0], col);
  };

  // ======== walls ========
  /*
   * One story of one straight wall, from A to B with the outside on the right-hand side seen from above (south walls run west to
   * east). Openings are cut out of it: { s: middle, w: width, y0, y1, kind }. Glass sits 16 cm behind the wall face.
   */
  const GLASS = ["#4b5359", "#565d61", "#424a51", "#6f7371", "#80827d"];           // darker panes, and paler ones with blinds down
  const wall = (A, B, y0, y1, ops, mat, col) => {
    const L = Math.hypot(B[0] - A[0], B[1] - A[1]), d = [(B[0] - A[0]) / L, (B[1] - A[1]) / L], n = [-d[1], 0, d[0]];
    const P = (s, y, o = 0) => [A[0] + d[0] * s + n[0] * o, y, A[1] + d[1] * s + n[2] * o];
    const quad = (m, s0, s1, a, b, o, c) => poly(m, [P(s0, a, o), P(s1, a, o), P(s1, b, o), P(s0, b, o)], n, c);
    let from = 0;
    for (const q of [...ops].sort((a, b) => a.s - b.s)) {
      const s0 = q.s - q.w / 2, s1 = q.s + q.w / 2, IN = -0.16;
      quad(mat, from, s0, y0, y1, 0, col); from = s1;
      if (q.y0 > y0) quad(mat, s0, s1, y0, q.y0, 0, col);
      if (q.y1 < y1) quad(mat, s0, s1, q.y1, y1, 0, col);
      // the four sides of the opening
      const dark = col.map((v) => v * 0.8);
      poly(mat, [P(s0, q.y0), P(s0, q.y1), P(s0, q.y1, IN), P(s0, q.y0, IN)], [d[0], 0, d[1]], dark);
      poly(mat, [P(s1, q.y0), P(s1, q.y1), P(s1, q.y1, IN), P(s1, q.y0, IN)], [-d[0], 0, -d[1]], dark);
      poly(mat, [P(s0, q.y1), P(s1, q.y1), P(s1, q.y1, IN), P(s0, q.y1, IN)], [0, -1, 0], dark);
      poly(mat, [P(s0, q.y0), P(s1, q.y0), P(s1, q.y0, IN), P(s0, q.y0, IN)], [0, 1, 0], dark);
      const fr = rgb(FRAME), F = -0.08, bar = (a, b, c, e) => quad("paint", a, b, c, e, F, fr);
      if (q.kind === "garage") {                                                       // a paneled overhead door
        quad("paint", s0, s1, q.y0, q.y1, IN, rgb("#8d8778"));
        for (let y = q.y0 + 0.5; y < q.y1 - 0.2; y += 0.55) bar(s0, s1, y, y + 0.05);
        continue;
      }
      if (q.kind === "louver") { quad("paint", s0, s1, q.y0, q.y1, IN, rgb("#4a4a47")); for (let y = q.y0 + 0.1; y < q.y1 - 0.05; y += 0.22) bar(s0, s1, y, y + 0.1); continue; }
      // glass, in as many lights as the opening has
      const lights = q.lights || 2, T = q.kind ? q.y0 : q.y0 + 0.62, lw = q.w / lights;
      const blind = rnd() < 0.55;
      for (let i = 0; i < lights; i++) quad("glass", s0 + i * lw, s0 + (i + 1) * lw, T, q.y1, IN, rgb(GLASS[blind ? 3 + (i + Math.floor(rnd() * 2)) % 2 : Math.floor(rnd() * 3)], 0.95 + rnd() * 0.1));
      if (T > q.y0) quad("glass", s0, s1, q.y0, T, IN, rgb(GLASS[Math.floor(rnd() * 3)]));
      // frame, the bars between the lights, and the low bar over the two short ones
      bar(s0, s1, q.y1 - 0.07, q.y1); bar(s0, s1, q.y0, q.y0 + 0.07); bar(s0, s0 + 0.07, q.y0 + 0.07, q.y1 - 0.07); bar(s1 - 0.07, s1, q.y0 + 0.07, q.y1 - 0.07);
      for (let i = 1; i < lights; i++) bar(s0 + i * lw - 0.05, s0 + i * lw + 0.05, q.y0 + 0.07, q.y1 - 0.07);
      if (T > q.y0) for (let i = 0; i < lights; i++) bar(s0 + i * lw + (i ? 0.05 : 0.07), s0 + (i + 1) * lw - (i < lights - 1 ? 0.05 : 0.07), T - 0.04, T + 0.04);
      if (!q.kind || q.kind === "ribbon") {                                             // the pale sill
        const a = P(s0 - 0.04, 0, 0.02), b = P(s1 + 0.04, 0, 0.02); beam("paint", [a[0], a[2]], [b[0], b[2]], 0.16, q.y0 - 0.1, q.y0 + 0.03, rgb(SILL_C), { bottom: true });
      }
    }
    quad(mat, from, L, y0, y1, 0, col);
  };

  // the bowed Canal St end: five window facets with a narrower pier facet between each two
  const BOW0 = 5.1, BOW1 = -4.8, bow = [];
  { const mid = (BOW0 + BOW1) / 2, half = (BOW0 - BOW1) / 2, X = (z) => 27.85 + 0.72 * (1 - ((z - mid) / half) ** 2), W = 1.42, G = (2 * half - 5 * W) / 5;
    let z = BOW0; bow.push([X(z), z]); z -= G / 2; bow.push([X(z), z]);
    for (let i = 0; i < 5; i++) { z -= W; bow.push([X(z), z]); z -= i < 4 ? G : G / 2; bow.push([X(z), z]); } }

  /*
   * The plan as straight walls in order: south front west to east, Canal St end, north front east to west, west wall.
   * Each has its corner, then what its upper floors (w: window middles, b: balcony door) and first floor (g) hold.
   */
  const plan = [
    { p: [-27.5, 10.4], w: [0.95, 2.55], g: ["louver", 1.75] },
    { p: [-24, 10.4] },
    { p: [-24, 9.2], b: 1.9 },
    { p: [-20.2, 9.2] },
    { p: [-20.2, 11.1], w: [1.1, 3.15, 5.2], g: ["garage", 3.3] },
    { p: [-13.9, 11.1] },
    { p: [-13.9, 9.65], b: 1.7, g: ["door", 1.7] },
    { p: [-10.5, 9.65] },
    { p: [-10.5, 11.45], w: [1.4, 3.4], g: ["louver", 2.4] },
    { p: [-5.8, 11.45] },
    { p: [-5.8, 11.85], w: [1.4, 3.1, 8.9, 10.6], b: 6, g: ["louver", 2.2, 6, 9.8] },
    { p: [6.4, 11.85] },
    { p: [6.4, 11.45], w: [1.25, 3.25], g: ["louver", 2.3] },
    { p: [11, 11.45] },
    { p: [11, 9.65], b: 1.55 },
    { p: [14.1, 9.65] },
    { p: [14.1, 10.55], w: [1.3, 3.4, 5.5], g: ["louver", 1.7, 5.1] },
    { p: [20.9, 10.55] },
    { p: [20.9, 8.6], b: 1.65 },
    { p: [24.2, 8.6] },
    { p: [24.2, 9.5], w: [1.05, 2.7], g: ["louver", 1.85] },
    { p: [27.9, 9.5], w: [1.0, 2.6], g: ["louver", 1.8] },
    { p: [27.9, 5.7], notch: true },
    { p: [27.62, 5.7], notch: true },
    { p: [27.62, 5.1], notch: true },
    ...bow.slice(0, -1).map((p, i) => ({ p, ...(i % 2 ? { w: [0.71], g: ["louver", 0.71] } : {}) })),
    { p: bow[bow.length - 1], notch: true },
    { p: [27.62, -4.8], notch: true },
    { p: [27.62, -5.4], notch: true },
    { p: [27.9, -5.4], w: [1.55, 3.2], g: ["louver", 2.4] },
    { p: [27.9, -9.8], w: [1.1, 2.75], g: ["louver", 1.9] },
    { p: [24.1, -9.8] },
    { p: [24.1, -8.5], b: 1.7 },
    { p: [20.7, -8.5] },
    { p: [20.7, -10.1], w: [1.3, 3.4, 6.2, 8.3], b: 12.1, g: ["louver", 2.35, 7.25] },
    { p: [6.8, -10.1] },
    { p: [6.8, -12.2], w: [1.15, 2.85, 10.95, 12.65], ribbon: 6.9, g: ["lobby", 2, 6.9, 11.8] },
    { p: [-7, -12.2] },
    { p: [-7, -9.8], b: 1.8, w: [5.6, 7.7, 10.4, 12.5], g: ["louver", 6.65, 11.45] },
    { p: [-20.75, -9.8] },
    { p: [-20.75, -8.1], b: 1.67 },
    { p: [-24.1, -8.1] },
    { p: [-24.1, -8.8], w: [0.9, 2.45] },
    { p: [-27.5, -8.8], w: [9.2, 12.2, 15.2, 17.8], high: [2.2, 4.8] },
  ];
  plan.forEach((s, i) => {
    const A = s.p, B = plan[(i + 1) % plan.length].p, L = Math.hypot(B[0] - A[0], B[1] - A[1]);
    // first floor: stone, with the garage and service doors, the lobby, and dark louvered openings to the garage
    const G = s.g || [], ops = G.slice(1).map((m, j) => G[0] === "garage" ? { s: m, w: 4.8, y0: 0, y1: 2.9, kind: "garage" } : G[0] === "door" ? { s: m, w: 1.1, y0: 0, y1: 2.3, kind: "garage" }
      : G[0] === "lobby" ? (j === 1 ? { s: m, w: 3.6, y0: 0, y1: 2.9, kind: "door", lights: 4 } : { s: m, w: 2.6, y0: 0.7, y1: 2.9, kind: "door", lights: 3 }) : { s: m, w: 1.3, y0: 1.5, y1: 2.9, kind: "louver" });
    wall(A, B, 0, BASE, ops, "paint", rgb(STONE));
    // floors 2 to 7: brick, a lighter shade over the belt
    for (let k = 2; k <= 7; k++) {
      const y0 = k === 2 ? BASE : FLOOR(k) - 0.2, y1 = k === 7 ? CORNICE + 0.05 : FLOOR(k + 1) - 0.2, F = FLOOR(k);
      const up = [...(s.w || []), ...(k >= 6 ? s.high || [] : [])].map((m) => ({ s: m, w: 1.24, y0: F + SILL, y1: F + HEAD }));
      if (s.b) up.push({ s: s.b, w: 2.3, y0: F, y1: F + 2.4, kind: "door", lights: 3 });
      if (s.ribbon) up.push({ s: s.ribbon, w: 5.4, y0: F + SILL, y1: F + HEAD + 0.1, kind: "ribbon", lights: 6 });
      wall(A, B, y0, y1, up, "brick", rgb(s.b && L < 4 ? BRICK_SHADE : k === 7 ? BRICK_TOP : BRICK_LOW, k === 7 || k > 4 ? 1 : 0.95));
    }
  });

  // ======== bands that run round the whole outline ========
  // the outline moved out by d, with mitered corners
  const offset = (ring, d) => ring.map((p, i) => {
    const a = ring[(i + ring.length - 1) % ring.length], b = ring[(i + 1) % ring.length];
    const nrm = (u, v) => { const l = Math.hypot(v[0] - u[0], v[1] - u[1]); return [-(v[1] - u[1]) / l, (v[0] - u[0]) / l]; };
    const m = nrm(a, p), n = nrm(p, b), k = d / (1 + m[0] * n[0] + m[1] * n[1]);
    return [p[0] + (m[0] + n[0]) * k, p[1] + (m[1] + n[1]) * k];
  });
  // a profile [[out, y], ...] swept round a ring; each step has its own color
  const sweep = (ring, prof, cols) => {
    const rings = prof.map(([d]) => offset(ring, d));
    for (let j = 0; j < prof.length - 1; j++) ring.forEach((_, i) => {
      const e = (i + 1) % ring.length, a = rings[j][i], b = rings[j][e], c = rings[j + 1][e], q = rings[j + 1][i], L = Math.hypot(ring[e][0] - ring[i][0], ring[e][1] - ring[i][1]);
      const o = [-(ring[e][1] - ring[i][1]) / L, (ring[e][0] - ring[i][0]) / L], dd = prof[j + 1][0] - prof[j][0], dy = prof[j + 1][1] - prof[j][1], l = Math.hypot(dd, dy);
      poly("paint", [[a[0], prof[j][1], a[1]], [b[0], prof[j][1], b[1]], [c[0], prof[j + 1][1], c[1]], [q[0], prof[j + 1][1], q[1]]], [o[0] * dy / l, -dd / l, o[1] * dy / l], cols[j] || cols[cols.length - 1]);
    });
  };
  const ringAll = plan.map((s) => s.p), ringTop = plan.filter((s) => !s.notch || bow.includes(s.p)).map((s) => s.p);
  const buff = rgb(BUFF), cap = rgb(COPING);
  sweep(ringTop, [[-0.4, CORNICE], [0.18, CORNICE], [0.18, 23.8], [0.09, 23.86], [0.09, 24.4], [0.3, 24.56], [0.42, 24.7], [0.42, PARAPET], [-0.32, PARAPET], [-0.32, DECK - 0.05]], [rgb(BUFF, 0.85), buff, cap, buff, buff, cap, cap, cap, rgb("#b7b1a4")]);
  sweep(ringAll, [[-0.05, 20.12], [0.05, 20.12], [0.05, 20.3], [-0.05, 20.34]], [cap, cap, cap]);         // the belt under the top floor
  sweep(ringAll, [[-0.05, BASE - 0.12], [0.08, BASE - 0.12], [0.08, BASE + 0.1], [-0.05, BASE + 0.16]], [rgb(STONE), cap, cap]);   // the ledge over the stone
  // the small blocks in the cornice where the bow meets the flat ends, and the raised parapet over the middle of the south front
  for (const z of [5.4, -5.1]) box("paint", 27.9, 28.42, z - 0.34, z + 0.34, 23.72, PARAPET + 0.1, buff, { bottom: true, topColor: cap });
  box("paint", -5.9, 6.5, 11.62, 12.36, PARAPET - 0.12, PARAPET + 0.42, buff, { bottom: true, topColor: cap });

  // ======== balconies ========
  // a railing along a line of points: rails top and bottom and thin bars between
  const rail = (pts, y) => {
    const c = rgb(RAIL);
    for (let i = 0; i < pts.length - 1; i++) {
      const [a, b] = [pts[i], pts[i + 1]], L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.round(L / 0.17));
      beam("paint", a, b, 0.07, y + 1.0, y + 1.07, c, { bottom: true }); beam("paint", a, b, 0.05, y + 0.1, y + 0.15, c);
      for (let j = i ? 1 : 0; j <= n; j++) { const x = a[0] + (b[0] - a[0]) * j / n, z = a[1] + (b[1] - a[1]) * j / n; beam("paint", [x - 0.014, z], [x + 0.014, z], 0.028, j % 8 ? y + 0.15 : y, y + 1.0, c, { top: false }); }
    }
  };
  const conc = rgb(CONCRETE), concSide = rgb(CONCRETE, 0.92);
  /* balconies in the recesses: [x west, x east, recess wall, wall west of it, wall east of it, out]; out is +1 south, -1 north */
  const recesses = [[-24, -20.2, 9.2, 10.4, 11.1, 1], [-13.9, -10.5, 9.65, 11.1, 11.45, 1], [11, 14.1, 9.65, 11.45, 10.55, 1], [20.9, 24.2, 8.6, 10.55, 9.5, 1], [-1.7, 2.1, 11.85, 11.85, 11.85, 1], [20.7, 24.1, -8.5, -10.1, -9.8, -1], [-24.1, -20.75, -8.1, -8.8, -9.8, -1]];
  for (const [x0, x1, zi, zw, ze, o] of recesses) {
    const face = o > 0 ? Math.max(zw, ze) : Math.min(zw, ze), zo = face + o * 0.75, back = zi - o * 0.12;
    for (let k = 2; k <= 7; k++) {
      const y = FLOOR(k) - 0.06, r = 0.09;
      slab("paint", [[x0 - 0.1, back], [x1 + 0.1, back], [x1 + 0.1, zo], [x0 - 0.1, zo]], y - 0.32, y, conc, concSide);
      rail([[x0, zw + o * 0.03], [x0, zo - o * r], [x1, zo - o * r], [x1, ze + o * 0.03]], y);
    }
  }
  // the two balconies that curve from the entry bay's sides to the north wall
  for (const [xc, zc, s] of [[6.8, -10.1, 1], [-7, -9.8, -1]]) {
    const rz = -12.55 - zc, arc = (d) => Array.from({ length: 9 }, (_, i) => { const a = i * Math.PI / 16; return [xc + s * (0.06 + (3.6 - d) * Math.sin(a)), zc + (rz + d) * Math.cos(a)]; });
    for (let k = 2; k <= 7; k++) { const y = FLOOR(k) - 0.06; slab("paint", [[xc - s * 0.1, zc + 0.1], [xc - s * 0.1, -12.55], ...arc(0), [xc + s * 3.66, zc + 0.1]], y - 0.32, y, conc, concSide); rail(arc(0.09), y); }
  }

  // ======== entry canopy, north ========
  const steel = rgb("#59625f");
  box("paint", -3.1, 2.3, -15.9, -12.15, 3.55, 3.72, steel, { bottom: true, topColor: rgb("#7f9a9b") });
  for (const x of [-1.75, -0.4, 0.95]) box("paint", x - 0.05, x + 0.05, -15.85, -12.2, 3.68, 3.8, steel);
  for (const x of [-2.8, 2.0]) { tube("paint", x, -15.6, 0.13, 0.05, 3.58, steel); box("paint", x - 0.28, x + 0.28, -15.88, -15.32, 0, 0.75, rgb(STONE), { topColor: cap }); }

  // ======== roof ========
  plate("roof", offset(ringTop, -0.3), DECK, 1, rgb("#68665f"));
  // the elevator and stair penthouse: brick, with a pale coping round a dark roof
  const pent = [[-4.6, -6.3], [-1.2, -6.3], [-1.2, -7.4], [0.7, -7.4], [0.7, -6.3], [4.2, -6.3], [4.2, -2.7], [-4.6, -2.7]].reverse();
  pent.forEach((a, i) => { const b = pent[(i + 1) % pent.length], L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = [-(b[1] - a[1]) / L, 0, (b[0] - a[0]) / L]; poly("brick", [[a[0], DECK, a[1]], [b[0], DECK, b[1]], [b[0], 28.2, b[1]], [a[0], 28.2, a[1]]], n, rgb(BRICK_LOW)); });
  sweep(pent, [[-0.05, 28.15], [0.1, 28.15], [0.1, 28.75], [-0.3, 28.75], [-0.3, 28.35]], [buff, cap, cap, cap]);
  plate("roof", offset(pent, -0.25), 28.4, 1, rgb("#5f5d57"));
  box("paint", 2.2, 3.2, -2.75, -2.62, DECK, DECK + 2.1, rgb("#77756c"));
  // the air handler, its long duct to the south parapet, and the pair of ducts from the penthouse
  const duct = rgb("#d9dbd8"), body = rgb("#c9c4b6");
  box("paint", -0.7, 2.6, 4.9, 7.2, DECK, 26.1, body);
  for (const [x, z] of [[2.05, 5.5], [2.05, 6.55]]) tube("paint", x, z, 0.4, 26.05, 26.28, rgb("#55534e"), 10);
  beam("paint", [-7.3, 10.7], [-7.3, 5.95], 0.8, DECK + 0.25, DECK + 1.0, duct, { bottom: true });
  beam("paint", [-6.95, 6.3], [-2.0, 6.3], 0.72, DECK + 0.28, DECK + 0.95, duct, { bottom: true });
  beam("paint", [-2.3, 6.35], [-0.4, 5.4], 0.7, DECK + 0.24, DECK + 0.9, duct, { bottom: true });
  beam("paint", [-1.85, -0.9], [1.35, -0.9], 0.8, DECK + 0.3, DECK + 1.15, duct, { bottom: true });
  beam("paint", [-1.8, -0.95], [-1.8, 1.4], 0.8, DECK + 0.26, DECK + 1.1, duct, { bottom: true });
  beam("paint", [1.3, -0.95], [1.3, 5.1], 0.8, DECK + 0.22, DECK + 1.06, duct, { bottom: true });
  beam("paint", [-1.95, 1.05], [0.95, 4.1], 0.7, DECK + 0.34, DECK + 1.2, duct, { bottom: true });
  for (const [x, z] of [[-1.8, 0.6], [1.3, 0.6], [1.3, 3.4], [-7.3, 9.4], [-4.6, 6.3]]) box("paint", x - 0.3, x + 0.3, z - 0.1, z + 0.1, DECK, DECK + 0.3, rgb("#6e6c66"), { top: false });
  // the white hatch or skylight curb
  box("paint", 9.6, 12.4, -6.6, -3.3, DECK, DECK + 0.55, rgb("#ecebe6"));
  // condensers on sleepers, in blocks of six or so: [x, z of the middle, columns, rows]
  for (const [cx, cz, nx, nz] of [[-10.3, -2.2, 3, 2], [-17.1, -0.6, 4, 2], [-23.9, 5.1, 3, 2], [-12.3, 5.3, 3, 2], [-4.6, 4.3, 3, 2], [5.9, 0.1, 3, 2], [10.2, 2.0, 3, 2], [16.5, -2.1, 3, 2], [17.8, 2.6, 4, 2]]) for (let j = 0; j < nz; j++) {
    const z = cz + (j - (nz - 1) / 2) * 1.15;
    for (const o of [-0.24, 0.24]) box("paint", cx - nx * 0.52, cx + nx * 0.52, z + o - 0.05, z + o + 0.05, DECK, DECK + 0.14, rgb("#7a6a55"));
    for (let i = 0; i < nx; i++) { const x = cx + (i - (nx - 1) / 2) * 1.02, h = 0.62 + rnd() * 0.12; box("paint", x - 0.37, x + 0.37, z - 0.37, z + 0.37, DECK + 0.12, DECK + 0.12 + h, rgb(METAL, 0.88 + rnd() * 0.16)); tube("paint", x, z, 0.27, DECK + 0.1 + h, DECK + 0.18 + h, rgb("#4d4f4e"), 8); }
  }
  // flues in threes, each with a cap: [x, z, along x or z]
  for (const [x, z, a] of [[-19.8, -6.3, 1], [-11.3, -7.0, 1], [1.5, -9.7, 1], [24.6, -5.0, 0], [24.6, 4.8, 0], [-21.8, 8.3, 1], [-17.1, 8.3, 1], [10.1, 8.0, 1], [1.8, 8.7, 1]]) for (let i = -1; i <= 1; i++) {
    const X = x + (a ? 0 : i * 0.62), Z = z + (a ? i * 0.62 : 0), h = 1.35 + 0.15 * (i + 1); tube("paint", X, Z, 0.14, DECK, DECK + h, rgb("#a9acab")); tube("paint", X, Z, 0.22, DECK + h - 0.02, DECK + h + 0.14, rgb("#8d908f"));
  }
  // small vents and curbs
  for (const [x, z] of [[-25.2, 1.4], [-23.6, 1.9], [-22.3, 1.6], [-13.0, -0.8], [-7.1, -0.6], [-21.0, 3.3], [-18.6, 2.6], [-12.4, 3.4], [-9.3, 3.4], [-6.8, 2.2], [-4.6, 1.6], [12.9, -1.4], [14.2, -5.2], [14.6, 3.1], [13.7, 5.4], [10.9, 4.1], [21.6, 3.3], [17.0, -9.0], [18.2, 9.1], [20.9, -0.2], [-5.9, -5.1], [8.7, -3.1]]) {
    const s = 0.2 + rnd() * 0.12, h = 0.3 + rnd() * 0.35; box("paint", x - s, x + s, z - s, z + s, DECK, DECK + h, rgb(METAL, 0.85 + rnd() * 0.2));
  }

  // ======== grounds ========
  const lawn = rgb("#75834f"), soil = rgb("#6a6a48"), walk = rgb("#c0baad");
  for (const r of [[-27.35, -19.7, 10.2, 13.3], [-10.9, 27.7, 9.3, 13.3]]) box("ground", r[0], r[1], r[2], r[3], 0, 0.14, lawn);
  box("ground", 27.75, 31.0, -9.7, 13.3, 0, 0.16, soil);
  box("ground", -19.5, -14.0, 11.0, 13.6, 0, 0.08, walk); box("ground", -12.8, -11.1, 9.5, 13.6, 0, 0.09, walk);
  box("ground", -26.5, -3.4, -15.6, -8.0, 0, 0.15, soil); box("ground", 2.6, 27.3, -15.6, -8.4, 0, 0.15, soil);
  box("ground", -3.2, 2.4, -16.1, -12.1, 0, 0.07, walk);
  // clipped shrubs, as low domes
  const ball = new THREE.IcosahedronGeometry(1, 1).toNonIndexed(), bp = ball.attributes.position, GREENS = ["#5d7540", "#4e6838", "#6c8248", "#47603a"];
  const shrub = (x, z, r, h) => {
    const O = bins.ground, c = rgb(GREENS[Math.floor(rnd() * 4)], 0.9 + rnd() * 0.2), q = rnd() * 6;
    for (let i = 0; i < bp.count; i += 3) {
      const v = [0, 1, 2].map((j) => [bp.getX(i + j), bp.getY(i + j), bp.getZ(i + j)]);
      if (v.every((p) => p[1] < 0)) continue;                                           // nothing below the middle: it is in the ground
      for (const p of v) { const w = 1 + 0.1 * Math.sin(p[0] * 5 + q) * Math.cos(p[2] * 5); O.p.push(x + p[0] * r * w, Math.max(0.1, 0.12 + p[1] * h * w), z + p[2] * r * w); O.n.push(...p); O.t.push(0, 0); O.c.push(...c.map((k) => k * (0.78 + 0.25 * Math.max(0, p[1])))); }
    }
  };
  for (let x = -25.6; x < 27; x += 1.45) {
    if (x < -4.4 || x > 3.4) shrub(x + rnd() * 0.3, -14.2 + rnd() * 0.5, 0.8 + rnd() * 0.25, 0.8 + rnd() * 0.4);
    if ((x < -20.6 || x > -10) && Math.floor(x * 7) % 3) shrub(x, 12.75 + rnd() * 0.15, 0.5 + rnd() * 0.15, 0.5 + rnd() * 0.2);
  }
  for (let z = -8.4; z < 12.6; z += 1.6) shrub(29.7 + rnd() * 0.5, z, 0.7 + rnd() * 0.25, 0.8 + rnd() * 0.5);

  // ======== one mesh for each material ========
  for (const [k, b] of Object.entries(bins)) {
    const q = new THREE.BufferGeometry();
    for (const [name, arr, size] of [["position", b.p, 3], ["normal", b.n, 3], ["uv", b.t, 2], ["color", b.c, 3]]) q.setAttribute(name, new THREE.Float32BufferAttribute(arr, size));
    const m = new THREE.Mesh(q, mats[k]); m.name = "south-river-park-" + k; m.castShadow = m.receiveShadow = true; g.add(m);
  }
  return g;
}
