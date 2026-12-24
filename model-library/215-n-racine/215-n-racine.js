/*
 * 215 N Racine Ave, Fulton Market, Chicago: the proposed 364 ft apartment tower, drawn as it will look when finished.
 * 347 apartments, 1,128 sq ft of retail, 88 parking spaces inside the podium (Residential-Business Planned Development,
 * City Council SO2025-0016791, passed June 17, 2026). Developer Two13 Property, LLC (Domus); architect Archeo Design Studio.
 * Status: proposed. For Chicago Cityscape's Development Map.
 *
 * Replaces OpenStreetMap way 210270134 (the 3-story brick building at 213-215 N Racine). The lot also takes in the
 * parking lot north of it. No other mapped building is on the site.
 *
 * Where the numbers come from (full list in 215-n-racine.md):
 *   - Printed on the approved plans: 364 ft top, level 29 deck at 322 ft 10 in, level 6 at 57 ft 5 in, the setbacks (8 ft 4 in
 *     on level 6's west side; 9 ft 9 in notches north and south and a 7 ft 6 in notch east on levels 27-29).
 *   - Scaled from the approved plans and elevations (+-0.3 m): every other height, the bays, the core, penthouse, canopy, pool,
 *     garage and dock doors, the garage's four sloping openings, the planters, street trees and bike racks.
 *   - The site's place and rotation: OpenStreetMap's south and west walls of way 210270134 (+-0.5 m).
 *   - Colors: the designer's renderings of April 2025, where they agree with the approved elevations.
 *   - Assumed: terrace furniture, planting, plant species, roof units, paving patterns, how light or dark each pane is.
 *
 * Local metres from origin [lon, lat]: x east, y up, z south; y = 0 is street level (180.8 m NAVD88, 2022 LiDAR).
 * It needs a DOM with <canvas>: the textures are painted in code.
 */
export const N_RACINE_215_CENTRE = [-87.6564849, 41.8860963];   // center of the lot
export const N_RACINE_215_BBOX = [-87.656785, 41.885888, -87.656190, 41.886310];   // west, south, east, north

const M_LAT = 111070, M_LON = 111320;
const LOT = 35.0;            // the lot is 35.0 m (114.9 ft) square
const TURN = 0.0245;         // the street grid's turn here, radians

/* The outline of the building replaced, [lon, lat], from OpenStreetMap way 210270134. */
const OLD_BUILDING = [[-16.89, 12.78], [-17.36, -4.14], [17.49, -4.93], [17.97, 11.98], [-16.89, 12.78]]
  .map(([x, z]) => [-87.656487 + x / (M_LON * Math.cos(41.88605 * Math.PI / 180)), 41.88605 - z / M_LAT]);

/* [lon, lat] to local metres round origin. */
const toLocal = ([lon, lat], origin) => [(lon - origin[0]) * M_LON * Math.cos(origin[1] * Math.PI / 180), (origin[1] - lat) * M_LAT];

/* Closed rings [x, z, x, z, ...] of the basemap buildings this model replaces. */
export function nRacine215BuildingFootprints(origin = N_RACINE_215_CENTRE) {
  return [OLD_BUILDING.flatMap((p) => toLocal(p, origin))];
}

/* Heights in metres above the street. */
const Y = { shop: 4.2, mesh: 17.4, l6: 17.5, cmu: 19.2, l7: 22.4, l27: 87.4, l28: 92.95, l29: 98.5, canopy: 103.5, crown: 108.0, top: 110.95 };
const BANDS = [22.4, 29.1, 38.85, 48.6, 58.3, 68.0, 77.7, 87.4, 98.5];   // the projecting slab covers, every third floor
const IN = 0.45, R = 3.2;    // the glass sits this far inside the lot line; the corner radius
const A = IN, B = LOT - IN, C0 = IN + R, C1 = LOT - IN - R;

