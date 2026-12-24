// Prentice Women's Hospital, Northwestern Memorial Hospital, 250 E Superior St at Fairbanks Ct, Streeterville, Chicago: the
// 17-story building that opened on October 20, 2007 (design: VOA Associates and OWP/P). For Chicago Cityscape's Development Map; not in a
// film. It is NOT Bertrand Goldberg's old concrete Prentice nearby, demolished from 2013 on, which isn't drawn.
//
// What it draws:
//   - The tall eastern block, roof 88.0 m, with the curved Fairbanks Ct front: eight stepped precast bays, and the all-glass prow
//     that points at Chicago Ave and overhangs the corner.
//   - The western block: a blank precast core at the same height between two wings that stop at 58.6 m under green roofs.
//   - The walls: warm gray precast piers, small piers, gray metal spandrels, blue glass, the tall louvered mechanical floor, the
//     glass-topped upper story of the wings, and the glass and steel lanterns over the tall block's north and south ends (94 m).
//   - The base: the two-story glass lobby and the two drive-in portals of the drop-off on Superior St.
//   - The roofs as in 2025: the green beds, white membrane, pavers, the ladder of steel beams, the three-fan cooling tower, the
//     screened penthouse equipment, the curved glass screen with its lamp posts, flues, vents and hatches.
//   - The glazed ends of the two bridges to Lurie Children's Hospital, flush with the west wall, which is the lot line. The option
//     bridges (default false) draws them 4.6 m out over the driveway, on the neighbor's parcel and outside the bbox.
//   - Sidewalks to the curbs of Superior St, Fairbanks Ct and Chicago Ave, planting beds and trees.
//
// Where the numbers come from (sources: prentice-womens-hospital.md):
//   - Measured: the outline, OpenStreetMap way 47055762; roofs 88.0 and 58.6 m, lanterns 93-95 m, cooling tower 96.5 m, screens
//     91-93 m and the bridges' tops (25 and 11 m), Cook County's 2022 LiDAR, above the street at 180.66 m NAVD88; everything on
//     the roofs, the bays' rhythm on Fairbanks Ct and the ground, Cook County's 2025 orthophoto (+-0.7 m).
//   - Scaled from photos of 2011, 2012 and 2024 (+-0.5 m): floor lines, window rhythm, the mechanical floor, the wall types.
//   - Assumed: the south front of the wings (drawn like the north one), the whole ground floor behind the portals, doors and canopy,
//     the service door on the west, the window slots of the core, the bridges' exact widths, heights of small roof units, tree
//     species. 33,988 triangles, 28 materials.
//
//   import { buildPrenticeWomensHospital } from "./prentice-womens-hospital.js";
//   scene.add(buildPrenticeWomensHospital({ THREE }));
//
// Coordinates are local meters, x east, z south, y up, from origin ([lon, lat]; the building's center by default). It needs a
// browser (or another DOM with <canvas>): two textures are painted on canvases.
// Replaces one basemap building: OpenStreetMap way 47055762.
export const PRENTICE_WOMENS_HOSPITAL_CENTRE = [-87.620984, 41.896273];
// west, south, east, north: the sidewalks included
export const PRENTICE_WOMENS_HOSPITAL_BBOX = [-87.621392, 41.895827, -87.620406, 41.896738];

// OpenStreetMap way 47055762, as drawn there, in meters from the center (x east, z south)
const OSM_WAY = [[-31.72, 41.43], [0.36, 40.73], [9.13, 40.54], [29.16, 39.92], [29.49, 36.94], [34.22, 36.91], [34.77, 29.59],
  [34.9, 26.9], [35.26, 19.55], [35.27, 11.18], [35.16, 2.41], [34.21, -8.32], [32.63, -17.72], [30.83, -26.23], [28.39, -36.3],
  [24.88, -45.04], [13.54, -41.16], [-33.93, -39.74], [-33.65, -29.47], [-33.57, -26.26], [-33.45, -22.03], [-32.66, 6.95],
  [-32.58, 9.3], [-32.53, 11.6], [-32.38, 17.18], [-32.32, 19.43], [-32.27, 21.27], [-32.08, 28.43], [-31.86, 36.1]];

/*
 * Everything is laid out in the building's own axes, u (along Superior St, east) and v (south), which lean 1.65 degrees off
 * true east and south. The outline is then a rectangle, u -32.8 to 28 and v -40.7 to 40.7, plus the curved front.
 */
const TILT = 0.0288, COS = Math.cos(TILT), SIN = Math.sin(TILT);
const UW = -32.8, UM = -5.4, US = 28.0, VN = -40.7, VS = 40.7;      // west face, tall block's west face, south wall's end, north, south
const CORE_N = -15.4, CORE_S = 16.3;                                // the blank core between the two green roofs
const curveU = (v) => (v < 7 ? 35.0 - 0.003355 * (v - 7) ** 2 : 35.0 - 0.0020 * (v - 7) ** 2);   // the Fairbanks front, +-0.4 m of OSM
const PROW = [curveU(-44.31), -44.31], KNEE = [14.72, -40.76], SE1 = [curveU(37.85), 37.85], SE2 = [28.4, 37.8];
const EAST = [-31.8, -23.1, -14.5, -5.7, 4.6, 13.9, 22.5, 31.3, 37.85];   // where the front steps, from the orthophoto

// ---- heights above the street (m) ----
const ROOF = 88.0, WING = 58.6, LANTERN = 94.0, BASE = 10.4;
const FLOORS = [BASE, 15.1, 19.8, 24.5, 29.2, 36.4, 41.1, 45.8, 51.9, WING, 63.5, 68.4, 73.3, 78.2, 83.1, ROOF];
const MECH = 4, LOUVER = 13, WING_TOP = 8;                           // indexes in FLOORS: the tall louvered floor, the dark one, the wings' top

// repeatable variation, 0 to 1, from whole numbers
const rnd = (a, b = 0, c = 0) => { const s = Math.sin(a * 127.1 + b * 311.7 + c * 74.7 + 9.7) * 43758.5453; return s - Math.floor(s); };

// This model's center in local meters from another origin
const shift = ([lon0, lat0]) => {
  const [lon, lat] = PRENTICE_WOMENS_HOSPITAL_CENTRE;
  return [(lon - lon0) * 111320 * Math.cos(lat0 * Math.PI / 180), (lat0 - lat) * 111070];
};

// The basemap building this model replaces: flat closed rings [x, z, x, z, ...] of local meters round origin
export function prenticeWomensHospitalBuildingFootprints(origin = PRENTICE_WOMENS_HOSPITAL_CENTRE) {
  const [ox, oz] = shift(origin);
  return [[...OSM_WAY, OSM_WAY[0]].flatMap(([x, z]) => [x + ox, z + oz])];
}

// The site: the outline, one ring of [x, z] local meters round origin
export function prenticeWomensHospitalSite(origin = PRENTICE_WOMENS_HOSPITAL_CENTRE) {
  const [ox, oz] = shift(origin);
  return OSM_WAY.map(([x, z]) => [x + ox, z + oz]);
}

