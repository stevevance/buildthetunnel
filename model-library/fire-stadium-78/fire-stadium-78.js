/*
 * The Chicago Fire FC stadium (McDonald's Park) at The 78, 1331 S. Wells St., South Loop: Gensler's 22,000-seat
 * soccer stadium for Related Midwest's 62-acre site between Roosevelt Road, Clark Street and the Chicago River. Broke
 * ground March 3, 2026; opens for the 2028 MLS season. Made for Chicago Cityscape's development map; in the film since 2026-12-04 (the river shot), under construction.
 *
 * Two states (option `state`):
 *   "construction" (the default): the stadium as it stands in early December 2026, after the October 2026 photos and
 *     the club's November update: the lower bowl poured all round, the main concourse deck on concrete columns, the
 *     upper bowl's concrete rakes on the west, north and south, column stubs on the east, no structural steel, no roof,
 *     no brick; one yellow tower crane on the east, a yellow crawler crane on the west, site trailers and the red fence.
 *   "designed": the finished building as drawn in the PD (light "proposed" look): brick facade with glazed bays, the
 *     exposed steel truss and PVC canopy roof, red seats, the pitch and a paved plaza with trees.
 *
 * Coordinates: local metres, x east, y up, z south, round FIRE_STADIUM_78_CENTRE (the middle of the stadium); y = 0 is
 * street grade, 12'-0" Chicago City Datum on the PD elevations (about 180.2 m NAVD88). The stadium is turned 1.12 degrees
 * clockwise (seen from above) to run parallel to Wells Street (OSM). The builder is correct for any origin: the group is
 * placed at the centre's offset from that origin.
 *
 * MEASURED
 *   - The site and its fence line: OSM way 1392247399 ("Chicago Fire Stadium", landuse=construction), which runs from
 *     Wells (west) to LaSalle and the Metra tracks (east), and from the north staging area to 14th Street (south).
 *   - Wells Street's line and skew (OSM 1483965131); the stadium's west face on the property line, 12.8 m east of
 *     Wells' centreline; its south face on 14th Street's north line (PD Exhibit 10-2, ground level plan north).
 *   - From the PD (SO2025-0018863, Plan Commission September 18, 2025, Exhibits 10-1, 10-2, 12-2, 12-3): the outer
 *     brick walls about 175 m (east-west) by 200 m (north-south), +-5 m (scaled: 1"=200' plan, 1"=~50' elevations;
 *     the plan reads 220 m north-south, the east elevation 192-199 m); grade 12'-0", brick parapet 87'-6" (23.0 m above
 *     grade), top of the steel truss and PVC canopy 113'-6" (30.9 m); pitch long axis north-south; a square-cornered
 *     rectangular canopy ring over all four stands (axonometrics).
 * ASSUMED
 *   - The bowl: pitch 105 x 68 m in a 120 x 80 m field; lower bowl 22 rows (0.85 m treads, 0.38 m risers) to a main
 *     concourse at 9.6 m; upper bowl 16 rows (0.8 / 0.52) from 15.5 to 23.8 m over a 13 m soffit; the canopy's opening
 *     92 x 128 m, its underside at 27.5 m, its overhang 3 m. Corner radii of the bowl.
 *   - December 2026 state: which sides of the upper bowl are poured (the August report named the west side, south end and
 *     northwest corner; October showed the east side moving south). Crane positions, heights and jib directions.
 *   - Facade bays (10.5 m, alternating glazed and masonry infill), colours, red display panels without their signs, the
 *     north video board, plaza trees. No logos or names are drawn.
 *   - Left out: the Phase 1 parking garage, surface parking and ride-share lot north and south of the stadium, the
 *     riverfront activation west of Wells, and every later phase of The 78.
 *
 * Sources: model-library/fire-stadium-78/fire-stadium-78.md. Construction state: 8,724 triangles, 11 materials; designed: 10,588
 * triangles, 16 materials; one mesh per material and frame; two canvas textures (facade 1024 px, pitch 1024 x 683) in
 * the designed state only.
 */
