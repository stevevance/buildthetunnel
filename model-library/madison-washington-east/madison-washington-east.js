/*
 * The block between Madison St and Washington Blvd, west of Desplaines St, West Loop, Chicago, as it stands (2025-2026), for Chicago
 * Cityscape's Real-Time Development Map: 647-659 W. Washington Blvd, a six-story red brick loft building; the two-level garage with a
 * potted garden on its roof at 22 N. Desplaines St; and the electric substation at 650-660 W. Madison St.
 *
 * Local metres: x east, y up, z south; y = 0 is grade at 180.8 m (NAVD88). Drawn in the block's own frame, turned 1.22 degrees.
 *   MEASURED (2022 LiDAR; outlines from OpenStreetMap, checked against the 2025 County aerial and the LiDAR, within about 0.5 m):
 *   office roof 26.4 and penthouse 31.7; garage deck 10.15, parapet 11.4; substation 10.9 and 9.1, yard walls 7.7 and 3.7; roof units.
 *   SCALED from photos: the nine tall glass bays, piers and carved stone tops, window rows, substation bands, iron grilles.
 *   ASSUMED: the office's east side, most of the garage's bays, the substation's alley and yard sides, equipment shapes, plants.
 *   Left out: every business sign and banner; the surface parking and service drive west of the office block.
 *
 * Sources and notes: model-library/madison-washington-east/madison-washington-east.md
 *   37,150 triangles, 34 materials. One mesh per material, InstancedMesh for repeated parts, canvas textures up to 1024 px.
 *
 *   import { buildMadisonWashingtonEast, madisonWashingtonEastSite } from "./madison-washington-east.js";
 *   scene.add(buildMadisonWashingtonEast({ THREE, origin: city.origin }));
 */
const SLUG = "madison-washington-east", TURN = 1.22 * Math.PI / 180;          // the block's turn from true east
export const MADISON_WASHINGTON_EAST_CENTRE = [-87.6447, 41.88253];
export const MADISON_WASHINGTON_EAST_BBOX = [-87.64516, 41.8819, -87.6442, 41.8831];   // [west, south, east, north]

// Plan outlines [u east, v south], metres from the centre, before the turn
const OFFICE = [-29.8, 3.55, -58.25, -2.1], GARAGE = [7.2, 33.35, -57.85, -2.4], LINK = [3.55, 7.2, -52, -8.1], SUBW = [-33.2, -19.3, 14.1, 57.6], SUBE = [-8.3, 30.6, 26.35, 45.5];
const toXZ = ([u, v]) => [u * Math.cos(TURN) + v * Math.sin(TURN), -u * Math.sin(TURN) + v * Math.cos(TURN)];

// The buildings' outlines, as closed rings of local metres [x, z, ...] from `origin`: clears the city's buildings, and the map's `replaces`
export function madisonWashingtonEastSite(origin = MADISON_WASHINGTON_EAST_CENTRE) {
  const cx = (MADISON_WASHINGTON_EAST_CENTRE[0] - origin[0]) * KX(origin[1]), cz = (origin[1] - MADISON_WASHINGTON_EAST_CENTRE[1]) * KY;
  return [OFFICE, GARAGE, LINK, SUBW, SUBE].map(([a, b, c, d]) => [[a, c], [b, c], [b, d], [a, d], [a, c]].flatMap((p) => { const [x, z] = toXZ(p); return [x + cx, z + cz]; }));
}
export const madisonWashingtonEastBuildingFootprints = madisonWashingtonEastSite;   // the name the Development Map's list uses

