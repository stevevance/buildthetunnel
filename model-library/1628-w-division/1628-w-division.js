/*
 * 1628 W Division St ("Vision II"), Chicago: the 13-storey, 121-home apartment building in Wicker Park, behind the shops on
 * Division between Ashland and Paulina, as it will look when finished (building permit 100994035, issued 2026-04-09).
 * RDM Companies, developer; Kennedy Mann, architect; Norcon, general contractor.
 * Made for Chicago Cityscape's Real-Time Development Map; standalone, not in a film.
 *
 * WHICH DESIGN: Kennedy Mann's. Drawings dated 2022-07-15 (site plan, every floor plan, north and east elevations), published with
 * the permit in April 2026, and the architect's renderings. 13 floors, 121 homes (11 floors of 11) and a first-floor garage of 24
 * spaces, as the permit says. The 16-storey, 168-home design the City Council's 2019 ordinance describes isn't used, nor is an
 * older set of blue-sky renderings on the developer's page, whose shape is the same but whose windows differ.
 *
 * DRAWN: the brick garage floor and glazed lobby; floors 2 to 12 window by window, white and dark metal panel and dark brick; the
 * club floor with its terraces, trellis, planting and furniture; its green roof and screened units; the garage's green roof and
 * second-floor terraces; the entrance walk, beds, drive loop and lane to Division that the site plan shows.
 * NOT DRAWN: Vision I (1624 W Division, the four-storey neighbour whose wall this one meets), other neighbours, people, cars, the
 * open parking behind the building, the garage's inside.
 *
 * Coordinates: local metres, x east, y up, z south, about DIVISION_1628_CENTRE; right for any origin. y = 0 is the ground floor.
 * The building is laid out in feet in its own frame: u north-east from the garage's south-west wall, v north-west from the tower's
 * south-east face, h up; turned 48.4 degrees to the lot's long north-west line.
 *
 * MEASURED
 *   - Lot corner and direction: Cook County parcel 17-06-235-116 (2025). Walls 6 in inside its north-west and south-west lines.
 *   - Overall sizes written on the 13th floor plan: tower 138 ft 7 in by 55 ft 6 in, the middle standing 10 ft 2 in forward; the
 *     club room's walls. Column grid from the first floor plan.
 *   - Heights written on the elevations: second floor 13 ft, 10 ft a floor, 13th floor 124 ft, roof 140 ft 6 in (42.8 m).
 * SCALED FROM THE DRAWINGS (about 0.5 ft): garage walls and doors, lobby, second-floor terraces, screen (150 ft), drive and beds.
 * SCALED FROM THE RENDERINGS, each solved for its camera (about 1 ft): every window on all four sides, parapets, trellis, roof.
 * ASSUMED: joint spacing of the metal panels; curtains and room light; where furniture and plants stand; the trash and service
 *   doors' look; the colour of the blank walls that face the neighbours; plant and tree sizes.
 *
 * Sources and notes: model-library/1628-w-division/1628-w-division.md
 * About 34,000 triangles, 9 materials, small canvas textures. Options, all on: terraces, landscape.
 */
export const DIVISION_1628_CENTRE = [-87.6689749, 41.9040119];   // the middle of the tower (u 78, v 40), from the lot corner below
export const DIVISION_1628_BBOX = [-87.66930, 41.90344, -87.66861, 41.90426];   // [west, south, east, north]

const FT = 0.3048, KZ = 111070;
const CORNER = [-87.66928279, 41.90392769];   // the lot's west corner (Cook County parcel 17-06-235-116)
const YAW = Math.atan2(145.68, 129.27);       // its north-west line runs 48.4 degrees north of east
const COS = Math.cos(YAW), SIN = Math.sin(YAW), CORNER_U = -0.5, CORNER_V = 82.25;

// The building's own frame, feet
const G2 = 13, F13 = 124, ROOF = 140.5, PTOP = 144.7;   // second floor, 13th floor, main roof, its parapet
const U0 = 17.4, UC = 51, UE = 104.8, UP = 129.1, UF = 130.5, U1 = 156;   // tower's ends; the forward middle, its brick part
const V5 = 10.2, VN = 65.55, VP0 = 21, VP1 = 55;        // the ends' south-east face, the north-west face, the club room's walls
const GN = 81.75, GE = 154.9, GG = 149.4, GV = 66;      // the garage's north-west and north-east walls, and the step in the latter
const LOB = 91.5;                                       // the lobby's east end, where Vision I's wall begins

const K0 = 111320 * Math.cos(DIVISION_1628_CENTRE[1] * Math.PI / 180);
const CX = (CORNER[0] - DIVISION_1628_CENTRE[0]) * K0, CZ = (DIVISION_1628_CENTRE[1] - CORNER[1]) * KZ;
// (u, v) feet to local metres [x, z] round the centre
function toLocal(u, v) {
  const a = (u - CORNER_U) * FT, b = (v - CORNER_V) * FT;
  return [CX + a * COS - b * SIN, CZ - a * SIN - b * COS];
}
function shift(origin) {
  const k = 111320 * Math.cos(origin[1] * Math.PI / 180);
  return [(DIVISION_1628_CENTRE[0] - origin[0]) * k, (origin[1] - DIVISION_1628_CENTRE[1]) * KZ];
}
// A point of the published site plan (pixels, 1.808 to the foot, north up) in the building's frame
function plan(x, y) {
  const e = (x - 387) / 1.808, n = (428 - y) / 1.808;
  return [e * COS + n * SIN + CORNER_U, -e * SIN + n * COS + CORNER_V];
}

/*
 * Windows of one floor, wall by wall: [from, to, where the panes divide..., a pane written "r" has an opening light at the foot].
 * Read off the renderings after solving each for its camera.
 */
const WIN = {
  southMid: [[53, 64.2, "f3.4 f7.2 r"], [67.2, 76.8, "f4.4 r"], [79.5, 89.4, "f4.7 r"], [94.3, 99, "r"]],   // the dark middle, on the lobby side
  southBrick: [[107.4, 113.4, "f2 r"]],
  southEast: [[131.1, 140.2, "f3 r"], [143.7, 154, "f3 r"]],
  southWest: [[U0, 24.8, "f2.6 f5 f"], [27.6, 50.4, "f3.7 f8.8 r13.8 r18.9 f"]],
  west: [[V5, 33.5, "f5 r10 f13.6 f17 f20 r"], [46, 54, "f2.6 r"], [60.5, VN, "f"]],
  northWest: [[U0, 22.4, "f"], [26.5, 49, "r4 f7.5 r12.6 f16 r19.4 f"]],
  northMid: [[55.9, 58.6, "f"], [59.4, 68, "r4.2 f"], [69, 76.2, "r3.4 f"], [85, 92.2, "r3.6 f"], [93.7, 102, "r4.2 f"]],
  northBrick: [[106.3, 111.6, "r"], [116, 123, "f1.6 r"]],
  northEast: [[129.6, 135, "r"], [135.8, 144.6, "f4 r"], [145.4, 154, "f3.6 r"]],
  east: [[17.4, 20.2, "f"], [23.5, 26.5, "f"], [29.5, 32.3, "f"], [36.5, 50, "f3.4 f8.6 r"], [52.4, 62.9, "f5.3 f"]],
};