export function buildNRacine215({ THREE, origin = N_RACINE_215_CENTRE } = {}) {
  /* ---------- textures and materials ---------- */
  const hash = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
  /* Paint a tile that covers w x h metres. */
  const tile = (px, w, h, paint) => {
    const c = document.createElement("canvas"); c.width = c.height = px; paint(c.getContext("2d"), px);
    const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(1 / w, 1 / h);
    t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
  };
  /* Speckle a tile with small squares in the given colors. */
  const speckle = (base, colors, count, size) => (g, px) => {
    g.fillStyle = base; g.fillRect(0, 0, px, px);
    for (let i = 0; i < count; i++) { g.fillStyle = colors[i % colors.length]; g.fillRect(hash(i) * px, hash(i + 5000) * px, size, size); }
  };
  const cmuTile = tile(512, 4, 4, (g, px) => {
    g.fillStyle = "#a8a39a"; g.fillRect(0, 0, px, px);
    /* 20 courses of 10 blocks, each block a slightly different gray */
    for (let r = 0; r < 20; r++) for (let c = -1; c < 10; c++) {
      const v = 172 + Math.round(hash(r * 31 + ((c + 10) % 10)) * 12);
      g.fillStyle = "rgb(" + v + "," + (v - 4) + "," + (v - 12) + ")";
      g.fillRect((c + (r % 2) / 2) * px / 10 + 1, r * px / 20 + 1, px / 10 - 1.5, px / 20 - 1.5);
    }
  });
  const meshTile = tile(256, 1.2, 1.2, (g, px) => {
    g.fillStyle = "#b0917f"; g.fillRect(0, 0, px, px); g.fillStyle = "#8d6f61";
    for (let r = 0; r < 16; r++) for (let c = 0; c < 16; c++) { g.beginPath(); g.arc((c + (r % 2) / 2 + 0.25) * px / 16, (r + 0.5) * px / 16, 4, 0, 7); g.fill(); }
  });
  const paverTile = tile(256, 2.4, 2.4, (g, px) => {
    g.fillStyle = "#a9a79f"; g.fillRect(0, 0, px, px);
    for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) { const v = 188 + Math.round(hash(r * 7 + c + 90) * 16); g.fillStyle = "rgb(" + v + "," + (v - 2) + "," + (v - 8) + ")"; g.fillRect(c * px / 4 + 1, r * px / 4 + 1, px / 4 - 2, px / 4 - 2); }
  });
  const walkTile = tile(256, 3, 3, (g, px) => { g.fillStyle = "#c2beb4"; g.fillRect(0, 0, px, px); g.strokeStyle = "#aaa69c"; g.lineWidth = 3; g.strokeRect(0, 0, px / 2, px / 2); g.strokeRect(px / 2, px / 2, px / 2, px / 2); g.strokeRect(0, 0, px, px); });
  const mats = {}, M = (name, color, roughness = 0.8, more = {}) => { mats[name] = new THREE.MeshStandardMaterial({ color, roughness, metalness: 0.05, ...more }); mats[name].name = name; };
  M("brown", "#a87865", 0.7); M("brownDark", "#7f584a", 0.8); M("soffit", "#94695b");
  M("meshPanel", "#ffffff", 0.8, { map: meshTile });
  M("glassA", "#9aabb5", 0.5); M("glassB", "#8b9ea9", 0.5); M("glassC", "#acbac1", 0.5); M("glassD", "#7b8e99", 0.5);
  M("slabGlass", "#75858e", 0.55); M("dark", "#37383b", 0.9); M("shopGlass", "#5f6c72", 0.5); M("shopWarm", "#a68a6d", 0.6);
  M("cmu", "#ffffff", 0.9, { map: cmuTile });
  M("rail", "#c4d6dc", 0.5, { transparent: true, opacity: 0.38, side: THREE.DoubleSide, depthWrite: false });
  M("gravel", "#ffffff", 0.95, { map: tile(256, 3, 3, speckle("#b4b3af", ["#c8c7c3", "#9d9c98", "#d6d5d1", "#a8a7a2"], 2600, 4)) });
  M("sedum", "#ffffff", 0.95, { map: tile(512, 6, 6, speckle("#6e8f35", ["#5d7d2b", "#83a340", "#4f6e27", "#a5b04a"], 5200, 7)) });
  M("lawn", "#86a653", 0.95); M("paver", "#ffffff", 0.9, { map: paverTile }); M("wood", "#7a5641", 0.85);
  M("water", "#2fa3a4", 0.5); M("coping", "#dcd9d1", 0.8); M("walk", "#ffffff", 0.92, { map: walkTile }); M("alley", "#9b9992", 0.95);
  M("gutter", "#85837d", 0.95); M("unit", "#c3c5c5", 0.7); M("leafA", "#5f8440", 0.95); M("leafB", "#76994c", 0.95); M("trunk", "#6a5545", 0.95);
  M("curb", "#77736c", 0.9); M("soil", "#5b4a3b", 0.95); M("lamp", "#fff0d2", 0.7); M("cushion", "#d8cbb4", 0.9);

  /* ---------- triangles, gathered by material ---------- */
  const bins = {};
  const bin = (m) => { if (!mats[m]) throw new Error("no material " + m); return (bins[m] ||= { p: [], n: [], t: [] }); };
  /* One triangle; points are [u, y, v] in lot metres (u east, v south from the north-west corner). */
  const tri = (m, a, b, c, ta, tb, tc) => {
    const g = bin(m), e = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], f = [c[0] - a[0], c[1] - a[1], c[2] - a[2]];
    const n = [e[1] * f[2] - e[2] * f[1], e[2] * f[0] - e[0] * f[2], e[0] * f[1] - e[1] * f[0]], l = Math.hypot(...n);
    if (l < 1e-8) return;
    for (const [q, uv] of [[a, ta], [b, tb], [c, tc]]) { g.p.push(q[0] - LOT / 2, q[1], q[2] - LOT / 2); g.n.push(n[0] / l, n[1] / l, n[2] / l); g.t.push(uv[0], uv[1]); }
  };
  const quad = (m, a, b, c, d, w = 1, h = 1, u0 = 0, v0 = 0) => { tri(m, a, b, c, [u0, v0], [u0 + w, v0], [u0 + w, v0 + h]); tri(m, a, c, d, [u0, v0], [u0 + w, v0 + h], [u0, v0 + h]); };
  /* An upright face over the plan segment a -> b, seen from its left-hand (outer) side. Rings run clockwise from above. */
  const wall = (m, a, b, y0, y1, s = 0) => quad(m, [b[0], y0, b[1]], [a[0], y0, a[1]], [a[0], y1, a[1]], [b[0], y1, b[1]], Math.hypot(b[0] - a[0], b[1] - a[1]), y1 - y0, s, y0);
  /* A flat plate over a ring of [u, v], facing up or down, with holes. */
  const plate = (m, ring, y, holes = [], up = true) => {
    const v2 = (r) => r.map(([u, v]) => new THREE.Vector2(u, v)), all = [ring, ...holes].flat();
    for (const f of THREE.ShapeUtils.triangulateShape(v2(ring), holes.map(v2))) {
      const [a, b, c] = f.map((i) => all[i]), cross = (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
      const o = (cross < 0) === up ? [a, b, c] : [a, c, b]; tri(m, ...o.map(([u, v]) => [u, y, v]), ...o);
    }
  };
  /* A box from u0..u1, y0..y1, v0..v1, without its underside. */
  const box = (m, u0, u1, y0, y1, v0, v1) => { const r = [[u0, v0], [u1, v0], [u1, v1], [u0, v1]]; r.forEach((p, i) => wall(m, p, r[(i + 1) % 4], y0, y1)); plate(m, r, y1); };

  /* ---------- outlines: lists of points, each with a kind that says what stands there ---------- */
  const P = (u, v, kind = "", panel = "") => Object.assign([u, v], { kind, panel });
  /* An arc of an ellipse round (cu, cv) from angle a0 to a1 (0 = east, 90 = south), a fin in the middle, mullions between. */
  const arc = (cu, cv, ru, rv, a0, a1, n = 6, bare = false) => Array.from({ length: n + 1 }, (_, i) => {
    const a = (a0 + (a1 - a0) * i / n) * Math.PI / 180;
    return P(cu + ru * Math.cos(a), cv + rv * Math.sin(a), bare ? "" : i === n / 2 ? "fin" : i % 2 === 0 ? "mull" : "");
  });
  /* A straight run between two points: panes of about 1.5 m, a fin in the middle, and the given kind at its start. */
  const run = (a, b, kind, panel = "") => {
    const n = Math.max(1, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / 1.5));
    return Array.from({ length: n }, (_, i) => P(a[0] + (b[0] - a[0]) * i / n, a[1] + (b[1] - a[1]) * i / n, i === 0 ? kind : i === n / 2 ? "fin" : "mull", panel));
  };
  const NS = [5.55, 12.6, 22.35, 29.45], EV = [5.9, 11.7, 17.3, 23.4, 29.1], WV = [5.8, 11.7, 17.5, 23.4, 29.2];   // the piers
  const DARK = [15.9, 19.1];   // the dark strip up the middle of the north and south sides
  /* The four sides of the tower; notch says whether the levels 27-28 notches are cut. */
  const northSide = (notch) => [...run([C0, A], [NS[0], A], "mull"), ...run([NS[0], A], [NS[1], A], "pier"),
    ...(notch ? [P(NS[1], A, "pier"), ...arc(12.6, 2.97, 3.05, 2.52, -90, 0), ...run([15.65, 2.97], [19.35, 2.97], "mull", "dark"), ...arc(22.35, 2.97, 3.0, 2.52, 180, 270)]
      : [...run([NS[1], A], [DARK[0], A], "pier"), ...run([DARK[0], A], [DARK[1], A], "mull", "dark"), ...run([DARK[1], A], [NS[2], A], "mull")]),
    ...run([NS[2], A], [NS[3], A], "pier"), ...run([NS[3], A], [C1, A], "pier")];
  const southSide = (notch) => northSide(notch).map((p, i, all) => { const q = all[all.length - 1 - i]; return P(q[0], LOT - q[1], q.kind, (all[all.length - 2 - i] || q).panel); });
  const eastSide = (notch) => { const e = [C0, ...EV, C1], out = [];
    e.slice(0, -1).forEach((v, i) => { const inside = notch && (i === 2 || i === 3);
      if (notch && i === 2) out.push(P(B, v, "pier"), P(32.7, v, ""));
      out.push(...run([inside ? 32.7 : B, v], [inside ? 32.7 : B, e[i + 1]], i && !inside ? "pier" : "mull", inside ? "dark" : ""));
      if (notch && i === 3) out.push(P(32.7, e[4], "")); });
    return out; };
  const westSide = () => { const e = [C1, ...[...WV].reverse(), C0]; return e.slice(0, -1).flatMap((v, i) => run([A, v], [A, e[i + 1]], i ? "pier" : "mull")); };
  const ne = () => arc(C1, C0, R, R, -90, 0), se = () => arc(C1, C1, R, R, 0, 90), sw = () => arc(C0, C1, R, R, 90, 180), nw = () => arc(C0, C0, R, R, 180, 270);
  /* Drop points that repeat the one before, keeping the kind that draws something bigger. */
  const rank = { pier: 3, fin: 2, mull: 1, "": 0 };
  const tidy = (pts, closed = true) => { const o = []; for (const p of pts) { const q = o[o.length - 1];
      if (q && Math.hypot(p[0] - q[0], p[1] - q[1]) < 0.02) { if (rank[p.kind] > rank[q.kind]) q.kind = p.kind; q.panel = p.panel; } else o.push(P(p[0], p[1], p.kind, p.panel)); }
    if (closed && Math.hypot(o[0][0] - o[o.length - 1][0], o[0][1] - o[o.length - 1][1]) < 0.02) { const q = o.pop(); if (rank[q.kind] > rank[o[0].kind]) o[0].kind = q.kind; }
    return o; };
  const RING = tidy([...northSide(false), ...ne(), ...eastSide(false), ...se(), ...southSide(false), ...sw(), ...westSide(), ...nw()]);
  const NOTCHED = tidy([...northSide(true), ...ne(), ...eastSide(true), ...se(), ...southSide(true), ...sw(), ...westSide(), ...nw()]);
  /* A plain rounded rectangle, clockwise from above. */
  const rounded = (u0, u1, v0, v1, r, n = 6) => tidy([...arc(u1 - r, v0 + r, r, r, -90, 0, n, true), ...arc(u1 - r, v1 - r, r, r, 0, 90, n, true), ...arc(u0 + r, v1 - r, r, r, 90, 180, n, true), ...arc(u0 + r, v0 + r, r, r, 180, 270, n, true)]);

  /* The outward direction at each point, stretched so that offset faces stay parallel. */
  const mitres = (path, closed) => path.map((p, i) => {
    const norm = (a, b) => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(b[1] - a[1]) / l, -(b[0] - a[0]) / l]; };
    const a = path[i - 1] || (closed && path[path.length - 1]), b = path[i + 1] || (closed && path[0]);
    const n1 = a ? norm(a, p) : norm(p, b), n2 = b ? norm(p, b) : n1, k = 1 + n1[0] * n2[0] + n1[1] * n2[1];
    return [(n1[0] + n2[0]) / k, (n1[1] + n2[1]) / k];
  });
  const offset = (path, d, closed = true) => { const m = mitres(path, closed); return path.map((p, i) => P(p[0] + m[i][0] * d, p[1] + m[i][1] * d, p.kind, p.panel)); };
  /* Walk a path's segments. */
  const each = (path, closed, fn) => { for (let i = 0, s = 0; i < path.length - (closed ? 0 : 1); i++) { const a = path[i], b = path[(i + 1) % path.length]; fn(a, b, s, i); s += Math.hypot(b[0] - a[0], b[1] - a[1]); } };
  const strip = (m, path, y0, y1, closed = true) => each(path, closed, (a, b, s) => wall(m, a, b, y0, y1, s));
  /* The same, seen from inside. */
  const inner = (m, path, y0, y1, closed = true) => each(path, closed, (a, b, s) => wall(m, b, a, y0, y1, s));
  /* A bar that follows a path, from d0 to d1 outside it. */
  const band = (m, path, y0, y1, d0, d1, closed = true, inside = false) => {
    const p0 = offset(path, d0, closed), p1 = offset(path, d1, closed);
    strip(m, p1, y0, y1, closed); if (inside) inner(m, p0, y0, y1, closed);
    each(p0, closed, (a, b, s, i) => { const c = p1[i], d = p1[(i + 1) % p1.length];
      quad(m, [a[0], y1, a[1]], [b[0], y1, b[1]], [d[0], y1, d[1]], [c[0], y1, c[1]]); quad(m, [c[0], y0, c[1]], [d[0], y0, d[1]], [b[0], y0, b[1]], [a[0], y0, a[1]]); });
    if (!closed) { const e = p0.length - 1; wall(m, p0[0], p1[0], y0, y1); wall(m, p1[e], p0[e], y0, y1); }
  };
  /* An upright bar at a path's point: w wide along the wall, from d0 to d1 outside it. */
  const post = (m, p, n, w, y0, y1, d0, d1, shift = 0) => {
    const l = Math.hypot(...n), o = [n[0] / l, n[1] / l], t = [-o[1], o[0]], at = (s, d) => [p[0] + t[0] * (s + shift) + o[0] * d, p[1] + t[1] * (s + shift) + o[1] * d];
    const r = [at(-w / 2, d0), at(-w / 2, d1), at(w / 2, d1), at(w / 2, d0)];
    wall(m, r[0], r[1], y0, y1); wall(m, r[1], r[2], y0, y1); wall(m, r[2], r[3], y0, y1); plate(m, r, y1);
  };
  /* Piers (two flanges round a set-back panel), fins and mullions along a path. */
  const uprights = (path, y0, y1, closed = true, only = null) => { const m = mitres(path, closed);
    path.forEach((p, i) => { if (only && !only(p)) return;
      if (p.kind === "pier") { post("brown", p, m[i], 0.52, y0, y1, 0, 0.2); post("brown", p, m[i], 0.12, y0, y1, 0, 0.44, -0.3); post("brown", p, m[i], 0.12, y0, y1, 0, 0.44, 0.3); }
      else if (p.kind === "fin") post("brown", p, m[i], 0.14, y0, y1, 0, 0.24);
      else if (p.kind === "mull") post("brownDark", p, m[i], 0.06, y0, y1, 0, 0.09); }); };
  const tints = ["glassA", "glassB", "glassA", "glassC", "glassB", "glassD", "glassA"];
  /* One floor of window wall: a flush glass slab cover, then panes in slightly different tints. */
  const floor = (path, y0, y1, seed, closed = true) => each(path, closed, (a, b, s, i) => {
    wall(a.panel === "dark" ? "dark" : "slabGlass", a, b, y0, y0 + 0.42, s);
    /* the pane's number counts from the last upright, so both halves of a curved pane match */
    let k = i; while (k > 0 && path[k].kind === "") k--;
    wall(a.panel === "dark" ? "dark" : tints[Math.floor(hash(k * 13.7 + seed * 71.3) * tints.length)], a, b, y0 + 0.42, y1, s);
  });
  /* The projecting slab cover: a set-back face between two lips. */
  const slabCover = (path, y, closed = true) => { band("brown", path, y - 0.3, y + 0.3, 0, 0.26, closed); band("brown", path, y + 0.2, y + 0.32, 0, 0.4, closed); band("brown", path, y - 0.32, y - 0.2, 0, 0.4, closed); };
  /* A glass rail with a top bar. */
  const railing = (path, y, h = 1.07, closed = false) => { strip("rail", path, y, y + h, closed); band("brown", path, y + h, y + h + 0.06, -0.04, 0.04, closed, true); };

  /* ---------- levels 7 to 28 ---------- */
  for (let b = 0, n = 7; b < 7; b++) { const y0 = BANDS[b], y1 = BANDS[b + 1], floors = b ? 3 : 2;
    for (let f = 0; f < floors; f++, n++) floor(RING, y0 + (y1 - y0) * f / floors, y0 + (y1 - y0) * (f + 1) / floors, n); }
  uprights(RING, Y.l7, Y.l27);
  [Y.l27, Y.l28].forEach((y, i) => floor(NOTCHED, y, i ? Y.l29 : Y.l28, 40 + i));
  uprights(NOTCHED, Y.l27, Y.l29);
  BANDS.forEach((y) => slabCover(RING, y));
  plate("soffit", RING, Y.l7 - 0.3, [], false);
  /* the notches: balcony floors, soffits and rails at levels 27 and 28, and the free pier in the east one */
  const cut = (y) => { band("brown", RING, y - 0.3, y + 0.06, -0.3, 0.1); plate("paver", offset(RING, -0.3), y + 0.06); plate("soffit", offset(RING, -0.3), y - 0.3, [], false); };
  cut(Y.l28); plate("paver", RING, Y.l27 + 0.06); plate("soffit", RING, Y.l29 - 0.36, [], false);
  for (const y of [Y.l27 + 0.32, Y.l28 + 0.06]) { railing([P(13.0, A), P(22.0, A)], y); railing([P(22.0, B), P(13.0, B)], y); railing([P(B, 12.0), P(B, 23.1)], y); }
  const eastPier = (y0, y1) => box("brown", B - 0.45, B + 0.44, y0, y1, 17.0, 17.6);
  eastPier(Y.l27 + 0.3, Y.l29 - 0.3);

  /* ---------- level 29: the amenity floor, the tall east part and the canopy ---------- */
  const TW = 19.2;   // west face of the tall part
  const tallW = [...arc(TW + 3.6, C1, 3.6, R, 90, 180), P(TW, 31.05, ""), ...run([13.15, 31.05], [13.15, 3.95], "mull"), P(13.15, 3.95, ""), P(TW, 3.95, ""), ...arc(TW + 3.6, C0, 3.6, R, 180, 270)];
  const east29 = tidy([...run([TW + 3.6, A], [NS[3], A], "mull"), ...run([NS[3], A], [C1, A], "pier"), ...ne(), ...eastSide(true), ...se(), ...run([C1, B], [NS[3], B], "mull"), ...run([NS[3], B], [TW + 3.6, B], "pier"), ...tallW]);
  floor(east29, Y.l29 + 0.12, Y.canopy, 60); uprights(east29, Y.l29 + 0.1, Y.canopy - 0.15);
  eastPier(Y.l29 + 0.3, Y.canopy); railing([P(B, 12.0), P(B, 23.1)], Y.l29 + 0.32);
  /* the parapet tier hides the roof units: glass like the floors below, brown panels over the east notch */
  const TALL = tidy([...run([TW + 3.6, A], [NS[3], A], "mull"), ...run([NS[3], A], [C1, A], "pier"), ...ne(), ...eastSide(false), ...se(), ...run([C1, B], [NS[3], B], "mull"), ...run([NS[3], B], [TW + 3.6, B], "pier"), ...arc(TW + 3.6, C1, 3.6, R, 90, 180), ...run([TW, C1], [TW, C0], "mull"), ...arc(TW + 3.6, C0, 3.6, R, 180, 270)]);
  each(TALL, true, (a, b, s) => { const mid = (a[1] + b[1]) / 2; wall(a[0] > 34 && b[0] > 34 && mid > 11.7 && mid < 23.4 ? "brownDark" : a[0] === TW && b[0] === TW ? "brown" : "glassB", a, b, Y.canopy, Y.crown - 0.2, s); });
  uprights(TALL, Y.canopy, Y.crown - 0.2); plate("soffit", TALL, Y.canopy - 0.02, [], false);
  band("brown", TALL, Y.canopy - 0.12, Y.canopy + 0.12, 0, 0.12);
  band("brown", TALL, Y.crown - 0.3, Y.crown, -0.42, 0.42, true, true);
  const lip = offset(TALL, -0.42);
  inner("brownDark", lip, 103.9, Y.crown - 0.3);
  /* its roof: gravel beside the penthouse, and a deep well for the units along the east side */
  const WELL = 26.2, westRoof = lip.filter((p) => p[0] < WELL), firstSouth = westRoof.findIndex((p, i) => i && westRoof[i - 1][1] < 5 && p[1] > 30);
  const north = westRoof.slice(0, firstSouth), rest = westRoof.slice(firstSouth);
  plate("gravel", [...north, [WELL, A + 0.42], [WELL, B - 0.42], ...rest], Y.crown - 0.6);
  wall("brownDark", [WELL, A + 0.42], [WELL, B - 0.42], 103.9, Y.crown - 0.6);
  plate("gravel", offset(TALL, -0.42), 103.9);
  /* the two long units in the renderings, with fans on top */
  for (const [v0, v1] of [[3.4, 14.6], [18.4, 30.6]]) { box("unit", 28.0, 30.6, 103.9, 107.75, v0, v1);
    for (let v = v0 + 1.3; v < v1 - 0.6; v += 1.95) plate("dark", rounded(28.55, 30.05, v - 0.75, v + 0.75, 0.74, 3), 107.82); }
  /* the canopy over the terrace doors */
  const CAN = tidy([P(TW - 0.06, 3.3), P(TW - 0.06, 31.7), ...arc(13.3, 28.8, 2.9, 2.9, 90, 180, 8, true), ...arc(13.3, 6.2, 2.9, 2.9, 180, 270, 8, true)]);
  band("brown", CAN, 103.1, 103.75, -0.35, 0, true, true); band("brown", CAN, 103.6, 103.78, -0.35, 0.15, true, true);
  plate("gravel", offset(CAN, -0.35), 103.6); plate("soffit", offset(CAN, -0.35), 103.12, [], false);
  /* the penthouse: ribbed brown metal, a green roof */
  const PENT = rounded(13.0, 25.7, 10.7, 26.9, 1.8);
  strip("brownDark", PENT, 103.6, Y.top - 0.2);
  each(PENT, true, (a, b) => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.round(l / 0.95)), o = [(b[1] - a[1]) / l, -(b[0] - a[0]) / l];
    for (let i = 0; i < n; i++) post("brown", [a[0] + (b[0] - a[0]) * i / n, a[1] + (b[1] - a[1]) * i / n], o, 0.34, 103.6, Y.top - 0.2, 0, 0.13); });
  band("brown", PENT, 107.0, 107.15, 0, 0.18); band("brown", PENT, Y.top - 0.35, Y.top, -0.35, 0.24, true, true);
  plate("sedum", offset(PENT, -0.35), Y.top - 0.15);

  /* ---------- level 29's terrace ---------- */
  const DECK = Y.l29 + 0.14;
  plate("paver", offset(RING, 0.05), DECK);
  /* the curb and glass rail round the edge, from the tall part's north side round the west to its south side */
  const iN = RING.findIndex((p) => p[1] === A && p[0] > 22), iS = RING.findIndex((p, i) => i > iN && p[1] === B && p[0] < 23);
  const edge = tidy([...RING.slice(iS), ...RING.slice(0, iN + 1)], false);
  band("brown", edge, Y.l29 + 0.3, Y.l29 + 0.55, -0.3, 0.3, false, true); railing(offset(edge, 0.1, false), Y.l29 + 0.55, 0.62);
  /* boards along the glass, two lawns, the pool */
  plate("wood", [[10.7, 4.2], [13.0, 4.2], [13.0, 30.9], [10.7, 30.9]], DECK + 0.07);
  const inEdge = offset(RING, -0.55);
  plate("lawn", [[12.4, 31.9], [12.4, 34.0], ...inEdge.filter((p) => p[1] > 29.4 && p[0] < 12), [4.6, 29.4], [4.6, 31.0], [7.4, 31.0], [7.4, 31.9]], DECK + 0.08);
  plate("lawn", [...inEdge.filter((p) => p[1] < 7.2 && p[0] < 7), [7.1, 1.0], [7.1, 3.1], [4.4, 3.1], [4.4, 5.6], [2.9, 5.6], [2.9, 7.2], [1.0, 7.2]], DECK + 0.08);
  plate("lawn", [[7.6, 3.6], [10.2, 3.6], [10.2, 6.2], [8.9, 6.2], [8.9, 7.6], [7.6, 7.6]], DECK + 0.08);
  plate("coping", rounded(3.7, 9.85, 12.9, 25.1, 1.45), DECK + 0.08); plate("water", rounded(4.0, 9.55, 13.2, 24.8, 1.2), DECK + 0.14);
  /* plants: rough balls of leaves */
  const ico = new THREE.IcosahedronGeometry(1, 1).toNonIndexed().attributes.position;
  const ball = (m, u, y, v, r, squash = 0.85) => { const at = (i) => { const x = ico.getX(i), yy = ico.getY(i), z = ico.getZ(i), k = r * (0.86 + 0.26 * hash(Math.round(x * 50) * 3 + Math.round(yy * 50) * 7 + Math.round(z * 50) * 11 + u * 5)); return [u + x * k, y + yy * k * squash, v + z * k]; };
    for (let i = 0; i < ico.count; i += 3) tri(m, at(i), at(i + 1), at(i + 2), [0, 0], [1, 0], [1, 1]); };
  const tree = (u, y, v, h, r) => { box("trunk", u - 0.09, u + 0.09, y, y + h * 0.62, v - 0.09, v + 0.09);
    for (let i = 0; i < 7; i++) { const a = i * 2.4 + u, d = i ? r * 0.55 : 0; ball(i % 2 ? "leafA" : "leafB", u + Math.cos(a) * d, y + h * (0.6 + 0.07 * (i % 4)) + (i ? 0 : h * 0.18), v + Math.sin(a) * d, r * (0.5 + 0.14 * hash(i + u))); } };
  for (const [u, v] of [[6.0, 4.9], [9.6, 30.2]]) { box("brown", u - 1.0, u + 1.0, DECK, DECK + 0.6, v - 0.8, v + 0.8); plate("soil", [[u - 0.9, v - 0.7], [u + 0.9, v - 0.7], [u + 0.9, v + 0.7], [u - 0.9, v + 0.7]], DECK + 0.66); tree(u, DECK + 0.6, v, 2.5, 1.0); ball("leafA", u - 0.6, DECK + 0.8, v + 0.3, 0.35); ball("leafB", u + 0.6, DECK + 0.8, v - 0.3, 0.35); }
  for (const v of [8.6, 13.4, 22.6, 27.2]) { box("coping", 10.95, 11.45, DECK + 0.07, DECK + 0.6, v - 0.25, v + 0.25); ball("leafA", 11.2, DECK + 1.0, v, 0.45, 1.25); }
  /* loungers south of the pool, tables and chairs north of it */
  for (let i = 0; i < 5; i++) { const u = 3.6 + i * 1.25; box("cushion", u, u + 0.65, DECK + 0.2, DECK + 0.38, 26.4, 28.2); box("cushion", u, u + 0.65, DECK + 0.38, DECK + 0.72, 28.0, 28.2); }
  for (let i = 0; i < 4; i++) { const v = 14.4 + i * 2.6; box("cushion", 1.3, 3.0, DECK + 0.2, DECK + 0.38, v, v + 0.65); box("cushion", 1.3, 1.5, DECK + 0.38, DECK + 0.72, v, v + 0.65); }
  box("wood", 3.4, 5.6, DECK + 0.65, DECK + 0.75, 8.6, 9.5); box("dark", 4.3, 4.7, DECK, DECK + 0.65, 8.9, 9.2);
  for (let i = 0; i < 3; i++) for (const v of [7.9, 9.8]) box("dark", 3.5 + i * 0.75, 3.95 + i * 0.75, DECK, DECK + 0.45, v, v + 0.42);
  for (const [u, v] of [[8.2, 9.2], [9.3, 10.4], [8.0, 10.7]]) box("dark", u, u + 0.75, DECK, DECK + 0.5, v, v + 0.75);

  /* ---------- level 6, set back behind the podium's top on the west ---------- */
  const w6 = tidy([P(NS[0], B, "mull"), P(NS[0], B - 1.3, ""), ...arc(5.9, B - 4.3, 2.9, 3.0, 97, 180), ...run([3.0, B - 4.3], [3.0, A + 4.3], "mull"), ...arc(5.9, A + 4.3, 2.9, 3.0, 180, 263), P(NS[0], A + 1.3, ""), P(NS[0], A, "mull")], false);
  floor(w6, Y.l6, Y.l7 - 0.3, 6, false); uprights(w6, Y.l6, Y.l7 - 0.3, false);
  /* north, east and south: level 6's glass stands straight on the masonry */
  const iP = RING.findIndex((p) => p[0] === NS[0] && p[1] === A), iQ = RING.findIndex((p) => Math.abs(p[0] - NS[0]) < 0.01 && Math.abs(p[1] - B) < 0.01);
  const BACK = RING.slice(iP, iQ + 1), FRONT = tidy([...RING.slice(iQ), ...RING.slice(0, iP + 1)], false);
  floor(BACK, Y.cmu, Y.l7, 5, false); uprights(BACK, Y.cmu, Y.l7, false);

  /* ---------- the podium: masonry on three sides ---------- */
  strip("cmu", offset(BACK, 0.12, false), 0, Y.cmu, false); band("brown", BACK, Y.cmu - 0.12, Y.cmu + 0.1, 0, 0.24, false);
  /* A panel laid flat on the north, south or east wall; a and b are metres along it from the west (or north) end. */
  const onWall = (m, side, a, b, y0, y1, d = 0.07) => { const o = 0.12 + d;
    if (side === "n") wall(m, [a, A - o], [b, A - o], y0, y1); if (side === "s") wall(m, [b, B + o], [a, B + o], y0, y1); if (side === "e") wall(m, [B + o, a], [B + o, b], y0, y1); };
  /* a door: brown surround, dark or gray leaf, joints for a roll-up door */
  const door = (side, a, b, h, leaf, roll) => { onWall("brown", side, a - 0.18, b + 0.18, 0.05, h + 0.18); onWall(leaf, side, a, b, 0.05, h, 0.13); if (roll) for (let y = 0.7; y < h - 0.2; y += 0.7) onWall("dark", side, a, b, y, y + 0.05, 0.19); };
  door("n", 22.7, 28.9, 4.2, "curb", true); door("n", 13.4, 15.4, 2.9, "brownDark"); door("s", 10.8, 12.4, 3.4, "brownDark"); door("s", 17.2, 18.7, 2.4, "brownDark"); door("s", 29.6, 31.0, 3.4, "brownDark");
  door("e", 25.1, 30.8, 3.5, "curb", true); door("e", 18.9, 20.5, 3.4, "brownDark"); door("e", 4.0, 5.0, 3.4, "brownDark");
  /* the garage's four sloping openings on the east alley; y at the south end, 0.8 m lower at the north */
  for (const y of [14.9, 12.6, 10.15, 7.75]) for (const [m, d, g] of [["brown", 0.07, 0.12], ["dark", 0.14, 0]]) {
    const u = B + 0.12 + d, pts = [[3.8 - g, -0.8], [12.6, -0.8], [26.4, 0], [31.2 + g, 0]];
    for (let i = 0; i < 3; i++) { const [v0, d0] = pts[i], [v1, d1] = pts[i + 1], h = 0.55 + g; quad(m, [u, y + d1 - h, v1], [u, y + d0 - h, v0], [u, y + d0 + h, v0], [u, y + d1 + h, v1]); } }

  /* ---------- the podium's west front: shop glass, then bronze mesh in piers and bands ---------- */
  each(FRONT, false, (a, b, s, i) => { const mid = (a[1] + b[1]) / 2, entry = a[0] === A && b[0] === A && mid > 17.5 && mid < 23.4;
    wall("brownDark", a, b, 0, 0.35, s); wall(entry ? "shopWarm" : hash(i + 3) > 0.72 ? "shopWarm" : "shopGlass", a, b, 0.35, Y.shop, s); });
  strip("meshPanel", offset(FRONT, 0.06, false), Y.shop, Y.mesh, false); inner("soffit", FRONT, Y.shop, Y.mesh, false);
  band("brownDark", FRONT, 3.0, 3.1, 0, 0.08, false);
  uprights(FRONT, 0.1, Y.mesh, false, (p) => p.kind !== "pier" && (p.kind === "fin" || p[0] > A)); uprights(FRONT, 0.1, Y.shop, false, (p) => p.kind === "mull" && p[0] === A);
  uprights(FRONT, 0.1, Y.l7 - 0.3, false, (p) => p.kind === "pier");
  for (const y of [Y.shop, 7.65, 11.2, 15.3]) slabCover(FRONT, y, false);
  band("brown", FRONT, Y.mesh - 0.08, Y.mesh + 0.1, -0.1, 0.3, false, true); railing(offset(FRONT, -0.12, false), Y.mesh + 0.1, 0.95);
  plate("curb", offset(RING, -0.05), Y.l6 - 0.08);   // the terrace floor, dark because the map draws no shadow under level 7
  /* the entrance: tall doors under a rounded canopy with a lit underside */
  box("dark", A - 0.16, A + 0.03, 0.1, 2.96, 19.42, 21.58); box("brown", A - 0.26, A + 0.06, 0.1, 3.05, 19.35, 19.5); box("brown", A - 0.26, A + 0.06, 0.1, 3.05, 21.5, 21.65); box("brown", A - 0.26, A + 0.06, 0.1, 3.0, 20.45, 20.55); box("brown", A - 0.26, A + 0.06, 2.9, 3.05, 19.35, 21.65);
  const AWN = tidy([P(A, 17.9), P(A, 23.1), ...arc(0.2, 21.8, 1.75, 1.3, 90, 180, 6, true), ...arc(0.2, 19.2, 1.75, 1.3, 180, 270, 6, true)]);
  strip("brown", AWN, 3.75, 4.55); plate("brown", AWN, 4.55); plate("brownDark", AWN, 3.75, [], false); plate("lamp", offset(AWN, -0.3), 3.69, [offset(AWN, -0.5)], false);

  /* ---------- the ground: Racine's sidewalk, the alleys, planters, trees, bike racks ---------- */
  const slab = (m, u0, u1, v0, v1, y) => box(m, u0, u1, 0, y, v0, v1);
  slab("walk", -5.5, 0.7, 0, 35, 0.15); slab("curb", -5.72, -5.5, 0, 35, 0.16);
  slab("walk", -5.5, 0.7, -4.9, -0.05, 0.09); slab("walk", -5.5, 0.7, 35.05, 39.4, 0.09);   // the alleys' aprons
  slab("walk", 0.72, 34.28, 0.52, 34.48, 0.15);   // under the building: it shows at the rounded corners
  slab("alley", 0.75, 41.0, -4.9, 0.5, 0.06); slab("alley", 0.75, 41.0, 34.5, 39.4, 0.06); slab("alley", 34.3, 41.0, 0.55, 34.45, 0.06);
  plate("gutter", [[0.8, -2.7], [38.0, -2.7], [38.0, 37.4], [0.8, 37.4], [0.8, 36.9], [37.5, 36.9], [37.5, -2.2], [0.8, -2.2]], 0.12);
  /* planters with rounded ends, low shrubs and the three street trees on the site plan */
  for (const [v0, v1] of [[2.8, 18.5], [22.8, 29.5]]) { const ring = rounded(-5.2, -3.05, v0, v1, 0.95); band("curb", ring, 0.15, 0.6, -0.22, 0, true, true); plate("soil", offset(ring, -0.22), 0.5);
    for (let v = v0 + 0.8, i = 0; v < v1 - 0.5; v += 0.72, i++) ball(i % 3 ? "leafA" : "leafB", -4.12 + (hash(v) - 0.5) * 0.9, 0.62, v, 0.4 + hash(v + 9) * 0.14, 0.8); }
  for (const v of [5.45, 14.6, 26.3]) tree(-4.12, 0.5, v, 6.6, 2.1);
  for (const v of [30.7, 31.7, 32.6, 33.6]) { box("curb", -5.0, -4.93, 0.15, 0.95, v, v + 0.07); box("curb", -4.2, -4.13, 0.15, 0.95, v, v + 0.07); box("curb", -5.0, -4.13, 0.9, 0.97, v, v + 0.07); }

  /* ---------- one mesh per material ---------- */
  const group = new THREE.Group(); group.name = "215-n-racine";
  for (const [name, g] of Object.entries(bins)) { const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(g.p, 3)); geo.setAttribute("normal", new THREE.Float32BufferAttribute(g.n, 3)); geo.setAttribute("uv", new THREE.Float32BufferAttribute(g.t, 2));
    const mesh = new THREE.Mesh(geo, mats[name]); mesh.name = name; mesh.castShadow = name !== "rail"; mesh.receiveShadow = true; group.add(mesh); }
  const [x, z] = toLocal(N_RACINE_215_CENTRE, origin); group.position.set(x, 0, z); group.rotation.y = TURN;
  return group;
}
