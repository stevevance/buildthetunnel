/*
 * 190 South LaSalle, 190 S LaSalle St, Chicago, at the northwest corner of LaSalle and Adams, as it stands today. Exterior only.
 * A 40-story office tower finished in 1987, designed by John Burgee and Philip Johnson: a dark granite base with round arches, a lighter granite shaft,
 * and six steep stone gables under green copper roofs that close a sunken equipment court.
 *
 * LaSalle (east) and Adams (south) are the street fronts. The north wall faces a gap of about 6.6 m; a low strip on the west fills the space beside the hotel.
 *
 * Measured: outline and center (OpenStreetMap way 64393495); ridges about 174 m, court 168 m, corner roofs 151 m, eaves about 157.5 m, west strip 12.5 m
 * (2022 LiDAR); roof layout (2025 aerial). The published height is 174.7 m (573 ft).
 * Scaled from photos: gables, windows, floor height 4.1 m, base height 18.6 m (within about 2 m) and the arches in the base.
 * Assumed: north and west walls of the base, the lowest floors of the north and west walls, the doors, finial heights, depths of windows and bands.
 * Left out: lettering, signs, flags, street furniture.
 * Sources and licenses: 190-s-lasalle.md. About 33,800 triangles, 17 materials. Replaces OpenStreetMap way 64393495.
 *
 * Local metres: x east, y up, z south; y = 0 is the sidewalk, 180.84 m NAVD88, as in the neighboring models. Inside the builder, u runs east and v south from
 * the tower's center.
 */
export const SOUTH_LASALLE_190_CENTRE = [-87.632695, 41.879754];
export const SOUTH_LASALLE_190_BBOX = [-87.632983, 41.879490, -87.632454, 41.880017];   // west, south, east, north

const M_LAT = 111070;
/* OpenStreetMap's outline in metres east and south of ANCHOR, the Rookery model's center, where it was measured. */
const ANCHOR = [-87.631833, 41.879084];
const RING = [[-90.53, -102.47], [-79.46, -102.55], [-71.91, -102.61], [-63.89, -102.66], [-53.65, -102.73], [-53.52, -97.18], [-53.33, -89.43], [-53.14, -81.27], [-52.99, -74.95], [-52.83, -68.63], [-52.63, -60.49], [-52.43, -52.38], [-52.3, -46.76], [-63.11, -46.53], [-70.56, -46.37], [-78.59, -46.19], [-89.38, -45.97], [-89.4, -46.93], [-89.5, -51.89], [-94.21, -51.88], [-94.36, -60.68], [-94.77, -84.62], [-92.43, -84.67], [-90.16, -84.7], [-90.25, -88.87], [-90.41, -96.68]];
/* The tower's center from ANCHOR, and its turn from true north, counterclockwise from above. */
const MID = [-71.465, -74.48], TURN = 0.021;
/* Plan, from the center: walls at the corners (CU, CV) and the gabled bays in front of them (BU, BV), half width of a north or south bay, both edges of an east or west bay. */
const CU = 17.8, CV = 27.4, BU = 18.3, BV = 27.9, HALF = 8.2, IN = 6.1, OUT = 22.5, GAB = 14.3;
/* Heights: base, corner roofs, eaves, roof ridges, gable peaks, court floor, floor height, top row's sill, number of rows. */
const BASE = 18.6, SHOULDER = 151, EAVE = 157.6, RIDGE = 174, PEAK = 174.9, COURT = 168, FLOOR = 4.1, SILL = 146.4, ROWS = 32;
/* Roofs: half width of each roof from ridge to foot, height of the foot, and how far the court's side ridges stand from the center. */
const SPAN = 7.3, FOOT = 157.4, SIDE = 10.4;

/* The outline this model replaces, as a closed ring of local metres round origin. */
export function southLaSalle190BuildingFootprints(origin = SOUTH_LASALLE_190_CENTRE) {
  const k = 111320 * Math.cos(origin[1] * Math.PI / 180), ka = 111320 * Math.cos(ANCHOR[1] * Math.PI / 180);
  return [[...RING, RING[0]].flatMap(([x, z]) => [(ANCHOR[0] + x / ka - origin[0]) * k, (origin[1] - ANCHOR[1]) * M_LAT + z])];
}

