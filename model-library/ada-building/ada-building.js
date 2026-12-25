/*
 * ADA Building, 211 E Chicago Ave, Chicago (Streeterville): the 23-story former headquarters of the American Dental Association, by Graham,
 * Anderson, Probst & White, 1963-65. Lurie Children's Hospital, next door on the east, bought it in 2024. Drawn as it stands, for Chicago
 * Cityscape's Development Map: a square tower of ribbed precast concrete with a frame round its top, between two low glazed wings.
 *
 * Coordinates: local meters round "origin", x east, y up, z south; y = 0 is the sidewalk, 180.66 m NAVD88.
 *
 * Measured: the tower's plan (39.1 m square), its turn, the ribs' spacing and everything on the roof (Cook County's 2025 aerial, about
 *   0.3 m); the main roof 101 m, the frame's top 101.7 m, the wings' roof 12 m and the south ledge 6 m (2022 LiDAR, which covers only the
 *   east side). The published height is 330 ft (100.6 m).
 * Scaled from three photos: the frame, the vents and the arches of the top; the paired arches of the base; the wings' street openings; the
 *   penthouse's height (6 m, +-1 m).
 * Assumed: the south and west sides repeat the north and east; how deep the ribs are; the floors' heights between the known levels; the
 *   lobby's glass; the entrance canopy's height; the docks; small roof parts. All in ada-building.md.
 * Replaces OpenStreetMap way 159142387. Left out: signs, artwork, and the link south to the hospital, 65 m up, which
 * the lurie-childrens-hospital model draws.
 * About 9,000 triangles and 16 materials.
 */
export const ADA_BUILDING_CENTRE = [-87.622579, 41.896445];
export const ADA_BUILDING_BBOX = [-87.622944, 41.896234, -87.622209, 41.896655];   // west, south, east, north
export const ADA_BUILDING_OSM = [159142387];
const KZ = 111070, CENTRE = ADA_BUILDING_CENTRE;

// OpenStreetMap's ring, in local meters round the center
const RING = [[-30.07, -16.37], [-19.46, -16.64], [-19.46, -19.2], [-10.41, -19.42], [10.1, -19.9], [19.33, -20.11], [19.51, -17.75], [30, -17.93], [30.65, 18.37], [5.15, 19.13], [3.09, 19.17], [0.99, 19.23], [-2.01, 19.3], [-29.47, 19.99], [-30.07, -16.37]];
const shift = (origin) => [(CENTRE[0] - origin[0]) * 111320 * Math.cos(origin[1] * Math.PI / 180), (origin[1] - CENTRE[1]) * KZ];
const moved = (rings, origin) => { const [ox, oz] = shift(origin); return rings.map((r) => r.flatMap(([x, z]) => [x + ox, z + oz])); };

/*
 * The building's own frame: u across (east), v along (south), round the tower's middle, turned 1.4 degrees like the street.
 * H is half the tower's side, to the outside of the frame; WING is the wings' outer end.
 */
const MID = [1.95, 1.3], TURN = 0.0244, COS = Math.cos(TURN), SIN = Math.sin(TURN), H = 19.55, WING = 28;
const world = (u, v) => [MID[0] + u * COS + v * SIN, MID[1] - u * SIN + v * COS];
// The ground the model covers, as one flat closed ring round origin
export function adaBuildingSite(origin = CENTRE) {
  return moved([[[-29.6, -22.4], [WING, -22.4], [WING, 20.4], [-29.6, 20.4], [-29.6, -22.4]].map(([u, v]) => world(u, v))], origin);
}
// For the map's "replaces": the OpenStreetMap building this model stands for, as flat closed rings
export function adaBuildingBuildingFootprints(origin = CENTRE) { return moved([RING], origin); }

// ---------- heights ----------
const DECK = 100.95, PARAPET = 101.3, TOP = 101.7, BEAM = 99.75, VENT = 97.6, ARCH = 95.9, SILL = 6.8, SPRING = 5, FLOOR = (ARCH - SILL) / 23;
const LOW = 12, SCREEN = 12.5, GATE = 7.1, LEDGE = 6, PENT = 107;
// ---------- plan ----------
// the ribs, from the middle of a side: the two bays at the middle and the one at each end are narrower than the rest
const RIBS = [-16.9, -14.4, -11.35, -8.3, -5.3, -2.3, 0, 2.3, 5.3, 8.3, 11.35, 14.4, 16.9];
const TIP = 0.2, FLARE = 0.76, NOSE = -0.12, WALL = -1.15, GLASS = -1.4;   // a rib's half width at its tip and at the wall; depths behind the frame's face

