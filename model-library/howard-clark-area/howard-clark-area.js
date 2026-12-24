// The Howard/Clark area: the buildings round the CrossTowner's proposed Howard/Clark stop (model-library/howard-clark/howard-clark.js) on the
// UP North at Howard St, the Chicago-Evanston line, where the cab-ride film ends (the train stands there from about 336 s).
// For the cab-ride film (brag-output/2026-11-24-cab-ride-hyde-rogers), as a shareable module like salt-shed.js. It draws
// only the buildings: no ground, streets, line or station (howard-clark.js has those, and its site is kept clear).
//
// What stands here (119 buildings within about 250 m of the station, the shopping centre's big boxes to 300 m; the numbers are
// positions in parts/footprints.js):
//   - Evanston Gateway, 100 Chicago Ave (14): five floors of light gray panels, recessed balconies lined in a wood look, a
//     glass ground floor, a roof terrace with a penthouse, two green roofs and condensers.
//   - 415 Howard (3): a white tower with wide blue-green windows on a red-brown brick podium with light screens.
//   - Renaissance Lofts, 1791 W Howard (7): six floors of gray-tan brick with stone bands, a lower strip on the south.
//   - Rogers Park's courtyard buildings, two-flats and three-flats, houses and garages; 6, 11 and 54 turn plain common-brick
//     rears with gray wood porches to the track.
//   - The one- and two-storey commercial buildings of Howard and Clark St / Chicago Ave, two gas stations with open canopies (44, 57),
//     a bank (23), and the shopping centre's big boxes (0, 1, 2).
//
// Where each dimension comes from:
//   - Footprints, measured: OpenStreetMap (as of the film's city layer, assets/city-corridor.js, November 2026). Until 2026-12-23 they
//     were 0.5% too wide east to west.
//   - Heights, measured: the 2022 Cook County LiDAR (ISGS IL_Cook_DSM_2022 minus IL_Cook_DTM_2022), the median of up to 9 samples per
//     roof (refs/lidar_heights.py, heights.json); it's the parapet's top on flat roofs and the ridge on gabled ones. Sampled closer for
//     415 Howard (podium 12.5 m, tower roof 50, penthouse 53-54), the lofts (21, 26-28, 8) and Evanston Gateway (roof 15.1).
//     Corrected by hand in refs/make-footprints.mjs: the canopies (5 m), the marts (4), and two garages (3, assumed) where LiDAR hit trees.
//   - Ground, measured: the same DTM samples, relative to Howard St under the bridge (183.85 m NAVD88, howard-clark.js's
//     y = 0); with { film: true } every building stands on y = 0 instead, as the film's city does.
//   - Roof colors, measured: the median color of each roof on Cook County's 2025 orthophoto (refs/roofs.json), its tint toned down.
//   - From drawings and photos (howard-clark-area.md): Evanston Gateway's openings on Chicago Ave (the architect's elevation; storeys fitted to
//     LiDAR), the podium's, lofts' and shopfronts' materials (street photos of August 2018), the tower's colors (a 2007 photo of one corner).
//   - Assumed: Evanston Gateway's track side (the Chicago Ave pattern, with panels and a service door below), its Howard side's exact
//     openings and its north end; the tower's window count, gray strips and balcony positions; the bricks' colors elsewhere (seeded),
//     storey heights, windows, sills, doors and stoops, limestone trim; the rears' brick, porches, stairs and chimneys;
//     canopy columns and pumps; rooftop units and vents; the green pavilion roof's pitch; the grime (darker feet of the walls).
//     No sign, name, brand or artwork is drawn.
//
// Sources: OpenStreetMap contributors (ODbL); ISGS / Cook County 2022 LiDAR and 2025 orthophoto (public); the rest in howard-clark-area.md.
// Counts: 40,233 triangles (11,009 instances counted), 10 materials, built in about 30 ms.
//
//   import { buildHowardClarkArea, howardClarkAreaSite } from "./howard-clark-area.js";
//   scene.add(buildHowardClarkArea({ THREE, origin: city.origin, film: true }));
//
// Coordinates are local metres, x east, z south, y up, from 'origin' ([lon, lat]; by default the film's): x = (lon - lon0)
// 111320 cos(lat0), z = (lat0 - lat) 111070. Static parts are merged into one mesh per material, with colors in the vertices; windows,
// sills and sashes are InstancedMeshes. No textures, no Math.random (variation from a seed per building).
import { BUILDINGS } from "./parts/footprints.js";

export const HOWARD_CLARK_AREA_CENTRE = [-87.6768795, 42.019417];  // as HOWARD_CLARK_CENTRE: the line on Howard's centreline
const FILM_ORIGIN = [-87.620063, 41.863968];
const KS = 111320 * Math.cos(HOWARD_CLARK_AREA_CENTRE[1] * Math.PI / 180);
const T = { APT: 0, HOUSE: 1, SHOP: 2, TOWER: 3, BOX: 4, GARAGE: 5, FLAT: 6, COMM: 7, CANOPY: 8 };
const GATEWAY = 14, H415 = 3, LOFTS = 7, REARS = [6, 11, 54];   // positions in BUILDINGS

function place(origin) {   // station-local metres -> metres from 'origin'
  const ko = 111320 * Math.cos(origin[1] * Math.PI / 180);
  const ox = (HOWARD_CLARK_AREA_CENTRE[0] - origin[0]) * ko, oz = (origin[1] - HOWARD_CLARK_AREA_CENTRE[1]) * 111070;
  return (x, z) => [ox + x * ko / KS, oz + z];
}
const ring = (b) => { const r = []; for (let i = 0; i + 1 < b[3].length; i += 2) r.push([b[3][i], b[3][i + 1]]); if (r.length > 1 && r[0][0] === r[r.length - 1][0] && r[0][1] === r[r.length - 1][1]) r.pop(); return r; };

