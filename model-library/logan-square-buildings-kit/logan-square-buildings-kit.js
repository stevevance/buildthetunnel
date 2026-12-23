// Shared parts for the old buildings round Logan Square, Chicago (logan-square-south-buildings, -north- and -west-).
// The walls, windows, shopfronts, parapets and roof units come from la-placita-buildings, next door, so the rows look like
// one place. Added here: arched openings, colour bands in a wall, round corners with smooth shading, turned shapes,
// battlements, columns, railings, steps, and light windows for back and side walls.
//
// Points on plan are [east, north] in metres from REF, as in la-placita and logan-square. Heights are metres over 181.96 m
// NAVD88. An outline runs clockwise; wall i goes from point i to i + 1, and `u` runs left to right as seen from outside.
export const REF = [-87.708, 41.9295];
const KX = 111320 * Math.cos(REF[1] * Math.PI / 180), KY = 111070;
export const shift = (o) => [(REF[0] - o[0]) * 111320 * Math.cos(o[1] * Math.PI / 180), (o[1] - REF[1]) * KY];
export const lngLat = (e, n) => [+(REF[0] + e / KX).toFixed(6), +(REF[1] + n / KY).toFixed(6)];
export const bboxOf = (rings, pad = 1.5) => { const x = rings.flat().map((p) => p[0]), n = rings.flat().map((p) => p[1]); return [...lngLat(Math.min(...x) - pad, Math.min(...n) - pad), ...lngLat(Math.max(...x) + pad, Math.max(...n) + pad)]; };
// closed flat rings [x, z, x, z, ...] round `o`, for the map
export const flatRings = (list, o) => { const [ox, oz] = shift(o); return list.map((r) => [...r, r[0]].flatMap(([e, n]) => [e + ox, -n + oz])); };
const seeded = (a) => () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };

/* ---- painted textures: near-white, so the vertex colors give each building its brick ---- */
function textures(THREE) {
  const rnd = seeded(2645);
  const make = (w, h, paint, repeat = true) => {
    const c = document.createElement("canvas"); c.width = w; c.height = h; paint(c.getContext("2d"), w, h);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
    if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping;
    return t;
  };
  // 1.6 m square: 24 courses of 8 bricks. `spread` is how far the bricks differ, `mortar` the joints' tone
  const bricks = (spread, mortar) => (g, w, h) => {
    g.fillStyle = mortar; g.fillRect(0, 0, w, h);
    const ch = h / 24, bw = w / 8;
    for (let r = 0; r < 24; r++) for (let b = 0; b < 9; b++) {
      const v = 252 - rnd() * spread, warm = rnd() * spread * 0.18, x = b * bw - (r % 2 ? bw / 2 : 0);
      g.fillStyle = `rgb(${v | 0},${(v - warm) | 0},${(v - warm * 1.7) | 0})`;
      g.fillRect(x + 1.5, r * ch + 1.5, bw - 3, ch - 3);
    }
  };
  const roof = (g, w, h) => {
    g.fillStyle = "#e4e4e2"; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 90; i++) { g.fillStyle = `rgba(${rnd() < 0.6 ? "90,88,84" : "255,255,255"},${0.03 + rnd() * 0.07})`; g.beginPath(); g.ellipse(rnd() * w, rnd() * h, 8 + rnd() * 50, 4 + rnd() * 18, 0, 0, 7); g.fill(); }
    g.fillStyle = "rgba(80,80,78,0.28)"; for (let i = 0; i < 6; i++) g.fillRect(0, i * h / 6, w, 2);
  };
  return { face: make(512, 512, bricks(30, "#d8d1c6")), common: make(512, 512, bricks(70, "#c4bcb0")), roof: make(512, 512, roof) };
}

