/*
 * 955 N. Larrabee St (547 W Oak St), the new mixed-income apartment building on the last vacant Cabrini-Green land at
 * Oak and Larrabee, as it will look when finished (building permit 101036007, issued 2026-03-18; under construction).
 * Seven storeys, 79 ft (24.1 m), 78 flats (54 affordable) over a 39-space ground-floor garage; concrete on piles.
 * Brinshore Development and The Michaels Organization for the Chicago Housing Authority; architect Pappageorge Haymes
 * Partners (Chicago YIMBY's captions). Made for Chicago Cityscape's Real-Time Development Map; standalone, not in the film.
 * Drawn: the seven-storey building, an L in plan (its Oak St end is deeper), in light grey precast with punched paired
 * windows, two full-height dark recessed bays on Larrabee and one on Oak (floor-to-ceiling glass with Juliet rails), a
 * dark band over the ground floor and another under the sixth floor, dark panels between the windows of the top two
 * floors, the dark metal cornice; the ground floor of light piers on a dark base with lobby, community room and
 * fitness glazing at the Oak end, the entrance canopy, and screened garage openings; the three-storey part east of it on
 * Oak; the one-storey podium along the whole alley with the second-floor terrace on its roof (pavers and planters), its
 * garage door, loading door and louvers on the alley; the transformer in its fenced corner at Oak and the alley; the
 * flat roof with two stair/elevator overruns and rooftop units.
 *
 * NOT DRAWN: streets, sidewalks and parkway trees, neighbouring buildings, the vacant CHA land to the
 * south. No surface parking (the design has none,
 * so there is nothing for a parking option to hide). No people or cars.
 *
 * Coordinates: local metres, x east, y up, z south, about LARRABEE_955_CENTRE; correct for any origin. y = 0 is the
 * grade round the site, 180.45 m NAVD88 (2022 Cook County LiDAR bare earth, 180.3-180.6 m across the lot; the DSM
 * matches it: a vacant lot in 2022). The building is drawn in its own frame (u east along Oak, w south along Larrabee)
 * from the corner of the CHA parcels at Oak and Larrabee, turned 1.6 degrees to the parcel lines.
 *
 * MEASURED
 *   - The corner and the Larrabee and Oak lot lines: Cook County parcels 17-04-324-001 and -007 to -014
 *     (model-library/larrabee-955/refs/parcels.json); walls 0.3 m inside both lines.
 *   - Ground: 2022 DTM, 180.45 m NAVD88 (model-library/larrabee-955/refs/lidar-diag.csv).
 *   - Height 24.1 m (79 ft) to the roof: the building permit and the elevations.
 * FROM THE CITY'S DRAWINGS (v2, 2026-12-23: the final site plan and elevations of zoning case O2026-0028726, Pappageorge
 * Haymes, 8/28/26; scaled off the plan by its 198'-6" and 127'-2 1/4" lot lines, good to about 0.2 m)
 *   - The seven-storey L: 58.7 m along Larrabee, 26.5 m deep for its first 17.1 m from Oak and 21.2 m deep south of that,
 *     with a 7.8 m wide bay 1.4 m proud of its south wall. Seven window columns on Oak, the middle three recessed.
 *   - The three-storey part: 5.0 m by 15.9 m on Oak, 37 ft (11.3 m) to its roof terrace.
 *   - The podium: to the alley, 38.4 m from the Larrabee wall, 37.6 m at the loading door and 33.9 m by the transformer;
 *     17 ft (5.2 m) to the second floor. The garage door (6.1 m), loading door (3.7 m) and louvers from the east elevation.
 * FROM THE DESIGN (Pappageorge Haymes renderings, 2024-2025, via Chicago YIMBY; model-library/larrabee-955/larrabee-955.md)
 *   - 16 window columns on Larrabee; the corner and the lobby at Oak and Larrabee.
 *   - Facade pattern: light precast with paired windows; dark recessed bays at Larrabee columns 3-4 and 13-14 and Oak
 *     columns 3-4; dark bands over the ground floor and under the sixth floor; dark panels on the top two floors;
 *     dark cornice; ground floor all glazed between light piers with a dark base; canopy over columns 3-4 on Larrabee.
 * ASSUMED
 *   - Ground floor 5.5 m, six floors of 3.1 m to the 24.1 m roof (the elevations have 5.2 m, five of 3.05 m and a top
 *     floor of 3.7 m); 16 even window columns on Larrabee, 11 on the alley side, 6 on the south.
 *   - Parapet and cornice to 25.0 m (0.9 m above the roof), projecting 0.45 m. Overruns to 27.6 and 27.0 m; rooftop
 *     units 1.2-1.8 m (sizes and places from a seed).
 *   - Window sizes: 2.3 x 1.95 m punched, 3.2 x 2.6 m in the dark bays; terrace planters from a seed.
 *
 * Sources: model-library/larrabee-955/larrabee-955.md. Counts are on the group as userData.counts (and in model-library/larrabee-955/stills/
 * larrabee-955.json): @@COUNTS@@, four 256 px canvas textures. Options: `rooftop`
 * and `terrace` (both on).
 * Lint: `node tools/scene-lint.mjs --query devmap-models=larrabee-955 --station larrabee-955` (no issues).
 */