// Each building's footprint, as closed rings [x0, z0, x1, z1, ..., x0, z0] in local metres, for clearing the city layer.
export function howardClarkAreaFootprints(origin = FILM_ORIGIN) {
  const P = place(origin);
  return BUILDINGS.map((b) => { const r = ring(b).map(([x, z]) => P(x, z)).flat(); return [...r, r[0], r[1]]; });
}
// What the city layer must leave out: the footprints, and a 10 m square in each courtyard, since the film drops a building when its
// centre is inside a ring, and a courtyard building's centre is in its courtyard (14 of these were drawn twice until 2026-12-23).
export function howardClarkAreaSite(origin = FILM_ORIGIN) {
  const F = howardClarkAreaFootprints(origin), hit = (r, x, z) => { let c = false; for (let i = 0; i + 3 < r.length; i += 2) if ((r[i + 1] > z) !== (r[i + 3] > z) && x < r[i] + (z - r[i + 1]) * (r[i + 2] - r[i]) / (r[i + 3] - r[i + 1])) c = !c; return c; };
  const yards = [];
  for (const r of F) {
    const xs = r.filter((_, i) => i % 2 === 0), zs = r.filter((_, i) => i % 2), mean = (v) => v.slice(1).reduce((s, q) => s + q, 0) / (v.length - 1), x = mean(xs), z = mean(zs);   // (the corners' mean, as the city layer has it)
    if (!hit(r, x, z)) yards.push([x - 5, z - 5, x + 5, z - 5, x + 5, z + 5, x - 5, z + 5, x - 5, z - 5]);
  }
  return [...F, ...yards];
}
export function howardClarkAreaBBox(origin = FILM_ORIGIN) {
  const f = howardClarkAreaFootprints(origin).flat(), xs = f.filter((_, i) => i % 2 === 0), zs = f.filter((_, i) => i % 2);
  return [Math.min(...xs), Math.min(...zs), Math.max(...xs), Math.max(...zs)];
}

function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
const areaOf = (p) => { let a = 0; for (let i = 0; i < p.length; i++) { const q = p[(i + 1) % p.length]; a += p[i][0] * q[1] - q[0] * p[i][1]; } return a / 2; };
// a ring moved in by d (area > 0 in x, z), corner by corner
function inset(p, d) {
  const n = p.length, N = p.map((a, i) => { const b = p[(i + 1) % n], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [(b[1] - a[1]) / l, -(b[0] - a[0]) / l]; });
  return p.map((a, i) => { const u = N[(i + n - 1) % n], v = N[i], k = Math.max(0.35, 1 + u[0] * v[0] + u[1] * v[1]); return [a[0] - d * (u[0] + v[0]) / k, a[1] - d * (u[1] + v[1]) / k]; });
}
// the part of a ring where s(p) >= 0
function clip(p, s) {
  const o = [];
  p.forEach((a, i) => { const b = p[(i + 1) % p.length], sa = s(a), sb = s(b); if (sa >= 0) o.push(a); if ((sa >= 0) !== (sb >= 0)) { const t = sa / (sa - sb); o.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]); } });
  return o;
}

// Howard St (z = 0) and Clark St / Chicago Ave (from howard-clark.js's ROADS), for which faces are shopfronts.
const CLARK = [[8.9, -203.2], [21.4, -135.1], [35.9, -56.3], [39.9, -30.9], [46.3, 0.8], [54.7, 30.1], [65.7, 64.7], [85.2, 126.4], [98, 167.1], [107.8, 199.5]];
function nearStreet(x, z) {
  if (Math.abs(z) < 14) return true;
  for (let i = 1; i < CLARK.length; i++) {
    const a = CLARK[i - 1], b = CLARK[i], dx = b[0] - a[0], dz = b[1] - a[1];
    const t = Math.max(0, Math.min(1, ((x - a[0]) * dx + (z - a[1]) * dz) / (dx * dx + dz * dz)));
    if (Math.hypot(x - a[0] - t * dx, z - a[1] - t * dz) < 14) return true;
  }
  return false;
}

const LIME = 0xcfc6b0, DARK = 0x33373a;
const BRICKS = [0x8f5745, 0x82503f, 0x74493a, 0x9c6a52, 0x967a60, 0xb79a78, 0x6b4a3d];   // red, brown, dark, common, buff...
const COMMON = 0xb59a83;                                                                  // the plain tan-pink brick of the rears
const PANELS = [0xd3d5d6, 0xc9cccd, 0xbdc1c4, 0xe3e4e3, 0xcfd1d1];                        // Evanston Gateway's
// Evanston Gateway's openings, floors 2 to 5, read off the architect's Chicago Ave elevation, as thousandths of the face's length
// from its Howard end: w a window, n a narrow window with a dark strip, b a recessed balcony
const GW = [
  [["b", 38, 78], ["n", 140, 166], ["n", 284, 311], ["w", 322, 391], ["b", 428, 519], ["w", 531, 601], ["b", 636, 726], ["n", 743, 769], ["w", 901, 954]],
  [["b", 38, 78], ["n", 89, 116], ["w", 235, 296], ["b", 321, 409], ["w", 429, 499], ["b", 531, 619], ["w", 637, 708], ["n", 784, 810], ["n", 874, 900]],
  [["b", 38, 78], ["n", 140, 166], ["n", 284, 311], ["w", 322, 391], ["b", 428, 519], ["w", 531, 601], ["b", 636, 726], ["n", 743, 769], ["w", 901, 954]],
  [["b", 38, 78], ["n", 89, 116], ["w", 235, 296], ["b", 323, 409], ["w", 429, 499], ["b", 531, 619], ["w", 637, 708], ["n", 784, 810], ["n", 874, 900]],
];

