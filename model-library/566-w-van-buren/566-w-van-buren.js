/*
 * 566 W Van Buren St, Chicago: the 12-storey, 199-home apartment building going up at Van Buren and Jefferson, as it will
 * look when finished (building permit 101073356, issued 2026-03-25; foundation and superstructure permit 100979631).
 * Riverside Investment & Development with Blue Star Properties; Antunovich Associates, architect; Clark Construction.
 * Made for Chicago Cityscape's Real-Time Development Map; standalone, not in a film.
 *
 * WHICH DESIGN: the current one. The architect's plans and elevations for the Zoning Board of Appeals (published February
 * 2026) and renderings of April 2026. Its 12 floors, 199 homes, 42 parking spaces and no basement match the permit. The 14-storey, 198-home
 * design of July 2022, with shops and a second floor of parking, isn't used. Photos of 2026-10-11 show the frame topped out
 * and the first window wall with the same piers, silver floor bands and glass.
 *
 * DRAWN: the L-shaped tower with its window wall pane by pane (mullions, opening sashes, spandrel glass, silver floor
 * bands, the dark metal frame on Van Buren, Jefferson and the north wing); the ground floor with glazed lobby and gym,
 * louvres, entrance canopy, brick service end and the block-walled alley side with its garage doors, dock and dog run; the
 * second-floor terraces and green roof; the 12th-floor pool deck and trellis; the two saw-tooth roofs over the club rooms;
 * rooftop units and cooling tower; sidewalks, planting beds and seven street trees.
 * NOT DRAWN: streets, neighbours, people, cars, the garage's inside. There is no surface parking.
 *
 * Coordinates: local metres, x east, y up, z south, about VAN_BUREN_566_CENTRE; right for any origin. y = 0 is level 1, the
 * walk's grade: 180.8 m NAVD88 (2022 Cook County LiDAR bare earth, 180.6 to 181.1 m across the lot).
 * The building is laid out in feet in its own frame (u east, v north), turned 1.37 degrees to the lot's Jefferson St line.
 *
 * MEASURED
 *   - Lot corner and direction: Cook County parcels 17-16-119-009 to -013 (2025). The walls' distance inside the lot lines
 *     (4 1/8 in on Jefferson, 1/8 in on Van Buren), and every overall size: dimensions written on the drawings: 149 ft 8 in
 *     by 143 ft 5 in for the tower, the pool 12 by 40 ft.
 *   - Floor heights: written on the drawings. Second floor 16 ft, then 9 ft 8 in a floor, 14 ft and 12 ft 6 in for the top
 *     two; roof 129 ft 6 in (39.5 m), cornice 130 ft 8 in.
 * SCALED FROM THE DRAWINGS (1/8 in to the foot, read at 9 pixels to the foot, about 0.1 ft)
 *   - Every pier, mullion, opening sash and spandrel (refs/facade.py), doors, louvres, the saw-tooth roofs (high edge 135 ft
 *     11 in), rooftop units and the cooling tower (to 147 ft), the terraces, planters, beds and street trees.
 * FROM THE RENDERINGS: colours of the glass, metal, roof, deck and wood; the hedge, loungers and tables by the pool.
 * ASSUMED: brick and block colours (the drawings say "to be decided" for the block); how far piers and bands stand out (1 to
 *   9 in); drapes; small roof vents and curbs; furniture and planting on the terraces; tree sizes.
 *
 * Sources and notes: model-library/566-w-van-buren/566-w-van-buren.md
 * About 54,000 triangles, 9 materials, four small canvas textures. Options, all on: rooftop, terrace, landscape.
 */
export const VAN_BUREN_566_CENTRE = [-87.6420867, 41.8770782];   // the middle of the building, from the lot corner below
export const VAN_BUREN_566_BBOX = [-87.64246, 41.87677, -87.64173, 41.87734];   // [west, south, east, north]: the walks included

const FT = 0.3048, KZ = 111070;
const CORNER = [-87.64236031, 41.87683469];   // the lot's south-west corner, Jefferson and Van Buren (Cook County parcel 17-16-119-010)
const YAW = Math.atan2(1.2673, 52.826);       // the lot's Jefferson St line runs 1.37 degrees west of north
const LOT_U = 0.344, LOT_V = 0.01;            // the walls stand this far inside the lot at that corner (4 1/8 in and 1/8 in), feet

// The building's own frame, in feet: u east from the west wall, v north from the south wall, h up from level 1
const LV = [0, 16, 25.667, 35.333, 45, 54.667, 64.333, 74, 83.667, 93.333, 103, 117, 129.5];   // the drawings' levels 1-12 and the roof
const U1 = 149.67, V1 = 143.42;               // the tower's overall width and depth
const POD_N = 172, WING = 77.4;               // the ground floor's north wall; the north wall of the Van Buren wing
const JOG_U = 71.5, JOG_V = 87.9, ELL = 74.65;   // the notch where the two wings meet; the Jefferson wing's east wall
const DECK_U = 31.9, DECK_V = 35.6;           // the pool deck: west of DECK_U, north of DECK_V
const EAST_S = 1;                             // the south wall steps back a foot east of the dark frame
const FRAME_S = 72.9;                         // where the dark frame ends on Van Buren

/*
 * The window wall, read off the architect's elevations by refs/facade.py: kind and far edge in feet along the wall.
 * P a dark metal pier, S spandrel glass, G fixed glass, O an operable window. South runs west to east, west and east run
 * south to north, north runs west to east. "2" is the second floor, "7" floors 3 to 11, "12" the top floor.
 */
const CELLS = {
  S: {
    "2": "P2.4 G7.0 O9.5 G14.2 S16.5 G21.8 O24.2 P26.8 G31.3 O33.8 G38.5 S40.8 G45.5 O47.9 P50.4 G54.3 O56.8 G60.8 S63.2 G68.0 O70.4 P72.9 S73.8 S74.8 G76.6 G79.5 O82.0 S87.0 G92.0 O94.5 S99.5 G104.5 O107.0 G109.5 G112.0 G117.0 O119.5 S124.5 G129.5 O132.0 S137.0 G142.0 O144.5 G149.7",
    "7": "P2.4 G7.0 O9.5 G14.1 P16.6 G21.8 O24.2 P26.8 G31.3 O33.8 G38.4 P40.9 G45.5 O47.9 P50.4 G54.3 O56.8 G60.8 P63.2 G68.0 O70.4 P72.9 S74.8 G79.5 O82.0 S87.0 G92.0 O94.5 S99.5 G104.5 O107.0 G109.5 G112.0 G117.0 O119.5 S124.5 G129.5 O132.0 S137.0 G142.0 O144.5 G149.7",
    "12": "G1.2 G7.0 G9.5 G14.2 G16.5 G21.8 G24.3 S26.7 S31.3 G33.8 G38.5 G40.8 G45.5 G48.0 G50.3 G54.3 G56.8 S60.8 G63.2 G68.0 G70.7 S73.0 S75.1 G79.5 O82.0 S87.0 G92.0 O94.5 S99.5 G104.5 O107.0 G109.5 G112.0 G117.0 O119.5 S124.5 G129.5 O132.0 S137.0 G142.0 O144.5 G149.7",
  },
  W: {
    "2": "P2.6 G7.5 G10.0 G15.0 S17.3 G19.8 S24.8 P27.2 O29.7 G34.7 S39.7 S42.0 O44.5 G49.5 P51.9 G56.0 O58.5 G62.7 S65.0 O67.5 G71.6 P74.2 G78.5 O81.0 G82.7 G85.4 S87.7 O89.0 O90.2 G92.7 S94.9 P97.5 G102.1 S104.6 G109.0 S111.3 O113.8 G118.2 P120.7 G125.1 O127.6 S132.0 S134.3 G136.8 G141.1 P143.4",
    "7": "P2.6 G7.5 G10.0 G14.9 P17.5 G19.8 S24.8 P27.2 O29.7 G34.7 S39.6 P42.1 O44.5 G49.5 P51.9 G56.0 O58.5 G62.6 P65.2 O67.5 G71.6 P74.2 G78.5 O81.0 G85.3 P87.8 O90.2 G92.7 S94.9 P97.5 G102.1 S104.6 G108.8 P111.4 O113.8 G118.2 P120.7 G125.1 O127.6 S131.9 P134.4 G136.8 G141.1 P143.4",
    "12": "G1.4 G7.5 G10.0 G15.0 G17.3 G19.8 G24.8 G27.2 G29.7 G35.5 G37.6 G40.9 G45.0 G49.2 G53.4 G54.8 G57.5 G61.6 S62.9 S65.9 S70.2 S72.7 S75.5 S77.0 S79.5 S83.9 S86.4 S90.7 S93.2 S97.6 S99.9 S102.3 S104.2 S106.8 S111.0 S113.1 G116.2 S120.6 S123.1 S127.5 S130.0 S134.2 S136.8 S141.1 S143.4",
  },
  E: {
    "2": "P1.4 G7.3 G12.3 G17.3 S22.3 G24.8 S29.8 G34.8 O37.3 G42.3 G47.3 S49.8 G54.9 O57.4 G62.3 G65.4 G69.8 G74.8 G77.3 S80.5 S83.0 S86.3 S87.9 P90.8 O93.6 G97.5 G102.1 S104.6 S107.0 O109.5 G113.9 P116.8 G119.4 S121.7 G126.2 O128.7 S131.3 G133.7 O136.2 G141.1 P143.4",
    "7": "P1.4 G7.3 G12.3 G17.3 S22.3 G24.8 S29.8 G34.8 O37.3 G42.3 G47.3 S49.8 G54.9 O57.4 G62.3 G65.4 G69.8 G74.8 G77.2 G80.5 O83.0 G86.2 S87.9 P90.3 O92.8 G97.5 G102.1 S104.6 P107.0 O109.5 G113.9 P116.4 O118.8 G123.5 S126.2 G131.3 P133.7 O136.2 G141.1 P143.4",
    "12": "G1.3 G7.3 G12.3 G17.3 S22.3 G24.8 S29.8 G34.8 O37.3 G42.3 G47.3 S49.8 G54.9 O57.4 G62.3 G65.4 G69.8 G74.8 G77.2 G80.5 O83.0 G86.2 S88.2 G90.3 O92.8 G97.5 G102.1 S104.6 G107.0 O109.5 G114.0 S116.3 O118.8 G123.5 S126.2 S131.3 G133.7 O136.2 G141.2 G143.4",
  },
  N: {
    "2": "P2.4 G6.9 O9.4 G14.3 G17.4 G18.7 S21.1 S23.4 G25.8 S28.0 P30.5 G32.9 G37.6 O40.1 G42.4 G47.1 S49.5 P52.1 G54.5 S58.8 G62.1 G65.3 G68.0 G72.2 P74.8 G76.8 O79.3 O81.8 S84.4 G89.4 O92.0 G94.5 G99.5 G103.7 G106.8 S112.0 G117.0 O119.5 S121.8 S124.5 G128.7 G131.8 G137.1 G142.1 G144.6 G149.8",
    "7": "P2.4 G6.9 O9.4 G14.1 G18.7 P21.1 S23.4 G25.8 S28.0 P30.5 G32.9 G37.6 O40.1 P42.5 G47.1 S49.5 P52.1 G54.5 S58.7 P61.2 G65.5 O68.0 G72.2 P74.8 G76.8 O79.3 G81.8 S84.4 G89.4 O92.0 G94.5 G99.5 G104.5 O107.0 S112.0 G117.0 O119.5 S124.5 G129.5 O132.1 G137.1 G142.1 G144.6 G149.8",
    "12": "G1.3 G3.7 G4.5 G5.4 G9.4 G13.4 G17.4 G21.4 G24.9 G25.5 G29.4 G32.2 G37.6 G40.1 G42.4 S47.1 G49.6 G52.0 G54.5 G58.8 G61.1 G65.5 G68.0 G72.3 G74.4 G76.8 O79.3 G80.3 G81.8 S84.4 G89.4 O92.0 G94.5 G99.5 G104.5 O107.0 S112.0 G117.0 O119.5 S124.5 G129.5 O132.1 G137.1 G142.1 G144.6 G149.8",
  },
};
const parse = (s) => { let a = 0; return s.split(" ").map((c) => { const b = +c.slice(1), r = [c[0], a, b]; a = b; return r; }); };
const clip = (cells, a, b) => cells.map(([k, p, q]) => [k, Math.max(p, a), Math.min(q, b)]).filter(([, p, q]) => q - p > 0.6);