export function buildSouthLaSalle190({ THREE, origin = SOUTH_LASALLE_190_CENTRE } = {}) {
  /* ---------- textures and materials ---------- */
  /* A repeatable random number from 0 to 1. */
  const hash = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
  const tone = (c, t) => "rgb(" + c.map((v) => Math.round(v + t)).join() + ")";
  /* A canvas texture painted by paint(context, width, height). */
  const canvas = (w, h, paint) => {
    const c = document.createElement("canvas"); c.width = w; c.height = h; paint(c.getContext("2d"), w, h);
    const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
  };
  /* Granite in courses: rows of blocks in running bond, each a slightly different shade, with thin joints. */
  const courses = (base, spread, joint, rows, cols) => canvas(1024, 1024, (g, w, h) => {
    const bh = h / rows, bw = w / cols;
    for (let r = 0; r < rows; r++) for (let c = -1; c < cols; c++) {
      const x = c * bw + (r % 2) * bw / 2, n = r * 31 + ((c + cols) % cols);
      g.fillStyle = tone(base, (hash(n) - 0.5) * spread); g.fillRect(x, r * bh, bw + 1, bh + 1);
    }
    for (let i = 0; i < 5000; i++) { g.fillStyle = i % 2 ? "rgba(60,50,46,0.07)" : "rgba(255,246,238,0.07)"; g.fillRect(hash(i) * w, hash(i + 0.4) * h, 3, 3); }
    g.fillStyle = joint; for (let r = 0; r < rows; r++) { g.fillRect(0, r * bh, w, 4); for (let c = 0; c < cols; c++) g.fillRect(c * bw + (r % 2) * bw / 2, r * bh, 3, bh); }
  });
  /* The diamond-pattern stone in the gables. */
  const diamond = canvas(256, 256, (g, w) => { g.fillStyle = "#ab998c"; g.fillRect(0, 0, w, w); g.strokeStyle = "rgba(84,70,62,0.6)"; g.lineWidth = 5; for (let i = -4; i <= 8; i++) { g.beginPath(); g.moveTo(i * 64, 0); g.lineTo(i * 64 + 256, 256); g.moveTo(i * 64, 0); g.lineTo(i * 64 - 256, 256); g.stroke(); } });
  /* Standing-seam copper: seams every 0.5 m, streaks down the slope, and patches of brown. */
  const copper = (base, stain, amount) => canvas(1024, 1024, (g, w, h) => {
    for (let i = 0; i < 32; i++) { g.fillStyle = tone(base, (hash(i + 7) - 0.5) * 16); g.fillRect(i * 32, 0, 33, h); }
    for (let i = 0; i < 90; i++) { const x = Math.floor(hash(i + 50) * 32) * 32, y = hash(i + 0.7) * h * 0.6, l = 200 + hash(i + 9) * 600, s = g.createLinearGradient(0, y, 0, y + l); s.addColorStop(0, "rgba(" + stain + "," + amount + ")"); s.addColorStop(1, "rgba(" + stain + ",0)"); g.fillStyle = s; g.fillRect(x, y, 32, l); }
    for (let i = 0; i < 32; i++) { g.fillStyle = "rgba(30,48,42,0.45)"; g.fillRect(i * 32, 0, 5, h); g.fillStyle = "rgba(225,240,230,0.25)"; g.fillRect(i * 32 + 5, 0, 3, h); }
  });
  /* Eight narrow windows side by side: dark glass, some with a lowered shade, each in a thin pale frame. */
  const panes = canvas(1024, 256, (g) => { for (let n = 0; n < 8; n++) {
    const x = n * 128, s = g.createLinearGradient(x, 0, x + 60, 256); s.addColorStop(0, tone([72, 84, 94], (hash(n) - 0.5) * 26)); s.addColorStop(1, tone([42, 50, 58], (hash(n + 9) - 0.5) * 16)); g.fillStyle = s; g.fillRect(x, 0, 128, 256);
    if (hash(n + 20) > 0.55) { g.fillStyle = "rgba(190,182,166,0.5)"; g.fillRect(x, 0, 128, 40 + hash(n + 30) * 90); }
    g.strokeStyle = "#a9aaa4"; g.lineWidth = 9; g.strokeRect(x + 4, 4, 120, 248);
  } });
  /* Four tall windows with five thin pale upright bars and four crossbars. */
  const bars = (c0, c1, bar, cols, rows) => canvas(1024, 512, (g) => { for (let n = 0; n < 4; n++) {
    const x = n * 256, s = g.createLinearGradient(x, 0, x + 120, 512); s.addColorStop(0, tone(c0, (hash(n + 3) - 0.5) * 18)); s.addColorStop(1, tone(c1, (hash(n + 13) - 0.5) * 14)); g.fillStyle = s; g.fillRect(x, 0, 256, 512);
    g.fillStyle = "rgba(190,186,172,0.14)"; g.fillRect(x, 0, 256, 60 + hash(n + 40) * 130);
    g.fillStyle = bar; for (let i = 0; i <= cols; i++) g.fillRect(x + Math.min(249, Math.max(0, i * 256 / cols - 4)), 0, 7, 512); for (const r of rows) g.fillRect(x, Math.min(505, r * 512), 256, 7);
  } });
  const tall = bars([74, 88, 98], [44, 54, 62], "#c4c5be", 6, [0, 0.12, 0.37, 0.62, 0.87, 0.99]);
  /* The lobby's arched windows: bronze bars, and glass with a warm cast. */
  const lobby = bars([112, 84, 50], [70, 54, 38], "#3a2f28", 6, [0, 0.2, 0.4, 0.6, 0.8, 0.99]);
  const gravel = canvas(256, 256, (g, w) => { g.fillStyle = "#b3aa9a"; g.fillRect(0, 0, w, w); for (let i = 0; i < 1800; i++) { g.fillStyle = i % 2 ? "rgba(80,72,60,0.13)" : "rgba(255,250,238,0.14)"; g.fillRect(hash(i) * w, hash(i + 0.4) * w, 4, 4); } g.fillStyle = "rgba(90,82,70,0.3)"; for (let i = 0; i < 4; i++) { g.fillRect(i * 64, 0, 2, w); g.fillRect(0, i * 64, w, 2); } });
  const louver = canvas(64, 64, (g) => { g.fillStyle = "#8b9196"; g.fillRect(0, 0, 64, 64); g.fillStyle = "#565c61"; for (let i = 0; i < 4; i++) g.fillRect(0, i * 16, 64, 7); });
  const mat = (o) => new THREE.MeshStandardMaterial({ roughness: 0.85, metalness: 0, ...o });
  const M = {
    stone: mat({ map: courses([178, 160, 148], 14, "rgba(92,78,70,0.5)", 8, 4) }), trim: mat({ color: "#b9a799" }), diamond: mat({ map: diamond }),
    dark: mat({ map: courses([95, 87, 85], 9, "rgba(38,33,32,0.7)", 16, 5) }), darktrim: mat({ color: "#69605d" }), blind: mat({ color: "#4a403d" }),
    copper: mat({ map: copper([134, 158, 145], "112,92,68", 0.2), roughness: 0.75 }), brown: mat({ map: copper([124, 98, 70], "76,56,40", 0.35) }),
    panes: mat({ map: panes, roughness: 0.5 }), tall: mat({ map: tall, roughness: 0.5 }), lobby: mat({ map: lobby, roughness: 0.55 }),
    iron: mat({ color: "#2f3735", side: THREE.DoubleSide }), ball: mat({ color: "#ddd6cb" }), roof: mat({ map: gravel }), unit: mat({ map: louver }), lid: mat({ color: "#b4b9bb" }), fan: mat({ color: "#4a5054" })
  };
  /* Metres covered by one repeat of each tiled texture. */
  const SIZE = { stone: 5.6, dark: 7.2, diamond: 2, copper: 16, brown: 16, roof: 6, unit: 1.6 };

  /* ---------- drawing helpers: everything is collected per material, then merged ---------- */
  const heap = {};
  const put = (m, pts, n, uvs) => { const h = heap[m] ||= { pos: [], nor: [], uv: [] }; for (let i = 0; i < 3; i++) { h.pos.push(...pts[i]); h.nor.push(...n); h.uv.push(...uvs[i]); } };
  /* One triangle, turned so that it faces the way of the hint. uvs are optional; without them the texture is laid out in metres. */
  const tri = (m, p, q, r, hint, uvs) => {
    const a = q.map((v, i) => v - p[i]), b = r.map((v, i) => v - p[i]); let n = [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
    const l = Math.hypot(...n); if (l < 1e-7) return; n = n.map((v) => v / l);
    let pts = [p, q, r], t = uvs;
    if (n[0] * hint[0] + n[1] * hint[1] + n[2] * hint[2] < 0) { n = n.map((v) => -v); pts = [p, r, q]; if (t) t = [t[0], t[2], t[1]]; }
    const s = SIZE[m] || 4; if (!t) t = pts.map(([x, y, z]) => Math.abs(n[1]) > 0.9 ? [x / s, z / s] : Math.abs(n[0]) > Math.abs(n[2]) ? [z / s, y / s] : [x / s, y / s]);
    put(m, pts, n, t);
  };
  const quad = (m, a, b, c, d, hint, uv) => { tri(m, a, b, c, hint, uv && [uv[0], uv[1], uv[2]]); tri(m, a, c, d, hint, uv && [uv[0], uv[2], uv[3]]); };
  const box = (m, u0, u1, v0, v1, y0, y1, top = m) => {
    quad(top, [u0, y1, v0], [u1, y1, v0], [u1, y1, v1], [u0, y1, v1], [0, 1, 0]);
    quad(m, [u0, y0, v1], [u1, y0, v1], [u1, y1, v1], [u0, y1, v1], [0, 0, 1]); quad(m, [u0, y0, v0], [u1, y0, v0], [u1, y1, v0], [u0, y1, v0], [0, 0, -1]);
    quad(m, [u1, y0, v0], [u1, y0, v1], [u1, y1, v1], [u1, y1, v0], [1, 0, 0]); quad(m, [u0, y0, v0], [u0, y0, v1], [u0, y1, v1], [u0, y1, v0], [-1, 0, 0]);
  };
  /* Any three.js geometry, moved into place. */
  const solid = (m, geo, x, y, z) => { const g = geo.index ? geo.toNonIndexed() : geo, p = g.attributes.position, n = g.attributes.normal; const h = heap[m] ||= { pos: [], nor: [], uv: [] }; for (let i = 0; i < p.count; i++) { h.pos.push(p.getX(i) + x, p.getY(i) + y, p.getZ(i) + z); h.nor.push(n.getX(i), n.getY(i), n.getZ(i)); h.uv.push(0, 0); } };
  /* The four fronts. Each turns (a, y, d) into model metres: a runs to the right as seen from outside, d outward from the center. */
  const S = { at: (a, y, d) => [a, y, d], out: [0, 0, 1], right: [1, 0, 0] }, E = { at: (a, y, d) => [d, y, -a], out: [1, 0, 0], right: [0, 0, -1] };
  const N = { at: (a, y, d) => [-a, y, -d], out: [0, 0, -1], right: [-1, 0, 0] }, W = { at: (a, y, d) => [-d, y, a], out: [-1, 0, 0], right: [0, 0, 1] };
  let count = 0;
  /* Texture coordinates of one window: one of n windows painted side by side, stretched over its box; full is the height that uses the whole picture. */
  const cell = (n, a0, a1, y0, full) => { const i = Math.floor(hash(++count) * n); return ([a, y]) => [(i + 0.004 + 0.992 * (a - a0) / (a1 - a0)) / n, (y - y0) / full]; };
  const PICT = { panes: 8, tall: 4, lobby: 4 };
  /* A wall with a regular grid of windows set back by rec. cols and rows are lists of [from, to]. */
  const grid = (F, m, a0, a1, y0, y1, cols, rows, d, rec, glass, full) => {
    const q = (mm, x0, x1, b, t, dd, uv) => quad(mm, F.at(x0, b, dd), F.at(x1, b, dd), F.at(x1, t, dd), F.at(x0, t, dd), F.out, uv);
    let last = a0; const left = F.right.map((v) => -v), b = d - rec;
    for (const [c0, c1] of cols) {
      q(m, last, c0, y0, y1, d); last = c1; let from = y0;
      quad(m, F.at(c0, y0, d), F.at(c0, y0, b), F.at(c0, y1, b), F.at(c0, y1, d), F.right); quad(m, F.at(c1, y0, d), F.at(c1, y0, b), F.at(c1, y1, b), F.at(c1, y1, d), left);
      for (const [r0, r1] of rows) {
        q(m, c0, c1, from, r0, d); from = r1;
        quad(m, F.at(c0, r0, d), F.at(c1, r0, d), F.at(c1, r0, b), F.at(c0, r0, b), [0, 1, 0]); quad(m, F.at(c0, r1, d), F.at(c1, r1, d), F.at(c1, r1, b), F.at(c0, r1, b), [0, -1, 0]);
        const t = PICT[glass] && cell(PICT[glass], c0, c1, r0, full || r1 - r0); q(glass, c0, c1, r0, r1, b, t && [t([c0, r0]), t([c1, r0]), t([c1, r1]), t([c0, r1])]);
      }
      q(m, c0, c1, from, y1, d);
    }
    q(m, last, a1, y0, y1, d);
  };
  const area = (p) => p.reduce((s, [x, y], i) => { const [X, Y] = p[(i + 1) % p.length]; return s + x * Y - X * y; }, 0);
  const cut = (outer, holes = []) => { const V = (p) => p.map(([x, y]) => new THREE.Vector2(x, y)), all = [...outer, ...holes.flat()]; return THREE.ShapeUtils.triangulateShape(V(outer), holes.map(V)).map((f) => f.map((i) => all[i])); };
  /* A flat plate of any outline, with openings. Each opening is {ring, rec, glass, full}. thick gives the plate edges, and back a rear face. */
  const plate = (F, m, outer, holes, d, thick = 0, back = false) => {
    const at = ([a, y], dd) => F.at(a, y, dd), inn = F.out.map((v) => -v), dir = (a, y) => [F.right[0] * a, y, F.right[2] * a];
    const rim = (p, d0, d1, sign, mm) => { const s = Math.sign(area(p)) * sign; p.forEach((P, i) => { const Q = p[(i + 1) % p.length]; quad(mm, at(P, d0), at(Q, d0), at(Q, d1), at(P, d1), dir((Q[1] - P[1]) * s, -(Q[0] - P[0]) * s)); }); };
    for (const t of cut(outer, holes.map((h) => h.ring))) { tri(m, ...t.map((p) => at(p, d)), F.out); if (back) tri(m, ...t.map((p) => at(p, d - thick)), inn); }
    if (thick) rim(outer, d, d - thick, 1, m);
    for (const h of holes) {
      rim(h.ring, d, d - h.rec, -1, m); const xs = h.ring.map((p) => p[0]), ys = h.ring.map((p) => p[1]), y0 = Math.min(...ys), t = PICT[h.glass] && cell(PICT[h.glass], Math.min(...xs), Math.max(...xs), y0, h.full || Math.max(...ys) - y0);
      for (const f of cut(h.ring)) tri(h.glass, ...f.map((p) => at(p, d - h.rec)), F.out, t && f.map(t));
    }
  };
  /* Outlines: a round-arched opening, and the half ring of stone round its head. */
  const arch = (c, half, y0, spring, n = 14) => [[c - half, y0], [c + half, y0], ...Array.from({ length: n + 1 }, (_, i) => [c + half * Math.cos(Math.PI * i / n), spring + half * Math.sin(Math.PI * i / n)])];
  const hood = (c, r0, r1, y, n = 14) => { const p = (r, i) => [c + r * Math.cos(Math.PI * i / n), y + r * Math.sin(Math.PI * i / n)], k = Array.from({ length: n + 1 }, (_, i) => i); return [...k.map((i) => p(r1, i)), ...k.reverse().map((i) => p(r0, i))]; };
  const rect = (a0, a1, y0, y1) => [[a0, y0], [a1, y0], [a1, y1], [a0, y1]];
  /* The plan as one outline, grown by o; and a slab of it, for the ledges that wrap the whole tower. */
  const half = (o, corner) => corner ? [[HALF + o, BV + o], [HALF + o, CV + o], [CU + o, CV + o], [CU + o, OUT + o], [BU + o, OUT + o], [BU + o, IN - o], [CU + o, IN - o]] : [[HALF + o, BV + o], [HALF + o, OUT + o], [BU + o, OUT + o], [BU + o, IN - o], [CU + o, IN - o]];
  const plan = (o, corner) => { const q = half(o, corner), r = [...q].reverse(), f = (p, a, b) => p.map(([u, v]) => [u * a, v * b]); return [...f(q, 1, 1), ...f(r, 1, -1), ...f(q, -1, -1), ...f(r, -1, 1)]; };
  const slab = (m, o, y0, y1, corner = true, top = m) => {
    const p = plan(o, corner), s = Math.sign(area(p)); p.forEach(([u, v], i) => { const [U, V] = p[(i + 1) % p.length]; quad(m, [u, y0, v], [U, y0, V], [U, y1, V], [u, y1, v], [(V - v) * s, 0, -(U - u) * s]); });
    for (const t of cut(p)) { tri(top, ...t.map(([u, v]) => [u, y1, v]), [0, 1, 0]); tri(m, ...t.map(([u, v]) => [u, y0, v]), [0, -1, 0]); }
  };

  /* ---------- the parts of each front, left to right: corner walls, gabled bays, and the wall between two bays ---------- */
  const fronts = [[S, CV, BV, [[-CU, -HALF, "corner"], [-HALF, HALF, "bay"], [HALF, CU, "corner"]]], [N, CV, BV, [[-CU, -HALF, "corner"], [-HALF, HALF, "bay"], [HALF, CU, "corner"]]]];
  for (const F of [E, W]) fronts.push([F, CU, BU, [[-CV, -OUT, "corner"], [-OUT, -IN, "bay"], [-IN, IN, "mid"], [IN, OUT, "bay"], [OUT, CV, "corner"]]]);
  const smallRows = Array.from({ length: ROWS }, (_, k) => [SILL - FLOOR * (ROWS - 1 - k), SILL - FLOOR * (ROWS - 1 - k) + 2]);
  const tallRows = [[19.25, 21.25], ...Array.from({ length: 15 }, (_, j) => [137.4 - 8.2 * (14 - j), 144.24 - 8.2 * (14 - j)])];
  /* n windows of the given width, evenly spaced round c. */
  const row = (c, n, pitch, w) => Array.from({ length: n }, (_, i) => { const x = c + (i - (n - 1) / 2) * pitch; return [x - w / 2, x + w / 2]; });

  for (const [F, flat, bay, parts] of fronts) for (const [a0, a1, kind] of parts) {
    const c = (a0 + a1) / 2, street = F === S || F === E, d = kind === "bay" ? bay : flat, left = F.right.map((v) => -v), n = kind === "corner" ? (a1 - a0 > 7 ? 6 : 3) : 7;
    /* The half metre that a bay stands forward of the walls beside it, from the ground to the corner roofs. */
    if (kind === "bay") for (const [m, y0, y1, o] of [["dark", 0, BASE, 0.2], ["stone", BASE, SHOULDER, 0]]) for (const [a, h] of [[a0 - o, left], [a1 + o, F.right]]) quad(m, F.at(a, y0, flat + o), F.at(a, y0, bay + o), F.at(a, y1, bay + o), F.at(a, y1, flat + o), h);

    /* ----- the dark base: 0.2 m forward of the shaft ----- */
    const o = kind === "bay" ? 0.2 : kind === "mid" ? -0.2 : 0, b0 = a0 - (kind === "corner" && a0 < 0 ? 0.2 : o), b1 = a1 + (kind === "corner" && a1 > 0 ? 0.2 : o), e0 = kind === "corner" && a0 > 0 ? a0 + 0.2 : b0, e1 = kind === "corner" && a1 < 0 ? a1 - 0.2 : b1, D = d + 0.2, holes = [];
    /* A round-arched opening with a raised stone hood. */
    const portal = (w, spring, glass, rec) => { holes.push({ ring: arch(c, w, 0.35, spring), rec, glass }); plate(F, "darktrim", hood(c, w + 0.02, w + 0.62, spring), [], D + 0.14, 0.14); };
    if (street && ((F === S && kind === "bay") || kind === "mid")) portal(2.9, 9.4, "lobby", 0.7);
    else if (F === E && kind === "bay") portal(1.55, 10.6, "lobby", 0.7);
    else if (F === S && kind === "corner") { holes.push({ ring: rect(c - 1.5, c + 1.5, 0.6, 9.5), rec: 0.25, glass: "blind" }, { ring: arch(c, 1.5, 10.1, 10.6), rec: 0.25, glass: "blind" }); plate(F, "darktrim", hood(c, 1.52, 2.05, 10.6), [], D + 0.12, 0.12); }
    plate(F, "dark", rect(e0, e1, 0, 13.6), holes, D);
    /* The door frames inside the street arches: a crossbar, posts and dark doors. */
    if (F === E && kind === "bay") { plate(F, "blind", rect(c - 1.5, c + 1.5, 0.36, 3.2), [], D - 0.5); plate(F, "darktrim", rect(c - 1.53, c + 1.53, 3.2, 3.6), [], D - 0.4, 0.28); }
    else if (street && (kind === "mid" || kind === "bay")) { for (const x of [-1.45, 0, 1.45]) plate(F, "blind", rect(c + x - 0.6, c + x + 0.6, 0.36, 2.9), [], D - 0.5); plate(F, "darktrim", rect(c - 2.86, c + 2.86, 2.95, 3.4), [], D - 0.4, 0.28); }
    /* The top row of small square openings between piers. */
    const slots = kind === "bay" ? [-5.2, 0, 5.2].flatMap((x) => row(c + x, 3, 1.3, 0.85)) : row(c, kind === "corner" && n === 6 ? 6 : n === 3 ? 3 : 7, 1.45, 0.9);
    grid(F, "dark", e0, e1, 14.4, 17.9, slots, [[15.2, 17.2]], D, 0.45, "panes");

    /* ----- the shaft ----- */
    if (kind !== "bay") { grid(F, "stone", a0, a1, BASE, SHOULDER, row(c, n, 1.6, 0.88), smallRows, d, 0.22, "panes"); }
    else {
      const cols = [-4.7, 0, 4.7].map((x) => [c + x - 1.87, c + x + 1.87]);
      grid(F, "stone", a0, a1, BASE, 145, cols, tallRows, d, 0.4, "tall", 6.84);
      plate(F, "stone", rect(a0, a1, 145, SHOULDER), [-4.7, 0, 4.7].map((x) => ({ ring: arch(c + x, 1.87, 145.7, 147.1), rec: 0.4, glass: "tall", full: 6.84 })), d);
      for (const x of [-4.7, 0, 4.7]) plate(F, "trim", hood(c + x, 1.89, 2.33, 147.1), [], d + 0.12, 0.12);

      /* ----- the gable: four windows, then two, then a round one, under a steep coping that curls out at its feet ----- */
      const w = (x0, x1, y0, y1) => ({ ring: rect(c + x0, c + x1, y0, y1), rec: 0.35, glass: "tall", full: 4.9 });
      plate(F, "stone", rect(a0, a1, SHOULDER, 157.2), [w(-5, -2.95, 152.3, 156.9), w(-2.4, -0.35, 152.3, 156.9), w(0.35, 2.4, 152.3, 156.9), w(2.95, 5, 152.3, 156.9)], d);
      const round = Array.from({ length: 20 }, (_, i) => [c + 1.05 * Math.cos(i * Math.PI / 10), 165.1 + 1.05 * Math.sin(i * Math.PI / 10)]);
      plate(F, "stone", [[c - HALF, EAVE], [c + HALF, EAVE], [c + 6.8, 158.6], [c, 174]], [w(-2.4, -0.35, 157.9, 162.6), w(0.35, 2.4, 157.9, 162.6), { ring: round, rec: 0.35, glass: "tall" }], d);
      plate(F, "trim", Array.from({ length: 21 }, (_, i) => [c + 1.65 * Math.cos(i * Math.PI / 10.5), 165.1 + 1.65 * Math.sin(i * Math.PI / 10.5)]), [{ ring: round.map(([a, y]) => [a, y]), rec: 0.15, glass: "tall" }], d + 0.15, 0.15);
      for (const s of [-1, 1]) {
        plate(F, "diamond", [[c + s * 2.75, 158.2], [c + s * 5.5, 158.2], [c + s * 2.75, 163.9]], [], d + 0.07, 0.07);
        /* Half the coping, from the curled foot to the peak. */
        const rake = [[0, PEAK], [3.4, 167.05], [6.3, 160.35], [7, 159.2], [7.8, 158.6], [9.2, 158.45], [9.2, 157.7], [8.2, 157.3], [6.7, 157.7], [5.7, 159.5], [2.9, 165.9], [0, 172.6]].map(([x, y]) => [c + s * x, y]);
        plate(F, "trim", rake, [], d + 0.35, 1.5, true);
        /* The stone ball on its foot. */
        const [x, , z] = F.at(c + s * 8, 0, d - 0.4); solid("trim", new THREE.CylinderGeometry(0.32, 0.42, 0.4, 8), x, 158.7, z); solid("ball", new THREE.SphereGeometry(0.76, 14, 9), x, 159.55, z);
      }
      plate(F, "diamond", [[c - 1, 167.4], [c + 1, 167.4], [c, 170]], [], d + 0.07, 0.07);
      /* The finial. */
      const [x, , z] = F.at(c, 0, d - 0.4); solid("iron", new THREE.CylinderGeometry(0.05, 0.2, 2.2, 6), x, PEAK + 0.95, z); solid("iron", new THREE.SphereGeometry(0.24, 8, 6), x, PEAK + 0.3, z); solid("iron", new THREE.SphereGeometry(0.16, 6, 4), x, PEAK + 2.05, z); solid("iron", new THREE.CylinderGeometry(0.02, 0.05, 2.2, 5), x, PEAK + 3.1, z);
    }
    /* The wall above the shaft between two gables, with three small arched windows. */
    if (kind === "mid") {
      plate(F, "stone", rect(a0, a1, SHOULDER, 157.2), [-2, 0, 2].map((x) => ({ ring: arch(x, 0.72, 151.7, 153.6, 10), rec: 0.3, glass: "tall", full: 5 })), d);
      for (const x of [-2, 0, 2]) plate(F, "trim", hood(x, 0.74, 0.97, 153.6, 10), [], d + 0.1, 0.1);
      for (const [a, h] of [[a0, F.right], [a1, left]]) quad("stone", F.at(a, SHOULDER, flat), F.at(a, SHOULDER, bay), F.at(a, 157.2, bay), F.at(a, 157.2, flat), h);
    }
  }
  /* The walls behind the four corner roofs, each with a small arched window, and the sides of the north and south bays. */
  for (const F of [S, N]) for (const s of [-1, 1]) {
    const lo = Math.min(s * HALF, s * BU), hi = Math.max(s * HALF, s * BU), c = s * 13.2;
    plate(F, "stone", rect(lo, hi, SHOULDER, 157.2), [{ ring: arch(c, 0.75, 151.9, 154.1, 10), rec: 0.3, glass: "tall", full: 5 }], OUT);
    plate(F, "trim", hood(c, 0.77, 1.1, 154.1, 10), [], OUT + 0.1, 0.1);
    quad("stone", F.at(s * HALF, SHOULDER, OUT), F.at(s * HALF, SHOULDER, BV), F.at(s * HALF, 157.2, BV), F.at(s * HALF, 157.2, OUT), F.right.map((v) => v * s));
  }

  /* ---------- ledges that wrap the tower ---------- */
  slab("darktrim", 0.5, 13.6, 14.4); slab("darktrim", 0.55, 17.9, BASE); slab("trim", 0.18, 150.5, SHOULDER, true, "roof"); slab("trim", 0.15, 157.2, EAVE, false);
  /* A low rim round each corner roof, and one box of equipment on the southeast one. */
  for (const s of [-1, 1]) for (const t of [-1, 1]) { const r = (u0, u1, v0, v1) => box("trim", Math.min(s * u0, s * u1), Math.max(s * u0, s * u1), Math.min(t * v0, t * v1), Math.max(t * v0, t * v1), SHOULDER, 151.6); r(HALF, CU + 0.12, CV - 0.35, CV + 0.12); r(CU - 0.35, CU + 0.12, OUT, CV - 0.35); }
  box("unit", 11.5, 15, 23.6, 25, SHOULDER, 152.2, "lid");

  /* ---------- the copper roofs: crossing ridges all at one height ---------- */
  const slope = (RIDGE - FOOT) / SPAN, low = (RIDGE - COURT) / slope + 0.4, yLow = RIDGE - low * slope;
  for (const t of [-1, 1]) {
    const v = t * GAB, u1 = BU - 0.9, foot = v + t * SPAN, inner = v - t * SPAN;
    /* The long east-west roof: its outer slope, then its inner slope, brown where it faces the court. */
    quad("copper", [-u1, RIDGE, v], [u1, RIDGE, v], [u1, FOOT, foot], [-u1, FOOT, foot], [0, 1, t]);
    for (const s of [-1, 1]) quad("copper", [s * SIDE, RIDGE, v], [s * u1, RIDGE, v], [s * u1, FOOT, inner], [s * SIDE, FOOT, inner], [0, 1, -t]);
    quad("brown", [-SIDE, RIDGE, v], [SIDE, RIDGE, v], [SIDE, yLow, v - t * low], [-SIDE, yLow, v - t * low], [0, 1, -t]);
    /* The short roof out to the north or south gable. */
    for (const s of [-1, 1]) quad("copper", [0, RIDGE, v], [0, RIDGE, t * (BV - 0.9)], [s * SPAN, FOOT, t * (BV - 0.9)], [s * SPAN, FOOT, v], [s, 1, 0]);
    /* The roof along the east or west side: green outside, brown toward the court. */
    quad("copper", [t * SIDE, RIDGE, -GAB], [t * SIDE, RIDGE, GAB], [t * (SIDE + SPAN), FOOT, GAB], [t * (SIDE + SPAN), FOOT, -GAB], [t, 1, 0]);
    quad("brown", [t * SIDE, RIDGE, -GAB], [t * SIDE, RIDGE, GAB], [t * (SIDE - low), yLow, GAB], [t * (SIDE - low), yLow, -GAB], [-t, 1, 0]);
  }
  quad("roof", [-8, COURT, -12], [8, COURT, -12], [8, COURT, 12], [-8, COURT, 12], [0, 1, 0]);

  /* ---------- iron cresting on every ridge: two rails, a ring every 1.3 m and a short spike between rings ---------- */
  const crest = (x0, z0, x1, z1) => {
    const len = Math.hypot(x1 - x0, z1 - z0), n = Math.round(len / 1.3), alongX = z0 === z1, w = 0.05, y = RIDGE + 0.05;
    for (const h of [0, 1.08]) box("iron", Math.min(x0, x1) - (alongX ? 0 : w), Math.max(x0, x1) + (alongX ? 0 : w), Math.min(z0, z1) - (alongX ? w : 0), Math.max(z0, z1) + (alongX ? w : 0), y - (h ? 0 : 0.15) + h, y + h + 0.08);
    for (let i = 0; i < n; i++) { const f = (i + 0.5) / n, g = new THREE.RingGeometry(0.38, 0.52, 12); if (!alongX) g.rotateY(Math.PI / 2); solid("iron", g, x0 + (x1 - x0) * f, y + 0.6, z0 + (z1 - z0) * f); const q = i / n, px = x0 + (x1 - x0) * q, pz = z0 + (z1 - z0) * q; if (i) quad("iron", [px - (alongX ? w : 0), y, pz - (alongX ? 0 : w)], [px + (alongX ? w : 0), y, pz + (alongX ? 0 : w)], [px + (alongX ? w : 0), y + 1.4, pz + (alongX ? 0 : w)], [px - (alongX ? w : 0), y + 1.4, pz - (alongX ? 0 : w)], alongX ? [0, 0, 1] : [1, 0, 0]); }
  };
  for (const t of [-1, 1]) { crest(-BU + 1.1, t * GAB, BU - 1.1, t * GAB); crest(0, t * (GAB + 0.2), 0, t * (BV - 1.1)); crest(t * SIDE, -GAB + 0.2, t * SIDE, GAB - 0.2); }

  /* ---------- equipment in the court: four cooling units with fans, pipes between them, and smaller boxes ---------- */
  for (const u of [-3.2, 3.2]) for (const v of [-5.4, 3.2]) {
    box("fan", u - 1.5, u + 1.5, v - 3.6, v + 3.6, COURT, 169.2); box("unit", u - 1.7, u + 1.7, v - 3.8, v + 3.8, 169.2, 172.6, "lid");
    for (const k of [-2.5, 0, 2.5]) { solid("lid", new THREE.CylinderGeometry(1.05, 1.15, 0.7, 14, 1, true), u, 172.95, v + k); solid("fan", new THREE.CylinderGeometry(1, 1, 0.1, 14), u, 173.05, v + k); }
  }
  box("lid", -0.9, -0.45, -9.6, 7, 169.6, 170.05); box("lid", 0.45, 0.9, -9.6, 7, 169.6, 170.05); for (const v of [-7.6, -3.4, 1, 5.2]) box("lid", -1.7, 1.7, v - 0.15, v + 0.15, 169.7, 169.95);
  box("trim", -6.2, 0.2, 8.4, 9.8, COURT, 169.6, "lid"); box("trim", 5.9, 7.2, -9.6, -7.4, COURT, 170.2, "lid"); box("trim", 5.9, 7.2, 1, 3.4, COURT, 170.2, "lid"); box("unit", -2.4, 2.4, -11, -9.9, COURT, 169.8, "lid");

  /* ---------- the low strip between the tower and the hotel ---------- */
  box("dark", -23, -18.2, -10.4, 22, 0, 12.1, "roof"); box("darktrim", -23.05, -18.2, 21.6, 22.1, 12.1, 12.5); box("darktrim", -23.05, -18.2, -10.5, -10, 12.1, 12.5); box("darktrim", -23.05, -22.6, -10, 21.6, 12.1, 12.5);

  /* ---------- one mesh per material ---------- */
  const g = new THREE.Group(); g.name = "190 S LaSalle St, Chicago";
  for (const [name, h] of Object.entries(heap)) {
    const b = new THREE.BufferGeometry();
    b.setAttribute("position", new THREE.Float32BufferAttribute(h.pos, 3)); b.setAttribute("normal", new THREE.Float32BufferAttribute(h.nor, 3)); b.setAttribute("uv", new THREE.Float32BufferAttribute(h.uv, 2));
    const mesh = new THREE.Mesh(b, M[name]); mesh.name = name; mesh.castShadow = mesh.receiveShadow = true; g.add(mesh);
  }
  /* Turn to the street grid and move from the tower's center to the caller's origin. */
  const k = 111320 * Math.cos(origin[1] * Math.PI / 180), ka = 111320 * Math.cos(ANCHOR[1] * Math.PI / 180);
  g.rotation.y = TURN; g.position.set((ANCHOR[0] + MID[0] / ka - origin[0]) * k, 0, (origin[1] - ANCHOR[1]) * M_LAT + MID[1]);
  return g;
}
