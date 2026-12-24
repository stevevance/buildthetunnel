/*
 * The Chicago Fire FC stadium (McDonald's Park) at The 78, 1331 S. Wells St., South Loop: Gensler's 22,000-seat
 * soccer stadium for Related Midwest's 62-acre site between Roosevelt Road, Clark Street and the Chicago River. Broke
 * ground March 3, 2026; opens for the 2028 MLS season. Made for Chicago Cityscape's development map; in the film since 2026-12-04 (the river shot), under construction.
 *
 * Two states (option `state`):
 *   "construction" (the default): the stadium as it stood on December 7, 2026, after a drone video of that day: the concourse deck
 *     complete on its columns, the southeast corner notched, one south bay standing out, both still on shoring with yellow
 *     joists under the edge; structural steel in two rows down the west side of the deck and round both its corners, with
 *     one level of beams and part of its decking; precast rows on the west, north and first bays of the east, bare rakers
 *     on most of the east, none on the south; gray block walls and mast climbers at the northeast; two red lattice crawler
 *     cranes on the field and a yellow telescopic crane outside the south face. No upper bowl, roof or brick yet.
 *   "designed": the finished building as drawn in the PD (light "proposed" look): brick facade with glazed bays, the
 *     exposed steel truss and PVC canopy roof, red seats, the pitch and a paved plaza with trees.
 *
 * Coordinates: local metres, x east, y up, z south, round FIRE_STADIUM_78_CENTRE (the middle of the stadium); y = 0 is
 * street grade, 12'-0" Chicago City Datum on the PD elevations (about 180.2 m NAVD88). The stadium is turned 1.12 degrees
 * clockwise (seen from above) to run parallel to Wells Street (OSM). The builder is correct for any origin: the group is
 * placed at the centre's offset from that origin.
 *
 * MEASURED
 *   - Position and size: PD Exhibit 10-2 (SO2025-0018863, ground level plan north), registered on the long buildings east
 *     of Clark Street (OSM), 0.297 m per plan pixel as its scale bar says: 169.6 m (east-west) by 183 m (north-south),
 *     centered 4.3 m west and 32.5 m north of FIRE_STADIUM_78_CENTRE (which stays as it was, for the film and the map).
 *     Until 2026-12-23 the model was 175 x 200 m round the centre itself, which filled the loading yard on the south.
 *   - The site and its fence line: OSM way 1392247399 (landuse=construction). Wells Street's skew: OSM 1483965131.
 *   - PD Exhibit 12-2: grade 12'-0" CCD, brick parapet 87'-6" (23.0 m up), top of truss and canopy 113'-6" (30.9 m),
 *     columns 11.7 m apart; 12-3: a square-cornered canopy ring over all four stands.
 *   - Counted against the 11.7 m bays in the video's frames: the steel's rows and wraps, the decking, the walls and climbers,
 *     the south bay that stands out, the notch, where the cranes stand. Scaled (+-15%): steel 14.5 m tall, its beams 6 m up.
 * ASSUMED
 *   - The bowl: pitch 105 x 68 m in a 114 x 80 m field; lower bowl 22 rows (0.85 m treads, 0.38 m risers) to a main
 *     concourse at 9.6 m (the photos scale to 8-10 m); designed state: upper bowl 14 rows (0.8 / 0.52) from 15.5 m over a
 *     13 m soffit; the canopy's opening 92 x 128 m, its underside at 27.5 m, its overhang 3 m.
 *   - Construction: the crawler cranes' 56 m and the yellow crane's 39 m booms, the raker beams' slope at the northwest corner,
 *     which columns on the west edge stand north of i = 6, stock, trucks and crews, most of the south yard, tracks and
 *     puddles, the south fence's color. Signs and names on fences and cranes are left off.
 *   - Designed state: the 4.5 m steps in the stadium's north corners (PD 10-2) are left out. The construction state has them, read
 *     from the video in half column bays; its columns beside the steps are respaced to fit (up to 15 m apart).
 *   - Facade bays (10.5 m, alternating glazed and masonry infill), colours, red display panels without their signs, the
 *     north video board, plaza trees. No logos or names are drawn.
 *   - Left out: the Phase 1 parking garage, surface parking and ride-share lot north and south of the stadium, the
 *     riverfront activation west of Wells, and every later phase of The 78.
 *
 * Sources: model-library/fire-stadium-78/fire-stadium-78.md. Construction state: 101,646 triangles (133 instanced shoring towers), 33 materials,
 * six canvas textures (up to 1024 px); designed: 10,318 triangles, 16 materials, two canvas textures.
 */
export const FIRE_STADIUM_78_CENTRE = [-87.63218, 41.86463];
const KX = 111320 * Math.cos(FIRE_STADIUM_78_CENTRE[1] * Math.PI / 180), KZ = 111070;
const ROT = 0.0196;                                   // radians; the stadium's turn to Wells Street's line
const SX = -4.3, SZ = -32.5;                          // the stadium's middle, from FIRE_STADIUM_78_CENTRE (PD Exhibit 10-2)
const HW = 84.8, HL = 91.5;                           // half the outer brick walls, east-west and north-south
const A0 = 40, B0 = 57, R0 = 8;                       // the field inside the pitch wall: half-sizes and corner radius
const PARAPET = 23.0, ROOF_TOP = 30.9, ROOF_UNDER = 27.5, DECK = 9.6;
// The fence line, from OSM 1392247399, in local metres round the centre (unrotated); its west side moved out 2-4 m, to clear the stadium's west wall
const SITE = [[111.6, -87.4], [116.8, -61.9], [121.0, -27.9], [122.4, 2.3], [123.9, 100.0], [-89.2, 104.5], [-93.6, -168.1],
  [85.3, -170.5], [92.9, -146.7], [105.0, -109.5]];

const toLonLat = ([x, z]) => [FIRE_STADIUM_78_CENTRE[0] + x / KX, FIRE_STADIUM_78_CENTRE[1] - z / KZ];
// [W, S, E, N] of everything drawn: the fence line, and the designed canopy's corners (3 m past the walls, turned)
export const FIRE_STADIUM_78_BBOX = (() => {
  const c = Math.cos(ROT), s = Math.sin(ROT);
  const roof = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => { const x = a * (HW + 3), z = b * (HL + 3); return [SX + x * c + z * s, SZ - x * s + z * c]; });
  const ll = [...SITE, ...roof].map(toLonLat);
  const lons = ll.map((p) => p[0]), lats = ll.map((p) => p[1]);
  return [Math.min(...lons), Math.min(...lats), Math.max(...lons), Math.max(...lats)].map((v) => +v.toFixed(6));
})();
const offset = (origin) => {
  const k = 111320 * Math.cos(origin[1] * Math.PI / 180);
  return [(FIRE_STADIUM_78_CENTRE[0] - origin[0]) * k, (origin[1] - FIRE_STADIUM_78_CENTRE[1]) * KZ];
};
// The site (fence line) as [x, z] pairs round origin: clears the city layer's buildings and trees
export function fireStadium78Site(origin = FIRE_STADIUM_78_CENTRE) {
  const [ox, oz] = offset(origin);
  return SITE.map(([x, z]) => [x + ox, z + oz]);
}
// The basemap buildings to hide: OSM now has the stadium itself as a building, so everything inside the fence. One flat closed ring [x, z, ...]
export function fireStadium78BuildingFootprints(origin = FIRE_STADIUM_78_CENTRE) {
  const ring = fireStadium78Site(origin);
  return [[...ring, ring[0]].flatMap(([x, z]) => [+x.toFixed(2), +z.toFixed(2)])];
}

// ---------- geometry helpers ----------
function makeAcc() {
  const bins = new Map();
  const bin = (m) => { if (!bins.has(m)) bins.set(m, { p: [], uv: [] }); return bins.get(m); };
  const tri = (m, a, b, c, ta, tb, tc) => {
    const g = bin(m); g.p.push(...a, ...b, ...c);
    if (ta) g.uv.push(...ta, ...tb, ...tc);
  };
  const quad = (m, a, b, c, d, uv) => {
    if (uv) { tri(m, a, b, c, uv[0], uv[1], uv[2]); tri(m, a, c, d, uv[0], uv[2], uv[3]); }
    else { tri(m, a, b, c); tri(m, a, c, d); }
  };
  // a square-section beam of width w from a to b (sides only; ends left open)
  const beam = (m, a, b, w, h = w) => {
    const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], L = Math.hypot(...d) || 1;
    const n = d.map((v) => v / L);
    const ref = Math.abs(n[1]) > 0.9 ? [1, 0, 0] : [0, 1, 0];
    let u = [n[1] * ref[2] - n[2] * ref[1], n[2] * ref[0] - n[0] * ref[2], n[0] * ref[1] - n[1] * ref[0]];
    const ul = Math.hypot(...u); u = u.map((v) => v / ul);
    const v = [n[1] * u[2] - n[2] * u[1], n[2] * u[0] - n[0] * u[2], n[0] * u[1] - n[1] * u[0]];
    const c = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([s, t]) => u.map((uu, i) => uu * s * w / 2 + v[i] * t * h / 2));
    for (let i = 0; i < 4; i++) {
      const p = c[i], q = c[(i + 1) % 4];
      quad(m, a.map((x, k) => x + p[k]), a.map((x, k) => x + q[k]), b.map((x, k) => x + q[k]), b.map((x, k) => x + p[k]));
    }
  };
  // an axis-aligned box with its base centre at (x, y, z): size w (x), h (y), d (z); top and sides
  const box = (m, x, y, z, w, h, d, bottom = false) => {
    const X = [x - w / 2, x + w / 2], Z = [z - d / 2, z + d / 2], Y = [y, y + h];
    quad(m, [X[0], Y[1], Z[0]], [X[1], Y[1], Z[0]], [X[1], Y[1], Z[1]], [X[0], Y[1], Z[1]]);
    if (bottom) quad(m, [X[0], Y[0], Z[0]], [X[0], Y[0], Z[1]], [X[1], Y[0], Z[1]], [X[1], Y[0], Z[0]]);
    quad(m, [X[0], Y[0], Z[1]], [X[1], Y[0], Z[1]], [X[1], Y[1], Z[1]], [X[0], Y[1], Z[1]]);
    quad(m, [X[1], Y[0], Z[0]], [X[0], Y[0], Z[0]], [X[0], Y[1], Z[0]], [X[1], Y[1], Z[0]]);
    quad(m, [X[0], Y[0], Z[0]], [X[0], Y[0], Z[1]], [X[0], Y[1], Z[1]], [X[0], Y[1], Z[0]]);
    quad(m, [X[1], Y[0], Z[1]], [X[1], Y[0], Z[0]], [X[1], Y[1], Z[0]], [X[1], Y[1], Z[1]]);
  };
  // a flat polygon (THREE.Shape with holes, in x, z) at height y, or extruded down by depth
  const slab = (THREE, m, shape, y, depth = 0) => {
    const g0 = depth ? new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: false, curveSegments: 4 }) : new THREE.ShapeGeometry(shape, 4);
    g0.rotateX(Math.PI / 2); g0.translate(0, y, 0);
    const g = g0.index ? g0.toNonIndexed() : g0, p = g.attributes.position.array;
    const b = bin(m);
    for (let i = 0; i < p.length; i++) b.p.push(p[i]);
    g0.dispose(); if (g !== g0) g.dispose();
  };
  return { bins, tri, quad, beam, box, slab };
}

// The bowl's rounded-rectangle path: concentric offsets of the field's outline. Point k at offset d is
// C[k] + (R0 + d) * U[k]; edge k (from point k to k + 1) carries a segment name.
const PATH = (() => {
  const C = [], U = [], E = [], n = 8;
  const corners = [["NE", A0 - R0, -(B0 - R0), -90], ["SE", A0 - R0, B0 - R0, 0], ["SW", -(A0 - R0), B0 - R0, 90], ["NW", -(A0 - R0), -(B0 - R0), 180]];
  const sides = ["E", "S", "W", "N"];
  corners.forEach(([name, cx, cz, a0], ci) => {
    for (let i = 0; i <= n; i++) {
      const a = (a0 + 90 * i / n) * Math.PI / 180;
      C.push([cx, cz]); U.push([Math.cos(a), Math.sin(a)]);
      E.push(i < n ? name : sides[ci]);
    }
  });
  return { C, U, E, N: C.length };
})();
const pt = (k, d, y) => { k %= PATH.N; return [PATH.C[k][0] + (R0 + d) * PATH.U[k][0], y, PATH.C[k][1] + (R0 + d) * PATH.U[k][1]]; };
const pathShape = (THREE, d, reverse = false) => {
  const pts = []; for (let k = 0; k < PATH.N; k++) { const p = pt(k, d, 0); pts.push(new THREE.Vector2(p[0], p[2])); }
  if (reverse) pts.reverse();
  return pts;
};
// Sweep a closed profile [[d, y, material], ...] (each point's material is for the segment to the next point) round
// the edges whose segment is in `segs`, capping open ends.
function sweep(acc, profile, segs, capMat) {
  const on = (k) => segs.has(PATH.E[(k + PATH.N) % PATH.N]);
  for (let k = 0; k < PATH.N; k++) {
    if (!on(k)) continue;
    for (let j = 0; j < profile.length; j++) {
      const [d1, y1, m] = profile[j], [d2, y2] = profile[(j + 1) % profile.length];
      if (!m) continue;
      acc.quad(m, pt(k, d1, y1), pt(k, d2, y2), pt(k + 1, d2, y2), pt(k + 1, d1, y1));
    }
    // caps where the run starts or stops: fan from the profile's last point (bottom-back corner)
    for (const [kk, needs] of [[k, !on(k - 1)], [k + 1, !on(k + 1)]]) {
      if (!needs) continue;
      const last = profile[profile.length - 1];
      for (let j = 0; j < profile.length - 2; j++)
        acc.tri(capMat, pt(kk, last[0], last[1]), pt(kk, profile[j][0], profile[j][1]), pt(kk, profile[j + 1][0], profile[j + 1][1]));
    }
  }
}
// Points every `step` metres along the path at offset d, on the named segments
function along(d, step, segs) {
  const out = [];
  let carry = step / 2;
  for (let k = 0; k < PATH.N; k++) {
    if (!segs.has(PATH.E[k])) { carry = step / 2; continue; }
    const a = pt(k, d, 0), b = pt(k + 1, d, 0), L = Math.hypot(b[0] - a[0], b[2] - a[2]);
    let s = carry;
    while (s < L) { const t = s / L; out.push([a[0] + (b[0] - a[0]) * t, a[2] + (b[2] - a[2]) * t]); s += step; }
    carry = s - L;
  }
  return out;
}
const ALL = new Set(["N", "NE", "E", "SE", "S", "SW", "W", "NW"]);

