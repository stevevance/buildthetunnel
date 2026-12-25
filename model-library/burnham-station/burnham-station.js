/*
 * Burnham Station, 61 W 15th St at Clark St, South Loop, Chicago: a ten-story condominium building designed by Stanley Tigerman of
 * Tigerman McCurry Architects for JDL Development, finished about 2000. A pale concrete grid filled with green-tinted glass, stepped
 * back a floor at a time at both ends, so nearly every step is somebody's terrace. Made for Chicago Cityscape's Development Map.
 * 50,093 triangles, 24 materials.
 *
 * It replaces OpenStreetMap way 153273202 only. The townhouses east of it (47 to 59 W 15th St) belong to the same development and
 * are separate buildings; they are not drawn.
 *
 * Measured, 2022 LiDAR samples (every 8.3 m by 3.3 m; y = 0 is Clark St at 179.0 m NAVD88): roof 31.9 m, penthouse 36.5, and one
 *   floor (3.01 m) between terraces, from 16.8 m up. The two ends are mirror images. The western three bays stand a floor higher
 *   than the middle three.
 * Measured, Cook County's 2025 orthophoto (15 cm a pixel; about +-0.5 m): the steps every 6.1 m, the white roof, penthouse, cooling
 *   well, roof units, terraces, party lines, the low deck along the east side.
 * Scaled from open photos: 24 by 8 bays, piers, caps, window divisions, the west balconies' places, dark panels, louvers, brick base.
 *   Four balconies seen on the east wall sit in the same bays as on the west, so the east repeats the whole west pattern.
 * Assumed: the east wall's other balconies, the north wall below its terraces (as on the south), the entrance, the garage
 *   door, the underside of the base on the east, furniture, plants, light grime. The ground is flat here; the lane east of the
 *   building is really about 2 m above Clark St. Sources: burnham-station.md.
 *
 * Coordinates are local meters, x east, z south, y up, from origin ([lon, lat]). It needs a DOM with <canvas>.
 */
export const BURNHAM_STATION_CENTRE = [-87.629971, 41.861080];
export const BURNHAM_STATION_BBOX = [-87.630194, 41.860679, -87.629790, 41.861499];   // [west, south, east, north]
const KZ = 111070, kx = (lat) => 111320 * Math.cos((lat * Math.PI) / 180);
const project = (origin) => ([lon, lat]) => [(lon - origin[0]) * kx(origin[1]), (origin[1] - lat) * KZ];
// OpenStreetMap way 153273202
const OSM_RING = [[-87.6301256,41.8614098],[-87.6298247,41.8614132],[-87.629811,41.8607479],[-87.630112,41.8607445],[-87.6301256,41.8614098]];

// The basemap building this model replaces, as a closed ring [x, z, x, z, ...] in local meters round origin
export function burnhamStationBuildingFootprints(origin = BURNHAM_STATION_CENTRE) {
  return [OSM_RING.flatMap((p) => project(origin)(p).map((n) => +n.toFixed(2)))];
}
export const burnhamStationSite = burnhamStationBuildingFootprints;

/*
 * The building's own axes: u east across it, v south along it, round its middle. They are turned a little from true north.
 * uv() turns a point read off the aerial (local meters) into [u, v].
 */
const TURN = 0.0215, COS = Math.cos(TURN), SIN = Math.sin(TURN), MID = [0.4, -0.1];
const uv = (x, z) => [(x - MID[0]) * COS - (z - MID[1]) * SIN, (x - MID[0]) * SIN + (z - MID[1]) * COS];

// The grid: 8 bays across (3.125 m) and 24 along (3.05 m). Floors of homes start at BASE; floor k ends at level(k)
const NU = 8, NV = 24, BU = 3.125, BV = 3.05, U0 = -12.5, V0 = -36.6, BASE = 4.8, FL = 3.011, TOP = 9;
const level = (k) => BASE + k * FL, ROOF = level(TOP), PENT = 36.45;
/*
 * How many floors stand on each bay of the plan (i across, j along): none on the low east deck, then a step every two bays
 * from each end. The middle of the roof runs one step farther out over bays 2 and 3.
 */
const floors = (i, j) => {
  if (i < 0 || j < 0 || i >= NU || j >= NV) return -1;
  if (i > 5) return 0;
  const step = Math.floor(Math.min(j, NV - 1 - j) / 2);          // 0 at the ends, 5 in the middle
  if ((i === 2 || i === 3) && step >= 3) return TOP;
  return Math.min(TOP, (i < 3 ? 5 : 4) + step);
};
// Balconies read off the west wall: [floor, bay from the north end]. The east wall gets the same ones
const BALCONIES = [[7, 10], [7, 13], [6, 9], [6, 12], [6, 14], [5, 0], [5, 5], [5, 8], [5, 11], [5, 15], [5, 23], [4, 1], [4, 4], [4, 9], [4, 12], [4, 14], [4, 18], [4, 22], [3, 0], [3, 5], [3, 8], [3, 11], [3, 15], [3, 19], [3, 23]];

const seeded = (s) => () => { s = (s * 16807) % 2147483647; return s / 2147483647; };