export const FIRE_STADIUM_78_CENTRE = [-87.63218, 41.86463];
const KX = 111320 * Math.cos(FIRE_STADIUM_78_CENTRE[1] * Math.PI / 180), KZ = 111070;
const ROT = 0.0196;                                   // radians; the stadium's turn to Wells Street's line
const HW = 87.5, HL = 100;                            // half the outer brick walls, east-west and north-south
const A0 = 40, B0 = 60, R0 = 8;                       // the field inside the pitch wall: half-sizes and corner radius
const PARAPET = 23.0, ROOF_TOP = 30.9, ROOF_UNDER = 27.5, DECK = 9.6;
// The fence line, from OSM 1392247399, in local metres round the centre (unrotated)
const SITE = [[111.6, -87.4], [116.8, -61.9], [121.0, -27.9], [122.4, 2.3], [123.9, 100.0], [-85.5, 104.5], [-91.5, -168.1],
  [85.3, -170.5], [92.9, -146.7], [105.0, -109.5]];

const toLonLat = ([x, z]) => [FIRE_STADIUM_78_CENTRE[0] + x / KX, FIRE_STADIUM_78_CENTRE[1] - z / KZ];
// [W, S, E, N] of everything drawn: the fence line, and the designed canopy's corners (3 m past the walls, turned)
export const FIRE_STADIUM_78_BBOX = (() => {
  const c = Math.cos(ROT), s = Math.sin(ROT);
  const roof = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => { const x = a * (HW + 3), z = b * (HL + 3); return [x * c + z * s, -x * s + z * c]; });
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
  else Object.assign(M, {
    rail: mat("fs-rail", 0xe3b51c, { roughness: 0.7 }),
    crane: mat("fs-crane", 0xe7b416, { roughness: 0.7 }),
    craneDark: mat("fs-crane-dark", 0x38393b, { roughness: 0.7 }),
    weight: mat("fs-counterweight", 0x8d8a84),
    dirt: mat("fs-dirt", 0x8a7254),
    gravel: mat("fs-gravel", 0x9d958a),
    fence: mat("fs-fence", 0xc8262c, { roughness: 0.8 }),
    trailer: mat("fs-trailer", 0xe9e7e2),
    shoring: mat("fs-shoring", 0x2e2f31, { roughness: 0.8 }),
  });
  const S = makeAcc(), O = makeAcc();               // S: the stadium (turned to Wells); O: the site (unturned)

  // --- the lower bowl: field wall, 22 rows, concourse level, back wall
  const lower = [[0, 0, M.concrete]];
  { let d = 0, y = 1.2; lower.push([0, y, designed ? M.seat : M.concrete]);
    for (let i = 0; i < 22; i++) { d += 0.85; lower.push([d, y, M.concrete]); y += 0.38; lower.push([d, y, i < 21 ? (designed ? M.seat : M.concrete) : M.concrete]); }
    lower[lower.length - 1][2] = M.concrete; lower.push([d, 0, null]); }
  // the last tread runs flat into the concourse deck: replace its top with the deck level
  const LOWER_BACK = 22 * 0.85;                                               // 18.7
  sweep(S, lower, ALL, M.concrete);

  // --- the main concourse deck, from the bowl's back to the outer walls
  const deckShape = new THREE.Shape([new THREE.Vector2(-HW, -HL), new THREE.Vector2(HW, -HL), new THREE.Vector2(HW, HL), new THREE.Vector2(-HW, HL)]);
  deckShape.holes.push(new THREE.Path(pathShape(THREE, LOWER_BACK - 0.2, true)));
  S.slab(THREE, M.concrete, deckShape, DECK, 0.5);

  // --- the upper bowl: front fascia, 16 rows, back wall, soffit
  const U0 = 21, UPPER_SOFFIT = 13;
  const upper = [[U0, UPPER_SOFFIT, M.concrete]];
  { let d = U0, y = 15.5; upper.push([d, y, designed ? M.seat : M.concrete]);
    for (let i = 0; i < 16; i++) { d += 0.8; upper.push([d, y, M.concrete]); y += 0.52; upper.push([d, y, designed ? M.seat : M.concrete]); }
    upper[upper.length - 1][2] = M.concrete; upper.push([d, UPPER_SOFFIT, M.concrete]); }
  const U1 = U0 + 16 * 0.8;                                                    // 33.8
  const UPPER_TOP = 15.5 + 16 * 0.52;                                          // 23.82
  const UPPER_SEGS = designed ? ALL : new Set();                              // no rakes poured yet in December 2026
  if (designed) sweep(S, upper, UPPER_SEGS, M.concrete);

  // --- columns: under the concourse deck (outer line, a middle line on the long sides), under the upper bowl
  const col = (m, x, z, y0, y1, w = 0.9) => S.box(m, x, y0, z, w, y1 - y0, w);
  if (!designed) {
    for (let z = -HL + 0.8; z <= HL - 0.7; z += 8.9) for (const sx of [-1, 1]) { col(M.column, sx * (HW - 0.8), z, 0, DECK - 0.5); col(M.column, sx * (HW - 15), z, 0, DECK - 0.5); }
    for (let x = -HW + 9.65; x <= HW - 9; x += 8.75) for (const sz of [-1, 1]) col(M.column, x, sz * (HL - 0.8), 0, DECK - 0.5);
    // the upper bowl's columns, standing on the deck where work began (west, north, south), ahead of the rakes
    const up = new Set(["W", "NW", "N", "SW", "S"]);
    for (const d of [U0 + 0.6, U1 - 0.6]) for (const [x, z] of along(d, 8.5, up)) col(M.column, x, z, DECK, 14.5, 0.8);
    // shoring towers still under the newest deck pours, east and southeast (October 2026 photos)
    for (const d of [LOWER_BACK + 4, LOWER_BACK + 11]) for (const [x, z] of along(d, 3.2, new Set(["NE", "E", "SE"]))) S.box(M.shoring, x, 0, z, 1.5, DECK - 0.5, 1.5);
  }
  for (const d of [U0 + 0.6, U1 - 0.6]) for (const [x, z] of along(d, 8.5, UPPER_SEGS)) col(M.column, x, z, DECK, UPPER_SOFFIT, 0.8);

  // --- the field
  const field = new THREE.Shape(pathShape(THREE, 0));
  if (designed) {
    S.slab(THREE, M.turf, field, 0.04);
    // the pitch's 120 x 80 m texture, u along z (north to south)
    S.quad(M.pitch, [-40, 0.07, -60], [40, 0.07, -60], [40, 0.07, 60], [-40, 0.07, 60], [[0, 1], [0, 0], [1, 0], [1, 1]]);
  } else S.slab(THREE, M.dirt, field, 0.05);

  if (designed) {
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
      S.beam(M.steel, P(0, PARAPET + 0.3), P(1, PARAPET + 0.3), 0.6);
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
  } else {
    // yellow guard rails along the concourse deck's edge and the top of the poured upper bowl
    const rail = (pts, y0) => { for (let i = 0; i < pts.length - 1; i++) { const a = pts[i], b = pts[i + 1]; S.quad(M.rail, [a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y0 + 1.1, b[1]], [a[0], y0 + 1.1, a[1]]); } };
    rail([[-HW, -HL], [HW, -HL], [HW, HL], [-HW, HL], [-HW, -HL]], DECK);
  }

  // ---------- the site: ground inside the fence line (the stadium's footprint cut out), fence, trailers, cranes
  const c = Math.cos(ROT), s = Math.sin(ROT), turn = ([x, z]) => [x * c + z * s, -x * s + z * c];
  const ground = new THREE.Shape(SITE.map(([x, z]) => new THREE.Vector2(x, z)));
  ground.holes.push(new THREE.Path([[-HW, -HL], [-HW, HL], [HW, HL], [HW, -HL]].map((p) => { const [x, z] = turn(p); return new THREE.Vector2(x, z); })));
  O.slab(THREE, designed ? M.paving : M.gravel, ground, 0.03);
  if (designed) {
    // plaza trees: the north plaza's two rows and a row along the south face
    const tree = (x, z, k) => {
      const h = 6 + (k * 37 % 5) * 0.4, r = 1.9 + (k * 53 % 3) * 0.25;
      O.box(M.trunk, x, 0, z, 0.35, h * 0.45, 0.35);
      const cy = h * 0.62, P = [[x, cy + r, z], [x + r, cy, z], [x, cy, z + r], [x - r, cy, z], [x, cy, z - r], [x, cy - r * 0.8, z]];
      for (const [i, j] of [[1, 2], [2, 3], [3, 4], [4, 1]]) { O.tri(M.crown, P[0], P[i], P[j]); O.tri(M.crown, P[5], P[j], P[i]); }
    };
    let k = 0;
    for (const z of [-112, -158]) for (let x = -72; x <= 78; x += 12.5) tree(x, z, k++);
  } else {
    for (let i = 0; i < SITE.length; i++) {
      const a = SITE[i], b = SITE[(i + 1) % SITE.length];
      O.quad(M.fence, [a[0], 0, a[1]], [b[0], 0, b[1]], [b[0], 2.4, b[1]], [a[0], 2.4, a[1]]);
    }
    for (const [x, z] of [[-62, -150], [-62, -140], [-62, -130]]) O.box(M.trailer, x, 0, z, 18, 3.4, 3.6);
    for (const [x, z] of [[-35, -152], [-28, -152]]) O.box(M.shoring, x, 0, z, 5, 1.2, 9);          // stacked forms and rebar
  }
  if (!designed) {
    // the tower crane on the east side: mast, slewing unit, cat head, jib west over the stadium, counter-jib with weights
    const TX = 100, TZ = 6, TOP = 52, m = 1.9;
    const corners = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => [TX + a * m / 2, TZ + b * m / 2]);
    for (const [x, z] of corners) O.beam(M.crane, [x, 0, z], [x, TOP, z], 0.22);
    for (let y = 0; y < TOP; y += 2.6) for (let i = 0; i < 4; i++) {
      const a = corners[i], b = corners[(i + 1) % 4];
      O.beam(M.crane, [a[0], y, a[1]], [b[0], y + 2.6, b[1]], 0.1);
    }
    O.box(M.crane, TX, TOP, TZ, 2.6, 2.2, 2.6, true);
    O.box(M.craneDark, TX - 0.4, TOP + 0.4, TZ + 1.9, 2.2, 2.2, 1.6, true);               // the cab
    O.beam(M.crane, [TX, TOP + 2.2, TZ], [TX, TOP + 9, TZ], 0.5);                          // cat head
    const J0 = TX - 1.3, J1 = TX - 62, JY = TOP + 2.2, jh = 1.6;
    for (const dz of [-0.8, 0.8]) O.beam(M.crane, [J0, JY, TZ + dz], [J1, JY, TZ + dz], 0.2);
    O.beam(M.crane, [J0, JY + jh, TZ], [J1, JY + jh * 0.5, TZ], 0.2);
    for (let x = J0; x > J1 + 2.5; x -= 2.5) for (const dz of [-0.8, 0.8]) O.beam(M.crane, [x, JY, TZ + dz], [x - 2.5, JY + jh * (1 - 0.5 * (J0 - x + 2.5) / (J0 - J1)), TZ], 0.08);
    O.beam(M.craneDark, [TX, TOP + 9, TZ], [TX - 40, JY + jh, TZ], 0.06);                // pendant ties
    O.beam(M.craneDark, [TX, TOP + 9, TZ], [TX + 18, JY + 1, TZ], 0.06);
    for (const dz of [-0.9, 0.9]) O.beam(M.crane, [TX + 1.3, JY, TZ + dz], [TX + 19, JY, TZ + dz], 0.3);
    O.box(M.weight, TX + 16.5, JY - 2.2, TZ, 3.2, 2.6, 2.4, true);
    O.beam(M.craneDark, [TX - 34, JY, TZ], [TX - 34, 19, TZ], 0.06);                      // hoist line and hook
    O.box(M.craneDark, TX - 34, 18, TZ, 0.8, 1.2, 0.5, true);
    // two concrete boom pumps (white booms folded in an M, as in the October photos): one on the field reaching the
    // east deck, one in the north staging area reaching the north deck
    const pump = (x, z, dx, dz, reach) => {
      const ux = dx, uz = dz, P = (t, y) => [x + ux * t, y, z + uz * t];
      O.box(M.craneDark, x - ux * 3, 0, z - uz * 3, Math.abs(ux) * 11 + Math.abs(uz) * 2.5, 1.4, Math.abs(uz) * 11 + Math.abs(ux) * 2.5);
      O.box(M.trailer, x - ux * 8, 0, z - uz * 8, 2.5, 3.0, 2.5);
      const pts = [P(0, 3.6), P(reach * 0.22, 22), P(reach * 0.45, 13), P(reach * 0.72, 24), P(reach, 15)];
      for (let i = 0; i < pts.length - 1; i++) O.beam(M.trailer, pts[i], pts[i + 1], 0.55, 0.7);
      O.beam(M.craneDark, pts[4], [pts[4][0], DECK + 1.5, pts[4][2]], 0.25);
    };
    pump(28, 25, 1, 0, 40);
    pump(10, -128, 0, 1, 42);
    // the crawler crane on the west half of the field, its lattice boom leaning west over the west stands
    const CX = -22, CZ = -8;
    for (const dz of [-2.6, 2.6]) O.box(M.craneDark, CX, 0, CZ + dz, 8.5, 1.3, 1.2);
    O.box(M.crane, CX + 0.5, 1.3, CZ, 7, 3.2, 4.2);
    O.box(M.craneDark, CX - 2.3, 1.6, CZ - 1.5, 1.8, 2.6, 1.2);                          // the cab
    O.box(M.weight, CX + 4.4, 1.6, CZ, 1.6, 2.6, 4.0);
    const bl = 50, el = 64 * Math.PI / 180, B0p = [CX - 2.5, 3, CZ], dir = [-Math.cos(el), Math.sin(el), 0];
    const B1p = B0p.map((v, i) => v + dir[i] * bl);
    for (const dz of [-0.75, 0.75]) for (const dy of [-0.75, 0.75]) O.beam(M.crane, [B0p[0], B0p[1] + dy, B0p[2] + dz], [B1p[0], B1p[1] + dy, B1p[2] + dz], 0.14);
    for (let t = 0; t < bl - 2.4; t += 2.4) {
      const a = B0p.map((v, i) => v + dir[i] * t), b = B0p.map((v, i) => v + dir[i] * (t + 2.4));
      O.beam(M.crane, [a[0], a[1] - 0.75, a[2] - 0.75], [b[0], b[1] + 0.75, b[2] + 0.75], 0.08);
      O.beam(M.crane, [a[0], a[1] + 0.75, a[2] - 0.75], [b[0], b[1] - 0.75, b[2] + 0.75], 0.08);
    }
    O.beam(M.craneDark, [CX + 3.5, 4.5, CZ], B1p, 0.07);                                   // pendant
    O.beam(M.craneDark, B1p, [B1p[0], 24, B1p[2]], 0.06);                                  // hoist line, over the west upper bowl
    O.box(M.craneDark, B1p[0], 23, B1p[2], 0.8, 1.1, 0.6, true);
  }

  // ---------- assemble: one mesh per material and frame
  const group = new THREE.Group(); group.name = "fire-stadium-78";
  const inner = new THREE.Group(); inner.name = "fire-stadium-78-stadium"; inner.rotation.y = ROT;
  const site = new THREE.Group(); site.name = "fire-stadium-78-site";
  group.add(site, inner);
  for (const [acc, parent] of [[S, inner], [O, site]]) for (const [m, b] of acc.bins) {
    if (!b.p.length) continue;
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(b.p, 3));
    if (b.uv.length) g.setAttribute("uv", new THREE.Float32BufferAttribute(b.uv, 2));
    g.computeVertexNormals();
    const mesh = new THREE.Mesh(g, m); mesh.name = m.name; parent.add(mesh);
  }
  const [ox, oz] = offset(origin);
  group.position.set(ox, 0, oz);
  group.userData = { centre: FIRE_STADIUM_78_CENTRE, bbox: FIRE_STADIUM_78_BBOX, state: designed ? "designed" : "construction" };
  return group;
}
