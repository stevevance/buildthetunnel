/*
 * Ann & Robert H. Lurie Children's Hospital of Chicago, 225 E Chicago Ave (2012; ZGF, Solomon Cordwell Buenz and Anderson
 * Mikos; Crown Sky Garden by Mikyoung Kim). Built for Chicago Cityscape's Development Map.
 *
 * What it draws: two offset towers on a shared core, each an upper and a lower precast grid wrapped in L shapes round
 * blue-green curtain wall; the gray 4 x 4 panels; the sky lobby band with its curved east wall over a black soffit; the
 * glass box on Chicago Ave; the glass-roofed sky garden; the finned glass screen, helipad, green roofs and cooling towers;
 * the ambulance base, the corner entrance and its drive; the bridges; both sidewalks. No signs or logos.
 *
 * Measured: plan from OpenStreetMap and the 2025 county orthophoto; roof, deck, bridge and core heights from the 2022 LiDAR;
 * the facades' levels scaled from an architect's straight-on photograph (+/- 1 m). Window counts were read from photographs.
 * Assumed: listed in lurie-childrens-hospital.md, with every source.
 *
 * Local metres from the centre: x east, y up, z south. In this file plan points are written (x, n) with n = north = -z.
 * About 87,000 triangles and 36 materials (exact counts in lurie-childrens-hospital.json).
 */

export const LURIE_CHILDRENS_HOSPITAL_CENTRE = [-87.62203, 41.89626];

const M_LAT = 111070;
const mLon = (lat) => 111320 * Math.cos(lat * Math.PI / 180);

/* west, south, east, north */
export const LURIE_CHILDRENS_HOSPITAL_BBOX = [
  LURIE_CHILDRENS_HOSPITAL_CENTRE[0] - 45.5 / mLon(LURIE_CHILDRENS_HOSPITAL_CENTRE[1]),
  LURIE_CHILDRENS_HOSPITAL_CENTRE[1] - 64.2 / M_LAT,
  LURIE_CHILDRENS_HOSPITAL_CENTRE[0] + 55 / mLon(LURIE_CHILDRENS_HOSPITAL_CENTRE[1]),
  LURIE_CHILDRENS_HOSPITAL_CENTRE[1] + 50.2 / M_LAT,
];

/* The model's own offset from a scene origin [lon, lat], as [x, z] metres. */
function offset(origin) {
  const o = origin || LURIE_CHILDRENS_HOSPITAL_CENTRE;
  return [(LURIE_CHILDRENS_HOSPITAL_CENTRE[0] - o[0]) * mLon(o[1]), (o[1] - LURIE_CHILDRENS_HOSPITAL_CENTRE[1]) * M_LAT];
}
/* A ring as the map wants it: flat and closed, [x, z, x, z, ...] in scene metres. */
const place = (ring, origin) => { const [dx, dz] = offset(origin); return [...ring, ring[0]].flatMap(([x, n]) => [x + dx, dz - n]); };

/* The outlines the model replaces (OpenStreetMap ways 47055764, 1284384388, 1081288681, 1081288683, 1081288685, 1284384390). */
const RINGS = [
  [[-43.9, -42], [-44.7, -3.8], [-14.7, -3.2], [-15.5, 41], [40.4, 42.3], [41.3, -3.3], [44.3, -3.2], [45.2, -42], [31.1, -42.3], [18.6, -40.7]],
  [[40.4, 42.3], [46.5, 42.3], [47.6, -3.1], [41.3, -3.3]],
  [[31.2, -63.5], [31.6, -49.3], [32.8, -42.3], [37, -42.2], [35.5, -49.2], [34.8, -63.5]],
  [[44.8, -24.2], [47.8, -22.2], [50.2, -21.1], [54.3, -19.8], [54.3, -15.7], [44.6, -14.7]],
  [[44.5, -11.7], [44.4, -7.5], [52.8, -5.8], [53.9, -5.5], [54, -10.2]],
  [[-42.4, -3.8], [-42.4, 1.3], [-40.3, 1.3], [-40.3, -3.7]],
];
export function lurieChildrensHospitalBuildingFootprints(origin) { return RINGS.map((r) => place(r, origin)); }

/* The ground the model covers: its lot and both sidewalks. */
export function lurieChildrensHospitalSite(origin) {
  return place([[-44.7, -48.9], [-44.7, -3.5], [-15.6, -3.2], [-15.6, 49.6], [47.6, 49.6], [47.6, -48.9]], origin);
}

