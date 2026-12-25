/*
 * Aon Center, 200 E Randolph St, Chicago (1973, first the Standard Oil Building), as it stands today, with its plaza. Exterior only.
 *
 * Measured: the tower's outline shape (OpenStreetMap way 64388609) and place (2022 LiDAR); parapet 333.6 m, rooftop plant 340 m, sunken court -3 m and side
 * terraces +2.1 m, all above Randolph St (2022 LiDAR); roof and plaza layouts (county aerial).
 * Counted from photos: 15 window strips on each face, with 14 whole V-shaped piers between them and a half pier at each end.
 * Scaled from photos: plain top band 3.4 m, louvers below it, lobby openings and the band over them, strip width, rooftop rail and mast.
 * Assumed: pier depth, floor height, lobby fronts, the shape of the waterfalls, planting, small roof units.
 * Left out: signs, flags, people, street trees. Sources and licenses: aon-center.md. Replaces OpenStreetMap ways 64388609 and 284775635.
 * About 8,900 triangles, 25 materials.
 *
 * Local metres: x east, y up, z south; y = 0 is Randolph St. Inside the builder, u runs east and v south from the tower's center, along its own walls, which
 * are turned 1 degree from true north.
 */
export const AON_CENTER_CENTRE = [-87.62155, 41.8853];
export const AON_CENTER_BBOX = [-87.622200, 41.884610, -87.620830, 41.885725];   // west, south, east, north

const M_LAT = 111070, TURN = 0.0175, TOWER = [2.9, 2.2];
/* OpenStreetMap's outlines, in metres east and south of AON_CENTER_CENTRE: the tower, then its rooftop plant. */
const RINGS = [
  [[-22.77,26.58],[-22.72,29.87],[-20.4,32.17],[1.37,31.79],[22.03,31.43],[24.25,29.07],[24.19,25.72],[27.44,25.67],[29.74,23.01],[29.2,-19.95],[26.64,-22.48],[23.3,-22.41],[23.24,-25.85],[20.99,-28.08],[0.48,-27.72],[-21.44,-27.33],[-23.71,-24.92],[-23.66,-21.7],[-26.79,-21.65],[-29.4,-18.87],[-29.39,-17.78],[-29.21,20.97],[-29.2,23.98],[-25.97,26.63]],
  [[-15.51,-13.84],[-14.92,18.45],[-10.96,18.38],[16.04,17.89],[15.45,-14.32]]
];

/* The outlines this model replaces, as closed rings of local metres round origin. */
export function aonCenterFootprints(origin = AON_CENTER_CENTRE) {
  const C = AON_CENTER_CENTRE, k = 111320 * Math.cos(origin[1] * Math.PI / 180), kc = 111320 * Math.cos(C[1] * Math.PI / 180);
  return RINGS.map((r) => [...r, r[0]].flatMap(([x, z]) => [(C[0] + x / kc - origin[0]) * k, (origin[1] - C[1]) * M_LAT + z]));
}

