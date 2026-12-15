// 4160-4162 S Lake Park Ave, Chicago (Cook PIN 20-02-117-042-0000): a two-story Queen Anne house of 1888 on a raised
// basement, its steep front gable facing Lake Park Ave to the east-north-east, with a one-story addition on the back.
// A standalone model for the cab-ride film project (brag-output/2026-11-24-cab-ride-hyde-rogers); it is about 206 m from
// the nearest point of the film's track (assets/tracks.js), so it is not hooked into the film.
//
// What it draws (the house's own frame: a along the long axis, + toward the street; c across it, + toward the
// south-south-east, so the front's north half is c < 0):
//   - The main block: 15.0 x 7.4 m red-orange brick walls to the eaves at 5.5 m, a gable roof of reddish-brown shingles
//     with its ridge along the long axis at 10.3 m, 0.3 m eaves, a limestone water table over the raised basement.
//   - The front (v2, from the Look Around photo): rock-faced limestone ashlar on the first floor; a cream molded
//     beltcourse at the second floor; cream fish-scale shingles on the second floor and the front gable.
//     South half: a round turret 3.6 m across projecting 2.5 m, limestone on the first floor with a wide curved window
//     (stone arch band over it) and two basement windows, fish-scale shingles on the second floor with three tall
//     curved windows, and a dark brown bell-shaped roof peaking at 8.35 m, just under the gable's rake.
//     North half: the entry recessed in a red-brick bay, a dark wood door with a glass panel and a transom, a stone stoop
//     of six steps with white railings; above it a projecting bay of cream vertical boards with a white-trimmed
//     double-hung window and a small hipped dark roof.
//   - Side windows with segmental-arch tops and limestone sills, four per floor on each side, basement windows; one
//     attic window in each gable; a brick chimney on the ridge.
//   - The rear addition: one story, 3.0 m, flat roof, 8.0 m long off the west-south-west end, 6.0 m wide.
//
// Where the numbers come from (model-library/lake-park-4160/lake-park-4160.md):
//   - Footprint and axis: OpenStreetMap way 210913665 (building=yes, addr 4160-4162 South Lake Park Avenue), its oriented
//     envelope 15.0 x 7.4 m, long axis at a bearing of 66 degrees (measured).
//   - Heights: Cook County 2022 LiDAR (ISGS DSM minus DTM), model-library/lake-park-4160/refs/long.csv and short.csv: ground 182.3 m
//     NAVD88; ridge 10.2-10.4 m over 15 m of the long line, eaves 5.5-6.0 m on the cross line (measured). The rear
//     addition 2.8-3.0 m, from 0.3 m to 8.3 m past the OSM footprint's west-south-west end (measured, along the ridge
//     line only). The 5 m return 7-11 m in front of the facade is a tree (NAIP), so it is not drawn.
//   - Built 1888, two stories, masonry, full basement, asphalt shingle roof: the Cook County Assessor (as recorded).
//   - The front's materials, the turret, the entry bay, the stoop, the wood bay, the beltcourse and the side brick:
//     Apple Maps Look Around (private reference, approved by Steven 2026-12-02 for this model), read by eye.
//   Assumed: the addition's width (6.0 m, centred) and siding; the floor levels (first floor 0.9 m, second 3.9 m); the
//   turret's size (3.6 m across), its projection (2.5 m) and wall top (6.2 m); every window's size and place; the bay
//   sizes; the stoop's step size; the front gable's fish-scale shingles (a tree hides it); the rear and the chimney.
//
// Counts: 2,550 triangles, 12 materials (three canvas textures: ashlar, fish-scale shingles, vertical boards).
// Origin: local metres, x east, y up (0 = the ground, 182.3 m NAVD88), z south.

export const LAKE_PARK_4160_CENTRE = [-87.600131, 41.818298];      // the middle of OSM's footprint (the main block)
const FILM_ORIGIN = [-87.620063, 41.863968];
const AX = [0.9136, -0.4069];                                        // along the long axis toward the street, as [x, z]
const LEN = 15.0, WID = 7.4, EAVE = 5.5, RIDGE = 10.3, OVER = 0.3;
const ADD_LEN = 8.0, ADD_WID = 6.0, ADD_H = 3.0;
const F1 = 0.9, F2 = 3.9;                                            // floor levels (assumed)
const FRONT = LEN / 2;
const TA = FRONT + 0.7, TC = 1.5, TR = 1.8;                          // the turret's centre (a, c) and radius
const DOOR_C = -2.425, BAY_C0 = -3.65, BAY_C1 = -1.2, BAY_F = FRONT + 0.5;  // the entry bay (north half)
const TILE = { ashlar: 2.4, shingle: 0.6, boards: 0.6 };             // metres each texture covers

