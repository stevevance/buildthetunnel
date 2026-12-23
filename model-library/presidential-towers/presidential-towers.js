/*
 * Presidential Towers, 555, 575, 605 and 625 W Madison St, West Loop, Chicago: four 49-storey apartment towers of 1986
 * (Solomon Cordwell Buenz) on two blocks between Madison, Desplaines, Monroe and Clinton, with their garage, podiums, the
 * glass-roofed lobby on Madison and the two bridges over Jefferson St.
 * Made for Chicago Cityscape's Real-Time Development Map; standalone, not in a film.
 *
 * TWO FINISHES. The towers were built in tan-brown precast concrete and painted in 2021-23: light gray, with a charcoal crown
 * and base. finish: "today" (the default) is how they've stood since; finish: "tan" is the original.
 *
 * DRAWN: the towers with every window (2 by 2 lights, painted into one small texture so nothing shimmers from afar), crown
 * louvres, sunken roof well, penthouse and masts; the four-level garage with its open decks, the two-way ramps on its roof,
 * the ivy and the stepped planters at Madison and Jefferson; podium roofs, skylights, the health club with its green roof,
 * roof terraces and gardens; shopfronts, the car showroom at Clinton and Monroe; the lawn, drive and garden, sidewalks, trees.
 * NOT DRAWN: streets, cars, people, neighbours, shop signs, the "PT" logo.
 *
 * Coordinates: local metres, x east, y up, z south, about PRESIDENTIAL_TOWERS_CENTRE; right for any origin. y = 0 is the
 * sidewalk at 180.8 m NAVD88 (2022 Cook County LiDAR bare earth, median of the two blocks).
 * Laid out in feet in its own frame (u east, v north), turned 1.0 degree to the lots' Madison St line.
 *
 * MEASURED (LiDAR, Illinois State Geological Survey; 1 ft grid)
 *   - Tower outlines: an eight-sided shape fitted to each tower in the 2018 surface, 143.9 by 75.9 ft with the grid's own blur,
 *     drawn 143.2 by 75.4 ft (43.6 by 23.0 m) with 17.5 ft corners cut at 45 degrees. All four agree within 0.5 ft.
 *   - Tower heights, 2008, 2018 and (605 only) 2022: main roof 448.5 ft (136.7 m), parapet 451.5 ft (137.6 m), penthouse 460.5 ft
 *     (140.4 m), a well 28 ft wide at one end with its floor at 433 ft. Published height 461 ft (141 m).
 *   - The base: every outline and roof height (garage 30 ft, ramps 25.5 to 35.5; podium 31.7; club 51.5; terraces 19.3 and 24.3),
 *     the bridges' decks, the lawn, and the place, height and spread of each tree, from the 2022 surface.
 * READ OFF PHOTOGRAPHS: window rows (46, then a taller row and the shops), windows to a side (8, 3 and 2 on the corners),
 *   window size, storey height (8.58 ft, from the rows between the measured parapet and the ground), garage openings, bridge
 *   windows, louvres, colours.
 * ASSUMED: the undersides of the bridges (17 ft) and canopies; shopfront sizes on Clinton and Monroe; walls round the inner
 *   terraces; planting; whether the penthouses and the bridges are charcoal today.
 *
 * Sources, licences and notes: model-library/presidential-towers/presidential-towers.md
 * About 68,000 triangles, 8 materials, no instances; small canvas textures. Options: finish ("today" or "tan"), landscape (true).
 */
export const PRESIDENTIAL_TOWERS_CENTRE = [-87.6425978, 41.8812104];   // the frame's zero, in Jefferson St between the blocks
export const PRESIDENTIAL_TOWERS_BBOX = [-87.64403, 41.88056, -87.64126, 41.88182];   // [west, south, east, north]: sidewalks included

const FT = 0.3048, KZ = 111070;
// Metres east and north for one foot of u and of v, from the lots' grid (Illinois East, feet) to longitude and latitude
const UX = 0.304295, UN = 0.00535611, VX = -0.00534886, VN = 0.304746;
const HX = Math.cos(Math.atan2(UN, UX)), HN = Math.sin(Math.atan2(UN, UX));

// The towers: centre in feet, and whether turned half round (the roof well faces west on 625 and 575, east on 605 and 555)
const TOWERS = [
  { no: 625, u: -288.2, v: -170.5, turn: true, dish: true },
  { no: 605, u: -121.8, v: -72.4, turn: false },
  { no: 575, u: 106.3, v: 50.7, turn: true },
  { no: 555, u: 275.1, v: 151.4, turn: false },
];
const HU = 71.6, HV = 37.7, CUT = 17.5;      // half the length, half the width, the corner cut
const FLOOR = 8.583, ROWS = 46, BODY = 33.2; // storey, window rows, where the window rows start
const CROWN = BODY + ROWS * FLOOR, ROOF = 448.5, PARAPET = 451.5, WELL = 433, WELL_X = 40;
const OCT = [[-HU + CUT, -HV], [HU - CUT, -HV], [HU, -HV + CUT], [HU, HV - CUT], [HU - CUT, HV], [-HU + CUT, HV], [-HU, HV - CUT], [-HU, -HV + CUT]];

// Trees found in the LiDAR surface: u, v, height, spread (radius), all in feet; the last number is the ground they stand on
const TREES = [
  [-268, 203, 34, 11, 0], [-118, 203, 37, 14, 0], [-204, 203, 21, 8, 0], [-303, 203, 21, 8, 0], [-74, 202, 42, 15, 0], [57, 203, 32, 10, 0], [100, 203, 17, 5, 0], [138, 203, 28, 10, 0], [218, 203, 25, 10, 0], [258, 203, 24, 9, 0], [298, 203, 24, 9, 0],
  [76, 178, 21, 7, 1], [122, 178, 22, 7, 1], [142, 163, 22, 6, 1], [46, 154, 21, 7, 1], [104, 152, 21, 7, 1], [16, 149, 25, 7, 0], [-44, 145, 21, 8, 0],
  [-380, 128, 20, 7, 0], [-380, 100, 23, 8, 0], [-381, 72, 20, 8, 0], [-381, 40, 24, 10, 0], [-380, 13, 34, 13, 0], [-380, -20, 34, 12, 0], [-380, -55, 20, 8, 0],
  [354, 89, 22, 7, 0], [356, 56, 18, 7, 0], [356, 14, 25, 9, 0], [356, -10, 20, 8, 0], [356, -30, 30, 10, 0], [356, -56, 30, 11, 0], [356, -82, 26, 10, 0], [356, -108, 27, 11, 0], [356, -140, 28, 11, 0],
  [18, -93, 28, 9, 0], [20, -143, 27, 8, 0], [20, -168, 24, 8, 0], [-38, -107, 27, 8, 0], [-40, -136, 31, 9, 0], [-40, -168, 31, 9, 0],
  [-142, -133, 63, 17, 1], [-120, -139, 64, 16, 1], [-86, -146, 55, 16, 1], [-70, -160, 44, 14, 1], [-122, -170, 54, 15, 1], [-167, -166, 46, 14, 1], [-187, -177, 44, 12, 1], [-156, -184, 36, 11, 1],
  [82, -130, 27, 12, 19.7], [161, -126, 43, 14, 19.7], [135, -156, 40, 12, 19.7], [113, -158, 32, 11, 19.7],
  [-308, -211, 19, 7, 0], [-250, -211, 14, 5, 0], [-187, -211, 32, 11, 0], [-133, -211, 28, 10, 0], [-101, -211, 32, 12, 0], [-68, -211, 30, 12, 0],
  [70, -211, 24, 9, 0], [105, -211, 26, 10, 0], [140, -211, 25, 9, 0], [175, -211, 26, 10, 0], [210, -211, 24, 9, 0], [245, -211, 26, 10, 0], [280, -211, 24, 9, 0],
];

