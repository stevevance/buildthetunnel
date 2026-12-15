/*
 * CREATE P3, the Forest Hill Flyover (75th Street Corridor Improvement Project), as built: CSX's Blue Island
 * Subdivision (the "Western Avenue Corridor", two tracks, north-south) carried on a steel plate-girder viaduct and
 * modular retaining-wall approaches over the east-west Belt Railway (Kenton Line, two tracks) and Metra SouthWest
 * Service (one track) at Forest Hill Junction, between Damen and Western near 74th-75th St. Ribbon cut 2025-11-14;
 * first CSX train 2025-10-15. Standalone (not in the film); made for Chicago Cityscape's Real-Time Development Map.
 *
 * NOTE: the flyover carries CSX (freight), not Metra. Metra SWS stays at grade underneath (CREATE, Benesch, and
 * OpenStreetMap all agree). Modeled between 79th St (south) and the joint with GS19 (north): the line z = -742.5
 * (lat 41.764235), 46 m south of the 71st St bridge, where model-library/gs19-71st-street/gs19-71st-street.js takes over with the same
 * centreline, track spacing, top of rail, walls and materials. Both models run 2 m past that line (here to z = -744.5),
 * so the map's placement of each at its own centre (about 1 m apart there) leaves no gap; the overlap is all the same
 * level geometry and materials, so it doesn't show. The 79th St bridge is not modeled.
 *
 * Coordinates: local metres, x east, y up, z south, round FOREST_HILL_FLYOVER_CENTRE (where the CSX centreline
 * crosses the BRC). y = 0 is the ground at the junction, 185.8 m NAVD88 (2022 LiDAR bare earth). The map has no
 * terrain, so every height is ground-relative and the whole model sits on a flat y = 0.
 *
 * MEASURED
 *   - Every track's line: OpenStreetMap (CSX ways 1451022201/-207/-208/-209/-210, 1527653570/-574 etc.; BRC
 *     57716875/-888/-892, 59087557; Metra 59686918, 57716886, 233569015; ground connections 1451476502/-503,
 *     1462425951). Track centres 4.4-4.6 m apart (OSM).
 *   - The viaduct's extent: OSM bridge=yes, 41.75569 to 41.76199 (about 700 m).
 *   - Ground: 2022 LiDAR DTM, 185.8 m at the junction. The approaches' end heights tie into the 2022 (pre-flyover)
 *     CSX bed: +3.2 m above the neighbourhood near 79th St (bed 189.3, ground 185.0-187.2), +1.0 m near 71st.
 *   - NOT measurable from LiDAR: the 2022 survey predates construction (2022-2025), so DSM minus DTM shows the old
 *     at-grade line. Deck heights below are assumed.
 * ASSUMED
 *   - Top of rail 11.2 m over the junction (23 ft clearance over the BRC/Metra under a 2.8 m girder span and a
 *     0.92 m deck/ballast/tie build-up), flat for +-40 m, then even grades of about 1.1% to +3.4 m at the south end
 *     and about 0.9% to +5.3 m at the north end, level for its last 60 m; smoothed. The ends are relative to the
 *     local ground there, as the map is flat: +5.3 m over 71st St's grade (184.0 m NAVD88) is 189.3 m NAVD88, GS19's
 *     top of rail over 71st St (it raises CSX about 3.9 m over the old crossing, 185.4 m, and lowers 71st St; the
 *     earlier +3.5 m guess was raised on 2026-12-03 to meet GS19; see model-library/gs19-71st-street/gs19-71st-street.js).
 *   - The two connection tracks (Metra SWS and CSX to the BRC) cross 71st St on GS19's bridge (OSM: bridge=yes,
 *     layer 1), so over their last 485 m they climb from the ground to +5.3 m on their own walled fill (inferred).
 *   - Spans: one 48 m span over the junction on two solid wall piers; about 26-28 m spans elsewhere on two-column
 *     bents (column count and shape from Eric Allix Rogers's photo, sizes assumed). Four plate girders, 2.0 m deep
 *     (2.8 m over the junction), stiffeners every 2 m on the fascia; 0.3 m slab; ballasted deck, curbs, a 1.2 m
 *     handrail. Approaches: precast modular walls (CREATE's "modular retaining wall", photos) 11.8 m apart, 3 m panels.
 *   - Rails 0.16 m, wood ties 2.6 m every 0.75 m; colours (painted grey steel, as in the Benesch aerial).
 *   - Bents shifted where a ground track would hit a column; riprap under the viaduct (Eric's photo).
 *
 * Sources: model-library/forest-hill-flyover/forest-hill-flyover.md. 122,506 triangles (instanced ties included), 12 materials, no textures.
 */
