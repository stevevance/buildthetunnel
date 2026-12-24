/*
 * River Bank Lofts, 550 N Kingsbury St, River North, Chicago: a brick and heavy-timber warehouse on the east bank of the North
 * Branch at Grand Ave, later the Wallace Press (Wallace Business Forms), made into condominiums in the mid-1990s. Probably the
 * Railway Terminal and Warehouse Company Building by Nimmons & Fellows, about 1909 (see river-bank-lofts.md: not proven).
 *
 * What it draws:
 *   - The four-sided block, six stories on Kingsbury St and seven on the river: corner and middle brick towers with low gables and
 *     stone-trimmed triple windows, a corbelled attic, stone belts, arched windows in cream frames, bowed iron balconies.
 *   - The river side's garden floor with wide glazed doors, its terrace, planters and railing, to the dock wall. No water.
 *   - Kingsbury St: arched base windows, an entrance with a canopy, planting and street trees. The parking deck to the north
 *     with its brick river front, empty of cars.
 *   - The roof from Cook County's 2025 aerial: five tower penthouses, stair and sunroom boxes, wood and gray decks, dividing walls,
 *     air conditioners, flues.
 *
 * Measured: the plan (OpenStreetMap ways 210307769 and 1315998480); roof layout (Cook County 2025 orthophoto, about 0.5 m).
 * Scaled from a 1978 photo solved against the plan (about 1 m): parapet 22.5 m, tower gables 23.2 m, penthouses 26.1 m, floors 3.5 m,
 *   the towers' places on Kingsbury St (they match the aerial). No LiDAR: the State's server did not answer on 2026-12-24.
 * Changed on purpose: the river terrace is really about 3.5 m below Kingsbury St. The map is flat, so the terrace is at y = 0.15 and
 *   the river side's floors are squeezed to 3.05 m under the attic, which keeps the roof at its true height over the street.
 * Assumed: the north wall's windows, the Kingsbury St entrance and the balconies trees hide, roof box heights, deck height, planting.
 *
 * Replaces OpenStreetMap ways 210307769 (the building) and 1315998480 (the parking deck).
 * About 45,000 triangles, 6 materials. Sources and notes: model-library/river-bank-lofts/river-bank-lofts.md.
 *
 *   import { buildRiverBankLofts } from "./river-bank-lofts.js";
 *   scene.add(buildRiverBankLofts({ THREE, origin }));
 * Local meters: x east, z south, y up. Needs a DOM with <canvas>.
 */
export const RIVER_BANK_LOFTS_CENTRE = [-87.640666, 41.89189];
const LON0 = RIVER_BANK_LOFTS_CENTRE[0], LAT0 = RIVER_BANK_LOFTS_CENTRE[1];
const MX = 111320 * Math.cos(LAT0 * Math.PI / 180), MZ = 111070;
const lonLat = (x, z) => [LON0 + x / MX, LAT0 - z / MZ];
// how far the model reaches, trees and terrace included: [west, south, east, north]
export const RIVER_BANK_LOFTS_BBOX = [...lonLat(-61.5, 40), ...lonLat(49.5, -55.9)];
// a function from [lon, lat] to local meters round the given origin
const local = ([lon0, lat0]) => { const k = 111320 * Math.cos(lat0 * Math.PI / 180); return (lon, lat) => [(lon - lon0) * k, (lat0 - lat) * MZ]; };

// the two outlines from OpenStreetMap, in meters from the center
const NW = [-42.21, -22.78], NE = [-0.4, -45.75], SE = [46.51, 31.74], SW = [-7.5, 37.73];
const DECK = [NW, [-43.55, -25.07], [-57.48, -48.94], [-48.26, -55.07], [-5.87, -55.7], [-2.86, -50.24], NE];

/** The basemap buildings this model replaces, as closed rings [x, z, x, z, ...] of local meters round origin. */
export function riverBankLoftsBuildingFootprints(origin = RIVER_BANK_LOFTS_CENTRE) {
  const L = local(origin), ring = (r) => [...r, r[0]].flatMap(([x, z]) => L(...lonLat(x, z)));
  return [ring([NW, NE, SE, SW]), ring(DECK)];
}
export const riverBankLoftsSite = riverBankLoftsBuildingFootprints;

// heights, in meters over Kingsbury St
const ROOF = 21.5, PARAPET = 22.5, GABLE = 23.2, PENT = 25.4, PENT_GABLE = 26.1, BELT = 18.8, COURSE = 4.75, DECK_TOP = 2.4;
const ATTIC = [18.3, 21.0];
const STREET_ROWS = [17.4, 13.9, 10.4, 6.9].map((h) => [h - 2.7, h]);              // the four floors between the base and the attic
const RIVER_ROWS = [0, 1, 2, 3, 4].map((i) => [17.4 - 3.05 * i - 2.4, 17.4 - 3.05 * i]);
// colors
const BRICK = "#bd7f69", BRICK_DARK = "#9c6352", STONE = "#c9b9a2", CREAM = "#ddd4c2", IRON = "#2b2826", COPING = "#7b6d63";

