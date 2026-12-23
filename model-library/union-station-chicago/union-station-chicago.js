/*
 * Chicago Union Station, 210 S. Canal St.: the headhouse (Graham, Anderson, Probst & White, 1925), the block between
 * Canal, Clinton, Adams and Jackson, as it stands after the 2020s renovations (no added floors were built; the LiDAR of
 * spring 2022 shows today's roof), with the Great Hall's barrel-vaulted skylight in the light well. East of Canal: the
 * low 1969-71 concourse building under 222 S. Riverside Plaza (the original concourse was demolished in 1969), and the
 * platform canopies over the south tracks between Jackson Blvd and Van Buren St. The tracks lie about 7.5 m below the
 * streets; north of Adams and under the plaza they are decked over, so no canopies show there from above.
 *
 * Measured (2022 Cook County LiDAR, ISGS DSM and DTM: model-library/union-station-chicago/refs/lidar-grid.py, heights above the
 * ground beside the building, 182.7 m NAVD88 on Clinton, 184.5 m on Canal; the model's y = 0 is 183.6 m):
 *   - The footprint: OpenStreetMap ("Chicago Union Station", city-wide.js i = 1250), 93 x 115.5 m, turned 1.35 degrees
 *     from north; the LiDAR's plateau matches it to about a metre.
 *   - The base all round, 18 m; its corners 21-23 m; on Canal only 6 m deep (the colonnade), elsewhere 11-14 m deep.
 *   - The office block above it, 40 m, 73 m (east-west) by 90 m, set back as above.
 *   - The light well, 33 m by 59 m, and in it the Great Hall's skylight: a barrel vault running north-south, springing
 *     at 26 m and 34 m across, its crown 33 m; gutters either side down to about 10 m.
 *   - Two penthouses on the roof at the light well's ends, 44-48 m.
 *   - The concourse building east of Canal along Jackson, 84 x 36 m, 22 m; 222 S. Riverside Plaza north of it, 64 x 48 m,
 *     139 m; 300 S. Riverside Plaza, 42 x 108 m, 85-98 m; the canopies between Canal and 300 S. Riverside, Jackson to
 *     Van Buren, 1-4 m above the street with the track pits (7.5 m down) between them.
 * From photos (model-library/union-station-chicago/union-station-chicago.md): the Canal St colonnade of giant Doric columns under an
 *   entablature, pilasters and two tiers of windows on the base's other faces, the arched corner doorways, the office
 *   block's row of arched windows over the base's cornice and its four rows of square windows under a cornice and attic.
 * Assumed: the number and size of the columns (17, about 2 m across), the window spacing and sizes, the canopies' number
 *   (six), widths and posts, the concourse's and towers' facades, the penthouses' shapes, all colours.
 * Left out: the "UNION STATION" lettering, the clock, the Great Hall's interior, the Adams St and Canal St entrances'
 *   canopies, the decks and buildings over the north tracks (10 and 120 S. Riverside), BMO Tower (320 S. Canal, OSM's).
 *
 * Sources: model-library/union-station-chicago/union-station-chicago.md. Generator scripts: model-library/union-station-chicago/refs/.
 * Counts: 19,488 triangles, 17 materials (with the towers and canopies on); builds in about 70 ms (SwiftShader).
 *
 * Coordinates are local metres, y up: x = (lon - lon0) * 111320 * cos(lat0), z = (lat0 - lat) * 111070. The headhouse
 * has its own frame: u across it toward Canal St (east), v along it toward Jackson Blvd (south).
 */
const FILM_ORIGIN = [-87.620063, 41.863968];
export const UNION_STATION_CHICAGO_CENTRE = [-87.640416, 41.878664];                 // the headhouse's middle
export const UNION_STATION_CHICAGO_BBOX = [-87.64137, 41.87686, -87.63807, 41.87947]; // west, south, east, north