// ---------- textures ----------
function canvasTex(THREE, w, h, draw) {
  if (typeof document === "undefined") return null;
  const c = document.createElement("canvas"); c.width = w; c.height = h;
  draw(c.getContext("2d"), w, h);
  const t = new THREE.CanvasTexture(c);
  if ("colorSpace" in t && THREE.SRGBColorSpace) t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}
// Two facade bays, 21 m wide by 23 m (the brick parapet's height): a glazed bay and a masonry-infill bay in brick frames
function facadeTex(THREE) {
  return canvasTex(THREE, 1024, 1024, (g, W, H) => {
    const px = W / 21, py = H / 23, Y = (m) => H - m * py;
    g.fillStyle = "#a14f38"; g.fillRect(0, 0, W, H);
    g.fillStyle = "#93462f";
    for (let y = 0; y < H; y += 6) g.fillRect(0, y, W, 1);                 // brick courses
    // bay 1: glazed (curtain wall in a brick frame), storefront below
    const glaze = (x0, x1, y0, y1, cols, rows) => {
      g.fillStyle = "#4a5866"; g.fillRect(x0, Y(y1), x1 - x0, (y1 - y0) * py);
      g.fillStyle = "#7a8189";
      for (let i = 0; i <= cols; i++) g.fillRect(x0 + (x1 - x0) * i / cols - 2, Y(y1), 4, (y1 - y0) * py);
      for (let j = 0; j <= rows; j++) g.fillRect(x0, Y(y0 + (y1 - y0) * j / rows) - 2, x1 - x0, 4);
    };
    glaze(1.3 * px, 9.2 * px, 0.4, 4.6, 4, 2);
    g.fillStyle = "#8a412f"; g.fillRect(1.0 * px, Y(5.6), 8.5 * px, 0.8 * py);   // spandrel band
    glaze(1.3 * px, 9.2 * px, 6.0, 20.2, 5, 7);
    // bay 2: brick infill with a slot of windows and a dark metal spandrel
    g.fillStyle = "#a9553c"; g.fillRect(11.8 * px, Y(20.2), 7.9 * px, 19.8 * py);
    g.fillStyle = "#984a33"; for (let y = Y(20.2); y < Y(0.4); y += 6) g.fillRect(11.8 * px, y, 7.9 * px, 1);
    glaze(11.8 * px, 19.7 * px, 0.4, 4.6, 3, 1);
    glaze(13.6 * px, 17.9 * px, 12.0, 18.6, 2, 3);
    g.fillStyle = "#3b3d40"; g.fillRect(11.8 * px, Y(5.6), 7.9 * px, 0.7 * py);
    // brick piers' reveals
    g.fillStyle = "#7a3826";
    for (const x of [0.15, 10.35, 10.65, 20.85]) g.fillRect(x * px, 0, 0.15 * px, H);
    g.fillRect(0, Y(23.0), W, 0.35 * py);                                      // coping
  });
}
// The pitch: 120 x 80 m field (u along z, north to south; v along x)
function pitchTex(THREE) {
  return canvasTex(THREE, 1024, 683, (g, W, H) => {
    const s = W / 120, X = (m) => W / 2 + m * s, Y = (m) => H / 2 + m * s;
    for (let i = 0; i < 16; i++) { g.fillStyle = i % 2 ? "#4b8a3e" : "#3f7b35"; g.fillRect(i * W / 16, 0, W / 16 + 1, H); }
    g.strokeStyle = "#f2f2ee"; g.lineWidth = Math.max(2, 0.12 * s);
    g.strokeRect(X(-52.5), Y(-34), 105 * s, 68 * s);
    g.beginPath(); g.moveTo(X(0), Y(-34)); g.lineTo(X(0), Y(34)); g.stroke();
    g.beginPath(); g.arc(X(0), Y(0), 9.15 * s, 0, Math.PI * 2); g.stroke();
    for (const e of [-1, 1]) {
      g.strokeRect(e < 0 ? X(-52.5) : X(52.5 - 16.5), Y(-20.15), 16.5 * s, 40.3 * s);
      g.strokeRect(e < 0 ? X(-52.5) : X(52.5 - 5.5), Y(-9.15), 5.5 * s, 18.3 * s);
    }
  });
}

