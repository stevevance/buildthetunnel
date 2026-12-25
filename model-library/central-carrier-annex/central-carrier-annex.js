/*
 * Chicago Central Carrier Annex, the "Sugar House": the red-brick postal building at 358 W Harrison St, Chicago, between the Old
 * Post Office and the South Branch of the Chicago River. Made for Chicago Cityscape's Development Map.
 *
 * What it draws:
 *   - The five-story U-shaped part along Harrison St, with its white terra cotta ornaments, arched top-floor end windows, glass
 *     block, bricked-up openings and painted base.
 *   - The lower wing that runs north to Ida B. Wells Dr, with its cut north-east corner.
 *   - The roofs: ribbed-metal penthouses, long monitors, cooling towers on a steel frame, pipes, stack.
 *   - The river-yard level under the lower wing: loading docks, canopy and open undercroft. It lies below y = 0. The option
 *     yard: false leaves it out.
 *
 * Ground: y = 0 is Harrison St beside the building, 184.0 m NAVD88 (a viaduct). The river yard is 6 m lower. Ida B. Wells Dr
 *   is 2.2 m higher along the north wall.
 * Measured: the outline (OpenStreetMap way 149730606); roof heights (Cook County 2022 LiDAR: five-story part 23.1 m, lower wing
 *   10 m, monitors 13.2 m, penthouses 15 m and about 27 m); the roof's layout (2025 county aerial, moved 1.6 m west and 1.3 m north
 *   to fit the outline).
 * Counted or scaled from photos: the south, east, north and courtyard walls.
 * Assumed: the whole west wall of the lower wing, the north wall of the west wing, most of the west wing's west wall, the door on
 *   Harrison St, the docks' door sizes and the undercroft's depth.
 * Replaces OpenStreetMap way 149730606. Triangle and material counts, sources and licenses: central-carrier-annex.md.
 *
 *   import { buildCentralCarrierAnnex } from "./central-carrier-annex.js";
 *   scene.add(buildCentralCarrierAnnex({ THREE, origin }));
 */
export const CENTRAL_CARRIER_ANNEX_CENTRE = [-87.637458, 41.874950];
export const CENTRAL_CARRIER_ANNEX_BBOX = [-87.637922, 41.874523, -87.637026, 41.875480];   // west, south, east, north

// OpenStreetMap's outline, in meters from the center (x east, z south)
const OUTLINE = [[-37.42, 46.75], [35.11, 46.08], [33.65, 8.17], [26.7, 8.33], [25.7, -40.21], [15.54, -58.38], [-22.43, -57.75], [-20.25, 9.81], [-37.86, 10.07]];
// The five-story part, with its courtyard side taken from the aerial
const TALL = [[-37.42, 46.75], [35.11, 46.08], [33.65, 8.17], [17.1, 8.33], [17.1, 14.2], [12.7, 14.2], [12.7, 26.7], [-19.3, 26.7], [-20.25, 9.81], [-37.86, 10.07]];
// The lower wing's roof, up to the walls of the five-story part
const LOWER = [[26.7, 8.33], [25.7, -40.21], [15.54, -58.38], [-22.43, -57.75], [-20.25, 9.81], [-19.3, 26.7], [12.7, 26.7], [12.7, 14.2], [17.1, 14.2], [17.1, 8.33]];

const local = ([lon0, lat0]) => (lon, lat) => [(lon - lon0) * 111320 * Math.cos((lat0 * Math.PI) / 180), (lat0 - lat) * 111070];

/** Closed rings [x, z, x, z, ...] in meters round origin, for the basemap building this model replaces. */
export function centralCarrierAnnexBuildingFootprints(origin = CENTRAL_CARRIER_ANNEX_CENTRE) {
  const [cx, cz] = local(origin)(...CENTRAL_CARRIER_ANNEX_CENTRE);
  return [[...OUTLINE, OUTLINE[0]].flatMap(([x, z]) => [+(x + cx).toFixed(2), +(z + cz).toFixed(2)])];
}
export const centralCarrierAnnexSite = centralCarrierAnnexBuildingFootprints;

// ---- levels, in meters above Harrison St ----
const ROOF = 23.1, PARAPET = 23.5, LOW = 10, YARD = -6;
// Sills and heads of the five floors' windows, from the ground up (scaled from the 2022 photo)
const ROWS = [[1.3, 3.9], [5.5, 8], [9.6, 12.1], [13.7, 16.2], [17.8, 20.3]];
/*
 * What fills each window, floor by floor from the second floor up, along the wall in drawing order (each wall runs with its outside
 * on the right: south wall west to east, east wall south to north, north walls east to west, west walls north to south).
 * d dark glass, b glass block, v glass block round a dark vent, p pink brick infill.
 */
const EAST = ["dddbbb", "dddddd", "dddddd", "dddddp"], NORTH_EAST = ["b...", "dpbb", "dpdd", "pppp"], COURT = [null, "dbppvd", "dbbbvd", "dppvvd"];
const WEST_COURT = [null, "bdb", "dbb", "bpb"], NORTH_WEST = ["bbb", "bdb", "dbd", "pbp"], WEST = ["bbbbbb", "bbdbbb", "bbbbbb", "dbbvbb"];

