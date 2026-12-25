/*
 * North & Pulaski Apartments, 3949 W. North Ave, Humboldt Park, Chicago: five floors and 72 homes for older people, curved round the
 * south-east corner of North Ave and Pulaski Rd, for Chicago Cityscape's Development Map. Lukasik + Associates for Hispanic Housing
 * Development Corporation; permit 2013, finished 2016. One building; it replaces OpenStreetMap way 327524651 only. Neither the Pioneer
 * Trust and Savings Bank (across the corner) nor the Pioneer Arcade (1539-n-pulaski, next door to the south) is part of it.
 *
 * Local metres: x east, y up, z south; y = 0 is the sidewalk (184.25 m NAVD88).
 *
 *   MEASURED (2022 LiDAR and the 2025 County aerial): position, overall 63 by 38.6 m, roof 17.1 to 17.3 m, every rooftop unit's place
 *     and height, the green roof's panels.
 *   WRITTEN ON THE DRAWINGS (Planned Development 1205, 2012): bays, 63 ft depth, floors at 15 ft 1 in and every 10 ft above, parapet at
 *     57 ft 2 1/2 in, and each part's material.
 *   SCALED FROM THE DRAWINGS (about 0.15 m either way): windows, piers, bands, columns, storefronts, doors, the raised entrance parapet.
 *   MATCHED BY EYE to a photo on the developer's website, a private reference: the brick, precast, ground floor and window frame colors
 *     of the street front.
 *   ASSUMED: the courtyard side's colors (the same as the front's), door colors, how far parts stand out, the entrance canopy's depth,
 *     the shapes of rooftop ducts, planting. The drawings are the 2012 design, not as-built drawings.
 *
 * Engraved lettering, the parking lot and the sidewalk are left out. Sources: model-library/north-pulaski-apartments/north-pulaski-apartments.md
 *   import { buildNorthPulaskiApartments, northPulaskiApartmentsBuildingFootprints } from "./north-pulaski-apartments.js";
 */
export const NORTH_PULASKI_APARTMENTS_CENTRE = [-87.725998, 41.90962];
export const NORTH_PULASKI_APARTMENTS_BBOX = [-87.726367, 41.909400, -87.725580, 41.909767];   // [west, south, east, north]
const KX = (lat) => 111320 * Math.cos(lat * Math.PI / 180), KY = 111070;

// OpenStreetMap way 327524651, metres from the centre
const OUTLINE = [[-30.2, 22.68], [-28, 11.32], [-23.11, 0.58], [-18, -6.3], [-12.44, -10.29], [-5.45, -13.85], [2.66, -15.62], [32.44, -16.05], [32.77, 3.33], [5.44, 3.44], [3.44, 3.89], [-0.22, 5.22], [-3.34, 7.11], [-5.89, 9.99], [-8.23, 13.86], [-9.44, 17.75], [-9.78, 22.3]];

// The building this model replaces, as closed rings of local metres [x, z, ...] round origin
export function northPulaskiApartmentsBuildingFootprints(origin = NORTH_PULASKI_APARTMENTS_CENTRE) {
  const cx = (NORTH_PULASKI_APARTMENTS_CENTRE[0] - origin[0]) * KX(origin[1]), cz = (origin[1] - NORTH_PULASKI_APARTMENTS_CENTRE[1]) * KY;
  return [[...OUTLINE, OUTLINE[0]].flatMap(([x, z]) => [x + cx, z + cz])];
}

// ---- sizes: the drawings are in feet
const FT = 0.3048;
const CX = 7.9, CZ = 20.25;                                          // centre of the curve
const RO = 115.3 * FT, RI = 51.84 * FT, STEP = 13.13, FIRST = 6.56;  // outer and inner radius; degrees per facet; first corner
const ROOF = 17.1, TOP = 57.2 * FT, SOFFIT = 10.3 * FT, LEDGE = 14.3 * FT, PIER_TOP = 52.2 * FT;
const FLOORS = [15.08, 25.08, 35.08, 45.08];                         // floors 2 to 5, feet
const PIER = 4.1, HALF = PIER / 2;                                   // brick pier, feet
const RECESS = -1.3;                                                 // street fronts: the ground floor stands back behind the columns

