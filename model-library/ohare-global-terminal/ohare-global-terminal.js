/*
 * O'Hare 21 at Chicago O'Hare International Airport: the new satellite concourses west of the terminal core and the
 * O'Hare Global Terminal that will replace Terminal 2. Made for Chicago Cityscape's Real-Time Development Map;
 * standalone, not in the film. Three buildings, drawn as designed:
 *   - Concourse D, formerly Satellite Concourse 1 (SOM with Ross Barney Architects, Juan Gabriel Moreno Architects and
 *     Arup; ground broken August 2025, due late 2028): 19 gates, west of Terminal 1's Concourse C and joined to its
 *     south tip. A long, light-silver vault about 46 m (150 ft) wide on branching "tree" columns, with skylights
 *     along its crown and a large glass curtain wall at the south end, ending at the north in a wider, rounded head
 *     with a dimpled oculus and the link to Concourse C. Drawn in both phases.
 *   - Concourse E, formerly Satellite Concourse 2 (the same SOM team; ground broken 17 November 2026, so it is under
 *     construction now): drawn as its first phase, 14 gates and "more than 1,000 feet" long, due 2030. A two-level
 *     lozenge with a curved roof, glassy sides, skylights along the roof and the "Halo", a perforated-aluminium
 *     rooftop oculus over the escalators from the tunnel to Concourse D. Drawn in both phases. Its second phase (10
 *     more gates to the south, 2034) is not drawn.
 *   - The O'Hare Global Terminal (Studio ORD: Studio Gang with Corgan, Milhouse, Moody Nolan and STL Architects;
 *     construction from about 2029): a Y of three volumes (the ticketing hall along the landside frontage, the
 *     "Orchard Field" arm to the south-west and the "Neighborhood" arm towards Terminal 3), converging on the central
 *     green under a six-pointed glass oculus. A pleated roof of long-span trusses, alternate pleats glazed, rising to
 *     the oculus; Y-shaped "tree" columns more than 100 ft apart, seen here under the canopy over the departures curb
 *     (with its wood soffit). It stands on Terminal 2's site, between Terminal 1 (west) and Terminal 3 (east), which
 *     are not drawn here, and is drawn only with `phase: "built"`.
 *
 * Builder option `phase`: "today" (default: Concourses D and E) or "built" (the Global Terminal too).
 * ohareGlobalTerminalBuildingFootprints(origin, { phase }) honours it. ohareGlobalTerminalHeadhouseFootprint(origin)
 * is the Global Terminal's own footprint (its outer walls), for the ohare-terminal-2 module.
 *
 * NOT DRAWN: aircraft, the apron, taxiways and paving, the main parking garage, the Terminal 5 parking garage, the ATS
 * people mover and its stations, the roadway viaducts (the upper-level departures roadway included), the control
 * towers, cargo and hangar areas, Terminals 1, 2, 3 and 5 and their concourses, surface parking (none), people and
 * cars. The passenger tunnel joining the Global Terminal and Concourses D and E is underground for its whole length;
 * the only parts of it that show above ground are the two oculi over its escalators (D's head, E's Halo), drawn as
 * parts of those roofs.
 *
 * Coordinates: local metres, x east, y up, z south, about OHARE_GLOBAL_TERMINAL_CENTRE; correct for any origin.
 * y = 0 is the curb grade at the terminal's departures frontage, 197.7 m NAVD88: the ground at the landside wall of
 * Terminal 2 (2022 Cook County LiDAR bare earth 197.6-197.8 m along the frontage; the upper-level departures roadway
 * deck stands about 5.2 m above it, at 202.9 m, and is not drawn). The airside ground is higher: 199.1-199.3 m at the
 * Global Terminal's apron (y +1.5), 198.3-199.2 m at Concourse D (+0.9) and 200.4-201.8 m at Concourse E's site
 * (+2.8). Each building stands on its own grade and its walls go 0.6 m below it.
 *
 * MEASURED
 *   - Concourse D's outline: OSM way 1539553297 ("Concourse D", building=construction, construction=terminal), used
 *     as drawn: the arm 388 m long, 43-48 m wide (SOM: a 150 ft roof), turned 10.2 degrees east of north; the head
 *     and the link to Concourse C's south tip (pulled back 1 m from that tip, which the Terminal 1 module owns).
 *   - Concourse E's site: OSM way 1459944636 ("O'Hare 21 Project", landuse=construction), 140 x 236 m, its east
 *     edge parallel to Concourse D. The concourse is centred in it from east to west and runs south past it.
 *   - The Global Terminal's landside frontage and its ends: Terminal 2's landside wall, OSM way 163500141 (its
 *     north-west and east corners, 234 m apart); the Global Terminal stops 0.6 m short of each end.
 *   - Grades: 2022 LiDAR (ISGS DTM; model-library/ohare-global-terminal/refs/lidar-*.csv), as above. Scale for the design section:
 *     the Hilton's roof, 31.5 m (DSM median 229.1 m less 197.65 m).
 * FROM THE DESIGN (renderings, section and descriptions; model-library/ohare-global-terminal/ohare-global-terminal.md)
 *   - Concourse D: the vault (eaves 13.0 m, crown 21.5 m above its grade, scaled from the renderings against the
 *     150 ft width), the head's oculus dimple, crown skylights, the south curtain wall, 19 gates (one A380 gate at the
 *     south end), a lower apron level of dark panels under a glass gate level.
 *   - Concourse E: two levels, lozenge plan, curved roof, glass sides, skylights, the Halo, 14 gates, about 1,010 ft.
 *   - Global Terminal: the Y plan of three volumes (Studio Gang's program diagram and bird's-eye rendering), the
 *     pleated roof with glazed pleats, the six-pointed oculus, Y columns 33 m (108 ft) apart, the wood soffit.
 *     Heights from Studio Gang's section scaled on the Hilton: the roof 42 m at the oculus, about 28 m at the
 *     landside front, falling to about 11 m at the Orchard Field arm's tip.
 * ASSUMED
 *   - Concourse E's plan: 308 m long, at most 56 m wide (from 315,000 sf on two levels), parallel to Concourse D;
 *     eaves 12.0 m, crown 19.5 m; the Halo 22 m across, 20 m north of the middle.
 *   - Global Terminal plan sizes: the ticketing hall 80 m deep; the Orchard Field arm 64 m wide, reaching 330 m from
 *     the oculus, turned 10 degrees west of the frontage's normal; the Neighborhood arm 60 m wide, stopping about
 *     40 m short of Terminal 3's rotunda; a 12 m canopy over the curb and 5 m eaves elsewhere; 16 gates.
 *   - Glass gate levels from 6 m, a light slab band at 5.6-6.8 m (5.0-6.2 m on the Global Terminal), mullions every
 *     4-4.5 m, jet bridges 29 m long retracted along the walls, rooftop units on D's head and E's roof.
 *
 * Sources: model-library/ohare-global-terminal/ohare-global-terminal.md. Counts are on the group as userData.counts (and in
 * model-library/ohare-global-terminal/stills/ohare-global-terminal.json): "built" 53,406 triangles, 10 materials, 868 instances
 * (49 jet bridges, 692 mullions, 98 skylights, 22 rooftop units, 7 tree columns); "today" 22,072 triangles,
 * 8 materials, 600 instances (33 jet bridges, 447 mullions, 98 skylights, 22 rooftop units). No textures.
 * Lint: `node tools/scene-lint.mjs --query devmap-models=ohare-global-terminal --station ohare-global-terminal`.
 */