export const LARRABEE_955_CENTRE = [-87.64276, 41.90008];
// [west, south, east, north]: the building, its podium and the canopy
export const LARRABEE_955_BBOX = [-87.64301, 41.8998, -87.64251, 41.90036];

const KZ = 111070;
const CORNER = [-87.642972, 41.900339]; // north-west corner of parcel 17-04-324-001 (Oak and Larrabee)
const YAW = Math.atan(0.0275); // the Larrabee lot line runs 1.6 degrees east of south
const INSET = 0.3;
// The seven-storey L: u 0..W (east) for w 0..L (south), and out to W2 for its first LN metres from Oak
const W = 21.2, L = 58.7, W2 = 26.5, LN = 17.1;
const GF = 5.5, FL = 3.1, ROOF = GF + 6 * FL, TOP = 25.0;
// The three-storey part on Oak, and the podium's east wall: at the alley, at the loading door and by the transformer
const T3 = { u: 31.5, w0: 0.65, w1: 16.5, y: 11.3 };
const POD = { u: 38.4, uLoad: 37.6, uTr: 33.9, wLoad: 18.1, wTr: 5.45, w1: 60.1 };
const BUMP = { u0: 6.7, u1: 14.45, w: L + 1.4 };       // the bay on the south wall
// c0, c1: whether the face stops short at its start and end, where the next face's wall ends the corner
const FACES = {
  W: { p0: [0, 0], t: [0, 1], n: [-1, 0], len: L, upper: "LLDDLLLLLLLLDDLL", ground: "SSSSSSGGGGGGGGGG" },
  N: { p0: [0, 0], t: [1, 0], n: [0, -1], len: W2, upper: "LLDDDLL", ground: "SSSSSSS", c0: true, c1: true },
  E2: { p0: [W2, 0], t: [0, 1], n: [1, 0], len: LN, upper: "LLLL", ground: "----" },
  S2: { p0: [W, LN], t: [1, 0], n: [0, 1], len: W2 - W, upper: "L", ground: "-", c1: true },
  E: { p0: [W, LN], t: [0, 1], n: [1, 0], len: L - LN, upper: "LLLLLLLLLLL", ground: "-----------", inner: true },
  S: { p0: [0, L], t: [1, 0], n: [0, 1], len: W, upper: "LLLLLL", ground: "GGGGGG", c0: true, c1: true },
};

function shift(origin) {
  const k = 111320 * Math.cos(origin[1] * Math.PI / 180);
  return [(LARRABEE_955_CENTRE[0] - origin[0]) * k, (origin[1] - LARRABEE_955_CENTRE[1]) * KZ];
}

// The building frame's (u, w) in local metres about LARRABEE_955_CENTRE
const K0 = 111320 * Math.cos(LARRABEE_955_CENTRE[1] * Math.PI / 180);
const ANCHOR = (() => {
  const x = (CORNER[0] - LARRABEE_955_CENTRE[0]) * K0, z = (LARRABEE_955_CENTRE[1] - CORNER[1]) * KZ;
  const c = Math.cos(YAW), s = Math.sin(YAW);
  return [x + INSET * c + INSET * s, z - INSET * s + INSET * c];
})();
function toLocal(u, w) {
  const c = Math.cos(YAW), s = Math.sin(YAW);
  return [ANCHOR[0] + u * c + w * s, ANCHOR[1] - u * s + w * c];
}