export const FOREST_HILL_FLYOVER_CENTRE = [-87.67855, 41.75755];
// [west, south, east, north] covering the whole model
export const FOREST_HILL_FLYOVER_BBOX = [-87.6822, 41.7508, -87.6737, 41.7644];

// local metres round the CENTRE: cl = the flyover's centreline, south to north, every 10 m; ew = BRC 1, BRC 2,
// Metra SWS; conn = CSX's at-grade connection tracks
const G = {"cl":[[19.58,727.5],[19.38,717.5],[19.18,707.5],[19.0,697.5],[18.81,687.5],[18.62,677.5],[18.44,667.5],[18.25,657.5],[18.06,647.5],[17.88,637.5],[17.69,627.5],[17.5,617.5],[17.29,607.5],[17.09,597.5],[16.88,587.5],[16.63,577.5],[16.37,567.5],[16.12,557.5],[15.87,547.5],[15.61,537.5],[15.36,527.5],[15.08,517.5],[14.77,507.5],[14.46,497.5],[14.16,487.5],[13.85,477.5],[13.54,467.5],[13.23,457.5],[12.93,447.5],[12.62,437.5],[12.35,427.5],[12.18,417.5],[12.01,407.5],[11.83,397.5],[11.66,387.5],[11.49,377.5],[11.32,367.5],[11.14,357.5],[10.97,347.5],[10.8,337.5],[10.62,327.5],[10.45,317.5],[10.28,307.5],[10.1,297.5],[9.93,287.5],[9.76,277.5],[9.58,267.5],[9.41,257.5],[9.24,247.5],[9.06,237.5],[8.89,227.5],[8.72,217.5],[8.55,207.5],[8.34,197.5],[8.12,187.5],[7.91,177.5],[7.7,167.5],[7.49,157.5],[7.27,147.5],[7.06,137.5],[6.85,127.5],[6.63,117.5],[6.42,107.5],[6.21,97.5],[6.0,87.5],[5.78,77.5],[5.57,67.5],[5.36,57.5],[5.14,47.5],[4.93,37.5],[4.72,27.5],[4.51,17.5],[4.29,7.5],[4.08,-2.5],[3.87,-12.5],[3.65,-22.5],[3.44,-32.5],[3.23,-42.5],[3.02,-52.5],[2.8,-62.5],[2.59,-72.5],[2.38,-82.5],[2.16,-92.5],[1.95,-102.5],[1.74,-112.5],[1.53,-122.5],[1.31,-132.5],[1.1,-142.5],[0.89,-152.5],[0.67,-162.5],[0.46,-172.5],[0.25,-182.5],[0.03,-192.5],[-0.18,-202.5],[-0.39,-212.5],[-0.6,-222.5],[-0.82,-232.5],[-1.03,-242.5],[-1.24,-252.5],[-1.46,-262.5],[-1.67,-272.5],[-1.88,-282.5],[-2.09,-292.5],[-2.31,-302.5],[-2.52,-312.5],[-2.73,-322.5],[-2.95,-332.5],[-3.16,-342.5],[-3.37,-352.5],[-3.58,-362.5],[-3.8,-372.5],[-4.01,-382.5],[-4.22,-392.5],[-4.44,-402.5],[-4.65,-412.5],[-4.86,-422.5],[-5.07,-432.5],[-5.29,-442.5],[-5.5,-452.5],[-5.71,-462.5],[-5.93,-472.5],[-6.14,-482.5],[-6.35,-492.5],[-6.5,-502.5],[-6.65,-512.5],[-6.79,-522.5],[-6.94,-532.5],[-7.08,-542.5],[-7.23,-552.5],[-7.37,-562.5],[-7.52,-572.5],[-7.66,-582.5],[-7.81,-592.5],[-7.95,-602.5],[-8.1,-612.5],[-8.24,-622.5],[-8.39,-632.5],[-8.53,-642.5],[-8.41,-652.5],[-8.06,-662.5],[-7.72,-672.5],[-7.38,-682.5],[-7.05,-692.5],[-6.72,-702.5],[-6.38,-712.5],[-6.05,-722.5],[-5.72,-732.5],[-5.69,-742.5],[-5.684,-744.5]],"ew":[[[-230.0,-8.0],[-26.3,-11.7],[-21.5,-11.8],[43.9,-13.3],[110.6,-14.2],[191.1,-16.7],[230.0,-18.0]],[[-230.0,-3.3],[-26.5,-7.5],[-21.7,-7.6],[49.3,-9.3],[117.4,-9.9],[195.0,-12.6],[230.0,-13.8]],[[-230.0,5.7],[-197.1,5.4],[-162.9,5.9],[-135.4,7.2],[-88.5,9.0],[-72.2,9.8],[-51.5,10.1],[-31.4,10.0],[-27.2,9.9],[-22.6,9.9],[21.4,9.1],[179.8,6.4],[230.0,4.0]]],"conn":[[[1.32,-744.5],[1.34,-742.5],[1.5,-728.4],[3.6,-679.2],[6.0,-647.4],[9.6,-598.8],[13.5,-548.1],[15.6,-506.4],[16.4,-480.8],[20.2,-288.5],[21.1,-253.9],[23.5,-224.8],[25.6,-209.3],[28.0,-190.5],[31.8,-175.3],[37.5,-159.4],[44.5,-142.7],[50.6,-131.1],[61.4,-113.3],[75.1,-96.3],[88.6,-82.3],[105.0,-68.3],[114.5,-61.5],[125.5,-54.5],[142.3,-45.2],[157.6,-39.1],[172.4,-34.2],[191.0,-30.3],[203.7,-28.7],[215.8,-27.7],[244.5,-25.7],[295.9,-23.9],[323.9,-22.3],[354.6,-21.9],[386.7,-21.5]],[[295.9,-23.9],[246.7,-28.4],[217.2,-31.2],[199.5,-33.7],[186.9,-36.0],[166.4,-42.0],[153.1,-47.0],[135.0,-56.1],[120.7,-64.4],[103.0,-77.5],[92.4,-86.7],[75.6,-105.1],[65.5,-118.1],[52.5,-138.7],[45.7,-153.6],[38.3,-172.1],[32.0,-194.9],[28.5,-213.4],[27.4,-226.6],[25.0,-289.8],[22.1,-412.3],[19.8,-512.9],[16.1,-570.3],[14.2,-595.5],[12.4,-617.8],[10.4,-641.2],[9.3,-661.8],[6.9,-691.1],[5.6,-711.7],[4.6,-735.6],[4.38,-742.5],[4.32,-744.5]],[[21.1,-253.9],[21.6,-207.9],[20.7,-177.2],[20.7,-168.9],[20.1,-159.3],[19.3,-151.3],[17.0,-139.4],[10.7,-123.7],[-10.3,-93.1],[-30.3,-70.6],[-48.3,-56.3],[-68.1,-42.9],[-90.4,-31.5],[-110.2,-24.5],[-126.5,-19.2],[-142.3,-15.8],[-158.6,-14.1],[-186.0,-13.9],[-224.9,-13.1],[-245.4,-11.5],[-282.6,-7.4]]]};