// Seeded random (mulberry32), so every build is the same
const rng = (seed) => () => {
  seed = (seed + 0x6D2B79F5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

// Small canvas textures; none in Node, where the materials keep their plain colours
function canvas(THREE, w, h, draw) {
  if (typeof document === "undefined") return null;
  const c = document.createElement("canvas"); c.width = w; c.height = h;
  draw(c.getContext("2d"), w, h);
  const t = new THREE.CanvasTexture(c);
  if (THREE.SRGBColorSpace) t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8;
  return t;
}
// Running-bond masonry: `rows` courses and `cols` units to a tile
const masonry = (THREE, rows, cols, joint, seed, low) => canvas(THREE, 256, 256, (g, w, h) => {
  const r = rng(seed); g.fillStyle = joint; g.fillRect(0, 0, w, h);
  for (let y = 0; y < rows; y++) for (let x = -1; x < cols; x++) {
    const s = low + Math.round(r() * (255 - low)), bw = w / cols, bh = h / rows;
    g.fillStyle = `rgb(${s},${s},${s})`; g.fillRect((x + (y % 2) / 2) * bw + 1, y * bh + 1, bw - 2, bh - 2);
  }
});
/*
 * Metal panel: a tile 5 ft wide and one floor (10 ft) high, with its joints. Painted rather than modelled, so they fade with
 * distance instead of shimmering.
 */
const panels = (THREE) => canvas(THREE, 128, 256, (g, w, h) => {
  g.fillStyle = "#ffffff"; g.fillRect(0, 0, w, h); g.fillStyle = "#b9b5b2";
  g.fillRect(0, 0, 2, h); for (const f of [0.1, 0.92]) g.fillRect(0, h * (1 - f), w, 2);
});
/*
 * Panes of glass, 8 by 2: the lower row whole, the upper with an opening light at the foot. Frames are painted (see above). Rooms,
 * curtains and blinds differ from pane to pane, as in the renderings.
 */
const PW = 8, PH = 2;
const panes = (THREE) => canvas(THREE, 1024, 512, (g) => {
  const r = rng(1628);
  for (let j = 0; j < PH; j++) for (let i = 0; i < PW; i++) {
    const x = i * 128, y = j * 256, k = 0.85 + r() * 0.3, c = (a, b, d) => `rgb(${[a, b, d].map((q) => Math.min(255, Math.round(q * k))).join()})`;
    const s = g.createLinearGradient(0, y, 0, y + 256);
    s.addColorStop(0, c(164, 172, 168)); s.addColorStop(0.5, c(126, 133, 126)); s.addColorStop(1, c(88, 93, 84));
    g.fillStyle = s; g.fillRect(x, y, 128, 256);
    if (i % 4 === 1) { g.fillStyle = "rgba(236,234,220,.72)"; g.fillRect(x, y, 128, 256); for (let q = 0; q < 8; q++) { g.fillStyle = "rgba(110,112,100,.2)"; g.fillRect(x + q * 16, y, 6, 256); } }   // curtain
    if (i % 4 === 2) { g.fillStyle = "rgba(34,35,31,.42)"; g.beginPath(); g.moveTo(x, y + 60); g.lineTo(x + 128, y + 170); g.lineTo(x + 128, y + 256); g.lineTo(x, y + 256); g.fill(); }              // a dark room
    if (i === 3) { g.fillStyle = "rgba(230,229,220,.5)"; g.fillRect(x, y, 128, 84); }                                    // a blind part way down
    g.fillStyle = "#24211f"; g.fillRect(x, y, 5, 256); g.fillRect(x + 123, y, 5, 256); g.fillRect(x, y, 128, 6); g.fillRect(x, y + 250, 128, 6);
    if (j === 0) { g.fillRect(x, y + 178, 128, 10); g.lineWidth = 6; g.strokeStyle = "#24211f"; g.strokeRect(x + 7, y + 188, 114, 60); }
  }
});
const speckle = (THREE, seed, lo, n) => canvas(THREE, 256, 256, (g) => {
  const r = rng(seed); g.fillStyle = "#e6e6e6"; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < n; i++) { const s = lo + Math.round(r() * (255 - lo)); g.fillStyle = `rgb(${s},${s},${s})`; g.fillRect(r() * 256, r() * 256, 4, 4); }
});

export function buildDivision1628({ THREE, origin = DIVISION_1628_CENTRE, terraces = true, landscape = true } = {}) {
  const inner = new THREE.Group(), r = rng(16);
  const col = (hex) => { const c = new THREE.Color(hex); return [c.r, c.g, c.b]; };
  const tint = (a, f) => a.map((x) => x * f);

  /* ---- materials: one per look; the shades within a look are vertex colours ---- */
  const std = (o) => new THREE.MeshStandardMaterial({ color: "#ffffff", vertexColors: true, roughness: 0.75, metalness: 0, ...o });
  const MAT = {
    glass: std({ roughness: 0.5, metalness: 0.1, map: panes(THREE) }),
    panel: std({ roughness: 0.65, metalness: 0.05, map: panels(THREE) }),
    metal: std({ roughness: 0.6, metalness: 0.15 }),
    brick: std({ roughness: 0.92, map: masonry(THREE, 12, 4, "#8b8480", 3, 200) }),
    block: std({ roughness: 0.95, map: masonry(THREE, 6, 3, "#cfccc7", 4, 228) }),
    paver: std({ roughness: 0.95, map: masonry(THREE, 4, 4, "#bdbab6", 5, 215) }),
    ground: std({ roughness: 1, map: speckle(THREE, 6, 205, 1500) }),
    grass: std({ roughness: 1, map: speckle(THREE, 7, 165, 5000) }),
    leaf: std({ roughness: 1 }),
  };
  const UV = { brick: [1 / 4, 1 / 4], block: [1 / 4, 1 / 4], paver: [1 / 8, 1 / 8], panel: [1 / 5, 1 / 10], ground: [1 / 20, 1 / 20], grass: [1 / 12, 1 / 12] };
  const BUF = Object.fromEntries(Object.keys(MAT).map((k) => [k, { p: [], n: [], c: [], t: [], i: [] }]));

  /*
   * One four-sided face, corners [u, h, v] in feet in order round it. `out` is the way it faces; the winding follows from it.
   * `c` is one colour, or four. `uv` gives texture corners; without it, they follow the face's place on the building.
   */
  function quad(mat, pts, out, c, { round = null, uv = null } = {}) {
    const b = BUF[mat], k = b.p.length / 3, four = Array.isArray(c[0]), s = UV[mat] || [0.1, 0.1];
    const e1 = pts[2].map((x, i) => x - pts[0][i]), e2 = pts[3].map((x, i) => x - pts[1][i]);
    let n = [e1[1] * e2[2] - e1[2] * e2[1], e1[2] * e2[0] - e1[0] * e2[2], e1[0] * e2[1] - e1[1] * e2[0]];
    const l = Math.hypot(...n) || 1; n = n.map((x) => x / l);
    // (u, h, v) is left-handed (v runs away from z), so a face whose normal agrees with `out` here is wound backwards
    const same = n[0] * out[0] + n[1] * out[1] + n[2] * out[2] > 0; if (!same) n = n.map((x) => -x);
    const turn = (m) => [m[0] * COS - m[2] * SIN, m[1], -m[0] * SIN - m[2] * COS], face = turn(n);
    pts.forEach((p, i) => {
      const [x, z] = toLocal(p[0], p[2]), q = four ? c[i] : c;
      b.p.push(x, p[1] * FT, z); b.n.push(...(round ? turn(round[i]) : face)); b.c.push(q[0], q[1], q[2]);
      if (uv) b.t.push(uv[i][0], uv[i][1]);
      else { const flat = Math.abs(n[1]) > 0.7, side = Math.abs(n[0]) > 0.7; b.t.push((side ? p[2] : p[0]) * s[0], (flat ? p[2] : p[1] - 3) * s[1]); }
    });
    if (same) b.i.push(k, k + 2, k + 1, k, k + 3, k + 2); else b.i.push(k, k + 1, k + 2, k, k + 2, k + 3);
  }
  // A box from (u0, h0, v0) to (u1, h1, v1); `skip` names the faces left off: e w n s t b
  function box(mat, u0, u1, h0, h1, v0, v1, c, skip = "b") {
    const f = (k, pts, o) => { if (!skip.includes(k)) quad(mat, pts, o, c); };
    f("t", [[u0, h1, v0], [u1, h1, v0], [u1, h1, v1], [u0, h1, v1]], [0, 1, 0]);
    f("b", [[u0, h0, v0], [u1, h0, v0], [u1, h0, v1], [u0, h0, v1]], [0, -1, 0]);
    f("s", [[u0, h0, v0], [u1, h0, v0], [u1, h1, v0], [u0, h1, v0]], [0, 0, -1]);
    f("n", [[u0, h0, v1], [u1, h0, v1], [u1, h1, v1], [u0, h1, v1]], [0, 0, 1]);
    f("w", [[u0, h0, v0], [u0, h0, v1], [u0, h1, v1], [u0, h1, v0]], [-1, 0, 0]);
    f("e", [[u1, h0, v0], [u1, h0, v1], [u1, h1, v1], [u1, h1, v0]], [1, 0, 0]);
  }
  // A flat polygon at height h
  function flat(mat, pts, h, c) {
    const V = pts.map(([u, v]) => new THREE.Vector2(u, v)), b = BUF[mat], s = UV[mat] || [0.1, 0.1], k = b.p.length / 3;
    const cw = THREE.ShapeUtils.area(V) < 0; if (cw) V.reverse();
    V.forEach((p) => { const [x, z] = toLocal(p.x, p.y); b.p.push(x, h * FT, z); b.n.push(0, 1, 0); b.c.push(...c); b.t.push(p.x * s[0], p.y * s[1]); });
    for (const t of THREE.ShapeUtils.triangulateShape(V, [])) b.i.push(k + t[0], k + t[1], k + t[2]);
  }
  const rect = (u0, u1, v0, v1) => [[u0, v0], [u1, v0], [u1, v1], [u0, v1]];
  // A raised slab with an edge: a walk, bed or curb
  function slab(mat, pts, h, c, edge = c, edgeMat = mat, h0 = 0) {
    flat(mat, pts, h, c);
    const a = THREE.ShapeUtils.area(pts.map(([u, v]) => new THREE.Vector2(u, v))) > 0 ? 1 : -1;
    pts.forEach((p, i) => { const q = pts[(i + 1) % pts.length]; quad(edgeMat, [[p[0], h0, p[1]], [q[0], h0, q[1]], [q[0], h, q[1]], [p[0], h, p[1]]], [a * (q[1] - p[1]), 0, -a * (q[0] - p[0])], edge); });
  }

  /* ---- walls: S faces south-east (the lobby), N north-west, W south-west, E north-east ---- */
  const OUT = { S: [0, 0, -1], N: [0, 0, 1], W: [-1, 0, 0], E: [1, 0, 0] };
  // A point on a wall: x along it, height h, d out from its plane
  const on = (side, at, x, h, d = 0) => (side === "S" ? [x, h, at - d] : side === "N" ? [x, h, at + d] : side === "W" ? [at - d, h, x] : [at + d, h, x]);
  const face = (mat, side, at, a, b, h0, h1, c, d = 0, uv = null) => { if (b - a > 0.01 && h1 - h0 > 0.01) quad(mat, [on(side, at, a, h0, d), on(side, at, b, h0, d), on(side, at, b, h1, d), on(side, at, a, h1, d)], OUT[side], c, { uv }); };
  // A bar standing out from a wall by d1, from d0
  function bar(mat, side, at, a, b, h0, h1, d0, d1, c) {
    const lo = at + (side === "S" || side === "W" ? -d1 : d0), hi = at + (side === "S" || side === "W" ? -d0 : d1), back = { S: "n", N: "s", W: "e", E: "w" }[side];
    if (side === "S" || side === "N") box(mat, a, b, h0, h1, lo, hi, c, back); else box(mat, lo, hi, h0, h1, a, b, c, back);
  }
  const DEEP = 0.5;   // how far the glass sits behind the wall's face
  // One pane, taken from the atlas; `light` tints it
  function pane(side, at, a, b, h0, h1, opens, light = [1, 1, 1]) {
    const i = Math.floor(r() * PW), flip = r() < 0.5, k = 0.86 + r() * 0.22, j = opens ? 1 : 0, e = 0.002;
    const x0 = (i + (flip ? 1 : 0)) / PW + (flip ? -e : e), x1 = (i + (flip ? 0 : 1)) / PW + (flip ? e : -e), y0 = j / PH + e, y1 = (j + 1) / PH - e;
    face("glass", side, at, a, b, h0, h1, tint(light, k), -DEEP, [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]);
  }
  // One window: its reveals and its panes. A window that reaches a corner meets the next wall's glass there.
  function window_(side, at, [a, b, spec], h0, h1, wall, light, corner = []) {
    const [mat, c] = wall, dim = tint(c, 0.82), ca = corner.includes("a"), cb = corner.includes("b"), P = (x, h, d) => on(side, at, x, h, d);
    const along = side === "S" || side === "N" ? (s) => [s, 0, 0] : (s) => [0, 0, s];
    if (!ca) quad(mat, [P(a, h0, 0), P(a, h0, -DEEP), P(a, h1, -DEEP), P(a, h1, 0)], along(1), dim);
    if (!cb) quad(mat, [P(b, h0, 0), P(b, h0, -DEEP), P(b, h1, -DEEP), P(b, h1, 0)], along(-1), dim);
    const own = side === "S" || side === "N", sa = ca && !own ? a + DEEP : a, sb = cb && !own ? b - DEEP : b;   // the corner's square of sill belongs to one wall
    quad("metal", [P(sa, h0, 0), P(sb, h0, 0), P(sb, h0, -DEEP), P(sa, h0, -DEEP)], [0, 1, 0], tint(c, 0.7));
    quad(mat, [P(sa, h1, 0), P(sb, h1, 0), P(sb, h1, -DEEP), P(sa, h1, -DEEP)], [0, -1, 0], tint(c, 0.6));
    const ga = ca ? a + DEEP : a, gb = cb ? b - DEEP : b;
    let x = ga;
    for (const p of spec.split(" ")) { const e = p.length > 1 ? a + +p.slice(1) : gb; if (e > x + 0.1) pane(side, at, x, Math.min(e, gb), h0, h1, p[0] === "r", light); x = e; }
  }
  // A wall from h0 to h1 with a row of windows on each floor given: [sill, head, light?]
  function wall(side, at, a, b, h0, h1, wins, rows, look, corner = {}) {
    const [mat, c] = look; let h = h0;
    for (const [s, t, light] of rows) {
      face(mat, side, at, a, b, h, s, c);
      let x = a;
      wins.forEach((w, i) => {
        if (w[0] > x + 0.01) face(mat, side, at, x, w[0], s, t, c);
        window_(side, at, w, s, t, look, light, corner[i] || []); x = w[1];
      });
      face(mat, side, at, x, b, s, t, c); h = t;
    }
    face(mat, side, at, a, b, h, h1, c);
  }

  /* ---- colours, from the renderings ---- */
  const WHITE = col("#e9dfd7"), DARK = col("#473d38"), BRICK = col("#453b36"), TAUPE = col("#85786c"), TRIM = col("#26221f"), RAIL = col("#f0eeea");
  const CMU = col("#c3beb5"), GREEN = col("#66823f"), GRAVEL = col("#a59a90"), DECK = col("#77716d"), DECK2 = col("#5d5a5a"), CONC = col("#c6c2ba"), ASPH = col("#77767a");
  const WOOD = col("#b98a58"), SOIL = col("#5a4a3a"), ROOM = [1.25, 1.12, 0.92], COPE = col("#a39a90"), DOOR = col("#3b3735");
  const PW_ = ["panel", WHITE], PD = ["panel", DARK], BR = ["brick", BRICK];

  /* ---- floors 2 to 12 ---- */
  const rows = []; for (let f = 2; f <= 12; f++) { const lo = f === 2 ? G2 : 3 + 10 * (f - 1); rows.push([lo + 1.5, lo + 8.6]); }
  const top13 = [125.4, 139.2, ROOM], WT = 125.6, DT = 127.8;   // the club floor's tall windows; tops of the white and dark parapets
  const LOW = 12;                                                // the middle's underside over the entrance
  wall("S", 0, UC, UE, LOW, PTOP, WIN.southMid, [...rows, top13], PD);
  wall("W", UC, 0, V5, LOW, PTOP, [[1.5, 9.6, "f4 r"]], [...rows, top13], PD);
  wall("S", 0, UE, UF, G2, DT, WIN.southBrick, rows, BR);
  wall("E", UF, 0, V5, G2, DT, [[3.2, 7.4, "r"]], rows, BR);
  wall("S", V5, UF, U1, G2, WT, WIN.southEast, rows, PW_);
  wall("E", U1, V5, VN, G2, WT, WIN.east, rows, PW_);
  wall("N", VN, UP, U1, G2, WT, WIN.northEast, rows, PW_);
  wall("N", VN, UE - 1.8, UP, G2, DT, WIN.northBrick, rows, BR);
  wall("N", VN, UC, UE - 1.8, G2, DT, WIN.northMid, rows, PD);
  wall("N", VN, U0, UC, G2, WT, WIN.northWest, rows, PW_, { 0: ["a"] });
  wall("W", U0, V5, VN, G2, WT, WIN.west, rows, PW_, { 0: ["a"], 2: ["b"] });
  wall("S", V5, U0, UC, G2, WT, WIN.southWest, rows, PW_, { 0: ["a"] });
  for (const [s, t] of rows) for (const v of [V5 + DEEP - 0.12, VN - DEEP - 0.12]) box("metal", U0 + DEEP - 0.12, U0 + DEEP + 0.12, s, t, v, v + 0.24, TRIM, "tb");   // corner posts
  quad("panel", [[GE, G2, V5], [U1, G2, V5], [U1, G2, VN], [GE, G2, VN]], [0, -1, 0], tint(WHITE, 0.6));   // the tower's foot of overhang to the north-east

  /* ---- the 13th floor: the club room ---- */
  const FL = F13 + 0.3, clubRow = [[126.6, 136, ROOM]];
  wall("E", UE, 0, VP0, FL, PTOP, [[1.6, 9.2, "f3.8 f"]], [[126, 138.6, ROOM]], PD);
  wall("S", VP0, UE, UP, FL, PTOP, [], [], PD);
  wall("E", UP, VP0, VP1, FL, PTOP, [[33.5, 52.5, "f3.2 f6.3 f9.5 f12.7 f15.8 f"]], clubRow, PD);
  wall("N", VP1, UC, UP, FL, PTOP, [[52.6, 62.6, "f3.3 f6.7 f"], [63.6, 75.1, "f2.9 f5.8 f8.6 f"], [77.1, 85.6, "f2.8 f5.7 f"], [88.1, 98.3, "f3.4 f6.8 f"], [103.6, 115.6, "f3 f6 f9 f"], [117.1, 127.1, "f3.3 f6.7 f"]], clubRow, PD);
  wall("W", UC, V5, VP1, FL, PTOP, [[14, 37, "f3.3 f6.6 f9.9 f13.1 f16.4 f19.7 f"], [42, 51, "f3 f6 f"]], clubRow, PD);
  for (const [side, at, a] of [["N", VP1, 99], ["E", UP, 29.6], ["W", UC, 38]]) {   // the doors to the terraces
    bar("metal", side, at, a, a + 3.4, FL, 132.4, 0, 0.18, TRIM); face("glass", side, at, a + 0.25, a + 3.15, FL + 0.2, 132.1, ROOM, 0.24, [[0.002, 0.002], [0.123, 0.002], [0.123, 0.498], [0.002, 0.498]]);
  }
  // Parapets: an inner face and a cap along each edge. [side it faces, plane, from, to, floor, top, thickness, inner colour, cap colour]
  function parapet(side, at, a, b, h0, h1, t, mat, inside, cap, ea = 0, eb = 0) {
    const o = OUT[side], back = { S: "N", N: "S", W: "E", E: "W" }[side], s = side === "S" || side === "W" ? 1 : -1;
    face(mat, back, at + s * t, a + ea, b - eb, h0, h1, inside);
    const p = (x, d) => (o[0] ? [at + s * d, h1, x] : [x, h1, at + s * d]);
    quad("metal", [p(a, 0), p(b, 0), p(b - eb, t), p(a + ea, t)], [0, 1, 0], cap);   // mitred at the corners
  }
  const T = 0.9;
  parapet("S", 0, UC, UE, ROOF, PTOP, T, "metal", TAUPE, COPE, T, T); parapet("E", UE, 0, VP0, ROOF, PTOP, T, "metal", TAUPE, COPE, T, -T);
  parapet("S", VP0, UE, UP, ROOF, PTOP, T, "metal", TAUPE, COPE, -T, T); parapet("E", UP, VP0, VP1, ROOF, PTOP, T, "metal", TAUPE, COPE, T, T);
  parapet("N", VP1, UC, UP, ROOF, PTOP, T, "metal", TAUPE, COPE, T, T); parapet("W", UC, 0, VP1, ROOF, PTOP, T, "metal", TAUPE, COPE, T, T);
  // its green roof: a pale border, planting, and a paved strip to the units
  flat("ground", [[UC, 0], [UE, 0], [UE, VP0], [UP, VP0], [UP, VP1], [UC, VP1]], ROOF, GRAVEL);
  const B = 1.9;
  slab("grass", [[UC + B, B], [UE - B, B], [UE - B, VP0 + B], [106, VP0 + B], [106, 28], [UC + B, 28]], ROOF + 0.35, GREEN, SOIL, "leaf", ROOF);
  slab("grass", [[UC + B, 28], [102.5, 28], [102.5, 35.5], [106, 35.5], [106, VP1 - B], [UC + B, VP1 - B]], ROOF + 0.36, GREEN, SOIL, "leaf", ROOF);
  slab("grass", rect(111.5, UP - B, VP0 + B, VP1 - B), ROOF + 0.35, GREEN, SOIL, "leaf", ROOF);
  // the screened units
  const screen = (u0, u1, v0, v1, t) => { box("metal", u0, u1, ROOF, t, v0, v1, TAUPE, "tb"); box("metal", u0 + 0.4, u1 - 0.4, ROOF, t - 1.6, v0 + 0.4, v1 - 0.4, tint(TAUPE, 0.6), "nsewb"); quadRing(u0, u1, v0, v1, t); };
  function quadRing(u0, u1, v0, v1, t) {
    const e = 0.4, c = tint(COPE, 0.95), i = [[u0 + e, v0 + e], [u1 - e, v0 + e], [u1 - e, v1 - e], [u0 + e, v1 - e]], o = rect(u0, u1, v0, v1), n = [[0, 0, 1], [-1, 0, 0], [0, 0, -1], [1, 0, 0]];
    for (let k = 0; k < 4; k++) { const m = (k + 1) % 4; quad("metal", [[...o[k]], [...o[m]], [...i[m]], [...i[k]]].map(([u, v]) => [u, t, v]), [0, 1, 0], c); quad("metal", [[i[k][0], t - 1.6, i[k][1]], [i[m][0], t - 1.6, i[m][1]], [i[m][0], t, i[m][1]], [i[k][0], t, i[k][1]]], n[k], tint(TAUPE, 0.8)); }
  }
  // An upright round thing: a fan, vent, post or planter
  function drum(mat, u, v, rad, h0, h1, c, top = c, n = 12) {
    const p = (i) => { const a = i / n * 2 * Math.PI; return [Math.cos(a), Math.sin(a)]; }, ringPts = [];
    for (let i = 0; i < n; i++) { const [a, b] = p(i), [d, e] = p(i + 1); ringPts.push([u + a * rad, v + b * rad]); quad(mat, [[u + a * rad, h0, v + b * rad], [u + d * rad, h0, v + e * rad], [u + d * rad, h1, v + e * rad], [u + a * rad, h1, v + b * rad]], [a, 0, b], c, { round: [[a, 0, b], [d, 0, e], [d, 0, e], [a, 0, b]] }); }
    flat(mat, ringPts, h1, top);
  }
  screen(70, 101, 28.6, 41, 148); screen(70, 84, 14, 28.1, 148.6);
  for (let i = 0; i < 6; i++) for (const v of [32, 37.6]) drum("metal", 73.6 + i * 4.8, v, 2, 146.4, 147.3, TRIM, tint(TRIM, 0.7), 16);
  box("metal", 72, 82, 147, 149.6, 16, 26, TAUPE); for (const u of [74.6, 79.4]) for (const v of [18.4, 23.6]) drum("metal", u, v, 2, 149.6, 150.5, TRIM, tint(TRIM, 0.7), 16);
  for (const [u, v] of [[104.2, 31], [109.5, 41], [109.5, 27]]) drum("metal", u, v, 1, ROOF, ROOF + 2, TRIM);
  for (const [u, v] of [[60, 9], [62.5, 9], [59, 46], [61.5, 46], [120, 34], [122.5, 34], [92, 12], [94.5, 12]]) drum("metal", u, v, 0.35, ROOF + 0.3, ROOF + 1.6, TRIM, TRIM, 8);

  /* ---- the terraces round the club room ---- */
  flat("paver", [[U0, V5], [UC, V5], [UC, VP1], [UP, VP1], [UP, VP0], [UE, VP0], [UE, 0], [UF, 0], [UF, V5], [U1, V5], [U1, VN], [U0, VN]], FL, DECK);
  const CAP = tint(TRIM, 1.3), WC = tint(WHITE, 1.02);
  parapet("S", 0, UE, UF, FL, DT, 1, "brick", tint(BRICK, 1.3), CAP, 0, 1); parapet("E", UF, 0, V5, FL, DT, 1, "brick", tint(BRICK, 1.3), CAP, 1, 0);
  parapet("N", VN, UC, UP, FL, DT, 1, "panel", tint(DARK, 1.2), CAP);
  quad("brick", [[UF - 1, FL, V5], [UF, FL, V5], [UF, DT, V5], [UF - 1, DT, V5]], [0, 0, 1], BRICK);
  for (const [u, s] of [[UC, -1], [UP, 1]]) quad("panel", [[u, FL, VN - 1], [u, FL, VN], [u, DT, VN], [u, DT, VN - 1]], [s, 0, 0], DARK);   // the ends of the dark parapet
  parapet("S", V5, UF, U1, FL, WT, 0.7, "panel", WHITE, WC, 0, 0.7); parapet("E", U1, V5, VN, FL, WT, 0.7, "panel", WHITE, WC, 0.7, 0.7); parapet("N", VN, UP, U1, FL, WT, 0.7, "panel", WHITE, WC, 0, 0.7);
  parapet("N", VN, U0, UC, FL, WT, 0.7, "panel", WHITE, WC, 0.7, 0); parapet("W", U0, V5, VN, FL, WT, 0.7, "panel", WHITE, WC, 0.7, 0.7); parapet("S", V5, U0, UC, FL, WT, 0.7, "panel", WHITE, WC, 0.7, 0);
  // A white guard rail along a line: posts and four rails
  function guard(p, q, h0, h1, step = 4.6) {
    const L = Math.hypot(q[0] - p[0], q[1] - p[1]), n = Math.max(1, Math.round(L / step)), alongU = Math.abs(q[0] - p[0]) > Math.abs(q[1] - p[1]);
    const lo = [Math.min(p[0], q[0]), Math.min(p[1], q[1])], hi = [Math.max(p[0], q[0]), Math.max(p[1], q[1])];
    for (let i = 0; i <= n; i++) { const u = lo[0] + (hi[0] - lo[0]) * i / n, v = lo[1] + (hi[1] - lo[1]) * i / n; box("metal", u - 0.1, u + 0.1, h0, h1 - 0.22, v - 0.1, v + 0.1, RAIL, "tb"); }
    for (let i = 0; i < 4; i++) {
      const h = i === 3 ? h1 - 0.22 : h0 + (h1 - h0) * (0.2 + i * 0.22), t = i === 3 ? 0.15 : 0.055, hh = i === 3 ? 0.22 : 0.12;
      if (alongU) box("metal", lo[0] - 0.13, hi[0] + 0.13, h, h + hh, lo[1] - t, lo[1] + t, RAIL, ""); else box("metal", lo[0] - t, lo[0] + t, h + 0.005, h + hh + 0.005, lo[1] + 0.13, hi[1] - 0.13, RAIL, "ns");
    }
  }
  const e = 0.35, RT = 128;
  guard([UF + 0.4, V5 + e], [U1 - e, V5 + e], WT, RT); guard([U1 - e, V5 + e], [U1 - e, VN - e], WT, RT); guard([UP + 0.4, VN - e], [U1 - e, VN - e], WT, RT);
  guard([U0 + e, V5 + e], [UC - 0.4, V5 + e], WT, RT); guard([U0 + e, V5 + e], [U0 + e, VN - e], WT, RT); guard([U0 + e, VN - e], [UC - 0.4, VN - e], WT, RT);

  // A leafy mound or crown, smooth-shaded
  function blob(u, h, v, a, b, c, n = 8, m = 5, d = a) {
    const P = (i, j) => { const t = i / n * 2 * Math.PI, f = (j / m) * 3.12 + 0.01; return [Math.sin(f) * Math.cos(t), Math.cos(f), Math.sin(f) * Math.sin(t)]; };
    for (let j = 0; j < m; j++) for (let i = 0; i < n; i++) {
      const N = [P(i, j), P(i + 1, j), P(i + 1, j + 1), P(i, j + 1)], k = N.map((q) => tint(c, 0.72 + 0.3 * (q[1] + 1) / 2 + 0.06));
      quad("leaf", N.map((q) => [u + q[0] * a, h + q[1] * b, v + q[2] * d]), N[0].map((x, y) => x + N[2][y]), k, { round: N });
    }
  }
  const LEAVES = ["#557340", "#617f48", "#4b683a", "#6d8a52", "#7f9563"].map(col), BLOOM = ["#c58fd0", "#d9a6d6", "#a77fc4"].map(col);
  const inside = (pts, u, v) => { let ok = false; for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) if ((pts[i][1] > v) !== (pts[j][1] > v) && u < (pts[j][0] - pts[i][0]) * (v - pts[i][1]) / (pts[j][1] - pts[i][1]) + pts[i][0]) ok = !ok; return ok; };
  // Fill a bed with plants about `gap` feet apart, `size` across
  function plant(pts, h, gap, size, flowers = 0) {
    const us = pts.map((p) => p[0]), vs = pts.map((p) => p[1]);
    for (let u = Math.min(...us) + gap / 2; u < Math.max(...us); u += gap) for (let v = Math.min(...vs) + gap / 2; v < Math.max(...vs); v += gap) {
      const a = u + (r() - 0.5) * gap * 0.5, b = v + (r() - 0.5) * gap * 0.5; if (!inside(pts, a, b)) continue;
      const s = size * (0.75 + r() * 0.5); blob(a, h + s * 0.35, b, s, s * 0.95, r() < flowers ? BLOOM[Math.floor(r() * 3)] : LEAVES[Math.floor(r() * 5)], 6, 4);
    }
  }
  if (terraces) {
    const bed = (pts, gap = 2, size = 1.2) => { slab("grass", pts, FL + 0.7, tint(GREEN, 0.95), tint(DECK2, 0.9), "metal", FL); plant(pts, FL + 0.7, gap, size); };
    // north-east: a sweep of planting by the wall, two darker bands of paving, planted corners
    bed([[UP + 0.6, VP0 + 1], [UP + 0.6, 29], [136.5, 31], [142, 24]].reverse()); bed([[UP + 0.6, 34.2], [UP + 0.6, 54], [135.2, 41.5]]);
    bed([[U1 - 1.2, V5 + 1.2], [U1 - 1.2, V5 + 10], [U1 - 9, V5 + 1.2]]); bed([[U1 - 1.2, VN - 1.2], [U1 - 1.2, VN - 7], [U1 - 9, VN - 1.2]]);
    flat("paver", [[UP + 0.6, 56], [U1 - 1.2, 40], [U1 - 1.2, 56], [146, VN - 1.4], [UP + 1, VN - 1.4]], FL + 0.06, DECK2); flat("paver", [[143, 24.5], [U1 - 1.2, 21.5], [U1 - 1.2, 33], [138, 31]], FL + 0.06, DECK2);
    // north-west: gravel along the wall, a long planter and a wooden bar
    flat("ground", rect(UC + 1, 97, VP1 + 0.05, VP1 + 3), FL + 0.07, tint(GRAVEL, 0.9)); bed(rect(56, 80, 61.2, 64), 1.7, 1.05);
    box("metal", 86, 96, FL, FL + 3.4, 60.6, 63.6, WOOD, "bt"); box("metal", 85.7, 96.3, FL + 3.4, FL + 3.7, 60.3, 63.9, col("#d8d2c6"), "");
    // south-west: the lawn with its sunbeds, planted corners
    const lawn = [[U0 + 1.2, V5 + 8], [40, V5 + 8], [40, 53], [U0 + 1.2, 53]]; slab("grass", lawn, FL + 0.3, GREEN, tint(GREEN, 0.7), "leaf", FL);
    bed([[U0 + 1.2, VN - 1.2], [U0 + 1.2, 54.5], [30, VN - 1.2]]); bed([[U0 + 1.2, V5 + 1.2], [U0 + 1.2, V5 + 7], [28, V5 + 1.2]]);
    for (let i = 0; i < 5; i++) for (const u of [21, 31]) { const v = 22 + i * 6.2; box("metal", u, u + 4.2, FL + 1.1, FL + 1.4, v, v + 2.1, RAIL, ""); quad("metal", [[u + 4.2, FL + 1.4, v], [u + 6, FL + 2.8, v], [u + 6, FL + 2.8, v + 2.1], [u + 4.2, FL + 1.4, v + 2.1]], [-1, 1, 0], RAIL); quad("metal", [[u + 4.2, FL + 1.1, v], [u + 6, FL + 2.6, v], [u + 6, FL + 2.6, v + 2.1], [u + 4.2, FL + 1.1, v + 2.1]], [1, -1, 0], tint(RAIL, 0.7)); for (const [x, y] of [[u + 0.3, v + 0.3], [u + 3.6, v + 0.3], [u + 0.3, v + 1.6], [u + 3.6, v + 1.6]]) box("metal", x, x + 0.2, FL + 0.3, FL + 1.1, y, y + 0.2, RAIL, "tb"); }
    // south-east: the trellis: slats from the club room's wall to a slanting beam, on one post
    const TB = 138.2, steel = tint(TAUPE, 0.78), beam = (v) => 109.5 + (v - 1.6) * 0.86;
    for (let i = 0; i < 9; i++) { const v = 2.4 + i * 2.25; box("metal", UE, beam(v) + 1.2, TB, TB + 0.9, v - 0.16, v + 0.16, steel, "w"); }
    { const a = 0.86, L = Math.hypot(a, 1), nu = 1 / L * 0.3, nv = -a / L * 0.3, p = [beam(1.2), 1.2], q = [beam(20.9), 20.9];
      const ring4 = [[p[0] - nu, p[1] - nv], [p[0] + nu, p[1] + nv], [q[0] + nu, q[1] + nv], [q[0] - nu, q[1] - nv]];
      slab("metal", ring4, TB - 0.02, steel, steel, "metal", TB - 1); quad("metal", ring4.map(([u, v]) => [u, TB - 1, v]), [0, -1, 0], tint(steel, 0.8)); }
    box("metal", beam(1.8) - 0.4, beam(1.8) + 0.4, FL, TB - 1, 1.4, 2.2, steel, "tb");
    // sofas, chairs and a table under it
    const seat = (u0, u1, v0, v1, back, c) => { box("metal", u0, u1, FL + 0.4, FL + 1.5, v0, v1, c, ""); const t = 0.8; if (back === "s") box("metal", u0, u1, FL + 1.5, FL + 2.8, v0, v0 + t, c); if (back === "w") box("metal", u0, u0 + t, FL + 1.5, FL + 2.8, v0, v1, c); if (back === "e") box("metal", u1 - t, u1, FL + 1.5, FL + 2.8, v0, v1, c); };
    const CUSH = col("#a8a39c"), BLUE = col("#41547f");
    seat(111.6, 121, 2.4, 5.4, "s", CUSH); seat(120, 123, 6.2, 10, "e", CUSH); seat(106.4, 109, 5.6, 8.2, "w", BLUE); seat(106.4, 109, 10, 12.6, "w", BLUE); box("metal", 112.5, 117, FL + 0.9, FL + 1.3, 8, 10.4, WOOD, "");
  }

  /* ---- the ground floor ---- */
  const GP = 14.2, GR = G2 + 0.1;   // the garage's parapet and roof
  const DOORS = (side, at, list) => { for (const [a, b, t, c = DOOR] of list) {
    bar("metal", side, at, a, b, 0.02, t, 0, 0.16, TRIM); const rowsN = b - a > 6 ? 5 : 1;
    for (let k = 0; k < rowsN; k++) face("metal", side, at, a + 0.35, b - 0.35, 0.1 + (t - 0.45) * k / rowsN, (t - 0.45) * (k + 1) / rowsN, tint(c, k % 2 ? 1.12 : 1), 0.2); } };
  wall("S", V5, 0, U0, 0, GP, [], [], BR); wall("S", V5, U0, UC, 0, G2, [], [], BR); DOORS("S", V5, [[1.5, 19.5, 9.6], [22.3, 25.5, 7.4], [46.6, 49.8, 7.4]]);
  bar("metal", "S", V5, 1, 20, 9.7, 10.2, 0, 0.3, COPE);
  wall("W", 0, V5, GN, 0, GP, [], [], BR); wall("N", GN, 0, GG, 0, GP, [], [], ["block", CMU]);
  wall("E", GG, GV, GN, 0, GP, [], [], BR); wall("N", GV, GG, GE, 0, G2 - 0.01, [], [], BR);
  wall("E", GE, V5, GV, 0, G2, [], [], BR); wall("E", GE, 0, V5, 0, GP, [], [], BR); wall("S", 0, LOB, UE, 0, LOW, [], [], ["block", CMU]); wall("S", 0, UE, GE, 0, G2, [], [], ["block", CMU]);
  DOORS("E", GE, [[13.4, 16.4, 7.4], [18.4, 21.4, 7.4], [46, 57.6, 9.8], [59.4, 62.6, 7.4]]);
  wall("S", 0, UF, GE, G2, GP, [], [], ["block", CMU]);
  // the lobby: glass set back under the middle of the tower
  const SET = 3.2;
  face("panel", "S", SET, UC, LOB, 10.6, LOW, TRIM); face("metal", "S", SET, UC, LOB, 0, 0.5, TRIM);
  for (let u = UC + 1.2, i = 0; u < LOB - 0.6; u += 4.4, i++) { const b = Math.min(u + 4.4, LOB - 0.4); face("glass", "S", SET, u, b, 0.5, 10.6, tint(ROOM, 1 - 0.06 * (i % 3)), 0, [[0.002, 0.002], [0.123, 0.002], [0.123, 0.498], [0.002, 0.498]]); }
  face("metal", "S", SET, UC, UC + 1.2, 0.5, 10.6, TRIM); face("metal", "S", SET, LOB - 0.4, LOB, 0.5, 10.6, TRIM);
  bar("metal", "S", SET, 57.4, 64.4, 0.5, 8.4, 0, 0.3, TRIM); for (const a of [57.8, 61]) face("glass", "S", SET, a, a + 3, 0.6, 8, tint(ROOM, 0.9), 0.34, [[0.752, 0.002], [0.873, 0.002], [0.873, 0.498], [0.752, 0.498]]);
  wall("W", UC, SET, V5, 0, LOW, [], [], PD); wall("W", LOB, 0, SET, 0, LOW, [], [], BR);
  quad("panel", [[UC, LOW, 0], [LOB, LOW, 0], [LOB, LOW, SET], [UC, LOW, SET]], [0, -1, 0], tint(DARK, 0.8));
  for (const u of [UC + 0.4, 76.5]) box("metal", u, u + 1.6, 0, LOW, 0.4, 2, tint(DARK, 0.9), "tb");
  // its green roof, behind a parapet
  flat("ground", [[0, V5], [U0, V5], [U0, VN], [GG, VN], [GG, GN], [0, GN]], GR, GRAVEL);
  const PB = tint(BRICK, 1.2);
  parapet("S", V5, 0, U0, GR, GP, 1, "brick", PB, CAP, 1, 0); parapet("W", 0, V5, GN, GR, GP, 1, "brick", PB, CAP, 1, 1);
  parapet("N", GN, 0, GG, GR, GP, 1, "brick", PB, CAP, 1, 1); parapet("E", GG, GV, GN, GR, GP, 1, "brick", PB, CAP, 0, 1);
  quad("brick", [[GG - 1, GR, GV], [GG, GR, GV], [GG, GP, GV], [GG - 1, GP, GV]], [0, 0, -1], PB);
  slab("grass", [[2, V5 + 2], [U0 - 1.2, V5 + 2], [U0 - 1.2, VN + 1.2], [GG - 2, VN + 1.2], [GG - 2, GN - 2], [2, GN - 2]], GR + 0.4, GREEN, SOIL, "leaf", GR);
  flat("paver", rect(UF, GE, 0, V5), GR + 0.02, DECK2);
  // the second floor's private terraces
  const deck = (u0, u1, v0, v1, open) => {
    slab("paver", rect(u0, u1, v0, v1), GR + 0.75, DECK, TRIM, "metal", GR); const a = 0.25, h0 = GR + 0.75, h1 = h0 + 3.6;
    if (open === "s") { guard([u0 + a, v1 - a], [u1 - a, v1 - a], h0, h1); guard([u0 + a, v0 + 0.3], [u0 + a, v1 - a], h0, h1); guard([u1 - a, v0 + 0.3], [u1 - a, v1 - a], h0, h1); }
    else { guard([u0 + a, v0 + a], [u0 + a, v1 - a], h0, h1); guard([u0 + a, v0 + a], [u1 - 0.3, v0 + a], h0, h1); guard([u0 + a, v1 - a], [u1 - 0.3, v1 - a], h0, h1); }
  };
  const glassDoor = (side, at, a) => { bar("metal", side, at, a, a + 3.2, GR + 0.76, 21.8, 0, 0.16, TRIM); face("glass", side, at, a + 0.25, a + 2.95, GR + 0.95, 21.5, [0.95, 0.95, 0.95], 0.2, [[0.002, 0.002], [0.123, 0.002], [0.123, 0.498], [0.002, 0.498]]); };
  for (const u of [30, 52.5, 65, 79, 103.3, 124.2]) { deck(u, u + 10, VN, VN + 8.1, "s"); glassDoor("N", VN, u + 5); }
  deck(U0 - 8.2, U0, 21.5, 31.5, "e"); glassDoor("W", U0, 25);
  guard([UF + 0.3, 0.4], [GE - 0.4, 0.4], GP, GP + 2.8); guard([GE - 0.4, 0.4], [GE - 0.4, V5 - 0.3], GP, GP + 2.8); glassDoor("S", V5, 140.4);
  parapet("S", 0, UF, GE, GR + 0.02, GP, 0.8, "block", CMU, CAP, 0, 0.8); parapet("E", GE, 0, V5, GR + 0.02, GP, 0.8, "brick", PB, CAP, 0.8, 0);

  /* ---- the entrance, its planting, the drive loop and the lane to Division St, from the site plan ---- */
  if (landscape) {
    const C0 = [616, 541], px = 1.808, arc = (rad, a0, a1, n) => Array.from({ length: n + 1 }, (_, i) => { const t = (a0 + (a1 - a0) * i / n) * Math.PI / 180; return plan(C0[0] + Math.cos(t) * rad * px, C0[1] - Math.sin(t) * rad * px); });
    // the drive: round the planted half circle, on to the garage door, and south beside Vision I's covered walk
    slab("ground", [...arc(50, -2, 176, 40), ...arc(25.5, 176, -2, 28)], 0.3, ASPH);
    slab("ground", [[1, V5 - 0.05], [27, V5 - 0.05], plan(575, 455), plan(571, 541), plan(535, 541)], 0.2, tint(ASPH, 0.97));
    slab("ground", [plan(662.2, 542.6), plan(706.3, 542.6), plan(706.3, 737), plan(662.2, 737)], 0.24, tint(ASPH, 0.98));
    // the half-circle bed: a curb, planting, and the big tree the renderings keep
    slab("ground", arc(24.6, 0, 180, 32), 0.7, CONC); const half = arc(23.6, 3, 177, 32); slab("grass", half, 0.95, tint(GREEN, 0.9), SOIL, "leaf", 0.7);
    plant(arc(22.8, 4, 176, 24), 0.95, 2.1, 1.15, 0); { const rim = [...arc(23, 5, 175, 24), ...arc(20, 175, 5, 24)]; plant(rim, 1.3, 1.9, 1, 0.75); }
    { const [u, v] = plan(616, 519), bark = col("#5d4b3d"); drum("leaf", u, v, 0.9, 0.9, 17, bark, bark, 10);
      for (let i = 0; i < 70; i++) { const y = 1 - 1.65 * (i + 0.5) / 70, a = i * 2.39996, q = Math.sqrt(1 - y * y) * 12.5, s = 3 + r() * 1.5; blob(u + Math.cos(a) * q, 22 + y * 10.5, v + Math.sin(a) * q, s, s * 0.8, tint(LEAVES[i % 5], 0.82 + 0.16 * (y + 1)), 8, 5); }
      for (let i = 0; i < 5; i++) { const a = i * 1.26, p = [u, 13, v], q = [u + Math.cos(a) * 7, 23, v + Math.sin(a) * 7], w = 0.35, s = [-Math.sin(a) * w, 0, Math.cos(a) * w]; for (const g of [1, -1]) quad("leaf", [p.map((x, k) => x - s[k]), p.map((x, k) => x + s[k]), q.map((x, k) => x + s[k]), q.map((x, k) => x - s[k])], [Math.cos(a) * -g, g, Math.sin(a) * -g], bark); } }
    // the walk along the lobby, following the drive's edge, with two flower beds and benches
    const edge = arc(50.6, 65, 126, 20);
    slab("paver", [[UC, SET], [UC, 0], [UC - 1, V5 - 0.1], [29, V5 - 0.1], ...[...edge].reverse(), [LOB, -0.05], [LOB, SET]].filter((p, i) => i !== 1), 0.5, CONC);
    const beds = [[[66.5, -2.4], [77.5, -2.4], [77.5, -6], [66.5, -5]], [[80.5, -2.4], [90.5, -2.4], [90.5, -6.6], [80.5, -6.2]], [[45, 5.4], [49.4, 5.4], [49.4, 1.6], [45, 2.4]]];
    for (const b of beds) { slab("metal", b, 2.1, SOIL, TRIM, "metal", 0.5); plant(b, 2.1, 1.3, 0.85, 0.6); }
  }

  /* ---- one mesh to a material ---- */
  let triangles = 0, materials = 0;
  for (const [k, b] of Object.entries(BUF)) {
    if (!b.i.length) continue;
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(b.p, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(b.n, 3));
    g.setAttribute("color", new THREE.Float32BufferAttribute(b.c, 3)); if (MAT[k].map) g.setAttribute("uv", new THREE.Float32BufferAttribute(b.t, 2));
    g.setIndex(b.i);
    const m = new THREE.Mesh(g, MAT[k]); m.name = k; m.castShadow = m.receiveShadow = true; inner.add(m);
    triangles += b.i.length / 3; materials++;
  }
  const group = new THREE.Group(); group.name = "1628-w-division";
  const [ox, oz] = shift(origin); group.position.set(ox, 0, oz); group.add(inner);
  group.userData.counts = { triangles, materials };
  return group;
}