function mulberry32(a) {
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// 256 px canvas textures (none in Node, where the materials keep their plain colours)
function canvasTexture(THREE, draw) {
  if (typeof document === "undefined") return null;
  const n = 256, c = document.createElement("canvas"); c.width = c.height = n;
  draw(c.getContext("2d"), n);
  const t = new THREE.CanvasTexture(c);
  if ("colorSpace" in t && THREE.SRGBColorSpace) t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}
const FRAME = "#2a2624";
function glass(g, x, y, w, h, top, bottom) {
  const grad = g.createLinearGradient(0, y, 0, y + h);
  grad.addColorStop(0, top); grad.addColorStop(1, bottom);
  g.fillStyle = grad; g.fillRect(x, y, w, h);
}
const TEX = {
  // a punched window: two lites over two hoppers, dark frame
  window: (g, n) => {
    g.fillStyle = FRAME; g.fillRect(0, 0, n, n);
    for (const x of [12, n / 2 + 5]) {
      glass(g, x, 12, n / 2 - 17, n * 0.62, "#6f7f8c", "#475561");
      glass(g, x, 12 + n * 0.62 + 8, n / 2 - 17, n - 32 - n * 0.62, "#55636e", "#3c4852");
    }
  },
  // floor-to-ceiling glass in the dark bays, with a Juliet rail across the lower third
  bay: (g, n) => {
    g.fillStyle = FRAME; g.fillRect(0, 0, n, n);
    for (const x of [8, n / 2 + 4]) glass(g, x, 8, n / 2 - 12, n - 16, "#6b7b88", "#3f4c57");
    g.fillStyle = "#1c1a19";
    g.fillRect(0, n * 0.6, n, 5); g.fillRect(0, n * 0.6 + 26, n, 3);
    for (let x = 4; x < n; x += 12) g.fillRect(x, n * 0.6, 2, n * 0.4);
  },
  // the lobby, community room and fitness storefront: tall lites under a transom, warm interior
  storefront: (g, n) => {
    g.fillStyle = FRAME; g.fillRect(0, 0, n, n);
    for (const x of [8, n / 2 + 4]) {
      glass(g, x, 8, n / 2 - 12, n * 0.18, "#7d8a92", "#66737b");
      glass(g, x, n * 0.18 + 14, n / 2 - 12, n * 0.82 - 22, "#8d8a80", "#5e5a52");
    }
  },
  // the garage openings: translucent screen panels with fine vertical fins
  screen: (g, n) => {
    g.fillStyle = "#3a3633"; g.fillRect(0, 0, n, n);
    g.fillStyle = "#c9ccca"; g.fillRect(8, 8, n - 16, n - 16);
    g.fillStyle = "#aeb2b1";
    for (let x = 12; x < n - 8; x += 10) g.fillRect(x, 8, 3, n - 16);
    g.fillStyle = "#3a3633"; g.fillRect(0, n / 2 - 3, n, 6);
  },
};

export function buildLarrabee955({ THREE, origin = LARRABEE_955_CENTRE, rooftop = true, terrace = true } = {}) {
  const mat = (name, color, o = {}) => new THREE.MeshStandardMaterial({ name, color, roughness: 0.8, metalness: 0.05, ...o });
  const tex = {};
  for (const k of Object.keys(TEX)) tex[k] = canvasTexture(THREE, TEX[k]);
  const glassMat = (name, t, color) => mat(name, t ? 0xffffff : color, { map: t, roughness: 0.5, metalness: 0.15 });
  const M = {
    precast: mat("larrabee-precast", 0xd6d2ca, { roughness: 0.85 }),
    dark: mat("larrabee-dark-metal", 0x2f2b28, { roughness: 0.65, metalness: 0.15 }),
    window: glassMat("larrabee-windows", tex.window, 0x4a5762),
    bay: glassMat("larrabee-bay-glass", tex.bay, 0x45525d),
    storefront: glassMat("larrabee-storefront", tex.storefront, 0x6a6a62),
    screen: mat("larrabee-garage-screen", tex.screen ? 0xffffff : 0xbfc3c1, { map: tex.screen, roughness: 0.75, metalness: 0.1 }),
    roof: mat("larrabee-roof", 0x9c9b97, { roughness: 0.95 }),
    mech: mat("larrabee-rooftop-units", 0xb4b9bc, { roughness: 0.6, metalness: 0.2 }),
    canopy: mat("larrabee-canopy", 0xefeee9, { roughness: 0.7 }),
    pavers: mat("larrabee-terrace-pavers", 0xb8b0a2, { roughness: 0.9 }),
    green: mat("larrabee-planting", 0x5f7c3f, { roughness: 0.95 }),
  };

  // Static boxes, merged per material: [material, centre u, y, w, size u, y, w, yaw]
  const statics = new Map();
  const box = (m, u0, u1, y0, y1, w0, w1) => {
    if (!statics.has(m)) statics.set(m, []);
    statics.get(m).push([(u0 + u1) / 2, (y0 + y1) / 2, (w0 + w1) / 2, u1 - u0, y1 - y0, w1 - w0]);
  };
  // A box on a face: along s0..s1, up y0..y1, out d0..d1 (d > 0 outside the wall line)
  const fbox = (f, m, s0, s1, y0, y1, d0, d1) => {
    const a = [f.p0[0] + f.t[0] * s0 + f.n[0] * d0, f.p0[1] + f.t[1] * s0 + f.n[1] * d0];
    const b = [f.p0[0] + f.t[0] * s1 + f.n[0] * d1, f.p0[1] + f.t[1] * s1 + f.n[1] * d1];
    box(m, Math.min(a[0], b[0]), Math.max(a[0], b[0]), y0, y1, Math.min(a[1], b[1]), Math.max(a[1], b[1]));
  };
  // Instanced parts: [u, y, w, size along, size up, depth, yaw]
  const inst = new Map();
  const iput = (key, m, f, s, y, d, sa, sy, sd) => {
    if (!inst.has(key)) inst.set(key, { m, list: [] });
    const u = f.p0[0] + f.t[0] * s + f.n[0] * d, w = f.p0[1] + f.t[1] * s + f.n[1] * d;
    inst.get(key).list.push([u, y, w, sa, sy, sd, Math.atan2(f.n[0], f.n[1])]);
  };
  const floors = [0, 1, 2, 3, 4, 5].map((i) => GF + i * FL);

  // The cores: the ground floor behind its glass, the upper floors' dark plane (seen in the recessed bays)
  box(M.dark, 0.45, W - 0.45, -0.6, 5.6, 0.45, L - 0.45);
  box(M.dark, 0.6, W - 0.6, GF, 23.8, 0.6, L - 0.6);
  box(M.roof, 0.8, W - 0.8, 23.7, ROOF, 0.8, L - 0.8);
  box(M.dark, W - 0.6, W2 - 0.45, -0.55, 5.55, 0.47, LN - 0.45);
  box(M.dark, W - 0.7, W2 - 0.6, GF + 0.05, 23.75, 0.62, LN - 0.6);
  box(M.roof, W - 1.3, W2 - 0.8, 23.65, ROOF - 0.03, 0.82, LN - 0.8);

  for (const f of Object.values(FACES)) {
    const clip = (s0, s1, depth) => [f.c0 ? Math.max(s0, depth) : s0, f.c1 ? Math.min(s1, f.len - depth) : s1];
    const span = (s0, s1, depth, fn) => { const [a, b] = clip(s0, s1, depth); if (b - a > 0.01) fn(a, b); };
    const n = f.upper.length, COL = f.len / n;
    const out0 = f.c0 || f.inner || f === FACES.S2 ? 0 : 1, out1 = f.c1 ? 0 : 1;       // whether trim wraps each corner
    // ground floor: piers on a dark base, glass or screens between
    for (let k = 0; k <= n; k++) {
      if (f.ground[Math.min(k, n - 1)] === "-" && (k === 0 || f.ground[k - 1] === "-")) continue;
      const s0 = k === 0 ? 0 : k === n ? f.len - 0.9 : k * COL - 0.45, s1 = s0 + 0.9;
      span(s0, s1, 0.8, (a, b) => fbox(f, M.precast, a, b, -0.3, 5.4, -0.8, 0));
      const b0 = k === 0 ? -0.08 * out0 : s0 - 0.06, b1 = k === n ? f.len + 0.08 * out1 : s1 + 0.06;
      span(b0, b1, 0.7, (a, b) => fbox(f, M.dark, a, b, -0.4, 0.9, -0.7, 0.08));
    }
    for (let c = 0; c < n; c++) {
      const g = f.ground[c];
      if (g === "-") continue;
      span(c * COL + 0.35, (c + 1) * COL - 0.35, 0.85, (a, b) => fbox(f, g === "S" ? M.storefront : M.screen, a, b, -0.35, 5.45, -0.6, -0.3));
    }
    // upper floors: light precast sections, the dark bays between
    for (let c = 0; c < n;) {
      let e = c; while (e < n && f.upper[e] === f.upper[c]) e++;
      if (f.upper[c] === "L") {
        const s0 = c * COL, s1 = e * COL;
        span(s0, s1, 0.75, (a, b) => fbox(f, M.precast, a, b, 5.8, 23.9, -0.75, 0));
        // the band under the sixth floor, 6 cm short of the bays, wrapped round the corners
        const m0 = c === 0 ? -0.1 * out0 : s0 + 0.06, m1 = e === n ? f.len + 0.1 * out1 : s1 - 0.06;
        span(m0, m1, 0.8, (a, b) => fbox(f, M.dark, a, b, floors[4] - 0.15, floors[4] + 0.15, -0.8, 0.1));
      }
      c = e;
    }
    for (let c = 0; c < n; c++) {
      const s = (c + 0.5) * COL;
      for (let i = 0; i < 6; i++) {
        const y = floors[i];
        if (f.upper[c] === "L") {
          iput("window", M.window, f, s, y + 0.75 + 0.975, -0.09, 2.3, 1.95, 0.42);
          if (i === 4) {
            iput("panel", M.dark, f, s, (floors[4] + 0.05 + y + 0.85) / 2, -0.075, 2.4, y + 0.85 - floors[4] - 0.05, 0.25);
            iput("panel", M.dark, f, s, (y + 2.6 + floors[5] + 0.85) / 2, -0.075, 2.4, floors[5] + 0.85 - y - 2.6, 0.25);
          }
        } else {
          iput("bay", M.bay, f, s, y + 0.15 + 1.3, -0.6, 3.2, 2.6, 0.3);
        }
      }
    }
  }
  // the bands over the ground floor and the cornice, as rings
  const outline = (o) => [[-o, -o], [W2 + o, -o], [W2 + o, LN + o], [W + o, LN + o], [W + o, L + o], [-o, L + o]].map(([u, w]) => new THREE.Vector2(u, -w));
  const ring = (m, out, inn, y0, y1) => {
    const sh = new THREE.Shape(outline(out));
    sh.holes.push(new THREE.Path(outline(-inn).reverse()));
    const g = new THREE.ExtrudeGeometry(sh, { depth: y1 - y0, bevelEnabled: false });
    g.rotateX(-Math.PI / 2); g.translate(0, y0, 0);
    return [m, g];
  };
  const rings = [ring(M.dark, 0.12, 0.9, 5.3, 5.9), ring(M.dark, 0.45, 0.9, 23.6, TOP)];

  // the bay on the south wall, with its own bands and cornice
  box(M.precast, BUMP.u0, BUMP.u1, -0.3, 23.85, L - 0.2, BUMP.w);
  box(M.dark, BUMP.u0 - 0.12, BUMP.u1 + 0.12, 5.34, 5.86, L - 0.1, BUMP.w + 0.12);
  box(M.dark, BUMP.u0 - 0.1, BUMP.u1 + 0.1, floors[4] - 0.13, floors[4] + 0.13, L - 0.1, BUMP.w + 0.1);
  box(M.dark, BUMP.u0 - 0.45, BUMP.u1 + 0.45, 23.64, TOP - 0.04, L + 0.1, BUMP.w + 0.45);
  const south = { p0: [BUMP.u0, BUMP.w], t: [1, 0], n: [0, 1] };
  for (let i = 0; i < 6; i++) for (const k of [0.25, 0.75]) iput("window", M.window, south, k * (BUMP.u1 - BUMP.u0), floors[i] + 1.725, -0.09, 2.3, 1.95, 0.42);

  // the entrance canopy over Larrabee columns 3-4
  fbox(FACES.W, M.canopy, 7.6, 14.0, 4.15, 4.45, -0.4, 2.4);
  fbox(FACES.W, M.dark, 7.55, 14.05, 4.05, 4.55, 2.35, 2.55);

  // the three-storey part on Oak: a terrace behind a parapet and rail on its roof
  box(M.precast, W2 - 0.3, T3.u, -0.3, T3.y - 0.1, T3.w0, T3.w1);
  box(M.pavers, W2 - 0.2, T3.u - 0.3, T3.y - 0.2, T3.y + 0.05, T3.w0 + 0.3, T3.w1 - 0.3);
  // the podium: solid blocks behind its walls, each top at its own height under the pavers
  box(M.precast, W - 0.25, POD.u, -0.3, 5.5, POD.wLoad, POD.w1);
  box(M.precast, W2 - 0.25, POD.uLoad, -0.32, 5.46, POD.wTr, POD.wLoad + 0.2);
  box(M.precast, W - 0.27, W2, -0.34, 5.42, LN - 0.2, POD.wLoad + 0.3);
  box(M.precast, T3.u - 0.3, POD.uTr, -0.36, 5.44, T3.w0 + 0.02, POD.wTr + 0.2);
  // the terrace's paving, in strips that meet edge to edge
  const pave = (u0, u1, w0, w1) => box(M.pavers, u0, u1, 5.35, 5.75, w0, w1);
  pave(W - 0.2, POD.u - 0.35, POD.wLoad + 0.4, POD.w1 - 0.35);
  pave(W - 0.2, POD.uLoad - 0.35, LN - 0.2, POD.wLoad + 0.4);
  pave(T3.u - 0.1, POD.uLoad - 0.35, POD.wTr + 0.35, LN - 0.2);
  pave(T3.u - 0.1, POD.uTr - 0.35, T3.w0 + 0.35, POD.wTr + 0.35);
  // parapets 6 cm proud of the walls, each with a low dark rail
  const parapet = (u0, u1, w0, w1, y = 5.3) => {
    box(M.precast, u0, u1, y, y + 1.0, w0, w1);
    const du = u1 - u0 < w1 - w0 ? (u1 - u0) / 2 - 0.05 : 0.05, dw = u1 - u0 < w1 - w0 ? 0.05 : (w1 - w0) / 2 - 0.05;
    box(M.dark, u0 + du, u1 - du, y + 0.9, y + 1.45, w0 + dw, w1 - dw);
  };
  parapet(POD.u - 0.34, POD.u + 0.06, POD.wLoad - 0.06, POD.w1 + 0.06);
  parapet(W + 0.2, POD.u - 0.34, POD.w1 - 0.34, POD.w1 + 0.06);
  parapet(POD.uLoad - 0.34, POD.uLoad + 0.06, POD.wTr - 0.06, POD.wLoad + 0.34);
  parapet(POD.uTr - 0.34, POD.uLoad - 0.34, POD.wTr - 0.06, POD.wTr + 0.34);
  parapet(POD.uTr - 0.34, POD.uTr + 0.06, T3.w0 - 0.06, POD.wTr - 0.06);
  parapet(T3.u, POD.uTr - 0.34, T3.w0 - 0.06, T3.w0 + 0.34);
  parapet(T3.u - 0.34, T3.u + 0.06, T3.w0 - 0.06, T3.w1 + 0.06, T3.y - 0.45);
  parapet(W2 + 0.1, T3.u - 0.34, T3.w0 - 0.06, T3.w0 + 0.34, T3.y - 0.45);
  parapet(W2 + 0.1, T3.u - 0.34, T3.w1 - 0.34, T3.w1 + 0.06, T3.y - 0.45);
  box(M.dark, W2 + 0.15, T3.u + 0.1, 5.32, 5.88, T3.w0 - 0.1, T3.w0 + 0.2);                // the band over the ground floor, on Oak
  // the three-storey part's windows on its second and third floors: four pairs to the alley, one on Oak
  const side = { p0: [T3.u, T3.w0], t: [0, 1], n: [1, 0] }, oak = { p0: [W2, T3.w0], t: [1, 0], n: [0, -1] };
  for (const y of [floors[0], floors[1]]) {
    for (let k = 0; k < 4; k++) iput("window", M.window, side, (k + 0.5) * (T3.w1 - T3.w0) / 4, y + 1.725, -0.09, 2.3, 1.95, 0.42);
    iput("window", M.window, oak, (T3.u - W2) / 2, y + 1.725, -0.09, 2.3, 1.95, 0.42);
  }
  // on the alley: the garage door, the loading door and the louvers
  box(M.mech, POD.u - 0.2, POD.u + 0.04, -0.3, 2.45, 51.6, 57.7);
  box(M.mech, POD.uLoad - 0.2, POD.uLoad + 0.04, -0.3, 3.9, 12.4, 16.1);
  for (const [w0, w1, y0, y1] of [[47.8, 50.6, 2.0, 3.9], [22.9, 25.2, 2.8, 3.8], [19.1, 21.6, 2.8, 3.8]]) box(M.dark, POD.u - 0.2, POD.u + 0.05, y0, y1, w0, w1);
  // the transformer in its corner, behind a metal fence
  box(M.mech, 34.9, 37.3, -0.3, 1.5, 2.4, 4.6);
  box(M.dark, POD.u - 0.2, POD.u - 0.12, -0.3, 1.6, T3.w0, POD.wTr - 0.1);
  box(M.dark, POD.uTr + 0.1, POD.u - 0.2, -0.3, 1.6, T3.w0, T3.w0 + 0.08);
  if (terrace) {
    const rnd = mulberry32(0x955a), pots = [];
    for (let k = 0; pots.length < 7 && k < 200; k++) {
      const u = W + 2.5 + rnd() * (POD.u - W - 5), w = POD.wLoad + 3 + rnd() * (POD.w1 - POD.wLoad - 6), lu = 1.2 + rnd() * 2.4, lw = 1.2 + rnd() * 2.4;
      if (pots.some((p) => Math.abs(p[0] - u) < (p[3] + lu) / 2 + 2 && Math.abs(p[2] - w) < (p[5] + lw) / 2 + 2)) continue;
      pots.push([u, 6.0, w, lu, 0.7, lw, 0]);
    }
    inst.set("planters", { m: M.precast, list: pots });
    inst.set("plants", { m: M.green, list: pots.map(([u, , w, lu, , lw]) => [u, 6.45, w, lu - 0.3, 0.4, lw - 0.3, 0]) });
  }

  // the roof: two stair and elevator overruns, rooftop units
  box(M.precast, 8, 14.5, 23.9, 27.6, 3, 11);
  box(M.precast, 8, 12, 23.9, 27.0, 47, 52);
  if (rooftop) {
    const rnd = mulberry32(0x0955), units = [];
    for (let k = 0; units.length < 10 && k < 300; k++) {
      const lu = 1.6 + rnd() * 1.4, lw = 2 + rnd() * 1.5, h = 1.2 + rnd() * 0.6;
      const u = 2.5 + lu / 2 + rnd() * (W - 5 - lu), w = 3 + rnd() * (L - 6);
      if ((w > 1 && w < 13 && u > 6 && u < 16.5) || (w > 45 && w < 54 && u > 6 && u < 14)) continue;
      if (units.some((p) => Math.abs(p[0] - u) < (p[3] + lu) / 2 + 1.5 && Math.abs(p[2] - w) < (p[5] + lw) / 2 + 1.5)) continue;
      units.push([u, ROOF - 0.1 + h / 2, w, lu, h, lw, 0]);
    }
    inst.set("rooftop-units", { m: M.mech, list: units });
  }

  // Build the meshes
  const inner = new THREE.Group();
  const counts = { triangles: 0, instances: 0 };
  const used = new Set();
  const unit = new THREE.BoxGeometry(1, 1, 1).toNonIndexed();
  const mtx = new THREE.Matrix4(), q = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0);
  const merged = new Map();
  for (const [m, list] of statics) {
    const pos = [], nor = [], uv = [];
    for (const [u, y, w, su, sy, sw] of list) {
      const g = unit.clone();
      g.applyMatrix4(mtx.compose(new THREE.Vector3(u, y, w), q.identity(), new THREE.Vector3(su, sy, sw)));
      pos.push(...g.attributes.position.array); nor.push(...g.attributes.normal.array); uv.push(...g.attributes.uv.array);
    }
    merged.set(m, [{ pos, nor, uv }]);
  }
  for (const [m, g] of rings) {
    const ng = g.index ? g.toNonIndexed() : g;
    if (!merged.has(m)) merged.set(m, []);
    merged.get(m).push({ pos: [...ng.attributes.position.array], nor: [...ng.attributes.normal.array], uv: [...ng.attributes.uv.array] });
  }
  for (const [m, parts] of merged) {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(parts.flatMap((p) => p.pos), 3));
    g.setAttribute("normal", new THREE.Float32BufferAttribute(parts.flatMap((p) => p.nor), 3));
    g.setAttribute("uv", new THREE.Float32BufferAttribute(parts.flatMap((p) => p.uv), 2));
    const mesh = new THREE.Mesh(g, m);
    mesh.name = m.name;
    inner.add(mesh); used.add(m);
    counts.triangles += g.attributes.position.count / 3;
  }
  const boxGeo = new THREE.BoxGeometry(1, 1, 1);
  for (const [key, { m, list }] of inst) {
    if (!list.length) continue;
    const im = new THREE.InstancedMesh(boxGeo, m, list.length);
    im.name = `larrabee-${key}`;
    list.forEach(([u, y, w, sa, sy, sd, yaw], i) => {
      im.setMatrixAt(i, mtx.compose(new THREE.Vector3(u, y, w), q.setFromAxisAngle(up, yaw), new THREE.Vector3(sa, sy, sd)));
    });
    im.instanceMatrix.needsUpdate = true;
    im.computeBoundingSphere?.();
    inner.add(im); used.add(m);
    counts.triangles += 12 * list.length; counts.instances += list.length;
  }
  inner.rotation.y = YAW;
  inner.position.set(ANCHOR[0], 0, ANCHOR[1]);

  counts.triangles = Math.round(counts.triangles);
  counts.materials = used.size;
  const group = new THREE.Group();
  group.name = "larrabee-955";
  const [ox, oz] = shift(origin);
  group.position.set(ox, 0, oz);
  group.add(inner);
  group.userData.counts = counts;
  return group;
}