export const OHARE_GLOBAL_TERMINAL_CENTRE = [-87.9125, 41.9760];
// [west, south, east, north]: Concourse E's west side to the Global Terminal's east end, both phases
export const OHARE_GLOBAL_TERMINAL_BBOX = [-87.92131, 41.97350, -87.90364, 41.97850];

// ---- The design frame: local metres about REF (x east, z south), turned to any origin by shift() ----
const REF = [-87.9135, 41.9755];
const K0 = 111320 * Math.cos(REF[1] * Math.PI / 180);
const ll = ([lon, lat]) => [(lon - REF[0]) * K0, (REF[1] - lat) * 111070];
function shift(origin) {
  const k = 111320 * Math.cos(origin[1] * Math.PI / 180);
  return [(REF[0] - origin[0]) * k, (origin[1] - REF[1]) * 111070];
}
const nrm = ([x, z]) => { const l = Math.hypot(x, z); return [x / l, z / l]; };
const lerp = (a, b, f) => a + (b - a) * f;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

// ---- Concourse D (Satellite Concourse 1): OSM way 1539553297, and its arm frame (s north along the arm, t east) ----
const D_OSM = [[-87.9108419, 41.9769661], [-87.9113202, 41.9766263], [-87.9118425, 41.9770432], [-87.9122633, 41.9770931],
  [-87.9130650, 41.9736473], [-87.9129709, 41.9735947], [-87.9127709, 41.9735573], [-87.9125540, 41.9735618],
  [-87.9119482, 41.9759370], [-87.9118245, 41.9759233], [-87.9110620, 41.9762800], [-87.9110437, 41.9764085],
  [-87.9112144, 41.9765354], [-87.9108584, 41.9767645], [-87.9108701, 41.9768007], [-87.9108620, 41.9768797]];
const U = nrm([0.177, -0.9842]), PV = [-U[1], U[0]];
const DA = [57.0, 212.0];   // the arm's south end, on its centre line
const dXZ = (s, t) => [DA[0] + s * U[0] + t * PV[0], DA[1] + s * U[1] + t * PV[1]];
const dST = ([x, z]) => [(x - DA[0]) * U[0] + (z - DA[1]) * U[1], (x - DA[0]) * PV[0] + (z - DA[1]) * PV[1]];
const D = { base: 0.9, s0: -2, sj: 270, t0: -0.8, eave: 13.0, rise: 8.5, top: 21.0, r0: 13, ch: [335, 30] };
const dW = (s) => 21.7 + 2.6 * s / 390;
const dVault = (s, t) => D.eave + D.rise * Math.sqrt(Math.max(0, 1 - ((t - D.t0) / dW(s)) ** 2));
// The head (s, t), from the OSM outline: J, K, L, M, B, C, then the arm's west edge at D's north-west corner
const D_HEAD = [[270.6, 33.9], [320.8, 89.0], [335.1, 88.0], [346.5, 71.6], [354.1, 61.1], [392.0, 10.3]];
const D_LINK = [[346.5, 71.6], [376.7, 95.1], [398.1, 92.3], [354.1, 61.1]];   // to Concourse C, 1 m short of it
const TAU = Array.from({ length: 21 }, (_, j) => -Math.cos(Math.PI * j / 20));

// ---- Concourse E (Satellite Concourse 2), phase 1: a lozenge parallel to Concourse D ----
const E = { o: [-600, -182], L: 154, wmax: 28, base: 2.8, eave: 12.0, rise: 7.5, halo: 20 };
const eXZ = (s, t) => [E.o[0] + s * U[0] + t * PV[0], E.o[1] + s * U[1] + t * PV[1]];
const eST = ([x, z]) => [(x - E.o[0]) * U[0] + (z - E.o[1]) * U[1], (x - E.o[0]) * PV[0] + (z - E.o[1]) * PV[1]];
const eW = (s) => E.wmax * Math.sqrt(Math.max(0, 1 - (Math.abs(s) / E.L) ** 3));
const eRoof = (s, t) => { const w = eW(s); return E.eave + E.rise * (w / E.wmax) * Math.sqrt(Math.max(0, 1 - (t / Math.max(w, 1e-6)) ** 2)); };