// The two saw-tooth roofs over the club rooms: the top of each at u (they fall to the east), and their underside
const TOOTH = [[0.3, 27.2], [24.9, 50.2]], TOOTH_HI = 135.9, TOOTH_LO = 130.7, TOOTH_T = 1.9;
const toothTop = (i, u) => TOOTH_HI - (TOOTH_HI - TOOTH_LO) * (u - TOOTH[i][0]) / (TOOTH[i][1] - TOOTH[i][0]);
const under = (u) => (u < 26 ? toothTop(0, u) : Math.min(133.9, toothTop(1, u))) - TOOTH_T;

const K0 = 111320 * Math.cos(VAN_BUREN_566_CENTRE[1] * Math.PI / 180);
const CX = (CORNER[0] - VAN_BUREN_566_CENTRE[0]) * K0, CZ = (VAN_BUREN_566_CENTRE[1] - CORNER[1]) * KZ;
const COS = Math.cos(YAW), SIN = Math.sin(YAW);
// (u, v) feet to local metres [x, z] round the centre
function toLocal(u, v) {
  const a = (u + LOT_U) * FT, b = (v + LOT_V) * FT;
  return [CX + a * COS - b * SIN, CZ - a * SIN - b * COS];
}
function shift(origin) {
  const k = 111320 * Math.cos(origin[1] * Math.PI / 180);
  return [(VAN_BUREN_566_CENTRE[0] - origin[0]) * k, (origin[1] - VAN_BUREN_566_CENTRE[1]) * KZ];
}

