// Ontario Street Lofts, 411-451 W Ontario St, River North, Chicago (OpenStreetMap way 210679961).
//
// Three seven-story warehouses built side by side in the 1910s and joined as condominiums by LR Development in 1993-95:
//   - west, 175 ft of frontage: for the J. C. Whitney Co., tea importers; S. N. Crowen, architect (announced October 1915);
//   - center, 120 ft: announced in the same article;
//   - east, 150 x 100 ft, reinforced concrete: for Birmingham & Seaman, paper dealers; Paul Gerhardt, architect (June 1915).
// The south wall curves because it follows the old Milwaukee Road switch tracks.
//
// Where the numbers come from (sources: ontario-street-lofts.md):
//   - Outline: OpenStreetMap, smoothed, checked against Cook County's 2025 orthophoto (about 1 m).
//   - Heights: scaled, not LiDAR (the State's server timed out). A camera solution for David Wilson's 2013 photo puts the parapet
//     at 29.3 m and the floors 3.5 m apart, +-1.5 m overall.
//   - South curve, west building: window places, 2- and 3-light sash, balconies, wall anchors, railing and brick from that photo.
//   - Rooftop: every deck, penthouse, skylight and condenser group is placed from the 2025 orthophoto; their heights are assumed.
//   - Entrance canopy, garage drive, loading bay, tree pits: placed from the orthophoto.
// Assumed: the whole Ontario Street front beyond "red brick and limestone" (no openly licensed photo shows it), the east wall, the
//   south wall of the east building, which floors have balconies east of the photo's view, penthouse windows, plants, furniture.
//
//   import * as THREE from "three";
//   import { buildOntarioStreetLofts } from "./ontario-street-lofts.js";
//   scene.add(buildOntarioStreetLofts({ THREE }));
//
// Local meters: x east, z south, y up from street level, round origin ([lon, lat]). Needs a DOM with <canvas> for the brick.
// 58,464 triangles, 29 materials (tools/model-views.mjs --check, December 24, 2026).
// Replaces OpenStreetMap way 210679961.
export const ONTARIO_STREET_LOFTS_CENTRE = [-87.639762, 41.892887];
export const ONTARIO_STREET_LOFTS_BBOX = [-87.640667, 41.892711, -87.639014, 41.893076];   // west, south, east, north: sidewalk and balconies included

const KZ = 111070, kx = (lat) => 111320 * Math.cos(lat * Math.PI / 180);
const offsetFrom = (origin) => [(ONTARIO_STREET_LOFTS_CENTRE[0] - origin[0]) * kx(origin[1]), (origin[1] - ONTARIO_STREET_LOFTS_CENTRE[1]) * KZ];

// OpenStreetMap's outline, in meters from the center
const OSM_RING = [[-73.9, -12.8], [-68.2, -5.5], [-63.2, -0.6], [-59.7, 2.6], [-54.8, 7.1], [-49.8, 10.6], [-44.8, 12.9], [-37.5, 15.1],
  [-30.5, 16.7], [-23.8, 17.4], [-17.6, 17.1], [-12.4, 16.4], [-6.0, 15.1], [-0.3, 13.4], [6.2, 12.0], [10.7, 11.2], [15.8, 10.8],
  [15.9, 16.2], [60.7, 15.3], [60.2, -14.7]];

// The outline this model stands on, as closed rings [x, z, x, z, ...], for hiding the basemap's building
export function ontarioStreetLoftsBuildingFootprints(origin = ONTARIO_STREET_LOFTS_CENTRE) {
  const [ox, oz] = offsetFrom(origin);
  const ring = OSM_RING.flatMap(([x, z]) => [x + ox, z + oz]);
  return [[...ring, ring[0], ring[1]]];
}
export const ontarioStreetLoftsSite = ontarioStreetLoftsBuildingFootprints;

// ---- heights, meters above the street ----
const PARAPET = 29.3, ROOF = 28.3, FLOOR = 3.53, HEAD7 = 27.9, WIN_H = 2.4;
const headOf = (floor) => HEAD7 - FLOOR * (7 - floor);          // top of the windows on a floor (2 to 7)

const seeded = (s) => () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
const PX = 0.0762;                                              // the orthophoto crop: 3 inches a pixel, center at (1120, 560)
const atPx = (x, y) => [(x - 1120) * PX, (y - 560) * PX];

// A path in plan with its length, a point at any distance along it and the outward direction there
function makePath(points, inside) {
  const len = [0];
  for (let i = 1; i < points.length; i++) len.push(len[i - 1] + Math.hypot(points[i][0] - points[i - 1][0], points[i][1] - points[i - 1][1]));
  const seg = (s) => { let i = 1; while (i < points.length - 1 && len[i] < s) i++; return i; };
  const at = (s) => { const i = seg(s), t = (s - len[i - 1]) / (len[i] - len[i - 1]), a = points[i - 1], b = points[i]; return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]; };
  const raw = (s) => { const a = at(Math.max(0, s - 0.6)), b = at(Math.min(len[len.length - 1], s + 0.6)), d = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(b[1] - a[1]) / d, -(b[0] - a[0]) / d]; };
  const m = at(len[len.length - 1] / 2), n = raw(len[len.length - 1] / 2);
  const sign = (m[0] - inside[0]) * n[0] + (m[1] - inside[1]) * n[1] > 0 ? 1 : -1;
  return { len, total: len[len.length - 1], at, out: (s) => { const r = raw(s); return [r[0] * sign, r[1] * sign]; } };
}

// Catmull-Rom through the control points, so the track-side wall reads as one smooth curve
function smooth(ctrl, step) {
  const out = [];
  for (let i = 0; i < ctrl.length - 1; i++) {
    const p1 = ctrl[i], p2 = ctrl[i + 1], p0 = ctrl[i - 1] || [2 * p1[0] - p2[0], 2 * p1[1] - p2[1]], p3 = ctrl[i + 2] || [2 * p2[0] - p1[0], 2 * p2[1] - p1[1]];
    const n = Math.max(2, Math.round(Math.hypot(p2[0] - p1[0], p2[1] - p1[1]) / step));
    for (let k = 0; k < n; k++) {
      const t = k / n;
      out.push([0, 1].map((c) => 0.5 * (2 * p1[c] + (p2[c] - p0[c]) * t + (2 * p0[c] - 5 * p1[c] + 4 * p2[c] - p3[c]) * t * t + (3 * p1[c] - p0[c] - 3 * p2[c] + p3[c]) * t * t * t)));
    }
  }
  out.push(ctrl[ctrl.length - 1]);
  return out;
}