export function buildCentralCarrierAnnex({ THREE, origin = CENTRAL_CARRIER_ANNEX_CENTRE, yard = true }) {
  const group = new THREE.Group(); group.name = "central-carrier-annex";
  const [ox, oz] = local(origin)(...CENTRAL_CARRIER_ANNEX_CENTRE); group.position.set(ox, 0, oz);

  // ---- textures painted in code ----
  const paint = (w, h, draw) => {
    const cv = document.createElement("canvas"); cv.width = w; cv.height = h; draw(cv.getContext("2d"), w, h);
    const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; return t;
  };
  // A repeatable value from 0 to 1 for item n
  const rnd = (n) => { const s = Math.sin(n * 127.1 + 11.7) * 43758.5453; return s - Math.floor(s); };
  const rgb = (c, d) => "rgb(" + c.map((v) => Math.max(0, Math.min(255, Math.round(v + d)))).join(",") + ")";
  // Brick: 32 courses of staggered bricks with slight color changes. One repeat is 4.8 m by 2.4 m
  const bricks = (base, joint, spread) => paint(1024, 512, (c, w, h) => {
    c.fillStyle = joint; c.fillRect(0, 0, w, h);
    for (let r = 0; r < 32; r++) for (let q = 0; q < 20; q++) { c.fillStyle = rgb(base, (rnd(r * 20 + q) - 0.5) * spread); const x = (q + (r % 2) / 2) * w / 20; c.fillRect(x, r * 16, w / 20 - 3, 13); if (x + w / 20 > w) c.fillRect(x - w, r * 16, w / 20 - 3, 13); }
  });
  // Glass block: a grid of 0.3 m blocks. One repeat is 1.2 m
  const blocks = paint(256, 256, (c) => { c.fillStyle = "#6f7f78"; c.fillRect(0, 0, 256, 256); for (let i = 0; i < 16; i++) { c.fillStyle = rgb([146, 168, 157], (rnd(i + 40) - 0.5) * 26); c.fillRect((i % 4) * 64 + 4, Math.floor(i / 4) * 64 + 4, 56, 56); } });
  // Ribbed metal siding: a rib every 0.4 m. One repeat is 1.6 m
  const ribs = paint(256, 32, (c) => { c.fillStyle = "#6a5a48"; c.fillRect(0, 0, 256, 32); for (let q = 0; q < 4; q++) { c.fillStyle = "#4a3e32"; c.fillRect(q * 64, 0, 12, 32); c.fillStyle = "#77664f"; c.fillRect(q * 64 + 12, 0, 5, 32); } });
  // Rolled roofing: pale gray-green, seams 1 m apart, faint stains. One repeat is 16 m
  const rolled = paint(1024, 1024, (c, w, h) => {
    c.fillStyle = "#b3bcad"; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 90; i++) { const x = rnd(i) * w, z = rnd(i + 200) * h, r = 30 + rnd(i + 400) * 90, g = c.createRadialGradient(x, z, 0, x, z, r), t = i % 9 ? "120,128,116" : "150,120,84"; g.addColorStop(0, "rgba(" + t + ",0.09)"); g.addColorStop(1, "rgba(" + t + ",0)"); c.fillStyle = g; c.fillRect(x - r, z - r, r * 2, r * 2); }
    c.fillStyle = "rgba(96,104,94,0.4)"; for (let q = 0; q < 16; q++) c.fillRect(q * 64, 0, 2, h);
  });

  // ---- one material per look, with its texture's size in meters ----
  const mat = (name, color, map, size, rough = 0.9, metal = 0) => ({ m: Object.assign(new THREE.MeshStandardMaterial({ color, map: map || null, roughness: rough, metalness: metal }), { name }), size: size || [1, 1], p: [], n: [], t: [] });
  const M = {
    brick: mat("red-brown brick", 0xffffff, bricks([143, 104, 96], "#775a54", 26), [4.8, 2.4]), course: mat("dark brick bands", 0x7a5148), pink: mat("pink painted brick", 0xffffff, bricks([192, 147, 138], "#b08780", 12), [4.8, 2.4]),
    terra: mat("white terra cotta", 0xdcdcd3), coping: mat("dark metal coping", 0x3a3837, null, null, 0.7, 0.1), glass: mat("dark glass", 0x2c343c, null, null, 0.5, 0.1), bars: mat("window frames", 0x17191b, null, null, 0.7, 0.1),
    block: mat("glass block", 0xffffff, blocks, [1.2, 1.2], 0.6), roof: mat("rolled roofing", 0xffffff, rolled, [16, 16], 0.95), metal: mat("brown ribbed metal", 0xffffff, ribs, [1.6, 1.6], 0.8, 0.1),
    concrete: mat("weathered concrete", 0x9d9484), shade: mat("undercroft shade", 0x3b3531, null, null, 1), steel: mat("galvanized steel", 0xa5abac, null, null, 0.65, 0.2), fan: mat("fan openings", 0x33383a),
    rust: mat("rusted pipe", 0x7d4a30), door: mat("gray doors", 0x8c9298, null, null, 0.75),
  };

  // ---- drawing helpers: every surface goes into its material's one mesh ----
  const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
  // A triangle turned to face normal n; uv holds each corner's position on the surface in meters
  const tri = (k, a, b, c, n, uv) => {
    const e = sub(b, a), f = sub(c, a), cr = [e[1] * f[2] - e[2] * f[1], e[2] * f[0] - e[0] * f[2], e[0] * f[1] - e[1] * f[0]];
    const flip = cr[0] * n[0] + cr[1] * n[1] + cr[2] * n[2] < 0, s = k.size;
    for (const i of flip ? [0, 2, 1] : [0, 1, 2]) { k.p.push(...[a, b, c][i]); k.n.push(...n); k.t.push(uv[i][0] / s[0], uv[i][1] / s[1]); }
  };
  const quad = (k, a, b, c, d, n, uv) => { tri(k, a, b, c, n, [uv[0], uv[1], uv[2]]); tri(k, a, c, d, n, [uv[0], uv[2], uv[3]]); };
  // A flat, level polygon facing up (or down)
  const flat = (k, ring, y, up = 1) => {
    const pts = ring.map(([x, z]) => new THREE.Vector2(x, z)), at = (i) => [ring[i][0], y, ring[i][1]];
    for (const [a, b, c] of THREE.ShapeUtils.triangulateShape(pts, [])) tri(k, at(a), at(b), at(c), [0, up, 0], [ring[a], ring[b], ring[c]]);
  };
  // The frame of a wall from p to q: at(u, y, out) is u meters along it, y up, and out meters off its face
  const frame = (p, q) => {
    const L = Math.hypot(q[0] - p[0], q[1] - p[1]), d = [(q[0] - p[0]) / L, (q[1] - p[1]) / L], n = [-d[1], 0, d[0]];
    return { L, d, n, at: (u, y, o = 0) => [p[0] + d[0] * u + n[0] * o, y, p[1] + d[1] * u + n[2] * o] };
  };
  // A rectangle on a wall
  const pane = (k, f, u0, u1, y0, y1, o) => quad(k, f.at(u0, y0, o), f.at(u1, y0, o), f.at(u1, y1, o), f.at(u0, y1, o), f.n, [[u0, y0], [u1, y0], [u1, y1], [u0, y1]]);
  // A box standing on a wall's frame, from depth o0 to o1; its back is left open
  const slab = (k, f, u0, u1, y0, y1, o0, o1) => {
    pane(k, f, u0, u1, y0, y1, o1);
    const D = [f.d[0], 0, f.d[1]], neg = D.map((v) => -v);
    for (const [u, n] of [[u0, neg], [u1, D]]) quad(k, f.at(u, y0, o0), f.at(u, y0, o1), f.at(u, y1, o1), f.at(u, y1, o0), n, [[0, y0], [o1 - o0, y0], [o1 - o0, y1], [0, y1]]);
    for (const [y, s] of [[y0, -1], [y1, 1]]) quad(k, f.at(u0, y, o0), f.at(u1, y, o0), f.at(u1, y, o1), f.at(u0, y, o1), [0, s, 0], [[u0, 0], [u1, 0], [u1, o1 - o0], [u0, o1 - o0]]);
  };
  // A wall with rectangular openings [u0, u1, y0, y1], and the sides of each opening set back by depth
  const wall = (k, f, y0, y1, holes = [], depth = 0.18) => {
    const outer = [[0, y0], [f.L, y0], [f.L, y1], [0, y1]], cuts = holes.map(([a, b, c, d]) => [[a, c], [a, d], [b, d], [b, c]]), V = (r) => r.map(([u, y]) => new THREE.Vector2(u, y));
    const all = [outer, ...cuts].flat();
    for (const t of THREE.ShapeUtils.triangulateShape(V(outer), cuts.map(V))) tri(k, ...t.map((i) => f.at(...all[i])), f.n, t.map((i) => all[i]));
    const D = [f.d[0], 0, f.d[1]], neg = D.map((v) => -v);
    for (const [a, b, c, d] of holes) {
      for (const [u, n] of [[a, D], [b, neg]]) quad(k, f.at(u, c), f.at(u, c, -depth), f.at(u, d, -depth), f.at(u, d), n, [[0, c], [depth, c], [depth, d], [0, d]]);
      for (const [y, s] of [[c, 1], [d, -1]]) quad(k, f.at(a, y), f.at(b, y), f.at(b, y, -depth), f.at(a, y, -depth), [0, s, 0], [[a, 0], [b, 0], [b, depth], [a, depth]]);
    }
  };
  // An outline drawn in by w meters, corners mitered (outlines here run with the outside on the wall frame's face side)
  const inset = (ring, w) => ring.map((q, i) => {
    const p = ring[(i + ring.length - 1) % ring.length], r = ring[(i + 1) % ring.length], a = frame(p, q).n, b = frame(q, r).n, k = w / (1 + a[0] * b[0] + a[2] * b[2]);
    return [q[0] - (a[0] + b[0]) * k, q[1] - (a[2] + b[2]) * k];
  });
  // A parapet: its flat top, and its inner face down to the roof
  const parapet = (ring, w, top, roof, inner) => {
    const inn = inset(ring, w);
    ring.forEach((p, i) => {
      const j = (i + 1) % ring.length, q = ring[j], a = inn[i], b = inn[j], f = frame(b, a);
      quad(M.coping, [p[0], top, p[1]], [q[0], top, q[1]], [b[0], top, b[1]], [a[0], top, a[1]], [0, 1, 0], [p, q, b, a]);
      pane(inner, f, 0, f.L, roof, top, 0);
    });
    return inn;
  };
  // A closed prism on any outline, given in the same turning direction as the walls
  const prism = (k, ring, y0, y1, topMat = k) => { ring.forEach((p, i) => { const f = frame(p, ring[(i + 1) % ring.length]); pane(k, f, 0, f.L, y0, y1, 0); }); flat(topMat, ring, y1); };
  const rect = (x0, z0, x1, z1) => [[x0, z1], [x1, z1], [x1, z0], [x0, z0]];
  const box = (k, x0, z0, x1, z1, y0, y1, topMat) => prism(k, rect(x0, z0, x1, z1), y0, y1, topMat);

  // ---- parts of the walls ----
  const DEPTH = 0.24;
  // What fills an opening. n is the number of panes across
  const fill = (f, [a, b, c, d], kind, n) => {
    if (kind === "p") return pane(M.pink, f, a, b, c, d, -0.1);
    if (kind === "b" || kind === "v") {
      pane(M.block, f, a, b, c, d, -0.16);
      if (kind === "v") { const m = (a + b) / 2; pane(M.fan, f, m - 0.55, m + 0.55, d - 1.35, d - 0.1, -0.1); }
      return;
    }
    pane(M.glass, f, a, b, c, d, -DEPTH);
    for (let i = 0; i <= n; i++) { const u = a + ((b - a) * i) / n, w = 0.05; slab(M.bars, f, Math.max(a, u - w), Math.min(b, u + w), c, d, -DEPTH, -0.14); }
  };
  // The brick that turns a square window head into a low arch
  const arch = (f, [a, b, , d], rise = 0.45) => {
    const at = (i) => { const t = i / 10; return [a + (b - a) * t, d - rise * (2 * t - 1) ** 2]; };
    for (let i = 0; i < 10; i++) { const [u, y] = at(i), [v, z] = at(i + 1); quad(M.brick, f.at(u, y), f.at(v, z), f.at(v, d), f.at(u, d), f.n, [[u, y], [v, z], [v, d], [u, d]]); }
  };
  /*
   * A wall with its windows: list holds [u0, u1, y0, y1, kind, panes, arched]. Under each window runs a stone-colored sill's worth of
   * dark brick, and over it a soldier course, as in the photos.
   */
  const facade = (f, y0, y1, list, k = M.brick) => {
    wall(k, f, y0, y1, list.map((w) => w.slice(0, 4)), DEPTH);
    for (const w of list) {
      fill(f, w, w[4], w[5] || 2); if (w[6]) arch(f, w);
      const [a, b, c, d] = w;
      if (w[4] !== "x") { slab(M.course, f, a - 0.1, b + 0.1, c - 0.14, c, 0, 0.08); if (!w[6] && d + 0.2 < y1) slab(M.course, f, a - 0.1, b + 0.1, d, d + 0.2, 0, 0.06); }
    }
  };
  // The long raised brick panel between two floors' windows, drawn as its top and bottom courses
  const panel = (f, a, b, y0, y1) => { for (const y of [y0, y1]) slab(M.course, f, a, b, y - 0.05, y + 0.05, 0, 0.07); };
  // A flat ornament on a wall: outline points in meters round (u, y)
  const plate = (f, u, y, pts, o = 0.12, k = M.terra) => {
    const V = pts.map(([a, b]) => new THREE.Vector2(a, b)), at = (i, d = o) => f.at(u + pts[i][0], y + pts[i][1], d);
    for (const t of THREE.ShapeUtils.triangulateShape(V, [])) tri(k, ...t.map((i) => at(i)), f.n, t.map((i) => pts[i]));
    pts.forEach((p, i) => { const j = (i + 1) % pts.length, q = pts[j], L = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1, a = (q[1] - p[1]) / L, b = -(q[0] - p[0]) / L; quad(k, at(i, 0), at(j, 0), at(j), at(i), [f.d[0] * a, b, f.d[1] * a], [[0, 0], [L, 0], [L, o], [0, o]]); });
  };
  const STAR = [[0, -1.25], [0.32, -0.72], [0.72, -0.72], [0.72, -0.32], [0.95, 0], [0.72, 0.32], [0.72, 0.72], [0.32, 0.72], [0, 1.25], [-0.32, 0.72], [-0.72, 0.72], [-0.72, 0.32], [-0.95, 0], [-0.72, -0.32], [-0.72, -0.72], [-0.32, -0.72]];
  const SHIELD = [[0, -0.95], [0.6, -0.4], [0.6, 0.75], [0.25, 0.55], [-0.25, 0.55], [-0.6, 0.75], [-0.6, -0.4]], TABLET = [[-0.5, -1], [0.5, -1], [0.5, 1], [-0.5, 1]];
  const SQUARE = [[-0.32, -0.32], [0.32, -0.32], [0.32, 0.32], [-0.32, 0.32]], DOT = [[0, -0.28], [0.28, 0], [0, 0.28], [-0.28, 0]];
  // The white drip ornament at the top of a pier: a band with three legs
  const drip = (f, u, w, y, o) => { slab(M.terra, f, u - w / 2, u + w / 2, y - 0.35, y, o - 0.1, o + 0.07); for (const [s, h] of [[-0.42, 0.75], [0, 1.05], [0.42, 0.75]]) slab(M.terra, f, u + s * w - 0.13, u + s * w + 0.13, y - 0.35 - h, y - 0.35, o - 0.1, o + 0.07); };
  // A pier's brick cap standing above the parapet, under a dark metal lid
  const cap = (x, z, a, b, top) => { box(M.brick, x - a, z - b, x + a, z + b, ROOF, top); box(M.coping, x - a - 0.08, z - b - 0.08, x + a + 0.08, z + b + 0.08, top, top + 0.12); };

  // ---- the five-story part ----
  const T = TALL, F = T.map((p, i) => frame(p, T[(i + 1) % T.length]));
  const [S, E, NE, , , , CT, WC, NW, W] = F;
  /*
   * Harrison St wall. Positions are read off the Historic American Engineering Record photo in pixels and turned into meters between the pier caps, whose
   * places come from the aerial.
   */
  const PX = [380, 523, 668, 857, 1027, 1193, 1423, 1533], PM = [0.55, 9.4, 18.3, 29.8, 40.4, 50.9, 65.1, 72];
  const along = (p) => { let i = 0; while (i < 6 && p > PX[i + 1]) i++; return PM[i] + ((p - PX[i]) / (PX[i + 1] - PX[i])) * (PM[i + 1] - PM[i]); };
  const SOUTH = [420, 487, 561, 633, 718, 810, 905, 981, 1071, 1153, 1236, 1313, 1386, 1480].map(along), arched = [0, 1, 6, 7, 13];
  const south = [];
  SOUTH.forEach((u, i) => ROWS.forEach(([c, d], r) => {
    const w = i === 13 ? 2.05 : 1.35;
    if (r === 0 && i === 7) south.push([u - 1.1, u + 1.1, 0.1, 3.1, "d", 2]);
    else south.push([u - w, u + w, c, d, "d", i === 13 ? 3 : 2, r === 4 && arched.includes(i)]);
  }));
  facade(S, 0, PARAPET, south);
  SOUTH.forEach((u, i) => { const w = i === 13 ? 1.7 : 1.05; for (const y of [4.25, 8.4, 12.5, 16.6]) panel(S, u - w, u + w, y + 0.15, y + 0.75); });
  // Main piers with white squares and capped tops, then the ornaments under the parapet
  PM.forEach((u, i) => {
    const end = i === 0 || i === 7, a = end ? 0 : u - 0.55, b = end ? 1.1 : u + 0.55;
    slab(M.brick, S, i === 7 ? S.L - 1.1 : a, i === 7 ? S.L : b, 0, PARAPET - 0.05, 0, 0.14);
    for (const y of [4.7, 8.9, 17]) plate(S, u, y, SQUARE, 0.22);
    drip(S, i === 7 ? S.L - 0.55 : u, 1.1, 24.1, 0.2);
  });
  for (const p of [452, 1477]) plate(S, along(p), 21.9, STAR);
  for (const p of [763, 1110]) plate(S, along(p), 22, SHIELD);
  plate(S, along(940), 22, TABLET); for (const p of [899, 983]) plate(S, along(p), 22, DOT);
  for (const u of PM.slice(1, 7)) { const [x, , z] = S.at(u, 0, -0.28); cap(x, z, 0.62, 0.46, 24.1); }

  // East wall, over the raised deck: six wide bays, a painted base, doors at each end
  const EB = [...Array(6).keys()].map((i) => 1.85 + i * 6.02), east = [];
  EB.forEach((a, i) => { for (let r = 1; r < 5; r++) east.push([a, a + 4.1, ...ROWS[r], EAST[r - 1][i], 4]); });
  facade(E, 0, PARAPET, east);
  EB.forEach((a, i) => {
    for (const y of [4.45, 8.45, 12.55, 16.65]) panel(E, a + 0.1, a + 4, y + 0.1, y + 0.6);
    panel(E, a + 0.1, a + 4, 21.2, 22); pane(M.pink, E, i ? a - 0.55 : a, a + 4.65, 0.55, 4.3, 0.06);
  });
  for (let i = 0; i <= 6; i++) {
    const a = i === 0 ? 0 : i === 6 ? E.L - 1.2 : EB[i] - 1.45, b = i === 0 ? 1.2 : i === 6 ? E.L : EB[i] - 0.47, high = i === 6 ? 8.6 : 4.3;
    slab(M.brick, E, a, b, i > 1 ? high : 0.55, PARAPET - 0.05, 0, 0.2); if (i > 1) slab(M.pink, E, a, b, 0.55, high, 0, 0.2);
  }
  slab(M.concrete, E, 0, E.L, 0, 0.55, 0, 0.32);
  slab(M.door, E, 35.1, 36.1, 0.55, 2.7, 0, 0.12); slab(M.door, E, 2.2, 3.3, 0.55, 2.8, 0, 0.12);

  // North wall of the east wing: one wide bay, a pair and a narrow one. The lower wing hides its foot
  const NB = [[1.4, 5.5], [7.5, 8.9], [9.4, 10.8], [12.2, 15.1]], north = [];
  NB.forEach(([a, b], i) => { for (let r = 1; r < 5; r++) { const k = NORTH_EAST[r - 1][i]; if (k !== ".") north.push([a, b, i && r === 2 ? 10.4 : ROWS[r][0], ROWS[r][1], k, i ? 2 : 3]); } });
  facade(NE, 0, PARAPET, north);
  for (const [a, b] of [[0, 1.1], [6.05, 6.95], [11, 11.8], [NE.L - 1.1, NE.L]]) slab(M.brick, NE, a, b, a < 6 ? 0 : LOW, PARAPET - 0.05, 0, 0.18);
  for (const f of [[E, E.L - 0.6], [NE, 0.6], [NE, NE.L - 0.6]]) for (const y of [8.95, 17]) plate(f[0], f[1], y, SQUARE, 0.28);

  // The courtyard: plain walls round the stair tower, then six bays facing north and three facing east
  for (const f of [F[3], F[4], F[5]]) facade(f, LOW, PARAPET, []);
  const row = (f, starts, w, kinds, n, y0 = LOW) => {
    const list = []; kinds.forEach((ks, r) => ks && starts.forEach((a, i) => list.push([a, a + w, y0 === LOW && r === 1 ? 10.4 : ROWS[r + 1][0], ROWS[r + 1][1], ks[i], n]))); facade(f, y0, PARAPET, list);
  };
  row(CT, [0.9, 6.2, 11.5, 16.9, 22.3, 27.6], 3, COURT, 2);
  row(WC, [1.6, 6.9, 12.2], 3, WEST_COURT, 2);
  row(NW, [1.6, 7.2, 12.6], 3.4, NORTH_WEST, 3, 0);
  row(W, [1.8, 7.8, 13.8, 19.8, 25.8, 31.2], 4, WEST, 4, 0);
  for (let i = 0; i <= 6; i++) { const u = [0.6, 6.8, 12.8, 18.8, 24.8, 30.5, W.L - 0.6][i]; slab(M.brick, W, u - 0.5, u + 0.5, 0, PARAPET - 0.05, 0, 0.2); }
  for (const u of [0.6, 6.1, 11.8, NW.L - 0.6]) slab(M.brick, NW, u - 0.5, u + 0.5, 0, PARAPET - 0.05, 0, 0.18);

  // Roof, parapet and the taller corner caps with their white drips
  flat(M.roof, parapet(TALL, 0.4, PARAPET, ROOF, M.brick), ROOF);
  const corner = (i, sx, sz, faces) => { const [x, z] = T[i]; cap(x + sx * 0.5, z + sz * 0.5, 0.72, 0.72, 24.3); for (const [f, u, o = 0.22] of faces) drip(f, u, 1.3, 24.3, o); };
  corner(0, 1, -1, [[W, W.L - 0.6]]); corner(1, -1, -1, [[E, 0.6]]); corner(2, -1, 1, [[E, E.L - 0.6], [NE, 0.6]]); corner(3, 1, 1, [[NE, NE.L - 0.6]]);
  corner(8, -1, 1, [[NW, 0.6]]); corner(9, 1, 1, [[NW, NW.L - 0.6], [W, 0.6]]);
  // Penthouses in brown ribbed metal: two stair heads by Harrison St, and one on the stair tower
  const pent = (x0, z0, x1, z1, base, top) => { box(M.metal, x0, z0, x1, z1, base, top); box(M.coping, x0 - 0.12, z0 - 0.12, x1 + 0.12, z1 + 0.12, top, top + 0.1); flat(M.roof, rect(x0, z0, x1, z1), top + 0.16); };
  pent(-19.4, 29.3, -14, 36.9, ROOF, 26.9); pent(12.9, 28.2, 18.5, 36.2, ROOF, 27.4); pent(12.6, 14.1, 17.9, 20.6, ROOF - 0.05, 25.9);
  // Doors and louvers on them, as the 2022 photo shows for the eastern ones
  const hatch = (p, q, list) => { const f = frame(p, q); for (const [k, a, b, c, d] of list) slab(k, f, a, b, c, d, 0, 0.08); };
  hatch([18.5, 36.2], [18.5, 28.2], [[M.rust, 4.2, 5.1, ROOF, 25.3], [M.terra, 5.3, 6.6, 25, 26.2], [M.coping, 1, 2.4, 25, 26.2]]); hatch([17.9, 20.6], [17.9, 14.1], [[M.rust, 0.7, 1.6, ROOF, 25.2], [M.steel, 1.9, 2.7, 24.7, 25.2]]);
  hatch([-14, 36.9], [-14, 29.3], [[M.coping, 3, 4, ROOF, 25.2]]);
  // A round part: an upright prism with n sides
  const round = (k, x, z, r, y0, y1, n = 12, top = k) => prism(k, [...Array(n).keys()].map((i) => { const a = (-i * 2 * Math.PI) / n; return [x + r * Math.cos(a), z + r * Math.sin(a)]; }), y0, y1, top);
  // The galvanized stack at the north-east corner, small vents and bent pipes
  round(M.steel, 30.2, 12.7, 0.75, ROOF, 23.9); round(M.steel, 30.2, 12.7, 0.42, 23.9, 25.2); round(M.steel, 30.2, 12.7, 0.62, 25.2, 25.9);
  for (const [x, z] of [[-6.4, 38.5], [3.4, 33.6], [-12, 36.7], [27.2, 38.6]]) round(M.steel, x, z, 0.3, ROOF, 24, 8);
  box(M.rust, 3.25, 29.8, 3.55, 33.3, 23.5, 23.8); box(M.rust, 3.25, 29.8, 3.55, 30.1, ROOF, 23.5); box(M.rust, -6.55, 38.9, -6.25, 42, 23.5, 23.8); box(M.rust, -6.55, 41.7, -6.25, 42, ROOF, 23.5);

  // ---- the lower wing ----
  const LE = frame(LOWER[0], LOWER[1]), LC = frame(LOWER[1], LOWER[2]), LN = frame(LOWER[2], LOWER[3]), LW = frame(LOWER[3], LOWER[4]);
  flat(M.roof, LOWER, LOW);
  // A low edge or parapet: the wall's top, its lid and its back
  const edge = (f, a, b, top, w) => { slab(M.coping, f, a, b, top, top + 0.1, -w, 0.06); const g = frame([f.at(b, 0, -w)[0], f.at(b, 0, -w)[2]], [f.at(a, 0, -w)[0], f.at(a, 0, -w)[2]]); pane(M.brick, g, 0, g.L, LOW, top, 0); pane(M.coping, g, 0, g.L, top, top + 0.1, 0); };
  // River side: eight bays, the northern ones bricked up
  const LB = [[1, 4.1], [6.4, 10.3], [11.9, 16.4], [18.3, 22.7], [24.4, 28.8], [30.5, 35], [36.7, 41.2], [42.8, 47.2]], river = [];
  LB.forEach(([a, b], i) => { river.push([a, b, 7.1, 9.3, "bdddpppp"[i], 4], [a, b, 2.5, 5.4, "bppppppp"[i], 3]); });
  facade(LE, 0, LOW + 0.05, river); edge(LE, 0, LE.L, LOW + 0.05, 0.3);
  for (const u of [0.45, 5.2, 11.1, 17.35, 23.55, 29.65, 35.85, 42, 48.1]) slab(M.brick, LE, u - 0.42, u + 0.42, 1.35, LOW - 0.05, 0, 0.2);
  LB.forEach(([a, b]) => panel(LE, a, b, 5.95, 6.55)); slab(M.fan, LE, 43.5, 44.3, 4, 4.8, -0.1, 0.05);
  slab(M.concrete, LE, 0, 35.4, 0.15, 1.35, 0, 0.26); slab(M.concrete, LE, 35.4, LE.L, -0.6, 1.35, 0, 0.42);
  // The cut corner: three bays, all bricked up
  const cut = [[1.4, 5.8], [8.2, 12.6], [15, 19.4]];
  facade(LC, 0, LOW + 0.05, cut.flatMap(([a, b]) => [[a, b, 7.1, 9.3, "p"], [a, b, 2.5, 5.4, "p"]])); edge(LC, 0, LC.L, LOW + 0.05, 0.3);
  for (const u of [0.5, 7, 13.8, 20.3]) slab(M.brick, LC, u - 0.45, u + 0.45, 1.35, LOW - 0.05, 0, 0.2);
  cut.forEach(([a, b]) => panel(LC, a, b, 5.95, 6.55)); slab(M.concrete, LC, 0, LC.L, 0.15, 1.35, 0, 0.26); slab(M.fan, LC, 2.8, 3.6, 4, 4.8, -0.1, 0.05);
  // Ida B. Wells Dr side: seven pink panels, a parapet with raised blocks, a lower stretch at the west end
  const drive = [...Array(7).keys()].map((i) => 1.5 + i * 5.35);
  facade(LN, 0, 10.5, drive.map((a) => [a, a + 3.1, 5.7, 7.8, "p"])); wall(M.brick, frame(LOWER[2], [LN.at(26)[0], LN.at(26)[2]]), 10.5, 10.9);
  edge(LN, 0, 26, 10.9, 0.35); edge(LN, 26, LN.L + 0.05, 10.5, 0.35);
  for (const u of [4.9, 15.3, 26]) { slab(M.brick, LN, u - 0.7, u + 0.7, 10.75, 11.4, -0.42, 0.18); slab(M.brick, LN, u - 0.7, u + 0.7, 2.7, 10.75, 0, 0.12); }
  slab(M.concrete, LN, 0, LN.L, 0, 2.7, 0, 0.17);
  // Rail side: no photo shows it. Plain bays like the river side's bricked-up ones
  const rail = [...Array(11).keys()].map((i) => 1.2 + i * 6.05);
  facade(LW, 0, LOW + 0.05, rail.map((a) => [a, a + 4.2, 6.6, 9, "p"])); edge(LW, 0.4, LW.L, LOW + 0.05, 0.3);
  for (let i = 0; i <= 11; i++) { const u = Math.min(LW.L - 0.5, 0.45 + i * 6.05); slab(M.brick, LW, u - 0.42, u + 0.42, 0, LOW - 0.05, 0, 0.18); }

  // Six stair and hoist penthouses in brown ribbed metal, each with a small louver toward the river
  for (const [x0, z0, x1, z1] of [[-21.4, -45.6, -16, -39.1], [-20.9, -21.3, -15.6, -14.7], [-20.3, -3, -14.9, 3.6], [10.7, -40.6, 16.3, -33.9], [11.3, -22.3, 16.9, -15.7], [11.9, -4.2, 17.6, 2.4]]) {
    pent(x0, z0, x1, z1, LOW, 14.9); const z = (z0 + z1) / 2; hatch([x1, z1], [x1, z0], [[M.coping, (z1 - z0) / 2 - 0.6, (z1 - z0) / 2 + 0.6, 12.1, 13.3]]);
  }
  /*
   * Three long monitors down the middle: a low gable roof, a band of dark windows on each long side, and air handlers on top.
   * Each is [x0, z0, x1, z1] with its air handlers' places.
   */
  for (const [x0, z0, x1, z1, units] of [[-4.2, -52.3, 4.2, -33.6, [[-2.6, -47.3], [-2.4, -41.2]]], [-3.3, -28.1, 5.5, -3.3, [[-1.8, -26.8], [-1.7, -20.8], [4, -10.9], [4, -7.2]]], [-2.4, 3.8, 6.4, 21, [[-0.8, 7.7], [-0.6, 15.8]]]]) {
    const m = (x0 + x1) / 2, eave = 12.9, ridge = 13.3, a = frame([x1, z1], [x1, z0]), b = frame([x0, z0], [x0, z1]);
    for (const f of [a, b]) { pane(M.metal, f, 0, f.L, LOW, eave, 0); for (let u = 1; u + 2.6 < f.L; u += 3.3) slab(M.glass, f, u, u + 2.4, 11.2, 12.4, 0, 0.07); }
    for (const [f, s] of [[frame([x0, z1], [x1, z1]), 1], [frame([x1, z0], [x0, z0]), -1]]) { pane(M.metal, f, 0, f.L, LOW, eave, 0); const z = s > 0 ? z1 : z0; tri(M.metal, [x0, eave, z], [x1, eave, z], [m, ridge, z], [0, 0, s], [[0, 0], [f.L, 0], [f.L / 2, 0.4]]); }
    const o = 0.25, sl = 0.4 / (m - x0), nl = Math.hypot(1, sl), lo = eave + 0.06 - o * sl, hi = ridge + 0.06;
    for (const s of [-1, 1]) { const e = s < 0 ? x0 - o : x1 + o; quad(M.roof, [m, hi, z0 - o], [e, lo, z0 - o], [e, lo, z1 + o], [m, hi, z1 + o], [(s * sl) / nl, 1 / nl, 0], [[m, z0], [e, z0], [e, z1], [m, z1]]); }
    for (const [f, h] of [[frame([x1 + o, z1 + o], [x1 + o, z0 - o]), lo], [frame([x0 - o, z0 - o], [x0 - o, z1 + o]), lo], [frame([x0 - o, z1 + o], [x1 + o, z1 + o]), lo], [frame([x1 + o, z0 - o], [x0 - o, z0 - o]), lo]]) pane(M.coping, f, 0, f.L, h - 0.18, h, 0);
    for (const [x, z] of units) box(M.steel, x - 0.8, z - 0.95, x + 0.8, z + 0.95, 12.8, 14.1);
  }
  // Two cooling towers on a steel frame, with green risers, and the rusted pipe run that serves them
  const beams = [[-15.4, -21.7, -15.1, -2.2], [-9.2, -21.7, -8.9, -2.2], [-15.1, -21.7, -9.2, -21.4], [-15.1, -2.5, -9.2, -2.2], [-15.1, -15, -9.2, -14.7]];
  for (const [x0, z0, x1, z1] of beams) box(M.steel, x0, z0, x1, z1, 10.75, 11.1);
  for (const x of [-15.25, -9.05]) for (const z of [-21.4, -14.8, -8.5, -2.5]) box(M.steel, x - 0.12, z - 0.12, x + 0.12, z + 0.12, LOW, 10.75);
  box(M.steel, -10.2, -21.4, -9.4, -2.5, 11, 11.06);
  for (const z of [-12, -5.8]) {
    box(M.steel, -14.5, z - 1.95, -10.6, z + 1.95, 11.1, 14.9); round(M.fan, -12.55, z, 1.65, 14.9, 15.25, 16);
    for (let i = 0; i < 4; i++) { const f = frame([-10.6, z + 1.95], [-10.6, z - 1.95]); slab(M.fan, f, 0.3 + i * 0.9, 0.9 + i * 0.9, 11.4, 12.4, 0, 0.06); }
    box(M.steel, -10.3, z + 0.4, -10, z + 0.7, LOW, 13.6); box(M.steel, -10.6, z + 0.4, -10.3, z + 0.7, 13.3, 13.6);
  }
  box(M.rust, -9.5, -1.4, -9.2, 8.5, 10.5, 10.8); box(M.rust, -8.9, -1.4, -8.6, 9.1, 10.5, 10.8); box(M.rust, -17.2, 8.5, -9.2, 8.8, 10.5, 10.8); box(M.rust, -17.2, 9.1, -8.6, 9.4, 10.5, 10.8);
  for (const [x, z] of [[-9.35, 1], [-8.75, 1], [-9.35, 5], [-8.75, 5], [-13, 8.65], [-13, 9.25], [-16.5, 8.65], [-16.5, 9.25]]) box(M.steel, x - 0.12, z - 0.12, x + 0.12, z + 0.12, LOW, 10.5);
  // The white flue up the west wing's courtyard wall
  round(M.steel, -19.3, 11.9, 0.38, LOW, 25.3, 10); box(M.steel, -19.2, 11.6, -16.2, 12.2, 10.05, 10.7);

  // ---- the river yard's level, 6 m below Harrison St ----
  if (yard) {
    // South half: pink wall, a canopy, five dock doors. North half: open between concrete columns, with a dark wall far inside
    const U = 23.9, at = (f, u, o) => { const p = f.at(u, 0, o); return [p[0], p[2]]; };
    wall(M.pink, frame(LOWER[0], at(LE, U, 0)), -2.1, 0); wall(M.brick, frame(LOWER[0], at(LE, U, 0)), YARD, -2.1);
    slab(M.concrete, LE, 0.4, U - 0.3, -2.45, -2.2, 0, 2.6); slab(M.concrete, LE, 0.4, U - 0.3, YARD, -4.9, 0, 0.9);
    for (let i = 0; i < 5; i++) slab(M.door, LE, 2 + i * 4.4, 4.9 + i * 4.4, -4.9, -2.7, 0, 0.1);
    pane(M.concrete, NE, 0, 6.95, YARD, 0, 0);
    // The undercroft's inside walls, ceiling and columns
    const a = at(LE, U, 0), b = at(LE, U, -12), c = [LOWER[2][0] - 12, -57.9], inside = [a, LOWER[1], LOWER[2], c, b];
    flat(M.shade, inside, -0.02, -1); for (const [p, q] of [[a, b], [b, c], [c, LOWER[2]]]) { const f = frame(q, p); pane(M.shade, f, 0, f.L, YARD, -0.02, 0); const g = frame(p, q); pane(M.concrete, g, 0, g.L, YARD, -0.02, 0); }
    const post = (x, z) => box(M.concrete, x - 0.35, z - 0.35, x + 0.35, z + 0.35, YARD, -0.05);
    for (const u of [29.65, 35.85, 42, 48.1]) post(...at(LE, u, -0.5)); for (const u of [7, 13.8, 20]) post(...at(LC, u, -0.6)); for (const u of [29.65, 35.85, 42]) post(...at(LE, u, -6.5));
  }

  // ---- one mesh per material ----
  for (const [key, k] of Object.entries(M)) {
    if (!k.p.length) continue;
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(k.p, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(k.n, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(k.t, 2));
    const mesh = new THREE.Mesh(g, k.m); mesh.name = "central-carrier-annex-" + key; mesh.castShadow = mesh.receiveShadow = true; group.add(mesh);
  }
  return group;
}
