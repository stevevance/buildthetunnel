/*
 * 712-720 N. Franklin St (also 301-303 W. Superior St), River North, Chicago: the 1925 brick loft building at the south-west corner of
 * Franklin and Superior Sts, beside the Brown and Purple Lines, for Chicago Cityscape's Development Map. One building; the L is not drawn.
 * It replaces OpenStreetMap way 210680227 only. 311 W. Superior St (way 210680474), across the 4 m gap to the west, is not part of it.
 *
 * Local metres: x east, y up, z south; y = 0 is the sidewalk. The building is drawn in its own frame: u east from its north-west
 * corner, v south, h up, turned 1.4 degrees with the outline.
 *
 *   MEASURED
 *   - Outline 28.85 by 30.5 m: OpenStreetMap, checked against the 2025 County aerial.
 *   - 2022 LiDAR: roof 23.6 m at the north edge falling to 22.4 m at the south; front parapet about 24.5 m; tower deck 31.9 m; water
 *     tank peak 38.2 m; roof units; entrance canopy 3.5 to 4.4 m.
 *   - 2025 aerial: places of the tower, tank, skylight, roof units, chimney, canopy and fire escape.
 *   SCALED FROM A PHOTO (Eric Fischer, 2017, about 0.3 m either way): Franklin St's ground floor: stone bands, raised windows with
 *     basement windows below them, the south end's door and corbels, the first two bays' widths.
 *   SCALED FROM A PHOTO (David Wilson, 2004): upper windows' share of a floor (about two thirds), recessed bays, sills, brick headers.
 *   ASSUMED: Superior St's front (no open photo shows it: same bays, spaced by the piers' planters in the aerial), the top of both
 *     fronts, the west and south walls and their windows, the fire escape's shape, the tank's staves, all colors no photo shows.
 *
 * Sources and notes: model-library/712-n-franklin/712-n-franklin.md
 *   import { buildNorthFranklin712, northFranklin712BuildingFootprints } from "./712-n-franklin.js";
 */
export const N_FRANKLIN_712_CENTRE = [-87.635978, 41.895337];
export const N_FRANKLIN_712_BBOX = [-87.636156, 41.895174, -87.635793, 41.895501];   // [west, south, east, north]
const KX = (lat) => 111320 * Math.cos(lat * Math.PI / 180), KY = 111070;

// OpenStreetMap way 210680227, metres from the centre
const OUTLINE = [[-14.5, -14.7], [14.3, -15.4], [15.1, 15.1], [-13.8, 15.8]];

// The building this model replaces, as closed rings of local metres [x, z, ...] round `origin`
export function northFranklin712BuildingFootprints(origin = N_FRANKLIN_712_CENTRE) {
  const cx = (N_FRANKLIN_712_CENTRE[0] - origin[0]) * KX(origin[1]), cz = (origin[1] - N_FRANKLIN_712_CENTRE[1]) * KY;
  return [[...OUTLINE, OUTLINE[0]].flatMap(([x, z]) => [x + cx, z + cz])];
}

// ---- sizes in metres
const W = 28.85, D = 30.5, TURN = 1.4 * Math.PI / 180;
const PAR = 24.5, PAR_S = 23.3;                                               // front parapet; rear parapet
const roofH = (v) => 23.6 - 1.2 * v / D;                                      // the roof drains to the south
const FLOOR = [5.65, 9.15, 12.65, 16.15, 19.65], SILL = 0.72, HEAD = 3.08;    // floors 2 to 6; windows' sill and head above each

