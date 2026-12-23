/*
 * 111 S. Halsted St, West Loop, Chicago: a drugstore of 1999 in red brick with stone trim and blue awnings, as it stands (2023-2025),
 * for Chicago Cityscape's Real-Time Development Map. The building, its service yard and the walk beside it; no parking lots.
 *
 * Local metres: x east, y up, z south; y = 0 is grade at 180.85 m (NAVD88). Drawn in the lot's own frame, turned 1.1 degrees.
 *   MEASURED (2022 LiDAR; outline from OpenStreetMap, checked against the 2025 County aerial): roof 7.7, parapet 10.25, corner bay
 *   12.2, drive-through canopy 7.0, yard wall 3.9, awnings and roof units.
 *   SCALED from one photo of the north side: storefronts, awnings, pilasters, cornice, small windows, the corner porch and its peak.
 *   ASSUMED: the south and east (rear) sides, the west side's bays, the drive-through's piers, yard contents.
 *   Left out: all lettering and logos.
 *
 * Sources and notes: model-library/111-s-halsted/111-s-halsted.md
 *   9,470 triangles, 19 materials. One mesh per material, InstancedMesh for repeated parts, canvas textures up to 1024 px.
 *
 *   import { buildSHalsted111, sHalsted111Site } from "./111-s-halsted.js";
 *   scene.add(buildSHalsted111({ THREE, origin: city.origin }));
 */
const SLUG = "111-s-halsted", TURN = 1.1 * Math.PI / 180;                     // the lot's turn from true east
export const S_HALSTED_111_CENTRE = [-87.64693, 41.87985];
export const S_HALSTED_111_BBOX = [-87.64727, 41.87966, -87.64659, 41.88005];   // [west, south, east, north]

// Plan outlines [u east, u, v south, v], metres from the centre, before the turn
const STORE = [-20, 20.4, -19.85, 13.45], DRIVE = [8, 15.8, 13.45, 19.05], TOWER = [-20, -12.6, -19.85, -12.2];
const toXZ = ([u, v]) => [u * Math.cos(TURN) + v * Math.sin(TURN), -u * Math.sin(TURN) + v * Math.cos(TURN)];

// The building's outlines, as closed rings of local metres [x, z, ...] from `origin`: clears the city's buildings, and the map's `replaces`
export function sHalsted111Site(origin = S_HALSTED_111_CENTRE) {
  const cx = (S_HALSTED_111_CENTRE[0] - origin[0]) * KX(origin[1]), cz = (origin[1] - S_HALSTED_111_CENTRE[1]) * KY;
  return [STORE, DRIVE].map(([a, b, c, d]) => [[a, c], [b, c], [b, d], [a, d], [a, c]].flatMap((p) => { const [x, z] = toXZ(p); return [x + cx, z + cz]; }));
}
export const sHalsted111BuildingFootprints = sHalsted111Site;                 // the name the Development Map's list uses

