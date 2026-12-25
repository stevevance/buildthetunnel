/*
 * Seven 10 West: the 105-unit apartment building at 710 W Grand Ave, River West, Chicago, between Halsted St and the Union
 * Pacific embankment. Brininstool + Lynch, 2018. Made for Chicago Cityscape's Development Map.
 *
 * What it draws:
 *   - The bent seven-floor block on its one-story base: white terracotta side walls with shifted punched windows, and a white
 *     frame round a glass-and-metal window wall at each end (Grand Ave and the north-west end).
 *   - The slot at the bend on the east side, the glass shopfront on Grand Ave, the base's west terrace and rear strip.
 *   - The roof: amenity penthouse, solar panels, planted roofs, the paved terrace, the dog run and the rooftop boxes.
 *
 * Measured: the base (OpenStreetMap way 616831692, plus a 4 m strip the LiDAR shows past its north-west line); the upper block's
 *   plan and every main height (Cook County 2022 LiDAR: base 4.8 m, roof 28.7 m, penthouse 32.4 m, its raised box 33.8 m; ground
 *   180.5 m NAVD88 at Grand Ave); the roof's layout (2025 county aerial).
 * Counted or scaled from photos: the Grand Ave window wall's 20 panels, two pale piers and 3.35 m floors, and the south-east side
 *   wall's windows (Commons photo, 2024). From the architect's rendering: the west walls' windows and the shopfront.
 * Assumed: the north-east wall's window layout, the north-west window wall's panel order, the lowest floors' panel order, the
 *   alley door, glazing under the penthouse, rooftop furniture.
 * Replaces OpenStreetMap way 616831692. About 8,000 triangles, 19 materials.
 * Sources and licenses: seven-10-west.md.
 *
 *   import { buildSeven10West } from "./seven-10-west.js";
 *   scene.add(buildSeven10West({ THREE, origin }));
 */
export const SEVEN_10_WEST_CENTRE = [-87.646432, 41.891538];
export const SEVEN_10_WEST_BBOX = [-87.646731, 41.891310, -87.646174, 41.891854];   // west, south, east, north

// The base's outline in meters from the center (x east, z south): OpenStreetMap's, with the strip along the north-west side
const BASE_RING = [[-12.83, 24.85], [21.11, 24.62], [20.87, 1.16], [-5.2, -34.83], [-9.42, -31.79], [-21.3, -23.4], [-19.1, -20.5], [-24.54, -16.7], [-13.68, -3.05]];
// The upper block's outline, from the LiDAR: Grand Ave front, east side with the slot at the bend, north-west end, west side
const TOWER_RING = [[-6.6, 25.05], [16.9, 25.05], [16.9, 5.9], [16.65, 5.9], [16.65, 3.3], [17.15, 3.3], [17.6, 2.7], [-5.7, -28.3], [-23.1, -15.5], [-4.9, 8.3], [-4.9, 9.2], [-6.6, 9.2]];

const local = ([lon0, lat0]) => (lon, lat) => [(lon - lon0) * 111320 * Math.cos((lat0 * Math.PI) / 180), (lat0 - lat) * 111070];

/** Closed rings [x, z, x, z, ...] in meters round origin, for the basemap building this model replaces. */
export function seven10WestBuildingFootprints(origin = SEVEN_10_WEST_CENTRE) {
  const [cx, cz] = local(origin)(...SEVEN_10_WEST_CENTRE);
  return [[...BASE_RING, BASE_RING[0]].flatMap(([x, z]) => [+(x + cx).toFixed(2), +(z + cz).toFixed(2)])];
}
export const seven10WestSite = seven10WestBuildingFootprints;

// ---- levels, in meters above Grand Ave ----
const BASE_DECK = 4.55, BASE_TOP = 4.95, FRAME_LOW = 3.9, ROOF = 28.4, PARAPET = 28.9, PENT = 32.45, FLOOR = 3.35, ROWS = 7;