const rng = (seed) => () => {                                                 // seeded random (mulberry32)
  seed = (seed + 0x6D2B79F5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

export function buildNorthFranklin712({ THREE, origin = N_FRANKLIN_712_CENTRE } = {}) {
  const group = new THREE.Group();
  group.name = "712-n-franklin";
  group.position.set((N_FRANKLIN_712_CENTRE[0] - origin[0]) * KX(origin[1]), 0, (origin[1] - N_FRANKLIN_712_CENTRE[1]) * KY);
  const body = new THREE.Group();
  body.name = "712-n-franklin-body"; body.position.set(OUTLINE[0][0], 0, OUTLINE[0][1]); body.rotation.y = TURN;
  group.add(body);

  // ---------------------------------------------------------------- looks
  const shade = (hex, k) => "#" + new THREE.Color(hex).multiplyScalar(k).getHexString();
  // A repeating canvas texture that covers w by h metres
  const canvasTex = (cw, ch, draw, w = 1, h = 1) => {
    if (typeof document === "undefined") return null;
    const cv = document.createElement("canvas"); cv.width = cw; cv.height = ch; draw(cv.getContext("2d"), cw, ch);
    const t = new THREE.CanvasTexture(cv); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(1 / w, 1 / h); t.anisotropy = 8;
    if (THREE.SRGBColorSpace) t.colorSpace = THREE.SRGBColorSpace;
    return t;
  };
  // Brick in running bond, 12 by 32 to a 2.6 by 2.4 m tile, with a little soot
  const brickTex = (hex, seed, vary) => canvasTex(1024, 1024, (g) => {
    const r = rng(seed), bw = 1024 / 12;
    g.fillStyle = shade(hex, 0.74); g.fillRect(0, 0, 1024, 1024);
    for (let j = 0; j < 32; j++) for (let i = 0; i < 12; i++) {
      const x = i * bw + (j % 2) * bw / 2; g.fillStyle = shade(hex, 1 + (r() - 0.5) * vary);
      g.fillRect(x + 2, j * 32 + 3, bw - 4, 27); if (x + bw > 1024) g.fillRect(x - 1024 + 2, j * 32 + 3, bw - 4, 27);
    }
    for (let i = 0; i < 9; i++) { g.fillStyle = "rgba(30,24,22,.05)"; g.fillRect(r() * 900, 0, 30 + r() * 90, 1024); }
  }, 2.6, 2.4);
  // Eight panes: sky above, dim room below, blinds part way down in some
  const glassTex = canvasTex(1024, 256, (g) => {
    const r = rng(712);
    for (let i = 0; i < 8; i++) {
      const x = i * 128, k = 0.85 + r() * 0.3, v = g.createLinearGradient(0, 0, 0, 256);
      v.addColorStop(0, shade(0x8496a5, k)); v.addColorStop(0.55, shade(0x5d6d7a, k)); v.addColorStop(1, shade(0x3c464e, k));
      g.fillStyle = v; g.fillRect(x, 0, 128, 256);
      g.fillStyle = "rgba(205,203,196,.6)"; g.fillRect(x, 0, 128, [0, 90, 0, 130, 50, 0, 160, 0][i]);
    }
  });
  const roofTex = canvasTex(512, 512, (g) => {                                // pale membrane: seams 1.8 m apart, faint stains
    const r = rng(5); g.fillStyle = "#c3c7c3"; g.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 26; i++) { g.fillStyle = "rgba(120,116,100,.035)"; g.beginPath(); g.ellipse(80 + r() * 350, 80 + r() * 350, 20 + r() * 55, 12 + r() * 45, r() * 3, 0, 7); g.fill(); }
    g.fillStyle = "rgba(95,100,98,.35)"; for (let j = 0; j < 4; j++) g.fillRect(0, j * 128, 512, 3);
  }, 7.2, 7.2);
  const staveTex = canvasTex(512, 256, (g) => {                               // the tank's staves
    const r = rng(9); for (let i = 0; i < 32; i++) { g.fillStyle = shade(0x7a6b5b, 0.82 + r() * 0.36); g.fillRect(i * 16, 0, 16, 256); g.fillStyle = "rgba(35,28,22,.6)"; g.fillRect(i * 16, 0, 1.5, 256); }
  });

  const M = {};                                                               // matte everywhere, for the Development Map
  const mat = (name, color, map, extra = {}) => (M[name] = new THREE.MeshStandardMaterial({ name, color: map ? 0xffffff : color, roughness: 0.88, metalness: 0, ...(map ? { map } : {}), ...extra }));
  mat("brick", 0x7a5048, brickTex(0x7a5048, 1, 0.3)); mat("brick-recess", 0x704941, brickTex(0x704941, 2, 0.3)); mat("header", 0x83594e);
  mat("common", 0x937a65, brickTex(0x937a65, 3, 0.4)); mat("stone", 0xc9c1b0); mat("base", 0xb4aea1);
  mat("glass", 0x5d6d7a, glassTex, { roughness: 0.55, metalness: 0.1 }); mat("frame", 0x46525c); mat("shopframe", 0x202224);
  mat("roof", 0xc3c7c3, roofTex); mat("coping", 0xaaa79f); mat("unit", 0xb9bcba); mat("dark", 0x3a3c3d); mat("steel", 0x34302d);
  mat("staves", 0x7a6b5b, staveTex); mat("tankroof", 0x8b8c89); mat("skyglass", 0x7f9197, null, { roughness: 0.55 });

  // ---------------------------------------------------------------- geometry: triangles in (u, h, v), one mesh per material
  const B = {}, G = (n) => (B[n] ||= { p: [], u: [] });
  // a-b-c-d facing n; uvs default to metres on the face
  function quad(T, a, b, c, d, n, uvs) {
    const s = (p, q) => p.map((x, i) => x - q[i]), e = s(b, a), f = s(c, a);
    if ((e[1] * f[2] - e[2] * f[1]) * n[0] + (e[2] * f[0] - e[0] * f[2]) * n[1] + (e[0] * f[1] - e[1] * f[0]) * n[2] < 0) { [b, d] = [d, b]; if (uvs) uvs = [uvs[0], uvs[3], uvs[2], uvs[1]]; }
    const uv = Math.abs(n[1]) > 0.7 ? (p) => [p[0], p[2]] : (p) => [-n[2] * p[0] + n[0] * p[2], p[1]], q = [a, b, c, d], t = uvs || q.map(uv);
    for (const i of [0, 1, 2, 0, 2, 3]) { T.p.push(...q[i]); T.u.push(...t[i]); }
  }
  function box(name, x0, x1, y0, y1, z0, z1, skip = "") {                     // skip: hidden faces, of "x X y Y z Z" (capital: the far side)
    const T = G(name), v = (i, j, k) => [i ? x1 : x0, j ? y1 : y0, k ? z1 : z0], on = (f) => !skip.includes(f);
    if (on("X")) quad(T, v(1, 0, 0), v(1, 1, 0), v(1, 1, 1), v(1, 0, 1), [1, 0, 0]);
    if (on("x")) quad(T, v(0, 0, 0), v(0, 0, 1), v(0, 1, 1), v(0, 1, 0), [-1, 0, 0]);
    if (on("Y")) quad(T, v(0, 1, 0), v(0, 1, 1), v(1, 1, 1), v(1, 1, 0), [0, 1, 0]);
    if (on("y")) quad(T, v(0, 0, 0), v(1, 0, 0), v(1, 0, 1), v(0, 0, 1), [0, -1, 0]);
    if (on("Z")) quad(T, v(0, 0, 1), v(1, 0, 1), v(1, 1, 1), v(0, 1, 1), [0, 0, 1]);
    if (on("z")) quad(T, v(0, 0, 0), v(0, 1, 0), v(1, 1, 0), v(1, 0, 0), [0, 0, -1]);
  }
  /*
   * A wall's own frame, from plan point a to b, left to right as seen from outside. s runs along it, h up, o out of the wall
   * (negative: recessed).
   */
  function frame(a, b) {
    const len = Math.hypot(b[0] - a[0], b[1] - a[1]), d = [(b[0] - a[0]) / len, (b[1] - a[1]) / len], n = [-d[1], 0, d[0]], t = [d[0], 0, d[1]], m = t.map((x) => -x);
    const at = (s, h, o) => [a[0] + d[0] * s + n[0] * o, h, a[1] + d[1] * s + n[2] * o];
    return { len,
      flat: (name, s0, s1, h0, h1, o = 0, uvs) => quad(G(name), at(s0, h0, o), at(s1, h0, o), at(s1, h1, o), at(s0, h1, o), n, uvs),
      // the four inward faces of an opening, from depth o1 (outer) to o0 (inner)
      reveal: (name, s0, s1, h0, h1, o0, o1) => {
        quad(G(name), at(s0, h0, o0), at(s0, h0, o1), at(s0, h1, o1), at(s0, h1, o0), t); quad(G(name), at(s1, h0, o0), at(s1, h0, o1), at(s1, h1, o1), at(s1, h1, o0), m);
        quad(G(name), at(s0, h1, o0), at(s1, h1, o0), at(s1, h1, o1), at(s0, h1, o1), [0, -1, 0]); quad(G(name), at(s0, h0, o0), at(s1, h0, o0), at(s1, h0, o1), at(s0, h0, o1), [0, 1, 0]);
      },
      // a box standing out from depth o0 to o1
      bar: (name, s0, s1, h0, h1, o0, o1) => {
        const T = G(name); quad(T, at(s0, h0, o1), at(s1, h0, o1), at(s1, h1, o1), at(s0, h1, o1), n);
        quad(T, at(s0, h0, o0), at(s0, h0, o1), at(s0, h1, o1), at(s0, h1, o0), m); quad(T, at(s1, h0, o0), at(s1, h0, o1), at(s1, h1, o1), at(s1, h1, o0), t);
        quad(T, at(s0, h1, o0), at(s1, h1, o0), at(s1, h1, o1), at(s0, h1, o1), [0, 1, 0]); quad(T, at(s0, h0, o0), at(s1, h0, o0), at(s1, h0, o1), at(s0, h0, o1), [0, -1, 0]);
      } };
  }
  const pr = rng(33);
  // A window: panes side by side, a frame, and a meeting rail if it slides
  function windowAt(f, s0, s1, h0, h1, o, lights, rail, fr) {
    const w = (s1 - s0) / lights;
    for (let i = 0; i < lights; i++) { const c = (fr === "frame" ? Math.floor(pr() * 8) : [0, 2, 5, 7][Math.floor(pr() * 4)]) / 8; f.flat("glass", s0 + i * w, s0 + (i + 1) * w, h0, h1, o, [[c + 0.01, 0.01], [c + 0.115, 0.01], [c + 0.115, 0.99], [c + 0.01, 0.99]]); }
    const b = (a, c, d, e) => f.bar(fr, a, c, d, e, o - 0.02, o + 0.08);
    for (let i = 0; i <= lights; i++) { const s = s0 + i * w, k = i === 0 ? [0, 0.09] : i === lights ? [-0.09, 0] : [-0.055, 0.055]; b(s + k[0], s + k[1], h0, h1); }
    f.bar(fr, s0 + 0.09, s1 - 0.09, h0, h0 + 0.09, o - 0.02, o + 0.07); f.bar(fr, s0 + 0.09, s1 - 0.09, h1 - 0.09, h1, o - 0.02, o + 0.07);
    if (rail) f.bar(fr, s0 + 0.09, s1 - 0.09, (h0 + h1) / 2 - 0.04, (h0 + h1) / 2 + 0.04, o - 0.02, o + 0.06);
  }
  // Flat wall with openings [s0, s1, h0, h1]: strips between every opening edge
  function wall(f, name, s0, s1, h0, h1, o, holes) {
    const hs = [...new Set([h0, h1, ...holes.flatMap((w) => [w[2], w[3]])])].filter((h) => h >= h0 && h <= h1).sort((a, b) => a - b);
    for (let i = 0; i + 1 < hs.length; i++) {
      const m = (hs[i] + hs[i + 1]) / 2; let s = s0;
      for (const w of holes.filter((q) => q[2] < m && q[3] > m).sort((a, b) => a[0] - b[0])) { if (w[0] > s) f.flat(name, s, w[0], hs[i], hs[i + 1], o); s = w[1]; }
      if (s < s1) f.flat(name, s, s1, hs[i], hs[i + 1], o);
    }
  }

  // ---------------------------------------------------------------- the two street fronts
  const TOPR = 23.05, STEP = 0.16, GL = 0.42;                                 // top of the recessed bays; their depth; the glass's depth
  /*
   * One front: `mids` are the bays' middles, `ww` the windows' width. Each bay is a shallow recess from the upper stone band to above
   * the sixth floor's windows. `special` picks what a bay's ground floor has: a shop window, or an entrance drawn afterwards.
   */
  function front(f, mids, ww, special = {}) {
    const r = 0.24, holes = mids.map((m) => [m - ww / 2 - r, m + ww / 2 + r, 6.35, TOPR]);
    const low = mids.flatMap((m, i) => special[i] ? [special[i]] : [[m - ww / 2, m + ww / 2, 1.8, 4.75], [m - ww / 2, m + ww / 2, 0.12, 1.38]]);
    wall(f, "brick", 0, f.len, 0, PAR - 0.12, 0, [...holes, ...low]);
    for (const m of mids) {
      const a = m - ww / 2, b = m + ww / 2;
      f.reveal("brick", a - r, b + r, 6.35, TOPR, -STEP, 0);
      wall(f, "brick-recess", a - r, b + r, 6.35, TOPR, -STEP, FLOOR.map((y) => [a, b, y + SILL, y + HEAD]));
      for (const y of FLOOR) {
        f.reveal("brick-recess", a, b, y + SILL, y + HEAD, -GL, -STEP); windowAt(f, a, b, y + SILL, y + HEAD, -GL, 3, true, "frame");
        if (y > 6) f.bar("stone", a - 0.12, b + 0.12, y + SILL - 0.17, y + SILL + 0.025, -STEP - 0.05, -0.05);
        f.bar("header", a - 0.1, b + 0.1, y + HEAD, y + HEAD + 0.24, -STEP, -STEP + 0.05);
      }
    }
    mids.forEach((m, i) => {
      if (special[i]) return;
      const a = m - ww / 2, b = m + ww / 2;
      f.reveal("brick-recess", a, b, 1.8, 4.75, -GL, 0); windowAt(f, a, b, 1.8, 4.75, -GL, 3, false, "shopframe");
      f.reveal("base", a, b, 0.12, 1.38, -GL, 0); windowAt(f, a, b, 0.12, 1.38, -GL, 3, false, "shopframe");
      f.bar("stone", a - 0.12, b + 0.12, 1.66, 1.825, -0.1, 0.07); f.bar("base", a, b, 0, 0.1, 0, 0.05);
    });
    // a limestone base on the piers, between the openings
    const cut = [[-0.07, 0], ...low.filter((w) => w[2] < 0.5).map((w) => [w[0], w[1]]).sort((p, q) => p[0] - q[0]), [f.len, f.len]];
    for (let i = 0; i + 1 < cut.length; i++) { const p = i ? cut[i][1] : 0.0, q = cut[i + 1][0]; if (q - p > 0.1) f.bar("base", p, q, 0, 0.9, -0.05, 0.08); }
  }
  const E = frame([W, D], [W, 0]), N = frame([W, 0], [0, 0]);                 // Franklin St from its south end; Superior St from its east end
  const DOOR = [3.45, 5.05, 0.06, 2.35], MAIN = [14.425 - 1.75, 14.425 + 1.75, 0.06, 4.3];
  // Franklin St: a windowless stair bay with a door at the south end, then four bays; Superior St: five bays, the entrance in the middle
  const emids = [9.5, 15.25, 21, 26.75], nmids = [3.4, 8.91, 14.425, 19.94, 25.45];
  front(E, emids, 3.6); front(N, nmids, 3.5, { 2: MAIN });

  // Franklin's south bay: brick panels with raised borders, corbeled shelf, door in a stone surround (all in the 2017 photo)
  for (const y of FLOOR) { const p = [1.9, 5.5, y + SILL + 0.1, y + HEAD]; E.bar("header", p[0], p[1], p[2], p[2] + 0.14, -0.05, 0.06); E.bar("header", p[0], p[1], p[3] - 0.14, p[3], -0.05, 0.06); for (const s of [p[0], p[1] - 0.14]) E.bar("header", s, s + 0.14, p[2] + 0.14, p[3] - 0.14, -0.05, 0.06); }
  const ds = (s0, s1, h1) => { E.bar("shopframe", s0, s1, 0.06, h1, -0.05, 0.07); };
  ds(DOOR[0], DOOR[1], DOOR[3]); E.flat("glass", DOOR[0] + 0.14, 4.18, 0.3, 2.22, 0.12, [[0.26, 0], [0.36, 0], [0.36, 0.5], [0.26, 0.5]]); E.flat("glass", 4.32, DOOR[1] - 0.14, 0.3, 2.22, 0.12, [[0.26, 0], [0.36, 0], [0.36, 0.5], [0.26, 0.5]]);
  E.bar("stone", 3.0, 3.45, 0, 2.8, -0.05, 0.2); E.bar("stone", 5.05, 5.5, 0, 2.8, -0.05, 0.2); E.bar("stone", 3.45, 5.05, 2.35, 2.8, -0.05, 0.2); E.bar("stone", 4.07, 4.43, 2.28, 3.02, -0.05, 0.3);
  E.bar("stone", 1.8, 5.7, 4.72, 5.2, -0.05, 0.55); for (let i = 0; i < 6; i++) E.bar("stone", 1.95 + i * 0.66, 2.2 + i * 0.66, 4.36, 4.72, -0.05, 0.42);

  // Superior's entrance and its canopy: place and size from the aerial and LiDAR, looks assumed
  N.reveal("stone", MAIN[0], MAIN[1], MAIN[2], MAIN[3], -0.6, 0); windowAt(N, MAIN[0], MAIN[1], MAIN[2], MAIN[3], -0.6, 4, false, "shopframe"); N.bar("shopframe", MAIN[0] + 0.1, MAIN[1] - 0.1, 2.4, 2.55, -0.62, -0.49);
  N.bar("shopframe", 12.4, 16.45, 3.95, 4.2, 0.12, 0.3); N.bar("shopframe", 12.4, 16.45, 3.95, 4.2, 2.75, 2.95); for (let i = 0; i < 6; i++) { const s = 12.4 + i * 0.785; N.bar("shopframe", s, s + 0.125, 3.95, 4.2, 0.3, 2.75); }
  N.bar("skyglass", 12.45, 16.4, 4.25, 4.31, 0.14, 2.9);

  // The stone bands run round the corner, and return a little way along the rear walls
  const band = (h0, h1, o) => { E.bar("stone", 0, D, h0, h1, 0, o); N.bar("stone", -o, W, h0, h1, 0, o); };
  band(4.75, 5.15, 0.12); band(6.05, 6.35, 0.17);
  E.bar("stone", 0, D, 23.35, 23.55, -0.05, 0.1); N.bar("stone", -0.1, W, 23.35, 23.55, -0.05, 0.1);

  // ---------------------------------------------------------------- rear walls: common brick (assumed), a return of face brick at each corner
  const S = frame([0, D], [W, D]), We = frame([0, 0], [0, D]);
  const rear = (f, wins, face, topA, topB) => {
    const holes = wins.flatMap(([m, n0]) => FLOOR.slice(n0).map((y) => [m - 0.8, m + 0.8, y + 0.85, y + 2.85])), [c0, c1] = face, lo = Math.min(topA, topB);
    wall(f, "brick", c0, c1, 0, lo, 0, []); wall(f, "common", c0 > 0 ? 0 : c1, c0 > 0 ? c0 : f.len, 0, lo, 0, holes);
    for (const w of holes) { f.reveal("common", ...w, -0.28, 0); windowAt(f, w[0], w[1], w[2], w[3], -0.28, 2, true, "frame"); f.bar("base", w[0] - 0.1, w[1] + 0.1, w[2] - 0.13, w[2] + 0.025, -0.05, 0.08); }
  };
  rear(S, [[2.8, 0], [6.4, 0], [10.9, 0], [14.3, 0], [27, 0]], [W - 0.8, W], PAR_S, PAR_S);
  rear(We, [[4, 0], [8.6, 0], [13.2, 0], [17.8, 0], [27, 0]], [0, 0.8], PAR_S, PAR_S);
  S.bar("dark", 11.8, 14.2, 0.05, 2.4, -0.05, 0.07); S.bar("dark", 17.5, 21, 0.05, 3.1, -0.05, 0.07);                       // a service door and a loading door
  // the west parapet steps down toward the back; the front parapet returns at the south-east corner
  for (const [a, b, h] of [[0, 9, 24.5], [9, 19, 23.9]]) { box("common", 0, 0.34, PAR_S, h - 0.12, a + (a ? 0 : 0.34), b, "y"); box("coping", -0.06, 0.4, h - 0.12, h, a - (a ? 0 : 0.06), b); }

  // ---------------------------------------------------------------- parapets and roof
  const T = 0.34;
  box("coping", -0.06, W + 0.1, PAR - 0.12, PAR, -0.1, 0.42); box("coping", W - 0.42, W + 0.1, PAR - 0.12, PAR, 0.42, D + 0.06);
  box("common", 0.34, W - T, 22, PAR - 0.12, 0.05, T, "yYxXz"); box("common", W - T, W - 0.05, 22, PAR - 0.12, T, D, "yYXzZ");              // the parapets' inner faces
  quad(G("brick"), [W - T, PAR_S, D], [W, PAR_S, D], [W, PAR - 0.12, D], [W - T, PAR - 0.12, D], [0, 0, 1]);
  quad(G("brick"), [0, PAR_S, 0], [0, PAR_S, T], [0, PAR - 0.12, T], [0, PAR - 0.12, 0], [-1, 0, 0]);
  box("common", 0.05, T, 22, PAR_S - 0.002, T, D - T, "yYxzZ"); box("common", 0.05, W - T, 22, PAR_S - 0.002, D - T, D - 0.05, "yYxXZ");
  box("coping", -0.06, 0.4, PAR_S - 0.001, PAR_S + 0.12, 19, D + 0.06); box("coping", 0.4, W - 0.42, PAR_S - 0.001, PAR_S + 0.12, D - 0.4, D + 0.06);
  quad(G("roof"), [T, roofH(T), T], [W - T, roofH(T), T], [W - T, roofH(D - T), D - T], [T, roofH(D - T), D - T], [0, 1, 0]);

  // Aerial metres (x, z from the centre) to the building's frame
  const uv = (x, z) => { const a = x + 14.5, b = z + 14.7, c = Math.cos(TURN), s = Math.sin(TURN); return [a * c - b * s, a * s + b * c]; };
  // roof units: [x, z, width, depth, height], read off the 2025 aerial and the LiDAR
  for (const [x, z, w, d, h] of [[-4.3, -10.3, 1.4, 2, 1.7], [-4.3, -0.8, 1.8, 1.3, 1.7], [-4.3, 7.4, 1.8, 1.3, 1], [5.2, -0.3, 1.6, 2.4, 1.2], [12.3, 2.2, 2, 1.3, 1.6], [11.5, -11.2, 2.8, 3.4, 2.1], [13.4, -8.4, 1, 1.6, 1], [3.6, -3.6, 1.4, 1.6, 0.5]]) {
    const [u, v] = uv(x, z), y = roofH(v); box("dark", u - w / 2 + 0.1, u + w / 2 - 0.1, y - 0.1, y + 0.2, v - d / 2 + 0.1, v + d / 2 - 0.1, "yY"); box("unit", u - w / 2, u + w / 2, y + 0.2, y + h, v - d / 2, v + d / 2);
    if (h > 1.1) box("dark", u - w * 0.3, u + w * 0.3, y + h + 0.0, y + h + 0.09, v - d * 0.3, v + d * 0.3, "y");
  }
  const inst = (name, m, geo, spots) => { const o = new THREE.InstancedMesh(geo, M[m], spots.length), k = new THREE.Matrix4(); spots.forEach((p, i) => { k.makeTranslation(p[0], p[1], p[2]); o.setMatrixAt(i, k); }); o.name = "712-n-franklin-" + name; o.instanceMatrix.needsUpdate = true; body.add(o); return geo.index.count / 3 * spots.length; };
  let tris = 0;
  const spot = (h) => ([x, z]) => { const [u, v] = uv(x, z); return [u, roofH(v) + h / 2 - 0.05, v]; };
  tris += inst("vents", "unit", new THREE.CylinderGeometry(0.25, 0.25, 0.7, 12), [[1.3, -8], [-7.2, -4.3], [-2.8, 2.9], [-1.4, 5], [-9.4, 7.5], [-1.3, 10], [9.8, -12], [-1.2, 13.5]].map(spot(0.7)));
  tris += inst("condensers", "unit", new THREE.CylinderGeometry(0.55, 0.55, 1, 16), [[-10.6, 2.8], [-10.6, 4.9], [-12.2, 4.1], [-12.2, 5.8]].map(spot(1)));

  // the long skylight, a low glass ridge on a curb
  { const [u0, v0] = uv(0.25, -5.4), [u1, v1] = uv(2.6, 8.9), m = (u0 + u1) / 2, hs = [v0, v1].map(roofH), c = 0.3, r = 0.85, g = G("skyglass");
    const p = (u, k, h) => [u, hs[k] + h, k ? v1 : v0];
    quad(g, p(u0, 0, c), p(u0, 1, c), p(m, 1, r), p(m, 0, r), [-0.6, 0.6, 0]); quad(g, p(u1, 0, c), p(u1, 1, c), p(m, 1, r), p(m, 0, r), [0.6, 0.6, 0]);
    quad(G("frame"), p(u0, 0, -0.1), p(u0, 1, -0.1), p(u0, 1, c), p(u0, 0, c), [-1, 0, 0]); quad(G("frame"), p(u1, 0, -0.1), p(u1, 1, -0.1), p(u1, 1, c), p(u1, 0, c), [1, 0, 0]);
    for (const k of [0, 1]) { const n = [0, 0, k ? 1 : -1]; quad(G("frame"), p(u0, k, -0.1), p(u1, k, -0.1), p(u1, k, c), p(u0, k, c), n); quad(g, p(u0, k, c), p(u1, k, c), p(m, k, r), p(m, k, r), n); }
    for (let i = 0; i <= 14; i++) {                                           // glazing bars over the ridge
      const v = v0 + 0.05 + (v1 - v0 - 0.1) * i / 14, y = roofH(v), F = G("frame"), w = 0.045, e = 0.06;
      quad(F, [u0, y + c + e, v - w], [u0, y + c + e, v + w], [m, y + r + e, v + w], [m, y + r + e, v - w], [-0.6, 0.9, 0]); quad(F, [u1, y + c + e, v - w], [u1, y + c + e, v + w], [m, y + r + e, v + w], [m, y + r + e, v - w], [0.6, 0.9, 0]);
    } }
  // the low chimney against the west parapet
  { const [u, v] = uv(-12.5, 7.8), y = roofH(v) + 0.9; box("header", u - 0.95, u + 0.95, 22, y, v - 1.1, v + 1.1, "y"); box("dark", u - 0.55, u + 0.55, y, y + 0.06, v - 0.7, v + 0.7, "y"); }

  // ---------------------------------------------------------------- the brick tower at the south wall, and the water tank on it
  const [cu, cv0] = uv(5.9, 12.75), TW = 3.55, t0 = cu - TW, t1 = cu + TW, tn = cv0 - 3.3, ts = D + 0.12, DK = 31.8;
  box("common", t0, t1, 22, DK - 0.1, tn, ts); box("coping", t0 - 0.1, t1 + 0.1, DK - 0.1, DK + 0.1, tn - 0.1, ts + 0.1);
  for (const s of [t0, cu - 0.3, t1 - 0.6]) { box("common", s, s + 0.6, 22.4, DK - 0.7, tn - 0.12, tn, "Z"); }
  box("dark", t0 - 0.05, t0, 22.9, 25.1, cv0 - 1.6, cv0 - 0.6, "X");                                                                       // the door to the roof
  { const y0 = DK + 0.55, y1 = 36.6, R = 2.65, k = cv0 + 0.05;
    for (const d of [-1.8, -0.6, 0.6, 1.8]) box("steel", cu - 2.3, cu + 2.3, DK + 0.1, y0, k + d - 0.12, k + d + 0.12, "y");               // the tank's bearers
    const add = (geo, m, y, name) => { const o = new THREE.Mesh(geo, M[m]); o.position.set(cu, y, k); o.name = "712-n-franklin-" + name; body.add(o); tris += geo.index.count / 3; };
    add(new THREE.CylinderGeometry(R, R + 0.05, y1 - y0, 40), "staves", (y0 + y1) / 2, "tank");
    for (let i = 0; i < 7; i++) add(new THREE.CylinderGeometry(R + 0.07, R + 0.08, 0.07, 40), "steel", y0 + 0.2 + 4 * Math.pow(i / 6, 1.25) * 0.93, "hoop-" + i);
    add(new THREE.ConeGeometry(R + 0.22, 1.5, 20), "tankroof", y1 + 0.75, "tank-roof"); add(new THREE.CylinderGeometry(0.16, 0.16, 0.3, 10), "steel", 38.05, "tank-finial"); }

  // ---------------------------------------------------------------- the fire escape on the south wall: place and reach from the aerial and LiDAR, shape assumed
  const [f0] = uv(-4.6, 16), [f1] = uv(2.1, 16), z0 = D + 0.1, z1 = D + 1.75;
  FLOOR.forEach((y, i) => {
    const h = y + 0.25; box("steel", f0, f1, h - 0.07, h, z0, z1);
    for (const k of [0.55, 1.05]) box("steel", f0, f1, h + k - 0.03, h + k + 0.02, z1 - 0.05, z1);                                        // rails
    for (let j = 0; j <= 6; j++) { const u = f0 + (f1 - f0 - 0.05) * j / 6; box("steel", u, u + 0.05, h, h + 1.02, z1 - 0.055, z1 - 0.005, "y"); }
    for (const u of [f0, f1 - 0.05]) { box("steel", u, u + 0.05, h + 1, h + 1.05, z0, z1 - 0.06); box("steel", u, u + 0.05, h - 0.75, h - 0.68, z0 - 0.1, z0 + 1.1); }
    // the stair down to the platform below: two strings and treads, alternating direction
    if (!i) return;
    const lo = FLOOR[i - 1] + 0.25, a = i % 2 ? f0 + 1.1 : f1 - 1.1, b = i % 2 ? f1 - 1.1 : f0 + 1.1, dir = Math.sign(b - a), P = (k, dh, z) => [a + (b - a) * k, lo + (h - lo) * k + dh, z];
    for (const z of [z0 + 0.75, z0 + 1.4]) for (const s of [-1, 1]) quad(G("steel"), P(0, -0.1, z + s * 0.02), P(1, -0.1, z + s * 0.02), P(1, 0.12, z + s * 0.02), P(0, 0.12, z + s * 0.02), [0, 0, s]);
    for (let j = 1; j < 12; j++) { const p = P(j / 12, 0, 0); box("steel", p[0] - 0.12, p[0] + 0.12, p[1] - 0.02, p[1] + 0.02, z0 + 0.77, z0 + 1.38); }
  });

  // ---------------------------------------------------------------- one mesh per material
  for (const [name, t] of Object.entries(B)) {
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(t.p, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(t.u, 2)); g.computeVertexNormals();
    const m = new THREE.Mesh(g, M[name]); m.name = "712-n-franklin-" + name; body.add(m); tris += t.p.length / 9;
  }
  group.userData = { triangles: Math.round(tris), materials: Object.keys(M).length, stories: 6, yearBuilt: 1925 };
  return group;
}