function local(origin) {
  const KX = 111320 * Math.cos(origin[1] * Math.PI / 180), KY = 111070;
  return (lon, lat) => [(lon - origin[0]) * KX, (origin[1] - lat) * KY];
}

// The ground the model stands on, a meter round the house and its addition, as one closed ring of local metres.
export function lakePark4160Site(origin = FILM_ORIGIN) {
  const [cx, cz] = local(origin)(...LAKE_PARK_4160_CENTRE), ex = [-AX[1], AX[0]];
  const P = (a, c) => [cx + a * AX[0] + c * ex[0], cz + a * AX[1] + c * ex[1]];
  const a0 = -LEN / 2 - ADD_LEN - 1, a1 = LEN / 2 + 3.5, c = WID / 2 + OVER + 1;  // +3.5 m at the front for the stoop
  const r = [P(a0, -c), P(a1, -c), P(a1, c), P(a0, c)].flat();
  return [r.concat(r[0], r[1])];
}

// a small seeded random generator, so the textures come out the same every time
function rng(seed) {
  return () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}

// the three canvas textures (null outside a browser): rock-faced ashlar, fish-scale shingles, vertical boards
function textures(THREE) {
  if (typeof document === "undefined") return {};
  const make = (size, draw) => {
    const cv = document.createElement("canvas"); cv.width = cv.height = size;
    draw(cv.getContext("2d"), size);
    const t = new THREE.CanvasTexture(cv);
    t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
    return t;
  };
  const R = rng(4160);
  // ashlar: 6 courses of rough gray blocks 0.55-1.0 m long over 2.4 m, dark mortar joints, blotchy rock faces
  const ashlar = make(512, (g, S) => {
    g.fillStyle = "#77746d"; g.fillRect(0, 0, S, S);
    const row = S / 6, px = S / 2.4;
    for (let r = 0; r < 6; r++) {
      let x = -R() * px * 0.8;
      while (x < S) {
        const w = (0.55 + R() * 0.45) * px, sh = 170 + R() * 30 | 0;
        const draw = (ox) => {
          g.fillStyle = `rgb(${sh},${sh - 2},${sh - 8})`; g.fillRect(x + 3 + ox, r * row + 3, w - 6, row - 6);
          for (let k = 0; k < 18; k++) {                                // the rock face: light and dark blotches
            const d = (R() - 0.5) * 50 | 0, v = sh + d;
            g.fillStyle = `rgba(${v},${v - 2},${v - 8},0.55)`;
            g.beginPath(); g.ellipse(x + ox + 8 + R() * (w - 16), r * row + 8 + R() * (row - 16), 4 + R() * 14, 3 + R() * 8, R() * 3, 0, 7); g.fill();
          }
        };
        draw(0); if (x + w > S) draw(-S);                               // wrap the last block round to the start
        x += w;
      }
    }
  });
  // fish-scale shingles: 4 rows of 0.15 m, 4 round-butt shingles each, alternate rows offset by half a shingle
  const shingle = make(256, (g, S) => {
    g.fillStyle = "#e3d6b8"; g.fillRect(0, 0, S, S);
    const s = S / 4;
    g.strokeStyle = "#a99a7a"; g.lineWidth = 3;
    for (let r = 0; r < 4; r++) for (let i = -1; i <= 4; i++) {
      const x = i * s + (r % 2 ? s / 2 : 0) + s / 2, y = r * s + s / 2;
      g.beginPath(); g.arc(x, y, s / 2, 0, Math.PI); g.stroke();
    }
  });
  // vertical boards: 0.1 m wide, cream paint with a shadow line at each joint
  const boards = make(128, (g, S) => {
    g.fillStyle = "#ece6d6"; g.fillRect(0, 0, S, S);
    g.fillStyle = "#b8ae98"; for (let i = 0; i < 6; i++) g.fillRect(i * S / 6, 0, 2, S);
  });
  return { ashlar, shingle, boards };
}