export function buildRiverBankLofts({ THREE, origin = RIVER_BANK_LOFTS_CENTRE }) {
  const [ox, oz] = local(origin)(LON0, LAT0), g = new THREE.Group();
  g.name = "river-bank-lofts";
  g.position.set(ox, 0, oz);
  let seed = 23;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };   // the same on every build

  // ======== textures, near white so the vertex colors tint them ========
  const tex = (w, h, draw) => {
    const cv = document.createElement("canvas"); cv.width = w; cv.height = h; draw(cv.getContext("2d"), w, h);
    const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; return t;
  };
  // brick: 4.8 x 4.8 m, courses 7.5 cm, with soft patches of grime
  const brick = tex(1024, 1024, (c, w, h) => {
    c.fillStyle = "#cfc8c0"; c.fillRect(0, 0, w, h);
    for (let r = 0; r < 64; r++) for (let i = -1; i < 22; i++) { const v = Math.round(212 + rnd() * 43); c.fillStyle = "rgb(" + v + "," + (v - 3) + "," + (v - 5) + ")"; c.fillRect(i * 46.55 + (r % 2) * 23.3 + 1, r * 16 + 1, 44.5, 14); }
    for (let i = 0; i < 40; i++) { const x = rnd() * w, y = rnd() * h, q = 40 + rnd() * 110, gr = c.createRadialGradient(x, y, 0, x, y, q); gr.addColorStop(0, "rgba(70,50,44,0.05)"); gr.addColorStop(1, "rgba(70,50,44,0)"); c.fillStyle = gr; c.fillRect(x - q, y - q, 2 * q, 2 * q); }
  });
  // roofing: 12 x 12 m of pale strips with worn gray streaks, as the aerial shows
  const roofing = tex(512, 512, (c, w, h) => {
    c.fillStyle = "#f3f2ef"; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 12; i++) { const v = 226 + Math.round(rnd() * 26); c.fillStyle = "rgb(" + v + "," + v + "," + (v - 3) + ")"; c.fillRect(i * w / 12, 0, w / 12, h); c.fillStyle = "rgba(110,108,102,0.45)"; c.fillRect(i * w / 12, 0, 1.6, h); }
    for (let i = 0; i < 260; i++) { c.fillStyle = "rgba(105,100,92," + (0.04 + rnd() * 0.12).toFixed(3) + ")"; c.fillRect(rnd() * w, rnd() * h, 2 + rnd() * 6, 14 + rnd() * 90); }
  });
  // a fine grain for paving, decks and leaves: 6 m
  const grain = tex(256, 256, (c, w, h) => {
    c.fillStyle = "#f2f2f2"; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 5200; i++) { const v = 195 + Math.floor(rnd() * 60); c.fillStyle = "rgba(" + v + "," + v + "," + v + ",0.6)"; c.fillRect(rnd() * w, rnd() * h, 1 + rnd() * 2, 1 + rnd() * 2); }
  });

  // ======== geometry, gathered into one mesh for each material ========
  const std = (o) => new THREE.MeshStandardMaterial({ vertexColors: true, metalness: 0, ...o });
  const mats = {
    brick: std({ map: brick, roughness: 0.92 }), paint: std({ roughness: 0.8 }), glass: std({ roughness: 0.5, metalness: 0.1 }),
    iron: std({ roughness: 0.75, side: THREE.DoubleSide }), roof: std({ map: roofing, roughness: 0.92 }), ground: std({ map: grain, roughness: 0.95 }),
  };
  const TILE = { brick: 4.8, paint: 1, glass: 1, iron: 1, roof: 12, ground: 6 };
  const bins = Object.fromEntries(Object.keys(mats).map((k) => [k, { p: [], n: [], t: [], c: [] }]));
  const cache = {};
  const rgb = (hex, f = 1) => { const a = cache[hex] || (cache[hex] = new THREE.Color(hex).toArray()); return [a[0] * f, a[1] * f, a[2] * f]; };
  // a flat convex polygon facing the normal n (its winding is put right here); u gives each corner's texture place in meters
  const poly = (bin, pts, n, color, uv) => {
    const O = bins[bin], T = TILE[bin], [a, b, c] = pts;
    const e = b.map((v, i) => v - a[i]), f = c.map((v, i) => v - a[i]);
    const dot = (e[1] * f[2] - e[2] * f[1]) * n[0] + (e[2] * f[0] - e[0] * f[2]) * n[1] + (e[0] * f[1] - e[1] * f[0]) * n[2];
    // walls take their texture along their length and height; flat faces take it in the building's own directions
    const map = uv || ((q) => Math.abs(n[1]) > 0.7 ? [q[0] * AX[0] + q[2] * AX[1], q[0] * AZ[0] + q[2] * AZ[1]] : [q[0] * -n[2] + q[2] * n[0], q[1]]);
    for (let i = 1; i < pts.length - 1; i++) for (const q of dot > 0 ? [a, pts[i], pts[i + 1]] : [a, pts[i + 1], pts[i]]) {
      const t = map(q); O.p.push(...q); O.n.push(...n); O.t.push(t[0] / T, t[1] / T); O.c.push(...color);
    }
  };
  // the building's own directions on the ground: AX across it (to the north-east), AZ along it (to the south-east)
  const AZ = [0.508, 0.861], AX = [0.861, -0.508];
  // a box from its center on the ground, its half sizes along AX and AZ, and its bottom and top; "skip" leaves faces out (b = bottom)
  const block = (bin, [x, z], a, b, y0, y1, color, { top = bin, topColor = color, dx = AX, dz = AZ } = {}) => {
    const P = (s, t, y) => [x + dx[0] * s * a + dz[0] * t * b, y, z + dx[1] * s * a + dz[1] * t * b];
    for (const [s, t] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const n = [dx[0] * s + dz[0] * t, 0, dx[1] * s + dz[1] * t], q = s ? [[s, -1], [s, 1]] : [[-1, t], [1, t]];
      poly(bin, [P(...q[0], y0), P(...q[1], y0), P(...q[1], y1), P(...q[0], y1)], n, color);
    }
    poly(top, [P(-1, -1, y1), P(1, -1, y1), P(1, 1, y1), P(-1, 1, y1)], [0, 1, 0], topColor);
  };

  // ======== walls ========
  // a wall's frame: s along it from corner A to corner B, y up, o outward
  const mid = [(NW[0] + SE[0]) / 2, (NW[1] + SE[1]) / 2];
  const frame = (A, B, away = mid) => {
    const len = Math.hypot(B[0] - A[0], B[1] - A[1]), d = [(B[0] - A[0]) / len, (B[1] - A[1]) / len];
    let n = [d[1], -d[0]]; if ((A[0] - away[0]) * n[0] + (A[1] - away[1]) * n[1] < 0) n = [-n[0], -n[1]];
    return { len, d, n, N: [n[0], 0, n[1]], at: (s, y, o) => [A[0] + d[0] * s + n[0] * o, y, A[1] + d[1] * s + n[1] * o] };
  };
  // a flat rectangle on a wall, at offset o
  const face = (F, bin, s0, s1, y0, y1, o, color) => poly(bin, [F.at(s0, y0, o), F.at(s1, y0, o), F.at(s1, y1, o), F.at(s0, y1, o)], F.N, color, bin === "brick" ? (q) => [(q[0] * F.d[0] + q[2] * F.d[1]), q[1]] : undefined);
  // a band standing out from a wall: front, top, underside, ends
  const band = (F, bin, s0, s1, y0, y1, o, out, color) => {
    if (s1 - s0 < 0.02) return;
    face(F, bin, s0, s1, y0, y1, o + out, color);
    poly(bin, [F.at(s0, y1, o), F.at(s1, y1, o), F.at(s1, y1, o + out), F.at(s0, y1, o + out)], [0, 1, 0], color);
    poly(bin, [F.at(s0, y0, o), F.at(s1, y0, o), F.at(s1, y0, o + out), F.at(s0, y0, o + out)], [0, -1, 0], color);
    for (const [s, k] of [[s0, -1], [s1, 1]]) poly(bin, [F.at(s, y0, o), F.at(s, y1, o), F.at(s, y1, o + out), F.at(s, y0, o + out)], [F.d[0] * k, 0, F.d[1] * k], color);
  };
  const GLASS = ["#39454c", "#4a5860", "#5e6d74", "#7c898c", "#2f393f", "#8f9896"];
  // one opening: reveals, glass, a cream frame with its bars, an arched head and a stone sill
  const opening = (F, s0, s1, y0, y1, o, { arch = 0, kind = "win" }, brickColor) => {
    const D = 0.26, w = s1 - s0, rev = rgb(BRICK, 0.62);
    for (const [s, k] of [[s0, 1], [s1, -1]]) poly("paint", [F.at(s, y0, o), F.at(s, y0, o - D), F.at(s, y1, o - D), F.at(s, y1, o)], [F.d[0] * k, 0, F.d[1] * k], rev);
    poly("paint", [F.at(s0, y1, o), F.at(s1, y1, o), F.at(s1, y1, o - D), F.at(s0, y1, o - D)], [0, -1, 0], rev);
    poly("paint", [F.at(s0, y0, o), F.at(s1, y0, o), F.at(s1, y0, o - D), F.at(s0, y0, o - D)], [0, 1, 0], rgb(STONE, 0.8));
    // the glass, a lighter blind in some of the upper panes
    const cut = y0 + (y1 - y0) * (kind === "win" ? 0.3 : 0.74), shade = rgb(GLASS[Math.floor(rnd() * 6)]), low = rgb(GLASS[Math.floor(rnd() * 3)], 0.85);
    face(F, "glass", s0, s1, y0, cut, o - D, low); face(F, "glass", s0, s1, cut, y1, o - D, rnd() < 0.25 ? rgb("#b9b6ab") : shade);
    const B = 0.09, bar = (a, b, c, d) => face(F, "paint", a, b, c, d, o - D + 0.07, rgb(CREAM, 0.97));
    bar(s0, s0 + B, y0, y1); bar(s1 - B, s1, y0, y1); bar(s0 + B, s1 - B, y0, y0 + B); bar(s0 + B, s1 - B, y1 - B - arch, y1); bar(s0 + B, s1 - B, cut - 0.04, cut + 0.05);
    const parts = kind === "garden" ? 3 : w > 1.7 ? 2 : 1;
    for (let i = 1; i < parts; i++) { const m = s0 + w * i / parts; bar(m - 0.05, m + 0.05, y0 + B, cut - 0.04); bar(m - 0.05, m + 0.05, cut + 0.05, y1 - B - arch); }
    // the arched head: brick fills the opening's upper corners down to the curve
    if (arch) {
      const m = (s0 + s1) / 2, Y = (s) => y1 - arch * ((s - m) / (w / 2)) ** 2;
      for (const [a, b, c] of [[s0, s0 + w * 0.17, s0 + w * 0.36], [s1, s1 - w * 0.17, s1 - w * 0.36]]) {
        poly("brick", [F.at(a, y1, o), F.at(a, Y(a), o), F.at(b, Y(b), o)], F.N, brickColor); poly("brick", [F.at(a, y1, o), F.at(b, Y(b), o), F.at(c, y1, o)], F.N, brickColor);
      }
    }
    if (y0 > 0.4) band(F, "paint", s0 - 0.12, s1 + 0.12, y0 - 0.14, y0, o, 0.1, rgb(STONE));
  };
  /*
   * One stretch of wall, s0 to s1, 0 to top, with its columns of openings. Each column is { s: center, w: width, ops: [[y0, y1, options]] }
   * with the openings from the top down. Bands are cut where they meet an opening.
   */
  const stretch = (F, s0, s1, top, o, cols, bands = []) => {
    const list = cols.map((c) => ({ a: c.s - c.w / 2, b: c.s + c.w / 2, ops: c.ops })).sort((p, q) => p.a - q.a);
    const tint = rgb(BRICK, 0.97 + rnd() * 0.05);
    let s = s0;
    for (const c of list) {                                        // solid brick up to each column, then the brick between its openings
      face(F, "brick", s, c.a, 0, top, o, tint); s = c.b;
      let y = top;
      for (const [y0, y1, opt] of c.ops) { face(F, "brick", c.a, c.b, y1, y, o, tint); opening(F, c.a, c.b, y0, y1, o, opt || {}, tint); y = y0; }
      if (y > 0.01) face(F, "brick", c.a, c.b, 0, y, o, tint);
    }
    face(F, "brick", s, s1, 0, top, o, tint);
    for (const [y0, y1, out, color, bin = "paint"] of bands) {
      let a = s0;
      for (const c of list) if (c.ops.some(([p, q]) => p - 0.15 < y1 && q > y0)) { band(F, bin, a, c.a - 0.13, y0, y1, o, out, rgb(color)); a = c.b + 0.13; }
      band(F, bin, a, s1, y0, y1, o, out, rgb(color));
    }
  };
  // the closing strips where a tower steps out from the main wall
  const step = (F, s, k, top, o0, o1) => poly("brick", [F.at(s, 0, o0), F.at(s, 0, o1), F.at(s, top, o1), F.at(s, top, o0)], [F.d[0] * k, 0, F.d[1] * k], rgb(BRICK));

  // a bowed iron balcony: center s, width w, floor y, on a wall at offset o; hung on two rods
  const balcony = (F, s, w, sill, o) => {
    const y = sill - 0.07;
    const pts = [[-w / 2, 0], [-w / 2, 0.95], [-w / 4, 1.27], [0, 1.38], [w / 4, 1.27], [w / 2, 0.95], [w / 2, 0]].map(([a, b]) => [s + a, o + b]);
    const iron = rgb(IRON), P = (q, h) => F.at(q[0], h, q[1]);
    poly("ground", pts.map((q) => P(q, y)), [0, 1, 0], rgb("#77716a")); poly("iron", pts.map((q) => P(q, y - 0.2)), [0, -1, 0], rgb("#3a3634"));
    for (let i = 0; i < 6; i++) {
      const a = pts[i], b = pts[i + 1], l = Math.hypot(b[0] - a[0], b[1] - a[1]), ds = (b[0] - a[0]) / l, dp = (b[1] - a[1]) / l;
      const n = [F.d[0] * -dp + F.n[0] * ds, 0, F.d[1] * -dp + F.n[1] * ds];
      poly("iron", [P(a, y - 0.2), P(b, y - 0.2), P(b, y), P(a, y)], n, iron);
      poly("iron", [P(a, y + 1.0), P(b, y + 1.0), P(b, y + 1.08), P(a, y + 1.08)], n, iron);
      const k = i === 0 || i === 5 ? 3 : 4;
      for (let j = 0; j < k; j++) { const t = (j + 0.5) / k, m = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t], e = [m[0] + ds * 0.045, m[1] + dp * 0.045]; poly("iron", [P(m, y), P(e, y), P(e, y + 1.0), P(m, y + 1.0)], n, iron); }
    }
    for (const k of [-1, 1]) { const q = s + k * (w / 2 - 0.1); poly("iron", [F.at(q, y + 2.2, o), F.at(q + 0.05, y + 2.2, o), F.at(q + 0.05, y + 0.05, o + 0.9), F.at(q, y + 0.05, o + 0.9)], [F.d[0], 0, F.d[1]], iron); }
  };

  const A = { arch: 0.16 }, ATT = [ATTIC[0], ATTIC[1], {}];
  // columns of openings: rows is the wall's list of floors, base what goes at the bottom
  const col = (s, w, rows, base, opt = A) => ({ s, w, ops: [ATT, ...rows.map(([a, b]) => [a, b, opt]), ...(base ? [base] : [])] });
  const ATTIC_BANDS = [[19.35, 19.45], [19.85, 19.95], [20.35, 20.45]].map(([a, b]) => [a, b, 0.07, BRICK_DARK, "brick"]);
  const beltsFor = (course) => [[BELT - 0.12, BELT + 0.12, 0.2, STONE], [21.12, 21.3, 0.12, STONE], [course, course + 0.2, 0.12, STONE], ...ATTIC_BANDS];
  /*
   * A tower on a wall: one column of windows (or a wide balcony door), a triple window with stone posts in the attic, brick lines
   * between floors and a low gable. With "pent" it rises a story more, with three small windows, as the front of a roof house.
   */
  const tower = (F, s0, s1, rows, base, course, { wide = 0, pent = false } = {}) => {
    const m = (s0 + s1) / 2, top = pent ? PENT : PARAPET, w = wide || 1.25;
    const slot = (s, sw) => ({ s, w: sw, ops: [...(pent ? [[23.3, 24.7, {}]] : []), [19.1, 21.0, {}]] });
    const main = { s: m, w, ops: [...(pent ? [[23.3, 24.7, {}]] : []), ATT, ...rows.map(([a, b]) => [a, b, A]), base] };
    const side = w / 2 + 0.68;
    const lines = rows.slice(0, -1).map(([a]) => [a - 0.5, a - 0.4, 0.07, BRICK_DARK, "brick"]);
    stretch(F, s0, s1, top, 0, [slot(m - side, 0.5), main, slot(m + side, 0.5)], [...beltsFor(course), ...lines, ...(pent ? [[22.5, 22.65, 0.1, STONE]] : [])]);
    for (const k of [-1, 1]) {
      band(F, "paint", m + k * (w / 2 + 0.23) - 0.12, m + k * (w / 2 + 0.23) + 0.12, BELT + 0.12, 21.7, 0, 0.28, rgb(STONE));      // the stone posts
      for (const q of [0.55, 1.0]) band(F, "paint", m + k * (s1 - s0) / 2 * q * 0.92 - 0.12, m + k * (s1 - s0) / 2 * q * 0.92 + 0.12, BELT - 0.6, BELT - 0.12, 0, 0.16, rgb(STONE));
    }
    // the gable: front, back and a sloped cap
    const peak = pent ? PENT_GABLE : GABLE, prof = [[s0, top], [s0 + 0.5, top], [m - 0.35, peak], [m + 0.35, peak], [s1 - 0.5, top], [s1, top]];
    for (let i = 0; i < 5; i++) {
      const [a, ya] = prof[i], [b, yb] = prof[i + 1];
      if (ya > top || yb > top) for (const [o, N] of [[0, F.N], [-0.45, F.N.map((v) => -v)]]) poly("brick", [F.at(a, top, o), F.at(b, top, o), ...(yb > top ? [F.at(b, yb, o)] : []), ...(ya > top ? [F.at(a, ya, o)] : [])], N, rgb(BRICK));
      const l = Math.hypot(b - a, yb - ya), n = [F.d[0] * -(yb - ya) / l, (b - a) / l, F.d[1] * -(yb - ya) / l];
      poly("paint", [F.at(a, ya + 0.1, 0.1), F.at(b, yb + 0.1, 0.1), F.at(b, yb + 0.1, -0.5), F.at(a, ya + 0.1, -0.5)], n, rgb(COPING));
      poly("paint", [F.at(a, ya, 0.1), F.at(b, yb, 0.1), F.at(b, yb + 0.1, 0.1), F.at(a, ya + 0.1, 0.1)], F.N, rgb(COPING));
    }
    if (!pent) face({ ...F, N: F.N.map((v) => -v) }, "brick", s0, s1, ROOF, top, -0.45, rgb(BRICK, 0.9));
    // the ends of the tower's top, where it stands clear of the roof
    for (const [s, k] of [[s0, -1], [s1, 1]]) poly("brick", [F.at(s, ROOF, 0), F.at(s, top, 0), F.at(s, top, -0.45), F.at(s, ROOF, -0.45)], [F.d[0] * k, 0, F.d[1] * k], rgb(BRICK));
    if (wide) for (const [y] of [ATT, ...rows]) balcony(F, m, 3.7, y, 0);
  };
  // a stretch of the main wall between towers, set back 25 cm, with its parapet
  const IN = -0.25;
  const main = (F, s0, s1, cols, course, belts = beltsFor(course)) => {
    stretch(F, s0, s1, PARAPET, IN, cols, belts);
    face({ ...F, N: F.N.map((v) => -v) }, "brick", s0, s1, ROOF, PARAPET, IN - 0.4, rgb(BRICK, 0.9));
    band(F, "paint", s0, s1, PARAPET, PARAPET + 0.12, IN - 0.45, 0.53, rgb(COPING));
    // small brick brackets under the attic's upper line, two for every bay
    for (let s = s0 + 0.5; s < s1 - 0.3; s += 1.2) band(F, "paint", s, s + 0.16, 21.3, 21.5, IN, 0.13, rgb(STONE, 0.92));
    step(F, s0, 1, PARAPET, IN, 0); step(F, s1, -1, PARAPET, IN, 0);
  };
  // two windows, or two doors with a balcony, about a bay's center
  const pair = (s, rows, base, gap = 0.95) => [col(s - gap, 1.2, rows, base && [base[0], base[1], { ...base[2] }]), col(s + gap, 1.2, rows, base && [base[0], base[1], { ...base[2] }])];

  // ---- the river side, from the south corner to the north ----
  const W = frame(SW, NW), GARDEN = [0.16, 2.4, { kind: "garden" }], garden = (s, w = 2.9) => ({ s, w, ops: [GARDEN] }), R = RIVER_ROWS, RC = 2.55;
  // the garden doors are wider than the windows over them, so the wall's lowest story is a stretch of its own
  const riverMain = (s0, s1, ups, doors) => {
    const hi = ups.map((c) => ({ ...c, ops: c.ops.filter(([a]) => a > RC) }));
    main({ ...W, at: (s, y, o) => W.at(s, y === 0 ? RC : y, o) }, s0, s1, hi, RC + 0.05);
    stretch(W, s0, s1, RC, IN, doors, []);
    step(W, s0, 1, RC, IN, 0); step(W, s1, -1, RC, IN, 0);
  };
  const riverTower = (s0, s1, opt) => tower(W, s0, s1, R, [0.16, 2.4, opt.wide ? { kind: "garden" } : {}], RC + 0.05, opt);
  riverTower(0, 5.5, { wide: 2.4 });
  riverMain(5.5, 15, [...pair(8.2, R), ...pair(12.4, R)], [garden(8.2), garden(12.4)]);
  for (const [y] of [ATT, ...R]) balcony(W, 8.2, 3.6, y, IN);
  riverTower(15, 20, { wide: 2.5, pent: true });
  {
    const ups = [col(20.9, 0.75, R), col(22.5, 1.2, R)], doors = [garden(22.1, 2.3)];
    for (let i = 0; i < 8; i++) {                                   // eight bays: balcony, windows, balcony, windows ...
      const s = 26.3 + i * 5.0; ups.push(...pair(s, R)); doors.push(garden(s, i % 2 ? 2.7 : 3.0));
      if (i % 2 === 0) for (const [y] of [ATT, ...R]) balcony(W, s, 3.6, y, IN);
    }
    riverMain(20, 64.2, ups, doors);
  }
  riverTower(64.2, W.len, { pent: true });

  // ---- Grand Ave, from the river to Kingsbury St ----
  const S = frame(SW, SE), Q = STREET_ROWS, LOW = [1.0, 3.5, A];
  tower(S, 0, 6.3, Q, LOW, COURSE);
  main(S, 6.3, 48, [col(8.5, 1.25, Q, LOW), col(13.4, 2.6, Q, LOW), col(17.6, 1.2, Q, LOW), col(21.8, 2.6, Q, LOW), col(26.2, 2.5, Q, LOW), col(30.5, 2.6, Q, LOW),
    col(34.6, 2.6, Q, LOW), col(38.0, 1.2, Q, LOW), col(42.5, 2.6, Q, LOW), col(46.3, 1.2, Q, LOW)], COURSE);
  for (const s of [13.4, 21.8, 30.5, 42.5]) for (const [y] of [ATT, ...Q]) balcony(S, s, 3.8, y, IN);
  tower(S, 48, S.len, Q, LOW, COURSE);

  // ---- Kingsbury St, from Grand Ave to the north corner ----
  const E = frame(SE, NE), ARCH = [1.0, 3.8, { arch: 0.4 }], ENTRY = 47.7;
  const kingsbury = (s0, s1, bays, balconies, singles = []) => {
    const cols = singles.map((s) => col(s, 1.2, Q, LOW));
    for (const s of bays) cols.push(...pair(s, Q));
    // the arched base openings are wider than the pairs over them: the base is a stretch of its own
    main({ ...E, at: (s, y, o) => E.at(s, y === 0 ? COURSE : y, o) }, s0, s1, cols.map((c) => ({ ...c, ops: c.ops.filter(([a]) => a > 4) })), COURSE + 0.02);
    stretch(E, s0, s1, COURSE, IN, [...singles.map((s) => ({ s, w: 1.2, ops: [LOW] })), ...bays.filter((s) => s !== ENTRY).map((s) => ({ s, w: 2.3, ops: [ARCH] })),
      ...(bays.includes(ENTRY) ? [{ s: ENTRY, w: 3.2, ops: [[0.12, 3.3, { kind: "garden" }]] }] : [])], [[0.75, 0.86, 0.1, STONE]]);
    step(E, s0, 1, COURSE, IN, 0); step(E, s1, -1, COURSE, IN, 0);
    for (const s of balconies) for (const [y] of [ATT, ...Q]) balcony(E, s, 3.6, y, IN);
  };
  tower(E, 0, 5.6, Q, LOW, COURSE);
  kingsbury(5.6, 32.8, [12.1, 16.8, 21.5, 26.2, 30.6], [16.8, 26.2], [7.8]);
  tower(E, 32.8, 38.2, Q, LOW, COURSE, { wide: 2.4, pent: true });
  kingsbury(38.2, 57.1, [40.9, ENTRY, 52.2], [52.2], [44.3]);
  tower(E, 57.1, 62.5, Q, LOW, COURSE, { wide: 2.4, pent: true });
  kingsbury(62.5, 84.9, [65.2, 69.6, 74.0, 78.4, 82.5], [69.6, 74.0]);
  tower(E, 84.9, E.len, Q, LOW, COURSE, { wide: 2.4, pent: true });
  // the entrance's flat canopy and its two brick piers
  { const c = E.at(ENTRY, 0, 1.0); block("paint", [c[0], c[2]], 1.25, 2.3, 3.45, 3.75, rgb(IRON, 1.6), { dx: E.n, dz: E.d }); poly("paint", [[-2.3, -0.2], [2.3, -0.2], [2.3, 2.25], [-2.3, 2.25]].map(([a, o]) => E.at(ENTRY + a, 3.45, o)), [0, -1, 0], rgb(CREAM));
    for (const k of [-1, 1]) { const p = E.at(ENTRY + k * 2.0, 0, 1.95); block("brick", [p[0], p[2]], 0.22, 0.22, 0, 3.45, rgb(BRICK), { dx: E.n, dz: E.d }); } }

  // ---- the north wall, over the parking deck: plain brick (its windows are assumed) ----
  const N = frame(NE, NW), nRows = Q;
  main(N, 0, N.len, [5, 12, 19, 26, 33, 40].flatMap((s) => [col(s, 1.2, nRows), col(s + 2, 1.2, nRows)]), COURSE, [[21.12, 21.3, 0.1, STONE]]);

  // ======== the roof ========
  const up = [0, 1, 0], flat = (bin, pts, y, color) => poly(bin, pts.map(([x, z]) => [x, y, z]), up, color);
  flat("roof", [NW, NE, SE, SW], ROOF, rgb("#e0ddd6"));
  // the aerial's working crop (13.1 pixels a meter) to local meters: every position below is in its pixels
  const px = (x, y) => [(x - 599) / 13.1, (y - 739) / 13.1];
  const PALE = "#ecebe7", METAL = "#cfd2d2", GRAY = "#a9afb4", WOOD = "#97695a", BROWN = "#7d6a55";
  // the penthouses behind the five gabled fronts: wall, start and end along it, length back across the roof, roof color
  for (const [F, s0, s1, w, c] of [[W, 64.35, 69.35, 11.6, PALE], [W, 15.1, 19.9, 12.1, PALE], [E, 85.05, 90.05, 12.0, METAL], [E, 57.2, 62.4, 9.4, METAL], [E, 32.9, 38.1, 4.4, METAL]]) {
    const [x, , z] = F.at((s0 + s1) / 2, 0, -0.47 - w / 2), o = { dx: F.n, dz: F.d, top: "roof", topColor: rgb(c) };
    block("brick", [x, z], w / 2, (s1 - s0) / 2, ROOF, PENT - 0.4, rgb(BRICK, 0.96), o);
    block("paint", [x, z], w / 2, (s1 - s0) / 2 + 0.07, PENT - 0.4, PENT - 0.25, rgb(COPING), o);
  }
  // stair houses, sunrooms and roof rooms: center, across, along, height, roof, walls
  const WALL = "#c4beb2";
  for (const [x, y, w, l, h, c, wall = WALL] of [[408, 370, 12, 5.8, 3.1, PALE], [577, 268, 5, 3.6, 2.7, METAL], [466, 485, 3.4, 5, 2.6, PALE], [230, 545, 2.4, 4.2, 2.6, PALE], [265, 668, 5, 5, 2.7, METAL],
    [343, 768, 5.4, 4.6, 2.7, METAL], [268, 750, 3, 2.6, 2.4, PALE], [418, 955, 5.4, 2.8, 2.5, "#7f97a8", "#6f8696"], [566, 648, 3.2, 5, 2.7, PALE], [595, 697, 3, 3, 2.4, PALE], [655, 795, 3.8, 3.2, 2.5, PALE],
    [782, 658, 8, 6.2, 3.0, METAL], [743, 940, 3.4, 5.8, 2.7, METAL], [530, 1086, 4.6, 4.4, 2.7, PALE], [612, 1114, 4.4, 5, 2.7, PALE], [866, 1062, 8.4, 6.2, 3.3, "#c3c9d0"], [918, 1128, 4.2, 4.6, 3.3, "#c3c9d0"],
    [752, 1100, 7.2, 4.6, 2.6, METAL], [975, 970, 8, 4.6, 2.8, METAL], [1016, 1096, 4.6, 4.4, 2.7, METAL], [690, 990, 5.6, 1.6, 1.2, PALE], [415, 898, 3.4, 2.6, 2.4, PALE], [470, 780, 3, 3.4, 1.4, PALE], [280, 440, 2, 2.4, 2.3, PALE],
    [800, 720, 2.4, 2.4, 1.3, PALE], [878, 752, 3.2, 1.6, 2.2, PALE], [940, 905, 1.6, 1.8, 0.7, "#5a5f63"], [365, 540, 3.6, 1.8, 1.3, PALE]]) {
    block("paint", px(x, y), w / 2, l / 2, ROOF, ROOF + h, rgb(wall), { top: "roof", topColor: rgb(c) });
    // a dark glazed strip on the long side of each room, a storefront door of sorts (assumed)
    if (h > 2.4) { const [cx, cz] = px(x, y), k = 0.06, a = w / 2 * 0.7, b = l / 2 + k, p = (s, yy) => [cx + AX[0] * s + AZ[0] * b, yy, cz + AX[1] * s + AZ[1] * b]; poly("glass", [p(-a, ROOF + 0.15), p(a, ROOF + 0.15), p(a, ROOF + 2.2), p(-a, ROOF + 2.2)], [AZ[0], 0, AZ[1]], rgb("#4a565d")); }
  }
  // roof decks: outlines in the crop's pixels, color, and whether they are wood
  const DECKS = [[[[212, 380], [282, 340], [325, 425], [255, 465]], WOOD], [[[100, 512], [240, 440], [258, 484], [128, 562]], WOOD], [[[735, 1165], [830, 1112], [866, 1180], [752, 1190]], WOOD], [[[516, 1140], [560, 1118], [598, 1160], [550, 1196]], BROWN],
    [[[522, 318], [610, 270], [674, 382], [590, 436]], GRAY], [[[145, 562], [212, 520], [236, 575], [300, 560], [322, 600], [205, 662]], "#bdb7aa"], [[[815, 805], [905, 755], [935, 815], [850, 866]], "#8f8d88"], [[[900, 862], [962, 826], [985, 860], [905, 903]], "#a39c92"],
    [[[362, 840], [452, 792], [500, 890], [395, 950]], GRAY], [[[960, 1035], [1045, 985], [1112, 1090], [1075, 1118], [1040, 1060], [985, 1060]], "#9c917f"], [[[726, 572], [785, 545], [803, 590], [748, 622]], BROWN], [[[838, 600], [868, 588], [900, 640], [858, 668]], "#8a8378"],
    [[[290, 330], [445, 246], [458, 280], [318, 362]], "#a2917c"], [[[470, 1040], [520, 1012], [540, 1046], [492, 1076]], "#b5b0a5"],
    // the long pale blue-gray terrace in the middle, in two parts
    [[[370, 568], [462, 516], [548, 660], [442, 668]], GRAY], [[[462, 652], [548, 660], [652, 822], [570, 892]], GRAY]];
  for (const [r, c] of DECKS) {
    const p = r.map(([x, y]) => px(x, y)), m = p.reduce((a, q) => [a[0] + q[0] / p.length, a[1] + q[1] / p.length], [0, 0]);
    // fan round the middle, so the outlines may bend inward a little
    p.forEach((a, i) => flat("ground", [m, a, p[(i + 1) % p.length]], ROOF + 0.12, rgb(c)));
    if (c !== GRAY) p.forEach((a, i) => { const b = p[(i + 1) % p.length], F = frame(a, b, m); poly("iron", [F.at(0, ROOF + 0.95, 0), F.at(F.len, ROOF + 0.95, 0), F.at(F.len, ROOF + 1.05, 0), F.at(0, ROOF + 1.05, 0)], F.N, rgb(IRON)); for (let s = 0; s < F.len; s += 1.3) poly("iron", [F.at(s, ROOF + 0.1, 0), F.at(s + 0.07, ROOF + 0.1, 0), F.at(s + 0.07, ROOF + 0.95, 0), F.at(s, ROOF + 0.95, 0)], F.N, rgb(IRON)); });
  }
  // the brick walls that divide the roof
  for (const [a, b] of [[[553, 966], [818, 816]], [[596, 580], [700, 522]], [[356, 726], [482, 656]]]) {
    const p = px(...a), q = px(...b), F = frame(p, q, [99, 99]), c = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
    block("brick", c, F.len / 2, 0.2, ROOF, ROOF + 0.9, rgb(BRICK), { dx: F.d, dz: F.n }); block("paint", c, F.len / 2, 0.27, ROOF + 0.9, ROOF + 1.0, rgb(COPING), { dx: F.d, dz: F.n });
  }
  // air conditioners, in clusters of four with a dark fan each
  for (const [x, y] of [[500, 236], [622, 505], [662, 640], [690, 655], [735, 706], [772, 770], [428, 722], [500, 742], [500, 826], [526, 884], [610, 1030], [652, 1080], [746, 1020], [822, 916], [868, 942], [932, 1040], [285, 482], [335, 560], [378, 655], [728, 428], [540, 380], [652, 300], [1008, 915], [600, 1185], [655, 1180], [1150, 1130], [716, 610], [560, 440], [850, 716]])
    for (const [i, j] of [[0, 0], [1, 0], [0, 1], [1, 1]]) {
      if (rnd() < 0.12) continue;
      const [cx, cz] = px(x, y), a = (i - 0.5) * 1.25, b = (j - 0.5) * 1.2, p = [cx + AX[0] * a + AZ[0] * b, cz + AX[1] * a + AZ[1] * b];
      block("paint", p, 0.42, 0.42, ROOF, ROOF + 0.85, rgb("#b9bcba", 0.88 + rnd() * 0.14));
      flat("paint", [0, 1, 2, 3, 4, 5].map((k) => [p[0] + Math.cos(k * Math.PI / 3) * 0.32, p[1] + Math.sin(k * Math.PI / 3) * 0.32]), ROOF + 0.91, rgb("#4c5052"));
    }
  // skylights and small hatches
  for (const [x, y] of [[300, 795], [312, 830], [332, 868], [345, 905], [590, 486], [620, 480], [530, 432], [1000, 890], [1030, 935], [1075, 990], [1120, 1040], [1165, 1140], [635, 245], [660, 312], [700, 364], [600, 930], [480, 440], [460, 1130]])
    block("paint", px(x, y), 0.5, 0.6, ROOF, ROOF + 0.4, rgb(PALE));
  // steel flues in groups of five, as they stand over Grand Ave and the river side
  const pipe = ([x, z], r, y0, y1) => { const ring = [0, 1, 2, 3, 4, 5].map((i) => [Math.cos(i * Math.PI / 3), Math.sin(i * Math.PI / 3)]); ring.forEach((a, i) => { const b = ring[(i + 1) % 6], n = [(a[0] + b[0]) * 0.577, 0, (a[1] + b[1]) * 0.577]; poly("paint", [[x + a[0] * r, y0, z + a[1] * r], [x + b[0] * r, y0, z + b[1] * r], [x + b[0] * r, y1, z + b[1] * r], [x + a[0] * r, y1, z + a[1] * r]], n, rgb("#a5a7a6")); }); flat("paint", ring.map((a) => [x + a[0] * r, z + a[1] * r]), y1, rgb("#4a4a49")); };
  for (const [x, y] of [[640, 1150], [800, 1040], [1020, 1150], [330, 920], [208, 690], [440, 560], [900, 690]]) for (let i = 0; i < 5; i++) { const [cx, cz] = px(x, y); pipe([cx + AX[0] * (i * 0.5) + AZ[0] * (i % 2) * 0.5, cz + AX[1] * (i * 0.5) + AZ[1] * (i % 2) * 0.5], 0.14, ROOF, ROOF + 2.0 + (i % 3) * 0.35); }

  // ======== the parking deck: a low brick structure, open to the river ========
  {
    const c = [-30, -42], ring = DECK;
    ring.slice(0, -1).forEach((a, i) => {
      const b = ring[i + 1], F = frame(a, b, c), river = i === 1, n = Math.round(F.len / 4.6);
      if (F.len < 0.5) return;
      const cols = river ? Array.from({ length: n }, (_, k) => ({ a: (k + 0.5) * F.len / n - 1.75, b: (k + 0.5) * F.len / n + 1.75 })) : [];
      let s = 0;
      for (const q of cols) { face(F, "brick", s, q.a, 0, 3.4, 0, rgb(BRICK)); face(F, "brick", q.a, q.b, 1.95, 3.4, 0, rgb(BRICK)); face(F, "brick", q.a, q.b, 0, 0.45, 0, rgb(BRICK)); face(F, "paint", q.a, q.b, 0.45, 1.95, -0.4, rgb("#2b2826")); poly("paint", [F.at(q.a, 0.45, 0), F.at(q.b, 0.45, 0), F.at(q.b, 0.45, -0.4), F.at(q.a, 0.45, -0.4)], up, rgb(STONE, 0.8)); s = q.b; }
      face(F, "brick", s, F.len, 0, 3.4, 0, rgb(BRICK));
      face({ ...F, N: F.N.map((v) => -v) }, "brick", 0, F.len, DECK_TOP, 3.4, -0.3, rgb(BRICK, 0.85));
      poly("paint", [F.at(0, 3.4, 0), F.at(F.len, 3.4, 0), F.at(F.len, 3.4, -0.3), F.at(0, 3.4, -0.3)], up, rgb(COPING, 1.1));
    });
    ring.forEach((a, i) => flat("ground", [c, a, ring[(i + 1) % ring.length]], DECK_TOP, rgb("#85888a")));
    // the ramp's wall and its three-sided planter, from the aerial
    for (const [a, b] of [[[88, 44], [122, 112]], [[122, 112], [434, 104]]]) { const p = px(...a), q = px(...b), F = frame(p, q, [99, 99]); block("paint", [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2], F.len / 2, 0.15, DECK_TOP, DECK_TOP + 0.9, rgb("#b9b4a8"), { dx: F.d, dz: F.n }); }
    flat("ground", [px(350, 122), px(432, 118), px(380, 164)], DECK_TOP + 0.15, rgb("#6d6a55"));
  }

  // ======== the ground: river terrace, Kingsbury St's planting, trees ========
  const slab = (pts, y, color, bin = "ground") => { const m = pts.reduce((a, q) => [a[0] + q[0] / pts.length, a[1] + q[1] / pts.length], [0, 0]); flat(bin, pts, y, color); pts.forEach((a, i) => { const F = frame(a, pts[(i + 1) % pts.length], m); face(F, "paint", 0, F.len, 0, y, 0, color); }); };
  // the terrace from the building's south corner to the deck's north-west corner; then the dock's concrete edge and railing
  const G = frame(NW, [-57.48, -48.94], [-30, -42]), WD = 3.3;
  const run = (F, s0, s1) => {
    const at = (s, o) => { const p = F.at(s, 0, o); return [p[0], p[2]]; };
    slab([at(s0, 0.02), at(s1, 0.02), at(s1, WD), at(s0, WD)], 0.12, rgb("#c3b8a6"));
    band(F, "paint", s0, s1, 0, 0.3, WD, 0.35, rgb("#b7b0a2"));
    for (const y of [0.4, 1.2]) face(F, "iron", s0, s1, y, y + 0.06, WD + 0.15, rgb(IRON));
    for (let s = s0 + 0.1; s < s1; s += 0.42) face(F, "iron", s, s + 0.04, 0.3, 1.2, WD + 0.15, rgb(IRON));
  };
  run(W, 3.5, W.len); run(G, 0, G.len);
  // rounded plants: a faceted ball squashed to size
  const ball = new THREE.IcosahedronGeometry(1, 1).attributes.position, ball0 = new THREE.IcosahedronGeometry(1, 0).attributes.position;
  const plant = (x, y, z, r, h, hex, geo = ball) => {
    const k = 0.85 + rnd() * 0.3, O = bins.ground;
    for (let i = 0; i < geo.count; i++) { const v = [geo.getX(i), geo.getY(i), geo.getZ(i)], w = 1 + 0.16 * Math.sin(v[0] * 7 + x) * Math.cos(v[2] * 6 + z); O.p.push(x + v[0] * r * w, y + v[1] * h * w, z + v[2] * r * w); O.n.push(...v); O.t.push(v[0] * r / 6, v[2] * r / 6); O.c.push(...rgb(hex, k * (0.8 + 0.25 * v[1]))); }
  };
  const GREENS = ["#5f7b3f", "#4f6b38", "#718a4a", "#3f5a33"];
  const planters = (F, s0, s1) => { for (let s = s0; s < s1; s += 2.5) { const p = F.at(s + rnd(), 0, WD - 0.55); block(rnd() < 0.5 ? "brick" : "paint", [p[0], p[2]], 0.32, 0.6, 0.12, 0.62, rgb(rnd() < 0.5 ? BRICK_DARK : "#8b8378"), { topColor: rgb("#4a3d30") }); plant(p[0], 0.85, p[2], 0.45 + rnd() * 0.25, 0.4 + rnd() * 0.5, GREENS[Math.floor(rnd() * 4)], ball0); } };
  planters(W, 4.2, W.len - 1); planters(G, 1, G.len - 1);
  // planting on roof decks
  for (const [x, y] of [[596, 432], [625, 420], [652, 404], [290, 548], [302, 574], [150, 560], [180, 545], [1085, 1100], [1060, 1062], [1035, 1050], [742, 610], [868, 640], [880, 860]]) { const [a, b] = px(x, y); plant(a, ROOF + 0.6, b, 0.6, 0.6, GREENS[Math.floor(rnd() * 4)], ball0); }
  // Kingsbury St: a bed along the wall, cut by the entrance walk, a sidewalk strip, shrubs and street trees
  const ePt = (s, o) => { const p = E.at(s, 0, o); return [p[0], p[2]]; };
  for (const [a, b] of [[8, ENTRY - 2.6], [ENTRY + 2.6, 84]]) {
    slab([ePt(a, 0.05), ePt(b, 0.05), ePt(b, 2.9), ePt(a, 2.9)], 0.22, rgb("#66704a"));
    for (let s = a + 0.9; s < b - 0.6; s += 1.55) { const [x, z] = ePt(s, 1.2 + rnd() * 1.0); plant(x, 0.5, z, 0.65 + rnd() * 0.3, 0.55 + rnd() * 0.35, GREENS[Math.floor(rnd() * 4)], ball0); }
  }
  slab([ePt(ENTRY - 2.4, 0.05), ePt(ENTRY + 2.4, 0.05), ePt(ENTRY + 2.4, 2.9), ePt(ENTRY - 2.4, 2.9)], 0.1, rgb("#bdb6a8"));
  slab([ePt(5.5, 2.95), ePt(86, 2.95), ePt(86, 5.1), ePt(5.5, 5.1)], 0.08, rgb("#b9b4a9"));
  const trunk = ([x, z], h) => { for (let i = 0; i < 5; i++) { const a = i * 1.2566, b = a + 1.2566, m = a + 0.628; poly("paint", [[x + Math.cos(a) * 0.14, 0, z + Math.sin(a) * 0.14], [x + Math.cos(b) * 0.14, 0, z + Math.sin(b) * 0.14], [x + Math.cos(b) * 0.09, h, z + Math.sin(b) * 0.09], [x + Math.cos(a) * 0.09, h, z + Math.sin(a) * 0.09]], [Math.cos(m), 0, Math.sin(m)], rgb("#5b4b3c")); } };
  for (const s of [10, 17.5, 24, 31, 38.5, 55.5, 63, 70, 77.5, 83]) {
    const p = ePt(s, 3.75), h = 5.2 + rnd() * 1.6; trunk(p, h);
    plant(p[0], h, p[1], 1.55 + rnd() * 0.3, 1.9, GREENS[Math.floor(rnd() * 3)]); plant(p[0] + E.d[0] * 0.9, h - 0.7, p[1] + E.d[1] * 0.9, 1.25, 1.3, GREENS[Math.floor(rnd() * 3)]); plant(p[0] - E.d[0] * 0.8, h + 0.5, p[1] - E.d[1] * 0.8, 1.2, 1.4, GREENS[Math.floor(rnd() * 3)]);
  }

  // ======== one mesh for each material ========
  for (const [k, b] of Object.entries(bins)) {
    const q = new THREE.BufferGeometry();
    for (const [name, arr, size] of [["position", b.p, 3], ["normal", b.n, 3], ["uv", b.t, 2], ["color", b.c, 3]]) q.setAttribute(name, new THREE.Float32BufferAttribute(arr, size));
    const m = new THREE.Mesh(q, mats[k]); m.name = "river-bank-lofts-" + k; m.castShadow = m.receiveShadow = true; g.add(m);
  }
  return g;
}
