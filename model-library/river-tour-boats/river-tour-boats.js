// Three Chicago River tour boats with passengers aboard, for the river shot of the cab-ride films and any other view of the river:
//   "lady"   a white and green tour boat in the style of a 1920s yacht, 98 x 32 ft, after Chicago's Leading Lady (Burger Boat, 2011)
//   "star"   a blue and white double-decker with a canopy aft, 79 x 28 ft, after Shoreline Sightseeing's Bright Star
//   "taxi"   a yellow Chicago Water Taxi, 66 x 19 ft, after the Wendella Limited
//
// Coordinates of one boat: metres, bow toward +x, port toward -z, y = 0 the waterline. The set stands on the river by Roosevelt Rd.
// Measured: lengths and beams (builder's and vessel lists; the taxi's beam is assumed). From Steven Vance's photos, 2024 and 2026: shapes, decks,
//   colors, seating. Assumed: heights (kept under 5.4 m, to pass the bridges), window counts, what the photos don't show. The operators' logos are left off.
// Sources: river-tour-boats.md.
//
//   scene.add(buildRiverTourBoats({ THREE, origin, waterY }));                         the three, underway
//   const b = buildTourBoat({ THREE, kind: "lady" }); placeOnRiver(b, { origin, waterY, s, lane, north });     one, s metres up the river from 16th St
export const RIVER_TOUR_BOATS_CENTRE = [-87.63469, 41.8669];
const C0 = RIVER_TOUR_BOATS_CENTRE, KY = 111070, kx = (lat) => 111320 * Math.cos(lat * Math.PI / 180), KX = kx(C0[1]);
export const RIVER_TOUR_BOATS_BBOX = [C0[0] - 75 / KX, C0[1] - 230 / KY, C0[0] + 75 / KX, C0[1] + 230 / KY].map((v) => +v.toFixed(6));
export function riverTourBoatsBuildingFootprints() { return []; }                     // boats: they replace no building
export const riverTourBoatsSite = riverTourBoatsBuildingFootprints;
/** The middle of the South Branch, 16th St to Jackson Blvd, south to north (from OpenStreetMap's water; it's about 60 m wide). */
export const SOUTH_BRANCH = [[-87.63452, 41.8605], [-87.63458, 41.8621], [-87.63462, 41.8637], [-87.63463, 41.8653], [-87.63469, 41.8669], [-87.63477, 41.8677], [-87.6349, 41.8685], [-87.63502, 41.8693], [-87.63513, 41.8701], [-87.63525, 41.8709], [-87.63539, 41.8717], [-87.63558, 41.8725], [-87.63577, 41.8733], [-87.63594, 41.8741], [-87.6362, 41.8749], [-87.63675, 41.8757], [-87.63736, 41.8765]];

/** Put a boat on the river: s metres up from the south end of SOUTH_BRANCH, lane metres east of the middle, heading north or south. */
export function placeOnRiver(boat, { origin = C0, waterY = 0, s = 0, lane = 0, north = true }) {
  const P = SOUTH_BRANCH.map(([lon, lat]) => [(lon - origin[0]) * kx(origin[1]), (origin[1] - lat) * KY]), at = (q) => { let d = Math.max(0, q); for (let i = 1; i < P.length; i++) { const l = Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]); if (d <= l || i === P.length - 1) { const k = d / l; return [P[i - 1][0] + (P[i][0] - P[i - 1][0]) * k, P[i - 1][1] + (P[i][1] - P[i - 1][1]) * k]; } d -= l; } };
  // the course is taken over 80 m, so a boat turns gently through the river's bends
  const a = at(Math.max(0, s - 40)), b = at(s + 40), c = at(s), l = Math.hypot(b[0] - a[0], b[1] - a[1]), dx = (b[0] - a[0]) / l, dz = (b[1] - a[1]) / l, m = [(a[0] + b[0] + 2 * c[0]) / 4, (a[1] + b[1] + 2 * c[1]) / 4];
  boat.position.set(m[0] - dz * lane, waterY, m[1] + dx * lane); boat.rotation.y = Math.atan2(-dz, dx) + (north ? 0 : Math.PI); return boat;
}