// Seeded random (mulberry32), so every build is the same
const rng = (seed) => () => {
  seed = (seed + 0x6D2B79F5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

// Small canvas textures; none in Node, where the materials keep their plain colours
function canvas(THREE, w, h, draw, repeat = true) {
  if (typeof document === "undefined") return null;
  const c = document.createElement("canvas"); c.width = w; c.height = h;
  draw(c.getContext("2d"), w, h);
  const t = new THREE.CanvasTexture(c);
  if (THREE.SRGBColorSpace) t.colorSpace = THREE.SRGBColorSpace;
  if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.anisotropy = 8;
  return t;
}
// Running-bond masonry: `rows` courses and `cols` units to a tile
function masonry(THREE, rows, cols, joint, seed) {
  return canvas(THREE, 256, 256, (g, w, h) => {
    const r = rng(seed); g.fillStyle = joint; g.fillRect(0, 0, w, h);
    for (let y = 0; y < rows; y++) for (let x = -1; x < cols; x++) {
      const s = 222 + Math.round(r() * 33), bw = w / cols, bh = h / rows;
      g.fillStyle = `rgb(${s},${s},${s})`;
      g.fillRect((x + (y % 2) / 2) * bw + 1, y * bh + 1, bw - 2, bh - 2);
    }
  });
}
const pavers = (THREE) => canvas(THREE, 128, 128, (g, w) => {
  g.fillStyle = "#c9c9c9"; g.fillRect(0, 0, w, w);
  const r = rng(9);
  for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { const s = 232 + Math.round(r() * 23); g.fillStyle = `rgb(${s},${s},${s})`; g.fillRect(i * 32 + 1, j * 32 + 1, 30, 30); }
});

export function buildVanBuren566({ THREE, origin = VAN_BUREN_566_CENTRE, rooftop = true, terrace = true, landscape = true } = {}) {
  const inner = new THREE.Group(), r = rng(566);
  const col = (hex) => { const c = new THREE.Color(hex); return [c.r, c.g, c.b]; };
  const mix = (a, b, t) => a.map((x, i) => x + (b[i] - x) * t);
  const tint = (a, f) => a.map((x) => x * f);

  /* ---- materials: one per look; the shades within a look are vertex colours ---- */
  const std = (o) => new THREE.MeshStandardMaterial({ color: "#ffffff", vertexColors: true, roughness: 0.75, metalness: 0, ...o });
  const MAT = {
    glass: std({ roughness: 0.5, metalness: 0.15 }),
    metal: std({ roughness: 0.55, metalness: 0.2 }),
    matte: std({ roughness: 0.9 }),
    brick: std({ roughness: 0.92, map: masonry(THREE, 12, 4, "#b4b0ac", 3) }),
    block: std({ roughness: 0.92, map: masonry(THREE, 6, 3, "#c4c2be", 4) }),
    paver: std({ roughness: 0.95, map: pavers(THREE) }),
    leaf: std({ roughness: 1 }),
    guard: std({ roughness: 0.5, transparent: true, opacity: 0.32, side: THREE.DoubleSide, depthWrite: false }),
  };
  const UV = { brick: 1 / 2.67, block: 1 / 4, paver: 1 / 8 };   // texture tiles to the foot
  const BUF = Object.fromEntries(Object.keys(MAT).map((k) => [k, { p: [], n: [], c: [], t: [], i: [] }]));

  /*
   * One four-sided face, corners [u, h, v] in feet in order round it. `out` is the way it faces ([u, h, v]); the winding
   * follows from it. `c` is one colour, or four, one to a corner.
   */
  function quad(mat, pts, out, c, round = null) {
    const b = BUF[mat], k = b.p.length / 3, four = Array.isArray(c[0]);
    const e1 = pts[1].map((x, i) => x - pts[0][i]), e2 = pts[3].map((x, i) => x - pts[0][i]);
    let n = [e1[1] * e2[2] - e1[2] * e2[1], e1[2] * e2[0] - e1[0] * e2[2], e1[0] * e2[1] - e1[1] * e2[0]];
    const l = Math.hypot(...n) || 1; n = n.map((x) => x / l);
    // (u, h, v) is left-handed (v runs north, z runs south), so a face whose normal agrees with `out` here is wound backwards
    const same = n[0] * out[0] + n[1] * out[1] + n[2] * out[2] > 0; if (!same) n = n.map((x) => -x);
    const nx = n[0] * COS - n[2] * SIN, nz = -n[0] * SIN - n[2] * COS, s = UV[mat] || 0.1;
    pts.forEach((p, i) => {
      const [x, z] = toLocal(p[0], p[2]), q = four ? c[i] : c;
      b.p.push(x, p[1] * FT, z);
      const m = round && round[i];   // a rounded shape gives each corner its own normal
      if (m) b.n.push(m[0] * COS - m[2] * SIN, m[1], -m[0] * SIN - m[2] * COS); else b.n.push(nx, n[1], nz); b.c.push(q[0], q[1], q[2]);
      b.t.push((Math.abs(n[1]) > 0.7 ? p[0] : Math.abs(n[0]) > 0.7 ? p[2] : p[0]) * s, (Math.abs(n[1]) > 0.7 ? p[2] : p[1]) * s);
    });
    if (same) b.i.push(k, k + 2, k + 1, k, k + 3, k + 2); else b.i.push(k, k + 1, k + 2, k, k + 2, k + 3);
  }
  // A box from (u0, h0, v0) to (u1, h1, v1); `skip` names the faces left off: e w n s t b
  function box(mat, u0, u1, h0, h1, v0, v1, c, skip = "b") {
    const f = (k, pts, o, cc = c) => { if (!skip.includes(k)) quad(mat, pts, o, cc); };
    f("t", [[u0, h1, v0], [u1, h1, v0], [u1, h1, v1], [u0, h1, v1]], [0, 1, 0]);
    f("b", [[u0, h0, v0], [u1, h0, v0], [u1, h0, v1], [u0, h0, v1]], [0, -1, 0]);
    f("s", [[u0, h0, v0], [u1, h0, v0], [u1, h1, v0], [u0, h1, v0]], [0, 0, -1]);
    f("n", [[u0, h0, v1], [u1, h0, v1], [u1, h1, v1], [u0, h1, v1]], [0, 0, 1]);
    f("w", [[u0, h0, v0], [u0, h0, v1], [u0, h1, v1], [u0, h1, v0]], [-1, 0, 0]);
    f("e", [[u1, h0, v0], [u1, h0, v1], [u1, h1, v1], [u1, h1, v0]], [1, 0, 0]);
  }
  // The same box on a wall: a..b along it, d0..d1 out from it. `side` is S, W, E or N, `at` the wall's plane
  function onWall(mat, side, at, a, b, h0, h1, d0, d1, c, skip = "") {
    const back = { S: "n", W: "e", E: "w", N: "s" }[side];
    if (side === "S") box(mat, a, b, h0, h1, at - d1, at - d0, c, skip + back);
    if (side === "N") box(mat, a, b, h0, h1, at + d0, at + d1, c, skip + back);
    if (side === "W") box(mat, at - d1, at - d0, h0, h1, a, b, c, skip + back);
    if (side === "E") box(mat, at + d0, at + d1, h0, h1, a, b, c, skip + back);
  }
  // A flat four-sided pane on a wall, `d` out from it; h1b is the top at b when the head slopes
  function pane(mat, side, at, a, b, h0, h1, d, c, h1b = h1) {
    const s = side === "S" ? [0, 0, -1] : side === "N" ? [0, 0, 1] : side === "W" ? [-1, 0, 0] : [1, 0, 0];
    const p = (x, h) => (side === "S" || side === "N" ? [x, h, at + s[2] * d] : [at + s[0] * d, h, x]);
    quad(mat, [p(a, h0), p(b, h0), p(b, h1b), p(a, h1)], s, c);
  }

  /* ---- colours ---- */
  const BLACK = col("#34383c"), SILVER = col("#8f9095"), MULL = col("#23272b"), SILVERWALL = col("#7f8187");
  const GRANITE = col("#4b4a49"), BRICK = col("#6b5f58"), BLOCK = col("#a39d94"), CONC = col("#bcb9b2"), WALK = col("#c9c5bc");
  const MEMB = col("#d9d8d3"), UNIT = col("#b4b8bb"), WOOD = col("#9a6b43"), DOOR = col("#5b5f62"), LOUV = col("#26292c");
  const G_LOW = col("#465a69"), G_HIGH = col("#86a0b2"), G_SPAN = col("#4a5963"), DRAPE = col("#93a1a9");
  const WARM_LO = col("#a58a66"), WARM_HI = col("#74797a");

  /*
   * A pane of window wall in two bands, darker toward the floor, each pane a slightly different shade; about one in five
   * has a pale drape drawn part way across (the renderings show them)
   */
  function glassPane(side, at, a, b, h0, h1, kind, h1b = h1) {
    const j = 0.88 + r() * 0.26, warm = kind === "W", mid = h0 + (Math.min(h1, h1b) - h0) * 0.45;
    if (kind === "S") return pane("glass", side, at, a, b, h0, h1, 0, tint(G_SPAN, 0.95 + r() * 0.1), h1b);
    const lo = tint(warm ? WARM_LO : G_LOW, j), hi = tint(warm ? WARM_HI : G_HIGH, j), m = mix(lo, hi, 0.4);
    pane("glass", side, at, a, b, h0, mid, 0, [lo, lo, m, m]);
    pane("glass", side, at, a, b, mid, h1, 0, [m, m, hi, hi], h1b);
    if (!warm && b - a > 3.5 && r() < 0.22) {
      const w = (b - a) * (0.25 + r() * 0.2), left = r() < 0.5, c = tint(DRAPE, 0.8 + r() * 0.2);
      pane("glass", side, at, left ? a : b - w, left ? a + w : b, h0, Math.min(h1, h1b), 0.12, [tint(c, 0.8), tint(c, 0.8), c, c]);
    }
  }
  const M = 0.11;   // half a mullion's width, feet
  const GL = -0.4;  // the glass sits this far behind the face of the mullions
  const off = (side, at, d) => (side === "S" || side === "W" ? at - d : at + d);
  // Panes, mullions and window sashes for one floor of a wall; `head(x)` is the top when it slopes
  function glazing(side, at, cells, h0, h1, { transom = 0, kindOf = (k) => k, head = null } = {}) {
    const g = off(side, at, GL);
    cells.forEach(([k0, a, b], i) => {
      if (k0 === "P") return;
      const k = kindOf(k0, a, b), t0 = head ? head(a) : h1, t1 = head ? head(b) : h1;
      glassPane(side, g, a, b, h0, t0, k, t1);
      const next = cells[i + 1];
      if (next && next[0] !== "P") onWall("metal", side, g, b - M, b + M, h0, Math.min(t1, head ? head(b + M) : h1), 0, 0.4, MULL, "tb");
      if (transom) onWall("metal", side, g, a + M, b - M, transom - 0.1, transom + 0.1, 0, 0.36, MULL, side === "S" || side === "N" ? "ew" : "ns");
      if (k0 === "O") {   // the opening sash: a rail 2 ft 6 in up, and a heavier frame round the light above it
        const s1 = transom ? transom - 0.1 : h1, skip = side === "S" || side === "N" ? "ew" : "ns";
        onWall("metal", side, g, a + M, b - M, h0 + 2.2, h0 + 2.5, 0, 0.44, MULL, skip);
        onWall("metal", side, g, a + M, a + M + 0.17, h0 + 2.5, s1, 0, 0.3, MULL, "tb");
        onWall("metal", side, g, b - M - 0.17, b - M, h0 + 2.5, s1, 0, 0.3, MULL, "tb");
      }
    });
  }

  /* ---- the window-wall tower, floors 2 to 12 ---- */
  const C = Object.fromEntries(Object.entries(CELLS).map(([s, f]) => [s, Object.fromEntries(Object.entries(f).map(([k, v]) => [k, parse(v)]))]));
  // [side, plane, from, to, inside the dark frame?]
  const WALLS = [["S", 0, 0, FRAME_S, true], ["S", EAST_S, FRAME_S, U1, false], ["W", 0, 0, V1, true], ["E", U1, EAST_S, WING, false],
    ["E", JOG_U, WING - 0.5, JOG_V, false], ["E", ELL, JOG_V, V1, true], ["N", V1, 0, ELL, true], ["N", WING, JOG_U - 0.5, U1, false]];
  for (const [side, at, a, b, dark] of WALLS) {
    const list = (f) => clip(C[side][f].map(([k, p, q]) => (!dark && k === "P" ? ["S", p, q] : [k, p, q])), a, b);
    for (let lv = 2; lv <= 11; lv++) {
      const lo = LV[lv - 1], hi = LV[lv], top = dark && lv === 11 ? 115.2 : hi - 0.95, cells = list(lv === 2 ? "2" : "7");
      cells[0][1] = a; cells[cells.length - 1][2] = b;
      glazing(side, at, cells, lo + 0.2, top, { transom: lv === 11 ? hi - 3.6 : 0 });
      // the slab edge cover: silver, but black on every third floor of the dark frame
      const black = dark && [3, 6, 9].includes(lv);
      onWall("metal", side, off(side, at, GL), a, b, lo - 0.95, lo + 0.2, 0, 0.48, black ? BLACK : SILVER);
    }
    if (dark) {
      // the dark piers: the wide bays' run from the ground (the first floor draws those), the ones between from the third floor
      const from2 = parse(CELLS[side]["2"]).filter((c) => c[0] === "P");
      for (const [k, p, q] of list("7")) {
        if (k !== "P") continue;
        const full = side === "E" || side === "N" || from2.some((c) => Math.abs(c[1] - p) < 1);
        const h0 = full ? (side === "S" || side === "W" ? 3.3 : 16) : LV[2] - 0.95;
        onWall("metal", side, off(side, at, GL), p, q, h0, 115.2, 0, 0.75, BLACK, "t");
      }
      onWall("metal", side, off(side, at, GL), a - (side === "S" || side === "N" ? 0.35 : 0), b, 115.2, 117.9, 0, 0.85, BLACK);
    }
  }
  // the dark frame's return where the south wall steps back, and the notch's short south-facing wall
  box("metal", FRAME_S - 0.6, FRAME_S, 16, 117.9, -0.3, EAST_S + 0.5, BLACK, "bwns");
  quad("metal", [[JOG_U - 0.4, 16, JOG_V], [ELL, 16, JOG_V], [ELL, 117.9, JOG_V], [JOG_U - 0.4, 117.9, JOG_V]], [0, 0, -1], BLACK);
  quad("glass", [[JOG_U - 0.4, 117.9, JOG_V], [ELL - 0.4, 117.9, JOG_V], [ELL - 0.4, 128.8, JOG_V], [JOG_U - 0.4, 128.8, JOG_V]], [0, 0, -1], G_SPAN);

  /* ---- floor 12: homes, and the club rooms under the saw-tooth roofs ---- */
  const ends = (l, a, b) => { l[0][1] = a; l[l.length - 1][2] = b; return l; };   // cells that reach both ends of their wall
  const F12 = 117.2, T12 = 128.75, X12 = 125.7;
  // dark posts where two glass walls meet at a corner
  for (const [u0, u1, v0, v1] of [[U1 - 0.5, U1, EAST_S, EAST_S + 0.5], [U1 - 0.5, U1, WING - 0.5, WING], [ELL - 0.5, ELL, V1 - 0.5, V1], [1.2, 1.55, EAST_S, EAST_S + 0.36]])
    box("metal", u0, u1, u1 === U1 ? 16 : 117.9, u0 < 2 ? 133 : 128.75, v0, v1, MULL, "tb");
  const s12 = clip(C.S["12"], 1.2, U1);
  // the club rooms' warm light, on the front and the deck side
  const warm = (k) => (k === "S" ? "S" : "W");
  glazing("S", EAST_S, clip(s12, 1.2, 26), 117.9, T12, { transom: X12, kindOf: warm, head: under });
  glazing("S", EAST_S, clip(s12, 26, 50.2), 117.9, T12, { transom: X12, kindOf: warm, head: under });
  glazing("S", EAST_S, clip(s12, 50.2, FRAME_S), 117.9, T12, { transom: X12 });
  glazing("S", EAST_S, clip(s12, FRAME_S, U1), F12, T12, { transom: X12 });
  for (const [a, b] of [[1.2, 50.2]]) onWall("metal", "S", EAST_S - GL, a, b, 128.6, 128.95, 0, 0.42, MULL, "");
  box("metal", FRAME_S, U1 + 0.08, 116.05, 117.2, EAST_S - 0.08, EAST_S + 0.5, SILVER, "new");
  glazing("E", U1, ends(clip(C.E["12"], EAST_S, WING), EAST_S, WING), F12, T12, { transom: X12 });
  onWall("metal", "E", U1 + GL, EAST_S, WING, 116.05, 117.2, 0, 0.48, SILVER);
  glazing("E", JOG_U, ends(clip(C.E["12"], WING, JOG_V), WING - 0.5, JOG_V), F12, T12, { transom: X12 });
  onWall("metal", "E", JOG_U + GL, WING - 0.5, JOG_V, 116.05, 117.2, 0, 0.48, SILVER);
  glazing("E", ELL, ends(clip(C.E["12"], JOG_V, V1), JOG_V, V1), 117.9, T12, { transom: X12 });
  glazing("N", V1, ends(clip(C.N["12"], DECK_U, ELL), DECK_U, ELL), 117.9, T12, { transom: X12 });
  const n12 = clip(C.N["12"], JOG_U, U1); n12[0][1] = JOG_U - 0.5;
  glazing("N", WING, n12, F12, T12, { transom: X12 });
  onWall("metal", "N", WING + GL, JOG_U - 0.5, U1, 116.05, 117.2, 0, 0.48, SILVER);
  // the club room's west and north walls
  glazing("W", 1.2, ends(clip(C.W["12"], EAST_S + 0.4, DECK_V), EAST_S + 0.4, DECK_V), 117.9, T12, { transom: X12, kindOf: warm, head: () => under(1.2) });
  onWall("metal", "W", 1.2 - GL, EAST_S + 0.4, DECK_V, 128.6, 128.95, 0, 0.42, MULL, "");
  const nClub = [1.2, 5.4, 9.4, 13.4, 17.4, 21.4, 26, DECK_U].slice(0, -1).map((a, i, l) => ["G", a, l[i + 1] || DECK_U]);
  glazing("N", DECK_V, nClub, 117.4, T12, { transom: X12, kindOf: warm, head: (u) => Math.min(under(u), u >= 26 ? 128.75 : 200) });
  onWall("metal", "N", DECK_V + GL, 1.2, DECK_U, 128.6, 128.95, 0, 0.42, MULL, "");
  // the deck's east side: window wall by the lifts, then silver metal panels
  const wDeck = clip(C.W["12"], DECK_V, V1);
  glazing("W", DECK_U, ends(clip(wDeck, DECK_V, 61.6), DECK_V, 61.6), 117.4, T12, { transom: X12, kindOf: warm });
  for (const [, a, b] of clip(wDeck, 61.6, V1)) {
    const c = tint(SILVERWALL, 0.95 + r() * 0.1);
    pane("metal", "W", DECK_U, a, b, 117.3, T12, 0.1, c);
    onWall("metal", "W", DECK_U, b - 0.06, b + 0.06, 117.3, T12, 0.1, 0.14, MULL, "tb");
  }
  for (const v of [37.4, 113.1]) {   // the two doors to the deck
    onWall("metal", "W", DECK_U, v, v + 3.6, 117.3, 125.2, 0.1, 0.34, MULL, "");
    pane("glass", "W", DECK_U, v + 0.4, v + 3.2, 117.7, 124.7, 0.36, G_HIGH);
  }

  /* ---- roof ---- */
  const RF = 129.5, CT = 130.7, CB = 128.7;
  const flat = (mat, u0, u1, v0, v1, h, c) => quad(mat, [[u0, h, v0], [u1, h, v0], [u1, h, v1], [u0, h, v1]], [0, 1, 0], c);
  flat("matte", 26, 50.2, DECK_V - 0.4, WING, RF - 0.02, MEMB);
  flat("matte", 50.2, U1 - 0.5, EAST_S + 0.5, WING, RF - 0.02, MEMB);
  flat("matte", DECK_U, JOG_U - 0.6, WING, V1 - 0.5, RF - 0.02, MEMB);
  flat("matte", JOG_U - 0.6, ELL - 0.5, JOG_V, V1 - 0.5, RF - 0.02, MEMB);
  // the cornice: a dark metal band that stands 0.5 ft proud and rises 1 ft 2 in over the roof, with a lip inside
  const O = 0.5, I = 0.9;
  const band = (u0, u1, v0, v1, skip = "") => box("metal", u0, u1, CB, CT, v0, v1, BLACK, skip);
  band(50.2, U1 + O, EAST_S - O, EAST_S + I);
  band(U1 - I, U1 + O, EAST_S + I, WING - I);
  band(JOG_U - I, U1 + O, WING - I, WING + O);
  band(JOG_U - I, JOG_U + O, WING + O, JOG_V - O);
  band(JOG_U - I, ELL + O, JOG_V - O, JOG_V + I);
  band(ELL - I, ELL + O, JOG_V + I, V1 - I);
  band(DECK_U - O, ELL + O, V1 - I, V1 + O);
  band(DECK_U - O, DECK_U + I, DECK_V + 0.4, V1 - I);
  band(DECK_U + I, 50.2, DECK_V - 0.6, DECK_V + 0.4);

  // the two saw-tooth roofs: sloping slabs, high edge to the west, with a glass front under the second one
  TOOTH.forEach(([a, b], i) => {
    const v0 = EAST_S - 0.7, v1 = DECK_V + 0.5, ha = toothTop(i, a), hb = toothTop(i, b), t = TOOTH_T;
    const p = (u, h, v) => [u, h, v], c = BLACK, topc = col("#c9c9c5"), s = 0.9;
    const at = (u) => toothTop(i, u);
    quad("metal", [p(a, ha, v0), p(b, hb, v0), p(b, hb, v1), p(a, ha, v1)], [0.2, 1, 0], c);
    quad("matte", [p(a + s, at(a + s) + 0.06, v0 + s), p(b - 0.2, at(b - 0.2) + 0.06, v0 + s), p(b - 0.2, at(b - 0.2) + 0.06, v1 - s), p(a + s, at(a + s) + 0.06, v1 - s)], [0.2, 1, 0], topc);
    quad("metal", [p(a, ha - t, v0), p(b, hb - t, v0), p(b, hb - t, v1), p(a, ha - t, v1)], [-0.2, -1, 0], WOOD);
    quad("metal", [p(a, ha - t, v0), p(b, hb - t, v0), p(b, hb, v0), p(a, ha, v0)], [0, 0, -1], c);
    quad("metal", [p(a, ha - t, v1), p(b, hb - t, v1), p(b, hb, v1), p(a, ha, v1)], [0, 0, 1], c);
    quad("metal", [p(a, ha - t, v0), p(a, ha - t, v1), p(a, ha, v1), p(a, ha, v0)], [-1, 0, 0], c);
    quad("metal", [p(b, hb - t, v0), p(b, hb - t, v1), p(b, hb, v1), p(b, hb, v0)], [1, 0, 0], c);
  });
  const clere = []; for (let i = 0; i < 9; i++) clere.push(["G", EAST_S + 0.4 + i * 3.8, EAST_S + 0.4 + (i + 1) * 3.8]);
  glazing("W", 26, clere, toothTop(0, 26) - 0.3, toothTop(1, 26) - TOOTH_T, { kindOf: warm });
  // the second roof's north end, over the main roof
  [26, 32, 38, 44, 50.2].forEach((u, i, l) => { if (l[i + 1]) pane("glass", "N", DECK_V - 0.1, u, l[i + 1], RF, under(u + 0.01), 0, tint(G_LOW, 0.9 + r() * 0.2), Math.max(RF, under(l[i + 1]))); });

  if (rooftop) {
    const U = (u0, u1, v0, v1, h, c = UNIT) => box("matte", u0, u1, RF - 0.02, RF + h, v0, v1, c);
    U(40.4, 53.9, 42, 51, 4.6, col("#8c8f92")); U(53.9, 61, 42, 51, 5.3, col("#8c8f92"));        // lift overruns
    U(62.5, 65.8, 60.5, 68.5, 7); U(65.8, 79.2, 60, 69, 9.1); U(79.2, 83.6, 60.8, 68.2, 7.5);     // the big air unit and its ends
    for (let i = 0; i < 5; i++) box("matte", 67 + i * 2.4, 68.8 + i * 2.4, RF + 1.5, RF + 7.6, 59.8, 60, LOUV, "n");
    U(68, 71, 72, 74.5, 3, col("#9a9da0"));
    // the cooling tower on its frame: legs, basin, louvred intake, casing, fan ring
    const T = [104.5, 113.4, 40.8, 49.3];
    for (const u of [T[0] - 0.3, T[1] - 0.4]) for (const v of [T[2], T[3] - 0.7]) U(u, u + 0.7, v, v + 0.7, 2.6, col("#7d8286"));
    box("matte", T[0], T[1], RF + 2.6, RF + 5, T[2], T[3], UNIT, "");
    box("matte", T[0] + 0.3, T[1] - 0.3, RF + 5, RF + 6.9, T[2] + 0.3, T[3] - 0.3, LOUV, "tb");
    for (let i = 0; i < 8; i++) for (const v of [T[2], T[3] - 0.2]) box("matte", T[0] + 0.4 + i * 1.12, T[0] + 0.7 + i * 1.12, RF + 5, RF + 6.9, v, v + 0.2, UNIT, "tb");
    box("matte", T[0], T[1], RF + 6.9, RF + 16.2, T[2], T[3], UNIT, "");
    disc(108.95, 45.05, RF + 16.2, RF + 17.4, 3.5, col("#6e7377"), col("#3a3e41"));
    for (const [u, v] of [[96, 24], [121, 24], [135, 60], [90, 60], [48, 96], [60, 122], [44, 128]]) disc(u, v, RF - 0.02, RF + 2.2, 0.55, UNIT, col("#707579"), 10);
    U(58, 62, 100, 106, 3.2); U(86, 90, 30, 34, 3); U(128, 133, 34, 38, 2.6);
    // the roof hatch and its rail
    U(123.6, 126.6, 46.8, 50.2, 1, col("#8b8f92"));
    rail([[122.7, 46], [127.6, 46], [127.6, 51], [122.7, 51], [122.7, 46]], RF, 3.4, 2.45);
  }
  // A capped drum
  function disc(u, v, h0, h1, rad, c, cap, n = 20) {
    for (let i = 0; i < n; i++) {
      const a = i / n * 2 * Math.PI, b = (i + 1) / n * 2 * Math.PI, A = [u + rad * Math.cos(a), v + rad * Math.sin(a)], B = [u + rad * Math.cos(b), v + rad * Math.sin(b)];
      quad("matte", [[A[0], h0, A[1]], [B[0], h0, B[1]], [B[0], h1, B[1]], [A[0], h1, A[1]]], [Math.cos((a + b) / 2), 0, Math.sin((a + b) / 2)], c);
      if (i % 2 === 0) { const e = (i + 2) / n * 2 * Math.PI; quad("matte", [[u, h1, v], [A[0], h1, A[1]], [B[0], h1, B[1]], [u + rad * Math.cos(e), h1, v + rad * Math.sin(e)]], [0, 1, 0], cap); }
    }
  }
  // Metal rails and posts along a path; `step` is the picket spacing
  function rail(path, h, height, step, c = MULL, w = 0.09) {
    for (let i = 0; i + 1 < path.length; i++) {
      const [a, b] = [path[i], path[i + 1]], along = Math.abs(b[0] - a[0]) > Math.abs(b[1] - a[1]), len = along ? Math.abs(b[0] - a[0]) : Math.abs(b[1] - a[1]);
      const lo = [Math.min(a[0], b[0]), Math.min(a[1], b[1])], n = Math.max(1, Math.round(len / step));
      for (const y of [h + 0.3, h + height - 0.2]) box("metal", lo[0] - (along ? 0 : w), along ? lo[0] + len : lo[0] + w, y, y + 0.2, lo[1] - (along ? w : 0), along ? lo[1] + w : lo[1] + len, c, "");
      for (let j = 0; j <= n; j++) {
        const x = lo[0] + (along ? len * j / n : 0), y = lo[1] + (along ? 0 : len * j / n), t = w * 0.7;
        box("metal", x - t, x + t, h, h + height - 0.2, y - t, y + t, c, "tb");
      }
    }
  }
  // A planter: a dark metal box with a mound of leaves
  function planter(u0, u1, v0, v1, h, tall, leaf = 1.2) {
    box("metal", u0, u1, h, h + tall, v0, v1, col("#4a4e51"));
    clump(u0 + 0.15, u1 - 0.15, v0 + 0.15, v1 - 0.15, h + tall - 0.1, leaf);
  }
  // Low leafy mounds filling a bed: rounded six-sided tufts in several greens
  function clump(u0, u1, v0, v1, h, height) {
    const s = Math.max(1.1, Math.min(2.4, Math.min(u1 - u0, v1 - v0))), nu = Math.max(1, Math.round((u1 - u0) / s)), nv = Math.max(1, Math.round((v1 - v0) / s));
    for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) {
      const u = u0 + (u1 - u0) * (i + 0.5) / nu, v = v0 + (v1 - v0) * (j + 0.5) / nv, ru = (u1 - u0) / nu * 0.62, rv = (v1 - v0) / nv * 0.62;
      const top = height * (0.75 + r() * 0.4), c = tint(mix(col("#4f6b34"), col("#7e9350"), r()), 0.9 + r() * 0.2), n = 10, a0 = r();
      const ring = (k, f, y) => { const a = (k / n + a0) * 2 * Math.PI; return [u + ru * f * Math.cos(a), h + y, v + rv * f * Math.sin(a)]; };
      for (let k = 0; k < n; k++) {
        const m = (k + 0.5 + a0 * n) / n * 2 * Math.PI, o = [Math.cos(m), 0.3, Math.sin(m)], N = (q, y) => { const a = (q / n + a0) * 2 * Math.PI, w = Math.sqrt(1 - y * y); return [w * Math.cos(a), y, w * Math.sin(a)]; };
        quad("leaf", [ring(k, 1, 0), ring(k + 1, 1, 0), ring(k + 1, 0.82, top * 0.7), ring(k, 0.82, top * 0.7)], o, [tint(c, 0.7), tint(c, 0.7), c, c], [N(k, 0.1), N(k + 1, 0.1), N(k + 1, 0.6), N(k, 0.6)]);
        if (k % 2 === 0) quad("leaf", [[u, h + top, v], ring(k, 0.82, top * 0.7), ring(k + 1, 0.82, top * 0.7), ring(k + 2, 0.82, top * 0.7)], [0, 1, 0], c, [[0, 1, 0], N(k, 0.6), N(k + 1, 0.6), N(k + 2, 0.6)]);
      }
    }
  }

  /* ---- the pool deck, 12th floor ---- */
  const DK = 117.4;
  {
    const P = col("#cdbfa8"), pool = [8.6, 20.6, 72.3, 112.3], in0 = 0.9;
    // pavers, in four pieces round the pool
    flat("paver", in0, DECK_U, DECK_V, pool[2], DK, P); flat("paver", in0, DECK_U, pool[3], V1 - in0, DK, P);
    flat("paver", in0, pool[0], pool[2], pool[3], DK, P); flat("paver", pool[1], DECK_U, pool[2], pool[3], DK, P);
    // the inside of the parapet round the deck, and the ledges behind the dark frame's cap
    box("metal", -0.4, in0, 115.2, 117.9, 0.4, V1, BLACK, "bw");
    box("metal", in0, DECK_U, 115.2, 117.9, V1 - in0, V1 + 0.4, BLACK, "bn");
    box("metal", in0, FRAME_S, 115.2, 117.9, -0.4, EAST_S + 0.45, BLACK, "bs");
    // the pool: pale rim, water a few inches down
    const rim = col("#dfe3e4");
    box("matte", pool[0] - 0.8, pool[1] + 0.8, DK - 0.1, DK + 0.12, pool[2] - 0.8, pool[2], rim); box("matte", pool[0] - 0.8, pool[1] + 0.8, DK - 0.1, DK + 0.12, pool[3], pool[3] + 0.8, rim);
    box("matte", pool[0] - 0.8, pool[0], DK - 0.1, DK + 0.12, pool[2], pool[3], rim); box("matte", pool[1], pool[1] + 0.8, DK - 0.1, DK + 0.12, pool[2], pool[3], rim);
    const wa = col("#2f6c96"), wb = col("#5da3c4");
    for (let i = 0; i < 8; i++) { const a = pool[2] + 5 * i, m = (x) => mix(wa, wb, x); quad("glass", [[pool[0], DK - 0.09, a], [pool[1], DK - 0.09, a], [pool[1], DK - 0.09, a + 5], [pool[0], DK - 0.09, a + 5]], [0, 1, 0], [m(i / 8), m(i / 8), m((i + 1) / 8), m((i + 1) / 8)]); }
    // glass guard along the west and north edges, on posts
    const gA = [[0.35, DECK_V + 0.6], [0.35, V1 - 0.3]], gB = [[0.35, V1 - 0.3], [DECK_U - 0.6, V1 - 0.3]], gc = col("#a9c3cc");
    for (const [a, b] of [gA, gB]) {
      const seg = Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / 4.2), al = Math.abs(b[0] - a[0]) > 1;
      quad("guard", [[a[0], 118.1, a[1]], [b[0], 118.1, b[1]], [b[0], 121.1, b[1]], [a[0], 121.1, a[1]]], al ? [0, 0, 1] : [-1, 0, 0], gc);
      for (let i = 0; i <= seg; i++) { const u = a[0] + (b[0] - a[0]) * i / seg, v = a[1] + (b[1] - a[1]) * i / seg; box("metal", u - 0.1, u + 0.1, 117.85, 121.2, v - 0.1, v + 0.1, MULL, "b"); }
      box("metal", Math.min(a[0], b[0]) - 0.1, Math.max(a[0], b[0]) + 0.1, 121.1, 121.28, Math.min(a[1], b[1]) - 0.1, Math.max(a[1], b[1]) + 0.1, MULL, "");
    }
    // the trellis over the grills: four posts, a dark frame, wood purlins
    const T = [3.7, 25.2, 37.4, 54.8];
    for (const u of [T[0], T[1] - 0.5]) for (const v of [T[2], T[3] - 0.5]) box("metal", u, u + 0.5, DK, 127.9, v, v + 0.5, BLACK, "bt");
    box("metal", T[0] - 0.6, T[1] + 0.6, 127.9, 128.9, T[2] - 0.1, T[2] + 0.5, BLACK, ""); box("metal", T[0] - 0.6, T[1] + 0.6, 127.9, 128.9, T[3] - 0.5, T[3] + 0.1, BLACK, "");
    box("metal", T[0] - 0.6, T[0], 127.9, 128.9, T[2] + 0.5, T[3] - 0.5, BLACK, ""); box("metal", T[1], T[1] + 0.6, 127.9, 128.9, T[2] + 0.5, T[3] - 0.5, BLACK, "");
    for (let i = 0; i < 15; i++) { const v = T[2] + 1.2 + i * 1.03; box("matte", T[0], T[1], 128.15, 128.75, v, v + 0.25, WOOD, "ew"); }
    // planters, grills, fire tables, loungers, tables: placed as on the level 12 plan
    for (const [a, b] of [[1.6, 7.4], [7.6, 13.4], [19.6, 25.4], [25.6, 31.2]]) planter(a, b, 126, 127.9, DK, 1.8, 1.4);
    for (let i = 0; i < 4; i++) planter(1.6 + i * 6, 7.4 + i * 6, 58.3, 61, DK, 2, 1.3);
    for (const v of [117, 100.8, 84.4]) planter(1.6, 4, v - 0.6, v + 0.6, DK, 2.8, 1);
    box("metal", 30.3, 31.7, DK, DK + 1.2, 68, 111.5, col("#4a4e51"));   // the clipped hedge along the metal wall
    for (let i = 0; i < 29; i++) box("leaf", 30.35 - r() * 0.12, 31.7, DK + 1.2, DK + 5 + r() * 0.15, 68.1 + i * 1.495, 68.1 + (i + 1) * 1.495, tint(col("#4d6b35"), 0.85 + r() * 0.3), "be");
    box("matte", 4.5, 24.4, DK, DK + 3, 53.4, 56.2, col("#5c5a57")); box("matte", 4.3, 24.6, DK + 3, DK + 3.2, 53.2, 56.4, col("#d5d2cb"), "");
    for (const u of [6, 11, 19]) box("metal", u, u + 3, DK + 3.2, DK + 4.2, 53.8, 55.8, col("#a7abad"));
    for (const [u0, u1, v0, v1] of [[15.5, 17.4, 135.5, 141.2], [7.8, 10.6, 134.4, 136], [22.4, 25.2, 134.4, 136]]) { box("matte", u0, u1, DK, DK + 1.5, v0, v1, col("#6b6864")); box("metal", u0 + 0.5, u1 - 0.5, DK + 1.5, DK + 1.6, v0 + 0.4, v1 - 0.4, LOUV); }
    const CUSH = col("#ece9e2");
    for (let i = 0; i < 9; i++) {   // loungers down the east side, feet to the water
      const v = 73.5 + i * 4.3;
      box("matte", 22.9, 29.4, DK, DK + 0.75, v, v + 2.3, WOOD); box("matte", 22.8, 27, DK + 0.75, DK + 1.2, v, v + 2.3, CUSH, "b");
      quad("matte", [[27, DK + 1.2, v], [29.5, DK + 2.9, v], [29.5, DK + 2.9, v + 2.3], [27, DK + 1.2, v + 2.3]], [-0.5, 1, 0], CUSH);
      quad("matte", [[27, DK + 0.75, v], [29.5, DK + 2.5, v], [29.5, DK + 2.9, v], [27, DK + 1.2, v]], [0, 0, -1], CUSH); quad("matte", [[27, DK + 0.75, v + 2.3], [29.5, DK + 2.5, v + 2.3], [29.5, DK + 2.9, v + 2.3], [27, DK + 1.2, v + 2.3]], [0, 0, 1], CUSH);
      quad("matte", [[29.5, DK + 0.75, v], [29.5, DK + 0.75, v + 2.3], [29.5, DK + 2.9, v + 2.3], [29.5, DK + 2.9, v]], [1, 0, 0], WOOD);
    }
    for (const v of [78, 91.5, 106]) { disc(3.6, v, DK, DK + 2.2, 1.3, col("#d8d5ce"), col("#e6e3dd"), 16); for (const d of [-3.4, 2.2]) { box("matte", 2.5, 4.7, DK, DK + 1.3, v + d, v + d + 1.6, CUSH); } }
    for (const [u, v] of [[6, 47], [13, 47], [20, 47], [10, 131.5], [23, 131.5]]) { disc(u + 1.5, v, DK, DK + 2.4, 1.6, col("#8b7355"), col("#a48763"), 16); for (const d of [-3.6, 2.2]) box("matte", u + 0.7, u + 2.3, DK, DK + 1.5, v + d, v + d + 1.4, CUSH); }
  }

  /* ---- the ground floor ---- */
  const GF = LV[1] - 0.95;   // the underside of the second floor's edge cover
  // the storefront: warm glass, the same mullion lines as the floors above, a granite curb and rails at 3 ft 6 in and 12 ft 9 in
  function storefront(side, at, a, b, cells, louvre) {
    const g = off(side, at, GL), list = clip(cells, a, b);
    if (!list.length) return;
    list[0][1] = a; list[list.length - 1][2] = b;
    const skip = side === "S" ? "ew" : "ns", head = louvre ? 12.8 : GF;
    glazing(side, at, list.map(([, p, q]) => ["G", p, q]), 1, head, { transom: 9.6, kindOf: () => "W" });
    onWall("matte", side, g, a, b, 0, 1, 0, 0.42, GRANITE, skip);
    onWall("metal", side, g, a, b, 3.35, 3.55, 0, 0.38, MULL, skip);
    onWall("metal", side, g, a, b, 12.7, 12.95, 0, 0.38, MULL, skip);
    if (louvre) {
      pane("metal", side, g, a, b, 12.95, GF, 0, LOUV);
      for (let h = 13.15; h < GF - 0.1; h += 0.36) onWall("metal", side, g, a, b, h, h + 0.12, 0, 0.3, BLACK, skip);
    }
  }
  const S2 = C.S["2"], W2 = C.W["2"];
  const piersS = [[0, 2.4], [24.2, 26.8], [47.9, 50.4], [70.4, 72.9]], piersW = W2.filter((c) => c[0] === "P").map(([, p, q]) => [p, q]);
  const between = (p) => p.slice(1).map((q, i) => [p[i][1], q[0]]);
  between(piersS).forEach(([a, b], i) => {
    if (i < 2) return storefront("S", 0, a, b, S2, false);
    storefront("S", 0, 61, b, S2, true);
    // the entrance: two glass doors under a steel and glass canopy with the address on its front edge
    const g = 0.4;
    pane("glass", "S", g, a, 61, 0, GF, 0, [WARM_LO, WARM_LO, WARM_HI, WARM_HI]);
    for (const u of [52.3, 55.4, 58.5]) onWall("metal", "S", g, u, u + 0.45, 0, 10.2, 0, 0.4, MULL, "tb");
    for (const h of [0, 10.2]) onWall("metal", "S", g, 52.3, 58.95, h, h + 0.5, 0, 0.4, MULL, "");
    onWall("metal", "S", g, 60.6, 61, 0, GF, 0, 0.4, MULL, "tb"); onWall("metal", "S", g, a, 60.6, 12.7, 12.95, 0, 0.38, MULL, "ew");
    for (const u of [55, 56]) onWall("metal", "S", g, u, u + 0.12, 3, 6.4, 0.4, 0.62, UNIT, "");
    const CB0 = 12.95, CB1 = 14.25;
    box("metal", 50.7, 60.8, CB0, CB1, -4.7, -4.35, BLACK, ""); box("metal", 50.7, 51.05, CB0, CB1, -4.35, 0, BLACK, ""); box("metal", 60.45, 60.8, CB0, CB1, -4.35, 0, BLACK, "");
    for (const u of [54.2, 57.4]) box("metal", u - 0.1, u + 0.1, CB0 + 0.5, CB1 - 0.1, -4.35, 0, BLACK, "sn");
    box("glass", 51.05, 60.45, CB0 + 0.35, CB0 + 0.45, -4.35, 0, G_HIGH, "ewns");
  });
  storefront("S", EAST_S, FRAME_S, 92.6, S2, true);
  // the bike room's door at the end of the glass
  onWall("metal", "S", EAST_S - GL, 92.6, 96, 0, 10.2, 0, 0.5, MULL, "b"); pane("glass", "S", EAST_S - GL, 93, 95.6, 0.5, 9.7, 0.52, WARM_HI);
  pane("metal", "S", EAST_S - GL, 92.6, 96, 10.2, GF, 0, LOUV);
  between(piersW).forEach(([a, b], i) => {
    if (i !== 5 && i !== 6) return storefront("W", 0, a, b, W2, i > 0 && b < 142);
    storefront("W", 0, a, b, W2, true);
  });
  // the corridor door on Jefferson
  onWall("metal", "W", -GL, 125.2, 128.8, 0, 10.2, 0, 0.5, MULL, "b"); pane("glass", "W", -GL, 125.6, 128.4, 0.5, 9.7, 0.52, WARM_HI);
  // the dark piers' granite feet, and a lit sconce on each
  for (const [side, list] of [["S", piersS], ["W", piersW]]) for (const [p, q] of list) {
    onWall("matte", side, -GL, p, q, 0, 3.3, 0, 0.85, GRANITE, "b");
    const m = (p + q) / 2; onWall("matte", side, off(side, -GL, 0.75), m - 0.12, m + 0.12, 8.9, 11.6, 0, 0.22, col("#f3e6c8"), "");
  }
  box("metal", FRAME_S - 0.6, FRAME_S - 0.06, 0, 16, -0.3, EAST_S + 0.4, BLACK, "bwns");

  // Van Buren's east end: brick, two banks of louvres, painted doors to the service rooms
  {
    const g = EAST_S, d = (a, b) => { onWall("metal", "S", g, a, b, 0, 10.2, 0, 0.2, DOOR, "b"); onWall("metal", "S", g, a, b, 10.2, 10.45, 0, 0.26, MULL, ""); };
    pane("brick", "S", g, 96, U1, 1.05, GF, 0, BRICK); onWall("matte", "S", g, 96, U1, 0, 1.05, 0, 0.12, GRANITE, "b");
    for (const [a, b] of [[96, 98.1], [122, 124], [147.6, U1]]) { onWall("brick", "S", g, a, b, 1.05, GF, 0, 0.45, BRICK, "tb"); onWall("matte", "S", g, a, b, 0, 1.05, 0, 0.5, GRANITE, "b"); onWall("matte", "S", g, (a + b) / 2 - 0.12, (a + b) / 2 + 0.12, 8.9, 11.6, 0.45, 0.66, col("#f3e6c8"), ""); }
    for (const [a, b] of [[98.1, 122], [124, 147.6]]) { onWall("metal", "S", g, a, b, 10.5, 12.8, 0, 0.06, LOUV, ""); for (let h = 10.6; h < 12.7; h += 0.36) onWall("metal", "S", g, a, b, h, h + 0.13, 0.06, 0.3, BLACK, "ew"); }
    d(98.7, 101.65); d(101.75, 104.7); d(106.2, 109.4); d(136.6, 140);
  }
  // Jefferson's north end: brick with louvres to the bike room
  {
    const g = 0.4;
    pane("brick", "W", g, V1 - 0.2, POD_N, 1.05, 16, 0, BRICK); onWall("matte", "W", g, V1, POD_N, 0, 1.05, 0, 0.12, GRANITE, "b");
    onWall("metal", "W", g, 145.5, 170, 10.5, 12.8, 0, 0.06, LOUV, ""); for (let h = 10.6; h < 12.7; h += 0.36) onWall("metal", "W", g, 145.5, 170, h, h + 0.13, 0.06, 0.3, BLACK, "ns");
  }
  // the alley side: light concrete block with garage doors, the loading dock, a fenced dog run, louvres and bollards
  {
    const g = U1 - 0.05, D = (a, b, h) => {
      onWall("metal", "E", g, a - 0.35, b + 0.35, 0, h + 0.4, 0, 0.1, DOOR, "b");
      for (let y = 0.1; y < h - 0.2; y += 1) onWall("metal", "E", g, a, b, y, Math.min(h, y + 0.86), 0.1, 0.22, col("#c2c4c4"), "");
      for (const v of [a - 1, b + 1]) disc(g + 1.6, v, 0, 3.5, 0.3, col("#c9a63a"), col("#c9a63a"), 8);
    };
    pane("block", "E", g, EAST_S + 2.2, WING, 0, GF, 0, BLOCK); pane("block", "E", g, WING, POD_N, 0, 16, 0, BLOCK);
    onWall("brick", "E", g, EAST_S - 0.4, EAST_S + 2.2, 0, GF, 0, 0.12, BRICK, "tb");
    D(30.3, 40.4, 14); D(77.9, 95.9, 10.5); D(133.8, 151.9, 10.7);
    for (const [a, b, lo, hi] of [[19, 27.2, 9.9, 13.8], [59.9, 61.8, 9.3, 11.2], [62.6, 74.6, 9.3, 11.2], [103.9, 107.7, 9.9, 11.2]]) { onWall("metal", "E", g, a, b, lo, hi, 0, 0.06, LOUV, ""); for (let h = lo + 0.1; h < hi - 0.1; h += 0.4) onWall("metal", "E", g, a, b, h, h + 0.14, 0.06, 0.25, UNIT, "ns"); }
    pane("matte", "E", g, 42.8, 58, 0.5, 12, 0.03, col("#2c2f31"));
    for (let i = 0; i <= 30; i++) onWall("metal", "E", g, 42.9 + i * 0.5, 43.05 + i * 0.5, 0.5, 8.6, 0.05, 0.22, BLACK, "b");
    for (const h of [0.5, 4.4, 8.4]) onWall("metal", "E", g, 42.8, 58.1, h, h + 0.22, 0.05, 0.27, BLACK, "");
    for (const v of [6, 10.6, 14.6]) disc(g + 1.6, v, 0, 3.5, 0.3, col("#c9a63a"), col("#c9a63a"), 8);
  }
  // the north wall, against the neighbour's brick wall that stays
  quad("block", [[0.4, 0, POD_N], [U1 - 0.05, 0, POD_N], [U1 - 0.05, 16, POD_N], [0.4, 16, POD_N]], [0, 0, 1], BLOCK);
  // the parapet's metal coping
  box("metal", 0.15, 1.15, 16, 16.45, V1 + 0.4, POD_N + 0.15, SILVER, ""); box("metal", 1.15, U1 + 0.2, 16, 16.45, POD_N - 0.85, POD_N + 0.15, SILVER, "");
  box("metal", U1 - 0.8, U1 + 0.2, 16, 16.45, WING + 0.5, POD_N - 0.85, SILVER, "");

  /* ---- the second floor's terraces and green roof ---- */
  {
    const P = col("#bdb8ae"), G = col("#7a8a55"), GR = col("#a8a39a"), h = 16.1;
    flat("matte", 1.15, U1 - 0.8, V1, POD_N - 0.85, 16.02, GR); flat("matte", ELL, U1 - 0.8, WING, V1, 16.02, GR); flat("matte", JOG_U, ELL, WING, JOG_V, 16.02, GR);
    if (terrace) {
      // sedum beds, inside a gravel border
      const bed = (a, b, c, d) => { const n = Math.max(1, Math.round((b - a) / 5)), m = Math.max(1, Math.round((d - c) / 5)); const hue = Array.from({ length: (n + 1) * (m + 1) }, () => tint(mix(G, col(r() < 0.3 ? "#a08a5c" : "#66803f"), r() * 0.7), 0.9 + r() * 0.2));
        for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) { const u = (k) => a + (b - a) * k / n, v = (k) => c + (d - c) * k / m; quad("leaf", [[u(i), 16.3, v(j)], [u(i + 1), 16.3, v(j)], [u(i + 1), 16.3, v(j + 1)], [u(i), 16.3, v(j + 1)]], [0, 1, 0], [hue[i * (m + 1) + j], hue[(i + 1) * (m + 1) + j], hue[(i + 1) * (m + 1) + j + 1], hue[i * (m + 1) + j + 1]]); } };
      const deck = (a, b, c, d) => box("paver", a, b, 16.02, h + 0.3, c, d, P);
      bed(3, 147, 164.4, 168.8); bed(31, 48, 146.5, 163); bed(76.5, 92.8, 121, 163); bed(139.6, 146.8, 90, 163); bed(95.2, 138.6, 156.4, 163); bed(86, 138.6, 89.5, 112.2);
      deck(1.3, 29.5, V1 + 0.6, 162.9); deck(49.4, 74.3, V1 + 0.6, 162.9); deck(ELL + 0.3, 94, 113.5, 119.4); deck(ELL + 0.3, 84.4, 88.2, 112.6); deck(94, 120.8, WING + 0.5, 87); deck(121.2, 148.2, WING + 0.5, 87);
      deck(94, 99.9, 113.5, 155.3); deck(132.4, 138.4, 113.5, 155.3); deck(99.9, 132.4, 113.5, 119.4); deck(99.9, 132.4, 149, 155.3);
      const lawn = col("#6f9348"); box("leaf", 99.9, 132.4, 16.02, 16.5, 119.4, 149, lawn);
      clump(100.4, 131.9, 146, 148.6, 16.45, 1.3); clump(100.4, 103, 120, 146, 16.45, 1.3);
      const HR = 16.35, R = (p) => rail(p, HR, 3.5, 0.62);
      R([[29.5, V1 + 0.8], [29.5, 162.9], [1.3, 162.9]]); R([[49.4, V1 + 0.8], [49.4, 162.9], [74.3, 162.9], [74.3, V1 + 0.8]]);
      R([[ELL + 0.5, 112.6], [84.4, 112.6], [84.4, 88.2]]); R([[94, WING + 0.8], [94, 87], [148.2, 87]]);
      rail([[0.65, V1 + 0.8], [0.65, POD_N - 0.4]], 16.45, 3.4, 0.62); rail([[U1 - 0.3, WING + 0.9], [U1 - 0.3, POD_N - 0.4]], 16.45, 3.4, 0.62);
      box("matte", 120.85, 121.15, HR, HR + 7, WING + 0.6, 87, WOOD);
      const CUSH = col("#dedad1");
      for (const [u, v] of [[8, 154], [20, 154], [56, 154], [67, 154], [79, 100], [102, 82.5], [112, 82.5], [130, 82.5], [140, 82.5], [105, 116.4], [115, 116.4], [125, 116.4], [135.4, 126], [135.4, 138], [96.7, 130], [96.7, 142]]) {
        disc(u, v, HR, HR + 2.3, 1.4, col("#8f8b84"), col("#a9a59d"), 14); for (const d of [-2.9, 1.6]) box("matte", u + d, u + d + 1.3, HR, HR + 1.4, v - 0.7, v + 0.7, CUSH);
      }
      // doors to the terraces
      for (const u of [16.6, 62.6]) { onWall("metal", "N", V1 + GL, u, u + 3.4, 16.4, 23.4, 0.44, 0.6, MULL, "b"); pane("glass", "N", V1 + GL, u + 0.4, u + 3, 16.8, 23, 0.62, G_HIGH); }
      for (const u of [104, 129]) { onWall("metal", "N", WING + GL, u, u + 3.4, 16.4, 23.4, 0.44, 0.6, MULL, "b"); pane("glass", "N", WING + GL, u + 0.4, u + 3, 16.8, 23, 0.62, G_HIGH); }
      for (const v of [90.9, 116.8]) { onWall("metal", "E", ELL + GL, v, v + 3.2, 16.4, 23.4, 0.44, 0.6, MULL, "b"); pane("glass", "E", ELL + GL, v + 0.4, v + 2.8, 16.8, 23, 0.62, G_HIGH); }
    }
  }

  /* ---- sidewalks, planting beds and street trees, as the ground floor plan shows them ---- */
  if (landscape) {
    const W0 = -16.9, S0 = -14.9, RAD = 12.5, H = 0.25, KERB = col("#a9a69f");
    // the corner's rounded kerb, as one fan from the building's corner
    const arc = []; for (let i = 0; i <= 12; i++) { const a = Math.PI + i / 12 * Math.PI / 2; arc.push([W0 + RAD + RAD * Math.cos(a), S0 + RAD + RAD * Math.sin(a)]); }
    const slab = (u0, u1, v0, v1) => { const nu = Math.max(1, Math.round((u1 - u0) / 5)), nv = Math.max(1, Math.round((v1 - v0) / 5)); for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) { const a = u0 + (u1 - u0) * i / nu, b = u0 + (u1 - u0) * (i + 1) / nu, c = v0 + (v1 - v0) * j / nv, d = v0 + (v1 - v0) * (j + 1) / nv; flat("matte", a, b, c, d, H, tint(WALK, 0.94 + r() * 0.1)); } };
    slab(W0, 0.4, S0 + RAD, POD_N); slab(W0 + RAD, U1, S0, S0 + RAD); slab(W0 + RAD, U1, S0 + RAD, EAST_S - 0.01);
    const O2 = [W0 + RAD, S0 + RAD];
    for (let i = 0; i < 12; i += 2) quad("matte", [[O2[0], H, O2[1]], [arc[i][0], H, arc[i][1]], [arc[i + 1][0], H, arc[i + 1][1]], [arc[i + 2][0], H, arc[i + 2][1]]], [0, 1, 0], WALK);
    // the kerb's face down to the street
    const edge = [[W0, POD_N], ...arc, [U1, S0], [U1, EAST_S]];
    for (let i = 0; i + 1 < edge.length; i++) { const [a, b] = [edge[i], edge[i + 1]], n = [-(b[1] - a[1]), 0, b[0] - a[0]], o = i + 2 === edge.length ? [1, 0, 0] : [n[0] * -1, 0, n[2] * -1]; const out = i === 0 ? [-1, 0, 0] : i <= 12 ? [Math.cos(Math.PI + (i - 0.5) / 12 * Math.PI / 2), 0, Math.sin(Math.PI + (i - 0.5) / 12 * Math.PI / 2)] : i === 13 ? [0, 0, -1] : o; quad("matte", [[a[0], -0.25, a[1]], [b[0], -0.25, b[1]], [b[0], H, b[1]], [a[0], H, a[1]]], out, KERB); }
    // the lot's paved strip along the alley
    box("matte", U1, 159.2, -0.25, 0.12, 99, POD_N, col("#9f9d98"), "bw");
    // planting beds with trees: three on Jefferson, four on Van Buren
    const beds = [[-14.5, -9.5, 121.2, 136.2], [-14.5, -9.5, 73.8, 108.8], [39.6, 50.8, -13.7, -10.1], [60.8, 80.8, -13.7, -10.1], [92.8, 125.4, -13.7, -10.1]];
    for (const [a, b, c, d] of beds) {
      for (const e of [[a, b, c, c + 0.3], [a, b, d - 0.3, d], [a, a + 0.3, c + 0.3, d - 0.3], [b - 0.3, b, c + 0.3, d - 0.3]]) box("matte", e[0], e[1], H, H + 0.5, e[2], e[3], GRANITE);
      flat("leaf", a + 0.3, b - 0.3, c + 0.3, d - 0.3, H + 0.3, col("#5b4a38")); clump(a + 0.6, b - 0.6, c + 0.6, d - 0.6, H + 0.3, 1.5);
    }
    for (const [u, v] of [[-12, 128.7], [-12, 103.7], [-12, 78.7], [45.2, -11.9], [70.8, -11.9], [97.9, -11.9], [120.1, -11.9]]) tree(u, v, H + 0.3, 21 + r() * 5);
  }
  // A young street tree: a tapered trunk, three limbs and a crown of overlapping leafy lobes
  function tree(u, v, h, tall) {
    const bark = col("#5d5146"), n = 7, tr = (y) => 0.42 - 0.2 * (y / (tall * 0.6));
    const ring = (y, k) => { const a = k / n * 2 * Math.PI; return [u + tr(y) * Math.cos(a), h + y, v + tr(y) * Math.sin(a)]; };
    for (let k = 0; k < n; k++) { const a = (k + 0.5) / n * 2 * Math.PI; quad("leaf", [ring(0, k), ring(0, k + 1), ring(tall * 0.6, k + 1), ring(tall * 0.6, k)], [Math.cos(a), 0, Math.sin(a)], bark); }
    const base = mix(col("#4c6b34"), col("#66853f"), r());
    for (let i = 0; i < 11; i++) {
      const a = i * 2.4 + r(), d = i === 0 ? 0 : 1.5 + r() * 1.3, y = tall * (i === 0 ? 0.8 : 0.48 + 0.038 * i), rad = 3 + r() * 0.9, seed = r() * 9;
      lobe(u + d * Math.cos(a), h + y, v + d * Math.sin(a), rad, seed, tint(base, 0.85 + r() * 0.3));
    }
  }
  function lobe(u, h, v, rad, seed, c) {
    const nA = 12, nB = 8, pt = (i, j) => { const a = i / nA * 2 * Math.PI, b = -Math.PI / 2 + j / nB * Math.PI, w = rad * (1 + 0.16 * Math.sin((i % nA) * 1.9 + seed + j * 1.7)); return [u + w * Math.cos(b) * Math.cos(a), h + w * 0.85 * Math.sin(b), v + w * Math.cos(b) * Math.sin(a)]; };
    const shade = (p) => tint(c, 0.78 + 0.3 * (p[1] - h + rad) / (2 * rad));
    for (let i = 0; i < nA; i++) for (let j = 0; j < nB; j++) { const q = [pt(i, j), pt(i + 1, j), pt(i + 1, j + 1), pt(i, j + 1)], m = (i + 0.5) / nA * 2 * Math.PI, e = -Math.PI / 2 + (j + 0.5) / nB * Math.PI;
      const o = [Math.cos(e) * Math.cos(m), Math.sin(e), Math.cos(e) * Math.sin(m)]; const Q = j === 0 ? [q[2], q[3], q[0], q[1]] : q, N = Q.map((p) => { const d = [p[0] - u, (p[1] - h) / 0.72, p[2] - v], l = Math.hypot(...d); return d.map((x) => x / l); });
      quad("leaf", Q, o, Q.map(shade), N); }
  }

  /* ---- one mesh per material ---- */
  let triangles = 0, materials = 0;
  for (const [k, b] of Object.entries(BUF)) {
    if (!b.i.length) continue;
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(b.p, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(b.n, 3));
    g.setAttribute("color", new THREE.Float32BufferAttribute(b.c, 3)); if (MAT[k].map) g.setAttribute("uv", new THREE.Float32BufferAttribute(b.t, 2));
    g.setIndex(b.i);
    const m = new THREE.Mesh(g, MAT[k]); m.name = k; m.castShadow = k !== "guard"; m.receiveShadow = true; inner.add(m);
    triangles += b.i.length / 3; materials++;
  }
  // the address on the canopy's front edge, as the south elevation shows it
  {
    const map = canvas(THREE, 512, 64, (g, w, h) => { g.fillStyle = "#34383c"; g.fillRect(0, 0, w, h); g.fillStyle = "#e9e7e1"; g.font = "600 42px Helvetica, Arial, sans-serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("566 W VAN BUREN", w / 2, h / 2 + 2); }, false);
    const g = new THREE.BufferGeometry(), a = 51.4, b = 60.1, h0 = 13.06, h1 = 14.14, v = -4.74, P = [[a, h0], [b, h0], [b, h1], [a, h1]];
    g.setAttribute("position", new THREE.Float32BufferAttribute(P.flatMap(([u, h]) => { const [x, z] = toLocal(u, v); return [x, h * FT, z]; }), 3));
    g.setAttribute("uv", new THREE.Float32BufferAttribute([0, 0, 1, 0, 1, 1, 0, 1], 2)); g.setIndex([0, 1, 2, 0, 2, 3]); g.computeVertexNormals();
    const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ map, color: map ? "#ffffff" : "#34383c", roughness: 0.7 })); m.name = "sign"; inner.add(m); triangles += 2; materials++;
  }

  const group = new THREE.Group(); group.name = "566-w-van-buren";
  const [ox, oz] = shift(origin); group.position.set(ox, 0, oz); group.add(inner);
  group.userData.counts = { triangles, materials };
  return group;
}

// The ground floor's outline, feet
const OUTLINE = [[0, 0], [U1, 0], [U1, POD_N], [0, POD_N]];
const ring = (pts, origin) => { const [ox, oz] = shift(origin); return pts.map(([u, v]) => { const [x, z] = toLocal(u, v); return [x + ox, z + oz]; }); };

// The building and its walks, one ring of [x, z] local metres round origin: clears the city layer's buildings and trees
export function vanBuren566Site(origin = VAN_BUREN_566_CENTRE) {
  return ring([[-17, -15], [U1, -15], [U1, 99], [159.2, 99], [159.2, POD_N], [-17, POD_N]], origin);
}
// The building as one flat closed ring [x, z, x, z, ...] of local metres round origin, so the map can hide its own copy
export function vanBuren566BuildingFootprints(origin = VAN_BUREN_566_CENTRE) {
  return [ring([...OUTLINE, OUTLINE[0]], origin).flat()];
}