/*
 * Punched windows, one list per floor from the top. Each entry is a position along the wall and a width: "s" is one narrow
 * window, "d" a pair. EAST is in meters north of the Grand Ave corner (from the photo); the west lists are fractions of the
 * wall's length, read north to south from the rendering.
 */
const EAST = [
  "2.9d 6.5s 11.9s 13.6s 15.2s 17.9d", "1.5s 3.5s 7.2s 11.2s 13.4s 15.2s 17.9d", "1.5s 3.5s 7.2s 11.2s 13.4s 15.1s 17.9d", "2.9d 6.4s 11.2s 13.4s 15.1s 17.9d",
  "1.5s 3.5s 7.2s 11.2s 13.4s 15.2s 17.9d", "2.9d 6.5s 11.9s 13.6s 15.2s 17.9d", "1.5s 3.5s 7.2s 11.2s 13.4s 15.1s 17.9d"];
const WEST_SOUTH = [".087d .20d .327s .405s .483s .566s .69s .848d", ".087d .18s .255s .387d .542d .67d .82s .91s", ".04s .11s .235d .347d .505d .646s .735s .89d",
  ".087d .20d .33s .41s .52s .71d .868s", ".087d .18s .255s .387d .542d .67d .89d", ".04s .11s .235d .347d .505d .69s .848d", ".087d .20d .33s .41s .55s .72s .83s .91s"];
const WEST_NORTH = [".115d .214d .33s .398s .463s .53s .633s .757d .87s .938s", ".115d .197s .265s .383d .51d .617d .74s .81s .92d", ".07s .13s .248d .348d .48d .60s .67s .79d .89d",
  ".115d .214d .33s .398s .51d .633s .757d .87s .938s", ".07s .13s .265s .383d .51d .617d .74s .81s .92d", ".115d .197s .265s .348d .48d .60s .67s .79d .89d", ".115d .214d .33s .398s .463s .53s .633s .757d .87s .938s"];
/*
 * The window wall's 20 panels per floor, from the top: g clear glass, c glass with curtains, m gray metal panel. The bars mark the
 * two pale piers. The right-hand bays of the top five floors and the middle of the top four are read off the photo.
 */
const FRONT = ["gmgmmgg|ggmgmg|gcmggmm", "gmggmgm|gmgggm|gmggmmg", "mggmgmg|mgmmgg|gmgmgmg", "gmmggmg|gmgmgm|gcmggmm", "ggmgmmg|mggmgg|mgcgmmg", "mgmggmg|gmmgcg|gmgmmgg", "gmgcmgm|ggmgmg|mggmgmg"];