const KIND = {
  lady: { L: 29.8, B: 9.75, deck: 1.05, upper: 3.3, bow: 0.3, cab: [0.1, 0.775], top: [0.015, 0.83], ph: [0.63, 0.735, 4.6], canopy: null, hull: "#f1f0ea", low: "#f1f0ea", boot: "#2c6a4d", trim: "#2c6a4d", cap: "#a4593a", floor: "#2f7355", wall: "#f3f2ec", rail: "solid", seat: "#4b4f52", phRoof: "#f4f3ee", full: 0.62, stern: 0.1 },
  star: { L: 24.2, B: 8.5, deck: 1.05, upper: 3.35, bow: 0.3, cab: [0.05, 0.8], top: [0.01, 0.86], ph: [0.7, 0.8, 2.6], canopy: [0.03, 0.42], hull: "#f3f4f2", low: "#1f4f9e", boot: "#173c7a", trim: "#1f56ad", cap: "#f3f4f2", floor: "#7f8b96", wall: "#f3f4f2", rail: "bars", seat: "#e4e6e6", phRoof: "#f3f4f2", full: 0.7, stern: 0.03 },
  taxi: { L: 20.1, B: 5.8, deck: 0.95, upper: 3.1, bow: 0.42, cab: [0.12, 0.7], top: [0.02, 0.74], ph: [0.55, 0.71, 3.3], canopy: null, hull: "#f2b61c", low: "#f2b61c", boot: "#1b1c1e", trim: "#1b1c1e", cap: "#f2b61c", floor: "#6d6a5c", wall: "#f2b61c", rail: "bars", seat: "#e9b325", phRoof: "#f0dfa2", full: 0.6, stern: 0.03 },
};
const PEOPLE = ["#23262e", "#2f3d5c", "#5b6470", "#c9c4ba", "#b8433a", "#3f6f9f", "#e6e2d8", "#7a4c3a", "#d98e4a", "#2d5a4a"], SKIN = ["#e0b592", "#c68e68", "#8c5a3c", "#5d3b28", "#edc9a8"];

