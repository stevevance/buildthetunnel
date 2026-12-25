/*
 * Wrigley Lodge (the Salvation Army building), 509 N Union Ave, River West, Chicago. Built in 1891 as the Braun & Fitts butterine
 * factory (Furst & Rudolph), enlarged in 1917 (Postle & Fischer) and remodeled about 1947-51 in the Streamline Moderne style
 * (Albert C. Fehlow). Made for Chicago Cityscape's Development Map.
 *
 * What it draws: one connected building in four masses inside a single OpenStreetMap outline:
 *   - the north block (roof 28.5 m) with its brick penthouse, a lower projection behind it (19.3 m) and the fire escape;
 *   - the L-shaped south block (roof 21.3 m) round a small light court;
 *   - the cream brick Moderne stair tower between them on Union Ave (32.4 m), with its glass block strip, rounded pier and
 *     curved metal canopy, and the cream brick ground floor along both blocks;
 *   - the one-story warehouse behind (5.7 m); and the rooftop water tank on its steel tower (45.3 m).
 *
 * Measured: the plan, roofs and tank (Cook County 2022 LiDAR, ground 180.5 m NAVD88, and the 2025 county aerial); the Union Ave
 *   openings, bands and arches (scaled from two photos fitted to the LiDAR's corners; about +-0.3 m).
 * Scaled by eye from photos: the north wall's windows and flues, the north block's back windows, doors and fire escape, the
 *   tank's platform, legs and bracing.
 * Assumed: every window on the south wall, on the south block's east wall and round the light court (no source shows them), the
 *   warehouse's alley doors, sash bar counts, the small roof vents, and the light weathering.
 * Left out: all lettering, painted shields and signs, the water tank's included, and the one-story garage at 521 N Union Ave.
 * Replaces OpenStreetMap way 210307663. 14,657 triangles, 6 materials.
 * Sources and licenses: wrigley-lodge.md.
 *
 *   import { buildWrigleyLodge } from "./wrigley-lodge.js";
 *   scene.add(buildWrigleyLodge({ THREE, origin }));
 */
export const WRIGLEY_LODGE_CENTRE = [-87.645419, 41.891709];
export const WRIGLEY_LODGE_BBOX = [-87.645715, 41.891535, -87.645129, 41.891875];   // west, south, east, north

// OpenStreetMap's outline of the building, in meters from the center (x east, z south)
const OSM_RING = [[-22.66, -17.59], [21.32, -18.58], [23.0, -18.57], [23.03, -3.18], [21.65, -3.19], [21.76, 2.91], [23.28, 2.92], [23.31, 18.16], [-22.5, 18.4]];
function local(origin) {
  const KX = 111320 * Math.cos(origin[1] * Math.PI / 180), KY = 111070;
  return (lon, lat) => [(lon - origin[0]) * KX, (origin[1] - lat) * KY];
}
// Closed rings [x, z, x, z, ...] round origin for the basemap buildings this model replaces
export function wrigleyLodgeBuildingFootprints(origin = WRIGLEY_LODGE_CENTRE) {
  const [cx, cz] = local(origin)(...WRIGLEY_LODGE_CENTRE);
  return [[...OSM_RING, OSM_RING[0]].flatMap(([x, z]) => [+(x + cx).toFixed(2), +(z + cz).toFixed(2)])];
}
export const wrigleyLodgeSite = wrigleyLodgeBuildingFootprints;

/* ---- the plan, in meters from the center. The building is square to itself and turned 1.25 degrees on the map (TURN), so
 * everything below is drawn square and turned at the end. ---- */
const TURN = 1.25 * Math.PI / 180;
const W = -22.3, WS = -22.0, N = -17.7, S = 18.65, E = 23.3, EN = 4.9, MID = -5.3, COURT = -0.15, SN = 3.35, WH = 21.7;
// ---- levels, in meters above the street ----
const N_ROOF = 28.45, N_TOP = 29.1, S_ROOF = 21.3, S_TOP = 21.75, FRONT_TOP = 22.3, CREAM_TOP = 6.4, WH_ROOF = 5.65, WH_TOP = 5.95, PYLON = 32.4, BAY = 28.3;
// ---- colors ----
const RED = 0xa85946, DKRED = 0x8f4a3a, CREAM = 0xc3b493, TAN = 0xad9376, FLUE = 0xb3835d, STONE = 0xc3b9a6, COPING = 0xa8584a, SASH = 0x3f4a43, BLACK = 0x34383a,
  ALU = 0xb3babd, MAROON = 0x7c2a35, GREY = 0xa3a39e, WHITE = 0xe2e1dc, TAR = 0x4a4c4d, RUST = 0x94704f, BRONZE = 0x7d6442;