const ring = (pts, origin) => { const [ox, oz] = shift(origin); return pts.map(([u, v]) => { const [x, z] = toLocal(u, v); return [x + ox, z + oz]; }); };

// The building and its entrance, one ring of [x, z] local metres round origin: clears the city layer's buildings and trees
export function division1628Site(origin = DIVISION_1628_CENTRE) {
  return ring([[0, V5], plan(528, 520), plan(573, 543), plan(660, 543), plan(700, 500), [LOB, 0], [GE, 0], [GE, GV], [GG, GN], [0, GN]], origin);
}
/*
 * The building as one flat closed ring [x, z, x, z, ...] of local metres round origin, so the map can hide its own copy. It stops
 * short of two neighbours, Vision I and 1640 W Division: OpenStreetMap draws them 10 ft and 1 to 5 ft over this one's edges, and
 * a ring that touched them would hide them too. (December 2026: the map has no building of its own on this site yet.)
 */
const CLEAR = [[10, 13], [UC, 13], [UC, 1], [LOB - 3, 1], [LOB - 3, 13], [GE, 13], [GE, GV], [GG, GV], [GG, GN], [10, GN]];
export function division1628BuildingFootprints(origin = DIVISION_1628_CENTRE) {
  return [ring([...CLEAR, CLEAR[0]], origin).flat()];
}