export function buildAonCenter({ THREE, origin = AON_CENTER_CENTRE } = {}) {
  /* ---------- textures and materials ---------- */
  /* A repeatable random number from 0 to 1. */
  const hash = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
  const tone = (c, t) => "rgb(" + c.map((v) => Math.max(0, Math.min(255, Math.round(v + t)))).join() + ")";
  /* A canvas texture painted by paint(context, width, height). */
  const canvas = (w, h, paint) => {
    const c = document.createElement("canvas"); c.width = w; c.height = h; paint(c.getContext("2d"), w, h);
    const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
  };
  /* Stone panels, each a slightly different shade, with thin joints. */
  const blocks = (base, spread, rows, cols, joint) => canvas(512, 512, (g, w, h) => {
    const bh = h / rows, bw = w / cols;
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) { g.fillStyle = tone(base, (hash(r * 31 + c) - 0.5) * spread); g.fillRect(c * bw, r * bh, bw + 1, bh + 1); }
    g.fillStyle = joint; for (let r = 0; r < rows; r++) g.fillRect(0, r * bh, w, 2); for (let c = 0; c < cols; c++) g.fillRect(c * bw, 0, 2, h);
  });
  /*
   * Eight window strips by eight floors. Each floor has a window and a slightly paler panel below it, both cut in two by a slim pale upright; a few windows
   * have tan blinds. The upright and the floor lines are painted, not modeled, so they blur evenly with distance instead of flickering.
   */
  const strips = canvas(1024, 1024, (g) => { for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) {
    const n = r * 8 + c, x = c * 128, y = r * 128, t = (hash(n) - 0.5) * 16;
    g.fillStyle = tone([78, 87, 100], t); g.fillRect(x, y, 128, 74); g.fillStyle = tone([122, 117, 108], t); g.fillRect(x, y + 74, 128, 54);
    if (hash(n + 90) < 0.12) { g.fillStyle = tone([178, 166, 140], t); g.fillRect(x, y + 4, 128, 30 + hash(n + 40) * 38); }
    g.fillStyle = "#2f3236"; g.fillRect(x, y, 128, 4); g.fillRect(x, y + 74, 128, 4); g.fillRect(x + 54, y, 20, 128); g.fillStyle = "#c9c4b4"; g.fillRect(x + 59, y, 10, 128);
  } });
  const speck = (base, a, b, n = 2600) => canvas(256, 256, (g, w) => { g.fillStyle = base; g.fillRect(0, 0, w, w); for (let i = 0; i < n; i++) { g.fillStyle = i % 2 ? a : b; g.fillRect(hash(i) * w, hash(i + 0.4) * w, 4, 4); } });
  const louver = canvas(64, 64, (g) => { g.fillStyle = "#b9bab6"; g.fillRect(0, 0, 64, 64); g.fillStyle = "#8f918f"; for (let i = 0; i < 4; i++) g.fillRect(0, i * 16, 64, 7); });
  /* The plant's roof: white squares with grey pads between them. */
  const pads = canvas(128, 128, (g) => { g.fillStyle = "#f0f0ec"; g.fillRect(0, 0, 128, 128); g.fillStyle = "#a9aeac"; g.fillRect(0, 0, 60, 60); g.fillStyle = "#d3d5d1"; g.fillRect(60, 60, 68, 68); });
  /* Falling water: pale streaks on dark stone. */
  const falls = canvas(256, 128, (g) => { g.fillStyle = "#5f7580"; g.fillRect(0, 0, 256, 128); for (let i = 0; i < 90; i++) { g.fillStyle = i % 3 ? "rgba(236,244,247,0.55)" : "rgba(150,180,194,0.5)"; g.fillRect(hash(i) * 250, hash(i + 0.3) * 60, 2 + hash(i + 0.6) * 4, 128); } });
  const lobby = canvas(256, 512, (g) => { g.fillStyle = "#66737f"; g.fillRect(0, 0, 256, 512); g.fillStyle = "#8494a1"; g.fillRect(0, 0, 256, 190); g.fillStyle = "#d3d0c6"; g.fillRect(122, 0, 12, 512); g.fillRect(0, 190, 256, 10); });
  const mat = (o) => new THREE.MeshStandardMaterial({ roughness: 0.88, metalness: 0, ...o });
  const M = {
    granite: mat({ map: blocks([238, 237, 232], 9, 6, 6, "rgba(120,122,120,0.42)") }), pier: mat({ map: blocks([240, 239, 234], 8, 6, 2, "rgba(120,122,120,0.4)") }), strip: mat({ map: strips, roughness: 0.55 }), vent: mat({ color: "#4a4846" }),
    lobby: mat({ map: lobby, roughness: 0.55 }), deck: mat({ map: blocks([200, 190, 168], 16, 8, 8, "rgba(120,108,88,0.35)") }), white: mat({ color: "#f1f1ed" }), line: mat({ color: "#a3a9a8" }), rust: mat({ color: "#c4a888" }), pads: mat({ map: pads }), louver: mat({ map: louver }),
    dark: mat({ color: "#3f4447" }), steel: mat({ color: "#dfe2e2", roughness: 0.6, metalness: 0.1 }), stone: mat({ map: blocks([222, 220, 213], 12, 6, 6, "rgba(120,118,110,0.4)") }), pale: mat({ map: blocks([240, 238, 232], 12, 10, 10, "rgba(140,138,130,0.4)") }),
    paving: mat({ map: blocks([186, 188, 188], 14, 6, 6, "rgba(236,236,232,0.75)") }), brick: mat({ map: blocks([190, 146, 128], 16, 10, 10, "rgba(130,96,84,0.4)") }), walk: mat({ color: "#b3b7b9" }), grass: mat({ map: speck("#86a855", "rgba(60,96,34,0.25)", "rgba(170,196,110,0.25)") }),
    plants: mat({ map: speck("#74904f", "rgba(196,130,120,0.4)", "rgba(200,190,120,0.35)") }), leaf: mat({ map: speck("#6b9a49", "rgba(40,74,26,0.3)", "rgba(160,194,100,0.3)") }), trunk: mat({ color: "#7a6654" }), water: mat({ color: "#86aebd", roughness: 0.55 }), falls: mat({ map: falls, roughness: 0.6 }), glass: mat({ color: "#a9c6c9", roughness: 0.55 })
  };
  /* Metres covered by one repeat of each tiled texture, across and up. */
  const SIZE = { granite: [8.4, 7.75], stone: [7.2, 7.2], pale: [6, 6], paving: [9, 9], brick: [6, 6], deck: [10, 10], pads: [3, 3], louver: [1.2, 1.2], grass: [6, 6], plants: [5, 5], leaf: [2, 2], falls: [4, 2] };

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
  /* A low rim just inside a rectangle's edges. */
  const rim = (m, u0, u1, v0, v1, y0, y1, t = 0.5) => { box(m, u0, u1, v0, v0 + t, y0, y1); box(m, u0, u1, v1 - t, v1, y0, y1); box(m, u0, u0 + t, v0 + t, v1 - t, y0, y1); box(m, u1 - t, u1, v0 + t, v1 - t, y0, y1); };
  /* One side of a building: a runs to the right as seen from outside, d outward, both from the point (ox, oz). */
  const side = (s, ox = 0, oz = 0) => ({
    S: { at: (a, y, d) => [ox + a, y, oz + d], out: [0, 0, 1], right: [1, 0, 0] }, E: { at: (a, y, d) => [ox + d, y, oz - a], out: [1, 0, 0], right: [0, 0, -1] },
    N: { at: (a, y, d) => [ox - a, y, oz - d], out: [0, 0, -1], right: [-1, 0, 0] }, W: { at: (a, y, d) => [ox - d, y, oz + a], out: [-1, 0, 0], right: [0, 0, 1] } })[s];


  /* ==================== the tower ==================== */
  const D = 29.55, H = 21.6, BAYS = 15, PITCH = 2 * H / BAYS, HALF = 0.6, DEEP = 0.6;   // face, half its flat width, strips, their spacing, half a strip, pier depth
  const LOW = -3, SILL = 6.4, BASE = 10, VENT = 320, HEAD = 330.2, TOP = 333.6, DECK = 332.8, FLOOR = (VENT - BASE) / 80;
  const cross = (q) => [[H, D], [23.9, 27.2], [23.9, 23.9], [27.2, 23.9], [D, H]].map(([a, b]) => [a - q * (a > 24 ? 1 : 0.6), b - q * (b > 24 ? 1 : 0.6)]);
  /* The whole outline, pulled in by q, corner by corner: southeast, northeast, northwest, southwest. */
  const outline = (q) => [...cross(q), ...cross(q).reverse().map(([a, b]) => [a, -b]), ...cross(q).map(([a, b]) => [-a, -b]), ...cross(q).reverse().map(([a, b]) => [-a, b])];
  for (const s of ["S", "E", "N", "W"]) {
    const F = side(s), left = F.right.map((v) => -v), q = (m, a, b, c, d, y0, y1, hint, uv) => quad(m, F.at(a, y0, b), F.at(c, y0, d), F.at(c, y1, d), F.at(a, y1, b), hint, uv);
    const lie = (m, a0, a1, b0, b1, d0, d1, y, hint) => quad(m, F.at(a0, y, d0), F.at(a1, y, d0), F.at(b1, y, d1), F.at(b0, y, d1), hint);
    /* The plain band at the top, and the one over the lobby. */
    q("granite", -H, D, H, D, HEAD, TOP, F.out); q("granite", -H, D, H, D, SILL, BASE, F.out);
    for (let i = 0; i < BAYS; i++) {
      const c = -H + PITCH * (i + 0.5), a = c - HALF, b = c + HALF, l = c - PITCH / 2, r = c + PITCH / 2, g = D - DEEP;
      /* The glass, floor by floor, then louvers in the top three floors. */
      q("strip", a, g, b, g, BASE, VENT, F.out, [[i / 8, 0], [(i + 1) / 8, 0], [(i + 1) / 8, 10], [i / 8, 10]]); q("vent", a, g, b, g, VENT, HEAD, F.out);
      /* The two slanting pier faces beside this strip, each half of a V whose edge lies on the building's face. */
      const v0 = BASE / 7.75, v1 = HEAD / 7.75, slope = (sg) => F.out.map((o, k) => o + sg * F.right[k]);
      q("pier", l, D, a, g, BASE, HEAD, slope(1), [[0, v0], [0.5, v0], [0.5, v1], [0, v1]]); q("pier", b, g, r, D, BASE, HEAD, slope(-1), [[0.5, v0], [1, v0], [1, v1], [0.5, v1]]);
      /* The undersides at the top and the ledges at the foot. */
      lie("granite", l, r, a, b, D, g, HEAD, [0, -1, 0]); lie("granite", l, r, a, b, D, g, BASE, [0, 1, 0]);
      /* The lobby: flat piers with tall glass set back between them. */
      const p = c - 0.68, w = c + 0.68, e = D - 1.4; q("granite", l, D, p, D, LOW, SILL, F.out); q("granite", w, D, r, D, LOW, SILL, F.out); q("lobby", p, e, w, e, LOW, SILL, F.out, [[0, 0], [1, 0], [1, 1], [0, 1]]);
      q("granite", p, D, p, e, LOW, SILL, F.right); q("granite", w, D, w, e, LOW, SILL, left); lie("granite", p, w, p, w, D, e, SILL, [0, -1, 0]);
    }
  }
  /* The notched corners: plain panels, all the way up. */
  for (const x of [-1, 1]) for (const z of [-1, 1]) cross(0).forEach(([a, b], i, c) => { if (i === 4) return; const [p, q] = c[i + 1], n = [[1, 1], [1, 0], [0, 1], [1, 1]][i]; quad("granite", [x * a, LOW, z * b], [x * p, LOW, z * q], [x * p, TOP, z * q], [x * a, TOP, z * b], [x * n[0], 0, z * n[1]]); });

  /* ---------- the roof ---------- */
  const out = outline(0), inn = outline(0.8), well = [19.3, 24.5, -14.6, 13.6];
  out.forEach((p, i) => { const j = (i + 1) % out.length, q = out[j], a = inn[i], b = inn[j]; quad("granite", [p[0], TOP, p[1]], [q[0], TOP, q[1]], [b[0], TOP, b[1]], [a[0], TOP, a[1]], [0, 1, 0]); const mx = (a[0] + b[0]) / 2, mz = (a[1] + b[1]) / 2; quad("granite", [a[0], DECK, a[1]], [b[0], DECK, b[1]], [b[0], TOP, b[1]], [a[0], TOP, a[1]], Math.abs(b[0] - a[0]) < 0.01 ? [-mx, 0, 0] : Math.abs(b[1] - a[1]) < 0.01 ? [0, 0, -mz] : [-mx, 0, -mz]); });
  /* The deck, with a hole for the open shaft on the east. */
  const hole = [[well[0], well[2]], [well[0], well[3]], [well[1], well[3]], [well[1], well[2]]], all = [...inn, ...hole];
  for (const f of THREE.ShapeUtils.triangulateShape((THREE.ShapeUtils.isClockWise(inn.map(([x, y]) => new THREE.Vector2(x, y))) ? inn.slice().reverse() : inn).map(([x, y]) => new THREE.Vector2(x, y)), [hole.map(([x, y]) => new THREE.Vector2(x, y))])) {
    const ring = THREE.ShapeUtils.isClockWise(inn.map(([x, y]) => new THREE.Vector2(x, y))) ? [...inn.slice().reverse(), ...hole] : all; tri("deck", ...f.map((i) => [ring[i][0], DECK, ring[i][1]]), [0, 1, 0]);
  }
  flat("dark", hole, ([x, z]) => [x, DECK - 6, z], [0, 1, 0]); hole.forEach((p, i) => { const q = hole[(i + 1) % 4]; quad("louver", [p[0], DECK - 6, p[1]], [q[0], DECK - 6, q[1]], [q[0], DECK, q[1]], [p[0], DECK, p[1]], [21.9 - (p[0] + q[0]) / 2, 0, -0.5 - (p[1] + q[1]) / 2]); });
  rim("steel", 18.7, 25.1, -15.2, 14.2, DECK, DECK + 0.6, 0.6); for (let i = 1; i < 4; i++) box("steel", 19.3, 24.5, -14.9 + i * 7.05, -14.4 + i * 7.05, DECK - 0.4, DECK + 0.5);
  /* White roofs with grey seams, north and south of the plant. */
  for (const s of [-1, 1]) {
    prism("white", [[-20.4, 20.9], [-16.2, 24.9], [16.2, 24.9], [20.4, 20.9], [15, 15.8], [-15, 15.8]].map(([a, b]) => [a, s * b]), DECK, DECK + 0.3);
    for (const [a, b, c, d] of [[0, 15.9, 0, 24.7], [-2, 16.4, -13.5, 24.6], [2, 16.4, 13.5, 24.6]]) { const l = Math.hypot(c - a, d - b), n = [-(d - b) / l * 0.35, (c - a) / l * 0.35]; quad("line", [a + n[0], DECK + 0.37, s * (b + n[1])], [c + n[0], DECK + 0.37, s * (d + n[1])], [c - n[0], DECK + 0.37, s * (d - n[1])], [a - n[0], DECK + 0.37, s * (b - n[1])], [0, 1, 0]); }
  }
  /* The window-washing track round the edge: two rails on an eight-sided loop, with ties. */
  const loop = (h, c) => [[c, h], [h, c], [h, -c], [c, -h], [-c, -h], [-h, -c], [-h, c], [-c, h]], railA = loop(27.9, 17.4), railB = loop(26.1, 16.7);
  for (const [r, w] of [[railA, 0.995], [railB, 0.994]]) r.forEach((p, i) => { const q = r[(i + 1) % 8], y = DECK + 0.5, up = (a, k) => [a[0] * k, y, a[1] * k]; quad("rust", up(p, 1), up(q, 1), up(q, w - 0.004), up(p, w - 0.004), [0, 1, 0]); quad("rust", [p[0], DECK, p[1]], [q[0], DECK, q[1]], up(q, 1), up(p, 1), [p[0] + q[0], 0, p[1] + q[1]]); });
  railA.forEach((p, i) => { const q = railA[(i + 1) % 8], a = railB[i], b = railB[(i + 1) % 8], n = Math.round(Math.hypot(q[0] - p[0], q[1] - p[1]) / 1.7), mix = (s, t, k) => [s[0] + (t[0] - s[0]) * k, DECK + 0.42, s[1] + (t[1] - s[1]) * k]; for (let k = 0; k < n; k++) { const t = (k + 0.5) / n, e = 0.12 / Math.hypot(q[0] - p[0], q[1] - p[1]); quad("white", mix(p, q, t - e), mix(p, q, t + e), mix(a, b, t + e), mix(a, b, t - e), [0, 1, 0]); } });
  /* Four big cooling fans on the west. */
  box("steel", -24.8, -18.3, -14.4, 13.8, DECK, DECK + 1.1, "steel");
  for (const v of [-10.6, -3.7, 3.2, 10.1]) {
    prism("dark", ringPts(-21.55, v, 2.85), DECK + 1.1, DECK + 1.25); prism("steel", ringPts(-21.55, v, 0.6, 0, 2 * Math.PI, 10), DECK + 1.25, DECK + 1.6);
    for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4, c = (r, t) => [-21.55 + r * Math.cos(a + t), DECK + 1.42, v + r * Math.sin(a + t)]; quad("steel", c(0.5, 0), c(2.6, -0.02), c(2.6, 0.26), c(0.5, 0.5), [0, 1, 0]); }
  }
  /* The plant: a plain pale box with louvers, a railed roof, slim aerials and the mast. */
  const PT = 340; box("white", -15.1, 14.9, -15, 14.9, DECK, PT, "pads");
  for (const s of ["N", "S"]) for (const [a, b] of [[-12.7, -8.8], [5.4, 7.7], [9, 11.5]]) { const F = side(s), d = 15.1; quad("louver", F.at(a, 334.6, d), F.at(b, 334.6, d), F.at(b, 337.6, d), F.at(a, 337.6, d), F.out); }
  rim("dark", -15.1, 14.9, -15, 14.9, PT + 0.05, PT + 0.4, 0.4); rim("dark", -15.1, 14.9, -15, 14.9, PT + 1.8, PT + 2.3, 0.4);
  for (let i = 0; i <= 10; i++) for (const e of [0, 1]) { const t = -14.9 + i * 2.95; box(i % 3 ? "dark" : "steel", t, t + 0.3, e ? 14.55 : -14.95, e ? 14.85 : -14.65, PT + 0.4, PT + 1.8); if (i && i < 10) box(i % 3 ? "dark" : "steel", e ? 14.55 : -15.05, e ? 14.85 : -14.75, t, t + 0.3, PT + 0.4, PT + 1.8); }
  for (const [u, v, h] of [[-13, -13, 4.6], [-10.5, 12.5, 5.2], [-8.6, -12, 5], [-4, 12, 4], [8.5, -12.6, 4.4], [12.6, 11, 5]]) box("steel", u, u + 0.22, v, v + 0.22, PT, PT + h);
  box("white", 0.2, 3, -3, 2.4, PT, PT + 0.9); solid("steel", new THREE.CylinderGeometry(0.32, 0.4, 7.4, 10), 3.7, PT + 3.7, 0); solid("steel", new THREE.CylinderGeometry(0.22, 0.22, 7.4, 8), 3.7, PT + 10.9, 0);
  for (let i = 0; i < 5; i++) { const y = PT + 7.7 + i * 1.35; prism("louver", ringPts(3.7, 0, 0.85, 0, 2 * Math.PI, 8), y, y + 0.85, "steel"); flat("dark", ringPts(3.7, 0, 0.85, 0, 2 * Math.PI, 8), ([x, z]) => [x, y, z], [0, -1, 0]); }

  /* ==================== the plaza ==================== */
  const W0 = -53.3, E0 = 54.2, N0 = -46.5, S0 = 72.4, CW = -26.6, CE = 28.4, UP = 2.1;   // the lot, the sunken court's sides, the terraces' height
  /* The terraces on three sides, with steps down to Randolph. */
  for (const [a, b] of [[W0, CW], [CE, E0]]) { box("stone", a, b, N0, 66.4, LOW, UP, "paving"); for (let i = 0; i < 6; i++) box("stone", a, b, 66.4 + i, 67.4 + i, LOW, UP - 0.3 * (i + 1), "paving"); }
  box("stone", CW, CE, N0, -20, LOW, UP, "paving");
  for (const a of [CW - 0.5, CE]) box("stone", a, a + 0.5, 29.6, 66.4, UP, UP + 0.9);
  /* The court's floor lies 3 m down and climbs to the street between v = 58 and 70. */
  const lift = (v) => LOW + Math.max(0, Math.min(1, (v - 58) / 12)) * 2.95;
  /* The part of a ring where v lies between lo and hi. */
  const cut = (ring, lo, hi) => [[lo, 1], [hi, -1]].reduce((r, [k, s]) => r.flatMap((p, i) => { const q = r[(i + 1) % r.length], a = s * (p[1] - k), b = s * (q[1] - k), o = a >= 0 ? [p] : []; if (a * b < 0) { const t = a / (a - b); o.push([p[0] + (q[0] - p[0]) * t, k]); } return o; }), ring);
  /* A layer laid over that floor, h thick, with its edges closed. */
  const drape = (m, ring, h, edge = m) => {
    for (const [lo, hi] of [[-60, 58], [58, 70], [70, 90]]) { const r = cut(ring, lo, hi); if (r.length > 2) flat(m, r, ([u, v]) => [u, lift(v) + h, v], [0, 1, 0.01]); }
    const area = ring.reduce((s, [x, z], i) => { const [X, Z] = ring[(i + 1) % ring.length]; return s + x * Z - X * z; }, 0), sg = Math.sign(area);
    ring.forEach(([x, z], i) => { const [X, Z] = ring[(i + 1) % ring.length]; quad(edge, [x, lift(z) - 0.1, z], [X, lift(Z) - 0.1, Z], [X, lift(Z) + h, Z], [x, lift(z) + h, z], [sg * (Z - z), 0, -sg * (X - x)]); });
  };
  drape("pale", [[CW, 20], [CE, 20], [CE, S0], [CW, S0]], 0); drape("walk", [[CW + 0.1, 29], [CE - 0.1, 29], [CE - 0.1, 33.4], [CW + 0.1, 33.4]], 0.06);
  /* The straight walk to the tower, and its steps. */
  box("walk", -0.7, 3.8, 33.4, 58, LOW - 0.1, LOW + 0.1); for (let i = 0; i < 12; i++) box("stone", -0.7, 3.8, 58 + i, 59 + i, LOW - 0.1, LOW + 0.246 * (i + 1), "walk"); box("stone", -0.7, 3.8, 70, S0 + 0.05, LOW, 0, "walk");
  /* Lawns, then planting, then the zigzag path. */
  for (const r of [[[-12.4,43.8],[-2.1,33.6],[-3.8,33.6],[-14.1,42.6]], [[3.3,33.7],[5.5,33.7],[15,42.8],[13.6,44]], [[-12.6,48.8],[-2.3,59.2],[-2.4,61.3],[-24.8,60.9]], [[3.5,49.4],[16.2,61.4],[3.3,62.5]], [[3.6,43.5],[22.2,61.5],[21.5,62.5],[3.6,45.9]]]) drape("grass", r, 0.35, "stone");
  for (const r of [[[-14.1,42.6],[-3.8,33.6],[-16.6,33.3],[-20,36.3]], [[5.5,33.7],[21,34],[21,37],[15,42.8]], [[-24.8,61.3],[-2.4,61.7],[-2.4,63.5],[-21.7,65.5],[-24.9,67]], [[-13.4,66.9],[-2.5,65.8],[-2.5,68.5]], [[-24.9,67.7],[-23.2,67.7],[-2.6,71.2],[-2.6,72.1],[-25,71.7]], [[3.3,65.2],[20.1,63.5],[22.2,62.7],[26.3,64.5],[26.1,71.5],[3.2,71.1]]]) drape("plants", r, 0.5, "stone");
  for (const r of [[[-23.1,67.3],[-21.6,65.8],[-2.4,63.8],[-2.5,65.4],[-17.5,67],[-2.5,69.4],[-2.6,70.9]], [[3.6,46.1],[21.1,62.7],[19.9,63.2],[3.3,64.9],[3.3,62.9],[17.1,61.6],[3.5,48.8]]]) drape("walk", r, 0.18);
  /* A tree: a trunk and a rounded crown. */
  const tree = (u, v, y, r, h) => { solid("trunk", new THREE.CylinderGeometry(0.1, 0.16, h, 6), u, y + h / 2, v); solid("leaf", new THREE.IcosahedronGeometry(r, 1).scale(1, 1.15, 1), u, y + h + r * 0.7, v); };
  for (const [u, v] of [[-23.7,34.9],[-17.8,36],[-23.9,42.1],[-19.3,45.9],[-24,49.2],[18.5,34.4],[24.7,34.6],[24.9,42.3],[20.8,45.7],[24.8,49.2],[18.8,55.3],[24,60.3]]) tree(u, v, LOW, 2.3, 3);
  /* Rows of trees along the lot's west and east edges, in long beds. */
  const bed = (u0, u1, v0, v1, m = "plants", h = 0.5) => { box("stone", u0, u1, v0, v1, UP, UP + h, null); box(m, u0 + 0.01, u1 - 0.01, v0 + 0.01, v1 - 0.01, UP, UP + h + 0.06); };
  bed(-52.6, -46, 26, 65.5); bed(47.6, 53.6, 26, 65.5); for (let i = 0; i < 6; i++) { tree(-49.2, 29.4 + i * 6.5, UP + 0.4, 3.1, 3); tree(50.6, 29.4 + i * 6.5, UP + 0.4, 2.9, 2.8); }
  /* Planting beds and brick strips beside the court. */
  for (let i = 0; i < 5; i++) { const v = 27.5 + i * 6.2; bed(-41.8, -37, v, v + 3.6); bed(37.6, 42.2, v, v + 3.6); box("brick", -45.8, -37, v + 4.1, v + 5.7, UP, UP + 0.07); box("brick", 37.6, 47.4, v + 4.1, v + 5.7, UP, UP + 0.07); }
  /* Flagpoles, without flags, along the court's west side. */
  for (let i = 0; i < 17; i++) solid("steel", new THREE.CylinderGeometry(0.09, 0.13, 10, 6), -28.4, UP + 5, 31 + i * 2.1);
  /* Glass pyramids over the rooms below. */
  for (const [u, v, r] of [[-43.1,47.5,1.8],[44.4,46.8,1.8],[-44.1,-31.7,2.1],[44.2,-32.3,2.1],[-50.6,18.5,1.4]]) { box("stone", u - r - 0.2, u + r + 0.2, v - r - 0.2, v + r + 0.2, UP, UP + 0.8); for (let i = 0; i < 4; i++) { const c = [[-r, -r], [r, -r], [r, r], [-r, r]], p = c[i], q = c[(i + 1) % 4]; tri("glass", [u + p[0], UP + 0.82, v + p[1]], [u + q[0], UP + 0.82, v + q[1]], [u, UP + 0.82 + r, v], [p[0] + q[0], 1, p[1] + q[1]]); } }
  /* Stepped waterfalls against the west and east edges, stepping down toward the tower into a long pool. */
  for (const s of [-1, 1]) {
    const e = s < 0 ? -52.6 : 53.6, b = (m, a, c, v0, v1, y0, y1, top) => box(m, Math.min(e - s * a, e - s * c), Math.max(e - s * a, e - s * c), v0, v1, y0, y1, top), front = [-s, 0, 0];
    b("stone", 0, 0.8, -13, 11, UP, UP + 2.9); for (const v of [-13, 10.2]) b("stone", 0.8, 6.6, v, v + 0.8, UP, UP + 0.9);
    for (let i = 0; i < 5; i++) { const x = 0.8 + i * 0.95, y = UP + 2.5 - i * 0.5, f = e - s * (x + 0.95) - s * 0.05; b("stone", x, x + 0.95, -12.2, 10.2, UP, y, "water"); quad("falls", [f, y - 0.5, -11.4], [f, y - 0.5, 9.4], [f, y, 9.4], [f, y, -11.4], front); }
    b("stone", 5.6, 6.6, -12.2, 10.2, UP, UP + 0.5); prism("brick", ringPts(s * 40.5, -1, 5, 0, 2 * Math.PI, 28), UP, UP + 0.08);
  }
  /* The north terrace: long pools, lawns and trees either side of a wide banded walk. */
  for (const [a, b] of [[-26, -7.5], [8.5, 27]]) { box("stone", a, b, N0 + 1.6, N0 + 4.4, UP, UP + 0.6); box("water", a + 0.5, b - 0.5, N0 + 2.1, N0 + 3.9, UP + 0.6, UP + 0.66); bed(a, b, N0 + 5, N0 + 9.6, "grass", 0.4); for (let i = 0; i < 3; i++) tree(a + 3 + i * 6.2, N0 + 7.3, UP + 0.4, 2, 2.4); }
  box("brick", -3.6, 4.4, N0 + 0.6, -31, UP, UP + 0.08); for (let i = 0; i < 5; i++) box("pale", -3.6, 4.4, N0 + 0.6 + i * 3.2, N0 + 1.5 + i * 3.2, UP + 0.08, UP + 0.15);
  for (const [a, b, c, d] of [[-52.6, -48.2, -43, -18], [-42.5, -36.5, -45.8, -42], [-42.2, -37, -30.5, -23], [-42.2, -37, -21, -15], [47.8, 53.6, -43, -18], [38, 45, -45.8, -42], [38.2, 43, -31, -24], [38.2, 43, -21, -15]]) bed(a, b, c, d, "grass", 0.45);
  for (const [u, v] of [[-50.4, -40], [-50.4, -32], [-50.4, -24], [50.6, -40], [50.6, -32], [50.6, -24]]) tree(u, v, UP + 0.4, 2.4, 2.6);

  /* ---------- one mesh per material ---------- */
  const g = new THREE.Group(); g.name = "Aon Center, Chicago";
  for (const [name, h] of Object.entries(heap)) {
    const b = new THREE.BufferGeometry();
    b.setAttribute("position", new THREE.Float32BufferAttribute(h.pos, 3)); b.setAttribute("normal", new THREE.Float32BufferAttribute(h.nor, 3)); b.setAttribute("uv", new THREE.Float32BufferAttribute(h.uv, 2));
    const mesh = new THREE.Mesh(b, M[name]); mesh.name = name; mesh.castShadow = mesh.receiveShadow = true; g.add(mesh);
  }
  /* Turn to the building's own grid and move to the caller's origin. */
  const C = AON_CENTER_CENTRE; g.rotation.y = TURN; g.position.set((C[0] - origin[0]) * 111320 * Math.cos(origin[1] * Math.PI / 180) + TOWER[0], 0, (origin[1] - C[1]) * M_LAT + TOWER[1]);
  return g;
}