// ---------- the designed state ----------
function buildDesigned(THREE, M, S, O) {
  // --- the lower bowl: field wall, 22 rows, concourse level, back wall
  const lower = [[0, 0, M.concrete]];
  { let d = 0, y = 1.2; lower.push([0, y, M.seat]);
    for (let i = 0; i < 22; i++) { d += 0.85; lower.push([d, y, M.concrete]); y += 0.38; lower.push([d, y, i < 21 ? M.seat : M.concrete]); }
    lower[lower.length - 1][2] = M.concrete; lower.push([d, 0, null]); }
  // the last tread runs flat into the concourse deck: replace its top with the deck level
  const LOWER_BACK = 22 * 0.85;                                               // 18.7
  sweep(S, lower, ALL, M.concrete);

  // --- the main concourse deck, from the bowl's back to the outer walls
  const deckShape = new THREE.Shape([[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => new THREE.Vector2(a * (HW - 0.3), b * (HL - 0.3))));
  deckShape.holes.push(new THREE.Path(pathShape(THREE, LOWER_BACK - 0.2, true)));
  S.slab(THREE, M.concrete, deckShape, DECK, 0.5);

  // --- the upper bowl: front fascia, 16 rows, back wall, soffit
  const U0 = 21, UPPER_SOFFIT = 13;
  const upper = [[U0, UPPER_SOFFIT, M.concrete]];
  { let d = U0, y = 15.5; upper.push([d, y, M.seat]);
    for (let i = 0; i < 14; i++) { d += 0.8; upper.push([d, y, M.concrete]); y += 0.52; upper.push([d, y, M.seat]); }
    upper[upper.length - 1][2] = M.concrete; upper.push([d, UPPER_SOFFIT, M.concrete]); }
  const U1 = U0 + 14 * 0.8;                                                    // 32.2
  const UPPER_TOP = 15.5 + 14 * 0.52;                                          // 22.78
  sweep(S, upper, ALL, M.concrete);

  // --- columns under the upper bowl
  const col = (m, x, z, y0, y1, w = 0.9) => S.box(m, x, y0, z, w, y1 - y0, w);
  for (const d of [U0 + 0.6, U1 - 0.6]) for (const [x, z] of along(d, 8.5, ALL)) col(M.column, x, z, DECK, UPPER_SOFFIT, 0.8);

  // --- the field
  const field = new THREE.Shape(pathShape(THREE, 0));
  {
    S.slab(THREE, M.turf, field, 0.04);
    // the pitch's 120 x 80 m texture, u along z (north to south)
    S.quad(M.pitch, [-40, 0.07, -B0], [40, 0.07, -B0], [40, 0.07, B0], [-40, 0.07, B0], [[0.025, 1], [0.025, 0], [0.975, 0], [0.975, 1]]);
  }

  {
    // --- the upper deck behind the upper bowl, under the canopy
    const upDeck = new THREE.Shape(deckShape.getPoints());
    upDeck.holes.push(new THREE.Path(pathShape(THREE, U1 - 0.1, true)));
    S.slab(THREE, M.concrete, upDeck, UPPER_TOP, 0.4);
    // --- brick walls: textured outside (two bays per 21 m), plain inside and on top
    const walls = [[[-HW, HL], [HW, HL]], [[HW, HL], [HW, -HL]], [[HW, -HL], [-HW, -HL]], [[-HW, -HL], [-HW, HL]]];
    for (const [a, b] of walls) {
      const L = Math.hypot(b[0] - a[0], b[1] - a[1]), nx = -(b[1] - a[1]) / L, nz = (b[0] - a[0]) / L;  // outward normal
      const o = (p, t) => [p[0] + nx * t, 0, p[1] + nz * t];
      const A = o(a, 0), B = o(b, 0), Ai = o(a, -0.6), Bi = o(b, -0.6), u1 = L / 21;
      S.quad(M.facade, [A[0], 0, A[2]], [B[0], 0, B[2]], [B[0], PARAPET, B[2]], [A[0], PARAPET, A[2]], [[0, 0], [u1, 0], [u1, 1], [0, 1]]);
      S.quad(M.brick, [Ai[0], 0, Ai[2]], [Bi[0], 0, Bi[2]], [Bi[0], PARAPET, Bi[2]], [Ai[0], PARAPET, Ai[2]]);
      S.quad(M.brick, [A[0], PARAPET, A[2]], [B[0], PARAPET, B[2]], [Bi[0], PARAPET, Bi[2]], [Ai[0], PARAPET, Ai[2]]);
    }
    M.facade.map && (M.facade.map.wrapS = THREE.RepeatWrapping);
    // the north gate: a full-height glazed entry under a dark sign band (sign left blank)
    S.quad(M.glass, [-12, 0, -HL - 0.12], [12, 0, -HL - 0.12], [12, 18.5, -HL - 0.12], [-12, 18.5, -HL - 0.12]);
    S.quad(M.board, [-12, 18.5, -HL - 0.12], [12, 18.5, -HL - 0.12], [12, 22.4, -HL - 0.12], [-12, 22.4, -HL - 0.12]);
    // red display panels at the corners of the west and south faces (signs left off)
    for (const z of [-HL + 4, HL - 16]) S.quad(M.led, [-HW - 0.15, 7, z], [-HW - 0.15, 7, z + 12], [-HW - 0.15, 19, z + 12], [-HW - 0.15, 19, z]);
    for (const x of [-HW + 4, HW - 18]) S.quad(M.led, [x, 7, HL + 0.15], [x + 14, 7, HL + 0.15], [x + 14, 19, HL + 0.15], [x, 19, HL + 0.15]);
    // --- the canopy: PVC membrane on top, a steel deck underneath, a fascia round the opening
    const RX = HW + 3, RZ = HL + 3, IX = 46, IZ = 64;
    const ring = new THREE.Shape([new THREE.Vector2(-RX, -RZ), new THREE.Vector2(RX, -RZ), new THREE.Vector2(RX, RZ), new THREE.Vector2(-RX, RZ)]);
    ring.holes.push(new THREE.Path([new THREE.Vector2(-IX, -IZ), new THREE.Vector2(-IX, IZ), new THREE.Vector2(IX, IZ), new THREE.Vector2(IX, -IZ)]));
    S.slab(THREE, M.roof, ring, ROOF_TOP, 0.5);
    S.slab(THREE, M.roofUnder, ring, ROOF_UNDER);
    const rect = (hx, hz) => [[-hx, -hz], [hx, -hz], [hx, hz], [-hx, hz]];
    const ri = rect(IX, IZ);
    for (let i = 0; i < 4; i++) {
      const a = ri[i], b = ri[(i + 1) % 4];
      S.quad(M.steel, [a[0], ROOF_UNDER, a[1]], [b[0], ROOF_UNDER, b[1]], [b[0], ROOF_TOP - 0.5, b[1]], [a[0], ROOF_TOP - 0.5, a[1]]);
    }
    // the exposed perimeter truss: chords at the parapet and under the membrane, a zigzag of webs, the overhang's ribs
    const ro = rect(HW, HL);
    for (let i = 0; i < 4; i++) {
      const a = ro[i], b = ro[(i + 1) % 4], L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.round(L / 6.25);
      const P = (t, y) => [a[0] + (b[0] - a[0]) * t, y, a[1] + (b[1] - a[1]) * t];
      S.beam(M.steel, P(0, PARAPET + 0.34), P(1, PARAPET + 0.34), 0.6);
      S.beam(M.steel, P(0, ROOF_TOP - 0.8), P(1, ROOF_TOP - 0.8), 0.6);
      for (let j = 0; j < n; j++) {
        S.beam(M.steel, P(j / n, PARAPET + 0.3), P((j + 0.5) / n, ROOF_TOP - 0.8), 0.35);
        S.beam(M.steel, P((j + 0.5) / n, ROOF_TOP - 0.8), P((j + 1) / n, PARAPET + 0.3), 0.35);
      }
      // ribs out to the canopy's edge, every other panel
      const nx = (b[1] - a[1]) / L, nz = -(b[0] - a[0]) / L;
      for (let j = 0; j <= n; j += 2) { const p = P(j / n, ROOF_TOP - 0.8); S.beam(M.steel, p, [p[0] + nx * 3, p[1] + 0.2, p[2] + nz * 3], 0.4); }
    }
    // the video board under the north edge of the canopy
    S.box(M.board, 0, 19.5, -IZ + 1.2, 30, 7.5, 1.6, true);
    S.beam(M.steel, [-10, 27, -IZ + 1.2], [-10, ROOF_UNDER, -IZ + 1.2], 0.3); S.beam(M.steel, [10, 27, -IZ + 1.2], [10, ROOF_UNDER, -IZ + 1.2], 0.3);
  }

  // ---------- the site: ground inside the fence line (the stadium's footprint cut out), fence, trailers, cranes
  const c = Math.cos(ROT), s = Math.sin(ROT), turn = ([x, z]) => [SX + x * c + z * s, SZ - x * s + z * c];
  const ground = new THREE.Shape(SITE.map(([x, z]) => new THREE.Vector2(x, z)));
  ground.holes.push(new THREE.Path([[-HW, -HL], [-HW, HL], [HW, HL], [HW, -HL]].map((p) => { const [x, z] = turn(p); return new THREE.Vector2(x, z); })));
  O.slab(THREE, M.paving, ground, 0.03);
  {
    // plaza trees: the north plaza's two rows and a row along the south face
    const tree = (x, z, k) => {
      const h = 6 + (k * 37 % 5) * 0.4, r = 1.9 + (k * 53 % 3) * 0.25;
      O.box(M.trunk, x, 0, z, 0.35, h * 0.45, 0.35);
      const cy = h * 0.62, P = [[x, cy + r, z], [x + r, cy, z], [x, cy, z + r], [x - r, cy, z], [x, cy, z - r], [x, cy - r * 0.8, z]];
      for (const [i, j] of [[1, 2], [2, 3], [3, 4], [4, 1]]) { O.tri(M.crown, P[0], P[i], P[j]); O.tri(M.crown, P[5], P[j], P[i]); }
    };
    let k = 0;
    for (const z of [75, -140, -158]) for (let x = -72; x <= 78; x += 12.5) tree(x, z, k++);
  }
}

// ---------- the construction state ----------
// a small seeded random number generator: the same site every time
const seeded = (a) => () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
// soft stains: many faint ellipses of one colour
function blotches(g, rnd, W, H, n, color, r0, r1, alpha) {
  g.fillStyle = color;
  for (let i = 0; i < n; i++) {
    g.globalAlpha = alpha * (0.4 + 0.6 * rnd());
    g.beginPath(); g.ellipse(rnd() * W, rnd() * H, r0 + rnd() * (r1 - r0), (r0 + rnd() * (r1 - r0)) * 0.6, rnd() * 3.14, 0, 6.29); g.fill();
  }
  g.globalAlpha = 1;
}
// cast concrete, 4.88 m square: four 1.22 m form panels, a lift line, tie holes, grout stains (near white; the material tints it)
function castTex(THREE) {
  const t = canvasTex(THREE, 512, 512, (g, W, H) => {
    const rnd = seeded(7);
    for (let i = 0; i < 4; i++) for (let j = 0; j < 2; j++) { const v = 226 + Math.round(rnd() * 22); g.fillStyle = "rgb(" + v + "," + (v - 1) + "," + (v - 5) + ")"; g.fillRect(i * W / 4, j * H / 2, W / 4, H / 2); }
    blotches(g, rnd, W, H, 90, "#8f8a80", 8, 46, 0.10); blotches(g, rnd, W, H, 60, "#ffffff", 6, 40, 0.14);
    g.globalAlpha = 0.16; g.fillStyle = "#6d675e";
    for (let i = 0; i < 26; i++) g.fillRect(rnd() * W, rnd() * H * 0.6, 2 + rnd() * 5, 40 + rnd() * 150);
    g.globalAlpha = 0.5; for (let i = 0; i < 4; i++) g.fillRect(i * W / 4, 0, 2, H); for (let j = 0; j < 2; j++) g.fillRect(0, j * H / 2, W, 2);
    g.globalAlpha = 0.55; for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { g.beginPath(); g.arc((i + 0.5) * W / 4, (j + 0.5) * H / 4, 3, 0, 6.29); g.fill(); }
    g.globalAlpha = 1;
  });
  if (t) t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
}
// the concourse deck from above: pours of different ages, joints, stains, curing sheets on the newest
function deckTex(THREE) {
  return canvasTex(THREE, 1024, 1024, (g, W, H) => {
    const rnd = seeded(21), sx = W / (2 * HW), sz = H / (2 * HL), X = (x) => (x + HW) * sx, Z = (z) => (z + HL) * sz;
    g.fillStyle = "#c6c3bc"; g.fillRect(0, 0, W, H);
    const xs = [], zs = []; for (let x = -HW; x < HW; x += 23.4) xs.push(x); for (let z = -HL; z < HL; z += 23.4) zs.push(z);
    for (const x of xs) for (const z of zs) {
      // the west and south were poured first and have dried pale; the north and east are newer and darker
      const age = Math.max(0, (x + 20) / 110) + Math.max(0, (-z - 40) / 130), v = Math.round(204 - 12 * Math.min(1, age) - rnd() * 18);
      g.fillStyle = "rgb(" + v + "," + (v - 3) + "," + (v - 10) + ")"; g.fillRect(X(x), Z(z), 23.4 * sx + 1, 23.4 * sz + 1);
    }
    blotches(g, rnd, W, H, 260, "#5f5a52", 4, 30, 0.10); blotches(g, rnd, W, H, 200, "#d8d3c8", 3, 24, 0.13); blotches(g, rnd, W, H, 40, "#4c463e", 3, 12, 0.22);
    g.fillStyle = "#59554d"; g.globalAlpha = 0.65;
    for (const x of xs) g.fillRect(X(x), 0, 2, H); for (const z of zs) g.fillRect(0, Z(z), W, 2);
    g.globalAlpha = 0.22; for (const x of xs) g.fillRect(X(x + 11.7), 0, 1.3, H); for (const z of zs) g.fillRect(0, Z(z + 11.7), W, 1.3);
    // foot and cart paths round the ring
    g.globalAlpha = 0.16; g.strokeStyle = "#7a6a52"; g.lineWidth = 9;
    g.strokeRect(X(-72), Z(-83), 143 * sx, 166 * sz); g.lineWidth = 4; g.strokeRect(X(-68), Z(-80), 136 * sx, 159 * sz);
    g.globalAlpha = 1;
    // curing sheets, white and blue
    for (const [x, z, w, h, c] of [[62, -52, 12, 9, "#dfe3e4"], [63, -42, 10, 8, "#d3d9dc"], [62, -4, 13, 10, "#dde1e2"], [20, -89, 16, 8, "#dfe3e4"], [30, 78, 16, 9, "#e6e9ea"], [50, 70, 20, 7, "#dfe4e6"], [62, 40, 14, 12, "#e3e6e7"], [-22, -88, 11, 7, "#d8dcdd"]]) {
      g.fillStyle = c; g.fillRect(X(x), Z(z), w * sx, h * sz);
      g.fillStyle = "#8f989c"; for (let k = 1; k < 4; k++) g.fillRect(X(x + w * k / 4), Z(z), 1, h * sz);
    }
  });
}
// a pair of tyre tracks along points in canvas pixels
function ruts(g, pts, gauge, width, color, alpha) {
  g.strokeStyle = color; g.globalAlpha = alpha; g.lineWidth = width; g.lineCap = "round"; g.lineJoin = "round";
  for (const s of [-1, 1]) {
    g.beginPath();
    pts.forEach(([x, y], i) => {
      const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)], L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
      const px = x - s * gauge / 2 * (b[1] - a[1]) / L, py = y + s * gauge / 2 * (b[0] - a[0]) / L;
      if (i) g.lineTo(px, py); else g.moveTo(px, py);
    });
    g.stroke();
  }
  g.globalAlpha = 1;
}
// a route with each point nudged and the corners rounded off; a curved stretch of track; an uneven puddle in dark mud
const wander = (pts, rnd, by) => { let p = pts.map(([x, z]) => [x + (rnd() - 0.5) * by, z + (rnd() - 0.5) * by]); for (let k = 0; k < 2; k++) p = [p[0], ...p.slice(1).flatMap((b, i) => [[p[i][0] * 0.75 + b[0] * 0.25, p[i][1] * 0.75 + b[1] * 0.25], [p[i][0] * 0.25 + b[0] * 0.75, p[i][1] * 0.25 + b[1] * 0.75]]), p[p.length - 1]]; return p; };
const arc = (x, z, a, turn, L) => [...Array(9)].map((_, i) => { const p = [x, z]; x += L / 8 * Math.cos(a); z += L / 8 * Math.sin(a); a += turn / 8; return p; });
function puddle(g, rnd, x, y, r) {
  for (const [c, k, alpha] of [["#4f473d", 1.9, 0.24], ["#7f8a92", 1, 0.8]]) {
    g.fillStyle = c; g.globalAlpha = alpha;
    for (let i = 0; i < 6; i++) { g.beginPath(); g.ellipse(x + (i - 2.5) * r * 0.45, y + (rnd() - 0.5) * r * 0.9, r * k * (0.35 + rnd() * 0.5), r * k * (0.2 + rnd() * 0.25), rnd() * 3, 0, 6.29); g.fill(); }
  }
  g.globalAlpha = 1;
}
const GX0 = -93, GX1 = 125, GZ0 = -172, GZ1 = 106;      // what the ground's texture covers
function groundTex(THREE) {
  return canvasTex(THREE, 804, 1024, (g, W, H) => {
    const rnd = seeded(5), s = W / (GX1 - GX0), P = ([x, z]) => [(x - GX0) * s, (z - GZ0) * s], N = (list) => list.map(P);
    g.fillStyle = "#867d71"; g.fillRect(0, 0, W, H);
    blotches(g, rnd, W, H, 260, "#756b5e", 10, 60, 0.18); blotches(g, rnd, W, H, 240, "#aaa396", 6, 44, 0.18);
    // weeds left on the north lot and along the tracks (photos 01, 08)
    g.fillStyle = "#77794c";
    for (let i = 0; i < 200; i++) {
      const north = i % 3; const x = north ? -88 + rnd() * 180 : 106 + rnd() * 16, z = north ? -168 + rnd() * rnd() * 26 : -60 + rnd() * 90;
      const [a, b] = P([x, z]); g.globalAlpha = 0.16 + rnd() * 0.22; g.beginPath(); g.ellipse(a, b, 3 + rnd() * 9, 2 + rnd() * 6, rnd() * 3, 0, 6.29); g.fill();
    }
    g.globalAlpha = 1;
    // the haul road: crushed stone from Wells round the north, down the east side and across the south yard, muddy at the edges
    const road = [[-92, -138], [-60, -137], [0, -138], [70, -138], [90, -128], [99, -100], [104, -40], [106, 20], [104, 58], [92, 70], [60, 72], [-40, 71], [-90, 72]];
    const line = (w, c, a) => { g.strokeStyle = c; g.globalAlpha = a; g.lineWidth = w * s; g.lineJoin = g.lineCap = "round"; g.beginPath(); N(road).forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.stroke(); g.globalAlpha = 1; };
    line(15, "#6f655a", 0.28); line(12, "#675d52", 0.32); line(8.5, "#938b7f", 0.42);
    for (let k = 0; k < 20; k++) ruts(g, N(wander(road, rnd, 9)), (1.8 + rnd() * 0.5) * s, (0.3 + rnd() * 0.3) * s, k % 3 ? "#574c40" : "#aba395", 0.13 + rnd() * 0.16);
    // turning tracks at the southeast corner, where the excavators work, and into the yards
    for (let k = 0; k < 34; k++) { const x = 60 + rnd() * 48, z = 28 + rnd() * 56, a = rnd() * 6.3, t = (rnd() - 0.5) * 1.4; ruts(g, N(arc(x, z, a, t, 10 + rnd() * 16)), 2.3 * s, 0.5 * s, k % 4 ? "#574c40" : "#aba395", 0.14 + rnd() * 0.2); }
    for (let k = 0; k < 22; k++) ruts(g, N(arc(-84 + rnd() * 160, 71 + rnd() * 4, 1 + rnd() * 0.9, (rnd() - 0.5) * 1.6, 12 + rnd() * 10)), 1.9 * s, 0.4 * s, "#6a583f", 0.12 + rnd() * 0.18);
    blotches(g, rnd, W, H, 90, "#6b5940", 2, 12, 0.22); for (let i = 0; i < 9000; i++) { g.globalAlpha = 0.10 + rnd() * 0.22; g.fillStyle = i % 2 ? "#6d5d46" : "#d3c9b7"; g.fillRect(rnd() * W, rnd() * H, 1 + rnd() * 2, 1 + rnd() * 1.5); } g.globalAlpha = 1;
    blotches(g, rnd, W, H, 26, "#5d4c36", 6, 26, 0.20);
    // puddles in the ruts
    for (const p of [[100, -84], [105, -12], [96, 66], [30, 73], [-52, 70], [62, -139], [84, 44], [-30, -139], [110, 40], [-20, -146], [10, -150], [44, -147], [28, -136], [-44, -152], [-68, -142], [20, 92], [46, 88], [70, 92], [-8, 84], [88, 82], [108, -50], [102, 24]]) { const [x, y] = P(p); puddle(g, rnd, x, y, 7 + rnd() * 8); }
  });
}
// block walls: 1.6 x 0.8 m of running bond; steel decking: 2.4 m, six ribs (near white; the materials tint them)
function blockTex(THREE) {
  const t = canvasTex(THREE, 256, 128, (g, W, H) => {
    const rnd = seeded(11); g.fillStyle = "#bdbbb6"; g.fillRect(0, 0, W, H);
    for (let r = 0; r < 4; r++) for (let c = -1; c < 4; c++) { const v = 222 + Math.round(rnd() * 26); g.fillStyle = "rgb(" + v + "," + v + "," + (v - 3) + ")"; g.fillRect((c + (r % 2) / 2) * 64 + 2, r * 32 + 2, 61, 29); }
  });
  if (t) t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
}
function ribTex(THREE) {
  const t = canvasTex(THREE, 128, 32, (g, W, H) => { for (let i = 0; i < 6; i++) { g.fillStyle = "#ffffff"; g.fillRect(i * W / 6, 0, W / 6, H); g.fillStyle = "#8b949b"; g.fillRect(i * W / 6, 0, W / 13, H); } });
  if (t) t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
}
// the field: graded stone and dirt, driven over by the crawler crane and trucks (photo 06: pale, rutted, mostly empty)
function fieldTex(THREE) {
  return canvasTex(THREE, 720, 1024, (g, W, H) => {
    const rnd = seeded(33), s = W / 80, P = ([x, z]) => [(x + 40) * s, (z + 57) * s];
    g.fillStyle = "#a59b8c"; g.fillRect(0, 0, W, H);
    blotches(g, rnd, W, H, 170, "#7f7567", 14, 80, 0.17); blotches(g, rnd, W, H, 170, "#c6bba8", 10, 60, 0.20);
    const go = (pts, w, c, a) => ruts(g, pts.map(P), w * s, 0.42 * s, c, a);
    // most traffic comes in through the open southeast corner and fans out over the field
    for (let k = 0; k < 26; k++) { const to = [-34 + rnd() * 66, -50 + rnd() * 90], bend = [18 + rnd() * 16, 14 + rnd() * 26]; go(wander([[41, 58], [34 + rnd() * 4, 46], bend, [(bend[0] + to[0]) / 2 + (rnd() - 0.5) * 14, (bend[1] + to[1]) / 2 + (rnd() - 0.5) * 14], to], rnd, 3), 2.0, k % 3 ? "#75624a" : "#cdc2ae", 0.12 + rnd() * 0.16); }
    // the crawler's own wide tracks up and down the west half
    for (const x of [-25, -21, -23]) go(wander([[x, 44], [x + 1, 12], [x - 1, -38]], rnd, 3), 5.2, "#6d5a41", 0.26);
    for (let k = 0; k < 30; k++) go(arc(-34 + rnd() * 68, -50 + rnd() * 100, rnd() * 6.3, (rnd() - 0.5) * 2.4, 8 + rnd() * 18), 1.9, "#75624a", 0.12 + rnd() * 0.14);
    blotches(g, rnd, W, H, 60, "#6f5d44", 4, 26, 0.16); for (let i = 0; i < 8000; i++) { g.globalAlpha = 0.10 + rnd() * 0.22; g.fillStyle = i % 2 ? "#6d5d46" : "#d3c9b7"; g.fillRect(rnd() * W, rnd() * H, 1 + rnd() * 2, 1 + rnd() * 1.5); } g.globalAlpha = 1;
    for (const p of [[-8, -30], [26, 22], [-30, 38], [12, 44], [20, -8], [16, 4], [-28, -20], [2, 14]]) { const [x, y] = P(p); puddle(g, rnd, x, y, 11); }
  });
}