export function buildLakePark4160({ THREE, origin = FILM_ORIGIN } = {}) {
  const tex = textures(THREE);
  const M = (color, o = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.85, ...o });
  const T = (k, color) => (tex[k] ? M(0xffffff, { map: tex[k] }) : M(color));
  const mats = {
    brick: M(0xa0533a), stone: M(0xc8c5bc), ashlar: T("ashlar", 0xb8b5ac), roof: M(0x6e4136),
    turretRoof: M(0x3e2b22, { side: THREE.DoubleSide }), glass: M(0x1d2630, { roughness: 0.2, metalness: 0.3 }),
    trim: M(0xece6d6), door: M(0x3a2518), siding: M(0xb7b09f), flat: M(0x3a3a3a),
    shingle: T("shingle", 0xe3d6b8), boards: T("boards", 0xece6d6),
  };
  for (const [k, m] of Object.entries(mats)) m.name = `lake-park-4160-${k}`;
  const parts = Object.fromEntries(Object.keys(mats).map((k) => [k, []]));
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), v = new THREE.Vector3(), s = new THREE.Vector3();

  // texture coordinates in metres: planar by the face's main normal, or round a vertical axis for the turret
  const uvPlanar = (g) => {
    const p = g.attributes.position.array, n = g.attributes.normal.array, uv = new Float32Array(p.length / 3 * 2);
    for (let i = 0; i < p.length / 3; i++) {
      const ax = Math.abs(n[i * 3]), ay = Math.abs(n[i * 3 + 1]), az = Math.abs(n[i * 3 + 2]);
      const [u, w] = ay >= ax && ay >= az ? [p[i * 3], p[i * 3 + 2]] : ax >= az ? [p[i * 3 + 2], p[i * 3 + 1]] : [p[i * 3], p[i * 3 + 1]];
      uv[i * 2] = u; uv[i * 2 + 1] = w;
    }
    g.setAttribute("uv", new THREE.BufferAttribute(uv, 2));
  };
  const uvRound = (g, a0, c0, r) => {
    const p = g.attributes.position.array, uv = new Float32Array(p.length / 3 * 2);
    for (let i = 0; i < p.length / 3; i++) { uv[i * 2] = Math.atan2(p[i * 3 + 2] - c0, p[i * 3] - a0) * r; uv[i * 2 + 1] = p[i * 3 + 1]; }
    g.setAttribute("uv", new THREE.BufferAttribute(uv, 2));
  };
  const add = (mat, g, round) => {
    g = g.index ? g.toNonIndexed() : g;
    if (round) uvRound(g, ...round); else uvPlanar(g);
    parts[mat].push(g);
  };
  // a box in the house frame (x = a along, y up, z = c across), centred at (a, y, c), turned rx about a and rz about c
  const box = (mat, a, y, c, la, h, wc, rx = 0, rz = 0) => {
    const g = new THREE.BoxGeometry(la, h, wc);
    g.applyMatrix4(m4.compose(v.set(a, y, c), q.setFromEuler(e.set(rx, 0, rz)), s.set(1, 1, 1)));
    add(mat, g);
  };
  // part of a vertical cylinder round the turret's axis: radius r, from y0 to y1, centred phi radians from +a toward +c
  const arc = (mat, r, y0, y1, phi = 0, width = 2 * Math.PI, seg = 24, open = true) => {
    const g = new THREE.CylinderGeometry(r, r, y1 - y0, seg, 1, open, Math.PI / 2 - phi - width / 2, width);
    g.translate(TA, (y0 + y1) / 2, TC);
    add(mat, g, [TA, TC, r]);
  };

  // the main block: the pentagon of a cross-section (walls and both gables) extruded along the house
  const sh = new THREE.Shape([[-WID / 2, 0], [WID / 2, 0], [WID / 2, EAVE], [0, RIDGE], [-WID / 2, EAVE]].map(([x, y]) => new THREE.Vector2(x, y)));
  const body = new THREE.ExtrudeGeometry(sh, { depth: LEN, bevelEnabled: false });
  body.translate(0, 0, -LEN / 2).rotateY(Math.PI / 2);                // extrusion now runs along a; c = -shape x
  add("brick", body);
  box("stone", 0, 0.55, 0, LEN + 0.1, 1.1, WID + 0.1);                // the raised basement's limestone water table

  // the roof: two slabs from the eaves to the ridge, and fascia along both eaves
  const run = WID / 2, rise = RIDGE - EAVE, slope = Math.atan2(rise, run), slab = Math.hypot(run + OVER, (run + OVER) * rise / run);
  for (const sgn of [1, -1]) {
    const cMid = sgn * (run + OVER) / 2, yMid = EAVE + rise / 2 - (OVER * rise / run) / 2;
    const n = [Math.sin(slope) * sgn, Math.cos(slope)];             // the slab's outward normal in (c, y)
    box("roof", 0, yMid + n[1] * 0.08, cMid + n[0] * 0.08, LEN + 2 * OVER, 0.16, slab, sgn * slope);
    box("trim", 0, EAVE - OVER * rise / run - 0.05, sgn * (run + OVER), LEN + 2 * OVER, 0.22, 0.05);
  }
  box("brick", -4.5, 10.0, 0.9, 0.9, 2.2, 0.55);                      // chimney (assumed)
  box("stone", -4.5, 11.12, 0.9, 1.0, 0.08, 0.65);

  // the rear addition: one story, flat roof
  const aA = -LEN / 2 - ADD_LEN / 2;
  box("siding", aA, ADD_H / 2, 0, ADD_LEN, ADD_H, ADD_WID);
  box("flat", aA - 0.1, ADD_H + 0.05, 0, ADD_LEN + 0.3, 0.1, ADD_WID + 0.3);
  box("trim", aA - 0.1, ADD_H - 0.1, 0, ADD_LEN + 0.32, 0.2, ADD_WID + 0.32);

  // the front: ashlar on the first floor south of the entry bay, the beltcourse, fish-scale shingles above it
  box("ashlar", FRONT + 0.04, (F2 - 0.15) / 2, (BAY_C1 + WID / 2 + 0.05) / 2, 0.08, F2 - 0.15, WID / 2 + 0.05 - BAY_C1);
  box("trim", FRONT + 0.11, F2 + 0.02, 0, 0.22, 0.35, WID + 0.1);     // the beltcourse
  box("trim", FRONT + 0.11, F2 + 0.28, 0, 0.16, 0.1, WID + 0.1);      // its upper molding
  const gable = new THREE.ExtrudeGeometry(new THREE.Shape([[-WID / 2 - 0.02, F2 + 0.15], [WID / 2 + 0.02, F2 + 0.15], [WID / 2 + 0.02, EAVE], [0, RIDGE], [-WID / 2 - 0.02, EAVE]]
    .map(([x, y]) => new THREE.Vector2(x, y))), { depth: 0.06, bevelEnabled: false });
  gable.rotateY(-Math.PI / 2).translate(FRONT + 0.07, 0, 0);          // shape x -> c, depth -> a (0.01-0.07 m proud)
  add("shingle", gable);

  // the turret (south half): ashlar drum, beltcourse ring, shingled drum, top ring, bell-shaped roof
  arc("ashlar", TR, 0, F2 - 0.15);
  arc("trim", TR + 0.15, F2 - 0.15, F2 + 0.2, 0, 2 * Math.PI, 24, false);
  arc("shingle", TR - 0.05, F2 + 0.2, 6.2);
  arc("trim", TR + 0.1, 6.2, 6.4, 0, 2 * Math.PI, 24, false);
  const bell = [[2.05, 0], [2.0, 0.12], [1.82, 0.32], [1.55, 0.58], [1.22, 0.88], [0.9, 1.18], [0.6, 1.45], [0.32, 1.7], [0.14, 1.88], [0.05, 2.0], [0, 2.1]];
  const roofG = new THREE.LatheGeometry(bell.map(([r, y]) => new THREE.Vector2(r, y)), 24);
  roofG.translate(TA, 6.3, TC);
  add("turretRoof", roofG, [TA, TC, 2]);
  // its windows: a wide curved one on the first floor under a stone arch band, two basement windows, three tall ones
  arc("glass", TR + 0.02, F1 + 0.5, F1 + 2.3, 0, 1.75, 10);
  for (const phi of [-0.44, 0, 0.44]) arc("trim", TR + 0.04, F1 + 0.5, F1 + 2.3, phi, 0.05, 1);   // white mullions
  arc("trim", TR + 0.04, F1 + 1.72, F1 + 1.8, 0, 1.75, 10);           // and a transom bar
  arc("stone", TR + 0.03, F1 + 2.3, F1 + 2.6, 0, 1.9, 10);
  arc("stone", TR + 0.05, F1 + 0.4, F1 + 0.5, 0, 1.9, 10);
  for (const phi of [-0.45, 0.45]) arc("glass", TR + 0.02, 0.25, 0.7, phi, 0.35, 3);
  for (const phi of [-0.75, 0, 0.75]) {
    arc("trim", TR - 0.04, F2 + 0.37, F2 + 2.13, phi, 0.5, 4);
    arc("glass", TR - 0.03, F2 + 0.45, F2 + 2.05, phi, 0.42, 4);
  }

  // the entry bay (north half): brick piers and header round the recessed door, a landing, six steps, white railings
  const pierW = (BAY_C1 - BAY_C0 - 1.05) / 2, bayD = BAY_F - FRONT;
  for (const c of [BAY_C0 + pierW / 2, BAY_C1 - pierW / 2]) box("brick", FRONT + bayD / 2, (F2 - 0.15) / 2, c, bayD, F2 - 0.15, pierW);
  box("brick", FRONT + bayD / 2, (F1 + 2.85 + F2 - 0.15) / 2, DOOR_C, bayD, F2 - 0.15 - F1 - 2.85, 1.1);
  box("trim", FRONT + bayD / 2 + 0.05, F2 + 0.05, (BAY_C0 + BAY_C1) / 2, bayD + 0.2, 0.4, BAY_C1 - BAY_C0 + 0.2);  // cornice over it
  box("door", FRONT + 0.04, F1 + 1.15, DOOR_C, 0.08, 2.3, 1.0);
  box("glass", FRONT + 0.085, F1 + 1.55, DOOR_C, 0.02, 1.1, 0.5);     // the door's glass panel
  box("glass", FRONT + 0.04, F1 + 2.55, DOOR_C, 0.06, 0.4, 1.0);      // transom
  box("stone", FRONT + 0.45, F1 / 2, DOOR_C, 0.9, F1, 1.3);           // the landing, in the recess and out to the bay face
  const STEP = 0.15, TREAD = 0.28, A0 = FRONT + 0.9;
  for (let k = 1; k <= 5; k++) box("stone", A0 + (6 - k) * TREAD / 2, k * STEP / 2, DOOR_C, (6 - k) * TREAD, k * STEP, 1.3);
  const railRun = 5 * TREAD, railRise = 5 * STEP, railLen = Math.hypot(railRun, railRise), RH = 0.85;
  for (const sg of [1, -1]) {
    const c = DOOR_C + sg * 0.68;
    box("trim", A0 + railRun / 2, F1 - railRise / 2 + RH, c, railLen, 0.06, 0.06, 0, -Math.atan2(railRise, railRun));
    box("trim", (BAY_F + A0) / 2, F1 + RH, c, A0 - BAY_F, 0.06, 0.06);
    for (let j = 0; j <= 5; j++) {                                      // balusters, the end ones heavier
      const a = A0 + j * TREAD, top = F1 + RH - j * STEP, w = j === 0 || j === 5 ? 0.09 : 0.035;
      box("trim", a, top / 2, c, w, top, w);
    }
  }
  // the wood bay over the entry: vertical boards, a white-trimmed double-hung window, a small hipped roof
  const WB0 = F2 + 0.25, WB1 = 6.1, wbW = 2.25, wbD = 0.6;
  box("boards", FRONT + wbD / 2, (WB0 + WB1) / 2, DOOR_C, wbD, WB1 - WB0, wbW);
  box("glass", FRONT + wbD + 0.01, 5.15, DOOR_C, 0.04, 1.3, 0.9);
  for (const y of [4.47, 5.15, 5.83]) box("trim", FRONT + wbD + 0.03, y, DOOR_C, 0.06, 0.08, 1.06);
  for (const sg of [1, -1]) box("trim", FRONT + wbD + 0.03, 5.15, DOOR_C + sg * 0.49, 0.06, 1.44, 0.08);
  const hip = new THREE.ConeGeometry(1, 0.7, 4).rotateY(Math.PI / 4);
  hip.scale((wbD + 0.3) / Math.SQRT2, 1, (wbW + 0.3) / Math.SQRT2).translate(FRONT + wbD / 2, WB1 + 0.35, DOOR_C);
  add("turretRoof", hip);

  // windows: segmental-arch glass (one unit shape, instanced) with limestone sills; "s" sides, "f" front, "r" rear
  const unit = new THREE.Shape();
  unit.moveTo(-0.5, 0); unit.lineTo(0.5, 0); unit.lineTo(0.5, 0.88); unit.quadraticCurveTo(0, 1.12, -0.5, 0.88); unit.lineTo(-0.5, 0);
  const sideG = new THREE.ExtrudeGeometry(unit, { depth: 1, bevelEnabled: false, curveSegments: 4 }).translate(0, 0, -0.5);
  const frontG = sideG.clone().rotateY(Math.PI / 2);                  // width along c, thickness along a
  const win = [];
  for (const side of [1, -1]) {
    for (const a of [-5.5, -2.3, 1.1, 4.6]) {
      win.push({ face: side, a, y: F1 + 0.6, w: 0.9, h: 1.9 });       // first floor
      win.push({ face: side, a, y: F2 + 0.4, w: 0.9, h: 1.0 });       // second floor, short under the eaves
      win.push({ face: side, a, y: 0.25, w: 0.8, h: 0.5, base: 1 }); // basement
    }
  }
  win.push({ face: "f", c: 0, y: 7.3, w: 0.8, h: 1.1 },
    { face: "r", c: -1.5, y: F2 + 0.5, w: 0.9, h: 1.6 }, { face: "r", c: 1.5, y: F2 + 0.5, w: 0.9, h: 1.6 },
    { face: "r", c: 0, y: 7.3, w: 0.8, h: 1.1 });
  for (const side of [1, -1]) for (const a of [aA - 2.2, aA + 1.6]) win.push({ face: side, a, y: 1.3, w: 1.0, h: 1.2, add: 1 });

  const sideM = [], frontM = [], sillM = [];
  const put = (list, a, y, c, sx, sy, sz) => list.push(new THREE.Matrix4().compose(new THREE.Vector3(a, y, c), new THREE.Quaternion(), new THREE.Vector3(sx, sy, sz)));
  for (const w of win) {
    if (w.face === "f" || w.face === "r") {
      const sg = w.face === "f" ? 1 : -1, a = sg * (LEN / 2 + (sg > 0 ? 0.1 : 0.03));
      put(frontM, a, w.y, w.c, 0.06, w.h, w.w);
      put(sillM, a + sg * 0.03, w.y - 0.06, w.c, 0.14, 0.12, w.w + 0.2);
    } else {
      const half = w.add ? ADD_WID / 2 : WID / 2, c = w.face * (half + 0.03);
      put(sideM, w.a, w.y, c, w.w, w.h, 0.06);
      if (!w.base && !w.add) put(sillM, w.a, w.y - 0.06, c + w.face * 0.03, w.w + 0.2, 0.12, 0.14);
    }
  }

  // merge each material's parts into one mesh, texture coordinates scaled to the material's tile
  const house = new THREE.Group();
  for (const [k, list] of Object.entries(parts)) {
    if (!list.length) continue;
    let n = 0; for (const g of list) n += g.attributes.position.count;
    const pos = new Float32Array(n * 3), nor = new Float32Array(n * 3), uv = new Float32Array(n * 2);
    let o = 0;
    for (const g of list) {
      pos.set(g.attributes.position.array, o * 3); nor.set(g.attributes.normal.array, o * 3); uv.set(g.attributes.uv.array, o * 2);
      o += g.attributes.position.count; g.dispose();
    }
    if (TILE[k]) for (let i = 0; i < uv.length; i++) uv[i] /= TILE[k];
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    geo.setAttribute("normal", new THREE.BufferAttribute(nor, 3));
    geo.setAttribute("uv", new THREE.BufferAttribute(uv, 2));
    const mesh = new THREE.Mesh(geo, mats[k]);
    mesh.name = `lake-park-4160-${k}`; mesh.castShadow = mesh.receiveShadow = true;
    house.add(mesh);
  }
  const cube = new THREE.BoxGeometry(1, 1, 1);
  for (const [name, geo, mat, list] of [["side-windows", sideG, "glass", sideM], ["front-windows", frontG, "glass", frontM], ["sills", cube, "stone", sillM]]) {
    const im = new THREE.InstancedMesh(geo, mats[mat], list.length);
    list.forEach((m, i) => im.setMatrixAt(i, m));
    im.name = `lake-park-4160-${name}`; im.castShadow = true;
    house.add(im);
  }

  // place the house: its a axis along AX (rotation about y by atan2(-AX.z, AX.x)), at the centre in film coordinates
  const [cx, cz] = local(origin)(...LAKE_PARK_4160_CENTRE);
  house.rotation.y = Math.atan2(-AX[1], AX[0]);
  house.position.set(cx, 0, cz);
  const root = new THREE.Group();
  root.name = "lake-park-4160";
  root.add(house);
  return root;
}
