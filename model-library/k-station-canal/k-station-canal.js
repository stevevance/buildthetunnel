/*
 * K Station on Canal: two apartment towers on the west side of N Canal St, Fulton River District, Chicago.
 *   - Left Bank at K Station, 300 N Canal St: 36 floors, 366 ft, finished 2006. Solomon Cordwell Buenz (design architect) with
 *     DeStefano + Partners (architect of record).
 *   - Cassidy on Canal, 350 N Canal St (also 344 N Canal St): 33 stories, 355 ft, finished 2024. Solomon Cordwell Buenz.
 *
 * Neither lot reaches the Chicago River: Riverbend and Fulton House stand between them and the water, so no riverwalk is drawn.
 *
 * Measured: the plans (OpenStreetMap); the setbacks, roofs and decks (Cook County 2025 orthophoto, about 0.3 m, corrected for the
 *   lean of the towers in the picture).
 * Published: the heights of both towers and of their top floors (Skyscraper Center). No LiDAR: the State's server did not answer.
 * Scaled from a photo of Left Bank and SCB's renderings of Cassidy: floor heights, window bays, the steps at the tops.
 * Assumed: podium heights (about 1 m either way), Left Bank's north-west and west windows, planting, furniture, rooftop units.
 *
 * Replaces OpenStreetMap ways 149372289 and 149372282 (Left Bank and its tower part), 1259062071 and 1259062072 (Cassidy on Canal
 * and its tower part).
 * About 38,400 triangles, 6 materials. Sources and notes: model-library/k-station-canal/k-station-canal.md.
 *
 *   import { buildKStationCanal } from "./k-station-canal.js";
 *   scene.add(buildKStationCanal({ THREE, origin }));
 * Local meters: x east, z south, y up. Needs a DOM with <canvas>.
 */
export const K_STATION_CANAL_CENTRE = [-87.64038, 41.8878];
const [LON0, LAT0] = K_STATION_CANAL_CENTRE;
const MX = 111320 * Math.cos(LAT0 * Math.PI / 180), MZ = 111070;
const lonLat = (x, z) => [+(LON0 + x / MX).toFixed(6), +(LAT0 - z / MZ).toFixed(6)];
// how far the model reaches, trees and entrance court included: [west, south, east, north]
export const K_STATION_CANAL_BBOX = [...lonLat(-21.2, 100), ...lonLat(33.4, -75.8)];
// a function from [lon, lat] to local meters round the given origin
const local = ([lon0, lat0]) => { const k = 111320 * Math.cos(lat0 * Math.PI / 180); return (lon, lat) => [(lon - lon0) * k, (lat0 - lat) * MZ]; };

// OpenStreetMap's outlines, in meters from the center
const LEFT_BANK = [[-18.94, 8.99], [-13.14, 8.84], [-13.22, 5.78], [-6.75, 5.62], [-6.68, 8.26], [-0.93, 8.12], [-0.85, 11.42], [4.29, 11.3], [4.45, 17.56], [11.23, 17.39], [11.39, 24.1], [17.6, 24.01], [17.93, 46.72], [17.97, 48.78], [26.58, 48.57], [27.1, 65.4], [-2.27, 95.62], [-17.02, 95.79], [-17.75, 80.83]];
const CASSIDY = [[-19.53, -32.9], [-19.96, -48.83], [-20.63, -69.94], [-20.63, -75.41], [15.26, -74.68], [15.6, -60.79], [25.1, -57.31], [25.77, -35.92], [22.8, -33.88], [16.28, -36.24], [16.69, -26.78], [-16.24, -27.59], [-16.33, -31.46]];

/** The basemap buildings this model replaces, as closed rings [x, z, x, z, ...] of local meters round origin. */
export function kStationCanalBuildingFootprints(origin = K_STATION_CANAL_CENTRE) {
  const L = local(origin);
  return [LEFT_BANK, CASSIDY].map((r) => [...r, r[0]].flatMap(([x, z]) => L(LON0 + x / MX, LAT0 - z / MZ)));
}
export const kStationCanalSite = kStationCanalBuildingFootprints;

const mix = (A, B, t) => [A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t];

