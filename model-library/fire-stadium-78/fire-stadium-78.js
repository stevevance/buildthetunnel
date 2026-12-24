/*
 * The Chicago Fire FC stadium (McDonald's Park) at The 78, 1331 S. Wells St., South Loop: Gensler's 22,000-seat
 * soccer stadium for Related Midwest's 62-acre site between Roosevelt Road, Clark Street and the Chicago River. Broke
 * ground March 3, 2026; opens for the 2028 MLS season. Made for Chicago Cityscape's development map; in the film since 2026-12-04 (the river shot), under construction.
 *
 * Two states (option `state`):
 *   "construction" (the default): the stadium as it stood in October and November 2026, after Daniel Schell's October
 *     photos and the club's November update: one flat concrete deck on columns, the lower bowl poured in sections on
 *     raker beams, the southeast corner still open (columns, then shoring, joists, plywood and rebar), blue-wrapped edges
 *     on the north and east, a yellow tower crane inside the east deck, a yellow crawler crane on the field, a boom pump
 *     and mixer on the north, and the yards round it. No structural steel, upper bowl, roof or brick yet.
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
 *   - The tower crane, scaled from the 11.7 m bays in the photos (+-3 m): jib 30 m up, top 38 m, jib 60 m, counter-jib 22 m
 *     (Chicago YIMBY names it a Liebherr 316 EC-H 12).
 * ASSUMED
 *   - The bowl: pitch 105 x 68 m in a 114 x 80 m field; lower bowl 22 rows (0.85 m treads, 0.38 m risers) to a main
 *     concourse at 9.6 m (the photos scale to 8-10 m); designed state: upper bowl 14 rows (0.8 / 0.52) from 15.5 m over a
 *     13 m soffit; the canopy's opening 92 x 128 m, its underside at 27.5 m, its overhang 3 m.
 *   - Construction: the pour pattern, how far the southeast had got by November, where stock, trucks and crews stand, the south
 *     yard, tracks and puddles, the jib's direction, the south fence's color. Signs and names on fences and cranes are left off.
 *   - The 4.5 m steps in the stadium's north corners (PD 10-2) are left out.
 *   - Facade bays (10.5 m, alternating glazed and masonry infill), colours, red display panels without their signs, the
 *     north video board, plaza trees. No logos or names are drawn.
 *   - Left out: the Phase 1 parking garage, surface parking and ride-share lot north and south of the stadium, the
 *     riverfront activation west of Wells, and every later phase of The 78.
 *
 * Sources: model-library/fire-stadium-78/fire-stadium-78.md. Construction state: 111,108 triangles (254 instanced shoring towers), 29 materials,
 * four canvas textures (up to 1024 px); designed: 10,318 triangles, 16 materials, two canvas textures.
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
// The basemap (OSM) has no buildings on the site (only the construction area), so there is nothing to hide
export function fireStadium78BuildingFootprints(origin = FIRE_STADIUM_78_CENTRE) {
  return [];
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
    g.fillStyle = "#a6a29a"; g.fillRect(0, 0, W, H);
    const xs = [], zs = []; for (let x = -HW; x < HW; x += 23.4) xs.push(x); for (let z = -HL; z < HL; z += 23.4) zs.push(z);
    for (const x of xs) for (const z of zs) {
      // the west and south were poured first and have dried pale; the north and east are newer and darker
      const age = Math.max(0, (x + 20) / 110) + Math.max(0, (-z - 40) / 130), v = Math.round(178 - 24 * Math.min(1, age) - rnd() * 24);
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
    for (const [x, z, w, h, c] of [[62, -52, 12, 9, "#dfe3e4"], [63, -42, 10, 8, "#d3d9dc"], [62, -4, 13, 10, "#dde1e2"], [20, -89, 16, 8, "#dfe3e4"], [38, -89, 12, 8, "#6d93b8"], [-22, -88, 11, 7, "#d8dcdd"], [63, 6, 7, 9, "#6d93b8"]]) {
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
  for (const [c, k, alpha] of [["#5f5240", 1.7, 0.16], ["#7b7c76", 1, 0.5]]) {
    g.fillStyle = c; g.globalAlpha = alpha;
    for (let i = 0; i < 6; i++) { g.beginPath(); g.ellipse(x + (i - 2.5) * r * 0.45, y + (rnd() - 0.5) * r * 0.9, r * k * (0.35 + rnd() * 0.5), r * k * (0.2 + rnd() * 0.25), rnd() * 3, 0, 6.29); g.fill(); }
  }
  g.globalAlpha = 1;
}
const GX0 = -93, GX1 = 125, GZ0 = -172, GZ1 = 106;      // what the ground's texture covers
function groundTex(THREE) {
  return canvasTex(THREE, 804, 1024, (g, W, H) => {
    const rnd = seeded(5), s = W / (GX1 - GX0), P = ([x, z]) => [(x - GX0) * s, (z - GZ0) * s], N = (list) => list.map(P);
    g.fillStyle = "#a2947d"; g.fillRect(0, 0, W, H);
    blotches(g, rnd, W, H, 260, "#8a785e", 10, 60, 0.16); blotches(g, rnd, W, H, 240, "#bdb3a1", 6, 44, 0.20);
    // weeds left on the north lot and along the tracks (photos 01, 08)
    g.fillStyle = "#77794c";
    for (let i = 0; i < 520; i++) {
      const north = i % 3; const x = north ? -88 + rnd() * 180 : 106 + rnd() * 16, z = north ? -168 + rnd() * rnd() * 26 : -60 + rnd() * 90;
      const [a, b] = P([x, z]); g.globalAlpha = 0.16 + rnd() * 0.22; g.beginPath(); g.ellipse(a, b, 3 + rnd() * 9, 2 + rnd() * 6, rnd() * 3, 0, 6.29); g.fill();
    }
    g.globalAlpha = 1;
    // the haul road: crushed stone from Wells round the north, down the east side and across the south yard, muddy at the edges
    const road = [[-92, -138], [-60, -137], [0, -138], [70, -138], [90, -128], [99, -100], [104, -40], [106, 20], [104, 58], [92, 70], [60, 72], [-40, 71], [-90, 72]];
    const line = (w, c, a) => { g.strokeStyle = c; g.globalAlpha = a; g.lineWidth = w * s; g.lineJoin = g.lineCap = "round"; g.beginPath(); N(road).forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.stroke(); g.globalAlpha = 1; };
    line(15, "#83705a", 0.22); line(12, "#7c6950", 0.28); line(8.5, "#b3a996", 0.5);
    for (let k = 0; k < 20; k++) ruts(g, N(wander(road, rnd, 9)), (1.8 + rnd() * 0.5) * s, (0.3 + rnd() * 0.3) * s, k % 3 ? "#6a583f" : "#cabfab", 0.13 + rnd() * 0.16);
    // turning tracks at the southeast corner, where the excavators work, and into the yards
    for (let k = 0; k < 34; k++) { const x = 60 + rnd() * 48, z = 28 + rnd() * 56, a = rnd() * 6.3, t = (rnd() - 0.5) * 1.4; ruts(g, N(arc(x, z, a, t, 10 + rnd() * 16)), 2.3 * s, 0.5 * s, k % 4 ? "#66543b" : "#c2b69f", 0.14 + rnd() * 0.2); }
    for (let k = 0; k < 22; k++) ruts(g, N(arc(-84 + rnd() * 160, 71 + rnd() * 4, 1 + rnd() * 0.9, (rnd() - 0.5) * 1.6, 12 + rnd() * 10)), 1.9 * s, 0.4 * s, "#6a583f", 0.12 + rnd() * 0.18);
    blotches(g, rnd, W, H, 90, "#6b5940", 2, 12, 0.22); for (let i = 0; i < 9000; i++) { g.globalAlpha = 0.10 + rnd() * 0.22; g.fillStyle = i % 2 ? "#6d5d46" : "#d3c9b7"; g.fillRect(rnd() * W, rnd() * H, 1 + rnd() * 2, 1 + rnd() * 1.5); } g.globalAlpha = 1;
    blotches(g, rnd, W, H, 26, "#5d4c36", 6, 26, 0.20);
    // puddles in the ruts
    for (const p of [[100, -84], [105, -12], [96, 66], [30, 73], [-52, 70], [62, -139], [84, 44], [-30, -139], [110, 40]]) { const [x, y] = P(p); puddle(g, rnd, x, y, 4.5); }
  });
}
// the field: graded stone and dirt, driven over by the crawler crane and trucks (photo 06: pale, rutted, mostly empty)
function fieldTex(THREE) {
  return canvasTex(THREE, 720, 1024, (g, W, H) => {
    const rnd = seeded(33), s = W / 80, P = ([x, z]) => [(x + 40) * s, (z + 57) * s];
    g.fillStyle = "#ab9b82"; g.fillRect(0, 0, W, H);
    blotches(g, rnd, W, H, 170, "#8d7a5f", 14, 80, 0.15); blotches(g, rnd, W, H, 170, "#c6bba8", 10, 60, 0.20);
    const go = (pts, w, c, a) => ruts(g, pts.map(P), w * s, 0.42 * s, c, a);
    // most traffic comes in through the open southeast corner and fans out over the field
    for (let k = 0; k < 26; k++) { const to = [-34 + rnd() * 66, -50 + rnd() * 90], bend = [18 + rnd() * 16, 14 + rnd() * 26]; go(wander([[41, 58], [34 + rnd() * 4, 46], bend, [(bend[0] + to[0]) / 2 + (rnd() - 0.5) * 14, (bend[1] + to[1]) / 2 + (rnd() - 0.5) * 14], to], rnd, 3), 2.0, k % 3 ? "#75624a" : "#cdc2ae", 0.12 + rnd() * 0.16); }
    // the crawler's own wide tracks up and down the west half
    for (const x of [-25, -21, -23]) go(wander([[x, 44], [x + 1, 12], [x - 1, -38]], rnd, 3), 5.2, "#6d5a41", 0.26);
    for (let k = 0; k < 30; k++) go(arc(-34 + rnd() * 68, -50 + rnd() * 100, rnd() * 6.3, (rnd() - 0.5) * 2.4, 8 + rnd() * 18), 1.9, "#75624a", 0.12 + rnd() * 0.14);
    blotches(g, rnd, W, H, 60, "#6f5d44", 4, 26, 0.16); for (let i = 0; i < 8000; i++) { g.globalAlpha = 0.10 + rnd() * 0.22; g.fillStyle = i % 2 ? "#6d5d46" : "#d3c9b7"; g.fillRect(rnd() * W, rnd() * H, 1 + rnd() * 2, 1 + rnd() * 1.5); } g.globalAlpha = 1;
    for (const p of [[-8, -30], [26, 22], [-28, 30], [12, 44]]) { const [x, y] = P(p); puddle(g, rnd, x, y, 11); }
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
    dirt: mat("fs-dirt", 0x857257), rail: mat("fs-rail", 0xe8a11c, { roughness: 0.7 }),
    crane: mat("fs-crane", 0xd9921f, { roughness: 0.7 }), jib: mat("fs-crane-jib", 0xe2c98c, { roughness: 0.7 }), crawler: mat("fs-crawler", 0xe3bd3d, { roughness: 0.7 }),
    dark: mat("fs-dark", 0x34363a, { roughness: 0.75 }), weight: mat("fs-counterweight", 0x8d8a84),
    wrap: mat("fs-wrap-blue", 0x2c62a8, { roughness: 0.6 }), wrap2: mat("fs-wrap-teal", 0x27a9c4, { roughness: 0.6 }),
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
    uvOf.set(M.field, (x, y, z) => [(x + 40) / 80, 1 - (z + 57) / 114]);
  }
  const rnd = seeded(78), EZ = 32.7, SXO = 24;          // the finished deck stops at z = EZ on the east side and x = SXO on the south

  // --- the lower bowl, poured in sections about 8 m long; the southeast corner's sections aren't poured
  const st = [], sec = [];
  for (let k = 0; k < PATH.N; k++) {
    const k1 = (k + 1) % PATH.N, straight = PATH.E[k].length === 1, a = PATH.C[k], b = PATH.C[k1], n = straight ? Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / 8) : 1;
    for (let i = 0; i < n; i++) {
      const t = i / n, c = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t], cz = c[1] + (b[1] - a[1]) / n / 2, cx = c[0] + (b[0] - a[0]) / n / 2, e = PATH.E[k];
      st.push({ c, u: PATH.U[k] }); sec.push({ open: e === "SE" || (e === "E" && cz > EZ) || (e === "S" && cx > SXO), straight });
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
    // open sections: stepped forms next to the last pours, bare rakers with starter bars beyond
    if (open) {
      const near = !before || !sec[(i + 1) % N].open || !sec[(i + 2) % N].open;
      if (near) {
        S.quad(M.ply, Q(i, 0.6, under(0.6) + 0.1), Q(i, BACK, under(BACK) + 0.1), Q(j, BACK, under(BACK) + 0.1), Q(j, 0.6, under(0.6) + 0.1));
        for (let r = 1; r < ROWS; r++) S.beam(M.timber, Q(i, r * TR, Y0 + r * RI - 0.1), Q(j, r * TR, Y0 + r * RI - 0.1), 0.07, 0.3);
      } else for (let r = 2; r < ROWS; r += 2) { const q = Q(i, r * TR, under(r * TR) - 0.1); S.beam(M.rebar, q, [q[0], q[1] + 0.8, q[2]], 0.09); }
    }
  }

  // --- the concourse deck: one sheet from the working edge on the east, round the north and west, to the one on the south
  const inner = [];
  { const at = (k) => pt(k, BACK - 0.2, 0), n = 9;      // path points run NE, SE, SW, NW, nine to a corner
    inner.push([A0 - R0 + R0 + BACK - 0.2, EZ]);
    for (const c of [0, 3, 2]) for (let i = n - 1; i >= 0; i--) { const p = at(c * n + i); inner.push([p[0], p[2]]); }
    inner.push([SXO, B0 - R0 + R0 + BACK - 0.2]); }
  const outer = [[SXO, HL], [-HW, HL], [-HW, -HL], [HW, -HL], [HW, EZ]];
  const deck = new THREE.Shape([...inner, ...outer].map(([x, z]) => new THREE.Vector2(x, z)));
  S.slab(THREE, M.deck, deck, DECK); S.slab(THREE, M.pours[1], deck, DECK - 0.5);
  const rim = [[HW, EZ], [HW, -HL], [-HW, -HL], [-HW, HL], [SXO, HL]];       // the outer edge, from the east working edge round to the south one
  const bays = (a, b, step) => { const L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.round(L / step)); return [...Array(n)].map((_, i) => [0, 1].map((e) => [a[0] + (b[0] - a[0]) * (i + e) / n, a[1] + (b[1] - a[1]) * (i + e) / n])); };
  const drop = 1.3;                                      // the edge beam's depth
  for (let e = 0; e < 4; e++) {
    const a = rim[e], b = rim[e + 1], L = Math.hypot(b[0] - a[0], b[1] - a[1]), ix = -(b[1] - a[1]) / L * -1, iz = (b[0] - a[0]) / L * -1;   // inward
    bays(a, b, 23.4).forEach(([p, q], i) => {
      const m = M.pours[(i * 2 + e) % 3], I = (v, d) => [v[0] + ix * d, v[1] + iz * d], pi = I(p, 0.6), qi = I(q, 0.6), y0 = DECK - drop - (e % 2) * 0.03 - (i % 2) * 0.02;
      S.quad(m, [p[0], y0, p[1]], [q[0], y0, q[1]], [q[0], DECK, q[1]], [p[0], DECK, p[1]]);
      S.quad(m, [p[0], y0, p[1]], [q[0], y0, q[1]], [qi[0], y0, qi[1]], [pi[0], y0, pi[1]]);
      S.quad(m, [pi[0], y0, pi[1]], [qi[0], y0, qi[1]], [qi[0], DECK - 0.5, qi[1]], [pi[0], DECK - 0.5, pi[1]]);
    });
    // the edge's protection: yellow hoop rails on the west and south, blue wraps inside timber rails on the north and east
    const o = (p, d, y) => [p[0] - ix * d, y, p[1] - iz * d], blue = e < 2;
    if (!blue || e === 1) for (const [p, q] of bays(a, b, 2.4)) {
      if (e === 1 && p[0] > -52) continue;
      const P = o(p, -0.35, DECK), R = o(q, -0.35, DECK), k = 0.04, u = [P[0] + (R[0] - P[0]) * k, 0, P[2] + (R[2] - P[2]) * k], v = [R[0] - (R[0] - P[0]) * k, 0, R[2] - (R[2] - P[2]) * k];
      for (const y of [0.55, 1.1]) S.beam(M.rail, [u[0], DECK + y, u[2]], [v[0], DECK + y, v[2]], 0.09);
      for (const w of [u, v]) S.beam(M.rail, [w[0], DECK, w[2]], [w[0], DECK + 1.1, w[2]], 0.09);
    }
    if (blue) bays(a, b, 2.93).forEach(([p, q], i, all) => {
      if (e === 1 && p[0] < -50) return;
      const m = e === 1 ? (p[0] < 6 ? M.wrap2 : M.wrap) : (i > all.length * 0.72 || i % 11 === 4 ? M.wrap2 : M.wrap), sag = 0.12 * ((i * 7) % 5) / 5;
      S.quad(m, o(p, 0.12, DECK - 1.25), o(q, 0.12, DECK - 1.25), o(q, 0.2, DECK + 0.85 - sag), o(p, 0.2, DECK + 0.85 - 0.12 * ((i * 7 + 6) % 5) / 5));
      S.quad(M.ply, o(p, 0.22, DECK - 1.42), o(q, 0.22, DECK - 1.42), o(q, 1.5, DECK - 1.42), o(p, 1.5, DECK - 1.42));
      S.beam(M.rail, o(p, -1.2, DECK - 1.6), o(p, 1.65, DECK - 1.6), 0.16, 0.24);
      S.beam(M.timber, o(p, 1.42, DECK - 1.4), o(p, 1.42, DECK + 1.25), 0.09);
      for (const y of [-0.75, 0.1, 1.05]) S.beam(M.timber, o(p, 1.46, DECK + y), o(q, 1.46, DECK + y), 0.05, 0.14);
    });
  }

  // --- columns: every 11.7 m round the edge, a second line inside; bare ones with starter bars at the open corner
  const starters = (x, z, y) => { for (const [a, b] of [[-0.35, -0.35], [0.35, -0.35], [0.35, 0.35], [-0.35, 0.35], [0, 0.4], [0, -0.4]]) S.beam(M.rebar, [x + a, y, z + b], [x + a, y + 1.5, z + b], 0.07); };
  const post = (x, z) => {
    const bare = (x > 58 && z > EZ + 0.5) || (z > 75 && x > SXO + 0.5), formed = bare && ((x > 58 && z < 50) || (z > 75 && x < 42));
    S.box(M.column, x, 0, z, 1.15, bare ? (formed ? 8.3 : 8.9) : DECK - 0.4, 1.15);
    if (bare && !formed) { starters(x, z, 8.9); S.box(M.pours[1], x, 0.05, z, 3.4, 0.4, 3.4); S.box(M.dirt, x, 0.03, z, 5.2, 0.14, 5.0); }      // on its pile cap, just backfilled
  };
  for (let i = 0; i <= 15; i++) { const z = -HL + 1.1 + i * (2 * HL - 2.2) / 15; for (const x of [-HW + 1.1, HW - 1.1, -HW + 13, HW - 13]) if (Math.abs(x) > 80 || Math.abs(z) < 88) post(x, z); }
  for (let i = 1; i < 14; i++) { const x = -HW + 1.1 + i * (2 * HW - 2.2) / 14; for (const z of [-HL + 1.1, HL - 1.1]) post(x, z); }

  // --- the working edge: plywood and a rebar mat next to the finished deck, bare joists beyond, shoring under both
  const edge = (x0, x1, z0, z1, alongX) => {
    const w = alongX ? x1 - x0 : z1 - z0, half = w * 0.52, f = 8.75;
    const at = (t, s, y) => (alongX ? [x0 + t, y, z0 + s] : [x0 + s, y, z0 + t]), D = alongX ? z1 - z0 : x1 - x0;
    S.quad(M.ply, at(0.05, 0, f + 0.3), at(half, 0, f + 0.3), at(half, D, f + 0.3), at(0.05, D, f + 0.3));
    for (let t = 1.2; t < half; t += 1.22) S.beam(M.timber, at(t, 0, f + 0.31), at(t, D, f + 0.31), 0.05, 0.03);          // sheet joints
    for (let t = 0.4; t < half - 0.8; t += 0.75) S.beam(M.rebar, at(t, 0.4, f + 0.46), at(t, D - 0.4, f + 0.46), 0.07);
    for (let s = 0.6; s < D - 0.3; s += 0.75) S.beam(M.rebar, at(-0.6, s, f + 0.54), at(half - 1, s, f + 0.54), 0.07);
    for (let t = 0.3; t < w; t += 0.8) S.beam(M.timber, at(t, -0.3, f + 0.16), at(t, D + 0.9, f + 0.16), 0.1, 0.22);
    for (let s = 1.2; s < D; s += 3.4) S.beam(M.rail, at(0, s, f - 0.08), at(w + 0.7, s, f - 0.08), 0.18, 0.24);
    for (let t = 0; t < w; t += 2.4) { S.beam(M.timber, at(t, D + 0.7, f), at(t, D + 0.7, f + 1.6), 0.09); for (const y of [0.9, 1.5]) S.beam(M.timber, at(t, D + 0.75, f + y), at(Math.min(w, t + 2.4), D + 0.75, f + y), 0.05, 0.14); }
  };
  edge(59.2, HW, EZ, 50, false); edge(SXO, 42, 76.2, HL, true);

  // --- shoring towers: one 1.5 m square steel tower, repeated under the newest decks
  { const T = makeAcc(), H = 8.4, c = [[-0.75, -0.75], [0.75, -0.75], [0.75, 0.75], [-0.75, 0.75]];
    for (let i = 0; i < 4; i++) {
      const a = c[i], b = c[(i + 1) % 4];
      T.beam(0, [a[0], 0, a[1]], [a[0], H, a[1]], 0.1);
      for (const y of [1.0, 2.8, 4.6, 6.4, 8.2]) T.beam(0, [a[0], y, a[1]], [b[0], y, b[1]], 0.07);
      if (i % 2) for (const y of [1.0, 2.8, 4.6, 6.4]) T.beam(0, [a[0], y, a[1]], [b[0], y + 1.8, b[1]], 0.05);
    }
    const at = [];
    for (let x = -HW + 4.5; x < HW - 2; x += 3.55) for (const z of [-HL + 3.6, -HL + 8.4]) at.push([x, z]);
    for (let z = -HL + 13; z < 49; z += 3.55) for (const x of [HW - 3.6, HW - 8.4]) at.push([x, z]);
    for (let z = EZ + 1.6; z < 49; z += 3.55) for (const x of [HW - 17, HW - 22]) at.push([x, z]);
    for (let x = 10; x < 42; x += 3.55) for (const z of [HL - 3.6, HL - 9]) at.push([x, z]);
    for (let z = -80; z < 84; z += 11.7) for (const o of [-1.8, 1.8]) for (const x of [-HW + 5.5, -HW + 9.2]) at.push([x, z + o]);      // still standing between the west columns (photo 06)
    instanced.push({ m: M.shoring, name: "fs-shoring-towers", p: T.bins.get(0).p, at }); }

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
  strew(-79, -64, -70, 74, 7.5, 0.5, false, 0); strew(-70, 14, 81, 87, 7, 0.42, true, 3); strew(64, 79, -72, 8, 7.5, 0.34, false, 1); strew(-70, 60, -87, -81, 7.5, 0.26, true, 5);
  for (const [x, z, a] of [[26, -85, 0], [27.5, -86, 1], [29, -84.6, 2], [24.8, -83.4, 3], [30.6, -85.8, 1], [31.4, -83.6, 4], [33, -85, 2], [22, -86, 0], [-20, -84, 1], [-70, -40, 1], [-71, -38.6, 2], [-68, 20, 0], [-30, 84, 2], [-28, 84.6, 3], [70, -30, 1], [68, -10, 2], [66, 30, 0], [72, 31, 2], [20, 84, 1], [21, 86, 2]]) person(S, x, z, DECK, a);
  for (const [x, z] of [[62, 34.8], [66, 36.5], [69, 35.2], [75, 37.2], [80, 35], [27, 80], [29, 86], [31, 82]]) person(S, x, z, 9.36, x, x % 2 ? M.vest : M.cone);

  // --- the ground, the field and the open corner's earthworks
  O.slab(THREE, M.ground, new THREE.Shape(SITE.map(([x, z]) => new THREE.Vector2(x, z))), 0.03);
  S.slab(THREE, M.field, new THREE.Shape(pathShape(THREE, 0)), 0.1);
  const mound = (acc, m, x, z, r, h) => {
    const n = 18, ring = (k, t) => [...Array(n)].map((_, i) => { const a = 2 * Math.PI * i / n, q = r * t * (0.88 + 0.2 * rnd()); return [x + q * Math.cos(a) * 1.25, k, z + q * Math.sin(a)]; });
    const R = [ring(0, 1.05), ring(h * 0.22, 0.86), ring(h * 0.5, 0.64), ring(h * 0.78, 0.4), ring(h * 0.95, 0.18)], t = [x, h, z];
    for (let i = 0; i < n; i++) { const j = (i + 1) % n; for (let k = 0; k < 4; k++) acc.quad(m, R[k][i], R[k][j], R[k + 1][j], R[k + 1][i]); acc.tri(m, R[4][i], R[4][j], t); }
  };
  mound(O, M.dirt, 109, 60, 7, 3.4); mound(O, M.dirt, 96, 88, 6, 2.8); mound(O, M.weight, 112, 82, 5, 2.4); mound(O, M.dirt, 113, 28, 4.5, 2.2); mound(S, M.weight, 30, -44, 4, 1.7);

  // --- vehicles
  const wheels = (r, fs, half, rad = 0.52) => { for (const f of fs) for (const l of [-half, half]) r.drum([M.dark], [f, rad, l], "l", 0.45, rad, rad, 8); };
  const cab = (r, f, m) => { r.box(m, f, 0.7, 0, 2.1, 2.2, 2.4); r.box(M.glass, f + 0.12, 1.75, 0, 2.0, 0.75, 2.46); };
  const mixer = (acc, x, z, a) => { const r = rig(acc, x, z, a); r.box(M.dark, 0, 0.75, 0, 8.6, 0.4, 2.2); cab(r, 3.6, M.red); wheels(r, [3.4, -1.6, -2.9], 1.05); r.drum([M.red, M.white], [-0.6, 2.55, 0], "f", 2.6, 0.95, 1.25, 12, 0.12); r.drum([M.white, M.red], [-2.74, 2.36, 0], "f", 1.6, 0.6, 0.93, 12, 0.12); r.drum([M.red, M.white], [1.39, 2.75, 0], "f", 1.3, 1.23, 0.9, 12, 0.12); r.box(M.dark, -3.6, 1.2, 0, 0.7, 1.5, 0.9); };
  const dump = (acc, x, z, a, load) => { const r = rig(acc, x, z, a); r.box(M.dark, 0, 0.75, 0, 8, 0.35, 2.2); cab(r, 3.2, M.white); wheels(r, [3.0, -1.5, -2.8], 1.05); r.box(M.cone, -1.3, 1.12, 0, 5.4, 1.5, 2.45); r.box(load, -1.3, 2.64, 0, 4.9, 0.12, 2.0); };
  const flatbed = (acc, x, z, a) => { const r = rig(acc, x, z, a); cab(r, 7.2, M.white); r.box(M.dark, 0, 0.95, 0, 12.6, 0.3, 2.5); wheels(r, [7, -3.8, -5.1, 3.6], 1.05); for (const l of [-0.7, 0, 0.7]) r.box(M.rebar, -0.4, 1.27, l, 11, 0.35, 0.5); };
  const pickup = (acc, x, z, a, m) => { const r = rig(acc, x, z, a); r.box(m, 0, 0.45, 0, 5.6, 0.65, 1.95); r.box(m, 0.35, 1.12, 0, 2.2, 0.72, 1.8); r.box(M.glass, 0.35, 1.2, 0, 2.28, 0.42, 1.84); r.box(M.dark, -1.75, 1.12, 0, 1.7, 0.03, 1.6); wheels(r, [1.8, -1.7], 0.85, 0.4); };
  const digger = (acc, x, z, a, m, reach = 1) => { const r = rig(acc, x, z, a); for (const l of [-1.25, 1.25]) r.box(M.dark, 0, 0, l, 4.4, 0.95, 0.7); r.box(m, -0.4, 1.05, 0, 3.6, 1.5, 2.7); r.box(M.glass, 0.95, 1.3, -0.75, 1.5, 1.75, 1.05); r.box(M.dark, -1.9, 1.2, 0, 1.0, 1.55, 2.6); r.beam(m, [1.3, 1.8, 0.35], [4.2 * reach, 5.4, 0.35], 0.45, 0.7); r.beam(m, [4.1 * reach, 5.5, 0.35], [6.6 * reach, 1.9, 0.35], 0.35, 0.5); r.box(M.dark, 6.4 * reach, 0.8, 0.35, 1.1, 1.1, 1.3, true); r.beam(M.dark, [2.2, 2.0, 0.35], [3.3 * reach, 4.0, 0.35], 0.16); };
  const lift = (acc, x, z, a) => { const r = rig(acc, x, z, a); r.box(M.rail, 0, 0.7, 0, 4.6, 0.9, 1.9); r.box(M.glass, -0.3, 1.6, -0.5, 1.4, 1.0, 0.9); wheels(r, [1.6, -1.6], 1.0, 0.65); r.beam(M.rail, [-2, 1.7, 0.55], [5.35, 3.5, 0.55], 0.4, 0.45); r.box(M.dark, 5.3, 2.5, 0.55, 0.2, 1.2, 1.3, true); r.box(M.timber, 6.0, 2.6, 0.55, 1.3, 0.6, 2.6, true); };
  digger(O, 100, 56, 0.3, M.crane); digger(O, 96, 79, 1.2, M.crane, 1.1); digger(O, 73, 45, -2.6, M.crawler, 0.9);
  { const r = rig(O, 88, 66, 2.6); for (const l of [-1, 1]) r.box(M.dark, 0, 0, l, 3.4, 1.0, 0.55); r.box(M.crane, -0.1, 1.02, 0, 2.6, 1.0, 1.4); r.box(M.glass, -0.5, 2.04, 0, 1.2, 0.9, 1.3); r.box(M.crane, 2.3, 0.1, 0, 0.25, 1.2, 3.2); }   // a dozer
  dump(O, 106, 12, -1.6, M.dirt); dump(O, 105, 70, 0.6, M.dirt); flatbed(O, 30, 72, Math.PI); flatbed(O, 104, -62, 1.45);
  lift(S, 20, 20, 1.9); lift(O, -20, 78, 0.4); lift(S, -10, 47, 0.1);
  { const r = rig(O, 88, 40, 1.4); r.box(M.green, 0, 0.5, 0, 3.8, 1.5, 1.7); r.box(M.dark, 0, 0.2, 0, 3.0, 0.3, 1.2); r.box(M.green, 5, 0.4, 0.3, 2.6, 1.3, 1.5); r.box(M.dark, 5, 0.1, 0.3, 2, 0.3, 1.1); }
  for (let i = 0; i < 9; i++) O.box(M.white, 86 + (i % 3) * 1.6, 0, 50 + Math.floor(i / 3) * 1.6, 1.15, 1.1, 1.15);                          // bulk bags
  // stock on the field and among the bare columns
  for (const [k, x, z, a] of [["rebar", 14, -46, 0], ["rebar", 14, -49, 0], ["lumber", 2, -48, 0.2], ["frames", -8, -50, 0], ["lumber", 30, -10, 1.6], ["bale", 32, 0, 1.6], ["ply", 31, 8, 1.6], ["rebar", 34, 30, 1.55], ["boxes", -34, -34, 1.6], ["frames", 0, 51, 0], ["lumber", 12, 50, 0], ["rebar", 66, 58, 0.1], ["frames", 74, 66, 0.4], ["lumber", 62, 72, 1.2], ["bale", 52, 84, 0.2], ["frames", 50, 80, 0]]) stock[k](rig(S, x, z, a, 0.1));
  for (const [x, z] of [[15, -44], [3, -45], [24, 23], [-14, 14], [66, 55], [70, 62], [48, 82], [36, 52]]) person(S, x, z, 0.1, x);

  // --- the south yard toward 14th Street: offices, laydown rows, crew parking, toilets, skips
  for (const [x, z] of [[-60, 94], [-60, 89.4], [-60, 84.8], [-40, 94]]) { const r = rig(O, x, z, 0); r.box(M.white, 0, 0.6, 0, 17.5, 2.9, 3.5); r.box(M.dark, 0, 0.05, 0, 16.5, 0.55, 3.0); for (const f of [-6, -2, 2, 6]) r.box(M.glass, f, 1.7, 0, 1.5, 1.0, 3.58); r.box(M.weight, 3, 3.51, 0, 1.6, 0.6, 1.2); r.box(M.timber, 8.2, 0.05, 2.4, 1.6, 0.6, 1.2); }
  for (let i = 0; i < 13; i++) pickup(O, -24 + i * 3.1, 96, Math.PI / 2 * (i % 4 ? 1 : -1), [M.white, M.dark, M.white, M.red, M.weight, M.navy][i % 6]);
  for (let i = 0; i < 9; i++) stock[["rebar", "frames", "rebar", "lumber", "ply"][i % 5]](rig(O, 24 + (i % 3) * 12, 82 + Math.floor(i / 3) * 4.4, 0.03 * (i % 2)));
  for (let i = 0; i < 6; i++) { O.box(M.green, 64 + i * 1.5, 0, 97, 1.15, 2.2, 1.15); O.box(M.white, 64 + i * 1.5, 2.22, 97, 1.0, 0.12, 1.0); }
  for (const [x, z, m] of [[-78, 80, M.navy], [-78, 76.6, M.brown]]) { const r = rig(O, x, z, 0); r.box(m, 0, 0, 0, 6.4, 1.7, 2.4); r.box(M.ply, 0, 1.72, 0, 5.8, 0.12, 1.9); }
  for (const [k, x, z, a] of [["lumber", -70, -146, 0.1], ["frames", -58, -147, 0], ["rebar", -40, -148, 0], ["bale", -26, -146, 0], ["ply", -18, -147, 0]]) stock[k](rig(O, x, z, a));

  // --- the fence: blank screens on posts, red on the north and west, navy on the east and south
  SITE.forEach((a, i) => {
    const b = SITE[(i + 1) % SITE.length], m = i >= 5 && i <= 7 ? M.red : M.navy;
    bays(a, b, 3.5).forEach(([p, q]) => {
      const t = 0.015, u = [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t], v = [q[0] - (q[0] - p[0]) * t, q[1] - (q[1] - p[1]) * t];
      O.quad(m, [u[0], 0.12, u[1]], [v[0], 0.12, v[1]], [v[0], 2.25, v[1]], [u[0], 2.25, u[1]]); O.beam(M.weight, [p[0], 0, p[1]], [p[0], 2.4, p[1]], 0.08);
    });
  });

  // --- the tower crane, up through the east deck just north of the working edge: mast, cab, cat head, jib over the open corner
  { const X = 71.5, Z = 23.5, w = 1.05, a0 = 2.02, top = 27.6, r = rig(S, X, Z, a0), L = r.beam;
    const cs = [[-w, -w], [w, -w], [w, w], [-w, w]];
    S.box(M.dark, X, DECK + 0.02, Z, 3.6, 0.03, 3.6); for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { S.beam(M.timber, [X + a * 1.9, DECK + 0.15, Z + b * 1.9], [X - b * 1.9, DECK + 0.15, Z + a * 1.9], 0.2); S.beam(M.rail, [X + a * 2.2, DECK, Z + b * 2.2], [X + a * 2.2, DECK + 1.15, Z + b * 2.2], 0.1); for (const y of [0.6, 1.1]) S.beam(M.rail, [X + a * 2.2, DECK + y, Z + b * 2.2], [X - b * 2.2, DECK + y, Z + a * 2.2], 0.09); }
    r.box(M.weight, 0, 0, 0, 7, 1.2, 7);
    for (const [f, l] of cs) L(M.crane, [f, 1.2, l], [f, top, l], 0.24);
    for (let y = 1.2, k = 0; y < top - 0.1; y += 2.2, k++) for (let i = 0; i < 4; i++) { const p = cs[i], q = cs[(i + 1) % 4], s = (k + i) % 2; L(M.crane, [p[0], y, p[1]], [q[0], y, q[1]], 0.11); L(M.crane, [(s ? p : q)[0], y, (s ? p : q)[1]], [(s ? q : p)[0], y + 2.2, (s ? q : p)[1]], 0.11); }
    r.box(M.crane, 0, top, 0, 3.4, 0.5, 3.4, true); r.box(M.crane, 0, top + 0.5, 0, 2.2, 1.7, 2.2); r.box(M.white, 1.5, top + 0.3, 1.9, 2.0, 2.2, 1.5, true); r.box(M.glass, 2.52, top + 0.9, 1.9, 0.06, 1.3, 1.3);
    const jy = top + 2.2, H = 38.3, tw = 0.35;
    for (const [f, l] of cs) L(M.crane, [f, jy, l], [f * tw, H, l * tw], 0.18);
    for (let k = 0; k < 4; k++) for (let i = 0; i < 4; i++) { const g = (t) => 1 + (tw - 1) * t, p = cs[i], q = cs[(i + 1) % 4], y = (t) => jy + (H - jy) * t, u = k / 4, v = (k + 1) / 4; L(M.crane, [p[0] * g(u), y(u), p[1] * g(u)], [q[0] * g(v), y(v), q[1] * g(v)], 0.09); }
    r.box(M.crane, 0, H, 0, 1.0, 0.4, 1.0, true);
    // jib: two bottom chords, one top chord, zigzag webs; the first part orange, the rest pale (photo 02)
    const J = 60, n = 30, hh = (f) => 1.75 - 0.75 * f / J;
    for (const l of [-0.8, 0.8]) L(M.jib, [1, jy, l], [J, jy, l], 0.18); L(M.jib, [1, jy + 1.75, 0], [J, jy + hh(J), 0], 0.18);
    for (let i = 0; i < n; i++) { const f0 = 1 + (J - 1) * i / n, f1 = 1 + (J - 1) * (i + 1) / n, fm = (f0 + f1) / 2; for (const l of [-0.8, 0.8]) { L(M.jib, [f0, jy, l], [fm, jy + hh(fm), 0], 0.09); L(M.jib, [fm, jy + hh(fm), 0], [f1, jy, l], 0.09); } L(M.jib, [f0, jy, i % 2 ? 0.8 : -0.8], [f1, jy, i % 2 ? -0.8 : 0.8], 0.08); }
    L(M.dark, [0, H, 0], [35, jy + hh(35), 0], 0.13); L(M.dark, [0, H, 0], [-17.5, jy + 0.3, 0], 0.13);
    for (const l of [-0.9, 0.9]) { L(M.crane, [-1, jy, l], [-22, jy, l], 0.3, 0.45); L(M.rail, [-1, jy + 1.2, l], [-22, jy + 1.2, l], 0.06); for (let f = -2; f >= -22; f -= 2.5) L(M.rail, [f, jy, l], [f, jy + 1.2, l], 0.06); }
    r.box(M.weight, -11, jy + 0.26, 0, 20, 0.04, 1.5); r.box(M.dark, -9, jy + 0.3, 0, 2.2, 1.0, 1.2); r.box(M.dark, -18.4, jy + 0.3, 0, 1.6, 1.6, 1.3);
    for (const f of [-21.2, -20, -18.8]) r.box(M.crane, f, jy - 2.3, 0, 1.1, 2.5, 1.5, true);
    // trolley, falls and hook, with a bundle of forms on the line
    const T = 31; r.box(M.crane, T, jy - 0.55, 0, 2.0, 0.4, 1.9, true); for (const l of [-0.35, 0.35]) L(M.dark, [T, jy - 0.5, l], [T, 18.6, l], 0.06); r.box(M.crane, T, 17.4, 0, 0.7, 1.2, 0.5, true); L(M.dark, [T, 17.4, 0], [T, 15, 0], 0.07);
  }

  // --- the crawler crane on the west half of the field, its lattice boom leaning north
  { const r = rig(S, -22, 14, -1.78), L = r.beam;
    for (const l of [-2.6, 2.6]) { r.box(M.dark, 0, 0.1, l, 8.4, 1.25, 1.15); for (const f of [-3, -1, 1, 3]) r.drum([M.weight], [f, 0.72, l], "l", 1.22, 0.42, 0.42, 6); }
    r.box(M.dark, 0, 0.7, 0, 3.2, 0.87, 4.2); r.box(M.crawler, -1.1, 1.55, 0, 7, 2.1, 3.3, true); r.box(M.glass, 2.0, 1.7, -2.3, 1.9, 2.0, 1.2, true); for (const y of [1.6, 2.45, 3.3]) r.box(M.weight, -5.2, y, 0, 1.4, 0.8, 4.4, true);
    const el = 47 * Math.PI / 180, D = [Math.cos(el), Math.sin(el)], K = [-Math.sin(el), Math.cos(el)], B = 43, foot = [2.2, 2.6], at = (t, k, l) => [foot[0] + D[0] * t + K[0] * k, foot[1] + D[1] * t + K[1] * k, l];
    const hw = (t) => 0.95 * Math.min(1, 0.25 + t / 6, 0.3 + (B - t) / 6), n = 20;
    for (let i = 0; i < n; i++) {
      const t = B * i / n, u = B * (i + 1) / n, g = hw(t), h = hw(u), c = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
      for (let j = 0; j < 4; j++) { const p = c[j], q = c[(j + 1) % 4], s = (i + j) % 2; L(M.crawler, at(t, p[0] * g, p[1] * g), at(u, p[0] * h, p[1] * h), 0.17); L(M.crawler, at(t, (s ? p : q)[0] * g, (s ? p : q)[1] * g), at(u, (s ? q : p)[0] * h, (s ? q : p)[1] * h), 0.09); }
    }
    r.drum([M.crawler], at(B + 0.3, 0, 0), "l", 1.1, 0.7, 0.7, 8);
    for (const l of [-1, 1]) { L(M.crawler, [-3.6, 3.6, l], [-4.4, 9, l * 0.6], 0.2); L(M.crawler, [0.4, 3.6, l], [-4.4, 9, l * 0.6], 0.16); L(M.dark, [-4.4, 9, l * 0.6], at(B - 0.6, 0.4, l * 0.5), 0.08); }
    const tip = at(B + 0.3, 0, 0), hx = tip[0] + 0.7; L(M.dark, [hx, tip[1], 0], [hx, 13, 0], 0.08); r.drum([M.crawler], [hx, 12.6, 0], "l", 0.5, 0.55, 0.55, 8); L(M.dark, [hx, 12.1, 0], [hx, 11.2, 0], 0.14);
  }

  // --- the boom pump and a mixer between the north deck and the fence, the boom over the pour on the north deck
  { const r = rig(S, 6, -HL - 7.5, 0), L = r.beam; r.box(M.dark, 0, 0.75, 0, 11, 0.4, 2.3); cab(r, 5, M.white); wheels(r, [4.6, -1.8, -3.1, -4.4], 1.05); r.box(M.white, -2.2, 1.17, 0, 6.5, 0.9, 2.1); r.box(M.boom, 2.2, 1.17, 0, 1.6, 2.2, 1.6); r.box(M.dark, -6, 0.7, 0, 1.4, 1.2, 1.9);
    for (const [f, l] of [[3.6, -4], [3.6, 3.4], [-4.6, -4], [-4.6, 3.4]]) { L(M.boom, [f - Math.sign(f) * 0.8, 1.0, Math.sign(l)], [f, 0.7, l], 0.3); L(M.boom, [f, 0.12, l], [f, 1.0, l], 0.24); r.box(M.timber, f, 0, l, 1.0, 0.12, 1.0); }
    const h = [0.8, 0.6], at = (t, y, s = 0) => [2.2 + h[0] * t - h[1] * s, y, h[1] * t + h[0] * s], p = [[0, 3.3], [9, 25], [16.5, 15.6], [22.5, 28.5], [28, 13]], wd = [0.75, 0.62, 0.5, 0.36];
    for (let i = 0; i < 4; i++) { L(M.boom, at(...p[i]), at(...p[i + 1]), wd[i] * 0.8, wd[i]); L(M.red, at(p[i][0], p[i][1] + 0.1, 0.55), at(p[i + 1][0], p[i + 1][1] + 0.1, 0.55), 0.18); r.box(M.dark, ...at(p[i][0], p[i][1] - 0.4), 0.8, 0.8, 1.1, true); }
    L(M.dark, at(28, 13), at(28.1, DECK + 0.7), 0.22); }
  mixer(S, -7.5, -HL - 7.8, 0.03); mixer(O, -40, -138, 0.05);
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