export function buildBurnhamStation({ THREE, origin = BURNHAM_STATION_CENTRE } = {}) {
  const rnd = seeded(6115);
  // ---------- textures, painted in code ----------
  const canvas = (w, h, draw) => {
    const cv = document.createElement("canvas"); cv.width = w; cv.height = h; draw(cv.getContext("2d"), w, h);
    const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8;
    return t;
  };
  const tiled = (w, h, m, draw) => { const t = canvas(w, h, draw); t.repeat.set(1 / m, 1 / m); return t; };
  const speckle = (c, w, h, cols, n, size) => { for (let i = 0; i < n; i++) { c.fillStyle = cols[Math.floor(rnd() * cols.length)]; const s = 1 + rnd() * size; c.fillRect(rnd() * w, rnd() * h, s, s); } };
  const concrete = (base) => tiled(256, 256, 6, (c, w, h) => {
    c.fillStyle = base; c.fillRect(0, 0, w, h);
    speckle(c, w, h, ["rgba(255,255,255,0.05)", "rgba(70,60,45,0.045)"], 600, 9);
    for (let i = 0; i < 22; i++) { c.fillStyle = "rgba(80,72,58,0.05)"; c.fillRect(rnd() * w, rnd() * h, 2 + rnd() * 3, 20 + rnd() * 60); }
  });
  const brick = tiled(256, 256, 2.4, (c, w, h) => {
    c.fillStyle = "#a78a7a"; c.fillRect(0, 0, w, h);
    const tones = ["#b98672", "#c08f7a", "#b17d6b", "#c59884"];
    for (let r = 0; r < 32; r++) for (let i = -1; i < 11; i++) { c.fillStyle = tones[Math.floor(rnd() * 4)]; c.fillRect(i * 25.6 + (r % 2) * 12.8 + 1, r * 8 + 1, 23.6, 6.4); }
  });
  // Terrace decks: pinkish-tan boards, one plank every 15 cm
  const boards = tiled(512, 512, 5, (c, w, h) => {
    for (let i = 0; i < 34; i++) { const t = rnd() * 22 - 11; c.fillStyle = "rgb(" + [184 + t, 152 + t, 132 + t].map(Math.round).join(",") + ")"; c.fillRect(0, (i * h) / 34, w, h / 34); c.fillStyle = "rgba(60,40,30,0.4)"; c.fillRect(0, (i * h) / 34, w, 2); }
    speckle(c, w, h, ["rgba(80,70,62,0.06)", "rgba(235,220,205,0.06)"], 260, 34);
  });
  const membrane = tiled(512, 512, 18, (c, w, h) => {
    c.fillStyle = "#dfdfda"; c.fillRect(0, 0, w, h); speckle(c, w, h, ["rgba(120,115,100,0.05)", "rgba(255,255,255,0.12)"], 500, 26);
    c.fillStyle = "rgba(130,130,125,0.22)"; for (let i = 0; i < 8; i++) c.fillRect(0, i * 64, w, 1.5);
  });
  const lawn = tiled(256, 256, 7, (c, w, h) => { c.fillStyle = "#75884f"; c.fillRect(0, 0, w, h); speckle(c, w, h, ["rgba(50,80,30,0.14)", "rgba(180,185,110,0.10)"], 1500, 8); });
  /*
   * Openings: a sheet of 16. The first 12 are windows (one big light over a low strip of three), the last 4 are sliding doors
   * under a transom. Glass is green-tinted; most lights have a pale shade drawn part or all of the way.
   */
  const openings = canvas(1024, 1024, (c) => {
    for (let k = 0; k < 16; k++) {
      const x = (k % 4) * 256, y = Math.floor(k / 4) * 256, tone = rnd() * 20 - 10, door = k > 11;
      const rgb = (a, b, d) => "rgb(" + [a, b, d].map((n) => Math.round(n + tone)).join(",") + ")";
      const light = (x0, y0, w, h, shade) => {
        const g = c.createLinearGradient(0, y0, 0, y0 + h); g.addColorStop(0, rgb(122, 151, 144)); g.addColorStop(1, rgb(80, 104, 101));
        c.fillStyle = g; c.fillRect(x0, y0, w, h);
        if (shade > 0) { c.fillStyle = rgb(172, 198, 185); c.fillRect(x0, y0, w, h * shade); c.fillStyle = "rgba(40,60,55,0.35)"; c.fillRect(x0, y0 + h * shade - 2, w, 2); }
      };
      c.fillStyle = "#24292a"; c.fillRect(x, y, 256, 256);
      const shade = [1, 0.55, 1, 0, 0.8, 0.3, 1, 0.65, 0, 1, 0.45, 0.9, 0, 0.5, 0, 0][k];
      if (door) { light(x + 8, y + 8, 240, 56, 1); light(x + 8, y + 74, 114, 174, shade * 0.6); light(x + 132, y + 74, 116, 174, shade); }
      else { light(x + 8, y + 8, 240, 172, shade); for (const [a, w] of [[8, 44], [62, 132], [204, 44]]) light(x + a, y + 192, w, 54, 0); }
    }
  });
  const louver = canvas(64, 64, (c) => { c.fillStyle = "#6f7674"; c.fillRect(0, 0, 64, 64); c.fillStyle = "#d9dad4"; for (let i = 0; i < 8; i++) c.fillRect(3, i * 8 + 1, 58, 5); });

  // ---------- materials ----------
  const mat = (color, o = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.88, metalness: 0, ...o });
  const M = {
    frame: mat(0xffffff, { map: concrete("#d3cbba") }), cap: mat(0xffffff, { map: concrete("#ddd6c7") }), joint: mat(0x968f82),
    glass: mat(0xffffff, { map: openings, roughness: 0.5, metalness: 0.05 }), panel: mat(0x46565a, { roughness: 0.6 }), dark: mat(0x282c2d, { roughness: 0.7 }),
    louver: mat(0xffffff, { map: louver }), brick: mat(0xffffff, { map: brick }), deck: mat(0xffffff, { map: boards }), roof: mat(0xffffff, { map: membrane }),
    unit: mat(0xb9bdbb, { roughness: 0.6, metalness: 0.15 }), cooler: mat(0x5a6164, { roughness: 0.65, metalness: 0.1 }), hatch: mat(0x8d4b3a), wood: mat(0x8f6d50), white: mat(0xe3e1d9), turf: mat(0x4f7f3c), rug: mat(0x6f7f88), cushion: mat(0xb5583a),
    grass: mat(0xffffff, { map: lawn }), walk: mat(0xb9b5ab), bark: mat(0x5d4c3d), leaf: mat(0x5b7a3c), leaf2: mat(0x7f9147), plum: mat(0x4c2c2e),
  };

  // ---------- geometry, gathered into one mesh per material ----------
  const buckets = {};
  const world = (u, v) => [u * COS + v * SIN, -u * SIN + v * COS];
  // A flat polygon of [u, y, v] points facing n; texture coordinates in meters unless given
  const poly = (m, pts, n, uvs) => {
    const b = (buckets[m] ??= { pos: [], nor: [], uv: [], idx: [] }), base = b.pos.length / 3;
    const e = (i) => pts[i].map((q, k) => q - pts[0][k]), a = e(1), c = e(2);
    const cross = [a[1] * c[2] - a[2] * c[1], a[2] * c[0] - a[0] * c[2], a[0] * c[1] - a[1] * c[0]];
    const flip = cross[0] * n[0] + cross[1] * n[1] + cross[2] * n[2] < 0, [nx, nz] = world(n[0], n[2]);
    pts.forEach((p, i) => {
      const [x, z] = world(p[0], p[2]); b.pos.push(x + MID[0], p[1], z + MID[1]); b.nor.push(nx, n[1], nz);
      b.uv.push(...(uvs ? uvs[i] : Math.abs(n[1]) > 0.7 ? [p[0], -p[2]] : [p[0] * -n[2] + p[2] * n[0], p[1]]));
    });
    for (let i = 1; i < pts.length - 1; i++) b.idx.push(base, base + (flip ? i + 1 : i), base + (flip ? i : i + 1));
  };
  // A wall's own axes: a along it from p, d outward along n
  const wall = (p, t, n) => ({ t, n, at: (a, y, d) => [p[0] + t[0] * a + n[0] * d, y, p[1] + t[1] * a + n[1] * d] });
  // Part of a box on a wall. sides picks the faces: f front, b back, l and r the ends, t top, u underside
  const on = (f, m, a0, a1, y0, y1, d0, d1, sides = "flrtu") => {
    const P = f.at, n = [f.n[0], 0, f.n[1]], t = [f.t[0], 0, f.t[1]], neg = (w) => w.map((k) => -k);
    if (sides.includes("f")) poly(m, [P(a0, y0, d1), P(a1, y0, d1), P(a1, y1, d1), P(a0, y1, d1)], n);
    if (sides.includes("b")) poly(m, [P(a0, y0, d0), P(a1, y0, d0), P(a1, y1, d0), P(a0, y1, d0)], neg(n));
    if (sides.includes("l")) poly(m, [P(a0, y0, d0), P(a0, y0, d1), P(a0, y1, d1), P(a0, y1, d0)], neg(t));
    if (sides.includes("r")) poly(m, [P(a1, y0, d0), P(a1, y0, d1), P(a1, y1, d1), P(a1, y1, d0)], t);
    if (sides.includes("t")) poly(m, [P(a0, y1, d0), P(a1, y1, d0), P(a1, y1, d1), P(a0, y1, d1)], [0, 1, 0]);
    if (sides.includes("u")) poly(m, [P(a0, y0, d0), P(a1, y0, d0), P(a1, y0, d1), P(a0, y0, d1)], [0, -1, 0]);
  };
  const axis = wall([0, 0], [1, 0], [0, 1]);
  const box = (m, u0, u1, y0, y1, v0, v1, sides = "fblrt") => on(axis, m, u0, u1, y0, y1, v0, v1, sides);
  const flat = (m, u0, u1, v0, v1, y) => poly(m, [[u0, y, v0], [u1, y, v0], [u1, y, v1], [u0, y, v1]], [0, 1, 0]);
  const drum = (m, u, v, r, y0, y1, n = 10, r1 = r) => {
    const p = (k, y, q) => [u + q * Math.cos((k / n) * 2 * Math.PI), y, v + q * Math.sin((k / n) * 2 * Math.PI)];
    for (let k = 0; k < n; k++) { const w = ((k + 0.5) / n) * 2 * Math.PI; poly(m, [p(k, y0, r), p(k + 1, y0, r), p(k + 1, y1, r1), p(k, y1, r1)], [Math.cos(w), 0, Math.sin(w)]); }
    poly(m, Array.from({ length: n }, (_, k) => p(k, y1, r1)), [0, 1, 0]);
  };
  const pane = (f, k, a0, a1, y0, y1, d) => {
    const s = (k % 4) / 4 + 0.003, r = 1 - Math.floor(k / 4) / 4 - 0.003, w = 0.244;
    poly("glass", [f.at(a0, y0, d), f.at(a1, y0, d), f.at(a1, y1, d), f.at(a0, y1, d)], [f.n[0], 0, f.n[1]], [[s, r - w], [s + w, r - w], [s + w, r], [s, r]]);
  };
  // Black railing with real balusters every 30 cm or so
  const rail = (f, a0, a1, y, d, high = 1.05) => {
    on(f, "dark", a0, a1, y + high - 0.06, y + high, d - 0.03, d + 0.03, "fbtu"); on(f, "dark", a0, a1, y + 0.1, y + 0.14, d - 0.015, d + 0.015, "fbt");
    const n = Math.max(2, Math.round((a1 - a0) / 0.32));
    for (let i = 0; i <= n; i++) { const a = a0 + 0.03 + ((a1 - a0 - 0.06) * i) / n, w = i % 5 ? 0.012 : 0.03; on(f, "dark", a - w, a + w, y + (i % 5 ? 0.14 : 0), y + high - 0.06, d - w, d + w, "fblr"); }
  };

  // ---------- the grid ----------
  const HALF = 0.31, SET = 0.3;                    // half a pier's width; how far the glass sits behind the wall line
  /*
   * One bay of wall, from level y0 to y1, split at ys. kinds has one entry per floor: a number is an opening from the sheet, "p" a dark panel,
   * "l" a dark panel with a louver. ends = [left, right] says from which height up that end is an outside corner,
   * where piers and cap run on to meet the next wall. wide = [left, right, height]: below that height the pier on that side is a dark strip.
   */
  const bay = (f, L, ys, kinds, ends, { wide = null, drop = 0, capped = true } = {}) => {
    const y0 = ys[0], y1 = ys[ys.length - 1], under = capped ? y1 - 0.32 : y1;
    for (const s of [0, 1]) {
      const a = (q) => (s ? L - q : q), span = (m, q0, q1, lo, hi, d0, d1, faces) => on(f, m, Math.min(a(q0), a(q1)), Math.max(a(q0), a(q1)), lo, hi, d0, d1, faces);
      const inner = s ? "l" : "r", outer = s ? "r" : "l";
      let lo = y0;
      if (wide?.[s] && wide[2] > y0) { span("dark", 0, HALF, lo, wide[2], -SET, -0.16, "f" + inner); lo = wide[2]; }
      // two ribs with a joint between them, except at a corner, where the rib wraps round
      const c = Math.min(Math.max(ends[s], lo), under);
      if (c > lo) { span("frame", 0.05, HALF, lo, c, -SET, 0.13, "f" + inner + outer); span("joint", 0, 0.05, lo, c, -SET, 0.02, "f"); }
      if (under > c) span("frame", -0.13, HALF, c, under, -SET, 0.13, "f" + inner);
    }
    const left = HALF, right = L - HALF;
    kinds.forEach((k, r) => {
      const b = ys[r] + 0.14, t = r === kinds.length - 1 ? under : ys[r + 1] - 0.14;
      // the floor band under this opening; the lowest one covers a terrace's upstand
      on(f, "frame", left, right, ys[r] - (r ? 0.14 : 0), b, -SET, 0, r ? "ftu" : "ft");
      if (typeof k === "number") {
        pane(f, k, left, right, b, t, -SET + 0.02);
        if (k < 12) { const h = b + (t - b) * 0.27; on(f, "dark", left, right, h - 0.04, h + 0.04, -SET + 0.02, -SET + 0.1, "ftu"); }
        on(f, "dark", left, left + 0.06, b, t, -SET + 0.02, -SET + 0.09, "fr"); on(f, "dark", right - 0.06, right, b, t, -SET + 0.02, -SET + 0.09, "fl");
      } else {
        poly("panel", [f.at(left, b, -SET + 0.02), f.at(right, b, -SET + 0.02), f.at(right, t, -SET + 0.02), f.at(left, t, -SET + 0.02)], [f.n[0], 0, f.n[1]]);
        if (k === "l") { const w = (right - left) * 0.28, mid = L / 2, q = [[mid - w, b + 0.75], [mid + w, b + 0.75], [mid + w, t - 0.25], [mid - w, t - 0.25]]; poly("louver", q.map(([a, y]) => f.at(a, y, -SET + 0.08)), [f.n[0], 0, f.n[1]], [[0, 0], [1, 0], [1, 1], [0, 1]]); }
      }
    });
    if (capped) {
      const e0 = ends[0] < y1 - 0.01 ? -0.18 : 0, e1 = ends[1] < y1 - 0.01 ? L + 0.18 : L;
      on(f, "cap", e0, e1, under, y1 + 0.25 - drop, -0.38, 0.18, "ftub");
    }
  };

  // The four ways a wall can face: step to the neighbor, the wall line's start for bay (i, j), and the bay's length
  const FACES = [
    { di: -1, dj: 0, t: [0, 1], n: [-1, 0], L: BV, p: (i, j) => [U0 + i * BU, V0 + j * BV] },                 // west
    { di: 1, dj: 0, t: [0, 1], n: [1, 0], L: BV, p: (i, j) => [U0 + (i + 1) * BU, V0 + j * BV] },             // east
    { di: 0, dj: -1, t: [1, 0], n: [0, -1], L: BU, p: (i, j) => [U0 + i * BU, V0 + j * BV] },                 // north
    { di: 0, dj: 1, t: [1, 0], n: [0, 1], L: BU, p: (i, j) => [U0 + i * BU, V0 + (j + 1) * BV] },             // south
  ];
  const balcony = (f, L, y) => {
    const a0 = -0.28, a1 = L + 0.02, D = 1.45;
    on(f, "dark", a0, a1, y - 0.17, y, 0.14, D, "flrtub");
    rail(f, a0, a1, y, D - 0.05);
    for (const a of [a0 + 0.05, a1 - 0.05]) rail(wall(f.at(a, 0, 0).filter((_, k) => k !== 1), f.n, f.t), 0.16, D - 0.09, y, 0);
    // the two hanger rods
    for (const a of [a0 + 0.12, a1 - 0.12]) poly("dark", [f.at(a, y + 1, D - 0.02), f.at(a, y + 1.07, D - 0.02), f.at(a, y + 2.62, 0.13), f.at(a, y + 2.55, 0.13)], [f.t[0], 0, f.t[1]]), poly("dark", [f.at(a - 0.05, y + 1, D - 0.02), f.at(a - 0.05, y + 1.07, D - 0.02), f.at(a - 0.05, y + 2.62, 0.13), f.at(a - 0.05, y + 2.55, 0.13)], [-f.t[0], 0, -f.t[1]]);
  };
  for (let i = 0; i < NU; i++) for (let j = 0; j < NV; j++) {
    const own = floors(i, j);
    for (const F of FACES) {
      const nb = floors(i + F.di, j + F.dj), low = Math.max(nb, 0);
      if (own <= low) continue;
      const f = wall(F.p(i, j), F.t, F.n), side = F.di !== 0, outside = nb < 0;
      const bal = side ? BALCONIES.filter(([k, c]) => c === j && k <= own && nb <= 0).map(([k]) => k) : [];
      const kinds = [], ys = [level(low)];
      for (let k = low + 1; k <= own; k++) {
        ys.push(level(k));
        const half = j < NV / 2, outerBay = (j % 2 === 0) === half,
          onTerrace = !outside && k === low + 1, dark = side ? F.di === 1 && i === 2 && onTerrace && own < TOP && outerBay : (i === 2 || i === 3) && k > 7;
        const door = bal.includes(k) || (onTerrace && (side ? !outerBay : i % 3 === 1));
        const roll = rnd();
        kinds.push(dark ? "p" : door ? 12 + Math.floor(roll * 4) : Math.floor(roll * 12));
      }
      // an end is an outside corner above the next bay's own height
      const ends = [-1, 1].map((q) => { const o = floors(i + F.t[0] * q, j + F.t[1] * q); return o < own ? level(Math.max(o, 0)) - (o < 1 ? 1 : 0) : 1e9; });
      bay(f, F.L, ys, kinds, ends, { drop: side ? 0 : 0.05, wide: outside && !side ? [i % 2 === 1, i % 2 === 0, level(2) - 0.14] : null });
      for (const k of bal) balcony(f, F.L, level(k - 1) + 0.1);
      // the railing round each terrace stands on the cap
      if (own < TOP) rail(f, ends[0] < 1e8 ? 0.1 : 0, ends[1] < 1e8 ? F.L - 0.1 : F.L, ys[ys.length - 1] + 0.2, -0.1);
    }
    // decks on the steps, white membrane on the main roof
    const u = U0 + i * BU, v = V0 + j * BV;
    if (own < TOP || !((i === 2 || i === 3) && j > 9 && j < 14)) flat(own === TOP ? "roof" : "deck", u, u + BU, v, v + BV, level(own) + 0.06);
  }

  // ---------- the penthouse: two bays by four, two rows of dark panels, louvers at the ends ----------
  {
    const u0 = U0 + 2 * BU, u1 = u0 + 2 * BU, v0 = V0 + 10 * BV, v1 = v0 + 4 * BV, ys = [ROOF, ROOF + 2.45, PENT - 0.25], far = -1;
    for (let q = 0; q < 4; q++) {
      const ends = [q === 0 ? far : 1e9, q === 3 ? far : 1e9];
      bay(wall([u0, v0 + q * BV], [0, 1], [-1, 0]), BV, ys, ["p", "p"], ends); bay(wall([u1, v0 + q * BV], [0, 1], [1, 0]), BV, ys, ["p", "p"], ends);
    }
    for (let q = 0; q < 2; q++) {
      const ends = [q === 0 ? far : 1e9, q === 1 ? far : 1e9];
      bay(wall([u0 + q * BU, v0], [1, 0], [0, -1]), BU, ys, ["p", "l"], ends, { drop: 0.05 }); bay(wall([u0 + q * BU, v1], [1, 0], [0, 1]), BU, ys, ["p", "l"], ends, { drop: 0.05 });
    }
    // white roof with an open cooling well at its north end
    const y = PENT - 0.2, w = v0 + 3.35;
    flat("roof", u0, u1, w, v1, y); box("white", u0 + 0.35, u1 - 0.35, y, y + 0.12, w, w + 0.2); flat("dark", u0, u1, v0, w, y - 1.3); poly("panel", [[u0, y - 1.3, w], [u1, y - 1.3, w], [u1, y, w], [u0, y, w]], [0, 0, -1]);
    box("unit", u0 + 2.0, u0 + 4.6, y - 1.3, y - 0.1, v0 + 0.5, v0 + 2.8); drum("dark", u0 + 3.3, v0 + 1.65, 1.0, y - 0.1, y + 0.1, 18); drum("unit", u0 + 3.3, v0 + 1.65, 0.3, y + 0.1, y + 0.2, 10);
    for (let q = 0; q < 4; q++) box("unit", u0 + 2.35 + 0 * q, u0 + 4.25, y + 0.1 + 0.001 * q, y + 0.15 + 0.001 * q, v0 + 0.95 + q * 0.45, v0 + 1.0 + q * 0.45);
    for (const [x, z, r, h] of [[-3.9, -1.5, 0.18, 0.5], [-3.9, 0.1, 0.18, 0.5], [-2.2, 0.9, 0.35, 0.45], [-1.2, 4.7, 0.26, 0.8], [-0.4, 4.7, 0.26, 0.8], [-3.5, 4.4, 0.12, 0.5], [0.1, 3.0, 0.12, 0.5]]) { const [u, v] = uv(x, z); drum("unit", Math.min(u, u1 - 0.7), v, r, y, y + h, 10); }
  }

  // ---------- the main roof, from the aerial ----------
  const at = (x0, z0, x1, z1) => { const [a, b] = uv(x0, z0), [c, d] = uv(x1, z1); return [a, c, b, d]; };
  const put = (m, x0, z0, x1, z1, y0, y1) => { const r = at(x0, z0, x1, z1); box(m, r[0], r[1], y0, y1, r[2], r[3]); };
  const R = ROOF + 0.06;
  for (const [x, z, r] of [[-3, -16.4, 0.5], [-3, -14.7, 0.42], [-3.3, -10.8, 0.5], [-2.7, 7.7, 0.42], [-1.4, 7.8, 0.42], [-2.7, 10.7, 0.45], [-2.2, 14.3, 0.45], [-2, 16.4, 0.55]]) { const [u, v] = uv(x, z); box("white", u - r, u + r, R, R + 0.35, v - r, v + r); drum("unit", u, v, r * 0.72, R + 0.35, R + 0.95, 10); drum("unit", u, v, r * 0.95, R + 0.95, R + 1.08, 10); }
  put("hatch", -5.3, -14, -4, -12.6, R, R + 0.4);
  for (const [x, z] of [[-6.6, -9.1], [-2.6, -9.2], [-6, 9.3], [1.7, -3.2], [1.9, 2.9], [4.4, -1.4], [-10.6, 9.6]]) { const [u, v] = uv(x, z); drum("dark", u, v, 0.1, R, R + 0.45, 7); }
  put("wood", -9.6, -6.6, -7.2, -1.8, R, R + 0.3); put("unit", -9.2, -6.1, -7.7, -4.2, R + 0.3, R + 1.2); put("wood", -9, -3.6, -7.8, -2.4, R + 0.3, R + 0.9);
  { const [u, v] = uv(-8.6, -0.4); drum("white", u, v, 1.05, R, R + 0.9, 16); drum("unit", u, v, 0.6, R + 0.9, R + 1.1, 12); }
  put("wood", -9.2, 1.1, -7, 3.2, R, R + 0.3); put("white", -8.6, 1.5, -7.4, 2.8, R + 0.3, R + 1.4);
  put("cooler", -9.6, 3.7, -6.7, 6.1, R, R + 0.25); put("white", -9.4, 3.9, -7.0, 5.9, R + 0.25, R + 2.1); { const [u, v] = uv(-8.2, 4.9); drum("cooler", u, v, 0.75, R + 2.1, R + 2.22, 14); }
  { const [u, v] = uv(0.9, 0); box("cap", u - 0.12, u + 0.12, R, R + 0.12, v - 5.5, v + 5.5); }

  // ---------- the base: brick between concrete piers, and the low deck's east edge ----------
  const V1 = V0 + NV * BV, U1 = U0 + NU * BU;
  const base = (f, L, n, { vents = false, skip = [] } = {}) => {
    const w = L / n;
    for (let q = 0; q < n; q++) {
      if (!skip.includes(q)) on(f, "brick", q * w, (q + 1) * w, 0, BASE - 0.3, -0.2, -0.02, "f");
      if (vents && !skip.includes(q)) { on(f, "joint", (q + 0.5) * w - 0.75, (q + 0.5) * w + 0.75, 2.65, 3.35, -0.02, 0.05, "flrtu"); on(f, "dark", (q + 0.5) * w - 0.66, (q + 0.5) * w + 0.66, 2.73, 3.27, 0.05, 0.1, "flrtu"); }
    }
    for (let q = 0; q <= n; q += 1) if (n < 20 || q % 2 === 0) { const a = Math.min(Math.max(q * w, HALF - 0.13), L - HALF + 0.13), e = q === 0 || q === n; on(f, "frame", a - HALF, a + HALF, 0, BASE - 0.3, -0.2, 0.13, e ? "f" + (q ? "l" : "r") : "flr"); }
    on(f, "cap", -0.18, L + 0.18, BASE - 0.3, BASE + 0.2, -0.38, 0.18, "ftu");
  };
  const west = wall([U0, V0], [0, 1], [-1, 0]), east = wall([U1, V0], [0, 1], [1, 0]), north = wall([U0, V0], [1, 0], [0, -1]), south = wall([U0, V1], [1, 0], [0, 1]);
  base(west, NV * BV, 24, { vents: true }); base(east, NV * BV, 24, { skip: [16, 17] }); base(south, NU * BU, 4); base(north, NU * BU, 4, { skip: [2] });
  // garage door (assumed place): a dark frame and pale slats
  { const a0 = 16 * BV + HALF, a1 = 18 * BV - HALF; poly("cooler", [east.at(a0, 0, -0.4), east.at(a1, 0, -0.4), east.at(a1, 3.2, -0.4), east.at(a0, 3.2, -0.4)], [1, 0, 0]); on(east, "brick", a0, a1, 3.2, BASE - 0.3, -0.4, -0.02, "fu"); for (let k = 1; k < 6; k++) on(east, "dark", a0, a1, k * 0.53, k * 0.53 + 0.05, -0.4, -0.33, "ftu"); for (const a of [a0 - 0.001, a1 - 0.12]) on(east, "dark", a, a + 0.12, 0, 3.2, -0.4, -0.05, "flr"); }
  // entrance on 15th St (assumed form): a glass front between the piers under a flat canopy
  { const a0 = 4 * BU + HALF, a1 = 6 * BU - HALF, w = (a1 - a0) / 4; for (let q = 0; q < 4; q++) pane(north, 12 + q, a0 + q * w, a0 + (q + 1) * w, 0.05, 3.3, -0.35); on(north, "cap", a0, a1, 3.3, BASE - 0.3, -0.35, -0.05, "fu"); for (let q = 0; q <= 4; q++) on(north, "dark", a0 + q * w - 0.05, a0 + q * w + 0.05, 0, 3.3, -0.35, -0.25, "flr"); on(north, "cap", a0 - 0.2, a1 + 0.2, 3.35, 3.65, 0.13, 2.4, "flrtu"); for (const a of [a0 + 0.15, a1 - 0.15]) on(north, "dark", a - 0.07, a + 0.07, 0, 3.35, 2.05, 2.19, "fblr"); }

  // ---------- the low deck: railings, party fences, the tall brick wall, coolers ----------
  const D0 = level(0) + 0.06;
  rail(east, 0.1, NV * BV - 0.1, D0 + 0.02, -0.12); rail(north, 6 * BU + 0.1, NU * BU - 0.1, D0 + 0.02, -0.12); rail(south, 6 * BU + 0.1, NU * BU - 0.1, D0 + 0.02, -0.12);
  for (const v of [-30.6, -24.6, -18.6, 12.1, 17.7, 23.9, 29.9]) box("wood", 6 * BU + U0 + 0.15, U1 - 0.45, D0, D0 + 1.55, v - 0.04, v + 0.04);
  { const u = U0 + 6 * BU + 0.14; box("brick", u, U1 - 0.02, BASE, D0 + 3.1, -13.05, -12.75); box("cap", u, U1 + 0.05, D0 + 3.1, D0 + 3.25, -13.12, -12.68, "fblrtu"); }
  for (const v of [-35.8, -34.2, -32.8, -17.8, -15.6, -14.2, -10.6, -8.2, -5.2, 1.2, 3.6, 5.4, 7.4, 9.7, 13.2, 15.7, 19.3, 21.3, 31.2, 33.6]) { const u = U0 + 6 * BU + 0.95; box("cooler", u - 0.45, u + 0.45, D0, D0 + 0.9, v - 0.45, v + 0.45); drum("dark", u, v, 0.33, D0 + 0.9, D0 + 0.96, 10); }

  // ---------- terrace furniture and plants (the aerial shows plenty; the pieces and places are assumed) ----------
  const bush = (u, v, y, r) => { const m = rnd() < 0.6 ? "leaf" : "leaf2"; drum(m, u, v, r * 0.8, y, y + r * 0.7, 6, r); drum(m, u, v, r, y + r * 0.7, y + r * 1.5, 6, r * 0.45); };
  const planter = (u0, u1, v, y) => { box("wood", u0, u1, y, y + 0.45, v - 0.22, v + 0.22); const n = Math.max(1, Math.round((u1 - u0) / 0.6)); for (let k = 0; k < n; k++) bush(u0 + ((k + 0.5) / n) * (u1 - u0), v, y + 0.45, 0.24 + rnd() * 0.1); };
  const table = (u, v, y, shade) => { drum("wood", u, v, 0.55, y + 0.66, y + 0.73, 10); box("dark", u - 0.05, u + 0.05, y, y + 0.66, v - 0.05, v + 0.05, "fblr"); for (const [a, b] of [[-0.95, 0], [0.95, 0], [0, 0.95], [0, -0.95]]) box(shade ? "white" : "dark", u + a - 0.23, u + a + 0.23, y, y + 0.44, v + b - 0.23, v + b + 0.23); if (shade) { box("dark", u - 0.03, u + 0.03, y + 0.73, y + 2.44, v - 0.03, v + 0.03, "fblr"); drum(shade, u, v, 1.3, y + 2.05, y + 2.45, 8, 0.1); } };
  const lounger = (u, v, y, m) => { box("dark", u - 0.33, u + 0.33, y, y + 0.28, v - 0.95, v + 0.95); box(m, u - 0.28, u + 0.28, y + 0.28, y + 0.38, v - 0.9, v + 0.3); box(m, u - 0.28, u + 0.28, y + 0.38, y + 0.62, v + 0.36, v + 0.9); };
  const sofa = (u, v, y) => { box("wood", u - 1, u + 1, y, y + 0.32, v - 0.4, v + 0.4); box("cushion", u - 0.95, u + 0.95, y + 0.32, y + 0.45, v - 0.36, v + 0.3); };
  // each terrace: [u range, v range, level]
  const terraces = [];
  for (const s of [-1, 1]) for (let r = 0; r < 4; r++) {
    const v0 = 36.6 - (r + 1) * 6.1, v1 = v0 + 6.1, V = s < 0 ? [-v1, -v0] : [v0, v1];
    terraces.push([-12.5, r === 3 ? -6.25 : -3.125, ...V, 5 + r]); terraces.push([r === 3 ? 0 : -3.125, 6.25, ...V, 4 + r]);
  }
  for (const s of [-1, 1]) terraces.push([0, 6.25, ...(s < 0 ? [-12.2, -6.1] : [6.1, 12.2]), 8]);
  for (const V of [[-36.6, -30.6], [-30.6, -24.6], [-24.6, -18.6], [-12.7, -0.8], [12.1, 17.7], [17.7, 23.9], [29.9, 36.6]]) terraces.push([8, 12.5, ...V, 0]);
  terraces.forEach(([u0, u1, v0, v1, k], n) => {
    const y = level(k) + 0.06, mu = (u0 + u1) / 2, mv = (v0 + v1) / 2, end = v0 < 0 ? v0 + 0.85 : v1 - 0.85, wide = u1 - u0 > 7, style = n % 5;
    if (style !== 1) planter(u0 + 0.6, u0 + 0.6 + (wide ? 3.6 : 1.8), end, y); else for (let q = 0; q < 4; q++) bush(u1 - 0.9 - q * 0.9, end, y, 0.3 + rnd() * 0.12);
    if (style === 0) { flat("turf", mu - 1.3, mu + 1.3, mv - 1.1, mv + 1.1, y + 0.05); table(mu, mv, y + 0.06, "white"); if (wide) sofa(u1 - 1.9, mv + 0.4, y); }
    if (style === 1) { lounger(u0 + 1.4, mv, y, "white"); lounger(u0 + 2.4, mv, y, "white"); if (wide) table(u1 - 2.4, mv, y, null); }
    if (style === 2) { flat("rug", mu - 1.5, mu + 1.5, mv - 0.9, mv + 0.9, y + 0.05); sofa(mu, mv - 0.7, y + 0.06); if (wide) table(u1 - 1.9, mv, y, "turf"); }
    if (style === 3) { table(mu + (wide ? 1.4 : 0), mv, y, "rug"); if (wide) { lounger(u0 + 1.5, mv, y, "rug"); lounger(u0 + 2.5, mv, y, "rug"); } }
    if (style === 4) { table(mu - (wide ? 1.7 : 0), mv, y, null); if (wide) { sofa(u1 - 2, mv + 0.5, y); box("cooler", u0 + 0.7, u0 + 1.4, y, y + 0.95, mv - 0.3, mv + 0.3); } }
  });
  for (let q = 0; q < 8; q++) bush(8.3 + q * 0.5, -0.8, D0, 0.34);       // the hedge between two deck homes

  // ---------- planting round the foot ----------
  flat("grass", -16.6, U0 - 0.16, V0 - 1, V1 + 1.5, 0.07); flat("grass", U0 - 0.16, 0.6, V0 - 8.6, V0 - 0.16, 0.07); flat("grass", 5.9, U1 - 0.4, V0 - 8.6, V0 - 0.16, 0.07); flat("walk", 0.6, 5.9, V0 - 8.6, V0 - 0.16, 0.12); flat("grass", U0 + 1, U1 - 1.6, V1 + 0.16, V1 + 6.4, 0.07);
  const crown = new THREE.IcosahedronGeometry(1, 1), cp = crown.attributes.position;
  const blob = (m, u, y, v, r, h) => {
    const wob = Array.from({ length: 12 }, () => 0.88 + rnd() * 0.24), P = (q) => { const x = cp.getX(q), Y = cp.getY(q), z = cp.getZ(q), w = wob[Math.abs(Math.round(x * 7 + Y * 11 + z * 5)) % 12]; return [u + x * r * w, y + Y * h * w, v + z * r * w]; };
    for (let q = 0; q < cp.count; q += 3) { const a = P(q), b = P(q + 1), c = P(q + 2), g = [(a[0] + b[0] + c[0]) / 3 - u, ((a[1] + b[1] + c[1]) / 3 - y) * (r / h), (a[2] + b[2] + c[2]) / 3 - v], l = Math.hypot(...g); poly(m, [a, b, c], g.map((k) => k / l)); }
  };
  const tree = (x, z, h, r, m) => { const [u, v] = uv(x, z); drum("bark", u, v, 0.17, 0, h * 0.5, 7, 0.11); blob(m, u, h * 0.62, v, r, h * 0.33); blob(m, u + r * 0.45, h * 0.52, v + r * 0.4, r * 0.68, h * 0.24); blob(m, u - r * 0.4, h * 0.55, v - r * 0.45, r * 0.66, h * 0.24); };
  for (const [x, z, h, r, m] of [[-15, -20.5, 6.5, 2.1, "leaf"], [-15.2, -9, 5.5, 1.7, "leaf2"], [-14.9, 4.5, 6, 1.9, "leaf"], [-14.6, 13.5, 6.5, 2.2, "leaf"], [-14.4, 21, 4.6, 1.5, "leaf2"], [-14, 31.5, 6.8, 2.3, "leaf"], [-5.2, 41, 6, 2.4, "plum"], [1.6, 41, 7, 2.6, "leaf"], [7.6, 40.4, 8, 2.7, "leaf"], [6.6, -40.6, 4.8, 1.6, "leaf2"]]) tree(x, z, h, r, m);
  for (let q = 0; q < 52; q++) { const v = V0 + 0.8 + q * 1.4; bush(-13.6 - rnd() * 0.9, v, 0.05, 0.42 + rnd() * 0.25); }
  for (let q = 0; q < 14; q++) bush(-11 + q * 0.85, V0 - 0.9, 0.05, 0.36 + rnd() * 0.12);

  // ---------- meshes ----------
  const group = new THREE.Group(); group.name = "burnham-station";
  for (const [m, b] of Object.entries(buckets)) {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(b.pos, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(b.nor, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(b.uv, 2)); g.setIndex(b.idx);
    const mesh = new THREE.Mesh(g, M[m]); mesh.name = "burnham-station-" + m; mesh.castShadow = mesh.receiveShadow = true; group.add(mesh);
  }
  const [ox, oz] = project(origin)(BURNHAM_STATION_CENTRE); group.position.set(ox, 0, oz);
  return group;
}