const TURN = 1.35 * Math.PI / 180;
const AX = [Math.sin(TURN), Math.cos(TURN)];        // v, toward Jackson, as [x, z]
const CX = [Math.cos(TURN), -Math.sin(TURN)];       // u, toward Canal
const HW = 46.5, HL = 57.7;                          // the headhouse's half width (u) and half length (v)
const BASE = 17.4, CORNER = 21.4, OFFICE = 39.3;
const OB = [-31.5, 41.5, -46.7, 43.3];               // the office block: u0, u1, v0, v1
const WELL = [-10.5, 22.5, -30.7, 28.3];             // the light well
const VAULT = { spring: 25.1, crown: 32.1, u0: -8.8, u1: 20.8 };
const CANAL_DEPTH = 6;                               // the colonnade's depth on Canal
// in the film's own frame (x east, z south; local metres from FILM_ORIGIN), measured from the LiDAR grid
const CONCOURSE = [-1608, -1524, -1608, -1572, 19.5];
const T222 = [-1600, -1536, -1662, -1614, 136.5];
const T300 = [-1552, -1510, -1554, -1446, 93];
const ADAMS_ENTRANCE = [-1557, -1542, -1680, -1673, 5.5];
const CANOPIES = { x0: -1607, x1: -1556, z0: -1559, z1: -1447, n: 6, w: 5.6, y: 1.3 };
const TRACK = -7.5;

function shift(origin) {                             // the film frame's origin in `origin`'s frame
  const KX = 111320 * Math.cos(origin[1] * Math.PI / 180);
  return [(FILM_ORIGIN[0] - origin[0]) * KX, (origin[1] - FILM_ORIGIN[1]) * 111070];
}
function centreAt(origin) {
  const KX = 111320 * Math.cos(origin[1] * Math.PI / 180);
  return [(UNION_STATION_CHICAGO_CENTRE[0] - origin[0]) * KX, (origin[1] - UNION_STATION_CHICAGO_CENTRE[1]) * 111070];
}
const r2 = (p) => [+p[0].toFixed(2), +p[1].toFixed(2)];
function headRing(origin, u0, v0, u1, v1) {
  const [ox, oz] = centreAt(origin);
  const P = (u, v) => r2([ox + u * CX[0] + v * AX[0], oz + u * CX[1] + v * AX[1]]);
  const r = [P(u0, v0), P(u1, v0), P(u1, v1), P(u0, v1)].flat();
  return [...r, r[0], r[1]];
}
function gridRing(origin, x0, x1, z0, z1) {
  const [sx, sz] = shift(origin);
  const r = [[x0, z0], [x1, z0], [x1, z1], [x0, z1]].map(([x, z]) => r2([x + sx, z + sz])).flat();
  return [...r, r[0], r[1]];
}
// The ground the model stands on, for clearing the city layer's buildings and trees: the headhouse and its sidewalk
// strip on Canal (city-wide.js i = 1250 and 33623), and the concourse, plaza and south canopies from Canal St's east curb
// to the river, Adams St to 10 m short of Van Buren St (the old post office's block is not in it).
export function unionStationChicagoSite(origin = FILM_ORIGIN) {
  return [headRing(origin, -HW - 0.5, -HL - 0.5, HW + 5, HL + 0.5), gridRing(origin, -1612, -1505, -1700, -1440)];
}
// The modeled buildings' footprints (the headhouse, the concourse, the Adams St entrance, then the two towers)
export function unionStationChicagoFootprints(origin = UNION_STATION_CHICAGO_CENTRE) {
  return [headRing(origin, -HW, -HL, HW, HL), ...[CONCOURSE, ADAMS_ENTRANCE, T222, T300].map((b) => gridRing(origin, b[0], b[1], b[2], b[3]))];
}