// a turned local frame on the ground at (ox, oz): f forward along (hx, hz), l to its left-hand side, y up
function rig(acc, ox, oz, ang, oy = 0) {
  const hx = Math.cos(ang), hz = Math.sin(ang), P = ([f, y, l]) => [ox + hx * f - hz * l, oy + y, oz + hz * f + hx * l];
  const quad = (m, a, b, c, d) => acc.quad(m, P(a), P(b), P(c), P(d));
  const box = (m, f, y, l, F, H, L, bottom = false) => {
    const a = f - F / 2, b = f + F / 2, c = l - L / 2, d = l + L / 2, t = y + H;
    quad(m, [a, t, c], [b, t, c], [b, t, d], [a, t, d]); if (bottom) quad(m, [a, y, c], [b, y, c], [b, y, d], [a, y, d]);
    quad(m, [a, y, c], [b, y, c], [b, t, c], [a, t, c]); quad(m, [a, y, d], [b, y, d], [b, t, d], [a, t, d]);
    quad(m, [a, y, c], [a, y, d], [a, t, d], [a, t, c]); quad(m, [b, y, c], [b, y, d], [b, t, d], [b, t, c]);
  };
  const beam = (m, a, b, w, h) => acc.beam(m, P(a), P(b), w, h);
  // a drum or wheel lying along l or along f (tilted by rise), n sides; mats cycle round it
  const drum = (mats, c, along, len, r0, r1, n = 8, rise = 0) => {
    const ring = (t, r) => [...Array(n)].map((_, i) => { const a = 2 * Math.PI * i / n, u = r * Math.cos(a), v = r * Math.sin(a); return along === "l" ? [c[0] + u, c[1] + v, c[2] + t] : [c[0] + t, c[1] + v + t * rise, c[2] + u]; });
    const A = ring(-len / 2, r0), B = ring(len / 2, r1), ca = along === "l" ? [c[0], c[1], c[2] - len / 2] : [c[0] - len / 2, c[1] - len / 2 * rise, c[2]], cb = along === "l" ? [c[0], c[1], c[2] + len / 2] : [c[0] + len / 2, c[1] + len / 2 * rise, c[2]];
    for (let i = 0; i < n; i++) { const j = (i + 1) % n; quad(mats[i % mats.length], A[i], A[j], B[j], B[i]); acc.tri(mats[0], P(ca), P(A[i]), P(A[j])); acc.tri(mats[0], P(cb), P(B[i]), P(B[j])); }
  };
  return { P, quad, box, beam, drum };
}

