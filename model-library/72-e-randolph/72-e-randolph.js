/*
 * Expo 72, 72 E Randolph St, in the Loop, Chicago: a three-level brick building owned by the City, on the north side of
 * Randolph St at the head of Garland Ct. The Design Museum of Chicago and Hot Tix are inside. For Chicago Cityscape's
 * Development Map; not in the film.
 *
 * Replaces OpenStreetMap way 147400427 (the building) and way 1176854667 (its entrance canopy, tagged building=roof).
 *
 * MEASURED: the outline and the canopy's plan (OpenStreetMap); the roof at 15.2-15.5 m, the canopy's top at 4.4-4.5 m and the
 *   roof units' heights (2022 Cook County LiDAR); the units' places (2025 County aerial).
 * SCALED from Ajay Suresh's 2021 photo of the front, with the camera's position worked out from the canopy's edges: every
 *   opening, band, window bar, the recess with its angled glass walls, the pointed glass bay inside it, posts and doors.
 *   Good to about 0.2 m in height and width, 0.5 m in depth.
 * ASSUMED: the east (alley), north (Benton Pl) and west walls are plain brick: no open photo shows them. Also the depth of the
 *   window reveals, the door's inner parts, roof seams, small vents and light grime.
 * Not drawn: lettering on the pale panel, window signs, flags, the City kiosk, and the big flue across the alley.
 * About 2,700 triangles, 19 materials. Sources and notes: 72-e-randolph.md.
 *
 * Coordinates: local metres, x east, y up, z south, round origin [lon, lat]. y = 0 is the sidewalk (181.27 m NAVD88).
 * Needs a browser: the brick, roof and glass are painted on canvas.
 */
export const EAST_RANDOLPH_72_CENTRE = [-87.625368, 41.884845];
export const EAST_RANDOLPH_72_BBOX = [-87.625441, 41.884576, -87.625285, 41.885073];   // west, south, east, north; with the canopy
const KZ = 111070, kx = (lat) => 111320 * Math.cos(lat * Math.PI / 180);
// OpenStreetMap: the building, then its canopy
const OUTLINE = [[-87.6254291, 41.8846183], [-87.6253782, 41.884618], [-87.6253568, 41.8846181], [-87.6253353, 41.8846183], [-87.6252879, 41.8846172],
  [-87.6253014, 41.8850709], [-87.6253331, 41.8850706], [-87.6254395, 41.8850691], [-87.62544, 41.8850483], [-87.6254291, 41.8846183]];
const CANOPY = [[-87.6253353, 41.8846183], [-87.6253349, 41.8845794], [-87.6253778, 41.8845792], [-87.6253782, 41.884618], [-87.6253568, 41.8846181], [-87.6253353, 41.8846183]];

/** The basemap buildings this model replaces, as flat closed rings of local metres [x, z, x, z, ...] round origin. */
export function eastRandolph72BuildingFootprints(origin = EAST_RANDOLPH_72_CENTRE) {
  const k = kx(origin[1]);
  return [OUTLINE, CANOPY].map((ring) => ring.flatMap(([lon, lat]) => [(lon - origin[0]) * k, (origin[1] - lat) * KZ]));
}
export const eastRandolph72Site = eastRandolph72BuildingFootprints;

// ======== the plan ========
// The outline's corners in local metres: front west, front east, back east, back west, and the small jog at the back of the west wall
const FW = [-5.06, 25.18], FE = [6.64, 25.30], BE = [5.52, -25.09], BW = [-5.93, -24.89], JW = [-5.97, -22.58];
const W = Math.hypot(FE[0] - FW[0], FE[1] - FW[1]), EX = [(FE[0] - FW[0]) / W, (FE[1] - FW[1]) / W];
/** A point on the front: u metres east of its west corner, d metres in from the sidewalk line (negative is over the sidewalk). */
const plan = (u, d) => [FW[0] + EX[0] * u + EX[1] * d, FW[1] + EX[1] * u - EX[0] * d];