export function buildWrigleyLodge({ THREE, origin = WRIGLEY_LODGE_CENTRE }) {
  const g = new THREE.Group(), [ox, oz] = local(origin)(...WRIGLEY_LODGE_CENTRE);
  g.name = "wrigley-lodge"; g.position.set(ox, 0, oz);
  let seed = 41;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };   // the same every build

  // ======== painted textures: near white, tinted by the vertex colors ========
  const paint = (w, h, draw) => {
    const cv = document.createElement("canvas"); cv.width = w; cv.height = h; draw(cv.getContext("2d"), w, h);
    const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8;
    return t;
  };
  // Brick: one tile is 2.4 m, 32 courses, each brick a little lighter or darker
  const brickTex = paint(512, 512, (c, s) => {
    c.fillStyle = "#d2ccc3"; c.fillRect(0, 0, s, s);
    const n = 32, h = s / n, w = s / 11;
    for (let r = 0; r < n; r++) for (let i = 0; i < 11; i++) {
      const v = 216 + Math.floor(rnd() * 39), x = (i + (r % 2) / 2) * w;
      c.fillStyle = "rgb(" + v + "," + (v - 3) + "," + (v - 7) + ")";
      for (const dx of [0, -s]) c.fillRect(x + dx + 1, r * h + 1, w - 2, h - 2);
    }
  });
  // Roofs: soft blotches; one tile is 12 m
  const roofTex = paint(512, 512, (c, s) => {
    c.fillStyle = "#efefef"; c.fillRect(0, 0, s, s);
    for (let i = 0; i < 60; i++) {
      const x = rnd() * s, y = rnd() * s, r = 15 + rnd() * 60, d = rnd() < 0.5 ? "255,255,255" : "160,160,156";
      for (const dx of [-s, 0, s]) for (const dy of [-s, 0, s]) {
        const q = c.createRadialGradient(x + dx, y + dy, 0, x + dx, y + dy, r);
        q.addColorStop(0, "rgba(" + d + ",.32)"); q.addColorStop(1, "rgba(" + d + ",0)"); c.fillStyle = q; c.fillRect(x + dx - r, y + dy - r, 2 * r, 2 * r);
      }
    }
  });
  // Glass block: one tile is 8 x 8 blocks of 0.2 m
  const blockTex = paint(256, 256, (c, s) => {
    c.fillStyle = "#8f9a99"; c.fillRect(0, 0, s, s);
    for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) {
      const v = 200 + Math.floor(rnd() * 50); c.fillStyle = "rgb(" + (v - 14) + "," + v + "," + (v + 2) + ")"; c.fillRect(i * 32 + 3, j * 32 + 3, 26, 26);
    }
  });
  const std = (o) => new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.9, metalness: 0, ...o });
  const mats = { brick: std({ map: brickTex }), roof: std({ map: roofTex }), plain: std({ roughness: 0.8 }), glass: std({ roughness: 0.5, metalness: 0.1 }),
    block: std({ map: blockTex, roughness: 0.55 }), metal: std({ roughness: 0.6, metalness: 0.2, side: THREE.DoubleSide }) };

  // ======== one bucket of triangles per material ========
  const B = {}; for (const k in mats) B[k] = { p: [], n: [], c: [], u: [] };
  const col = new THREE.Color(), ct = Math.cos(TURN), st = Math.sin(TURN);
  const vert = (b, p, n, uv) => {   // turned onto the map here, once for everything
    b.p.push(p[0] * ct + p[2] * st, p[1], -p[0] * st + p[2] * ct); b.n.push(n[0] * ct + n[2] * st, n[1], -n[0] * st + n[2] * ct);
    b.c.push(col.r, col.g, col.b); b.u.push(uv[0], uv[1]);
  };
  const normal = (a, b, c) => {
    const u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], v = [c[0] - a[0], c[1] - a[1], c[2] - a[2]];
    const n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]], l = Math.hypot(...n) || 1;
    return n.map((x) => x / l);
  };
  // The texture's place on a face, from its position: brick runs level on every wall
  const M = { brick: 2.4, roof: 12, block: 1.6, plain: 1, glass: 1, metal: 1 };
  const uvOf = (k, p, n) => { const m = M[k]; return Math.abs(n[1]) > 0.7 ? [p[0] / m, p[2] / m] : Math.abs(n[0]) > Math.abs(n[2]) ? [p[2] / m, p[1] / m] : [p[0] / m, p[1] / m]; };
  const tri = (k, a, b, c, color, ns) => { const n = normal(a, b, c); col.set(color); [a, b, c].forEach((p, i) => vert(B[k], p, ns ? ns[i] : n, uvOf(k, p, n))); };
  // A flat quad, its corners counterclockwise seen from the side that shows
  const quad = (k, a, b, c, d, color, ns) => { tri(k, a, b, c, color, ns && [ns[0], ns[1], ns[2]]); tri(k, a, c, d, color, ns && [ns[0], ns[2], ns[3]]); };
  // Level faces: a rectangle, and any ring of [x, z]
  const flat = (k, x0, x1, z0, z1, y, color) => quad(k, [x0, y, z1], [x1, y, z1], [x1, y, z0], [x0, y, z0], color);
  const lid = (k, ring, y, color, down = false) => {
    const v = ring.map(([x, z]) => new THREE.Vector2(x, z));
    for (const [a, b, c] of THREE.ShapeUtils.triangulateShape(v, [])) {
      const [p, q, r] = [a, b, c].map((i) => [ring[i][0], y, ring[i][1]]), up = normal(p, q, r)[1] > 0;
      up !== down ? tri(k, p, q, r, color) : tri(k, p, r, q, color);
    }
  };

  // A box with every face but its bottom (all = with it too)
  const box = (k, x0, x1, y0, y1, z0, z1, color, all = false, topK = k, topC = color) => {
    quad(k, [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1], color); quad(k, [x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0], color);
    quad(k, [x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1], color); quad(k, [x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0], color);
    flat(topK, x0, x1, z0, z1, y1, topC);
    if (all) quad(k, [x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1], color);
  };
  // A square bar from a to b
  const bar = (a, b, w, color, k = "metal") => {
    const d = new THREE.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]).normalize(), u = new THREE.Vector3(Math.abs(d.y) > 0.9 ? 1 : 0, Math.abs(d.y) > 0.9 ? 0 : 1, 0).cross(d).normalize(), v = d.clone().cross(u);
    const c = (p, i, j) => [0, 1, 2].map((q) => p[q] + (u.getComponent(q) * i + v.getComponent(q) * j) * w / 2), o = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
    for (let i = 0; i < 4; i++) { const [s, t] = [o[i], o[(i + 1) % 4]]; quad(k, c(a, ...s), c(a, ...t), c(b, ...t), c(b, ...s), color); }
  };

  /*
   * A wall's frame: s meters along it from p to q (left to right seen from outside), y up, d meters out from its face. Walls run
   * counterclockwise on a map: the west wall from north to south, the south wall from west to east, and so on.
   */
  const frame = (p, q) => {
    const L = Math.hypot(q[0] - p[0], q[1] - p[1]), ux = (q[0] - p[0]) / L, uz = (q[1] - p[1]) / L;
    const at = (s, y, d = 0) => [p[0] + ux * s - uz * d, y, p[1] + uz * s + ux * d];
    const r = (k, s0, s1, y0, y1, d, color) => { if (s1 - s0 > 0.005 && y1 - y0 > 0.005) quad(k, at(s0, y0, d), at(s1, y0, d), at(s1, y1, d), at(s0, y1, d), color); };
    // a raised piece on the wall: everything but its back
    const rib = (k, s0, s1, y0, y1, d, color, d0 = 0) => {
      r(k, s0, s1, y0, y1, d, color);
      quad(k, at(s0, y0, d0), at(s0, y0, d), at(s0, y1, d), at(s0, y1, d0), color); quad(k, at(s1, y0, d), at(s1, y0, d0), at(s1, y1, d0), at(s1, y1, d), color);
      quad(k, at(s0, y1, d), at(s1, y1, d), at(s1, y1, d0), at(s0, y1, d0), color); quad(k, at(s0, y0, d0), at(s1, y0, d0), at(s1, y0, d), at(s0, y0, d), color);
    };
    return { L, at, r, rib };
  };
  const GLASS = [0x59635f, 0x6d7874, 0x4a5452, 0x7f8a87, 0x515c5c, 0x646d66], shade = (hex, f) => { col.set(hex); col.multiplyScalar(f); return "#" + col.getHexString(); };

  // What fills an opening, 0.22 m back: steel sash (n columns, bars about 0.42 m apart), a panel, a door or a shop window
  const fill = (F, o, wallC) => {
    const { a, b, y0, y1, kind = "sash" } = o, z = -(o.deep || 0.22), c = shade(wallC, 0.72);
    quad("plain", F.at(a, y0, 0), F.at(a, y0, z), F.at(a, y1, z), F.at(a, y1, 0), c); quad("plain", F.at(b, y0, z), F.at(b, y0, 0), F.at(b, y1, 0), F.at(b, y1, z), c);
    quad("plain", F.at(a, y0, 0), F.at(b, y0, 0), F.at(b, y0, z), F.at(a, y0, z), c); quad("plain", F.at(a, y1, z), F.at(b, y1, z), F.at(b, y1, 0), F.at(a, y1, 0), c);
    if (kind === "panel") { F.r("plain", a, b, y0, y1, z, o.color); const n = 4; for (let i = 1; i < n; i++) { const s = a + (b - a) * i / n; F.r("plain", s - 0.03, s + 0.03, y0, y1, z + 0.06, shade(o.color, 0.75)); } return; }
    if (kind === "door") { F.r("glass", a, b, y0, y1, z, BLACK); const m = (a + b) / 2; for (const [s, t] of [[a, a + 0.1], [m - 0.07, m + 0.07], [b - 0.1, b]]) F.r("plain", s, t, y0, 2.3, z + 0.06, BRONZE); F.r("plain", a, b, 2.3, 2.42, z + 0.06, BRONZE); F.r("plain", a + 0.1, m - 0.07, y0, 0.3, z + 0.06, BRONZE); F.r("plain", m + 0.07, b - 0.1, y0, 0.3, z + 0.06, BRONZE); return; }
    const n = o.n || 2, rows = kind === "shop" ? 1 : Math.max(2, Math.round((y1 - y0) / 0.46)), w = (b - a) / n;
    // panes in slightly different grays, joined two rows at a time to save triangles
    for (let i = 0; i < n; i++) for (let j = 0; j < rows; j += 2) F.r("glass", a + i * w, a + (i + 1) * w, y0 + (y1 - y0) * j / rows, y0 + (y1 - y0) * Math.min(rows, j + 2) / rows, z, kind === "shop" ? 0x4f5a5a : GLASS[Math.floor(rnd() * GLASS.length)]);
    for (let i = 0; i <= n; i++) { const s = Math.min(b - 0.07, Math.max(a, a + i * w - 0.035)); F.r("plain", s, s + 0.07, y0, y1, z + 0.06, o.sash || SASH); }
    for (let j = 0; j <= rows; j++) { const t = Math.min(y1 - 0.05, Math.max(y0, y0 + (y1 - y0) * j / rows - 0.025)); F.r("plain", a, b, t, t + 0.05, z + 0.11, o.sash || SASH); }
  };
  /*
   * A wall with real openings: cut into cells round them, then each opening is filled. o.arch rounds an opening's head (its
   * rise in meters) with brick, and gives it a slightly raised arch of its own; o.sill adds a stone sill.
   */
  const wall = (F, k, s0, s1, y0, y1, color, ops = []) => {
    const ys = [...new Set([y0, y1, ...ops.flatMap((o) => [o.y0, o.y1])])].sort((a, b) => a - b);
    for (let i = 0; i < ys.length - 1; i++) {
      const [a, b] = [ys[i], ys[i + 1]], cut = ops.filter((o) => o.y0 < b - 1e-6 && o.y1 > a + 1e-6).sort((p, q) => p.a - q.a);
      let s = s0; for (const o of cut) { F.r(k, s, o.a, a, b, 0, color); s = o.b; } F.r(k, s, s1, a, b, 0, color);
    }
    for (const o of ops) {
      fill(F, o, color);
      if (o.arch) {
        const n = 8, w = (o.b - o.a) / 2, m = (o.a + o.b) / 2, y = (s) => o.y1 - o.arch * ((s - m) / w) ** 2;
        for (let i = 0; i < n; i++) {
          const s = o.a + 2 * w * i / n, t = o.a + 2 * w * (i + 1) / n, h = 0.3;
          quad(k, F.at(s, y(s)), F.at(t, y(t)), F.at(t, o.y1), F.at(s, o.y1), color);
          quad(k, F.at(s, y(s), 0.05), F.at(t, y(t), 0.05), F.at(t, y(t) + h, 0.05), F.at(s, y(s) + h, 0.05), shade(color, 0.86));
        }
      }
      if (o.sill) F.rib("plain", o.a - 0.12, o.b + 0.12, o.y0 - 0.2, o.y0, 0.1, STONE);
    }
  };
  // A raised arch band over a group of windows, from s0 to s1, springing at y0 with its crown at y1
  const archBand = (F, s0, s1, y0, y1, color) => {
    const n = 18, m = (s0 + s1) / 2, w = (s1 - s0) / 2, d = 0.1, pt = (i, out) => { const t = Math.PI * (1 - i / n), k = out ? 0.32 : 0; return [m + (w + k) * Math.cos(t), y0 + (y1 - y0 + k) * Math.sin(t)]; };
    for (let i = 0; i < n; i++) {
      const [a, b, c, e] = [pt(i, 0), pt(i + 1, 0), pt(i + 1, 1), pt(i, 1)];
      quad("brick", F.at(...a, d), F.at(...b, d), F.at(...c, d), F.at(...e, d), color);
      quad("brick", F.at(...e, d), F.at(...c, d), F.at(...c, 0), F.at(...e, 0), color); quad("brick", F.at(...b, d), F.at(...a, d), F.at(...a, 0), F.at(...b, 0), color);
    }
  };
  // A corbeled brick cornice: a table of small blocks under a projecting band
  const cornice = (F, s0, s1, y, color) => {
    F.rib("brick", s0, s1, y - 0.5, y, 0.2, color); F.rib("brick", s0, s1, y - 0.72, y - 0.5, 0.1, color);
    const n = Math.round((s1 - s0) / 0.42); for (let i = 0; i < n; i++) { const s = s0 + (s1 - s0) * (i + 0.28) / n; F.rib("brick", s, s + 0.19, y - 1.02, y - 0.72, 0.1, color); }
  };
  /*
   * The parapet along an open path of [x, z] in the walls' direction: its inner face from the roof up, and a coping with
   * mitered corners, a little wider than the wall.
   */
  const parapet = (path, roof, top, color, inner) => {
    const n = path.length, off = (d) => path.map((p, i) => {
      const dir = (a, b) => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(b[0] - a[0]) / l, (b[1] - a[1]) / l]; };
      const u = i ? dir(path[i - 1], p) : dir(p, path[1]), v = i < n - 1 ? dir(p, path[i + 1]) : u, a = [-u[1], u[0]], b = [-v[1], v[0]], k = d / (1 + a[0] * b[0] + a[1] * b[1]);
      return [p[0] + (a[0] + b[0]) * k, p[1] + (a[1] + b[1]) * k];
    });
    const o = off(0.07), i0 = off(-0.32), i1 = off(-0.38), y1 = top + 0.1, P = (q, y) => [q[0], y, q[1]];
    for (let i = 0; i < n - 1; i++) {
      const j = i + 1;
      quad("brick", P(i0[j], roof), P(i0[i], roof), P(i0[i], top), P(i0[j], top), inner);
      quad("plain", P(o[i], top), P(o[j], top), P(o[j], y1), P(o[i], y1), color); quad("plain", P(i1[j], top), P(i1[i], top), P(i1[i], y1), P(i1[j], y1), color);
      quad("plain", P(o[i], y1), P(o[j], y1), P(i1[j], y1), P(i1[i], y1), color); quad("plain", P(i1[i], top), P(i1[j], top), P(o[j], top), P(o[i], top), color);
    }
    for (const [i, s] of [[0, 1], [n - 1, -1]]) { const a = [P(i1[i], roof), P(o[i], roof), P(o[i], y1), P(i1[i], y1)]; quad("plain", ...(s > 0 ? a : a.reverse()), color); }
  };

  // ======== the front on Union Ave, north block: s is meters south of the north-west corner ========
  const FN = frame([W, N], [W, -8.0]), zn = (z) => z - N;
  const three = [[-16.8, -15.15], [-14.1, -12.45], [-10.95, -9.3]], five = [[-16.75, -15.65], [-15.1, -14.0], [-13.4, -12.3], [-11.05, -9.95], [-9.35, -8.25]];
  const ops = (list, y0, y1, o = {}) => list.map(([a, b]) => ({ a: zn(a), b: zn(b), y0, y1, ...o }));
  wall(FN, "brick", 0, FN.L, 0, CREAM_TOP, CREAM, [...ops([[-16.8, -14.7], [-14.1, -12.1], [-10.95, -9.0]], 0.62, 1.5, { kind: "panel", color: MAROON }), ...ops([[-16.8, -14.7], [-14.1, -12.1], [-10.95, -9.0]], 2.25, 4.3, { n: 3, sill: 1 })]);
  FN.rib("plain", 0, FN.L, 0, 0.55, 0.08, STONE); FN.rib("plain", 0, FN.L, CREAM_TOP - 0.12, CREAM_TOP + 0.04, 0.08, STONE);
  wall(FN, "brick", 0, FN.L, CREAM_TOP, N_TOP, RED, [...ops(three, 6.5, 9.9, { arch: 0.22 }), ...ops(three, 12.25, 15.2, { arch: 0.22, sill: 1 }), ...ops(three, 17.5, 19.9, { arch: 0.22 }), ...ops(five, 22.8, 24.05), ...ops(five, 25.9, 27.7)]);
  FN.rib("plain", 0.6, FN.L, 10.6, 10.78, 0.14, shade(STONE, 0.62));                          // the dark string course over the second floor
  FN.rib("plain", 0.75, FN.L, 17.2, 17.46, 0.12, STONE); FN.rib("plain", 0, 0.75, 17.75, 18.0, 0.12, STONE); FN.rib("plain", 0.55, 0.75, 17.46, 17.75, 0.12, STONE);
  for (const [a, b] of [[-17.1, -12.1], [-11.7, -8.05]]) {
    FN.rib("plain", zn(a), zn(b), 21.85, 22.02, 0.14, shade(STONE, 0.7));                     // ledges under the two added floors
    FN.rib("plain", zn(a) + 0.2, zn(b) - 0.05, 22.62, 22.8, 0.1, STONE); FN.rib("plain", zn(a) + 0.2, zn(b) - 0.05, 25.72, 25.9, 0.1, STONE);
  }
  for (const [a, b] of five) {                                                                // the panels between them, and flat heads
    FN.rib("brick", zn(a) + 0.05, zn(b) - 0.05, 24.95, 25.4, 0.07, DKRED); FN.rib("brick", zn(a) - 0.1, zn(b) + 0.1, 24.08, 24.36, 0.07, DKRED);
  }
  archBand(FN, zn(-16.95), zn(-12.35), 20.0, 21.2, DKRED); archBand(FN, zn(-11.35), zn(-8.45), 20.0, 21.2, DKRED);
  FN.rib("brick", zn(-12.05), zn(-11.75), 10.85, 17.15, 0.08, RED); FN.rib("brick", zn(-12.05), zn(-11.75), 22.1, 28.0, 0.08, RED);
  cornice(FN, 0, FN.L, N_TOP, DKRED);

  // ======== the front, south block ========
  const FS = frame([WS, 1.35], [WS, S]), zs = (z) => z - 1.35, six = [2.4, 5.1, 8.3, 10.85, 13.8, 16.2].map((z) => [z, z + 1.32]);
  const opS = (y0, y1, o = {}) => six.map(([a, b]) => ({ a: zs(a), b: zs(b), y0, y1, arch: 0.2, ...o }));
  wall(FS, "brick", 0, FS.L, 0, CREAM_TOP, CREAM, [{ a: zs(3.2), b: zs(8.6), y0: 0.55, y1: 3.35, kind: "shop", n: 7, sash: ALU, deep: 0.35 }, { a: zs(8.9), b: zs(10.3), y0: 0.03, y1: 3.1, kind: "door", deep: 1.0 },
    { a: zs(10.6), b: zs(18.3), y0: 0.55, y1: 3.35, kind: "shop", n: 9, sash: ALU, deep: 0.35 }]);
  FS.rib("plain", 0.1, zs(8.6), 0, 0.5, 0.08, STONE); FS.rib("plain", zs(10.6), FS.L, 0, 0.5, 0.08, STONE); FS.rib("plain", 0, FS.L, CREAM_TOP - 0.12, CREAM_TOP + 0.04, 0.08, STONE);
  wall(FS, "brick", 0, FS.L, CREAM_TOP, FRONT_TOP, RED, [...opS(6.5, 8.6), ...opS(10.25, 12.2), ...opS(14.0, 15.95, { sill: 1 }), ...opS(17.55, 19.5)]);
  FS.rib("plain", 0, FS.L, 10.0, 10.22, 0.12, STONE); FS.rib("plain", 0, FS.L, 17.3, 17.52, 0.12, STONE); FS.rib("plain", zs(5.8), zs(10.1), 9.02, 9.62, 0.07, STONE);
  for (const z of [7.35, 12.95]) FS.rib("brick", zs(z) - 0.2, zs(z) + 0.2, 10.27, 17.25, 0.08, RED);
  for (const [a, b] of [[2.05, 6.75], [7.95, 12.5], [13.45, 17.85]]) archBand(FS, zs(a), zs(b), 19.55, 20.75, DKRED);
  cornice(FS, 0, FS.L, FRONT_TOP, DKRED);

  // ======== the other walls ========
  // North wall: bare tan brick with odd windows and two flues; s is meters west of the east end
  const FW = frame([EN, N], [W, N]), xn = (x) => EN - x;
  const wn = (xs, w, y0, y1, o = {}) => xs.map((x) => ({ a: xn(x) - w / 2, b: xn(x) + w / 2, y0, y1, sill: 1, ...o }));
  wall(FW, "brick", 0, FW.L, 0, N_TOP, TAN, [...wn([-19.7, -14.2, -8.8, -3.7], 1.2, 25.7, 27.5), ...wn([-17.4, -13.1, -8.9, -3.6], 1.2, 21.9, 23.8), ...wn([-17.3, -14.5, -12.5], 1.15, 17.5, 19.4), ...wn([-8.5, -3.3], 1.2, 17.3, 19.5, { arch: 0.25 }),
    ...wn([-17.3, -14.5, -12.5], 1.15, 13.0, 14.9), ...wn([-8.5, -3.3], 1.2, 12.6, 14.9, { arch: 0.25 }), ...wn([-8.7, -3.5], 1.2, 7.3, 9.4, { arch: 0.25 })]);
  FW.rib("brick", xn(-15.4), xn(-16.3), 4.9, 27.0, 0.3, FLUE); FW.rib("brick", xn(-18.3), xn(-19.0), 4.9, 25.2, 0.3, FLUE);
  FW.rib("brick", 0.2, xn(-15.35), 16.0, 16.35, 0.05, shade(COPING, 0.8));                    // the faded red band
  FW.rib("brick", 0, xn(-0.3), 29.1, 29.3, 0.05, shade(TAN, 0.7));
  // North block's back wall, over the warehouse, with its red doors to the fire escape
  const FE = frame([EN, MID], [EN, N]), ze = (z) => MID - z, back = [-6.75, -9.1].map((z) => [ze(z) - 0.6, ze(z) + 0.6]);
  const opE = (y0, y1) => back.map(([a, b]) => ({ a, b, y0, y1, sill: 1 }));
  wall(FE, "brick", 0, FE.L, 1.5, N_TOP, TAN, [...opE(6.9, 9.8), ...opE(12.3, 15.0), ...opE(17.4, 19.9), ...opE(22.0, 24.1), ...opE(25.8, 27.6),
    { a: ze(-12.0), b: ze(-13.0), y0: 25.0, y1: 27.2, kind: "panel", color: 0x8f2c36 }, { a: ze(-12.0), b: ze(-13.0), y0: 21.4, y1: 23.6, kind: "panel", color: 0x8f2c36 }]);
  // North block's south wall: above the south block's roof, and down into the light court
  const FM = frame([W + 6.2, MID], [EN, MID]);
  wall(FM, "brick", 0, COURT - W - 6.2, S_ROOF, N_TOP, TAN); wall(FM, "brick", COURT - W - 6.2, FM.L, 1.5, N_TOP, TAN);
  // South block's other walls: windows assumed, on the front's floor levels
  const FT = frame([WS, S], [E, S]), row = (F, s0, s1, n, y0, y1) => Array.from({ length: n }, (_, i) => { const m = s0 + (s1 - s0) * (i + 0.5) / n; return { a: m - 0.6, b: m + 0.6, y0, y1, sill: 1 }; });
  const levels = [[6.5, 8.5], [10.25, 12.15], [14.0, 15.9], [17.5, 19.4]], rows = (F, s0, s1, n, from = 0) => levels.slice(from).flatMap(([a, b]) => row(F, s0, s1, n, a, b));
  wall(FT, "brick", 0, FT.L, 0, S_TOP, TAN, rows(FT, 1, FT.L - 1, 12)); FT.r("brick", 0, 1.2, S_TOP, FRONT_TOP, 0, TAN);
  const FEs = frame([E, S], [E, SN]); wall(FEs, "brick", 0, FEs.L, 0, S_TOP, TAN, rows(FEs, 0.5, FEs.L - 2, 4));
  const FNs = frame([E, SN], [COURT, SN]); wall(FNs, "brick", 0, FNs.L, 1.5, S_TOP, TAN, rows(FNs, 2.4, FNs.L - 0.8, 6, 1));
  const FC = frame([COURT, SN], [COURT, MID]); wall(FC, "brick", 0, FC.L, 1.5, S_TOP, TAN, rows(FC, 0.6, FC.L - 0.6, 3));
  quad("brick", [-21.1, 0, 1.35], [WS, 0, 1.35], [WS, S_ROOF, 1.35], [-21.1, S_ROOF, 1.35], CREAM);   // the front's short return behind the rounded pier

  // ======== roofs and parapets ========
  flat("roof", W, EN, N, MID, N_ROOF, GREY);
  lid("roof", [[WS, 1.35], [WS, S], [E, S], [E, SN], [COURT, SN], [COURT, MID], [-21.1, MID], [-21.1, 1.35]], S_ROOF, WHITE);
  flat("roof", COURT, EN, MID, SN, 1.58, TAR);
  parapet([[-0.2, N], [W, N], [W, -7.9]], N_ROOF, N_TOP, shade(COPING, 0.85), TAN); parapet([[W + 6.2, MID], [EN, MID], [EN, -13.5]], N_ROOF, N_TOP, COPING, TAN);
  parapet([[WS, 1.28], [WS, S], [WS + 1.2, S]], S_ROOF, FRONT_TOP, COPING, TAN); parapet([[WS + 1.2, S], [E, S], [E, SN], [COURT, SN], [COURT, MID]], S_ROOF, S_TOP, COPING, TAN);
  // stains and patches seen in the 2025 aerial: smooth ovals laid 5-6 cm over the roof
  const oval = (x, z, a, b, y, color, k = "roof") => { const n = 16, r = Array.from({ length: n }, (_, i) => { const t = 2 * Math.PI * i / n; return [x + a * Math.cos(t), z + b * Math.sin(t)]; }); lid(k, r, y, color); };
  oval(-13.6, -3.4, 2.0, 1.2, S_ROOF + 0.06, 0xcfcfcb); oval(-19.6, 2.6, 1.7, 0.8, S_ROOF + 0.06, 0xcdcdc8);
  for (const [x, z, w, d] of [[-3.9, -11.7, 1.0, 1.5], [-2.7, -13.4, 1.8, 0.8], [-2.5, -6.9, 1.0, 0.8], [-13.1, -11.6, 0.6, 0.6], [-19.8, -15.4, 0.7, 0.6], [-13.0, -15.7, 0.8, 0.6], [-1.9, -9.0, 0.6, 0.6], [-16.0, -9.4, 0.5, 0.4], [-12.3, -9.7, 0.5, 0.5], [-8.9, -7.1, 0.5, 0.5], [-5.0, -12.1, 0.8, 0.8], [-20.9, -8.7, 0.6, 0.5], [-3.0, -9.4, 0.6, 0.6]])
    flat("roof", x - w / 2, x + w / 2, z - d / 2, z + d / 2, N_ROOF + 0.05, WHITE);
  box("plain", -12.0, -10.7, N_ROOF, N_ROOF + 0.45, -11.8, -10.6, 0x6b6250);                     // the roof hatch
  for (const [x, z] of [[-5.1, -3.6], [-3.8, -3.4]]) box("plain", x - 0.3, x + 0.3, S_ROOF, S_ROOF + 0.7, z - 0.35, z + 0.35, TAR);
  for (const [x, z] of [[-14.1, 15.9], [0.6, 17.5], [13.5, 6.4], [-2.5, -2.2]]) bar([x, S_ROOF, z], [x, S_ROOF + 0.7, z], 0.16, GREY);
  box("brick", 10.9, 14.4, S_ROOF, 24.2, 15.2, 18.25, 0xc9c0b2, false, "roof", WHITE);          // the south block's roof house
  // the railing round the light court (posts in the aerial, rails in the photo from the north-east)
  const rails = (path, y, h, w = 0.05) => { for (let i = 0; i < path.length - 1; i++) {
    const [a, b] = [path[i], path[i + 1]], n = Math.max(1, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / 1.5));
    for (const t of [h, h * 0.55]) bar([a[0], y + t, a[1]], [b[0], y + t, b[1]], w, BLACK);
    for (let j = i ? 1 : 0; j <= n; j++) { const x = a[0] + (b[0] - a[0]) * j / n, z = a[1] + (b[1] - a[1]) * j / n; bar([x, y, z], [x, y + h, z], w, BLACK); }
  } };
  rails([[7.2, SN + 0.15], [COURT - 0.15, SN + 0.15], [COURT - 0.15, MID + 0.5]], S_TOP + 0.1, 1.0);
  rails([[EN - 0.15, MID - 0.2], [EN - 0.15, -10.6]], N_TOP + 0.1, 0.9);
  // the chimney at the south block's north-east corner, open at the top
  { const [x0, x1, z0, z1, y] = [21.3, 23.45, 3.2, 5.1, 22.9]; box("brick", x0, x1, 0, y, z0, z1, TAN, false, "plain", COPING); flat("plain", x0 + 0.35, x1 - 0.35, z0 + 0.35, z1 - 0.35, y + 0.05, 0x1f1f1f); }

  // ======== the penthouse over the north block's north-east corner, and the lower projection behind it ========
  const FPn = frame([EN, N], [-0.3, N]), FPe = frame([EN, -13.5], [EN, N]);
  FPn.r("brick", 0, FPn.L, N_TOP, 32.4, 0, TAN);
  FPe.r("brick", 0, 2.1, N_TOP, 31.5, 0, shade(TAN, 0.72)); FPe.r("brick", 2.1, FPe.L, N_TOP, 32.4, 0, shade(TAN, 0.72));
  for (const s of [0.45, 1.25, 2.75]) FPe.rib("plain", s, s + 0.55, 29.4, 31.0, 0.06, 0x3a332d);  // the dark louvers
  quad("brick", [-0.3, N_ROOF, N], [-0.3, N_ROOF, -15.6], [-0.3, 32.4, -15.6], [-0.3, 32.4, N], TAN); quad("brick", [-0.3, N_ROOF, -15.6], [-0.3, N_ROOF, -13.5], [-0.3, 31.5, -13.5], [-0.3, 31.5, -15.6], TAN);
  quad("brick", [-0.3, N_ROOF, -13.5], [EN, N_ROOF, -13.5], [EN, 31.5, -13.5], [-0.3, 31.5, -13.5], TAN); quad("brick", [-0.3, 31.5, -15.6], [EN, 31.5, -15.6], [EN, 32.4, -15.6], [-0.3, 32.4, -15.6], TAN);
  frame([-0.3, N], [-0.3, -13.5]).rib("plain", 2.6, 3.6, N_ROOF + 0.05, 30.6, 0.07, 0x8f2c36);  // the roof door
  box("plain", -0.37, EN + 0.07, 32.4, 32.52, N - 0.07, -15.53, COPING, true); box("plain", -0.37, EN + 0.07, 31.5, 31.62, -15.52, -13.43, COPING, true);
  flat("roof", -0.1, EN - 0.2, N + 0.2, -15.8, 32.57, GREY); flat("roof", -0.1, EN - 0.2, -15.3, -13.7, 31.67, GREY);
  box("brick", EN, 6.95, WH_ROOF, 19.2, N, -12.9, TAN); box("plain", EN, 7.02, 19.2, 19.32, N - 0.07, -12.83, COPING, true); flat("roof", EN + 0.05, 6.75, N + 0.2, -13.1, 19.37, TAR);
  { const F = frame([6.95, -12.9], [6.95, N]); for (const [y0, y1] of [[7.6, 9.4], [12.0, 13.8], [16.6, 18.4]]) { F.r("glass", 2.2, 3.3, y0, y1, 0.06, GLASS[2]); F.rib("plain", 2.1, 3.4, y0 - 0.2, y0, 0.1, STONE); F.r("plain", 2.72, 2.78, y0, y1, 0.11, SASH); F.r("plain", 2.2, 3.3, (y0 + y1) / 2 - 0.03, (y0 + y1) / 2 + 0.03, 0.12, SASH); } }
  // The fire escape on the back wall: three landings and two flights
  {
    const x0 = EN + 0.06, x1 = EN + 1.25, land = [[25.0, -16.6, -11.4], [21.4, -14.6, -9.9], [16.9, -8.6, -6.0]];
    for (const [y, a, b] of land) { box("metal", x0, x1, y - 0.12, y, a, b, BLACK, true); rails([[x0 + 0.1, a], [x1 - 0.04, a], [x1 - 0.04, b], [x0 + 0.1, b]], y, 1.0); for (const z of [a + 0.3, b - 0.3]) bar([x1 - 0.1, y - 0.12, z], [x0, y - 1.2, z], 0.07, BLACK); }
    for (const [ya, za, yb, zb] of [[25.0, -14.4, 21.4, -11.2], [21.4, -11.3, 16.9, -7.6]]) {
      for (const x of [x0 + 0.25, x1 - 0.2]) { bar([x, ya, za], [x, yb, zb], 0.16, BLACK); bar([x, ya + 0.9, za], [x, yb + 0.9, zb], 0.05, BLACK); }
      const n = Math.round((ya - yb) / 0.24); for (let i = 1; i < n; i++) { const y = ya + (yb - ya) * i / n, z = za + (zb - za) * i / n; box("metal", x0 + 0.3, x1 - 0.25, y - 0.04, y, z - 0.13, z + 0.13, BLACK); }
    }
  }

  // ======== the Moderne stair tower ========
  // An upright wall over any ring of [x, z] (counterclockwise on a map, like the walls); smooth rounds a curve's shading
  const prism = (k, ring, y0, y1, color, curve = null) => {
    for (let i = 0; i < ring.length; i++) {
      const a = ring[i], b = ring[(i + 1) % ring.length], ns = curve && curve(a) && curve(b) ? [curve(a), curve(b), curve(b), curve(a)] : null;
      quad(k, [a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], color, ns);
    }
  };
  const PX = -22.45, PB = -16.0, R = 0.75, arc = (cx, cz, r, t0, t1, n) => Array.from({ length: n + 1 }, (_, i) => { const t = t0 + (t1 - t0) * i / n; return [cx + r * Math.cos(t), cz + r * Math.sin(t)]; });
  const pyl = (o) => [[PX - o, -8.0 - o], ...arc(PX + R, -5.05 - R, R + o, Math.PI, Math.PI / 2, 8), [PB + o, -5.05 + o], [PB + o, -8.0 - o]];
  const pc = [PX + R, -5.05 - R], round = (cx, cz, r) => ([x, z]) => { const l = Math.hypot(x - cx, z - cz); return Math.abs(l - r) < 0.002 && x <= cx + 0.001 ? [(x - cx) / l, 0, (z - cz) / l] : null; };
  prism("brick", pyl(0), 0, PYLON - 0.1, CREAM, round(...pc, R)); prism("plain", pyl(0.06), PYLON - 0.1, PYLON + 0.06, STONE); lid("plain", pyl(0.06), PYLON + 0.06, STONE); lid("plain", pyl(0.06), PYLON - 0.1, STONE, true);
  lid("roof", pyl(-0.3), PYLON + 0.11, GREY);
  prism("plain", pyl(0.07).slice(0, -2).concat([[PX + 1, -5.0], [PX + 1, -8.07]]), 0, 0.55, STONE);
  frame([-16.0, -8.0], [PX, -8.0]).rib("plain", 2.2, 3.4, 29.9, 31.2, 0.06, 0x3c4548);          // the small window over the roof
  // The glass block bay, set back 1.2 m from the pylon's face, and its low parapet
  const FB = frame([-21.2, -5.05], [-21.2, -1.45]);
  wall(FB, "brick", 0, FB.L, 0, BAY + 0.6, CREAM, [{ a: 0.1, b: 1.55, y0: 0.03, y1: 3.2, kind: "door", deep: 0.3 }]);
  FB.rib("block", 0.22, 1.78, 6.6, 25.5, 0.06, 0xc8cbc2); FB.rib("plain", 0.14, 0.22, 6.55, 25.58, 0.1, STONE); FB.rib("plain", 1.78, 1.86, 6.55, 25.58, 0.1, STONE); FB.rib("plain", 0.14, 1.86, 25.58, 25.68, 0.1, STONE);
  for (const y of [8.4, 15.4, 22.4]) FB.rib("plain", 0.72, 1.24, y, y + 0.2, 0.12, 0x596466);   // the small vents in it
  frame([-21.2, -1.45], [PB, -1.45]).r("brick", 0, 5.2, S_ROOF, BAY + 0.6, 0, CREAM);
  frame([PB, -1.45], [PB, -5.05]).r("brick", 0, 3.6, S_ROOF, BAY + 0.6, 0, CREAM);
  flat("roof", -21.0, PB - 0.2, -5.0, -1.65, BAY + 0.65, GREY); flat("plain", -21.26, PB + 0.06, -5.04, -1.39, BAY + 0.6, STONE);
  box("plain", -17.6, -16.3, BAY + 0.66, 29.9, -4.8, -2.4, WHITE);
  // The rounded pier
  const cp = [-21.1, -0.05], cr = 1.4, half = (r, back) => [...arc(cp[0], cp[1], r, 1.5 * Math.PI, 0.5 * Math.PI, 20), [back, cp[1] + r], [back, cp[1] - r]];
  prism("brick", half(cr, -20.7), 0, 25.1, CREAM, round(...cp, cr)); prism("plain", half(cr + 0.05, -20.65), 25.1, 25.28, STONE); lid("plain", half(cr + 0.05, -20.65), 25.28, STONE); lid("plain", half(cr + 0.05, -20.65), 25.1, STONE, true);
  prism("plain", half(cr + 0.07, -21.0), 0, 0.5, STONE);
  // Over the door: the wall it hangs from, the stone ledge and the curved canopy in four metal bands
  box("brick", -22.2, -21.15, 3.6, 6.1, -5.0, -1.1, CREAM, true); box("plain", -22.75, -21.1, 6.1, 6.4, -5.3, -0.4, shade(STONE, 0.85), true);
  const can = (o) => [...arc(0, 0, 1, 1.5 * Math.PI, 0.5 * Math.PI, 24).map(([x, z]) => [-22.35 + x * (1.75 + o), -2.55 + z * (3.2 + o)])];
  for (let i = 0; i < 4; i++) { const o = [0, 0.05, 0.1, 0.02][i], y = 4.5 + i * 0.28, c = shade(ALU, 0.92 + 0.04 * i); prism("metal", can(o), y, y + 0.28, c); lid("metal", can(o), y + 0.28, c); lid("metal", can(o), y, shade(ALU, 0.7), true); }
  lid("roof", can(-0.25), 5.67, 0x7d8a83);

  // ======== the warehouse behind ========
  const FA = frame([WH, SN], [WH, N]);
  wall(FA, "brick", 0, FA.L, 0, WH_TOP, TAN, [{ a: 2.0, b: 6.0, y0: 0.03, y1: 3.4, kind: "panel", color: 0x575a5a }, { a: 8.6, b: 12.6, y0: 0.03, y1: 3.4, kind: "panel", color: 0x575a5a }, { a: 15.6, b: 16.7, y0: 0.03, y1: 2.3, kind: "panel", color: MAROON }]);
  frame([WH, N], [6.95, N]).r("brick", 0, WH - 6.95, 0, WH_TOP, 0, TAN); frame([EN, N], [6.95, N]);
  quad("brick", [6.95, 0, N], [EN, 0, N], [EN, WH_ROOF, N], [6.95, WH_ROOF, N], TAN);
  quad("brick", [EN, 1.5, MID], [EN, 1.5, SN], [EN, WH_TOP, SN], [EN, WH_TOP, MID], TAN);
  flat("roof", EN, WH, N, SN, WH_ROOF, WHITE); parapet([[21.3, SN], [WH, SN], [WH, N], [6.95, N]].slice(1), WH_ROOF, WH_TOP, STONE, WHITE); parapet([[EN, MID], [EN, SN]], WH_ROOF, WH_TOP, COPING, WHITE);
  // the gray worn part by the south block and the ponding stains, from the aerial
  oval(13.4, 0.2, 7.4, 2.5, WH_ROOF + 0.05, 0xb9b9b4); for (const [x, z, a, b] of [[8.1, -10.6, 1.6, 0.8], [8.6, -8.8, 1.0, 0.7], [10.8, -7.6, 0.9, 0.4], [7.0, -5.2, 0.4, 0.9], [17.3, -7.0, 0.35, 0.5]]) oval(x, z, a, b, WH_ROOF + 0.11, 0x8d8a78);
  // the sloping dark hood over the alley doors
  { const [x0, x1, z0, z1] = [WH + 0.08, 23.0, N + 0.1, SN - 0.3]; quad("metal", [x0, 5.2, z1], [x1, 3.7, z1], [x1, 3.7, z0], [x0, 5.2, z0], 0x3c3d3e); quad("metal", [x1, 3.45, z1], [x1, 3.45, z0], [x1, 3.7, z0], [x1, 3.7, z1], 0x3c3d3e);
    for (let i = 0; i <= 5; i++) { const z = z0 + 0.1 + (z1 - z0 - 0.2) * i / 5; bar([x0, 3.55, z], [x1 - 0.05, 3.55, z], 0.1, 0x3c3d3e); } }

  // ======== the water tank and its steel tower ========
  const TX = 1.85, TZ = -14.35, TB = 38.0, TT = 43.8, r = 2.95, ring = (rad, n, t0 = 0) => arc(TX, TZ, rad, t0 + 2 * Math.PI, t0, n).slice(0, -1);
  const radial = ([x, z]) => { const l = Math.hypot(x - TX, z - TZ); return [(x - TX) / l, 0, (z - TZ) / l]; };
  prism("plain", ring(r, 32), TB, TT, BLACK, radial);
  for (let i = 0; i < 12; i++) { const y = TB + 0.3 + (TT - TB - 0.5) * (i / 11) ** 1.15; prism("metal", ring(r + 0.05, 32), y, y + 0.06, 0x43484a, radial); }   // the hoops, closer together at the bottom
  { const e = ring(r + 0.16, 32); for (let i = 0; i < 32; i++) { const a = e[i], b = e[(i + 1) % 32]; tri("plain", [a[0], TT, a[1]], [b[0], TT, b[1]], [TX, 45.15, TZ], RUST); } lid("plain", e, TT - 0.02, BLACK, true); }
  bar([TX, 45.0, TZ], [TX, 45.75, TZ], 0.1, WHITE); box("plain", TX - 2.0, TX - 1.0, 44.2, 44.75, TZ - 0.5, TZ + 0.5, 0x4d4236);
  // the eight-sided platform, tapering underneath, and its railing
  const T8 = Math.PI / 8, o8 = ring(3.75, 8, T8), i8 = ring(2.5, 8, T8);
  prism("metal", o8, TB - 0.3, TB, BLACK); lid("metal", o8, TB, 0x3a3e40);
  for (let i = 0; i < 8; i++) { const j = (i + 1) % 8, a = i8[i], b = i8[j], c = o8[j], d = o8[i]; quad("metal", [a[0], TB - 1.05, a[1]], [b[0], TB - 1.05, b[1]], [c[0], TB - 0.3, c[1]], [d[0], TB - 0.3, d[1]], 0x232628); } lid("metal", i8, TB - 1.05, 0x232628, true);
  rails([...ring(3.68, 8, T8), ring(3.68, 8, T8)[0]], TB, 1.05);
  /*
   * Four legs: the north-east one stands on the penthouse, the south-east one on a steel beam at the parapet, the other two on
   * the roof. Rods cross between them, and a level strut ties them halfway.
   */
  const leg = [[-1, -1, 28.5], [1, -1, 32.57], [1, 1, 29.75], [-1, 1, 28.5]].map(([i, j, y]) => ({ i, j, y })), up = TB - 1.0;
  const on = (l, y) => { const k = 1.7 + 1.3 * (up - y) / (up - 28.5); return [TX + l.i * k, y, TZ + l.j * k]; };
  for (const l of leg) { bar(on(l, l.y), on(l, up), 0.3, BLACK); const f = on(l, l.y); box("metal", f[0] - 0.28, f[0] + 0.28, l.y - 0.03, l.y + 0.12, f[2] - 0.28, f[2] + 0.28, BLACK); }
  for (let q = 0; q < 4; q++) { const a = leg[q], b = leg[(q + 1) % 4], m = 32.9; bar(on(a, m), on(b, m), 0.14, BLACK); bar(on(a, m), on(b, up - 0.1), 0.05, BLACK); bar(on(b, m), on(a, up - 0.1), 0.05, BLACK); const lo = Math.max(a.y, b.y) + 0.3; if (lo < 31) { bar(on(a, lo), on(b, m), 0.05, BLACK); bar(on(b, lo), on(a, m), 0.05, BLACK); } }
  { const f = on(leg[2], 29.75); box("metal", f[0] - 2.2, f[0] + 0.4, 29.32, 29.7, f[2] - 0.25, f[2] + 0.25, 0x3f474c, true); for (const x of [f[0] - 1.9, f[0] - 0.1]) box("metal", x - 0.12, x + 0.12, x > 4 ? 29.15 : N_ROOF, 29.35, f[2] - 0.12, f[2] + 0.12, BLACK); }
  for (const d of [-0.2, 0.2]) bar([TX - 1.9, N_ROOF, TZ + 2.9 + d * 0.2], [TX - 1.9 + d, TB - 0.3, TZ + 2.9], 0.06, BLACK);
  for (let y = 29; y < 37.4; y += 0.5) bar([TX - 2.1, y, TZ + 2.9], [TX - 1.7, y, TZ + 2.9], 0.04, BLACK);

  // ======== one mesh per material ========
  for (const k in B) {
    const b = B[k], geo = new THREE.BufferGeometry(); if (!b.p.length) continue;
    geo.setAttribute("position", new THREE.Float32BufferAttribute(b.p, 3)); geo.setAttribute("normal", new THREE.Float32BufferAttribute(b.n, 3));
    geo.setAttribute("color", new THREE.Float32BufferAttribute(b.c, 3)); geo.setAttribute("uv", new THREE.Float32BufferAttribute(b.u, 2));
    const mesh = new THREE.Mesh(geo, mats[k]); mesh.name = "wrigley-lodge-" + k; mesh.castShadow = mesh.receiveShadow = true; g.add(mesh);
  }
  return g;
}