// towers: plain massings of 222 and 300 S. Riverside Plaza (the city layer has neither); canopies: the south train shed
export function buildUnionStationChicago({ THREE, origin = FILM_ORIGIN, towers = true, canopies = true } = {}) {
  const root = new THREE.Group();
  root.name = "union-station-chicago";
  const [ox, oz] = centreAt(origin), [sx, sz] = shift(origin);
  const H = new THREE.Matrix4().makeBasis(new THREE.Vector3(CX[0], 0, CX[1]), new THREE.Vector3(0, 1, 0), new THREE.Vector3(AX[0], 0, AX[1])).setPosition(ox, 0, oz);
  const G = new THREE.Matrix4().makeTranslation(sx, 0, sz);

  const mat = (name, color, roughness = 0.9, metalness = 0, extra = {}) => Object.assign(new THREE.MeshStandardMaterial({ color, roughness, metalness, ...extra }), { name: `usc-${name}` });
  const stone = mat("limestone", 0xb9b09c), stoneDark = mat("limestone-shade", 0x9d9482), glass = mat("window", 0x2a2f35, 0.55, 0.1);
  const roof = mat("roof", 0x6f6c66, 0.95), sky = mat("skylight", 0x8fa3ad, 0.5, 0.15, { side: THREE.DoubleSide }), rib = mat("skylight-rib", 0x3c4146, 0.6, 0.2);
  const mech = mat("penthouse", 0x8a867d, 0.9), bronze = mat("concourse-bronze", 0x3b3631, 0.7, 0.15), cglass = mat("concourse-glass", 0x34404a, 0.5, 0.15);
  const canopy = mat("canopy", 0x5d6266, 0.8, 0.15), post = mat("canopy-post", 0x2f3235, 0.7, 0.2), pit = mat("track-pit", 0x2c2a27, 1);
  const t222 = mat("222-riverside", 0xd8d4ca, 0.85), t222w = mat("222-riverside-glass", 0x3a4148, 0.55, 0.1), t300 = mat("300-riverside", 0x3d4a55, 0.55, 0.2);
  const t300b = mat("300-riverside-band", 0x6b747a, 0.6, 0.15), door = mat("door", 0x24211e, 0.8);

  const merged = new Map(), instanced = [];
  const put = (m, g, F, x, y, z) => {
    const n = (g.index ? g.toNonIndexed() : g).translate(x, y, z).applyMatrix4(F);
    if (!merged.has(m)) merged.set(m, []);
    merged.get(m).push(n);
  };
  const boxF = (F) => (m, a0, a1, y0, y1, b0, b1) => put(m, new THREE.BoxGeometry(a1 - a0, y1 - y0, b1 - b0), F, (a0 + a1) / 2, (y0 + y1) / 2, (b0 + b1) / 2);
  const box = boxF(H), gbox = boxF(G);
  const UNIT = { box: new THREE.BoxGeometry(1, 1, 1), col: new THREE.CylinderGeometry(0.86, 1, 1, 16) };
  const T = new THREE.Matrix4(), S = new THREE.Matrix4();
  const inst = (F, shape, m, x, y, z, ax, ay, az) => {
    let set = instanced.find((i) => i.shape === shape && i.m === m);
    if (!set) instanced.push(set = { shape, m, list: [] });
    set.list.push(F.clone().multiply(T.makeTranslation(x, y, z)).multiply(S.makeScale(ax, ay, az)));
  };
  const ibox = (m, u0, u1, y0, y1, v0, v1, F = H) => inst(F, "box", m, (u0 + u1) / 2, (y0 + y1) / 2, (v0 + v1) / 2, u1 - u0, y1 - y0, v1 - v0);
  // a window (or anything thin) on a vertical face: along s (centre c, width w), out from the face at `at` by d
  const onFace = (m, axis, at, sign, c, w, y0, y1, d = 0.08, F = H) => {
    if (axis === "u") ibox(m, at - (sign < 0 ? d : 0), at + (sign > 0 ? d : 0), y0, y1, c - w / 2, c + w / 2, F);
    else ibox(m, c - w / 2, c + w / 2, y0, y1, at - (sign < 0 ? d : 0), at + (sign > 0 ? d : 0), F);
  };
  const along = (a, b, step) => { const n = Math.max(1, Math.round((b - a) / step)), q = (b - a) / n; return Array.from({ length: n }, (_, i) => a + q * (i + 0.5)); };

  /* ---- the headhouse ---- */
  const EAST = HW - CANAL_DEPTH + 2.2;               // the wall behind the colonnade
  // the base: the solid block, its plinth, cornice and parapet; the corners raised
  box(stone, -HW, EAST, 0, BASE - 0.05, -HL, HL);                                    // (its top just under the cornice's, not in its plane)
  box(stoneDark, -HW - 0.3, EAST + 0.3, 0, 1.6, -HL - 0.3, HL + 0.3);                // the granite plinth
  box(stoneDark, -HW - 0.6, HW + 0.6, BASE - 1.0, BASE, -HL - 0.6, HL + 0.6);         // the cornice (over the colonnade too)
  box(stone, -HW - 0.6, HW + 0.6, BASE - 3.6, BASE - 1.0, -HL - 0.2, HL + 0.2);       // the entablature (UNION STATION)
  box(roof, -HW + 0.4, HW + 0.2, BASE, BASE + 0.1, -HL + 0.4, HL - 0.4);
  for (const [cu, cv] of [[-1, -1], [-1, 1], [1, -1], [1, 1]]) {
    const u0 = cu < 0 ? -HW - 0.3 : HW - 9, u1 = cu < 0 ? -HW + 9 : HW + 0.6, v0 = cv < 0 ? -HL - 0.6 : HL - 9, v1 = cv < 0 ? -HL + 9 : HL + 0.6;
    box(stone, u0, u1, BASE, CORNER, v0, v1);
    box(stoneDark, u0 - 0.2, u1 + 0.2, CORNER, CORNER + 0.5, v0 - 0.2, v1 + 0.2);
  }
  // the Canal St colonnade: giant columns on a podium, under the entablature
  box(stoneDark, EAST, HW + 0.4, 0, 1.6, -HL + 9, HL - 9);
  const COLS = along(-HL + 9.5, HL - 9.5, 5.8);
  for (const v of COLS) inst(H, "col", stone, HW - 1.4, (1.6 + BASE - 3.6) / 2, v, 1.0, BASE - 5.2, 1.0);
  box(stone, HW - 9, HW + 0.6, 1.6, BASE - 3.6, -HL - 0.3, -HL + 9);                 // the corner piers either end
  box(stone, HW - 9, HW + 0.6, 1.6, BASE - 3.6, HL - 9, HL + 0.3);
  for (let i = 0; i < COLS.length - 1; i++) {                                         // doors and windows behind the columns
    const c = (COLS[i] + COLS[i + 1]) / 2;
    onFace(door, "u", EAST, 1, c, 2.6, 1.6, 6.2);
    onFace(glass, "u", EAST, 1, c, 2.2, 8.0, 12.2);
  }
  // the other faces of the base: pilasters, with two tiers of windows between them; arched doors at the corners
  const baseFace = (axis, at, sign, s0, s1) => {
    const bays = along(s0, s1, 4.4);
    for (const c of bays) {
      onFace(glass, axis, at, sign, c, 1.6, 3.0, 5.2);
      onFace(glass, axis, at, sign, c, 1.9, 7.4, 12.0);
    }
    const q = (s1 - s0) / bays.length;
    for (let k = 0; k <= bays.length; k++) onFace(stone, axis, at, sign, s0 + k * q, 1.1, 1.6, BASE - 3.6, 0.45);
  };
  baseFace("u", -HW, -1, -HL + 9, HL - 9);
  baseFace("v", -HL, -1, -HW + 9, HW - 9);
  baseFace("v", HL, 1, -HW + 9, HW - 9);
  for (const [axis, at, sign, c] of [["v", -HL, -1, -HW + 4.5], ["v", HL, 1, -HW + 4.5], ["v", -HL, -1, HW - 4.5], ["v", HL, 1, HW - 4.5], ["u", -HW, -1, 0]]) {
    onFace(door, axis, at, sign, c, 3.4, 1.6, 7.5);
    onFace(glass, axis, at, sign, c, 3.0, 7.5, 9.0);                                  // (the arch's fanlight, as a square)
  }

  // the office block, as four wings round the light well; a cornice and attic; windows on every face
  const [U0, U1, V0, V1] = OB, [W0, W1, Y0, Y1] = WELL;
  for (const [a0, a1, b0, b1] of [[U0, W0, V0, V1], [W1, U1, V0, V1], [W0, W1, V0, Y0], [W0, W1, Y1, V1]]) {
    box(stone, a0, a1, BASE, OFFICE - 2.4, b0, b1);
    box(stoneDark, a0 - 0.5, a1 + 0.5, OFFICE - 2.4, OFFICE - 1.8, b0 - 0.5, b1 + 0.5);   // the cornice
    box(stone, a0 + 0.3, a1 - 0.3, OFFICE - 1.8, OFFICE, b0 + 0.3, b1 - 0.3);             // the attic
    box(roof, a0 + 0.6, a1 - 0.6, OFFICE, OFFICE + 0.08, b0 + 0.6, b1 - 0.6);
  }
  const officeFace = (axis, at, sign, s0, s1, outer) => {
    for (const c of along(s0, s1, 3.6)) {
      if (outer) onFace(glass, axis, at, sign, c, 1.7, BASE + 1.4, BASE + 4.2);       // the arched row, over the cornice
      for (let r = 0; r < 4; r++) onFace(glass, axis, at, sign, c, 1.5, BASE + 5.6 + r * 3.6, BASE + 7.7 + r * 3.6);
      onFace(glass, axis, at, sign, c, 1.2, OFFICE - 1.6, OFFICE - 0.4);               // the attic's small windows
    }
  };
  officeFace("u", U0, -1, V0 + 1, V1 - 1, true);
  officeFace("u", U1, 1, V0 + 1, V1 - 1, true);
  officeFace("v", V0, -1, U0 + 1, U1 - 1, true);
  officeFace("v", V1, 1, U0 + 1, U1 - 1, true);
  officeFace("u", W0, 1, Y0 + 1, Y1 - 1, false);                                      // the light well's walls
  officeFace("u", W1, -1, Y0 + 1, Y1 - 1, false);
  officeFace("v", Y0, 1, W0 + 1, W1 - 1, false);
  officeFace("v", Y1, -1, W0 + 1, W1 - 1, false);
  // the light well's floor (the Great Hall's roof round the vault: its gutters) and the vault itself
  box(roof, W0, W1, BASE, VAULT.spring - 2.4, Y0, Y1);
  box(stoneDark, W0, VAULT.u0, VAULT.spring - 2.4, VAULT.spring - 0.2, Y0, Y1);        // the vault's side walls
  box(stoneDark, VAULT.u1, W1, VAULT.spring - 2.4, VAULT.spring - 0.2, Y0, Y1);
  box(roof, W0 + 0.2, VAULT.u0 - 0.2, VAULT.spring - 0.2, VAULT.spring - 0.1, Y0 + 0.2, Y1 - 0.2);
  box(roof, VAULT.u1 + 0.2, W1 - 0.2, VAULT.spring - 0.2, VAULT.spring - 0.1, Y0 + 0.2, Y1 - 0.2);
  {
    const c = (VAULT.u1 - VAULT.u0) / 2, h = VAULT.crown - VAULT.spring, R = (c * c + h * h) / (2 * h), yc = VAULT.crown - R;
    const half = Math.asin(c / R), uc = (VAULT.u0 + VAULT.u1) / 2, len = Y1 - Y0 - 1.0;
    // a cylinder's arc about its y axis, turned so its axis runs along v: theta 0 at the crown
    const shell = new THREE.CylinderGeometry(R, R, len, 24, 1, true, -half, 2 * half).rotateX(-Math.PI / 2);
    put(sky, shell, H, uc, yc, (Y0 + Y1) / 2);
    // the gable ends: segments of the circle, in stone
    const seg = new THREE.Shape();
    seg.moveTo(-c, 0);
    for (let i = 0; i <= 24; i++) { const a = -half + (2 * half * i) / 24; seg.lineTo(R * Math.sin(a), R * Math.cos(a) - (R - h)); }
    seg.lineTo(c, 0);
    for (const [v, s] of [[Y0 + 0.5, -1], [Y1 - 0.5, 1]]) {
      const g = new THREE.ExtrudeGeometry(seg, { depth: 0.6, bevelEnabled: false, curveSegments: 1 });
      put(stoneDark, g.translate(0, 0, s > 0 ? 0 : -0.6), H, uc, VAULT.spring, v);
    }
    // the ribs, across the vault every 3 m, and three purlins along it
    const arc = new THREE.TorusGeometry(R + 0.12, 0.14, 4, 20, 2 * half).rotateZ(Math.PI / 2 - half);
    for (let v = Y0 + 2; v < Y1 - 1; v += 3) put(rib, arc.clone(), H, uc, yc, v);
    for (const a of [-half * 0.5, 0, half * 0.5]) box(rib, uc + R * Math.sin(a) - 0.12, uc + R * Math.sin(a) + 0.12, yc + R * Math.cos(a), yc + R * Math.cos(a) + 0.25, Y0 + 0.5, Y1 - 0.5);
  }
  // the roof's penthouses at the light well's ends
  box(mech, -4.5, 10.5, OFFICE, OFFICE + 6.2, -43, -34);
  box(mech, -7.5, 26.5, OFFICE, OFFICE + 4.2, 29.5, 35.5);
  box(mech, -4, 4, OFFICE + 4.2, OFFICE + 7.6, 30.5, 34.5);

  /* ---- east of Canal St: the concourse, the canopies, the towers (the film's grid frame) ---- */
  {
    const [x0, x1, z0, z1, h] = CONCOURSE;
    gbox(bronze, x0, x1, 0, h, z0, z1);
    gbox(roof, x0 + 0.5, x1 - 0.5, h, h + 0.1, z0 + 0.5, z1 - 0.5);
    for (let y = 1.2; y < h - 2; y += 4.4) {                                          // ribbon windows, every floor
      gbox(cglass, x0 - 0.1, x1 + 0.1, y, y + 2.6, z0 + 0.6, z1 - 0.6);
      gbox(cglass, x0 + 0.6, x1 - 0.6, y, y + 2.6, z0 - 0.1, z1 + 0.1);
    }
    const [a0, a1, b0, b1, ah] = ADAMS_ENTRANCE;
    gbox(cglass, a0, a1, 0, ah, b0, b1);
    gbox(bronze, a0 - 0.4, a1 + 0.4, ah, ah + 0.6, b0 - 0.4, b1 + 0.4);
  }
  if (canopies) {
    const { x0, x1, z0, z1, n, w, y } = CANOPIES, pitch = (x1 - x0) / n;
    gbox(pit, x0, x1, 0.01, 0.04, z0, z1);                                            // the track pits, dark, between the canopies
    for (let k = 0; k < n; k++) {
      const c = x0 + pitch * (k + 0.5);
      gbox(canopy, c - w / 2, c + w / 2, y, y + 0.35, z0, z1);
      gbox(post, c - 0.25, c + 0.25, y + 0.35, y + 0.6, z0, z1);                      // the ridge
      for (let z = z0 + 4; z < z1; z += 9.5) inst(G, "box", post, c, (TRACK + y) / 2, z, 0.4, y - TRACK, 0.4);
    }
  }
  if (towers) {
    { // 222 S. Riverside Plaza: a pale grid on dark glass
      const [x0, x1, z0, z1, h] = T222;
      gbox(t222w, x0 + 0.4, x1 - 0.4, 0, h, z0 + 0.4, z1 - 0.4);
      for (let y = 6; y < h - 4; y += 3.8) {
        gbox(t222, x0, x1, y, y + 1.1, z0, z1);
      }
      for (const x of along(x0, x1, 3.2)) { ibox(t222, x - 0.35, x + 0.35, 0, h, z0 - 0.05, z0 + 0.4, G); ibox(t222, x - 0.35, x + 0.35, 0, h, z1 - 0.4, z1 + 0.05, G); }
      for (const z of along(z0, z1, 3.2)) { ibox(t222, x0 - 0.05, x0 + 0.4, 0, h, z - 0.35, z + 0.35, G); ibox(t222, x1 - 0.4, x1 + 0.05, 0, h, z - 0.35, z + 0.35, G); }
      gbox(t222, x0, x1, h, h + 3, z0, z1);
    }
    { // 300 S. Riverside Plaza: dark glass, a lighter band each floor, stepped top
      const [x0, x1, z0, z1, h] = T300;
      gbox(t300, x0, x1, 0, h - 6, z0, z1);
      gbox(t300, x0 + 4, x1 - 4, h - 6, h, z0 + 8, z1 - 8);
      for (let y = 4; y < h - 8; y += 3.9) gbox(t300b, x0 - 0.06, x1 + 0.06, y, y + 0.5, z0 - 0.06, z1 + 0.06);
    }
  }

  for (const [m, parts] of merged) {
    let n = 0;
    for (const g of parts) n += g.attributes.position.count;
    const pos = new Float32Array(n * 3), nor = new Float32Array(n * 3);
    let o = 0;
    for (const g of parts) {
      if (!g.attributes.normal) g.computeVertexNormals();
      pos.set(g.attributes.position.array, o); nor.set(g.attributes.normal.array, o); o += g.attributes.position.count * 3;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    geo.setAttribute("normal", new THREE.BufferAttribute(nor, 3));
    const mesh = new THREE.Mesh(geo, m);
    mesh.name = m.name; mesh.castShadow = mesh.receiveShadow = true;
    root.add(mesh);
  }
  for (const { shape, m, list } of instanced) {
    const mesh = new THREE.InstancedMesh(UNIT[shape], m, list.length);
    list.forEach((mx, i) => mesh.setMatrixAt(i, mx));
    mesh.instanceMatrix.needsUpdate = true;
    mesh.name = `${m.name}-${shape}s`; mesh.castShadow = mesh.receiveShadow = true;
    root.add(mesh);
  }
  return root;
}