const toLocal = (u, v) => [u * UX + v * VX, -(u * UN + v * VN)];   // feet to local metres [x, z] round the centre
function shift(origin) {
  const k = 111320 * Math.cos(origin[1] * Math.PI / 180);
  return [(PRESIDENTIAL_TOWERS_CENTRE[0] - origin[0]) * k, (origin[1] - PRESIDENTIAL_TOWERS_CENTRE[1]) * KZ];
}
// Seeded random (mulberry32), so every build is the same
const rng = (seed) => () => {
  seed = (seed + 0x6D2B79F5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
const area = (P) => P.reduce((s, p, i) => { const q = P[(i + 1) % P.length]; return s + p[0] * q[1] - q[0] * p[1]; }, 0) / 2;
const ccw = (P) => (area(P) < 0 ? P.slice().reverse() : P);
// Two rounds of corner cutting: a smooth outline from a few points
function smooth(P, closed, times = 2) {
  for (let t = 0; t < times; t++) {
    const Q = closed ? [] : [P[0]];
    for (let i = 0; i < P.length - (closed ? 0 : 1); i++) { const a = P[i], b = P[(i + 1) % P.length]; Q.push([a[0] * 0.75 + b[0] * 0.25, a[1] * 0.75 + b[1] * 0.25], [a[0] * 0.25 + b[0] * 0.75, a[1] * 0.25 + b[1] * 0.75]); }
    if (!closed) Q.push(P[P.length - 1]);
    P = Q;
  }
  return P;
}
// A counter-clockwise ring moved inward by d, corners mitred
function inset(P, d) {
  return P.map((p, i) => {
    const a = P[(i + P.length - 1) % P.length], b = P[(i + 1) % P.length];
    const n = (s, e) => { const l = Math.hypot(e[0] - s[0], e[1] - s[1]); return [-(e[1] - s[1]) / l, (e[0] - s[0]) / l]; };
    const m = n(a, p), k = n(p, b), f = d / Math.max(0.3, 1 + m[0] * k[0] + m[1] * k[1]);
    return [p[0] + (m[0] + k[0]) * f, p[1] + (m[1] + k[1]) * f];
  });
}

// Canvas textures; none in Node, where the materials keep their plain colours
function canvas(THREE, w, h, draw, repeat = true, srgb = true) {
  if (typeof document === "undefined") return null;
  const c = document.createElement("canvas"); c.width = w; c.height = h;
  draw(c.getContext("2d"), w, h);
  const t = new THREE.CanvasTexture(c);
  if (srgb && THREE.SRGBColorSpace) t.colorSpace = THREE.SRGBColorSpace;
  if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.anisotropy = 8;
  return t;
}
/*
 * The tower wall: sixteen versions of one bay of one storey (13.5 by 8.58 ft), four by four. Each has the precast panel with its
 * joints and a window of two large lights over two small ones, with blinds drawn to different heights. Everything is painted, so
 * from far away the texture's smaller copies blend to one even tone instead of flickering. `gloss` draws the roughness instead.
 */
function bays(THREE, wall, joint, gloss) {
  return canvas(THREE, 1024, 1024, (g) => {
    const r = rng(49), S = 256;
    for (let k = 0; k < 16; k++) {
      const x = (k % 4) * S, y = (k >> 2) * S, X = x + 38, Y = y + 47, W = 180, H = 162, sash = Y + 98;
      if (gloss) { g.fillStyle = "#e8e8e8"; g.fillRect(x, y, S, S); g.fillStyle = "#8c8c8c"; g.fillRect(X, Y, W, H); continue; }
      g.fillStyle = wall; g.fillRect(x, y, S, S);
      // faint grime under the sill and above the head
      const dirt = g.createLinearGradient(0, Y + H, 0, y + S); dirt.addColorStop(0, "rgba(60,54,46,0.16)"); dirt.addColorStop(1, "rgba(60,54,46,0)"); g.fillStyle = dirt; g.fillRect(X, Y + H, W, y + S - Y - H);
      g.fillStyle = joint;
      for (const j of [Y - 3, sash - 1, Y + H + 1]) g.fillRect(x, j, S, 2);
      g.fillRect(x, y, 1.5, S); g.fillRect(x + S - 1.5, y, 1.5, S);
      // the glass: sky in the upper lights, the darker room below, a blind part of the way down
      const [tone, blindL, blindR] = [r(), r(), r()];
      const sky = g.createLinearGradient(0, Y, 0, Y + H), d = Math.round(tone * 16);
      sky.addColorStop(0, `rgb(${112 + d},${117 + d},${120 + d})`); sky.addColorStop(0.6, `rgb(${88 + d},${91 + d},${93 + d})`); sky.addColorStop(1, `rgb(${70 + d},${72 + d},${74 + d})`);
      g.fillStyle = sky; g.fillRect(X, Y, W, H);
      const blind = (bx, v) => { if (v < 0.45) return; const h = v > 0.8 ? 96 : v > 0.62 ? 60 : 30; g.fillStyle = `rgba(${186 + d},${180 + d},${166 + d},0.62)`; g.fillRect(bx, Y + 6, W / 2 - 6, h - 6); };
      blind(X + 4, blindL); blind(X + W / 2 + 2, blindR);
      // the shadow the wall throws on the glass, then the frames
      g.fillStyle = "rgba(14,16,20,0.5)"; g.fillRect(X, Y, W, 8); g.fillRect(X, Y, 5, H);
      g.fillStyle = "#b9b8b2";
      g.fillRect(X + W / 2 - 3, Y, 6, H); g.fillRect(X, sash, W, 6);
      g.fillRect(X - 1, Y + H - 5, W + 2, 6); g.fillRect(X - 1, Y - 1, W + 2, 4); g.fillRect(X - 1, Y, 4, H); g.fillRect(X + W - 3, Y, 4, H);
    }
  }, false, !gloss);
}
// Precast panels in white, to be tinted: two panels by four courses, 13.5 by 8.58 ft
const precast = (THREE) => canvas(THREE, 512, 512, (g) => {
  const r = rng(7);
  for (let i = 0; i < 2; i++) for (let j = 0; j < 4; j++) { const s = 238 + Math.round(r() * 17); g.fillStyle = `rgb(${s},${s},${s})`; g.fillRect(i * 256, j * 128, 256, 128); }
  g.fillStyle = "#a8a8a8"; for (let j = 0; j < 4; j++) g.fillRect(0, j * 128, 512, 4); for (let i = 0; i < 2; i++) g.fillRect(i * 256, 0, 4, 512);
});
// A window or shopfront: `n` lights side by side, one tile each
const light = (THREE) => canvas(THREE, 128, 128, (g) => {
  const s = g.createLinearGradient(0, 0, 0, 128); s.addColorStop(0, "#ffffff"); s.addColorStop(1, "#b4b4b4"); g.fillStyle = s; g.fillRect(0, 0, 128, 128);
  g.fillStyle = "#f6f6f6"; g.fillStyle = "rgba(20,20,22,0.55)"; g.fillRect(0, 0, 128, 7);
  g.fillStyle = "#6c6c6c"; g.fillRect(0, 0, 4, 128); g.fillRect(124, 0, 4, 128); g.fillRect(0, 122, 128, 6);
});
// The skylights' bars: one tile is 5 ft square
const bars = (THREE) => canvas(THREE, 128, 128, (g) => { g.fillStyle = "#565f68"; g.fillRect(0, 0, 128, 128); g.fillStyle = "#cfd2d3"; g.fillRect(0, 0, 9, 128); g.fillRect(0, 0, 128, 6); });
const flags = (THREE) => canvas(THREE, 256, 256, (g) => {
  const r = rng(3); g.fillStyle = "#cfcfcf"; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { const s = 236 + Math.round(r() * 19); g.fillStyle = `rgb(${s},${s},${s})`; g.fillRect(i * 64 + 1, j * 64 + 1, 62, 62); }
});

export function buildPresidentialTowers({ THREE, origin = PRESIDENTIAL_TOWERS_CENTRE, finish = "today", landscape = true } = {}) {
  const inner = new THREE.Group(), r = rng(625), tan = finish === "tan";
  const col = (hex) => { const c = new THREE.Color(hex); return [c.r, c.g, c.b]; };
  const tint = (a, f) => a.map((x) => x * f), mix = (a, b, t) => a.map((x, i) => x + (b[i] - x) * t);

  /* ---- colours ---- */
  const BODYC = tan ? "#b7a38a" : "#f3e8d4";   // today: a warm off-white, beige in the sun
  const C = {
    body: col(BODYC), crown: col(tan ? "#b9a58c" : "#625e59"), foot: col(tan ? "#b09b81" : "#a39b8f"), base: col(tan ? "#b09b81" : "#6b6761"), garage: col(tan ? "#b39f86" : "#5e6164"),
    lobby: col(tan ? "#b7a38a" : "#ece2d0"), show: col(tan ? "#a8947b" : "#2b2d30"), soffit: col(tan ? "#c9b193" : "#8d8b87"),
    roof: col("#a7a49c"), podium: col("#b3aea3"), deck: col("#6f7883"), stripe: col("#c9c4a0"), dark: col("#24262a"), glass: col("#5d6974"), shop: col("#6b7780"),
    green: col("#7d7c47"), lawn: col("#74895a"), metal: col("#9da1a3"), walk: col("#c3bfb6"), pave: col("#b9b2a5"), asphalt: col("#77787a"), soil: col("#5b4a38"), ivy: col("#5f7048"), white: col("#e8e8e4"),
  };

  /* ---- materials: one per look; shades within a look are vertex colours ---- */
  const std = (o) => new THREE.MeshStandardMaterial({ color: "#ffffff", vertexColors: true, roughness: 0.85, metalness: 0, ...o });
  const wallMap = bays(THREE, BODYC, tan ? "#8d7b66" : "#c9b698", false), wallGloss = bays(THREE, "", "", true);
  const MAT = {
    facade: std({ map: wallMap, roughnessMap: wallGloss, roughness: wallGloss ? 1 : 0.85, color: wallMap ? "#ffffff" : BODYC, ...(tan || !wallMap ? {} : { emissive: "#4a443b", emissiveMap: wallMap }) }),   // the glow stands in for light off the pale walls
    panel: std({ map: precast(THREE), roughness: 0.9 }),
    glass: std({ map: light(THREE), roughness: 0.5, metalness: 0.1 }),
    skylight: std({ map: bars(THREE), roughness: 0.5, metalness: 0.1 }),
    flags: std({ map: flags(THREE), roughness: 0.95 }),
    matte: std({ roughness: 0.92 }),
    leaf: std({ roughness: 1 }),
  };
  const BUF = Object.fromEntries(Object.keys(MAT).map((k) => [k, { p: [], n: [], c: [], t: [], i: [] }]));

  /*
   * One four-sided face, corners [u, v, h] in feet in order round it. `out` is roughly the way it faces, and the winding follows
   * it. `uv` gives texture corners; without it walls are mapped by height and length, floors by u and v.
   */
  const TILE = { panel: [1 / 13.5, 1 / 8.583], flags: [1 / 20, 1 / 20], skylight: [1 / 5, 1 / 5], glass: [1 / 5, 1 / 8] };
  function quad(mat, P, out, c, uv = null, round = null) {
    const b = BUF[mat], k = b.p.length / 3, W = P.map(([u, v, h]) => { const [x, z] = toLocal(u, v); return [x, h * FT, z]; });
    const O = [out[0] * HX - out[1] * HN, out[2], -(out[0] * HN + out[1] * HX)];
    const far = P.length === 4 && Math.hypot(...W[3].map((x, i) => x - W[0][i])) < 1e-6 ? 2 : P.length - 1;
    const e1 = W[1].map((x, i) => x - W[0][i]), e2 = W[far].map((x, i) => x - W[0][i]);
    let n = [e1[1] * e2[2] - e1[2] * e2[1], e1[2] * e2[0] - e1[0] * e2[2], e1[0] * e2[1] - e1[1] * e2[0]];
    const l = Math.hypot(...n) || 1; n = n.map((x) => x / l);
    const back = n[0] * O[0] + n[1] * O[1] + n[2] * O[2] < 0; if (back) n = n.map((x) => -x);
    const four = Array.isArray(c[0]), t = TILE[mat] || [0.1, 0.1], up = Math.abs(n[1]) > 0.6, dir = up ? null : Math.abs(out[0]) > Math.abs(out[1]);
    P.forEach((p, i) => {
      const m = round ? round[i] : n, q = four ? c[i] : c;
      b.p.push(...W[i]); b.n.push(m[0], m[1], m[2]); b.c.push(q[0], q[1], q[2]);
      if (uv) b.t.push(uv[i][0], uv[i][1]);
      else if (up) b.t.push(p[0] * t[0], p[1] * t[1]);
      else { const s = Math.hypot(p[0] - P[0][0], p[1] - P[0][1]); b.t.push((s + (dir ? P[0][1] : P[0][0])) * t[0], p[2] * t[1]); }
    });
    for (let i = 1; i + 1 < P.length; i++) back ? b.i.push(k, k + i + 1, k + i) : b.i.push(k, k + i, k + i + 1);
  }
  const outOf = (a, b) => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(b[1] - a[1]) / l, -(b[0] - a[0]) / l, 0]; };

  /*
   * A wall from a to b (outside on the right as you walk it, so left to right seen from outside), h0 to h1, with openings
   * { s0, s1, h0, h1, kind, n, deep }: s is feet from a. The wall is cut round them, and each gets its reveals and its back:
   * glass in n lights, "dark" for an open garage deck or a louvre, or none for a way through.
   */
  function wall(a, b, h0, h1, mat, c, holes = []) {
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]), o = outOf(a, b), at = (s, h, d = 0) => [a[0] + (b[0] - a[0]) * s / L - o[0] * d, a[1] + (b[1] - a[1]) * s / L - o[1] * d, h];
    holes = holes.filter((q) => q.s0 >= 0 && q.s1 <= L && q.h0 >= h0 && q.h1 <= h1 + 1e-6);
    const cut = (v) => [...new Set(v.map((x) => +x.toFixed(4)))].sort((x, y) => x - y);
    const H = cut([h0, h1, ...holes.flatMap((q) => [q.h0, q.h1])]);
    for (let j = 0; j + 1 < H.length; j++) {
      const m = (H[j] + H[j + 1]) / 2, row = holes.filter((q) => q.h0 < m && q.h1 > m).sort((x, y) => x.s0 - y.s0); let s = 0;
      for (const q of [...row, { s0: L, s1: L }]) { if (q.s0 - s > 0.01) quad(mat, [at(s, H[j]), at(q.s0, H[j]), at(q.s0, H[j + 1]), at(s, H[j + 1])], o, c, mat === "panel" ? [[s, H[j]], [q.s0, H[j]], [q.s0, H[j + 1]], [s, H[j + 1]]].map(([x, y]) => [x / 13.5, y / 8.583]) : null); s = q.s1; }
    }
    for (const q of holes) {
      const d = q.deep ?? 0.6, dir = [(b[0] - a[0]) / L, (b[1] - a[1]) / L, 0], rc = tint(Array.isArray(c[0]) ? c[0] : c, 0.8);
      quad("matte", [at(q.s0, q.h0), at(q.s0, q.h0, d), at(q.s0, q.h1, d), at(q.s0, q.h1)], dir, rc); quad("matte", [at(q.s1, q.h0), at(q.s1, q.h0, d), at(q.s1, q.h1, d), at(q.s1, q.h1)], dir.map((x) => -x), rc);
      quad("matte", [at(q.s0, q.h1), at(q.s1, q.h1), at(q.s1, q.h1, d), at(q.s0, q.h1, d)], [0, 0, -1], rc); if (q.h0 > 0.05) quad("matte", [at(q.s0, q.h0), at(q.s1, q.h0), at(q.s1, q.h0, d), at(q.s0, q.h0, d)], [0, 0, 1], rc);
      const back = [at(q.s0, q.h0, d), at(q.s1, q.h0, d), at(q.s1, q.h1, d), at(q.s0, q.h1, d)], n = q.n || 2;
      if (q.kind === "dark") quad("matte", back, o, q.c || C.dark); else quad("glass", back, o, tint(q.c || C.glass, 0.85 + r() * 0.3), [[0, 0], [n, 0], [n, 1], [0, 1]]);
    }
  }
  // Evenly spaced openings along a wall of length L: n of them, w wide
  const row = (L, n, w, h0, h1, more = {}) => Array.from({ length: n }, (_, i) => ({ s0: (i + 0.5) * L / n - w / 2, s1: (i + 0.5) * L / n + w / 2, h0, h1, ...more }));
  const len = (a, b) => Math.hypot(b[0] - a[0], b[1] - a[1]);

  // A flat or sloping cover over any outline: h is a height or a function of (u, v)
  function cover(mat, P, h, c, up = true) {
    P = ccw(P); const T = THREE.ShapeUtils.triangulateShape(P.map(([x, y]) => new THREE.Vector2(x, y)), []), f = typeof h === "function" ? h : () => h;
    for (const t of T) quad(mat, t.map((i) => [P[i][0], P[i][1], f(P[i][0], P[i][1])]), [0, 0, up ? 1 : -1], c);
  }
  /*
   * A solid with an upright wall on every side: base to top, a parapet `up` above the roof, `holes(i, L, a, b)` for each side's
   * openings, `from(i)` for a side that starts higher or is left out (null). The roof is left off with roof: null.
   */
  function solid(P, top, { base = 0, up = 1.2, thick = 1, mat = "panel", c = C.base, cap = null, roof = C.podium, roofMat = "matte", holes = () => [], from = () => base } = {}) {
    P = ccw(P); const f = typeof top === "function" ? top : null, n = P.length, h1 = f ? 0 : top + up;
    P.forEach((a, i) => {
      const b = P[(i + 1) % n], h0 = from(i, a, b); if (h0 === null) return;
      if (f) { const ha = f(...a), hb = f(...b); if (Math.abs(ha - hb) < 0.01) wall(a, b, h0, ha, mat, c, holes(i, len(a, b), a, b)); else quad(mat, [[...a, h0], [...b, h0], [...b, hb], [...a, ha]], outOf(a, b), c); }
      else wall(a, b, h0, h1, mat, c, holes(i, len(a, b), a, b));
    });
    if (f) { if (roof) cover(roofMat, P, f, roof); return P; }
    const I = up ? inset(P, thick) : P;
    if (up) P.forEach((a, i) => { const j = (i + 1) % n, b = P[j], k = outOf(a, b); quad("matte", [[...a, h1], [...b, h1], [...I[j], h1], [...I[i], h1]], [0, 0, 1], cap || tint(c, 1.06)); quad("matte", [[...I[i], top], [...I[j], top], [...I[j], h1], [...I[i], h1]], k.map((x) => -x), tint(c, 0.92)); });
    if (roof) cover(roofMat, I, top, roof);
    return P;
  }
  // An upright box round (u, v), turned by `yaw` radians
  function box(u, v, w, d, h0, h1, c, yaw = 0, mat = "matte", topC = null) {
    const cs = Math.cos(yaw), sn = Math.sin(yaw), P = [[-w, -d], [w, -d], [w, d], [-w, d]].map(([x, y]) => [u + (x * cs - y * sn) / 2, v + (x * sn + y * cs) / 2]);
    P.forEach((a, i) => { const b = P[(i + 1) % 4]; quad(mat, [[...a, h0], [...b, h0], [...b, h1], [...a, h1]], outOf(a, b), c); });
    quad("matte", P.map((p) => [...p, h1]), [0, 0, 1], topC || tint(c, 1.05));
  }
  const rect = (u0, u1, v0, v1) => [[u0, v0], [u1, v0], [u1, v1], [u0, v1]];

  /* ---- a tower ---- */
  function tower({ u, v, turn, dish }) {
    const k = turn ? -1 : 1, at = ([x, y]) => [u + k * x, v + k * y], P = OCT.map(at), F = 1 / 4, e = 0.0015;
    P.forEach((a, i) => {
      const b = P[(i + 1) % 8], L = len(a, b), o = outOf(a, b), n = L > 80 ? 8 : L > 30 ? 3 : 2, pt = (s, h) => [a[0] + (b[0] - a[0]) * s, a[1] + (b[1] - a[1]) * s, h];
      // the window storeys: one bay of one storey at a time, each from one of the sixteen painted versions
      for (let f = 0; f < ROWS; f++) for (let j = 0; j < n; j++) {
        const q = Math.floor(r() * 16), x = (q % 4) * F, y = 1 - F - (q >> 2) * F, h = BODY + f * FLOOR, s = 0.97 + r() * 0.05;
        quad("facade", [pt(j / n, h), pt((j + 1) / n, h), pt((j + 1) / n, h + FLOOR), pt(j / n, h + FLOOR)], o, [s, s, s], [[x + e, y + e], [x + F - e, y + e], [x + F - e, y + F - e], [x + e, y + F - e]]);
      }
      // the base: shops and a taller second floor; the crown: louvres to the machine rooms
      const w = n === 2 ? 7.6 : 9;
      wall(a, b, 0, BODY, "panel", C.foot, [...row(L, n, w, 0.8, 9.6, { n: 3, c: C.shop }), ...row(L, n, w - 1, 18.6, 26, { n: 2 })]);
      const vents = i === 2 ? [{ s0: 2.6, s1: 11, h0: 436.4, h1: 442.6, kind: "dark" }] : i === 6 ? [{ s0: L / 2 - 7, s1: L / 2 + 7, h0: 436.4, h1: 442.6, kind: "dark" }] : i === 4 ? [{ s0: L - 22, s1: L - 19, h0: 436.4, h1: 443, kind: "dark" }, { s0: L - 17, s1: L - 14, h0: 436.4, h1: 443, kind: "dark" }] : [];
      wall(a, b, CROWN, PARAPET, "panel", C.crown, vents);
    });
    // the parapet, the main roof and, at one end, the well sunk behind it
    const I = inset(OCT, 1.3), half = [[WELL_X, I[1][1]], I[1], I[2], I[3], I[4], [WELL_X, I[4][1]]], rest = [[WELL_X, I[4][1]], I[5], I[6], I[7], I[0], [WELL_X, I[0][1]]], cap = tint(C.crown, 1.1);
    OCT.forEach((p, i) => { const j = (i + 1) % 8; quad("matte", [...[p, OCT[j], I[j], I[i]].map((q) => [...at(q), PARAPET])], [0, 0, 1], cap); });
    const inside = (Q, h) => { for (let i = 0; i + 1 < Q.length; i++) { const a = at(Q[i]), b = at(Q[i + 1]); quad("matte", [[...a, h], [...b, h], [...b, PARAPET], [...a, PARAPET]], outOf(a, b).map((x) => -x), tint(C.crown, 0.9)); } };
    inside(half, WELL); inside(rest, ROOF); cover("matte", half.map(at), WELL, tint(C.roof, 0.8)); cover("matte", rest.map(at), ROOF, C.roof);
    { const a = at([WELL_X, I[1][1]]), b = at([WELL_X, I[4][1]]); quad("matte", [[...a, WELL], [...b, WELL], [...b, ROOF], [...a, ROOF]], [k, 0, 0], tint(C.crown, 0.95)); }
    const put = (x, y, w, d, h0, h1, c, m = "matte") => box(...at([x, y]), w, d, h0, h1, c, 0, m, C.roof);
    put(22.5, 0, 35, 27, ROOF, 460.5, C.crown, "panel"); put(56, 0, 12, 25, WELL, 451, C.crown, "panel");
    put(47.5, 24, 7, 7, WELL, 439, C.metal); put(-20, 12, 9, 6, ROOF, 453, C.metal); put(-38, -14, 6, 6, ROOF, 451.6, C.metal); put(-8, -20, 5, 8, ROOF, 451.5, C.metal); put(12, 5, 8, 8, 460.5, 463.5, C.metal);
    for (const [x, y, h] of [[7, -11, 472], [38, 11, 469], [30, -11, 467]]) put(x, y, 0.5, 0.5, 460.5, h, C.metal);
    if (dish) {   // the satellite dish the 2019 photo shows on 625
      const c = [...at([30, 5]), 466.5], N = 14, d = [-0.55, -0.62, 0.56], a1 = [0.75, -0.66, 0], a2 = [0.37, 0.42, 0.83], rim = (i) => { const t = i / N * 2 * Math.PI; return c.map((x, m) => x + 4.6 * (a1[m] * Math.cos(t) + a2[m] * Math.sin(t)) + d[m] * 1.4); };
      for (let i = 0; i < N; i++) { quad("matte", [c, rim(i), rim(i + 1)], d, C.white); quad("matte", [c.map((x, m) => x - d[m] * 0.35), rim(i), rim(i + 1)], d.map((x) => -x), tint(C.white, 0.8)); }
      put(30, 5, 1, 1, 460.5, 466.3, C.metal);
    }
  }
  TOWERS.forEach(tower);

  /* ---- west block: the garage ---- */
  const G = [[-365.5, -55.7], [-192, -55.7], [-192, -45], [-51, -45], [-51, 118], [-85, 118], [-85, 135], [-102, 135], [-102, 151.7], [-119, 151.7], [-119, 185.7], [-365.5, 185.7]];
  const DECKS = col("#393a3a");   // the shade inside an open deck
  // open decks between solid bands, as on Madison and Desplaines; s runs from the wall's left end
  const decks = (s0, s1, bays) => { const w = (s1 - s0) / bays, out = []; for (let i = 0; i < bays; i++) for (const [a, b] of [[3, 7.2], [12.3, 16.9], [21.7, 26.4]]) out.push({ s0: s0 + i * w + 1.3, s1: s0 + (i + 1) * w - 1.3, h0: a, h1: b, kind: "dark", deep: 3, c: DECKS }); return out; };
  solid(G, 30, { up: 3.5, c: C.garage, roof: null, holes: (i, L) => {
    if (i === 10) return decks(4, L - 3, 5);                       // Madison St, west of the planters
    if (i === 11) return decks(3, L - 38, 4);                      // Desplaines St
    if (i === 3) return [{ s0: 4, s1: 42, h0: 0, h1: 16.5, kind: "dark", deep: 14 }, { s0: 14, s1: 42, h0: 22.5, h1: 26, kind: "dark", deep: 3 }, { s0: 50, s1: 72, h0: 13, h1: 17, kind: "dark", deep: 3 }, { s0: 50, s1: 72, h0: 4, h1: 9, kind: "dark", deep: 1 }, { s0: 76, s1: 81, h0: 0, h1: 9, n: 1 }, { s0: 84, s1: 100, h0: 0, h1: 10, kind: "dark", deep: 12 }];   // Jefferson St: loading bay, openings, the way in
    return [];
  } });
  for (const [a, b, c, d] of [[-364.5, -325, -54.7, 184.7], [-325, -147, 125, 184.7], [-325, -147, -54.7, 5], [-147, -120, 118, 184.7], [-120, -103, 117, 150.7], [-103, -86, 117, 134], [-147, -52, -44, 117], [-147, -120, 117, 118]]) cover("matte", rect(a, b, c, d), 30, C.deck);
  // the roof's four ramps, two up and two down, meeting along u = -239
  const slope = (a, b, ha, hb) => (u) => ha + (hb - ha) * (u - a) / (b - a);
  cover("matte", rect(-325, -239, 66, 125), slope(-325, -239, 30, 35.4), C.deck); cover("matte", rect(-239, -147, 66, 125), slope(-239, -147, 25.4, 30), C.deck);
  cover("matte", rect(-325, -239, 5, 66), slope(-325, -239, 30, 26), C.deck); cover("matte", rect(-239, -147, 5, 66), slope(-239, -147, 35.4, 30), C.deck);
  const curb = tint(C.garage, tan ? 1.05 : 1.5);
  for (const v of [5, 66, 125]) for (const [a, b, ha, hb] of [[-325, -239, 32.4, 37.6], [-239, -147, 37.6, 32.4]]) {
    const t = 0.45, P = [[a, v - t], [b, v - t], [b, v + t], [a, v + t]], H = [ha, hb, hb, ha];
    quad("matte", [[...P[0], 25], [...P[1], 25], [...P[1], hb], [...P[0], ha]], [0, -1, 0], curb); quad("matte", [[...P[3], 25], [...P[2], 25], [...P[2], hb], [...P[3], ha]], [0, 1, 0], curb); quad("matte", P.map((p, i) => [...p, H[i]]), [0, 0, 1], tint(curb, 1.1));
  }
  box(-239, 65, 0.9, 118, 25, 37.7, curb);
  // painted stalls
  for (let u = -318; u < -150; u += 9) for (const [v, d] of [[116, 17], [74.6, 16], [57, 16], [14, 17]]) { const f = v > 66 ? (u < -239 ? slope(-325, -239, 30, 35.4) : slope(-239, -147, 25.4, 30)) : (u < -239 ? slope(-325, -239, 30, 26) : slope(-239, -147, 35.4, 30)); if (Math.abs(u + 239) > 2) cover("matte", rect(u, u + 0.45, v - d / 2, v + d / 2), (x) => f(x) + 0.22, C.stripe); }
  for (let v = -44; v < 180; v += 9) cover("matte", rect(-363, -346, v, v + 0.45), 30.22, C.stripe);
  for (let u = -350; u < -125; u += 9) { cover("matte", rect(u, u + 0.45, 166, 183), 30.22, C.stripe); if (u < -200) cover("matte", rect(u, u + 0.45, -53, -36), 30.22, C.stripe); }
  for (let v = 14; v < 112; v += 9) if (Math.abs(v - 62) > 9) cover("matte", rect(-70, -53, v, v + 0.45), 30.22, C.stripe);
  box(-58, 58.5, 11, 8, 30, 43.5, C.garage, 0, "panel"); box(-352, 61, 11, 8, 30, 38, C.garage, 0, "panel"); box(-186, 172, 8, 14, 30, 38, C.garage, 0, "panel"); box(-168.5, -2, 8, 13, 30, 37.5, C.garage, 0, "panel");
  // stepped planters at Madison and Jefferson, and the ivy round them
  const STEP = [[16, 11, 5, 1.5], [21, 14, 8, 3], [0, 21, 15, 9], [0, 0, 18, 13]];
  STEP.forEach((line, j) => line.forEach((h, i) => {
    if (!h) return; const u0 = -119 + i * 17, v1 = 185.7 - j * 16.9, P = rect(u0 + 0.05, u0 + 17, v1 - 16.9, v1 - 0.05);
    solid(P, h - 0.8, { up: 0.8, thick: 0.9, c: tint(C.garage, 1.05), roof: C.soil, roofMat: "leaf" });
    if (landscape) { shrubs(u0 + 8.5, v1 - 8.5, 6, 6, h - 0.8, 3.2, 5, C.ivy); if ((i + j) % 2 === 0) tree(u0 + 8.5, v1 - 8.5, h - 0.8, 17 + r() * 6, 6.5); }
  }));
  if (landscape) {   // ivy over the walls, in ragged patches
    const ivy = (a, b, h0, h1, step) => { const L = len(a, b), o = outOf(a, b), n = Math.round(L / step), at = (s, h) => [a[0] + (b[0] - a[0]) * s + o[0] * 0.5, a[1] + (b[1] - a[1]) * s + o[1] * 0.5, h]; for (let i = 0; i < n; i++) { const t0 = h0 + (0.5 + 0.5 * Math.sin(i * 1.7)) * (h1 - h0) * 0.45, t1 = h0 + (0.5 + 0.5 * Math.sin((i + 1) * 1.7)) * (h1 - h0) * 0.45, c = tint(C.ivy, 0.8 + r() * 0.4); quad("leaf", [at(i / n, t0), at((i + 1) / n, t1), at((i + 1) / n, h1), at(i / n, h1)], o, c); } };
    ivy([-51, 76], [-51, 118], 12, 33, 2.6); ivy([-51, 118], [-85, 118], 18, 33.2, 2.6); ivy([-85, 135], [-102, 135], 21, 33.2, 2.6); ivy([-85, 118], [-85, 135], 18, 33.2, 2.6); ivy([-102, 135], [-102, 151.7], 21, 33.2, 2.6); ivy([-102, 151.7], [-119, 151.7], 21, 33.2, 2.6); ivy([-119, 151.7], [-119, 185.7], 18, 33.2, 2.6);
  }

  /* ---- west block: the terrace over the drive, and the link between 625 and 605 ---- */
  const T1 = [[-365.2, -55], [-365.2, -80], [-340, -102.5], [-340, -136], [-228, -136], [-188, -96], [-188, -55]];
  solid(T1, 20.5, { up: 3, c: C.base, roof: C.pave, roofMat: "flags", holes: (i, L, a) => (L > 25 && L < 36 && a[0] < -330 ? (a[1] < -100 && a[1] > -104 ? [{ s0: 3, s1: L - 5, h0: 0, h1: 13, kind: "dark", deep: 22 }] : []) : []), from: (i, a, b) => (a[1] > -56 && b[1] > -56 ? null : 0) });
  box(-336, -71.5, 26, 15, 20.5, 37, C.metal); for (const x of [-344, -336, -328]) box(x, -71.5, 6, 6, 37, 38.2, tint(C.metal, 0.6));
  { const s = [[-307, -57], [-307, -73], [-339, -101]]; for (let i = 0; i < 2; i++) { const [a, b] = [s[i], s[i + 1]], L = len(a, b); box((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, L, 0.9, 20.5, 26.5, C.base, Math.atan2(b[1] - a[1], b[0] - a[0]), "panel"); } }
  const LINK = [[-233, -131], [-215, -149], [-174, -108], [-192, -90]];
  const slot = (P, h) => cover("skylight", P, h, [1, 1, 1]);   // a flat skylight a little above the roof
  solid(LINK, 31, { c: C.base, holes: (i, L, a, b) => (L > 40 ? (b[0] > a[0] ? row(L, 5, 8.5, 10, 17) : row(L, 5, 8.5, 21.5, 28)) : []) });
  { const d = [0.7071, 0.7071], n = [-0.7071, 0.7071], m = [-203.5, -119.5], c = (s, t) => [m[0] + d[0] * s + n[0] * t, m[1] + d[1] * s + n[1] * t]; for (const s of [-13, 13]) { const P = [c(s - 11, -4), c(s + 11, -4), c(s + 11, 4), c(s - 11, 4)]; box(...c(s, 0), 23.4, 9.4, 31, 32, C.metal, Math.PI / 4); slot(P, 32.35); } }
  solid([[-215, -150], [-215, -176], [-151, -110], [-176, -110]], 18.6, { up: 0.8, c: C.base, roof: C.podium, holes: (i, L, a, b) => (L > 80 ? row(L, 7, 11, 1, 11, { n: 3, c: C.shop }) : []) });

  /* ---- over Jefferson St: the two bridges ---- */
  const UNDER = 17;
  // the narrow one from the garage to 575
  solid([[-50.8, 56], [35, 56], [35, 69], [-50.8, 69]], 31, { base: UNDER, up: 1.3, c: C.base, holes: (i, L) => (L > 60 ? row(L, 6, 9.6, 21, 28.4) : []) });
  cover("matte", [[-50.8, 56], [35, 56], [35, 69], [-50.8, 69]], UNDER, C.soffit, false);
  // the wide one is one piece with the podium roof it leads to; edges over the street start at its underside
  const P1 = [[-50.5, -90], [-11, -51], [31.5, -51], [84, -101], [137, -101], [146.6, -89.6], [241, 2], [251, 2], [251, 37.5], [264, 52], [270.5, 52], [324.5, 106], [345, 106], [330, 121], [215, 121], [203.5, 132.4], [160.1, 89], [160, 80], [100, 50], [36, 36], [-50.5, -50]];
  const pairs = (L) => row(L, Math.round(L / 13), 8.2, 21, 28.4);
  solid(P1, 31.7, { up: 1.2, c: C.base, roof: C.podium, holes: (i, L, a, b) => (b[0] === -50.5 && b[1] === -50 ? pairs(L) : a[0] === -50.5 && a[1] === -90 ? pairs(L) : a[0] === 31.5 || a[0] === 84 ? row(L, Math.round(L / 14), 9, 23.4, 29) : []),
    from: (i, a, b) => (a[0] < 32 && b[0] < 32 ? (a[0] === -50.5 && b[0] === -50.5 ? null : UNDER) : a[0] === 36 ? UNDER : a[1] === 52 && b[1] === 52 ? 0 : a[0] === 203.5 ? 21 : 0) });
  cover("matte", [[-50.5, -90], [-11, -51], [32.5, -51], [32.5, 32.5], [-50.5, -50]], UNDER, C.soffit, false);
  wall([32.5, 33], [32.5, -51], 0, UNDER, "panel", C.base, row(84, 5, 13, 0.8, 11, { n: 3, c: C.shop }));   // the shops under it
  { const d = [0.7071, 0.7071]; for (const s of [22, 50, 78]) { const m = [-47 + d[0] * s - 3, -57 + d[1] * s + 3]; box(...m, 23.4, 9.4, 31.7, 32.8, C.metal, Math.PI / 4); const c = (x, y) => [m[0] + (x - y) * 0.7071, m[1] + (x + y) * 0.7071]; slot([c(-10.8, -3.9), c(10.8, -3.9), c(10.8, 3.9), c(-10.8, 3.9)], 33.15); } }

  /* ---- east block: the lobby's glass roof on the Madison St drive ---- */
  {
    const L1 = [203.45, 159.25], L0 = [133, 88.8], U0 = [160, 88.8], U1 = [203.4, 132.2], h = (u, v) => 22 + (u - v - 44.2) / 27 * 10.2, L = len(L1, L0);
    wall(L1, L0, 0, 23, "panel", C.lobby, [...row(L - 12, 5, 14.5, 0, 11.5, { n: 4, c: C.shop, deep: 7 }).map((q) => ({ ...q, s0: q.s0 + 6, s1: q.s1 + 6 }))]);
    const q = 1.0, i0 = [L0[0] + q, L0[1]], i1 = [L1[0], L1[1] - q]; quad("matte", [[...L0, 23], [...L1, 23], [...i1, 23], [...i0, 23]], [0, 0, 1], C.lobby); quad("matte", [[...i0, 21.5], [...i1, 21.5], [...i1, 23], [...i0, 23]], [1, -1, 0], C.lobby);
    const w = len(L0, L1) / 5, d = 22 / 5; quad("skylight", [[...i0, h(...i0)], [...i1, h(...i1)], [...U1, h(...U1)], [...U0, h(...U0)]], [-1, 1, 2], [1, 1, 1], [[0, 0], [w, 0], [w - 2.6, d], [2.6, d]]);
    // the canopies' low shopfronts at the towers' north-west corners
    solid([[27.5, 31], [35.5, 31], [35.5, 87], [94, 87], [94, 94.5], [27.5, 94.5]], 10.5, { up: 0.6, c: C.base, holes: (i, S, a, b) => (S > 60 ? row(S, 5, 10, 0.8, 8.6, { n: 2, c: C.shop }) : []) });
    solid([[197, 153.5], [204.5, 153.5], [204.5, 187], [237, 187], [237, 192.6], [197, 192.6]], 10.5, { up: 0.6, c: C.base, holes: (i, S) => (S > 39 && S < 50 ? row(S, 3, 10, 0.8, 8.6, { n: 2, c: C.shop }) : []) });
    // its name over the way in
    const map = canvas(THREE, 1024, 64, (g) => { g.fillStyle = "#24262a"; g.fillRect(0, 0, 1024, 64); g.fillStyle = "#c9b27a"; g.font = "600 40px Helvetica, Arial, sans-serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("PRESIDENTIAL TOWERS", 512, 34); }, false);
    MAT.sign = new THREE.MeshStandardMaterial({ map, color: map ? "#ffffff" : "#24262a", vertexColors: true, roughness: 0.7 }); BUF.sign = { p: [], n: [], c: [], t: [], i: [] };
    const s = (t, k) => [L1[0] - 0.7071 * t - 0.7071 * k, L1[1] - 0.7071 * t + 0.7071 * k], a = s(34, 0.6), b = s(66, 0.6), A = s(34, 0.02), B = s(66, 0.02);
    quad("sign", [[...a, 14.5], [...b, 14.5], [...b, 16.6], [...a, 16.6]], [-1, 1, 0], [1, 1, 1], [[0, 0], [1, 0], [1, 1], [0, 1]]);
    quad("matte", [[...A, 16.6], [...B, 16.6], [...b, 16.6], [...a, 16.6]], [0, 0, 1], C.dark); quad("matte", [[...A, 14.5], [...B, 14.5], [...b, 14.5], [...a, 14.5]], [0, 0, -1], C.dark); quad("matte", [[...A, 14.5], [...a, 14.5], [...a, 16.6], [...A, 16.6]], [1, 1, 0], C.dark); quad("matte", [[...B, 14.5], [...b, 14.5], [...b, 16.6], [...B, 16.6]], [-1, -1, 0], C.dark);
  }
  // the raised roof along the arcade: a band of windows on its north-west side, sloping down to the south-east
  solid([[135, -5], [135, -35], [268, 98], [238, 98]], (u, v) => 39.5 - (u - v - 140) * 0.25, { base: 31.5, c: C.base, roof: tint(C.roof, 0.85), holes: (i, L, a, b) => (b[0] === 135 && b[1] === -5 ? row(L, 12, 10.5, 33.6, 38) : []) });
  box(146, -4.5, 13, 21, 31.7, 38.5, C.base, -Math.PI / 4, "panel"); box(200, 111, 16, 13, 31.7, 38.2, C.metal);

  /* ---- east block: the health club, the terraces round it, the corners ---- */
  solid([[240, 2.5], [295, -51], [200, -145], [146, -89]], 51.5, { up: 1, c: C.base, roof: C.green, roofMat: "leaf", cap: C.metal, holes: (i, L) => (L > 100 ? row(L, 9, 11, 40, 48, { n: 2 }) : row(L, 5, 10.5, 40, 48, { n: 2 })) });
  // the green roof over Clinton St, rising to the east
  solid([[270, 52], [345, 52], [345, 106], [324, 106]], (u, v) => 37 + 0.1 * (u - 300) + 0.06 * (80 - v), { c: C.base, roof: C.green, roofMat: "leaf" });
  wall([345.4, 54], [345.4, 104], 0.8, 30, "panel", C.base, [...row(50, 4, 9.8, 1, 11, { n: 2, c: C.shop }), ...row(50, 4, 9.8, 18.6, 26)]);
  // the terrace over the shops: storefronts along Clinton and Monroe
  const T2 = [[31.8, -50], [31.8, -207], [345.8, -207], [345.8, 53.5], [252, 53.5], [241, 1], [146, -90], [84, -100]];
  solid(T2, 19.3, { up: 3, c: C.base, roof: C.pave, roofMat: "flags", holes: (i, L, a, b) => {
    if (a[1] === -207 && b[1] === -207) return row(L, 20, 12.4, 0.8, 11.6, { n: 3, c: C.shop }).filter((q) => q.s1 < 262);
    if (a[0] === 345.8 && b[0] === 345.8) return row(L, 17, 12, 0.8, 11.6, { n: 3, c: C.shop }).filter((q) => q.s0 > 31);
    if (a[0] === 31.8 && b[0] === 31.8) return row(L, 10, 10, 0.8, 9.6, { n: 2, c: C.shop });
    return [];
  } });
  // the car showroom at Clinton and Monroe: glass above and below a metal band
  solid([[298, -208], [346.9, -208], [346.9, -179], [316, -179], [316, -190], [298, -190]], 30.5, { up: 1, c: C.show, mat: "matte", roof: tint(C.podium, 0.8), holes: (i, L, a) => (L > 20 && a[1] < -170 && (a[1] < -207.5 || a[0] > 346) ? [...row(L, L > 40 ? 3 : 2, L > 40 ? 14.5 : 12, 0.8, 10.5, { n: 3, c: C.shop }), ...row(L, L > 40 ? 3 : 2, L > 40 ? 14.5 : 12, 17.5, 28, { n: 3, c: C.shop })] : []) });
  { const c = tan ? C.show : C.metal; box(322.5, -208.4, 49.6, 0.8, 11.6, 16.6, c); box(347.35, -193.6, 0.9, 28.6, 11.6, 16.6, c); }
  solid([[31.4, -207.4], [57, -207.4], [57, -180], [45, -180], [45, -155], [31.4, -155]], 27, { up: 1.2, c: C.base });
  solid([[293, -76], [293, -131], [267, -155.5], [214, -155.5]], 33, { up: 0.6, base: 19.3, c: C.base, roof: tint(C.metal, 0.95), holes: (i, L) => (L > 50 ? row(L, Math.round(L / 11), 8.6, 21, 30) : []) });
  for (const [u, v, w, d] of [[277.5, -1, 21, 18], [338, 25, 13.4, 17], [338, -1, 13.4, 17]]) box(u, v, w, d, 19.3, 32, C.base, 0, "panel");
  // the raised garden by Clinton St and the beds on the lower deck
  solid([[287, 45], [287, -32], [299, -44], [319, -44], [331, -32], [331, 45]], 23.6, { base: 19.3, up: 0.8, c: C.base, roof: C.pave, roofMat: "flags" });
  if (landscape) {
    const bed = (P, h, c = C.lawn) => solid(P, h + 0.7, { base: h, up: 0, c: tint(C.pave, 0.9), mat: "matte", roof: c, roofMat: "leaf" });
    bed(rect(294, 324, 14, 40), 23.6); bed(rect(294, 324, -30, 2), 23.6); shrubs(309, 27, 13, 11, 24.3, 2.6, 10, C.ivy); shrubs(309, -14, 13, 14, 24.3, 2.6, 10, C.ivy);
    bed(smooth([[66, -120], [100, -112], [150, -112], [186, -138], [170, -172], [120, -178], [70, -160]], true), 19.3); shrubs(125, -146, 40, 22, 20, 3, 22, C.ivy);
    bed(rect(276, 308, -193, -166), 19.3); shrubs(292, -179, 13, 11, 20, 2.6, 9, C.ivy); bed(rect(75, 200, -200, -190), 19.3); shrubs(137, -195, 60, 3, 20, 2.6, 26, C.ivy); bed(rect(302, 336, -160, -80), 19.3); shrubs(319, -120, 14, 36, 20, 2.6, 24, C.ivy);
    bed(smooth([[-296, -62], [-226, -62], [-206, -78], [-226, -98], [-270, -92], [-300, -80]], true), 20.5); bed(smooth([[-330, -108], [-290, -98], [-250, -106], [-236, -124], [-260, -130], [-328, -130]], true), 20.5);
    shrubs(-255, -76, 34, 10, 21.2, 2.6, 18, C.ivy); shrubs(-290, -117, 34, 9, 21.2, 2.6, 18, C.ivy);
  }
  // machines on the podium roof beside the club, as in the 2019 photo
  for (let i = 0; i < 6; i++) { const s = 16 + i * 14, m = [146 + 0.7071 * s - 9, -89 + 0.7071 * s + 9]; box(...m, 9, 14, 32.4, 38, C.metal, Math.PI / 4); box(...m, 4, 8, 38, 38.7, tint(C.metal, 0.6), Math.PI / 4); }
  for (const [u, v, w, d, h] of [[75, -72, 10, 6, 36], [118, -40, 7, 7, 35.5], [44, -12, 6, 6, 35], [150, 20, 8, 6, 36], [95, -10, 5, 5, 34.6], [212, 42, 8, 8, 36], [232, 62, 9, 6, 36], [258, 76, 9, 6, 36]]) box(u, v, w, d, 31.7, h, C.metal);

  /* ---- the ground: sidewalks to the kerb, the drive, the lawn, the garden ---- */
  if (landscape) {
    const H = 0.4, block = (u0, u1, v0, v1) => { const k = 12, P = []; for (const [cu, cv, a0] of [[u0 + k, v0 + k, 180], [u1 - k, v0 + k, 270], [u1 - k, v1 - k, 0], [u0 + k, v1 - k, 90]]) for (let i = 0; i <= 6; i++) { const a = (a0 + i * 15) * Math.PI / 180; P.push([cu + k * Math.cos(a), cv + k * Math.sin(a)]); } solid(P, H, { up: 0, mat: "matte", c: C.walk, roof: C.walk, roofMat: "flags", base: -0.3 }); };
    block(-388, -37, -218, 207); block(12, 361, -218, 207);
    // the drive from Madison round to Jefferson
    const mid = smooth([[177, 207], [177, 157], [124, 105], [60, 105], [12, 105]], false, 3), side = (d) => mid.map((p, i) => { const a = mid[Math.max(0, i - 1)], b = mid[Math.min(mid.length - 1, i + 1)], l = len(a, b); return [p[0] - (b[1] - a[1]) / l * d, p[1] + (b[0] - a[0]) / l * d]; }), A = side(-9.5), B = side(9.5);
    for (let i = 0; i + 1 < mid.length; i++) quad("matte", [[...A[i], H + 0.3], [...A[i + 1], H + 0.3], [...B[i + 1], H + 0.3], [...B[i], H + 0.3]], [0, 0, 1], C.asphalt);
    const yard = (P, h, c = C.lawn) => solid(P, h, { up: 0, base: H, mat: "matte", c: tint(C.walk, 0.9), roof: c, roofMat: "leaf" });
    yard([[29, 188], [29, 134], [42, 136], [57, 139], [77, 139], [91, 135], [99, 137], [111, 145], [127, 151], [146, 154], [156, 161], [162, 169], [164, 176], [164, 188]], 1.4);
    shrubs(96, 181, 62, 4, 1.4, 2.8, 26, C.ivy); shrubs(36, 160, 4, 20, 1.4, 2.6, 8, mix(C.ivy, col("#a5553c"), 0.4));
    yard([[-204, -186], [-150, -131], [-56, -131], [-56, -193], [-204, -193]], 1.6); shrubs(-130, -186, 66, 4, 1.6, 3, 28, C.ivy); shrubs(-64, -160, 5, 26, 1.6, 3, 10, C.ivy);
    for (const t of TREES) tree(t[0], t[1], t[4] > 5 ? t[4] : t[4] ? 1.4 : H, t[2], t[3]);
  }

  // A tree: trunk and overlapping leafy lobes, as wide and tall as the LiDAR says
  function tree(u, v, h, tall, wide) {
    const bark = col("#5d5146"), n = 5, w = 0.35 + tall * 0.012, base = mix(col("#53693c"), col("#6f844c"), r());
    for (let k = 0; k < n; k++) { const a = k / n * 2 * Math.PI, b = (k + 1) / n * 2 * Math.PI, p = (t, y, f) => [u + w * f * Math.cos(t), v + w * f * Math.sin(t), h + y]; quad("leaf", [p(a, 0, 1), p(b, 0, 1), p(b, tall * 0.6, 0.55), p(a, tall * 0.6, 0.55)], [Math.cos((a + b) / 2), Math.sin((a + b) / 2), 0], bark); }
    const m = tall > 40 ? 8 : 6;
    for (let i = 0; i < m; i++) { const a = i * 2.4 + r(), d = i ? wide * 0.52 : 0, R = i ? wide * 0.5 : wide * 0.62; lobe(u + d * Math.cos(a), v + d * Math.sin(a), h + tall - R * 0.85 - (i ? tall * (0.07 + 0.045 * i) : 0), R, r() * 9, tint(base, 0.85 + r() * 0.3), 9, 6); }
  }
  // Low planting scattered over an oval bed
  function shrubs(u, v, ru, rv, h, tall, n, c) { for (let i = 0; i < n; i++) { const a = i * 2.4, d = Math.sqrt((i + 0.5) / n), R = tall * (0.5 + r() * 0.35); lobe(u + ru * d * Math.cos(a), v + rv * d * Math.sin(a), h + R * 0.45, R, r() * 9, tint(c, 0.75 + r() * 0.5), 6, 3); } }
  function lobe(u, v, h, R, seed, c, nA, nB) {
    const pt = (i, j) => { const a = i / nA * 2 * Math.PI, b = -Math.PI / 2 + j / nB * Math.PI, w = R * (1 + 0.14 * Math.sin((i % nA) * 1.9 + seed + j * 1.7)); return [u + w * Math.cos(b) * Math.cos(a), v + w * Math.cos(b) * Math.sin(a), h + w * 0.85 * Math.sin(b)]; };
    const shade = (p) => tint(c, 0.74 + 0.34 * (p[2] - h + R) / (2 * R)), nor = (p) => { const d = [p[0] - u, (p[2] - h) / 0.8, -(p[1] - v)], l = Math.hypot(...d) || 1; return d.map((x) => x / l); };
    for (let i = 0; i < nA; i++) for (let j = 0; j < nB; j++) {
      const P = j === 0 ? [pt(i, 0), pt(i + 1, 1), pt(i, 1)] : j === nB - 1 ? [pt(i, j), pt(i + 1, j), pt(i, nB)] : [pt(i, j), pt(i + 1, j), pt(i + 1, j + 1), pt(i, j + 1)], m = (i + 0.5) / nA * 2 * Math.PI, e = -Math.PI / 2 + (j + 0.5) / nB * Math.PI;
      quad("leaf", P, [Math.cos(e) * Math.cos(m), Math.cos(e) * Math.sin(m), Math.sin(e)], P.map(shade), null, P.map(nor));
    }
  }

  /* ---- one mesh per material ---- */
  let triangles = 0, materials = 0;
  for (const [k, b] of Object.entries(BUF)) {
    if (!b.i.length) continue;
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(b.p, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(b.n, 3));
    g.setAttribute("color", new THREE.Float32BufferAttribute(b.c, 3)); if (MAT[k].map) g.setAttribute("uv", new THREE.Float32BufferAttribute(b.t, 2));
    g.setIndex(b.i);
    const m = new THREE.Mesh(g, MAT[k]); m.name = k; m.castShadow = m.receiveShadow = true; inner.add(m);
    triangles += b.i.length / 3; materials++;
  }
  const group = new THREE.Group(); group.name = "presidential-towers";
  const [ox, oz] = shift(origin); group.position.set(ox, 0, oz); group.add(inner);
  group.userData.counts = { triangles, materials };
  return group;
}

const ring = (pts, origin) => { const [ox, oz] = shift(origin); return pts.map(([u, v]) => { const [x, z] = toLocal(u, v); return [x + ox, z + oz]; }); };
// Both blocks and the street between, one ring of [x, z] local metres round origin: clears the city layer's buildings and trees
export function presidentialTowersSite(origin = PRESIDENTIAL_TOWERS_CENTRE) {
  return ring([[-388, -218], [361, -218], [361, 207], [-388, 207]], origin);
}
// The buildings as flat closed rings [x, z, x, z, ...] of local metres round origin, so the map can hide its own copies
export function presidentialTowersBuildingFootprints(origin = PRESIDENTIAL_TOWERS_CENTRE) {
  const west = [[-374, -212], [-212, -212], [-212, -175], [-151, -110], [-49, -110], [-49, 188], [-368, 188], [-368, -84], [-342, -106], [-342, -130], [-374, -130]];
  const east = [[29, -209], [348, -209], [348, 192], [200, 192], [200, 160], [131, 96], [27, 96], [27, -50]];
  const over = [[-51, -92], [-11, -52], [30, -52], [30, 72], [-51, 72]];
  return [west, east, over].map((P) => ring([...P, P[0]], origin).flat());
}