function buildConstruction(THREE, mat, S, O, uvOf, instanced) {
  const lit = (name, hex, map, o) => mat(name, map ? 0xffffff : hex, map ? { map, ...o } : o);
  const cast = castTex(THREE), tone = (name, hex) => mat(name, hex, cast ? { map: cast } : {});
  const M = {
    pours: [tone("fs-concrete", 0xb0aba1), tone("fs-concrete-new", 0x9f9a90), tone("fs-concrete-dry", 0xbbb5a9)],
    column: tone("fs-column", 0xa5a198),
    deck: lit("fs-deck", 0xa6a29a, deckTex(THREE)),
    ground: lit("fs-ground", 0xa2947d, groundTex(THREE)),
    field: lit("fs-field", 0xab9b82, fieldTex(THREE)),
    dirt: mat("fs-dirt", 0x776c5f), rail: mat("fs-rail", 0xe8a11c, { roughness: 0.7 }),
    crane: mat("fs-crane", 0xd9921f, { roughness: 0.7 }), craneRed: mat("fs-crane-red", 0xc42f3a, { roughness: 0.65 }), yellow: mat("fs-form-yellow", 0xe6c81f, { roughness: 0.7 }),
    steel: mat("fs-steel", 0x5f4130, { roughness: 0.85 }), steel2: mat("fs-steel-rust", 0x80502c, { roughness: 0.85 }), galv: mat("fs-galvanized", 0x9aa1a5, { roughness: 0.6 }),
    ribs: lit("fs-steel-decking", 0xa9bccb, ribTex(THREE), { color: 0xb4c6d4, roughness: 0.6 }), block: lit("fs-block", 0x97968f, blockTex(THREE), { color: 0xa3a29c }),
    dark: mat("fs-dark", 0x34363a, { roughness: 0.75 }), weight: mat("fs-counterweight", 0x8d8a84),
    blueDeck: mat("fs-decking-blue", 0x4d7fb3, { roughness: 0.6 }),
    timber: mat("fs-timber", 0xbd9f70), ply: mat("fs-plywood", 0xad8d62), rebar: mat("fs-rebar", 0x6b4632), shoring: mat("fs-shoring", 0x25272a, { roughness: 0.8 }),
    red: mat("fs-fence", 0xd23a35, { roughness: 0.8 }), navy: mat("fs-fence-navy", 0x243a63, { roughness: 0.85 }),
    white: mat("fs-white", 0xe4e3df, { roughness: 0.8 }), boom: mat("fs-boom", 0xb9bcbd, { roughness: 0.6 }), brown: mat("fs-jobbox", 0x5f3527), vest: mat("fs-vest", 0xc9ea2a),
    cone: mat("fs-cone", 0xef5a1f), green: mat("fs-compressor", 0x2f8f56), glass: mat("fs-glass", 0x4d5963, { roughness: 0.5, metalness: 0.1 }),
  };
  const tile = (x, y, z, n) => (n[1] > n[0] && n[1] > n[2] ? [x / 4.88, z / 4.88] : n[0] > n[2] ? [z / 4.88, y / 4.88] : [x / 4.88, y / 4.88]);
  if (cast) {
    for (const m of [...M.pours, M.column]) uvOf.set(m, tile);
    uvOf.set(M.deck, (x, y, z) => [(x + HW) / (2 * HW), 1 - (z + HL) / (2 * HL)]);
    uvOf.set(M.ground, (x, y, z) => [(x - GX0) / (GX1 - GX0), 1 - (z - GZ0) / (GZ1 - GZ0)]);
    uvOf.set(M.ribs, (x, y, z) => [x / 2.4, z / 2.4]); uvOf.set(M.block, (x, y, z, n) => [(n[0] > n[2] ? z : x) / 1.6, y / 0.8]);
    uvOf.set(M.field, (x, y, z) => [(x + 40) / 80, 1 - (z + 57) / 114]);
  }
  const rnd = seeded(78), EZ = -22, RZ = 34;             // on the east side the seating rows stop at z = EZ and the bare raker beams at z = RZ

  // --- the lower bowl, poured in sections about 8 m long; none on the south, bare rakers on most of the east
  const st = [], sec = [];
  for (let k = 0; k < PATH.N; k++) {
    const k1 = (k + 1) % PATH.N, straight = PATH.E[k].length === 1, a = PATH.C[k], b = PATH.C[k1], n = straight ? Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / 8) : 1;
    for (let i = 0; i < n; i++) {
      const t = i / n, c = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t], cz = c[1] + (b[1] - a[1]) / n / 2, e = PATH.E[k];
      st.push({ c, u: PATH.U[k] }); sec.push({ open: e === "SE" || e === "S" || (e === "E" && cz > EZ), none: e === "SE" || e === "S" || (e === "E" && cz > RZ), straight });
    }
  }
  const N = st.length, Q = (i, d, y) => { const { c, u } = st[(i + N) % N]; return [c[0] + (R0 + d) * u[0], y, c[1] + (R0 + d) * u[1]]; };
  const ROWS = 22, TR = 0.85, RI = 0.38, Y0 = 1.2, under = (d) => 0.45 + d * 0.452, BACK = ROWS * TR;
  let pour = 0;
  for (let i = 0; i < N; i++) {
    const j = i + 1, { open, straight } = sec[i];
    if (!open) {
      if (straight ? i % 2 === 0 : i % 4 === 0) pour = Math.floor(rnd() * 3);
      const m = M.pours[pour], strip = (d0, y0, d1, y1) => S.quad(m, Q(i, d0, y0), Q(i, d1, y1), Q(j, d1, y1), Q(j, d0, y0));
      strip(0, 0.05, 0, Y0); strip(0.4, under(0.4), BACK, under(BACK)); strip(0, 0.05, 0.4, under(0.4));
      for (let r = 0; r < ROWS; r++) { const d = r * TR, y = Y0 + r * RI; strip(d, y, d + TR, y); strip(d + TR, y, d + TR, y + RI); }
    }
    // the cut face where the pours stop
    if (open !== sec[(i + N - 1) % N].open) for (let r = 0; r < ROWS; r++) { const d = r * TR, y = Y0 + r * RI; S.quad(M.pours[1], Q(i, d, under(d)), Q(i, d, y), Q(i, d + TR, y), Q(i, d + TR, under(d + TR))); }
    // the sloping raker beam on every section line, and its post
    if (sec[i].none && sec[(i + N - 1) % N].none) continue;
    S.beam(M.column, Q(i, 0.6, under(0.6) - 0.42), Q(i, BACK - 0.4, under(BACK - 0.4) - 0.42), 0.55, 0.8);
    const p = Q(i, 10.5, 0); S.box(M.column, p[0], 0, p[2], 0.7, under(10.5) - 0.5, 0.7);
    const before = sec[(i + N - 1) % N].open;
    // an aisle of half steps between every second pair of sections
    if (!open && !before && i % 2) {
      const { u } = st[i], w = 0.65, side = (q, s) => [q[0] - u[1] * s, q[1], q[2] + u[0] * s];
      for (let r = 0; r < ROWS - 1; r++) {
        const d0 = r * TR + 0.42, d1 = (r + 1) * TR, y = Y0 + r * RI, t = y + 0.19, A = Q(i, d0, t), B = Q(i, d1, t), a = Q(i, d0, y), b = Q(i, d1, y);
        S.quad(M.pours[2], side(A, -w), side(B, -w), side(B, w), side(A, w)); S.quad(M.pours[2], side(a, -w), side(A, -w), side(A, w), side(a, w));
        for (const s of [-w, w]) S.quad(M.pours[2], side(a, s), side(A, s), side(B, s), side(b, s));
      }
    }
    // bare rakers: their stepped tops, and a stair flight on some of them
    if (open) for (let r = 0; r < ROWS; r++) { const y = Y0 + r * RI - 0.21, w = i % 4 === 2 ? 1.7 : 0.49; S.beam(i % 4 === 2 ? M.timber : M.pours[2], Q(i, r * TR, y), Q(i, (r + 1) * TR + 0.02, y), w, 0.34); }
  }

  // --- the concourse deck: the whole ring, with the notch at the southeast corner and the bay that stands out on the south
  // and the steps at the two north corners, half a bay deep on the northeast's east face and on the northwest's north face
  const X = (j) => -HW + 1.1 + j * (2 * HW - 2.2) / 14, Z = (i) => -HL + 1.1 + i * (2 * HL - 2.2) / 15, NEX = X(13.5) + 1.1, NEZ = Z(1.5) - 1.1, NWX = X(1) - 1.1, NWS = Z(0.5) - 1.1, NWZ = Z(2.5) - 1.1;
  const rim = [[HW, 79.2], [HW, NEZ], [NEX, NEZ], [NEX, -HL], [X(2) - 1.1, -HL], [X(2) - 1.1, NWS], [NWX, NWS], [NWX, NWZ], [-HW, NWZ], [-HW, HL], [0, HL], [34.9, HL], [34.9, HL + 4.5], [48.9, HL + 4.5], [48.9, HL], [72.6, HL], [72.6, 79.2]];
  const deck = new THREE.Shape(rim.map(([x, z]) => new THREE.Vector2(x, z)));
  deck.holes.push(new THREE.Path(pathShape(THREE, BACK - 0.2)));
  S.slab(THREE, M.deck, deck, DECK); S.slab(THREE, M.pours[1], deck, DECK - 0.5);
  const bays = (a, b, step) => { const L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.round(L / step)); return [...Array(n)].map((_, i) => [0, 1].map((e) => [a[0] + (b[0] - a[0]) * (i + e) / n, a[1] + (b[1] - a[1]) * (i + e) / n])); };
  const drop = 1.3;                                      // the edge beam's depth
  const hoops = (list, o) => { for (const [p, q] of list) {
    const P = o(p, -0.35, DECK), R = o(q, -0.35, DECK), k = 0.04, u = [P[0] + (R[0] - P[0]) * k, 0, P[2] + (R[2] - P[2]) * k], v = [R[0] - (R[0] - P[0]) * k, 0, R[2] - (R[2] - P[2]) * k];
    for (const y of [0.55, 1.1]) S.beam(M.rail, [u[0], DECK + y, u[2]], [v[0], DECK + y, v[2]], 0.09);
    for (const w of [u, v]) S.beam(M.rail, [w[0], DECK, w[2]], [w[0], DECK + 1.1, w[2]], 0.09);
  } };
  for (let e = 0; e < rim.length; e++) {
    const a = rim[e], b = rim[(e + 1) % rim.length], L = Math.hypot(b[0] - a[0], b[1] - a[1]), ix = -(b[1] - a[1]) / L * -1, iz = (b[0] - a[0]) / L * -1;   // inward
    bays(a, b, 23.4).forEach(([p, q], i) => {
      const m = M.pours[(i * 2 + e) % 3], I = (v, d) => [v[0] + ix * d, v[1] + iz * d], pi = I(p, 0.6), qi = I(q, 0.6), y0 = DECK - drop - (e % 2) * 0.03 - (i % 2) * 0.02;
      S.quad(m, [p[0], y0, p[1]], [q[0], y0, q[1]], [q[0], DECK, q[1]], [p[0], DECK, p[1]]);
      S.quad(m, [p[0], y0, p[1]], [q[0], y0, q[1]], [qi[0], y0, qi[1]], [pi[0], y0, pi[1]]);
      S.quad(m, [pi[0], y0, pi[1]], [qi[0], y0, qi[1]], [qi[0], DECK - 0.5, qi[1]], [pi[0], DECK - 0.5, pi[1]]);
    });
    // the edge's yellow hoop rails; under the new southeast edges the forms still stand out: plywood on yellow joists and ledgers
    const o = (p, d, y) => [p[0] - ix * d, y, p[1] - iz * d];
    hoops(bays(a, b, 2.4), o);
    if (e >= 10 || e === 0) for (const [p, q] of bays(a, b, 0.8)) {
      if (e === 0 && p[1] < 54) break;
      S.quad(M.ply, o(p, 0.05, DECK - 1.44), o(q, 0.05, DECK - 1.44), o(q, 1.1, DECK - 1.44), o(p, 1.1, DECK - 1.44));
      S.beam(M.yellow, o(p, -1.6, DECK - 1.6), o(p, 1.5, DECK - 1.6), 0.16, 0.26);
      for (const d of [-0.9, 0.9]) S.beam(M.yellow, o(p, d, DECK - 1.86), o(q, d, DECK - 1.86), 0.2, 0.22);
    }
  }
  // the inner edge's rails where there are no seats
  for (let k = 5; k < 18; k++) { const a = pt(k, BACK + 0.4, 0), b = pt(k + 1, BACK + 0.4, 0), p = [a[0], a[2]], q = [b[0], b[2]]; if (k < 8) continue; if (k === 8) p[1] = EZ + 2; hoops(bays(p, q, 2.6), (v, d, y) => [v[0], y, v[1]]); }
  // two stair openings in the northeast deck, railed off
  for (const [x, z, w, d] of [[68, -76, 9, 6], [77, -62, 7, 4]]) { S.quad(M.dark, [x - w / 2, DECK + 0.03, z - d / 2], [x + w / 2, DECK + 0.03, z - d / 2], [x + w / 2, DECK + 0.03, z + d / 2], [x - w / 2, DECK + 0.03, z + d / 2]); const c = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([s, u]) => [x + s * (w / 2 + 0.4), z + u * (d / 2 + 0.4)]); c.forEach((p, i) => hoops(bays(p, c[(i + 1) % 4], 2.6), (v, dd, y) => [v[0], y, v[1]])); }

  // --- columns: every 11.7 m round the edge, a second line inside; two under the bay that stands out on the south
  const post = (x, z) => S.box(M.column, x, 0, z, 1.15, DECK - 0.4, 1.15);
  const WEST = [0.5, 1.5, 2.5, 3.75, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15];      // the west rows: they start at the northwest step
  for (const i of WEST) { if (i > 2) post(X(0), Z(i)); if (i < 15) post(X(1), Z(i)); }
  for (const i of [1.5, 2.5, 3.5, 4.5, 5.5, 6.75, 8, 9, 10, 11, 12, 13, 14]) post(X(14), Z(i));
  for (let i = 1; i < 15; i++) post(X(13), Z(i));
  for (let j = 1; j < 14; j++) post(X(j), Z(15));
  for (const j of [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12.25, 13.5]) post(X(j), Z(0));
  post(X(2), Z(0.5)); post(X(13.5), Z(1.5));
  post(X(10), HL + 3.5); post(X(11), HL + 3.5);

  // --- shoring towers: one 1.5 m square steel tower, repeated under the southeast deck
  { const T = makeAcc(), H = 7.7, c = [[-0.75, -0.75], [0.75, -0.75], [0.75, 0.75], [-0.75, 0.75]];
    for (let i = 0; i < 4; i++) {
      const a = c[i], b = c[(i + 1) % 4];
      T.beam(0, [a[0], 0, a[1]], [a[0], H, a[1]], 0.1);
      for (const y of [1.0, 2.8, 4.6, 6.4]) T.beam(0, [a[0], y, a[1]], [b[0], y, b[1]], 0.07);
      if (i % 2) for (const y of [1.0, 2.8, 4.6]) T.beam(0, [a[0], y, a[1]], [b[0], y + 1.8, b[1]], 0.05);
    }
    const at = [], clear = (x, z) => ![...Array(15)].some((_, j) => Math.abs(x - X(j)) < 1.4 && [HL - 1.1, HL + 3.5, Z(14)].some((q) => Math.abs(z - q) < 1.4)) && ![12, 13, 14].some((i) => Math.abs(z - Z(i)) < 1.4 && (Math.abs(x - X(13)) < 1.4 || Math.abs(x - X(14)) < 1.4));
    const put = (x, z) => { if (clear(x, z)) at.push([x, z]); };
    for (let x = 1.6; x < 71.5; x += 2.75) for (const z of [HL - 1.4, HL - 5.2, HL - 9.4, HL - 13]) put(x, z);
    for (let z = 55; z < 76; z += 2.75) for (const x of [HW - 1.4, HW - 5.2, HW - 9.4, HW - 15, HW - 19]) put(x, z);
    for (const x of [38.4, 41.1, 45.4]) put(x, HL + 2.6);
    instanced.push({ m: M.shoring, name: "fs-shoring-towers", p: T.bins.get(0).p, at }); }

  // --- structural steel on the deck: two rows of columns down the west side, wrapped round both corners, one level of beams
  { const L = 6, TALL = 14.5, y1 = DECK + L, top = DECK + TALL;
    const col = (x, z, h, m = M.steel) => { for (const s of [-1, 1]) S.box(m, x, DECK, z + s * 0.2, 0.44, h, 0.08); S.box(m, x, DECK, z, 0.1, h, 0.32); S.box(M.dark, x, DECK + 0.01, z, 0.8, 0.06, 0.8); };
    const girder = (a, b, dy = 0, m = M.steel) => { const f = (p, y) => [p[0], y1 + y + dy, p[1]]; S.beam(m, f(a, 0), f(b, 0), 0.12, 0.62); for (const y of [-0.31, 0.31]) S.beam(m, f(a, y), f(b, y), 0.36, 0.07); };
    const brace = (x, z, dx, dz) => S.beam(M.steel2, [x + dx * 2.6, y1 - 0.35, z + dz * 2.6], [x, DECK + 2.6, z], 0.24, 0.24);
    const node = (j, i, h = TALL) => col(X(j), Z(i), h, (i * 3 + j) % 4 ? M.steel : M.steel2);
    WEST.forEach((i, k) => { for (const j of [1, 2]) { node(j, i); S.beam(M.steel2, [X(j), top - 2.4, Z(i) - 0.2], [X(j) + (k % 3 ? 1.9 : -1.9), top - 2.4, Z(i) - 0.2], 0.28, 0.5); if ((k + j) % 3 === 0) S.beam(M.steel, [X(j), top - 5.2, Z(i)], [X(j), top - 5.2, Z(i) + 1.6], 0.28, 0.45); } });
    for (const i of [0, 0.5]) node(3, i); node(2, 0, L); for (const i of [14, 15]) for (const j of [3, 4]) node(j, i);
    for (const i of [6, 9, 15]) node(0, i); for (const i of [7, 8, 13, 14]) node(0, i, L);
    // beams along the rows, then across them, with fillers in the bays that have no decking
    for (let k = 0; k < WEST.length - 1; k++) for (const j of [1, 2]) girder([X(j), Z(WEST[k])], [X(j), Z(WEST[k + 1])], 0, (k + j) % 3 ? M.steel : M.steel2);
    WEST.forEach((i, k) => girder([X(1), Z(i)], [X(2), Z(i)], -0.05, k % 2 ? M.steel : M.steel2));
    for (const i of [6, 7, 8, 9, 13, 14, 15]) girder([X(0), Z(i)], [X(1), Z(i)], -0.05, M.steel2);
    for (const [a, b] of [[6, 7], [7, 8], [13, 14], [14, 15]]) girder([X(0), Z(a)], [X(0), Z(b)]);
    for (const i of [0, 0.5]) girder([X(2), Z(i)], [X(3), Z(i)], -0.05, M.steel2); for (const j of [2, 3]) girder([X(j), Z(0)], [X(j), Z(0.5)]);
    for (const i of [14, 15]) for (const j of [2, 3]) girder([X(j), Z(i)], [X(j + 1), Z(i)], -0.05); for (const j of [3, 4]) girder([X(j), Z(14)], [X(j), Z(15)]);
    const decked = (i) => i === 6 || i === 7 || i >= 9;
    for (let k = 0; k < WEST.length - 1; k++) if (!decked(WEST[k])) for (const f of [0.33, 0.67]) { const a = Z(WEST[k]), z = a + (Z(WEST[k + 1]) - a) * f; S.beam(M.steel, [X(1), y1 - 0.06, z], [X(2), y1 - 0.06, z], 0.2, 0.42); }
    for (const [j, i] of [[1, 0.5], [2, 0.5], [1, 2.5], [2, 5], [1, 7], [2, 8], [1, 10], [2, 11], [1, 13], [1, 15], [2, 15], [3, 15]]) { if (i > 1) brace(X(j), Z(i), 0, -1); if (i < 15) brace(X(j), Z(i), 0, 1); if (i < 1 || i === 15) { brace(X(j), Z(i), 1, 0); if (j > 1) brace(X(j), Z(i), -1, 0); } }
    // corrugated decking, one sheet a bay, two bays with openings; the blue part on the south wrap
    const sheet = (m, xa, xb, za, zb) => { const y = y1 + 0.4; S.box(m, (xa + xb) / 2, y, (za + zb) / 2, xb - xa, 0.09, zb - za, true); };
    const xa = X(1) - 0.5, xb = X(2) + 0.9;
    for (let i = 0; i < 15; i++) if (decked(i)) { const a = Z(i) + 0.05, b = Z(i + 1) - 0.05; if (i === 9 || i === 12) { sheet(M.ribs, xa, xa + 4.2, a, b); sheet(M.ribs, xa + 8, xb, a, b); sheet(M.ribs, xa + 4.2, xa + 8, a, a + 6.5); S.beam(M.steel, [xa + 4.2, y1 - 0.06, a], [xa + 4.2, y1 - 0.06, b], 0.2, 0.42); S.beam(M.steel, [xa + 8, y1 - 0.06, a], [xa + 8, y1 - 0.06, b], 0.2, 0.42); } else sheet(M.ribs, xa, xb, a, b); }
    sheet(M.ribs, xb + 0.05, X(3), Z(14) - 0.4, Z(15) - 5); sheet(M.blueDeck, xb + 0.05, X(3), Z(15) - 4.95, Z(15) + 0.5); sheet(M.blueDeck, X(3) + 0.05, X(4) + 0.4, Z(14) - 0.4, Z(15) + 0.5);
    // cable posts along the decking's open sides
    for (let z = Z(9); z < Z(14); z += 3.01) for (const x of [xa + 0.1, xb - 0.1]) S.beam(M.rail, [x, y1 + 0.52, z], [x, y1 + 1.6, z], 0.08);
    for (const x of [xa + 0.1, xb - 0.1]) for (const y of [1.0, 1.55]) S.beam(M.rail, [x, y1 + y, Z(9)], [x, y1 + y, Z(14)], 0.05);
    // the raker beams of the northwest corner, from the frame down toward the field, on their own line of posts
    for (let k = 27; k <= 33; k++) {
      const hi = pt(k, BACK + 10.5, y1 - 0.1), lo = pt(k, BACK - 0.6, y1 - 2.4), m = k % 2 ? M.steel2 : M.steel; S.beam(m, hi, lo, 0.34, 0.75);
      const p = pt(k, BACK + 1.2, 0); if (k % 2) S.beam(M.steel, [p[0], DECK, p[2]], [p[0], y1 - 2.2, p[2]], 0.34);
      if (k < 33) { S.beam(M.steel, hi, pt(k + 1, BACK + 10.5, y1 - 0.1), 0.3, 0.6); S.beam(M.steel, pt(k, BACK + 1.2, y1 - 2.15), pt(k + 1, BACK + 1.2, y1 - 2.15), 0.26, 0.5); }
    }
  }

  // --- gray block between the columns at the northeast corner, and mast climbers along the north and east faces
  { const wallN = (a, b, h) => S.box(M.block, (X(a) + X(b)) / 2, 0.05, -HL + 1.0, X(b) - X(a) - 1.2, h, 0.4), wallE = (j, a, b, h) => S.box(M.block, X(j) + 0.1, 0.05, (Z(a) + Z(b)) / 2, 0.4, h, Z(b) - Z(a) - 1.2);
    wallN(11, 12.25, 4.0); wallN(12.25, 13.5, 4.0); for (const j of [7, 8, 9, 10]) wallN(j, j + 1, 2.9); for (const j of [3, 4]) wallN(j, j + 1, 1.2);
    wallE(13.5, 0, 1.5, 8.2); for (const i of [2.5, 3.5, 4.5]) wallE(14, i, i + 1, 8.2);
    // a platform: f along the wall, l away from it; masts tied to the deck's edge
    const climber = (x, z, ang, len, y, masts, loaded) => {
      const r = rig(S, x, z, ang), g = M.galv, n = Math.round(len / 1.8);
      r.box(g, 0, y, 0, len, 0.12, 1.5, true);
      for (const l of [-0.6, 0.6]) { r.beam(M.green, [-len / 2, y - 0.75, l], [len / 2, y - 0.75, l], 0.1); for (let i = 0; i < n; i++) { const a = -len / 2 + len * i / n, b = a + len / n; r.beam(M.green, i % 2 ? [a, y, l] : [a, y - 0.75, l], i % 2 ? [b, y - 0.75, l] : [b, y, l], 0.07); } }
      for (const h of [0.55, 1.1]) r.beam(g, [-len / 2, y + h, 0.72], [len / 2, y + h, 0.72], 0.06);
      for (let i = 0; i <= n; i++) r.beam(g, [-len / 2 + len * i / n, y + 0.1, 0.72], [-len / 2 + len * i / n, y + 1.1, 0.72], 0.06);
      for (const f of masts) { const H = 11.3, w = 0.35, c = [[-w, -w], [w, -w], [w, w], [-w, w]].map(([a, b]) => [f + a, b + 1.2]);
        r.box(M.dark, f, 0.05, 1.2, 1.4, 0.35, 1.4); r.beam(g, [f - 1.9, 0.2, 1.2], [f + 1.9, 0.2, 1.2], 0.2);
        for (const [a, b] of c) r.beam(g, [a, 0.4, b], [a, H, b], 0.1);
        for (let h = 0.9, k = 0; h < H; h += 1.05, k++) for (let i = 0; i < 4; i++) { const p = c[i], q = c[(i + 1) % 4]; r.beam(g, [p[0], h, p[1]], [q[0], h, q[1]], 0.07); }
        r.beam(g, [f, DECK - 0.7, 1.0], [f, DECK - 0.7, -1.4], 0.1); }
      if (loaded) for (let f = -len / 2 + 1.6, k = 0; f < len / 2 - 1; f += 2.3, k++) if (k % 4 !== 3) r.box(k % 5 === 2 ? M.white : M.weight, f, y + 0.13, -0.1, 1.15, k % 3 ? 0.95 : 0.6, 0.95);
    };
    const north = (ja, jb, y, m) => climber((X(ja) + X(jb)) / 2, -HL - 1.35, Math.PI, X(jb) - X(ja), y, m, true);      // l points north
    north(11.15, 13.5, 4.2, [-12.5, -7.5, 4, 9.5]); north(7.15, 11.05, 3.1, [-19, -13.5, 5, 13, 18.5]); north(3.1, 5.6, 2.7, [-12, -6, 6.5, 12]);
    const east = (x, ia, ib, y, m, ld) => climber(x + 1.35, (Z(ia) + Z(ib)) / 2, -Math.PI / 2, Z(ib) - Z(ia), y, m, ld);      // l points east
    east(HW, 2.5, 5.6, 2.3, [-15, -9, 4, 10, 16], false); east(NEX, -0.05, 1.25, 3.3, [-4, 3.6], true);
  }

  // --- the scaffold stair on the west face, between two columns just north of the decking's south half
  { const r = rig(S, -HW - 1.15, (Z(8) + Z(9)) / 2 + 0.8, Math.PI / 2), H = DECK + 3.2, g = M.galv;      // f south, l west... within the 2 m strip inside the fence
    for (const f of [-3.2, -1.1, 1.1, 3.2]) for (const l of [-0.8, 0.8]) r.beam(g, [f, 0.05, l], [f, H, l], 0.09);
    for (let k = 0; k <= 4; k++) { const y = 2.4 * k + 0.1; for (const l of [-0.8, 0.8]) { r.beam(g, [-3.2, y, l], [3.2, y, l], 0.07); r.beam(g, [-3.2, y + 1.05, l], [3.2, y + 1.05, l], 0.06); } for (const f of [-2.2, 2.2]) r.box(M.timber, f, y + 0.05, 0, 1.96, 0.07, 1.46, true); if (k < 4) { const s = k % 2 ? -1 : 1; for (const l of [-0.45, 0.45]) r.beam(g, [-1.6 * s, y + 0.05, l], [1.6 * s, y + 2.4, l], 0.08, 0.26); for (let q = 1; q < 9; q++) r.box(M.weight, (-1.6 + 3.2 * q / 9) * s, y + 2.4 * q / 9, 0, 0.3, 0.05, 0.85); } }
    r.box(M.ply, -4.3, 0.05, 0, 1.6, H - 1.2, 1.5); r.box(M.dark, 5.2, 0.05, 0, 2.6, 1.6, 1.7);
  }

  // --- people and stock
  const person = (acc, x, z, y, a = 0, v = M.vest) => { const r = rig(acc, x, z, a, y); r.box(M.dark, 0, 0, 0, 0.26, 0.85, 0.4); r.box(v, 0, 0.85, 0, 0.32, 0.65, 0.55); r.box(M.white, 0, 1.52, 0, 0.27, 0.27, 0.25); };
  const cone = (acc, x, z, y) => { const t = [x, y + 0.75, z], c = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => [x + a * 0.2, y, z + b * 0.2]); for (let i = 0; i < 4; i++) acc.tri(M.cone, c[i], c[(i + 1) % 4], t); };
  const stock = {
    bale: (r) => { for (const l of [-0.85, 0.85]) { r.box(M.white, 0, 0.02, l, 2.3, 1.15, 1.4); for (const f of [-0.6, 0.6]) r.box(M.dark, f, 0.02, l, 0.12, 1.18, 1.44); } },
    lumber: (r) => { for (const f of [-1.4, 1.4]) r.box(M.dark, f, 0, 0, 0.12, 0.12, 1.5); r.box(M.timber, 0, 0.12, 0, 4.6, 0.62, 1.2); r.box(M.ply, 0.3, 0.76, 0.05, 3.7, 0.3, 1.15); },
    boxes: (r) => { r.box(M.brown, 0, 0, 0, 1.8, 1.15, 0.9); r.box(M.brown, 2.3, 0, 0.1, 1.5, 0.95, 0.8); r.box(M.dark, 0, 1.17, 0, 1.7, 0.05, 0.8); },
    rebar: (r) => { for (const f of [-3, 0, 3]) r.box(M.timber, f, 0, 0, 0.15, 0.12, 2.2); for (const l of [-0.7, 0, 0.7]) r.box(M.rebar, l * 0.6, 0.13, l, 9, 0.28, 0.45); },
    frames: (r) => { for (const y of [0.1, 0.38, 0.66]) { for (const l of [-0.72, 0, 0.72]) r.beam(M.shoring, [-1.1, y, l], [1.1, y, l], 0.1); for (const f of [-1, -0.33, 0.33, 1]) r.beam(M.shoring, [f, y + 0.12, -0.8], [f, y + 0.12, 0.8], 0.1); } for (const l of [-0.45, -0.15, 0.15, 0.45]) r.beam(M.rail, [1.5, 0.16, l], [4.6, 0.16, l], 0.16, 0.24); },
    ply: (r) => { r.box(M.ply, 0, 0, 0, 2.44, 0.85, 1.22); r.box(M.ply, 0, 0, 1.6, 2.44, 0.5, 1.22); },
  }, kinds = ["bale", "lumber", "boxes", "rebar", "frames", "ply", "bale", "lumber"];
  const strew = (x0, x1, z0, z1, step, chance, alongX, k0) => {
    let k = k0; for (let x = x0; x <= x1; x += step) for (let z = z0; z <= z1; z += step) {
      const go = rnd() < chance, a = (alongX ? 0 : Math.PI / 2) + (rnd() - 0.5) * 0.25, jx = (rnd() - 0.5) * 2, jz = (rnd() - 0.5) * 2; if (!go) continue;
      stock[kinds[k++ % kinds.length]](rig(S, x + jx, z + jz, a, DECK + 0.02));
      if (k % 2) cone(S, x + jx + 3.2, z + jz + 2.6, DECK);
    }
  };
  strew(-78, -78, -52.5, 74, 7.5, 0.5, false, 0); strew(-65.6, -65.6, -44, 74, 7.5, 0.5, false, 2); strew(-70, 14, 81, 87, 7, 0.42, true, 3); strew(64, 79, -48, 66, 7.5, 0.3, false, 1); strew(20, 62, 79, 87, 7, 0.45, true, 6); strew(-40, 60, -87, -81, 7.5, 0.24, true, 5);
  for (const [x, z, a] of [[26, -85, 0], [27.5, -86, 1], [29, -84.6, 2], [24.8, -83.4, 3], [30.6, -85.8, 1], [31.4, -83.6, 4], [33, -85, 2], [22, -86, 0], [-20, -84, 1], [-70, -40, 1], [-71, -38.6, 2], [-68, 20, 0], [-30, 84, 2], [-28, 84.6, 3], [70, -30, 1], [68, -10, 2], [66, 30, 0], [72, 31, 2], [20, 84, 1], [21, 86, 2]]) person(S, x, z, DECK, a);
  for (const [x, z] of [[-68, 30.8], [-66.5, 33], [-63, 52], [-69, 66], [-52, 84], [-63, -12]]) person(S, x, z, DECK + 6.5, x, x % 2 ? M.vest : M.cone);      // on the steel decking
  for (const j of [11.5, 12.0, 12.7, 13.2]) person(S, X(j), -HL - 1.5, 4.33, j);

  // --- the ground, the field and the open corner's earthworks
  O.slab(THREE, M.ground, new THREE.Shape(SITE.map(([x, z]) => new THREE.Vector2(x, z))), 0.03);
  S.slab(THREE, M.field, new THREE.Shape(pathShape(THREE, 0)), 0.1);
  const mound = (acc, m, x, z, r, h) => {
    const n = 18, ring = (k, t) => [...Array(n)].map((_, i) => { const a = 2 * Math.PI * i / n, q = r * t * (0.88 + 0.2 * rnd()); return [x + q * Math.cos(a) * 1.25, k, z + q * Math.sin(a)]; });
    const R = [ring(0, 1.05), ring(h * 0.22, 0.86), ring(h * 0.5, 0.64), ring(h * 0.78, 0.4), ring(h * 0.95, 0.18)], t = [x, h, z];
    for (let i = 0; i < n; i++) { const j = (i + 1) % n; for (let k = 0; k < 4; k++) acc.quad(m, R[k][i], R[k][j], R[k + 1][j], R[k + 1][i]); acc.tri(m, R[4][i], R[4][j], t); }
  };
  mound(O, M.dirt, 109, 60, 7, 3.4); mound(O, M.dirt, 96, 88, 6, 2.8); mound(O, M.weight, 112, 82, 5, 2.4); mound(O, M.dirt, 113, 28, 4.5, 2.2); mound(O, M.weight, 90, -92, 4.5, 2.2); mound(O, M.weight, -40, -160, 6, 2.6);

  // --- vehicles
  const wheels = (r, fs, half, rad = 0.52) => { for (const f of fs) for (const l of [-half, half]) r.drum([M.dark], [f, rad, l], "l", 0.45, rad, rad, 8); };
  const cab = (r, f, m) => { r.box(m, f, 0.7, 0, 2.1, 2.2, 2.4); r.box(M.glass, f + 0.12, 1.75, 0, 2.0, 0.75, 2.46); };
  const mixer = (acc, x, z, a) => { const r = rig(acc, x, z, a); r.box(M.dark, 0, 0.75, 0, 8.6, 0.4, 2.2); cab(r, 3.6, M.red); wheels(r, [3.4, -1.6, -2.9], 1.05); r.drum([M.red, M.white], [-0.6, 2.55, 0], "f", 2.6, 0.95, 1.25, 12, 0.12); r.drum([M.white, M.red], [-2.74, 2.36, 0], "f", 1.6, 0.6, 0.93, 12, 0.12); r.drum([M.red, M.white], [1.39, 2.75, 0], "f", 1.3, 1.23, 0.9, 12, 0.12); r.box(M.dark, -3.6, 1.2, 0, 0.7, 1.5, 0.9); };
  const dump = (acc, x, z, a, load) => { const r = rig(acc, x, z, a); r.box(M.dark, 0, 0.75, 0, 8, 0.35, 2.2); cab(r, 3.2, M.white); wheels(r, [3.0, -1.5, -2.8], 1.05); r.box(M.cone, -1.3, 1.12, 0, 5.4, 1.5, 2.45); r.box(load, -1.3, 2.64, 0, 4.9, 0.12, 2.0); };
  const flatbed = (acc, x, z, a) => { const r = rig(acc, x, z, a); cab(r, 7.2, M.white); r.box(M.dark, 0, 0.95, 0, 12.6, 0.3, 2.5); wheels(r, [7, -3.8, -5.1, 3.6], 1.05); for (const l of [-0.7, 0, 0.7]) r.box(M.rebar, -0.4, 1.27, l, 11, 0.35, 0.5); };
  const pickup = (acc, x, z, a, m) => { const r = rig(acc, x, z, a); r.box(m, 0, 0.45, 0, 5.6, 0.65, 1.95); r.box(m, 0.35, 1.12, 0, 2.2, 0.72, 1.8); r.box(M.glass, 0.35, 1.2, 0, 2.28, 0.42, 1.84); r.box(M.dark, -1.75, 1.12, 0, 1.7, 0.03, 1.6); wheels(r, [1.8, -1.7], 0.85, 0.4); };
  const digger = (acc, x, z, a, m, reach = 1) => { const r = rig(acc, x, z, a); for (const l of [-1.25, 1.25]) r.box(M.dark, 0, 0, l, 4.4, 0.95, 0.7); r.box(m, -0.4, 1.05, 0, 3.6, 1.5, 2.7); r.box(M.glass, 0.95, 1.3, -0.75, 1.5, 1.75, 1.05); r.box(M.dark, -1.9, 1.2, 0, 1.0, 1.55, 2.6); r.beam(m, [1.3, 1.8, 0.35], [4.2 * reach, 5.4, 0.35], 0.45, 0.7); r.beam(m, [4.1 * reach, 5.5, 0.35], [6.6 * reach, 1.9, 0.35], 0.35, 0.5); r.box(M.dark, 6.4 * reach, 0.8, 0.35, 1.1, 1.1, 1.3, true); r.beam(M.dark, [2.2, 2.0, 0.35], [3.3 * reach, 4.0, 0.35], 0.16); };
  const lift = (acc, x, z, a) => { const r = rig(acc, x, z, a); r.box(M.rail, 0, 0.7, 0, 4.6, 0.9, 1.9); r.box(M.glass, -0.3, 1.6, -0.5, 1.4, 1.0, 0.9); wheels(r, [1.6, -1.6], 1.0, 0.65); r.beam(M.rail, [-2, 1.7, 0.55], [5.35, 3.5, 0.55], 0.4, 0.45); r.box(M.dark, 5.3, 2.5, 0.55, 0.2, 1.2, 1.3, true); r.box(M.timber, 6.0, 2.6, 0.55, 1.3, 0.6, 2.6, true); };
  digger(O, 100, 56, 0.3, M.crane); digger(O, 96, 79, 1.2, M.crane, 1.1); digger(O, -6, 74, 0.4, M.crane, 0.9);
  { const r = rig(O, 88, 66, 2.6); for (const l of [-1, 1]) r.box(M.dark, 0, 0, l, 3.4, 1.0, 0.55); r.box(M.crane, -0.1, 1.02, 0, 2.6, 1.0, 1.4); r.box(M.glass, -0.5, 2.04, 0, 1.2, 0.9, 1.3); r.box(M.crane, 2.3, 0.1, 0, 0.25, 1.2, 3.2); }   // a dozer
  dump(O, 106, 4, -1.6, M.dirt); dump(O, 105, 70, 0.6, M.dirt); flatbed(O, 60, -139, 0.02); flatbed(O, 104, -62, 1.45);
  lift(S, 30, -4, 1.9); lift(O, 74, -146, 0.4); lift(S, -30, -20, 0.1);
  // orange boom lifts: turntable, telescopic arm, basket
  const boomLift = (x, z, a, el, len) => { const r = rig(S, x, z, a), c = Math.cos(el), s = Math.sin(el), at = (q) => [-1.2 + c * q, 2.1 + s * q, 0]; r.box(M.dark, 0, 0.55, 0, 3.4, 0.4, 1.7); wheels(r, [1.25, -1.25], 0.95, 0.5); r.box(M.cone, -0.4, 0.97, 0, 3.2, 1.1, 1.8); r.beam(M.boom, at(0), at(len * 0.6), 0.5, 0.55); r.beam(M.cone, at(len * 0.58), at(len), 0.32, 0.36); const e = at(len); r.box(M.dark, e[0] + 0.9, e[1] - 0.3, 0, 1.3, 0.1, 1.9, true); for (const y of [0.35, 0.85]) for (const l of [-0.95, 0.95]) r.beam(M.cone, [e[0] + 0.25, e[1] + y, l], [e[0] + 1.55, e[1] + y, l], 0.07); for (const f of [0.25, 1.55]) for (const l of [-0.95, 0.95]) r.beam(M.cone, [e[0] + f, e[1] - 0.3, l], [e[0] + f, e[1] + 0.85, l], 0.07); r.box(M.vest, e[0] + 0.9, e[1] - 0.18, 0, 0.35, 1.5, 0.5); };
  boomLift(-HW - 0.7, Z(7) + 5, Math.PI / 2, 0.95, 13); boomLift(-HW - 0.7, Z(12) + 5, -Math.PI / 2, 0.95, 13.5); boomLift(-80.5, -72, -0.9, 0.9, 13); boomLift(-24, 36, 2.6, 0.12, 7);
  { const r = rig(O, 88, 40, 1.4); r.box(M.green, 0, 0.5, 0, 3.8, 1.5, 1.7); r.box(M.dark, 0, 0.2, 0, 3.0, 0.3, 1.2); r.box(M.green, 5, 0.4, 0.3, 2.6, 1.3, 1.5); r.box(M.dark, 5, 0.1, 0.3, 2, 0.3, 1.1); }
  for (let i = 0; i < 9; i++) O.box(M.white, 86 + (i % 3) * 1.6, 0, 50 + Math.floor(i / 3) * 1.6, 1.15, 1.1, 1.15);                          // bulk bags
  // stock on the field and among the bare columns
  for (const [k, x, z, a] of [["rebar", 14, -46, 0], ["rebar", 14, -49, 0], ["lumber", 2, -48, 0.2], ["frames", -8, -50, 0], ["lumber", 34, -14, 1.6], ["bale", 32, 0, 1.6], ["ply", 31, 8, 1.6], ["rebar", 34, 30, 1.55], ["boxes", -34, -34, 1.6], ["frames", 0, 51, 0], ["lumber", 12, 50, 0], ["frames", -30, 4, 1.5], ["lumber", 6, 52, 0.1]]) stock[k](rig(S, x, z, a, 0.1));
  for (const [x, z] of [[15, -44], [3, -45], [24, 23], [-14, 14], [36, 52]]) person(S, x, z, 0.1, x);

  // --- yellow plastic barriers on the field and at the northwest gate, containers, a guard booth, crated fittings and black pipe
  const barriers = (acc, a, b) => bays(a, b, 2.2).forEach(([p, q]) => { const y = [0.18, 1.05], f = (v, w, t) => [v[0] + (w[0] - v[0]) * t, v[1] + (w[1] - v[1]) * t], u = f(p, q, 0.04), v = f(q, p, 0.04); acc.beam(M.rail, [u[0], y[0], u[1]], [v[0], y[0], v[1]], 0.1, 0.2); acc.beam(M.rail, [u[0], 0.62, u[1]], [v[0], 0.62, v[1]], 0.07, 0.8); acc.beam(M.rail, [u[0], 0.05, u[1]], [v[0], 0.05, v[1]], 0.5, 0.08); });
  barriers(S, [-4, -34], [-3, 18]); barriers(S, [-8, 22], [-6, 52]); barriers(S, [-46, -HL - 4], [-58, -HL - 6]); barriers(S, [-58, -HL - 6], [-80, -HL - 13]);
  for (const [x, z, a, m] of [[10, -14, 0.05, M.green], [16.5, -13, 0.1, M.white], [8, -4, 1.5, M.navy]]) { const r = rig(S, x, z, a); r.box(m, 0, 0.12, 0, 6.1, 2.5, 2.4); }
  for (let k = 0; k < 7; k++) S.box(M.galv, -22 + (k % 2) * 7, 0.12, -40 + k * 4.4, 5.8, 0.5, 1.1);
  { const r = rig(S, -80.5, -HL - 16, 0.3); r.box(M.white, 0, 0.1, 0, 2.2, 2.6, 2.2); r.box(M.red, 0, 0.12, 0, 2.26, 1.05, 2.26); r.box(M.glass, 0, 1.3, 0, 2.24, 0.85, 2.24); r.box(M.white, 0, 2.7, 0, 2.7, 0.15, 2.7, true); }
  const pipes = (acc, x, z, a, m, L, n = 5) => { const r = rig(acc, x, z, a); for (const f of [-L / 3, L / 3]) r.box(M.timber, f, 0.03, 0, 0.15, 0.115, n * 0.42 + 0.3); for (let q = 0; q < n; q++) r.drum([m], [0, 0.33, (q - (n - 1) / 2) * 0.42], "f", L, 0.2, 0.2, 6); for (let q = 0; q < n - 1; q++) r.drum([m], [0, 0.66, (q - (n - 2) / 2) * 0.42], "f", L, 0.2, 0.2, 6); };
  for (let k = 0; k < 9; k++) pipes(S, -70 + (k % 3) * 7.4, -HL - 26 - Math.floor(k / 3) * 3.6, 0.12, M.dark, 6);
  for (let k = 0; k < 14; k++) { const x = -44 + (k % 7) * 2.3, z = -HL - 25 - Math.floor(k / 7) * 2.6; S.box(M.timber, x, 0.05, z, 1.35, 1.0, 1.35); S.box(k % 3 ? M.dark : M.white, x, 1.06, z, 1.0, 0.25, 1.0); }
  // the southwest laydown: bundles of galvanized decking and studs, wrapped pallets, black pipe, steel, a plywood table on scaffold
  for (let k = 0; k < 24; k++) O.box(k % 5 === 4 ? M.boom : M.galv, -66 + (k % 6) * 5.4, 0.12, 66 + Math.floor(k / 6) * 3.4, 4.6, 0.6 + (k * 7 % 4) * 0.3, 1.5);
  for (let k = 0; k < 10; k++) O.box(k % 3 ? M.white : M.timber, -31 + (k % 5) * 2.0, 0.1, 66 + Math.floor(k / 5) * 2.2, 1.35, 1.35, 1.35);
  for (let k = 0; k < 6; k++) pipes(O, -20 + (k % 3) * 7, 63.5 + Math.floor(k / 3) * 3.2, 0.03, M.dark, 6);
  for (let k = 0; k < 5; k++) { O.beam(k % 2 ? M.steel : M.steel2, [-33, 0.4, 73 + k * 0.9], [-20, 0.4, 73 + k * 0.9], 0.34, 0.6); }
  barriers(O, [-70, 63.5], [-38, 63.5]);
  { const r = rig(O, -76, 66, 0.05); for (const f of [-2.4, 0, 2.4]) for (const l of [-2.2, 0, 2.2]) r.beam(M.shoring, [f, 0.05, l], [f, 3.6, l], 0.1); for (const y of [1.2, 2.6]) for (const l of [-2.2, 0, 2.2]) r.beam(M.shoring, [-2.4, y, l], [2.4, y, l], 0.07); r.box(M.ply, 0, 3.6, 0, 6.2, 0.15, 5.6, true); }
  // by the southeast corner: skips, bulk bags, forms
  for (const x of [58, 62]) { const r = rig(O, x, 68, 1.45); r.box(M.dark, 0, 0.1, 0, 6.4, 1.7, 2.4); r.box(M.ply, 0, 1.82, 0, 5.8, 0.1, 1.9); }
  for (let k = 0; k < 14; k++) O.box(M.white, 16 + (k * 5 % 7) * 1.35, 0.05, 74 + (k % 4) * 1.4, 1.1, 1.0, 1.1);
  for (let k = 0; k < 4; k++) { O.box(M.yellow, 26 + k * 0.1, 0.1 + k * 0.3, 70.5, 5.5 - k * 0.3, 0.26, 1.2); O.box(M.yellow, 97, 0.1 + k * 0.3, 44, 1.2, 0.26, 5.5 - k * 0.3); }
  for (const x of [36, 37.4]) { O.box(M.white, x, 0.05, 66.6, 1.15, 2.2, 1.15); }

  // --- the south yard toward 14th Street: offices, laydown rows, crew parking, toilets, skips
  for (const [x, z] of [[-60, 94], [-60, 89.4], [-60, 84.8], [-40, 94]]) { const r = rig(O, x, z, 0); r.box(M.white, 0, 0.6, 0, 17.5, 2.9, 3.5); r.box(M.dark, 0, 0.05, 0, 16.5, 0.55, 3.0); for (const f of [-6, -2, 2, 6]) r.box(M.glass, f, 1.7, 0, 1.5, 1.0, 3.58); r.box(M.weight, 3, 3.51, 0, 1.6, 0.6, 1.2); r.box(M.timber, 8.2, 0.05, 2.4, 1.6, 0.6, 1.2); }
  for (let i = 0; i < 13; i++) pickup(O, -24 + i * 3.1, 96, Math.PI / 2 * (i % 4 ? 1 : -1), [M.white, M.dark, M.white, M.red, M.weight, M.navy][i % 6]);
  for (let i = 0; i < 9; i++) stock[["rebar", "frames", "rebar", "lumber", "ply"][i % 5]](rig(O, 24 + (i % 3) * 12, 82 + Math.floor(i / 3) * 4.4, 0.03 * (i % 2)));
  for (let i = 0; i < 6; i++) { O.box(M.green, 64 + i * 1.5, 0, 97, 1.15, 2.2, 1.15); O.box(M.white, 64 + i * 1.5, 2.22, 97, 1.0, 0.12, 1.0); }
  for (const [x, z, m] of [[-78, 80, M.navy], [-78, 76.6, M.brown]]) { const r = rig(O, x, z, 0); r.box(m, 0, 0, 0, 6.4, 1.7, 2.4); r.box(M.ply, 0, 1.72, 0, 5.8, 0.12, 1.9); }
  for (const [k, x, z, a] of [["lumber", -70, -146, 0.1], ["frames", -58, -147, 0], ["rebar", -40, -148, 0], ["bale", -26, -146, 0], ["ply", -18, -147, 0]]) stock[k](rig(O, x, z, a));

  // --- the fence: blank screens on posts, red on white barriers on the north and west (white on their inner side), navy on the east and south
  SITE.forEach((a, i) => {
    const b = SITE[(i + 1) % SITE.length], m = i >= 5 && i <= 7 ? M.red : M.navy;
    bays(a, b, 3.5).forEach(([p, q]) => {
      const t = 0.015, u = [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t], v = [q[0] - (q[0] - p[0]) * t, q[1] - (q[1] - p[1]) * t];
      if (m === M.navy) O.quad(m, [u[0], 0.12, u[1]], [v[0], 0.12, v[1]], [v[0], 2.25, v[1]], [u[0], 2.25, u[1]]);
      else { const L = Math.hypot(v[0] - u[0], v[1] - u[1]), nx = -(v[1] - u[1]) / L, nz = (v[0] - u[0]) / L, s = (d, y, w) => [w[0] + nx * d, y, w[1] + nz * d];
        // the barrier stands under the screens; the inner side is nx, nz (the ring runs clockwise)
        O.quad(M.white, s(0.12, 0.85, u), s(0.12, 0.85, v), s(0.12, 2.55, v), s(0.12, 2.55, u)); O.quad(m, s(0, 0.85, u), s(0, 0.85, v), s(0, 2.55, v), s(0, 2.55, u)); O.beam(M.white, s(0.06, 0.42, u), s(0.06, 0.42, v), 0.5, 0.82); }
      O.beam(M.weight, [p[0], 0, p[1]], [p[0], 2.4, p[1]], 0.08);
    });
  });

  // --- two red lattice crawler cranes on the field, their booms nearly upright
  const crawlerCrane = (x, z, a, B, el, hook) => {
    const r = rig(S, x, z, a), L = r.beam, R = M.craneRed;
    for (const l of [-2.9, 2.9]) { r.box(M.dark, 0, 0.12, l, 8.8, 1.3, 1.2); for (const f of [-3, -1, 1, 3]) r.drum([M.weight], [f, 0.76, l], "l", 1.27, 0.44, 0.44, 6); }
    r.box(M.dark, 0, 0.7, 0, 3.4, 0.9, 4.8); r.box(R, -1.2, 1.6, 0, 7.4, 2.1, 3.3, true); r.box(R, 2.0, 1.75, -2.3, 1.9, 2.0, 1.2, true); r.box(M.glass, 2.1, 2.5, -2.3, 1.86, 0.9, 1.26); for (const y of [1.65, 2.5, 3.35]) r.box(R, -5.6, y, 0, 1.6, 0.78, 4.6, true);
    const D = [Math.cos(el), Math.sin(el)], K = [-Math.sin(el), Math.cos(el)], foot = [2.2, 2.6], at = (t, k, l) => [foot[0] + D[0] * t + K[0] * k, foot[1] + D[1] * t + K[1] * k, l];
    const hw = (t) => 1.05 * Math.min(1, 0.25 + t / 6, 0.3 + (B - t) / 6), n = Math.round(B / 2.15);
    for (let i = 0; i < n; i++) {
      const t = B * i / n, u = B * (i + 1) / n, g = hw(t), h = hw(u), c = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
      for (let j = 0; j < 4; j++) { const p = c[j], q = c[(j + 1) % 4], s = (i + j) % 2; L(R, at(t, p[0] * g, p[1] * g), at(u, p[0] * h, p[1] * h), 0.2); L(R, at(t, (s ? p : q)[0] * g, (s ? p : q)[1] * g), at(u, (s ? q : p)[0] * h, (s ? q : p)[1] * h), 0.11); }
    }
    r.drum([R], at(B + 0.3, 0, 0), "l", 1.1, 0.7, 0.7, 8);
    const m = [-6.6, 13.5];                                 // the back mast's top
    for (const l of [-1.1, 1.1]) { L(R, [0.6, 3.6, l], [m[0], m[1], l * 0.7], 0.3); L(R, [-4.6, 3.6, l], [m[0], m[1], l * 0.7], 0.2); L(M.dark, [m[0], m[1], l * 0.7], at(B - 0.6, 0.4, l * 0.5), 0.09); }
    for (const t of [0.3, 0.6, 1]) L(R, [0.6 + (m[0] - 0.6) * t, 3.6 + (m[1] - 3.6) * t, -0.9], [0.6 + (m[0] - 0.6) * t, 3.6 + (m[1] - 3.6) * t, 0.9], 0.18);
    const tip = at(B + 0.3, 0, 0), hx = tip[0] + 0.7; L(M.dark, [hx, tip[1], 0], [hx, hook, 0], 0.09); r.drum([R], [hx, hook - 0.4, 0], "l", 0.5, 0.55, 0.55, 8); L(M.dark, [hx, hook - 0.9, 0], [hx, hook - 1.8, 0], 0.14);
  };
  crawlerCrane(-17, 24, 2.75, 56, 1.41, 22); crawlerCrane(24, -38, 2.5, 56, 1.44, 26);

  // --- the yellow rough-terrain crane outside the south face, its telescopic boom over the deck
  { const r = rig(S, 6, HL + 9.5, -Math.PI / 2 - 0.45), L = r.beam;
    r.box(M.weight, 0, 0.95, 0, 7.6, 0.75, 2.7, true); wheels(r, [2.4, -2.4], 1.25, 0.85); for (const f of [2.4, -2.4]) for (const l of [-1.53, 1.53]) r.drum([M.white], [f, 0.85, l], "l", 0.06, 0.42, 0.42, 8);
    for (const f of [-3.7, 3.7]) { L(M.weight, [f, 1.15, -3.3], [f, 1.15, 3.3], 0.3); for (const l of [-3.2, 3.2]) { L(M.weight, [f, 0.15, l], [f, 1.3, l], 0.2); r.box(M.white, f, 0.05, l, 0.9, 0.1, 0.9); } }
    r.box(M.yellow, -0.9, 1.72, 0, 4.4, 1.1, 2.3, true); r.box(M.yellow, -3.2, 1.9, 0, 1.0, 1.3, 2.5, true); r.box(M.yellow, 0.9, 1.75, -1.5, 1.7, 1.7, 0.95, true); r.box(M.glass, 1.0, 2.35, -1.5, 1.72, 0.9, 1.0);
    const el = 1.24, at = (t, k = 0) => [-1.4 + Math.cos(el) * t - Math.sin(el) * k, 2.9 + Math.sin(el) * t + Math.cos(el) * k, 0.3];
    L(M.yellow, at(0), at(12), 0.85, 0.95); L(M.shoring, at(11.8), at(21), 0.68, 0.78); L(M.weight, at(20.8), at(30), 0.56, 0.64); L(M.weight, at(29.8), at(38.5), 0.44, 0.5); for (const t of [12, 21, 30]) L(M.dark, at(t - 0.3), at(t + 0.1), 0.95 - t * 0.011, 1.05 - t * 0.012);
    r.box(M.dark, at(38.7)[0] + 0.3, at(38.7)[1] - 0.4, 0.3, 1.3, 0.8, 0.6, true); L(M.dark, [1.2, 2.6, 0.3], at(7, -0.5), 0.3);
    const h = at(38.7)[0] + 0.8; L(M.dark, [h, at(38.7)[1] - 0.3, 0.3], [h, 16, 0.3], 0.07); r.box(M.yellow, h, 15.2, 0.3, 0.5, 0.9, 0.4, true); }

  mixer(O, 105, 30, 1.5); mixer(O, -40, -138, 0.05);
}