export function buildMadisonWashingtonEast({ THREE, origin = MADISON_WASHINGTON_EAST_CENTRE } = {}) {
  const group = new THREE.Group();
  group.name = SLUG;
  group.position.set((MADISON_WASHINGTON_EAST_CENTRE[0] - origin[0]) * KX(origin[1]), 0, (origin[1] - MADISON_WASHINGTON_EAST_CENTRE[1]) * KY);
  const body = new THREE.Group(); body.name = `${SLUG}-body`; body.rotation.y = TURN; group.add(body);
  const { G, tex, mat, brick, speckle, glazing, pane, wall, inst, part, top, leaves, leafTex, trees, finish, shade } = kit(THREE, SLUG, body);

  // ---------------------------------------------------------------- looks: matte everywhere, for the Development Map
  const metal = { roughness: 0.6, metalness: 0.15 }, gl = { roughness: 0.5, metalness: 0.05 };
  mat("brick", 0x9f5a44, brick(0x9f5a44, 3)); mat("brick-base", 0x99553f, brick(0x99553f, 4, 0.6)); mat("pier", 0xaa634b, brick(0xaa634b, 5));
  mat("garage-brick", 0x8a5344, brick(0x8a5344, 6)); mat("sub-brick", 0x994f3e, brick(0x994f3e, 7)); mat("limestone", 0xb9b0a1, speckle(0xb9b0a1, 8, false, 3)); mat("stone", 0x8f8d7f, speckle(0x8f8d7f, 9, false, 1.5));
  mat("tan", 0xdcc7a0, speckle(0xdcc7a0, 10, false, 5, 0.07)); mat("tan-panel", 0xcbb58b, speckle(0xcbb58b, 11, false, 3, 0.07)); mat("tan-trim", 0xe6d8b8); mat("iron", 0x2b2b2c, null, metal);
  mat("glass", 0x2c383d, glazing(21, 2, 2, "#2a3436", 1.05), gl); mat("bay-glass", 0x26323a, glazing(22, 4, 3, "#1f2c36", 1, 1, [0.15, 0.35, 0.35, 0.15]), gl); mat("shop", 0x3c4a4e, glazing(23, 3, 3, "#39484a", 1.25, 3), gl);
  mat("block", 0x8fa096, tex(128, 128, (g) => { const r = rng(2); for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) { g.fillStyle = shade(0x94a59b, 0.85 + r() * 0.25); g.fillRect(i * 32, j * 32, 32, 32); g.strokeStyle = "#6f7c74"; g.strokeRect(i * 32, j * 32, 32, 32); } }, 1, 1), gl);
  mat("dark", 0x26282a); mat("frame", 0x2f3b3c, null, metal); mat("louver", 0x3a4a60, tex(16, 64, (g) => { for (let j = 0; j < 8; j++) { g.fillStyle = "#46597a"; g.fillRect(0, j * 8, 16, 5); g.fillStyle = "#27324a"; g.fillRect(0, j * 8 + 5, 16, 3); } }, 1, 1.4), metal);
  mat("roof", 0xd9d6cd, speckle(0xd9d6cd, 12, false, 14)); mat("roof-white", 0xe9e9e5, speckle(0xe9e9e5, 13, false, 11, 0.05)); mat("deck", 0xc6c1b5, speckle(0xc6c1b5, 14, true, 6)); mat("concrete", 0xb5b0a4, speckle(0xb5b0a4, 15, true, 6));
  mat("blue", 0x51707f, tex(64, 16, (g) => { g.fillStyle = "#55768a"; g.fillRect(0, 0, 64, 16); g.fillStyle = "#3f5a6a"; g.fillRect(0, 0, 5, 16); }, 1.2, 1), metal); mat("steel", 0x7a6252, null, metal); mat("unit", 0xb9bdbc, null, metal); mat("unit-dark", 0x565c60, null, metal); mat("pale", 0xe3e4e0);
  mat("walk", 0xc6c2b8, speckle(0xc6c2b8, 16, true, 1.5)); mat("curb", 0xaaa69c); mat("soil", 0x5c4e40); mat("bark", 0x5d4c3c); mat("leaf", 0x5f8a3c, leafTex(0x5f8a3c, 31), { roughness: 1 }); mat("hedge", 0x4e7135, leafTex(0x4e7135, 32), { roughness: 1 }); mat("pot", 0x7a5442);

  // Capped parapet round a rectangle: the inside face and the coping
  const parapet = ([a, b, c, d], y0, y1, m, cap, w = 0.35) => {
    quad(G(m), [a + w, y0, c + w], [b - w, y0, c + w], [b - w, y1, c + w], [a + w, y1, c + w], [0, 0, 1]); quad(G(m), [a + w, y0, d - w], [b - w, y0, d - w], [b - w, y1, d - w], [a + w, y1, d - w], [0, 0, -1]);
    quad(G(m), [a + w, y0, c + w], [a + w, y0, d - w], [a + w, y1, d - w], [a + w, y1, c + w], [1, 0, 0]); quad(G(m), [b - w, y0, c + w], [b - w, y0, d - w], [b - w, y1, d - w], [b - w, y1, c + w], [-1, 0, 0]);
    const T = G(cap), o = 0.08; box(T, a - o, b + o, y1, y1 + 0.14, c - o, c + w); box(T, a - o, b + o, y1, y1 + 0.14, d - w, d + o); box(T, a - o, a + w, y1, y1 + 0.14, c + w, d - w, "yzZ"); box(T, b - w, b + o, y1, y1 + 0.14, c + w, d - w, "yzZ");
  };
  const sides = ([a, b, c, d]) => ({ N: frame([b, c], [a, c]), E: frame([b, d], [b, c]), S: frame([a, d], [b, d]), W: frame([a, c], [a, d]) });

  // ================================================================ the six-story brick block, 647-659 W Washington Blvd
  const H = 27.1, ROOF = 26.4, rows = [9.0, 12.6, 16.15, 19.7, 23.3], BELT = 7.35, O = sides(OFFICE);
  // West side, toward the expressway: nine bays of dark glass five floors tall, between piers with carved stone tops
  {
    const f = O.W, L = f.L, g0 = (L - 43.7) / 2, bay = (i) => g0 + i * 5, holes = [], base = [];
    for (const s of [1.7, L - 4.1]) { for (const y of rows) holes.push([s, s + 2.4, y - 1.1, y + 1.1, { sill: "limestone" }]); base.push([s, s + 2.4, 1.3, 5.9, { g: "shop" }]); }
    for (let i = 0; i < 9; i++) {
      holes.push([bay(i), bay(i) + 3.7, 7.7, 24.1, { d: 0.45, g: null }]);
      for (let k = 0; k < 5; k++) pane(f, "bay-glass", bay(i), bay(i) + 3.7, k ? (rows[k - 1] + rows[k]) / 2 : 7.7, k < 4 ? (rows[k] + rows[k + 1]) / 2 : 24.1, -0.45);
      for (const x of [0.55, 1.85, 3.15]) f.bar(G("frame"), bay(i) + x - 0.05, bay(i) + x + 0.05, 7.7, 24.1, -0.45, -0.36);
      if (i !== 5 && i !== 6) base.push([bay(i) + 0.25, bay(i) + 3.45, 1.9, 5.9, { g: "shop", sill: "limestone" }]);
      if (i < 8) {                                                             // pier: brick shaft, carved stone block on top, small lamp at its foot
        const s = bay(i) + 3.7, T = G("stone"); f.bar(G("pier"), s + 0.12, s + 1.18, 7.62, 22.3, 0, 0.12); f.bar(T, s - 0.15, s + 1.45, 22.3, 24.75, -0.1, 0.24); f.bar(T, s + 0.2, s + 1.1, 23.05, 24.1, 0.24, 0.34); f.bar(G("dark"), s + 0.45, s + 0.85, 23.35, 23.8, 0.34, 0.39);
        f.bar(G("dark"), s + 0.5, s + 0.8, 7.05, 7.3, 0.05, 0.4);
      }
    }
    base.push([bay(5) + 0.25, bay(6) + 3.45, 0, 5.7, { d: 4, g: null, side: "dark" }]);
    wall(f, "brick", 0, L, BELT, H, holes); wall(f, "brick-base", 0, L, 0, BELT, base);
    f.flat(G("dark"), bay(5) + 0.25, bay(6) + 3.45, 0, 5.7, -4); f.bar(G("unit-dark"), bay(5) + 0.35, bay(5) + 1.8, 0, 5.2, -0.6, -0.4);
    f.bar(G("stone"), g0 - 0.3, L - g0 + 0.3, 24.25, 24.6, 0, 0.16); for (let s = g0; s < L - g0; s += 0.72) if (((s - g0 + 1.3) % 5) > 1.75) f.bar(G("stone"), s, s + 0.36, 24.6, 24.8, 0, 0.13);
  }
  // The other street sides: an end window each side of four wider bays set back between piers
  const punched = (f, m, { ground = "shop", from = 0, base = true, door = false } = {}) => {
    const L = f.L, p = (L - 26.5) / 2, c = (i) => p + i * 5.3, holes = [], low = [];
    for (let i = 0; i < 6; i++) {
      const w = i % 5 ? 1.8 : 1.05;
      for (const y of rows.slice(from)) (i % 5 ? null : holes.push([c(i) - w, c(i) + w, y - 1.1, y + 1.1, { sill: "limestone" }]));
      if (door && i === 5) low.push([c(i) - 1.05, c(i) + 1.05, 0.15, 5.4, { d: 0.7, g: "shop", side: "pier" }]); else low.push([c(i) - w, c(i) + w, base ? 1.75 : 1.2, 5.9, { g: ground }]);
      if (i % 5) {
        const inner = rows.slice(from).map((y) => [c(i) - w, c(i) + w, y - 1.1, y + 1.1, { d: 0.18, sill: "limestone" }]);
        holes.push([c(i) - 2.05, c(i) + 2.05, 7.7, 24.9, { d: 0.22, g: null }]); wall(f, m, c(i) - 2.05, c(i) + 2.05, 7.7, 24.9, inner, -0.22);
      }
    }
    wall(f, m, 0, L, BELT, H, holes); wall(f, "brick-base", 0, L, 0, BELT, low);
    if (base) { let s = 0; for (const h of [...low].sort((a, b) => a[0] - b[0])) { if (h[2] < 1) { f.bar(G("limestone"), s, h[0] - 0.5, 0, 1.45, 0, 0.1); s = h[1] + 0.5; } } f.bar(G("limestone"), s, L, 0, 1.45, 0, 0.1); }
    if (door) for (const k of [0, 1]) { const x = c(5) + (k ? 1.05 : -1.5); f.bar(G("pier"), x, x + 0.45, 0, 5.9, 0, 0.14); if (!k) f.bar(G("pier"), x, c(5) + 1.5, 5.4, 6.3, 0, 0.2); }
  };
  punched(O.N, "brick", { door: true }); punched(O.S, "brick", { base: false });
  for (const f of [O.N, O.S, O.W]) { f.bar(G("limestone"), -0.12, f.L + 0.12, BELT, BELT + 0.24, 0, 0.13); f.bar(G("pier"), -0.1, f.L + 0.1, 25.2, 25.4, 0, 0.1); }
  {
    const f = O.E, holes = []; for (let i = 0; i < 9; i++) for (const y of rows.slice(1)) holes.push([4 + i * 5.7, 6.4 + i * 5.7, y - 0.95, y + 1.1, { sill: "limestone" }]);
    wall(f, "brick", 0, f.L, 0, H, holes);
  }
  parapet(OFFICE, ROOF, H, "brick", "pier"); top("roof", OFFICE[0] + 0.35, OFFICE[1] - 0.35, OFFICE[2] + 0.35, OFFICE[3] - 0.35, ROOF); top("roof-white", -29.2, -19.7, -57.6, -24, ROOF + 0.05); top("roof-white", -19.7, 2.9, -57.6, -49, ROOF + 0.05);
  // Roof: brick penthouses, sawtooth skylights with glass to the north, chillers, open steelwork, antennas
  {
    const ph = (a, b, c, d, y, m = "brick") => { const q = [a, b, c, d]; for (const f of Object.values(sides(q))) f.flat(G(m), 0, f.L, ROOF, y); box(G("pier"), a - 0.06, b + 0.06, y - 0.25, y + 0.05, c - 0.06, d + 0.06, "Y"); top("roof", a - 0.06, b + 0.06, c - 0.06, d + 0.06, y + 0.05); };
    ph(-18.9, -2.9, -40.1, -18.2, 31.7); ph(-18.9, -13.9, -47.3, -40.1, 31.6); ph(-2.6, 3.0, -14, -10.3, 30.1); ph(-13.4, -7, -13.3, -9.9, 30.2, "unit-dark"); ph(-3.4, 2.6, -52.3, -48, 29);
    const saw = (a, b, c, d, y) => {
      const T = G("roof-white"), P = [a, b].map((x) => [[x, ROOF, c], [x, y, c], [x, ROOF + 0.35, d], [x, ROOF, d]]);
      quad(T, P[0][1], P[1][1], P[1][2], P[0][2], [0, 1, 0.3]); quad(T, ...P[0], [-1, 0, 0]); quad(T, ...P[1], [1, 0, 0]); quad(T, P[0][2], P[1][2], P[1][3], P[0][3], [0, 0, 1]);
      const f = frame([b, c], [a, c]); for (let i = 0; i < 3; i++) pane(f, "glass", i * f.L / 3, (i + 1) * f.L / 3, ROOF, y, 0);
    };
    saw(-24.4, -19.3, -43.2, -35.2, 28.8); saw(-24.4, -19.3, -28.2, -20.6, 28.8); saw(-13.6, -3.2, -48, -41, 28.8); saw(-13.6, -3.2, -17.6, -14.1, 28.6);
    for (const [a, b, c, d, y0, y] of [[-9.6, -6.6, -36, -34, 31.75, 33.6], [-13.2, -9.7, -33.2, -31, 31.75, 33.6], [-6.6, -3.4, -33.2, -31, 31.75, 33.6], [-24.6, -18.3, -13.8, -11.2, ROOF + 0.4, 29], [-24.8, -18.2, -9.6, -7.4, ROOF + 0.4, 28.7], [-24.6, -22.4, -18.6, -17, ROOF, 28.2]]) {
      box(G("unit"), a, b, y0, y, c, d); const n = Math.round((b - a) / 1.5); for (let i = 0; i < n; i++) box(G("unit-dark"), a + 0.2 + i * (b - a) / n, a + (i + 1) * (b - a) / n - 0.2, y, y + 0.14, c + 0.35, d - 0.35);
    }
    const W0 = frame([-18.9, -40.1], [-18.9, -18.2]); W0.bar(G("louver"), 0.6, 2.4, 29, 31, 0, 0.08); W0.bar(G("louver"), 18, 19.8, 29, 31, 0, 0.08);
    const S = G("steel"), y = 29.2, us = [-2.2, 2.6], vs = [-35, -30, -25, -20, -15.2]; for (const u of us) { beam(S, [u, y, vs[0]], [u, y, vs[4]], 0.3); for (const v of vs) beam(S, [u, ROOF, v], [u, y, v], 0.25); }
    vs.forEach((v, i) => { beam(S, [us[0], y + 0.05, v], [us[1], y + 0.05, v], 0.25); if (i < 4) { beam(S, [us[0], y - 0.02, v], [us[1], y - 0.02, vs[i + 1]], 0.12); beam(S, [us[1], y + 0.1, v], [us[0], y + 0.1, vs[i + 1]], 0.12); } }); top("steel", -2.5, 2.9, -35.4, -14.8, ROOF + 0.05);
    const ant = part((T) => { beam(T, [0, 0, 0], [0, 2.3, 0], 0.09); box(T, -0.16, 0.16, 0.7, 2.4, 0.06, 0.24, ""); });
    inst("antennas", "pale", ant, [[-29.2, 26.9, -50, -1.57], [-29.2, 26.9, -47.6, -1.57], [-29.2, 26.9, -46.4, -1.57], [-29.2, 26.9, -7, -1.57], [-26, 26.9, -2.7], [-24.6, 26.9, -2.7], [-18.4, 31.7, -19, -1.57], [-4, 31.7, -18.8], [-6, 31.7, -18.8], [2.9, 26.9, -56, 1.57], [-10, 26.9, -57.7, 3.14], [-18, 31.7, -46.8, 3.14]]);
    for (const [u, v] of [[-28, -53], [-27.4, -44], [-27.4, -38], [-27.4, -33], [-20, -55.5], [-16, -52], [-11, -52], [-7.5, -52], [-4, -56]]) box(G("unit-dark"), u - 0.4, u + 0.4, ROOF, ROOF + 0.8, v - 0.4, v + 0.4);
  }

  // ================================================================ the passage between, and the garage at 22 N Desplaines St
  { const [a, b, c, d] = LINK, N = frame([b, c], [a, c]), S = frame([a, d], [b, d]); for (const f of [N, S]) wall(f, "garage-brick", 0, f.L, 0, 11, [[0.9, 2.7, 0, 2.6, { g: "dark" }]]); top("blue", a, b, c, d, 11); }
  {
    const Q = sides(GARAGE), GH = 11.4, DECK = 10.15;
    const side = (f, n, m0, op, glazed = true) => {                           // n bays: a tall opening, glass block above it, a small window upstairs
      const p = (f.L - 2 * m0) / n, holes = [];
      for (let i = 0; i < n; i++) {
        const c = m0 + p * (i + 0.5), w = op * p / 2;
        if (glazed) { holes.push([c - w, c + w, i % 4 === 1 ? 0 : 0.9, 3.9, { d: 0.6, g: "shop" }], [c - w, c + w, 4.05, 5.2, { d: 0.12, g: null }]); f.flat(G("block"), c - w, c + w, 4.05, 5.2, -0.12); }
        holes.push([c - 0.75, c + 0.75, 7.75, 9.25, { d: 0.35, g: "dark" }]);
      }
      wall(f, "garage-brick", 0, f.L, 0, GH, holes);
      for (const y of [6.6, 9.75]) f.bar(G("limestone"), 0, f.L, y, y + 0.18, 0, 0.06);
      if (glazed) for (let i = 0; i <= n; i++) { const s = m0 + p * i, w = (1 - op) * p / 2; f.bar(G("limestone"), Math.max(0, s - w), Math.min(f.L, s + w), 0, 1.1, 0, 0.08); }
    };
    side(Q.N, 4, 1, 0.68); side(Q.E, 9, 1, 0.7); side(Q.S, 5, 1, 0.6, false); side(Q.W, 9, 1, 0.6, false);
    Q.S.bar(G("unit-dark"), 11, 16.5, 0.05, 4.2, 0.0, 0.08);
    parapet(GARAGE, DECK, GH, "garage-brick", "limestone", 0.3); top("deck", GARAGE[0] + 0.3, GARAGE[1] - 0.3, GARAGE[2] + 0.3, GARAGE[3] - 0.3, DECK);
    // the potted garden on its roof, in rough rows as the aerial shows
    const r = rng(9), at = []; for (let v = -53; v < -5; v += 2.3) for (const u of [12.4, 16.2, 19.8, 23.2, 27.6]) if (r() < (u > 27 || v < -30 ? 0.85 : 0.55)) at.push([u + r() * 1.2, DECK, v + r() * 1.4, r() * 6, 0.65 + r() * 0.75]);
    inst("pots", "pot", part((T) => box(T, -0.38, 0.38, 0, 0.55, -0.38, 0.38, "yY")), at); inst("pot-plants", "hedge", leaves(1, 0.5, 0.95, 0.6, 3, 0), at);
    for (const [a, b, c, d] of [[18.6, 19.6, -57, -53.8], [20.6, 21.4, -57, -53.8], [28.2, 31.4, -23, -20.5]]) box(G("steel"), a, b, DECK, DECK + 0.9, c, d);
  }

  // ================================================================ the substation: patterned walls, a pale cornice, iron grilles
  const pattern = (f, n, h, yb, { s0 = 0, s1 = f.L, plain = false, grille = true, foot = true } = {}) => {
    const p = (s1 - s0) / n, big = h > 9;
    if (plain) f.flat(G("tan"), s0, s1, 0, h); else { f.flat(G("sub-brick"), s0, s1, 0, yb); f.flat(G("tan"), s0, s1, yb, h); if (foot) f.bar(G("limestone"), s0, s1, 0, 1.1, 0, 0.1); f.bar(G("tan-trim"), s0, s1, yb - 0.06, yb + 0.16, 0, 0.05); }
    f.bar(G("tan-trim"), s0, s1, h - 0.42, h, 0, 0.2); for (let s = s0 + 0.3; s < s1 - 0.3; s += 0.9) f.bar(G("tan-trim"), s, s + 0.32, h - 0.72, h - 0.42, 0, 0.12);
    for (let i = 0; i < n; i++) {
      const c = s0 + p * (i + 0.5), w = Math.min(1.45, p * 0.2);
      if (i) f.bar(G(plain ? "tan-panel" : "tan-trim"), s0 + p * i - 0.14, s0 + p * i + 0.14, plain ? 0 : yb + 0.16, h - 0.72, 0, 0.06);
      const y0 = yb + (big ? 2.7 : 1.9), y1 = Math.min(y0 + 1.3, h - 0.9); if (y1 - y0 > 0.5) for (const k of [-0.3, 0.3]) f.bar(G("tan-panel"), c + k * p - 0.55, c + k * p + 0.55, y0, y1, 0, 0.07);
      if (plain || !grille) continue;
      const g0 = yb + 0.32, g1 = g0 + 1.4, I = G("iron"), b = (a, y, a2, y2) => beam(I, f.at(c + a, y, 0.1), f.at(c + a2, y2, 0.1), 0.07);
      f.flat(G("tan-panel"), c - w, c + w, g0, g1, 0.04); for (const k of [-1, 1]) f.bar(G("sub-brick"), c + k * (w + 0.42) - 0.32, c + k * (w + 0.42) + 0.32, g0, g0 + 0.5, 0, 0.06);
      b(-w, g0, w, g0); b(-w, g1, w, g1); for (const x of [-1, -0.34, 0.34, 1]) b(x * w, g0, x * w, g1); b(-w, g0, -0.34 * w, g1); b(0.34 * w, g1, w, g0); b(-0.34 * w, (g0 + g1) / 2, 0.34 * w, (g0 + g1) / 2); b(-0.34 * w, g0, 0.34 * w, g1);
    }
  };
  const A = sides(SUBW), E = sides(SUBE), HW = 10.95, HE = 9.3;
  pattern(A.W, 5, HW, 5.55); pattern(A.S, 1, HW, 5.55); pattern(A.N, 1, HW, 5.55); pattern(A.E, 5, HW, 5.55, { plain: true });
  top("roof-white", ...SUBW, HW); for (const [a, b, c, d] of [[-31.6, -20.9, 16, 16.35], [-31.6, -20.9, 55.65, 56], [-31.6, -31.25, 16.35, 55.65], [-21.25, -20.9, 16.35, 55.65]]) top("tan-panel", a, b, c, d, HW + 0.05); box(G("steel"), -29.8, -28.9, HW, HW + 0.5, 37, 37.9);
  pattern(E.E, 2, HE, 5.2); pattern(E.S, 5, HE, 5.2, { plain: true }); pattern(E.N, 5, HE, 5.2, { plain: true }); pattern(E.W, 2, HE, 5.2, { plain: true });
  parapet(SUBE, 9.0, HE, "tan", "tan-trim", 0.3); top("roof", SUBE[0] + 0.3, SUBE[1] - 0.3, SUBE[2] + 0.3, SUBE[3] - 0.3, 9.0);
  for (const [f, s] of [[A.E, 12], [A.E, 30], [E.W, 8], [E.S, 6], [E.N, 20]]) f.bar(G("unit-dark"), s, s + 2.4, 0, 3.2, 0, 0.09);
  // Walled yards north and south of the switch house. A yard wall is drawn on both faces, with a cap.
  const yard = (a, b, h, bays, opt = {}) => {                                  // a to b left to right as seen from the street
    const f = frame(a, b), k = frame(f.at(f.L, 0, -0.4).filter((_, i) => i !== 1), f.at(0, 0, -0.4).filter((_, i) => i !== 1));
    if (h > 5) pattern(f, bays, h, 4, opt); else { f.flat(G("sub-brick"), 0, f.L, 0, h); f.bar(G("limestone"), 0.15, f.L - 0.15, 0, 0.7, 0, 0.08); }
    k.flat(G(h > 5 ? "tan" : "sub-brick"), 0, k.L, 0, h); for (const s of [0, f.L]) { const e = s ? f.t : f.m; quad(G(h > 5 ? "tan" : "sub-brick"), f.at(s, 0, 0), f.at(s, 0, -0.4), f.at(s, h, -0.4), f.at(s, h, 0), e); }
    f.bar(G("tan-trim"), 0, f.L, h, h + 0.12, -0.45, h > 5 ? 0.24 : 0.06);
  };
  const Y = 7.7;
  yard([30, 9], [5, 9], Y, 3); yard([5, 9], [-11.6, 9], 2.7, 2); yard([-18.6, 9.4], [-33.2, 9.4], 3.7, 2); yard([-33.2, 9.82], [-33.2, 14.1], 3.7, 1); yard([30, 26.35], [30, 9.45], Y, 2);
  yard([30, 60.6], [30, 45.5], Y, 2); yard([5, 61.7], [30, 61.7], Y, 3); yard([-7.6, 63.6], [5, 63.6], Y, 2); yard([-7.6, 53], [-7.6, 63.15], Y, 1); yard([-33.2, 62], [-18.2, 62], 3.7, 2); yard([-33.2, 57.6], [-33.2, 61.55], 3.7, 1);
  for (const [u, v0, v1] of [[17.2, 9.6, 19.6], [4.8, 9.6, 19.6], [17.2, 51, 61.2], [4.8, 53, 61.2]]) box(G("tan"), u - 0.2, u + 0.2, 0, 6.9, v0, v1);
  { const T = G("tan"); box(T, 29.2, 31.4, 0, 8.3, 60.7, 62.9); box(G("tan-trim"), 29, 31.6, 8.3, 8.75, 60.5, 63.1, ""); box(G("sub-brick"), 29.12, 31.48, 0, 4, 60.62, 62.98, "yY"); }
  // the iron gate on Madison St, with a curved top
  { const I = G("iron"), g = (u) => 3 + 0.9 * Math.sin((u + 18) / 10.2 * Math.PI); for (let i = 0; i <= 34; i++) { const u = -18 + i * 0.3; beam(I, [u, 0.1, 62], [u, g(u), 62], 0.05); if (i) for (const y of [0, 1]) beam(I, [u - 0.3, y ? g(u - 0.3) : 0.5, 62], [u, y ? g(u) : 0.5, 62], 0.09); } }
  // transformers with their finned radiators and three bushings, and the equipment cabins by the alley
  const tr = part((T) => { box(T, -1.6, 1.6, 0.5, 3.4, -1.3, 1.3); box(T, -2.2, 2.2, 0, 0.5, -1.8, 1.8); box(T, -1, 1, 4.3, 5, 0.4, 1.3, ""); for (const z of [-0.8, -0.2]) for (const x of [-1.2, 1.2]) beam(T, [x, 3.4, z], [x * 1.1, 4.9, z], 0.16); beam(T, [0.8, 3.4, 0.9], [0.8, 4.4, 0.9], 0.2); });
  const fin = part((T) => { for (const [x0, x1, z, s] of [[-1.5, 1.5, -2.9, 1], [1.7, 3.3, -0.9, 0]]) for (let i = 0; i < 8; i++) if (s) box(T, x0 + i * 0.4, x0 + i * 0.4 + 0.14, 0.9, 3.7, z, z + 1.55); else box(T, x0, x1, 0.9, 3.7, z + i * 0.3, z + i * 0.3 + 0.12); });
  const xf = [[10.2, 0, 15.6], [22.3, 0, 15.6], [-3, 0, 58.2], [9, 0, 57.6], [21.3, 0, 57.2]]; inst("transformers", "unit", tr, xf); inst("radiators", "unit-dark", fin, xf);
  for (const [u, v, w] of [[-6.6, 12, 6], [0.4, 12, 6], [0.4, 14.3, 6], [0.4, 17.3, 6], [0.4, 19.6, 6], [-22, 60.3, 6]]) { box(G("pale"), u - w / 2, u + w / 2, 0.2, 2.8, v - 0.95, v + 0.95); box(G("unit-dark"), u - w / 2 + 0.4, u - w / 2 + 1.4, 2.8, 3, v - 0.5, v + 0.5); }
  // the yard's ground
  for (const [a, b, c, d] of [[-19.3, -8.3, 14.1, 57.6], [-8.3, 29.6, 45.5, 51], [-7.2, 29.6, 51, 61.3], [-33.2, -8, 57.6, 61.6], [-8.3, 29.6, 9.4, 26.35], [-33, -8.3, 9.8, 14.1]]) top("concrete", a, b, c, d, 0.06);

  // ================================================================ sidewalks on the three streets, trees and planting beds
  const slab = (a, b, c, d) => { top("walk", a, b, c, d, 0.15); for (const f of Object.values(sides([a, b, c, d]))) f.flat(G("curb"), 0, f.L, 0, 0.15); };
  slab(-31, 38, -62.6, -58.3); slab(33.4, 38, -58.3, -1.4); slab(30.6, 38, 8, 68.5); slab(-18.8, 30.6, 62.95, 68.5); slab(-33.2, -18.8, 64.3, 68.5);
  const bed = (a, b, c, d) => box(G("soil"), a, b, 0.05, 0.24, c, d); bed(-7, 28.6, 64.2, 66.2); bed(-32.6, -19.4, 62.5, 64.2); bed(31.3, 33.1, 10, 26); bed(31.3, 33.1, 45, 59);
  const hedge = []; for (let u = -6.4; u < 28; u += 1.35) hedge.push([u, 0.2, 65.2, u, 1]); for (let u = -32; u < -19.6; u += 1.3) hedge.push([u, 0.2, 63.3, u, 1.15]); for (let v = 10.8; v < 26; v += 1.35) hedge.push([32.2, 0.2, v, v, 0.95]); for (let v = 45.8; v < 59; v += 1.35) hedge.push([32.2, 0.2, v, v, 0.95]);
  inst("hedges", "hedge", leaves(1, 0.8, 0.45, 0.8, 4, 0), hedge);
  trees([[35.4, 12, 7.6], [35.6, 19, 6.8], [35.4, 27.4, 8.6], [35.8, 34, 7.6], [35.4, 40.5, 8.2], [35.6, 49, 8.4], [35.4, 56, 8.6], [-4, 66.2, 7.6], [2.4, 66.4, 7.2], [10, 66.2, 7.8], [17, 66.4, 7.4], [25, 66.2, 8], [35.6, -54, 5.4], [35.6, -48, 4.8], [35.8, -42.5, 5.2], [35.6, -36.6, 5.4], [35.8, -27.5, 6.2], [35.6, -19, 5.8], [35.6, -12, 6.6]]);
  return finish(group, { stories: 6 });
}