// Repeatable "random" numbers from a seed
const rnd = (a, b = 0, c = 0) => { let h = Math.imul(a + 11, 374761393) ^ Math.imul(b + 7, 668265263) ^ Math.imul(c + 3, 1274126177); h = Math.imul(h ^ (h >>> 13), 1103515245); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const gray = (r, g, b, k) => "rgb(" + [r, g, b].map((v) => Math.round(Math.min(255, v * k))).join(",") + ")";

export function buildAdaBuilding({ THREE, origin = CENTRE } = {}) {
  const root = new THREE.Group(); root.name = "ada-building";
  const [ox, oz] = shift(origin); root.position.set(ox, 0, oz);
  const mats = {}, bags = {};
  const mat = (name, color, o = {}) => { mats[name] = new THREE.MeshStandardMaterial({ color, roughness: 0.9, metalness: 0, vertexColors: true, ...o }); mats[name].name = "ada-" + name; bags[name] = []; };
  // A painted, repeating texture
  const painted = (w, h, draw) => {
    const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d"));
    const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
  };

  // ---------- textures ----------
  // The windows: 8 slots across, 8 floors up. Dark bronze glass over a darker panel at each floor, some blinds
  const windows = painted(512, 1024, (g) => {
    for (let i = 0; i < 8; i++) for (let f = 0; f < 8; f++) {
      const x = i * 64, y = 1024 - (f + 1) * 128, k = 0.85 + 0.35 * rnd(i, f, 1);
      g.fillStyle = gray(62, 64, 65, k); g.fillRect(x, y, 64, 128);
      const s = g.createLinearGradient(0, y, 0, y + 92); s.addColorStop(0, "rgba(150,164,176,0.22)"); s.addColorStop(1, "rgba(14,16,20,0.25)"); g.fillStyle = s; g.fillRect(x, y, 64, 92);
      if (rnd(i, f, 2) > 0.5) { g.fillStyle = "rgba(176,172,160,0.38)"; g.fillRect(x, y, 64, 12 + 56 * rnd(i, f, 3)); }
      g.fillStyle = gray(52, 48, 45, 0.9 + 0.2 * rnd(i, f, 4)); g.fillRect(x, y + 92, 64, 36);
      g.fillStyle = "rgba(18,18,20,0.75)"; g.fillRect(x, y + 90, 64, 3); g.fillRect(x, y + 125, 64, 3); g.fillRect(x, y, 3, 128); g.fillRect(x + 61, y, 3, 128);
    }
  });
  // Precast concrete with white quartz: a joint at each floor (4 to a tile), fine speckle, faint rain streaks
  const precast = painted(512, 1024, (g) => {
    g.fillStyle = "#f4f2ec"; g.fillRect(0, 0, 512, 1024);
    for (let f = 0; f < 4; f++) for (let i = 0; i < 4; i++) { g.fillStyle = "rgba(120,112,100," + (0.02 + 0.07 * rnd(i, f, 9)) + ")"; g.fillRect(i * 128, f * 256, 128, 256); }
    for (let i = 0; i < 5000; i++) { g.fillStyle = i % 3 ? "rgba(110,102,92,0.16)" : "rgba(255,255,255,0.4)"; g.fillRect(rnd(i, 1) * 512, rnd(i, 2) * 1024, 2, 2); }
    for (let i = 0; i < 46; i++) { g.fillStyle = "rgba(92,86,76," + (0.03 + 0.06 * rnd(i, 3)) + ")"; g.fillRect(rnd(i, 4) * 512, 0, 2 + 9 * rnd(i, 5), 1024); }
    g.fillStyle = "rgba(88,82,74,0.55)"; for (let f = 0; f < 4; f++) g.fillRect(0, f * 256 + 252, 512, 4);
  });
  // White roof membrane: seams, scuffs and gray where water stands
  const membrane = painted(1024, 1024, (g) => {
    g.fillStyle = "#fbfbf8"; g.fillRect(0, 0, 1024, 1024);
    for (let i = 0; i < 16; i++) { g.fillStyle = gray(248, 248, 244, 0.95 + 0.06 * rnd(i, 20)); g.fillRect(0, i * 64, 1024, 64); g.fillStyle = "rgba(120,124,126,0.32)"; g.fillRect(0, i * 64, 1024, 2); }
    for (let i = 0; i < 5; i++) { g.fillStyle = "rgba(120,124,126,0.28)"; g.fillRect(i * 210 + 40, 0, 2, 1024); }
    for (let i = 0; i < 70; i++) { const x = rnd(i, 21) * 1024, y = rnd(i, 22) * 1024, r = 20 + rnd(i, 23) * 60, s = g.createRadialGradient(x, y, 0, x, y, r); s.addColorStop(0, "rgba(140,140,136,0.16)"); s.addColorStop(1, "rgba(140,140,136,0)"); g.fillStyle = s; g.fillRect(x - r, y - r, 2 * r, 2 * r); }
  });
  // Glazing of the lobby and the wings: tall panes in thin dark frames
  const lobby = painted(256, 256, (g) => {
    const s = g.createLinearGradient(0, 0, 0, 256); s.addColorStop(0, "#6f8088"); s.addColorStop(0.55, "#4d5a60"); s.addColorStop(1, "#6a6558"); g.fillStyle = s; g.fillRect(0, 0, 256, 256);
    g.fillStyle = "#24272a"; for (const x of [0, 126, 252]) g.fillRect(x, 0, 5, 256); g.fillRect(0, 0, 256, 6); g.fillRect(0, 96, 256, 5);
  });
  // Louvers, for the vents and the machine rooms
  const louver = painted(64, 128, (g) => { g.fillStyle = "#2f3032"; g.fillRect(0, 0, 64, 128); g.fillStyle = "#54565a"; for (let y = 0; y < 128; y += 16) g.fillRect(0, y, 64, 6); });

  mat("concrete", 0xdedbd4, { map: precast }); mat("window", 0xffffff, { map: windows, roughness: 0.6 }); mat("louver", 0xffffff, { map: louver }); mat("lobby", 0xffffff, { map: lobby, roughness: 0.6 });
  mat("roof", 0xe9e9e4, { map: membrane }); mat("lowroof", 0x6d706c, { map: membrane }); mat("panel", 0xd8d4c8); mat("steel", 0xe4e3dd); mat("trim", 0x45484a); mat("dark", 0x232527);
  mat("unit", 0xc9cbc9); mat("screen", 0xb3bcc0); mat("canopy", 0x6f9490, { roughness: 0.6 }); mat("skylight", 0x7f97a0, { roughness: 0.6 }); mat("tan", 0xb59a66); mat("walk", 0xb9b5ab);

  // ---------- helpers ----------
  const WHITE = [1, 1, 1], tone = (k) => [k, k, k];
  // One flat four-sided face through pts ([u, y, v]), turned to look along "toward", with its texture corners and a color for each corner
  const quad = (m, pts, toward, uv = [[0, 0], [1, 0], [1, 1], [0, 1]], cols = WHITE) => {
    const [a, b, c, d] = pts, p = c.map((k, i) => k - a[i]), q = d.map((k, i) => k - b[i]);
    let n = [p[1] * q[2] - p[2] * q[1], p[2] * q[0] - p[0] * q[2], p[0] * q[1] - p[1] * q[0]]; const l = Math.hypot(...n); if (l < 1e-9) return; n = n.map((k) => k / l);
    const flip = n[0] * toward[0] + n[1] * toward[1] + n[2] * toward[2] < 0; if (flip) n = n.map((k) => -k);
    for (const i of flip ? [0, 2, 1, 0, 3, 2] : [0, 1, 2, 0, 2, 3]) bags[m].push([pts[i], uv[i], n, Array.isArray(cols[0]) ? cols[i] : cols]);
  };
  const cv = (y) => (y - 94.3) / (FLOOR * 4);                                  // concrete's texture height: a joint at 94.3 m and every floor from it
  // A side of the tower: s to the right seen from outside, from its middle; y up; d outward from the frame's face
  const SIDES = [[0, -1], [1, 0], [0, 1], [-1, 0]].map((n, id) => ({ id, n, N: [n[0], 0, n[1]], e: [-n[1], n[0]], at: (s, y, d) => [n[0] * (H + d) - n[1] * s, y, n[1] * (H + d) + n[0] * s] }));
  // A box in the building's frame; "skip" leaves out faces: b bottom, t top, w e n s
  const box = (m, u0, u1, v0, v1, y0, y1, { top = m, skip = "b", col = WHITE, scale = 4 } = {}) => {
    const U = [[u0, y0], [u1, y0], [u1, y1], [u0, y1]].map(([a, b]) => [a / scale, m === "concrete" ? cv(b) : b / scale]), W = [[v0, y0], [v1, y0], [v1, y1], [v0, y1]].map(([a, b]) => [a / scale, m === "concrete" ? cv(b) : b / scale]);
    if (!skip.includes("n")) quad(m, [[u0, y0, v0], [u1, y0, v0], [u1, y1, v0], [u0, y1, v0]], [0, 0, -1], U, col); if (!skip.includes("s")) quad(m, [[u0, y0, v1], [u1, y0, v1], [u1, y1, v1], [u0, y1, v1]], [0, 0, 1], U, col);
    if (!skip.includes("w")) quad(m, [[u0, y0, v0], [u0, y0, v1], [u0, y1, v1], [u0, y1, v0]], [-1, 0, 0], W, col); if (!skip.includes("e")) quad(m, [[u1, y0, v0], [u1, y0, v1], [u1, y1, v1], [u1, y1, v0]], [1, 0, 0], W, col);
    const F = [[u0, v0], [u1, v0], [u1, v1], [u0, v1]].map(([a, b]) => [a / 48, b / 48]);
    if (!skip.includes("t")) quad(top, [[u0, y1, v0], [u1, y1, v0], [u1, y1, v1], [u0, y1, v1]], [0, 1, 0], F, col); if (!skip.includes("b")) quad(m, [[u0, y0, v0], [u1, y0, v0], [u1, y0, v1], [u0, y0, v1]], [0, -1, 0], F, col);
  };
  // A short round part standing on y0
  const drum = (m, u, v, r, y0, y1, top = m, n = 14) => {
    for (let i = 0; i < n; i++) {
      const a = i * 2 * Math.PI / n, b = (i + 1) * 2 * Math.PI / n, A = [u + r * Math.cos(a), v + r * Math.sin(a)], B = [u + r * Math.cos(b), v + r * Math.sin(b)];
      quad(m, [[A[0], y0, A[1]], [B[0], y0, B[1]], [B[0], y1, B[1]], [A[0], y1, A[1]]], [Math.cos((a + b) / 2), 0, Math.sin((a + b) / 2)]);
      if (top) { const c = (a + b) / 2; quad(top, [[u, y1, v], [A[0], y1, A[1]], [u + r * Math.cos(c), y1, v + r * Math.sin(c)], [B[0], y1, B[1]]], [0, 1, 0]); }
    }
  };
  // A straight-sided bar between two plan points
  const bar = (m, a, b, w, y0, y1) => {
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]), e = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], n = [-e[1] * w / 2, e[0] * w / 2], P = [[a[0] + n[0], a[1] + n[1]], [b[0] + n[0], b[1] + n[1]], [b[0] - n[0], b[1] - n[1]], [a[0] - n[0], a[1] - n[1]]];
    quad(m, P.map(([u, v]) => [u, y1, v]), [0, 1, 0]); quad(m, P.map(([u, v]) => [u, y0, v]), [0, -1, 0]);
    for (const [i, j, k] of [[0, 1, 1], [3, 2, -1]]) quad(m, [[P[i][0], y0, P[i][1]], [P[j][0], y0, P[j][1]], [P[j][0], y1, P[j][1]], [P[i][0], y1, P[i][1]]], [n[0] * k, 0, n[1] * k]);
  };
  // An eight-sided ring with cut corners: half is half its width, cut how much each corner loses
  const octagon = (half, cut) => [[-half + cut, -half], [half - cut, -half], [half, -half + cut], [half, half - cut], [half - cut, half], [-half + cut, half], [-half, half - cut], [-half, -half + cut]];
  // The flat band between two rings of as many points
  const band = (m, A, B, y) => A.forEach((a, i) => { const j = (i + 1) % A.length; quad(m, [[a[0], y, a[1]], [A[j][0], y, A[j][1]], [B[j][0], y, B[j][1]], [B[i][0], y, B[i][1]]], [0, 1, 0]); });
  // The walls of a ring, looking out (k = 1) or in (k = -1)
  const ringWall = (m, A, y0, y1, k) => A.forEach((a, i) => { const b = A[(i + 1) % A.length], L = Math.hypot(b[0] - a[0], b[1] - a[1]); quad(m, [[a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]]], [(a[0] + b[0]) * k, 0, (a[1] + b[1]) * k], [[0, cv(y0)], [L / 4, cv(y0)], [L / 4, cv(y1)], [0, cv(y1)]]); });

  // ---------- the four sides ----------
  /*
   * A rib's plan, half of it: a narrow tip at the frame's line, then a hollow curve out to the window's edge. The shade goes a little
   * darker toward the glass, as it does in the photos.
   */
  const CURVE = []; for (let i = 0; i <= 5; i++) { const t = i / 5; CURVE.push([(1 - t) * (1 - t) * TIP + 2 * t * (1 - t) * (TIP + 0.08) + t * t * FLARE, (1 - t) * (1 - t) * NOSE + 2 * t * (1 - t) * -0.95 + t * t * WALL, 1 - 0.2 * t]); }
  CURVE.push([FLARE, GLASS, 0.72]);
  const rib = (w, s, y0, y1) => {
    quad("concrete", [w.at(s - TIP, y0, NOSE), w.at(s + TIP, y0, NOSE), w.at(s + TIP, y1, NOSE), w.at(s - TIP, y1, NOSE)], w.N, [[0.1, cv(y0)], [0.2, cv(y0)], [0.2, cv(y1)], [0.1, cv(y1)]]);
    for (const k of [-1, 1]) for (let i = 0; i < CURVE.length - 1; i++) {
      const [a, da, ka] = CURVE[i], [b, db, kb] = CURVE[i + 1], x = 0.3 + 0.13 * (s + 17) / 5 + k * i * 0.03, dx = 0.03 * k;
      quad("concrete", [w.at(s + k * a, y0, da), w.at(s + k * b, y0, db), w.at(s + k * b, y1, db), w.at(s + k * a, y1, da)], [w.e[0] * k + w.n[0] * 0.3, 0, w.e[1] * k + w.n[1] * 0.3],
        [[x, cv(y0)], [x + dx, cv(y0)], [x + dx, cv(y1)], [x, cv(y1)]], [tone(ka), tone(kb), tone(kb), tone(ka)]);
    }
  };
  // How far a rounded corner of radius r cuts in at distance x from the opening's side
  const round = (x, r) => x >= r ? 0 : r - Math.sqrt(Math.max(0, r * r - (r - x) * (r - x)));
  /*
   * A concrete panel from s0 to s1 whose bottom edge is an arch over an opening (radius r0) and whose top edge is the rounded sill of one
   * (radius r1), with the arch's underside "deep" meters back.
   */
  const panel = (w, s0, s1, y0, y1, d, r0, r1, deep, col = WHITE) => {
    const r = Math.max(r0, r1), S = [s0]; for (let i = 1; i <= 6; i++) S.push(s0 + r * (1 - Math.cos(i * Math.PI / 12))); for (let i = 6; i >= 0; i--) S.push(s1 - r * (1 - Math.cos(i * Math.PI / 12)));
    const low = (s) => y0 - (r0 ? round(Math.min(s - s0, s1 - s), r0) : 0), up = (s) => y1 + (r1 ? round(Math.min(s - s0, s1 - s), r1) : 0);
    for (let i = 0; i < S.length - 1; i++) {
      const a = S[i], b = S[i + 1]; if (b - a < 1e-4) continue;
      quad("concrete", [w.at(a, low(a), d), w.at(b, low(b), d), w.at(b, up(b), d), w.at(a, up(a), d)], w.N, [[a / 4, cv(low(a))], [b / 4, cv(low(b))], [b / 4, cv(up(b))], [a / 4, cv(up(a))]], col);
      quad("concrete", [w.at(a, low(a), d), w.at(b, low(b), d), w.at(b, low(b), d - deep), w.at(a, low(a), d - deep)], [0, -1, 0], undefined, tone(0.7));
      if (r1) quad("concrete", [w.at(a, up(a), d), w.at(b, up(b), d), w.at(b, up(b), d - 0.25), w.at(a, up(a), d - 0.25)], [0, 1, 0]);
    }
  };
  for (const w of SIDES) {
    const street = w.id % 2 === 0, y0 = street ? SILL : LOW - 0.1;              // the wings stand against the east and west sides
    for (const s of RIBS) rib(w, s, y0, PARAPET - 0.06);
    for (let i = 0; i < RIBS.length - 1; i++) {
      const s0 = RIBS[i] + FLARE, s1 = RIBS[i + 1] - FLARE, c = (i * 3 + w.id * 5) % 8, v0 = ((w.id * 3 + i * 5) % 8) / 8, V = (y) => v0 + (y - SILL) / (FLOOR * 8), r = Math.min(0.5, (s1 - s0) / 2);
      quad("window", [w.at(s0, y0, GLASS), w.at(s1, y0, GLASS), w.at(s1, ARCH, GLASS), w.at(s0, ARCH, GLASS)], w.N, [[c / 8, V(y0)], [(c + 1) / 8, V(y0)], [(c + 1) / 8, V(ARCH)], [c / 8, V(ARCH)]]);
      panel(w, s0, s1, ARCH, VENT, WALL - 0.02, r, r, 0.22, tone(0.9));
      quad("louver", [w.at(s0, VENT, GLASS), w.at(s1, VENT, GLASS), w.at(s1, DECK, GLASS), w.at(s0, DECK, GLASS)], w.N, [[0, 0], [1, 0], [1, 2], [0, 2]]);
    }
    // the hollow corner to the right of this side, from the sidewalk up, and the dark recess over it
    const x = SIDES[(w.id + 1) % 4], arc = [], R = H - 0.12 - 16.9 - TIP, cu = H - 0.12; for (let i = 0; i <= 10; i++) { const a = i / 10 * Math.PI / 2; arc.push([cu - R * Math.cos(a), cu - R * Math.sin(a)]); }
    const spot = ([a, b], y) => [w.n[0] * b + w.e[0] * a, y, w.n[1] * b + w.e[1] * a];
    for (let i = 0; i < 10; i++) { const p = arc[i], q = arc[i + 1], k = (j) => tone(1 - 0.12 * Math.sin(j / 10 * Math.PI)); quad("concrete", [spot(p, 0), spot(q, 0), spot(q, VENT + 0.4), spot(p, VENT + 0.4)], [w.n[0] + x.n[0], 0, w.n[1] + x.n[1]], [[i / 8, cv(0)], [(i + 1) / 8, cv(0)], [(i + 1) / 8, cv(VENT + 0.4)], [i / 8, cv(VENT + 0.4)]], [k(i), k(i + 1), k(i + 1), k(i)]); }
    // the frame round the top: its face, underside, back and top, mitered at the corners
    const f = (s, y, d) => w.at(s, y, d), T = 0.5;
    quad("concrete", [f(-H, BEAM, 0), f(H, BEAM, 0), f(H, TOP, 0), f(-H, TOP, 0)], w.N, [[0, 0.03], [10, 0.03], [10, 0.2], [0, 0.2]]); quad("concrete", [f(-H + T, BEAM, -T), f(H - T, BEAM, -T), f(H - T, TOP, -T), f(-H + T, TOP, -T)], [-w.n[0], 0, -w.n[1]], [[0, 0.03], [10, 0.03], [10, 0.2], [0, 0.2]], tone(0.85));
    quad("concrete", [f(-H, TOP, 0), f(H, TOP, 0), f(H - T, TOP, -T), f(-H + T, TOP, -T)], [0, 1, 0], [[0, 0.03], [10, 0.03], [10, 0.08], [0, 0.08]]); quad("concrete", [f(-H, BEAM, 0), f(H, BEAM, 0), f(H - T, BEAM, -T), f(-H + T, BEAM, -T)], [0, -1, 0], [[0, 0.03], [10, 0.03], [10, 0.08], [0, 0.08]], tone(0.75));
    // the strut from the frame's corner back to the roof
    bar("concrete", spot([H - 0.5, H - 0.5], 0).filter((_, i) => i !== 1), spot([17.1, 17.1], 0).filter((_, i) => i !== 1), 0.35, 100.3, 101.2);
    if (!street) { quad("concrete", [f(-16.9, 0, WALL), f(16.9, 0, WALL), f(16.9, LOW, WALL), f(-16.9, LOW, WALL)], w.N, [[0, 0], [8, 0], [8, 0.7], [0, 0.7]]); continue; }

    // ---------- the base, on Chicago Ave and the alley: every other rib comes down, with a wide arch between ----------
    const feet = [-16.9, -11.35, -5.3, 0, 5.3, 11.35, 16.9], P = 0.42, D = -0.62;
    for (const s of feet) {
      const e = Math.abs(s) > 16, a = s - (s < 0 && e ? 0.2 : P), b = s + (s > 0 && e ? 0.2 : P);
      quad("concrete", [f(a, 0, NOSE), f(b, 0, NOSE), f(b, SILL, NOSE), f(a, SILL, NOSE)], w.N, [[0, cv(0)], [0.2, cv(0)], [0.2, cv(SILL)], [0, cv(SILL)]]);
      quad("concrete", [f(a, SILL, NOSE), f(b, SILL, NOSE), f(b, SILL, GLASS), f(a, SILL, GLASS)], [0, 1, 0]);
      for (const [t, k] of [[a, -1], [b, 1]]) quad("concrete", [f(t, 0, NOSE), f(t, 0, GLASS - 0.1), f(t, SILL, GLASS - 0.1), f(t, SILL, NOSE)], [w.e[0] * k, 0, w.e[1] * k], [[0, cv(0)], [0.3, cv(0)], [0.3, cv(SILL)], [0, cv(SILL)]], tone(0.85));
    }
    for (let i = 0; i < 6; i++) {
      const s0 = feet[i] + P, s1 = feet[i + 1] - P, m = RIBS[i * 2 + 1]; panel(w, s0, s1, SPRING, SILL, D, 1.1, 0, 0.88);
      quad("concrete", [f(s0, SILL, D), f(s1, SILL, D), f(s1, SILL, GLASS), f(s0, SILL, GLASS)], [0, 1, 0]);
      // the short foot of the rib that stops over the arch
      quad("concrete", [f(m - TIP, SILL - 1.2, D + 0.06), f(m + TIP, SILL - 1.2, D + 0.06), f(m + TIP, SILL, NOSE), f(m - TIP, SILL, NOSE)], w.N, [[0.1, 0], [0.2, 0], [0.2, 0.08], [0.1, 0.08]]);
      for (const k of [-1, 1]) quad("concrete", [f(m + k * TIP, SILL - 1.2, D), f(m + k * TIP, SILL - 1.2, D + 0.06), f(m + k * TIP, SILL, NOSE), f(m + k * TIP, SILL, D)], [w.e[0] * k, 0, w.e[1] * k], undefined, tone(0.85));
    }
    // set back behind the arches: the lobby's glass on Chicago Ave, dark walls and dock doors on the alley
    const back = -3.4, L = 16.9; quad("panel", [f(-L, SPRING + 0.05, D - 0.86), f(L, SPRING + 0.05, D - 0.86), f(L, SPRING + 0.05, back), f(-L, SPRING + 0.05, back)], [0, -1, 0]);
    if (w.id === 0) quad("lobby", [f(-L, 0, back), f(L, 0, back), f(L, SPRING + 0.05, back), f(-L, SPRING + 0.05, back)], w.N, [[0, 0], [14, 0], [14, 1], [0, 1]]);
    else { quad("trim", [f(-L, 0, back), f(L, 0, back), f(L, SPRING + 0.05, back), f(-L, SPRING + 0.05, back)], w.N); for (const i of [1, 2, 4]) { const a = feet[i] + 0.8, b = feet[i + 1] - 0.8; quad("louver", [f(a, 0.05, back + 0.08), f(b, 0.05, back + 0.08), f(b, 4.2, back + 0.08), f(a, 4.2, back + 0.08)], w.N, [[0, 0], [1, 0], [1, 2], [0, 2]]); } }
    for (const k of [-1, 1]) quad("concrete", [f(k * L, 0, GLASS), f(k * L, 0, back), f(k * L, SPRING + 0.05, back), f(k * L, SPRING + 0.05, GLASS)], [-w.e[0] * k, 0, -w.e[1] * k], undefined, tone(0.8));
  }

  // ---------- the roof ----------
  const OUT = octagon(H + WALL - 0.02, 2.6), IN = octagon(H + WALL - 0.35, 2.46);
  ringWall("concrete", OUT, VENT, PARAPET, 1); ringWall("panel", IN, DECK - 0.05, PARAPET, -1); band("panel", OUT, IN, PARAPET);
  { const c = IN.map(([a, b]) => [[a, DECK, b], [a / 48, b / 48]]); for (const [i, j, k, l] of [[0, 1, 2, 7], [7, 2, 3, 6], [6, 3, 4, 5]]) quad("roof", [c[i][0], c[j][0], c[k][0], c[l][0]], [0, 1, 0], [c[i][1], c[j][1], c[k][1], c[l][1]]); }
  // the window washers' track, a thin line inside the parapet
  band("unit", octagon(17.3, 2.1), octagon(17.12, 2.06), DECK + 0.08);

  // The penthouse. Its north part is an open well for two cooling towers, with steel beams across; its south part is roofed
  const PU = [-7.55, 7.35], PV = [-7.2, 7.15], SPLIT = 1.35, T = 0.35, FLOOR0 = DECK + 0.25;
  box("screen", PU[0], PU[1], PV[0], PV[1], DECK, PENT, { skip: "bt" });
  for (const [a, b, c, d] of [[PU[0], PU[1], PV[0], PV[0] + T], [PU[0], PU[0] + T, PV[0] + T, PV[1] - T], [PU[1] - T, PU[1], PV[0] + T, PV[1] - T], [PU[0], PU[1], PV[1] - T, PV[1]]]) quad("steel", [[a, PENT, c], [b, PENT, c], [b, PENT, d], [a, PENT, d]], [0, 1, 0]);
  quad("dark", [[PU[0] + T, FLOOR0, PV[0] + T], [PU[1] - T, FLOOR0, PV[0] + T], [PU[1] - T, FLOOR0, SPLIT], [PU[0] + T, FLOOR0, SPLIT]], [0, 1, 0]);
  quad("trim", [[PU[0] + T, FLOOR0, PV[0] + T], [PU[1] - T, FLOOR0, PV[0] + T], [PU[1] - T, PENT, PV[0] + T], [PU[0] + T, PENT, PV[0] + T]], [0, 0, 1]);
  for (const [u, k] of [[PU[0] + T, 1], [PU[1] - T, -1]]) quad("trim", [[u, FLOOR0, PV[0] + T], [u, FLOOR0, PV[1] - T], [u, PENT, PV[1] - T], [u, PENT, PV[0] + T]], [k, 0, 0]);
  box("unit", PU[0] + T, PU[1] - T, SPLIT, PV[1] - T, PENT - 1, PENT - 0.3, { skip: "bnwes" }); quad("trim", [[PU[0] + T, FLOOR0, SPLIT], [PU[1] - T, FLOOR0, SPLIT], [PU[1] - T, PENT - 0.3, SPLIT], [PU[0] + T, PENT - 0.3, SPLIT]], [0, 0, -1]);
  quad("trim", [[PU[0] + T, PENT - 0.3, PV[1] - T], [PU[1] - T, PENT - 0.3, PV[1] - T], [PU[1] - T, PENT, PV[1] - T], [PU[0] + T, PENT, PV[1] - T]], [0, 0, -1]);
  // seams of the penthouse's panels, every 1.5 m
  for (let i = 1; i < 10; i++) { const u = PU[0] + i * 1.49, v = PV[0] + i * 1.435; for (const [z, q] of [[PV[0] - 0.05, "s"], [PV[1], "n"]]) box("unit", u - 0.04, u + 0.04, z, z + 0.05, DECK, PENT, { skip: "b" + q }); for (const [z, q] of [[PU[0] - 0.05, "e"], [PU[1], "w"]]) box("unit", z, z + 0.05, v - 0.04, v + 0.04, DECK, PENT, { skip: "b" + q }); }
  // the rails of its louvered north part, and the boxes and black duct against its north wall (2012 aerial photo)
  for (let i = 1; i < 5; i++) { const y = DECK + i * 1.2; box("steel", PU[0], PU[1], PV[0] - 0.09, PV[0], y - 0.05, y + 0.05, { skip: "s" }); box("steel", PU[1], PU[1] + 0.09, PV[0], SPLIT, y - 0.05, y + 0.05, { skip: "w" }); box("steel", PU[0] - 0.09, PU[0], PV[0], SPLIT, y - 0.05, y + 0.05, { skip: "e" }); }
  box("panel", 2.7, 4, -8.7, -7.35, DECK, DECK + 1.2); box("panel", -3.6, -2.3, -8.7, -7.35, DECK, DECK + 1.3); box("dark", -3.4, 0.4, -8, -7.4, DECK + 1.9, DECK + 2.5, { skip: "" }); box("dark", -3.3, -2.6, -8.1, -7.45, DECK + 1.3, DECK + 1.9, { skip: "bt" });
  // the cooling towers: one long casing, two fans
  box("unit", -3.2, 4.5, -6.55, 1.1, FLOOR0, PENT - 1.1, { top: "steel" });
  for (const v of [-4.75, -1.0]) {
    drum("steel", 0.3, v, 1.95, PENT - 1.1, PENT - 0.45, "dark", 24); drum("steel", 0.3, v, 0.4, PENT - 0.45, PENT - 0.2, "steel", 10);
    for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4 + 0.2, b = a + 0.38; quad("steel", [[0.3 + 0.3 * Math.cos(a), PENT - 0.38, v + 0.3 * Math.sin(a)], [0.3 + 1.8 * Math.cos(a), PENT - 0.36, v + 1.8 * Math.sin(a)], [0.3 + 1.8 * Math.cos(b), PENT - 0.3, v + 1.8 * Math.sin(b)], [0.3 + 0.3 * Math.cos(b), PENT - 0.36, v + 0.3 * Math.sin(b)]], [0, 1, 0]); }
  }
  box("unit", -6.6, -5.2, -6.5, -0.6, FLOOR0, PENT - 2.4, { top: "steel" });
  bar("steel", [-4.1, PV[0] + T], [-4.1, SPLIT], 0.25, PENT - 0.3, PENT - 0.04); bar("steel", [PU[0] + T, -2.75], [PU[1] - T, -2.75], 0.25, PENT - 0.18, PENT - 0.02); bar("steel", [PU[0] + T, SPLIT], [PU[1] - T, SPLIT], 0.3, PENT - 0.3, PENT - 0.06);
  bar("steel", [4.9, PV[0] + T], [4.9, SPLIT], 0.2, PENT - 0.34, PENT - 0.1); bar("steel", [5, PV[0] + T], [PU[1] - T, -4.9], 0.2, PENT - 0.38, PENT - 0.14); bar("steel", [PU[0] + T, -0.7], [-5.4, SPLIT], 0.2, PENT - 0.38, PENT - 0.14); bar("steel", [5.2, SPLIT], [PU[1] - T, -0.6], 0.2, PENT - 0.38, PENT - 0.14);
  // on its roofed part: a round tank, a hatch, two vents
  drum("steel", -0.95, 3, 1.1, PENT - 0.3, PENT + 0.2, "trim", 20); box("steel", -4.85, -2.7, 4.5, 6.7, PENT - 0.3, PENT); quad("dark", [[-4.6, PENT + 0.06, 4.75], [-2.95, PENT + 0.06, 4.75], [-2.95, PENT + 0.06, 6.45], [-4.6, PENT + 0.06, 6.45]], [0, 1, 0]);
  for (const v of [4.9, 6]) drum("trim", -6.1, v, 0.5, PENT - 0.3, PENT + 0.15, "dark", 12); drum("unit", 2.75, 4.9, 0.45, PENT - 0.3, PENT + 0.6, "trim", 12);

  /* The rest of the roof, from the 2025 aerial: [west, east, north, south edges in meters, height, material] */
  for (const [a, b, c, d, h, m] of [[-0.45, 1.8, -15.85, -13.6, 1.9, "unit"], [11.8, 16.7, -11.2, -9.1, 0.5, "steel"], [-4.95, 5.55, 14.65, 16.4, 1, "panel"], [2.8, 5.05, 11.4, 14.15, 1.4, "unit"], [-13.2, -12.2, -16.35, -15.35, 0.4, "tan"], [-2.7, -1.55, 7.4, 8.4, 0.35, "tan"],
    [8.8, 9.95, 6, 7.15, 0.8, "unit"], [-13.45, -12.7, -11.35, -10.6, 0.5, "unit"], [-12.8, -11.95, 11.4, 12.2, 0.5, "unit"], [12.45, 13.3, 10.8, 11.65, 0.5, "unit"], [10.05, 11.05, -7.75, -6.5, 0.35, "trim"], [13.3, 14.3, -15.35, -14.1, 0.9, "unit"], [-16.95, -15.35, 1, 2.65, 1, "unit"],
    [-5.3, -3.2, -14, -10.6, 0.25, "steel"], [8.9, 13.2, 11.9, 13.7, 0.18, "lowroof"], [-9.95, -9.3, -0.95, -0.35, 0.4, "trim"]]) box(m, a, b, c, d, DECK, DECK + h);
  for (const [u, v] of [[0.15, -15.25], [1.2, -15.25], [0.15, -14.2], [1.2, -14.2]]) drum("trim", u, v, 0.42, DECK + 1.9, DECK + 2, "dark", 12);
  for (const v of [-1.1, 1.1]) { drum("steel", 15.65, v, 0.95, DECK, DECK + 1, "panel", 18); drum("steel", 15.65, v, 0.45, DECK + 1, DECK + 1.25, "trim", 12); }
  for (const v of [0.6, 1.9, 3.5, 4.7]) { drum("steel", 8.75, v, 0.4, DECK, DECK + 1.1, "trim", 10); box("trim", 9.5, 9.65, v - 0.5, v + 0.3, DECK, DECK + 0.5); }
  for (const [u, v] of [[-11.6, -7], [-6.3, 10.2], [-6.2, 11.6], [9.3, 10], [9.2, 14.6], [2.3, 9.6], [6.2, -14.8], [-8.4, 7.4]]) drum("trim", u, v, 0.14, DECK, DECK + 0.9, "trim", 6);

  // ---------- the wings: courtyards at first, roofed in the 1990s and glazed in 2008 ----------
  const IN0 = H + WALL - 0.3, NV = -16.2, SV = 17.3;
  for (const k of [-1, 1]) {
    const end = k > 0 ? WING : 29.6, U = (a, b) => k > 0 ? [a, b] : [-b, -a], outer = k > 0 ? "e" : "w", inner = k > 0 ? "w" : "e";
    // the roof, its curb and the outer wall
    box("concrete", ...U(end - 0.4, end), -17.2, SV, 0, LOW + 0.35, { skip: "b" + (k > 0 ? "" : "") });
    { const [a, b] = U(IN0, end - 0.4); quad("lowroof", [[a, LOW, NV], [b, LOW, NV], [b, LOW, SV - 0.3], [a, LOW, SV - 0.3]], [0, 1, 0], [[a / 24, NV / 24], [b / 24, NV / 24], [b / 24, SV / 24], [a / 24, SV / 24]]);
      box("panel", a, b, NV - 0.3, NV, LOW - 0.6, LOW + 0.3, { skip: outer + inner }); box("concrete", a, b, SV - 0.3, SV, 0, LOW + 0.35, { skip: "b" + outer + inner });
      quad("lobby", [[a, 0, NV - 0.1], [b, 0, NV - 0.1], [b, LOW - 0.6, NV - 0.1], [a, LOW - 0.6, NV - 0.1]], [0, 0, -1], [[0, 0], [5, 0], [5, 3], [0, 3]]); }
    // the wall along Chicago Ave, standing free, with its wide opening
    const w = { N: [0, 0, -1], at: (s, y, d) => [-s, y, -17.7 - d] }, [a, b] = k > 0 ? [-end, -18.1] : [18.1, end], g0 = k > 0 ? -end + 1.1 : 20.3, g1 = k > 0 ? -20.3 : end - 1.1;
    panel(w, g0, g1, GATE, SCREEN, 0, 1.1, 0, 0.5);
    for (const [p, q] of [[a, g0], [g1, b]]) quad("concrete", [w.at(p, 0, 0), w.at(q, 0, 0), w.at(q, SCREEN, 0), w.at(p, SCREEN, 0)], w.N, [[p / 4, cv(0)], [q / 4, cv(0)], [q / 4, cv(SCREEN)], [p / 4, cv(SCREEN)]]);
    for (const [p, q, lo] of [[a, g0, 0], [g0, g1, GATE], [g1, b, 0]]) quad("concrete", [w.at(p, lo, -0.5), w.at(q, lo, -0.5), w.at(q, SCREEN, -0.5), w.at(p, SCREEN, -0.5)], [0, 0, 1], undefined, tone(0.85));
    quad("concrete", [w.at(a, SCREEN, 0), w.at(b, SCREEN, 0), w.at(b, SCREEN, -0.5), w.at(a, SCREEN, -0.5)], [0, 1, 0], [[a / 4, 0.1], [b / 4, 0.1], [b / 4, 0.2], [a / 4, 0.2]]);
    for (const [p, q] of [[g0, 1], [g1, -1]]) quad("concrete", [w.at(p, 0, 0), w.at(p, 0, -0.5), w.at(p, GATE, -0.5), w.at(p, GATE, 0)], [-q, 0, 0], undefined, tone(0.8));
    for (const p of [a, b]) quad("concrete", [w.at(p, 0, 0), w.at(p, 0, -0.5), w.at(p, SCREEN, -0.5), w.at(p, SCREEN, 0)], [p === a ? 1 : -1, 0, 0]);
    // the ledge over the docks on the alley
    { const [p, q] = U(H + 0.05, end); box("panel", p, q, SV, 20.2, LEDGE - 0.45, LEDGE, { skip: "n" }); const [r, t] = U(20.5, end - 1.2); box("louver", r, t, SV, SV + 0.08, 0.05, 4.4, { skip: "bn" }); }
  }
  // on the wings' roofs: the tall unit east of the tower (LiDAR), skylights, ducts and boxes
  box("unit", 22.6, 24.9, 0.4, 4.6, LOW, 16.8, { top: "steel" }); box("trim", 22.9, 24.6, 0.32, 0.4, 13, 16, { skip: "s" }); box("steel", 23.2, 24.2, 4.6, 9.6, LOW + 0.3, LOW + 1.2, { skip: "n" });
  for (const [a, b, c, d] of [[21.2, 24.6, -8.8, -7.6], [22.4, 26.4, 10.6, 14.6], [-27.6, -22.4, 7.2, 10.4]]) { box("steel", a, b, c, d, LOW, LOW + 0.45); box("skylight", a + 0.2, b - 0.2, c + 0.2, d - 0.2, LOW + 0.45, LOW + 0.55); for (let i = 1; i < 4; i++) { const u = a + (b - a) * i / 4; box("steel", u - 0.05, u + 0.05, c + 0.2, d - 0.2, LOW + 0.55, LOW + 0.62); } }
  for (const [a, b, c, d, h, m] of [[-25.8, -23.6, 3.6, 6.2, 1.5, "unit"], [-24.4, -23.4, -4, 2.4, 0.7, "steel"], [-22.4, -21, -12, -9.6, 1.1, "unit"], [21.4, 22.6, -14, -12, 1, "unit"], [25.6, 26.8, -5, -1.4, 0.8, "unit"], [-27.8, -26.6, -10, -8.6, 0.6, "steel"]]) box(m, a, b, c, d, LOW, LOW + h);

  // ---------- the curved canopy over the entrance, and the sidewalk ----------
  const arc = []; for (let i = 0; i <= 16; i++) { const t = i / 8 - 1; arc.push([0.45 + 9.3 * t, -20.9 - 1.5 * (1 - t * t)]); }
  for (let i = 0; i < 16; i++) {
    const [a, b] = arc[i], [c, d] = arc[i + 1], v = -H - 0.02;
    quad("canopy", [[a, 4.75, v], [c, 4.75, v], [c, 4.65, d], [a, 4.65, b]], [0, 1, 0]); quad("panel", [[a, 4.45, v], [c, 4.45, v], [c, 4.45, d], [a, 4.45, b]], [0, -1, 0]); quad("trim", [[a, 4.45, b], [c, 4.45, d], [c, 4.72, d], [a, 4.72, b]], [0, 0, -1]);
    if (i && i % 2 === 0) bar("trim", [a, v], [a, b], 0.1, 4.6, 4.84);
  }
  for (const i of [0, 16]) quad("trim", [[arc[i][0], 4.45, -H], [arc[i][0], 4.45, arc[i][1]], [arc[i][0], 4.72, arc[i][1]], [arc[i][0], 4.75, -H]], [i ? 1 : -1, 0, 0]);
  box("walk", -29.6, WING, -22.4, 20.4, 0, 0.04, { skip: "b" });

  // ---------- one mesh per material, turned to the street's angle ----------
  for (const [name, list] of Object.entries(bags)) {
    if (!list.length) continue; const n = list.length, P = new Float32Array(n * 3), Q = new Float32Array(n * 3), V = new Float32Array(n * 2), K = new Float32Array(n * 3);
    list.forEach(([p, uv, q, c], i) => { const [x, z] = world(p[0], p[2]); P.set([x, p[1], z], i * 3); Q.set([q[0] * COS + q[2] * SIN, q[1], -q[0] * SIN + q[2] * COS], i * 3); V.set(uv, i * 2); K.set(c, i * 3); });
    const geo = new THREE.BufferGeometry(); for (const [k, a, s] of [["position", P, 3], ["normal", Q, 3], ["uv", V, 2], ["color", K, 3]]) geo.setAttribute(k, new THREE.BufferAttribute(a, s));
    const mesh = new THREE.Mesh(geo, mats[name]); mesh.name = "ada-" + name; mesh.castShadow = mesh.receiveShadow = true; root.add(mesh);
  }
  return root;
}