// ---- The Global Terminal, in a frame on Terminal 2's landside wall (OSM way 163500141): a along it towards
// Terminal 1 (north-west), n across it towards the airside (south-west), about the wall's midpoint ----
const T2_E = ll([-87.9037224, 41.9761215]), T2_NW = ll([-87.9060462, 41.9773210]);
const GA = nrm([T2_NW[0] - T2_E[0], T2_NW[1] - T2_E[1]]), GN = [GA[1], -GA[0]];
const G0 = [(T2_E[0] + T2_NW[0]) / 2, (T2_E[1] + T2_NW[1]) / 2];
const gXZ = ([a, n]) => [G0[0] + a * GA[0] + n * GN[0], G0[1] + a * GA[1] + n * GN[1]];
const gVec = ([a, n]) => [a * GA[0] + n * GN[0], a * GA[1] + n * GN[1]];
const G = { c: [15, 125], top: 42, end: 116.5, d1: [Math.sin(Math.PI / 18), Math.cos(Math.PI / 18)], arm1: 330, half1: 32 };
G.p1 = [G.d1[1], -G.d1[0]];
// a concave corner rounded with a quadratic curve r metres either side of it
function fillet(prev, corner, next, r, n = 8) {
  const u1 = nrm([prev[0] - corner[0], prev[1] - corner[1]]), u2 = nrm([next[0] - corner[0], next[1] - corner[1]]);
  const p = [corner[0] + u1[0] * r, corner[1] + u1[1] * r], q = [corner[0] + u2[0] * r, corner[1] + u2[1] * r];
  return Array.from({ length: n + 1 }, (_, i) => { const f = i / n, g = 1 - f;
    return [g * g * p[0] + 2 * g * f * corner[0] + f * f * q[0], g * g * p[1] + 2 * g * f * corner[1] + f * f * q[1]]; });
}
// The outer walls (a, n): the landside frontage, the Terminal 3 end, the Neighborhood arm, the Orchard Field arm
const G_WALLS = (() => {
  const tip = [G.c[0] + G.arm1 * G.d1[0], G.c[1] + G.arm1 * G.d1[1]];
  const o1 = [tip[0] - G.half1 * G.p1[0], tip[1] - G.half1 * G.p1[1]], o2 = [tip[0] + G.half1 * G.p1[0], tip[1] + G.half1 * G.p1[1]];
  const n2a = [-124.4, 104.3], n2b = [-118.2, 164.0], cnr1 = [-11.8, 153.0], cnr2 = [40.3, 80.0];
  return [[G.end, 0], [-G.end, 0], [-G.end, 101], n2a, n2b, ...fillet(n2b, cnr1, o1, 35), o1, o2,
    ...fillet(o2, cnr2, [G.end, 80], 35), [G.end, 80]];
})();
const G_STAR = Array.from({ length: 12 }, (_, i) => { const r = i % 2 ? 15 : 26, th = (i * 30 + 15) * Math.PI / 180;
  return [G.c[0] + r * Math.cos(th), G.c[1] + r * Math.sin(th)]; });

// ---- 2D helpers on rings of [x, z] ----
const area = (r) => r.reduce((s, p, i) => { const q = r[(i + 1) % r.length]; return s + p[0] * q[1] - q[0] * p[1]; }, 0) / 2;
// offset each edge outward by dist(i) (negative inward), corners mitred
function offsetRing(r, dist) {
  const sg = area(r) > 0 ? 1 : -1, N = r.length;
  const lines = r.map((p, i) => { const q = r[(i + 1) % N], e = nrm([q[0] - p[0], q[1] - p[1]]), d = typeof dist === "function" ? dist(i) : dist;
    const nn = [sg * e[1], -sg * e[0]]; return { p: [p[0] + nn[0] * d, p[1] + nn[1] * d], e }; });
  return r.map((_, i) => {
    const A = lines[(i + N - 1) % N], B = lines[i], cr = A.e[0] * B.e[1] - A.e[1] * B.e[0];
    if (Math.abs(cr) < 1e-6) return B.p;
    const t = ((B.p[0] - A.p[0]) * B.e[1] - (B.p[1] - A.p[1]) * B.e[0]) / cr;
    return [A.p[0] + A.e[0] * t, A.p[1] + A.e[1] * t];
  });
}
// first crossing of the ray c + t dir with ring r: { t, i, u } (edge i, fraction u along it)
function rayHit(r, c, dir) {
  let best = null;
  for (let i = 0; i < r.length; i++) {
    const p = r[i], q = r[(i + 1) % r.length], ex = q[0] - p[0], ez = q[1] - p[1];
    const den = dir[0] * ez - dir[1] * ex; if (Math.abs(den) < 1e-12) continue;
    const wx = p[0] - c[0], wz = p[1] - c[1], t = (wx * ez - wz * ex) / den, u = (wx * dir[1] - wz * dir[0]) / den;
    if (t > 1e-9 && u >= -1e-9 && u <= 1 + 1e-9 && (!best || t < best.t)) best = { t, i, u };
  }
  return best;
}
// a closed ring of [x, z, h] densified to at most `step` metres, h interpolated
function densify(r, step) {
  const out = [];
  r.forEach((p, i) => { const q = r[(i + 1) % r.length], n = Math.max(1, Math.ceil(Math.hypot(q[0] - p[0], q[1] - p[1]) / step));
    for (let k = 0; k < n; k++) out.push([lerp(p[0], q[0], k / n), lerp(p[1], q[1], k / n), lerp(p[2] ?? 0, q[2] ?? 0, k / n)]); });
  return out;
}
const polyline = (a, b, step) => { const n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / step));
  return Array.from({ length: n }, (_, k) => [lerp(a[0], b[0], k / n), lerp(a[1], b[1], k / n)]); };