export function buildPrenticeWomensHospital({ THREE, origin = PRENTICE_WOMENS_HOSPITAL_CENTRE, bridges = false } = {}) {
  const [ox, oz] = shift(origin);
  const group = new THREE.Group();
  group.name = "prentice-womens-hospital";

  // ---- textures: louver blades, and faint grime for the flat roofs ----
  const canvas = (w, h, draw) => {
    const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d"));
    const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
    return t;
  };
  const blades = canvas(16, 64, (g) => {                              // one tile is 1 x 1 m: four blades
    g.fillStyle = "#ffffff"; g.fillRect(0, 0, 16, 64);
    for (let i = 0; i < 4; i++) { g.fillStyle = "#6c7176"; g.fillRect(0, i * 16, 16, 6); g.fillStyle = "#b9bdc1"; g.fillRect(0, i * 16 + 6, 16, 3); }
  });
  const grime = canvas(512, 512, (g) => {                             // one tile is 24 x 24 m
    g.fillStyle = "#ffffff"; g.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 130; i++) {                                   // soft round stains
      const x = rnd(i, 1) * 512, y = rnd(i, 2) * 512, r = 10 + rnd(i, 3) * 46;
      for (const [dx, dy] of [[0, 0], [512, 0], [-512, 0], [0, 512], [0, -512]]) {
        const f = g.createRadialGradient(x + dx, y + dy, 0, x + dx, y + dy, r);
        f.addColorStop(0, "rgba(120,110,92,0.10)"); f.addColorStop(1, "rgba(120,110,92,0)");
        g.fillStyle = f; g.fillRect(x + dx - r, y + dy - r, 2 * r, 2 * r);
      }
    }
    g.strokeStyle = "rgba(110,106,98,0.16)"; g.lineWidth = 1;         // seams, 3 m apart
    for (let i = 0; i <= 8; i++) { g.beginPath(); g.moveTo(i * 64, 0); g.lineTo(i * 64, 512); g.stroke(); }
  });

  // ---- materials, one per look ----
  const M = {
    precast: [0xc1b5a4], precastB: [0xb7ab99], joint: [0x857b6d], metal: [0x989ea4], spandrel: [0x8f969d], fin: [0x767d85],
    glassA: [0x4d7199], glassB: [0x3a5676], glassC: [0x6a8fb8], glassD: [0x2e4358], shade: [0xb4bcc2],
    lobby: [0x33424d], louver: [0xa4a9ae, blades], dark: [0x23272b], roof: [0xe2e2dc, grime], paver: [0xcac2b4, grime],
    green: [0x677b3a], greenB: [0x5e7234], steel: [0xa9afb3], unit: [0xced1d1], unitB: [0xb1b6b8], tan: [0xc6b8a3],
    lantern: [0x9dbdd8], walk: [0xb9b5ab, grime], soil: [0x5d5140], leaf: [0x5f7f3a], leafB: [0x4f6d31], bark: [0x5e5246], bridge: [0x8fb0ad],
  };
  const bins = {};
  const bin = (m) => (bins[m] = bins[m] || { p: [], n: [], t: [] });
  const world = (u, v) => [u * COS + v * SIN + ox, -u * SIN + v * COS + oz];

  // one flat quad from four [u, y, v] corners, counter-clockwise seen from its front; uv in meters
  function quad(m, a, b, c, d, w = 1, h = 1, u0 = 0, v0 = 0) {
    const B = bin(m), P = [a, b, c, d].map(([u, y, v]) => { const [x, z] = world(u, v); return [x, y, z]; });
    const e = P[1].map((q, i) => q - P[0][i]), f = P[3].map((q, i) => q - P[0][i]);
    let n = [e[1] * f[2] - e[2] * f[1], e[2] * f[0] - e[0] * f[2], e[0] * f[1] - e[1] * f[0]];
    const l = Math.hypot(...n) || 1; n = n.map((q) => q / l);
    const T = [[u0, v0], [u0 + w, v0], [u0 + w, v0 + h], [u0, v0 + h]];
    for (const i of [0, 1, 2, 0, 2, 3]) { B.p.push(...P[i]); B.n.push(...n); B.t.push(...T[i]); }
  }

  // a wall's own frame: s along it (left to right seen from outside), y up, d outward
  function frame(a, b) {
    [a, b] = [a, b].map((q) => (q.length > 2 ? [q[0], q[2]] : q));      // a [u, y, v] point works too
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]), t = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], n = [-t[1], t[0]];
    const at = (s, y, d) => [a[0] + t[0] * s + n[0] * d, y, a[1] + t[1] * s + n[1] * d];
    return {
      L, at,
      face: (m, s0, s1, y0, y1, d) => quad(m, at(s0, y0, d), at(s1, y0, d), at(s1, y1, d), at(s0, y1, d), s1 - s0, y1 - y0, s0, y0),
      // a box; skip lists the sides nobody sees: k back, l left, r right, t top, b bottom
      box(m, s0, s1, y0, y1, d0, d1, skip = "k") {
        quad(m, at(s0, y0, d1), at(s1, y0, d1), at(s1, y1, d1), at(s0, y1, d1), s1 - s0, y1 - y0, s0, y0);
        if (!skip.includes("k")) quad(m, at(s1, y0, d0), at(s0, y0, d0), at(s0, y1, d0), at(s1, y1, d0), s1 - s0, y1 - y0);
        if (!skip.includes("l")) quad(m, at(s0, y0, d0), at(s0, y0, d1), at(s0, y1, d1), at(s0, y1, d0), d1 - d0, y1 - y0);
        if (!skip.includes("r")) quad(m, at(s1, y0, d1), at(s1, y0, d0), at(s1, y1, d0), at(s1, y1, d1), d1 - d0, y1 - y0);
        if (!skip.includes("t")) quad(m, at(s0, y1, d1), at(s1, y1, d1), at(s1, y1, d0), at(s0, y1, d0), s1 - s0, d1 - d0);
        if (!skip.includes("b")) quad(m, at(s0, y0, d0), at(s1, y0, d0), at(s1, y0, d1), at(s0, y0, d1), s1 - s0, d1 - d0);
      },
    };
  }
  // a free-standing box in the building's axes
  const block = (m, u0, u1, v0, v1, y0, y1, skip = "b") => frame([u0, v1], [u1, v1]).box(m, 0, u1 - u0, y0, y1, v0 - v1, 0, skip);
  // a flat polygon of [u, v] facing up (or down)
  function flat(m, ring, y, tile = 24, down = false) {
    const V = ring.map(([u, v]) => new THREE.Vector2(u, v)), B = bin(m);
    for (const f of THREE.ShapeUtils.triangulateShape(V, [])) {
      let q = f.map((i) => ring[i]);
      const area = (q[1][0] - q[0][0]) * (q[2][1] - q[0][1]) - (q[2][0] - q[0][0]) * (q[1][1] - q[0][1]);
      if ((area > 0) !== down) q = [q[0], q[2], q[1]];
      for (const [u, v] of q) { const [x, z] = world(u, v); B.p.push(x, y, z); B.n.push(0, down ? -1 : 1, 0); B.t.push(u / tile, v / tile); }
    }
  }
  // an upright cylinder, or a round disc on its own
  function drum(m, u, v, r, y0, y1, k = 12, cap = m) {
    const c = Array.from({ length: k }, (_, i) => [u + r * Math.cos(i / k * 2 * Math.PI), v + r * Math.sin(i / k * 2 * Math.PI)]);
    for (let i = 0; i < k; i++) { const a = c[i], b = c[(i + 1) % k]; quad(m, [b[0], y0, b[1]], [a[0], y0, a[1]], [a[0], y1, a[1]], [b[0], y1, b[1]]); }
    flat(cap, c, y1);
  }

  // ---- the walls ----
  let wallId = 0;
  const pane = (id, i, k) => { const r = rnd(id, i, k); return r < 0.36 ? "glassA" : r < 0.66 ? "glassB" : r < 0.84 ? "glassC" : r < 0.93 ? "glassD" : "shade"; };

  // a pier from y0 to y1, with a joint at each floor line
  function pier(f, s0, s1, y0, y1, d1, m = "precast") {
    f.box(m, s0, s1, y0, y1, -0.4, d1, "kb");
    for (const y of FLOORS) if (y > y0 + 0.5 && y < y1 - 0.5) f.box("joint", s0 - 0.03, s1 + 0.03, y + 0.42, y + 0.5, -0.38, d1 + 0.06, "ktb");
  }

  /*
   * One bay between two big piers, from floor i0 to floor i1: a single window, a small pier, a double window with a steel fin, a
   * small pier, a single window. solid: the wall is precast between the windows (the west walls) and nothing projects.
   */
  function bay(f, s0, s1, i0, i1, { solid = false, glassTop = false } = {}) {
    const id = ++wallId, W = s1 - s0, g = -0.32, mini = W * 0.075, side = W * 0.19, last = glassTop ? i1 - 1 : i1;
    const wins = [[s0, s0 + side], [s0 + side + mini, s1 - side - mini], [s1 - side, s1]], mid = (s0 + s1) / 2;
    for (let i = i0; i < last; i++) {
      const lo = FLOORS[i], hi = FLOORS[i + 1], mech = i === MECH, slit = i === LOUVER;
      const y0 = lo + (mech ? 0.5 : slit ? 1.2 : 0.95), y1 = hi - (mech ? 0.5 : slit ? 1.0 : 0.6);
      f.box(solid ? "precastB" : "spandrel", s0, s1, i === i0 ? lo : lo - 0.5, y0, g - 0.1, solid ? 0 : -0.1, "klrb");
      if (y1 < hi - 0.5) f.box(solid ? "precastB" : "spandrel", s0, s1, y1, hi - 0.5, g - 0.1, solid ? 0 : -0.1, "klrt");
      else f.box(solid ? "precastB" : "spandrel", s0, s1, y1, y1 + 0.02, g - 0.1, solid ? 0 : -0.1, "klrt");
      wins.forEach(([a, b], k) => {
        if (mech) { f.face("louver", a, b, y0, y1, g + 0.06); return; }
        if (slit) { f.face("dark", a, b, y0, y1, g); return; }
        const cut = y1 - (y1 - y0) * 0.27, m = pane(id, i, k);
        f.face(m, a, b, y0, cut, g); f.face(m === "glassD" ? "glassB" : "glassC", a, b, cut, y1, g);
        f.box("fin", a, b, cut - 0.04, cut + 0.04, g, g + 0.08, "klrb");
      });
    }
    const top = FLOORS[last], bot = FLOORS[i0];
    f.box(solid ? "precastB" : "spandrel", s0, s1, top - 0.5, top, g - 0.1, solid ? 0 : -0.1, "klrb");
    for (const [a, b] of [[wins[0][1], wins[1][0]], [wins[1][1], wins[2][0]]]) f.box("precast", a, b, bot, top + 0.07, g, solid ? 0.06 : 0.16, "kb");
    f.box("fin", mid - 0.06, mid + 0.06, bot, top + 0.18, g, solid ? 0.12 : 0.3, "kb");
    if (glassTop) {                                                   // the wings' top story: five lights of glass, up past the roof as a parapet
      const y = FLOORS[last], h = WING + 0.9;
      for (let k = 0; k < 5; k++) {
        const a = s0 + W * k / 5, b = s0 + W * (k + 1) / 5;
        f.face(k % 2 ? "glassA" : "glassB", a, b, y, y + 3.6, g + 0.1); f.face("glassC", a, b, y + 3.6, h, g + 0.1);
        if (k) f.box("fin", a - 0.05, a + 0.05, y, h + 0.25, g, 0.05, "kb");
      }
      f.box("metal", s0, s1, y + 3.55, y + 3.65, g, -0.1, "klrb");
      f.box("metal", s0, s1, h, h + 0.12, g - 0.1, 0, "lrb");
      const back = frame(f.at(s1, 0, g), f.at(s0, 0, g)); back.face("glassC", 0, back.L, WING, h, 0);   // the parapet's inside
    }
  }

  // the all-glass curtain wall, one flat piece k columns wide from the base to over the roof
  function curtain(f, k, top = ROOF + 0.9) {
    const id = ++wallId, w = f.L / k;
    for (let i = 0; i < FLOORS.length - 1; i++) {
      const lo = FLOORS[i], hi = i === FLOORS.length - 2 ? top : FLOORS[i + 1], cut = hi - 1.05;
      for (let c = 0; c < k; c++) {
        const r = rnd(id, i, c), m = r < 0.72 ? "glassA" : r < 0.94 ? "glassC" : "glassB"; f.face(m, c * w, (c + 1) * w, lo, cut, 0);
        f.face(rnd(id, i, c + 40) < 0.8 ? "glassC" : "glassA", c * w, (c + 1) * w, cut, hi, 0);
      }
      f.box("metal", 0, f.L, lo - 0.02, lo + 0.3, 0, 0.12, "klr");    // the broad metal band at each floor
      f.box("fin", 0, f.L, cut - 0.04, cut + 0.04, 0, 0.08, "klr");
      f.box("fin", 0, f.L, (lo + cut) / 2 - 0.03, (lo + cut) / 2 + 0.03, 0, 0.06, "klr");
    }
    for (let c = 0; c < k; c++) f.box("fin", c * w - 0.05, c * w + 0.05, BASE, top, 0, 0.16, "kb");
    f.box("metal", 0, f.L, top, top + 0.15, -0.25, 0.1, "lr");
    const back = frame(f.at(f.L, 0, -0.2), f.at(0, 0, -0.2)); back.face("metal", 0, back.L, ROOF, top, 0);
  }

  // the two-story glass lobby between two piers; door adds a pair of doors
  function lobby(f, s0, s1, door = false, y0 = 0) {
    const W = s1 - s0, n = Math.max(2, Math.round(W / 1.7)), g = -0.6;
    if (y0 === 0) f.box("joint", s0, s1, 0, 0.45, g - 0.1, g + 0.2, "klrb");
    f.face("lobby", s0, s1, Math.max(0.45, y0), BASE - 1.0, g);
    f.box("metal", s0, s1, BASE - 1.0, BASE + 0.02, g - 0.1, -0.02, "klrt");
    f.box("fin", s0, s1, 5.4, 5.75, g, g + 0.16, "klr");
    for (let i = 1; i < n; i++) f.box("fin", s0 + W * i / n - 0.05, s0 + W * i / n + 0.05, Math.max(0.45, y0), BASE - 1.0, g, g + 0.12, "ktb");
    if (door) { const c = (s0 + s1) / 2; f.box("metal", c - 1.9, c + 1.9, 0, 2.9, g, g + 0.3, "kb"); f.face("glassD", c - 1.7, c - 0.05, 0.1, 2.7, g + 0.36); f.face("glassD", c + 0.05, c + 1.7, 0.1, 2.7, g + 0.36); }
  }

  // a portal for cars in the base: an open passage 9 m deep, glass over it
  function portal(f, s0, s1) {
    const h = 5.3, q = 9;
    quad("dark", f.at(s0, 0.06, -q), f.at(s1, 0.06, -q), f.at(s1, h, -q), f.at(s0, h, -q));
    quad("precastB", f.at(s0, 0.06, 0), f.at(s0, 0.06, -q), f.at(s0, h, -q), f.at(s0, h, 0));
    quad("precastB", f.at(s1, 0.06, -q), f.at(s1, 0.06, 0), f.at(s1, h, 0), f.at(s1, h, -q));
    quad("shade", f.at(s0, h, -q), f.at(s1, h, -q), f.at(s1, h, 0), f.at(s0, h, 0));
    quad("walk", f.at(s0, 0.2, 0), f.at(s1, 0.2, 0), f.at(s1, 0.2, -q), f.at(s0, 0.2, -q));
    lobby(f, s0, s1, false, h);
  }

  /*
   * The lantern over a tall bay: a glass box in the wall's plane from the roof to 94 m, its two returns, and the steel behind it.
   */
  function lantern(f, s0, s1) {
    const n = 4, W = s1 - s0, q = 4.2;
    f.face("lantern", s0, s1, ROOF, LANTERN, -0.12);
    const inner = frame(f.at(s1, 0, -0.18), f.at(s0, 0, -0.18)); inner.face("lantern", 0, W, ROOF, LANTERN, 0);
    for (let i = 0; i <= n; i++) f.box("fin", s0 + W * i / n - 0.06, s0 + W * i / n + 0.06, ROOF, LANTERN + 0.45, -0.36, 0.12, "b");
    for (const y of [ROOF + 0.1, ROOF + 2.9, LANTERN - 0.1]) f.box("steel", s0, s1, y - 0.07, y + 0.07, -0.3, 0.05, "lr");
    for (const s of [s0 + 0.15, s1 - 0.15]) {                         // steel frames running back over the roof
      f.box("steel", s - 0.1, s + 0.1, ROOF, LANTERN - 0.6, -q - 0.2, -q, "b");
      f.box("steel", s - 0.1, s + 0.1, LANTERN - 0.85, LANTERN - 0.6, -q, -0.3, "");
      f.box("steel", s - 0.08, s + 0.08, ROOF + 2.7, ROOF + 2.9, -q, -0.3, "");
    }
    f.box("steel", s0, s1, LANTERN - 0.85, LANTERN - 0.6, -q - 0.2, -q, "");
    const apex = f.at((s0 + s1) / 2, 0, -0.35);                       // the V of braces seen from above
    for (const s of [s0 + 0.2, s1 - 0.2]) { const e = f.at(s, 0, -q), k = frame([e[0], e[2]], [apex[0], apex[2]]); k.box("steel", 0, k.L, LANTERN - 1.1, LANTERN - 0.92, -0.08, 0.08, ""); }
  }

  // a whole front of one of the wings: three bays, corner to the tall block
  function wingFront(f, s0, s1) {
    const w = (s1 - s0) / 3;
    for (let i = 0; i < 3; i++) {
      const a = s0 + w * i, b = a + w;
      bay(f, a + (i ? 0.95 : 2.0), b - (i === 2 ? 0.2 : 0.95), 0, WING_TOP + 1, { glassTop: true });
      lobby(f, a + (i ? 0.95 : 2.0), b - (i === 2 ? 0.2 : 0.95));
    }
  }

  // north: wing (seen from outside, left is east), so the frame runs from the tall block to the west corner
  const north = frame([KNEE[0], VN], [UW, VN]), nS = (u) => KNEE[0] - u;
  {
    const w = (UM - UW) / 3, P = [UM - 0.2, UM - w, UM - 2 * w];      // the wing's bays, east to west
    for (let i = 0; i < 3; i++) {
      const a = nS(P[i]) + (i ? 0.95 : 0), b = nS(UM - w * (i + 1)) - (i === 2 ? 2.0 : 0.95);
      bay(north, a, b, 0, WING_TOP + 1, { glassTop: true }); lobby(north, a, b);
    }
    for (const u of [UM - w, UM - 2 * w]) pier(north, nS(u) - 0.95, nS(u) + 0.95, 0, WING + 0.55, 0.45);
    pier(north, nS(UW) - 2.0, nS(UW), 0, WING + 0.55, 0.4);
    // the tall part: two bays between three big piers
    for (const [a, b] of [[14.0, 5.6], [3.7, -3.2]]) { bay(north, nS(a), nS(b), 0, 15); lobby(north, nS(a), nS(b)); lantern(north, nS(a), nS(b)); }
    pier(north, 0, nS(14.0), 0, 92.5, 0.45); pier(north, nS(5.6), nS(3.7), 0, 92.4, 0.45); pier(north, nS(-3.2), nS(UM), 0, 92.4, 0.45);
  }
  // south: the wing, then four bays of the tall block; the first two are the drop-off's portals
  const south = frame([UW, VS], [US, VS]), sS = (u) => u - UW;
  {
    wingFront(south, 0, UM - UW);
    const w = (UM - UW) / 3;
    pier(south, 0, 2.0, 0, WING + 0.55, 0.4);
    for (const i of [1, 2]) pier(south, w * i - 0.95, w * i + 0.95, 0, WING + 0.55, 0.45);
    const T = [[-3.1, 4.3], [6.1, 13.1], [14.9, 21.8], [23.6, 27.2]];
    T.forEach(([a, b], i) => { bay(south, sS(a), sS(b), 0, 15); if (i < 2) portal(south, sS(a), sS(b)); else lobby(south, sS(a), sS(b), i === 2); lantern(south, sS(a), sS(b)); });
    for (const [a, b] of [[UM, -3.1], [4.3, 6.1], [13.1, 14.9], [21.8, 23.6], [27.2, US]]) pier(south, sS(a), sS(b), 0, 92.4, 0.45);
    south.box("metal", sS(-3.4), sS(13.4), 5.75, 6.05, -0.4, 3.0, "k");   // the drop-off's canopy (assumed)
  }
  // the short returns at the south-east corner
  { const e = frame([US, VS], SE2); pier(e, 0, e.L, 0, ROOF + 0.9, 0.05); const s = frame(SE2, SE1); bay(s, 0.7, s.L - 0.9, 0, 15); pier(s, 0, 0.7, 0, ROOF + 0.9, 0.1); pier(s, s.L - 0.9, s.L, 0, ROOF + 0.9, 0.1); lobby(s, 0.7, s.L - 0.9, true); }

  // Fairbanks Ct, north to south on the ground, so each frame runs from its south end to its north end
  for (let i = 0; i < EAST.length - 1; i++) {
    const a = [curveU(EAST[i + 1]), EAST[i + 1]], b = [curveU(EAST[i]), EAST[i]], f = frame(a, b);
    bay(f, 0.75, f.L - 1.55, 0, 15); lobby(f, 0.75, f.L - 1.55, i === 6);
    pier(f, 0, 0.75, 0, ROOF + 0.9, 0.12); pier(f, f.L - 1.55, f.L, 0, ROOF + 1.4, 0.75);   // the pier that steps out
  }
  // the glass prow: eight columns on the curve facing Fairbanks Ct, eight facing Chicago Ave
  const prow = Array.from({ length: 9 }, (_, i) => { const v = EAST[0] + (PROW[1] - EAST[0]) * i / 8; return [curveU(v), v]; });
  for (let i = 0; i < 8; i++) curtain(frame(prow[i], prow[i + 1]), 1);
  curtain(frame(PROW, KNEE), 8);
  // under the prow: the soffit, the lobby set back, and round columns
  {
    const in1 = [28.2, EAST[0]], in2 = [24.4, -41.6], in3 = [KNEE[0] - 0.12, -38.4];
    flat("shade", [...prow, KNEE, in3, in2, in1], BASE, 24, true);
    for (const [a, b] of [[in1, in2], [in2, in3]]) { const f = frame(a, b); lobby(f, 0, f.L, a === in1); }
    for (const [u, v] of [[24.9, -42.6], [27.6, -36.8], [19.6, -41.0]]) drum("precast", u, v, 0.45, 0.1, BASE, 12);
    const side = frame([curveU(EAST[0]), EAST[0]], in1); side.face("precastB", 0, side.L, 0, BASE, 0);
    const side2 = frame(in3, [in3[0], VN + 0.35]); side2.face("precastB", 0, side2.L, 0, BASE, 0);
  }

  // west walls: the two wings with punched windows, the blank core, and the tall block over the green roofs
  const west = frame([UW, VN], [UW, VS]), wS = (v) => v - VN;
  const punched = (f, a, b, n, i0, i1, top) => {                      // n groups of windows in a precast wall
    const w = (b - a) / n;
    for (let i = 0; i < n; i++) bay(f, a + w * i + 0.8, a + w * (i + 1) - 0.8, i0, i1, { solid: true });
    for (let i = 0; i <= n; i++) pier(f, i ? a + w * i - 0.8 : a - 2.2, i < n ? a + w * i + 0.8 : b + (top > 60 ? 0.0 : 0.0), FLOORS[i0], top, 0.05);
  };
  for (const [a, b] of [[wS(VN) + 2.2, wS(CORE_N)], [wS(CORE_S) + 2.2, wS(VS)]]) {
    punched(west, a, b, 3, 0, WING_TOP + 1, WING + 0.55);
    west.box("precastB", a - 2.2, b, 0, BASE, -0.4, 0.05, "kb");
  }
  west.box("metal", wS(-29.2), wS(-23.0), 0, 4.9, 0.0, 0.16, "kb"); west.face("dark", wS(-28.8), wS(-23.4), 0.05, 4.5, 0.24);   // service door
  // the core: blank panels, a joint at each floor, and two columns of slots
  west.box("precastB", wS(CORE_N), wS(CORE_S), 0, 89.3, -0.4, 0.02, "kb");
  for (let i = 0; i < FLOORS.length; i++) {
    const y = FLOORS[i]; west.box("joint", wS(CORE_N) + 0.07, wS(CORE_S) - 0.07, y + 0.42, y + 0.5, 0, 0.08, "ktb");
    if (i < 14) for (const v of [-9.0, 6.0]) west.face(i === MECH ? "louver" : "glassD", wS(v), wS(v) + 1.0, y + 1.0, FLOORS[i + 1] - 0.7, 0.13);
  }
  for (let v = CORE_N + 5.3; v < CORE_S - 2; v += 5.3) west.box("joint", wS(v) - 0.04, wS(v) + 0.04, BASE, 89.2, 0, 0.09, "ktb");
  for (const [f, flip] of [[frame([UM, CORE_N], [UW, CORE_N]), false], [frame([UW, CORE_S], [UM, CORE_S]), true]]) {
    f.box("precastB", 0, f.L, WING, 89.3, -0.4, 0, "kb");
    for (const y of FLOORS) if (y > WING + 1) f.box("joint", 0.07, f.L - 0.07, y + 0.42, y + 0.5, -0.1, 0.07, "ktb");
    for (let s = 4.6; s < f.L - 1; s += 4.6) f.box("joint", s - 0.04, s + 0.04, WING + 0.3, 89.2, -0.1, 0.08, "ktb");
    for (let i = 9; i < 14; i++) for (const [a, b] of [[0.9, 2.0], [2.6, 5.0], [5.6, 6.7]]) {   // by the tall block: windows, a louver on top
      const p = flip ? f.L - b : a; f.box("fin", p - 0.06, p + b - a + 0.06, FLOORS[i] + 0.95, FLOORS[i + 1] - 0.6, 0, 0.1, "kb");
      f.face(i === LOUVER ? "louver" : pane(77, i, a * 10), p, p + b - a, FLOORS[i] + 1.05, FLOORS[i + 1] - 0.7, 0.16);
    }
  }
  const tallW = frame([UM, VN], [UM, VS]);
  for (const [a, b] of [[VN, CORE_N], [CORE_S, VS]]) {                // five rows of windows, then a blank band (it carries the hospital's initials; not drawn)
    const s0 = a - VN, s1 = b - VN;
    punched(tallW, s0 + 2.2, s1, 3, 9, LOUVER + 1, FLOORS[LOUVER + 1]);
    tallW.box("precast", s0, s1, FLOORS[LOUVER + 1], 91.8, -0.4, 0.05, "b");
    tallW.box("joint", s0, s1, ROOF, ROOF + 0.08, 0, 0.11, "ktb");
  }
  tallW.box("precast", CORE_N - VN, CORE_S - VN, ROOF, 91.8, -0.4, 0.05, "b");

  // ---- the roofs ----
  const inset = (d, n = 16, v0 = PROW[1], v1 = SE1[1]) => Array.from({ length: n + 1 }, (_, i) => { const v = v0 + (v1 - v0) * i / n; return [curveU(v) - d, v]; });
  const outer = inset(0.3, 24, PROW[1] + 0.4);
  flat("roof", [[UM, VN + 0.2], [KNEE[0], VN + 0.2], ...outer, [SE2[0], 37.6], [US - 0.2, VS - 0.2], [UM, VS - 0.2]], ROOF + 0.06);
  const lineU = (v) => curveU(v) - 5.4;                               // the curved glass screen, 5 m in from the front
  const screen = Array.from({ length: 21 }, (_, i) => { const v = -37.5 + 75 * i / 20; return [lineU(v), v]; });
  flat("paver", [[KNEE[0] + 1.8, VN + 0.6], ...outer.map(([u, v]) => [u - 0.1, v]), ...[...screen].reverse()], ROOF + 0.13);
  for (let i = 0; i < 20; i++) {                                      // leaning glass with a metal cap, lamp posts behind it
    const [a, b] = [screen[i], screen[i + 1]];
    const f = frame(b, a), bk = frame(a, b);
    quad("glassC", f.at(0, ROOF + 0.1, 0.9), f.at(f.L, ROOF + 0.1, 0.9), f.at(f.L, ROOF + 1.7, -0.3), f.at(0, ROOF + 1.7, -0.3));
    quad("glassB", bk.at(0, ROOF, 0.45), bk.at(bk.L, ROOF, 0.45), bk.at(bk.L, ROOF + 1.7, 0.4), bk.at(0, ROOF + 1.7, 0.4));
    f.box("steel", 0, f.L, ROOF + 1.7, ROOF + 1.8, -0.42, -0.25, "lr");
    f.box("fin", -0.05, 0.05, ROOF + 0.1, ROOF + 1.75, -0.3, 0.05, "b");
    if (i % 2) { const [u, , v] = f.at(0, 0, -1.3); drum("fin", u, v, 0.07, ROOF, ROOF + 2.6, 5); }
  }
  for (const v of EAST.slice(0, -1)) block("precast", curveU(v) - 4.2, curveU(v) - 0.35, v + 0.15, v + 1.45, ROOF, ROOF + 1.4);   // the piers' caps, running back over the pavers
  for (let i = 0; i < EAST.length - 1; i++) { const f = frame([curveU(EAST[i + 1]), EAST[i + 1]], [curveU(EAST[i]), EAST[i]]); f.box("precast", 0.75, f.L - 1.55, ROOF, ROOF + 0.8, -0.5, -0.02, ""); }

  // the green roofs: a paved border, a bed with its corners cut, curbs
  const bed = (u0, u1, v0, v1, y, n) => {
    const c = n ? [[u0 + n, v0], [u1 - n, v0], [u1 - n, v0 + n], [u1, v0 + n], [u1, v1 - n], [u1 - n, v1 - n], [u1 - n, v1], [u0 + n, v1], [u0 + n, v1 - n], [u0, v1 - n], [u0, v0 + n], [u0 + n, v0 + n]] : [[u0, v0], [u1, v0], [u1, v1], [u0, v1]];
    c.forEach((a, i) => { const b = c[(i + 1) % c.length], f = frame(b, a); f.face("metal", 0, f.L, y - 0.5, y, 0); });
    flat("green", c, y);
    for (let i = 0; i < 26; i++) {                                    // patches of a second green
      const u = u0 + 2.6 + rnd(i, u0) * (u1 - u0 - 6), v = v0 + 2.6 + rnd(i, v0, 4) * (v1 - v0 - 6), a = 0.8 + rnd(i, 5) * 1.6, b = 0.6 + rnd(i, 6) * 1.2;
      flat("greenB", Array.from({ length: 9 }, (_, k) => [u + a * Math.cos(k * 0.698), v + b * Math.sin(k * 0.698)]), y + 0.06 + i * 0.003);
    }
  };
  for (const [v0, v1, b0, b1] of [[VN, CORE_N, -37.5, -17.4], [CORE_S, VS, 19.0, 37.9]]) {
    flat("paver", [[UW + 0.3, v0 + 0.3], [UM, v0 + 0.3], [UM, v1 - 0.3], [UW + 0.3, v1 - 0.3]], WING + 0.06);
    bed(-28.8, -7.2, b0, b1, WING + 0.3, 2.2);
    west.box("precast", v0 - VN + (v0 === VN ? 0 : 0), v1 - VN, WING + 0.5, WING + 0.95, -0.55, 0.12, "");
  }
  bed(2.0, 20.5, -12.4, 13.4, ROOF + 0.25, 0);
  for (const [u, v, a, b, h] of [[8.4, -2.9, 4.0, 3.2, 1.6], [9.6, 10.2, 2.5, 2.3, 1.2], [16.6, 9.9, 2.6, 2.5, 1.2]]) { block("unit", u, u + a, v - b / 2, v + b / 2, ROOF + 0.4, ROOF + 0.4 + h); block("unitB", u - 0.12, u + a + 0.12, v - b / 2 - 0.12, v + b / 2 + 0.12, ROOF + 0.4 + h, ROOF + 0.55 + h, ""); }

  // the ladder of steel beams along the west screen and the north end, and the screen's frame
  for (let v = -37; v <= 38; v += 3) {
    block("steel", UM + 0.5, UM + 0.72, v - 0.1, v + 0.1, ROOF, 91.9); block("steel", UM + 2.3, UM + 2.5, v - 0.1, v + 0.1, ROOF, 91.9);
    block("steel", UM + 0.5, UM + 2.5, v - 0.1, v + 0.1, 91.9, 92.1, "");
    const k = frame([UM + 2.4, v], [UM + 2.4, v + 3]); if (v < 37) k.box("steel", 0.1, 2.9, 90.0, 90.15, -0.07, 0.07, "");
  }
  for (const u of [UM + 0.61, UM + 2.4]) block("steel", u - 0.1, u + 0.1, -37, 38, 92.1, 92.3, "");
  for (let v = -36.2; v < 36; v += 1.55) if (v < CORE_N + 0.6 || v > CORE_S + 0.6) block("unitB", UM + 2.7, UM + 5.9, v, v + 0.6, ROOF + 0.75, ROOF + 0.95, "");
  for (let u = 1.6; u < 18; u += 1.5) block("unitB", u, u + 0.55, -35.9, -32.8, ROOF + 0.75, ROOF + 0.95, "");
  for (const [u0, u1, v0, v1] of [[UM + 2.8, UM + 3.0, -36.2, -14.8], [UM + 5.6, UM + 5.8, -36.2, -14.8], [UM + 2.8, UM + 3.0, 16.9, 36], [UM + 5.6, UM + 5.8, 16.9, 36], [1.4, 18, -35.7, -35.5], [1.4, 18, -33.2, -33.0]]) block("unitB", u0, u1, v0, v1, ROOF, ROOF + 0.75);
  block("precast", 12.8, 16.4, VN + 0.5, -34.6, ROOF, 92.6); block("metal", 12.7, 16.5, VN + 0.45, -34.5, 92.6, 92.8, "");   // the pop-up by the third pier

  // the cooling tower: three fans on a white pad
  block("unit", -2.2, 6.4, -6.4, 7.2, ROOF + 0.32, ROOF + 0.5); block("unitB", -1.6, 5.0, -5.4, 6.2, ROOF + 1.2, 95.2); block("louver", -1.75, 5.15, -5.0, 5.8, ROOF + 1.8, ROOF + 4.6, "");
  for (const [u, v] of [[-1.4, -5.2], [4.6, -5.2], [-1.4, 5.8], [4.6, 5.8]]) block("steel", u, u + 0.25, v, v + 0.25, ROOF + 0.5, ROOF + 1.2);
  for (const v of [-3.4, 0.4, 4.2]) {
    drum("unit", 1.7, v, 1.75, 95.2, 96.5, 20, "dark");
    for (let k = 0; k < 6; k++) { const a = k * Math.PI / 3, c = [1.7, v], f = frame(c, [c[0] + Math.cos(a), c[1] + Math.sin(a)]); f.box("unit", 0.2, 1.6, 96.56, 96.62, -0.22, 0.22, "b"); }
    drum("unitB", 1.7, v, 0.3, 96.5, 96.75, 8);
  }

  // the core's roof: pavers, parapet, the screened equipment yard
  flat("paver", [[UW + 0.3, CORE_N + 0.3], [UM + 0.0, CORE_N + 0.3], [UM + 0.0, CORE_S - 0.3], [UW + 0.3, CORE_S - 0.3]], ROOF + 0.06);
  block("precast", UW, UW + 0.4, CORE_N, CORE_S, 89.3, 89.5); block("precast", UW + 0.4, UM - 0.05, CORE_N, CORE_N + 0.4, 89.3, 89.5); block("precast", UW + 0.4, UM - 0.05, CORE_S - 0.4, CORE_S, 89.3, 89.5);
  for (const f of [frame([UW + 0.4, CORE_N], [UW + 0.4, CORE_S])]) { const k = frame(f.at(f.L, 0, 0), f.at(0, 0, 0)); k.face("precastB", 0, k.L, ROOF, 89.3, 0.02); }
  frame([UW, CORE_N + 0.4], [UM, CORE_N + 0.4]).face("precastB", 0, UM - UW, ROOF, 89.3, 0.02); frame([UM, CORE_S - 0.4], [UW, CORE_S - 0.4]).face("precastB", 0, UM - UW, ROOF, 89.3, 0.02);
  flat("roof", [[-26.2, -10.6], [-6.4, -10.6], [-6.4, 11.6], [-26.2, 11.6]], ROOF + 0.18);
  block("tan", -26.2, -7.0, -10.6, -10.3, ROOF, 91.6); block("tan", -26.2, -25.9, -10.3, 11.6, ROOF, 91.0); block("tan", -25.9, -16.4, 11.3, 11.6, ROOF, 91.0);
  block("tan", -25.4, -17.6, -7.2, 1.6, ROOF, 92.8); block("unit", -25.5, -17.5, -7.3, 1.7, 92.8, 93.05, ""); block("unitB", -21.8, -21.3, -7.2, 1.6, 93.05, 93.35);
  block("unit", -13.2, -7.2, -7.2, 0.6, ROOF + 0.4, ROOF + 2.4); block("unitB", -12.4, -9.0, -6.2, -3.0, ROOF + 2.4, ROOF + 3.3); block("steel", -17.0, -13.6, -1.4, 2.6, ROOF + 0.3, ROOF + 0.9);
  block("unit", -18.4, -11.0, 8.8, 10.8, ROOF + 0.3, ROOF + 2.3); block("unitB", -23.8, -20.4, 7.0, 9.4, ROOF + 0.3, ROOF + 1.7);
  for (const [u, v, r, h] of [[-15.6, -6.6, 0.45, 2.6], [-15.6, -5.2, 0.45, 2.6], [-15.6, -3.8, 0.45, 2.6], [-10.2, -0.6, 0.5, 3.2], [-8.4, -0.6, 0.5, 3.2], [-22.6, 5.2, 0.35, 1.8], [-19.4, 4.4, 0.35, 1.8], [-8.0, -8.2, 0.4, 2.2], [-24.2, 3.4, 0.3, 1.4]]) drum("unit", u, v, r, ROOF + 0.1, ROOF + h, 10, "dark");
  for (const [u0, u1, v0, v1] of [[-16.4, -7.4, 4.4, 4.8], [-16.4, -16.0, 4.8, 8.6], [-19.6, -16.8, -8.8, -8.4], [-12.0, -11.6, 0.8, 4.2]]) block("unitB", u0, u1, v0, v1, ROOF + 0.5, ROOF + 0.9, "");

  // the north-east window-washing garage: a low skewed enclosure with an open well, and the smaller one to the south
  {
    const f = frame([26.4, -23.8], [22.0, -37.4]), w = 3.4;
    f.box("tan", 0, f.L, ROOF, ROOF + 1.9, -0.25, 0, ""); f.box("tan", 0, f.L, ROOF, ROOF + 1.9, -w, -w + 0.25, "");
    f.box("tan", 0, 0.25, ROOF, ROOF + 1.9, -w + 0.25, -0.25, "lr"); f.box("unit", f.L - 3.6, f.L, ROOF + 1.9, ROOF + 2.1, -w, 0, "");
    f.box("tan", f.L - 0.25, f.L, ROOF, ROOF + 1.9, -w + 0.25, -0.25, "lr");
    f.box("dark", 0.3, f.L - 3.6, ROOF + 0.1, ROOF + 0.16, -w + 0.3, -0.3, "kb"); f.box("unit", 1.4, 5.0, ROOF + 0.2, ROOF + 1.4, -w + 0.8, -0.9, ""); f.box("unit", 5.4, 8.8, ROOF + 0.2, ROOF + 1.4, -w + 0.8, -0.9, "");
    f.box("unitB", -1.8, -0.2, ROOF + 0.2, ROOF + 1.9, -w - 0.4, 0.3, "");
    block("unitB", 24.4, 28.2, 19.4, 21.4, ROOF + 0.2, ROOF + 1.8); block("dark", 25.2, 27.4, 21.8, 28.6, ROOF + 0.1, ROOF + 0.2); block("unit", 25.5, 27.1, 22.4, 26.4, ROOF + 0.25, ROOF + 1.3);
  }
  // the south end: a grid of small vents, four flues, pipe runs, gray equipment inside the lanterns
  for (let i = 0; i < 9; i++) for (let j = 0; j < 7; j++) if (rnd(i, j, 8) > 0.35) { const u = 1.4 + i * 1.15, v = 21.4 + j * 1.75; block("unitB", u, u + 0.3, v, v + 0.3, ROOF, ROOF + 0.4); }
  for (const [u, v] of [[7.6, 20.4], [7.8, 23.2], [8.0, 26.0], [8.2, 32.2]]) drum("unitB", u, v, 0.32, ROOF, ROOF + 2.8, 10, "dark");
  block("metal", 1.0, 16.4, 19.4, 19.8, ROOF + 0.1, ROOF + 0.5); block("metal", 16.0, 16.4, 19.8, 22.4, ROOF + 0.1, ROOF + 0.5);
  for (const [u0, u1] of [[-1.6, 2.6], [7.2, 11.6], [16.2, 20.4]]) { block("unitB", u0, u1, 33.6, 35.6, ROOF, ROOF + 2.6); block("steel", u0 + 0.6, u0 + 1.4, 35.9, 37.0, ROOF, ROOF + 1.8); }
  for (let i = 0; i < 14; i++) { const u = 3 + rnd(i, 21) * 17, v = -30 + rnd(i, 22) * 16; block("unitB", u, u + 0.35, v, v + 0.35, ROOF, ROOF + 0.45); }

  /*
   * The two bridges to Lurie Children's Hospital. This building's lot ends at its west wall (Cook County's 2025 parcels), so by default
   * each one is only its glazed end, flush with the wall; bridges: true draws them over the driveway, 4.6 m, to Lurie's older lot line.
   */
  for (const [v0, v1, y0, y1] of [[7.4, 10.6, 20.6, 24.8], [18.0, 21.4, 6.4, 10.8]]) {
    const u1 = bridges ? -37.4 : UW - 0.3;
    block("bridge", u1 + 0.1, UW + 0.06, v0 + 0.12, v1 - 0.12, y0 + 0.5, y1 - 0.3, "tb"); block("metal", u1, UW + 0.06, v0, v1, y1 - 0.3, y1, ""); block("metal", u1, UW + 0.06, v0, v1, y0, y0 + 0.5, "");
    if (bridges) for (let u = u1; u < UW - 0.4; u += 1.1) for (const v of [v0, v1 - 0.14]) block("fin", u, u + 0.12, v, v + 0.14, y0 + 0.5, y1 - 0.3, "tb");
    for (const v of [v0, (v0 + v1) / 2 - 0.07, v1 - 0.14]) block("fin", u1 - 0.06, u1 + 0.1, v, v + 0.14, y0 + 0.5, y1 - 0.3, "tb");
  }

  // ---- the ground: sidewalks to the curbs, planting beds, trees ----
  const toUV = ([x, z]) => [x * COS - z * SIN, x * SIN + z * COS];
  const curb = [[-33.6, -50.6], [30, -51.4], [38.8, -48.2], [43.7, -38.3], [45.6, -28], [47.0, -14.6], [47.7, 5], [47.7, 44], [45.4, 48.4], [42, 49.2], [-32, 49.4]].map(toUV);
  flat("walk", curb, 0.12);
  curb.forEach((a, i) => { const b = curb[(i + 1) % curb.length], f = frame(b, a); f.face("precastB", 0, f.L, -0.1, 0.12, 0); });
  const planter = (x0, x1, z0, z1) => { const [u0, v0] = toUV([x0, z0]), [u1, v1] = toUV([x1, z1]); block("precastB", u0, u1, v0, v1, 0.12, 0.4); block("greenB", u0 + 0.2, u1 - 0.2, v0 + 0.2, v1 - 0.2, 0.4, 0.62); };
  for (const [x0, x1] of [[-28.6, -22.2], [-19.4, -12.8], [-10.6, -4.0]]) planter(x0, x1, 42.3, 44.0);
  for (const [x0, x1] of [[-24.6, -12.4], [-10.8, -4.0], [16.6, 22.8], [25.1, 29.7]]) planter(x0, x1, 45.6, 48.6);
  for (let i = 0; i < 6; i++) planter(43.6 + (i < 1 ? -0.9 : 0), 46.0 + (i < 1 ? -0.7 : 0), -23 + i * 8.0, -17.2 + i * 8.0);
  for (const [x0, x1] of [[-31, -20], [-17, -5], [-2, 10]]) planter(x0, x1, -49.4, -46.6);
  const tree = (x, z, h, r, id) => {                                  // a trunk and three rough balls of leaves
    const [u, v] = toUV([x, z]); drum("bark", u, v, 0.14, 0.12, h - r, 5);
    for (let k = 0; k < 3; k++) {
      const g = new THREE.IcosahedronGeometry(r * (0.72 + 0.28 * rnd(id, k)), 1), p = g.attributes.position, B = bin(k === 1 ? "leafB" : "leaf");
      const cu = u + (k ? (rnd(id, k, 1) - 0.5) * r * 1.3 : 0), cv = v + (k ? (rnd(id, k, 2) - 0.5) * r * 1.3 : 0), cy = h - r * (k ? 1.35 : 0.8);
      g.computeVertexNormals(); const nn = g.attributes.normal, [wx, wz] = world(cu, cv);
      for (let i = 0; i < p.count; i++) { B.p.push(wx + p.getX(i), cy + p.getY(i) * 0.9, wz + p.getZ(i)); B.n.push(nn.getX(i), nn.getY(i), nn.getZ(i)); B.t.push(0, 0); }
      g.dispose();
    }
  };
  [[-22.5, 47], [-15, 47], [-8, 47], [18, 47], [27, 47], [44.8, -20], [44.8, -12], [44.8, -4], [44.8, 4], [44.8, 12], [44.8, 20], [-28, -48], [-22, -48], [-13, -48], [-7, -48], [1, -48], [8, -48]]
    .forEach(([x, z], i) => tree(x, z, 5.4 + rnd(i, 3) * 2.2, 1.5 + rnd(i, 4) * 0.5, i));
  [[36.4, -25], [37.2, -21], [38.4, -8.5], [38.8, -4.5], [38.8, 0], [38.8, 5], [38.6, 18.5], [38.4, 22]].forEach(([x, z], i) => tree(x, z, 5.6 + rnd(i, 13) * 1.8, 1.45, i + 30));

  // ---- one mesh for each material ----
  for (const [name, b] of Object.entries(bins)) {
    const [color, map] = M[name], g = new THREE.BufferGeometry(), flags = {};
    g.setAttribute("position", new THREE.Float32BufferAttribute(b.p, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(b.n, 3));
    if (map) { g.setAttribute("uv", new THREE.Float32BufferAttribute(b.t, 2)); flags.map = map; }
    if (name === "lantern") Object.assign(flags, { transparent: true, opacity: 0.6, depthWrite: false });
    const mesh = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ color, roughness: /glass|lobby|lantern|bridge/.test(name) ? 0.55 : 0.9, metalness: /glass|steel|fin/.test(name) ? 0.1 : 0, ...flags }));
    mesh.name = "prentice-" + name; mesh.castShadow = mesh.receiveShadow = true;
    group.add(mesh);
  }
  return group;
}