// ---------- the builder ----------
export function buildFireStadium78({ THREE, origin = FIRE_STADIUM_78_CENTRE, state = "construction" } = {}) {
  const designed = state === "designed";
  const mat = (name, color, o = {}) => new THREE.MeshStandardMaterial({ name, color, roughness: 0.9, metalness: 0, side: THREE.DoubleSide, ...o });
  const M = {
    concrete: mat("fs-concrete", designed ? 0xb9b6b0 : 0xa8a59f),
    column: mat("fs-column", 0x96938d),
  };
  if (designed) Object.assign(M, {
    seat: mat("fs-seat", 0x8c2026, { roughness: 0.8 }),
    brick: mat("fs-brick", 0x9c4c36),
    facade: mat("fs-facade", 0xffffff, { roughness: 0.75, map: facadeTex(THREE) }),
    roof: mat("fs-roof", 0xe6e6e2, { roughness: 0.85 }),
    roofUnder: mat("fs-roof-under", 0x8e9297, { roughness: 0.8 }),
    steel: mat("fs-steel", 0x4a4e53, { roughness: 0.6, metalness: 0.15 }),
    glass: mat("fs-glass", 0x71808c, { roughness: 0.5, metalness: 0.1 }),
    led: mat("fs-display", 0xc81f2a, { roughness: 0.6 }),
    board: mat("fs-video-board", 0x1d1e21, { roughness: 0.6 }),
    pitch: mat("fs-pitch", 0xffffff, { roughness: 0.95, map: pitchTex(THREE) }),
    turf: mat("fs-turf", 0x3c6f33, { roughness: 0.95 }),
    paving: mat("fs-paving", 0xcdc7bc),
    trunk: mat("fs-trunk", 0x5a4634),
    crown: mat("fs-crown", 0x4d7a3a),
  });
  const uvOf = new Map(), instanced = [];            // construction: planar texture coordinates by material; repeated parts
  const S = makeAcc(), O = makeAcc();               // S: the stadium (turned to Wells); O: the site (unturned)

  if (designed) buildDesigned(THREE, M, S, O);
  else buildConstruction(THREE, mat, S, O, uvOf, instanced);

  // ---------- assemble: one mesh per material and frame
  const group = new THREE.Group(); group.name = "fire-stadium-78";
  const inner = new THREE.Group(); inner.name = "fire-stadium-78-stadium"; inner.rotation.y = ROT; inner.position.set(SX, 0, SZ);
  const site = new THREE.Group(); site.name = "fire-stadium-78-site";
  group.add(site, inner);
  for (const [acc, parent] of [[S, inner], [O, site]]) for (const [m, b] of acc.bins) {
    if (!b.p.length) continue;
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(b.p, 3));
    if (b.uv.length) g.setAttribute("uv", new THREE.Float32BufferAttribute(b.uv, 2));
    const uv = uvOf.get(m);
    if (uv) {
      const out = new Float32Array(b.p.length / 3 * 2);
      for (let i = 0; i < b.p.length; i += 9) {
        const p = b.p, e = [p[i + 3] - p[i], p[i + 4] - p[i + 1], p[i + 5] - p[i + 2]], f = [p[i + 6] - p[i], p[i + 7] - p[i + 1], p[i + 8] - p[i + 2]];
        const n = [Math.abs(e[1] * f[2] - e[2] * f[1]), Math.abs(e[2] * f[0] - e[0] * f[2]), Math.abs(e[0] * f[1] - e[1] * f[0])];
        for (let j = 0; j < 3; j++) { const [u, v] = uv(p[i + j * 3], p[i + j * 3 + 1], p[i + j * 3 + 2], n); out[(i / 3 + j) * 2] = u; out[(i / 3 + j) * 2 + 1] = v; }
      }
      g.setAttribute("uv", new THREE.BufferAttribute(out, 2));
    }
    g.computeVertexNormals();
    const mesh = new THREE.Mesh(g, m); mesh.name = m.name; parent.add(mesh);
  }
  // repeated parts: one geometry each, placed in the stadium's frame
  for (const { m, name, p, at } of instanced) {
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(p, 3)); g.computeVertexNormals();
    const mesh = new THREE.InstancedMesh(g, m, at.length), M4 = new THREE.Matrix4();
    at.forEach(([x, z], i) => mesh.setMatrixAt(i, M4.makeTranslation(x, 0, z)));
    mesh.instanceMatrix.needsUpdate = true; mesh.name = name; inner.add(mesh);
  }
  const [ox, oz] = offset(origin);
  group.position.set(ox, 0, oz);
  group.userData = { centre: FIRE_STADIUM_78_CENTRE, bbox: FIRE_STADIUM_78_BBOX, state: designed ? "designed" : "construction" };
  return group;
}