export function buildingsKit(THREE, root, C, seed = 7) {
  const rnd = seeded(seed), T = textures(THREE), col = (() => { const m = new Map(); return (h) => { if (!m.has(h)) m.set(h, new THREE.Color(h)); return m.get(h); }; })();

  /* ---- buckets of merged faces, one per material ---- */
  const std = (o) => new THREE.MeshStandardMaterial({ roughness: 0.94, metalness: 0, ...o });
  const mats = {
    face: std({ map: T.face, vertexColors: true }), common: std({ map: T.common, vertexColors: true }), plain: std({ vertexColors: true }),
    roof: std({ map: T.roof, vertexColors: true, roughness: 0.9 }), cloth: std({ vertexColors: true, side: THREE.DoubleSide }),
  };
  const buckets = Object.fromEntries(Object.keys(mats).map((k) => [k, { p: [], n: [], uv: [], c: [] }]));
  // One flat quad (or triangle, with d null); turned to face `nrm`. `shade` multiplies the color at each corner
  // (`nrm` may be one normal, or one per corner for a rounded wall)
  const quad = (b, pts, normal, uvs, color, shade = null) => {
    const each = Array.isArray(normal[0]) ? normal : null, nrm = each ? each[0] : normal;
    const B = buckets[b], k = col(color), [a, q, r] = pts;
    const e1 = [q[0] - a[0], q[1] - a[1], q[2] - a[2]], e2 = [r[0] - a[0], r[1] - a[1], r[2] - a[2]];
    const cr = [e1[1] * e2[2] - e1[2] * e2[1], e1[2] * e2[0] - e1[0] * e2[2], e1[0] * e2[1] - e1[1] * e2[0]];
    const ok = cr[0] * nrm[0] + cr[1] * nrm[1] + cr[2] * nrm[2] >= 0;
    const order = pts.length === 3 ? (ok ? [0, 1, 2] : [0, 2, 1]) : (ok ? [0, 1, 2, 0, 2, 3] : [0, 2, 1, 0, 3, 2]);
    for (const i of order) {
      B.p.push(pts[i][0], pts[i][1], pts[i][2]); const nn = each ? each[i] : nrm; B.n.push(nn[0], nn[1], nn[2]); B.uv.push(uvs[i][0], uvs[i][1]);
      const s = shade ? shade[i] : 1; B.c.push(k.r * s, k.g * s, k.b * s);
    }
  };
  const zero = [[0, 0], [0, 0], [0, 0], [0, 0]];

  /* ---- a wall's own frame: u to the right seen from outside, d out of the wall ---- */
  const frame = (a, b) => {
    const ax = a[0], az = -a[1], dx = b[0] - ax, dz = -b[1] - az, L = Math.hypot(dx, dz), ux = dx / L, uz = dz / L;
    return { L, ux, uz, nx: -uz, nz: ux, spin: Math.atan2(-uz, ux), at: (u, y, d = 0) => [ax + ux * u - uz * d, y, az + uz * u + ux * d] };
  };

  /* ---- instanced pieces ---- */
  const lists = { box: [], glass: [], cyl: [], swag: [], bush: [] };
  const put = (list, pos, spin, size, color, vary = 0.03, tilt = 0) => lists[list].push([pos, spin, size, color, 1 + (rnd() - 0.5) * 2 * vary, tilt]);
  // (a trim starts 2 mm behind the wall's face, so its sides never lie along a reveal)
  const box = (F, u0, u1, y0, y1, d, d1, color, vary, d0 = d1 > 0 && d < 0 && d >= -0.03 ? -0.002 : d) => put("box", F.at((u0 + u1) / 2, (y0 + y1) / 2, (d0 + d1) / 2), F.spin, [u1 - u0, y1 - y0, d1 - d0], color, vary);
  // a box by its middle on plan, square to the map unless turned
  const block = (e, n, y0, w, dep, h, color, spin = 0) => put("box", [e, y0 + h / 2, -n], spin, [w, h, dep], color);
  const can = (e, n, y0, r, h, color) => put("cyl", [e, y0 + h / 2, -n], 0, [r, h, r], color);
  const pane = (F, u0, u1, y0, y1, d, color) => put("glass", F.at((u0 + u1) / 2, (y0 + y1) / 2, d), F.spin, [u1 - u0, y1 - y0, 1], color, 0.05);
  const GLASS = ["#66737a", "#6b787e", "#707c81", "#626f76"], BLIND = ["#a9a69c", "#9c9a92", "#b3afa3"];
  const some = (l) => l[(rnd() * l.length) | 0];

  /* ---- openings ---- */
  const R = 0.16;                                                  // how deep a window sits
  // A double-hung window (or `cols` of them side by side), its frame running 2 cm into the wall
  // The light kind, for back and side walls: a frame sheet with two panes on it, 6 triangles instead of about 80
  const lite = (F, h) => {
    const { u0, u1, y0, y1, f = C.whiteFrame, r = 0.12, cols = 1 } = h, m = (y0 + y1) / 2, w = (u1 - u0) / cols;
    pane(F, u0 - 0.01, u1 + 0.01, y0 - 0.01, y1 + 0.01, -r, f);
    for (let i = 0; i < cols; i++) { const a = u0 + i * w, t = rnd() < 0.3; pane(F, a + 0.07, a + w - 0.07, y0 + 0.07, m - 0.03, -r + 0.02, some(GLASS)); pane(F, a + 0.07, a + w - 0.07, m + 0.03, y1 - 0.07, -r + 0.02, t ? some(BLIND) : some(GLASS)); }
  };
  const sash = (F, h) => {
    const { u0, u1, y0, y1, f = C.whiteFrame, cols = 1, split = 0.5, tint, blind = 0.35, r = R } = h, t = 0.07, e = 0.02;
    box(F, u0 - e, u0 + t, y0 - e, y1 + e, -r - 0.05, -r + 0.05, f); box(F, u1 - t, u1 + e, y0 - e, y1 + e, -r - 0.05, -r + 0.05, f);
    box(F, u0 + t, u1 - t, y0 - e, y0 + t, -r - 0.05, -r + 0.05, f); box(F, u0 + t, u1 - t, y1 - t, y1 + e, -r - 0.05, -r + 0.05, f);
    const w = (u1 - u0) / cols;
    for (let i = 0; i < cols; i++) {
      const a = u0 + i * w, m = y0 + (y1 - y0) * split;
      if (i) box(F, a - 0.05, a + 0.05, y0 + t, y1 - t, -r - 0.05, -r + 0.04, f);
      if (split) box(F, a + (i ? 0.05 : t), a + w - (i < cols - 1 ? 0.05 : t), m - 0.03, m + 0.03, -r - 0.04, -r + 0.03, f);
      pane(F, a, a + w, y0, y1, -r - 0.03, tint || some(GLASS));
      if (!tint && rnd() < blind) pane(F, a + 0.08, a + w - 0.08, y1 - (y1 - y0) * (0.3 + rnd() * 0.3), y1 - t, -r - 0.005, some(BLIND));
    }
  };
  // A shopfront set back in its opening: a low panel, posts, a transom bar, panes, and doors where `doors` gives their spans
  const shop = (F, h) => {
    const { u0, u1, y0, y1, f = C.black, panes = 3, bulk = 0.6, trans = 0.62, doors = [], r = 0.42, bulkCol = f } = h, d = -r;
    const cuts = [u0]; let spans = [], at = u0;
    for (const [a, b] of [...doors, [u1, u1]]) { if (a - at > 0.3) { const n = Math.max(1, Math.round((a - at) / ((u1 - u0) / panes))); for (let i = 0; i < n; i++) spans.push([at + (a - at) * i / n, at + (a - at) * (i + 1) / n, false]); } if (b > a) spans.push([a, b, true]); at = b; }
    for (const [a, b, door] of spans) {
      const low = door ? y0 + 0.22 : y0 + bulk, tb = y1 - trans;
      box(F, a + 0.045, b - 0.045, y0, low, d - 0.05, d + (door ? 0.03 : 0.09), door ? f : bulkCol);
      pane(F, a, b, low, y1, d - 0.02, some(GLASS));
      if (trans) box(F, a + 0.045, b - 0.045, tb - 0.04, tb + 0.04, d - 0.05, d + 0.05, f);
      if (door) { box(F, a + 0.045, a + 0.14, low, tb - 0.04, d - 0.05, d + 0.04, f); box(F, b - 0.14, b - 0.045, low, tb - 0.04, d - 0.05, d + 0.04, f); box(F, b - 0.24, b - 0.2, y0 + 0.9, y0 + 1.25, d + 0.0, d + 0.09, C.metal); }
      cuts.push(b);
    }
    for (const c of cuts) box(F, Math.max(u0 - 0.02, c - 0.045), Math.min(u1 + 0.02, c + 0.045), y0, y1 + 0.02, d - 0.06, d + 0.07, f);
    box(F, u0 + 0.045, u1 - 0.045, y1 - 0.07, y1 + 0.02, d - 0.06, d + 0.06, f);
  };
  const door = (F, h) => { const { u0, u1, y0, y1, f = C.darkFrame, r = 0.2, glazed = true } = h; box(F, u0 - 0.02, u1 + 0.02, y0, y1 + 0.02, -r - 0.08, -r, f); if (glazed) pane(F, u0 + 0.16, u1 - 0.16, y0 + 0.75, y1 - 0.2, -r + 0.012, some(GLASS)); box(F, u1 - 0.14, u1 - 0.1, y0 + 0.95, y0 + 1.12, -r - 0.01, -r + 0.06, C.metal); };
  const blind = (F, h) => quad(h.b || "face", [F.at(h.u0, h.y0, -0.08), F.at(h.u1, h.y0, -0.08), F.at(h.u1, h.y1, -0.08), F.at(h.u0, h.y1, -0.08)], [F.nx, 0, F.nz], [[h.u0 / 1.6, h.y0 / 1.6], [h.u1 / 1.6, h.y0 / 1.6], [h.u1 / 1.6, h.y1 / 1.6], [h.u0 / 1.6, h.y1 / 1.6]], h.color);
  // A balcony cut into the wall: its back wall with a sliding door, its floor edge and a railing
  const loggia = (F, h) => { const d = -(h.r ?? 1.5); quad(h.b || "face", [F.at(h.u0, h.y0, d), F.at(h.u1, h.y0, d), F.at(h.u1, h.y1, d), F.at(h.u0, h.y1, d)], [F.nx, 0, F.nz], [[h.u0 / 1.6, h.y0 / 1.6], [h.u1 / 1.6, h.y0 / 1.6], [h.u1 / 1.6, h.y1 / 1.6], [h.u0 / 1.6, h.y1 / 1.6]], h.color, [0.62, 0.62, 0.55, 0.55]);
    const m = (h.u0 + h.u1) / 2, w = Math.min(0.95, (h.u1 - h.u0) / 2 - 0.3); for (const u of [m - w, m]) { pane(F, u, u + w, h.y0 + 0.05, h.y0 + 2.1, d + 0.03, h.f || C.whiteFrame); pane(F, u + 0.07, u + w - 0.07, h.y0 + 0.14, h.y0 + 2.02, d + 0.05, some(GLASS)); }
    for (const k of [0.1, 0.98]) box(F, h.u0, h.u1, h.y0 + k - 0.02, h.y0 + k + 0.02, -0.12, -0.08, C.iron, 0.02, -0.12); const n = Math.round((h.u1 - h.u0) / 0.24); for (let i = 1; i < n; i++) { const u = h.u0 + (h.u1 - h.u0) * i / n; box(F, u - 0.012, u + 0.012, h.y0 + 0.1, h.y0 + 0.98, -0.112, -0.088, C.iron, 0.02, -0.112); } };
  const FILL = { loggia, sash, lite, shop, door, blind, none: () => {} }, DEEP = { loggia: 1.5, sash: R, lite: 0.12, shop: 0.42, door: 0.2, blind: 0.08, none: 0.6 };
  // trims round an opening
  const surround = (F, h, color, w = 0.16, out = 0.05) => {
    box(F, h.u0 - w, h.u0, h.y0, h.y1, -0.002, out, color); box(F, h.u1, h.u1 + w, h.y0, h.y1, -0.002, out, color);
    box(F, h.u0 - w, h.u1 + w, h.y1, h.y1 + w * 1.15, -0.002, out + 0.015, color); box(F, h.u0 - w - 0.05, h.u1 + w + 0.05, h.y0 - 0.12, h.y0, -0.002, out + 0.06, color);
  };
  const sill = (F, h, color) => box(F, h.u0 - 0.08, h.u1 + 0.08, h.y0 - 0.11, h.y0, -0.002, 0.08, color);
  const lintel = (F, h, color) => box(F, h.u0 - 0.12, h.u1 + 0.12, h.y1, h.y1 + 0.2, -0.002, 0.025, color);

  /* ---- walls ---- */
  // A wall with real openings, cut on a grid; darker at the foot and for a metre under `soot`
  const wall = (F, y0, y1, o = {}) => {
    const { b = "common", color = C.common, holes = [], u0 = 0, u1 = F.L, soot = y1, wear = 1, bands = [] } = o;
    // bands: [top, color, bucket], bottom up; above the last one the wall keeps its own color
    const skin = (y) => { for (const [t, c, k] of bands) if (y < t) return [k || b, c]; return [b, color]; };
    const uniq = (l, lo, hi) => [...new Set(l.filter((v) => v >= lo - 1e-6 && v <= hi + 1e-6).map((v) => +v.toFixed(4)))].sort((p, q) => p - q);
    const us = uniq([u0, u1, ...holes.flatMap((h) => [h.u0, h.u1])], u0, u1);
    const ys = uniq([y0, y1, soot, soot - 1.1, y0 + (y0 < 0.5 ? 0.7 : 0), ...holes.flatMap((h) => [h.y0, h.y1]), ...bands.map((q) => q[0])], y0, y1);
    const shade = (u, y) => {
      let s = 1; if (y <= soot + 0.01 && y > soot - 1.1) s -= 0.2 * wear * (1 - (soot - y) / 1.1);
      if (y0 < 0.5 && y < 0.7) s -= 0.15 * wear * (1 - y / 0.7);
      return s * (1 + 0.035 * Math.sin(u * 2.7 + y * 1.9 + F.L));
    };
    const N0 = [F.nx, 0, F.nz], uv = (u, y) => [u / 1.6, y / 1.6];
    // a rounded wall blends its normals from F.na at the left end to F.nb at the right
    const lean = (u) => { const t = u / F.L, x = F.na[0] + (F.nb[0] - F.na[0]) * t, z = F.na[1] + (F.nb[1] - F.na[1]) * t, l = Math.hypot(x, z); return [x / l, 0, z / l]; };
    const Nq = (a, c) => F.na ? [lean(a), lean(c), lean(c), lean(a)] : N0;
    for (let i = 0; i + 1 < us.length; i++) for (let j = 0; j + 1 < ys.length; j++) {
      const [a, c, p, q] = [us[i], us[i + 1], ys[j], ys[j + 1]], mu = (a + c) / 2, my = (p + q) / 2;
      if (holes.some((h) => mu > h.u0 && mu < h.u1 && my > h.y0 && my < h.y1)) continue;
      const [kb, kc] = skin(my); quad(kb, [F.at(a, p), F.at(c, p), F.at(c, q), F.at(a, q)], Nq(a, c), [uv(a, p), uv(c, p), uv(c, q), uv(a, q)], kc, [shade(a, p), shade(c, p), shade(c, q), shade(a, q)]);
    }
    for (const h of holes) {
      const [kb, kc] = skin((h.y0 + h.y1) / 2), r = h.r ?? DEEP[h.t], k = h.jamb || kc, bb = h.jamb ? "plain" : kb, dim = [0.8, 0.8, 0.62, 0.62], U = [F.ux, 0, F.uz], M = [-F.ux, 0, -F.uz], deep = r + 0.04;
      quad(bb, [F.at(h.u0, h.y0), F.at(h.u0, h.y1), F.at(h.u0, h.y1, -deep), F.at(h.u0, h.y0, -deep)], U, [uv(0, h.y0), uv(0, h.y1), uv(deep, h.y1), uv(deep, h.y0)], k, dim);
      quad(bb, [F.at(h.u1, h.y0), F.at(h.u1, h.y1), F.at(h.u1, h.y1, -deep), F.at(h.u1, h.y0, -deep)], M, [uv(0, h.y0), uv(0, h.y1), uv(deep, h.y1), uv(deep, h.y0)], k, dim);
      if (h.arch) {                                                // an arched head, `arch` tall: the wall fills in over the curve, with a curved underside
        const n = h.seg || 10, c = (h.u0 + h.u1) / 2, w = (h.u1 - h.u0) / 2, s = h.y1 - h.arch, P = (i) => { const a = Math.PI * (1 - i / n); return [c + w * Math.cos(a), s + h.arch * Math.sin(a), -Math.cos(a), -Math.sin(a)]; };
        for (let i = 0; i < n; i++) {
          const p = P(i), q = P(i + 1), up = (p[3] + q[3]) / 2, al = (p[2] + q[2]) / 2;
          quad(kb, [F.at(p[0], p[1]), F.at(q[0], q[1]), F.at(q[0], h.y1), F.at(p[0], h.y1)], N0, [uv(p[0], p[1]), uv(q[0], q[1]), uv(q[0], h.y1), uv(p[0], h.y1)], kc);
          quad(bb, [F.at(p[0], p[1]), F.at(q[0], q[1]), F.at(q[0], q[1], -deep), F.at(p[0], p[1], -deep)], [F.ux * al, up, F.uz * al], [uv(p[0], 0), uv(q[0], 0), uv(q[0], deep), uv(p[0], deep)], k, [0.7, 0.7, 0.5, 0.5]);
        }
      } else quad(bb, [F.at(h.u0, h.y1), F.at(h.u1, h.y1), F.at(h.u1, h.y1, -deep), F.at(h.u0, h.y1, -deep)], [0, -1, 0], [uv(h.u0, 0), uv(h.u1, 0), uv(h.u1, deep), uv(h.u0, deep)], k, [0.7, 0.7, 0.5, 0.5]);
      quad("plain", [F.at(h.u0, h.y0), F.at(h.u1, h.y0), F.at(h.u1, h.y0, -deep), F.at(h.u0, h.y0, -deep)], [0, 1, 0], zero, C.stone, [0.9, 0.9, 0.7, 0.7]);
      FILL[h.t](F, h);
    }
  };
  // A profile [d, y] swept along a path [e, n] (left to right from outside), mitred at the corners
  const sweep = (path, prof, b, color, closed = false, shadeTop = 1) => {
    const n = path.length, P = path.map(([e, q]) => [e, -q]), segs = closed ? n : n - 1;
    const nor = (i) => { const a = P[i], c = P[(i + 1) % n], L = Math.hypot(c[0] - a[0], c[1] - a[1]); return [-(c[1] - a[1]) / L, (c[0] - a[0]) / L]; };
    const off = (i, d) => {
      const has0 = closed || i > 0, has1 = closed || i < n - 1, n0 = has0 ? nor((i - 1 + n) % n) : nor(i), n1 = has1 ? nor(i) : n0;
      const k = Math.max(0.35, 1 + n0[0] * n1[0] + n0[1] * n1[1]); return [P[i][0] + (n0[0] + n1[0]) / k * d, P[i][1] + (n0[1] + n1[1]) / k * d];
    };
    let run = 0;
    for (let i = 0; i < segs; i++) {
      const j = (i + 1) % n, N = nor(i), L = Math.hypot(P[j][0] - P[i][0], P[j][1] - P[i][1]);
      for (let k = 0; k + 1 < prof.length; k++) {
        const [d0, y0] = prof[k], [d1, y1] = prof[k + 1], a = off(i, d0), c = off(j, d0), e = off(j, d1), f = off(i, d1), l = Math.hypot(d1 - d0, y1 - y0), out = (y1 - y0) / l, up = -(d1 - d0) / l;
        quad(b, [[a[0], y0, a[1]], [c[0], y0, c[1]], [e[0], y1, e[1]], [f[0], y1, f[1]]], [N[0] * out, up, N[1] * out], [[run / 1.6, y0 / 1.6], [(run + L) / 1.6, y0 / 1.6], [(run + L) / 1.6, y1 / 1.6], [run / 1.6, y1 / 1.6]], color, up > 0.7 ? [shadeTop, shadeTop, shadeTop, shadeTop] : null);
      }
      run += L;
    }
    if (!closed && prof.length > 2) for (const [i, s] of [[0, -1], [n - 1, 1]]) {
      const N = nor(Math.min(i, n - 2)), dir = [N[1] * s, 0, -N[0] * s];
      for (const t of THREE.ShapeUtils.triangulateShape(prof.map((q) => new THREE.Vector2(q[0], q[1])), [])) quad(b, t.map((v) => { const q = off(i, prof[v][0]); return [q[0], prof[v][1], q[1]]; }), dir, zero, color);
    }
  };
  // A parapet's inner face and its coping; the outer face belongs to the wall
  const parapet = (path, roof, top, coping, closed = false, inner = C.common, t = 0.26) => {
    sweep(path, [[-t, top], [-t, roof]], "common", inner, closed);
    sweep(path, [[0, top - 0.04], [0.05, top - 0.04], [0.05, top + 0.07], [-t - 0.05, top + 0.07], [-t - 0.05, top - 0.04], [-t, top - 0.04]], "plain", coping, closed);
  };
  // A front's shaped parapet, above y0: `line` is its top edge [u, y], left to right
  const crest = (F, line, y0, o) => {
    const { b = "face", color, coping, t = 0.3, cap = 0.09, lip = 0.05, end = y0 } = o, N = [F.nx, 0, F.nz], M = [-F.nx, 0, -F.nz], uv = (u, y) => [u / 1.6, y / 1.6];
    for (let i = 0; i + 1 < line.length; i++) {
      const [a, p] = line[i], [c, q] = line[i + 1], l = Math.hypot(c - a, q - p), up = (c - a) / l, su = -(q - p) / l, K = [F.ux * su, up, F.uz * su];
      if (c - a > 1e-3) {
        quad(b, [F.at(a, y0), F.at(c, y0), F.at(c, q), F.at(a, p)], N, [uv(a, y0), uv(c, y0), uv(c, q), uv(a, p)], color, [0.96, 0.96, 0.9, 0.9]);
        quad("common", [F.at(a, y0, -t), F.at(c, y0, -t), F.at(c, q, -t), F.at(a, p, -t)], M, [uv(a, y0), uv(c, y0), uv(c, q), uv(a, p)], C.common);
      }
      const A = (d, h) => F.at(a + su * h, p + up * h, d), B = (d, h) => F.at(c + su * h, q + up * h, d);
      quad("plain", [A(lip, cap), B(lip, cap), B(-t - lip, cap), A(-t - lip, cap)], K, zero, coping);
      quad("plain", [A(lip, -0.02), B(lip, -0.02), B(lip, cap), A(lip, cap)], N, zero, coping); quad("plain", [A(-t - lip, -0.02), B(-t - lip, -0.02), B(-t - lip, cap), A(-t - lip, cap)], M, zero, coping);
    }
    for (const [i, s] of [[0, -1], [line.length - 1, 1]]) { const [u, y] = line[i]; if (y > end) quad(b, [F.at(u, end), F.at(u, end, -t), F.at(u, y, -t), F.at(u, y)], [F.ux * s, 0, F.uz * s], [uv(0, end), uv(t, end), uv(t, y), uv(0, y)], color); }
  };
  const flat = (pts, y, b, color, up = 1, scale = 6) => { const v = pts.map((p) => new THREE.Vector2(p[0], p[1])); for (const t of THREE.ShapeUtils.triangulateShape(v, [])) quad(b, t.map((i) => [pts[i][0], y, -pts[i][1]]), [0, up, 0], t.map((i) => [pts[i][0] / scale, pts[i][1] / scale]), color); };

  /* ---- a building: its outline (clockwise), and what differs from a plain common-brick wall, edge by edge ---- */
  const H = (t, u0, u1, y0, y1, o = {}) => ({ t, u0, u1, y0, y1, ...o });
  const building = ({ ring, roof, top, coping = C.clay, roofCol = C.roofGray, edges = {}, side = {}, gone = [], crested = [], round = {} }) => {
    const n = ring.length, F = ring.map((p, i) => frame(ring[(i + 1) % n], p)); for (const [i, c] of Object.entries(round)) smoothRound(F[i], c);
    flat(ring, roof, "roof", roofCol);
    F.forEach((f, i) => { const e = edges[i] || {}; if (gone.includes(i) || e.skip) return;
      const up = crested.includes(i) ? roof : top;
      if (!e.base) return wall(f, e.y0 || 0, up, { ...side, ...e });
      wall(f, 0, e.base, { b: "plain", color: C.black, soot: 99, holes: e.holes.filter((h) => h.y0 < e.base) }); wall(f, e.base, up, { ...side, ...e, holes: e.holes.filter((h) => h.y0 >= e.base) });
    });
    // the parapet runs: every edge but the missing and the crested ones, seen left to right (so against the ring's order)
    const open = (i) => gone.includes(i) || crested.includes(i), start = F.findIndex((_, i) => open(i));
    if (start < 0) parapet([...ring].reverse(), roof, top, coping, true, side.color);
    else { const trim = (p) => { const q = p.map((c) => [...c]), mv = (i, j) => { const l = Math.hypot(p[j][0] - p[i][0], p[j][1] - p[i][1]), t = Math.min(0.03, l / 4) / l; q[i] = [p[i][0] + (p[j][0] - p[i][0]) * t, p[i][1] + (p[j][1] - p[i][1]) * t]; }; mv(0, 1); mv(p.length - 1, p.length - 2); return q; };   // (its ends stop 3 cm short, so they never lie in a shaped front's face)
      let run = null; for (let k = 1; k <= n; k++) { const i = (start - k + 2 * n) % n; if (open(i)) { if (run) parapet(trim(run), roof, top, coping, false, side.color); run = null; } else { run ||= [ring[(i + 1) % n]]; run.push(ring[i]); } } if (run) parapet(trim(run), roof, top, coping, false, side.color); }
    return F;
  };
  const rows = (list, floors, o = {}) => floors.flatMap(([y0, y1]) => list.map(([u0, u1, x]) => H("sash", u0, u1, y0, y1, { ...o, ...x })));
  const trims = (F, holes, sillCol, lintCol) => holes.forEach((h) => { sill(F, h, sillCol); if (lintCol) lintel(F, h, lintCol); });
  const pipe = (F, u, y1, color = C.metal) => { box(F, u - 0.05, u + 0.05, 0.1, y1, 0.02, 0.12, color); box(F, u - 0.13, u + 0.13, y1 - 0.25, y1, 0.02, 0.2, color); };
  const patch = (F, u0, u1, y0, y1, color) => quad("common", [F.at(u0, y0, 0.02), F.at(u1, y0, 0.02), F.at(u1, y1, 0.02), F.at(u0, y1, 0.02)], [F.nx, 0, F.nz], [[u0 / 1.6 + 0.3, y0 / 1.6], [u1 / 1.6 + 0.3, y0 / 1.6], [u1 / 1.6 + 0.3, y1 / 1.6], [u0 / 1.6 + 0.3, y1 / 1.6]], color);

  /* ---- roof things ---- */
  const ac = (e, n, y, s = 1, spin = 0) => { block(e, n, y, 1.25 * s, 1.0 * s, 0.14, C.iron, spin); block(e, n, y + 0.14, 1.15 * s, 0.9 * s, 0.85 * s, "#a3a79f", spin); can(e, n, y + 0.14 + 0.85 * s, 0.34 * s, 0.06, C.iron); };
  const vent = (e, n, y, r = 0.16, h = 0.6) => { can(e, n, y, r * 0.7, h, C.metal); can(e, n, y + h, r * 1.25, 0.16, "#8f9493"); };
  const chimney = (e, n, y, w = 0.7, h = 1.6, color = C.common) => { block(e, n, y, w, w, h, color); block(e, n, y + h, w + 0.12, w + 0.12, 0.12, C.stone); };
  const hatch = (e, n, y, w, d, h = 0.35, top = "#8d999c") => { block(e, n, y, w, d, h, C.metal); block(e, n, y + h, w - 0.2, d - 0.2, 0.05, top); };

  /* ---- cloth, iron and porches ---- */
  const awning = (F, u0, u1, y1, y0, out, colors, val = 0.22) => {
    const n = colors.length > 1 ? Math.max(5, Math.round((u1 - u0) / 0.2) | 1) : Math.max(1, Math.round((u1 - u0) / 3)), l = Math.hypot(out, y1 - y0), K = [F.nx * (y1 - y0) / l, out / l, F.nz * (y1 - y0) / l];
    for (let i = 0; i < n; i++) {
      const a = u0 + (u1 - u0) * i / n, c = u0 + (u1 - u0) * (i + 1) / n, k = colors[i % colors.length];
      quad("cloth", [F.at(a, y1, 0.03), F.at(c, y1, 0.03), F.at(c, y0, out), F.at(a, y0, out)], K, zero, k, [0.88, 0.88, 1, 1]);
      quad("cloth", [F.at(a, y0, out), F.at(c, y0, out), F.at(c, y0 - val, out), F.at(a, y0 - val, out)], [F.nx, 0, F.nz], zero, k, [0.95, 0.95, 0.86, 0.86]);
    }
    for (const [u, s] of [[u0, -1], [u1, 1]]) quad("cloth", [F.at(u, y1, 0.03), F.at(u, y0, out), F.at(u, y0, 0.03)], [F.ux * s, 0, F.uz * s], zero, colors[0]);
  };
  const fence = (a, b, h = 1.5, gap = 0.16, y = 0) => {
    const F = frame(a, b), n = Math.max(2, Math.round(F.L / gap));
    for (let i = 0; i <= n; i++) { const u = F.L * i / n, post = i % 12 === 0 || i === n; box(F, u - (post ? 0.03 : 0.011), u + (post ? 0.03 : 0.011), y, y + h + (post ? 0.08 : 0), post ? -0.03 : -0.011, post ? 0.03 : 0.011, C.iron); }
    for (const k of [0.14, h - 0.12]) box(F, 0, F.L, y + k - 0.018, y + k + 0.018, -0.022, 0.022, C.iron);
  };
  // Gray wooden back porch against wall F: a deck per upper floor, posts, rails and a flight of steps between
  const porch = (F, u0, u1, decks, dep = 2.2) => {
    const topY = decks[decks.length - 1] + 1.05;
    for (const u of [u0 + 0.08, (u0 + u1) / 2, u1 - 0.08]) box(F, u - 0.07, u + 0.07, 0, topY, dep - 0.14, dep, C.wood);
    decks.forEach((y, k) => {
      box(F, u0, u1, y - 0.16, y, 0.02, dep + 0.05, C.wood);
      for (const r of [0.5, 1.0]) box(F, u0 + 0.02, u1 - 0.02, y + r - 0.04, y + r + 0.04, dep - 0.11, dep - 0.04, C.wood);
      const lo = k ? decks[k - 1] : 0, st = 9, w = (u1 - u0 - 0.5) / st;
      for (let s = 0; s < st; s++) { const u = k % 2 ? u1 - 0.25 - (s + 1) * w : u0 + 0.25 + s * w; box(F, u, u + w, lo + (y - lo) * s / st - (s ? 0.03 : 0), lo + (y - lo) * (s + 1) / st, dep + 0.03, dep + 0.95, C.wood); }
      for (const u of [u0 + 0.1, u1 - 0.1]) box(F, u - 0.05, u + 0.05, k ? lo - 0.2 : 0, y, dep + 0.95, dep + 1.05, C.wood);
    });
  };

  /* ---- added for the square ---- */
  const edge = (ring, i) => frame(ring[(i + 1) % ring.length], ring[i % ring.length]);
  // the wall line from edge i to edge j (j < i, or past the start), left to right from outside
  const run = (ring, i, j) => { const n = ring.length, o = [ring[(i + 1) % n]]; for (let k = i; ; k = (k - 1 + n) % n) { o.push(ring[k]); if (k === j) break; } return o; };
  // evenly spaced openings along a wall: n of them, w wide, between u0 and u1
  const even = (u0, u1, n, w, x) => Array.from({ length: n }, (_, i) => { const c = u0 + (u1 - u0) * (i + 0.5) / n; return [c - w / 2, c + w / 2, x]; });
  // plain side windows: about one every `gap` metres on every floor
  const sides = (L, floors, { gap = 3.2, w = 0.95, a = 0.6, z = 0.6, f } = {}) => { const n = Math.floor((L - a - z) / gap + 0.35); return n < 1 ? [] : floors.flatMap(([y0, y1]) => even(a, L - z, n, w).map(([p, q]) => H("lite", p, q, y0, y1, f ? { f } : {}))); };
  // a corner of an outline turned into an arc of radius r with n facets; the outline runs clockwise
  const rounded = (ring, i, r, n = 5) => {
    const m = ring.length, p = ring[i], a = ring[(i - 1 + m) % m], c = ring[(i + 1) % m], un = (q) => { const l = Math.hypot(q[0] - p[0], q[1] - p[1]); return [(q[0] - p[0]) / l, (q[1] - p[1]) / l]; };
    const s = un(a), t = un(c), half = Math.acos(Math.max(-1, Math.min(1, s[0] * t[0] + s[1] * t[1]))) / 2, d = r / Math.tan(half), b = [s[0] + t[0], s[1] + t[1]], bl = Math.hypot(...b), o = [p[0] + b[0] / bl * r / Math.sin(half), p[1] + b[1] / bl * r / Math.sin(half)];
    const A = Math.atan2(p[1] + s[1] * d - o[1], p[0] + s[0] * d - o[0]); let B = Math.atan2(p[1] + t[1] * d - o[1], p[0] + t[0] * d - o[0]) - A; while (B > Math.PI) B -= 2 * Math.PI; while (B < -Math.PI) B += 2 * Math.PI;
    const arc = Array.from({ length: n + 1 }, (_, k) => [o[0] + r * Math.cos(A + B * k / n), o[1] + r * Math.sin(A + B * k / n)]);
    return { ring: [...ring.slice(0, i), ...arc, ...ring.slice(i + 1)], centre: o };
  };
  // give facets smooth normals round `centre`
  const smoothRound = (F, centre) => { const q = (u) => { const p = F.at(u, 0), x = p[0] - centre[0], z = p[2] + centre[1], l = Math.hypot(x, z); return [x / l, z / l]; }; F.na = q(0); F.nb = q(F.L); return F; };
  // a turned shape: [radius, height] pairs bottom up, round [e, n], over angles a0 to a1 (degrees, 0 = east, 90 = north)
  const lathe = (b, [e, n], prof, color, k = 16, a0 = 0, a1 = 360, flat8 = false) => {
    for (let j = 0; j + 1 < prof.length; j++) { const [r0, y0] = prof[j], [r1, y1] = prof[j + 1], l = Math.hypot(r1 - r0, y1 - y0), out = (y1 - y0) / l, up = (r0 - r1) / l;
      for (let i = 0; i < k; i++) { const A = (a0 + (a1 - a0) * i / k) * Math.PI / 180, B = (a0 + (a1 - a0) * (i + 1) / k) * Math.PI / 180, M = (A + B) / 2, P = (r, t, y) => [e + r * Math.cos(t), y, -(n + r * Math.sin(t))], N = (t) => [Math.cos(t) * out, up, -Math.sin(t) * out], mid = N(M);
        const u = (t) => t * Math.max(r0, r1) / 1.6, v = (y, r) => (y + (Math.abs(out) < 0.2 ? r : 0)) / 1.6;
        const pts = [P(r0, A, y0), P(r0, B, y0), P(r1, B, y1), P(r1, A, y1)], ns = flat8 ? mid : [N(A), N(B), N(B), N(A)], uv = [[u(A), v(y0, r0)], [u(B), v(y0, r0)], [u(B), v(y1, r1)], [u(A), v(y1, r1)]];
        if (r0 < 1e-3) quad(b, [pts[0], pts[2], pts[3]], mid, [uv[0], uv[2], uv[3]], color); else if (r1 < 1e-3) quad(b, [pts[0], pts[1], pts[2]], mid, [uv[0], uv[1], uv[2]], color); else quad(b, pts, flat8 ? mid : ns, uv, color); } }
  };
  // a flat face through 3 or 4 points [e, n, y], facing up
  const face3 = (b, pts, color, scale = 1.6) => {
    const v = pts.map(([e, n, y]) => [e, y, -n]), p = v[1].map((q, i) => q - v[0][i]), q = v[2].map((w, i) => w - v[0][i]); let N = [p[1] * q[2] - p[2] * q[1], p[2] * q[0] - p[0] * q[2], p[0] * q[1] - p[1] * q[0]]; const l = Math.hypot(...N) * (N[1] < 0 ? -1 : 1); N = N.map((w) => w / l);
    const h = Math.hypot(N[0], N[2]) || 1, U = h > 0.01 ? [-N[2] / h, N[0] / h] : [1, 0]; quad(b, v, N, v.map((w) => [(w[0] * U[0] + w[2] * U[1]) / scale, (h > 0.01 ? w[1] / Math.max(0.3, h) : w[2]) / scale]), color);
  };
  // the moulding round an arched opening, `w` wide, standing `out` from the wall
  const archTrim = (F, h, color, w = 0.18, out = 0.06, legs = 0, n = 12) => {
    const c = (h.u0 + h.u1) / 2, r = (h.u1 - h.u0) / 2, s = h.y1 - h.arch, P = (i, k) => { const a = Math.PI * (1 - i / n); return [c + (r + k) * Math.cos(a), s + (h.arch + k) * Math.sin(a)]; }, N = [F.nx, 0, F.nz];
    for (let i = 0; i < n; i++) { const a = P(i, 0), b = P(i + 1, 0), d = P(i, w), e = P(i + 1, w), m = Math.PI * (1 - (i + 0.5) / n), K = [F.ux * Math.cos(m), Math.sin(m), F.uz * Math.cos(m)], J = K.map((q) => -q);
      quad("plain", [F.at(...a, out), F.at(...b, out), F.at(...e, out), F.at(...d, out)], N, zero, color, i % 2 ? [0.97, 0.97, 0.97, 0.97] : null);
      quad("plain", [F.at(...d), F.at(...e), F.at(...e, out), F.at(...d, out)], K, zero, color); quad("plain", [F.at(...a, -0.03), F.at(...b, -0.03), F.at(...b, out), F.at(...a, out)], J, zero, color, [0.75, 0.75, 0.75, 0.75]); }
    if (legs) for (const [a, b] of [[h.u0 - w, h.u0], [h.u1, h.u1 + w]]) box(F, a, b, s - legs, s, -0.002, out, color);
  };
  // battlements along a wall's top, and round a turret
  const merlons = (F, u0, u1, y, color, w = 0.42, gap = 0.36, h = 0.34, t = 0.3) => { const n = Math.max(2, Math.round((u1 - u0 + gap) / (w + gap))), p = (u1 - u0 - w) / (n - 1); for (let i = 0; i < n; i++) { const a = u0 + i * p; box(F, a, a + w, y, y + h, -t, 0.03, color, 0.03, -t); } };
  const dentils = (F, u0, u1, y, h, out, color, step = 0.4, d0 = -0.002) => { const n = Math.round((u1 - u0) / step); for (let i = 0; i < n; i++) { const a = u0 + (u1 - u0) * (i + 0.25) / n; box(F, a, a + step * 0.5, y, y + h, d0, out, color); } };
  const post = (F, u, d, y0, h, r, color) => put("cyl", F.at(u, y0 + h / 2, d), 0, [r, h, r], color);
  const column = (F, u, d, y0, h, r, color) => { post(F, u, d, y0 + 0.18, h - 0.36, r, color); box(F, u - r * 1.35, u + r * 1.35, y0, y0 + 0.18, d - r * 1.35, d + r * 1.35, color, 0.02, d - r * 1.35); box(F, u - r * 1.4, u + r * 1.4, y0 + h - 0.18, y0 + h, d - r * 1.4, d + r * 1.4, color, 0.02, d - r * 1.4); };
  // iron railing d metres out from wall F, with its two returns to the wall
  const rail = (F, u0, u1, y, d, h = 0.95, gap = 0.22, color = C.iron, back = 0) => {
    for (const k of [0.1, h]) { box(F, u0, u1, y + k - 0.02, y + k + 0.02, d - 0.02, d + 0.02, color, 0.02, d - 0.02); if (back < d - 0.1) for (const u of [u0, u1]) box(F, u - 0.02, u + 0.02, y + k - 0.02, y + k + 0.02, back, d, color, 0.02, back); }
    const n = Math.max(1, Math.round((u1 - u0) / gap)); for (let i = 0; i <= n; i++) { const u = u0 + (u1 - u0) * i / n, w = i % n ? 0.012 : 0.028; box(F, u - w, u + w, y, y + h, d - w, d + w, color, 0.02, d - w); }
  };
  // front steps up to a door at height h, from d0 out; with low side walls
  const steps = (F, u0, u1, h, d0 = 0, color = C.stone, cheek = 0.28, tread = 0.29) => {
    const n = Math.max(2, Math.round((h - 0.17) / 0.18)); for (let i = 0; i < n; i++) box(F, u0, u1, 0, 0.17 + (h - 0.17) * (n - i) / n, d0 + i * tread, d0 + (i + 1) * tread, color, 0.02, d0 + i * tread);
    if (cheek) for (const [a, b] of [[u0 - cheek, u0], [u1, u1 + cheek]]) { box(F, a, b, 0, h + 0.12, d0, d0 + n * tread * 0.45, color, 0.02, d0); box(F, a, b, 0, h * 0.55 + 0.05, d0 + n * tread * 0.45, d0 + n * tread + 0.1, color, 0.02, d0 + n * tread * 0.45); }
    return d0 + n * tread;
  };
  // a moulding along a wall line, from its [out, height] outline; shorthand for a plain belt
  const belt = (path, y, h, out, color, closed = false) => sweep(path, [[0, y], [out, y], [out, y + h], [0, y + h]], "plain", color, closed);
  const bush = (e, n, y, s, color) => put("bush", [e, y + s * 0.8, -n], rnd() * 6, [s, s, s], color, 0.1);
  const at3 = (F, u, d) => { const p = F.at(u, 0, d); return [p[0], -p[2]]; };                    // back to [east, north]
  // A round corner tower: n facets with smooth shading from angle a0 to a1 (0 = east, 90 = north). `wins` lists the facets with
  // windows; `crown` is "cone", "merlons" or "plain"
  const turret = (c, r, y0, top, { n = 8, a0 = 150, a1 = 390, floors = [], wins = [], b = "face", color, trim, f, belts = [], bands = [], crown = "plain", coneCol = C.roofDark, cone = 3, arch = 0, roof = top - 0.6 } = {}) => {
    const P = (k) => { const a = (a0 + (a1 - a0) * k / n) * Math.PI / 180; return [c[0] + r * Math.cos(a), c[1] + r * Math.sin(a)]; };
    for (let k = 0; k < n; k++) { const F = smoothRound(frame(P(k), P(k + 1)), c), m = Math.min(0.12, F.L * 0.1); wall(F, y0, top, { b, color, bands, soot: top, holes: wins.includes(k) ? floors.map(([p, q]) => H("sash", m, F.L - m, p, q, { f, ...(arch ? { arch } : {}) })) : [] });
      if (wins.includes(k)) for (const [p, q] of floors) { box(F, -0.02, F.L + 0.02, p - 0.16, p, -0.002, 0.07, trim); if (!arch) box(F, -0.02, F.L + 0.02, q, q + 0.22, -0.002, 0.05, trim); } }
    for (const [y, h, o, k] of belts) lathe("plain", c, [[r, y], [r + o, y + 0.02], [r + o, y + h - 0.02], [r, y + h]], k || trim, n * 3, a0, a1);
    if (crown === "cone") { lathe("plain", c, [[r, top - 0.02], [r + 0.32, top], [r + 0.32, top + 0.12], [r + 0.2, top + 0.14]], trim, 24); lathe("roof", c, [[r + 0.36, top + 0.1], [r * 0.45, top + cone * 0.58], [0, top + cone]], coneCol, 24); lathe("plain", c, [[0.06, top + cone - 0.15], [0.05, top + cone + 0.45], [0, top + cone + 0.6]], C.iron, 6); }
    else { lathe("common", c, [[r - 0.28, roof], [r - 0.28, top]].map(([q, y], i) => [q, i ? roof : top]), color, 20); lathe("plain", c, [[r + 0.06, top], [r - 0.32, top + 0.02]], trim, 24); lathe("roof", c, [[r - 0.28, roof], [0, roof + 0.03]], C.roofGray, 16);
      if (crown === "merlons") { const m = Math.max(8, Math.round(r * 7)); for (let i = 0; i < m; i++) { const a = i / m * 2 * Math.PI; block(c[0] + (r - 0.13) * Math.cos(a), c[1] + (r - 0.13) * Math.sin(a), top + 0.01, 0.34, 0.42, 0.38, trim, a); } } }
  };
  // An angled bay on wall F from u0 to u1, `dep` deep, its slanted sides `ins` long on plan
  const bay = (F, u0, u1, dep, ins, y0, top, { floors = [], b = "face", color, trim, f, belts = [], bands = [], cols = 1, cap = C.roofDark, lip = 0.12, wide = 0.75 } = {}) => {
    const q = [at3(F, u0, 0), at3(F, u0 + ins, dep), at3(F, u1 - ins, dep), at3(F, u1, 0)];
    for (let k = 0; k < 3; k++) { const E = frame(q[k], q[k + 1]), w = k === 1 ? Math.min(E.L * wide, 1.15 * cols + 0.2) : Math.min(E.L * 0.66, 0.95), h = floors.map(([p, r]) => H("sash", E.L / 2 - w / 2, E.L / 2 + w / 2, p, r, { f, cols: k === 1 ? cols : 1 })); wall(E, y0, top, { b, color, bands, holes: h, soot: top }); for (const o of h) { sill(E, o, trim); lintel(E, o, trim); } }
    for (const [y, h, o, k] of belts) belt(q, y, h, o, k || trim);
    flat(q, top, "roof", cap); if (y0 > 0.3) flat(q, y0, "plain", trim, -1); sweep(q, [[0, top - 0.2], [lip, top - 0.14], [lip, top + 0.05], [0, top + 0.06]], "plain", trim); return q;
  };
  // A front porch: floor at h, posts, and a flat or hipped roof; steps in front unless `stairs` is false
  const veranda = (F, u0, u1, dep, h, eave, { color = C.stone, roofCol = C.roofDark, hip = 0.7, posts = 3, r = 0.13, base = color, stairs = null, balustrade = true, tread = 0.29 } = {}) => {
    box(F, u0, u1, 0, h, 0, dep, base, 0.02, 0.002); box(F, u0 - 0.06, u1 + 0.06, h, h + 0.1, 0, dep + 0.06, color, 0.02, 0.002);
    for (let i = 0; i < posts; i++) column(F, u0 + 0.2 + (u1 - u0 - 0.4) * i / (posts - 1), dep - 0.2, h + 0.1, eave - h - 0.1, r, color); for (const u of [u0 + 0.12, u1 - 0.12]) box(F, u - 0.12, u + 0.12, h + 0.1, eave, 0, 0.14, color);
    box(F, u0 - 0.05, u1 + 0.05, eave, eave + 0.32, 0, dep + 0.03, color, 0.02, 0.002);
    const e = 0.28, a = at3(F, u0 - e, 0), b = at3(F, u1 + e, 0), c = at3(F, u1 + e, dep + e), d = at3(F, u0 - e, dep + e), y = eave + 0.33;
    if (hip) { const k = Math.min(dep, (u1 - u0) / 2 - 0.1), p = at3(F, u0 + k, 0), q = at3(F, u1 - k, 0); face3("roof", [[...d, y], [...c, y], [...q, y + hip], [...p, y + hip]], roofCol, 3); face3("roof", [[...d, y], [...a, y], [...p, y + hip]], roofCol, 3); face3("roof", [[...c, y], [...b, y], [...q, y + hip]], roofCol, 3); sweep([a, d, c, b], [[-0.3, y - 0.02], [0, y - 0.02], [0, y + 0.02]], "plain", color); }
    else box(F, u0 - e, u1 + e, y - 0.02, y + 0.12, 0, dep + e, color, 0.02, 0.002);
    const [s0, s1] = stairs || [u0 + 0.35, u0 + 1.65]; if (stairs !== false) steps(F, s0, s1, h, dep, base, 0.28, tread);
    if (balustrade) for (const [p, q] of [[u0 + 0.1, s0 - 0.1], [s1 + 0.1, u1 - 0.1]]) if (q - p > 0.4) { box(F, p, q, h + 0.85, h + 0.97, dep - 0.28, dep - 0.12, color, 0.02, dep - 0.28); for (let i = 0; i < (q - p) / 0.24; i++) box(F, p + i * 0.24 + 0.05, p + i * 0.24 + 0.15, h + 0.1, h + 0.85, dep - 0.25, dep - 0.15, color, 0.02, dep - 0.25); }
  };
  // The ground of a front yard, level with the walks logan-square draws (17 cm): `ring` is an outline, kind lawn or walk. It runs
  // on under the buildings, so no gap shows at their feet
  const ground = (ring, lawn = true, y = 0.17) => { flat(ring, y, "plain", lawn ? "#7d9650" : "#bcb9b0"); for (let i = 0; i < ring.length; i++) { const a = ring[i], b = ring[(i + 1) % ring.length], F = THREE.ShapeUtils.area(ring.map(([x, n]) => new THREE.Vector2(x, n))) < 0 ? frame(b, a) : frame(a, b); quad("plain", [F.at(0, 0), F.at(F.L, 0), F.at(F.L, y), F.at(0, y)], [F.nx, 0, F.nz], zero, "#a9a69d"); } };
  // a front fence along north-south or east-west line a to b, open at `gates` ([from, to] in metres along it), with shrubs behind
  const yardFence = (a, b, gates = [], h = 1.0, side = 1) => { const F = frame(a, b); let at = 0; for (const [g0, g1] of [...gates, [F.L, F.L]]) { if (g0 - at > 0.4) { const p = at3(F, at, 0), q = at3(F, g0, 0); fence(p, q, h, 0.24, 0.17); for (let u = at + 0.8; u < g0 - 0.4; u += 1.5) if (rnd() < 0.62) { const c = at3(F, u, -side * (0.75 + rnd() * 0.4)), k = 0.5 + rnd() * 0.4; block(c[0], c[1], 0.17, 0.9 + rnd() * 0.5, 0.8, k, rnd() < 0.5 ? "#66804b" : "#748f56", rnd() * 3); } } at = g1; } };
  const finish = () => {
  /* ---- the meshes ---- */
    for (const [k, B] of Object.entries(buckets)) { if (!B.p.length) continue;
      const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(B.p, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(B.n, 3));
      if (mats[k].map) g.setAttribute("uv", new THREE.Float32BufferAttribute(B.uv, 2)); if (mats[k].vertexColors) g.setAttribute("color", new THREE.Float32BufferAttribute(B.c, 3));
      const m = new THREE.Mesh(g, mats[k]); m.name = k; m.castShadow = m.receiveShadow = true; root.add(m);
    }
    const swag = new THREE.TorusGeometry(1, 0.2, 4, 6, Math.PI); swag.rotateX(Math.PI);
    const tuft = new THREE.BufferGeometry(); {                        // grass: two rings of blades leaning out from the middle
      const p = [], n = []; for (let i = 0; i < 16; i++) { const a = i * 2.4, r = i % 2 ? 1.25 : 0.55, h = i % 2 ? 0.75 : 1.15, c = Math.cos(a), s = Math.sin(a), w = 0.17; p.push(c * 0.25 - s * w, -0.8, s * 0.25 + c * w, c * 0.25 + s * w, -0.8, s * 0.25 - c * w, c * r, h, s * r); for (let k = 0; k < 3; k++) n.push(c * 0.3, 0.95, s * 0.3); }
      tuft.setAttribute("position", new THREE.Float32BufferAttribute(p, 3)); tuft.setAttribute("normal", new THREE.Float32BufferAttribute(n, 3));
    }
    const shapes = {
      box: [new THREE.BoxGeometry(1, 1, 1), std({ roughness: 0.88 })], glass: [new THREE.PlaneGeometry(1, 1), std({ roughness: 0.55 })], cyl: [new THREE.CylinderGeometry(1, 1, 1, 12), std({ roughness: 0.75, metalness: 0.1 })],
      swag: [swag, std({})], bush: [tuft, std({ side: THREE.DoubleSide })],
    };
    const M4 = new THREE.Matrix4(), Q = new THREE.Quaternion(), UP = new THREE.Vector3(0, 1, 0), K = new THREE.Color();
    for (const [k, list] of Object.entries(lists)) { if (!list.length) continue;
      const m = new THREE.InstancedMesh(shapes[k][0], shapes[k][1], list.length); m.name = `${k}-pieces`; m.castShadow = k !== "glass"; m.receiveShadow = true;
      list.forEach(([p, spin, s, c, v], i) => { m.setMatrixAt(i, M4.compose(new THREE.Vector3(p[0], p[1], p[2]), Q.setFromAxisAngle(UP, spin), new THREE.Vector3(s[0], s[1], s[2]))); m.setColorAt(i, K.copy(col(c)).multiplyScalar(v)); });
      m.instanceMatrix.needsUpdate = true; m.computeBoundingSphere(); root.add(m);
    }
  };
  return { quad, frame, edge, run, box, block, can, pane, put, wall, sweep, parapet, crest, flat, building, H, rows, trims, sill, lintel, surround, pipe, patch, ac, vent, chimney, hatch, awning, fence, porch, even, sides, rounded, smoothRound, lathe, face3, archTrim, merlons, dentils, post, column, rail, steps, belt, bush, at3, turret, bay, veranda, ground, yardFence, face: quad, zero, finish };
}
