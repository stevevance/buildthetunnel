/*
 * Outer Drive East, 400 E Randolph St, Chicago (1963), as it stands today, with its garage podium, terrace and pool dome. Exterior only.
 *
 * Measured: outlines and balcony places (OpenStreetMap ways 95486950, 1178488621, 1178492900 and 144697863); heights above Upper Randolph St, 190.9 m NAVD88
 * (2022 LiDAR): slab roof 96.5 m, north wing 91.2, penthouse 100.5, crown deck 107.7, shaft 111.1, side wings 10.5, terrace 5.8, dome top 15.5; roof plans (county aerial).
 * Counted from photos: on the south face six single balcony stacks and four in the middle, six window strips, ten white piers and two end piers, and five tall
 * fins; 32 storeys of balconies, 2.71 m each.
 * Scaled from photos: pier and strip widths, top band, stone boxes over and under the balconies, end wall panels.
 * Assumed: north face and wing pattern between the mapped balconies, recess depths, lobby, planting, dome panes. The two garage decks lie 0.1 to 0.2 m below
 * the street and are drawn just above it.
 * Left out: cars, signs, people, street trees, sidewalks and the neighbors.
 *
 * About 23,000 triangles, 28 materials. Sources: outer-drive-east.md.
 */
export const OUTER_DRIVE_EAST_CENTRE = [-87.6165, 41.8849];
export const OUTER_DRIVE_EAST_BBOX = [-87.617248, 41.884612, -87.615868, 41.885326];   // west, south, east, north

const M_LAT = 111070, TURN = 0.0165, MID = [-0.7, 15.3];   // the building's grid: its turn, and the slab's middle in metres from the centre
/* OpenStreetMap's outlines, in metres east and south of OUTER_DRIVE_EAST_CENTRE: the building, the dome, the tower part, the entrance canopy. */
const RINGS = [
  [[-51.94,25.41],[-52.27,6.24],[-51.11,6.22],[-51.13,5],[-47.66,4.94],[-47.65,6.11],[-38.99,5.95],[-39.01,4.62],[-33.81,4.53],[-33.79,6.01],[-29.97,5.94],[-15.85,5.68],[-16.67,-42.26],[-6.16,-42.44],[-6.23,-46.57],[-1.48,-46.64],[2.25,-46.69],[2.38,-42.66],[5.55,-42.72],[5.48,-46.73],[7.31,-46.76],[15.86,-46.88],[16.38,-21.2],[9.71,-21.09],[9.79,-14.22],[9.95,-5],[9.98,-3.6],[10.18,5.46],[15.46,5.38],[31.63,5.1],[31.61,3.89],[37,3.8],[37.02,4.92],[45.22,4.78],[45.19,3.63],[48.8,3.57],[48.81,4.82],[50.17,4.8],[50.5,24.59],[49.34,24.61],[49.37,26.26],[45.66,26.32],[45.62,24.55],[37.18,24.68],[37.21,26.63],[31.96,26.72],[31.92,24.78],[23.81,24.91],[23.84,26.65],[19.67,26.72],[19.64,25.06],[15.83,25.12],[14.4,25.15],[11.34,25.2],[11.37,27.15],[6.57,27.22],[6.54,25.22],[4.65,25.26],[4.67,26.91],[0.41,26.98],[0.38,25.04],[-2.27,25.08],[-2.24,26.96],[-6.07,27.02],[-6.11,24.97],[-8.74,25.01],[-8.7,26.98],[-12.48,27.03],[-12.51,24.99],[-16.05,25.05],[-18.08,25.08],[-33.43,25.34],[-33.4,27.42],[-38.53,27.5],[-38.57,25.19],[-47.08,25.34],[-47.05,27.53],[-50.77,27.6],[-50.81,25.4]],   // way 95486950
  [[-47.9,-45.88],[-44.19,-45.73],[-41.38,-44.74],[-40.1,-43.96],[-39.13,-43.36],[-37.37,-41.76],[-35.65,-39.46],[-34.35,-36.48],[-33.81,-33.24],[-34,-30.36],[-34.69,-27.83],[-35.98,-25.32],[-37.63,-23.26],[-39.71,-21.53],[-42.52,-20.07],[-44.26,-19.63],[-45.34,-19.35],[-48.26,-19.25],[-51.04,-19.75],[-53.31,-20.65],[-55.61,-22.1],[-57.67,-24.12],[-59.31,-26.62],[-60.34,-29.42],[-60.73,-32.34],[-60.43,-35.49],[-59.38,-38.52],[-57.73,-41.11],[-55.72,-43.11],[-53.29,-44.67],[-50.61,-45.66]],   // way 144697863
  [[-10.62,-40.23],[-10.6,-39.33],[-12.17,-39.3],[-12.11,-35.64],[-10.63,-35.68],[-10.48,-27.71],[-12.32,-27.67],[-12.22,-22.77],[-10.86,-22.79],[-10.69,-13.84],[-12.56,-13.81],[-12.35,-2.93],[-10.71,-2.97],[-10.55,5.58],[-15.85,5.68],[-29.97,5.94],[-33.79,6.01],[-33.81,4.53],[-39.01,4.62],[-38.99,5.95],[-47.65,6.11],[-47.66,4.94],[-51.13,5],[-51.11,6.22],[-52.27,6.24],[-51.94,25.41],[-50.81,25.4],[-50.77,27.6],[-47.05,27.53],[-47.08,25.34],[-38.57,25.19],[-38.53,27.5],[-33.4,27.42],[-33.43,25.34],[-18.08,25.08],[-16.05,25.05],[-12.51,24.99],[-12.48,27.03],[-8.7,26.98],[-8.74,25.01],[-6.11,24.97],[-6.07,27.02],[-2.24,26.96],[-2.27,25.08],[0.38,25.04],[0.41,26.98],[4.67,26.91],[4.65,25.26],[6.54,25.22],[6.57,27.22],[11.37,27.15],[11.34,25.2],[14.4,25.15],[15.83,25.12],[19.64,25.06],[19.67,26.72],[23.84,26.65],[23.81,24.91],[31.92,24.78],[31.96,26.72],[37.21,26.63],[37.18,24.68],[45.62,24.55],[45.66,26.32],[49.37,26.26],[49.34,24.61],[50.5,24.59],[50.17,4.8],[48.81,4.82],[48.8,3.57],[45.19,3.63],[45.22,4.78],[37.02,4.92],[37,3.8],[31.61,3.89],[31.63,5.1],[15.46,5.38],[10.18,5.46],[7.7,5.51],[7.54,-3.57],[9.98,-3.6],[9.95,-5],[9.79,-14.22],[7.59,-14.18],[7.44,-22.59],[9.57,-22.64],[9.47,-28.02],[7.44,-27.98],[7.3,-36.02],[8.96,-36.04],[8.89,-39.83],[7.24,-39.8],[7.22,-40.56]],   // way 1178488621
  [[-16.05,25.05],[-16.05,30.87],[14.4,30.53],[14.4,25.15],[11.34,25.2],[11.37,27.15],[6.57,27.22],[6.54,25.22],[4.65,25.26],[4.67,26.91],[0.41,26.98],[0.38,25.04],[-2.27,25.08],[-2.24,26.96],[-6.07,27.02],[-6.11,24.97],[-8.74,25.01],[-8.33,27.03],[-12.48,27.03],[-12.51,24.99]]   // way 1178492900
];