// ---- The three plans ----
// Concourse D's head as a ring of [s, t, h] about its oculus: the OSM edges at the eaves, then the arm's cross-section
// at s = sj (the vault's own profile), so the head roof meets the vault edge to edge
const D_HEAD_RING = (() => {
  const wN = 391.3, out = [];
  const edge = [[D.sj, D.t0 + dW(D.sj)], ...D_HEAD, [wN, D.t0 - dW(wN)]];
  for (let i = 0; i < edge.length - 1; i++) for (const p of polyline(edge[i], edge[i + 1], 5)) out.push([p[0], p[1], D.eave]);
  for (const p of polyline([wN, D.t0 - dW(wN)], [D.sj, D.t0 - dW(D.sj)], 5)) out.push([p[0], p[1], D.eave]);
  for (let j = 0; j < TAU.length - 1; j++) { const t = D.t0 + dW(D.sj) * TAU[j]; out.push([D.sj, t, dVault(D.sj, t)]); }
  return out;
})();
function dHeadH([s, t]) {
  const v = [s - D.ch[0], t - D.ch[1]], l = Math.hypot(...v); if (l < D.r0) return D.top;
  const dir = [v[0] / l, v[1] / l], hit = rayHit(D_HEAD_RING, D.ch, dir);
  const a = D_HEAD_RING[hit.i], b = D_HEAD_RING[(hit.i + 1) % D_HEAD_RING.length], hb = lerp(a[2], b[2], hit.u);
  const f = clamp((l - D.r0) / (hit.t - D.r0), 0, 1);
  return hb + (D.top - hb) * (1 - f * f);
}
const dRoofH = ([s, t]) => (s <= D.sj ? dVault(s, t) : dHeadH([s, t]));
// Concourse D's walls inset d metres inside the roof's edge, as (s, t)
function dWallRing(d) {
  const r = [], wN = 391.3 - d;
  for (const tau of TAU) r.push([D.s0 + d, D.t0 + (dW(D.s0) - d) * tau]);
  for (let s = 4; s < D.sj - 2; s += 6) r.push([s, D.t0 + dW(s) - d]);   // the same samples for every d
  r.push([D.sj, D.t0 + dW(D.sj) - d]);
  for (const p of D_HEAD) { const v = nrm([D.ch[0] - p[0], D.ch[1] - p[1]]); r.push([p[0] + v[0] * d, p[1] + v[1] * d]); }
  r.push([wN, D.t0 - dW(wN) + d]);
  for (let s = 385; s > 3; s -= 6) r.push([s, D.t0 - dW(s) + d]);
  return r;
}

// Concourse E's walls inset d metres inside the roof's edge, as (s, t)
function eWallRing(d) {
  let lim = E.L; while (eW(lim) - d < 0.6) lim -= 0.5;
  const ss = Array.from({ length: 61 }, (_, i) => lim * Math.sin(Math.PI / 2 * (-1 + i / 30)));
  return [[-lim - 0.5, 0], ...ss.map((s) => [s, eW(s) - d]), [lim + 0.5, 0], ...ss.slice().reverse().map((s) => [s, -(eW(s) - d)])];
}
const E_OUTLINE = () => { const ss = Array.from({ length: 41 }, (_, i) => (E.L - 0.5) * Math.sin(Math.PI / 2 * (-1 + i / 20)));
  return [...ss.map((s) => [s, eW(s)]), ...ss.slice().reverse().map((s) => [s, -eW(s)])]; };

// The Global Terminal's roof edge (a, n): a 12 m canopy over the curb, none at the Terminal 1 and 3 ends, 5 m elsewhere
const G_ROOF = offsetRing(G_WALLS, (i) => { const p = G_WALLS[i], q = G_WALLS[(i + 1) % G_WALLS.length];
  if (Math.abs(p[1]) < 0.01 && Math.abs(q[1]) < 0.01) return 12;
  if (Math.abs(Math.abs(p[0]) - G.end) < 0.01 && Math.abs(p[0] - q[0]) < 0.01) return 0;
  return 5; });
const gHb = ([a, n]) => (a < -110 && n > 95 ? 21 : clamp(46 - 0.12 * Math.hypot(a - G.c[0], n - G.c[1]), 11, 28));
const G_RING = densify(G_ROOF.map((p) => [p[0], p[1], gHb(p)]), 7).map((p) => [p[0], p[1], gHb(p)]);
function gRoofH([a, n]) {
  const v = [a - G.c[0], n - G.c[1]], l = Math.hypot(...v), dir = [v[0] / l, v[1] / l];
  const rim = rayHit(G_STAR, G.c, dir).t; if (l <= rim) return G.top;
  const hit = rayHit(G_RING, G.c, dir), p = G_RING[hit.i], q = G_RING[(hit.i + 1) % G_RING.length];
  const f = clamp((l - rim) / (hit.t - rim), 0, 1);
  return G.top + (lerp(p[2], q[2], hit.u) - G.top) * f ** 1.15;
}

// ---- Triangle soups (positions only; flat normals) ----
const soup = () => [];
const tri = (s, a, b, c) => s.push(a[0], a[1], a[2], b[0], b[1], b[2], c[0], c[1], c[2]);
const quad = (s, a, b, c, d) => { tri(s, a, b, c); tri(s, a, c, d); };
function box(s, x0, x1, y0, y1, z0, z1) {
  const P = (x, y, z) => [x, y, z];
  quad(s, P(x0, y0, z1), P(x1, y0, z1), P(x1, y1, z1), P(x0, y1, z1)); quad(s, P(x1, y0, z0), P(x0, y0, z0), P(x0, y1, z0), P(x1, y1, z0));
  quad(s, P(x0, y0, z0), P(x0, y0, z1), P(x0, y1, z1), P(x0, y1, z0)); quad(s, P(x1, y0, z1), P(x1, y0, z0), P(x1, y1, z0), P(x1, y1, z1));
  quad(s, P(x0, y1, z1), P(x1, y1, z1), P(x1, y1, z0), P(x0, y1, z0)); quad(s, P(x0, y0, z0), P(x1, y0, z0), P(x1, y0, z1), P(x0, y0, z1));
}
// a square prism w across from p0 to p1
function beam(s, p0, p1, w) {
  const d = [p1[0] - p0[0], p1[1] - p0[1], p1[2] - p0[2]], dl = Math.hypot(...d), dn = d.map((v) => v / dl);
  let e1 = [dn[1] * 0 - dn[2] * 1, dn[2] * 0 - dn[0] * 0, dn[0] * 1 - dn[1] * 0]; // d x z
  if (Math.hypot(...e1) < 1e-3) e1 = [1, 0, 0];
  const l1 = Math.hypot(...e1); e1 = e1.map((v) => v / l1 * w / 2);
  const e2 = [dn[1] * e1[2] - dn[2] * e1[1], dn[2] * e1[0] - dn[0] * e1[2], dn[0] * e1[1] - dn[1] * e1[0]];
  const c = (p, i, j) => [p[0] + i * e1[0] + j * e2[0], p[1] + i * e1[1] + j * e2[1], p[2] + i * e1[2] + j * e2[2]];
  const k = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
  for (let i = 0; i < 4; i++) { const [a, b] = [k[i], k[(i + 1) % 4]]; quad(s, c(p0, ...a), c(p0, ...b), c(p1, ...b), c(p1, ...a)); }
  quad(s, c(p0, -1, -1), c(p0, -1, 1), c(p0, 1, 1), c(p0, 1, -1)); quad(s, c(p1, -1, -1), c(p1, 1, -1), c(p1, 1, 1), c(p1, -1, 1));
}
// quads between successive rows of [x, y, z] points; wrap joins each row's last point to its first
function grid(s, rows, wrap = false, pick = null) {
  for (let i = 0; i < rows.length - 1; i++) {
    const A = rows[i], B = rows[i + 1], S = pick ? pick(i) : s, n = A.length;
    for (let j = 0; j < (wrap ? n : n - 1); j++) { const k = (j + 1) % n; quad(S, A[j], A[k], B[k], B[j]); }
  }
}
// vertical walls along a closed ring of [x, z] from y0 to top(x, z)
function walls(s, ring, y0, top, closed = true) {
  const n = ring.length;
  for (let i = 0; i < (closed ? n : n - 1); i++) {
    const p = ring[i], q = ring[(i + 1) % n];
    quad(s, [p[0], y0, p[1]], [q[0], y0, q[1]], [q[0], top(q), q[1]], [p[0], top(p), p[1]]);
  }
}
// a slab band: outer face on `outer` from y0 to y1, its top back to `inner`, its soffit back to `back`
function band(s, outer, inner, back, y0, y1) {
  const n = outer.length;
  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n, o = outer[i], p = outer[j];
    quad(s, [o[0], y0, o[1]], [p[0], y0, p[1]], [p[0], y1, p[1]], [o[0], y1, o[1]]);
    quad(s, [o[0], y1, o[1]], [p[0], y1, p[1]], [inner[j][0], y1, inner[j][1]], [inner[i][0], y1, inner[i][1]]);
    quad(s, [o[0], y0, o[1]], [back[i][0], y0, back[i][1]], [back[j][0], y0, back[j][1]], [p[0], y0, p[1]]);
  }
}