// ================================================================ parts and looks this file draws with, in metres
const KX = (lat) => 111320 * Math.cos(lat * Math.PI / 180), KY = 111070;
const rng = (seed) => () => {                                                 // seeded random (mulberry32)
  seed = (seed + 0x6D2B79F5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const unit = (a) => { const l = Math.hypot(...a) || 1; return a.map((v) => v / l); };
const T0 = () => ({ p: [], u: [] });
function quad(T, a, b, c, d, n, uvs) {                                        // a-b-c-d facing n; uvs default to metres on the face
  const cr = cross(sub(b, a), sub(c, a));
  if (cr[0] * n[0] + cr[1] * n[1] + cr[2] * n[2] < 0) { [b, d] = [d, b]; if (uvs) uvs = [uvs[0], uvs[3], uvs[2], uvs[1]]; }
  let uv;
  if (Math.abs(n[1]) > 0.7) uv = (v) => [v[0], v[2]];
  else { const l = Math.hypot(n[0], n[2]) || 1, tx = -n[2] / l, tz = n[0] / l; uv = (v) => [v[0] * tx + v[2] * tz, v[1]]; }
  const vs = [a, b, c, d], q = uvs || vs.map(uv);
  for (const i of [0, 1, 2, 0, 2, 3]) { T.p.push(...vs[i]); T.u.push(...q[i]); }
}
function box(T, x0, x1, y0, y1, z0, z1, skip = "y") {                         // skip: faces nobody sees, of "x X y Y z Z" (capital: the far side)
  const v = (i, j, k) => [i ? x1 : x0, j ? y1 : y0, k ? z1 : z0], on = (f) => !skip.includes(f);
  if (on("X")) quad(T, v(1, 0, 0), v(1, 1, 0), v(1, 1, 1), v(1, 0, 1), [1, 0, 0]);
  if (on("x")) quad(T, v(0, 0, 0), v(0, 0, 1), v(0, 1, 1), v(0, 1, 0), [-1, 0, 0]);
  if (on("Y")) quad(T, v(0, 1, 0), v(0, 1, 1), v(1, 1, 1), v(1, 1, 0), [0, 1, 0]);
  if (on("y")) quad(T, v(0, 0, 0), v(1, 0, 0), v(1, 0, 1), v(0, 0, 1), [0, -1, 0]);
  if (on("Z")) quad(T, v(0, 0, 1), v(1, 0, 1), v(1, 1, 1), v(0, 1, 1), [0, 0, 1]);
  if (on("z")) quad(T, v(0, 0, 0), v(0, 1, 0), v(1, 1, 0), v(1, 0, 0), [0, 0, -1]);
}
function beam(T, a, b, w) {                                                   // a square-section member from a to b
  const d = unit(sub(b, a)), s = unit(cross(d, Math.abs(d[1]) > 0.9 ? [1, 0, 0] : [0, 1, 0])), u = cross(s, d), neg = (v) => v.map((x) => -x);
  const c = (P, i, j) => [0, 1, 2].map((k) => P[k] + s[k] * i * w / 2 + u[k] * j * w / 2);
  quad(T, c(a, 1, -1), c(b, 1, -1), c(b, 1, 1), c(a, 1, 1), s); quad(T, c(a, -1, -1), c(b, -1, -1), c(b, -1, 1), c(a, -1, 1), neg(s));
  quad(T, c(a, -1, 1), c(b, -1, 1), c(b, 1, 1), c(a, 1, 1), u); quad(T, c(a, -1, -1), c(b, -1, -1), c(b, 1, -1), c(a, 1, -1), neg(u));
}
// A wall's own frame from plan point a to b, left to right as seen from outside: at(s, y, out) is s along it, y up, `out` in front
function frame(a, b) {
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]), d = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], n = [-d[1], 0, d[0]];
  const at = (s, y, o = 0) => [a[0] + d[0] * s + n[0] * o, y, a[1] + d[1] * s + n[2] * o], t = [d[0], 0, d[1]], m = t.map((v) => -v);
  return { L, n, at, t, m,
    flat: (T, s0, s1, y0, y1, o = 0, uvs) => quad(T, at(s0, y0, o), at(s1, y0, o), at(s1, y1, o), at(s0, y1, o), n, uvs),
    bar: (T, s0, s1, y0, y1, o0, o1) => {                                      // a box standing off the wall from o0 to o1
      quad(T, at(s0, y0, o1), at(s1, y0, o1), at(s1, y1, o1), at(s0, y1, o1), n);
      quad(T, at(s0, y0, o0), at(s0, y0, o1), at(s0, y1, o1), at(s0, y1, o0), m); quad(T, at(s1, y0, o0), at(s1, y0, o1), at(s1, y1, o1), at(s1, y1, o0), t);
      quad(T, at(s0, y1, o0), at(s1, y1, o0), at(s1, y1, o1), at(s0, y1, o1), [0, 1, 0]); if (y0 > 0.3) quad(T, at(s0, y0, o0), at(s1, y0, o0), at(s1, y0, o1), at(s0, y0, o1), [0, -1, 0]);
    } };
}
// The drawing kit: materials M, one bag of triangles per material, windows, trees, and finish() to make the meshes
function kit(THREE, slug, body) {
  const hasDom = typeof document !== "undefined", M = {}, B = {}, G = (m) => (B[m] ??= T0());
  let tris = 0;
  const shade = (hex, k) => "#" + new THREE.Color(hex).multiplyScalar(k).getHexString();
  const tex = (cw, ch, draw, w = 1, h = 1) => {                               // a canvas texture covering w by h metres
    if (!hasDom) return null;
    const cv = document.createElement("canvas"); cv.width = cw; cv.height = ch; draw(cv.getContext("2d"), cw, ch);
    const t = new THREE.CanvasTexture(cv); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(1 / w, 1 / h); t.anisotropy = 8;
    if (THREE.SRGBColorSpace) t.colorSpace = THREE.SRGBColorSpace;
    return t;
  };
  const mat = (name, color, map, extra = {}) => (M[name] = new THREE.MeshStandardMaterial({ name, color: map ? 0xffffff : color, roughness: 0.88, metalness: 0, ...(map ? { map } : {}), ...extra }));
  // Brick: courses and mottling painted faintly, a few darker bricks and soft streaks of grime; `groove` adds a deeper joint every so many metres
  const brick = (hex, seed, groove = 0) => tex(512, 512, (g) => {
    const r = rng(seed); g.fillStyle = shade(hex, 1); g.fillRect(0, 0, 512, 512);
    for (let j = 0; j < 64; j++) for (let i = 0; i < 17; i++) { g.fillStyle = shade(hex, 0.86 + r() * 0.26); g.fillRect(i * 32 - (j % 2) * 16, j * 8, 31, 7); }
    for (let i = 0; i < 26; i++) { const x = r() * 512, y = r() * 512, l = 60 + r() * 200, v = g.createLinearGradient(0, y, 0, y + l); v.addColorStop(0, "rgba(45,30,25,.1)"); v.addColorStop(1, "rgba(45,30,25,0)"); g.fillStyle = v; g.fillRect(x, y, 10 + r() * 50, l); }
    if (groove) for (let y = 0; y < 512; y += 512 / (4.8 / groove)) { g.fillStyle = "rgba(40,22,18,.55)"; g.fillRect(0, y, 512, 5); }
  }, 4.8, 4.8);
  const speckle = (hex, seed, joint, w, k = 0.13) => tex(256, 256, (g) => {     // stone, concrete, roofing; joint: panel lines
    const r = rng(seed); g.fillStyle = shade(hex, 1); g.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 1100; i++) { g.fillStyle = shade(hex, 1 - k + r() * k * 1.7); g.fillRect(r() * 256, r() * 256, 4, 4); }
    for (let i = 0; i < 9; i++) { const x = r() * 256, y = r() * 256, v = g.createRadialGradient(x, y, 0, x, y, 55); v.addColorStop(0, "rgba(80,74,62,.045)"); v.addColorStop(1, "rgba(80,74,62,0)"); g.fillStyle = v; g.fillRect(x - 55, y - 55, 110, 110); }
    if (joint) { g.fillStyle = shade(hex, 0.74); g.fillRect(0, 0, 256, 3); g.fillRect(0, 0, 3, 256); }
  }, w, w);
  /*
   * Window glass: 8 looks side by side (dark rooms, sky, half-drawn shades), each cols by rows panes with painted bars, so the bars
   * blur with distance instead of shimmering.
   */
  const glazing = (seed, cols, rows, bar, tone = 1, shades = 2, widths = null) => tex(1024, 256, (g) => {
    const r = rng(seed), W = 128, xs = [0]; for (let i = 0; i < cols; i++) xs.push(xs[i] + (widths ? widths[i] : 1 / cols));
    for (let i = 0; i < 8; i++) {
      const x = i * W, sky = i > 2 && i < 6, v = g.createLinearGradient(0, 0, 0, 256), [a, b] = sky ? [0x4f6068, 0x2f3b40] : [0x36454b, 0x222c30];
      v.addColorStop(0, shade(a, tone)); v.addColorStop(1, shade(b, tone)); g.fillStyle = v; g.fillRect(x, 0, W, 256);
      for (let c = 0; c < cols; c++) for (let j = 0; j < rows; j++) { g.fillStyle = r() < 0.5 ? `rgba(150,178,192,${r() * 0.2})` : `rgba(8,14,18,${r() * 0.3})`; g.fillRect(x + xs[c] * W, j * 256 / rows, W, 256 / rows); }
      if (i >= 8 - shades) { g.fillStyle = "rgba(205,208,200,.72)"; g.fillRect(x, 0, W, 70 + r() * 90); }
      g.fillStyle = "rgba(190,210,220,.13)"; g.beginPath(); g.moveTo(x + 40, 0); g.lineTo(x + 92, 0); g.lineTo(x + 30, 256); g.lineTo(x, 256); g.lineTo(x, 130); g.fill();
      g.fillStyle = bar; for (let c = 0; c <= cols; c++) g.fillRect(x + Math.min(xs[c] * W - 2, W - 4) + (c ? 0 : 2), 0, 4, 256); for (let j = 0; j <= rows; j++) g.fillRect(x, Math.min(Math.max(j * 256 / rows - 3, 0), 250), W, 6);
    }
  });
  const gr = rng(slug.length * 97 + 5);
  const pane = (f, m, s0, s1, y0, y1, o) => { const i = Math.floor(gr() * 8), a = i / 8 + 0.001, b = (i + 1) / 8 - 0.001; f.flat(G(m), s0, s1, y0, y1, o, [[a, 0.002], [b, 0.002], [b, 0.998], [a, 0.998]]); };
  /*
   * A wall from s0 to s1 and y0 to y1 with real openings [s0, s1, y0, y1, { d: depth, g: glass (null for none), side: reveal, sill }].
   * The wall is cut into strips between the openings, so nothing overlaps.
   */
  const wall = (f, m, s0, s1, y0, y1, holes = [], o = 0) => {
    const ys = [...new Set([y0, y1, ...holes.flatMap((h) => [h[2], h[3]])])].filter((y) => y >= y0 && y <= y1).sort((a, b) => a - b);
    for (let j = 0; j < ys.length - 1; j++) {
      const a = ys[j], b = ys[j + 1]; let s = s0;
      for (const h of holes.filter((q) => q[2] <= a + 1e-6 && q[3] >= b - 1e-6).sort((p, q) => p[0] - q[0])) { if (h[0] > s + 1e-6) f.flat(G(m), s, h[0], a, b, o); s = h[1]; }
      if (s < s1 - 1e-6) f.flat(G(m), s, s1, a, b, o);
    }
    for (const [a, b, c, e, { d = 0.22, g = "glass", side = m, sill = "" } = {}] of holes) {
      const T = G(side), q = (p, r) => [f.at(p[0], p[1], o), f.at(p[0], p[1], o - d), f.at(r[0], r[1], o - d), f.at(r[0], r[1], o)];
      quad(T, ...q([a, c], [a, e]), f.t); quad(T, ...q([b, c], [b, e]), f.m); quad(T, ...q([a, e], [b, e]), [0, -1, 0]); if (c > 0.05) quad(T, ...q([a, c], [b, c]), [0, 1, 0]);
      if (g) pane(f, g, a, b, c, e, o - d);
      if (sill) f.bar(G(sill), a - 0.1, b + 0.1, c - 0.2, c - 0.01, o - 0.05, o + 0.07);
    }
  };
  const geoOf = (T) => {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(T.p, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(T.u, 2));
    if (T.n) g.setAttribute("normal", new THREE.Float32BufferAttribute(T.n, 3)); else g.computeVertexNormals();
    return g;
  };
  const dummy = new THREE.Object3D(), part = (draw) => { const T = T0(); draw(T); return T; };
  const inst = (name, m, T, places) => {                                      // one part repeated: [u, h, v, turn, scale]
    const im = new THREE.InstancedMesh(geoOf(T), M[m], places.length);
    places.forEach(([x, y, z, r = 0, k = 1], i) => { dummy.scale.setScalar(k); dummy.position.set(x, y, z); dummy.rotation.set(0, r, 0); dummy.updateMatrix(); im.setMatrixAt(i, dummy.matrix); });
    im.name = `${slug}-${name}`; body.add(im); tris += T.p.length / 9 * places.length;
  };
  const top = (m, a, b, c, d, y) => quad(G(m), [a, y, c], [b, y, c], [b, y, d], [a, y, d], [0, 1, 0]);
  // Overlapping leafy blobs with smooth normals: tree crowns, hedges and potted plants
  const leaves = (n, R, h, r0, seed, detail = 1) => {
    const T = { p: [], u: [], n: [] }, r = rng(seed), g = new THREE.IcosahedronGeometry(1, detail), pos = g.attributes.position, uv = g.attributes.uv;
    for (let i = 0; i < n; i++) {
      const a = i * 2.4, k = Math.sqrt((i + 0.5) / n), y = h + (r() - 0.42) * R * 1.9 * (1.15 - k * 0.55), cx = n > 1 ? Math.cos(a) * k * R * 0.72 : 0, cz = n > 1 ? Math.sin(a) * k * R * 0.72 : 0, s = r0 * (0.8 + r() * 0.5);
      for (let j = 0; j < pos.count; j++) {
        const v = [pos.getX(j), pos.getY(j), pos.getZ(j)], w = s * (1 + 0.16 * Math.sin(v[0] * 5 + i) * Math.cos(v[2] * 4 - i));
        T.p.push(cx + v[0] * w, y + v[1] * w * 0.85, cz + v[2] * w); T.u.push(uv.getX(j) * s * 1.5 + i * 0.37, uv.getY(j) * s + i * 0.21); T.n.push(...unit([v[0] + cx / R * 0.8, v[1] + 0.35, v[2] + cz / R * 0.8]));
      }
    }
    return T;
  };
  const leafTex = (hex, seed) => tex(128, 128, (g) => {
    const r = rng(seed); g.fillStyle = shade(hex, 0.7); g.fillRect(0, 0, 128, 128);
    for (let i = 0; i < 560; i++) { g.fillStyle = shade(hex, 0.62 + r() * 0.75); g.beginPath(); g.ellipse(r() * 128, r() * 128, 3 + r() * 3, 1.8 + r() * 1.6, r() * 3.1, 0, 7); g.fill(); }
  });
  const trees = (list, seed = 5) => {                                         // [u, v, height in metres]; base just under the walk
    const at = list.map(([u, v, h], i) => [u, 0, v, i * 2.1, h / 8]);
    inst("tree-trunks", "bark", part((T) => { beam(T, [0, 0, 0], [0.05, 3.6, 0.03], 0.22); for (const [x, z] of [[1, 0.4], [-0.8, 0.7], [0.1, -1]]) beam(T, [0.05, 3, 0.03], [x, 5.6, z], 0.1); }), at);
    inst("tree-crowns", "leaf", leaves(11, 2.4, 5.6, 1.15, seed), at);
  };
  const finish = (group, extra = {}) => {                                     // one mesh per material
    for (const [name, T] of Object.entries(B)) {
      if (!T.p.length) continue;
      const mesh = new THREE.Mesh(geoOf(T), M[name]); mesh.name = `${slug}-${name}`; body.add(mesh); tris += T.p.length / 9;
    }
    const used = new Set(); group.traverse((o) => { if (o.isMesh) used.add(o.material.name); });
    group.userData = { triangles: Math.round(tris), materials: used.size, ...extra };
    return group;
  };
  return { M, G, tex, mat, brick, speckle, glazing, pane, wall, inst, part, top, leaves, leafTex, trees, finish, shade, hasDom };
}