export function buildSHalsted111({ THREE, origin = S_HALSTED_111_CENTRE } = {}) {
  const group = new THREE.Group();
  group.name = SLUG;
  group.position.set((S_HALSTED_111_CENTRE[0] - origin[0]) * KX(origin[1]), 0, (origin[1] - S_HALSTED_111_CENTRE[1]) * KY);
  const body = new THREE.Group(); body.name = `${SLUG}-body`; body.rotation.y = TURN; group.add(body);
  const { G, tex, mat, brick, speckle, glazing, pane, wall, inst, part, top, leafTex, trees, finish } = kit(THREE, SLUG, body);

  // ---------------------------------------------------------------- looks: matte everywhere, for the Development Map
  const metal = { roughness: 0.6, metalness: 0.15 }, gl = { roughness: 0.5, metalness: 0.05 };
  mat("brick", 0x92503f, brick(0x92503f, 3)); mat("stone", 0xc6bba6, speckle(0xc6bba6, 8, false, 3, 0.09)); mat("base", 0xc2b7a3, speckle(0xc2b7a3, 9, true, 0.8, 0.09)); mat("awning", 0x3d8fd6, tex(32, 16, (g) => { g.fillStyle = "#3f93db"; g.fillRect(0, 0, 32, 16); g.fillStyle = "#2f77b5"; g.fillRect(0, 0, 3, 16); }, 0.45, 1), metal);
  mat("shop", 0x3c474b, glazing(23, 3, 2, "#c9cccb", 1.1, 0), gl); mat("window", 0xb7b9b4, glazing(24, 3, 3, "#ecebe5", 3, 0), gl); mat("corner-glass", 0x8d9da3, glazing(25, 3, 2, "#e4e5e1", 2.3, 0), gl); mat("dark", 0x2a2b2c); mat("door", 0x8a8d8c, null, metal);
  mat("roof", 0x55524d, speckle(0x55524d, 12, false, 12)); mat("unit", 0xc9cac5, null, metal); mat("unit-dark", 0x5b5f61, null, metal); mat("pad", 0xb3aea2, speckle(0xb3aea2, 15, true, 4)); mat("soffit", 0xd6cfbf); mat("lamp", 0x202224);
  mat("walk", 0xc6c2b8, speckle(0xc6c2b8, 16, true, 1.5)); mat("curb", 0xaaa69c); mat("bark", 0x5d4c3c); mat("leaf", 0x5f8a3c, leafTex(0x5f8a3c, 31), { roughness: 1 });

  const sides = ([a, b, c, d]) => ({ N: frame([b, c], [a, c]), E: frame([b, d], [b, c]), S: frame([a, d], [b, d]), W: frame([a, c], [a, d]) });
  const Q = sides(STORE), H = 9.45, PAR = 10.25, ROOF = 7.7, lamps = [];
  /*
   * One side of the store between two pilaster lines. Each bay [s0, s1, kind]: "shop" has a storefront, a sloped blue awning and a small
   * window with nothing behind it, as built; "blank" has the small window only; "plain" is brick; "dock" has a service door.
   */
  const run = (f, s0, s1, bays) => {
    const holes = [];
    for (const [a, b, kind] of bays) {
      const c = (a + b) / 2;
      if (kind === "shop") holes.push([a, b, 1.05, 3.95, { d: 0.25, g: null }]);
      if (kind === "dock") holes.push([c - 1.6, c + 1.6, 0, 3.3, { d: 0.3, g: null, side: "stone" }]);
      if (kind !== "plain") holes.push([c - 0.95, c + 0.95, 7.25, 9.0, { d: 0.12, g: "window", side: "stone" }]);
    }
    wall(f, "brick", s0, s1, 0, H, holes);
    for (const [a, b, kind] of bays) {
      const c = (a + b) / 2;
      if (kind === "shop") {
        const n = Math.max(1, Math.round((b - a) / 4)), T = G("awning"), e = 1.5;
        for (let i = 0; i < n; i++) pane(f, "shop", a + i * (b - a) / n, a + (i + 1) * (b - a) / n, 1.05, 3.95, -0.25);
        quad(T, f.at(a - 0.25, 5.0, 0.05), f.at(b + 0.25, 5.0, 0.05), f.at(b + 0.25, 3.85, e), f.at(a - 0.25, 3.85, e), unit([f.n[0], 1.2, f.n[2]])); quad(T, f.at(a - 0.25, 3.62, e), f.at(b + 0.25, 3.62, e), f.at(b + 0.25, 3.85, e), f.at(a - 0.25, 3.85, e), f.n); f.bar(T, a - 0.25, b + 0.25, 5.0, 5.25, 0, 0.1);
        for (const [s, d] of [[a - 0.25, f.m], [b + 0.25, f.t]]) quad(T, f.at(s, 5.0, 0.05), f.at(s, 3.85, e), f.at(s, 3.62, e), f.at(s, 3.62, 0.05), d);
        quad(G("dark"), f.at(a - 0.22, 3.6, 0.05), f.at(b + 0.22, 3.6, 0.05), f.at(b + 0.22, 3.6, e - 0.03), f.at(a - 0.22, 3.6, e - 0.03), [0, -1, 0]);
      }
      if (kind === "dock") f.flat(G("door"), c - 1.6, c + 1.6, 0, 3.3, -0.3);
      if (kind !== "plain") { f.bar(G("stone"), c - 1.12, c - 0.97, 7.1, 9.12, 0, 0.05); f.bar(G("stone"), c + 0.97, c + 1.12, 7.1, 9.12, 0, 0.05); }
    }
    // stone foot (cut at the doors), belt under the small windows, dentil cornice and coping
    let s = s0; for (const [a, b, kind] of bays) if (kind === "dock") { const c = (a + b) / 2; f.bar(G("base"), s, c - 1.75, 0, 1.0, 0, 0.12); s = c + 1.75; } f.bar(G("base"), s, s1, 0, 1.0, 0, 0.12);
    f.bar(G("stone"), s0, s1, 6.88, 7.04, 0, 0.07); f.flat(G("stone"), s0, s1, H, PAR); f.bar(G("stone"), s0, s1, PAR - 0.18, PAR, 0, 0.18); f.bar(G("stone"), s0, s1, H - 0.05, H + 0.1, 0, 0.08);
    for (let k = s0 + 0.2; k < s1 - 0.3; k += 0.62) f.bar(G("stone"), k, k + 0.3, H + 0.22, H + 0.42, 0, 0.09);
  };
  const pilaster = (f, s, w = 0.9, h = PAR) => { f.bar(G("brick"), s - w / 2, s + w / 2, 1.0, h - 1.3, 0, 0.22); f.bar(G("base"), s - w / 2 - 0.06, s + w / 2 + 0.06, 0, 1.0, 0, 0.3); f.bar(G("stone"), s - w / 2 - 0.05, s + w / 2 + 0.05, 3.55, 4.55, 0.0, 0.28); f.bar(G("stone"), s - w / 2 - 0.06, s + w / 2 + 0.06, h - 1.3, h + 0.35, -0.3, 0.3); f.bar(G("stone"), s - w / 2 - 0.16, s + w / 2 + 0.16, h + 0.2, h + 0.42, -0.35, 0.4); lamps.push([...f.at(s, 4.0, 0.3), Math.atan2(f.n[0], f.n[2])]); };
  run(Q.N, 0, 33, [[0.95, 5.3, "blank"], [6.4, 11.4, "shop"], [12.4, 19.3, "shop"], [20.3, 27.1, "shop"], [28.2, 32.3, "shop"]]); for (const s of [0.45, 5.85, 11.9, 19.8, 27.65]) pilaster(Q.N, s);
  run(Q.W, 7.65, 33.3, [[8.5, 15.6, "shop"], [16.7, 24, "shop"], [25.1, 32.3, "shop"]]); for (const s of [16.15, 24.55, 32.85]) pilaster(Q.W, s);
  run(Q.S, 0, 40.4, [[1, 9, "blank"], [10, 18, "blank"], [19, 27, "blank"], [28.5, 35, "plain"], [36, 39.5, "plain"]]); for (const s of [0.45, 9.5, 18.5, 27.4, 36.4, 39.95]) pilaster(Q.S, s);
  run(Q.E, 0, 33.3, [[1, 8, "dock"], [9, 16, "blank"], [17, 24, "dock"], [25, 32.3, "blank"]]); for (const s of [0.45, 8.5, 16.5, 24.5, 32.85]) pilaster(Q.E, s);

  // The corner bay at Halsted St: an open porch below, a wide window under a peaked stone top
  const V = sides(TOWER), peak = (f) => {
    const L = f.L, y0 = 11.05, y1 = 11.75, T = G("stone"), c = L / 2;
    wall(f, "brick", 0, L, 0, 7.15, [[1.35, L - 1.15, 0, 3.9, { d: 0.9, g: null }]]);
    f.flat(G("brick"), 0, 1.15, 7.15, 10.4); f.flat(G("brick"), L - 1.15, L, 7.15, 10.4); f.bar(T, 1.2, L - 1.2, 7.0, 7.2, 0, 0.1); f.bar(T, 0, L, 3.9, 4.45, 0, 0.12); f.bar(T, c - 0.25, c + 0.25, 3.9, 4.7, 0.12, 0.2);
    for (let i = 0; i < 2; i++) pane(f, "corner-glass", 1.15 + i * (L - 2.3) / 2, 1.15 + (i + 1) * (L - 2.3) / 2, 7.15, 10.9, -0.2);
    for (const s of [1.15, L - 1.15]) quad(G("stone"), f.at(s, 7.15, 0), f.at(s, 7.15, -0.2), f.at(s, 11, -0.2), f.at(s, 11, 0), s < 2 ? f.t : f.m);
    // stone head, sloped with the window's top, and its raised edge
    for (const [a, b, ha, hb] of [[1.15, c, 10.05, 10.75], [c, L - 1.15, 10.75, 10.05]]) quad(T, f.at(a, ha, 0), f.at(b, hb, 0), f.at(b, b === c ? 12.45 : y1, 0), f.at(a, a === c ? 12.45 : y1, 0), f.n);
    for (const [a, b, ya, yb] of [[0.9, c, y1, 12.45], [c, L - 0.9, 12.45, y1]]) { const P = [[0, 0.22], [-0.35, 0.22]]; quad(T, f.at(a, ya - 0.05, 0.22), f.at(b, yb - 0.05, 0.22), f.at(b, yb + 0.2, 0.22), f.at(a, ya + 0.2, 0.22), f.n); quad(T, f.at(a, ya + 0.2, P[0][1]), f.at(b, yb + 0.2, P[0][1]), f.at(b, yb + 0.2, -0.35), f.at(a, ya + 0.2, -0.35), [0, 1, 0]); quad(T, f.at(a, ya - 0.05, 0), f.at(b, yb - 0.05, 0), f.at(b, yb - 0.05, 0.22), f.at(a, ya - 0.05, 0.22), [0, -1, 0]); }
    f.bar(T, c - 0.22, c + 0.22, 12.1, 12.85, 0.22, 0.32);
    for (const s of [0.57, L - 0.57]) { f.bar(T, s - 0.57, s + 0.57, 10.4, 12.0, -0.3, 0.14); f.bar(T, s - 0.65, s + 0.65, 12.0, 12.25, -0.35, 0.3); f.bar(G("brick"), s - 0.5, s + 0.5, 4.45, 10.4, 0, 0.1); f.bar(G("base"), s - 0.57, s + 0.57, 0, 1.0, 0, 0.14); f.bar(T, s - 0.57, s + 0.57, 3.0, 3.9, 0, 0.16); lamps.push([...f.at(s, 3.5, 0.16), Math.atan2(f.n[0], f.n[2])]); }
  };
  peak(V.N); peak(V.W);
  { // the tower's two faces above the main roof, its roof, and the porch with glass doors
    for (const f of [V.E, V.S]) { f.flat(G("brick"), 0, f.L, ROOF, 11.4); f.flat(G("stone"), 0, f.L, 11.4, 12.2); }
    top("roof", -19.7, -12.6, -19.5, -12.2, 12.1); quad(G("soffit"), [-19.1, 3.9, -18.95], [-13.4, 3.9, -18.95], [-13.4, 3.9, -13], [-19.1, 3.9, -13], [0, -1, 0]); top("walk", -20, -13.4, -19.85, -13, 0.06);
    const a = frame([-13.4, -13], [-19.6, -13]), b = frame([-13.4, -19.6], [-13.4, -13]); for (const f of [a, b]) { f.flat(G("brick"), 0, f.L, 3.0, 3.9); f.flat(G("brick"), 0, 0.6, 0, 3); f.flat(G("brick"), f.L - 0.6, f.L, 0, 3); for (let i = 0; i < 2; i++) pane(f, "shop", 0.6 + i * (f.L - 1.2) / 2, 0.6 + (i + 1) * (f.L - 1.2) / 2, 0, 3, 0); }
  }
  // Parapet's inside, main roof, and the units the aerial shows
  { const [a, b, c, d] = STORE, w = 0.5, T = G("stone"); 
    const inner = [frame([a + w, d - w], [a + w, -12.2]), frame([-12.6, c + w], [b - w, c + w]), frame([b - w, c + w], [b - w, d - w]), frame([b - w, d - w], [a + w, d - w])];
    for (const f of inner) { f.flat(G("brick"), 0, f.L, ROOF, PAR); }
    box(T, -12.6, b, PAR - 0.02, PAR + 0.1, c, c + w); box(T, a, b, PAR - 0.02, PAR + 0.1, d - w, d); box(T, a, a + w, PAR - 0.02, PAR + 0.1, -12.2, d - w, "yzZ"); box(T, b - w, b, PAR - 0.02, PAR + 0.1, c + w, d - w, "yzZ");
    top("roof", a + 0.3, b - 0.3, c + 0.3, d - 0.3, ROOF);
    for (const [u, v, q] of [[-7.5, -11, 1], [6, -11, 1], [-12, 3.2, 1], [6.4, 4, 1], [16.4, -3.4, -1], [-10, 8.6, 1], [10.5, 8.8, 1]]) {
      top("pad", u - 2.4, u + 2.4, v - 1.5, v + 1.5, ROOF + 0.06); box(G("unit"), u - 1.5, u + 1.5, ROOF + 0.3, 9.4, v - 0.95, v + 0.95); box(G("unit-dark"), u - 1.1, u + 0.1, 9.4, 9.55, v - 0.6, v + 0.6); const x = q > 0 ? [u + 1.5, u + 4.4] : [u - 4.4, u - 1.5]; box(G("unit"), x[0], x[1], ROOF + 0.5, 8.7, v - 0.28, v + 0.28); box(G("unit-dark"), u - 1.52, u + 1.52, ROOF, ROOF + 0.3, v - 0.97, v + 0.97); }
    for (let i = 0; i < 6; i++) box(G("unit"), -12.4 + i * 1.35, -12.1 + i * 1.35, ROOF + 0.2, ROOF + 0.55, -7, 1); box(G("unit"), -13.6, -3, ROOF + 0.2, ROOF + 0.6, -2.4, -2);
    for (const [u, v] of [[0.6, -15.5], [0.8, 4.6], [-14, -9], [17.6, -17]]) box(G("unit"), u - 0.45, u + 0.45, ROOF, ROOF + 0.7, v - 0.45, v + 0.45);
  }
  // Drive-through canopy on the south side: brick piers, stone beam, the pharmacy window behind it
  { const [a, b, , d] = DRIVE, f = Q.S, T = G("stone"); for (const u of [a, b - 0.9]) { box(G("brick"), u, u + 0.9, 1, 4.4, d - 0.9, d, "yY"); box(G("base"), u - 0.07, u + 0.97, 0, 1, d - 0.97, d + 0.07); }
    box(G("brick"), a, b, 4.9, 6.55, 13.48, d, "yYz"); box(T, a - 0.08, b + 0.08, 4.4, 4.9, 13.72, d + 0.08, ""); box(T, a - 0.12, b + 0.12, 6.55, 7.0, 13.72, d + 0.12, "z"); quad(G("soffit"), [a, 4.38, 13.7], [b, 4.38, 13.7], [b, 4.38, d - 0.1], [a, 4.38, d - 0.1], [0, -1, 0]); top("roof", a + 0.3, b - 0.3, 14, d - 0.3, 7.04);
    f.bar(G("door"), 30.6, 33, 1.0, 2.5, 0, 0.35); pane(f, "shop", 30.7, 32.9, 1.1, 2.4, 0.37); }
  // Service yard behind, toward the expressway: a brick screen wall round a concrete pad, a compactor and bins
  { const wl = (x0, x1, z0, z1) => { box(G("brick"), x0, x1, 0, 3.75, z0, z1, "yY"); box(G("stone"), x0 - 0.06, x1 + 0.06, 3.75, 3.95, z0 - 0.06, z1 + 0.06, ""); }; wl(27, 27.35, -14.5, 12.6); wl(20.75, 27, 12.25, 12.6); wl(24.4, 27, -14.5, -14.15);
    top("pad", 20.4, 27, -14.15, 12.25, 0.06); box(G("unit-dark"), 21.4, 23.4, 0, 1.6, 4, 9.5); box(G("awning"), 24.4, 26.4, 0, 1.4, 8, 10); box(G("unit-dark"), 24.4, 26.4, 0, 1.4, 4.6, 6.6); }
  // Halsted St's sidewalk beside the store, lamps on the pilasters, street trees
  top("walk", -27.4, -20, -21.5, 14.2, 0.15); for (const f of Object.values(sides([-27.4, -20, -21.5, 14.2]))) f.flat(G("curb"), 0, f.L, 0, 0.15);
  top("walk", -20, 20.4, -21.5, -19.85, 0.15); frame([20.4, -21.5], [-20, -21.5]).flat(G("curb"), 0, 40.4, 0, 0.15);
  inst("lamps", "lamp", part((T) => { box(T, -0.05, 0.05, -0.25, 0.25, 0, 0.3, ""); box(T, -0.15, 0.15, 0.05, 0.5, 0.2, 0.5, ""); box(T, -0.2, 0.2, 0.5, 0.6, 0.15, 0.55, ""); }), lamps);
  trees([[-25.6, -19, 5.4], [-25.6, -9.8, 5.8], [-25.4, 1.5, 5], [-25.4, 11.6, 7.4]]);
  return finish(group, { stories: 2 });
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