// ---- Repeated parts (one unit each, drawn as InstancedMesh) ----
// A jet bridge retracted along the wall: x along the wall, z out from it, y up from the concourse's grade
function jetBridgeUnit() {
  const s = soup();
  box(s, -1.5, 1.5, 5.0, 8.0, -0.25, 3.3);      // fixed link from the door
  box(s, -2.2, 2.2, 4.6, 8.4, 3.0, 7.4);        // rotunda
  box(s, -0.6, 0.6, -0.6, 4.9, 4.6, 5.8);       // rotunda column
  box(s, 1.9, 26.0, 5.0, 7.8, 3.8, 6.6);        // tunnel, retracted
  box(s, 19.0, 21.0, -0.6, 5.3, 4.4, 6.0);      // drive leg
  box(s, 18.0, 22.0, -0.6, 0.8, 3.6, 6.8);      // wheel bogie
  box(s, 25.7, 29.0, 4.8, 8.2, 3.5, 6.9);       // cab
  return s;
}
function treeColumnUnit() {   // 27 m tall; scaled per instance
  const s = soup();
  beam(s, [0, -0.6, 0], [0, 14.5, 0], 1.4);
  for (const [x, z, w] of [[7, 0, 0.9], [-7, 0, 0.9], [0, 5, 0.7], [0, -5, 0.7]]) beam(s, [0, 13.5, 0], [x, 27.2, z], w);
  return s;
}