// The building and its podium, with the canopy, one ring of [x, z] local metres round origin, 1 m out: clears the city
// layer's buildings and trees
export function larrabee955Site(origin = LARRABEE_955_CENTRE) {
  const [ox, oz] = shift(origin);
  return [[-1, -1], [POD.u + 1, -1], [POD.u + 1, POD.w1 + 1], [-1, POD.w1 + 1],
    [-1, 15], [-3.5, 15], [-3.5, 6.6], [-1, 6.6]].map(([u, w]) => { const [x, z] = toLocal(u, w); return [x + ox, z + oz]; });
}

// The seven-storey part and the podium with the three-storey part as flat closed rings [x, z, x, z, ...] of local metres round
// origin, so the map can hide the basemap's own building there
export function larrabee955BuildingFootprints(origin = LARRABEE_955_CENTRE) {
  const [ox, oz] = shift(origin);
  const BAR = [[0, 0], [W2, 0], [W2, LN], [W, LN], [W, L], [0, L]];
  const WING = [[W2, T3.w0], [POD.uTr, T3.w0], [POD.uTr, POD.wTr], [POD.uLoad, POD.wTr], [POD.uLoad, POD.wLoad], [POD.u, POD.wLoad],
    [POD.u, POD.w1], [W, POD.w1], [W, LN], [W2, LN]];
  return [BAR, WING].map((r) => [...r, r[0]].flatMap(([u, w]) => { const [x, z] = toLocal(u, w); return [x + ox, z + oz]; }));
}