export function buildLurieChildrensHospital({ THREE, origin } = {}) {
  const group = new THREE.Group();
  group.name = "lurie-childrens-hospital";

  /* A repeatable stream of numbers, so every build is the same. */
  let seed = 225;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };

  /* ---- materials: one per look ---- */
  const std = (name, color, extra = {}) => { const m = new THREE.MeshStandardMaterial({ color, roughness: 0.85, metalness: 0, ...extra }); m.name = name; return m; };
  const M = {
    precast: std("precast", 0xffffff, { vertexColors: true, emissive: 0x7d7a71 })   /* (a faint glow: the Chicago Ave side is in the map light's shade) */,
    joint: std("precast joint", 0xaaa498),
    reveal: std("window reveal", 0x9a8f7c),
    glass: std("glass", 0xffffff, { roughness: 0.55, metalness: 0.05, emissive: 0x3d626d }),
    glassCalm: std("glass, dark and gray", 0xffffff, { roughness: 0.55, metalness: 0.05, emissive: 0x1a2428 }),   // (no bright glow)
    mullion: std("window mullion", 0xc9ced0),
    blind: std("blind", 0xb9cdca),
    grayBar: std("gray panel bars", 0xc3c6ca),
    fin: std("glass fin", 0x9fbcc0),
    finDark: std("dark fin", 0x7d868b),
    black: std("black metal", 0x252c32),
    core: std("backing", 0x2b3a3e),
    white: std("white core panel", 0xe4e3df),
    slate: std("screen inside", 0x5d6b73),
    soffit: std("cream soffit", 0xe6dfd0),
    deck: std("roof deck", 0xc9c5bb),
    helipad: std("helipad deck", 0xb4b4b0),
    red: std("helipad red", 0xa8453c),
    markWhite: std("helipad white", 0xf2f1ec),
    ochre: std("helipad circle", 0xc79a45),
    steel: std("gray steel", 0x8f9699),
    screenBar: std("metal screen", 0xaeb6b8),
    door: std("roll-up door", 0xa3a7a8),
    yellow: std("yellow header", 0xf0b62e),
    column: std("round column", 0xcccac5),
    sidewalk: std("sidewalk", 0xbdb9b0),
    paving: std("drive paving", 0x77777a),
    curb: std("curb and planter", 0xa19d94),
    soil: std("soil", 0x5a4a3a),
    sedum: std("green roof", 0xffffff, { vertexColors: true }),
    leaf: std("leaves", 0xffffff),
    leaf2: std("ground cover", 0x5d8543),
    trunk: std("trunk", 0x6d5c4b),
    clear: std("garden glass", 0xa9d6d2, { transparent: true, opacity: 0.3, roughness: 0.5, side: THREE.DoubleSide, depthWrite: false }),
    clearRoof: std("garden roof glass", 0xb5dcd9, { transparent: true, opacity: 0.45, roughness: 0.5, side: THREE.DoubleSide, depthWrite: false }),
    gardenFrame: std("garden frame", 0x86aaa8),
    gardenFloor: std("garden floor", 0xc4a77c),
  };

  /* ---- static geometry, one mesh per material ---- */
  const buf = new Map();
  const get = (mat) => { let b = buf.get(mat); if (!b) { b = { p: [], n: [], c: [], i: [] }; buf.set(mat, b); } return b; };
  const col = new THREE.Color();
  /* One quad from four corners (counterclockwise from outside), scene coordinates. */
  function quad(mat, a, b, c, d, color = 0xffffff) {
    const g = get(mat), k = g.p.length / 3;
    const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2], vx = d[0] - a[0], vy = d[1] - a[1], vz = d[2] - a[2];
    let nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
    const l = Math.hypot(nx, ny, nz) || 1; nx /= l; ny /= l; nz /= l;
    col.setHex(color);
    for (const q of [a, b, c, d]) { g.p.push(q[0], q[1], q[2]); g.n.push(nx, ny, nz); g.c.push(col.r, col.g, col.b); }
    g.i.push(k, k + 1, k + 2, k, k + 2, k + 3);
  }
  /* A box by plan range (x, n) and height range. skip: letters of the faces to leave out (t b n s e w). */
  function box(mat, x0, x1, n0, n1, h0, h1, skip = "", color = 0xffffff) {
    const z0 = -n1, z1 = -n0;
    if (!skip.includes("t")) quad(mat, [x0, h1, z1], [x1, h1, z1], [x1, h1, z0], [x0, h1, z0], color);
    if (!skip.includes("b")) quad(mat, [x0, h0, z0], [x1, h0, z0], [x1, h0, z1], [x0, h0, z1], color);
    if (!skip.includes("s")) quad(mat, [x0, h0, z1], [x1, h0, z1], [x1, h1, z1], [x0, h1, z1], color);
    if (!skip.includes("n")) quad(mat, [x1, h0, z0], [x0, h0, z0], [x0, h1, z0], [x1, h1, z0], color);
    if (!skip.includes("e")) quad(mat, [x1, h0, z1], [x1, h0, z0], [x1, h1, z0], [x1, h1, z1], color);
    if (!skip.includes("w")) quad(mat, [x0, h0, z0], [x0, h0, z1], [x0, h1, z1], [x0, h1, z0], color);
  }

  /* ---- repeated parts: instances gathered by name, made at the end ---- */
  const unitPlane = new THREE.PlaneGeometry(1, 1), unitBox = new THREE.BoxGeometry(1, 1, 1);
  /* bars against a wall: the front and the two long sides only (upright, then level) */
  const part = (keep) => { const g = new THREE.BoxGeometry(1, 1, 1), i = [...g.index.array]; g.setIndex(keep.flatMap((k) => i.slice(k * 6, k * 6 + 6))); g.clearGroups(); return g; };
  const unitUp = part([0, 1, 4]), unitLevel = part([2, 3, 4]);
  const sets = new Map();
  function inst(name, geo, mat, x, y, z, yaw, sx, sy, sz, color = null, pitch = 0) {
    let s = sets.get(name); if (!s) { s = { geo, mat, list: [] }; sets.set(name, s); }
    s.list.push([x, y, z, yaw, sx, sy, sz, color, pitch]);
  }

  /*
   * A face of the building. side N/S/E/W, plane = where its outer surface is (north for N and S, x for E and W),
   * left = the coordinate of its left edge as seen from outside. at(u, d) gives scene [x, z], u metres to the right and
   * d metres out.
   */
  function face(side, plane, left) {
    const f = { side, yaw: { S: 0, E: Math.PI / 2, N: Math.PI, W: -Math.PI / 2 }[side] };
    f.at = (u, d) => side === "S" ? [left + u, -plane + d] : side === "N" ? [left - u, -plane - d]
      : side === "E" ? [plane + d, -(left + u)] : [plane - d, -(left - u)];
    f.box = (mat, u0, u1, h0, h1, d0, d1, skip = "", color) => {
      const a = f.at(u0, d0), b = f.at(u1, d1);
      box(mat, Math.min(a[0], b[0]), Math.max(a[0], b[0]), -Math.max(a[1], b[1]), -Math.min(a[1], b[1]), h0, h1, skip, color);
    };
    f.plane = (name, mat, u0, u1, h0, h1, d, color) => { const [x, z] = f.at((u0 + u1) / 2, d); inst(name, unitPlane, mat, x, (h0 + h1) / 2, z, f.yaw, u1 - u0, h1 - h0, 1, color); };
    f.bar = (name, mat, u0, u1, h0, h1, d0, d1, color) => { const [x, z] = f.at((u0 + u1) / 2, (d0 + d1) / 2); inst(name + (h1 - h0 > u1 - u0 ? "" : " level"), h1 - h0 > u1 - u0 ? unitUp : unitLevel, mat, x, (h0 + h1) / 2, z, f.yaw, u1 - u0, h1 - h0, d1 - d0, color); };
    return f;
  }

  /* ---- colors ---- */
  const mix = (a, b, t) => { const p = new THREE.Color(a), q = new THREE.Color(b); return p.lerp(q, t).getHex(); };
  const precastTint = () => mix(0xf8f5ee, 0xebe6dc, rnd());
  /* Window glass: blue-green, a little lighter with height, with the odd pale or deep pane. */
  const windowTint = (h) => { const r = rnd(), t = 0.25 + 0.3 * h / 120 + (rnd() - 0.5) * 0.3; return r > 0.93 ? mix(0xa6cdd5, 0xbcdce1, rnd()) : mix(0x5b8a94, 0xaad2db, Math.max(0, Math.min(1, t))); };
  const curtainTint = (h, spandrel) => mix(spandrel ? 0x5f98a2 : 0x6ea7b0, spandrel ? 0x8dc0ca : 0xaed7df, Math.max(0, Math.min(1, h / 150 + (rnd() - 0.35) * 0.55)));
  const darkTint = () => mix(0x283137, 0x343f46, rnd());

  const DEPTH = 0.9, BAR = 1.15;    // window recess, and the width of the precast bars

  /*
   * A precast grid. rows = window bottoms' levels as bar bottoms, low to high, with the top edge last; cols across width w.
   * panels: [col, row] of the upper left cell of each 2 x 2 gray panel (from the left and from the top, 0-based).
   * dark: how many rows from the top are the mechanical level. trimL, trimR: leave the corner to the neighboring face.
   */
  function grid(f, u0, w, levels, cols, { panels = [], dark = 0, trimL = false, trimR = false, side = 1 } = {}) {
    const rows = levels.length - 1, pitch = (w - BAR) / cols, h0 = levels[0], h1 = levels[rows] + BAR;
    const covered = new Map();
    for (const [c, r] of panels) for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) covered.set(`${c + i},${r + j}`, [i, j]);
    // the uprights, storey by storey, so each precast piece has its own tint; they stop at a gray panel
    for (let c = 0; c <= cols; c++) {
      let a = u0 + c * pitch, b = a + BAR;
      if (c === 0 && trimL) a += DEPTH;
      if (c === cols && trimR) b -= DEPTH;
      let start = 0;
      for (let r = 0; r <= rows; r++) {            // r counts from the bottom here
        const top = rows - 1 - r, k = covered.get(`${c},${top}`), gone = r < rows && k && k[0] === 1;
        if (gone || r === rows) {
          if (r > start) for (let q = start; q < r; q += 2) {
            const e = Math.min(r, q + 2), lo = q === 0 ? h0 : levels[q], hi = e === rows ? h1 : levels[e] + (gone && e === r ? BAR : 0);
            f.box(M.precast, a, b, lo, hi, -DEPTH, 0, (q === 0 ? "" : "b") + (e === rows ? "" : (gone && e === r ? "" : "t")), precastTint());
            f.plane("joint", M.joint, a, b, lo + 0.58, lo + 0.605, 0.02);
          }
          start = r + 1;
        }
      }
    }
    for (let c = 0; c < cols; c++) {
      const a = u0 + c * pitch + BAR, b = u0 + (c + 1) * pitch;
      for (let r = 0; r <= rows; r++) {             // the crossbars, between the uprights
        const above = covered.get(`${c},${rows - 1 - r}`);
        if (above && above[1] === 0) continue;       // inside a gray panel
        const shadowed = (above || covered.get(`${c},${rows - r}`))?.[0] === 1;
        if (shadowed) { f.box(M.precast, a - BAR, b, levels[r], levels[r] + BAR, -DEPTH, 0, "", precastTint()); }
        else f.box(M.precast, a, b, levels[r], levels[r] + BAR, -DEPTH, 0, "", precastTint());
        f.plane("joint", M.joint, (a + b) / 2 - 0.0125, (a + b) / 2 + 0.0125, levels[r], levels[r] + BAR, 0.02);
      }
      for (let r = 0; r < rows; r++) {              // the windows
        if (covered.has(`${c},${rows - 1 - r}`)) continue;
        const lo = levels[r] + BAR, hi = levels[r + 1], isDark = rows - 1 - r < dark, h = hi - lo;
        f.plane("reveal", M.reveal, a, b, lo, hi, -0.8);
        f.plane(isDark ? "glass-calm" : "glass", isDark ? M.glassCalm : M.glass, a + 0.16, b - 0.16, lo + 0.1, hi - 0.16, -0.74, isDark ? darkTint() : windowTint(lo));
        const m = side > 0 ? b - 0.16 - (b - a) * 0.3 : a + 0.16 + (b - a) * 0.3;
        f.bar("mullion", M.mullion, m - 0.05, m + 0.05, lo + 0.1, hi - 0.16, -0.735, -0.66);
        f.bar("mullion", M.mullion, a + 0.16, b - 0.16, lo + h * 0.7, lo + h * 0.7 + 0.06, -0.735, -0.68);
        if (!isDark && rnd() < 0.42) {               // a blind part way down behind the glass
          const drop = h * (0.18 + rnd() * 0.4), left = side > 0 ? a + 0.2 : m + 0.09, right = side > 0 ? m - 0.09 : b - 0.2;
          f.plane("blind", M.blind, left, right, hi - 0.2 - drop, hi - 0.2, -0.715, mix(0x7fa9ab, 0xb4cbc8, rnd()));
        }
      }
    }
    for (const [c, r] of panels) {                  // each gray panel: 4 x 4 panes in pale bars
      const a = u0 + c * pitch + BAR, b = u0 + (c + 2) * pitch, lo = levels[rows - r - 2] + BAR, hi = levels[rows - r];
      f.plane("reveal", M.reveal, a, b, lo, hi, -0.6);
      const pw = (b - a) / 4, ph = (hi - lo) / 4;
      for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) f.plane("glass-calm", M.glassCalm, a + i * pw + 0.03, a + (i + 1) * pw - 0.03, lo + j * ph + 0.03, lo + (j + 1) * ph - 0.03, -0.5, mix(0x737a86, 0x959aa3, rnd()));
      for (let i = 0; i <= 4; i++) f.bar("grayBar", M.grayBar, a + i * pw - (i ? i === 4 ? 0.1 : 0.05 : 0), a + i * pw + (i === 4 ? 0 : i ? 0.05 : 0.1), lo, hi, -0.6, i === 2 ? -0.34 : -0.42);
      for (let j = 0; j <= 4; j++) f.bar("grayBar", M.grayBar, a, b, lo + j * ph - (j ? j === 4 ? 0.1 : 0.05 : 0), lo + j * ph + (j === 4 ? 0 : j ? 0.05 : 0.1), -0.6, j === 2 ? -0.36 : -0.44);
    }
  }

  /* Curtain wall: panes about 1.55 m wide in rows, with a slim fin at every half pane. look: "glass", "dark" or "screen". */
  function curtain(f, u0, u1, h0, h1, d, { look = "glass", row = 2.27, out = 0.22 } = {}) {
    const n = Math.max(1, Math.round((u1 - u0) / 1.55)), w = (u1 - u0) / n, m = Math.max(1, Math.round((h1 - h0) / row)), rh = (h1 - h0) / m;
    for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) {
      const c = look === "dark" ? darkTint() : look === "screen" ? mix(0x58757f, 0x6f8e98, rnd()) : look === "metal" ? mix(0x7b8388, 0x868e92, rnd()) : curtainTint(h0 + j * rh, j % 2 === 0);
      const calm = look === "dark" || look === "screen" || look === "metal";
      f.plane(calm ? "glass-calm" : "glass", calm ? M.glassCalm : M.glass, u0 + i * w, u0 + (i + 1) * w, h0 + j * rh, h0 + (j + 1) * rh, d, c);
    }
    const k = n * 2, s = (u1 - u0) / k, mat = look === "glass" ? M.fin : M.finDark;
    for (let i = 0; i <= k; i++) { const u = Math.min(u1 - 0.03, Math.max(u0 + 0.03, u0 + i * s)); f.bar(look === "glass" ? "fin" : "finDark", mat, u - 0.03, u + 0.03, h0, h1, d + 0.01, d + out); }
    if (look === "glass") for (let j = 1; j < m; j++) f.bar("fin", M.fin, u0, u1, h0 + j * rh - 0.025, h0 + j * rh + 0.025, d + 0.01, d + 0.06);
  }

  /* ---- levels ---- */
  const UP = Array.from({ length: 11 }, (_, i) => 68.9 + i * 4.535);                                    // upper grids: 10 equal rows
  const LOW = Array.from({ length: 11 }, (_, i) => i <= 7 ? 11.2 + i * 5.007 : 46.249 + (i - 7) * 4.467);   // lower: 7 taller rows, then 3
  const LOW8 = LOW.slice(0, 9);                                                                       // the shorter blocks stop at 8
  const T = 115.4, BAND0 = 60.8, BAND1 = 68.9, SCREEN = 122.9, ROOF = 118.7, BOX0 = 55.7;

  /* ======== the towers' grids ======== */
  const N = 42.3, S = -41.7, SL = -42;
  // north front, upper: 9 x 10 from the east corner, a glass slot, then 1 x 10
  const nf = face("N", N, 47.5);
  grid(nf, 0, 42.3, UP, 9, { panels: [[4, 4], [6, 4], [4, 6], [6, 6]] });
  curtain(nf, 42.3, 50.6, BAND1, T, -0.95);
  grid(nf, 50.6, 5.9, UP, 1);
  // north front, lower: 1 x 8, a glass slot with the black finned band above it, then 7 x 10
  grid(nf, 8.3, 6, LOW8, 1, { dark: 1 });
  curtain(nf, 14.3, 23.3, 11.2, 47.5, -0.95);
  curtain(nf, 13.8, 23.3, 47.5, BAND0, -0.95, { look: "dark" });
  curtain(nf, 8.3 + 0.95, 13.8, LOW8[8] + BAR, BOX0, -1.2, { look: "dark" });
  grid(nf, 23.3, 33.2, LOW, 7, { dark: 3, panels: [[1, 5], [3, 5], [1, 7], [3, 7]] });
  curtain(nf, 13.8, 55.4, BAND0, BAND1, -1.1, { row: 2.7 });

  // south front, upper: 1 x 10, slot, 9 x 10
  const sf = face("S", S, -30.5);
  grid(sf, 0, 5.8, UP, 1, { side: -1 });
  curtain(sf, 5.8, 13.6, BAND1, T, -0.95);
  grid(sf, 13.6, 42.4, UP, 9, { side: -1, panels: [[1, 4], [3, 4], [1, 6], [3, 6]] });
  curtain(sf, 1.1, 61.8, BAND0, BAND1, -1.1, { row: 2.7 });
  // south front, lower: 1 x 10, narrow slot, 12 x 10, slot with gray metal above, 3 x 8
  const sl = face("S", SL, -44.5);
  grid(sl, 0, 5.8, LOW, 1, { side: -1, dark: 3 });
  curtain(sl, 5.8, 8.6, 11.2, BAND0, -0.95);
  grid(sl, 8.6, 56.6, LOW, 12, { side: -1, dark: 3, panels: [[7, 5], [9, 5], [7, 7], [9, 7]] });
  curtain(sl, 65.2, 74.7, 11.2, 47.5, -0.95);
  curtain(sl, 65.2, 74.7, 47.5, BAND0, -0.95, { look: "metal" });
  grid(sl, 74.7, 15, LOW8, 3, { side: -1, dark: 1 });
  curtain(sl, 74.7, 88.75, LOW8[8] + BAR, BOX0, -1.2, { look: "metal" });

  // east: north tower 8 columns, a glass slot and 1 more; south tower 7, then glass to the inside corner
  const en = face("E", 47.5, -3);
  grid(en, 0, 5.4, UP, 1, { side: -1 });
  curtain(en, 5.4, 7.75, BAND1, T, -0.95);
  grid(en, 7.75, 37.55, UP, 8, { side: -1, trimR: true });
  const es = face("E", 25.5, S);
  grid(es, 0, 33.4, UP, 7, { trimL: true });
  curtain(es, 33.4, 39.65, BAND1, T, -0.95);
  // east, lower floors under the soffit
  const el = face("E", 39.2, -3.3);
  grid(el, 0, 45.6, LOW8, 10, { dark: 1, trimR: true });
  curtain(el, 0, 44.36, LOW8[8] + BAR, BOX0, -1.2, { look: "dark" });
  const eg = face("E", 45.2, SL);
  grid(eg, 0, 38.7, LOW8, 8, { dark: 1, trimL: true, trimR: true });
  grid(face("N", -3.3, 45.2), 0, 6, LOW8, 1, { dark: 1 });
  curtain(face("N", -3.3, 44), 0, 5, LOW8[8] + BAR, BOX0, -1.2, { look: "dark" });
  curtain(eg, 1.24, 37.46, LOW8[8] + BAR, BOX0, -1.2, { look: "dark" });

  // west: north tower 7 columns above and 5 below, then glass to the core; south tower 8; west wing 8
  const wn = face("W", -9, N);
  grid(wn, 0, 33, UP, 7, { trimL: true });
  curtain(wn, 33, 38.5, BAND1, T, -0.95);
  grid(wn, 0, 24.2, LOW, 5, { trimL: true, dark: 3 });
  curtain(wn, 24.2, 38.5, 12.8, BAND0, -0.95);
  // the white bay beside the core, over the low roof: one column of 7 windows facing north, blank below
  grid(face("N", 13.5, -9.02), 0, 5.5, [36.2, 41.2, 46.2, 50.7, 55.2, 59.7, 64.25, 68.8], 1);
  box(M.white, -14.5, -9.02, 4.02, 12.55, 36.2, 69.9); box(M.white, -14.5, -9.02, 4.02, 13.48, 12.7, 36.19);
  box(M.white, -9.02, -7.95, 4.02, 13.4, 12.7, 68.85);
  curtain(wn, 1.13, 38.5, BAND0, BAND1, -1.1, { row: 2.7 });
  const ws = face("W", -30.5, -3);
  grid(ws, 0, 38.7, UP, 8, { trimL: true, trimR: true });
  curtain(ws, 1.13, 37.56, BAND0, BAND1, -1.1, { row: 2.7 });
  const ww = face("W", -44.5, -3.3);
  grid(ww, 0, 38.7, LOW, 8, { trimL: true, trimR: true, dark: 3 });
  // north faces of the south tower and the west wing, back in the gap beside the ADA Building
  const nb = face("N", -3, -15.5);
  grid(nb, 0, 15, UP, 3);
  curtain(face("N", -3, -12.9), 0, 2.6, BAND1, T, -0.95);
  curtain(face("N", -3, -12.9), 0, 16.5, BAND0, BAND1, -1.1, { row: 2.7 });
  const nw = face("N", -3.3, -15.5);
  grid(nw, 0, 29, LOW, 6, { dark: 3 });
  curtain(face("N", -3.3, -12.9), 0, 2.6, 11.2, BAND0, -0.95);
  // north face of the sky garden corner and the south faces of the north tower's east part
  const ni = face("S", -3, 25.5);
  grid(ni, 2.45, 19.55, UP, 4);
  curtain(ni, -0.95, 2.45, BAND1, T, -0.95);

  /* ======== solid backing, soffits and roofs ======== */
  const IN = 1.0;
  box(M.core, -9 + IN, 47.5 - IN, -3 + IN, N - IN, 69.3, T - 0.35);
  box(M.core, -30.5 + IN, 25.5 - IN, S + IN, -3 - IN, 69.3, T - 0.35);
  box(M.core, -12.9, 24.5, -4.05, -1.95, 11.2, T - 0.3, "tb");
  box(M.soffit, -9 + DEPTH, 47.5 - DEPTH, -3 + DEPTH, N - DEPTH, 68.93, 69.28);
  box(M.soffit, -30.5 + DEPTH, 25.5 - DEPTH, S + DEPTH, -3 - DEPTH, 68.93, 69.28);
  box(M.precast, -9 + DEPTH, 47.5 - DEPTH, -3 + DEPTH, N - DEPTH, T - 0.33, T - 0.04, "b", 0xe8e4da);
  box(M.precast, -30.5 + DEPTH, 25.5 - DEPTH, S + DEPTH, -3 - DEPTH, T - 0.33, T - 0.04, "b", 0xe8e4da);
  // the sky lobby floors
  box(M.core, -9 + 1.2, 38, -2, N - 1.2, BAND0 - 0.2, 68.9, "tb");
  box(M.core, -30.5 + 1.2, 31, S + 1.2, -4.2, BAND0 - 0.2, 68.9, "tb");
  // the lower blocks
  box(M.core, -9 + IN, 23.2, -3.3 + IN, N - IN, 11.3, BAND0 - 0.1);
  box(M.core, 23.2, 39.2 - 1.3, -3.3 + IN, N - 1.3, 11.3, 60.3);
  box(M.core, -44.5 + IN, 20.6, SL + IN, -3.3 - IN, 11.3, 60.0);
  box(M.core, 20.6, 45.2 - 1.3, SL + 1.3, -4.6, 11.3, BOX0 - 0.05);
  box(M.core, 20.6, 31.2, SL + 1.3, -3.4, BOX0 - 0.05, 60.7);
  box(M.black, -9 + DEPTH, 39.2 - DEPTH, -3.3 + DEPTH, N - DEPTH, 11.2, 11.28);      // undersides over the entrance and drive
  box(M.black, -44.5 + DEPTH, 45.2 - DEPTH, SL + DEPTH, -3.3 - DEPTH, 11.2, 11.28);
  // ledges on top of the lower precast
  box(M.deck, -9 + DEPTH, 24.2, N - 1.25, N - DEPTH, BAND0 + 0.6, BAND0 + 0.72);
  box(M.deck, 33.1, 39.2 - DEPTH, N - 1.3, N - DEPTH, 51.6, 51.72);
  box(M.deck, 38, 39.2 - DEPTH, -3.3, N - 1.3, 51.6, 51.72);
  box(M.deck, 30.2, 45.2 - DEPTH, SL + DEPTH, SL + 1.35, 51.6, 51.72);
  box(M.deck, 43.93, 45.2 - DEPTH, SL + 1.35, -3.4, 51.6, 51.72);
  box(M.deck, -30.5, 20.5, SL + DEPTH, S + 1.2, BAND0 + 0.6, BAND0 + 0.72);

  /* ======== the sky lobby's curved east wall and the black soffit under it ======== */
  const wave = new THREE.CatmullRomCurve3([[45.2, 34], [45.15, 31], [44.2, 27], [42.2, 22.6], [40.9, 18], [41, 13.2], [42.4, 8.6], [43.6, 4], [43.4, -0.6], [42, -5], [41.3, -9.7]].map(([x, n]) => new THREE.Vector3(x, 0, -n)), false, "centripetal").getSpacedPoints(44);
  const west = 37.4;
  for (let i = 0; i < wave.length - 1; i++) {
    const a = wave[i], b = wave[i + 1], len = Math.hypot(b.x - a.x, b.z - a.z), nx = (b.z - a.z) / len, nz = -(b.x - a.x) / len, yaw = Math.atan2(nx, nz);
    const ex = nx > 0 ? 1 : -1, ox = nx * ex, oz = nz * ex, y2 = ex > 0 ? yaw : yaw + Math.PI;
    for (let j = 0; j < 4; j++) inst("glass", unitPlane, M.glass, (a.x + b.x) / 2, 57.2 + (j + 0.5) * 2.92, (a.z + b.z) / 2, y2, len + 0.02, 2.92, 1, curtainTint(60, j % 2 === 0));
    inst("fin", unitUp, M.fin, a.x + ox * 0.08, 63.05, a.z + oz * 0.08, y2, 0.05, 11.7, 0.16);
    for (let j = 1; j < 4; j++) inst("fin level", unitLevel, M.fin, (a.x + b.x) / 2 + ox * 0.03, 57.2 + j * 2.92, (a.z + b.z) / 2 + oz * 0.03, y2, len, 0.05, 0.06);
  }
  /* the black edge: a rounded lip swept along the curve, then the flat underside back to the lower wall */
  const LIP = [[0, 57.2], [0.42, 57.1], [0.62, 56.75], [0.6, 56.3], [0.38, 55.9], [0, BOX0]];
  const normals = wave.map((p, i) => { const a = wave[Math.max(0, i - 1)], b = wave[Math.min(wave.length - 1, i + 1)]; let nx = b.z - a.z, nz = -(b.x - a.x); const l = Math.hypot(nx, nz); nx /= l; nz /= l; return nx < 0 ? [-nx, -nz] : [nx, nz]; });
  for (let i = 0; i < wave.length - 1; i++) {
    const p = (k, q) => [wave[k].x + normals[k][0] * q[0], q[1], wave[k].z + normals[k][1] * q[0]];
    for (let j = 0; j < LIP.length - 1; j++) quad(M.black, p(i + 1, LIP[j + 1]), p(i, LIP[j + 1]), p(i, LIP[j]), p(i + 1, LIP[j]));
    const a = wave[i], b = wave[i + 1];
    quad(M.black, [west, BOX0, a.z], [a.x, BOX0, a.z], [b.x, BOX0, b.z], [west, BOX0, b.z]);
    // the ledge roof beside the garden, where the tower no longer covers the curve
    if (-b.z < -2) quad(M.deck, [30.9, 69, Math.max(a.z, 2)], [30.9, 69, b.z], [b.x, 69, b.z], [a.x, 69, Math.max(a.z, 2)]);
  }
  box(M.core, 30.9, 41, -9.7, -2.2, 56, 68.95, "tb");
  // a round column on the south block carries the overhang's end
  cylinder(M.column, 44.5, -3.75, 0.38, 51.7, 68.6, 14); box(M.soffit, 44, 45, -4.2, -2.3, 68.55, 68.91);

  /* ======== the glass box over Chicago Ave ======== */
  const BX0 = 33.7, BX1 = 45.2, BN = 43.75, BT = 69.12;
  box(M.core, BX0 + 0.1, BX1 - 0.1, 34, BN - 0.12, BOX0 + 0.1, 68.88, "s");
  box(M.steel, BX0, BX1, N + 0.03, BN, BT - 0.12, BT);
  box(M.black, BX0, BX1 + 0.02, 34, BN, BOX0 - 0.02, BOX0 + 0.35);
  const boxPanes = (f, w, cols, d) => {
    const rh = (BT - 0.12 - BOX0 - 0.35) / 5, cw = w / cols;
    for (let i = 0; i < cols; i++) for (let j = 0; j < 5; j++) f.plane("glass", M.glass, i * cw + 0.03, (i + 1) * cw - 0.03, BOX0 + 0.35 + j * rh + 0.03, BOX0 + 0.35 + (j + 1) * rh - 0.03, d, mix(0x9cc6cb, 0xbadadf, rnd()));
    for (let i = 0; i <= cols; i++) f.bar("grayBar", M.grayBar, Math.max(0, i * cw - 0.04), Math.min(w, i * cw + 0.04), BOX0 + 0.35, BT - 0.12, d - 0.03, d + 0.05);
    for (let j = 1; j < 5; j++) f.bar("grayBar", M.grayBar, 0, w, BOX0 + 0.35 + j * rh - 0.03, BOX0 + 0.35 + j * rh + 0.03, d - 0.03, d + 0.04);
  };
  boxPanes(face("N", BN, BX1), BX1 - BX0, 6, -0.06);
  boxPanes(face("E", BX1, 34), BN - 34, 5, -0.075);
  boxPanes(face("W", BX0, BN), BN - N + 0.9, 1, -0.05);

  /* ======== the top: finned glass screen, roof deck, core ======== */
  const screens = [["N", 42.05, 43.7, 52.7], ["E", 43.7, -3, 45.05], ["S", -3, 25.5, 18.2], ["E", 25.3, S + 0.2, 38.5], ["S", S + 0.2, -30.3, 55.6], ["W", -30.3, -3.1, 38.4], ["N", -3.1, -12.9, 17.4], ["W", -9, 42.05, 38.05]];
  for (const [side, plane, left, len] of screens) {
    const f = face(side, plane, left);
    curtain(f, 0, len, T, SCREEN, 0, { look: "screen", row: 3.75, out: 0.16 });
    f.box(M.slate, side === "N" || side === "S" ? 0.03 : 0.45, len - (side === "N" || side === "S" ? 0.03 : 0.45), T, SCREEN, -0.45, -0.02);
    f.box(M.steel, side === "N" || side === "S" ? -0.2 : 0.5, len + (side === "N" || side === "S" ? 0.2 : -0.5), SCREEN, SCREEN + 0.18, -0.5, 0.2);
  }
  box(M.deck, -8.5, 43.2, -2.6, 41.6, ROOF - 0.3, ROOF);
  box(M.deck, -29.8, 24.8, S + 0.7, -2.6, ROOF - 0.3, ROOF, "n");
  // the white core, two heights, with panel joints and a row of small vents
  box(M.white, -13, -1, -2.6, 4, 11.0, 131.9, "b");
  box(M.white, -13, -1, -11, -2.6, 60, 136);
  box(M.white, -13, -1, -4.3, -2.6, 11.0, 60, "tbn");   // closes the corner with the west wing
  box(M.steel, -13.1, -0.9, -11.1, -2.5, 136, 136.2);
  box(M.steel, -13.1, -0.9, -2.5, 4.1, 131.9, 132.1);
  { const f = face("W", -13, 4), e = face("E", -1, -11), s = face("S", -11, -13), n = face("N", 4, -1);
    for (let h = 15; h < 131; h += 4.5) { f.plane("joint", M.joint, 0, 6.6, h, h + 0.04, 0.02); if (h > ROOF) { e.plane("joint", M.joint, 0, 15, h, h + 0.04, 0.02); s.plane("joint", M.joint, 0, 12, h, h + 0.04, 0.02); n.plane("joint", M.joint, 0, 12, h, h + 0.04, 0.02); } }
    e.box(M.steel, 9, 10.2, ROOF, ROOF + 2.3, 0, 0.06); e.box(M.steel, 3, 6, 128, 130, 0, 0.06); }
  for (let i = 0; i < 6; i++) cylinder(M.steel, -9.5 + i * 1.1, -8.6, 0.22, 136.1, 137.2, 8);

  /* green beds: a low curb and a mottled planted top */
  function bed(x0, x1, n0, n1, h, tall = 0.25) {
    box(M.curb, x0, x1, n0, n1, h, h + tall, "b");
    const nx = Math.max(1, Math.round((x1 - x0) / 2.2)), ny = Math.max(1, Math.round((n1 - n0) / 2.2)), a = x0 + 0.2, b = n0 + 0.2, dx = (x1 - x0 - 0.4) / nx, dn = (n1 - n0 - 0.4) / ny;
    for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) quad(M.sedum, [a + i * dx, h + tall + 0.05, -(b + j * dn)], [a + (i + 1) * dx, h + tall + 0.05, -(b + j * dn)], [a + (i + 1) * dx, h + tall + 0.05, -(b + (j + 1) * dn)], [a + i * dx, h + tall + 0.05, -(b + (j + 1) * dn)], rnd() > 0.9 ? mix(0x94975a, 0x869a55, rnd()) : mix(0x69903f, 0x7d9f4e, rnd()));
  }
  bed(-7, -1.5, 5.5, 38.5, ROOF); bed(1, 7.5, 22, 30, ROOF); bed(-1, 7.5, 35.5, 39, ROOF); bed(9.5, 17, 20.5, 38, ROOF);
  bed(19, 39.5, 35.8, 39.5, ROOF); bed(25, 40.8, 0.2, 10.8, ROOF); bed(20.4, 23.6, -1.5, 10, ROOF); bed(0.5, 20.5, -12.6, -5, ROOF);

  /* the helipad: a deck on struts, its safety net, the cross in a circle, and the ramp down to the core */
  const HX = 28.5, HN = 23.3, HD = 125.4, HW = 10.4;
  box(M.helipad, HX - HW, HX + HW, HN - HW, HN + HW, HD - 0.45, HD);
  box(M.steel, HX - HW - 1.5, HX + HW + 1.5, HN + HW, HN + HW + 1.5, HD - 0.32, HD - 0.24); box(M.steel, HX - HW - 1.5, HX + HW + 1.5, HN - HW - 1.5, HN - HW, HD - 0.32, HD - 0.24);
  box(M.steel, HX + HW, HX + HW + 1.5, HN - HW, HN + HW, HD - 0.32, HD - 0.24); box(M.steel, HX - HW - 1.5, HX - HW, HN - 3.5, HN + HW, HD - 0.32, HD - 0.24);
  for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) box(M.steel, HX - 9 + i * 6 - 0.17, HX - 9 + i * 6 + 0.17, HN - 9 + j * 6 - 0.17, HN - 9 + j * 6 + 0.17, ROOF, HD - 0.45, "tb");
  for (let i = 0; i < 4; i++) { box(M.steel, HX - 9.8, HX + 9.8, HN - 9.2 + i * 6, HN - 8.8 + i * 6, HD - 1, HD - 0.45, "t"); }
  // markings, each a step above the one below
  const flat = (mat, x0, x1, n0, n1, h) => quad(mat, [x0, h, -n0], [x1, h, -n0], [x1, h, -n1], [x0, h, -n1]);
  const cx = HX + 0.6;
  for (let i = 0; i < 40; i++) { const a = i / 40 * Math.PI * 2, b = (i + 1) / 40 * Math.PI * 2, p = (t, r) => [cx + Math.cos(t) * r, HD + 0.03, -(HN + Math.sin(t) * r)]; quad(M.ochre, p(a, 3.9), p(a, 4.3), p(b, 4.3), p(b, 3.9)); }
  const cross = (mat, a, w, h) => { flat(mat, cx - w, cx + w, HN - a, HN + a, h); flat(mat, cx - a, cx - w, HN - w, HN + w, h); flat(mat, cx + w, cx + a, HN - w, HN + w, h); };
  cross(M.red, 4.9, 1.75, HD + 0.06); cross(M.markWhite, 4.55, 1.4, HD + 0.09);
  box(M.helipad, 9.4, HX - HW, 13, 19.2, HD - 0.4, HD - 0.02); box(M.helipad, 2.4, 9.4, 0.5, 19.2, HD - 0.4, HD - 0.02); box(M.helipad, -1, 2.4, 0.5, 3.6, HD - 0.4, HD - 0.02);
  for (const [x, n] of [[3, 18.5], [8.8, 18.5], [3, 9], [8.8, 9], [8.8, 1.2], [14, 13.6], [14, 18.6]]) box(M.steel, x - 0.15, x + 0.15, n - 0.15, n + 0.15, ROOF, HD - 0.4, "tb");
  const rail = (x0, n0, x1, n1, h) => { const len = Math.hypot(x1 - x0, n1 - n0), k = Math.max(1, Math.round(len / 1.8)), yaw = Math.atan2(n1 - n0, x1 - x0);
    for (let i = 0; i <= k; i++) inst("rail", unitBox, M.steel, x0 + (x1 - x0) * i / k, h + 0.52, -(n0 + (n1 - n0) * i / k), 0, 0.05, 1.05, 0.05);
    for (const q of [0.55, 1.05]) inst("rail", unitBox, M.steel, (x0 + x1) / 2, h + q, -(n0 + n1) / 2, yaw, len, 0.05, 0.05); };
  rail(2.45, 0.6, 2.45, 19.1, HD - 0.02); rail(2.45, 19.1, 18, 19.1, HD - 0.02); rail(9.35, 0.6, 9.35, 12.9, HD - 0.02); rail(9.35, 13.05, 18, 13.05, HD - 0.02);
  // the white room beside the ramp, with a planted middle
  box(M.white, 10.2, 19.8, -0.8, 11.8, ROOF, 123); bed(12, 18, 1.5, 9.4, 123, 0.3); box(M.steel, 10.1, 19.9, -0.9, 11.9, 122.8, 122.95);

  /* cooling towers: two rows of three, louvered sides and a pair of fans on each */
  for (const x of [-7.4, 4.8, 16.8]) for (const n of [-18.4, -32.8]) {
    for (const [i, j] of [[-3.4, -2.8], [3.4, -2.8], [-3.4, 2.8], [3.4, 2.8]]) box(M.steel, x + i - 0.15, x + i + 0.15, n + j - 0.15, n + j + 0.15, ROOF, ROOF + 0.7, "tb");
    box(M.steel, x - 3.9, x + 3.9, n - 3.3, n + 3.3, ROOF + 0.7, ROOF + 4.2);
    for (let k = 0; k < 7; k++) for (const [side, pl, lf, w] of [["S", n - 3.3, x - 3.6, 7.2], ["N", n + 3.3, x + 3.6, 7.2]]) face(side, pl, lf).bar("louver", M.black, 0, w, ROOF + 1 + k * 0.42, ROOF + 1.16 + k * 0.42, 0.01, 0.07);
    for (const k of [-1.9, 1.9]) {
      cylinder(M.white, x + k, n, 1.7, ROOF + 4.2, ROOF + 5.1, 18, true); disc(M.black, x + k, n, 1.62, ROOF + 4.32, 18);
      for (let q = 0; q < 6; q++) { const a = q * Math.PI / 3 + k; inst("blade", unitBox, M.screenBar, x + k + Math.cos(a) * 0.8, ROOF + 4.72, -n + Math.sin(a) * 0.8, -a, 1.5, 0.05, 0.36); }
    }
  }
  /* pipes between the towers and the vents in the southwest corner */
  for (const n of [-24.2, -25.1, -26.6, -27.4]) box(n < -26 ? M.white : M.screenBar, -14, 21, n - 0.17, n + 0.17, ROOF + 0.6, ROOF + 0.94);
  for (const x of [-12, -4.8, 2, 9.5, 14, 20.5]) box(M.steel, x - 0.12, x + 0.12, -27.7, -23.9, ROOF, ROOF + 0.6, "b");
  for (const x of [-7.4, 4.8, 16.8]) box(M.screenBar, x - 0.2, x + 0.2, -29.5, -21.7, ROOF + 0.94, ROOF + 1.3);
  for (let i = 0; i < 5; i++) for (let j = 0; j < 4; j++) { const x = -27.5 + i * 2.7 + (rnd() - 0.5), n = -9 - j * 4.3 + (rnd() - 0.5), h = 1 + rnd() * 2.1; if (rnd() < 0.5) { box(rnd() < 0.5 ? M.steel : M.white, x - 0.7, x + 0.7, n - 0.8, n + 0.8, ROOF, ROOF + h * 0.8, "b"); } else { cylinder(M.screenBar, x, n, 0.36, ROOF, ROOF + h, 10); cylinder(M.steel, x, n, 0.55, ROOF + h, ROOF + h + 0.3, 10); } }
  box(M.screenBar, -26, -16, -36, -34.6, ROOF + 0.4, ROOF + 1.7); box(M.screenBar, -17.4, -16, -34.6, -29, ROOF + 0.4, ROOF + 1.7); box(M.steel, -27, -24, -37.5, -31, ROOF, ROOF + 2.4);
  for (let i = 0; i < 3; i++) box(M.steel, -5.6, -3.8, 10 + i * 8, 12.4 + i * 8, ROOF, ROOF + 1.9);

  /* west wing roof: planted beds, white raised north end, and the link to the ADA Building */
  box(M.deck, -44.5 + DEPTH, -30.6, SL + DEPTH, -3.3 - DEPTH, 60, 60.12);
  bed(-42.6, -32, -39.5, -26, 60.12); bed(-42.6, -32, -24.2, -21.4, 60.12); bed(-42.6, -32, -19.8, -15.4, 60.12);
  box(M.white, -43.6, -40, -10.4, -4.2, 60.1, 65.8); box(M.white, -43.6, -30.5, -13.6, -10.4, 60.1, 65.8);
  box(M.white, -42.5, -40.1, -4.2, 1.3, 61.4, 65.8); box(M.steel, -42.6, -40, -4.2, 1.3, 65.8, 65.95);
  curtain(face("S", -13.6, -43.2), 0, 12.6, 61, 63.6, 0.03, { row: 2.6, out: 0.1 });
  // the low roof in the gap beside the ADA Building
  box(M.precast, -15.4, -9, -3.2, 40.8, 0, 12.5, "b", 0xcbc5b8); box(M.deck, -15.4, -9, -3.2, 40.8, 12.5, 12.8);
  for (let i = 0; i < 3; i++) box(M.steel, -13.6, -11, 17 + i * 7.5, 20 + i * 7.5, 12.8, 14.3);

  /* ======== the Crown Sky Garden ======== */
  const GX0 = 31.3, GX1 = 45.4, GN0 = -42.4, GN1 = -9.7, GT = 70.4, GF = 57.3;
  box(M.black, GX0, GX1, GN0, GN1, BOX0, BOX0 + 0.3);
  box(M.gardenFloor, GX0 + 0.2, GX1 - 0.2, GN0 + 0.2, GN1 - 0.1, GF - 0.3, GF);
  for (const f of [[face("S", GN0, GX0), GX1 - GX0], [face("E", GX1, GN0), GN1 - GN0]]) curtain(f[0], 0, f[1], BOX0 + 0.3, GF, -0.05, { row: 1.4, out: 0.1 });
  const wall = (f, w, bays) => {
    f.plane("clear", M.clear, 0.05, w - 0.05, GF, GT - 0.15, -0.08);
    for (let i = 0; i <= bays; i++) { const u = Math.min(w - 0.05, Math.max(0.05, i * w / bays)); f.bar("gardenFrame", M.gardenFrame, u - 0.05, u + 0.05, GF, GT - 0.15, -0.16, 0.04); }
    for (let j = 1; j < 6; j++) f.bar("gardenFrame", M.gardenFrame, 0, w, GF + j * 2.16 - 0.035, GF + j * 2.16 + 0.035, -0.14, 0.02);
  };
  wall(face("S", GN0, GX0), GX1 - GX0, 9); wall(face("E", GX1, GN0), GN1 - GN0, 21); wall(face("N", GN1, GX1), 4.1, 3);
  face("W", GX0, -33.8).plane("clear", M.clear, 0, 8.6, GF, GT - 0.15, 0);
  // the inside wall, against the tower and its planted ledge
  box(M.white, GX0 + 0.03, GX0 + 0.25, -33.8, GN1 - 0.03, GF, GT - 0.2); box(M.white, GX0 + 0.25, 41.2, GN1 - 0.25, GN1 - 0.03, GF, GT - 0.2);
  inst("clearRoof", unitPlane, M.clearRoof, (GX0 + GX1) / 2, GT, -(GN0 + GN1) / 2, 0, GX1 - GX0, GN1 - GN0, 1, null, -Math.PI / 2);
  for (let i = 0; i <= 9; i++) box(M.gardenFrame, GX0 + i * (GX1 - GX0 - 0.1) / 9, GX0 + 0.1 + i * (GX1 - GX0 - 0.1) / 9, GN0, GN1, GT - 0.16, GT + 0.06);
  for (let j = 0; j <= 16; j++) { const n = GN0 + j * (GN1 - GN0 - 0.1) / 16; box(M.gardenFrame, GX0, GX1, n, n + 0.1, GT - (j % 4 ? 0.12 : 0.5), GT + 0.045); }
  /* inside: curved planters, bamboo and small trees (assumed; the garden's plan is only sketched) */
  for (const [x, n, r] of [[35, -16, 2.4], [41, -20.5, 2.7], [35.6, -26, 2.5], [41.4, -31, 2.4], [36, -36.5, 2.6], [42, -38.5, 1.9], [42, -13.5, 1.8]]) {
    cylinder(M.markWhite, x, n, r, GF, GF + 0.7, 20); disc(M.leaf2, x, n, r - 0.15, GF + 0.72, 20);
    for (let k = 0; k < 7; k++) { const a = rnd() * 6.28, q = Math.sqrt(rnd()) * (r - 0.7), px = x + Math.cos(a) * q, pn = n + Math.sin(a) * q, h = 3.5 + rnd() * 5.5;
      inst("trunk", unitBox, M.trunk, px, GF + 0.7 + h / 2, -pn, 0, 0.09, h, 0.09);
      inst("leaf", leafGeo(), M.leaf, x + Math.cos(k * 1.05) * r * 0.72, GF + 0.95, -(n + Math.sin(k * 1.05) * r * 0.72), rnd() * 6, 0.55 + rnd() * 0.25, 0.4 + rnd() * 0.35, 0.55 + rnd() * 0.25, mix(0x4f7f3a, 0x8bb457, rnd()));
      for (let m = 0; m < 2; m++) inst("leaf", leafGeo(), M.leaf, px, GF + 0.9 + h * (0.6 + m * 0.4), -pn, rnd() * 6, 0.75 + rnd() * 0.5, 1 + rnd() * 0.7, 0.75 + rnd() * 0.5, mix(0x5f9440, 0x92bd5c, rnd())); }
  }
  // the ledge between the tower and the garden
  box(M.deck, 25.52, GX0, S + 1, -2.2, 68.93, 69); bed(26.3, 30.6, -33, -5, 69); bed(32, 37, -9, -5, 69);

  /* ======== street level ======== */
  // Chicago Ave, west part: glass band, metal grid screens, two roll-up doors with plain yellow headers
  const bf = face("N", 41.3, 19.6);
  box(M.core, -15.2, 19.3, 39, 40.62, 0, 11.2, "b"); box(M.core, -14.9, 19.3, -3, 39, 0, 11.2, "tb");
  curtain(bf, 0, 35, 8.3, 11.2, -0.1, { row: 2.9, out: 0.08 });
  const screen = (u0, u1, h0, h1) => { bf.plane("glass", M.glass, u0, u1, h0, h1, -0.12, 0x35565b);
    const n = Math.round((u1 - u0) / 1.15), m = Math.max(1, Math.round((h1 - h0) / 0.55));
    for (let i = 0; i <= n; i++) { const u = Math.min(u1 - 0.035, Math.max(u0 + 0.035, u0 + i * (u1 - u0) / n)); bf.bar("screenBar", M.screenBar, u - 0.035, u + 0.035, h0, h1, -0.1, 0.02); }
    for (let j = 0; j <= m; j++) { const h = Math.min(h1 - 0.03, Math.max(h0 + 0.03, h0 + j * (h1 - h0) / m)); bf.bar("screenBar", M.screenBar, u0, u1, h - 0.03, h + 0.03, -0.1, 0.06); } };
  screen(0, 35, 5.85, 8.3); screen(0, 5.2, 0.4, 5.3); screen(28, 35, 0.4, 5.3);
  bf.box(M.curb, 0, 35, 0, 0.4, -0.3, 0.04);
  const roll = (u0, u1) => { bf.box(M.yellow, u0, u1 + 1.6, 4.75, 5.3, -0.3, 0.03); bf.box(M.door, u0, u1, 0.4, 4.75, -0.6, -0.42); for (let i = 0; i < 13; i++) bf.bar("doorRib", M.steel, u0, u1, 0.6 + i * 0.32, 0.64 + i * 0.32, -0.41, -0.38); bf.box(M.door, u1, u1 + 1.6, 0.4, 4.75, -0.3, 0); };
  roll(5.2, 10.1); roll(21.2, 25.6);
  bf.box(M.steel, 11.7, 21.2, 0.4, 5.3, -0.3, 0); for (let i = 0; i < 11; i++) bf.bar("screenBar", M.screenBar, 11.8, 21.1, 0.62 + i * 0.43, 0.7 + i * 0.43, 0.01, 0.06); for (let i = 0; i <= 4; i++) bf.bar("screenBar", M.screenBar, 11.75 + i * 2.33, 11.82 + i * 2.33, 0.4, 5.3, 0.01, 0.08);
  bf.box(M.door, 27.2, 28, 0.4, 5.3, -0.3, 0);
  // the thin canopy right across the front
  box(M.screenBar, -15.4, 40.6, 40.9, 42.5, 5.3, 5.85);
  // the lobby's curved glass wall, two storeys, and the drive beside it
  const lob = new THREE.CatmullRomCurve3([[19.6, 37], [24, 36.9], [29, 36], [32, 32.5], [32.4, 27], [31, 20], [29.3, 12], [28.4, 3], [28.2, -6], [28.2, -14]].map(([x, n]) => new THREE.Vector3(x, 0, -n)), false, "centripetal").getSpacedPoints(36);
  for (let i = 0; i < 36; i++) { const a = lob[i], b = lob[i + 1], len = Math.hypot(b.x - a.x, b.z - a.z), mx = (a.x + b.x) / 2, mz = (a.z + b.z) / 2, yaw = Math.atan2(-(b.z - a.z), b.x - a.x) + Math.PI;
    const ox = Math.sin(yaw), oz = Math.cos(yaw);
    for (let j = 0; j < 4; j++) inst("glass", unitPlane, M.glass, mx, (j + 0.5) * 2.8, mz, yaw, len + 0.02, 2.8, 1, j < 2 ? mix(0x6f8f8c, 0x9db5a8, rnd()) : mix(0x46757b, 0x6a9aa1, rnd()));
    inst("fin", unitUp, M.fin, a.x + ox * 0.06, 5.6, a.z + oz * 0.06, yaw, 0.07, 11.2, 0.14);
    for (const h of [2.8, 5.6, 8.4]) inst("fin level", unitLevel, M.fin, mx + ox * 0.04, h, mz + oz * 0.04, yaw, len, 0.08, 0.1); }
  box(M.core, 19.2, 19.6, 36.9, 41, 0, 11.2, "b"); box(M.core, 19, 27, -3, 30, 0, 11.2, "tb"); 
  // round columns at the corner and down the drive
  for (const n of [40.8, 32, 23, 14, 5]) cylinder(M.column, 37.9, n, 0.62, 0.1, 11.2, 20);
  cylinder(M.column, 28.4, 40.8, 0.62, 0.1, 11.2, 20);
  for (const n of [-6, -15, -24, -33, -40.6]) cylinder(M.column, 43.8, n, 0.55, 0.1, 11.2, 18);
  // Superior St base: glass over a stone sill between plain piers; the second floor crosses the drive to the bridges
  box(M.core, -44.2, 28.1, -40.9, -3.7, 0, 11.2, "tb");
  const sb = face("S", -41, -44.3);
  curtain(sb, 0, 72.5, 5.6, 11.2, 0, { row: 2.8, out: 0.1 }); curtain(sb, 0, 72.5, 0.5, 5.2, 0, { row: 2.35, out: 0.1 });
  sb.box(M.curb, 0.03, 72.45, 0, 0.5, -0.2, 0.15); sb.box(M.screenBar, 0.03, 72.45, 5.2, 5.6, -0.2, 0.35);
  for (let i = 0; i <= 8; i++) sb.box(M.column, i * 9 - (i ? 0.4 : -0.03), i * 9 + (i ? 0.43 : 0.83), 0.1, 11.2, -0.1, 0.45, "tb");
  curtain(face("W", -44.3, -3.6), 0, 37.4, 0, 11.2, 0, { row: 2.8, out: 0.08 }); curtain(face("E", 28.2, -41), 0, 28, 0, 6.2, 0, { row: 3.1, out: 0.1 });
  curtain(face("N", -3.5, -15.4), 0, 28.9, 0, 11.2, 0, { row: 2.8, out: 0.08 });
  box(M.core, 28.1, 44.2, -40.7, -8.2, 6.2, 11.15, "t"); 
  curtain(face("S", -40.8, 28.2), 0, 16.1, 6.2, 11.2, 0, { row: 2.5, out: 0.1 }); curtain(face("E", 44.3, -40.8), 0, 32.7, 6.2, 11.2, 0, { row: 2.5, out: 0.1 }); curtain(face("N", -8.1, 44.3), 0, 16, 6.2, 11.2, 0, { row: 2.5, out: 0.1 });

  /* ======== the bridges ======== */
  /* A glazed bridge between two side curves: floor, roof, panes and frames. */
  function bridge(left, right, h0, h1, n) {
    const curve = (pts) => new THREE.CatmullRomCurve3(pts.map(([x, m]) => new THREE.Vector3(x, 0, -m)), false, "centripetal").getSpacedPoints(n);
    const L = curve(left), R = curve(right);
    for (let i = 0; i < n; i++) {
      const p = (v, h) => [v.x, h, v.z], a = L[i], b = L[i + 1], c = R[i], d = R[i + 1];
      quad(M.steel, p(a, h1), p(c, h1), p(d, h1), p(b, h1)); quad(M.steel, p(b, h1 - 0.3), p(d, h1 - 0.3), p(c, h1 - 0.3), p(a, h1 - 0.3));
      quad(M.steel, p(a, h0 + 0.5), p(c, h0 + 0.5), p(d, h0 + 0.5), p(b, h0 + 0.5)); quad(M.steel, p(b, h0), p(d, h0), p(c, h0), p(a, h0));
      for (const [s, e, flip] of [[a, b, 1], [c, d, -1]]) {
        const len = Math.hypot(e.x - s.x, e.z - s.z), yaw = Math.atan2(-(e.z - s.z), e.x - s.x) + (flip > 0 ? Math.PI : 0), ox = Math.sin(yaw), oz = Math.cos(yaw), mx = (s.x + e.x) / 2, mz = (s.z + e.z) / 2;
        for (const [lo, hi] of [[h0, h0 + 0.5], [h1 - 0.3, h1]]) flip > 0 ? quad(M.steel, p(e, lo), p(s, lo), p(s, hi), p(e, hi)) : quad(M.steel, p(s, lo), p(e, lo), p(e, hi), p(s, hi));
        const gh = (h1 - h0 - 0.8) / 2;
        for (let j = 0; j < 2; j++) inst("glass", unitPlane, M.glass, mx, h0 + 0.5 + (j + 0.5) * gh, mz, yaw, len + 0.01, gh, 1, mix(0x6fa8ac, 0x9accd0, rnd()));
        inst("fin", unitUp, M.fin, s.x + ox * 0.05, (h0 + h1) / 2 + 0.1, s.z + oz * 0.05, yaw, 0.08, h1 - h0 - 0.8, 0.12);
        inst("fin level", unitLevel, M.fin, mx + ox * 0.04, h0 + 0.5 + gh, mz + oz * 0.04, yaw, len, 0.07, 0.09);
      }
      // a glazed strip in the roof, with a rib at each frame
      const q = (u, v, t, h) => [u.x + (v.x - u.x) * t, h, u.z + (v.z - u.z) * t];
      quad(M.fin, q(a, c, 0.12, h1 + 0.03), q(a, c, 0.88, h1 + 0.03), q(b, d, 0.88, h1 + 0.03), q(b, d, 0.12, h1 + 0.03));
    }
    // closed at the neighbor's wall
    quad(M.gardenFrame, [L[n].x, h0, L[n].z], [R[n].x, h0, R[n].z], [R[n].x, h1, R[n].z], [L[n].x, h1, L[n].z]);
  }
  bridge([[32.8, -40.9], [32.6, -43], [31.9, -46.8], [31.45, -52], [31.3, -58], [31.2, -63.55]], [[37, -40.9], [36.7, -43], [35.9, -46.8], [35.25, -52], [34.95, -58], [34.8, -63.5]], 6.5, 11.3, 14);
  bridge([[54.35, -19.8], [50.2, -21], [47.8, -22], [44.4, -23.6]].reverse(), [[44.4, -14.8], [47.8, -15.1], [50.2, -15.35], [54.3, -15.7]], 6.4, 11.1, 6);
  bridge([[43.9, -11.6], [47, -11.2], [50.5, -10.7], [54.1, -10.15]], [[43.9, -7.6], [47, -7], [50.5, -6.2], [54, -5.5]], 21.8, 26.5, 6);

  /* ======== sidewalks, beds and trees ======== */
  box(M.sidewalk, -15.5, 47.5, 38, 49.5, -0.1, 0.12, "b"); box(M.sidewalk, -44.6, 47.5, -48.9, -40.5, -0.1, 0.12, "b"); box(M.paving, 27.5, 46.8, -40.5, 38, -0.1, 0.06, "b");
  box(M.curb, -15.5, 47.5, 49.5, 49.7, -0.1, 0.13, "b"); box(M.curb, -44.6, 47.5, -49.1, -48.9, -0.1, 0.13, "b");
  for (let x = -14; x < 47; x += 1.9) flat(M.curb, x, x + 0.04, 42.6, 49.5, 0.14);
  for (let x = -43; x < 47; x += 1.9) flat(M.curb, x, x + 0.04, -48.9, -42.2, 0.14);
  for (const n of [44.4, 46.6]) flat(M.curb, -15.5, 47.5, n, n + 0.04, 0.16);
  flat(M.curb, -44.6, 47.5, -45.3, -45.26, 0.16);
  const crownGeo = new THREE.IcosahedronGeometry(1, 1);
  const leaves = (x, y, n, r, tint, round) => inst(round ? "crown" : "leaf", round ? crownGeo : leafGeo(), M.leaf, x, y, -n, rnd() * 6, r, r * (0.75 + rnd() * 0.3), r, tint);
  function tree(x, n, h) {
    inst("trunk", unitBox, M.trunk, x, h * 0.3 + 0.1, -n, rnd(), 0.2, h * 0.6, 0.2);
    const base = mix(0x5c8a3f, 0x86a94e, rnd());
    for (let i = 0; i < 7; i++) { const a = i * 2.4, q = i === 6 ? 0 : 0.17 * h; leaves(x + Math.cos(a) * q, h * (i === 6 ? 0.86 : 0.58 + (i % 3) * 0.09), n + Math.sin(a) * q, h * (0.15 + rnd() * 0.05), mix(base, 0x9cba62, rnd() * 0.4), true); }
  }
  function planter(x0, x1, n0, n1) {
    box(M.curb, x0, x1, n0, n1, 0.12, 0.45, "b"); flat(M.soil, x0 + 0.15, x1 - 0.15, n0 + 0.15, n1 - 0.15, 0.47);
    for (let x = x0 + 0.5; x < x1 - 0.3; x += 0.75) for (let n = n0 + 0.5; n < n1 - 0.3; n += 0.75) leaves(x + (rnd() - 0.5) * 0.3, 0.62, n + (rnd() - 0.5) * 0.2, 0.36 + rnd() * 0.16, rnd() > 0.88 ? 0xb9a7c9 : mix(0x587f3b, 0x8dac58, rnd()));
  }
  for (const [x0, x1] of [[-34, -22], [-19.7, -7.6], [-5, 7.3]]) { planter(x0, x1, -48.3, -46.2); for (const t of [0.2, 0.8]) tree(x0 + (x1 - x0) * t, -47.2, 6.5 + rnd() * 1.6); }
  for (const [x0, x1] of [[20.5, 26.5], [31, 37.5]]) { planter(x0, x1, 46.9, 48.8); tree((x0 + x1) / 2, 47.9, 6 + rnd() * 1.5); }
  for (const x of [-13, 1.5, 17]) { flat(M.soil, x - 0.8, x + 0.8, 47.1, 48.7, 0.18); tree(x, 47.9, 6.4 + rnd() * 1.5); }
  // the bus shelter, with nothing written on it
  for (const [x, n] of [[39.5, 46.8], [44, 46.8], [39.5, 48.2], [44, 48.2]]) box(M.black, x - 0.06, x + 0.06, n - 0.06, n + 0.06, 0.12, 2.55, "tb");
  box(M.black, 39.2, 44.3, 46.6, 48.5, 2.55, 2.72); box(M.gardenFrame, 39.56, 43.94, 46.78, 46.82, 0.4, 2.3); box(M.steel, 40.2, 43.2, 47, 47.4, 0.5, 0.58); box(M.steel, 40.4, 40.5, 47.1, 47.3, 0.12, 0.5); box(M.steel, 42.9, 43, 47.1, 47.3, 0.12, 0.5);
  for (const x of [12, 24, 36]) { cylinder(M.black, x, 49, 0.09, 0.12, 8.6, 8); box(M.black, x - 0.05, x + 0.05, 47, 49.9, 8.5, 8.62); box(M.screenBar, x - 0.16, x + 0.16, 49.2, 50, 8.36, 8.5); }

  /* ---- small helpers for round things (function declarations, so they can be used above) ---- */
  function cylinder(mat, x, n, r, h0, h1, k, open = false) {
    const g = get(mat), s = g.p.length / 3;
    for (let i = 0; i <= k; i++) { const a = i / k * Math.PI * 2, c = Math.cos(a), q = Math.sin(a); g.p.push(x + c * r, h0, -n + q * r, x + c * r, h1, -n + q * r); g.n.push(c, 0, q, c, 0, q); g.c.push(1, 1, 1, 1, 1, 1); }
    for (let i = 0; i < k; i++) { const a = s + i * 2; g.i.push(a, a + 1, a + 3, a, a + 3, a + 2); }
    if (!open) disc(mat, x, n, r, h1, k);
    else { const w = r - 0.1, t = g.p.length / 3; for (let i = 0; i <= k; i++) { const a = i / k * Math.PI * 2, c = Math.cos(a), q = Math.sin(a); g.p.push(x + c * w, h0, -n + q * w, x + c * w, h1, -n + q * w); g.n.push(-c, 0, -q, -c, 0, -q); g.c.push(1, 1, 1, 1, 1, 1); } for (let i = 0; i < k; i++) { const a = t + i * 2; g.i.push(a, a + 3, a + 1, a, a + 2, a + 3); } }
  }
  function disc(mat, x, n, r, h, k) {
    const g = get(mat), s = g.p.length / 3;
    g.p.push(x, h, -n); g.n.push(0, 1, 0); g.c.push(1, 1, 1);
    for (let i = 0; i <= k; i++) { const a = i / k * Math.PI * 2; g.p.push(x + Math.cos(a) * r, h, -n + Math.sin(a) * r); g.n.push(0, 1, 0); g.c.push(1, 1, 1); }
    for (let i = 1; i <= k; i++) g.i.push(s, s + i + 1, s + i);
  }
  function leafGeo() { return leafGeo.g || (leafGeo.g = new THREE.IcosahedronGeometry(1, 0)); }

  /* ---- make the meshes ---- */
  for (const [mat, b] of buf) {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(b.p, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(b.n, 3));
    if (mat.vertexColors) g.setAttribute("color", new THREE.Float32BufferAttribute(b.c, 3));
    g.setIndex(b.i);
    const m = new THREE.Mesh(g, mat); m.name = mat.name; m.castShadow = m.receiveShadow = true; group.add(m);
  }
  const o = new THREE.Object3D(); o.rotation.order = "YXZ";
  for (const [name, s] of sets) {
    const m = new THREE.InstancedMesh(s.geo, s.mat, s.list.length); m.name = name; m.castShadow = m.receiveShadow = !s.mat.transparent;
    const tinted = s.list.some((q) => q[7] !== null && q[7] !== undefined);
    for (let i = 0; i < s.list.length; i++) {
      const [x, y, z, yaw, sx, sy, sz, c, pitch] = s.list[i];
      o.position.set(x, y, z); o.rotation.set(pitch, yaw, 0); o.scale.set(sx, sy, sz); o.updateMatrix(); m.setMatrixAt(i, o.matrix);
      if (tinted) m.setColorAt(i, col.setHex(c ?? 0xffffff));
    }
    m.instanceMatrix.needsUpdate = true; if (m.instanceColor) m.instanceColor.needsUpdate = true;
    m.computeBoundingSphere?.(); group.add(m);
  }
  const [dx, dz] = offset(origin);
  group.position.set(dx, 0, dz);
  return group;
}
