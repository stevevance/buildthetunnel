// River North Commons, 520 W Huron St (500-522 W Huron), River North, Chicago (OpenStreetMap way 210307637).
//
// A six-story brick factory, home of the Thordarson Electric Manufacturing Company from 1922 and later of the Stiffel Lamp
// Company, converted to about 198 condominiums in 2000 with a seventh-floor row of penthouses set back behind roof decks.
// One building in two joined sections: red face brick on the Kingsbury St end, tan common brick to the west, with a slanted west
// end. The architect and the year of construction were not found (1922 is when Thordarson moved in).
//
// Where the numbers come from (sources: 500-w-huron.md):
//   - Plan: OpenStreetMap, corrected to Cook County's 2025 orthophoto (the north wall is about 0.4 m south of the mapped line).
//   - Heights: 2022 LiDAR for the north 60 percent: main roof 23.3 m, parapet 24.9, penthouses 27.7 and 28.1, elevator house 33.5.
//     The LiDAR pack ends at z = 8, so the south edge repeats the north edge's heights.
//   - Bays (5.1 and 5.9 m), decks, dividers, penthouses, condensers, canopy, east and south balconies: placed from the orthophoto.
//   - Slanted west front: openings, arches and three balcony stacks scaled from two 2013 photos.
//   - East front: triple windows, limestone band and three balcony stacks from a 2016 photo; the entrance from another.
// Assumed: windows on the parts of the Huron St front and of the north wall no open photo shows, the service door on Huron, most north
//   balconies, penthouse windows, floor heights below the top floor (3.5 m, scaled), furniture, rooftop units' heights.
//
//   import * as THREE from "three";
//   import { buildWestHuron500 } from "./500-w-huron.js";
//   scene.add(buildWestHuron500({ THREE }));
//
// Local meters: x east, z south, y up from street level, round origin ([lon, lat]). Needs a DOM with <canvas> for the brick.
// 40,877 triangles, 27 materials (tools/model-views.mjs --check, December 24, 2026).
// Replaces OpenStreetMap way 210307637.
export const WEST_HURON_500_CENTRE = [-87.642098, 41.894937];
export const WEST_HURON_500_BBOX = [-87.642700, 41.894759, -87.641572, 41.895086];   // west, south, east, north: balconies and canopy included

const KZ = 111070, kx = (lat) => 111320 * Math.cos(lat * Math.PI / 180);
const offsetFrom = (origin) => [(WEST_HURON_500_CENTRE[0] - origin[0]) * kx(origin[1]), (origin[1] - WEST_HURON_500_CENTRE[1]) * KZ];

// OpenStreetMap's outline, in meters from the center
const OSM_RING = [[2.94, -14.5], [40.28, -15.24], [41.09, -15.25], [41.83, 14.81], [16.41, 15.52], [-30.92, 16.67], [-49.83, -13.67], [2.95, -14.14]];

// The basemap building this model replaces, as closed rings [x, z, x, z, ...]
export function westHuron500BuildingFootprints(origin = WEST_HURON_500_CENTRE) {
  const [ox, oz] = offsetFrom(origin), ring = OSM_RING.flatMap(([x, z]) => [x + ox, z + oz]);
  return [[...ring, ring[0], ring[1]]];
}

// ---- plan: corners as built, in the order SW, SE, NE, NW (left to right as seen from outside) ----
const SW = [-30.95, 16.6], SE = [41.9, 14.9], NE = [41.4, -15.0], NW = [-49.4, -13.15];
const JOINT = 5.15;                                             // where the tan and red sections meet (x)

// ---- heights, meters above the street ----
const ROOF = 23.3, DECK = 23.8, PARAPET = 24.9, HEAD = [5.5, 9, 12.5, 16, 19.5, 23];   // HEAD: top of the windows on floors 1 to 6

const hash = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };

export function buildWestHuron500({ THREE, origin = WEST_HURON_500_CENTRE } = {}) {
  const group = new THREE.Group();
  group.name = "500-w-huron";

  /* ---------- materials ---------- */

  // A 2.4 m tile of brick: 32 courses of 12, each brick a slightly different tone, with faint grime
  const brick = (base, tones, mortar) => {
    const c = document.createElement("canvas"); c.width = c.height = 512;
    const g = c.getContext("2d"); g.fillStyle = mortar; g.fillRect(0, 0, 512, 512);
    const bw = 512 / 12, bh = 16;
    for (let r = 0; r < 32; r++) for (let i = -1; i < 12; i++) {
      const id = r * 13 + ((i + 12) % 12) * 7, x = i * bw + (r % 2) * bw / 2;
      g.globalAlpha = 1; g.fillStyle = base; g.fillRect(x + 1, r * bh + 1, bw - 2, bh - 2);
      g.globalAlpha = 0.65 * hash(id); g.fillStyle = tones[Math.floor(hash(id + 400) * tones.length)]; g.fillRect(x + 1, r * bh + 1, bw - 2, bh - 2);
    }
    g.globalAlpha = 1;
    const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(1 / 2.4, 1 / 2.4); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
    return new THREE.MeshStandardMaterial({ map: t, roughness: 0.95, metalness: 0 });
  };
  const flat = (color, roughness = 0.9) => new THREE.MeshStandardMaterial({ color, roughness, metalness: 0 });
  const mats = {
    tan: brick("#a9775a", ["#bd8a68", "#94634a", "#b5815f", "#8a6552", "#c09a7c"], "#a08a76"),
    red: brick("#8b5244", ["#9b604f", "#784438", "#925c4d", "#814c40"], "#7f5d52"),
    coping: flat("#c49a7c"), stone: flat("#c9bfa9"), concrete: flat("#a59d91"), sill: flat("#c2b296"),
    frame: flat("#24272a", 0.7), glass: flat("#3b4854", 0.5), glassSky: flat("#6d8398", 0.5), blind: flat("#9c9a8e", 0.8),
    iron: flat("#1e1f21", 0.7), steel: flat("#6b6d6c", 0.7),
    gravel: flat("#4d4d4b", 0.98), white: flat("#e4e5e2"), whiteWorn: flat("#c9ccca"), stucco: flat("#c6b99f"), stuccoTrim: flat("#d6cbb4"),
    metal: flat("#a3a9aa", 0.7), dark: flat("#3a3d3e"), skylight: flat("#3f7380", 0.5), rail: flat("#8f9393", 0.7),
    woodBrown: flat("#8b6248"), woodTan: flat("#b9a680"), woodGrey: flat("#7b7365"), paver: flat("#b9b6ad"), green: flat("#4f7040"), orange: flat("#b8683f"),
  };

  /* ---------- geometry, gathered into one bin per material ---------- */

  const bins = Object.fromEntries(Object.keys(mats).map((k) => [k, { p: [], n: [], t: [] }]));
  // One triangle of [x, y, z] points, turned if need be to face the way "face" points
  const tri = (m, a, b, c, face) => {
    const u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], v = [c[0] - a[0], c[1] - a[1], c[2] - a[2]];
    let n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
    const l = Math.hypot(...n); if (l < 1e-9) return;
    n = n.map((q) => q / l);
    if (n[0] * face[0] + n[1] * face[1] + n[2] * face[2] < 0) { [b, c] = [c, b]; n = n.map((q) => -q); }
    const g = bins[m], h = Math.hypot(n[0], n[2]) || 1;
    // Brick runs along the wall whichever way it faces; flat surfaces take it from above
    for (const q of [a, b, c]) { g.p.push(...q); g.n.push(...n); g.t.push(...(Math.abs(n[1]) > 0.7 ? [q[0], q[2]] : [(q[0] * n[2] - q[2] * n[0]) / h, q[1]])); }
  };
  const quad = (m, a, b, c, d, face) => { tri(m, a, b, c, face); tri(m, a, c, d, face); };

  // A wall from corner a to corner b, seen from outside with a on the left: s runs along it, o out from its face (negative is inward)
  const wall = (a, b) => {
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]), d = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], n = [-d[1], d[0]];
    return { L, d, n, at: (s, y, o) => [a[0] + d[0] * s + n[0] * o, y, a[1] + d[1] * s + n[1] * o] };
  };
  // A box on a wall. "skip" names the faces left out: f front, b back, l left, r right, t top, u underside
  const box = (m, w, s0, s1, y0, y1, o0, o1, skip = "") => {
    const P = w.at, F = [w.n[0], 0, w.n[1]], R = [w.d[0], 0, w.d[1]], neg = (v) => v.map((q) => -q);
    if (!skip.includes("f")) quad(m, P(s0, y0, o1), P(s1, y0, o1), P(s1, y1, o1), P(s0, y1, o1), F);
    if (!skip.includes("b")) quad(m, P(s0, y0, o0), P(s1, y0, o0), P(s1, y1, o0), P(s0, y1, o0), neg(F));
    if (!skip.includes("l")) quad(m, P(s0, y0, o0), P(s0, y0, o1), P(s0, y1, o1), P(s0, y1, o0), neg(R));
    if (!skip.includes("r")) quad(m, P(s1, y0, o0), P(s1, y0, o1), P(s1, y1, o1), P(s1, y1, o0), R);
    if (!skip.includes("t")) quad(m, P(s0, y1, o0), P(s1, y1, o0), P(s1, y1, o1), P(s0, y1, o1), [0, 1, 0]);
    if (!skip.includes("u")) quad(m, P(s0, y0, o0), P(s1, y0, o0), P(s1, y0, o1), P(s0, y0, o1), [0, -1, 0]);
  };
  // A plain box in map coordinates
  const MAP = wall([0, 0], [1, 0]);
  const block = (m, x0, x1, y0, y1, z0, z1, skip = "u") => box(m, MAP, x0, x1, y0, y1, z0, z1, skip);
  // A thin four-sided rod between two points
  const rod = (m, a, b, r = 0.025) => {
    const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], l = Math.hypot(...d), h = Math.hypot(d[0], d[2]) || 1;
    const u = Math.hypot(d[0], d[2]) < 1e-6 ? [1, 0, 0] : [-d[2] / h, 0, d[0] / h];
    const v = [(d[1] * u[2] - d[2] * u[1]) / l, (d[2] * u[0] - d[0] * u[2]) / l, (d[0] * u[1] - d[1] * u[0]) / l];
    const ring = (p) => [[1, 1], [-1, 1], [-1, -1], [1, -1]].map(([i, j]) => p.map((q, k) => q + r * (i * u[k] + j * v[k])));
    const A = ring(a), B = ring(b);
    for (let i = 0; i < 4; i++) { const j = (i + 1) % 4, face = [0, 1, 2].map((k) => A[i][k] + A[j][k] - 2 * a[k]); quad(m, A[i], A[j], B[j], B[i], face); }
  };
  // A polygon's corners moved out by o (corners in left-to-right order as seen from outside)
  const grow = (poly, o) => poly.map((p, i) => {
    const w0 = wall(poly[(i + poly.length - 1) % poly.length], p), w1 = wall(p, poly[(i + 1) % poly.length]), k = o / (1 + w0.n[0] * w1.n[0] + w0.n[1] * w1.n[1]);
    return [p[0] + (w0.n[0] + w1.n[0]) * k, p[1] + (w0.n[1] + w1.n[1]) * k];
  });
  const plate = (m, poly, y) => {
    const v = poly.map(([x, z]) => new THREE.Vector2(x, z));
    for (const [a, b, c] of THREE.ShapeUtils.triangulateShape(v, [])) tri(m, [poly[a][0], y, poly[a][1]], [poly[b][0], y, poly[b][1]], [poly[c][0], y, poly[c][1]], [0, 1, 0]);
  };
  const sides = (m, poly, y0, y1, skip = []) => poly.forEach((p, i) => {
    if (skip.includes(i)) return;
    const w = wall(p, poly[(i + 1) % poly.length]); quad(m, w.at(0, y0, 0), w.at(w.L, y0, 0), w.at(w.L, y1, 0), w.at(0, y1, 0), [w.n[0], 0, w.n[1]]);
  });
  const prism = (m, poly, y0, y1, top = m) => { sides(m, poly, y0, y1); plate(top, poly, y1); };
  // A band that runs right round a polygon: a coping, a cornice or a roof's raised rim
  const band = (m, poly, y0, y1, out, inn) => {
    const A = grow(poly, out), B = grow(poly, inn);
    poly.forEach((_, i) => {
      const j = (i + 1) % poly.length, w = wall(A[i], A[j]), F = [w.n[0], 0, w.n[1]], P = (p, y) => [p[0], y, p[1]];
      quad(m, P(A[i], y0), P(A[j], y0), P(A[j], y1), P(A[i], y1), F);
      quad(m, P(B[i], y0), P(B[j], y0), P(B[j], y1), P(B[i], y1), F.map((q) => -q));
      quad(m, P(A[i], y1), P(A[j], y1), P(B[j], y1), P(B[i], y1), [0, 1, 0]);
      quad(m, P(A[i], y0), P(A[j], y0), P(B[j], y0), P(B[i], y0), [0, -1, 0]);
    });
  };

  /* ---------- the brick walls ---------- */

  let paneSeed = 1;
  // Window glass: mostly dark, some reflecting the sky, some with blinds down
  const paneTone = () => { const h = hash(paneSeed++); return h < 0.52 ? "glass" : h < 0.78 ? "glassSky" : "blind"; };
  /*
   * One opening, set 22 cm back in the wall: s0 to s1, y0 to y1, split into "cols" sashes. "arch" is how far a segmental brick
   * arch drops at the sides. Draws the reveals, the dark frame and its panes.
   */
  const opening = (w, m, o) => {
    const { s0, s1, y0, y1, cols, arch = 0, rows = 2 } = o, P = w.at, D = -0.22, F = [w.n[0], 0, w.n[1]], R = [w.d[0], 0, w.d[1]];
    const spring = y1 - arch, N = arch ? 6 : 1, top = (i) => { const t = i / N * 2 - 1; return y1 - arch * t * t; }, S = (i) => s0 + (s1 - s0) * i / N;
    quad(m, P(s0, y0, 0), P(s0, y0, D), P(s0, spring, D), P(s0, spring, 0), R);
    quad(m, P(s1, y0, 0), P(s1, y0, D), P(s1, spring, D), P(s1, spring, 0), R.map((q) => -q));
    for (let i = 0; i < N; i++) {                              // the underside of the head, and the brick above an arch
      quad(m, P(S(i), top(i), 0), P(S(i + 1), top(i + 1), 0), P(S(i + 1), top(i + 1), D), P(S(i), top(i), D), [0, -1, 0]);
      if (arch) quad(m, P(S(i), top(i), 0), P(S(i + 1), top(i + 1), 0), P(S(i + 1), y1, 0), P(S(i), y1, 0), F);
    }
    quad("frame", P(s0, y0, D), P(s1, y0, D), P(s1, y1, D), P(s0, y1, D), F);
    if (y0 > 0.2) box("sill", w, s0 - 0.08, s1 + 0.08, y0 - 0.16, y0, D, 0.09, "b"); 
    const cw = (s1 - s0) / cols, rh = (y1 - y0) / rows;        // panes, 6 cm in front of the frame's plane
    for (let c = 0; c < cols; c++) {
      const tone = paneTone();
      for (let r = 0; r < rows; r++) {
        const a = s0 + c * cw + 0.08, b = s0 + (c + 1) * cw - 0.08, lo = y0 + r * rh + (r ? 0.04 : 0.09), hi = y0 + (r + 1) * rh - (r === rows - 1 ? 0.09 : 0.04);
        quad(tone === "blind" && r === 0 ? "glass" : tone, P(a, lo, D + 0.06), P(b, lo, D + 0.06), P(b, hi, D + 0.06), P(a, hi, D + 0.06), F);
      }
    }
  };
  /*
   * A stretch of wall from s0 to s1, floor by floor. "floors" holds, for each of the six floors, its openings from left to right;
   * the brick is drawn round them, so every window is a real hole.
   */
  const stretch = (w, m, s0, s1, floors) => {
    const F = [w.n[0], 0, w.n[1]], face = (a, b, lo, hi) => { if (b - a > 0.001 && hi - lo > 0.001) quad(m, w.at(a, lo, 0), w.at(b, lo, 0), w.at(b, hi, 0), w.at(a, hi, 0), F); };
    floors.forEach((list, f) => {
      const lo = f ? HEAD[f - 1] + 0.45 : 0, hi = f === 5 ? 23.6 : HEAD[f] + 0.45;
      let s = s0;
      for (const o of list) { face(s, o.s0, lo, hi); face(o.s0, o.s1, lo, o.y0); face(o.s0, o.s1, o.y1, hi); opening(w, m, o); s = o.s1; }
      face(s, s1, lo, hi);
    });
    box(m, w, s0, s1, 23.25, PARAPET, -0.35, 0.18, "lrtu");     // parapet with its projecting brick band
    quad(m, w.at(s0, 23.6, 0), w.at(s1, 23.6, 0), w.at(s1, 23.6, 0.18), w.at(s0, 23.6, 0.18), [0, -1, 0]);
  };

  // An iron balcony on a floor (0 to 5), from s0 to s1, hung from two rods
  const balcony = (w, f, s0, s1, depth = 1.35) => {
    const y = HEAD[f] - 2.75, P = w.at;
    box("iron", w, s0, s1, y - 0.2, y, 0.02, depth, "b");
    for (const h of [1.05, 0.15]) {
      box("iron", w, s0, s1, y + h - 0.05, y + h, depth - 0.07, depth - 0.02);
      for (const s of [s0 + 0.02, s1 - 0.07]) box("iron", w, s, s + 0.05, y + h - 0.05, y + h, 0.02, depth - 0.07, "fb");
    }
    const n = Math.round((s1 - s0) / 0.34);
    for (let i = 0; i <= n; i++) { const s = s0 + 0.03 + (s1 - s0 - 0.09) * i / n, t = i === 0 || i === n ? 0.05 : 0.026; box("iron", w, s, s + t, y, y + 1, depth - 0.06, depth - 0.03, "tub"); }
    for (const s of [s0 + 0.03, s1 - 0.06]) for (let o = 0.3; o < depth - 0.2; o += 0.34) box("iron", w, s, s + 0.03, y, y + 1, o, o + 0.026, "tufb");
    for (const s of [s0 + 0.12, s1 - 0.12]) rod("iron", P(s, y + 0.05, depth - 0.12), P(s, y + 2.95, 0.02), 0.022);
  };

  const S = wall(SW, SE), E = wall(SE, NE), N = wall(NE, NW), W = wall(NW, SW);
  const sOf = (x) => (x - SW[0]) / S.d[0], nOf = (x) => (x - NE[0]) / N.d[0], eOf = (z) => (z - SE[1]) / E.d[1];
  // Openings of a bay on one floor: "tan" gives two arched sash windows, "red" one wide window of three; a door reaches the balcony
  const winTan = (c, f, door, width = 1.9) => ({ s0: c - width / 2, s1: c + width / 2, y0: HEAD[f] - (door ? 2.65 : 2.25), y1: HEAD[f], cols: 2, arch: 0.26 });
  const winRed = (c, f, door, width = 3.3) => ({ s0: c - width / 2, s1: c + width / 2, y0: f === 0 ? 2.4 : HEAD[f] - (door ? 2.65 : 2.25), y1: HEAD[f], cols: 3 });
  const six = [0, 1, 2, 3, 4, 5];

  // Slanted west front: eleven openings a floor in three bays, each bay with a balcony stack (2013 photos)
  const westWindows = [2.5, 5.7, 8.9, 12.0, 15.8, 18.6, 21.4, 24.8, 27.6, 30.2, 32.9], westStacks = [[7.4, 13.1], [17.2, 22.5], [28.9, 34.1]];
  const onStack = (s, stacks) => stacks.some(([a, b]) => s > a && s < b);
  stretch(W, "tan", 0.3, W.L - 0.3, six.map((f) => westWindows.map((s) => winTan(s, f, onStack(s, westStacks)))));
  for (const [a, b] of westStacks) for (const f of six) balcony(W, f, a, b);

  // Huron St front, tan section: six 5.9 m bays, with the entrance in the fourth
  const southTan = [-30.4, -24.6, -18.7, -12.9, -6.9, -1.0, JOINT], southTanStacks = [[-18.2, -13.4], [-6.3, -1.6], [-0.5, 4.3]].map((q) => q.map(sOf));
  const DOOR = [-12.05, -7.75].map(sOf);                        // the portal, under the canopy
  const twoIn = (edges, of, f, stacks) => edges.slice(1).flatMap((b, i) => { const c = (edges[i] + b) / 2, q = Math.abs(b - edges[i]) * 0.235; return [of(c - q), of(c + q)]; })
    .sort((p, q) => p - q).map((s) => winTan(s, f, f > 0 && onStack(s, stacks)));
  stretch(S, "tan", 0.3, sOf(JOINT), six.map((f) => {
    const list = twoIn(southTan, sOf, f, southTanStacks); if (f) return list;
    return [...list.filter((o) => o.s1 < DOOR[0] - 0.2), { s0: DOOR[0], s1: DOOR[1], y0: 0.06, y1: 4.35, cols: 4, rows: 3 }, ...list.filter((o) => o.s0 > DOOR[1] + 0.2)];
  }));
  for (const [a, b] of southTanStacks) for (const f of six.slice(1)) balcony(S, f, a, b);

  // Huron St front, red section: seven 5.1 m bays, one with a service door at the curb cut
  const southRed = [JOINT, 10.4, 15.57, 20.7, 25.83, 30.93, 36.07, 41.2], southRedStacks = [[5.6, 9.8], [16.15, 20.15], [21.3, 25.2]].map((q) => q.map(sOf));
  stretch(S, "red", sOf(JOINT), S.L - 0.3, six.map((f) => southRed.slice(1).map((b, i) => {
    const c = sOf((southRed[i] + b) / 2); if (f === 0 && i === 2) return { s0: c - 1.75, s1: c + 1.75, y0: 0.06, y1: 3.7, cols: 1, rows: 5 };
    return winRed(c, f, f > 0 && onStack(c, southRedStacks));
  })));
  for (const [a, b] of southRedStacks) for (const f of six.slice(1)) balcony(S, f, a, b, 1.2);

  // Kingsbury St front: five 5.9 m bays with balconies on the first, third and fifth
  const eastEdges = [14.4, 9.07, 3.13, -2.67, -8.5, -14.4], eastStacks = [[14.2, 9.65], [2.5, -2.1], [-9.2, -13.6]].map((q) => q.map(eOf));
  stretch(E, "red", 0.3, E.L - 0.3, six.map((f) => eastEdges.slice(1).map((b, i) => { const c = eOf((eastEdges[i] + b) / 2); return winRed(c, f, f > 0 && onStack(c, eastStacks), 3.5); })));
  for (const [a, b] of eastStacks) for (const f of six.slice(1)) balcony(E, f, a, b, 1.45);

  // North wall on the alley and garden court: narrower windows
  const northRed = [41.0, 35.7, 30.5, 25.4, 20.2, 15, 9.8, JOINT], northRedStacks = [[24.9, 20.7], [19.7, 15.5]].map((q) => q.map(nOf));
  stretch(N, "red", 0.3, nOf(JOINT), six.map((f) => northRed.slice(1).map((b, i) => { const c = nOf((northRed[i] + b) / 2); return winRed(c, f, f > 0 && onStack(c, northRedStacks), 3.0); })));
  for (const [a, b] of northRedStacks) for (const f of six.slice(1)) balcony(N, f, a, b, 1.1);
  const northTan = [JOINT, -1.4, -7.3, -13.3, -19.1, -25, -30.9, -36.8, -42.6, -48.5], northTanStacks = [[4.4, -0.6], [-19.6, -24.5], [-31.4, -36.3]].map((q) => q.map(nOf));
  /*
   * The 2013 photo shows one narrow window a bay toward the west corner; the bays farther east are assumed to have two,
   * which is also what the balcony bays have.
   */
  const northWindows = (f) => northTan.slice(1).flatMap((b, i) => {
    const c = (northTan[i] + b) / 2, single = i > 5 && !onStack(nOf(c), northTanStacks);
    return (single ? [c] : [c + 1.4, c - 1.4]).map((x) => winTan(nOf(x), f, f > 0 && onStack(nOf(x), northTanStacks), single ? 1.3 : 1.6));
  });
  stretch(N, "tan", nOf(JOINT), N.L - 0.3, six.map((f) => northWindows(f)));
  for (const [a, b] of northTanStacks) for (const f of six.slice(1)) balcony(N, f, a, b, 1.1);

  // Brick piers between bays, on spread concrete feet in the tan section and a limestone band in the red one
  const pier = (w, m, s, width, tan) => {
    box(m, w, s - width / 2, s + width / 2, 0, 23.6, 0, 0.1, "but");
    if (tan) { const a = s - width / 2 - 0.1, b = s + width / 2 + 0.1, F = [w.n[0], 0.4, w.n[1]];
      quad("concrete", w.at(a, 0, 0.42), w.at(b, 0, 0.42), w.at(b, 1.0, 0.16), w.at(a, 1.0, 0.16), F); box("concrete", w, a, b, 0, 1.0, 0, 0.16, "fbu");
      for (const [q, k] of [[a, -1], [b, 1]]) tri("concrete", w.at(q, 0, 0.16), w.at(q, 0, 0.42), w.at(q, 1.0, 0.16), [w.d[0] * k, 0, w.d[1] * k]); }
  };
  for (const s of [13.95, 23.1]) pier(W, "tan", s, 0.8, true);
  for (const x of southTan.slice(1, -1)) pier(S, "tan", sOf(x), 0.75, true);
  for (const x of northTan.slice(1, -1)) pier(N, "tan", nOf(x), 0.7, true);
  for (const x of southRed.slice(0, -1)) pier(S, "red", sOf(x) + (x === JOINT ? 0.45 : 0), 0.95, false);
  for (const z of eastEdges.slice(1, -1)) pier(E, "red", eOf(z), 1.0, false);
  for (const x of northRed.slice(1)) pier(N, "red", nOf(x) - (x === JOINT ? 0.45 : 0), 0.9, false);
  // The limestone band under the red section's ground-floor windows, broken at the service door
  const svc = [sOf(18.135) - 1.85, sOf(18.135) + 1.85];
  for (const [w, a, b] of [[S, sOf(JOINT) + 0.02, svc[0]], [S, svc[1], S.L - 0.5], [E, 0.5, E.L - 0.5]]) box("stone", w, a, b, 1.7, 2.2, 0, 0.17, "b");

  // Corner piers, which also close the ends of the walls
  const corner = (m, w0, w1, p) => {
    const k = 1 + w0.n[0] * w1.n[0] + w0.n[1] * w1.n[1], mit = (o) => [p[0] + (w0.n[0] + w1.n[0]) * o / k, p[1] + (w0.n[1] + w1.n[1]) * o / k], L = w0.L, P = (q, y) => [q[0], y, q[1]];
    const shaft = (mat, len, y0, y1, o) => {
      const a = (y) => w0.at(L - len, y, o), b = (y) => P(mit(o), y), c = (y) => w1.at(len, y, o), F0 = [w0.n[0], 0, w0.n[1]], F1 = [w1.n[0], 0, w1.n[1]];
      quad(mat, a(y0), b(y0), b(y1), a(y1), F0); quad(mat, b(y0), c(y0), c(y1), b(y1), F1);
      const a1 = (y) => w0.at(L - len, y, -0.3), c1 = (y) => w1.at(len, y, -0.3), e = (y) => P(mit(-0.3), y);
      quad(mat, a(y0), a1(y0), a1(y1), a(y1), [-w0.d[0], 0, -w0.d[1]]); quad(mat, c(y0), c1(y0), c1(y1), c(y1), [w1.d[0], 0, w1.d[1]]);
      quad(mat, a(y1), b(y1), e(y1), a1(y1), [0, 1, 0]); quad(mat, b(y1), c(y1), c1(y1), e(y1), [0, 1, 0]);
      quad(mat, a(y0), b(y0), e(y0), a1(y0), [0, -1, 0]); quad(mat, b(y0), c(y0), c1(y0), e(y0), [0, -1, 0]);
    };
    shaft(m, 1.0, 0, PARAPET - 0.02, 0.24);
    if (m === "red") shaft("stone", 1.08, 1.64, 2.24, 0.34); else shaft("concrete", 1.1, 0, 0.9, 0.38);
  };
  corner("tan", W, S, SW); corner("red", S, E, SE); corner("red", E, N, NE); corner("tan", N, W, NW);

  /* ---------- main roof and its decks ---------- */

  const RING = [SW, SE, NE, NW];
  plate("gravel", grow(RING, -0.3), ROOF);
  band("coping", RING, PARAPET, PARAPET + 0.14, 0.29, -0.42);
  const zS = (x) => S.at(sOf(x), 0, 0)[2], zN = (x) => N.at(nOf(x), 0, 0)[2];
  // The two sections' party wall, which crosses the roof on both sides of the penthouses
  for (const [z0, z1] of [[zN(JOINT) + 0.3, -8.8], [10.5, zS(JOINT) - 0.3]]) { block("red", JOINT - 0.17, JOINT + 0.17, ROOF, PARAPET - 0.06, z0, z1); block("coping", JOINT - 0.24, JOINT + 0.24, PARAPET - 0.06, PARAPET + 0.07, z0, z1, ""); }

  // Railings: posts about 1.5 m apart with a top and a middle rail
  const railing = (a, b, y = DECK) => {
    const w = wall(a, b), n = Math.max(1, Math.round(w.L / 1.5));
    for (let i = 0; i <= n; i++) { const s = (w.L - 0.05) * i / n; box("rail", w, s, s + 0.05, y, y + 1.02, -0.025, 0.025, "tu"); }
    for (const h of [0.5, 1.02]) box("rail", w, 0, w.L, y + h, y + h + 0.05, -0.03, 0.03, "lr");
  };
  // Decks, west to east, as [material, x0, x1]; each runs from the penthouse wall to a railing
  const southDecks = [["woodGrey", -18.4, -9.1], ["paver", -9.0, -2.9], ["woodBrown", -2.8, 4.9], ["woodGrey", 5.4, 12.8], ["paver", 12.9, 17.2], ["woodGrey", 17.3, 26.4], ["paver", 27.8, 39.1]];
  for (const [m, x0, x1] of southDecks) {
    const west = x1 < 5, out = (x) => zS(x) - (west ? 2.3 : 3.0), inn = west ? 10.4 : 9.2;
    prism(m, [[x0, out(x0)], [x1, out(x1)], [x1, inn], [x0, inn]], ROOF, DECK); railing([x0, out(x0) - 0.08], [x1, out(x1) - 0.08]);
  }
  const northDecks = [["woodBrown", -24.9, -15.2], ["paver", -15.1, -12.2], ["woodGrey", -12.1, 4.9], ["paver", 5.4, 19.9], ["green", 20.0, 20.7], ["woodBrown", 20.8, 30.5], ["paver", 30.6, 36.4]];
  for (const [m, x0, x1] of northDecks) {
    const out = (x) => zN(x) + (x1 < 5 ? 2.35 : 2.85), inn = -8.1;
    prism(m, [[x0, inn], [x1, inn], [x1, out(x1)], [x0, out(x0)]], ROOF, DECK); if (x1 - x0 > 1) railing([x1, out(x1) + 0.08], [x0, out(x0) + 0.08]);
  }
  for (const [m, z0, z1] of [["paver", -8.9, -2.8], ["woodTan", -2.7, 3.1], ["paver", 3.2, 9.1]]) { prism(m, [[36.3, z1], [39.2, z1], [39.2, z0], [36.3, z0]], ROOF, DECK); railing([39.1, z1], [39.1, z0]); }
  prism("paver", [[36.5, -9.0], [39.2, -9.0], [39.2, -11.6], [36.5, -11.6]], ROOF, DECK);
  const slantDeck = [[-31.6, 14.25], [-23.3, 14.1], [-23.3, 10.9], [-30.9, 10.9], [-35.2, 4.7], [-37.5, 5.0]];
  prism("woodTan", slantDeck, ROOF, DECK); railing([-37.4, 5.15], [-31.6, 14.15]); railing([-31.5, 14.15], [-23.4, 14.0]);
  railing([-44.6, -7.4], [-37.5, 4.85], ROOF);
  // Low rails across the gravel strip between one deck and the next, at the building's bay lines
  for (const x of [-24.6, -18.7, -12.9, -6.9, -1.0, 10.4, 15.57, 20.7, 25.83, 30.93, 36.07]) { const d = x < 5 ? 2.2 : 2.9; railing([x, zS(x) - d], [x, zS(x) - 0.4], ROOF); }
  for (const x of [-42.6, -36.8, -30.9]) railing([x, zN(x) + 0.4], [x, x < -42 ? -8.2 : -8.5], ROOF);
  for (const x of [-25, -19.1, -13.3, -7.3, -1.4, 9.8, 15, 20.2, 25.4, 30.5, 35.7]) railing([x, zN(x) + 0.4], [x, zN(x) + (x < 5 ? 2.3 : 2.8)], ROOF);
  for (const z of [9.07, 3.13, -2.67, -8.5]) railing([39.3, z], [41.2, z], ROOF);

  /* ---------- penthouses ---------- */

  const PW = [[-31, 11.2], [5.35, 10.75], [5.35, -9.05], [-42.1, -8.3], [-42, -4], [-38.3, -3.5], [-39, -1.2]], PE = [[5.35, 9.5], [36.5, 9.5], [36.3, -8.85], [5.35, -8.6]];
  // Windows and glass doors along a penthouse wall: a dark frame 6 cm proud, with panes in front of it
  const penthouseWindows = (a, b, from = 1.2) => {
    const w = wall(a, b), n = Math.floor((w.L - 2 * from + 1) / 3.05), step = (w.L - 2 * from) / n;
    for (let i = 0; i < n; i++) {
      const c = from + (i + 0.5) * step, door = i % 3 === 1, y0 = door ? DECK + 0.06 : DECK + 0.75, cols = door ? 2 : 3, hw = door ? 0.95 : 1.05;
      box("frame", w, c - hw, c + hw, y0, 26.3, 0, 0.07, "b");
      for (let k = 0; k < cols; k++) { const q = 2 * hw / cols, s = c - hw + k * q; quad(paneTone(), w.at(s + 0.06, y0 + 0.08, 0.125), w.at(s + q - 0.06, y0 + 0.08, 0.125), w.at(s + q - 0.06, 26.22, 0.125), w.at(s + 0.06, 26.22, 0.125), [w.n[0], 0, w.n[1]]); }
    }
  };
  for (const [poly, top, skip] of [[PW, 28.1, []], [PE, 27.7, [3]]]) {
    sides("stucco", poly, ROOF, top - 0.1, skip); plate("white", grow(poly, -0.1), top - 0.22); band("stuccoTrim", poly, top - 0.55, top, 0.14, -0.22);
  }
  penthouseWindows([-31, 11.2], [-23.4, 11.1], 0.8); penthouseWindows([-18.3, 11.04], [5.0, 10.76]); penthouseWindows([5.4, 9.5], [26.3, 9.5]); penthouseWindows([27.9, 9.5], [36.5, 9.5]);
  penthouseWindows([36.5, 9.5], [36.3, -8.85]); penthouseWindows([36.3, -8.85], [5.4, -8.6]); penthouseWindows([5.0, -9.045], [-42.1, -8.3]); penthouseWindows([-39, -1.2], [-31, 11.2], 1.4);
  // The part of the west penthouse that comes forward over the Huron St deck, with three skylights
  block("stucco", -23.2, -18.5, ROOF, 26.9, 10.9, 14.6, "ut"); block("white", -23.3, -18.4, 26.9, 27.1, 11.35, 14.7, "");
  for (const [x, z] of [[-21.8, 12.3], [-19.9, 12.3], [-20.8, 13.4]]) block("skylight", x - 0.4, x + 0.4, 27.1, 27.28, z - 0.4, z + 0.4);
  block("stucco", 26.55, 27.65, ROOF, 26.6, 9.3, 12.3, "ut"); block("white", 26.45, 27.75, 26.6, 26.75, 9.7, 12.4, "");
  block("stucco", 36.75, 38.85, DECK, 26.2, -11.45, -9.1, "ut"); block("white", 36.65, 38.95, 26.2, 26.36, -11.52, -8.95, "");

  /* ---------- on top: elevator houses, air handlers and rows of condensers, placed from the 2025 aerial ---------- */

  const TW = 27.88, TE = 27.48, topAt = (x) => (x < JOINT ? TW : TE);
  for (const [x0, x1, z0, z1, y] of [[-12.6, -7.2, -1.4, 3.7, 33.5], [-26.8, -23.6, -1.5, 4.1, 31.1]]) {
    block("stucco", x0, x1, TW, y - 0.2, z0, z1, "ut"); band("stuccoTrim", [[x0, z1], [x1, z1], [x1, z0], [x0, z0]], y - 0.45, y, 0.12, -0.2); plate("white", [[x0, z1], [x1, z1], [x1, z0], [x0, z0]], y - 0.2);
  }
  block("metal", -10.4, -9.0, 33.3, 34.1, -0.6, 0.6); block("dark", -10.3, -9.2, 33.3, 33.8, 1.2, 2.3);
  block("frame", -11.0, -10.1, TW, 30.0, 3.7, 3.77, "ub");      // the elevator house's roof door
  for (const [x0, x1, z0, z1, h] of [[-17.9, -16.7, 1.3, 6.7, 1.4], [21.8, 22.8, 0.8, 6.3, 1.5], [-15.3, -13.5, -3.2, -0.6, 1.2], [24.9, 26.3, -0.2, 2.0, 1.2]]) {
    const y = topAt(x0); block("metal", x0, x1, y + 0.25, y + h, z0, z1, ""); block("dark", x0 + 0.1, x1 - 0.1, y, y + 0.25, z0 + 0.1, z1 - 0.1, "ut"); block("whiteWorn", x0 + 0.2, x1 - 0.2, y + h, y + h + 0.12, z0 + 0.3, z0 + 1.3);
  }
  // [x, z of the first unit, how many, "x" or "z" for the way the row runs]
  const condensers = [[-36.1, -5.5, 3, "x"], [-32.9, -4.9, 3, "x"], [-36.2, -2.7, 4, "x"], [-32.3, -2.7, 2, "x"], [-31.3, -0.3, 3, "x"], [-31.3, 2.0, 3, "x"], [-28.6, 5.9, 3, "x"], [-24.6, 5.5, 4, "x"],
    [-19.8, -2.8, 4, "z"], [-18.3, -3.0, 4, "z"], [-13.4, 0.6, 2, "z"], [-13.5, 3.4, 4, "z"], [-4.3, -1.0, 4, "z"], [-1.5, -1.0, 4, "z"], [-4.0, -2.4, 4, "x"], [-2.6, -6.5, 4, "z"], [-1.2, -5.6, 3, "z"], [3.1, -0.5, 2, "x"], [3.1, 0.6, 2, "x"],
    [6.0, -0.5, 2, "x"], [6.0, 0.6, 2, "x"], [3.6, 2.0, 3, "z"], [9.3, -2.7, 3, "x"], [9.3, -0.9, 3, "x"], [9.3, 0.8, 3, "x"], [9.6, 4.0, 3, "x"], [15.2, -2.8, 3, "x"], [15.0, -0.8, 3, "x"], [14.7, 1.0, 3, "x"], [15.6, 3.0, 3, "x"],
    [22.8, -3.8, 3, "x"], [28.8, -5.0, 3, "z"], [22.6, -2.0, 3, "z"], [24.1, -2.6, 2, "z"], [30.4, -6.5, 6, "z"], [28.8, 0.4, 4, "z"], [31.0, 1.2, 2, "x"], [34.0, 1.0, 4, "z"]];
  for (const [x, z, n, way] of condensers) for (let i = 0; i < n; i++) {
    const cx = x + (way === "x" ? i * 0.92 : 0), cz = z + (way === "z" ? i * 0.92 : 0), y = topAt(cx);
    block("metal", cx - 0.36, cx + 0.36, y + 0.08, y + 0.85, cz - 0.36, cz + 0.36, ""); block("dark", cx - 0.27, cx + 0.27, y + 0.85, y + 0.91, cz - 0.27, cz + 0.27);
  }
  // Pipe runs that tie the rows together, and small vents
  for (const [x0, x1, z0, z1] of [[12.55, 12.67, -3.6, 4.2], [13.2, 13.32, -3.6, 2.2], [27.4, 27.5, -4.6, 2.4], [32.9, 33.0, 2.4, 4.2]]) block("dark", x0, x1, TE + 0.12, TE + 0.24, z0, z1, "");
  for (const [x, z] of [[-26.2, -4.4], [-22.0, -2.9], [-27.3, 3.5], [-20.6, 4.6], [-10.4, 5.8], [-22, 6.6], [13.2, -6.8], [31.9, -4.1], [32.0, -0.5], [25.4, 3.4], [26.8, 4.5], [32.9, 6.5]]) block("dark", x - 0.18, x + 0.18, topAt(x), topAt(x) + 0.6, z - 0.18, z + 0.18);

  /* ---------- the Huron St entrance: steel lintel, shallow vaulted canopy, planters and lanterns ---------- */

  box("steel", S, DOOR[0] - 0.25, DOOR[1] + 0.25, 4.35, 4.75, 0, 0.08, "b");
  const C0 = sOf(-11.8), C1 = sOf(-7.5), arcs = 8, OUT = 3.4, rise = (t) => 3.55 + 0.42 * (1 - (2 * t - 1) ** 2);
  for (let i = 0; i < arcs; i++) {
    const a = i / arcs, b = (i + 1) / arcs, sa = C0 + (C1 - C0) * a, sb = C0 + (C1 - C0) * b;
    quad("iron", S.at(sa, rise(a), 0.05), S.at(sb, rise(b), 0.05), S.at(sb, rise(b), OUT - 0.1), S.at(sa, rise(a), OUT - 0.1), [0, -1, 0]);
  }
  box("iron", S, C0, C1, 4.02, 4.14, 0.1, OUT);
  for (const s of [C0, C1 - 0.12]) box("iron", S, s, s + 0.12, 3.5, 4.02, 0.12, OUT, "t");
  for (const s of [C0 + 0.3, C1 - 0.3]) rod("iron", S.at(s, 4.12, OUT - 0.4), S.at(s, 5.75, 0.02), 0.05);
  for (const s of [DOOR[0] - 0.7, DOOR[1] + 0.7]) {
    box("concrete", S, s - 0.45, s + 0.45, 0, 0.9, 0.5, 1.4, "u"); box("green", S, s - 0.36, s + 0.36, 0.9, 1.6, 0.59, 1.31, "u");
    box("iron", S, s + 0.02, s + 0.1, 2.75, 2.85, 0.02, 0.3); box("blind", S, s - 0.1, s + 0.22, 2.25, 2.75, 0.2, 0.52); box("iron", S, s - 0.14, s + 0.26, 2.75, 2.87, 0.36, 0.56);
  }

  /* ---------- deck furniture and planters: assumed, in the spots where the aerial shows things on the decks ---------- */

  for (let i = 0; i < 6; i++) { const t = (i + 0.5) / 6, x = -36.3 + 5.3 * t, z = 6.0 + 7.9 * t; block("woodBrown", x - 0.3, x + 0.3, DECK, DECK + 0.45, z - 0.3, z + 0.3); block("green", x - 0.24, x + 0.24, DECK + 0.45, DECK + 0.95, z - 0.24, z + 0.24); }
  const things = [["dark", -17, 13.0, 1.2, 1.2, 0.7], ["blind", -14.4, 12.6, 1.6, 0.8, 0.45], ["white", -11.6, 12.6, 1.7, 0.8, 0.45], ["orange", -3.4, 12.4, 0.8, 1.7, 0.5], ["dark", -0.6, 12.2, 1.4, 1.0, 0.6], ["green", 6.4, 11.4, 1.3, 1.1, 0.9],
    ["white", 8.2, 11.0, 1.1, 1.6, 0.7], ["woodTan", 9.8, 11.0, 0.6, 1.8, 0.5], ["orange", 14.8, 11.6, 0.8, 0.8, 0.5], ["white", 19.4, 12.0, 1.3, 0.7, 0.6], ["woodBrown", 23.8, 10.9, 2.2, 0.8, 0.5], ["green", 31.6, 11.6, 0.8, 0.8, 1.0], ["green", 38.6, 11.6, 0.7, 0.7, 0.9],
    ["blind", 28.8, 11.8, 1.8, 0.6, 0.5], ["dark", 37.3, 7.0, 1.2, 0.7, 0.6], ["green", 38.8, 5.3, 0.4, 3.0, 0.6], ["woodBrown", -21.6, -10.2, 1.7, 0.9, 0.5], ["blind", 14.9, -10.5, 1.8, 0.9, 0.5], ["white", -3.8, -10.6, 1.2, 0.8, 0.5]];
  for (const [m, x, z, dx, dz, h] of things) block(m, x - dx / 2, x + dx / 2, DECK, DECK + h, z - dz / 2, z + dz / 2);

  /* ---------- one mesh per material ---------- */

  for (const [k, g] of Object.entries(bins)) {
    if (!g.p.length) continue;
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(g.p, 3)); geo.setAttribute("normal", new THREE.Float32BufferAttribute(g.n, 3)); geo.setAttribute("uv", new THREE.Float32BufferAttribute(g.t, 2));
    const mesh = new THREE.Mesh(geo, mats[k]); mesh.name = "500-w-huron-" + k; mesh.castShadow = mesh.receiveShadow = true; group.add(mesh);
  }
  const [ox, oz] = offsetFrom(origin); group.position.set(ox, 0, oz);
  return group;
}