export function buildOhareGlobalTerminal({ THREE, origin = OHARE_GLOBAL_TERMINAL_CENTRE, phase = "today" } = {}) {
  if (phase !== "today" && phase !== "built") throw new Error(`ohare-global-terminal: phase must be "today" or "built", not ${phase}`);
  const built = phase === "built";
  // One matte material per look (roughness >= 0.5, metalness <= 0.2: MapLibre shows no white streaks)
  const mat = (name, color, r = 0.7, m = 0.1) => new THREE.MeshStandardMaterial({ name, color, roughness: r, metalness: m, side: THREE.DoubleSide });
  const M = {
    roof: mat("ogt-satellite-roof", 0xc9cdd2, 0.55, 0.2), gtRoof: mat("ogt-terminal-roof", 0xe7e5e0, 0.6, 0.15),
    sky: mat("ogt-skylight-glass", 0x8ca5b9, 0.5, 0.2), glass: mat("ogt-curtain-glass", 0x55687a, 0.5, 0.2),
    dark: mat("ogt-dark-metal", 0x3a3d41, 0.7, 0.15), band: mat("ogt-slab-band", 0xb8bbbd, 0.75, 0.1),
    bridge: mat("ogt-jet-bridge", 0xd2d5d6, 0.6, 0.15), white: mat("ogt-white-steel", 0xf1f1ee, 0.6, 0.05),
    rtu: mat("ogt-rooftop-units", 0x8d9296, 0.7, 0.2), wood: mat("ogt-wood-soffit", 0xb5895b, 0.8, 0),
  };
  const s = Object.fromEntries(Object.keys(M).map((k) => [k, soup()]));
  const inst = { bridge: [], mull: [], sky: [], rtu: [], tree: [] };
  const v3 = (p, y) => [p[0], y, p[1]];

  // ---------- Concourse D ----------
  {
    const b = D.base, X = (st, h) => v3(dXZ(...st), b + h);
    // the arm's vault, s0 to sj
    const ss = []; for (let x = D.s0; x < D.sj; x += 3) ss.push(x); ss.push(D.sj);
    grid(s.roof, ss.map((x) => TAU.map((tau) => { const t = D.t0 + dW(x) * tau; return X([x, t], dVault(x, t)); })));
    // the head: rings from the oculus rim to the edge, then the oculus' dimple and its glass
    const ring = D_HEAD_RING, NF = 9, dirs = ring.map((p) => nrm([p[0] - D.ch[0], p[1] - D.ch[1]]));
    const rows = [];
    for (let k = 0; k <= NF; k++) { const f = k / NF;
      rows.push(ring.map((p, i) => { const rim = [D.ch[0] + dirs[i][0] * D.r0, D.ch[1] + dirs[i][1] * D.r0];
        const q = [lerp(rim[0], p[0], f), lerp(rim[1], p[1], f)]; return X(q, p[2] + (D.top - p[2]) * (1 - f * f)); })); }
    grid(s.roof, rows, true);
    const inner = dirs.map((d) => X([D.ch[0] + d[0] * 8, D.ch[1] + d[1] * 8], D.top - 3.5));
    grid(s.roof, [rows[0], inner], true);
    const cen = X(D.ch, D.top - 2.8); inner.forEach((p, i) => tri(s.sky, cen, p, inner[(i + 1) % inner.length]));
    // glass gate level, dark apron level, the slab band between; the link to Concourse C
    const top = (st) => b + dRoofH(st) + 0.3, toXZ = (r) => r.map((st) => dXZ(...st));
    const g = dWallRing(2.5);
    walls(s.glass, toXZ(g), b + 6.0, (p) => top(dST(p)));
    walls(s.dark, toXZ(dWallRing(4.0)), b - 0.6, () => b + 6.4);
    band(s.band, toXZ(dWallRing(2.2)), toXZ(g), toXZ(dWallRing(4.0)), b + 5.6, b + 6.8);
    const lk = D_LINK.map((st) => dXZ(...st));
    walls(s.glass, lk, b - 0.6, () => b + 13.8, false);
    tri(s.roof, v3(lk[0], b + 14), v3(lk[1], b + 14), v3(lk[2], b + 14)); tri(s.roof, v3(lk[0], b + 14), v3(lk[2], b + 14), v3(lk[3], b + 14));
    mullions(toXZ(g), 4, b + 6.9, (p) => top(dST(p)) - 0.3, inst.mull);   // from 0.1 m above the band
    // skylights along the crown, either side of it
    for (let x = 12; x <= 258; x += 10) for (const dt of [-6, 6]) skylight(dXZ(x, D.t0 + dt), b + dVault(x, D.t0 + dt),
      (dVault(x, D.t0 + dt + 0.5) - dVault(x, D.t0 + dt - 0.5)), U, PV, inst.sky);
    // 19 gates: 9 west, 6 east, the A380 gate at the south end, 3 on the head
    for (let i = 0; i < 9; i++) { const x = 30 + 42 * i; inst.bridge.push([dXZ(x, D.t0 - dW(x) + 2.5), [-PV[0], -PV[1]], [-U[0], -U[1]], b]); }
    for (let i = 0; i < 6; i++) { const x = 30 + 42 * i; inst.bridge.push([dXZ(x, D.t0 + dW(x) - 2.5), PV, [-U[0], -U[1]], b]); }
    inst.bridge.push([dXZ(D.s0 + 2.5, D.t0 - 12), [-U[0], -U[1]], PV, b]);
    for (const [p, q] of [[D_HEAD[0], D_HEAD[1]], [D_HEAD[1], D_HEAD[2]], [D_HEAD[5], [391.3, D.t0 - dW(391.3)]]]) {
      const m = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2], c = nrm([D.ch[0] - m[0], D.ch[1] - m[1]]);
      const a = dXZ(m[0] + c[0] * 2.5, m[1] + c[1] * 2.5), e = nrm([dXZ(...q)[0] - dXZ(...p)[0], dXZ(...q)[1] - dXZ(...p)[1]]);
      const ctr = dXZ(...D.ch), o = nrm([a[0] - ctr[0], a[1] - ctr[1]]);
      const out = (e[1] * o[0] - e[0] * o[1]) > 0 ? [e[1], -e[0]] : [-e[1], e[0]];
      inst.bridge.push([a, out, e, b]);
    }
    // rooftop units round the head, half way out from the oculus
    const nonShared = ring.length - (TAU.length - 1);
    for (let k = 0; k < 10; k++) { const p = ring[Math.floor((k + 0.5) * nonShared / 10)], d = nrm([p[0] - D.ch[0], p[1] - D.ch[1]]);
      const q = [lerp(D.ch[0] + d[0] * D.r0, p[0], 0.45), lerp(D.ch[1] + d[1] * D.r0, p[1], 0.45)];
      inst.rtu.push([dXZ(...q), b + dRoofH(q) - 0.4, U]); }
  }

  // ---------- Concourse E (phase 1) ----------
  {
    const b = E.base, X = (st, h) => v3(eXZ(...st), b + h);
    const ss = Array.from({ length: 101 }, (_, i) => (E.L - 0.5) * Math.sin(Math.PI / 2 * (-1 + i / 50)));
    const rows = ss.map((x) => TAU.map((tau) => X([x, eW(x) * tau], eRoof(x, eW(x) * tau))));
    grid(s.roof, rows);
    for (const row of [rows[0], rows[rows.length - 1]]) { const mid = [(row[0][0] + row[row.length - 1][0]) / 2, b + E.eave, (row[0][2] + row[row.length - 1][2]) / 2];
      for (let j = 0; j < row.length - 1; j++) tri(s.roof, mid, row[j], row[j + 1]); }
    const top = (p) => { const [x, t] = eST(p); return b + eRoof(x, t) + 0.3; }, toXZ = (r) => r.map((st) => eXZ(...st));
    const g = toXZ(eWallRing(2.5));
    walls(s.glass, g, b + 6.0, top);
    walls(s.dark, toXZ(eWallRing(4.0)), b - 0.6, () => b + 6.4);
    band(s.band, toXZ(eWallRing(2.2)), g, toXZ(eWallRing(4.0)), b + 5.6, b + 6.8);
    mullions(g, 4, b + 6.9, (p) => top(p) - 0.3, inst.mull);
    // the Halo: a perforated-aluminium ring over the tunnel's escalators, glazed inside
    const hc = eXZ(E.halo, 0), NS = 32, R1 = 7.5, R2 = 11, y0 = b + 18.0, y1 = b + 21.8, yg = b + 20.6;
    for (let i = 0; i < NS; i++) {
      const a0 = 2 * Math.PI * i / NS, a1 = 2 * Math.PI * (i + 1) / NS, P = (r, a, y) => [hc[0] + r * Math.cos(a), y, hc[1] + r * Math.sin(a)];
      quad(s.white, P(R2, a0, y0), P(R2, a1, y0), P(R2, a1, y1), P(R2, a0, y1));
      quad(s.white, P(R1, a0, y0), P(R1, a1, y0), P(R1, a1, y1), P(R1, a0, y1));
      quad(s.white, P(R1, a0, y1), P(R1, a1, y1), P(R2, a1, y1), P(R2, a0, y1));
      tri(s.sky, [hc[0], yg + 0.6, hc[1]], P(R1 + 0.2, a0, yg), P(R1 + 0.2, a1, yg));
    }
    for (let x = -130; x <= 130; x += 10) { if (Math.abs(x - E.halo) < 16) continue;
      for (const dt of [-7, 7]) skylight(eXZ(x, dt), b + eRoof(x, dt), eRoof(x, dt + 0.5) - eRoof(x, dt - 0.5), U, PV, inst.sky); }
    for (const x of [-115, -95, -75, 75, 95, 115]) for (const dt of [-15, 15]) inst.rtu.push([eXZ(x, dt), b + eRoof(x, dt) - 0.4, U]);
    // 14 gates, 7 a side, the bridges retracted towards the middle
    for (let i = 0; i < 7; i++) { const x = -120 + 40 * i, along = x > 0 ? [-U[0], -U[1]] : U;
      inst.bridge.push([eXZ(x, eW(x) - 2.5), PV, along, b]);
      inst.bridge.push([eXZ(x, -(eW(x) - 2.5)), [-PV[0], -PV[1]], along, b]); }
  }

  // ---------- The Global Terminal (phase "built" only) ----------
  if (built) {
    const X = (an, y) => v3(gXZ(an), y), NF = 56, ring = G_RING;
    const dirs = ring.map((p) => nrm([p[0] - G.c[0], p[1] - G.c[1]]));
    const rims = dirs.map((d) => rayHit(G_STAR, G.c, d).t), outs = ring.map((p) => Math.hypot(p[0] - G.c[0], p[1] - G.c[1]));
    const rows = [];
    for (let k = 0; k <= NF; k++) { const f = k / NF, pleat = k === 0 || k === NF ? 0 : (k % 2 ? 0.8 : -0.8);
      rows.push(ring.map((p, i) => { const r = lerp(rims[i], outs[i], f);
        return X([G.c[0] + dirs[i][0] * r, G.c[1] + dirs[i][1] * r], G.top + (p[2] - G.top) * f ** 1.15 + pleat); })); }
    grid(null, rows, true, (k) => (k % 2 ? s.gtRoof : s.sky));
    const cen = X(G.c, G.top + 3.5); rows[0].forEach((p, i) => tri(s.sky, cen, p, rows[0][(i + 1) % rows[0].length]));
    const edge = rows[NF]; edge.forEach((p, i) => { const q = edge[(i + 1) % edge.length];
      quad(s.gtRoof, [p[0], p[1] - 1.4, p[2]], [q[0], q[1] - 1.4, q[2]], q, p); });
    // the walls: glass to under the roof, a slab band, mullions
    const W = densify(G_WALLS, 6).map((p) => [p[0], p[1]]), Wx = W.map(gXZ);
    const top = (an) => gRoofH(an) - 0.9;
    walls(s.glass, Wx, -0.6, (p) => top(W[Wx.indexOf(p)]));
    band(s.band, offsetRing(W, 0.3).map(gXZ), Wx, Wx, 5.0, 6.2);
    mullions(Wx, 4.5, 6.3, (p) => top(W[Wx.indexOf(p)]), inst.mull, W.map(top));   // above the band
    // the canopy over the curb: its wood soffit and the tree columns, 33 m apart
    for (let a = -G.end; a < G.end; a += 8) { const a2 = Math.min(a + 8, G.end), y = (an) => gRoofH(an) - 1.7;
      quad(s.wood, X([a, -11.5], y([a, -11.5])), X([a2, -11.5], y([a2, -11.5])), X([a2, -0.3], y([a2, -0.3])), X([a, -0.3], y([a, -0.3]))); }
    for (let a = -99; a <= 99; a += 33) inst.tree.push([gXZ([a, -6]), (gRoofH([a, -6]) - 1.2) / 27.2, gVec([1, 0])]);
    // 16 gates: 6 a side on the Orchard Field arm and one at its tip, 3 on the Neighborhood arm's south side
    for (let i = 0; i < 6; i++) { const x = 120 + 40 * i;
      for (const sd of [1, -1]) { const p = [G.c[0] + x * G.d1[0] + sd * G.half1 * G.p1[0], G.c[1] + x * G.d1[1] + sd * G.half1 * G.p1[1]];
        inst.bridge.push([gXZ(p), gVec([sd * G.p1[0], sd * G.p1[1]]), gVec([-G.d1[0], -G.d1[1]]), 1.5]); } }
    const tip = [G.c[0] + G.arm1 * G.d1[0] - 10 * G.p1[0], G.c[1] + G.arm1 * G.d1[1] - 10 * G.p1[1]];
    inst.bridge.push([gXZ(tip), gVec(G.d1), gVec(G.p1), 1.5]);
    const e2 = nrm([0.995, -0.1035]);
    for (const a of [-112, -86, -60]) { const l = (a + 118.2) / e2[0], p = [-118.2 + e2[0] * l, 164.0 + e2[1] * l];
      inst.bridge.push([gXZ(p), gVec([-e2[1], e2[0]]), gVec(e2), 1.5]); }
  }

  // ---------- Meshes ----------
  const group = new THREE.Group();
  group.name = "ohare-global-terminal";
  const counts = { triangles: 0, materials: 0, instances: 0 };
  const used = new Set();
  const geo = (arr) => { const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(arr, 3)); g.computeVertexNormals(); return g; };
  for (const [k, arr] of Object.entries(s)) {
    if (!arr.length) continue;
    const m = new THREE.Mesh(geo(arr), M[k]); m.name = `ohare-global-terminal-${k}`; group.add(m);
    counts.triangles += arr.length / 9; used.add(k);
  }
  const X3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const addInst = (name, unit, material, list, matrix) => {
    if (!list.length) return;
    const im = new THREE.InstancedMesh(geo(unit), M[material], list.length), m4 = new THREE.Matrix4();
    list.forEach((it, i) => { matrix(m4, it); im.setMatrixAt(i, m4); });
    im.instanceMatrix.needsUpdate = true; im.computeBoundingSphere(); im.computeBoundingBox?.();
    im.name = `ohare-global-terminal-${name}`; group.add(im);
    counts.triangles += list.length * unit.length / 9; counts.instances += list.length; used.add(material);
  };
  // jet bridges: [anchor, out, along, grade]
  addInst("jet-bridges", jetBridgeUnit(), "bridge", inst.bridge, (m, [p, o, a, y]) =>
    m.makeBasis(X3(a[0], 0, a[1]), X3(0, 1, 0), X3(o[0], 0, o[1])).setPosition(p[0], y, p[1]));
  // mullions: [x, z, y0, height, along, out]
  const mu = soup(); box(mu, -0.07, 0.07, 0, 1, -0.1, 0.2);
  addInst("mullions", mu, "dark", inst.mull, (m, [x, z, y0, h, a, o]) =>
    m.makeBasis(X3(a[0], 0, a[1]), X3(0, h, 0), X3(o[0], 0, o[1])).setPosition(x, y0, z));
  // skylights: [x, y, z, across(3), up(3), along(3)]
  const sk = soup(); box(sk, -1.4, 1.4, -0.3, 0.45, -4.0, 4.0);
  addInst("skylights", sk, "sky", inst.sky, (m, [p, y, X, Y, Z]) => m.makeBasis(X3(...X), X3(...Y), X3(...Z)).setPosition(p[0], y, p[1]));
  // rooftop units: [xz, y, along]
  const ru = soup(); box(ru, -1.6, 1.6, 0, 2.4, -2.6, 2.6);
  addInst("rooftop-units", ru, "rtu", inst.rtu, (m, [p, y, a]) => m.makeBasis(X3(a[1], 0, -a[0]), X3(0, 1, 0), X3(a[0], 0, a[1])).setPosition(p[0], y, p[1]));
  // tree columns: [xz, scale, along]
  addInst("tree-columns", treeColumnUnit(), "white", inst.tree, (m, [p, k, a]) =>
    m.makeBasis(X3(a[0], 0, a[1]), X3(0, k, 0), X3(-a[1], 0, a[0])).setPosition(p[0], 0, p[1]));
  counts.materials = used.size;
  const [ox, oz] = shift(origin);
  group.position.set(ox, 0, oz);
  group.userData.counts = counts;
  group.userData.phase = phase;
  return group;
}