export function buildSeven10West({ THREE, origin = SEVEN_10_WEST_CENTRE }) {
  const group = new THREE.Group(); group.name = "seven-10-west";
  const [ox, oz] = local(origin)(...SEVEN_10_WEST_CENTRE); group.position.set(ox, 0, oz);

  // ---- textures painted in code ----
  const paint = (w, h, draw) => {
    const cv = document.createElement("canvas"); cv.width = w; cv.height = h; draw(cv.getContext("2d"), w, h);
    const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; return t;
  };
  // A repeatable value from 0 to 1 for tile n
  const rnd = (n) => { const s = Math.sin(n * 127.1 + 11.7) * 43758.5453; return s - Math.floor(s); };
  // Terracotta: stacked tiles 1.6 m by 0.3 m, each a slightly different white. One repeat is 6.4 m by 2.4 m
  const terracotta = paint(512, 256, (c, w, h) => {
    for (let r = 0; r < 8; r++) for (let q = 0; q < 4; q++) { const v = 226 + Math.round(rnd(r * 4 + q) * 10); c.fillStyle = "rgb(" + v + "," + v + "," + (v - 3) + ")"; c.fillRect(q * w / 4, r * h / 8, w / 4, h / 8); }
    c.fillStyle = "#c3c4c3"; for (let r = 0; r < 8; r++) c.fillRect(0, r * h / 8, w, 2);
    c.fillStyle = "#b9bab9"; for (let q = 0; q < 4; q++) c.fillRect(q * w / 4, 0, 2, h);
  });
  // Corrugated metal: ribs every 0.3 m. One repeat is 2.4 m square
  const ribs = paint(64, 256, (c, w, h) => { for (let r = 0; r < 8; r++) { c.fillStyle = "#98a2a8"; c.fillRect(0, r * 32, w, 32); c.fillStyle = "#727c83"; c.fillRect(0, r * 32, w, 6); c.fillStyle = "#aab3b8"; c.fillRect(0, r * 32 + 6, w, 5); } });
  // Sedum: mottled green and brown. One repeat is 8 m square
  const sedum = paint(256, 256, (c, w, h) => {
    c.fillStyle = "#59603a"; c.fillRect(0, 0, w, h);
    const tones = ["#4d6b30", "#6b6442", "#5e7a38", "#766a48", "#48562c"];
    for (let i = 0; i < 900; i++) { c.fillStyle = tones[Math.floor(rnd(i) * 5)]; const s = 4 + rnd(i + 900) * 12; c.fillRect(rnd(i + 1800) * w, rnd(i + 2700) * h, s, s * 0.7); }
  });
  // Pavers 0.6 m square. One repeat is 2.4 m
  const pavers = paint(128, 128, (c, w, h) => { for (let r = 0; r < 4; r++) for (let q = 0; q < 4; q++) { const v = 150 + Math.round(rnd(r * 4 + q + 60) * 12); c.fillStyle = "rgb(" + v + "," + (v + 1) + "," + (v + 3) + ")"; c.fillRect(q * 32, r * 32, 32, 32); } c.fillStyle = "#858789"; for (let r = 0; r < 4; r++) { c.fillRect(0, r * 32, w, 1); c.fillRect(r * 32, 0, 1, h); } });
  // Solar modules, 2 m by 1 m. One repeat is one module
  const cells = paint(128, 64, (c, w, h) => { c.fillStyle = "#c9d2da"; c.fillRect(0, 0, w, h); c.fillStyle = "#34516f"; c.fillRect(3, 3, w - 6, h - 6); c.fillStyle = "#466585"; for (let q = 1; q < 10; q++) c.fillRect(q * w / 10, 3, 1, h - 6); });

  // ---- one material per look, with its texture's size in meters ----
  const mat = (name, color, map, size, rough = 0.85, metal = 0) => ({ m: Object.assign(new THREE.MeshStandardMaterial({ color, map: map || null, roughness: rough, metalness: metal }), { name }), size: size || [1, 1], p: [], n: [], t: [] });
  const M = {
    white: mat("white terracotta", 0xffffff, terracotta, [6.4, 2.4]), coping: mat("white coping", 0xdededb), band: mat("dark metal", 0x34373d, null, null, 0.7, 0.1),
    panel: mat("gray metal panel", 0x6d7078, null, null, 0.7, 0.1), pier: mat("pale metal pier", 0xa9adb5, null, null, 0.7, 0.1), glass: mat("glass", 0x34424f, null, null, 0.5, 0.1),
    curtain: mat("curtained glass", 0x7d8a8e, null, null, 0.55), shop: mat("shop glass", 0x4f5a5c, null, null, 0.5, 0.1), concrete: mat("gray concrete and metal", 0x9a9c9c),
    membrane: mat("white roof", 0xd9dad6), deck: mat("base roof", 0x9c9d98), tan: mat("tan terrace", 0xb5a48c), sedum: mat("planted roof", 0xffffff, sedum, [8, 8], 1),
    turf: mat("dog run turf", 0x44702f, null, null, 1), paver: mat("terrace pavers", 0xffffff, pavers, [2.4, 2.4]), ribbed: mat("corrugated metal", 0xffffff, ribs, [2.4, 2.4], 0.7, 0.1),
    solar: mat("solar panels", 0xffffff, cells, [2, 1], 0.55, 0.1), blue: mat("blue cushions", 0x5d8791, null, null, 0.95), unit: mat("rooftop equipment", 0xb4b8b8, null, null, 0.75),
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

  // ---- the base ----
  const B = BASE_RING, front = frame(B[0], B[1]);
  // Grand Ave: shop glass each side of a plain gray bay with the entrance, under a dark fascia
  const bays = [[0.5, 7.6, 5], [12.4, 14.8, 2], [15.6, 24.2, 6], [24.7, 33.4, 6]];
  wall(M.concrete, front, 0, BASE_TOP, bays.map(([a, b]) => [a, b, 0.25, 3.55]), 0.3);
  bays.forEach(([a, b, n]) => {
    pane(M.shop, front, a, b, 0.25, 3.55, -0.3);
    for (let i = 1; i < n; i++) { const u = a + ((b - a) * i) / n; slab(M.band, front, u - 0.04, u + 0.04, 0.25, 3.55, -0.3, -0.2); }
    slab(M.band, front, a, b, 2.65, 2.75, -0.3, -0.16);
  });
  slab(M.band, front, 0.02, front.L - 0.02, 3.62, 4.88, 0, 0.1);
  // The other sides: plain gray metal and concrete, with a door and louvers to the alley
  B.forEach((p, i) => {
    if (!i) return;
    const f = frame(p, B[(i + 1) % B.length]);
    if (i === 8) {
      wall(M.concrete, f, 0, BASE_TOP, [[3, 8.4, 0.05, 3.3], [11, 14.5, 1.6, 3.3], [17, 20.5, 1.6, 3.3], [22.5, 27.2, 0.25, 3.55]], 0.2);
      pane(M.panel, f, 3, 8.4, 0.05, 3.3, -0.2); for (let y = 0.7; y < 3.2; y += 0.65) slab(M.band, f, 3, 8.4, y, y + 0.05, -0.2, -0.15);
      for (const [a, b] of [[11, 14.5], [17, 20.5]]) { pane(M.band, f, a, b, 1.6, 3.3, -0.2); for (let y = 1.75; y < 3.2; y += 0.25) slab(M.panel, f, a, b, y, y + 0.1, -0.2, -0.1); }
      pane(M.shop, f, 22.5, 27.2, 0.25, 3.55, -0.2); for (const u of [24.06, 25.63]) slab(M.band, f, u - 0.04, u + 0.04, 0.25, 3.55, -0.2, -0.1);
    } else wall(M.concrete, f, 0, BASE_TOP);
  });
  flat(M.deck, parapet(B, 0.3, BASE_TOP, BASE_DECK, M.concrete), BASE_DECK);
  // The west terrace on the base: tan paving, planters, a table umbrella and seats
  flat(M.tan, [[-12.2, 24.2], [-6.9, 24.2], [-6.9, 9.6], [-5.4, 9.6], [-12.4, 0.5]], BASE_DECK + 0.08);
  for (const z of [4.5, 6.2]) box(M.unit, -11.6, z, -10.2, z + 1.1, BASE_DECK, BASE_DECK + 0.95);
  box(M.panel, -11.2, 15.6, -9.2, 16.6, BASE_DECK, BASE_DECK + 0.5); box(M.panel, -10.6, 17.4, -9.8, 18.1, BASE_DECK, BASE_DECK + 0.45); box(M.panel, -8.8, 16.9, -8.1, 17.6, BASE_DECK, BASE_DECK + 0.45);
  for (const [z0, z1] of [[9.9, 12.6], [13.4, 15.4], [19.6, 22.2]]) box(M.sedum, -7.6, z0, -6.95, z1, BASE_DECK, BASE_DECK + 0.8);
  {
    // Umbrella: an eight-sided canopy on a pole
    const c = [-9.3, 21.6], y = BASE_DECK + 2.3, ring = [...Array(8)].map((_, i) => [c[0] + 1.35 * Math.cos((i * Math.PI) / 4), c[1] + 1.35 * Math.sin((i * Math.PI) / 4)]);
    ring.forEach((p, i) => { const q = ring[(i + 1) % 8], a = (i + 0.5) * Math.PI / 4, n = [0.38 * Math.cos(a), 0.925, 0.38 * Math.sin(a)]; tri(M.band, [p[0], y, p[1]], [q[0], y, q[1]], [c[0], y + 0.55, c[1]], n, [p, q, c]); });
    box(M.band, c[0] - 0.05, c[1] - 0.05, c[0] + 0.05, c[1] + 0.05, BASE_DECK, y + 0.4);
  }
  // Vents along the rear strip
  for (const [x, z] of [[18.6, 21], [18.3, 13.6], [17.7, 9.5]]) box(M.unit, x - 0.6, z - 0.9, x + 0.6, z + 0.9, BASE_DECK, BASE_DECK + 0.9);

  // ---- the upper block ----
  const T = TOWER_RING, side = (i) => frame(T[i], T[(i + 1) % T.length]);
  /** A window wall in a white frame: seven floors of glass and metal panels, two pale piers, dark bands at the floors. */
  const windowWall = (f, low, sill, shift) => {
    const u0 = 1.2, u1 = f.L - 1.2, top = 27.65, D = 0.35, P = 0.7, w = (u1 - u0 - 2 * P) / 20;
    wall(M.white, f, low, PARAPET, [[u0, u1, sill, top]], D);
    pane(M.band, f, u0, u1, sill, top, -D);
    for (let k = 0; k < ROWS; k++) {
      const y1 = 27.1 - k * FLOOR, y0 = Math.max(24.25 - k * FLOOR, sill + 0.12), row = FRONT[(k + shift) % ROWS]; let u = u0;
      for (let i = 0; i < row.length; i++) {
        const c = row[shift ? row.length - 1 - i : i];
        if (c === "|") { slab(M.pier, f, u + 0.04, u + P - 0.04, y0, y1, -D, -0.16); u += P; continue; }
        if (c === "m") slab(M.panel, f, u + 0.03, u + w - 0.03, y0, y1, -D, -0.24);
        else { pane(c === "c" ? M.curtain : M.glass, f, u + 0.05, u + w - 0.05, y0 + 0.05, y1 - 0.05, -0.28); if ((i + k) % 3 === 0) slab(M.band, f, u + 0.05, u + w - 0.05, y0 + 0.85, y0 + 0.92, -0.28, -0.22); }
        u += w;
      }
    }
  };
  windowWall(side(0), FRAME_LOW, 4.6, 0);
  windowWall(side(7), BASE_DECK, 5.4, 3);
  { const f = side(0); quad(M.band, f.at(0, FRAME_LOW), f.at(f.L, FRAME_LOW), f.at(f.L, FRAME_LOW, -0.5), f.at(0, FRAME_LOW, -0.5), [0, -1, 0], [[0, 0], [f.L, 0], [f.L, 0.5], [0, 0.5]]); }
  /** A white side wall with its punched windows. slot is the narrow dark joint beside the Grand Ave frame. */
  const punched = (f, lists, scale, slot) => {
    const holes = [], fill = [];
    lists.forEach((list, k) => list.split(" ").forEach((s, i) => {
      const u = parseFloat(s) * scale, pair = s.endsWith("d"), h = pair ? 0.75 : 0.38, y1 = 26.7 - k * FLOOR, y0 = Math.max(y1 - 2.6, 5.25);
      holes.push([u - h, u + h, y0, y1]); fill.push([u, h, y0, y1, pair, (k * 5 + i * 3) % 7 === 0]);
    }));
    if (slot !== undefined) { holes.push([slot, slot + 0.22, 5.2, 28.4]); }
    wall(M.white, f, BASE_DECK, PARAPET, holes, 0.18);
    if (slot !== undefined) pane(M.band, f, slot, slot + 0.22, 5.2, 28.4, -0.18);
    for (const [u, h, y0, y1, pair, c] of fill) {
      pane(M.band, f, u - h, u + h, y0, y1, -0.18);
      for (const [a, b] of pair ? [[u - h, u], [u, u + h]] : [[u - h, u + h]]) pane(c ? M.curtain : M.glass, f, a + 0.06, b - 0.06, y0 + 0.06, y1 - 0.06, -0.12);
    }
  };
  punched(side(1), EAST, 1, 0.2);                                  // east side, by Grand Ave
  punched(side(6), WEST_NORTH.map((s, k) => s + " " + WEST_SOUTH[(k + 3) % ROWS].split(" ").slice(1, 4).map((t, i) => (1.04 + i * 0.1).toFixed(3) + t.slice(-1)).join(" ")), side(6).L / 1.3);   // north-east side
  punched(side(8), WEST_NORTH, side(8).L);                         // west side, north part
  punched(side(11), WEST_SOUTH, side(11).L);                       // west side, by Grand Ave
  for (const i of [2, 4, 5, 9, 10]) wall(M.white, side(i), BASE_DECK, PARAPET);
  {
    // The slot at the bend: a dark strip with one window per floor
    const f = side(3); pane(M.band, f, 0, f.L, BASE_DECK, PARAPET, 0);
    for (let k = 0; k < ROWS; k++) { const y1 = 26.9 - k * FLOOR, y0 = Math.max(y1 - 2.5, 5.2); pane(M.glass, f, 0.25, f.L - 0.25, y0, y1, 0.06); }
  }

  // ---- the roof ----
  flat(M.membrane, parapet(T, 0.4, PARAPET, ROOF, M.white), ROOF);
  const G = ROOF + 0.08;
  // Planted roof: along the north and east, and down the west side
  flat(M.sedum, [[-12.3, -21.2], [-6, -26], [13.6, 0], [14.6, 1.8], [14.6, 7.6], [9.1, 7.6], [9.1, -6], [0.2, -6], [-8.3, -15.8]], G);
  flat(M.sedum, [[-17, -9.8], [-14.7, -11.3], [-8.3, -3.8], [-3.2, -6.6], [-3.2, 19.3], [2, 19.3], [2, 24], [-5.7, 24], [-5.7, 9.9], [-4.1, 9.7], [-4.1, 8]], G);
  // Walk from the dog run to the penthouse
  flat(M.paver, [[-8.5, -15.3], [-7, -14.2], [-0.4, -6.2], [-0.4, -5], [-2.9, -5], [-3.3, -8.6]], G + 0.08);
  // The dog run: a low white wall round turf
  const run = [[-8, -4.4], [-4.8, -8.9], [-7.3, -12], [-11.6, -9.1]];
  prism(M.coping, run, ROOF, ROOF + 0.7); flat(M.turf, inset(run, 0.25), ROOF + 0.76);
  // The two roof boxes and the walled planting bed beside them
  prism(M.white, [[-12.5, -8.9], [-6.8, -12.9], [-8.6, -15.4], [-14.6, -11.3]], ROOF, 31.3, M.membrane);
  const lift = [[-2, -8.8], [0.2, -10.4], [-3.4, -15.3], [-5.7, -13.7]]; prism(M.white, lift, ROOF, 31.6, M.membrane);
  for (const [x, z] of [[-3.7, -12.9], [-2.7, -11.5], [-1.7, -10.1]]) box(M.unit, x - 0.5, z - 0.5, x + 0.5, z + 0.5, 31.6, 32.2);
  const bed = [[0, -6.4], [5.7, -10.5], [0.5, -16.3], [-2.2, -13.9], [0.5, -10.2], [-0.3, -7.6]];
  prism(M.coping, bed, ROOF, ROOF + 0.95); flat(M.sedum, inset(bed, 0.4), ROOF + 1.02);
  // The terrace at the Grand Ave corner
  flat(M.paver, [[2.2, 24.45], [16.3, 24.45], [16.3, 7.7], [9.1, 7.7], [9.1, 19.5], [2.2, 19.5]], G);
  // Terrace furniture, placed from the aerial: sofas, chairs, tables, a long counter
  for (const [x0, z0, x1, z1] of [[11.4, 12.6, 12.9, 14], [11.4, 16.7, 12.9, 18.1], [6.4, 19.9, 7.5, 21.2], [9.3, 19.6, 10.3, 21.1]]) { box(M.blue, x0, z0, x1, z1, G, G + 0.42); box(M.panel, x0, z0 - 0.17, x1, z0 - 0.01, G, G + 0.75); }
  for (const [x0, z0, x1, z1] of [[9.6, 14.7, 10.2, 16.3], [13.3, 14.6, 14, 16.2], [12, 15, 12.7, 15.7], [7.4, 22.4, 8.2, 23.1], [12, 22.5, 12.7, 23.2], [13.4, 21, 14, 21.7], [5.8, 22.7, 6.4, 23.3]]) box(M.panel, x0, z0, x1, z1, G, G + 0.45);
  box(M.coping, 10, 10, 13.4, 10.9, G, G + 0.95); box(M.unit, -4.2, 20.3, -2.4, 23.9, ROOF, ROOF + 0.6);
  for (const [x, z] of [[-4.6, 13.7], [-4.4, 17], [-9.8, -20.5], [11.2, -0.4], [9.9, 5.6], [11.4, 5.6], [-14.8, -19.6], [-13.2, -19.9], [-16.5, -12.4]]) box(M.unit, x - 0.4, z - 0.4, x + 0.4, z + 0.4, ROOF, ROOF + 0.75);

  // ---- the penthouse: corrugated metal, with a taller white part at the south-east ----
  const X0 = -2.9, X1 = 8.8, Z0 = -5.2, Z1 = 19.3, XS = 3.7, ZS = 7.6;
  const pent = [[X0, Z1], [XS, Z1], [XS, ZS], [X1, ZS], [X1, Z0], [X0, Z0]];
  pent.forEach((p, i) => {
    if (i === 1 || i === 2) return;                                 // these two edges sit against the white part
    const f = frame(p, pent[(i + 1) % 6]);
    wall(M.ribbed, f, ROOF, PENT);
  });
  flat(M.membrane, pent, PENT);
  const white = [[XS, Z1 + 0.1], [X1 + 0.1, Z1 + 0.1], [X1 + 0.1, ZS], [XS, ZS]], WT = 33.4;
  white.forEach((p, i) => {
    const f = frame(p, white[(i + 1) % 4]);
    // Glass doors to the terrace, low enough to sit behind the parapet as in the photo
    const doors = i === 0 ? [[2.4, 4.8, 28.6, 30.4]] : i === 1 ? [[0.6, 5.2, 28.6, 30.4], [6.2, 10.8, 28.6, 30.4]] : [];
    wall(M.white, f, ROOF, WT, doors, 0.15);
    for (const [a, b, c, d] of doors) { pane(M.glass, f, a, b, c, d, -0.15); for (let u = a + 1.2; u < b - 0.5; u += 1.2) slab(M.band, f, u - 0.04, u + 0.04, c, d, -0.15, -0.06); }
  });
  flat(M.membrane, parapet(white, 0.25, WT, PENT, M.coping), PENT);
  box(M.unit, 5.6, 8.1, 8.4, 14.5, PENT, 33.8, M.membrane);
  // Solar panels in two blocks, tilted up a little off the roof
  const solar = (x0, z0, cols, rows) => { for (let c = 0; c < cols; c++) { const x = x0 + c * 1.95, x1 = x + 1.85, z1 = z0 + rows; prism(M.solar, rect(x, z0, x1, z1), PENT, PENT + 0.28); } };
  solar(-1.4, 0.6, 2, 12); solar(2.6, -3.1, 2, 6);

  // ---- one mesh per material ----
  for (const [key, k] of Object.entries(M)) {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(k.p, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(k.n, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(k.t, 2));
    const mesh = new THREE.Mesh(g, k.m); mesh.name = "seven-10-west-" + key; mesh.castShadow = mesh.receiveShadow = true; group.add(mesh);
  }
  return group;
}