export function buildKStationCanal({ THREE, origin = K_STATION_CANAL_CENTRE }) {
  const g = new THREE.Group(), [ox, oz] = local(origin)(LON0, LAT0);
  g.name = "k-station-canal";
  g.position.set(ox, 0, oz);
  let seed = 41;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };   // the same on every build
  const pick = (a) => a[Math.floor(rnd() * a.length)];

  // ======== textures, near white so the vertex colors tint them ========
  const tex = (n, draw) => {
    const cv = document.createElement("canvas"); cv.width = cv.height = n; draw(cv.getContext("2d"), n);
    const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; return t;
  };
  const speckle = (c, n, count, lo, a) => { for (let i = 0; i < count; i++) { const v = lo + Math.floor(rnd() * (255 - lo)); c.fillStyle = "rgba(" + v + "," + v + "," + v + "," + a + ")"; c.fillRect(rnd() * n, rnd() * n, 1 + rnd() * 3, 1 + rnd() * 3); } };
  // precast panels: four floors square, with joints and faint rain streaks
  const precast = tex(512, (c, n) => {
    c.fillStyle = "#f1efec"; c.fillRect(0, 0, n, n); speckle(c, n, 5000, 205, 0.45);
    for (let i = 0; i < 60; i++) { c.fillStyle = "rgba(95,85,72," + (0.02 + rnd() * 0.05).toFixed(3) + ")"; c.fillRect(rnd() * n, rnd() * n, 2 + rnd() * 6, 30 + rnd() * 130); }
    c.fillStyle = "rgba(90,82,72,0.42)"; for (let i = 0; i < 4; i++) { c.fillRect(0, i * n / 4, n, 2); c.fillRect(i * n / 4, 0, 1.5, n); }
  });
  // roofing: pale strips with worn streaks
  const roofing = tex(512, (c, n) => {
    c.fillStyle = "#f0efec"; c.fillRect(0, 0, n, n);
    for (let i = 0; i < 10; i++) { const v = 224 + Math.round(rnd() * 26); c.fillStyle = "rgb(" + v + "," + v + "," + (v - 2) + ")"; c.fillRect(i * n / 10, 0, n / 10, n); c.fillStyle = "rgba(110,108,102,0.35)"; c.fillRect(i * n / 10, 0, 1.6, n); }
    for (let i = 0; i < 170; i++) { c.fillStyle = "rgba(105,100,92," + (0.03 + rnd() * 0.09).toFixed(3) + ")"; c.fillRect(rnd() * n, rnd() * n, 2 + rnd() * 6, 10 + rnd() * 70); }
  });
  const grain = tex(256, (c, n) => { c.fillStyle = "#ececec"; c.fillRect(0, 0, n, n); speckle(c, n, 7000, 165, 0.55); });

  // ======== geometry, gathered into one mesh for each material ========
  const std = (o) => new THREE.MeshStandardMaterial({ vertexColors: true, metalness: 0, ...o });
  const mats = {
    precast: std({ map: precast, roughness: 0.92 }), paint: std({ roughness: 0.8 }), glass: std({ roughness: 0.5, metalness: 0.12 }),
    rail: std({ roughness: 0.6, side: THREE.DoubleSide }), roof: std({ map: roofing, roughness: 0.93 }), ground: std({ map: grain, roughness: 0.95 }),
  };
  const TILE = { precast: 11.34, paint: 1, glass: 1, rail: 1, roof: 12, ground: 5 };
  const bins = Object.fromEntries(Object.keys(mats).map((k) => [k, { p: [], n: [], t: [], c: [] }]));
  const cache = {};
  const rgb = (hex) => cache[hex] || (cache[hex] = new THREE.Color(hex).toArray());
  // a flat convex polygon facing n; its winding is put right here
  const poly = (bin, pts, n, hex) => {
    const O = bins[bin], T = TILE[bin], [a, b, c] = pts, col = rgb(hex);
    const e = b.map((v, i) => v - a[i]), f = c.map((v, i) => v - a[i]);
    const dot = (e[1] * f[2] - e[2] * f[1]) * n[0] + (e[2] * f[0] - e[0] * f[2]) * n[1] + (e[0] * f[1] - e[1] * f[0]) * n[2];
    for (let i = 1; i < pts.length - 1; i++) for (const q of dot > 0 ? [a, pts[i], pts[i + 1]] : [a, pts[i + 1], pts[i]]) {
      O.p.push(...q); O.n.push(...n); O.c.push(...col);
      if (Math.abs(n[1]) > 0.7) O.t.push(q[0] / T, q[2] / T); else O.t.push((q[0] * -n[2] + q[2] * n[0]) / T, (q[1] - 5.1) / T);
    }
  };
  // a flat floor or roof of any shape at height y
  const flat = (bin, ring, y, hex, up = 1) => {
    const V = ring.map(([x, z]) => new THREE.Vector2(x, z));
    for (const t of THREE.ShapeUtils.triangulateShape(V, [])) poly(bin, t.map((i) => [ring[i][0], y, ring[i][1]]), [0, up, 0], hex);
  };
  const sign = (r) => Math.sign(r.reduce((s, [x, z], i) => { const [u, v] = r[(i + 1) % r.length]; return s + x * v - u * z; }, 0));
  // a ring moved inward by d, corners mitered
  const inset = (r, d) => {
    const s = sign(r), m = r.length;
    return r.map((P, i) => {
      const A = r[(i + m - 1) % m], B = r[(i + 1) % m], u = [P[0] - A[0], P[1] - A[1]], v = [B[0] - P[0], B[1] - P[1]], lu = Math.hypot(...u), lv = Math.hypot(...v);
      const n1 = [-u[1] / lu * s, u[0] / lu * s], n2 = [-v[1] / lv * s, v[0] / lv * s], k = d / (1 + n1[0] * n2[0] + n1[1] * n2[1]);
      return [P[0] + (n1[0] + n2[0]) * k, P[1] + (n1[1] + n2[1]) * k];
    });
  };
  // the walls of a ring: s along each from its first corner, y up, o outward; k0 and k1 carry a layer round the corners
  const frames = (r) => {
    const s = sign(r), m = r.length, D = r.map((A, i) => { const B = r[(i + 1) % m], l = Math.hypot(B[0] - A[0], B[1] - A[1]); return [(B[0] - A[0]) / l, (B[1] - A[1]) / l, l]; });
    const turn = (a, b) => Math.tan(Math.atan2(a[0] * b[1] - a[1] * b[0], a[0] * b[0] + a[1] * b[1]) * s / 2);
    return r.map((A, i) => {
      const d = D[i], n = [d[1] * s, -d[0] * s];
      return { len: d[2], d, n, N: [n[0], 0, n[1]], k0: turn(D[(i + m - 1) % m], d), k1: turn(d, D[(i + 1) % m]), at: (t, y, o) => [A[0] + d[0] * t + n[0] * o, y, A[1] + d[1] * t + n[1] * o] };
    });
  };
  // a flat rectangle on a wall
  const face = (F, bin, s0, s1, y0, y1, o, hex) => poly(bin, [F.at(s0, y0, o), F.at(s1, y0, o), F.at(s1, y1, o), F.at(s0, y1, o)], F.N, hex);
  // a band standing out from a wall by "out"; ends that touch a corner are carried round it, the others are closed
  const band = (F, bin, s0, s1, y0, y1, out, hex, { from = 0, under = true, top = true } = {}) => {
    const a = s0 < 0.01, b = s1 > F.len - 0.01, S0 = (o) => a ? -o * F.k0 : s0, S1 = (o) => b ? F.len + o * F.k1 : s1;
    poly(bin, [F.at(S0(out), y0, out), F.at(S1(out), y0, out), F.at(S1(out), y1, out), F.at(S0(out), y1, out)], F.N, hex);
    for (const [y, u, on] of [[y1, 1, top], [y0, -1, under]]) if (on) poly(bin, [F.at(S0(from), y, from), F.at(S1(from), y, from), F.at(S1(out), y, out), F.at(S0(out), y, out)], [0, u, 0], hex);
    for (const [s, k, on] of [[s0, -1, !a], [s1, 1, !b]]) if (on) poly(bin, [F.at(s, y0, from), F.at(s, y1, from), F.at(s, y1, out), F.at(s, y0, out)], [F.d[0] * k, 0, F.d[1] * k], hex);
  };
  // a parapet round a ring: outer face, top and inner face
  const parapet = (r, y0, y1, th, bin, hex, out = 0) => {
    const O = out ? inset(r, -out) : r, I = inset(r, th), s = sign(r);
    r.forEach((_, i) => {
      const j = (i + 1) % r.length, d = [r[j][0] - r[i][0], r[j][1] - r[i][1]], l = Math.hypot(...d), n = [d[1] / l * s, 0, -d[0] / l * s];
      poly(bin, [[O[i][0], y0, O[i][1]], [O[j][0], y0, O[j][1]], [O[j][0], y1, O[j][1]], [O[i][0], y1, O[i][1]]], n, hex);
      poly(bin, [[I[i][0], y0, I[i][1]], [I[j][0], y0, I[j][1]], [I[j][0], y1, I[j][1]], [I[i][0], y1, I[i][1]]], [-n[0], 0, -n[2]], hex);
      poly(bin, [[O[i][0], y1, O[i][1]], [O[j][0], y1, O[j][1]], [I[j][0], y1, I[j][1]], [I[i][0], y1, I[i][1]]], [0, 1, 0], hex);
    });
  };
  // a solid with straight walls on any ring
  const prism = (r, y0, y1, bin, hex, topBin = bin, topHex = hex) => { for (const F of frames(r)) face(F, bin, 0, F.len, y0, y1, 0, hex); flat(topBin, r, y1, topHex); };
  // a rectangle from its middle, sizes and heading (degrees, clockwise from east as seen on a map)
  const rect = (x, z, w, d, deg = 0) => { const c = Math.cos(deg * Math.PI / 180), s = Math.sin(deg * Math.PI / 180); return [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([i, j]) => [x + i * w / 2 * c - j * d / 2 * s, z + i * w / 2 * s + j * d / 2 * c]); };
  const box = (x, z, w, d, y0, y1, bin, hex, deg = 0, topHex = hex) => prism(rect(x, z, w, d, deg), y0, y1, bin, hex, bin, topHex);
  // a straight steel member between two points
  const beam = (A, B, w, hex) => {
    const d = [B[0] - A[0], B[1] - A[1], B[2] - A[2]], l = Math.hypot(...d), u = d.map((v) => v / l);
    const h = Math.hypot(u[0], u[2]), a = h > 0.05 ? [u[2] / h, 0, -u[0] / h] : [1, 0, 0], b = [u[1] * a[2] - u[2] * a[1], u[2] * a[0] - u[0] * a[2], u[0] * a[1] - u[1] * a[0]];
    const P = (Q, i, j) => Q.map((v, k) => v + (a[k] * i + b[k] * j) * w / 2);
    for (const [n, q] of [[a, [[1, -1], [1, 1]]], [a.map((v) => -v), [[-1, -1], [-1, 1]]], [b, [[-1, 1], [1, 1]]], [b.map((v) => -v), [[-1, -1], [1, -1]]]]) poly("paint", [P(A, ...q[0]), P(A, ...q[1]), P(B, ...q[1]), P(B, ...q[0])], n, hex);
  };
  const disc = (x, z, r, y, hex, bin = "paint", n = 10) => flat(bin, Array.from({ length: n }, (_, i) => [x + r * Math.cos(i / n * 2 * Math.PI), z + r * Math.sin(i / n * 2 * Math.PI)]), y, hex);
  const drum = (x, z, r, y0, y1, hex, topHex = hex, n = 10) => prism(Array.from({ length: n }, (_, i) => [x + r * Math.cos(i / n * 2 * Math.PI), z + r * Math.sin(i / n * 2 * Math.PI)]), y0, y1, "paint", hex, "paint", topHex);
  // leaves: a dented ball
  const LEAF = ["#6f8f52", "#7a985a", "#658349", "#86a162"];
  const ball = (x, y, z, rx, ry, hex, detail = 0) => {
    const G = new THREE.IcosahedronGeometry(1, detail), a = G.attributes.position, O = bins.ground, col = rgb(hex), jig = {};
    for (let i = 0; i < a.count; i++) {
      const v = [a.getX(i), a.getY(i), a.getZ(i)], key = v.map((q) => q.toFixed(2)).join(), k = jig[key] || (jig[key] = 0.84 + rnd() * 0.3);
      O.p.push(x + v[0] * rx * k, y + v[1] * ry * k, z + v[2] * rx * k); O.n.push(...v); O.t.push(v[0] * rx / 3 + 0.5, v[2] * rx / 3 + v[1]);
      const sh = 0.72 + 0.28 * (v[1] + 1) / 2; O.c.push(col[0] * sh, col[1] * sh, col[2] * sh);
    }
  };
  const tree = (x, z, r, y0, h) => { drum(x, z, 0.2, y0, y0 + h * 0.5, "#6a5a4a", "#6a5a4a", 6); ball(x, y0 + h * 0.62, z, r, h * 0.36, pick(LEAF), 1); ball(x + r * 0.35, y0 + h * 0.76, z - r * 0.25, r * 0.66, h * 0.25, pick(LEAF), 1); };
  const shrub = (x, z, r, y) => ball(x, y + r * 0.45, z, r, r * 0.8, pick(LEAF));
  // shrubs along a line
  const hedge = (A, B, n, r, y) => { for (let i = 0; i < n; i++) { const [x, z] = mix(A, B, (i + 0.5) / n); shrub(x + (rnd() - 0.5) * r, z + (rnd() - 0.5) * r, r * (0.8 + rnd() * 0.45), y); } };

  // ================================================================
  // Left Bank at K Station
  // ================================================================
  {
    const STONE = "#d8cdbf", FRAME = "#c3c8c4", GLASS = ["#5b7f7c", "#4a6b6c", "#6f938d", "#3f5a5e", "#86a69e", "#567476"], STEEL = "#71818d", METAL = "#cdd2d3";
    const LOBBY = 5.1, H = 2.835, TOP36 = LOBBY + 34 * H, DECK = 15;           // top floor's slab at 101.5 m (333 ft)
    const levels = [0, ...Array.from({ length: 35 }, (_, i) => LOBBY + i * H)];
    const W = [-17.75, 80.83], N1 = [13.93, 48.88], N2 = [26.58, 48.57], E = [27.1, 65.4], S2 = [-2.27, 95.62], S1 = [-17.02, 95.79];
    const A = mix(S2, E, 0.355), B = [A[0], A[1] - 4.3], C = [B[0] + 4.18, B[1] - 4.3], Dn = [mix(S2, E, (S2[1] - C[1]) / (S2[1] - E[1]))[0], C[1]];
    const ring = [W, N1, N2, E, Dn, C, B, A, S2, S1];

    /*
     * One wall: glass behind, precast floor bands in front of it, and piers a little farther out between the openings.
     * openings are [start, end] in meters along the wall.
     */
    const wall = (F, ys, openings, { below = 0.26, above = 0.38, cap = true } = {}) => {
      const L = F.len;
      openings = openings.filter(([a, b]) => b - a > 0.4).sort((a, b) => a[0] - b[0]);
      for (let i = 0; i < ys.length - 1; i++) {
        const lobby = ys[i] === 0, y0 = lobby ? 0 : ys[i] - (i ? below : 0), y1 = lobby ? 0.35 : ys[i] + above;
        band(F, "precast", 0, L, y0, y1, 0.2, STONE);
        for (const [a, b] of openings) {
          const gy0 = y1, gy1 = ys[i + 1] - below, n = Math.max(1, Math.round((b - a) / 1.6));
          for (let j = 0; j < n; j++) face(F, "glass", a + (b - a) * j / n, a + (b - a) * (j + 1) / n, gy0, gy1, 0, pick(GLASS));
          face(F, "paint", a, b, lobby ? 3.2 : gy0 + 0.55, lobby ? 3.3 : gy0 + 0.62, 0.06, FRAME);
        }
      }
      if (cap) band(F, "precast", 0, L, ys[ys.length - 1] - below, ys[ys.length - 1], 0.2, STONE);
      const bot = ys[0], top = ys[ys.length - 1];
      let s = 0;
      for (const [a, b] of [...openings, [L, L]]) { if (a - s > 0.05) band(F, "precast", s, a, bot, top, 0.28, STONE, { under: false, top: false }); s = b; }
      for (const [a, b] of openings) { const n = Math.max(1, Math.round((b - a) / 1.6)); for (let j = 1; j < n; j++) { const m = a + (b - a) * j / n; face(F, "paint", m - 0.05, m + 0.05, bot, top, 0.1, FRAME); } }
    };
    // glass at both corners and single windows between, for the short sides
    const shortSide = (L, n, c = 2.9) => { const o = [[0.15, c], [L - c, L - 0.15]], w = L - 2 * c; for (let i = 0; i < n; i++) { const m = c + w * (i + 0.5) / n; o.push([m - 0.72, m + 0.72]); } return o; };
    const half = [[0.15, 3.3], [4.4, 5.8], [7.1, 10.1], [11.4, 12.9]];
    const F = frames(ring), flip = (o, L) => o.map(([a, b]) => [L - b, L - a]);
    const NWB = [9.4, 16.5, 28.5, 35.6];
    const nw = [[0.15, 3.3], [5.2, 6.6], ...NWB.map((s) => [s - 1.5, s + 1.5]), [12.2, 13.7], [19.7, 21.1], [23.9, 25.3], [31.3, 32.8], [38.4, 39.8], [F[0].len - 3.3, F[0].len - 0.15]];
    const up = levels.slice(4);                                                 // the north-west wall starts just under the deck
    wall(F[0], up, nw);
    wall(F[1], levels, shortSide(F[1].len, 2)); wall(F[2], levels, shortSide(F[2].len, 3));
    wall(F[3], levels, half); wall(F[7], levels, flip(half, F[7].len));
    wall(F[4], levels, [[0.3, F[4].len - 0.3]]); wall(F[6], levels, [[0.3, F[6].len - 0.3]]);
    wall(F[5], levels, [[1, 2.4], [3.6, 5]]);
    wall(F[8], levels, shortSide(F[8].len, 3)); wall(F[9], levels, shortSide(F[9].len, 3));

    // balconies: six-sided slabs with glass rails
    const balcony = (f, s, y) => {
      const o = [[-1.75, 0.2], [-1.15, 1.45], [1.15, 1.45], [1.75, 0.2]], P = (i, h) => f.at(s + o[i][0], y + h, o[i][1]);
      poly("paint", [0, 1, 2, 3].map((i) => P(i, 0)), [0, 1, 0], "#cfc7ba"); poly("paint", [0, 1, 2, 3].map((i) => P(i, -0.22)), [0, -1, 0], "#b5ac9e");
      for (let i = 0; i < 3; i++) {
        const a = P(i, 0), b = P(i + 1, 0), l = Math.hypot(b[0] - a[0], b[2] - a[2]); let n = [(b[2] - a[2]) / l, 0, -(b[0] - a[0]) / l]; if (n[0] * f.n[0] + n[2] * f.n[1] < 0) n = n.map((v) => -v);
        poly("paint", [P(i, -0.22), P(i + 1, -0.22), P(i + 1, 0), P(i, 0)], n, "#d8d0c3");
        const q = (Q, h) => [Q[0] - n[0] * 0.06, Q[1] + h, Q[2] - n[2] * 0.06];
        poly("rail", [q(a, 0.08), q(b, 0.08), q(b, 0.98), q(a, 0.98)], n, "#7f9a97"); poly("rail", [q(a, 0.98), q(b, 0.98), q(b, 1.08), q(a, 1.08)], n, "#e3e5e2");
      }
    };
    for (let i = 5; i < 35; i++) { for (const s of NWB) balcony(F[0], s, levels[i]); balcony(F[3], 8.6, levels[i]); balcony(F[7], F[7].len - 8.6, levels[i]); }

    // the top floor, flush on the long sides and set back about 2.7 m on the short ones
    const on = (P, Q, d) => mix(P, Q, d / Math.hypot(Q[0] - P[0], Q[1] - P[1]));
    const t0 = on(W, N1, 3.8), t1 = on(N1, W, 5.2), t3 = on(E, S2, 3.4), t4 = on(S2, E, 2.6);
    const up2 = [t0, t1, [24.05, 51.4], t3, Dn, C, B, A, t4, [-14.9, 93.2]];
    flat("roof", ring, TOP36, "#c9cac7");
    frames(up2).forEach((f) => wall(f, [TOP36, 104.6], f.len < 5 ? [[0.3, f.len - 0.3]] : f.len < 7 ? [[1, 2.4], [3.6, 5]] : shortSide(f.len, Math.max(2, Math.round((f.len - 6) / 3)))));
    flat("roof", up2, 104.6, "#dfe0dd");
    parapet(up2, 104.6, 105.3, 0.3, "precast", STONE, 0.2);
    // the terrace's parapet, on the short sides and round the corners
    const low = (f, a, b) => { band(f, "precast", a, b, TOP36, TOP36 + 0.95, 0.2, STONE, { from: -0.15, under: false }); face({ ...f, N: [-f.N[0], 0, -f.N[2]] }, "precast", a, b, TOP36, TOP36 + 0.95, -0.15, STONE); };
    low(F[1], 0, F[1].len); low(F[2], 0, F[2].len); low(F[8], 0, F[8].len); low(F[9], 0, F[9].len);
    low(F[0], 0, 3.7); low(F[0], F[0].len - 5.1, F[0].len); low(F[3], 0, 3.3); low(F[7], F[7].len - 2.5, F[7].len);

    // the mechanical floor, traced from the aerial: p turns its picture's pixels into meters, less the lean of the roof
    const p = ([x, y]) => [x / 20 - 28.1, y / 20 - 1.1];
    const PH = 107.9;
    const sw = [[285, 1605], [292, 1790], [355, 1852], [530, 1842], [580, 1785], [500, 1700], [588, 1612], [505, 1530], [440, 1580], [383, 1510]].map(p);
    const ne = [[690, 1195], [768, 1098], [948, 1094], [1016, 1152], [1016, 1338], [962, 1385], [875, 1300], [800, 1385], [700, 1322], [742, 1250]].map(p);
    for (const r of [sw, ne]) {
      frames(r).forEach((f) => { face(f, "paint", 0, f.len, 104.6, PH, 0, METAL); for (let s = 1.5; s < f.len - 0.4; s += 1.5) face(f, "paint", s, s + 0.07, 104.6, PH, 0.05, "#a9b0b2"); });
      flat("roof", r, PH - 0.35, "#e4e5e3"); parapet(r, PH - 0.35, PH + 0.1, 0.25, "paint", "#e8eae9", 0.06);
    }
    const core = [[515, 1530], [715, 1335], [796, 1400], [590, 1608]].map(p);
    prism(core, 104.6, 108.6, "paint", "#c3c9ca", "roof", "#e9e9e6"); parapet(core, 108.6, 108.85, 0.2, "paint", "#eceeed", 0.06);
    box(...p([658, 1470]), 2, 1.6, 108.6, 109.9, "paint", "#e6e6e2", 45);
    // the steel frame round and over the middle, to 366 ft
    const hex = [[505, 1530], [505, 1415], [595, 1325], [700, 1318], [803, 1402], [798, 1525], [715, 1612], [588, 1615]].map(p), FT = 111.25;
    hex.forEach((a, i) => {
      const b = hex[(i + 1) % hex.length], up3 = ([x, z], y) => [x, y, z];
      beam(up3(a, 104.6), up3(a, 111.4), 0.3, STEEL); beam(up3(a, FT), up3(b, FT), 0.28, STEEL); beam(up3(a, 108.9), up3(b, 108.9), 0.2, STEEL); beam(up3(a, 108.9), up3(b, FT), 0.14, STEEL); beam(up3(b, 108.9), up3(a, FT), 0.14, STEEL);
    });
    for (const [i, j] of [[0, 7], [1, 6], [2, 5], [3, 4], [1, 7], [2, 6], [3, 5]]) if (Math.abs(i - j) > 1 && !(i === 0 && j === 7)) beam([hex[i][0], FT - 0.3, hex[i][1]], [hex[j][0], FT - 0.3, hex[j][1]], 0.18, STEEL);
    // two rows of condenser fans in the long well, and small units in the wells and on the roofs
    const fans = (a, b, n) => { const m = p(mix(a, b, 0.5)), l = Math.hypot(b[0] - a[0], b[1] - a[1]) / 20; box(...m, l + 1.1, 2.7, 104.65, 106.3, "paint", "#b9beb9", -46); for (let i = 0; i < n; i++) for (const o of [-13, 13]) { const [x, y] = mix(a, b, (i + 0.5) / n); disc(...p([x + o * 0.72, y + o * 0.7]), 0.47, 106.38, "#2c3338"); } };
    fans([575, 1690], [690, 1570], 8); fans([745, 1510], [872, 1385], 8);
    for (const [x, y, w, d, k] of [[905, 1362, 2.2, 1.4, 1.5], [558, 1735, 2.2, 1.4, 1.5], [702, 1262, 2.2, 1.5, 1.6], [464, 1500, 2.2, 1.5, 1.6]]) box(...p([x, y]), w, d, 104.65, 104.65 + k + 0.3, "paint", "#8fb0c4", -45, "#c4d4dc");
    for (const [x, y, r] of [[955, 1192, 0.6], [963, 1312, 0.6], [340, 1602, 0.45], [316, 1626, 0.45], [425, 1625, 0.5]]) drum(...p([x, y]), r, PH - 0.35, PH + 0.6, "#e9e9e5");
    for (const [x, y, w, d] of [[372, 1745, 3, 1.6], [408, 1720, 1.3, 1.5], [375, 1550, 1, 1]]) box(...p([x, y]), w, d, PH - 0.35, PH + 0.75, "paint", "#b7bcba", 32);

    // ---- the garage and amenity deck ----
    const TAN = "#c4b297", podium = [...LEFT_BANK.slice(0, 13), N1, W];
    frames(podium).forEach((f, i) => {
      if (i === 13 || i === 12) return;                                         // these edges meet the tower
      face(f, "paint", 0, f.len, 0, DECK, 0, "#3a3a37");
      for (const [a, b] of [[0, 2.6], [4.1, 6.2], [7.7, 9.8], [11.3, 13.4], [14.5, 16.1]]) band(f, "precast", 0, f.len, a, b, 0.2, TAN);
      const n = Math.max(1, Math.round(f.len / 5.4)); for (let j = 0; j <= n; j++) { const s = f.len * j / n; band(f, "precast", Math.max(0, s - 0.45), Math.min(f.len, s + 0.45), 0, 15.9, 0.28, TAN, { under: false, top: false }); }
    });
    flat("roof", podium, DECK - 0.2, "#d3cfc4");
    parapet(podium, DECK - 0.2, 16.15, 0.25, "precast", TAN, 0.13);
    // ivy: wavy sheets on the west side and on the steps of the north-east side
    const ivy = (f, a, b, lo, hi) => {
      const n = Math.max(3, Math.round((b - a) / 1.1)); const high = (i) => Math.min(hi, lo * 0.45 + (hi - lo * 0.45) * Math.pow(Math.sin(Math.PI * (i + 0.35) / (n + 0.7)), 0.6) - rnd() * 1.6); let h0 = high(0);
      for (let i = 0; i < n; i++) { const h1 = high(i + 1), s0 = a + (b - a) * i / n, s1 = a + (b - a) * (i + 1) / n; poly("ground", [f.at(s0, 0.1, 0.36), f.at(s1, 0.1, 0.36), f.at(s1, h1, 0.36), f.at(s0, h0, 0.36)], f.N, pick(LEAF)); ball(...f.at((s0 + s1) / 2, (h0 + h1) / 2 - 0.5, 0.2), 0.8, 0.8, pick(LEAF)); if (i % 2) ball(...f.at(s1, h1 * 0.5, 0.15), 0.8, 1.3, pick(LEAF)); h0 = h1; }
    };
    const pf = frames(podium);
    for (const i of [5, 6, 7, 8, 9, 10]) ivy(pf[i], 0.3, pf[i].len - 0.3, 7, 15.6); ivy(pf[11], 0.4, 9, 7, 15.6); ivy(pf[11], 11.5, 20, 5, 13); for (const [a, b] of [[4, 13], [17, 22], [27, 38], [43, 47]]) ivy(pf[14], a, b, 5, 14.5);
    // deck pictures: q turns pixels into meters, less the smaller lean at deck height
    const q = ([x, y]) => [x / 20 - 26.7, y / 20 - 1.3], Q = (...r) => r.map(q), y = DECK;
    const LAWN = "#7f9a55", BED = "#5d6f42", PAVE = "#cfc7b8", WOOD = "#9a8a76";
    // the garage's roof slab: wall between it and the garden, stair and ramp walls (no cars, no stripes)
    prism(Q([182, 652], [892, 640], [892, 654], [182, 666]), DECK - 0.2, 16.15, "precast", TAN);
    box(...q([480, 530]), 7, 1.5, DECK - 0.2, 16.6, "precast", TAN, 0, "#a9a08f"); box(...q([522, 595]), 1.9, 5.6, DECK - 0.2, 17.4, "precast", TAN, 0, "#bdb6a8");
    box(...q([340, 168]), 5.4, 2.6, DECK - 0.2, 17.6, "precast", TAN, -1.4, "#dcd9d0");
    // the garden
    const garden = Q([184, 668], [890, 656], [898, 990], [815, 990], [205, 1608]); flat("ground", garden, y, "#b9b1a0");
    flat("ground", Q([188, 672], [490, 668], [550, 945], [450, 1010], [290, 975], [240, 900]), y + 0.12, LAWN);
    flat("ground", Q([188, 745], [225, 760], [240, 900], [290, 975], [280, 1060], [325, 1130], [262, 1190], [250, 1290], [340, 1340], [385, 1415], [290, 1510], [212, 1440], [200, 1300]), y + 0.1, BED);
    flat("ground", Q([545, 664], [780, 660], [775, 700], [590, 720], [570, 712]), y + 0.1, LAWN); flat("ground", Q([780, 665], [890, 662], [897, 985], [820, 985], [690, 1095], [640, 1000], [838, 925], [845, 830]), y + 0.1, BED);
    // walk and terrace
    flat("ground", Q([498, 668], [538, 668], [545, 700], [590, 745], [830, 800], [845, 915], [636, 995], [682, 1108], [390, 1408], [275, 1240], [430, 1105], [425, 1095], [550, 945]), y + 0.2, PAVE);
    flat("ground", Q([290, 980], [368, 985], [365, 1040], [425, 1090], [330, 1150], [280, 1060]), y + 0.24, WOOD);
    // raised beds, pergola and outdoor kitchen, the sunken planter, two fire-pit nooks
    for (const [a, b, w, d] of [[628, 885, 1.5, 4.4], [703, 850, 1.7, 3.2], [738, 885, 1.8, 1.3]]) { box(...q([a, b]), w, d, y, y + 0.7, "paint", "#8a7a66", 0, BED); hedge(q([a, b - d * 7]), q([a, b + d * 7]), 4, 0.6, y + 0.7); }
    flat("ground", Q([645, 820], [690, 820], [690, 925], [645, 925]), y + 0.28, WOOD);
    for (let i = 0; i < 8; i++) box(...q([585 + i * 9, 745 - i * 2.5]), 0.14, 2.2, y + 2.6, y + 2.78, "paint", "#6c5f52", -15); for (const c of [[585, 728], [585, 765], [650, 708], [650, 748]]) box(...q(c), 0.16, 0.16, y, y + 2.6, "paint", "#6c5f52");
    box(...q([700, 718]), 4.4, 1, y, y + 1.05, "paint", "#b7ae9f", -15, "#dedbd3");
    const well = Q([562, 1042], [628, 1105], [552, 1155], [500, 1105]); prism(well, y, y + 0.65, "paint", "#efece4", "ground", BED); tree(...q([560, 1100]), 1.3, y + 0.5, 3.6);
    for (const [a, b] of [[308, 1178], [290, 1312]]) { box(...q([a, b]), 3.9, 3.9, y + 0.05, y + 0.6, "paint", "#e4e0d6", 32); box(...q([a, b]), 2.5, 2.5, y + 0.1, y + 0.68, "paint", "#55504a", 32); }
    for (const c of [[443, 1172], [510, 1205], [374, 1240], [465, 1268], [652, 803], [340, 1085]]) { drum(...q(c), 0.55, y + 0.2, y + 0.95, "#4d4c49", "#5c5b57", 8); for (let i = 0; i < 4; i++) { const [x, z] = q(c), a = i * Math.PI / 2 + 0.5; box(x + 1.05 * Math.cos(a), z + 1.05 * Math.sin(a), 0.45, 0.45, y + 0.2, y + 0.65, "paint", "#4d4c49"); } }
    hedge(q([215, 1310]), q([290, 1480]), 9, 1.1, y); hedge(q([205, 800]), q([215, 1240]), 12, 0.7, y); hedge(q([860, 690]), q([868, 960]), 10, 1.2, y); hedge(q([700, 1060]), q([800, 990]), 5, 0.8, y); hedge(q([600, 690]), q([760, 680]), 5, 0.7, y);
    tree(...q([850, 730]), 1.8, y, 4.6); tree(...q([858, 850]), 1.7, y, 4.4); tree(...q([245, 1400]), 1.6, y, 4.2);

    // ---- the entrance court on Canal and Fulton, the canopy, and the planted strip beside the garage ----
    flat("ground", [[-2.3, 95.9], [27.35, 65.4], [33.2, 65.4], [33.2, 99.8], [-2.3, 99.8]], 0.08, "#bdb8ad");
    flat("ground", [[10, 87], [21, 76.5], [25, 80], [23, 87.5], [16, 93.5], [11.5, 92.5]], 0.16, "#a6a39b");
    flat("ground", [[18.25, 27.5], [21.2, 31], [27.2, 38.5], [27.2, 48.2], [18.25, 48.4]], 0.1, "#6d8650");
    for (const r of [[[23.2, 86.3], [26, 85], [31, 90], [31, 93.2]], [[19, 91.5], [21.5, 89.6], [28.6, 94.8], [28.6, 95.6], [20, 95.6]], [[25.8, 69.4], [31, 67], [31.2, 78], [27.4, 78]]]) { prism(r, 0.08, 0.5, "paint", "#b8b1a4", "ground", BED); const m = r.reduce((s, v) => [s[0] + v[0] / r.length, s[1] + v[1] / r.length], [0, 0]); hedge(mix(r[0], m, 0.4), mix(r[2], m, 0.4), 6, 0.7, 0.5); }
    for (const [x, z, r] of [[28.6, 73, 3.3], [28.8, 87.8, 3.8], [22.4, 93.8, 3.6], [7.6, 96, 3.5]]) tree(x, z, r, 0.1, 8.5);
    // canopy: green glass on a white frame, held off the wall
    const can = [[18.3, 75.9], [20.6, 75.9], [21.2, 85.6], [10.2, 85.6], [10.2, 84.1]];
    flat("glass", can, 5.05, "#9fbcb8"); flat("paint", can, 4.72, "#c9cfcc", -1); parapet(can, 4.72, 5.12, 0.18, "paint", "#eceeec", 0.05);
    for (let i = 1; i < 4; i++) { const a = mix(can[0], can[4], i / 4), b = mix(can[1], can[3], i / 4); beam([a[0], 5.15, a[1]], [b[0], 5.15, b[1]], 0.12, "#eceeec"); }
    for (const c of [[20.6, 85], [15.5, 85], [20.2, 78]]) drum(...c, 0.22, 0.08, 4.75, "#d9dad6");
  }

  // ================================================================
  // Cassidy on Canal
  // ================================================================
  {
    const BRONZE = "#84604f", EDGE = "#d2ab95", SLATE = "#5d6f7d", MULL = "#9fb0bb", BLUE = ["#8eabbd", "#86a3b7", "#98b2c3", "#7e9cb0", "#a2bac8"], DARK = ["#728c9d", "#7a94a5", "#6a8494", "#839bab"];
    const DECK = 15.9, FL = (98.2 - DECK) / 28, M = 2 * FL, LOW = DECK + 13.5 * M, MAIN = DECK + 15 * M, CROWN = 108.2;   // the 33rd floor's slab at 98.2 m (322 ft)
    const a = [-20.5, -70.1], b = [-18, -71.6], c = [-12.7, -69.9], d = [-12.5, -67.5], e = [-10.3, -67.2], f = [-9.9, -68.9], gg = [17.3, -59.9], h = [17.3, -45.7], i = [25.7, -43.3], j = [25.8, -36.2], k = [22.8, -34], l = [18.5, -35.5], m = [18.3, -38.2], n = [15.9, -38.8], o = [15.1, -36.8], q = [-12.1, -45.9], r = [-12.3, -60.9], s = [-20.4, -63.1];
    const main = [a, b, c, d, e, f, gg, h, i, j, k, l, m, n, o, q, r, s];
    const west = [s, r, [-12.2, -48.1], [-15.2, -48.9], [-15.6, -46.9], [-20, -48.3]], east = [[17.3, -57.8], [20.3, -56.8], [20.9, -58.7], [25.1, -57.3], i, h];

    /*
     * One wall from y0 to y1. "grid" has bronze piers and a bronze line every second floor; "glass" has only the lines and thin
     * bars. The floors between the lines show as slate strips.
     */
    const wall = (F, y0, y1, kind, base = DECK) => {
      const L = F.len, bays = Math.max(1, Math.round(L / 1.55)), w = L / bays, colors = kind === "glass" ? BLUE : DARK;
      for (let v = Math.round((y0 - base) / FL); base + v * FL < y1 - 0.1; v++) {
        const lo = Math.max(y0, base + v * FL), hi = Math.min(y1, base + (v + 1) * FL);
        for (let t = 0; t < bays; t++) face(F, "glass", t * w, (t + 1) * w, lo, hi, 0, pick(colors));
        const even = ((v % 2) + 2) % 2 === 0;
        if (even) band(F, "paint", 0, L, Math.max(y0, lo - 0.28), lo + 0.28, 0.2, BRONZE); else band(F, "paint", 0, L, lo - 0.17, lo + 0.17, 0.05, kind === "glass" ? "#7f97a8" : SLATE, { under: false, top: false });
      }
      for (let t = kind === "glass" ? 1 : 0; t <= bays - (kind === "glass" ? 1 : 0); t++) {
        if (kind === "grid" && (t % 2 === 0 || t === bays)) band(F, "paint", Math.max(0, t * w - 0.2), Math.min(L, t * w + 0.2), y0, y1, 0.27, BRONZE, { under: false, top: false });
        else face(F, "paint", t * w - 0.045, t * w + 0.045, y0, y1, 0.11, MULL);
      }
    };
    const E0 = DECK - 2 * M, mf = frames(main), wf = frames(west), ef = frames(east);     // the street side starts at 4.1 m, over the lobby
    // which walls are glass, which start low, and which meet a lower block
    const GLASSY = new Set([0, 1, 2, 9, 10, 17, 8]), SKIP = { 7: 1, 6: 1, 16: 1, 15: 1 };
    mf.forEach((F, t) => { if (!SKIP[t]) wall(F, t >= 8 && t <= 11 ? E0 : DECK, MAIN, GLASSY.has(t) ? "glass" : t === 5 || t === 14 ? "grid" : "glass"); });
    const upper = LOW - 0.6;
    for (const t of [6, 7, 15, 16]) wall(mf[t], upper, MAIN, "grid");
    wf.forEach((F, t) => { if (t > 1) wall(F, DECK, LOW, t === 2 || t === 3 ? "glass" : "grid"); });
    ef.forEach((F, t) => { if (t < 4) wall(F, t === 0 ? DECK : E0, LOW, t < 2 ? "glass" : "grid"); });
    // the short bits of the bar's walls that show at the back of the two notches beside the lower blocks
    wall(frames([q, [-12.2, -48.1], [-10, -48.1], [-10, -45.9]])[0], DECK, LOW, "glass"); wall(frames([gg, [17.3, -57.8], [15, -57.8], [15, -59.9]])[0], DECK, LOW, "glass");
    // corner balconies in the four notches
    const notch = (P, y0, y1) => {
      for (let y = y0; y < y1 - 1.5; y += FL) {
        flat("paint", P, y + 0.12, "#8e8a84"); flat("paint", P, y - 0.12, "#7b7772", -1);
        const [A, B] = [P[0], P[3]], D = Math.hypot(B[0] - A[0], B[1] - A[1]), u = [(B[0] - A[0]) / D, (B[1] - A[1]) / D], z = [(P[1][0] - A[0]) * 0.03, (P[1][1] - A[1]) * 0.03]; let N = [u[1], 0, -u[0]]; if (N[0] * z[0] + N[2] * z[1] > 0) N = N.map((v) => -v);
        poly("paint", [[A[0], y - 0.12, A[1]], [B[0], y - 0.12, B[1]], [B[0], y + 0.12, B[1]], [A[0], y + 0.12, A[1]]], N, "#8b6a5c");
        poly("rail", [[A[0] + z[0], y + 0.18, A[1] + z[1]], [B[0] + z[0], y + 0.18, B[1] + z[1]], [B[0] + z[0], y + 1.2, B[1] + z[1]], [A[0] + z[0], y + 1.2, A[1] + z[1]]], N, "#72858f");
      }
    };
    notch([c, d, e, f], DECK + FL, MAIN); notch([l, m, n, o], DECK + FL, MAIN); notch([q, [-12.2, -48.1], [-15.2, -48.9], [-15.6, -46.9]], DECK + FL, LOW); notch([gg, [17.3, -57.8], [20.3, -56.8], [20.9, -58.7]], DECK + FL, LOW);

    // ---- roofs ----
    const WHITE = "#eeedea", SEDUM = "#8b9a4e";
    flat("roof", main, MAIN - 0.7, WHITE); parapet(main, MAIN - 0.7, MAIN + 0.28, 0.4, "paint", EDGE, 0.24);
    flat("ground", inset(main, 1.75), MAIN - 0.6, SEDUM);
    // the glass ends rise past the roof as screens
    for (const [ids, ring] of [[[16, 17, 0, 1, 2], main], [[8, 9, 10, 11], main]]) for (const t of ids) {
      const F = mf[t], w = F.len / Math.max(1, Math.round(F.len / 1.55));
      band(F, "glass", 0, F.len, MAIN + 0.28, CROWN - 0.3, 0.05, BLUE[2], { from: -0.12, under: false, top: false });
      face({ ...F, N: [-F.N[0], 0, -F.N[2]] }, "glass", 0, F.len, MAIN + 0.28, CROWN - 0.3, -0.12, "#8aa2b3");
      band(F, "paint", 0, F.len, CROWN - 0.3, CROWN, 0.16, BRONZE, { from: -0.2 }); face({ ...F, N: [-F.N[0], 0, -F.N[2]] }, "paint", 0, F.len, CROWN - 0.3, CROWN, -0.2, BRONZE);
      for (let x = w; x < F.len - 0.2; x += w) face(F, "paint", x - 0.045, x + 0.045, MAIN + 0.28, CROWN - 0.3, 0.11, MULL);
    }
    // the two lower roofs: pale, with a gray-blue terrace strip along the high wall and small units
    const strip = "#8e9ba4";
    for (const [R, T] of [[west, [[-16, -61.6], [-12.75, -60.7], [-12.65, -48.7], [-15.9, -49.3]]], [east, [[17.75, -57], [20.4, -56.1], [20.5, -45.3], [17.75, -46]]]]) { flat("roof", R, LOW - 0.7, WHITE); flat("ground", T, LOW - 0.6, strip); parapet(R, LOW - 0.7, LOW + 0.28, 0.35, "paint", EDGE, 0.24); }
    for (const [x, z] of [[-17.6, -55.2], [-17.6, -56.2], [22.4, -51.4], [22.4, -50.6]]) box(x, z, 1.7, 0.7, LOW - 0.7, LOW + 0.5, "paint", "#5f6763");
    // the mechanical screen, the lift core's green roof, and the cooling tower: p is the aerial, less the roof's lean
    const p = ([x, y]) => [x / 25 - 26.4, y / 25 - 80.8], P = (...v) => v.map(p), RY = MAIN - 0.6;
    const screen = P([402, 520], [442, 497], [530, 527], [755, 602], [978, 668], [978, 800], [885, 868], [690, 800], [440, 716], [402, 700]);
    frames(screen).forEach((F) => { face(F, "paint", 0, F.len, RY, 107.5, 0, "#c9cdcf"); face({ ...F, N: [-F.N[0], 0, -F.N[2]] }, "paint", 0, F.len, RY, 107.5, -0.2, "#aeb4b7"); for (let x = 1.2; x < F.len - 0.3; x += 1.2) face(F, "paint", x, x + 0.06, RY, 107.5, 0.05, "#a4abaf"); });
    { const I = inset(screen, 0.2); screen.forEach((A, t) => { const u = (t + 1) % screen.length; poly("paint", [A, screen[u], I[u], I[t]].map(([x, z]) => [x, 107.5, z]), [0, 1, 0], "#f1f1ef"); }); }
    const lift = P([532, 545], [738, 612], [680, 788], [470, 712]); prism(lift, RY, 107.9, "paint", "#bfc4c6", "ground", SEDUM); parapet(lift, 107.9, 108.15, 0.25, "paint", "#d5d8d9", 0.06);
    flat("roof", inset(P([738, 612], [968, 676], [968, 795], [882, 856], [684, 788]), 0.3), RY + 0.1, "#b3aa9a");
    box(...p([845, 735]), 7, 4, RY + 0.5, 106.8, "paint", "#e9eae8", 16); for (let t = 0; t < 4; t++) disc(...p([790 + t * 44, 692 + t * 14.5]), 0.75, 106.88, "#4a545a", "paint", 12);
    for (const [x, y] of [[505, 605], [505, 710], [470, 600]]) box(...p([x, y]), 1.8, 1.8, RY, 107.2, "paint", "#eeeeec", 16);
    for (const [x, y] of [[280, 392], [404, 472], [446, 440], [678, 494], [750, 503], [1014, 682], [986, 845], [884, 922], [910, 972], [484, 847], [668, 826], [550, 782], [1200, 1045], [1190, 992]]) box(...p([x, y]), 1.2, 1.2, RY, RY + 0.55, "paint", "#f0f0ee", 17);
    box(...p([395, 810]), 2.4, 3.4, RY, RY + 2.6, "paint", "#efefec", 16);

    // ---- the podium: brick frames with pale metal panels, garage behind ----
    const BRICK = "#7f594c", PANEL = ["#d3cec8", "#c9c4be", "#dad6d0"], y = DECK;
    const pod = [[-20.63, -75.41], [15.26, -74.68], [15.46, -66.71], [15.6, -60.79], [15.7, -44], [16.28, -36.24], [16.69, -26.78], [-16.24, -27.59], [-16.33, -31.46], [-19.53, -32.9], [-19.96, -48.83], [-20.4, -63]];
    frames(pod).forEach((F, t) => {
      const nb = Math.max(1, Math.round(F.len / 2.55)), w = F.len / nb;
      for (const [v, lo, hi] of [[0, 0.5, 5], [1, 5, 8.5], [2, 8.5, 12], [3, 12, 15.6]]) for (let x = 0; x < nb; x++) { const glassy = v === 0 && t !== 0 && t < 6; face(F, glassy ? "glass" : "paint", x * w, (x + 1) * w, lo, hi, 0, glassy ? pick(DARK) : pick(PANEL)); if (v) face(F, "paint", (x + 0.5) * w - 0.05, (x + 0.5) * w + 0.05, lo, hi, 0.06, "#9b8f88"); }
      for (const [lo, hi] of [[0, 0.5], [4.7, 5.3], [8.35, 8.65], [11.85, 12.15], [15.2, 16.2]]) band(F, "precast", 0, F.len, lo, hi, 0.2, BRICK);
      for (let x = 0; x <= nb; x++) band(F, "precast", Math.max(0, x * w - 0.26), Math.min(F.len, x * w + 0.26), 0, 16.2, 0.28, BRICK, { under: false, top: false });
    });
    flat("roof", pod, y - 0.15, "#d6d3cc"); parapet(pod, y - 0.15, 16.85, 0.25, "paint", "#8d8f8e", 0.13);
    // the lobby and shop under the street side, set back behind columns at the glass corner
    const lobby = [[15.3, -58.2], [24.6, -56.6], [25.1, -45], [21.6, -42.5], [21.4, -38.8], [15.7, -38.1]];
    frames(lobby).forEach((F) => { face(F, "glass", 0, F.len, 0.3, E0, 0, "#6d8494"); band(F, "paint", 0, F.len, 0, 0.3, 0.1, "#6b5a52"); const nb = Math.max(1, Math.round(F.len / 1.6)); for (let x = 1; x < nb; x++) face(F, "paint", x * F.len / nb - 0.05, x * F.len / nb + 0.05, 0.3, E0, 0.07, "#6b5a52"); });
    const under = [[15.7, -58.4], [20.3, -56.8], [20.9, -58.7], [25.1, -57.3], i, j, k, l, [18.3, -38.2], [15.95, -38.8]]; flat("paint", under, E0, "#e4e0d8", -1);
    for (const v of [[24.9, -43], [25, -36.7], [22.6, -34.9], [19, -36.2], [24.4, -56.6]]) drum(...v, 0.35, 0, E0, "#d9d6cf", "#d9d6cf", 12);

    // ---- the fifth floor's decks: D is the aerial, less the podium's small lean ----
    const D = ([x, z]) => [x / 25 - 25.4, z / 25 - 80.3], R = (...v) => v.map(D);
    const BED = "#5f7341", PALE = "#dedad1", GRAY = "#aaa9a4";
    // north terrace: gray paving, planting, two white pergolas, fire pits
    flat("ground", R([145, 150], [1030, 168], [1030, 480], [410, 290], [330, 250], [205, 225], [148, 258]), y, BED);
    flat("ground", R([225, 225], [285, 172], [400, 205], [400, 240], [600, 300], [650, 205], [760, 235], [745, 318], [810, 330], [845, 290], [1000, 345], [985, 440], [410, 288], [330, 262]), y + 0.1, GRAY);
    for (const [x, z, w, dd] of [[512, 240, 4.7, 2.9], [892, 257, 4.6, 3.9]]) { box(...D([x, z]), w, dd, y + 2.8, y + 3, "paint", "#f1f0ec", 15); for (const [u, v] of rect(...D([x, z]), w - 0.4, dd - 0.4, 15)) box(u, v, 0.16, 0.16, y, y + 2.8, "paint", "#dcdad4"); }
    for (const [x, z] of [[695, 270], [935, 378]]) { box(...D([x, z]), 1.3, 1.3, y + 0.1, y + 0.6, "paint", "#3f454c", 15); for (let t = 0; t < 6; t++) box(...D([x + 52 * Math.cos(t * 1.047), z + 46 * Math.sin(t * 1.047)]), 0.75, 0.75, y + 0.1, y + 0.8, "paint", "#d9d5cd", t * 60); }
    hedge(D([170, 185]), D([1000, 178]), 26, 0.75, y); hedge(D([1010, 210]), D([1012, 460]), 7, 0.75, y); hedge(D([600, 220]), D([610, 280]), 3, 0.7, y); hedge(D([780, 210]), D([785, 300]), 4, 0.75, y);
    // south deck: pool, loungers, cabanas, trellis, tables
    flat("ground", R([160, 845], [265, 850], [360, 885], [1035, 1105], [1075, 1110], [1075, 1335], [250, 1325], [250, 1235], [165, 1190]), y, BED);
    flat("ground", R([200, 850], [270, 855], [360, 890], [780, 1030], [760, 1110], [700, 1232], [310, 1225], [198, 1180]), y + 0.1, PALE); flat("ground", R([790, 1110], [850, 1110], [870, 1060], [1030, 1110], [1070, 1125], [1070, 1285], [930, 1280], [880, 1300], [790, 1290]), y + 0.1, PALE);
    const pool = R([295, 1022], [330, 1000], [662, 1110], [656, 1200], [298, 1197]);
    parapet(pool, y + 0.1, y + 0.24, 0.35, "paint", "#f4f3ef", 0.25); flat("glass", pool, y + 0.16, "#5fc4dc");
    const lounger = (x, z, deg) => { box(x, z, 0.75, 2, y + 0.12, y + 0.42, "paint", "#77716d", deg); };
    for (let t = 0; t < 15; t++) lounger(...D([295 + t * 29.3, 892 + t * 10]), 18); for (let t = 0; t < 7; t++) lounger(...D([236, 918 + t * 40 + (t === 6 ? 14 : 0)]), 90);
    for (const x of [378, 507, 637]) { const [u, v] = D([x, 1273]); box(u, v, 3.3, 3.1, y + 2.6, y + 2.85, "paint", "#f4f3f0"); for (const [w, z] of rect(u, v, 3, 2.8)) box(w, z, 0.14, 0.14, y, y + 2.6, "paint", "#d9d7d1"); box(u, v + 0.6, 2.4, 1.2, y + 0.05, y + 0.55, "paint", "#c9c3b8"); }
    for (let t = 0; t < 9; t++) box(...D([990, 1135 + t * 16]), 3.9, 0.14, y + 2.7, y + 2.88, "paint", "#cfccc5"); for (const v of [[945, 1130], [1036, 1150], [945, 1268], [1036, 1268]]) box(...D(v), 0.16, 0.16, y, y + 2.7, "paint", "#cfccc5");
    for (const v of [943, 1037]) box(...D([v, 1199]), 0.14, 5.6, y + 2.55, y + 2.72, "paint", "#cfccc5");
    box(...D([1006, 1312]), 6, 2.4, y, y + 3, "paint", "#d9d6cf", 1, "#f2f1ee");
    for (const v of [[832, 1210], [905, 1162], [888, 1232]]) { drum(...D(v), 0.6, y + 0.1, y + 0.85, "#4f5052", "#d4d1ca", 8); for (let t = 0; t < 4; t++) { const [x, z] = D(v), w = t * Math.PI / 2 + 0.4; box(x + 1.05 * Math.cos(w), z + 1.05 * Math.sin(w), 0.45, 0.45, y + 0.1, y + 0.55, "paint", "#55565a"); } }
    hedge(D([178, 870]), D([182, 1180]), 12, 0.55, y); hedge(D([270, 1318]), D([870, 1322]), 18, 0.55, y); hedge(D([775, 1060]), D([850, 1085]), 3, 0.8, y); hedge(D([745, 1170]), D([755, 1290]), 5, 0.75, y);
    // planted bed at the street corner, and the walk beside it
    flat("ground", [[17, -33.6], [22.9, -33.2], [26, -35.6], [26.4, -35], [26.4, -26.8], [17, -26.8]], 0.08, "#c6c2b8");
    const bed = [[18.9, -33], [23.6, -32.4], [23.8, -27.4], [19, -27.4]]; flat("ground", bed, 0.18, "#6b5a45"); hedge([19.8, -31.5], [23, -28.5], 7, 0.75, 0.18); hedge([19.8, -28.4], [23, -31.6], 5, 0.7, 0.18);
  }

  for (const [k, O] of Object.entries(bins)) {
    if (!O.p.length) continue;
    const G = new THREE.BufferGeometry();
    for (const [name, key, size] of [["position", "p", 3], ["normal", "n", 3], ["uv", "t", 2], ["color", "c", 3]]) G.setAttribute(name, new THREE.BufferAttribute(new Float32Array(O[key]), size));
    const mesh = new THREE.Mesh(G, mats[k]); mesh.name = "k-station-canal-" + k; mesh.castShadow = mesh.receiveShadow = true; g.add(mesh);
  }
  return g;
}