export function buildHowardClarkArea({ THREE, origin = FILM_ORIGIN, film = false } = {}) {
  const P = place(origin);
  const std = (color, roughness, extra = {}) => new THREE.MeshStandardMaterial({ color, roughness, metalness: 0, side: THREE.DoubleSide, ...extra });
  const M = {
    wall: std(0xffffff, 0.92, { vertexColors: true }),    // brick, stone, siding, block: the color is in the vertices
    roof: std(0xffffff, 0.95, { vertexColors: true }),
    trim: std(0xffffff, 0.65, { vertexColors: true }),    // painted metal, panels, wood
    glass: std(0x2f3b45, 0.5, { metalness: 0.15 }),
    blue: std(0x6d9299, 0.5, { metalness: 0.15 }),        // 415 Howard's blue-green glass
    pane: std(0x4c5f69, 0.5, { metalness: 0.15 }),        // Evanston Gateway's
    mesh: std(0x4a4f52, 0.7, { transparent: true, opacity: 0.6, depthWrite: false }),   // perforated balcony fronts
  };
  const geo = new Map(), col = new THREE.Color(), RGB = new Map();
  const rgb = (c, k = 1) => { if (!RGB.has(c)) { col.set(c); RGB.set(c, [col.r, col.g, col.b]); } const v = RGB.get(c); return [v[0] * k, v[1] * k, v[2] * k]; };
  const tri = (m, pts, cols) => { if (!geo.has(m)) geo.set(m, { p: [], c: [] }); const g = geo.get(m); for (const q of pts) g.p.push(q[0], q[1], q[2]); if (m.vertexColors) for (const c of cols) g.c.push(c[0], c[1], c[2]); };
  const quad4 = (m, a, b, c, d, lo = [1, 1, 1], hi = lo) => tri(m, [a, b, c, a, c, d], [lo, lo, hi, lo, hi, hi]);
  // an upright quad from a to b; k0, k1 shade its foot and head (grime)
  const quad = (m, a, b, y0, y1, c = 0xffffff, k0 = 1, k1 = k0) => quad4(m, [a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], rgb(c, k0), rgb(c, k1));
  const poly = (m, p, y, c, k = 1) => { for (const [i, j, l] of THREE.ShapeUtils.triangulateShape(p.map(([x, z]) => new THREE.Vector2(x, z)), [])) tri(m, [[p[i][0], y, p[i][1]], [p[l][0], y, p[l][1]], [p[j][0], y, p[j][1]]], [rgb(c, k), rgb(c, k), rgb(c, k)]); };
  const strip = (m, a, b, y, c) => a.forEach((p, i) => { const j = (i + 1) % a.length; quad4(m, [p[0], y, p[1]], [a[j][0], y, a[j][1]], [b[j][0], y, b[j][1]], [b[i][0], y, b[i][1]], rgb(c)); });
  // a box with no underside: ring p (area > 0), from y0 to y1
  const block = (m, p, y0, y1, c, top = c, k = 1) => { p.forEach((a, i) => quad(m, a, p[(i + 1) % p.length], y0, y1, c, 0.9 * k, k)); poly(m, p, y1, top); };
  const rect = (x0, z0, x1, z1) => [P(x0, z0), P(x1, z0), P(x1, z1), P(x0, z1)];
  const lists = { win: [], blue: [], sill: [], rail: [], grey: [] };   // instances: [x, y, z, angle, w, h]
  // a wall's own frame: at(u, d) is u metres along it from a, d metres out
  const frame = (a, c) => { const L = Math.hypot(c[0] - a[0], c[1] - a[1]), dx = (c[0] - a[0]) / L, dz = (c[1] - a[1]) / L; return { L, ang: Math.atan2(dz, -dx), at: (u, d = 0) => [a[0] + dx * u + dz * d, a[1] + dz * u - dx * d] }; };
  const put = (list, F, u, y, w, h, d = 0.04) => { const p = F.at(u, d); list.push([p[0], y, p[1], F.ang, w, h]); };
  const slab = (m, F, u0, u1, d0, d1, y0, y1, c, soffit = true) => {   // a box in a wall's frame
    const p = [F.at(u0, d1), F.at(u1, d1), F.at(u1, d0), F.at(u0, d0)];
    p.forEach((a, i) => quad(m, a, p[(i + 1) % 4], y0, y1, c)); poly(m, p, y1, c); if (soffit) poly(m, p, y0, c, 0.7);
  };
  // a hole in a wall: its sides, head and floor, dep deep
  const reveal = (F, u0, u1, y0, y1, dep, side, floor = side) => {
    for (const u of [u0, u1]) quad(M.trim, F.at(u, 0), F.at(u, -dep), y0, y1, side, 0.85);
    const p = [F.at(u0, 0), F.at(u1, 0), F.at(u1, -dep), F.at(u0, -dep)]; poly(M.trim, p, y1, side, 0.6); poly(M.trim, p, y0, floor, 0.9);
  };
  const roofColour = (hex, R) => {   // the orthophoto's median, calmed: most of its tint is noise
    if (!hex) return [0x6a6866, 0.95 + R() * 0.1];
    let r = hex >> 16, g = (hex >> 8) & 255, b = hex & 255; const l = (r + g + b) / 3, s = 0.45, w = Math.min(0.86, 0.12 + 0.78 * l / 255) / Math.max(1, l) * 255;
    [r, g, b] = [r, g, b].map((v) => Math.max(0, Math.min(255, Math.round((l + (v - l) * s) * w))));
    return [(r << 16) | (g << 8) | b, 0.92 + R() * 0.1];
  };
  // small rooftop units: boxes within r of a point well inside the roof
  const inside = (p, x, z) => { let c = false; p.forEach((a, i) => { const b = p[(i + 1) % p.length]; if ((a[1] > z) !== (b[1] > z) && x < a[0] + (z - a[1]) * (b[0] - a[0]) / (b[1] - a[1])) c = !c; }); return c; };
  const rooftop = (p, y, n, R, s = 1) => {
    const xs = p.map((q) => q[0]), zs = p.map((q) => q[1]), x0 = Math.min(...xs), x1 = Math.max(...xs), z0 = Math.min(...zs), z1 = Math.max(...zs), got = [];
    for (let i = 0; i < 40 && n > 0; i++) {
      const x = x0 + (x1 - x0) * R(), z = z0 + (z1 - z0) * R(), w = s * (0.35 + R() * 0.4);
      if (![[-1, -1], [1, -1], [1, 1], [-1, 1]].every(([i, j]) => inside(p, x + i * (w + 0.9), z + j * (w + 0.9))) || got.some((g) => Math.hypot(g[0] - x, g[1] - z) < 3 * s)) continue;
      got.push([x, z]); n--;
      block(M.trim, [[x - w, z - w], [x + w, z - w], [x + w, z + w], [x - w, z + w]], y, y + s * (0.5 + R() * 0.7), R() < 0.5 ? 0xa8aaa8 : 0x7d7f7e);
    }
  };

  /* ---- Evanston Gateway ---- */
  function gateway(pts, base) {
    const G = 3.5, FL = 2.9, roof = base + G + 4 * FL, R = rng(1914), low = roof + 1.0, high = roof + 2.1, HI = 13.2;   // (roof 15.1 m; the parapet stands higher round the Howard end)
    const n = pts.length;
    // which face is which: from the ring's outward directions
    pts.forEach((a, i) => {
      const c = pts[(i + 1) % n], F = frame(a, c), out = F.at(0, 1), nx = out[0] - a[0], nz = out[1] - a[1], L = F.L;
      if (L < 0.05) return;
      const east = nx > 0.7, west = nx < -0.7 && L > 20, south = nz > 0.7, long = east || west;
      // u runs from the Howard end: turned round on the face where the ring runs the other way
      const howardFirst = a[1] > c[1], U = (f) => (howardFirst ? f * L : L - f * L);
      const panels = (u0, u1, y0, y1, k = 1) => { const m = Math.max(1, Math.round((u1 - u0) / 1.45)); for (let j = 0; j < m; j++) quad(M.trim, F.at(u0 + (u1 - u0) * j / m), F.at(u0 + (u1 - u0) * (j + 1) / m), y0, y1, PANELS[Math.floor(R() * PANELS.length)], k); };
      const mullions = (u0, u1, y0, y1, m, d) => { for (let j = 1; j < m; j++) { const u = u0 + (u1 - u0) * j / m; quad(M.trim, F.at(u - 0.04, d), F.at(u + 0.04, d), y0, y1, DARK); } };
      // floors 2 to 5
      for (let f = 0; f < 4; f++) {
        const y0 = base + G + f * FL, y1 = y0 + FL, head = y1 - 0.42;
        let row = [];
        if (long) row = GW[f].map(([k, u0, u1]) => [k, ...[U(u0 / 1000), U(u1 / 1000)].sort((p, q) => p - q)]);
        else if (south && L > 5) row = (L > 10 ? [["b", L - 4.3, L - 1.6], ["w", 1 + (f % 2) * 1.6, 2.9 + (f % 2) * 1.6], ["n", 5.9, 6.8]] : [[f % 2 ? "n" : "w", 1.2, f % 2 ? 2.1 : 3.1], ["b", 4.0, 6.6]]);
        else if (L > 8) row = [["n", 1.6 + (f % 2), 2.5 + (f % 2)], ["w", 5.4, 7.2]];
        // (the ring runs so that a south face starts at its west or east end; the corner balcony goes to the Chicago Ave end)
        if (south && L > 10 && a[0] > c[0]) row = row.map(([k, p, q]) => [k, L - q, L - p]);
        row.sort((p, q) => p[1] - q[1]);
        let u = 0;
        for (const [k, u0, u1] of row) {
          if (u0 - u > 0.05) panels(u, u0, y0, y1);
          quad(M.trim, F.at(u0), F.at(u1), head, y1, 0x565b5d);
          const dep = k === "b" ? 1.4 : 0.16, wood = 0x94613f;
          reveal(F, u0, u1, y0, head, dep, k === "b" ? wood : 0x565b5d, k === "b" ? 0x85898a : 0x9a9d9e);
          quad(M.pane, F.at(u0, -dep), F.at(u1, -dep), y0, head);
          if (k === "b") {
            mullions(u0, u1, y0, head, 3, -dep + 0.04);
            quad(M.mesh, F.at(u0, -0.06), F.at(u1, -0.06), y0 + 0.08, y0 + 1.02);
            quad(M.trim, F.at(u0, -0.05), F.at(u1, -0.05), y0 + 1.02, y0 + 1.1, DARK); 
          } else {
            if (k === "w") mullions(u0, u1, y0, head, 2, -dep + 0.04);
            quad(M.trim, F.at(u0, -dep + 0.05), F.at(u1, -dep + 0.05), y0 + 0.72, y0 + 0.8, DARK);
          }
          u = u1;
        }
        panels(u, L, y0, y1);
        quad(M.trim, F.at(0, 0.025), F.at(L, 0.025), y0 - 0.03, y0 + 0.03, 0x8d9294);
      }
      // the parapet, higher round the Howard end
      const cut = long ? U(HI / L) : 0, hiPart = south ? [0, L] : long ? (howardFirst ? [0, cut] : [cut, L]) : null;
      const loPart = south ? null : long ? (howardFirst ? [cut, L] : [0, cut]) : [0, L];
      for (const [part, top] of [[hiPart, high], [loPart, low]]) if (part) { panels(part[0], part[1], roof, top); slab(M.trim, F, part[0], part[1], -0.3, 0.04, top, top + 0.1, 0x8b9995); quad(M.trim, F.at(part[0], -0.28), F.at(part[1], -0.28), roof, top, 0xd9dad7); }
      if (long) quad(M.trim, F.at(cut, 0), F.at(cut, -0.28), low, high, 0xd3d5d6);
      // the ground floor: glass to Howard and Chicago Ave under a ribbed band, panels and a service door to the track
      const y = base, bandY = base + 2.45, skirt = Math.min(base - 1, -0.5);
      quad(M.trim, F.at(0), F.at(L), skirt, y + 0.12, 0x8c8f90);
      const glassy = (u0, u1) => { quad(M.trim, F.at(u0), F.at(u1), bandY, base + G, 0x777d80); for (let q = 1; q < 5; q++) quad(M.trim, F.at(u0, 0.02), F.at(u1, 0.02), bandY + q * 0.2, bandY + q * 0.2 + 0.05, 0x5f6568);
        reveal(F, u0, u1, y + 0.12, bandY, 0.35, 0x5b6063); quad(M.pane, F.at(u0, -0.35), F.at(u1, -0.35), y + 0.12, bandY); mullions(u0, u1, y + 0.12, bandY, Math.round((u1 - u0) / 1.3), -0.3); };
      const solid = (u0, u1) => panels(u0, u1, y + 0.12, base + G, 0.96);
      const entry = (u0, u1) => { quad(M.trim, F.at(u0), F.at(u1), bandY, base + G, 0x777d80); reveal(F, u0, u1, y + 0.12, bandY, 1.2, 0x9a5f3c, 0x85898a); quad(M.pane, F.at(u0, -1.2), F.at(u1, -1.2), y + 0.12, bandY); mullions(u0, u1, y + 0.12, bandY, 3, -1.15); };
      if (east) for (const [k, f0, f1] of [[glassy, 0.012, 0.21], [solid, 0.21, 0.428], [entry, 0.428, 0.51], [solid, 0.51, 0.637], [glassy, 0.637, 0.99]]) { const [p, q] = [U(f0), U(f1)].sort((g, h) => g - h); k(p, q); }
      if (east) for (const [f0, f1] of [[0, 0.012], [0.99, 1]]) { const [p, q] = [U(f0), U(f1)].sort((g, h) => g - h); quad(M.trim, F.at(p), F.at(q), y + 0.12, base + G, 0x777d80); }
      if (south) { quad(M.trim, F.at(0), F.at(0.4), y + 0.12, base + G, 0x777d80); glassy(0.4, L - 0.4); quad(M.trim, F.at(L - 0.4), F.at(L), y + 0.12, base + G, 0x777d80); }
      if (west) { solid(0, L); const u = U(0.72); quad(M.trim, F.at(u - 2.6, 0.04), F.at(u + 2.6, 0.04), y + 0.12, y + 2.8, 0x6d7376); for (let q = 1; q < 5; q++) quad(M.trim, F.at(u - 2.6, 0.06), F.at(u + 2.6, 0.06), y + q * 0.55, y + q * 0.55 + 0.05, 0x565b5d); }
      if (!long && !south) solid(0, L);
      if (east) {   // the roof, laid out from the Chicago Ave face: terrace, two green roofs, the penthouse with its deep eave, condensers
        const E = howardFirst ? F : frame(c, a), s = howardFirst ? 1 : -1, bx = (u0, u1, d0, d1, y0, y1, col1, m = M.trim) => { const p = [E.at(u0, s * d1), E.at(u1, s * d1), E.at(u1, s * d0), E.at(u0, s * d0)]; block(m, areaOf(p) > 0 ? p : p.reverse(), y0, y1, col1); };
        bx(2, 12, -5.5, -1, roof, roof + 0.18, 0x74804f, M.roof); bx(35.5, 41, -8, -1, roof, roof + 0.18, 0x6c7a50, M.roof);
        bx(4.2, 15.4, -15, -5.8, roof, roof + 0.08, 0xb9b8b2, M.roof);
        bx(16.2, 33.5, -11.5, -4.5, roof, roof + 2.6, 0xa3b0ab); bx(13.2, 33.8, -11.8, -4.2, roof + 2.62, roof + 3.5, 0xaab6b1); bx(26, 30, -10, -6, roof + 3.5, roof + 4.3, 0xa3b0ab);
        bx(16.1, 16.18, -11.3, -7.4, roof + 0.1, roof + 2.55, 0x8d5636);
        for (let j = 0; j < 25; j++) { const u = 17.5 + (j % 13) * 1.25, d = -13.2 - Math.floor(j / 13) * 1.6; bx(u, u + 0.8, d - 0.8, d, roof, roof + 0.95, j % 3 ? 0x9ea2a1 : 0x8b8f8f); }
      }
    });
    poly(M.roof, inset(pts, 0.1), roof, 0xd9d9d4);
  }

  /* ---- 415 Howard: the brick podium and the white tower ---- */
  function tower415(pts, base, top) {
    const pod = base + 12.5, S = 4.4, H = (pod - base - S) / 2.75 | 0, fh = (pod - 0.7 - base - S) / H, R = rng(415), BR = 0x8a5646;
    pts.forEach((a, i) => {
      const c = pts[(i + 1) % pts.length], F = frame(a, c), L = F.L; if (L < 0.05) return;
      const front = F.at(0, 1)[1] - a[1] > 0.7, m = Math.max(1, Math.round(L / 6.2));
      quad(M.wall, a, c, Math.min(base - 1, -0.5), base + 0.8, 0xa9a59a, 0.85, 1); quad(M.wall, a, c, base + 0.8, pod - 0.6, BR, 0.88, 1); quad(M.wall, a, c, pod - 0.6, pod, LIME);
      for (const y of [base + S - 0.1, base + S + 2 * fh - 0.12]) quad(M.wall, F.at(0, 0.03), F.at(L, 0.03), y, y + 0.28, LIME, 0.95);
      if (L < 5) return;
      for (let j = 0; j < m; j++) {
        const u = (j + 0.5) * L / m;
        for (let f = 0; f < H; f++) for (const s of [-1, 1]) {   // pairs of tall openings with light screens over dark glass
          const y = base + S + f * fh + 0.5, h = fh - 0.75; put(lists.win, F, u + s * 1.12, y + h / 2, 1.9, h); put(lists.grey, F, u + s * 1.12, y + h * 0.62, 1.7, h * 0.66, 0.07);
        }
        put(lists.win, F, u, base + 2.35, 3.8, 2.7);
        for (const s of [-1, 0, 1]) quad(M.trim, F.at(u + s * 1.25 - 0.04, 0.07), F.at(u + s * 1.25 + 0.04, 0.07), base + 1, base + 3.7, DARK);
      }
      if (front) slab(M.trim, F, 1, L - 1, 0.02, 1.3, base + 3.95, base + 4.15, 0xb9bdbd);
    });
    poly(M.roof, pts, pod - 0.3, 0xdadad5);
    // the tower, 75 x 22 m, on the podium's south and east sides
    const t = rect(110.5, -31, 185.5, -9.4), roof = base + 50, W = 0xdcdcd6, FH = 2.85, n = Math.floor((roof - pod - 0.8) / FH), y00 = roof - 0.8 - n * FH;
    if (areaOf(t) < 0) t.reverse();
    t.forEach((a, i) => {
      const c = t[(i + 1) % 4], F = frame(a, c), L = F.L, m = Math.round(L / 3.75), bay = L / m;
      quad(M.wall, a, c, pod - 0.3, roof + 0.9, W, 0.9, 1);
      quad(M.wall, F.at(0, 0.03), F.at(L, 0.03), roof - 0.35, roof - 0.1, 0xb9bab6);
      for (let j = 0; j < m; j++) {
        const u = (j + 0.5) * bay, strip415 = L > 40 ? j % 5 === 2 : j === 1;
        const balc = L > 40 ? j % 5 === 0 : j === m - 1;
        if (strip415) quad(M.wall, F.at(u - bay * 0.46, 0.02), F.at(u + bay * 0.46, 0.02), y00, roof - 0.5, 0x9fa4a4, 0.92, 1);
        for (let f = 0; f < n; f++) {
          const y = y00 + f * FH;
          put(lists.blue, F, u, y + 1.45, 2.75, 1.75, 0.06);
          put(lists.rail, F, u, y + 1.45, 0.08, 1.75, 0.09);
          if (balc && f) { slab(M.trim, F, u - 1.5, u + 1.5, -0.08, 1.4, y + 0.12, y + 0.3, 0xcfd0cb, false); const q = [F.at(u - 1.5, 0), F.at(u - 1.5, 1.37), F.at(u + 1.5, 1.37), F.at(u + 1.5, 0)]; for (let k = 0; k < 3; k++) quad(M.mesh, q[k], q[k + 1], y + 0.3, y + 1.35); }
        }
      }
    });
    const inn = inset(t, 0.35); strip(M.wall, t, inn, roof + 0.9, W); inn.forEach((a, i) => quad(M.wall, a, inn[(i + 1) % 4], roof, roof + 0.9, W, 0.85)); poly(M.roof, t, roof, 0xdadad5, 0.97);
    const pent = (x0, z0, x1, z1, h, c) => { const p = rect(x0, z0, x1, z1); block(M.wall, areaOf(p) > 0 ? p : p.reverse(), roof, roof + h, c, 0xcfcfca); };
    pent(138, -25.5, 170, -14.5, 3.4, 0xc4c5c0); pent(146, -23, 154, -17, 4.6, 0xb4b6b3); pent(176, -26, 181, -19, 2.4, 0xa9acab); pent(118, -24, 126, -18, 1.9, 0x9fa3a2);
    rooftop(t, roof, 12, R, 1.5);
    const deck = rect(103.4, -29, 109, -11); rooftop(areaOf(deck) > 0 ? deck : deck.reverse(), pod - 0.3, 3, R, 1.4);
  }

  /* ---- gray wood porches and stairs on a rear wall ---- */
  function porch(F, u, base, floors, storey) {
    const w = 2.3, d = 2.2, C = 0x8b8880;
    const top = base + 1 + floors * storey;
    for (const [s, q] of [[-w, d], [w, d]]) slab(M.trim, F, u + s - 0.09, u + s + 0.09, q - 0.18, q, base - 1, top - 0.4, C, false);
    for (let f = 0; f < floors; f++) {
      const y = base + 1 + f * storey;
      slab(M.trim, F, u - w, u + w, 0.02, d, y - 0.18, y, C);
      const q = [F.at(u - w, 0.05), F.at(u - w, d - 0.05), F.at(u + w, d - 0.05), F.at(u + w, 0.05)];
      for (let k = 0; k < 3; k++) { quad(M.trim, q[k], q[k + 1], y + 0.92, y + 1.02, C); quad(M.trim, q[k], q[k + 1], y + 0.45, y + 0.53, C); }
      quad(M.trim, F.at(u - 0.45, 0.05), F.at(u + 0.45, 0.05), y, y + 2.05, 0x5b5148);
      if (f) { const g = (uu, dd, yy) => { const p = F.at(uu, dd); return [p[0], yy, p[1]]; }; quad4(M.trim, g(u - 1.9, 1.1, y - storey), g(u - 1.9, 1.95, y - storey), g(u + 1.7, 1.95, y - 0.1), g(u + 1.7, 1.1, y - 0.1), rgb(C, 0.85)); }
    }
    slab(M.trim, F, u - w - 0.1, u + w + 0.1, 0.02, d + 0.1, top - 0.4, top - 0.28, 0x77736b);
  }

  BUILDINGS.forEach((b, k) => {
    const [type, h, g, , hex] = b, R = rng(k * 7919 + 17);
    let pts = ring(b).map(([x, z]) => P(x, z));
    if (areaOf(pts) < 0) pts = pts.reverse();   // so the outward normal is (dz, -dx)
    pts = inset(pts, 0.04);                     // (so neighbors sharing a wall in OSM don't share a plane)
    const O = P(0, 0), base = film ? 0 : g, skirt = Math.min(base - 1.0, -0.5), top = base + h;
    if (k === 39) pts = pts.map(([x, z]) => [Math.min(x, P(101.3, 0)[0]), z]);   // (OSM laps it over 415 Howard's podium)
    if (k === GATEWAY) return gateway(pts, base);
    if (k === H415) return tower415(pts, base, top);
    const [rc, rk] = roofColour(hex, R);
    if (type === T.CANOPY) {   // a gas station canopy: white, a plain blue-gray band, columns down the middle; no brand
      let F = null, bl = 0; pts.forEach((a, i) => { const f = frame(a, pts[(i + 1) % pts.length]); if (f.L > bl) { bl = f.L; F = f; } });
      const wide = Math.abs(areaOf(pts)) / bl, m = bl > 25 ? 5 : 2;
      pts.forEach((a, i) => { const c = pts[(i + 1) % pts.length], E = frame(a, c); quad(M.trim, a, c, top - 0.95, top, 0xe4e5e2); quad(M.trim, E.at(0, 0.03), E.at(E.L, 0.03), top - 0.42, top - 0.2, 0x51688a); });
      poly(M.roof, pts, top - 0.12, 0xdedfdb); poly(M.trim, pts, top - 0.95, 0xd5d6d3, 0.8);
      for (let j = 0; j < m; j++) { const u = bl * (j + 0.5) / m; for (const s of wide > 9 ? [0.27, 0.73] : [0.5]) { slab(M.trim, F, u - 0.2, u + 0.2, -wide * s - 0.2, -wide * s + 0.2, skirt, top - 0.95, 0xc4c6c4, false); slab(M.trim, F, u + 0.6, u + 1.15, -wide * s - 0.35, -wide * s + 0.35, skirt, base + 1.7, 0xd8d9d6, false); } }
      return;
    }
    const masonry = type === T.APT || type === T.SHOP || type === T.FLAT || type === T.COMM;
    let brick = type === T.BOX ? 0xb9ab93 : type === T.HOUSE && R() < 0.35 ? 0xc9c3b6 : BRICKS[Math.floor(R() * BRICKS.length)], lime = LIME;
    if (type === T.COMM) brick = [0xb7a78e, 0xc8c1b2, 0x9c7a62, 0xa89a88][Math.floor(R() * 4)];
    if (k === LOFTS) brick = 0x9d917e;            // gray-tan brick, light stone bands
    if (k === 29) brick = 0xa8977c;               // tan brick
    if (k === 34) brick = 0xc3b899;               // painted cream
    if (k === 35) { brick = 0x84513f; }           // red-brown brick, stone bands
    if (k === 39) brick = 0x95533f;
    if (k === 53) brick = 0xb0a68f;
    if (k === 59 || k === 62) brick = 0xd9dad6;
    if (REARS.includes(k)) brick = 0x9c7058;
    const eave = type === T.HOUSE ? top - 2.4 : top, base2 = pts;
    let body = pts;
    if (k === LOFTS) {   // the main block, a strip about 8 m high along its south side, and the rooftop structure
      const z = P(0, 29.6)[1]; body = clip(pts, (p) => z - p[1]); const low = clip(pts, (p) => p[1] - z - 0.03);
      block(M.wall, low, skirt, base + 8, brick, 0xb9b7b0);
      low.forEach((a, i) => { const F = frame(a, low[(i + 1) % low.length]); if (F.L > 6 && F.at(0, 1)[1] - a[1] > 0.7) for (let j = 0, n = Math.floor(F.L / 3); j < n; j++) for (const y of [2.6, 5.9]) { put(lists.win, F, (j + 0.5) / n * F.L, base + y, 1.6, 1.7); put(lists.sill, F, (j + 0.5) / n * F.L, base + y - 0.93, 1.8, 0.14, 0.07); } });
      block(M.wall, areaOf(rect(82, 15, 100, 23.5)) > 0 ? rect(82, 15, 100, 23.5) : rect(82, 15, 100, 23.5).reverse(), top - 0.35, base + 26, 0xa7a69f, 0x9a9a95);
      block(M.wall, rect(86, 17, 92, 22), base + 26, base + 28, 0x97968f);
    }
    // the front door goes on the widest wall that faces a side street (east or west), away from the track
    let door = -1, dl = 4;
    if (type === T.APT && h > 8 || type === T.FLAT || type === T.HOUSE) body.forEach((a, i) => { const F = frame(a, body[(i + 1) % body.length]); if (Math.abs(F.at(0, 1)[0] - a[0]) > 0.7 && F.L > dl && !(REARS.includes(k) && F.at(0, 1)[0] > a[0])) { dl = F.L; door = i; } });
    for (let i = 0; i < body.length; i++) {
      const a = body[i], c = body[(i + 1) % body.length], F = frame(a, c), len = F.L;
      if (len < 0.05) continue;
      const mx = (a[0] + c[0]) / 2 - O[0], mz = (a[1] + c[1]) / 2 - O[1], street = nearStreet(mx, mz), nx = F.at(0, 1)[0] - a[0];
      const rear = REARS.includes(k) && nx > 0.7 && mx > -50.5, wallC = rear ? COMMON : brick;
      if (masonry) {
        const painted = k === 29 && mz > -24;   // (its south end is painted white)
        quad(M.wall, a, c, skirt, base + 0.9, (type === T.SHOP || type === T.COMM) && street ? 0x7f7a71 : lime, 0.8, 0.95);
        quad(M.wall, a, c, base + 0.9, top - 0.45, painted ? 0xd8d6ce : wallC, rear ? 0.8 : 0.87, rear ? 0.95 : 1); quad(M.wall, a, c, top - 0.45, top, rear ? wallC : lime, 0.93, 1);
      } else if (type === T.BOX) { quad(M.wall, a, c, skirt, top - 0.8, brick, 0.88, 1); quad(M.wall, a, c, top - 0.8, top, 0x8a8378); }
      else quad(M.wall, a, c, skirt, eave, brick, 0.87, 1);
      if (type === T.GARAGE) { if (len > 5 && nx < -0.5 && i % 2 === 0) { quad(M.trim, F.at(len / 2 - 1.3, 0.04), F.at(len / 2 + 1.3, 0.04), base, base + 2.1, 0xc9c7bf); } continue; }
      if (len < 2.5) continue;
      if (k === 39) { if (street && len > 8) { quad(M.trim, F.at(len * 0.45, 0.05), F.at(len * 0.85, 0.05), base, base + 3.6, 0xcac7ba); put(lists.win, F, len * 0.22, base + 2.2, 3, 2); } continue; }
      // shopfronts: a glass band on the street faces of the shops, commercial buildings and big boxes
      if ((type === T.SHOP || type === T.COMM || type === T.BOX || k === LOFTS) && street && len > 4) {
        const n = Math.max(1, Math.floor((len - 1) / 4.5)), sh = Math.min(3, h - 1.9);
        for (let j = 0; j < n; j++) put(lists.win, F, (j + 0.5) / n * len, base + 0.5 + sh / 2, len / n - 0.6, sh);
        for (let j = 0; j < n; j++) for (const s of [-1, 1]) put(lists.rail, F, (j + 0.5 + s * 0.17) / n * len, base + 0.5 + sh / 2, 0.07, sh, 0.07);
        const fascia = k === 35 || k === 53 ? 0x2f4a3c : 0x4b4c4b;   // dark green on these two
        slab(M.trim, F, 0.2, len - 0.2, 0.02, k === 53 ? 0.9 : 0.22, base + 0.5 + sh + 0.02, base + 0.5 + sh + (k === 53 ? 0.55 : 0.4), fascia);
      }
      if (type === T.BOX) continue;
      if (type === T.COMM) { if (!street) for (let j = 0, n = Math.floor(len / 7); j < n; j++) put(lists.win, F, (j + 0.5) / n * len, base + Math.min(2.3, h - 1.6), 1.6, 1.1); continue; }
      if (k === 29) {   // a two-storey workshop: brick piers and wide bands of windows
        const n = Math.max(1, Math.round(len / 4.2));
        for (let j = 0; j < n; j++) { const u = (j + 0.5) / n * len; for (const y of [3, 7.2]) if (!street || y > 4) { put(lists.win, F, u, base + y, len / n - 1.1, 1.9); put(lists.sill, F, u, base + y - 1.05, len / n - 0.9, 0.18, 0.06); put(lists.rail, F, u, base + y, 0.08, 1.9, 0.07); }
          if (j) slab(M.wall, F, j / n * len - 0.25, j / n * len + 0.25, -0.08, 0.16, base + 0.9, top - 0.45, mz > -24 ? 0xd8d6ce : brick, false); }
        continue;
      }
      const lofts = k === LOFTS, storey = lofts ? 3.35 : type === T.SHOP ? 3.4 : type === T.FLAT ? 3.1 : 3.2;
      const first = lofts || type === T.SHOP ? 4.2 : 1.0, floors = Math.max(1, Math.floor((eave - base - first - 0.6) / storey + 0.35));
      const pitch = lofts ? 3.0 : 2.7, n = Math.floor((len - 1.2) / pitch);
      const ww = lofts ? 1.6 : type === T.HOUSE ? 0.9 : 1.0 + (R() < 0.5 ? 0.2 : 0), wh = lofts ? 1.9 : 1.6;
      const near = Math.hypot(mx, mz) < 150;
      const spots = rear && len > 5 ? [len / 2] : [];
      for (const u of spots) porch(F, u, base, floors, storey);
      if (lofts) for (const y of [base + first + 0.2, base + first + storey, top - storey - 0.75]) quad(M.wall, F.at(0, 0.03), F.at(len, 0.03), y - 0.15, y + 0.2, LIME, 0.97);
      if (k === 35) quad(M.wall, F.at(0, 0.03), F.at(len, 0.03), base + 4.55, base + 4.8, LIME, 0.95);
      if (i === door && !lofts) {
        const u = len / 2; quad(M.wall, F.at(u - 0.95, 0.06), F.at(u + 0.95, 0.06), base, base + 3.0, lime, 0.95);
        quad(M.trim, F.at(u - 0.55, 0.1), F.at(u + 0.55, 0.1), base + 0.5, base + 2.6, 0x3d2f27); slab(M.wall, F, u - 1, u + 1, 0.02, 1.1, skirt, base + 0.45, 0xb3afa5, false);
      }
      if (rear) { slab(M.wall, F, 0.6, 1.3, -0.6, 0.12, base, top + 1.6, COMMON, false); }   // a chimney breast
      for (let f = 0; f < floors; f++) {
        const y = base + first + f * storey + (type === T.SHOP ? 0.6 : 0.5) + wh / 2;
        if (y + wh / 2 > eave - 0.5) break;
        for (let j = 0; j < n; j++) {
          if (type === T.HOUSE && n > 3 && j % 2) continue;
          const u = (j + 0.5) / n * len;
          if (spots.some((s) => Math.abs(u - s) < 1.1) || (i === door && !lofts && f === 0 && Math.abs(u - len / 2) < 1.65)) continue;
          put(lists.win, F, u, y, ww, wh);
          if (near) put(lists.rail, F, u, y + 0.05, ww, 0.07, 0.07);          // the meeting rail
          if (type !== T.HOUSE) { put(lists.sill, F, u, y - wh / 2 - 0.08, ww + 0.2, 0.14, 0.07); if (near && !rear) put(lists.sill, F, u, y + wh / 2 + 0.1, ww + 0.2, 0.18, 0.06); }
          if (lofts && nx > 0.7 && j % 2 === 0 && f) { slab(M.trim, F, u - 1.3, u + 1.3, 0.02, 1.3, y - wh / 2 - 0.25, y - wh / 2 - 0.1, 0x2c2e30); const q = [F.at(u - 1.3, 0.05), F.at(u - 1.3, 1.27), F.at(u + 1.3, 1.27), F.at(u + 1.3, 0.05)]; for (let s = 0; s < 3; s++) quad(M.mesh, q[s], q[s + 1], y - wh / 2 - 0.1, y - wh / 2 + 0.9); }
        }
      }
    }
    // roofs: flat behind a parapet with a coping, or a gable over the house's oriented box
    if (type === T.HOUSE) {
      let best = 0, ux = 1, uz = 0;
      for (let i = 0; i < pts.length; i++) { const a = pts[i], c = pts[(i + 1) % pts.length], L = Math.hypot(c[0] - a[0], c[1] - a[1]); if (L > best) { best = L; ux = (c[0] - a[0]) / L; uz = (c[1] - a[1]) / L; } }
      let s0 = 1e9, s1 = -1e9, t0 = 1e9, t1 = -1e9;
      for (const [x, z] of pts) { const s = x * ux + z * uz, t = -x * uz + z * ux; s0 = Math.min(s0, s); s1 = Math.max(s1, s); t0 = Math.min(t0, t); t1 = Math.max(t1, t); }
      const W = (s, t, y) => [s * ux - t * uz, y, s * uz + t * ux], tm = (t0 + t1) / 2, c = rgb(rc, rk * 0.8);
      quad4(M.roof, W(s0 - 0.3, t0 - 0.3, eave), W(s1 + 0.3, t0 - 0.3, eave), W(s1 + 0.3, tm, top), W(s0 - 0.3, tm, top), c);
      quad4(M.roof, W(s1 + 0.3, t1 + 0.3, eave), W(s0 - 0.3, t1 + 0.3, eave), W(s0 - 0.3, tm, top), W(s1 + 0.3, tm, top), c);
      for (const s of [s0, s1]) tri(M.wall, [W(s, t0, eave), W(s, t1, eave), W(s, tm, top - 0.02)], [rgb(brick), rgb(brick), rgb(brick)]);
      poly(M.roof, pts, eave - 0.01, rc, rk * 0.6);
      return;
    }
    const ry = top - (type === T.GARAGE ? 0 : 0.35);
    poly(M.roof, body, ry, rc, rk);
    if (type === T.GARAGE) return;
    if (type !== T.BOX || k !== 0) strip(M.wall, body, inset(body, 0.22), top, type === T.BOX ? 0x8a8378 : LIME);
    if (k === LOFTS) return;
    if (h < 30) rooftop(body, ry, Math.min(9, Math.max(1, Math.round(Math.abs(areaOf(base2)) / 170))), R, type === T.BOX ? 2 : 1);
    if (k === 0) {   // the shopping centre's round corner pavilion has a green roof (orthophoto; its height assumed)
      const q = P(246.1, 78), N = 20, r = 12.2; for (let i = 0; i < N; i++) { const a0 = i / N * 2 * Math.PI, a1 = (i + 1) / N * 2 * Math.PI, c = rgb(0x5d7d70); tri(M.roof, [[q[0] + r * Math.cos(a0), top + 0.05, q[1] + r * Math.sin(a0)], [q[0], top + 3, q[1]], [q[0] + r * Math.cos(a1), top + 0.05, q[1] + r * Math.sin(a1)]], [c, c, c]); }
    }
  });

  const group = new THREE.Group();
  group.name = "howard-clark-area";
  for (const [m, a] of geo) {
    const gm = new THREE.BufferGeometry();
    gm.setAttribute("position", new THREE.Float32BufferAttribute(a.p, 3));
    if (m.vertexColors) gm.setAttribute("color", new THREE.Float32BufferAttribute(a.c, 3));
    gm.computeVertexNormals();
    const mesh = new THREE.Mesh(gm, m); mesh.castShadow = m !== M.mesh; mesh.receiveShadow = true; group.add(mesh);
  }
  const inst = (list, mat, name) => {
    if (!list.length) return;
    const im = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1), mat, list.length), o = new THREE.Object3D();
    list.forEach(([x, y, z, ang, w, hh], i) => { o.position.set(x, y, z); o.rotation.set(0, ang, 0); o.scale.set(w, hh, 1); o.updateMatrix(); im.setMatrixAt(i, o.matrix); });
    im.name = name; group.add(im);
  };
  inst(lists.win, M.glass, "windows");
  inst(lists.blue, M.blue, "415-windows");
  inst(lists.sill, std(LIME, 0.85), "sills");
  inst(lists.rail, std(0xb4b1a8, 0.8), "sashes");
  inst(lists.grey, std(0xa9aba8, 0.85), "415-screens");
  return group;
}
