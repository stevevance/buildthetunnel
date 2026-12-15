/*
 * 955 N. Larrabee St (547 W Oak St), the new mixed-income apartment building on the last vacant Cabrini-Green land at
 * Oak and Larrabee, as it will look when finished (building permit 101036007, issued 2026-03-18; under construction).
 * Seven storeys, 79 ft (24.1 m), 78 flats (54 affordable) over a 39-space ground-floor garage; concrete on piles.
 * Brinshore Development and The Michaels Organization for the Chicago Housing Authority; architect Pappageorge Haymes
 * Partners (Chicago YIMBY's captions). Made for Chicago Cityscape's Real-Time Development Map; standalone, not in the film.
 * Drawn: the seven-storey bar along Larrabee with its short end on Oak, in light grey precast with punched paired
 * windows, two full-height dark recessed bays on Larrabee and one on Oak (floor-to-ceiling glass with Juliet rails), a
 * dark band over the ground floor and another under the sixth floor, dark panels between the windows of the top two
 * floors, the dark metal cornice; the ground floor of light piers on a dark base with lobby, community room and
 * fitness glazing at the Oak end, the entrance canopy, and screened garage openings; a one-storey garage wing behind
 * the bar along Oak with the second-floor terrace on its roof (pavers and planters), its garage door on Oak; the
 * flat roof with two stair/elevator overruns and rooftop units.
 *
 * NOT DRAWN: streets, sidewalks and parkway trees, neighbouring buildings, the rest of the CHA land (the Oak St strip
 * east of the garage wing and the Larrabee strip south of the bar stay empty). No surface parking (the design has none,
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
 *   - Height 24.1 m (79 ft) to the roof: the building permit.
 * FROM THE DESIGN (Pappageorge Haymes renderings, 2024-2025, via Chicago YIMBY; model-library/larrabee-955/larrabee-955.md)
 *   - A rectangular bar, 16 window columns on Larrabee and 6 on Oak; the corner and the lobby at Oak and Larrabee.
 *   - Facade pattern: light precast with paired windows; dark recessed bays at Larrabee columns 3-4 and 13-14 and Oak
 *     columns 3-4; dark bands over the ground floor and under the sixth floor; dark panels on the top two floors;
 *     dark cornice; ground floor all glazed between light piers with a dark base; canopy over columns 3-4 on Larrabee.
 *   - A second-floor terrace on top of the garage (YIMBY's text), so the garage reaches beyond the bar.
 * ASSUMED
 *   - Column pitch 3.6 m, so the bar is 57.6 m along Larrabee and 21.6 m on Oak (the renderings' proportions against
 *     the 24.1 m height). Ground floor 5.5 m, six floors of 3.1 m to the 24.1 m roof.
 *   - Parapet and cornice to 25.0 m (0.9 m above the roof), projecting 0.45 m. Overruns to 27.6 and 27.0 m; rooftop
 *     units 1.2-1.8 m (sizes and places from a seed).
 *   - The garage wing: 14 m east of the bar and 36 m south from Oak (1 storey, walls to 6.6 m), set 0.3 m back from
 *     Oak; garage door on Oak. No site plan was read (the rezoning's plans, O2026-0028726, could not be opened here).
 *   - Window sizes: 2.3 x 1.95 m punched, 3.2 x 2.6 m in the dark bays; terrace planters from a seed.
 *
 * Sources: model-library/larrabee-955/larrabee-955.md. Counts are on the group as userData.counts (and in model-library/larrabee-955/stills/
 * larrabee-955.json): 6,244 triangles (378 instances), 11 materials, four 256 px canvas textures. Options: `rooftop`
 * and `terrace` (both on).
 * Lint: `node tools/scene-lint.mjs --query devmap-models=larrabee-955 --station larrabee-955` (no issues).
 */
export const LARRABEE_955_CENTRE = [-87.64276, 41.90008];
// [west, south, east, north]: the bar, the garage wing and the canopy
export const LARRABEE_955_BBOX = [-87.64301, 41.8998, -87.64251, 41.90036];