export function buildOntarioStreetLofts({ THREE, origin = ONTARIO_STREET_LOFTS_CENTRE } = {}) {
  const [ox, oz] = offsetFrom(origin);
  const group = new THREE.Group();
  group.name = "Ontario Street Lofts";

  // ---- materials ----
  // Running-bond brick, 3 m a tile, with per-brick color changes and soft patches of grime
  function brick(base, mortar, spread, seed) {
    const c = document.createElement("canvas"); c.width = c.height = 512;
    const g = c.getContext("2d"), rnd = seeded(seed), rows = 40, cols = 14, h = 512 / rows, w = 512 / cols;
    g.fillStyle = mortar; g.fillRect(0, 0, 512, 512);
    for (let r = 0; r < rows; r++) for (let k = 0; k < cols; k++) {
      const v = (rnd() - 0.5) * spread, x = k * w + (r % 2) * w / 2;
      g.fillStyle = "rgb(" + base.map((b) => Math.max(0, Math.min(255, Math.round(b + v + (rnd() - 0.5) * 8)))).join(",") + ")";
      for (const dx of [0, -512]) g.fillRect(x + dx + 1, r * h + 1, w - 2, h - 2);
    }
    for (let i = 0; i < 14; i++) {
      const x = rnd() * 512, y = rnd() * 512, r = 40 + rnd() * 70, dark = rnd() > 0.45;
      for (const dx of [-512, 0, 512]) for (const dy of [-512, 0, 512]) {
        const gr = g.createRadialGradient(x + dx, y + dy, 0, x + dx, y + dy, r), tone = dark ? "40,28,20" : "255,235,210";
        gr.addColorStop(0, "rgba(" + tone + ",0.10)"); gr.addColorStop(1, "rgba(" + tone + ",0)");
        g.fillStyle = gr; g.fillRect(0, 0, 512, 512);
      }
    }
    return texture(c);
  }
  // White roof membrane with dirt, 12 m a tile
  function membrane() {
    const c = document.createElement("canvas"); c.width = c.height = 512;
    const g = c.getContext("2d"), rnd = seeded(77);
    g.fillStyle = "#dedfda"; g.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 90; i++) {
      const x = rnd() * 512, y = rnd() * 512, r = 10 + rnd() * 45;
      for (const dx of [-512, 0, 512]) for (const dy of [-512, 0, 512]) {
        const gr = g.createRadialGradient(x + dx, y + dy, 0, x + dx, y + dy, r);
        gr.addColorStop(0, "rgba(96,92,84,0.16)"); gr.addColorStop(1, "rgba(96,92,84,0)"); g.fillStyle = gr; g.fillRect(0, 0, 512, 512);
      }
    }
    g.fillStyle = "rgba(90,90,86,0.22)"; for (let i = 0; i < 6; i++) g.fillRect(0, i * 85.33, 512, 1.5);
    return texture(c);
  }
  // Deck boards, 2 m a tile
  function boards(base) {
    const c = document.createElement("canvas"); c.width = c.height = 256;
    const g = c.getContext("2d"), rnd = seeded(31);
    for (let i = 0; i < 16; i++) { const v = (rnd() - 0.5) * 26; g.fillStyle = "rgb(" + base.map((b) => Math.round(b + v)).join(",") + ")"; g.fillRect(0, i * 16, 256, 16); g.fillStyle = "rgba(30,20,12,0.45)"; g.fillRect(0, i * 16, 256, 1.5); }
    return texture(c);
  }
  function texture(c) { const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; }
  const std = (color, extra = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.9, metalness: 0, ...extra });
  const MAT = {   // name: [material, meters a texture tile]
    tan: [std("#ffffff", { map: brick([198, 144, 100], "#ab9378", 40, 11) }), 3],
    red: [std("#ffffff", { map: brick([160, 90, 70], "#9a8576", 26, 23) }), 3],
    brown: [std("#ffffff", { map: brick([148, 94, 74], "#948270", 26, 37) }), 3],
    orange: [std("#ffffff", { map: brick([174, 108, 80], "#9d8871", 30, 41) }), 3],
    stone: [std("#cfc6b2")], concrete: [std("#a7a49b")], walk: [std("#b9b3a6")],
    roof: [std("#ffffff", { map: membrane() }), 12], roofGray: [std("#8d9298")], coping: [std("#77706a")],
    stucco: [std("#d9d2c4")], panel: [std("#b7a68b")], charcoal: [std("#474a4c")],
    frame: [std("#34504a", { roughness: 0.7 })], glass: [std("#6f7b80", { roughness: 0.5, metalness: 0.1 })],
    shade: [std("#bcc1be", { roughness: 0.6 })], glazing: [std("#9fb2b8", { roughness: 0.5, metalness: 0.1 })],
    iron: [std("#25282a", { roughness: 0.7 })], unit: [std("#7c8082")], fan: [std("#303335")],
    deck: [std("#ffffff", { map: boards([134, 108, 88]) }), 2], deckTan: [std("#ffffff", { map: boards([176, 136, 112]) }), 2],
    paver: [std("#cdb996")], leaf: [std("#5b7a3c")], conifer: [std("#3c5638")], trunk: [std("#5e4c3d")],
    picket: [std("#a59a8c")], blue: [std("#7f97ab")], cushion: [std("#e4e2dc")],
  };
  const buf = {}; for (const k in MAT) buf[k] = { p: [], n: [], u: [] };

  // ---- geometry helpers ----
  // One flat polygon of 3 or 4 points [x, y, z], facing the way of "face"
  function poly(mat, pts, face) {
    const [a, b, c] = pts, e = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], f = [c[0] - a[0], c[1] - a[1], c[2] - a[2]];
    let n = [e[1] * f[2] - e[2] * f[1], e[2] * f[0] - e[0] * f[2], e[0] * f[1] - e[1] * f[0]];
    const l = Math.hypot(...n); if (l < 1e-9) return;
    n = n.map((v) => v / l);
    if (n[0] * face[0] + n[1] * face[1] + n[2] * face[2] < 0) { pts = [...pts].reverse(); n = n.map((v) => -v); }
    const B = buf[mat], tile = MAT[mat][1] || 3;
    for (const i of pts.length === 3 ? [0, 1, 2] : [0, 1, 2, 0, 2, 3]) {
      const q = pts[i];
      B.p.push(q[0] + ox, q[1], q[2] + oz); B.n.push(...n);
      if (Math.abs(n[1]) > 0.6) B.u.push(q[0] / tile, q[2] / tile); else B.u.push((q[0] * n[2] - q[2] * n[0]) / tile, q[1] / tile);
    }
  }
  // Upright prism on a plan ring; sides: material of the walls, top: material of the top
  function prism(ring, y0, y1, side, top, bottom) {
    let area = 0; ring.forEach((a, i) => { const b = ring[(i + 1) % ring.length]; area += a[0] * b[1] - b[0] * a[1]; });
    const s = area > 0 ? 1 : -1;
    if (side) ring.forEach((a, i) => { const b = ring[(i + 1) % ring.length]; poly(side, [[a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]]], [(b[1] - a[1]) * s, 0, -(b[0] - a[0]) * s]); });
    const v = ring.map(([x, z]) => new THREE.Vector2(x, z));
    if (top || bottom) for (const t of THREE.ShapeUtils.triangulateShape(v, [])) {
      if (top) poly(top, t.map((i) => [ring[i][0], y1, ring[i][1]]), [0, 1, 0]);
      if (bottom) poly(bottom, t.map((i) => [ring[i][0], y0, ring[i][1]]), [0, -1, 0]);
    }
  }
  const rect = (x0, z0, x1, z1) => [[x0, z0], [x1, z0], [x1, z1], [x0, z1]];
  const box = (mat, x0, y0, z0, x1, y1, z1, top = mat) => prism(rect(Math.min(x0, x1), Math.min(z0, z1), Math.max(x0, x1), Math.max(z0, z1)), y0, y1, mat, top);
  // A bar on a wall: from s0 to s1 along the path, y0 to y1, between two distances out from the wall's face
  function bar(path, mat, s0, s1, y0, y1, d0, d1, bottom = true) {
    const P = (s, d) => { const a = path.at(s), n = path.out(s); return [a[0] + n[0] * d, a[1] + n[1] * d]; };
    const steps = Math.max(1, Math.ceil((s1 - s0) / 2.2));
    for (let i = 0; i < steps; i++) {
      const u = s0 + (s1 - s0) * i / steps, v = s0 + (s1 - s0) * (i + 1) / steps, a = P(u, d0), b = P(v, d0), c = P(v, d1), d = P(u, d1), n = path.out((u + v) / 2), t = [c[0] - d[0], c[1] - d[1]];
      poly(mat, [[d[0], y0, d[1]], [c[0], y0, c[1]], [c[0], y1, c[1]], [d[0], y1, d[1]]], [n[0], 0, n[1]]);
      poly(mat, [[a[0], y1, a[1]], [b[0], y1, b[1]], [c[0], y1, c[1]], [d[0], y1, d[1]]], [0, 1, 0]);
      if (bottom) poly(mat, [[a[0], y0, a[1]], [b[0], y0, b[1]], [c[0], y0, c[1]], [d[0], y0, d[1]]], [0, -1, 0]);
      if (i === 0) poly(mat, [[a[0], y0, a[1]], [d[0], y0, d[1]], [d[0], y1, d[1]], [a[0], y1, a[1]]], [-t[0], 0, -t[1]]);
      if (i === steps - 1) poly(mat, [[b[0], y0, b[1]], [c[0], y0, c[1]], [c[0], y1, c[1]], [b[0], y1, b[1]]], [t[0], 0, t[1]]);
    }
  }
  const pick = seeded(4021);
  // The sash in one opening: double-hung lights in dark green frames, some with the shades down
  function sash(path, o) {
    const D = -0.24, LOW = D - 0.03, w = (o.s1 - o.s0) / o.lights, mid = o.y0 + (o.y1 - o.y0) * 0.5;
    const pane = (mat, a, b, y0, y1, D) => { const p = path.at(a), q = path.at(b), n = path.out((a + b) / 2); poly(mat, [[p[0] + n[0] * D, y0, p[1] + n[1] * D], [q[0] + n[0] * D, y0, q[1] + n[1] * D], [q[0] + n[0] * D, y1, q[1] + n[1] * D], [p[0] + n[0] * D, y1, p[1] + n[1] * D]], [n[0], 0, n[1]]); };
    const down = pick();
    for (let i = 0; i < o.lights; i++) {
      const a = o.s0 + i * w, b = a + w;
      pane(down > 0.35 || pick() > 0.6 ? "shade" : "glass", a, b, mid, o.y1, D); pane(down > 0.9 ? "shade" : "glass", a, b, o.y0, mid, LOW);
    }
    for (let i = 0; i <= o.lights; i++) { const s = o.s0 + i * w, hw = i === 0 || i === o.lights ? 0.07 : 0.11, a = Math.max(o.s0, s - hw), b = Math.min(o.s1, s + hw); bar(path, "frame", a, b, o.y0, o.y1, D, D + 0.1, false); }
    for (const [y0, y1] of [[o.y0, o.y0 + 0.1], [mid - 0.04, mid + 0.04], [o.y1 - 0.1, o.y1]]) bar(path, "frame", o.s0, o.s1, y0, y1, D, D + 0.06, false);
  }
  /*
   * A wall along part of a path, with real openings: the wall is cut into cells at every opening's edges, cells inside an opening
   * are left out, and each opening gets its reveals and its window or door.
   */
  function wall(path, sa, sb, y0, y1, mat, openings) {
    const S = new Set([sa, sb]), Y = new Set([y0, y1]);
    for (const l of path.len) if (l > sa + 0.05 && l < sb - 0.05) S.add(l);
    for (const o of openings) { S.add(o.s0); S.add(o.s1); Y.add(o.y0); Y.add(o.y1); }
    const ss = [...S].sort((a, b) => a - b), ys = [...Y].sort((a, b) => a - b);
    for (let i = 0; i < ss.length - 1; i++) {
      const a = ss[i], b = ss[i + 1], m = (a + b) / 2, p = path.at(a), q = path.at(b), n = path.out(m), here = openings.filter((o) => m > o.s0 && m < o.s1);
      let from = null;                                            // merge the cells up a column into one tall quad
      for (let j = 0; j < ys.length; j++) {
        const c = (ys[j] + ys[j + 1]) / 2, solid = j < ys.length - 1 && !here.some((o) => c > o.y0 && c < o.y1);
        if (solid && from === null) from = ys[j];
        if (!solid && from !== null) { poly(mat, [[p[0], from, p[1]], [q[0], from, q[1]], [q[0], ys[j], q[1]], [p[0], ys[j], p[1]]], [n[0], 0, n[1]]); from = null; }
      }
    }
    for (const o of openings) {
      const D = -0.24, a = path.at(o.s0), b = path.at(o.s1), na = path.out(o.s0), nb = path.out(o.s1), t = [b[0] - a[0], b[1] - a[1]];
      const A = [a[0] + na[0] * D, a[1] + na[1] * D], B = [b[0] + nb[0] * D, b[1] + nb[1] * D];
      poly(mat, [[a[0], o.y0, a[1]], [A[0], o.y0, A[1]], [A[0], o.y1, A[1]], [a[0], o.y1, a[1]]], [t[0], 0, t[1]]);
      poly(mat, [[b[0], o.y0, b[1]], [B[0], o.y0, B[1]], [B[0], o.y1, B[1]], [b[0], o.y1, b[1]]], [-t[0], 0, -t[1]]);
      poly(mat, [[a[0], o.y1, a[1]], [b[0], o.y1, b[1]], [B[0], o.y1, B[1]], [A[0], o.y1, A[1]]], [0, -1, 0]);
      poly("stone", [[a[0], o.y0, a[1]], [b[0], o.y0, b[1]], [B[0], o.y0, B[1]], [A[0], o.y0, A[1]]], [0, 1, 0]);
      if (o.door) { bar(path, o.door, o.s0, o.s1, o.y0, o.y1, D - 0.1, D, false); for (let y = o.y0 + 0.6; y < o.y1 - 0.2; y += 0.6) bar(path, "iron", o.s0, o.s1, y, y + 0.05, D, D + 0.05, false); }
      else sash(path, o);
      if (!o.door && o.sill !== false) bar(path, "stone", o.s0 - 0.12, o.s1 + 0.12, o.y0 - 0.16, o.y0, 0, 0.09);
    }
  }
  // An iron balcony: platform, picket railing and two hanger rods
  function balcony(path, s, width, y) {
    const a = path.at(s), n = path.out(s), t = [-n[1], n[0]], W = width / 2, D = 1.35;
    const P = (u, d) => [a[0] + t[0] * u + n[0] * d, a[1] + t[1] * u + n[1] * d];
    prism([P(-W, 0.06), P(W, 0.06), P(W, D), P(-W, D)], y - 0.22, y, "iron", "deck", "iron");
    const stick = (u, d, y0, y1, r) => prism([P(u - r, d - r), P(u + r, d - r), P(u + r, d + r), P(u - r, d + r)], y0, y1, "iron", null);
    const nF = Math.round(width / 0.42);
    for (let i = 0; i <= nF; i++) stick(-W + 0.04 + (width - 0.08) * i / nF, D - 0.04, y, y + 1.02, i % nF ? 0.016 : 0.03);
    for (const u of [-W + 0.04, W - 0.04]) { for (let d = 0.3; d < D - 0.2; d += 0.42) stick(u, d, y, y + 1.02, 0.016); }
    prism([P(-W, D - 0.08), P(W, D - 0.08), P(W, D), P(-W, D)], y + 1.02, y + 1.08, "iron", "iron", "iron");
    for (const u of [-W, W - 0.07]) prism([P(u, 0.06), P(u + 0.07, 0.06), P(u + 0.07, D - 0.08), P(u, D - 0.08)], y + 1.02, y + 1.08, "iron", "iron", "iron");
    for (const u of [-W + 0.04, W - 0.04]) { const p = P(u, 0.02), q = P(u, D - 0.1), r = 0.03; poly("iron", [[p[0], y + 2.35, p[1]], [p[0], y + 2.35 + r * 2, p[1]], [q[0], y + 1.08 + r * 2, q[1]], [q[0], y + 1.08, q[1]]], [t[0], 0, t[1]]); poly("iron", [[p[0], y + 2.35, p[1]], [p[0], y + 2.35 + r * 2, p[1]], [q[0], y + 1.08 + r * 2, q[1]], [q[0], y + 1.08, q[1]]], [-t[0], 0, -t[1]]); }
  }
  // A leafy clump: an icosahedron with its corners pushed in and out
  const grow = seeded(909);
  function clump(mat, x, y, z, r, tall = 1, detail = 1) {
    const g = new THREE.IcosahedronGeometry(1, detail), p = g.attributes.position, seen = {};
    const at = (i) => { const v = [p.getX(i), p.getY(i), p.getZ(i)], k = v.map((c) => c.toFixed(2)).join(); const m = seen[k] ??= 0.82 + grow() * 0.32; return [x + v[0] * r * m, y + v[1] * r * tall * m, z + v[2] * r * m]; };
    for (let i = 0; i < p.count; i += 3) { const T = [at(i), at(i + 1), at(i + 2)], c = [0, 1, 2].map((k) => (T[0][k] + T[1][k] + T[2][k]) / 3); poly(mat, T, [c[0] - x, c[1] - y, c[2] - z]); }
    g.dispose();
  }

  // ---- plan ----
  const CURVE = smooth([[-73.9, -12.8], [-68.2, -5.6], [-59.6, 2.8], [-49.8, 10.4], [-37.5, 15.2], [-23.8, 17.4], [-12.4, 16.4], [-0.3, 13.5], [8, 11.6], [15.8, 10.8]], 1.7);
  const south = makePath(CURVE, [-20, -40]), north = makePath([[-73.9, -12.8], [60.2, -14.7]], [0, 0]);
  const eastSouth = makePath([[15.9, 16.2], [60.7, 15.3]], [40, 0]), east = makePath([[60.7, 15.3], [60.2, -14.7]], [0, 0]), step = makePath([[15.8, 10.8], [15.9, 16.2]], [40, 13]);
  let JOIN = 0; while (south.at(JOIN)[0] < -20.6) JOIN += 0.05;   // where the west and center buildings meet on the curve
  const ring = [...CURVE, [15.9, 16.2], [60.7, 15.3], [60.2, -14.7]];

  // ---- the track side: common brick, floors 1 to 7 ----
  const win = (s, w, lights, floor) => ({ s0: s - w / 2, s1: s + w / 2, y0: headOf(floor) - WIN_H, y1: headOf(floor), lights });
  const WEST_BAYS = [[3.6, 3.4, 2], [9.7, 4.0, 3], [17.1, 4.4, 3], [24.4, 4.1, 3], [30.0, 3.2, 2], [35.6, 3.4, 2], [41.6, 3.4, 2], [47.4, 3.4, 2], [53.2, 3.4, 2], [59.2, 3.4, 2]];
  const cw = (south.total - JOIN) / 6, CENTER_BAYS = [0, 1, 2, 3, 4, 5].map((i) => [JOIN + cw * (i + 0.5), 3.5, 2]);
  const EAST_BAYS = [0, 1, 2, 3, 4, 5, 6, 7].map((i) => [eastSouth.total / 8 * (i + 0.5), 3.7, 3]);
  const all = (bays, from = 2) => bays.flatMap(([s, w, l]) => [2, 3, 4, 5, 6, 7].filter((f) => f >= from).map((f) => win(s, w, l, f)));
  const low = (bays) => bays.map(([s, w, l], i) => ({ s0: s - w / 2, s1: s + w / 2, y0: 3.4, y1: 5.6, lights: l }));
  wall(south, 0, JOIN, 0, PARAPET, "tan", [...all(WEST_BAYS), ...low(WEST_BAYS)]);
  wall(south, JOIN, south.total, 0, PARAPET, "tan", [...all(CENTER_BAYS), ...low(CENTER_BAYS)]);
  wall(eastSouth, 0, eastSouth.total, 0, PARAPET, "tan", [...all(EAST_BAYS), ...low(EAST_BAYS)]);
  wall(step, 0, step.total, 0, PARAPET, "tan", []);
  wall(east, 0, east.total, 0, PARAPET, "tan", all([0, 1, 2, 3, 4].map((i) => [3 + i * 6, 3.0, 2])));
  // the red face brick of the front turns the corner at the west tip and stands a little above the parapet
  bar(south, "red", 0.05, 0.85, 0, PARAPET + 0.75, 0, 0.08);
  // iron wall anchors, two to a pier at each floor of the west (mill-construction) building
  for (let i = 0; i < WEST_BAYS.length - 1; i++) for (let f = 2; f <= 7; f++) {
    const a = WEST_BAYS[i], b = WEST_BAYS[i + 1], mid = (a[0] + a[1] / 2 + b[0] - b[1] / 2) / 2;
    for (const s of [mid - 0.6, mid + 0.6]) {
      const y = headOf(f) - 3.35 + 3.0, p = south.at(s), n = south.out(s), t = [-n[1], n[0]], v = [];
      for (let k = 0; k < 6; k++) { const q = k * Math.PI / 3; v.push([p[0] + t[0] * Math.cos(q) * 0.15 + n[0] * 0.06, y + Math.sin(q) * 0.15, p[1] + t[1] * Math.cos(q) * 0.15 + n[1] * 0.06]); }
      poly("iron", v.slice(0, 4), [n[0], 0, n[1]]); poly("iron", [v[0], v[3], v[4], v[5]], [n[0], 0, n[1]]);
    }
  }
  for (const s of [32.75, 50.3, JOIN, JOIN + cw]) bar(south, "unit", s - 0.07, s + 0.07, 0.4, PARAPET - 0.4, 0.05, 0.2);   // downspouts
  // balconies: [bay, floors]; the first two rows are the photo's, the rest follow the orthophoto in plan, with assumed floors
  const hang = (path, bays, list) => { for (const [b, floors] of list) for (const f of floors) balcony(path, bays[b][0], bays[b][1] + 1.0, headOf(f) - WIN_H - 0.15); };
  hang(south, WEST_BAYS, [[1, [3, 4, 5]], [4, [5, 7]], [6, [4, 6]], [7, [3, 5, 7]]]);
  hang(south, CENTER_BAYS, [[1, [3, 5, 7]], [2, [4, 6]], [4, [3, 5, 7]]]);
  hang(eastSouth, EAST_BAYS, [[1, [3, 5, 7]], [2, [4, 6]], [4, [3, 5]], [5, [4, 6]], [6, [3, 5, 7]]]);

  // ---- the Ontario Street front: red brick and limestone. The bay rhythm is assumed; the canopy and drive are from the orthophoto ----
  const FRONT = [["red", 1.9, 53.3, 9], ["brown", 53.3, 89.5, 6], ["red", 89.5, north.total, 8]];
  FRONT.forEach(([mat, a, b, n], k) => {
    const w = (b - a) / n, open = [];
    for (let i = 0; i < n; i++) {
      const c = a + w * (i + 0.5), half = w / 2 - 0.72;
      for (let f = 2; f <= 7; f++) open.push({ s0: c - half, s1: c + half, y0: headOf(f) - WIN_H, y1: headOf(f), lights: 3 });
      if (k === 1 && i === 5) open.push({ s0: c - 2.4, s1: c + 2.4, y0: 0.14, y1: 4.2, door: "charcoal" });        // garage
      else if (k === 1 && i === 4) open.push({ s0: c - 1.9, s1: c + 1.9, y0: 1.1, y1: 4.4, door: "unit" });        // loading bay
      else if (k === 1 && i === 0) open.push({ s0: c - half, s1: c + half, y0: 0.2, y1: 3.4, lights: 4, sill: false });   // entrance
      else open.push({ s0: c - half, s1: c + half, y0: 1.9, y1: 5.3, lights: 3 });
    }
    wall(north, k ? a : 0, b, 0, PARAPET, mat, open);
    for (let i = k ? 1 : 0; i <= n; i++) {                        // piers, base to cornice
      const s0 = Math.max(0.02, a + w * i - 0.5), s1 = Math.min(north.total - 0.02, a + w * i + 0.5);
      bar(north, "stone", s0, s1, 0, 1.3, 0, 0.3); bar(north, mat, s0, s1, 1.3, 27.95, 0, 0.22);
      bar(north, "stone", s0, s1, 27.95, 28.3, 0, 0.3);
    }
    for (let i = 0; i < n; i++) {                                 // the stone water table between piers, clear of doors
      if (k === 1 && (i === 0 || i > 3)) continue;
      bar(north, "stone", a + w * i + 0.5, a + w * (i + 1) - 0.5, 0, 1.0, 0, 0.14);
    }
    bar(north, "stone", (k ? a : 0) + 0.03, b - 0.03, 6.0, 6.35, 0, 0.34);        // belt over the first floor
    bar(north, "stone", (k ? a : 0) + 0.03, b - 0.03, 28.5, 28.75, 0, 0.36);      // cornice band
  });
  bar(north, "red", 0.05, 0.9, 0, PARAPET + 0.75, 0, 0.12);
  // entrance canopy over the sidewalk
  { const a = north.at(53.75), b = north.at(58.7), z = a[1] - 0.25;
    prism(rect(a[0], z - 2.0, b[0], z), 3.6, 3.95, "charcoal", "roofGray", "charcoal");
    for (const x of [a[0] + 0.2, b[0] - 0.2]) box("iron", x - 0.06, 0.14, z - 1.9, x + 0.06, 3.6, z - 1.78); }

  // ---- roof, parapet, party walls ----
  prism(ring, ROOF - 0.1, ROOF, null, "roof");
  {                                                               // coping and the parapet's inner face, 0.35 m inside the outline
    const N = ring.length, inner = ring.map((p, i) => {
      const a = ring[(i + N - 1) % N], b = ring[(i + 1) % N], u = [p[0] - a[0], p[1] - a[1]], v = [b[0] - p[0], b[1] - p[1]], lu = Math.hypot(...u), lv = Math.hypot(...v);
      const n1 = [u[1] / lu, -u[0] / lu], n2 = [v[1] / lv, -v[0] / lv], k = 0.35 / Math.max(0.35, 1 + n1[0] * n2[0] + n1[1] * n2[1]);
      return [p[0] + (n1[0] + n2[0]) * k, p[1] + (n1[1] + n2[1]) * k];
    });
    ring.forEach((a, i) => {
      const j = (i + 1) % N, b = ring[j], c = inner[j], d = inner[i], m = i === N - 1 ? "stone" : "coping";
      poly(m, [[a[0], PARAPET, a[1]], [b[0], PARAPET, b[1]], [c[0], PARAPET, c[1]], [d[0], PARAPET, d[1]]], [0, 1, 0]);
      poly("orange", [[d[0], ROOF, d[1]], [c[0], ROOF, c[1]], [c[0], PARAPET, c[1]], [d[0], PARAPET, d[1]]], [d[0] - a[0], 0, d[1] - a[1]]);
    });
  }
  for (const [x, z1] of [[-20.6, 16.6], [15.6, 10.2]]) box("orange", x - 0.15, ROOF, -13.4, x + 0.15, PARAPET + 0.1, z1, "coping");
  // the picket railing on the parapet round the western deck (photo)
  for (let s = 0.95; s < 13.9; s += 0.2) bar(south, "picket", s, s + 0.09, PARAPET, PARAPET + 1.05, -0.24, -0.18, false);
  bar(south, "picket", 0.9, 13.95, PARAPET + 0.82, PARAPET + 0.92, -0.3, -0.24);

  // ---- the rooftop, traced from the 2025 orthophoto. Crop coordinates to orthophoto pixels: a = west, b = center, c = east ----
  const CROP = { a: (x, y) => atPx(x / 2 + 130, y / 2 + 360), b: (x, y) => atPx(x * 0.45714 + 800, y * 0.45714 + 360), c: (x, y) => atPx(x * 0.47143 + 1290, y * 0.47143 + 350) };
  const area = (k, ...v) => { const r = []; if (v.length === 4) return rect(...CROP[k](v[0], v[1]), ...CROP[k](v[2], v[3])); for (let i = 0; i < v.length; i += 2) r.push(CROP[k](v[i], v[i + 1])); return r; };
  // penthouse rooms: [ring, height, wall, roof, sides with glass (n, s, e, w)]
  const rooms = [
    [area("a", 416, 232, 566, 358), 3.0, "stucco", "roof", "w"], [area("a", 378, 198, 470, 230), 2.5, "stucco", "roof", ""], [area("a", 572, 232, 724, 338), 2.7, "orange", "roof", ""],
    [area("a", 940, 248, 1155, 368), 2.9, "panel", "stucco", "s"], [area("a", 1292, 62, 1415, 268), 2.8, "stucco", "roof", "n"], [area("a", 1455, 222, 1572, 366), 2.8, "orange", "roof", ""],
    [area("a", 1016, 462, 1218, 574), 2.8, "stucco", "roofGray", "s"], [area("a", 1226, 458, 1280, 574), 2.6, "stucco", "roof", ""],
    [area("b", 125, 614, 348, 724), 2.8, "stucco", "roof", "s"], [area("b", 945, 197, 1084, 300), 2.8, "stucco", "roof", "n"], [area("b", 1018, 362, 1130, 570), 2.8, "orange", "roof", ""],
    [area("b", 62, 545, 165, 615), 2.6, "charcoal", "charcoal", ""],
    [area("c", 95, 526, 594, 758), 3.2, "stucco", "roof", "s"], [area("c", 212, 478, 304, 524), 2.7, "stucco", "roof", ""], [area("c", 482, 452, 594, 524), 2.7, "stucco", "roof", ""],
    [area("c", 602, 562, 742, 562, 826, 642, 826, 716, 1040, 716, 1040, 562, 1164, 562, 1168, 858, 602, 858), 3.2, "stucco", "roof", "s"], [area("c", 602, 497, 720, 558), 2.6, "stucco", "roof", ""],
    [area("c", 944, 564, 1036, 712), 2.6, "stucco", "roofGray", ""], [area("c", 1174, 552, 1280, 748), 3.0, "stucco", "roof", "e"], [area("c", 1132, 424, 1264, 546), 2.4, "stucco", "roof", ""],
    [area("c", 768, 112, 950, 112, 950, 152, 1034, 256, 1034, 400, 768, 400), 3.2, "stucco", "roof", "e"],
    [area("c", 272, 224, 454, 340), 3.0, "charcoal", "roofGray", "n"], [area("c", 256, 346, 460, 408), 2.8, "stucco", "roof", ""],
  ];
  for (const [r, h, side, top, glass] of rooms) {
    prism(r, ROOF, ROOF + h, side, top);
    const xs = r.map((p) => p[0]), zs = r.map((p) => p[1]), x0 = Math.min(...xs), x1 = Math.max(...xs), z0 = Math.min(...zs), z1 = Math.max(...zs);
    if (r.length === 4) { const e = 0.12, y0 = ROOF + h - 0.12, y1 = ROOF + h + 0.12; for (const q of [[x0 - e, z0 - e, x1 + e, z0 + e], [x0 - e, z1 - e, x1 + e, z1 + e], [x0 - e, z0 + e, x0 + e, z1 - e], [x1 - e, z0 + e, x1 + e, z1 - e]]) prism(rect(...q), y0, y1, "coping", "coping", "coping"); }
    // patio doors: glass with posts, on the sides that open to a deck
    for (const f of glass) {
      const along = f === "n" || f === "s", a = along ? x0 : z0, b = along ? x1 : z1, at = { n: z0, s: z1, e: x1, w: x0 }[f], dir = f === "n" || f === "w" ? -1 : 1, count = Math.max(1, Math.floor((b - a - 0.8) / 2.4)), w = (b - a - 0.8) / count;
      const slab = (mat, u0, u1, y0, y1, d) => { const v = at + dir * (d - 0.09), w1 = at + dir * d, lo = Math.min(v, w1), hi = Math.max(v, w1); prism(along ? rect(u0, lo, u1, hi) : rect(lo, u0, hi, u1), y0, y1, mat, mat); };
      for (let i = 0; i < count; i++) { slab("frame", a + 0.4 + i * w + 0.1, a + 0.4 + (i + 1) * w - 0.1, ROOF + 0.15, ROOF + 2.35, 0.06); slab("glass", a + 0.4 + i * w + 0.2, a + 0.4 + (i + 0.5) * w - 0.05, ROOF + 0.25, ROOF + 2.25, 0.12); slab("glass", a + 0.4 + (i + 0.5) * w + 0.05, a + 0.4 + (i + 1) * w - 0.2, ROOF + 0.25, ROOF + 2.25, 0.12); }
    }
  }
  // glass-roofed rooms: the greenhouse and two ribbed skylights, each a shed roof over low walls
  for (const [r, lowSide, tall, wallMat] of [[area("a", 818, 442, 975, 545), 1.7, 2.9, "stucco"], [area("a", 1455, 92, 1572, 216), 2.0, 2.9, "orange"], [area("b", 1160, 62, 1306, 262), 2.3, 3.0, "orange"]]) {
    const [[x0, z0], , [x1, z1]] = r, A = ROOF + lowSide, B = ROOF + tall;
    poly("glazing", [[x0, A, z0], [x1, A, z0], [x1, B, z1], [x0, B, z1]], [0, 1, 0]);
    poly(wallMat, [[x0, ROOF, z0], [x1, ROOF, z0], [x1, A, z0], [x0, A, z0]], [0, 0, -1]); poly(wallMat, [[x0, ROOF, z1], [x1, ROOF, z1], [x1, B, z1], [x0, B, z1]], [0, 0, 1]);
    for (const [x, d] of [[x0, -1], [x1, 1]]) poly(wallMat, [[x, ROOF, z0], [x, ROOF, z1], [x, B, z1], [x, A, z0]], [d, 0, 0]);
    const n = Math.round((x1 - x0) / 0.9);
    for (let i = 0; i <= n; i++) { const x = x0 + (x1 - x0 - 0.1) * i / n; poly("cushion", [[x, A + 0.07, z0], [x + 0.1, A + 0.07, z0], [x + 0.1, B + 0.07, z1], [x, B + 0.07, z1]], [0, 1, 0]); }
  }
  // decks and terraces: [ring, material, height]
  for (const [r, m, h] of [
    [area("a", 100, 100, 366, 100, 372, 236, 408, 246, 412, 362, 448, 368, 396, 424, 262, 320), "deck", 0.3],
    [area("a", 738, 568, 1192, 582, 1192, 776, 1050, 776, 880, 718, 724, 660), "deckTan", 0.3], [area("a", 1284, 482, 1425, 500, 1425, 800, 1216, 810, 1208, 690), "deck", 0.3],
    [area("b", 278, 204, 712, 478), "paver", 0.45], [area("b", 520, 62, 706, 194), "deck", 0.3], [area("b", 138, 732, 348, 876), "deck", 0.25], [area("b", 586, 488, 716, 716), "deckTan", 0.3],
    [area("b", 906, 66, 1130, 190), "charcoal", 0.25], [area("b", 962, 592, 1130, 672), "deck", 0.25],
    [area("c", 112, 772, 590, 856), "deck", 0.25], [area("c", 776, 522, 938, 712), "deck", 0.35], [area("c", 1180, 756, 1330, 852), "deck", 0.25], [area("c", 1286, 432, 1330, 748), "roofGray", 0.2],
    [area("c", 1038, 66, 1308, 278), "deckTan", 0.35], [area("c", 252, 84, 428, 214), "charcoal", 0.25], [area("c", 556, 108, 684, 400), "deck", 0.3], [area("c", 726, 456, 920, 516), "deck", 0.25],
  ]) prism(r, ROOF + 0.02, ROOF + h, "trunk", m);
  // trellises: posts, two carriers and close rafters: [ring, height, material, rafter spacing]
  for (const [r, h, m, gap] of [[area("a", 878, 80, 1278, 236), 2.5, "unit", 0.75], [area("b", 802, 78, 898, 348), 2.5, "coping", 0.6], [area("c", 954, 66, 1034, 246), 2.5, "trunk", 0.5]]) {
    const [[x0, z0], , [x1, z1]] = r, y = ROOF + h;
    for (const x of [x0, x1 - 0.12]) for (const z of [z0, z1 - 0.12]) box(m, x, ROOF, z, x + 0.12, y, z + 0.12);
    for (const z of [z0, (z0 + z1) / 2 - 0.06, z1 - 0.12]) prism(rect(x0, z, x1, z + 0.12), y, y + 0.18, m, m, m);
    for (let x = x0; x < x1; x += gap) prism(rect(x, z0 - 0.1, x + 0.07, z1 + 0.1), y + 0.23, y + 0.33, m, m, m);
  }
  // air conditioners: every home has its own condenser. [crop, x0, y0, x1, y1, columns, rows] of each group's centers
  for (const [k, x0, y0, x1, y1, nx, ny] of [["a", 490, 385, 528, 445, 2, 3], ["a", 645, 530, 712, 560, 3, 2], ["a", 716, 420, 716, 470, 1, 3], ["a", 780, 420, 780, 470, 1, 3], ["a", 790, 250, 845, 290, 2, 2], ["a", 1050, 425, 1155, 425, 5, 1], ["a", 1245, 380, 1360, 410, 4, 2], ["a", 1310, 300, 1365, 300, 2, 1],
    ["b", 400, 105, 432, 172, 2, 3], ["b", 250, 552, 325, 586, 3, 2], ["b", 402, 545, 474, 578, 3, 2], ["b", 740, 240, 775, 310, 2, 3], ["b", 782, 425, 815, 490, 2, 3], ["b", 890, 430, 965, 530, 3, 4], ["b", 740, 640, 770, 680, 2, 2],
    ["c", 108, 375, 182, 440, 3, 3], ["c", 492, 235, 526, 392, 2, 5], ["c", 716, 235, 748, 392, 2, 5], ["c", 672, 445, 700, 470, 2, 1], ["c", 1085, 378, 1182, 378, 4, 1], ["c", 1036, 490, 1116, 542, 3, 2]])
    for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) {
      const [x, z] = CROP[k](nx > 1 ? x0 + (x1 - x0) * i / (nx - 1) : x0, ny > 1 ? y0 + (y1 - y0) * j / (ny - 1) : y0), r = 0.4, y = ROOF + 0.25, v = [];
      box("unit", x - r, y, z - r, x + r, y + 0.8, z + r);
      for (let q = 0; q < 8; q++) v.push([x + Math.cos(q * Math.PI / 4) * 0.31, y + 0.86, z + Math.sin(q * Math.PI / 4) * 0.31]);
      for (let q = 1; q < 7; q++) poly("fan", [v[0], v[q], v[q + 1]], [0, 1, 0]);
    }
  { const r = area("b", 75, 402, 262, 430), q = area("b", 230, 430, 262, 482); prism(r, ROOF + 0.35, ROOF + 0.95, "charcoal", "charcoal", "charcoal"); prism(q, ROOF + 0.35, ROOF + 0.95, "charcoal", "charcoal", "charcoal"); }   // the black duct
  // skylights, with a pale curb: [crop, x, y, size m, height of what they sit on]
  for (const [k, x, y, s, h] of [["b", 495, 662, 1.1, 0], ["b", 662, 548, 1.2, 0.3], ["c", 148, 730, 1.0, 3.2], ["c", 962, 354, 1.0, 3.2], ["c", 658, 528, 1.0, 2.6], ["c", 275, 382, 1.0, 2.8], ["c", 1140, 276, 0.9, 0], ["c", 1078, 118, 1.5, 0.35], ["c", 310, 556, 0.9, 3.2]]) {
    const [cx, cz] = CROP[k](x, y), Y = ROOF + h; box("cushion", cx - s / 2, Y, cz - s / 2, cx + s / 2, Y + 0.3, cz + s / 2); box("glass", cx - s / 2 + 0.14, Y + 0.3, cz - s / 2 + 0.14, cx + s / 2 - 0.14, Y + 0.38, cz + s / 2 - 0.14);
  }
  // plumbing and flue vents (photo from Kingsbury Street shows clusters of them)
  { const rnd = seeded(555); for (const [k, x, y] of [["a", 760, 130], ["a", 690, 390], ["a", 1180, 350], ["b", 300, 100], ["b", 540, 640], ["b", 860, 620], ["b", 440, 780], ["c", 480, 80], ["c", 1200, 320], ["c", 640, 620], ["c", 900, 800], ["c", 400, 640]]) { const [cx, cz] = CROP[k](x, y), up = k === "c" && y > 600 ? 3.2 : 0; for (let i = 0; i < 3; i++) box("unit", cx + i * 0.5 - 0.09, ROOF + up, cz - 0.09, cx + i * 0.5 + 0.09, ROOF + up + 0.7 + rnd() * 0.6, cz + 0.09, "fan"); } }
  // hedges, planters and pot plants on the decks
  for (const v of [["b", 484, 62, 516, 194], ["b", 710, 62, 738, 190], ["b", 454, 292, 476, 440], ["a", 340, 118, 366, 225]]) { const [[x0, z0], , [x1, z1]] = area(...v); box("trunk", x0, ROOF, z0, x1, ROOF + 0.75, z1); const n = Math.round((z1 - z0) / 0.9); for (let i = 0; i < n; i++) clump("leaf", (x0 + x1) / 2, ROOF + 1.15, z0 + (z1 - z0) * (i + 0.5) / n, 0.62, 1, 0); }
  { const rnd = seeded(808); for (const [k, x, y, r, m] of [["a", 262, 168, 1.35, "leaf"], ["a", 180, 106, 0.5, "leaf"], ["a", 236, 106, 0.5, "leaf"], ["a", 296, 106, 0.5, "leaf"], ["a", 175, 205, 0.5, "leaf"], ["a", 212, 250, 0.5, "leaf"], ["a", 822, 212, 0.9, "leaf"],
      ["a", 765, 575, 0.55, "leaf"], ["a", 815, 625, 0.75, "leaf"], ["a", 865, 615, 0.5, "leaf"], ["a", 865, 675, 0.5, "leaf"], ["a", 898, 610, 0.5, "leaf"], ["a", 930, 625, 0.55, "leaf"], ["a", 930, 675, 0.55, "leaf"], ["a", 830, 565, 0.5, "leaf"], ["a", 880, 565, 0.5, "leaf"], ["a", 930, 565, 0.5, "leaf"], ["a", 800, 668, 0.55, "leaf"], ["a", 860, 705, 0.55, "leaf"], ["a", 915, 720, 0.55, "leaf"], ["a", 1185, 690, 0.45, "leaf"], ["a", 1415, 605, 0.5, "leaf"], ["a", 1410, 680, 0.45, "leaf"], ["a", 1350, 790, 0.5, "leaf"],
      ["b", 692, 295, 0.75, "leaf"], ["b", 692, 250, 0.7, "leaf"], ["c", 1206, 250, 0.95, "leaf"], ["c", 316, 850, 0.45, "leaf"], ["c", 1318, 440, 0.55, "leaf"], ["c", 1318, 820, 0.5, "leaf"]]) {
      const [x0, z0] = CROP[k](x, y); box("trunk", x0 - r * 0.5, ROOF + 0.3, z0 - r * 0.5, x0 + r * 0.5, ROOF + 0.75, z0 + r * 0.5); clump(m, x0, ROOF + 0.75 + r * 0.7, z0, r, 0.9 + rnd() * 0.3, r > 0.8 ? 1 : 0); }
    // two tall conifers behind the western railing (photo)
    for (const s of [6.5, 8.4]) { const p = south.at(s), n = south.out(s), x = p[0] - n[0] * 1.3, z = p[1] - n[1] * 1.3; box("trunk", x - 0.35, ROOF + 0.3, z - 0.35, x + 0.35, ROOF + 0.9, z + 0.35); clump("conifer", x, ROOF + 2.5, z, 0.62, 2.6, 1); }
  }
  // tables, benches and loungers, as plain blocks: [crop, x0, y0, x1, y1, material, height above the roof]
  for (const [k, a, b, c, d, m, h] of [["a", 280, 278, 340, 304, "cushion", 0.75], ["a", 405, 378, 434, 406, "cushion", 0.75], ["a", 1036, 622, 1086, 648, "roofGray", 1.05], ["a", 1120, 712, 1160, 730, "charcoal", 0.8], ["a", 1124, 736, 1144, 766, "charcoal", 0.75], ["a", 1310, 562, 1354, 588, "cushion", 0.75], ["a", 1340, 648, 1360, 700, "cushion", 0.75], ["a", 1370, 648, 1390, 700, "cushion", 0.75], ["a", 1228, 712, 1258, 764, "blue", 0.95],
    ["b", 522, 98, 572, 114, "cushion", 0.7], ["b", 522, 132, 572, 146, "cushion", 0.7], ["b", 522, 168, 572, 184, "cushion", 0.7], ["b", 650, 84, 700, 100, "cushion", 0.7], ["b", 652, 122, 700, 138, "cushion", 0.7], ["b", 484, 290, 504, 430, "blue", 0.85], ["b", 526, 338, 550, 382, "blue", 0.8], ["b", 608, 358, 676, 380, "blue", 0.85], ["b", 622, 418, 690, 436, "blue", 0.85], ["b", 374, 270, 414, 306, "blue", 1.05], ["b", 378, 348, 414, 376, "blue", 1.05], ["b", 380, 404, 416, 438, "blue", 1.05], ["b", 1040, 90, 1100, 160, "cushion", 0.7], ["b", 946, 90, 996, 180, "cushion", 0.75], ["b", 1018, 600, 1072, 640, "cushion", 0.75], ["b", 625, 632, 665, 655, "charcoal", 1.0],
    ["c", 200, 798, 220, 850, "cushion", 0.75], ["c", 345, 782, 408, 822, "cushion", 0.75], ["c", 412, 778, 430, 850, "cushion", 0.75], ["c", 250, 818, 292, 850, "blue", 0.75], ["c", 610, 246, 640, 302, "cushion", 1.05], ["c", 596, 112, 648, 134, "cushion", 0.75], ["c", 650, 122, 674, 178, "cushion", 0.75], ["c", 868, 616, 904, 652, "cushion", 1.05], ["c", 1168, 92, 1248, 134, "blue", 1.05], ["c", 1260, 198, 1292, 250, "charcoal", 0.85], ["c", 1206, 770, 1262, 800, "trunk", 0.85], ["c", 342, 102, 402, 140, "roofGray", 0.8]]) { const [[x0, z0], , [x1, z1]] = area(k, a, b, c, d); box(m, x0, ROOF + 0.02, z0, x1, ROOF + h, z1); }
  // low iron railings where decks meet the roof's edge on the south side of the east building
  { const top = (x0, z0, x1, z1) => { const n = Math.round(Math.hypot(x1 - x0, z1 - z0) / 0.5); for (let i = 0; i <= n; i++) { const x = x0 + (x1 - x0) * i / n, z = z0 + (z1 - z0) * i / n; box("iron", x - 0.02, PARAPET, z - 0.02, x + 0.02, PARAPET + 0.6, z + 0.02); } const h = 0.03; prism(rect(Math.min(x0, x1) - h, Math.min(z0, z1) - h, Math.max(x0, x1) + h, Math.max(z0, z1) + h), PARAPET + 0.6, PARAPET + 0.66, "iron", "iron", "iron"); };
    top(16.6, 15.98, 33.8, 15.98); top(41, -14.2, 59.6, -14.2); }

  // ---- the Ontario Street sidewalk, with its tree pits ----
  prism([[-73.2, -17.85], [62.0, -20.4], [62.0, -14.78], [60.2, -14.75], [-73.9, -12.86]], 0.02, 0.14, "concrete", "walk");
  for (const [px, py] of [[415, 350], [562, 345], [703, 340], [985, 332], [1122, 330], [1468, 322], [1620, 318], [1768, 316]]) {
    const [x, z] = atPx(px, py - 6), h = 4.6 + pick() * 1.2;
    box("trunk", x - 0.75, 0.14, z - 0.75, x + 0.75, 0.2, z + 0.75); box("trunk", x - 0.09, 0.2, z - 0.09, x + 0.09, h - 0.8, z + 0.09);
    clump("leaf", x, h, z, 1.45, 1.15, 1); clump("leaf", x + 0.6, h + 0.9, z - 0.3, 0.95, 1, 1); clump("leaf", x - 0.6, h + 0.5, z + 0.3, 0.95, 1, 1);
  }

  // ---- one mesh per material ----
  for (const k in buf) {
    if (!buf[k].p.length) continue;
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(buf[k].p, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(buf[k].n, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(buf[k].u, 2));
    const m = new THREE.Mesh(g, MAT[k][0]); m.name = "ontario-street-lofts-" + k; m.castShadow = m.receiveShadow = true; group.add(m);
  }
  return group;
}