const COL = {
  steel: 0x8a9196, conc: 0xb9b5ac, wall: 0xc6c2b8, coping: 0xa8a49b, deck: 0x9c988f, ballast: 0x8e8983,
  oldballast: 0x7d766d, ties: 0x4d4035, rail: 0x6a5b4f, railing: 0x6f767b, riprap: 0xb0aca4, bearing: 0x55595c,
};
const H_J = 11.2, H_S = 3.4, H_N = 5.3, FLAT = 40, SMOOTH = 60;           // top of rail, metres above y = 0 (H_N: GS19's, see header)
const RAMP = 485;                                   // the connection tracks' climb to H_N at the north end (GS19)
const TRACK = 2.25, GAUGE = 0.7535, RAIL_H = 0.16, TIE_W = 2.6, TIE_T = 0.18, TIE_D = 0.23, TIE_STEP = 0.75;
const D_TOP = 0.62, D_BOT = 0.92, GIRDER = 2.0, GIRDER_X = 2.8, HALF = 5.3, WALL = 5.9;
const VIA_S = 41.75569, VIA_N = 41.76199;                                  // OSM's bridge=yes ends

// a polyline [[x, z], ...] with chainage s and a frame at any s (r = the right-hand side, looking along it)
function path(pts) {
  const s = [0];
  for (let i = 1; i < pts.length; i++) s.push(s[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
  const len = s[s.length - 1];
  const at = (q) => {
    q = Math.min(len, Math.max(0, q));
    let i = 1; while (i < s.length - 1 && s[i] < q) i++;
    const a = pts[i - 1], b = pts[i], L = s[i] - s[i - 1], t = (q - s[i - 1]) / L;
    const tx = (b[0] - a[0]) / L, tz = (b[1] - a[1]) / L;
    return { x: a[0] + t * (b[0] - a[0]), z: a[1] + t * (b[1] - a[1]), tx, tz, rx: -tz, rz: tx };
  };
  return { len, at };
}

export function buildForestHillFlyover({ THREE, origin = FOREST_HILL_FLYOVER_CENTRE } = {}) {
  const bins = {};
  const tri = (m, a, b, c) => (bins[m] ||= []).push(...a, ...b, ...c);
  // a quad facing `out` (its winding is flipped to match)
  const quad = (m, a, b, c, d, out) => {
    const u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], v = [c[0] - a[0], c[1] - a[1], c[2] - a[2]];
    const n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
    if (n[0] * out[0] + n[1] * out[1] + n[2] * out[2] < 0) [b, d] = [d, b];
    tri(m, a, b, c); tri(m, a, c, d);
  };
  const P = (f, lat, y) => [f.x + f.rx * lat, y, f.z + f.rz * lat];

  /*
   * Sweep a cross-section along a path from s0 to s1. sec(s) returns [[lat, y], ...] (the same count every time) and
   * edges lists [i, j, material] for the sides to draw; caps (a material) closes both ends with a fan from the middle.
   */
  function sweep(pth, s0, s1, step, sec, edges, caps, off = 0) {
    const n = Math.max(1, Math.ceil((s1 - s0) / step)), st = [];
    for (let k = 0; k <= n; k++) { const s = s0 + (s1 - s0) * k / n, f = pth.at(s); f.x += f.rx * off; f.z += f.rz * off; st.push([f, sec(s)]); }
    for (let k = 0; k < n; k++) {
      const [fa, pa] = st[k], [fb, pb] = st[k + 1];
      const cx = pa.reduce((t, p) => t + p[0], 0) / pa.length, cy = pa.reduce((t, p) => t + p[1], 0) / pa.length;
      for (const [i, j, m] of edges) {
        const ex = pa[j][0] - pa[i][0], ey = pa[j][1] - pa[i][1]; let nx = ey, ny = -ex;     // edge normal in the section
        const mx = (pa[i][0] + pa[j][0]) / 2 - cx, my = (pa[i][1] + pa[j][1]) / 2 - cy;
        if (nx * mx + ny * my < 0) { nx = -nx; ny = -ny; }
        quad(m, P(fa, ...pa[i]), P(fa, ...pa[j]), P(fb, ...pb[j]), P(fb, ...pb[i]), [fa.rx * nx, ny, fa.rz * nx]);
      }
    }
    if (caps) for (const [[f, pp], sg] of [[st[0], -1], [st[n], 1]]) {
      const cx = pp.reduce((t, p) => t + p[0], 0) / pp.length, cy = pp.reduce((t, p) => t + p[1], 0) / pp.length, c = P(f, cx, cy);
      for (let i = 0; i < pp.length; i++) quad(caps, c, P(f, ...pp[i]), P(f, ...pp[(i + 1) % pp.length]), c, [f.tx * sg, 0, f.tz * sg]);
    }
  }

  // ---- the centreline and its profile ---------------------------------------------------------------------------
  const cl = path(G.cl), L = cl.len, zs = G.cl[0][1];
  const sOfZ = (z) => { let s = zs - z; for (let k = 0; k < 4; k++) s += cl.at(s).z - z; return s; };   // s where the centreline is at z
  const sJ = sOfZ(0), zOf = (lat) => (FOREST_HILL_FLYOVER_CENTRE[1] - lat) * 111070;
  const sVS = sOfZ(zOf(VIA_S)), sVN = sOfZ(zOf(VIA_N));
  const raw = (s) => s < sJ - FLAT ? H_S + (H_J - H_S) * s / (sJ - FLAT) : s > sJ + FLAT ? H_J + (H_N - H_J) * Math.min(1, (s - sJ - FLAT) / (L - SMOOTH - sJ - FLAT)) : H_J;   // level for the last SMOOTH m, so the end is exactly H_N with no slope (the joint with GS19)
  const prof = [];
  for (let s = 0; s <= Math.ceil(L); s++) { let t = 0, c = 0; for (let d = -SMOOTH; d <= SMOOTH; d += 2) { t += raw(Math.min(L, Math.max(0, s + d))); c++; } prof.push(t / c); }
  const h = (s) => { s = Math.min(L, Math.max(0, s)); const i = Math.floor(s), t = s - i; return prof[i] * (1 - t) + prof[Math.min(prof.length - 1, i + 1)] * t; };

  // ---- the viaduct: piers and bents -----------------------------------------------------------------------------
  const conn = G.conn.map(path);
  const nearGround = (s) => {                         // a ground track within 3 m of this bent's footprint?
    const f = cl.at(s);
    for (const c of G.conn) for (let i = 1; i < c.length; i++) for (const lat of [-WALL, -3.4, 0, 3.4, WALL]) {
      const px = f.x + f.rx * lat, pz = f.z + f.rz * lat, [ax, az] = c[i - 1], [bx, bz] = c[i];
      const vx = bx - ax, vz = bz - az, t = Math.max(0, Math.min(1, ((px - ax) * vx + (pz - az) * vz) / (vx * vx + vz * vz)));
      if (Math.hypot(ax + t * vx - px, az + t * vz - pz) < 3) return true;
    }
    return false;
  };
  const xS = sJ - 22, xN = sJ + 26;                    // the junction span's wall piers
  const bents = [];
  for (const [a, b] of [[sVS, xS], [xN, sVN]]) {
    const n = Math.round((b - a) / 27);
    for (let k = 1; k < n; k++) {
      let s = a + (b - a) * k / n;
      for (const d of [0, 5, -5, 10, -10]) if (!nearGround(s + d)) { s += d; break; }
      bents.push(s);
    }
  }
  const box = (m, s, along, lat0, lat1, y0, y1) => sweep(cl, s - along / 2, s + along / 2, along, () => [[lat0, y0], [lat1, y0], [lat1, y1], [lat0, y1]], [[0, 1, m], [1, 2, m], [2, 3, m], [3, 0, m]], m);
  const capTop = (s) => h(s) - D_BOT - GIRDER;
  for (const s of bents) {
    box("conc", s, 1.6, -WALL, WALL, capTop(s) - 1.4, capTop(s));                         // cap beam
    for (const lat of [-3.4, 3.4]) {                                                       // two round columns
      const f = cl.at(s), cx = f.x + f.rx * lat, cz = f.z + f.rz * lat, top = capTop(s) - 1.4, N = 10, r = 0.75;
      for (let i = 0; i < N; i++) {
        const a0 = 2 * Math.PI * i / N, a1 = 2 * Math.PI * (i + 1) / N, am = (a0 + a1) / 2;
        quad("conc", [cx + r * Math.cos(a0), 0, cz + r * Math.sin(a0)], [cx + r * Math.cos(a1), 0, cz + r * Math.sin(a1)], [cx + r * Math.cos(a1), top, cz + r * Math.sin(a1)], [cx + r * Math.cos(a0), top, cz + r * Math.sin(a0)], [Math.cos(am), 0, Math.sin(am)]);
      }
    }
    box("bearing", s, 1.0, -4.6, 4.6, capTop(s), capTop(s) + 0.12);
  }
  for (const [s, sh] of [[xS, -1], [xN, 1]]) {                                             // the junction's wall piers
    const top = h(s) - D_BOT - GIRDER_X;
    box("conc", s, 2.6, -4.8, 4.8, 0, top - 1.6);
    box("conc", s, 3.2, -WALL, WALL, top - 1.6, top);
    box("conc", s + sh * 0.9, 1.4, -4.8, 4.8, top, capTop(s));                            // pedestal for the shorter spans
  }

  // ---- girders, deck, ballast, curbs, handrail ------------------------------------------------------------------
  const spans = [sVS + 0.5, ...bents.filter((s) => s < sJ), xS, xN, ...bents.filter((s) => s > sJ), sVN - 0.5];
  for (let i = 1; i < spans.length; i++) {
    const a = spans[i - 1], b = spans[i], D = a === xS ? GIRDER_X : GIRDER;
    for (const g of [-4.05, -1.35, 1.35, 4.05]) {
      sweep(cl, a, b, 4, (s) => { const t = h(s) - D_BOT, bt = t - D; return [[g - 0.3, bt], [g + 0.3, bt], [g + 0.3, bt + 0.05], [g + 0.04, bt + 0.05], [g + 0.04, t], [g - 0.04, t], [g - 0.04, bt + 0.05], [g - 0.3, bt + 0.05]]; },
        [[0, 1, "steel"], [1, 2, "steel"], [2, 3, "steel"], [3, 4, "steel"], [5, 6, "steel"], [6, 7, "steel"], [7, 0, "steel"]], "steel");
    }
  }
  sweep(cl, sVS, sVN, 4, (s) => [[-HALF, h(s) - D_BOT], [HALF, h(s) - D_BOT], [HALF, h(s) - D_TOP], [-HALF, h(s) - D_TOP]], [[0, 1, "deck"], [1, 2, "deck"], [3, 0, "deck"]], "deck");
  for (const sg of [-1, 1]) {
    sweep(cl, sVS, sVN, 4, (s) => [[sg * 4.9, h(s) - D_TOP], [sg * HALF, h(s) - D_TOP], [sg * HALF, h(s) - D_TOP + 0.3], [sg * 4.9, h(s) - D_TOP + 0.3]], [[1, 2, "coping"], [2, 3, "coping"], [3, 0, "coping"]], "coping");
    sweep(cl, sVS, sVN, 4, (s) => { const y = h(s) - D_TOP + 1.5, l = sg * 5.15; return [[l - 0.04, y - 0.08], [l + 0.04, y - 0.08], [l + 0.04, y], [l - 0.04, y]]; }, [[0, 1, "railing"], [1, 2, "railing"], [2, 3, "railing"], [3, 0, "railing"]], null);
    sweep(cl, sVS, sVN, 4, (s) => { const y = h(s) - D_TOP + 0.95, l = sg * 5.15; return [[l - 0.03, y - 0.06], [l + 0.03, y - 0.06], [l + 0.03, y], [l - 0.03, y]]; }, [[0, 1, "railing"], [1, 2, "railing"], [2, 3, "railing"], [3, 0, "railing"]], null);
  }
  sweep(cl, sVS, sVN, 8, () => [[-7, 0.03], [7, 0.03]], [[0, 1, "riprap"]], null);           // riprap under the viaduct

  // ---- the approaches: modular walls round compacted fill, with abutments at the viaduct -------------------------
  const fill = (s) => { const t = h(s) - D_TOP; return [[-WALL, 0], [WALL, 0], [WALL, t + 0.15], [WALL - 0.4, t + 0.15], [WALL - 0.4, t], [-WALL + 0.4, t], [-WALL + 0.4, t + 0.15], [-WALL, t + 0.15]]; };
  const fe = [[1, 2, "wall"], [2, 3, "coping"], [3, 4, "wall"], [4, 5, "oldballast"], [5, 6, "wall"], [6, 7, "coping"], [7, 0, "wall"]];
  sweep(cl, 0, sVS - 1.5, 4, fill, fe, "wall");
  sweep(cl, sVN + 1.5, L, 4, fill, fe, "wall");
  for (const [a, b] of [[sVS - 1.5, sVS + 0.5], [sVN - 0.5, sVN + 1.5]])
    sweep(cl, a, b, 2, (s) => [[-WALL, 0], [WALL, 0], [WALL, h(s) - D_TOP], [-WALL, h(s) - D_TOP]], [[1, 2, "conc"], [2, 3, "conc"], [3, 0, "conc"]], "conc");
  sweep(cl, 0, L, 4, (s) => [[-4.9, h(s) - D_TOP], [4.9, h(s) - D_TOP], [3.9, h(s) - 0.22], [-3.9, h(s) - 0.22]], [[1, 2, "ballast"], [2, 3, "ballast"], [3, 0, "ballast"]], "ballast");

  // ---- track: flyover rails, ground tracks (ballast, rails) ------------------------------------------------------
  const railSec = (yb) => [[-0.036, yb], [0.036, yb], [0.036, yb + RAIL_H], [-0.036, yb + RAIL_H]];
  const railE = [[1, 2, "rail"], [2, 3, "rail"], [3, 0, "rail"]];
  for (const t of [-TRACK, TRACK]) for (const g of [-GAUGE, GAUGE]) sweep(cl, 0, L, 4, (s) => railSec(h(s) - RAIL_H), railE, null, t + g);
  const ground = [...G.ew, ...G.conn].map(path), GY = 0.25;
  /*
   * GS19 (71st St) carries the two connection tracks over 71st St with the CSX mains, so over their last RAMP m to the
   * north end they climb (smoothstep) from the ground to H_N on their own walled fill. lift(i, s) is the rail base above GY.
   */
  const iC0 = G.ew.length, iC1 = iC0 + 1;
  const dN = (i, p, s) => (i === iC0 ? s : i === iC1 ? p.len - s : Infinity);   // distance from the north end
  const lift = (i, p, s) => { const t = Math.max(0, 1 - dN(i, p, s) / RAMP); return (H_N - GY - RAIL_H) * t * t * (3 - 2 * t); };
  ground.forEach((p, i) => {
    const up = i === iC0 ? [0, RAMP] : i === iC1 ? [p.len - RAMP, p.len] : null;
    const flat = !up ? [0, p.len] : i === iC0 ? [RAMP, p.len] : [0, p.len - RAMP];
    sweep(p, flat[0], flat[1], 5, () => [[-2.0, 0.01], [2.0, 0.01], [1.4, GY - 0.03], [-1.4, GY - 0.03]], [[1, 2, "oldballast"], [2, 3, "oldballast"], [3, 0, "oldballast"]], "oldballast");
    if (up) {
      const top = (s) => Math.max(0.02, GY + RAIL_H + lift(i, p, s) - D_TOP);
      sweep(p, up[0], up[1], 4, (s) => { const t = top(s); return [[-2.6, 0], [2.6, 0], [2.6, t + 0.15], [2.2, t + 0.15], [2.2, t], [-2.2, t], [-2.2, t + 0.15], [-2.6, t + 0.15]]; }, fe, null);
      sweep(p, up[0], up[1], 4, (s) => [[-2.0, top(s) + 0.01], [2.0, top(s) + 0.01], [1.4, GY + lift(i, p, s) - 0.03], [-1.4, GY + lift(i, p, s) - 0.03]], [[1, 2, "oldballast"], [2, 3, "oldballast"], [3, 0, "oldballast"]], null);
    }
    for (const g of [-GAUGE, GAUGE]) sweep(p, 0, p.len, 5, (s) => railSec(GY + lift(i, p, s)), railE, null, g);
  });

  // ---- merge: one mesh per material; then the instanced parts ----------------------------------------------------
  const g = new THREE.Group(); g.name = "forest-hill-flyover";
  const mats = {}, mat = (k) => (mats[k] ||= new THREE.MeshStandardMaterial({ name: `fhf-${k}`, color: COL[k], roughness: k === "rail" || k === "steel" ? 0.6 : 0.92, metalness: k === "rail" ? 0.4 : 0, side: THREE.FrontSide }));
  for (const [k, v] of Object.entries(bins)) {
    const geo = new THREE.BufferGeometry(); geo.setAttribute("position", new THREE.Float32BufferAttribute(v, 3)); geo.computeVertexNormals();
    const mesh = new THREE.Mesh(geo, mat(k)); mesh.name = `fhf-${k}`; g.add(mesh);
  }
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), Y = new THREE.Vector3(0, 1, 0), pos = new THREE.Vector3(), sc = new THREE.Vector3();
  const inst = (name, geo, m, list) => {             // list: [x, y, z, angle about y, sx, sy, sz]
    const im = new THREE.InstancedMesh(geo, mat(m), list.length); im.name = `fhf-${name}`;
    list.forEach(([x, y, z, a, sx = 1, sy = 1, sz = 1], i) => { q.setFromAxisAngle(Y, a); im.setMatrixAt(i, m4.compose(pos.set(x, y, z), q, sc.set(sx, sy, sz))); });
    im.instanceMatrix.needsUpdate = true; im.computeBoundingSphere(); g.add(im);
  };
  // a tie: top and the two long sides only (the ends and bottom never show)
  const tieGeo = new THREE.BufferGeometry(), w = TIE_W / 2, d = TIE_D / 2, t2 = TIE_T / 2;
  tieGeo.setAttribute("position", new THREE.Float32BufferAttribute([-w, t2, -d, -w, t2, d, w, t2, d, -w, t2, -d, w, t2, d, w, t2, -d,
    -w, -t2, d, w, -t2, d, w, t2, d, -w, -t2, d, w, t2, d, -w, t2, d, w, -t2, -d, -w, -t2, -d, -w, t2, -d, w, -t2, -d, -w, t2, -d, w, t2, -d], 3));
  tieGeo.computeVertexNormals();
  const ties = [], ang = (f) => Math.atan2(-f.rz, f.rx);
  for (const t of [-TRACK, TRACK]) for (let s = 0.3; s < L; s += TIE_STEP) { const f = cl.at(s); ties.push([f.x + f.rx * t, h(s) - RAIL_H - t2, f.z + f.rz * t, ang(f)]); }
  ground.forEach((p, i) => { for (let s = 0.3; s < p.len; s += TIE_STEP) { const f = p.at(s); ties.push([f.x, GY + lift(i, p, s) - t2, f.z, ang(f)]); } });
  inst("ties", tieGeo, "ties", ties);
  const posts = [], stiff = [];
  for (let s = sVS + 1; s < sVN; s += 2.4) { const f = cl.at(s); for (const sg of [-1, 1]) posts.push([f.x + f.rx * sg * 5.15, h(s) - D_TOP + 0.3 + 0.6, f.z + f.rz * sg * 5.15, ang(f)]); }
  for (let s = sVS + 1; s < sVN; s += 2) {
    if (bents.some((b) => Math.abs(b - s) < 1) || Math.abs(s - xS) < 1.7 || Math.abs(s - xN) < 1.7) continue;
    const f = cl.at(s), D = s > xS && s < xN ? GIRDER_X : GIRDER;
    for (const sg of [-1, 1]) stiff.push([f.x + f.rx * sg * 4.09, h(s) - D_BOT - D / 2, f.z + f.rz * sg * 4.09, ang(f), 1, D - 0.1, 1]);
  }
  inst("posts", new THREE.CylinderGeometry(0.045, 0.045, 1.2, 4, 1, true), "railing", posts);
  inst("stiffeners", new THREE.BoxGeometry(0.04, 1, 0.16), "steel", stiff);
  const joints = [];                                // the wall panels' joints, every 3 m
  for (const [a, b] of [[0, sVS - 1.5], [sVN + 1.5, L]]) for (let s = a + 1.5; s < b; s += 3) {
    const f = cl.at(s), ht = h(s) - D_TOP + 0.15;
    for (const sg of [-1, 1]) joints.push([f.x + f.rx * sg * (WALL + 0.01), ht / 2, f.z + f.rz * sg * (WALL + 0.01), ang(f) + (sg < 0 ? Math.PI : 0), 1, ht, 1]);
  }
  const jGeo = new THREE.PlaneGeometry(0.06, 1).rotateY(Math.PI / 2);               // faces +x (the right), before turning
  inst("wall-joints", jGeo, "coping", joints);

  const kx = 111320 * Math.cos(origin[1] * Math.PI / 180);
  g.position.set((FOREST_HILL_FLYOVER_CENTRE[0] - origin[0]) * kx, 0, (origin[1] - FOREST_HILL_FLYOVER_CENTRE[1]) * 111070);
  g.userData = { centre: FOREST_HILL_FLYOVER_CENTRE, bbox: FOREST_HILL_FLYOVER_BBOX, groundNavd88: 185.8 };
  return g;
}

// The structure's footprint (centreline +-7 m), as one closed ring of local metres round origin
export function forestHillFlyoverSite(origin = FOREST_HILL_FLYOVER_CENTRE) {
  const k = 111320 * Math.cos(origin[1] * Math.PI / 180), ox = (FOREST_HILL_FLYOVER_CENTRE[0] - origin[0]) * k, oz = (origin[1] - FOREST_HILL_FLYOVER_CENTRE[1]) * 111070;
  const cl = path(G.cl), L = [], R = [];
  for (let s = 0; s <= cl.len; s += 20) { const f = cl.at(s); L.push([ox + f.x - f.rx * 7, oz + f.z - f.rz * 7]); R.push([ox + f.x + f.rx * 7, oz + f.z + f.rz * 7]); }
  return [...L, ...R.reverse()];
}