export function buildTourBoat({ THREE, kind = "lady", wake = true, people = 0.7, seed = 7, mats = {} }) {
  const mat = (color, roughness, metalness = 0) => mats[color + roughness] = mats[color + roughness] || new THREE.MeshStandardMaterial({ color, roughness, metalness, name: "boat-" + color.slice(1) });   // shared by color, and between boats that are given the same mats
  const K = KIND[kind], g = new THREE.Group(); g.name = "tour-boat-" + kind; const { L, B } = K;
  let q = seed * 7919 + 13; const rnd = () => { q = (q * 16807) % 2147483647; return q / 2147483647; };
  const S = {}, tri = (m, P) => { const k = S[m] = S[m] || { p: [], n: [] }, [a, b, c, d] = P, u = c.map((v, i) => v - a[i]), w = d.map((v, i) => v - b[i]), n = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]], l = Math.hypot(...n) || 1; for (const i of [0, 1, 2, 0, 2, 3]) { k.p.push(...P[i]); k.n.push(n[0] / l, n[1] / l, n[2] / l); } };
  const box = (m, x0, x1, y0, y1, z0, z1) => { const v = (x, y, z) => [x, y, z]; tri(m, [v(x0, y0, z1), v(x1, y0, z1), v(x1, y1, z1), v(x0, y1, z1)]); tri(m, [v(x1, y0, z0), v(x0, y0, z0), v(x0, y1, z0), v(x1, y1, z0)]); tri(m, [v(x0, y0, z0), v(x0, y0, z1), v(x0, y1, z1), v(x0, y1, z0)]); tri(m, [v(x1, y0, z1), v(x1, y0, z0), v(x1, y1, z0), v(x1, y1, z1)]); tri(m, [v(x0, y1, z1), v(x1, y1, z1), v(x1, y1, z0), v(x0, y1, z0)]); tri(m, [v(x0, y0, z0), v(x1, y0, z0), v(x1, y0, z1), v(x0, y0, z1)]); };
  const COLOR = { hull: K.hull, low: K.low, boot: K.boot, trim: K.trim, cap: K.cap, floor: K.floor, wall: K.wall, glass: "#26313a", ph: K.phRoof, rail: kind === "taxi" ? "#f2b61c" : "#f2f2ee", dark: "#202225", red: "#b3262e", flagblue: "#26336b", flagwhite: "#f2f2ee" };
  // t runs from the stern (0) to the bow (1). Half the beam at the deck, and at the water, where the bow is finer
  const half = (t, w = 1) => { let h = 1; if (t < K.stern) h = 0.55 + 0.45 * Math.sqrt(Math.max(0, 1 - (1 - t / K.stern) ** 2)); const f = K.full - 0.1 * (1 - w); if (t > f) { const e = Math.min(1, (t - f) / (1 - f - 0.035 * (1 - w))); h = Math.max(0.004, Math.pow(1 - Math.pow(e, 1.9), 0.92)); } return h * B / 2 * (0.93 + 0.07 * w); };
  const X = (t) => (t - 0.5) * L, T = (a, b, n) => Array.from({ length: n + 1 }, (_, i) => a + (b - a) * i / n), sheer = (t) => K.deck + K.bow * Math.max(0, (t - 0.55) / 0.45) ** 1.6 * 2;
  const TT = [0, 0.012, 0.03, 0.06, 0.1, 0.3, 0.5, 0.58, 0.64, 0.7, 0.75, 0.8, 0.84, 0.88, 0.915, 0.945, 0.97, 0.985, 1], BUL = kind === "lady" ? 0.62 : kind === "star" ? 0.2 : 0.35;
  const edge = (t) => sheer(t) + (t > K.cab[1] - 0.05 || kind === "lady" ? BUL * Math.min(1, Math.max(kind === "lady" ? 0.25 : 0, (t - K.cab[1] + 0.05) / 0.08)) : 0);
  for (let i = 1; i < TT.length; i++) { const a = TT[i - 1], b = TT[i]; for (const s of [-1, 1]) {
    const pt = (t, f) => { const y = -0.5 + (edge(t) + 0.5) * f, w = Math.min(1, Math.max(0, y / sheer(t))); return [X(t) + (t > 0.9 ? -(1 - w) * (t - 0.9) * 10 * 0.6 : 0), y, s * half(t, w)]; }, F = (y) => (t) => (Math.min(y, edge(t)) + 0.5) / (edge(t) + 0.5);
    const bands = [["boot", () => 0, F(0.28)], ["low", F(0.28), (t) => F(sheer(t) * 0.72)(t)], ["hull", (t) => F(sheer(t) * 0.72)(t), () => 1]];
    for (const [m, lo, hi] of bands) { const P = [pt(a, lo(a)), pt(b, lo(b)), pt(b, hi(b)), pt(a, hi(a))]; tri(m, s > 0 ? P : [P[1], P[0], P[3], P[2]]); }
    const ea = [X(a), edge(a), s * half(a)], eb = [X(b), edge(b), s * half(b)], ia = [X(a), edge(a) + 0.02, s * Math.max(0, half(a) - 0.13)], ib = [X(b), edge(b) + 0.02, s * Math.max(0, half(b) - 0.13)], up = (P) => [P[0], P[1] + 0.02, P[2]], C = [up(ea), up(eb), ib, ia]; tri("cap", s > 0 ? C : [C[1], C[0], C[3], C[2]]);
    const D = [[X(a), sheer(a), ia[2]], [X(b), sheer(b), ib[2]], ib, ia]; tri("hull", s > 0 ? [D[1], D[0], D[3], D[2]] : D); }
    tri("floor", [[X(a), sheer(a), half(a) - 0.1], [X(b), sheer(b), Math.max(0, half(b) - 0.1)], [X(b), sheer(b), -Math.max(0, half(b) - 0.1)], [X(a), sheer(a), -half(a) + 0.1]]); }
  { const w = half(0), y = edge(0); tri("low", [[X(0), -0.5, -w * 0.93], [X(0), -0.5, w * 0.93], [X(0), sheer(0) * 0.72, w], [X(0), sheer(0) * 0.72, -w]]); tri("hull", [[X(0), sheer(0) * 0.72, -w], [X(0), sheer(0) * 0.72, w], [X(0), y, w], [X(0), y, -w]]); }

  // ---- a deckhouse: walls following the hull, a band of windows, a flat or rounded front ----
  const wallAt = (t, inset) => Math.max(0.3, Math.min(half(t), B / 2) - inset);
  const house = (t0, t1, y0, y1, inset, w0, w1, pane) => { const TS = T(t0, t1, 14); for (let i = 1; i < TS.length; i++) { const a = TS[i - 1], b = TS[i]; for (const s of [-1, 1]) { const f = (m, ya, yb, o) => { const za = s * (wallAt(a, inset) + o), zb = s * (wallAt(b, inset) + o), P = [[X(a), ya, za], [X(b), ya, zb], [X(b), yb, zb], [X(a), yb, za]]; tri(m, s > 0 ? P : [P[1], P[0], P[3], P[2]]); }; f("wall", y0, y1, 0); f("glass", w0, w1, 0.02); } }
    const n = Math.round((X(t1) - X(t0)) / pane); for (let i = 0; i <= n; i++) { const t = t0 + (t1 - t0) * i / n, z = wallAt(t, inset); for (const s of [-1, 1]) box(kind === "star" && i % 2 ? "trim" : "wall", X(t) - 0.09, X(t) + 0.09, w0 - 0.02, w1 + 0.02, Math.min(s * (z - 0.05), s * (z + 0.05)), Math.max(s * (z - 0.05), s * (z + 0.05))); }
    for (const [t, d] of [[t0, -1], [t1, 1]]) { const z = wallAt(t, inset), x = X(t), f = (m, a, b, c, e, o) => { const P = [[x + d * o, c, b], [x + d * o, c, a], [x + d * o, e, a], [x + d * o, e, b]]; tri(m, d > 0 ? P : [P[1], P[0], P[3], P[2]]); }; f("wall", -z, z, y0, y1, 0); const k = 4; for (let i = 0; i < k; i++) { const a = -z + 0.35 + (2 * z - 0.7) * i / k; f("glass", a + 0.12, a + (2 * z - 0.7) / k - 0.12, w0, w1, 0.02); } } };
  const D = K.deck, U = K.upper, side = kind === "taxi" ? 0.12 : 0.55;
  house(K.cab[0], K.cab[1], D, U - 0.1, side, D + 0.85, U - 0.42, kind === "taxi" ? 1.7 : 1.45);

  // ---- the upper deck: its slab, and a bulwark or rails around it ----
  const topHalf = (t) => { const [a, b] = K.top, r = 0.09; let z = Math.min(half(t) + 0.02, B / 2) - 0.03; if (t > b - r && kind !== "taxi") z = Math.min(z, B / 2 * 0.98 * (0.45 + 0.55 * Math.sqrt(Math.max(0, 1 - ((t - b + r) / r) ** 2)))); return z; };
  const UT = [...T(K.top[0], K.top[0] + 0.06, 3), ...T(K.top[0] + 0.12, K.top[1] - 0.1, 8), ...T(K.top[1] - 0.075, K.top[1], 6)], topRun = (f) => { for (let i = 1; i < UT.length; i++) for (const s of [-1, 1]) f(UT[i - 1], UT[i], s); };
  const strip = (m, y0, y1, o, both = false) => { topRun((a, b, s) => { const P = [[X(a), y0, s * (topHalf(a) + o)], [X(b), y0, s * (topHalf(b) + o)], [X(b), y1, s * (topHalf(b) + o)], [X(a), y1, s * (topHalf(a) + o)]], R = [P[1], P[0], P[3], P[2]]; tri(m, s > 0 ? P : R); if (both) tri(m, (s > 0 ? R : P).map((p) => [p[0], p[1], p[2] - s * 0.05])); });
    for (const [t, d] of [[K.top[0], -1], [K.top[1], 1]]) { const z = topHalf(t) + o, x = X(t) + d * o, P = [[x, y0, z], [x, y0, -z], [x, y1, -z], [x, y1, z]], R = [P[1], P[0], P[3], P[2]]; tri(m, d > 0 ? P : R); if (both) tri(m, (d > 0 ? R : P).map((p) => [p[0] - d * 0.05, p[1], p[2]])); } };
  for (let i = 1; i < UT.length; i++) { const a = UT[i - 1], b = UT[i]; tri("floor", [[X(a), U, topHalf(a)], [X(b), U, topHalf(b)], [X(b), U, -topHalf(b)], [X(a), U, -topHalf(a)]]); tri("wall", [[X(a), U - 0.22, -topHalf(a)], [X(b), U - 0.22, -topHalf(b)], [X(b), U - 0.22, topHalf(b)], [X(a), U - 0.22, topHalf(a)]]); }
  strip(kind === "star" ? "wall" : kind === "lady" ? "trim" : "wall", U - 0.22, U + 0.06, 0);
  const RH = 0.98; if (K.rail === "solid") { strip("wall", U + 0.06, U + RH, 0, true); strip("cap", U + RH, U + RH + 0.07, 0.03, true); topRun((a, b, s) => { const P = [[X(a), U + RH + 0.07, s * (topHalf(a) + 0.03)], [X(b), U + RH + 0.07, s * (topHalf(b) + 0.03)], [X(b), U + RH + 0.07, s * (topHalf(b) - 0.1)], [X(a), U + RH + 0.07, s * (topHalf(a) - 0.1)]]; tri("cap", s > 0 ? P : [P[1], P[0], P[3], P[2]]); }); }
  else { if (kind === "taxi") strip("wall", U + 0.06, U + 0.55, 0, true); else strip("wall", U + 0.06, U + 0.34, 0, true); for (const y of kind === "taxi" ? [0.72, 0.98] : [0.5, 0.74, 0.98]) strip("rail", U + y, U + y + 0.06, 0, true); for (const t of T(K.top[0] + 0.004, K.top[1] - 0.03, Math.round(L * 0.75 / 1.5))) for (const s of [-1, 1]) { const z = s * (topHalf(t) - 0.03); box("rail", X(t) - 0.03, X(t) + 0.03, U, U + 1.03, z - 0.03, z + 0.03); } }
  // rails round the open bow
  if (kind !== "lady") { const BT = TT.filter((t) => t >= K.cab[1] + 0.02); for (let i = 1; i < BT.length; i++) for (const s of [-1, 1]) for (const y of [0.45, 0.75]) { const a = BT[i - 1], b = BT[i], z = (t) => s * Math.max(0, half(t) - 0.06), P = [[X(a), edge(a) + y - 0.2, z(a)], [X(b), edge(b) + y - 0.2, z(b)], [X(b), edge(b) + y - 0.14, z(b)], [X(a), edge(a) + y - 0.14, z(a)]]; tri("rail", P); tri("rail", [P[1], P[0], P[3], P[2]]); }
    for (const t of BT) for (const s of [-1, 1]) { const z = s * Math.max(0, half(t) - 0.06); box("rail", X(t) - 0.025, X(t) + 0.025, edge(t), edge(t) + 0.6, z - 0.025, z + 0.025); } }
  for (const t of T(K.cab[1] + 0.012, K.top[1] - 0.03, 1)) for (const s of [-1, 1]) { const z = s * (topHalf(t) - 0.12); box("rail", X(t) - 0.05, X(t) + 0.05, sheer(t), U - 0.2, z - 0.05, z + 0.05); }
  for (const t of [K.top[0] + 0.02, K.cab[0] - 0.012]) for (const s of [-1, 1]) { const z = s * (topHalf(t) - 0.2); box("rail", X(t) - 0.05, X(t) + 0.05, D, U - 0.2, z - 0.05, z + 0.05); }

  // ---- the pilothouse, with its mast ----
  { const [a, b, w] = K.ph, x0 = X(a), x1 = X(b), z = w / 2, y0 = U, y1 = U + 1.95; box("wall", x0, x1, y0, y1, -z, z); const G = (P) => tri("glass", P), lo = y0 + 0.95, hi = y1 - 0.18, e = 0.02;
    for (let i = 0; i < 5; i++) { const c = -z + 0.12 + (w - 0.24) * i / 5, d = c + (w - 0.24) / 5 - 0.12; G([[x1 + e, lo, d], [x1 + e, lo, c], [x1 + e, hi, c], [x1 + e, hi, d]]); if (i % 2) G([[x0 - e, lo, c], [x0 - e, lo, d], [x0 - e, hi, d], [x0 - e, hi, c]]); }
    for (let i = 0; i < 2; i++) { const c = x0 + 0.15 + (x1 - x0 - 0.3) * i / 2, d = c + (x1 - x0 - 0.3) / 2 - 0.12; G([[c, lo, z + e], [d, lo, z + e], [d, hi, z + e], [c, hi, z + e]]); G([[d, lo, -z - e], [c, lo, -z - e], [c, hi, -z - e], [d, hi, -z - e]]); }
    if (kind === "lady") box("trim", x0 - 0.1, x1 + 0.35, y1 - 0.08, y1 + 0.02, -z - 0.3, z + 0.3); box("ph", x0 - 0.2, x1 + 0.45, y1 + 0.02, y1 + 0.14, -z - 0.35, z + 0.35); box("rail", x0 + 0.5, x0 + 0.58, y1 + 0.14, y1 + 0.95, -0.04, 0.04); box("rail", x0 + 0.2, x0 + 0.9, y1 + 0.5, y1 + 0.58, -0.06, 0.06); if (kind === "lady") box("dark", x0 - 1.5, x0 - 0.4, y0, y0 + 1.5, -0.55, 0.55);
    if (kind === "taxi") { const xf = X(K.top[1]), w2 = topHalf(K.top[1]) + 0.01, A = [xf + 0.02, U + 0.92], B2 = [xf + 0.55, U - 0.42], P = [[B2[0], B2[1], w2], [B2[0], B2[1], -w2], [A[0], A[1], -w2], [A[0], A[1], w2]]; tri("wall", P); tri("wall", [P[1], P[0], P[3], P[2]].map((p) => [p[0] - 0.06, p[1], p[2]])); for (const s of [-1, 1]) { const Q = [[xf - 0.3, U - 0.22, s * w2], [B2[0], B2[1], s * w2], [A[0], A[1], s * w2], [xf - 0.3, U + 0.55, s * w2]]; tri("wall", Q); tri("wall", [Q[1], Q[0], Q[3], Q[2]]); } } }   // the slanted front panel
  if (K.canopy) { const [a, b] = K.canopy, z = B / 2 - 0.25; box("ph", X(a), X(b), U + 2.05, U + 2.15, -z, z); box("trim", X(a) - 0.02, X(b) + 0.02, U + 1.95, U + 2.06, -z - 0.02, z + 0.02); for (const t of T(a + 0.01, b - 0.01, 3)) for (const s of [-1, 1]) box("rail", X(t) - 0.04, X(t) + 0.04, U, U + 1.98, s * (z - 0.1) - 0.04, s * (z - 0.1) + 0.04); }
  // flag, fenders, life rings
  { const x = X(0.02); box("rail", x - 0.03, x + 0.03, U + 0.9, U + 2.6, -0.03, 0.03); if (!K.canopy) { for (let i = 0; i < 7; i++) box(i % 2 ? "flagwhite" : "red", x - 0.95, x - 0.04, U + 1.9 + i * 0.09, U + 1.99 + i * 0.09, -0.012, 0.012); box("flagblue", x - 0.42, x - 0.04, U + 2.17, U + 2.54, -0.03, 0.03); } if (kind === "taxi") for (const s of [-1, 1]) for (const t of [0.03, 0.1]) box("wall", X(t) - 0.2, X(t) + 0.2, 0.5, 1.0, s > 0 ? half(t) - 0.02 : -half(t) - 0.3, s > 0 ? half(t) + 0.3 : -half(t) + 0.02); }
  if (kind === "taxi" && typeof document !== "undefined") { const cv = document.createElement("canvas"); cv.width = 1024; cv.height = 72; const c = cv.getContext("2d"); c.fillStyle = K.wall; c.fillRect(0, 0, 1024, 72); c.fillStyle = "#1b1c1e"; c.font = "bold 62px Arial, sans-serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("CHICAGO WATER TAXI", 512, 38); const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 8;
    const m = new THREE.MeshStandardMaterial({ map: tx, roughness: 0.65, name: "boat-lettering" }); for (const s of [-1, 1]) { const o = new THREE.Mesh(new THREE.PlaneGeometry(6.6, 0.46), m); o.position.set(X(0.34), U + 0.2, s * (topHalf(0.34) + 0.03)); if (s < 0) o.rotation.y = Math.PI; o.name = "lettering"; g.add(o); } }

  // ---- seats and the people in them ----
  const seats = [], rows = (t0, t1, y, w, gap, aisle) => { for (let x = X(t0); x < X(t1); x += gap) { const t = x / L + 0.5, z1 = Math.min(w(t) - 0.45, B / 2); for (let z = 0.29; z < z1; z += 0.52) { if (aisle && Math.abs(z - aisle) < 0.5) continue; seats.push([x, y(t), z], [x, y(t), -z]); } } };
  rows(K.top[0] + 0.05, K.ph[0] - (kind === "lady" ? 0.075 : 0.05), () => U, topHalf, 0.92, B * 0.2); rows(K.cab[1] + 0.03, 0.93, sheer, (t) => half(t) - 0.15, 0.95, 0);
  const V = new THREE.Matrix4(), C = new THREE.Color(), one = (geo, list, color, name, tint) => { const o = new THREE.InstancedMesh(geo, mat(color, 0.9), list.length); list.forEach((p, i) => { V.makeRotationY(p[3] || 0); V.setPosition(p[0], p[1], p[2]); o.setMatrixAt(i, V); if (tint) o.setColorAt(i, C.set(tint(i))); }); o.instanceMatrix.needsUpdate = true; if (o.instanceColor) o.instanceColor.needsUpdate = true; o.name = name; o.castShadow = o.receiveShadow = true; g.add(o); };
  const seatGeo = new THREE.BoxGeometry(0.42, 0.06, 0.42).translate(0, 0.44, 0), backGeo = new THREE.BoxGeometry(0.05, 0.42, 0.42).translate(-0.2, 0.68, 0); one(seatGeo, seats, K.seat, "seats"); one(backGeo, seats, K.seat, "seat-backs");
  const sit = seats.filter(() => rnd() < people).map(([x, y, z]) => [x + 0.02 + rnd() * 0.06, y, z, (rnd() - 0.5) * 0.9]); if (sit.length) { one(new THREE.BoxGeometry(0.27, 0.58, 0.42).translate(0, 0.76, 0), sit, "#ffffff", "coats", () => PEOPLE[Math.floor(rnd() * PEOPLE.length)]); one(new THREE.BoxGeometry(0.46, 0.17, 0.36).translate(0.27, 0.53, 0), sit, "#ffffff", "laps", () => ["#26303f", "#3a3a3d", "#6b655a", "#1f2125"][Math.floor(rnd() * 4)]); one(new THREE.IcosahedronGeometry(0.135, 1).translate(0.02, 1.2, 0), sit, "#ffffff", "heads", (i) => rnd() < 0.55 ? ["#2a211c", "#4b3527", "#8a6a45", "#1b1a1a", "#b9b2a6"][Math.floor(rnd() * 5)] : SKIN[Math.floor(rnd() * SKIN.length)]); }

  for (const m in S) { const e = new THREE.BufferGeometry(); e.setAttribute("position", new THREE.Float32BufferAttribute(S[m].p, 3)); e.setAttribute("normal", new THREE.Float32BufferAttribute(S[m].n, 3)); const o = new THREE.Mesh(e, m === "glass" ? mat(COLOR[m], 0.25, 0.3) : mat(COLOR[m], 0.65)); o.name = m; o.castShadow = o.receiveShadow = true; g.add(o); }

  // ---- the wake: foam along the hull, and a V that fades out astern ----
  if (wake && typeof document !== "undefined") { const cv = document.createElement("canvas"); cv.width = 1024; cv.height = 256; const c = cv.getContext("2d"), len = L * 3.2, x1 = L / 2 + 0.6, wid = B * 3.4, px = (x) => (x1 - x) / len * 1024, pz = (z) => 128 + z / wid * 256;
    const dab = (x, z, r, a) => { c.fillStyle = "rgba(255,255,255," + a + ")"; c.beginPath(); c.ellipse(px(x), pz(z), r * 1024 / len, r * 256 / wid, 0, 0, 7); c.fill(); };
    for (let i = 0; i < 2600; i++) { const u = rnd(), x = x1 - u * len, fade = (1 - u) ** 1.4, s = rnd() < 0.5 ? -1 : 1, t = x / L + 0.5; if (t > 0) dab(x, s * (half(Math.min(1, t), 0) + rnd() * rnd() * 0.9 + (1 - t) * 0.5), 0.12 + rnd() * 0.2, 0.5 * fade + 0.1); else { const v = -t * L; if (rnd() < 0.5) dab(x, s * (B * 0.5 + 0.5 + v * 0.2 + (rnd() - 0.5) * (0.6 + v * 0.05)), 0.15 + rnd() * 0.3, 0.4 * fade); else dab(x, (rnd() - 0.5) * B * (0.75 + v * 0.008), 0.15 + rnd() * 0.35, 0.42 * fade); } }
    const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 8; const o = new THREE.Mesh(new THREE.PlaneGeometry(len, wid).rotateX(-Math.PI / 2).rotateY(Math.PI), new THREE.MeshStandardMaterial({ map: tx, transparent: true, depthWrite: false, roughness: 1, name: "boat-wake" })); o.position.set(x1 - len / 2, 0.05, 0); o.name = "wake"; o.receiveShadow = true; o.renderOrder = 2; g.add(o); }
  return g;
}

/** Where the three are at a moment: t seconds, at river speed. 9 to 11 mph, brisk for the river, so they're seen to move from high up. */
export const BOATS = [{ kind: "lady", s0: 520, lane: 11, north: true, v: 4.2 }, { kind: "star", s0: 690, lane: -12, north: false, v: 3.9 }, { kind: "taxi", s0: 890, lane: 9, north: true, v: 5 }];
export function buildRiverTourBoats({ THREE, origin = C0, waterY = 0, wake = true, people = 0.7 }) {
  const g = new THREE.Group(); g.name = "river-tour-boats"; const mats = {}, list = BOATS.map((b, i) => { const o = buildTourBoat({ THREE, kind: b.kind, wake, people, seed: 7 + i, mats }); g.add(o); return o; });
  /** Move them to where they are t seconds on. */
  g.userData.sail = (t) => BOATS.forEach((b, i) => placeOnRiver(list[i], { origin, waterY, s: b.s0 + (b.north ? 1 : -1) * b.v * t, lane: b.lane, north: b.north })); g.userData.sail(0); return g;
}