// mullions along a closed ring every `step` metres, from y0 to top(p)
function mullions(ring, step, y0, top, out, tops = null) {
  const sg = area(ring) > 0 ? 1 : -1;
  ring.forEach((p, i) => {
    const q = ring[(i + 1) % ring.length], L = Math.hypot(q[0] - p[0], q[1] - p[1]); if (L < 0.5) return;
    const e = [(q[0] - p[0]) / L, (q[1] - p[1]) / L], o = [sg * e[1], -sg * e[0]];
    for (let d = step / 2; d < L; d += step) { const x = p[0] + e[0] * d, z = p[1] + e[1] * d, f = d / L;
      const h = (tops ? lerp(tops[i], tops[(i + 1) % ring.length], f) : lerp(top(p), top(q), f)) - y0;
      if (h > 0.5) out.push([x, z, y0, h, e, o]); }
  });
}
// a skylight on a vault: at xz, its base at y, the roof's rise per metre across it, the vault's axis and across vectors
function skylight(xz, y, slope, axis, across, out) {
  const X = [across[0], slope, across[1]], lx = Math.hypot(...X), Xn = X.map((v) => v / lx);
  let Z = [axis[0], 0, axis[1]];
  let Y = [Z[1] * Xn[2] - Z[2] * Xn[1], Z[2] * Xn[0] - Z[0] * Xn[2], Z[0] * Xn[1] - Z[1] * Xn[0]];
  if (Y[1] < 0) { Z = Z.map((v) => -v); Y = Y.map((v) => -v); }
  out.push([xz, y, Xn, Y, Z]);
}