// ======== heights and widths, metres ========
const ROOF = 15.2, TOP = 15.42;                            // the roof; the metal coping's top
const L = 0.77, R = 10.95;                                 // the brick frame's inner edges
const LOW = 9.85, SILL = 11.17, HEAD = 14.05;              // top of the tall lower opening; bottom and top of the upper window
const SOFFIT = 9.3, FLOOR = 0.15;                          // the recess's ceiling and its raised floor
const F0 = 0.25, F1 = 3.3, IL = 4.0, IR = 7.72;            // the glass walls run from (L, F0) and (R, F0) in to (IL, F1) and (IR, F1)
const MID = 5.86, PROW = 1.5;                              // the pointed bay's tip

export function buildEastRandolph72({ THREE, origin = EAST_RANDOLPH_72_CENTRE } = {}) {
  let seed = 7272;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };   // the same every build

  // ======== textures ========
  const paint = (w, h, draw) => {
    const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d"), w, h);
    const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
  };
  const rgb = (c, k = 1) => "rgb(" + c.map((v) => Math.max(0, Math.min(255, Math.round(v * k)))).join(",") + ")";
  /** A soft-edged blotch. */
  const blot = (g, x, y, rx, ry, color, alpha) => {
    g.save(); g.translate(x, y); g.scale(rx, ry); const q = g.createRadialGradient(0, 0, 0, 0, 0, 1);
    q.addColorStop(0, "rgba(" + color + "," + alpha + ")"); q.addColorStop(1, "rgba(" + color + ",0)"); g.fillStyle = q; g.fillRect(-1, -1, 2, 2); g.restore();
  };
  /** Purple-brown brick, 3.2 m to a repeat: 16 bricks by 44 rows, with the mix of plum, brown and rust seen in the photo. */
  const brickMap = paint(1024, 1024, (g, w, h) => {
    g.fillStyle = "#a0928e"; g.fillRect(0, 0, w, h);
    const bw = w / 16, bh = h / 44, mix = [[134, 113, 110], [126, 111, 116], [142, 114, 104], [120, 105, 108], [136, 118, 118]];
    // each row is shifted half a brick from the one below; the first brick also fills the gap at the right edge
    for (let r = 0; r < 44; r++) for (let i = 0; i < 16; i++) {
      g.fillStyle = rgb(mix[Math.floor(rnd() * mix.length)], 0.94 + rnd() * 0.12);
      const x = i * bw + (r % 2) * bw / 2; for (const q of [x, x - w]) g.fillRect(q + 1.5, r * bh + 1.5, bw - 3, bh - 3);
    }
    for (let i = 0; i < 14; i++) blot(g, 100 + rnd() * 824, 100 + rnd() * 824, 40 + rnd() * 60, 40 + rnd() * 60, i % 2 ? "160,140,140" : "50,38,40", 0.12);
  });
  /** The white roof membrane, 12 m to a repeat: seams, dirt and light patches. */
  const roofMap = paint(512, 512, (g, w, h) => {
    g.fillStyle = "#d3d6d3"; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 80; i++) blot(g, 60 + rnd() * 392, 60 + rnd() * 392, 10 + rnd() * 50, 10 + rnd() * 50, i % 2 ? "250,250,248" : "105,108,106", 0.1);
    g.fillStyle = "rgba(110,114,114,0.3)"; for (let i = 0; i < 5; i++) g.fillRect(0, (i + 0.5) * h / 5, w, 1.5);
  });
  /** Glass that holds a soft picture of sky above and buildings below; one repeat covers a window. */
  const glassMap = (top, low, streak) => paint(256, 256, (g, w, h) => {
    const q = g.createLinearGradient(0, 0, 0, h); q.addColorStop(0, top); q.addColorStop(1, low); g.fillStyle = q; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 9; i++) { g.fillStyle = "rgba(" + (i % 2 ? "225,235,240," : "20,26,30,") + streak + ")"; g.fillRect(rnd() * w, rnd() * h * 0.5, 12 + rnd() * 34, h); }
  });

  // ======== materials ========
  const mat = (name, color, roughness = 0.9, map = null, metalness = 0) => {
    const m = new THREE.MeshStandardMaterial({ color, roughness, metalness, map }); m.name = name; return m;
  };
  const M = {
    brick: mat("purple-brown brick", 0xffffff, 0.95, brickMap), sill: mat("lighter brick sills", 0xa5938f, 0.95), cope: mat("gray-brown metal coping", 0x67605a, 0.7, null, 0.1),
    high: mat("upper window glass", 0xffffff, 0.5, glassMap("#bccad2", "#94a1a6", 0.06), 0.1), deep: mat("glass in the recess", 0xffffff, 0.5, glassMap("#84939a", "#656e71", 0.05), 0.1),
    lobby: mat("lobby glass", 0xb3aa98, 0.55), bar: mat("dark bronze window bars", 0x2f2b2a, 0.65, null, 0.15), black: mat("black canopy and beams", 0x28262a, 0.75),
    under: mat("dark soffits", 0x3b3838, 0.95), panel: mat("pale blank panel", 0xd9dbd9, 0.8), bay: mat("gray bay panels", 0x5b575a, 0.85), lamp: mat("canopy lights", 0xe9dfc4, 0.7),
    floor: mat("gray stone floor", 0x8d8783, 0.95), roof: mat("white roof membrane", 0xffffff, 0.95, roofMap), top: mat("canopy roof", 0x5a5a5a, 0.95),
    unit: mat("roof equipment", 0xadb2b0, 0.75, null, 0.1), dark: mat("vents and fans", 0x44484a, 0.9), curb: mat("tan roof hatch", 0x9a7f5e, 0.95), steel: mat("steel post bases, pole and duct", 0xb4b7b7, 0.6, null, 0.15),
  };
  const TILE = new Map([[M.brick, [3.2, 3.2]], [M.roof, [12, 12]]]);   // metres for each repeat
  const bins = new Map();                                              // positions and texture coordinates for each material

  // ======== parts ========
  /** A flat face with 3 or more corners (a convex outline of [x, y, z]), turned to face "out". uv, when given, sets the texture's corners. */
  const face = (m, p, out, uv) => {
    const a = [0, 1, 2].map((i) => p[1][i] - p[0][i]), b = [0, 1, 2].map((i) => p[2][i] - p[0][i]);
    const n = [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], flip = n[0] * out[0] + n[1] * out[1] + n[2] * out[2] < 0;
    if (!bins.has(m)) bins.set(m, { p: [], t: [] });
    const bin = bins.get(m), [tu, tv] = TILE.get(m) || [4, 4], up = Math.abs(n[1]) > Math.max(Math.abs(n[0]), Math.abs(n[2])), ew = Math.abs(n[0]) > Math.abs(n[2]);
    // a fan of triangles from the first corner
    for (let k = 1; k < p.length - 1; k++) for (const i of flip ? [0, k + 1, k] : [0, k, k + 1]) {
      const [x, y, z] = p[i]; bin.p.push(x, y, z); bin.t.push(...(uv ? uv[i] : [(up || !ew ? x : z) / tu, (up ? z : y) / tv]));
    }
  };
  /** An upright face between two plan points. */
  const wall = (m, a, b, y0, y1, out, uv) => face(m, [[a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]]], out, uv);
  /** A level face over a convex plan outline; dir 1 faces up, -1 down. */
  const level = (m, pts, y, dir = 1) => face(m, pts.map(([x, z]) => [x, y, z]), [0, dir, 0]);
  /** A solid over a convex plan outline, with its top (and its underside when asked). */
  const prism = (m, pts, y0, y1, { top = m, under = null } = {}) => {
    const c = [0, 1].map((i) => pts.reduce((s, p) => s + p[i], 0) / pts.length);
    pts.forEach((a, i) => {
      const b = pts[(i + 1) % pts.length]; let o = [b[1] - a[1], a[0] - b[0]];
      if (o[0] * (a[0] - c[0]) + o[1] * (a[1] - c[1]) < 0) o = [-o[0], -o[1]];
      wall(m, a, b, y0, y1, [o[0], 0, o[1]]);
    });
    level(top, pts, y1); if (under) level(under, pts, y0, -1);
  };
  /** A box on the front, from u0 to u1, d0 to d1 and y0 to y1. */
  const block = (m, u0, u1, d0, d1, y0, y1, o) => prism(m, [plan(u0, d0), plan(u1, d0), plan(u1, d1), plan(u0, d1)], y0, y1, o);
  /** A box on the roof, given by x and z. */
  const box = (m, x0, x1, z0, z1, y0, y1, o) => prism(m, [[x0, z0], [x1, z0], [x1, z1], [x0, z1]], y0, y1, o);
  /** A bar with a square section between two points in space. */
  const beam = (m, a, b, r) => {
    const v = new THREE.Vector3(...b).sub(new THREE.Vector3(...a)).normalize(), s = new THREE.Vector3(0.31, 0.2, 0.93).cross(v).normalize(), t = v.clone().cross(s);
    const at = (p, i, j) => [p[0] + (s.x * i + t.x * j) * r, p[1] + (s.y * i + t.y * j) * r, p[2] + (s.z * i + t.z * j) * r], q = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
    q.forEach(([i, j], k) => { const [e, f] = q[(k + 1) % 4], o = [s.x * (i + e) + t.x * (j + f), s.y * (i + e) + t.y * (j + f), s.z * (i + e) + t.z * (j + f)]; face(m, [at(a, i, j), at(a, e, f), at(b, e, f), at(b, i, j)], o); });
    face(m, q.map(([i, j]) => at(b, i, j)), v.toArray());
  };
  const S = [-EX[1], 0, EX[0]];                              // south, out of the front
  /** A brick rectangle on the front's own plane. */
  const front = (u0, u1, y0, y1) => wall(M.brick, plan(u0, 0), plan(u1, 0), y0, y1, S);
  /**
   * A glazed wall between two points on the front's plan [u, d], as seen from the street: glass, upright bars at "ups" (parts of its
   * length) and level bars at the heights "lines".
   */
  const glazing = (m, a, b, y0, y1, ups, lines, r = 0.05) => {
    const len = Math.hypot(b[0] - a[0], b[1] - a[1]), t = [(b[0] - a[0]) / len, (b[1] - a[1]) / len];
    let o = [t[1], -t[0]]; if (o[1] > 0) o = [-o[0], -o[1]];            // toward the street
    const at = (s, e) => plan(a[0] + t[0] * s + o[0] * e, a[1] + t[1] * s + o[1] * e), p = plan(0, 0), q = plan(...o);
    wall(m, at(0, 0), at(len, 0), y0, y1, [q[0] - p[0], 0, q[1] - p[1]], [[0, 0], [1, 0], [1, 1], [0, 1]]);
    // the bars stand out from the glass; the level ones a little less, so no two faces share a plane
    const bar = (s0, s1, e, h0, h1, mm = M.bar, back = -0.02) => prism(mm, [at(s0, back), at(s1, back), at(s1, e), at(s0, e)], h0, h1, { under: mm });
    for (const s of ups) { const c = Math.max(r, Math.min(len - r, s * len)); bar(c - r, c + r, 0.1, y0, y1); }
    for (const y of lines) bar(0.01, len - 0.01, 0.07, y - r, y + r);
    return bar;
  };

  // ======== the walls and the roof ========
  // plain brick on the alley, Benton Pl and the west side
  for (const [a, b, o] of [[FE, BE, [1, 0, 0]], [BE, BW, [0, 0, -1]], [BW, JW, [-1, 0, 0]], [JW, FW, [-1, 0, 0]]]) wall(M.brick, a, b, 0, ROOF, o);
  level(M.roof, [FW, FE, BE, BW, JW], ROOF);
  /*
   * The coping: a metal cap 0.32 m wide that hangs 4 cm over the wall. Each corner is moved out and in along the sum of
   * its two walls' directions, so the cap's joints are mitered.
   */
  {
    const ring = [FW, FE, BE, BW, JW], n = ring.length, side = ring.map((a, i) => { const b = ring[(i + 1) % n], l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(a[1] - b[1]) / l, (b[0] - a[0]) / l]; });
    // side[i] is the outward direction of the wall from corner i to corner i + 1 (the ring runs east, north, west, south)
    const move = (k) => ring.map((p, i) => { const a = side[(i + n - 1) % n], b = side[i], q = 1 + a[0] * b[0] + a[1] * b[1]; return [p[0] + (a[0] + b[0]) / q * k, p[1] + (a[1] + b[1]) / q * k]; });
    const out = move(0.04), into = move(-0.28);
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n, o = [side[i][0], 0, side[i][1]];
      wall(M.cope, out[i], out[j], ROOF - 0.08, TOP, o); wall(M.cope, into[i], into[j], ROOF, TOP, [-o[0], 0, -o[2]]);
      level(M.cope, [out[i], out[j], into[j], into[i]], TOP); level(M.cope, [out[i], out[j], ring[j], ring[i]], ROOF - 0.08, -1);
    }
  }

  // ======== the Randolph front's brick frame ========
  front(0, L, 0, ROOF); front(R, W, 0, ROOF); front(L, R, HEAD, ROOF); front(L, R, LOW, SILL);
  // the reveals: sides, head and sill of the upper window; sides and underside of the tall opening
  const DU = 0.35, east = [1, 0, 0], west = [-1, 0, 0];
  for (const [y0, y1, d] of [[SILL, HEAD, DU], [0, LOW, F0]]) { wall(M.brick, plan(L, 0), plan(L, d), y0, y1, east); wall(M.brick, plan(R, 0), plan(R, d), y0, y1, west); }
  const strip = (d0, d1) => [plan(L, d0), plan(R, d0), plan(R, d1), plan(L, d1)];
  level(M.under, strip(0, DU), HEAD, -1); level(M.sill, strip(0, DU), SILL); level(M.under, strip(0, F0 + 0.1), LOW, -1);
  block(M.sill, L - 0.02, R + 0.02, -0.03, 0.02, SILL - 0.1, SILL + 0.03, { under: M.sill });   // the light course under the window
  glazing(M.high, [L, DU], [R, DU], SILL, HEAD, [0, 1 / 6, 2 / 6, 3 / 6, 4 / 6, 5 / 6, 1], [SILL + 0.06, HEAD - 0.1], 0.045);

  // ======== the tall recess ========
  const RECESS = [[L, F0], [R, F0], [IR, F1], [IL, F1]].map((p) => plan(...p));
  level(M.under, RECESS, SOFFIT, -1); wall(M.under, plan(L, F0 + 0.1), plan(R, F0 + 0.1), SOFFIT, LOW, S);
  block(M.panel, L + 0.08, R - 0.12, 0.05, 0.18, 8.95, 9.67, { under: M.under });          // the pale panel across the top, left blank
  prism(M.floor, [plan(L, -0.0), plan(R, -0.0), plan(R, F0), plan(IR, F1), plan(IL, F1), plan(L, F0)], 0, FLOOR);
  block(M.floor, IL - 0.3, IR + 1.5, -0.38, -0.002, 0, 0.075);                            // the lower step before the door
  // the two angled glass walls: three panes each, with a black beam over the ground floor and a low brick base
  for (const [a, b] of [[[L, F0], [IL, F1]], [[R, F0], [IR, F1]]]) {
    const bar = glazing(M.deep, a, b, FLOOR, SOFFIT, [0, 0.28, 0.73, 1], [5.4, 7.45, SOFFIT - 0.06]), len = Math.hypot(b[0] - a[0], b[1] - a[1]);
    bar(0.13, len - 0.13, 0.16, 2.65, 3.05, M.black, -0.05); bar(0.16, len - 0.16, 0.2, FLOOR - 0.02, FLOOR + (a[0] === L ? 0.4 : 0.2), M.brick, -0.08);
  }
  /*
   * The back of the recess: lobby glass and a revolving door below, dark panels above the canopy, then the second level's bay,
   * which comes forward to a point over the entrance.
   */
  glazing(M.lobby, [IL, F1], [IR, F1], FLOOR, 3.5, [0, 0.27, 0.73, 1], [2.6, 3.45]);
  wall(M.under, plan(IL, F1), plan(IR, F1), 3.5, 5.4, S);
  const drum = Array.from({ length: 13 }, (_, i) => { const t = Math.PI + i * Math.PI / 12; return plan(MID + 0.95 * Math.cos(t), F1 - 0.12 + 0.95 * Math.sin(t)); });
  for (let i = 0; i < 12; i++) if (i < 3 || i > 8) wall(M.lobby, drum[i], drum[i + 1], FLOOR, 2.35, [(drum[i][0] - plan(MID, F1)[0]), 0, drum[i][1] - plan(MID, F1)[1]]);
  prism(M.bar, drum, 2.35, 2.55, { under: M.bar });
  for (const i of [0, 3, 9, 12]) { const [x, z] = drum[i]; beam(M.bar, [x, FLOOR, z], [x, 2.36, z], 0.04); }
  for (const t of [0.25, 0.75]) { const c = plan(MID, F1 - 0.5), e = plan(MID + 0.75 * Math.cos(Math.PI * (1 + t)), F1 - 0.5 + 0.4 * Math.sin(Math.PI * (1 + t))); beam(M.bar, [c[0], 1.2, c[1]], [e[0], 1.2, e[1]], 0.03); beam(M.bar, [e[0], FLOOR, e[1]], [e[0], 2.36, e[1]], 0.03); }
  for (const u of [IL + 0.02, IR - 0.02]) {
    const a = [u, F1], b = [MID, PROW], s = u < MID ? -1 : 1;
    wall(M.bay, plan(...a), plan(...b), 5.4, 6.5, [s * 0.7, 0, 0.7]);
    glazing(M.deep, a, b, 6.5, SOFFIT, [0, 0.5, 1], [6.55, SOFFIT - 0.06], 0.045);
  }
  level(M.under, [plan(IL, F1), plan(MID, PROW), plan(IR, F1)], 5.4, -1);

  // ======== the canopy, its posts, pole and the ramp's rail ========
  const C0 = 4.21, C1 = 7.78, CF = -4.32, CB = 2.95, CY0 = 3.55, CY1 = 4.42;
  block(M.black, C0, C1, CF, CB, CY0, CY1, { top: M.top, under: M.black });
  for (const d of [-3.6, -2.2, -0.8, 0.6]) for (const u of [C0 + 0.7, (C0 + C1) / 2, C1 - 0.7]) block(M.lamp, u - 0.08, u + 0.08, d - 0.08, d + 0.08, CY0 - 0.06, CY0 + 0.02, { under: M.lamp });
  for (const u of [C0 + 0.22, C1 - 0.22]) { block(M.black, u - 0.16, u + 0.16, 1.25, 1.57, FLOOR + 0.02, CY0 + 0.02); block(M.steel, u - 0.22, u + 0.22, 1.19, 1.63, FLOOR - 0.02, FLOOR + 0.45); }
  { const a = plan(6.4, -2.0), b = plan(6.33, -3.9); beam(M.steel, [a[0], CY1 - 0.05, a[1]], [b[0], 7.8, b[1]], 0.045); box(M.black, a[0] - 0.14, a[0] + 0.14, a[1] - 0.14, a[1] + 0.14, CY1 - 0.02, CY1 + 0.12); }
  const rail = [[8.05, 0.5], [9.45, 0.5]].map((p) => plan(...p));
  for (const y of [0.62, 1.05]) beam(M.bar, [rail[0][0], y, rail[0][1]], [rail[1][0], y, rail[1][1]], 0.025);
  for (const [x, z] of rail) beam(M.bar, [x, FLOOR - 0.02, z], [x, 1.08, z], 0.028);

  // ======== the roof ========
  /** A round fan or vent: a short drum. */
  const round = (m, x, z, r, y0, y1, k = 10, top = m) => prism(m, Array.from({ length: k }, (_, i) => [x + r * Math.cos(i * 2 * Math.PI / k), z + r * Math.sin(i * 2 * Math.PI / k)]), y0, y1, { top });
  // two long condensers with rows of fans, on rails
  for (const [x0, x1, z0, z1, y, rows] of [[-0.7, 1.75, -9.2, -2.9, 16.55, 5], [-0.3, 2.0, 3.9, 10.8, 16.95, 5]]) {
    box(M.dark, x0 + 0.15, x1 - 0.15, z0 + 0.15, z1 - 0.15, ROOF - 0.02, ROOF + 0.36); box(M.unit, x0, x1, z0, z1, ROOF + 0.32, y, { under: M.dark });
    // a dark band of coils round the case, then two columns of fans on top
    box(M.dark, x0 - 0.03, x1 + 0.03, z0 - 0.03, z1 + 0.03, ROOF + 0.5, y - 0.3, { under: M.dark });
    for (let i = 0; i < rows; i++) for (const s of [0.27, 0.73]) { const x = x0 + (x1 - x0) * s, z = z0 + (z1 - z0) * (i + 0.5) / rows; round(M.unit, x, z, 0.47, y - 0.02, y + 0.12, 12, M.dark); round(M.unit, x, z, 0.12, y + 0.1, y + 0.17, 8); }
  }
  box(M.curb, -0.6, 1.2, 17.0, 19.4, ROOF - 0.02, 16.35); box(M.cope, -0.68, 1.28, 16.92, 19.48, 16.33, 16.45, { under: M.cope });          // the tan hatch near the front
  box(M.unit, 2.5, 4.6, -24.3, -22.3, ROOF - 0.02, 16.45, { top: M.dark }); box(M.unit, 2.9, 4.2, -23.9, -22.7, 16.43, 16.58);             // the northeast unit
  box(M.unit, 1.3, 3.7, -17.7, -15.7, ROOF + 0.2, 16.65, { under: M.dark }); box(M.dark, 1.5, 3.5, -17.5, -15.9, ROOF - 0.02, ROOF + 0.22); // a unit with a white duct running north
  box(M.steel, 2.2, 3.2, -21.4, -17.68, ROOF + 0.35, 16.25, { under: M.dark }); box(M.dark, 2.4, 3.0, -21.2, -20.6, ROOF - 0.02, ROOF + 0.37);
  for (const [x, z] of [[-3.3, -23.2], [-2.2, -22.8]]) { round(M.dark, x, z, 0.28, ROOF - 0.02, ROOF + 0.35); round(M.unit, x, z, 0.5, ROOF + 0.33, ROOF + 0.75, 12, M.dark); }
  for (const x of [-4.7, -3.7]) { box(M.unit, x - 0.4, x + 0.4, -18.7, -17.6, ROOF - 0.02, ROOF + 0.85); round(M.dark, x, -18.15, 0.3, ROOF + 0.8, ROOF + 0.92); }
  round(M.dark, -4.9, -16.4, 0.3, ROOF - 0.02, ROOF + 0.6); box(M.unit, -3.8, -3.1, -13.4, -12.4, ROOF - 0.02, ROOF + 0.8, { top: M.dark });
  for (const [x, z] of [[-4.3, 0.7], [-4.0, 10.4], [-2.9, 13.6], [-2.4, 16.8], [3.9, -8.5]]) round(M.steel, x, z, 0.12, ROOF - 0.02, ROOF + 0.55, 8, M.dark);

  // ======== one mesh for each material ========
  const g = new THREE.Group(); g.name = "72-e-randolph";
  for (const [m, { p, t }] of bins) {
    const q = new THREE.BufferGeometry(); q.setAttribute("position", new THREE.Float32BufferAttribute(p, 3)); q.setAttribute("uv", new THREE.Float32BufferAttribute(t, 2));
    q.computeVertexNormals(); const mesh = new THREE.Mesh(q, m); mesh.name = m.name; mesh.castShadow = mesh.receiveShadow = true; g.add(mesh);
  }
  g.position.set((EAST_RANDOLPH_72_CENTRE[0] - origin[0]) * kx(origin[1]), 0, (origin[1] - EAST_RANDOLPH_72_CENTRE[1]) * KZ);
  return g;
}