const KZ = 111070;
const CORNER = [-87.642972, 41.900339]; // north-west corner of parcel 17-04-324-001 (Oak and Larrabee)
const YAW = Math.atan(0.0275); // the Larrabee lot line runs 1.6 degrees east of south
const INSET = 0.3;
const COL = 3.6, W = 6 * COL, L = 16 * COL; // the bar: u 0..W (east), w 0..L (south)
const GF = 5.5, FL = 3.1, ROOF = GF + 6 * FL, TOP = 25.0;
const PU1 = W + 14, PW1 = 36; // the garage wing: u W..PU1, w 0.3..PW1
const FACES = {
  W: { p0: [0, 0], t: [0, 1], n: [-1, 0], len: L, upper: "LLDDLLLLLLLLDDLL", ground: "SSSSSSGGGGGGGGGG", corner: true },
  N: { p0: [0, 0], t: [1, 0], n: [0, -1], len: W, upper: "LLDDLL", ground: "SSSSGG", corner: false },
  E: { p0: [W, 0], t: [0, 1], n: [1, 0], len: L, upper: "LLLLLLLLLLLLLLLL", ground: "----------GGGGGG", corner: true },
  S: { p0: [0, L], t: [1, 0], n: [0, 1], len: W, upper: "LLLLLL", ground: "GGGGGG", corner: false },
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

  for (const f of Object.values(FACES)) {
    // on the Oak and south faces, stop each layer where the Larrabee and east faces' layer of the same depth ends
    const clip = (s0, s1, depth) => (f.corner ? [s0, s1] : [Math.max(s0, depth), Math.min(s1, f.len - depth)]);
    const span = (s0, s1, depth, fn) => { const [a, b] = clip(s0, s1, depth); if (b - a > 0.01) fn(a, b); };
    const n = f.upper.length;
    // ground floor: piers on a dark base, glass or screens between
    for (let k = 0; k <= n; k++) {
      if (f.ground[Math.min(k, n - 1)] === "-" && (k === 0 || f.ground[k - 1] === "-")) continue;
      const s0 = k === 0 ? 0 : k === n ? f.len - 0.9 : k * COL - 0.45, s1 = s0 + 0.9;
      span(s0, s1, 0.8, (a, b) => fbox(f, M.precast, a, b, -0.3, 5.4, -0.8, 0));
      const b0 = k === 0 ? (f.corner ? -0.08 : 0) : s0 - 0.06, b1 = k === n ? (f.corner ? f.len + 0.08 : f.len) : s1 + 0.06;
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
        const m0 = c === 0 ? (f.corner ? -0.1 : 0) : s0 + 0.06, m1 = e === n ? (f.corner ? f.len + 0.1 : f.len) : s1 - 0.06;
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
  const ring = (m, out, inn, y0, y1, u0, u1, w0, w1) => {
    const sh = new THREE.Shape([[u0 - out, w0 - out], [u1 + out, w0 - out], [u1 + out, w1 + out], [u0 - out, w1 + out]].map(([u, w]) => new THREE.Vector2(u, -w)));
    sh.holes.push(new THREE.Path([[u0 + inn, w0 + inn], [u0 + inn, w1 - inn], [u1 - inn, w1 - inn], [u1 - inn, w0 + inn]].map(([u, w]) => new THREE.Vector2(u, -w))));
    const g = new THREE.ExtrudeGeometry(sh, { depth: y1 - y0, bevelEnabled: false });
    g.rotateX(-Math.PI / 2); g.translate(0, y0, 0);
    return [m, g];
  };
  const rings = [ring(M.dark, 0.12, 0.9, 5.3, 5.9, 0, W, 0, L), ring(M.dark, 0.45, 0.9, 23.6, TOP, 0, W, 0, L)];

  // the entrance canopy over Larrabee columns 3-4
  fbox(FACES.W, M.canopy, 7.6, 14.0, 4.15, 4.45, -0.4, 2.4);
  fbox(FACES.W, M.dark, 7.55, 14.05, 4.05, 4.55, 2.35, 2.55);

  // the garage wing behind the bar on Oak: walls, a dark interior, the terrace on its roof
  box(M.precast, W - 0.25, PU1 - 0.4, -0.3, 6.6, 0.3, 0.7);
  box(M.precast, PU1 - 0.4, PU1, -0.3, 6.6, 0.3, PW1);
  box(M.precast, W - 0.25, PU1 - 0.4, -0.3, 6.6, PW1 - 0.4, PW1);
  box(M.dark, W - 0.45, PU1 - 0.2, -0.6, 5.6, 0.5, PW1 - 0.2);
  box(M.pavers, W - 0.2, PU1 - 0.3, 5.45, 5.75, 0.6, PW1 - 0.3);
  box(M.dark, W + 1.5, W + 7.0, -0.45, 4.2, 0.2, 0.5); // the garage door on Oak
  const wing = {
    N: { p0: [0, 0.3], t: [1, 0], n: [0, -1] },
    E: { p0: [PU1, 0], t: [0, 1], n: [1, 0] },
    S: { p0: [0, PW1], t: [1, 0], n: [0, 1] },
  };
  for (const s of [W + 9.2, W + 12.2]) iput("wing-screen", M.screen, wing.N, s, 2.6, -0.01, 2.6, 3.6, 0.2);
  for (let s = 2.4; s < PW1 - 1.5; s += 3.6) iput("wing-screen", M.screen, wing.E, s, 2.6, -0.01, 2.6, 3.6, 0.2);
  for (const s of [W + 2.4, W + 6.0, W + 9.6]) iput("wing-screen", M.screen, wing.S, s, 2.6, -0.01, 2.6, 3.6, 0.2);
  if (terrace) {
    const rnd = mulberry32(0x955a), pots = [];
    for (let k = 0; pots.length < 7 && k < 200; k++) {
      const u = W + 2.5 + rnd() * (PU1 - W - 5), w = 3 + rnd() * (PW1 - 6), lu = 1.2 + rnd() * 2.4, lw = 1.2 + rnd() * 2.4;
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

// The bar and the garage wing, with the canopy, one ring of [x, z] local metres round origin, 1 m out: clears the city
// layer's buildings and trees
export function larrabee955Site(origin = LARRABEE_955_CENTRE) {
  const [ox, oz] = shift(origin);
  return [[-1, -1], [PU1 + 1, -1], [PU1 + 1, PW1 + 1], [W + 1, PW1 + 1], [W + 1, L + 1], [-1, L + 1],
    [-1, 15], [-3.5, 15], [-3.5, 6.6], [-1, 6.6]].map(([u, w]) => { const [x, z] = toLocal(u, w); return [x + ox, z + oz]; });
}

// The seven-storey bar and the one-storey garage wing as flat closed rings [x, z, x, z, ...] of local metres round
// origin, so the map can hide the basemap's own building there
export function larrabee955BuildingFootprints(origin = LARRABEE_955_CENTRE) {
  const [ox, oz] = shift(origin);
  const BAR = [[0, 0], [W, 0], [W, L], [0, L]], WING = [[W, 0.3], [PU1, 0.3], [PU1, PW1], [W, PW1]];
  return [BAR, WING].map((r) => [...r, r[0]].flatMap(([u, w]) => { const [x, z] = toLocal(u, w); return [x + ox, z + oz]; }));
}