// The sites of Concourses D and E and the airfield between them, one ring of [x, z] local metres round origin: clears
// the city layer's buildings and trees. (The Global Terminal's own ring is ohareGlobalTerminalHeadhouseFootprint.)
export function ohareGlobalTerminalSite(origin = OHARE_GLOBAL_TERMINAL_CENTRE) {
  const [ox, oz] = shift(origin), e = E_OUTLINE().map((st) => eXZ(...st));
  const north = e.reduce((m, p) => (p[1] < m[1] ? p : m)), south = e.reduce((m, p) => (p[1] > m[1] ? p : m));
  const d = D_OSM.map(ll);
  const r = [[north[0] - 40, north[1] - 8], [north[0] + 40, north[1] - 8], d[3], d[2], d[1], d[0], d[15], d[13], d[12], d[11], d[10],
    d[9], d[8], d[7], d[6], d[5], d[4], [south[0] + 40, south[1] + 8], [south[0] - 40, south[1] + 8]];
  return r.map(([x, z]) => [x + ox, z + oz]);
}

// The Global Terminal's footprint (its outer walls, (a, n) plan on Terminal 2's site) as one flat closed ring
// [x, z, x, z, ...] of local metres round origin, for the ohare-terminal-2 module's `phase` option
export function ohareGlobalTerminalHeadhouseFootprint(origin = OHARE_GLOBAL_TERMINAL_CENTRE) {
  const [ox, oz] = shift(origin), r = G_WALLS.map(gXZ);
  return [...r, r[0]].flatMap(([x, z]) => [x + ox, z + oz]);
}

// Every building the model draws, for the Development Map's `replaces` (so it can hide the basemap's own copies):
// flat closed rings [x, z, x, z, ...] of local metres round origin, the same form as lakeShore400BuildingFootprints().
// Concourse D (OSM way 1539553297 as mapped), Concourse E (its roof outline), and with phase "built" the Global Terminal.
export function ohareGlobalTerminalBuildingFootprints(origin = OHARE_GLOBAL_TERMINAL_CENTRE, { phase = "today" } = {}) {
  const [ox, oz] = shift(origin);
  const flat = (r) => [...r, r[0]].flatMap(([x, z]) => [x + ox, z + oz]);
  const out = [flat(D_OSM.map(ll)), flat(E_OUTLINE().map((st) => eXZ(...st)))];
  if (phase === "built") out.push(ohareGlobalTerminalHeadhouseFootprint(origin));
  return out;
}