/* The outlines this model replaces, as closed rings of local metres round origin. */
export function outerDriveEastFootprints(origin = OUTER_DRIVE_EAST_CENTRE) {
  const C = OUTER_DRIVE_EAST_CENTRE, k = 111320 * Math.cos(origin[1] * Math.PI / 180), kc = 111320 * Math.cos(C[1] * Math.PI / 180);
  return RINGS.map((r) => [...r, r[0]].flatMap(([x, z]) => [(C[0] + x / kc - origin[0]) * k, (origin[1] - C[1]) * M_LAT + z]));
}

export function buildOuterDriveEast({ THREE, origin = OUTER_DRIVE_EAST_CENTRE } = {}) {
  /* ---------- textures and materials ---------- */
  /* A repeatable random number from 0 to 1. */
  const hash = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
  const tone = (c, t) => "rgb(" + c.map((v) => Math.max(0, Math.min(255, Math.round(v + t)))).join() + ")";
  /* A canvas texture painted by paint(context, width, height). */
  const canvas = (w, h, paint) => {
    const c = document.createElement("canvas"); c.width = w; c.height = h; paint(c.getContext("2d"), w, h);
    const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
  };
  /* Panels, each a slightly different shade, with thin joints. */
  const blocks = (base, spread, rows, cols, joint) => canvas(512, 512, (g, w, h) => {
    const bh = h / rows, bw = w / cols;
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) { g.fillStyle = tone(base, (hash(r * 31 + c) - 0.5) * spread); g.fillRect(c * bw, r * bh, bw + 1, bh + 1); }
    g.fillStyle = joint; for (let r = 0; r < rows; r++) g.fillRect(0, r * bh, w, 2); for (let c = 0; c < cols; c++) g.fillRect(c * bw, 0, 2, h);
  });
  const speck = (base, a, b, n = 2600) => canvas(256, 256, (g, w) => { g.fillStyle = base; g.fillRect(0, 0, w, w); for (let i = 0; i < n; i++) { g.fillStyle = i % 2 ? a : b; g.fillRect(hash(i) * w, hash(i + 0.4) * w, 4, 4); } });
  /* A window strip, eight storeys tall: on each side of the slim pier a two-pane window in a pale frame, over a charcoal panel. */
  const strip = canvas(512, 1024, (g) => { for (let r = 0; r < 8; r++) for (let c = 0; c < 2; c++) {
    const n = r * 2 + c, x = c * 256, y = r * 128, t = (hash(n) - 0.5) * 20; g.fillStyle = tone([104, 104, 108], t * 0.4); g.fillRect(x, y, 256, 128);
    g.fillStyle = "#d9d8d2"; g.fillRect(x + 34, y + 10, 188, 74);
    for (let p = 0; p < 2; p++) { g.fillStyle = tone([108, 122, 138], t); g.fillRect(x + 41 + p * 91, y + 17, 83, 60); if (hash(n * 3 + p) < 0.35) { g.fillStyle = tone([206, 202, 190], t); g.fillRect(x + 41 + p * 91, y + 17, 83, 14 + hash(n + p * 7) * 36); } }
  } });
  /* The glass wall behind a balcony: sliding doors, some with curtains. */
  const doors = canvas(512, 1024, (g) => { for (let r = 0; r < 8; r++) for (let c = 0; c < 4; c++) {
    const n = r * 4 + c, x = c * 128, y = r * 128, t = (hash(n + 50) - 0.5) * 18; g.fillStyle = "#6c6f73"; g.fillRect(x, y, 128, 128); g.fillStyle = tone([84, 96, 110], t); g.fillRect(x + 5, y + 14, 118, 108);
    if (hash(n + 9) < 0.3) { g.fillStyle = tone([176, 172, 162], t); g.fillRect(x + 5, y + 14, 50, 108); }
  } });
  /* Rough stone: irregular pale and dark flecks. */
  const rough = canvas(256, 256, (g, w) => { g.fillStyle = "#c2b294"; g.fillRect(0, 0, w, w); for (let i = 0; i < 260; i++) { g.fillStyle = i % 2 ? "rgba(112,96,70,0.32)" : "rgba(232,220,192,0.4)"; g.beginPath(); g.ellipse(hash(i) * w, hash(i + 0.4) * w, 5 + hash(i + 0.7) * 16, 3 + hash(i + 0.2) * 6, hash(i + 0.9) * 3, 0, 7); g.fill(); } });
  /* A railing: slim bars, painted so they blur with distance instead of flickering. */
  const rail = canvas(256, 64, (g) => { g.fillStyle = "#7d848a"; g.fillRect(0, 0, 256, 64); g.fillStyle = "#555a60"; for (let i = 0; i < 16; i++) g.fillRect(i * 16, 0, 5, 64); g.fillRect(0, 0, 256, 8); g.fillRect(0, 56, 256, 8); });
  /* The penthouse roof: white ribs with light weathering. */
  const ribs = canvas(256, 256, (g) => { g.fillStyle = "#efeeea"; g.fillRect(0, 0, 256, 256); g.fillStyle = "#cfcdc6"; for (let i = 0; i < 4; i++) g.fillRect(i * 64, 0, 14, 256); for (let i = 0; i < 26; i++) { g.fillStyle = "rgba(150,140,122,0.13)"; g.fillRect(hash(i) * 250, hash(i + 0.3) * 200, 4 + hash(i + 0.8) * 10, 60); } });
  const lobby = canvas(512, 256, (g) => { g.fillStyle = "#5e6a75"; g.fillRect(0, 0, 512, 256); g.fillStyle = "#7f8f9c"; for (let i = 0; i < 4; i++) g.fillRect(i * 128 + 8, 8, 112, 90); g.fillStyle = "#c9c8c2"; for (let i = 0; i < 4; i++) g.fillRect(i * 128, 0, 7, 256); g.fillRect(0, 104, 512, 9); });
  const mat = (o) => new THREE.MeshStandardMaterial({ roughness: 0.88, metalness: 0, ...o });
  const M = {
    white: mat({ map: blocks([246, 244, 238], 5, 4, 1, "rgba(150,148,140,0.22)") }), pale: mat({ color: "#e4e0d5" }), slab: mat({ color: "#d9d3c5" }), band: mat({ color: "#696a6e" }), strip: mat({ map: strip, roughness: 0.6 }), doors: mat({ map: doors, roughness: 0.6 }),
    rough: mat({ map: rough }), rail: mat({ map: rail, side: THREE.DoubleSide }), ribs: mat({ map: ribs }), roof: mat({ color: "#e9e8e3" }), pent: mat({ color: "#55606c", roughness: 0.6 }), lobby: mat({ map: lobby, roughness: 0.6 }), shade: mat({ color: "#7c7a75" }),
    concrete: mat({ map: blocks([205, 201, 190], 9, 3, 6, "rgba(120,116,106,0.35)") }), deck: mat({ map: blocks([200, 200, 197], 8, 4, 4, "rgba(140,140,136,0.4)") }), paver: mat({ map: blocks([204, 188, 164], 16, 10, 10, "rgba(130,112,88,0.35)") }),
    ring: mat({ map: blocks([220, 208, 188], 12, 12, 12, "rgba(140,122,98,0.35)") }), glass: mat({ color: "#b4cbd0", roughness: 0.55 }), glass2: mat({ color: "#9fbac1", roughness: 0.55 }), frame: mat({ color: "#f0efea" }), steel: mat({ color: "#4c5054", roughness: 0.7 }),
    grass: mat({ map: speck("#86a855", "rgba(60,96,34,0.25)", "rgba(170,196,110,0.25)") }), plants: mat({ map: speck("#74904f", "rgba(50,84,34,0.35)", "rgba(190,196,120,0.35)") }), leaf: mat({ map: speck("#6b9a49", "rgba(40,74,26,0.3)", "rgba(160,194,100,0.3)") }), trunk: mat({ color: "#7a6654" }),
    umbrella: mat({ color: "#a9c3d6" }), court: mat({ color: "#a79fd0" }), unit: mat({ color: "#bfc1be" })
  };
  /* Metres covered by one repeat of each tiled texture, across and up. */
  const SIZE = { white: [12, 10.85], concrete: [18, 6], deck: [24, 24], paver: [6, 6], ring: [6, 6], ribs: [5, 5], rail: [2.4, 1], rough: [3, 3], lobby: [8, 4.4], grass: [6, 6], plants: [4, 4], leaf: [2, 2], frame: [4, 4] };

  /* ---------- drawing helpers: everything is collected per material, then merged ---------- */
  const heap = {}, bin = (m) => heap[m] ||= { pos: [], nor: [], uv: [] };
  /* One triangle, turned to face the way of the hint. Without uvs, its texture is laid out in metres. */
  const tri = (m, p, q, r, hint, uvs) => {
    const a = q.map((v, i) => v - p[i]), b = r.map((v, i) => v - p[i]); let n = [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
    const l = Math.hypot(...n); if (l < 1e-6) return; n = n.map((v) => v / l); let pts = [p, q, r], t = uvs;
    if (n[0] * hint[0] + n[1] * hint[1] + n[2] * hint[2] < 0) { n = n.map((v) => -v); pts = [p, r, q]; if (t) t = [t[0], t[2], t[1]]; }
    const [sx, sy] = SIZE[m] || [4, 4]; if (!t) t = pts.map(([x, y, z]) => Math.abs(n[1]) > 0.9 ? [x / sx, z / sy] : Math.abs(n[0]) > Math.abs(n[2]) ? [z / sx, y / sy] : [x / sx, y / sy]);
    const h = bin(m); for (let i = 0; i < 3; i++) { h.pos.push(...pts[i]); h.nor.push(...n); h.uv.push(...t[i]); }
  };
  const quad = (m, a, b, c, d, hint, uv) => { tri(m, a, b, c, hint, uv && [uv[0], uv[1], uv[2]]); tri(m, a, c, d, hint, uv && [uv[0], uv[2], uv[3]]); };
  /* A flat polygon, cut into triangles. at turns its 2D points into 3D. */
  const flat = (m, ring, at, hint, uv) => { const V = ring.map(([x, y]) => new THREE.Vector2(x, y)); for (const f of THREE.ShapeUtils.triangulateShape(V, [])) tri(m, ...f.map((i) => at(ring[i])), hint, uv && f.map((i) => uv(ring[i]))); };
  /* An upright block on any outline [[u, v], ...]; no underside. */
  const prism = (m, ring, y0, y1, top = m) => {
    const area = ring.reduce((s, [x, z], i) => { const [X, Z] = ring[(i + 1) % ring.length]; return s + x * Z - X * z; }, 0), sg = Math.sign(area);
    if (top) flat(top, ring, ([x, z]) => [x, y1, z], [0, 1, 0]);
    if (m) ring.forEach(([x, z], i) => { const [X, Z] = ring[(i + 1) % ring.length]; quad(m, [x, y0, z], [X, y0, Z], [X, y1, Z], [x, y1, z], [sg * (Z - z), 0, -sg * (X - x)]); });
  };
  const rect = (u0, u1, v0, v1) => [[u0, v0], [u1, v0], [u1, v1], [u0, v1]];
  const box = (m, u0, u1, v0, v1, y0, y1, top = m) => prism(m, rect(u0, u1, v0, v1), y0, y1, top);
  const solid = (m, geo, x, y, z) => { const g = geo.index ? geo.toNonIndexed() : geo, p = g.attributes.position, n = g.attributes.normal, t = g.attributes.uv, h = bin(m); for (let i = 0; i < p.count; i++) { h.pos.push(p.getX(i) + x, p.getY(i) + y, p.getZ(i) + z); h.nor.push(n.getX(i), n.getY(i), n.getZ(i)); h.uv.push(t.getX(i), t.getY(i)); } };
  const ringPts = (cx, cz, r, a0 = 0, a1 = 2 * Math.PI, n = 24) => Array.from({ length: n + (a1 - a0 < 6.28 ? 1 : 0) }, (_, i) => { const a = a0 + (a1 - a0) * i / n; return [cx + r * Math.cos(a), cz + r * Math.sin(a)]; });

  /* ---------- the four kinds of wall, drawn on any side ---------- */
  const H = 2.712, F0 = 6.4, Y = (k) => F0 + H * k;   // height of balcony floor k
  const TOP = 96.5, WING = 91.2, PENT = 100.5, IN = -1.3;
  /*
   * Each side turns (s along the wall, d out from it) into the building's (u, v). A box or panel can then be drawn the same way on every side.
   */
  const south = (s, d) => [s, 9.7 + d], north = (s, d) => [s, -9.8 - d], west = (s, d) => [-51.3 - d, s], east = (s, d) => [51.3 + d, s];
  const wingW = (s, d) => [-9.5 - d, s], wingE = (s, d) => [8.6 + d, s], wingN = (s, d) => [s, -55.9 - d];
  const quadOut = (T, m, s0, s1, d, y0, y1, uv) => { const [a, b] = T(s0, d), [c, e] = T(s1, d), [p, q] = T(s0, d + 1); quad(m, [a, y0, b], [c, y0, e], [c, y1, e], [a, y1, b], [p - a, 0, q - b], uv); };
  const wbox = (T, m, s0, s1, d0, d1, y0, y1, top = m, under = null) => { const r = [T(s0, d0), T(s1, d0), T(s1, d1), T(s0, d1)]; prism(m, r, y0, y1, top); if (under) flat(under, r, ([x, z]) => [x, y0, z], [0, -1, 0]); };
  /* A tiled painted wall: one repeat across, one every eight storeys. */
  const painted = (T, m, s0, s1, d, y0, y1, n = 1) => { const v0 = (y0 - F0) / (8 * H), v1 = (y1 - F0) / (8 * H); quadOut(T, m, s0, s1, d, y0, y1, [[0, v0], [n, v0], [n, v1], [0, v1]]); };
  const windows = (T, s0, s1, y0, y1) => {
    painted(T, "strip", s0, s1, 0, y0, y1); const c = (s0 + s1) / 2;
    wbox(T, "shade", c - 0.5, c + 0.5, 0, 0.16, y0, y1); for (const q of [-0.5, 0.18]) wbox(T, "pale", c + q, c + q + 0.32, 0.16, 0.42, y0, y1);
  };
  const pier = (T, s0, s1, y0, y1) => wbox(T, "white", s0, s1, IN, 0.5, y0, y1);
  /* A stack of balconies, floors k0 to k1, out to d: recessed glass, a slab and a railing on each floor, and a rough stone box above and below. */
  const balconies = (T, s0, s1, k0, k1, out, stone = 0) => {
    painted(T, "doors", s0, s1, IN, Y(k0) - 0.6, Y(k1), Math.max(1, Math.round((s1 - s0) / 5)));
    for (let k = k0; k < k1; k++) {
      const y = Y(k), a = s0 + 0.08, b = s1 - 0.08, d = out - 0.1; wbox(T, "slab", s0, s1, IN, out, y - 0.22, y, "slab", "slab");
      const [p, q] = [T(a, d), T(b, d)], [r, t] = [T(a, 0.55), T(b, 0.55)], side = (m, n) => quad("rail", [m[0], y, m[1]], [n[0], y, n[1]], [n[0], y + 1, n[1]], [m[0], y + 1, m[1]], [n[1] - m[1], 0, m[0] - n[0]]);
      side(p, q); side(r, p); side(q, t);
    }
    wbox(T, "rough", s0 - 0.1, s1 + 0.1, IN, out + 0.12, Y(k1), Y(k1) + 3.15, "roof", "slab"); wbox(T, "rough", s0 - 0.1, s1 + 0.1, IN, out + 0.12, Y(k0) - 2.3 + stone, Y(k0) + 0.45, "slab", "slab");
  };
  const LOW = 5.4, HI = Y(32) - 0.15;   // where the white piers begin and end

  /* ---------- the slab ---------- */
  /* Solid middle, set in behind the balconies; the dark top band and the band over the lobby. */
  box("band", -50.9, 50.9, -8.45, 8.35, 4.2, Y(32), null); flat("shade", rect(-51.3, 51.3, -9.8, 9.7), ([x, z]) => [x, 4.2, z], [0, -1, 0]);
  box("band", -51.3, 51.3, -9.8, 9.7, Y(32), TOP + 0.45, "roof");
  box("band", -51.3, 51.3, -9.8, 9.7, 4.2, LOW, null);
  /* The south face, from its middle outward; the two halves mirror each other. */
  const SINGLE = [[20, 24.7], [32.6, 37.9], [46.3, 50.1]], PIERS = [[18.4, 19.9], [24.8, 26.5], [30.9, 32.5], [38, 39.8], [44.6, 46.2], [50.2, 51.3]], STRIPS = [[13.2, 18.4], [26.5, 30.9], [39.8, 44.6]];
  for (const sg of [-1, 1]) {
    const m = ([a, b]) => (sg > 0 ? [a, b] : [-b, -a]);
    for (const [T, out] of [[south, 1.85], [north, 1.2]]) {
      for (const p of PIERS) pier(T, ...m(p), LOW, HI);
      for (const p of STRIPS) windows(T, ...m(p), LOW, Y(32));
      for (const p of SINGLE) balconies(T, ...m(p), 0, 32, out);
    }
    painted(north, "strip", ...m([8.6, 13.2]), 0, LOW, Y(32));
    for (const s of [0, 1, 2]) for (const T of [south, north]) wbox(T, "concrete", ...m([SINGLE[s][0] - 1.2, SINGLE[s][0] - 0.4]), -0.9, -0.1, 0, 4.2, null);
  }
  /* The four middle stacks, between five tall fins that run from the street to the penthouse roof. */
  const FINS = [-12.75, -6.4, 0, 6.4, 12.75];
  FINS.forEach((c, i) => { const w = i % 4 ? 0.17 : 0.45; wbox(south, "white", c - w, c + w, IN, i % 4 ? 2.05 : 2.2, 0, PENT + 0.5); });
  for (let i = 0; i < 4; i++) {
    const a = FINS[i] + (i ? 0.17 : 0.45), b = FINS[i + 1] - (i < 3 ? 0.17 : 0.45); balconies(south, a, b, 0, 32, 1.75);
    /* The penthouse steps out over each stack, with its own white roof. */
    wbox(south, "pent", a + 0.45, b - 0.45, -1.2, 1.5, TOP - 0.2, PENT - 0.35, null); wbox(south, "roof", a + 0.3, b - 0.3, -1.4, 1.9, PENT - 0.35, PENT + 0.02, "ribs", "roof");
    /* The entrance canopy below, also in four parts. */
    wbox(south, "roof", a + 0.1, b - 0.1, -0.5, 5.6, 5.35, 5.85, "ribs", "roof");
  }
  /* End walls: two blank white panels either side of a window strip. */
  for (const T of [west, east]) { wbox(T, "white", 2.3, 9.7, -0.4, 0.4, LOW, HI); wbox(T, "white", -9.8, -2.6, -0.4, 0.4, LOW, HI); windows(T, -2.6, 2.3, LOW, Y(32)); }
  /* The lobby: glass set back under the slab. */
  quadOut(south, "lobby", -49.5, 49.5, -1.6, 0, 4.2); quadOut(north, "lobby", -49.5, 49.5, -1.6, 0, 4.2); quadOut(west, "lobby", -8.2, 8.1, -1.8, 0, 4.2); quadOut(east, "lobby", -8.2, 8.1, -1.8, 0, 4.2);
  wbox(south, "roof", -48.4, -43.6, -0.5, 3.4, 3.4, 3.75, "roof", "roof"); for (const s of [-48.1, -44.2]) wbox(south, "steel", s, s + 0.2, 2.9, 3.1, 0, 3.4, null);

  /* ---------- the north wing ---------- */
  const W0 = Y(30), wv = -9.8;
  box("band", -8.05, 7.15, -55.2, wv + 0.2, 0, W0, null); box("band", -9.5, 8.6, -55.9, wv + 0.2, W0, WING, "roof"); box("band", -9.5, 8.6, -55.9, wv + 0.2, 9.6, 10.38, null);
  for (const T of [wingW, wingE]) {
    for (const p of [[-55.9, -55], [-51.1, -49.4], [-45, -43.3], [-37.9, -36.2], [-31, -29.4], [-18.5, -16.8]]) pier(T, ...p, 10.4, W0 - 0.15);
    for (const p of [[-49.4, -45], [-36.2, -31], [-16.8, wv - 0.02]]) windows(T, ...p, 10.4, W0);
    for (const p of [[-55, -51.1], [-43.3, -37.9], [-29.4, -24.05], [-23.8, -18.5]]) balconies(T, ...p, 2, 30, 1.6, 0.95);
    wbox(T, "white", -24.05, -23.8, IN, 1.8, 10.4, W0 + 3.2);
  }
  wbox(wingN, "white", -9.5, -3, -0.4, 0.4, 10.4, W0 - 0.15); wbox(wingN, "white", 2.1, 8.6, -0.4, 0.4, 10.4, W0 - 0.15); windows(wingN, -3, 2.1, 10.4, W0);
  /* Its roof: a low edge, a row of vents and a few hatches. */
  for (const r of [[-9.5, -9.1, -55.9, wv], [8.2, 8.6, -55.9, wv], [-9.1, 8.2, -55.9, -55.5]]) box("roof", ...r, WING, WING + 0.4);
  for (let i = 0; i < 10; i++) box("unit", -7.9 + i * 1.75, -7.5 + i * 1.75, -51.2, -50.8, WING, WING + 0.6); for (const [u, v, r] of [[0.2, -44.5, 0.8], [3, -39.4, 0.5], [-0.8, -25, 0.5], [2, -20.5, 0.4]]) box("unit", u - r, u + r, v - r, v + r, WING, WING + 0.7);

  /* ---------- penthouse, crown and roof terraces ---------- */
  /* A point given in metres east and south of the centre, turned to the building's grid. */
  const L = ([x, z]) => { const a = x - MID[0], b = z - MID[1], c = Math.cos(TURN), s = Math.sin(TURN); return [a * c - b * s, a * s + b * c]; };
  /* The same ring moved in or out by t. */
  const grow = (ring, t) => { const n = ring.length, area = ring.reduce((s, [x, z], i) => { const [X, Z] = ring[(i + 1) % n]; return s + x * Z - X * z; }, 0), sg = Math.sign(area); return ring.map((p, i) => {
    const a = ring[(i + n - 1) % n], b = ring[(i + 1) % n], e = [p[0] - a[0], p[1] - a[1]], f = [b[0] - p[0], b[1] - p[1]], le = Math.hypot(...e), lf = Math.hypot(...f), n1 = [sg * e[1] / le, -sg * e[0] / le], n2 = [sg * f[1] / lf, -sg * f[0] / lf], k = 1 + n1[0] * n2[0] + n1[1] * n2[1];
    return [p[0] + t * (n1[0] + n2[0]) / k, p[1] + t * (n1[1] + n2[1]) / k]; }); };
  const HOUSE = [[-37.4, -8.2], [41, -8.2], [41, 0.4], [29.9, 0.4], [29.9, 8.6], [-26, 8.6], [-26, 2.4], [-37.4, 2.4]];
  prism("pent", HOUSE, TOP + 0.45, PENT - 0.35, null); prism("roof", grow(HOUSE, 0.55), PENT - 0.35, PENT, "ribs");
  flat("roof", grow(HOUSE, 0.55), ([x, z]) => [x, PENT - 0.35, z], [0, -1, 0]);
  /* The crown: white walls with tall blades standing out all round, like battlements. */
  const CROWN = [[-8.6, -7.4], [-4.4, -8.4], [-4.4, -10.2], [5.8, -10.2], [5.8, -8.4], [9.8, -7.4], [9.8, 2.6], [6.6, 4], [6.6, 5.6], [-2.8, 5.6], [-2.8, 4], [-8.6, 2.6]];
  prism("frame", CROWN, PENT - 4, 108.6, null); flat("roof", CROWN, ([x, z]) => [x, 107.7, z], [0, 1, 0]);
  { const r = [...grow(CROWN, -0.35)].reverse(); r.forEach((p, i) => { const q = r[(i + 1) % r.length], c = [0.6 - (p[0] + q[0]) / 2, 0, -2.3 - (p[1] + q[1]) / 2]; quad("frame", [p[0], 107.7, p[1]], [q[0], 107.7, q[1]], [q[0], 108.6, q[1]], [p[0], 108.6, p[1]], c); });
    const o = CROWN, n = grow(CROWN, -0.35); o.forEach((p, i) => { const j = (i + 1) % o.length; quad("frame", [p[0], 108.6, p[1]], [o[j][0], 108.6, o[j][1]], [n[j][0], 108.6, n[j][1]], [n[i][0], 108.6, n[i][1]], [0, 1, 0]); }); }
  CROWN.forEach((p, i) => {
    const q = CROWN[(i + 1) % CROWN.length], l = Math.hypot(q[0] - p[0], q[1] - p[1]), t = [(q[0] - p[0]) / l, (q[1] - p[1]) / l], o = [t[1], -t[0]], n = Math.max(1, Math.round(l / 1.25)), y0 = PENT - 0.2;
    if (l < 2.2) return;
    for (let k = 0; k < n; k++) {
      const c = (k + 0.5) * l / n, at = (s, d, y) => [p[0] + t[0] * (c + s) + o[0] * d, y, p[1] + t[1] * (c + s) + o[1] * d], w = 0.15, a = 110.1, b = 111.5;
      for (const s of [-w, w]) quad("frame", at(s, -0.3, y0), at(s, 0.95, y0), at(s, 0.95, b), at(s, -0.3, a), [t[0] * s, 0, t[1] * s]);
      quad("frame", at(-w, 0.95, y0), at(w, 0.95, y0), at(w, 0.95, b), at(-w, 0.95, b), [o[0], 0, o[1]]); quad("frame", at(-w, -0.3, y0), at(w, -0.3, y0), at(w, -0.3, a), at(-w, -0.3, a), [-o[0], 0, -o[1]]);
      quad("frame", at(-w, -0.3, a), at(w, -0.3, a), at(w, 0.95, b), at(-w, 0.95, b), [0, 1, 0]);
      /* A tall dark louver between every two blades. */
      if (k < n - 1) { const e = l / n / 2; quad("shade", at(e - 0.3, 0.06, PENT + 1.6), at(e + 0.3, 0.06, PENT + 1.6), at(e + 0.3, 0.06, PENT + 5.4), at(e - 0.3, 0.06, PENT + 5.4), [o[0], 0, o[1]]); }
    }
  });
  box("pale", -1.4, 5.4, -2.2, 4.6, 107.7, 111.1, "roof"); for (const [u, v] of [[-6, 0.4], [-6, -4], [8, -3.4], [2, -7]]) box("unit", u - 0.9, u + 0.9, v - 0.8, v + 0.8, 107.7, 109);
  /* The roof terraces at both ends: a low parapet, decking, planters and garden rooms. */
  const y = TOP + 0.45, plot = (u0, u1, v0, v1, h = 0.55) => { box("pale", u0, u1, v0, v1, y, y + h, null); box("plants", u0 + 0.05, u1 - 0.05, v0 + 0.05, v1 - 0.05, y, y + h + 0.18); };
  for (const [a, b, c, d] of [[-51.3, -51, -9.8, 9.7], [51, 51.3, -9.8, 9.7], [-51, -26.6, 9.4, 9.7], [30.5, 51, 9.4, 9.7], [-51, -38, -9.8, -9.5], [41.6, 51, -9.8, -9.5]]) box("steel", a, b, c, d, y, y + 0.75);
  for (const [a, b, c, d] of [[-50.4, -38.4, -9, 2.6], [-50.4, -27, 3.2, 9], [30.8, 47, 1, 9], [42, 48.4, -9, 0.4]]) box("paver", a, b, c, d, y, y + 0.07);
  box("court", 48.8, 50.4, -5, 7, y, y + 0.08); box("grass", -45.6, -41.6, -8.6, -5, y, y + 0.16);
  plot(-50.2, -47.8, -3.4, 3); plot(-45.8, -42.4, -4, -3); plot(-45.4, -40, 3.6, 4.6); plot(-38.6, -34, 4, 5); plot(-44, -29, 8.1, 8.9); plot(43, 47.4, -5.8, -4.6); plot(31.2, 32.2, 2, 7.6); plot(36, 45, 8.1, 8.9);
  box("unit", 42.2, 47.2, -4, 0, y, y + 2.6, "roof"); box("unit", -32.4, -28.4, 3.6, 6.8, y, y + 2.4, "roof");

  /* ---------- garage podium, terrace and planting ---------- */
  const tree = (u, v, y, r, h) => { solid("trunk", new THREE.CylinderGeometry(0.08, 0.13, h, 6), u, y + h / 2, v); solid("leaf", new THREE.IcosahedronGeometry(r, 1).scale(1, 1.1, 1), u, y + h + r * 0.7, v); };
  const bed = (r, y, h = 0.5) => { prism("concrete", r, y, y + h, null); prism("plants", grow(r, -0.18), y, y + h + 0.25); prism(null, r, y, y + h, "concrete"); };
  /* The east and west garage roofs, about level with Randolph, with low walls. */
  const EAST = [[10, -46.3], [50.4, -46.6], [51, 4.6], [10, 5.2]].map(L), WEST = [[-61, -45.2], [-16, -45.7], [-15.6, 5.4], [-52.4, 6], [-52.4, 20], [-56, 16], [-60.2, 8]].map(L);
  prism("concrete", EAST, -0.4, 0.12, "deck"); prism("concrete", WEST, -0.4, 0.12, "deck");
  const wall = (a, b, y0, y1, t = 0.3, m = "concrete") => { const [p, q] = [L(a), L(b)], l = Math.hypot(q[0] - p[0], q[1] - p[1]), n = [-(q[1] - p[1]) / l * t, (q[0] - p[0]) / l * t]; prism(m, [p, q, [q[0] + n[0], q[1] + n[1]], [p[0] + n[0], p[1] + n[1]]], y0, y1); };
  wall([50.4, -46.2], [50.9, 3.2], 0.12, 1.25); wall([18, -46.3], [50, -46.5], 0.12, 1.25, 0.3); wall([-60.9, -45], [-60.2, 7], 0.12, 1.15, -0.3); wall([-60.2, 7.4], [-52.8, 19.4], 0.12, 1.15, -0.3);
  bed([[47.4, -44.6], [49.9, -44.6], [50.4, 1.4], [47.9, 1.4]].map(L), 0.12, 0.45); bed([[19, -45.9], [46.4, -46], [46.4, -44.6], [19, -44.4]].map(L), 0.12, 0.45);
  /* The low wings either side of the tall one. */
  prism("concrete", [[-16.7, -42.2], [-10.4, -42.3], [-9.4, 5.4], [-15.85, 5.5]].map(L), 0.1, 10.5, "roof"); prism("concrete", [[7, -46.4], [15.9, -46.5], [16.35, -21.2], [7.5, -21.1]].map(L), 0.1, 10.5, "roof"); prism("concrete", [[-6.2, -46.3], [7.02, -46.4], [7.08, -39], [-6.1, -39]].map(L), 0.1, 10.35, "roof");
  /* The terrace, one level up, and the pool deck above it. */
  const TER = [[-17.05, -38.4], [-15.9, 5.3], [-44, 5.6], [-42, 2], [-40.6, -2], [-40.5, -7], [-41.5, -11.5], [-43.5, -16], [-47, -19.6], [-47, -30], [-40, -38.4]].map(L);
  prism("concrete", TER, 0.1, 5.8, "paver"); prism("concrete", [[-17.1, -45.6], [-17, -38.4], [-47, -38.2], [-47, -45.4]].map(L), 0.1, 8.2, "paver"); prism("concrete", [[-17.05, -38.5], [-17, -37.3], [-36, -37.2], [-36, -38.5]].map(L), 5.8, 7, "paver");
  const RC = L([-28.8, -9.2]), DC = L([-47.3, -32.5]);
  prism("ring", ringPts(...RC, 10.9, 0, 2 * Math.PI, 48), 5.8, 5.9); prism("concrete", ringPts(...RC, 2.5, 0, 2 * Math.PI, 28), 5.9, 6.4); prism("plants", ringPts(...RC, 2.25, 0, 2 * Math.PI, 28), 6.4, 6.7); tree(...RC, 6.5, 1.7, 1.6);
  for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3 + 1.45, u = RC[0] + 6 * Math.cos(a), v = RC[1] + 6 * Math.sin(a); solid("steel", new THREE.CylinderGeometry(0.05, 0.05, 2.4, 6), u, 7.1, v); solid("umbrella", new THREE.ConeGeometry(1.3, 0.55, 8), u, 8.4, v); solid("pale", new THREE.CylinderGeometry(0.55, 0.55, 0.08, 12), u, 6.65, v); }
  /* Curved beds along the terrace's edge, and one beside the round patio. */
  const arc = (a0, a1, r0, r1) => [...ringPts(...RC, r1, a0, a1, 14), ...ringPts(...RC, r0, a0, a1, 14).reverse()];
  bed(arc(-1.5, -0.75, 11.6, 14), 5.8, 0.5); bed(arc(2.5, 4, 11, 12), 5.8, 0.5); bed([[-38, 3], [-20, 2.7], [-20, 5], [-39, 5.3]].map(L), 5.8, 0.5);
  bed([[-18.4, -36], [-17.3, -36], [-16.6, -14], [-17.7, -14]].map(L), 5.8, 0.6); for (const p of [[-22, 3.8], [-27, 3.9], [-32, 4], [-18, -33], [-17.7, -27], [-17.4, -20], [-22.8, -20.4]]) tree(...L(p), 6.1, 1.2, 1.1);
  for (let i = 0; i < 7; i++) for (const z of [-43.5, -41]) { const p = L([-34 + i * 2, z]); box("umbrella", p[0] - 0.35, p[0] + 0.35, p[1] - 0.95, p[1] + 0.95, 8.2, 8.5); }
  /* The beds in front, along Randolph. */
  for (const s of [21.8, 29, 36.4, 43.6]) wboxBed(s, 2.9); for (const s of [-40.6, -36, -29.6, -25]) wboxBed(s, 3.4);
  function wboxBed(s, w) { bed([south(s, 2.5), south(s + w, 2.5), south(s + w, 3.7), south(s, 3.7)], 0, 0.5); for (let i = 0; i < 3; i++) solid("leaf", new THREE.IcosahedronGeometry(0.55, 1), s + w * (i + 0.5) / 3, 0.95, 12.8); }

  /* ---------- the pool dome ---------- */
  /* A round concrete drum with an open garage level, then a triangulated glass cap that comes down to the drum at four corners. */
  prism("shade", ringPts(...DC, 12.4, 0, 2 * Math.PI, 48), 0.1, 6.6, null); prism("concrete", ringPts(...DC, 13.2, 0, 2 * Math.PI, 48), 6.4, 8.4, "pale"); flat("shade", ringPts(...DC, 13.2, 0, 2 * Math.PI, 48), ([x, z]) => [x, 6.4, z], [0, -1, 0]); prism("concrete", ringPts(...DC, 13, 0, 2 * Math.PI, 48), 0.1, 3.4);
  const R = 15.45, CY = 0.1, N = 8, HALF = 12.9 / Math.SQRT2;
  /* A point on the dome from grid place (a, b), -1 to 1; the sides bow outward between the corners, as in the aerial. */
  const D = (a, b, up = 0) => {
    const big = Math.max(Math.abs(a), Math.abs(b)), small = Math.min(Math.abs(a), Math.abs(b)), f = 1 + 0.13 * big * (big ? 1 - (small / big) ** 2 : 0), p = a * HALF * f, q = b * HALF * f, h = Math.sqrt(R * R - p * p - q * q), c = Math.SQRT1_2, k = 1 + up / R;
    return [DC[0] + (p - q) * c * k, CY + h * k, DC[1] + (p + q) * c * k];
  };
  const sub = (p, q) => p.map((v, i) => v - q[i]), out = (p) => sub(p, [DC[0], CY, DC[1]]);
  /* A slim white bar laid over the glass between two points. */
  const bar = (a, b, w) => { const p = D(...a, 0.07), q = D(...b, 0.07), n = out(p), e = sub(q, p), s = [e[1] * n[2] - e[2] * n[1], e[2] * n[0] - e[0] * n[2], e[0] * n[1] - e[1] * n[0]], l = Math.hypot(...s) / w, o = s.map((v) => v / l); quad("frame", sub(p, o), sub(q, o), q.map((v, i) => v + o[i]), p.map((v, i) => v + o[i]), n); };
  const G = (i) => -1 + 2 * i / N;
  for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) {
    const c = [[G(i), G(j)], [G(i + 1), G(j)], [G(i + 1), G(j + 1)], [G(i), G(j + 1)]], m = [G(i + 0.5), G(j + 0.5)];
    c.forEach((p, k) => { const q = c[(k + 1) % 4]; tri((i + j + k) % 3 ? "glass" : "glass2", D(...p), D(...q), D(...m), out(D(...m))); bar(p, m, 0.05); });
    bar(c[0], c[1], 0.08); bar(c[0], c[3], 0.08);
  }
  /* The four arches: a thick white edge beam, with upright glass below it. */
  for (const s of [-1, 1]) for (const along of [0, 1]) for (let i = 0; i < 16; i++) {
    const at = (t, up) => (along ? D(s, -1 + t / 8, up) : D(-1 + t / 8, s, up)), p = at(i, 0), q = at(i + 1, 0), n = [p[0] - DC[0], 0, p[2] - DC[1]], l = Math.hypot(...n), o = [n[0] / l, 0, n[2] / l], P = p.map((v, k) => v + o[k] * 0.45), Q = q.map((v, k) => v + o[k] * 0.45), dn = (v, h) => [v[0], v[1] - h, v[2]], floor = (v) => [v[0], 8.42, v[2]], up = (v) => [v[0], v[1] + 0.12, v[2]];
    quad("frame", up(p), up(q), up(Q), up(P), [o[0] * 0.3, 1, o[2] * 0.3]); if (Math.min(P[1], Q[1]) > 8.9) quad("frame", up(P), up(Q), dn(Q, 0.35), dn(P, 0.35), n);
    if (Math.min(p[1], q[1]) > 8.6) quad(i % 2 ? "glass" : "glass2", floor(p), floor(q), q, p, n);
    if (i % 2 === 0 && p[1] > 9) { const w = 0.07, t = [-o[2] * w, 0, o[0] * w], f = p.map((v, k) => v + o[k] * 0.06); quad("frame", [f[0] - t[0], 8.42, f[2] - t[2]], [f[0] + t[0], 8.42, f[2] + t[2]], [f[0] + t[0], p[1], f[2] + t[2]], [f[0] - t[0], p[1], f[2] - t[2]], n); }
  }
  /* Four raised vents near the top, and a railing round the drum. */
  for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2, u = DC[0] + 5 * Math.cos(a), v = DC[1] + 5 * Math.sin(a), b = rect(-1.05, 1.05, -1.05, 1.05).map(([p, q]) => [u + (p - q) * Math.SQRT1_2, v + (p + q) * Math.SQRT1_2]); prism("frame", b, 14, 15.25, "unit"); }
  { const r = ringPts(...DC, 13.05, 0, 2 * Math.PI, 48); r.forEach((p, i) => { const q = r[(i + 1) % 48]; quad("rail", [p[0], 8.4, p[1]], [q[0], 8.4, q[1]], [q[0], 9.4, q[1]], [p[0], 9.4, p[1]], [p[0] - DC[0], 0, p[1] - DC[1]]); }); }

  /* ---------- one mesh per material ---------- */
  const g = new THREE.Group(); g.name = "Outer Drive East, Chicago";
  for (const [name, h] of Object.entries(heap)) {
    const b = new THREE.BufferGeometry();
    b.setAttribute("position", new THREE.Float32BufferAttribute(h.pos, 3)); b.setAttribute("normal", new THREE.Float32BufferAttribute(h.nor, 3)); b.setAttribute("uv", new THREE.Float32BufferAttribute(h.uv, 2));
    const mesh = new THREE.Mesh(b, M[name]); mesh.name = name; mesh.castShadow = mesh.receiveShadow = true; g.add(mesh);
  }
  /* Turn to the building's own grid and move to the caller's origin. */
  const C = OUTER_DRIVE_EAST_CENTRE; g.rotation.y = TURN; g.position.set((C[0] - origin[0]) * 111320 * Math.cos(origin[1] * Math.PI / 180) + MID[0], 0, (origin[1] - C[1]) * M_LAT + MID[1]);
  return g;
}
