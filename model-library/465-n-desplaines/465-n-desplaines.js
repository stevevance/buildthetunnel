/*
 * 465 N Desplaines St, River West, Chicago: a five-story brick self-storage building at Grand Ave, beside the railroad embankment.
 * Metro Self Storage in OpenStreetMap; Extra Space Storage now. Built about 2002-03 (Cook County Assessor: 2002; the county's 2003
 * aerial shows the new roof before its equipment arrived), where the 1998 aerial shows an older building with almost the same
 * outline. No source seen names the architect. Made for Chicago Cityscape's Development Map.
 *
 * What it draws: one building, 45.4 x 62.8 m with a notch in the south-east corner; red brick with long bands of green glass on
 * floors 2 to 5, cream stone squares on the piers, a blank ground floor, a light metal coping, the brick roof house, ten sets of
 * rooftop cooling equipment and a raised roof curb.
 *
 * Measured: roof 20.35 m, parapet 21.3 m, roof house 23.4 m, equipment about 21.95 m (Cook County 2022 LiDAR, ground 180.57 m
 *   NAVD88); the plan (OpenStreetMap, moved 0.85 m east to fit the LiDAR); the north and west fronts' windows, squares and coping
 *   (a camera fitted to the drone photo: about +-0.3 m); the white roof and its stains (2025 county aerial).
 * Assumed: the two bays the water tank hides in the photo, which repeat the others; the entrance's size; pane counts.
 * NOT KNOWN: the south and east walls and the notch. No usable source shows them, so they are plain brick; their stone squares and
 *   roll-up doors are assumed.
 * Left out: all signs, and the four white-topped sheds or containers that stand in the notch in the 2025 aerial.
 * Replaces OpenStreetMap way 210270484. 9,816 triangles, 5 materials.
 * Sources and licenses: 465-n-desplaines.md.
 *
 *   import { buildNorthDesplaines465 } from "./465-n-desplaines.js";
 *   scene.add(buildNorthDesplaines465({ THREE, origin }));
 */
export const NORTH_DESPLAINES_465_CENTRE = [-87.643955, 41.890849];
export const NORTH_DESPLAINES_465_BBOX = [-87.644219, 41.890548, -87.64365, 41.891124];   // west, south, east, north

// OpenStreetMap's outline of the building, in meters from the center (x east, z south)
const OSM_RING = [[15.47, 32.62], [-21.0, 33.03], [-21.79, -29.76], [23.48, -30.32], [24.22, 14.79], [15.8, 14.96]];
function local(origin) {
  const KX = 111320 * Math.cos(origin[1] * Math.PI / 180), KY = 111070;
  return (lon, lat) => [(lon - origin[0]) * KX, (origin[1] - lat) * KY];
}
// Closed rings [x, z, x, z, ...] round origin for the basemap buildings this model replaces
export function northDesplaines465BuildingFootprints(origin = NORTH_DESPLAINES_465_CENTRE) {
  const [cx, cz] = local(origin)(...NORTH_DESPLAINES_465_CENTRE);
  return [[...OSM_RING, OSM_RING[0]].flatMap(([x, z]) => [+(x + cx).toFixed(2), +(z + cz).toFixed(2)])];
}
export const northDesplaines465Site = northDesplaines465BuildingFootprints;

/* ---- the plan, in meters. The building is square to itself and turned 0.71 degrees on the map (TURN), so everything below is
 * drawn square, then turned and moved (DX, DZ) at the end. NU and NV are the notch's inside corner. ---- */