const rng = (seed) => () => {                                        // seeded random (mulberry32)
  seed = (seed + 0x6D2B79F5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

export function buildNorthPulaskiApartments({ THREE, origin = NORTH_PULASKI_APARTMENTS_CENTRE } = {}) {
  const group = new THREE.Group();
  group.name = "north-pulaski-apartments";
  group.position.set((NORTH_PULASKI_APARTMENTS_CENTRE[0] - origin[0]) * KX(origin[1]), 0, (origin[1] - NORTH_PULASKI_APARTMENTS_CENTRE[1]) * KY);

  // ---------------------------------------------------------------- looks
  // A repeating canvas texture that covers w by h metres
  const canvasTex = (size, w, h, draw) => {
    const c = document.createElement("canvas"); c.width = c.height = size;
    draw(c.getContext("2d"), size);
    const t = new THREE.CanvasTexture(c);
    t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
    t.repeat.set(1 / w, 1 / h);
    return t;
  };
  // Base color with faint speckle, so large plain walls don't look like plastic
  const speckle = (g, n, hex, amount, seed, dots = 2600) => {
    const r = rng(seed);
    g.fillStyle = hex; g.fillRect(0, 0, n, n);
    for (let i = 0; i < dots; i++) {
      g.fillStyle = r() < 0.5 ? "rgba(0,0,0," + (r() * amount) + ")" : "rgba(255,255,255," + (r() * amount) + ")";
      const s = 1 + r() * 4; g.fillRect(r() * n, r() * n, s, s);
    }
  };
  // Courses of blocks: cols by rows per tile, every other course shifted half a block
  const blocks = (hex, joint, cols, rows, seed, vary) => (g, n) => {
    const r = rng(seed), w = n / cols, h = n / rows;
    g.fillStyle = joint; g.fillRect(0, 0, n, n);
    for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
      const x = (i + (j % 2) / 2) * w, k = 1 - vary / 2 + r() * vary;
      g.fillStyle = "#" + new THREE.Color(hex).multiplyScalar(k).getHexString();
      g.fillRect(x + 1, j * h + 1, w - 2, h - 2);
      if (x + w > n) g.fillRect(x - n + 1, j * h + 1, w - 2, h - 2);
    }
  };
  const look = (color, roughness = 0.9, map = null, metalness = 0) =>
    new THREE.MeshStandardMaterial({ color: map ? 0xffffff : color, roughness, metalness, map });
  const M = {
    brick: look(0, 0.95, canvasTex(512, 1.6, 1.6, blocks("#c18a55", "#a87748", 8, 24, 11, 0.16))),
    precast: look(0, 0.95, canvasTex(512, 3, 3, (g, n) => speckle(g, n, "#d6c9b4", 0.06, 5))),
    painted: look(0, 0.9, canvasTex(512, 3, 3, (g, n) => speckle(g, n, "#b8a68c", 0.04, 6, 1200))),
    joint: look("#a89a84", 1),
    stone: look(0, 0.95, canvasTex(512, 2.4, 2.4, blocks("#b7a587", "#8f8067", 4, 8, 21, 0.2))),
    coping: look("#b9bab4", 0.6, null, 0.15),
    frame: look("#5a605b", 0.6, null, 0.15),
    glass: look("#5d7b73", 0.5, null, 0.1),
    store: look("#4f6b64", 0.5, null, 0.1),
    door: look("#7b7365", 0.75),
    slot: look("#6d675c", 0.95),
    roof: look(0, 0.95, canvasTex(512, 12, 12, (g, n) => speckle(g, n, "#dedcd4", 0.09, 8, 1600))),
    sedum: look(0, 1, canvasTex(512, 4.88, 4.88, (g, n) => {         // trays 2 ft square, late-winter sedum
      speckle(g, n, "#5b5240", 0.2, 9, 7000);
      g.strokeStyle = "rgba(30,24,18,0.45)"; g.lineWidth = 2;
      for (let i = 0; i <= 8; i++) { g.beginPath(); g.moveTo(i * n / 8, 0); g.lineTo(i * n / 8, n); g.moveTo(0, i * n / 8); g.lineTo(n, i * n / 8); g.stroke(); }
    })),
    rib: look(0, 0.7, canvasTex(256, 1.6, 1.6, (g, n) => {           // vertical ribbed aluminum siding
      for (let i = 0; i < 8; i++) { g.fillStyle = "#c3c7c6"; g.fillRect(i * n / 8, 0, n / 8, n); g.fillStyle = "#969c9c"; g.fillRect(i * n / 8, 0, n / 32, n); }
    }), 0.1),
    unit: look("#c9cbc8", 0.75),
    fan: look("#3f4443", 0.9),
    duct: look("#a9b6c1", 0.65, null, 0.15),
    plant: look("#5f7045", 1),
  };

  // ---------------------------------------------------------------- geometry: one buffer per material
  const buf = {};
  for (const k of Object.keys(M)) buf[k] = { p: [], n: [], t: [] };
  // Four corners, counterclockwise seen from outside; uvs in metres
  function quad(m, a, b, c, d, uv) {
    const u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], v = [d[0] - a[0], d[1] - a[1], d[2] - a[2]];
    let n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
    const l = Math.hypot(...n);
    if (l < 1e-7) return;
    n = n.map((q) => q / l);
    const B = buf[m];
    for (const i of [0, 1, 2, 0, 2, 3]) { B.p.push(...[a, b, c, d][i]); B.n.push(...n); B.t.push(...uv[i]); }
  }
  // A box standing on a turned rectangle: centre, size along its own axes, turn in radians (x axis toward +z)
  function box(m, x, z, w, d, y0, y1, turn = 0, top = m, bottom = false) {
    const c = Math.cos(turn), s = Math.sin(turn);
    const at = (a, b, y) => [x + a * c - b * s, y, z + a * s + b * c];
    const P = [[-w / 2, d / 2], [w / 2, d / 2], [w / 2, -d / 2], [-w / 2, -d / 2]];
    for (let i = 0; i < 4; i++) {
      const [a0, b0] = P[i], [a1, b1] = P[(i + 1) % 4], L = Math.hypot(a1 - a0, b1 - b0);
      quad(m, at(a0, b0, y0), at(a1, b1, y0), at(a1, b1, y1), at(a0, b0, y1), [[0, y0], [L, y0], [L, y1], [0, y1]]);
    }
    quad(top, ...P.map(([a, b]) => at(a, b, y1)), P);
    if (bottom) quad(m, ...[...P].reverse().map(([a, b]) => at(a, b, y0)), P);
  }
  // A flat polygon facing up, optionally with a raised edge down to y0
  function slab(m, pts, y, y0 = null, side = m) {
    const v = pts.map(([x, z]) => new THREE.Vector2(x, -z));
    const ccw = !THREE.ShapeUtils.isClockWise(v);
    for (const t of THREE.ShapeUtils.triangulateShape(v, [])) {
      const [a, b, c] = t.map((i) => pts[i]);
      const up = (b[0] - a[0]) * -(c[1] - a[1]) + (b[1] - a[1]) * (c[0] - a[0]) > 0 ? [a, b, c] : [a, c, b];
      for (const [x, z] of up) { buf[m].p.push(x, y, z); buf[m].n.push(0, 1, 0); buf[m].t.push(x, -z); }
    }
    if (y0 !== null) pts.forEach((p, i) => {
      let q = pts[(i + 1) % pts.length], a = p;
      if (!ccw) [a, q] = [q, a];
      const L = Math.hypot(q[0] - a[0], q[1] - a[1]);
      quad(side, [a[0], y0, a[1]], [q[0], y0, q[1]], [q[0], y, q[1]], [a[0], y, a[1]], [[0, y0], [L, y0], [L, y], [0, y]]);
    });
  }

  // ---------------------------------------------------------------- the plan: corners, counterclockwise from the north-east
  const polar = (r, deg) => [CX - r * Math.sin(deg * Math.PI / 180), CZ - r * Math.cos(deg * Math.PI / 180)];
  const path = [[34.05, -14.7]];                                      // 0: north-east corner
  for (let i = 0; i <= 6; i++) path.push(polar(RO, FIRST + STEP * i)); // 1-7: the curve on North and Pulaski
  path[1][1] = -14.7;
  path.push([-29.1, path[7][1]], [-29.1, 23.9], [-9, 23.9]);          // 8-10: the Pulaski end steps out, then its south wall
  path.push([-8.7, 19], [-7.6, 15.4]);                                // 11-12: the inner curve's south end, from the LiDAR
  for (let i = 4; i >= 0; i--) path.push(polar(RI, FIRST + STEP * i)); // 13-17: the inner curve
  path[17][1] = 4.6;
  path.push([34.05, 4.6]);                                            // 18: south-east corner
  const N = path.length;
  const edge = path.map((a, i) => {
    const b = path[(i + 1) % N], L = Math.hypot(b[0] - a[0], b[1] - a[1]);
    return { a, L, u: [(b[0] - a[0]) / L, (b[1] - a[1]) / L] };
  });
  // Miter at each edge's start: tan of half the turn, positive at outside corners
  edge.forEach((e, i) => {
    const w = edge[(i + N - 1) % N].u, cross = w[0] * e.u[1] - w[1] * e.u[0], dot = w[0] * e.u[0] + w[1] * e.u[1];
    e.t0 = -Math.tan(Math.atan2(cross, dot) / 2);
  });
  edge.forEach((e, i) => { e.t1 = edge[(i + 1) % N].t0; });
  // The point s along an edge, o out from the wall, h up. Ends are mitered; a recess meets a square corner without one.
  function pt(e, s, o, h, always = false) {
    let k = s;
    if (s < 1e-6 && (always || o > 0 || Math.abs(e.t0) < 0.5)) k -= o * e.t0;
    if (s > e.L - 1e-6 && (always || o > 0 || Math.abs(e.t1) < 0.5)) k += o * e.t1;
    return [e.a[0] + e.u[0] * k - e.u[1] * o, h, e.a[1] + e.u[1] * k + e.u[0] * o];
  }

  /*
   * One wall as a relief. "rects" are [s0, s1, h0, h1, offset, material], later ones covering earlier ones. The wall is cut along every
   * rect's edges; each cell is drawn at its own offset, and a step joins neighbors at different offsets. So nothing overlaps.
   */
  function relief(e, h0, h1, rects) {
    const cuts = (vals, lo, hi) => [...new Set([lo, hi, ...vals.filter((v) => v > lo + 0.004 && v < hi - 0.004)].map((v) => Math.round(v * 1e4) / 1e4))].sort((p, q) => p - q);
    const S = cuts(rects.flatMap((r) => [r[0], r[1]]), 0, e.L), H = cuts(rects.flatMap((r) => [r[2], r[3]]), h0, h1);
    S[S.length - 1] = e.L;
    const cell = [];
    for (let j = 0; j < H.length - 1; j++) {
      const hm = (H[j] + H[j + 1]) / 2, row = rects.filter((r) => r[2] < hm && r[3] > hm);
      cell.push(S.slice(0, -1).map((s, i) => {
        const sm = (s + S[i + 1]) / 2;
        for (let q = row.length - 1; q >= 0; q--) if (row[q][0] < sm && row[q][1] > sm) return row[q].slice(4);
        return null;
      }));
    }
    const same = (p, q) => p && q && p[0] === q[0] && p[1] === q[1];
    for (let j = 0; j < H.length - 1; j++) {                          // faces, merged along each row
      for (let i = 0; i < S.length - 1;) {
        const c = cell[j][i]; let k = i + 1;
        while (k < S.length - 1 && same(cell[j][k], c)) k++;
        if (c) quad(c[1], pt(e, S[i], c[0], H[j]), pt(e, S[k], c[0], H[j]), pt(e, S[k], c[0], H[j + 1]), pt(e, S[i], c[0], H[j + 1]),
          [[S[i], H[j]], [S[k], H[j]], [S[k], H[j + 1]], [S[i], H[j + 1]]]);
        i = k;
      }
    }
    for (let i = 1; i < S.length - 1; i++) for (let j = 0; j < H.length - 1;) {   // upright steps, merged up each cut
      const l = cell[j][i - 1], r = cell[j][i]; let k = j + 1;
      while (k < H.length - 1 && same(cell[k][i - 1], l) && same(cell[k][i], r)) k++;
      if (l && r && l[0] !== r[0]) {
        const m = l[0] > r[0] ? l[1] : r[1], s = S[i], y0 = H[j], y1 = H[k];
        quad(m, pt(e, s, l[0], y0), pt(e, s, r[0], y0), pt(e, s, r[0], y1), pt(e, s, l[0], y1), [[0, y0], [Math.abs(l[0] - r[0]), y0], [Math.abs(l[0] - r[0]), y1], [0, y1]]);
      }
      j = k;
    }
    for (let j = 1; j < H.length - 1; j++) for (let i = 0; i < S.length - 1;) {   // level steps, merged along each cut
      const d = cell[j - 1][i], t = cell[j][i]; let k = i + 1;
      while (k < S.length - 1 && same(cell[j - 1][k], d) && same(cell[j][k], t)) k++;
      if (d && t && d[0] !== t[0]) {
        const m = d[0] > t[0] ? d[1] : t[1], y = H[j], w = Math.abs(d[0] - t[0]);
        quad(m, pt(e, S[i], d[0], y), pt(e, S[k], d[0], y), pt(e, S[k], t[0], y), pt(e, S[i], t[0], y), [[S[i], 0], [S[k], 0], [S[k], w], [S[i], w]]);
      }
      i = k;
    }
  }
  // A bar on a wall: a box from offset o0 to o1, without its hidden back
  function bar(m, e, s0, s1, h0, h1, o0, o1) {
    const p = (s, o, h) => [e.a[0] + e.u[0] * s - e.u[1] * o, h, e.a[1] + e.u[1] * s + e.u[0] * o], w = s1 - s0, h = h1 - h0, d = o1 - o0;
    quad(m, p(s0, o1, h0), p(s1, o1, h0), p(s1, o1, h1), p(s0, o1, h1), [[0, 0], [w, 0], [w, h], [0, h]]);
    quad(m, p(s0, o0, h0), p(s0, o1, h0), p(s0, o1, h1), p(s0, o0, h1), [[0, 0], [d, 0], [d, h], [0, h]]);
    quad(m, p(s1, o1, h0), p(s1, o0, h0), p(s1, o0, h1), p(s1, o1, h1), [[0, 0], [d, 0], [d, h], [0, h]]);
    quad(m, p(s0, o1, h1), p(s1, o1, h1), p(s1, o0, h1), p(s0, o0, h1), [[0, 0], [w, 0], [w, d], [0, d]]);
    quad(m, p(s0, o0, h0), p(s1, o0, h0), p(s1, o1, h0), p(s0, o1, h0), [[0, 0], [w, 0], [w, d], [0, d]]);
  }
  // Frame, mullions and a single-hung window's middle rail in front of glass at offset o
  function sash(e, s0, s1, h0, h1, o, lights, rail = true) {
    const f = 0.07, a = o, b = o + 0.08;
    bar("frame", e, s0, s0 + f, h0, h1, a, b); bar("frame", e, s1 - f, s1, h0, h1, a, b);
    bar("frame", e, s0 + f, s1 - f, h0, h0 + f, a, b); bar("frame", e, s0 + f, s1 - f, h1 - f, h1, a, b);
    for (let i = 1; i < lights; i++) { const s = s0 + (s1 - s0) * i / lights; bar("frame", e, s - f / 2, s + f / 2, h0 + f, h1 - f, a, b); }
    if (rail) for (let i = 0; i < lights; i++) {
      const w = (s1 - s0) / lights, l = s0 + i * w + (i ? f / 2 : f), r = s0 + (i + 1) * w - (i < lights - 1 ? f / 2 : f);
      bar("frame", e, l, r, (h0 + h1) / 2 - f / 2, (h0 + h1) / 2 + f / 2, a, b - 0.02);
    }
  }

  /*
   * Floors 2 to 5 of one wall. piers: [from, to] in feet along the wall; wins: [from, to, lights] in feet. Buff precast between brick
   * piers, a projecting band at each floor, upright panel joints beside the windows, and a plain band and coping on top.
   */
  function upper(e, piers, wins, base, extra = []) {
    const L = e.L, R = [[0, L, base, TOP, 0, "precast"]];
    for (const [a, b] of wins) for (const s of [a - 0.35, b + 0.35])  // panel joints
      if (s > 0.2 && s < L / FT - 0.2) R.push([s * FT - 0.02, s * FT + 0.02, LEDGE + 0.2, PIER_TOP, -0.05, "joint"]);
    for (const f of FLOORS) {
      R.push([0, L, (f + 7.4) * FT, (f + 7.5) * FT, -0.05, "joint"]);
      if (f > 16) R.push([0, L, (f - 0.6) * FT, (f + 1) * FT, 0.07, "precast"]);
      for (const [a, b] of wins) R.push([a * FT, b * FT, (f + 1.7) * FT, (f + 6.9) * FT, -0.18, "glass"]);
    }
    R.push([0, L, LEDGE, LEDGE + 0.18, 0.16, "painted"]);
    for (const [a, b] of piers) R.push([a * FT, b * FT, LEDGE + 0.18, PIER_TOP, 0.12, "brick"]);
    R.push([0, L, PIER_TOP, 54.5 * FT, 0.12, "precast"], [0, L, 54.5 * FT, TOP - 0.12, 0.17, "precast"], [0, L, TOP - 0.12, TOP, 0.24, "coping"], ...extra);
    relief(e, base, TOP, R);
    for (const f of FLOORS) for (const [a, b, n] of wins) sash(e, a * FT, b * FT, (f + 1.7) * FT, (f + 6.9) * FT, -0.18, n);
  }
  // A street front's ground floor behind its columns. o: how far back; parts: [from, to, kind] in feet
  function street(e, o, parts) {
    const R = [[0, e.L, 0, SOFFIT, o, "stone"]], B = 2.2 * FT, T = 7.9 * FT;
    for (const [a, b, kind] of parts) {
      const s0 = a * FT, s1 = b * FT;
      if (kind === "glass") R.push([s0, s1, B, SOFFIT, o - 0.1, "store"]);
      if (kind === "door") R.push([s0, s1, 0, 7.1 * FT, o - 0.1, "door"]);
      if (kind === "entry") R.push([s0, s1, 0, SOFFIT, o - 0.1, "store"]);
    }
    relief(e, 0, SOFFIT, R);
    for (const [a, b, kind] of parts) {
      const s0 = a * FT, s1 = b * FT;
      if (kind === "glass") {                                         // mullions about 5 ft apart, transom at 7 ft 11 in
        const n = Math.max(1, Math.round((b - a) / 5));
        sash(e, s0, s1, B, SOFFIT, o - 0.1, n, false);
        for (let i = 0; i < n; i++) bar("frame", e, s0 + (s1 - s0) * i / n + 0.07, s0 + (s1 - s0) * (i + 1) / n - 0.07, T - 0.04, T + 0.04, o - 0.1, o - 0.04);
      } else if (kind === "entry") {
        sash(e, s0, s1, 0.02, T, o - 0.1, 2, false); sash(e, s0, s1, T, SOFFIT, o - 0.1, 1, false);
      }
    }
  }
  // The beam over the columns, from the soffit up to the ledge
  const beam = (e) => [[0, e.L, SOFFIT, LEDGE, 0, "painted"]];
  // A painted column: a base, a slot down its front and a square block at the beam. t: the wall's direction in plan
  function column(x, z, turn) {
    const c = Math.cos(turn), s = Math.sin(turn), W = PIER * FT, D = 0.7;     // the box's +b side is the front
    const at = (a, b) => [x + a * c - b * s, z + a * s + b * c];
    box("painted", ...at(0, -D / 2 + 0.06), W, D, 0, SOFFIT + 0.02, turn);
    box("painted", ...at(0, -D / 2 + 0.06), W + 0.12, D + 0.12, 0, 0.5, turn);
    box("slot", ...at(0, 0.07), 0.14, 0.06, 0.9, 2.6, turn);
    box("painted", ...at(0, 0.0), W, 0.24, SOFFIT, LEDGE - 0.02, turn, "painted", true);
    box("slot", ...at(0, 0.135), 0.24, 0.07, 3.72, 3.96, turn);
  }
  const frontTurn = (e) => Math.atan2(e.u[1], e.u[0]);                // turns a box's +z side to the wall's outside

  // ---------------------------------------------------------------- North Ave and the curve
  // Straight front: four bays, 23 ft 11 in and three of 25 ft
  const P0 = [23.92, 48.92, 73.92], e0 = edge[0], L0 = e0.L / FT;
  upper(e0, [[0, PIER], ...P0.map((p) => [p - HALF, p + HALF]), [L0 - HALF, L0]],
    [[4.6, 12, 3], [16.2, 21.4, 2], [26.6, 31.8, 2], [38.9, 46.7, 3], [51.5, 59.5, 3], [66.1, 71.4, 2], [76.6, 81.8, 2], [L0 - 10, L0 - 2.2, 3]], SOFFIT, beam(e0));
  street(e0, RECESS, [[4.8, 8.2, "door"], [51.1, 71.7, "glass"], [76.1, L0 - 1.6, "glass"]]);
  // The curve: six flat bays of 26 ft 4 1/2 in, corners at the middle of each pier
  const BAY = 26.375;
  const bays = [
    [[2.7, 10.7, 3], [18.4, 23.6, 2]], [[2.7, 7.9, 2], [15.8, 23.6, 3]],
    [[2.7, 10.3, 3], [16.1, 23.7, 3]],                                // the entrance bay
    [[2.7, 7.9, 2], [15.9, 23.7, 3]], [[2.7, 10.3, 3], [18.4, 23.6, 2]], [[2.8, 7.9, 2], [11.9, 21.9, 4]],
  ];
  bays.forEach((wins, i) => {
    const e = edge[i + 1], last = i === 5, extra = [...beam(e)];
    if (i === 2) for (const f of FLOORS) for (let k = 0; k < 4; k++)  // joints in the panel over the entrance
      extra.push([10.9 * FT, 15.5 * FT, (f + 2.2 + k * 1.4) * FT, (f + 2.3 + k * 1.4) * FT, -0.05, "joint"]);
    upper(e, [[0, HALF], [BAY - (last ? PIER : HALF), e.L / FT]], wins, SOFFIT, extra);
    if (i === 2) street(e, RECESS, [[2.2, 11, "glass"], [11.4, 15, "entry"], [15.4, 24.2, "glass"]]);
    else street(e, RECESS, [[1.7, BAY - (last ? 4.2 : 1.7), "glass"]]);
  });
  // The Pulaski end steps out 2 m: a brick return, then one bay
  const e7 = edge[7], e8 = edge[8], L8 = e8.L / FT;
  upper(e7, [[0, e7.L / FT]], [], 0, [[0, e7.L, 0, LEDGE, 0, "painted"]]);
  upper(e8, [[0, PIER], [L8 - PIER, L8]], [[L8 / 2 - 2.6, L8 / 2 + 2.6, 2]], SOFFIT, beam(e8));
  street(e8, -0.6, [[PIER + 0.2, L8 - PIER - 4.2, "glass"], [L8 - PIER - 3.8, L8 - PIER - 0.3, "entry"]]);
  // Columns under every pier, and thin walls that close the recess at its ends
  const col = (e, s) => { const p = pt(e, s, 0, 0); column(p[0], p[2], frontTurn(e)); };
  col(e0, HALF * FT);
  for (const p of P0) col(e0, p * FT);
  for (let i = 1; i <= 6; i++) {
    const turn = (frontTurn(edge[i - 1]) + frontTurn(edge[i])) / 2;
    column(path[i][0], path[i][1], turn);
  }
  col(edge[6], edge[6].L - HALF * FT); col(e8, HALF * FT); col(e8, e8.L - HALF * FT);
  bar("painted", e0, 0.06, 0.26, 0, SOFFIT, RECESS, -0.5);
  bar("painted", edge[6], edge[6].L - 0.26, edge[6].L - 0.06, 0, SOFFIT, RECESS, -0.5);

  // The raised parapet over the entrance: a pediment with a shallow arch, without its engraved name
  const eG = edge[3], g0 = 1.9 * FT, g1 = 24.5 * FT;
  bar("precast", eG, g0, g1, TOP - 0.05, 18.35, -0.4, 0.2);
  bar("coping", eG, g0 - 0.15, g1 + 0.15, 18.35, 18.6, -0.5, 0.4);
  // Canopy: a curved metal roof from pier to pier
  const arch = (k) => 10.4 * FT + 0.62 * Math.sin(Math.PI * k), NA = 14, c0 = 2.3 * FT, c1 = 24.1 * FT;
  for (let i = 0; i < NA; i++) {
    const s0 = c0 + (c1 - c0) * i / NA, s1 = c0 + (c1 - c0) * (i + 1) / NA, y0 = arch(i / NA), y1 = arch((i + 1) / NA), T = 0.2, O = 1.4, I = 0.02;
    const p = (s, o, h) => pt(eG, s, o, h), w = s1 - s0, uv = [[0, 0], [w, 0], [w, 1], [0, 1]];
    quad("coping", p(s0, O, y0 + T), p(s1, O, y1 + T), p(s1, I, y1 + T), p(s0, I, y0 + T), uv);
    quad("coping", p(s0, I, y0), p(s1, I, y1), p(s1, O, y1), p(s0, O, y0), uv);
    quad("coping", p(s0, O, y0), p(s1, O, y1), p(s1, O, y1 + T), p(s0, O, y0 + T), uv);
    if (i === 0) quad("coping", p(s0, I, y0), p(s0, O, y0), p(s0, O, y0 + T), p(s0, I, y0 + T), uv);
    if (i === NA - 1) quad("coping", p(s1, O, y1), p(s1, I, y1), p(s1, I, y1 + T), p(s1, O, y1 + T), uv);
  }
  // Two stone planters in the recess, west of the entrance
  for (const [e, a, b] of [[edge[4], 2.6, 23.8], [edge[5], 2.6, 11]]) {
    bar("stone", e, a * FT, b * FT, 0, 0.75, RECESS + 0.05, RECESS + 0.6);
    bar("plant", e, a * FT + 0.08, b * FT - 0.08, 0.7, 1.05, RECESS + 0.12, RECESS + 0.53);
  }

  // ---------------------------------------------------------------- plain walls: south end, courtyard, east
  // Ground floor of painted panels with level joints; parts: [from, to, kind, lights] in feet
  function plain(e, parts, columns = []) {
    const R = [[0, e.L, 0, LEDGE, 0, "painted"]];
    for (const h of [2.2, 4.8, 7.4, 10.3]) R.push([0, e.L, h * FT - 0.02, h * FT + 0.02, -0.05, "joint"]);
    for (const [a, b] of columns) R.push([a * FT, b * FT, 0, LEDGE, 0.1, "painted"], [(a + b) / 2 * FT - 0.07, (a + b) / 2 * FT + 0.07, 0.9, 2.6, 0.04, "slot"]);
    for (const [a, b, kind] of parts) R.push(kind === "window" ? [a * FT, b * FT, 2.9 * FT, 8.7 * FT, -0.18, "glass"]
      : [a * FT, b * FT, kind === "louver" ? 3 * FT : 0, 7.6 * FT, -0.12, kind === "louver" ? "slot" : "door"]);
    return R;
  }
  const sashes = (e, parts) => parts.forEach(([a, b, kind, n]) => { if (kind === "window") sash(e, a * FT, b * FT, 2.9 * FT, 8.7 * FT, -0.18, n); });
  // South wall of the Pulaski end, west to east
  const PS = [[0, 4.2], [21.1, 25.3], [41.6, 45.8], [edge[9].L / FT - 4.2, edge[9].L / FT]];
  upper(edge[9], PS, [[4.8, 10.1, 2], [34.2, 37.2, 1], [46.3, 51.5, 2], [56.2, 61.4, 2]], 0, plain(edge[9], [], PS));
  // The inner curve, south to north, as the drawing unfolds it
  const inner = [
    [[[0, 3.8]], [[4.6, 9.9, 2]], [[4.8, 7.8, "door"]]],
    [[], [[3.1, 8.7, 2]], [[3.1, 8.5, "door"]]],
    [[], [[2, 9.6, 3]], [[3.2, 7.2, "door"]]],
    [[], [[2.9, 8.6, 2]], [[3.3, 8.2, "window", 2]]],
    [[], [[2.8, 8.5, 2]], [[4.4, 7.4, "door"]]],
    [[], [[1.2, 8.8, 3]], [[3.2, 8.2, "louver"]]],
    [[], [[1, 8.6, 3]], [[1, 8.3, "window", 3]]],
  ];
  inner.forEach(([piers, wins, parts], i) => { const e = edge[10 + i]; upper(e, piers, wins, 0, plain(e, parts)); sashes(e, parts); });
  bar("coping", edge[12], 2.4 * FT, 9.4 * FT, 2.75, 2.95, 0.02, 1.1);   // the courtyard door's canopy
  // The straight courtyard wall, west to east
  const e17 = edge[17], L17 = e17.L / FT;
  const back = [[0.8, 5.9, "window", 2], [9.4, 14.7, "window", 2], [21, 25.2, "window", 2], [33.6, 37.6, "window", 2], [43.8, 48.8, "window", 2], [58.6, 63.4, "window", 2], [70, 74.8, "window", 2], [82.4, 87, "window", 2]];
  upper(e17, [[15.2, 18.9], [39.5, 43.4], [64.2, 67.9], [L17 - 4, L17]],
    [[0.8, 5.9, 2], [9.4, 14.7, 2], [19.4, 27, 3], [31.3, 39.1, 3], [43.8, 49, 2], [58.3, 63.8, 2], [68.5, 76.1, 3], [82.2, 87.4, 2]], 0, plain(e17, back));
  sashes(e17, back);
  // The east wall, blank against the neighbor
  const e18 = edge[18], L18 = e18.L / FT;
  upper(e18, [[0, PIER], [L18 / 2 - HALF, L18 / 2 + HALF], [L18 - PIER, L18]], [], 0, plain(e18, []));

  // ---------------------------------------------------------------- the roof
  const inset = -0.35, ring = edge.map((e) => { const p = pt(e, 0, inset, 0, true); return [p[0], p[2]]; });
  slab("roof", ring, ROOF);
  for (const e of edge) {                                             // coping's top and the parapet's inner face
    const a = pt(e, 0, 0.24, TOP, true), b = pt(e, e.L, 0.24, TOP, true), c = pt(e, e.L, inset, TOP, true), d = pt(e, 0, inset, TOP, true);
    quad("coping", a, b, c, d, [[0, 0], [e.L, 0], [e.L, 0.6], [0, 0.6]]);
    quad("coping", [c[0], ROOF, c[2]], [d[0], ROOF, d[2]], d, c, [[0, 0], [e.L, 0], [e.L, 0.4], [0, 0.4]]);
  }
  // Pixels of the 2025 aerial crop (18 per metre) to metres
  const px = ([x, y]) => [-42 + x / 18, -27.7 + y / 18];
  // Green roof trays, traced from the aerial
  for (const poly of [
    [[812, 262], [1338, 250], [1338, 391], [992, 393], [990, 366], [822, 356]], [[998, 420], [1340, 412], [1340, 548], [998, 552]],
    [[686, 290], [798, 267], [806, 350], [712, 368]], [[562, 354], [668, 302], [722, 438], [645, 480]],
    [[462, 440], [552, 376], [632, 486], [545, 542]], [[368, 546], [436, 456], [535, 548], [497, 610]],
    [[602, 610], [650, 567], [695, 613], [642, 655]], [[682, 548], [738, 518], [766, 572], [712, 600]],
    [[770, 530], [832, 515], [845, 560], [784, 576]], [[852, 490], [937, 458], [937, 550], [852, 552]],
  ]) slab("sedum", poly.map(px), ROOF + 0.12, ROOF, "coping");

  // Stair penthouse and mechanical penthouse at the Pulaski end
  box("precast", -21.8, 22.35, 5.9, 2.7, ROOF, 20.05, 0, "roof");
  box("coping", -21.8, 22.35, 6.1, 2.9, 20.05, 20.2, 0, "unit", true);
  const mech = [[-21.2, 13.2], [-22, 20.9], [-15.6, 21.8], [-15.1, 13.7]];
  slab("unit", mech, 20.85, ROOF, "rib");
  box("unit", -19.4, 16.6, 1, 0.8, 20.85, 21.3); box("unit", -17.3, 19.2, 0.7, 0.7, 20.85, 21.5); box("unit", -18.6, 18.6, 0.5, 0.5, 20.85, 21.7);
  // Screen of aluminum panels round the chiller, and the chiller with its two fans
  const screen = [[-10.7, 10], [-15.6, 7.2], [-18, 10.9], [-12.5, 13.2]];
  screen.forEach((a, i) => {
    const b = screen[(i + 1) % 4], w = Math.hypot(b[0] - a[0], b[1] - a[1]);
    box("rib", (a[0] + b[0]) / 2, (a[1] + b[1]) / 2, w - 0.1, 0.1, ROOF + 0.2, 19.3, Math.atan2(b[1] - a[1], b[0] - a[0]), "coping", true);
  });
  // A round fan grille on a unit's top
  function fan(x, y, z, r) {
    const pts = Array.from({ length: 14 }, (_, i) => [x + r * Math.cos(i * Math.PI / 7), z + r * Math.sin(i * Math.PI / 7)]);
    slab("fan", pts, y + 0.08, y, "unit");
  }
  const T = 0.42, ux = -14.2, uz = 10.35;
  box("unit", ux, uz, 3.9, 2.1, 17.7, 21.85, T); box("fan", ux, uz, 3.5, 1.7, ROOF, 17.7, T);
  for (const k of [-0.95, 0.95]) fan(ux + k * Math.cos(T), 21.85, uz + k * Math.sin(T), 0.72);
  // Elevator penthouse, turned with the curve
  box("precast", -9.1, 4.9, 5.4, 2.3, ROOF, 18.4, -Math.PI / 4, "unit");
  // Six condensers on a stand, and the metal-covered duct that turns south to the parapet
  box("slot", 2.4, -4.4, 3.6, 2.3, ROOF, 19.3); box("unit", 2.4, -4.4, 4, 2.7, 19.3, 20.55, 0, "unit", true);
  for (let i = 0; i < 3; i++) for (const dz of [-0.62, 0.62]) fan(1.15 + i * 1.25, 20.55, -4.4 + dz, 0.48);
  box("unit", 6.05, -4.4, 3, 2.4, ROOF, 19.6);
  const duct = [[7.6, -5.6], [7.6, -3.4], [9.8, -3.4], [10.5, -3.15], [10.9, -2.5], [10.9, 4.2], [13.1, 4.2], [13.1, -3], [12.9, -4.1], [12.1, -5.1], [10.9, -5.6]];
  slab("duct", duct, 18.8, ROOF);
  slab("duct", [[0.5, -3], [0.5, -0.1], [1.2, 0.5], [4.4, 0.5], [4.4, -0.7], [1.7, -0.7], [1.7, -3]], 18.45, ROOF);
  // Vents and fan curbs
  for (const [x, y, w] of [[1083, 353, 1.2], [1220, 377, 1.1], [1327, 379, 1], [1018, 453, 1.1], [1155, 432, 1.1], [1288, 422, 1], [945, 350, 1.4], [812, 320, 1.1], [702, 383, 1.1], [606, 438, 1], [512, 503, 1.1], [905, 486, 0.8], [325, 842, 0.9], [720, 485, 0.6]]) {
    const [a, b] = px([x, y]);
    box("unit", a, b, w, w * 0.85, ROOF, ROOF + 0.5 + (x % 3) * 0.12);
    box("coping", a, b, w * 0.5, w * 0.5, ROOF + 0.5 + (x % 3) * 0.12, ROOF + 0.85 + (x % 3) * 0.12);
  }

  // ---------------------------------------------------------------- one mesh per material
  for (const [k, b] of Object.entries(buf)) {
    if (!b.p.length) continue;
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(b.p, 3));
    g.setAttribute("normal", new THREE.Float32BufferAttribute(b.n, 3));
    g.setAttribute("uv", new THREE.Float32BufferAttribute(b.t, 2));
    const mesh = new THREE.Mesh(g, M[k]);
    mesh.name = "north-pulaski-apartments-" + k;
    mesh.castShadow = mesh.receiveShadow = true;
    M[k].name = k;
    group.add(mesh);
  }
  return group;
}