const TURN = 0.01237, DX = 0.85, DZ = 0.1;
const W = -21.4, E = 23.95, N = -30.03, S = 32.8, NU = 15.35, NV = 15.1;
// ---- levels, in meters above the street ----
const ROOF = 20.35, COPE = 20.65, TOP = 21.3, HOUSE = 23.4;
const FLOORS = [[5.8, 7.8], [9.6, 11.65], [13.4, 15.4], [17.2, 19.15]], SQUARES = [1.35, 5.15, 16.35, 20.1];   // window bands; stone squares
// ---- colors ----
const BRICK = 0xb9725b, STONE = 0xe2dccb, COPING = 0xd8d6cf, WHITE = 0xe6e5e0, FRAME = 0x16332c, STEEL = 0x9a9ea0, DARK = 0x4a4d4f, RUST = 0x9c8c76, STAIN = 0xc4b8a8, DOOR = 0xa9a9a3;

export function buildNorthDesplaines465({ THREE, origin = NORTH_DESPLAINES_465_CENTRE }) {
  const g = new THREE.Group(), [ox, oz] = local(origin)(...NORTH_DESPLAINES_465_CENTRE);
  g.name = "465-n-desplaines"; g.position.set(ox, 0, oz);
  let seed = 465;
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
      const x = rnd() * s, y = rnd() * s, r = 15 + rnd() * 60, d = rnd() < 0.5 ? "255,255,255" : "212,212,208";
      for (const dx of [-s, 0, s]) for (const dy of [-s, 0, s]) {
        const q = c.createRadialGradient(x + dx, y + dy, 0, x + dx, y + dy, r);
        q.addColorStop(0, "rgba(" + d + ",.32)"); q.addColorStop(1, "rgba(" + d + ",0)"); c.fillStyle = q; c.fillRect(x + dx - r, y + dy - r, 2 * r, 2 * r);
      }
    }
  });
  const std = (o) => new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.9, metalness: 0, ...o });
  const mats = { brick: std({ map: brickTex }), roof: std({ map: roofTex }), plain: std({ roughness: 0.8 }), glass: std({ roughness: 0.5, metalness: 0.1 }), metal: std({ roughness: 0.6, metalness: 0.2 }) };

  // ======== one bucket of triangles per material ========
  const B = {}; for (const k in mats) B[k] = { p: [], n: [], c: [], u: [] };
  const col = new THREE.Color(), ct = Math.cos(TURN), st = Math.sin(TURN);
  const vert = (b, p, n, uv) => {   // turned onto the map here, once for everything
    b.p.push(DX + p[0] * ct + p[2] * st, p[1], DZ - p[0] * st + p[2] * ct); b.n.push(n[0] * ct + n[2] * st, n[1], -n[0] * st + n[2] * ct);
    b.c.push(col.r, col.g, col.b); b.u.push(uv[0], uv[1]);
  };
  const normal = (a, b, c) => {
    const u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], v = [c[0] - a[0], c[1] - a[1], c[2] - a[2]];
    const n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]], l = Math.hypot(...n) || 1;
    return n.map((x) => x / l);
  };
  // The texture's place on a face, from its position: brick runs level on every wall
  const M = { brick: 2.4, roof: 12, plain: 1, glass: 1, metal: 1 };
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
  const GLASS = [0x347d6b, 0x45907c, 0x2a6a5a, 0x559f8a, 0x38796a, 0x4c9782], shade = (hex, f) => { col.set(hex); col.multiplyScalar(f); return "#" + col.getHexString(); };

  // The four sides of an opening, z meters deep
  const reveal = (F, a, b, y0, y1, z, c) => {
    quad("plain", F.at(a, y0, 0), F.at(a, y0, -z), F.at(a, y1, -z), F.at(a, y1, 0), c); quad("plain", F.at(b, y0, -z), F.at(b, y0, 0), F.at(b, y1, 0), F.at(b, y1, -z), c);
    quad("plain", F.at(a, y0, 0), F.at(b, y0, 0), F.at(b, y0, -z), F.at(a, y0, -z), c); quad("plain", F.at(a, y1, -z), F.at(b, y1, -z), F.at(b, y1, 0), F.at(a, y1, 0), c);
  };
  // What fills an opening: a band of green panes about 1 m wide, a glass entrance, or a roll-up door
  const fill = (F, { a, b, y0, y1, kind }) => {
    const z = 0.2; reveal(F, a, b, y0, y1, z, shade(BRICK, 0.6));
    if (kind === "roll") { F.r("plain", a, b, y0, y1, -z, DOOR); for (let y = y0 + 0.4; y < y1 - 0.1; y += 0.4) F.r("plain", a, b, y, y + 0.05, 0.06 - z, shade(DOOR, 0.72)); return; }
    const n = kind === "entry" ? 3 : Math.round((b - a) / 1.0), w = (b - a) / n;
    for (let i = 0; i < n; i++) F.r("glass", a + i * w, a + (i + 1) * w, y0, y1, -z, GLASS[Math.floor(rnd() * GLASS.length)]);
    for (let i = 0; i <= n; i++) { const s = Math.min(b - 0.07, Math.max(a, a + i * w - 0.035)); F.rib("plain", s, s + 0.07, y0, y1, 0.07 - z, FRAME, -z); }
    if (kind === "entry") { F.r("plain", a, b, 2.4, 2.52, 0.12 - z, FRAME); F.r("plain", a, b, y1 - 0.1, y1, 0.12 - z, FRAME); return; }
    F.r("plain", a, b, y0, y0 + 0.07, 0.12 - z, FRAME); F.r("plain", a, b, y1 - 0.07, y1, 0.12 - z, FRAME);
    F.rib("plain", a - 0.05, b + 0.05, y0 - 0.16, y0, 0.07, STONE);   // the thin light sill
  };
  // A brick wall with real openings: cut into cells round them, then each opening is filled
  const wall = (F, ops) => {
    const ys = [...new Set([0, COPE + 0.1, ...ops.flatMap((o) => [o.y0, o.y1])])].sort((a, b) => a - b);
    for (let i = 0; i < ys.length - 1; i++) {
      const [a, b] = [ys[i], ys[i + 1]]; let s = 0;
      for (const o of ops.filter((o) => o.y0 < b - 1e-6 && o.y1 > a + 1e-6).sort((p, q) => p.a - q.a)) { F.r("brick", s, o.a, a, b, 0, BRICK); s = o.b; }
      F.r("brick", s, F.L, a, b, 0, BRICK);
    }
    for (const o of ops) fill(F, o);
  };
  const HALF = 0.28, squares = (F, at) => { for (const s of at) for (const y of SQUARES) F.rib("plain", Math.max(0.02, s - HALF), Math.min(F.L - 0.02, s + HALF), y - HALF, y + HALF, 0.05, STONE); };
  const bands = (list) => list.flatMap(([a, b]) => FLOORS.map(([y0, y1]) => ({ a, b, y0, y1 })));

  // ======== the walls, counterclockwise on a map ========
  // West, on Desplaines St: seven bays, s measured from the north corner. The second bay from the north is partly hidden in the photo
  const FW = frame([W, N], [W, S]), pw = [-20.5, -11.45, -2.35, 6.7, 15.65, 24.55].map((v) => v - N);
  const between = (p, L, m) => [0, ...p].map((s, i) => [s + (i ? 0.72 : m), (p[i] ?? L) - (i < p.length ? 0.72 : m)]);   // bands run from pier to pier; m = the corner pier
  wall(FW, bands(between(pw, FW.L, 1.1))); squares(FW, [0.3, ...pw, FW.L - 0.3]);
  // North, on Grand Ave: five bays, s measured from the east corner. The glass entrance is by the west corner
  const FN = frame([E, N], [W, N]), pn = [15.2, 6.05, -3.1, -12.35].map((u) => E - u);
  wall(FN, [...bands(between(pn, FN.L, 1.28)), { a: E + 17.6, b: E + 20.4, y0: 0.03, y1: 4.0, kind: "entry" }]); squares(FN, [0.3, ...pn, FN.L - 0.3]);
  // South, east and the notch: no source shows them, so plain brick; the squares and roll-up doors are assumed
  const FS = frame([W, S], [NU, S]), FE = frame([E, NV], [E, N]), FY = frame([NU, S], [NU, NV]), FD = frame([NU, NV], [E, NV]);
  const roll = (a) => ({ a, b: a + 3, y0: 0.03, y1: 3.4, kind: "roll" });
  wall(FS, []); squares(FS, [0.3, 9.2, 18.4, 27.6, FS.L - 0.3]);
  wall(FE, []); squares(FE, [0.3, 9, 18, 27, 36, FE.L - 0.3]);
  wall(FY, [roll(3.5), roll(10.5)]); squares(FY, [0.3, 8.6, FY.L - 0.3]);
  wall(FD, [roll(2.8)]); squares(FD, [0.3, FD.L - 0.3]);

  // ======== the roof, its parapet and coping ========
  const RING = [[W, N], [W, S], [NU, S], [NU, NV], [E, NV], [E, N]], n = RING.length;
  // the outline moved d meters outward (inward when negative), corners kept square
  const off = (d) => RING.map((p, i) => {
    const dir = (a, b) => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(b[0] - a[0]) / l, (b[1] - a[1]) / l]; };
    const u = dir(RING[(i + n - 1) % n], p), v = dir(p, RING[(i + 1) % n]); return [p[0] - (u[1] + v[1]) * d, p[1] + (u[0] + v[0]) * d];
  });
  const out = off(0.08), inn = off(-0.36), up = (p, y) => [p[0], y, p[1]];
  lid("roof", inn, ROOF, WHITE);
  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n, [a, b, c, d] = [out[i], out[j], inn[j], inn[i]];
    quad("metal", up(a, COPE), up(b, COPE), up(b, TOP), up(a, TOP), COPING); quad("metal", up(a, TOP), up(b, TOP), up(c, TOP), up(d, TOP), COPING);
    quad("plain", up(c, ROOF), up(d, ROOF), up(d, TOP), up(c, TOP), WHITE); quad("plain", up(RING[i], COPE), up(RING[j], COPE), up(b, COPE), up(a, COPE), shade(COPING, 0.6));
    // the light metal's joints, about 3 m apart on the parapet's inner face
    const F = frame(c, d), m = Math.round(F.L / 3); for (let k = 1; k < m; k++) F.r("plain", F.L * k / m - 0.03, F.L * k / m + 0.03, ROOF + 0.05, TOP - 0.05, 0.05, shade(WHITE, 0.8));
  }
  // Ponding stains by the drains, from the 2025 aerial: flat, soft-cornered patches
  const patch = (u, v, a, b, y, color) => lid("roof", Array.from({ length: 14 }, (_, i) => { const t = 2 * Math.PI * i / 14, r = 0.8 + 0.2 * rnd(); return [u + a * r * Math.cos(t), v + b * r * Math.sin(t)]; }), y, color);
  for (const [u, v, a, b] of [[-15.3, -11.6, 2.6, 0.8], [-12.6, -8.4, 4.6, 0.9], [0.6, -11.6, 2.6, 0.5], [1.0, -8.6, 1.5, 1.0], [18.2, -12.0, 2.6, 0.6], [18.8, -8.3, 3.0, 0.8], [-16.3, 12.2, 2.6, 0.7], [-7.0, 11.9, 2.8, 0.45], [11.9, 12.2, 2.4, 0.8], [2.4, 12.8, 1.8, 0.5]]) patch(u, v, a, b, ROOF + 0.05, STAIN);

  // The brick roof house over the south-east stair and elevators, flush with the walls below but for 8 cm
  box("brick", 21.1, E - 0.08, ROOF, HOUSE - 0.25, 8.2, NV - 0.08, BRICK); box("metal", 21.0, E + 0.02, HOUSE - 0.25, HOUSE, 8.1, NV + 0.02, COPING, true);
  { const F = frame([21.1, 8.2], [21.1, NV - 0.08]); F.rib("plain", 1.0, 2.0, ROOF + 0.1, ROOF + 2.2, 0.06, STEEL); }
  // The raised roof curb and its small cap
  box("plain", -8.3, -3.4, ROOF, 21.4, 7.8, 11.8, WHITE); box("metal", -6.2, -5.5, 21.4, 21.65, 9.45, 10.15, STEEL);

  /*
   * Ten sets of cooling equipment: a gray condenser with two fans at one end and, beside it, a long rack on legs with rusty
   * rails (2025 aerial; the drone photo shows their sides). c = the condenser's middle, d = the way the rack runs, len = to its end.
   */
  const hvac = ([u, v], [du, dv], len) => {
    const at = (a0, a1, b0, b1) => { const p = [u + du * a0 - dv * b0, v + dv * a0 + du * b0], q = [u + du * a1 - dv * b1, v + dv * a1 + du * b1]; return [Math.min(p[0], q[0]), Math.max(p[0], q[0]), Math.min(p[1], q[1]), Math.max(p[1], q[1])]; };
    const b = (k, a0, a1, b0, b1, y0, y1, c) => { const [x0, x1, z0, z1] = at(a0, a1, b0, b1); box(k, x0, x1, ROOF + y0, ROOF + y1, z0, z1, c, y0 > 0); };
    b("plain", -0.95, 0.95, -1.15, 1.15, 0, 0.3, DARK); b("metal", -0.9, 0.9, -1.1, 1.1, 0.3, 1.6, STEEL);
    for (const s of [-0.52, 0.52]) { const cu = u - dv * s, cv = v + du * s; lid("plain", Array.from({ length: 12 }, (_, i) => [cu + 0.38 * Math.cos(i * Math.PI / 6), cv + 0.38 * Math.sin(i * Math.PI / 6)]), ROOF + 1.66, DARK); }
    b("metal", 1.0, len, -0.55, 0.55, 1.12, 1.32, STEEL); for (const s of [-0.7, 0.7]) b("plain", 1.0, len, s - 0.07, s + 0.07, 1.36, 1.52, RUST);
    for (let i = 0; i < 4; i++) { const a = 1.3 + (len - 1.6) * i / 3; b("plain", a - 0.05, a + 0.05, -0.8, 0.8, 1.52, 1.6, RUST); for (const s of [-0.7, 0.7]) b("plain", a - 0.05, a + 0.05, s - 0.05, s + 0.05, 0, 1.36, DARK); }
  };
  for (const u of [[[-13.4, -19.9], [1, 0], 6.6], [[15.0, -20.5], [-1, 0], 6.2], [[-12.8, -12.6], [1, 0], 6.4], [[13.9, -12.6], [0, 1], 6.3], [[-2.3, -3.8], [0, 1], 6.7], [[-13.4, -0.7], [1, 0], 5.4], [[-12.3, 17.0], [1, 0], 6.6], [[6.7, 16.3], [-1, 0], 6.2], [[-12.2, 23.8], [1, 0], 6.5], [[6.9, 23.3], [-1, 0], 6.1]]) hvac(...u);

  // ======== one mesh per material ========
  for (const k in B) {
    const b = B[k], geo = new THREE.BufferGeometry(); if (!b.p.length) continue;
    geo.setAttribute("position", new THREE.Float32BufferAttribute(b.p, 3)); geo.setAttribute("normal", new THREE.Float32BufferAttribute(b.n, 3));
    geo.setAttribute("color", new THREE.Float32BufferAttribute(b.c, 3)); geo.setAttribute("uv", new THREE.Float32BufferAttribute(b.u, 2));
    const mesh = new THREE.Mesh(geo, mats[k]); mesh.name = "465-n-desplaines-" + k; mesh.castShadow = mesh.receiveShadow = true; g.add(mesh);
  }
  return g;
}
