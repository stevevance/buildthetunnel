/*
 * The Parkshore, 195 N Harbor Dr, Chicago (Lakeshore East / New Eastside): a 56-story, 556 ft (169.5 m) apartment tower by
 * Barancik Conte, finished in 1991 and now condominiums. OpenStreetMap ways replaced: 95486959 (the tower) and 1178481585
 * (the glazed canopy on its west side). For Chicago Cityscape's Development Map.
 *
 * What it draws: the tower's real plan, with its chamfered glass corners, eight polygonal bay windows a long side, three on
 * the west and the notch in the middle of the east side; 53 rows of windows between white concrete piers; the two stacks of
 * balconies on the lake side; the top story, with windows to the west and open frames round the pool deck to the east; the
 * roof (penthouse, two mechanical wells, cooling tower, sun deck, stairs, pool); the west canopy; the turning court; and
 * the plaza with its tennis court, oval walk and trees.
 *
 * y = 0 is UPPER Harbor Dr, the level of the front door, the turning court and the plaza. Lower Harbor Dr, the garage under
 * the plaza and the Lakefront Trail are a level or more below and aren't drawn.
 *
 * Where the numbers come from (sources: the-parkshore.md):
 *   - Published: 169.5 m to the top, 56 floors, 1991, Barancik Conte.
 *   - Measured: the plan (OpenStreetMap, checked against Cook County's 2024 and 2025 aerials); the roof and the plaza (the aerials,
 *     +-0.5 m; the roof is shifted 1.5 m west and 1.0 m north to undo the aerial's lean).
 *   - Counted or scaled from photos: 53 rows of windows; the parapet at 163.6 m, the ground floor, the top story and the walls of
 *     the two mechanical wells (+-1.5 m).
 *   - The 2022 LiDAR could not be read (the State's server timed out), so no height here is a LiDAR height.
 * Assumed: the roof and pool deck levels, the canopy's height, the doors, planting species and sizes, lamps, wear.
 * The plaza is drawn as the 2021-2024 aerials show it: in the spring 2025 aerial it was stripped to its membrane.
 *
 *   import { buildTheParkshore, THE_PARKSHORE_CENTRE } from "./the-parkshore.js";
 *   scene.add(buildTheParkshore({ THREE, origin: THE_PARKSHORE_CENTRE }));
 *
 * 18,287 triangles, 24 materials. Local metres, x east, z south, y up. Counts are also on the group as userData.counts. It needs a browser (canvas textures).
 */
export const THE_PARKSHORE_CENTRE = [-87.614707, 41.885670];
export const THE_PARKSHORE_BBOX = [-87.615345, 41.885205, -87.614345, 41.885835];   // west, south, east, north

const [LON0, LAT0] = THE_PARKSHORE_CENTRE;
// OpenStreetMap's outlines of what the model replaces
const TOWER_LL = [[-87.6149965,41.8855645],[-87.6149858,41.8855539],[-87.6149315,41.8855545],[-87.6149223,41.885547],[-87.6149092,41.8855472],[-87.614903,41.8855549],[-87.6148837,41.8855551],[-87.6148754,41.8855475],[-87.6148586,41.8855477],[-87.6148504,41.8855555],[-87.6147862,41.8855562],[-87.6147764,41.8855485],[-87.6147624,41.8855487],[-87.6147564,41.8855566],[-87.6146444,41.8855579],[-87.614635,41.88555],[-87.6146199,41.8855501],[-87.6146117,41.8855583],[-87.6145486,41.885559],[-87.6145374,41.885551],[-87.6145216,41.8855512],[-87.6145142,41.8855594],[-87.6144967,41.8855596],[-87.6144861,41.8855515],[-87.6144733,41.8855516],[-87.6144611,41.88556],[-87.6144125,41.8855606],[-87.614405,41.8855718],[-87.6144056,41.8856587],[-87.6144153,41.8856668],[-87.6144155,41.885678],[-87.6144057,41.8856852],[-87.6144063,41.8857731],[-87.614416,41.885781],[-87.614467,41.8857806],[-87.6144759,41.8857898],[-87.6144935,41.8857896],[-87.6145018,41.8857803],[-87.6145194,41.8857801],[-87.6145277,41.8857892],[-87.6145397,41.8857891],[-87.6145484,41.8857799],[-87.6145682,41.8857797],[-87.614579,41.8857887],[-87.614591,41.8857885],[-87.6146013,41.8857794],[-87.6146565,41.885779],[-87.6146642,41.8857789],[-87.6146742,41.8857876],[-87.6146849,41.8857875],[-87.6146932,41.8857787],[-87.6147156,41.8857785],[-87.6147255,41.8857871],[-87.6147379,41.8857869],[-87.6147471,41.8857782],[-87.6148071,41.8857777],[-87.614817,41.8857861],[-87.6148291,41.8857859],[-87.6148396,41.8857775],[-87.6148569,41.8857773],[-87.6148673,41.8857855],[-87.6148814,41.8857854],[-87.6148919,41.885777],[-87.6149067,41.8857769],[-87.6149182,41.885785],[-87.6149298,41.8857848],[-87.6149417,41.8857766],[-87.6149894,41.8857762],[-87.6150014,41.8857661],[-87.6150012,41.8857572],[-87.6150006,41.8857345],[-87.6150088,41.8857281],[-87.6150088,41.8857174],[-87.6150001,41.8857117],[-87.6149994,41.8856839],[-87.6150068,41.8856767],[-87.6150059,41.885654],[-87.6149985,41.8856452],[-87.6149978,41.8856165],[-87.6150043,41.885612],[-87.6150038,41.8856005],[-87.6149972,41.8855952],[-87.6149967,41.8855733],[-87.6149965,41.8855645]];
const CANOPY_LL = [[-87.6149967,41.8855733],[-87.615039,41.8855718],[-87.6150462,41.8855794],[-87.6150462,41.8857489],[-87.615036,41.8857564],[-87.6150012,41.8857572],[-87.6150006,41.8857345],[-87.6150088,41.8857281],[-87.6150088,41.8857174],[-87.6150001,41.8857117],[-87.6149994,41.8856839],[-87.6150068,41.8856767],[-87.6150059,41.885654],[-87.6149985,41.8856452],[-87.6149978,41.8856165],[-87.6150043,41.885612],[-87.6150038,41.8856005],[-87.6149972,41.8855952],[-87.6149967,41.8855733]];

// [lon, lat] to local metres round origin
const toLocal = ([lon, lat], [lo, la]) => [(lon - lo) * 111320 * Math.cos(la * Math.PI / 180), (la - lat) * 111070];

// The footprints the model replaces on the basemap: flat closed rings [x, z, x, z, ...] of local metres round origin
export function theParkshoreBuildingFootprints(origin = THE_PARKSHORE_CENTRE) {
  return [TOWER_LL, CANOPY_LL].map((r) => r.flatMap((p) => toLocal(p, origin)));
}

// The whole site, turning court and plaza included, as one ring of [x, z]
export function theParkshoreSite(origin = THE_PARKSHORE_CENTRE) {
  const [ox, oz] = toLocal(THE_PARKSHORE_CENTRE, origin);
  return SITE.map(([x, z]) => [x + ox, z + oz]);
}
const SITE = [[-52, -15.6], [29.4, -17.2], [27.9, 50.6], [-27, 51], [-27, 1.2], [-52, 1.2]];

// ---- Levels, metres above upper Harbor Dr
const FLOORS = 53, Y_BASE = 4.2, Y_GLASS = 5.5, FH = 2.85, Y_SHAFT = Y_GLASS + FLOORS * FH;   // top of the window rows: 156.55
const Y_SILL = 159.4, Y_HEAD = 161.8, Y_PARAPET = 163.6, Y_ROOF = 162.6, Y_POOL = 158.6, Y_TOP = 169.5;
const X_OPEN = 8.6;                       // east of this the top story is open to the pool deck

// A repeatable "random" number from 0 to 1
const rnd = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };

/*
 * The tower's outline as segments [ax, az, bx, bz, kind], running along the south side to the east, up the east side to the
 * north, along the north side to the west and down the west side, so each one's outside is (-dz, dx).
 * kind: "w" white concrete, "g" a window strip, "b" a balcony recess, "r" the white return at a window strip's edge.
 */
function outline() {
  const E = 24.97, W = -24.25, S = 12.45, N = -11.95, out = [];
  let at = null;
  const to = (x, z, kind) => { if (at) out.push([at[0], at[1], x, z, kind]); at = [x, z]; };
  // One long side: bays (projecting, 1 m) and flat windows (set back 0.2 m), dir 1 going east or -1 going west
  const long = (z, dir, items) => {
    for (const [c, bay] of items) {
      const o = bay ? dir * 0.98 : -dir * 0.2, h = bay ? 1.35 : 1.15, t = bay ? 0.66 : 1.15;
      to(c - dir * h, z, "w");
      if (bay) { to(c - dir * t, z + o, "g"); to(c + dir * t, z + o, "g"); to(c + dir * h, z, "g"); }
      else { to(c - dir * h, z + o, "r"); to(c + dir * h, z + o, "g"); to(c + dir * h, z, "r"); }
    }
  };
  to(W + 1.1, S, "w"); to(W + 2.3, S, "g");
  long(S, 1, [[-17.4, 1], [-13.3, 1], [-9.25, 0], [-5.25, 1], [-1.3, 0], [2.65, 0], [6.55, 1], [10.65, 0], [14.6, 1], [18.85, 1]]);
  to(E - 2.3, S, "w"); to(E - 1.1, S, "g"); to(E, S - 1.1, "g"); to(E, S - 2.0, "g");
  // East side: pier, balcony, window strip, the notch, window strip, balcony, pier
  const mid = 0.25;
  to(E, mid + 7.9, "w"); to(E, mid + 3.6, "b"); to(E, mid + 1.55, "g"); to(E - 0.85, mid + 0.75, "g");
  to(E - 0.85, mid - 0.75, "w"); to(E, mid - 1.55, "g"); to(E, mid - 3.6, "g"); to(E, mid - 7.9, "b"); to(E, N + 2.0, "w");
  to(E, N + 1.1, "g"); to(E - 1.1, N, "g"); to(E - 2.3, N, "g");
  long(N, -1, [[18.45, 1], [14.35, 1], [10.1, 1], [6.2, 0], [2.3, 1], [-2.0, 1], [-5.8, 0], [-9.6, 1], [-13.9, 1], [-18.0, 1]]);
  to(W + 2.3, N, "w"); to(W + 1.1, N, "g"); to(W, N + 1.1, "g"); to(W, N + 2.3, "g");
  // West side: a narrow bay, a wide one, a narrow one
  for (const [c, h] of [[-5.9, 1.25], [0.55, 2.35], [7.1, 1.25]]) {
    to(W, c - h, "w"); to(W - 0.65, c - h + 0.65, "g"); to(W - 0.65, c + h - 0.65, "g"); to(W, c + h, "g");
  }
  to(W, S - 2.3, "w"); to(W, S - 1.1, "g"); to(W + 1.1, S, "g");
  return out;
}

export function buildTheParkshore({ THREE, origin = THE_PARKSHORE_CENTRE } = {}) {
  const group = new THREE.Group(); group.name = "the-parkshore";

  // ---- Textures, painted in code
  // A canvas w x h drawn by paint(ctx), as a repeating texture
  const canvas = (w, h, paint) => {
    const c = document.createElement("canvas"); c.width = w; c.height = h; paint(c.getContext("2d"), w, h);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8;
    return t;
  };
  /*
   * The window strips: 8 strips across and 16 floors up. Each floor is a teal window with tan frames over a dark
   * spandrel; blinds and reflections change the tint from pane to pane.
   */
  const glassTex = canvas(1024, 1024, (g) => {
    const W = 128, H = 64, tints = ["#9fd0c5", "#8cc0b8", "#76aba5", "#5f918e", "#b2d8cc", "#4f7678", "#c6ded2", "#6b9c99"];
    for (let i = 0; i < 8; i++) for (let j = 0; j < 16; j++) {
      const x = i * W, y = j * H;
      g.fillStyle = "#56635f"; g.fillRect(x, y, W, H);
      g.fillStyle = "#6a7772"; g.fillRect(x, y + 45, W, 10);
      // Three panes a strip
      for (let k = 0; k < 3; k++) {
        const s = i * 131 + j * 17 + k * 5;
        g.fillStyle = tints[Math.floor(rnd(s) * tints.length)]; g.fillRect(x + 4 + k * 41, y + 5, 38, 38);
        if (rnd(s + 0.3) > 0.6) { g.fillStyle = "rgba(226,232,222,0.45)"; g.fillRect(x + 4 + k * 41, y + 5, 38, 8 + 22 * rnd(s + 0.6)); }
      }
      g.fillStyle = "#a39b85"; g.fillRect(x, y + 2, W, 3); g.fillRect(x, y + 43, W, 3); g.fillRect(x, y + 57, W, 2);
      for (const mx of [1, 43, 84, 125]) g.fillRect(x + mx, y + 2, 2, 57);
    }
  });
  // White concrete: a joint at every floor, with light grime (8 floors x 8 m)
  const wallTex = canvas(256, 512, (g, w, h) => {
    g.fillStyle = "#f3f1ec"; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 90; i++) { g.fillStyle = i % 3 ? "rgba(120,118,108,0.035)" : "rgba(255,255,255,0.10)"; g.fillRect(rnd(i) * w, rnd(i + 0.5) * h, 4 + rnd(i + 0.2) * 10, 30 + rnd(i + 0.7) * 160); }
    g.fillStyle = "rgba(110,110,104,0.35)"; for (let j = 0; j < 8; j++) g.fillRect(0, j * 64 + 60, w, 2);
  });
  // The balconies' back walls: a dark sliding door beside a pale panel, one floor by one balcony
  const recessTex = canvas(256, 128, (g) => {
    g.fillStyle = "#b4b3ac"; g.fillRect(0, 0, 256, 128); g.fillStyle = "#39464a"; g.fillRect(96, 16, 150, 112);
    g.fillStyle = "#77736a"; g.fillRect(168, 16, 5, 112); g.fillRect(92, 12, 158, 5); g.fillStyle = "#6f8f8d"; g.fillRect(104, 24, 56, 60);
  });
  // The pool: water with four lane lines, along its long side
  const poolTex = canvas(128, 256, (g) => {
    g.fillStyle = "#4fb4e2"; g.fillRect(0, 0, 128, 256);
    for (let i = 0; i < 160; i++) { g.fillStyle = "rgba(255,255,255,0.10)"; g.fillRect(rnd(i) * 128, rnd(i + 0.4) * 256, 7, 2); }
    g.fillStyle = "#1f4f8c"; for (let k = 0; k < 4; k++) { g.fillRect(24 + k * 26, 16, 3, 224); g.fillRect(20 + k * 26, 16, 11, 3); g.fillRect(20 + k * 26, 238, 11, 3); }
  });
  // The tennis court with its lines, and the pickleball lines in pale blue
  const courtTex = canvas(512, 256, (g) => {
    g.fillStyle = "#6f9f86"; g.fillRect(0, 0, 512, 256); g.strokeStyle = "#e8ece4"; g.lineWidth = 3;
    g.strokeRect(5, 5, 502, 246); g.strokeRect(5, 36, 502, 184); g.beginPath(); g.moveTo(118, 36); g.lineTo(118, 220); g.moveTo(394, 36); g.lineTo(394, 220); g.moveTo(118, 128); g.lineTo(394, 128); g.stroke();
    g.strokeStyle = "#a9d3e6"; g.lineWidth = 2; for (const x of [52, 328]) { g.strokeRect(x, 62, 132, 132); g.strokeRect(x, 62, 44, 132); g.strokeRect(x + 88, 62, 44, 132); }
  });
  // Plaza pavers: warm pink-tan slabs (4 m)
  const paverTex = canvas(256, 256, (g) => {
    for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) { const v = rnd(i * 8 + j) * 14; g.fillStyle = "rgb(" + (188 + v | 0) + "," + (163 + v | 0) + "," + (142 + v | 0) + ")"; g.fillRect(i * 32, j * 32, 31, 31); }
  });
  // The penthouse roof: gray, ribbed, streaked
  const greyRoofTex = canvas(256, 256, (g) => {
    g.fillStyle = "#8b8a85"; g.fillRect(0, 0, 256, 256);
    for (let j = 0; j < 32; j++) { g.fillStyle = "rgba(40,40,38," + (0.05 + 0.12 * rnd(j)) + ")"; g.fillRect(0, j * 8, 256, 3); }
    for (let i = 0; i < 30; i++) { g.fillStyle = "rgba(225,222,212,0.12)"; g.fillRect(rnd(i) * 256, rnd(i + 0.5) * 256, 40, 3); }
  });

  // ---- Materials: one a look, all matte
  const std = (color, o = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.9, metalness: 0, ...o });
  const M = {
    wall: std("#ffffff", { map: wallTex }), glass: std("#ffffff", { map: glassTex, roughness: 0.55, metalness: 0.1 }),
    recess: std("#ffffff", { map: recessTex }), trim: std("#f0eee8"), dark: std("#2f383b", { roughness: 0.6 }),
    roof: std("#dcdad3"), grey: std("#ffffff", { map: greyRoofTex }), well: std("#544f49"), unit: std("#d3d9dc", { roughness: 0.7 }),
    pool: std("#ffffff", { map: poolTex, roughness: 0.5 }), tan: std("#d8c7a6"), cushion: std("#9fb0b4"),
    skylight: std("#4f6b70", { roughness: 0.55, metalness: 0.1 }), asphalt: std("#6d6d6c"), paver: std("#ffffff", { map: paverTex }),
    slab: std("#c9c2b2"), court: std("#ffffff", { map: courtTex }), grass: std("#6f8a4c"), soil: std("#7d6a4d"),
    shrub: std("#4e6b38"), leaf: std("#5c7d40"), leaf2: std("#6d8b48"), bark: std("#6b5a48"), metal: std("#50565a", { roughness: 0.7, metalness: 0.2 }),
  };

  // ---- Geometry, gathered in one list of triangles a material
  const G = Object.fromEntries(Object.keys(M).map((k) => [k, { p: [], n: [], u: [] }]));
  // One triangle with its flat normal
  const tri = (m, a, b, c, ua = [0, 0], ub = [0, 0], uc = [0, 0]) => {
    const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2], vx = c[0] - a[0], vy = c[1] - a[1], vz = c[2] - a[2];
    let nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx; const l = Math.hypot(nx, ny, nz) || 1; nx /= l; ny /= l; nz /= l;
    const g = G[m]; g.p.push(...a, ...b, ...c); g.n.push(nx, ny, nz, nx, ny, nz, nx, ny, nz); g.u.push(...ua, ...ub, ...uc);
  };
  const quad = (m, a, b, c, d, uv = [[0, 0], [1, 0], [1, 1], [0, 1]]) => { tri(m, a, b, c, uv[0], uv[1], uv[2]); tri(m, a, c, d, uv[0], uv[2], uv[3]); };
  // A wall from (ax, az) to (bx, bz), facing (-dz, dx), with texture coordinates u0-u1 and v0-v1
  const wall = (m, ax, az, bx, bz, y0, y1, u0 = 0, u1 = 1, v0 = 0, v1 = 1) =>
    quad(m, [ax, y0, az], [bx, y0, bz], [bx, y1, bz], [ax, y1, az], [[u0, v0], [u1, v0], [u1, v1], [u0, v1]]);
  // A flat polygon at height y facing up (or down), its texture repeating every s metres
  const flat = (m, ring, y, { holes = [], s = 4, down = false } = {}) => {
    const v = (r) => r.map(([x, z]) => new THREE.Vector2(x, z)), all = [ring, ...holes].flat();
    for (const f of THREE.ShapeUtils.triangulateShape(v(ring), holes.map(v))) {
      let [a, b, c] = f.map((i) => all[i]);
      const up = (b[1] - a[1]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[1] - a[1]) > 0;
      if (up === down) [b, c] = [c, b];
      tri(m, [a[0], y, a[1]], [b[0], y, b[1]], [c[0], y, c[1]], [a[0] / s, -a[1] / s], [b[0] / s, -b[1] / s], [c[0] / s, -c[1] / s]);
    }
  };
  // Is the ring in the outline's order (outside = (-dz, dx))? Turn it round if not
  const ordered = (r) => { let a = 0; r.forEach(([x, z], i) => { const [p, q] = r[(i + 1) % r.length]; a += x * q - p * z; }); return a < 0 ? r : [...r].reverse(); };
  // A solid from a ring: sides y0 to y1 and a top (and a bottom when it hangs)
  const solid = (m, ring, y0, y1, { top = m, bottom = false, s = 4 } = {}) => {
    const r = ordered(ring);
    r.forEach(([x, z], i) => { const [p, q] = r[(i + 1) % r.length], L = Math.hypot(p - x, q - z); wall(m, x, z, p, q, y0, y1, 0, L / 8, y0 / 22.8, y1 / 22.8); });
    flat(top, r, y1, { s }); if (bottom) flat(m, r, y0, { down: true });
  };
  const rect = (x0, z0, x1, z1) => [[x0, z0], [x1, z0], [x1, z1], [x0, z1]];
  const chamfered = (x0, z0, x1, z1, c) => [[x0 + c, z0], [x1 - c, z0], [x1, z0 + c], [x1, z1 - c], [x1 - c, z1], [x0 + c, z1], [x0, z1 - c], [x0, z0 + c]];
  const box = (m, x0, y0, z0, x1, y1, z1, o) => solid(m, rect(x0, z0, x1, z1), y0, y1, { bottom: y0 > 0.5, ...o });
  const ellipse = (cx, cz, rx, rz, a0 = 0, a1 = Math.PI * 2, n = 48) => Array.from({ length: n + 1 }, (_, i) => { const a = a0 + (a1 - a0) * i / n; return [cx + rx * Math.cos(a), cz + rz * Math.sin(a)]; });
  // A low wall of width w along an open line of points
  const curb = (m, line, w, y0, y1) => {
    const L = line.map((p, i) => { const a = line[Math.max(0, i - 1)], b = line[Math.min(line.length - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [p, [-(b[1] - a[1]) / l * w / 2, (b[0] - a[0]) / l * w / 2]]; });
    solid(m, [...L.map(([p, n]) => [p[0] + n[0], p[1] + n[1]]), ...L.reverse().map(([p, n]) => [p[0] - n[0], p[1] - n[1]])], y0, y1);
  };

  // ---- The tower
  const segs = outline(), n = segs.length;
  const normal = (s) => { const dx = s[2] - s[0], dz = s[3] - s[1], l = Math.hypot(dx, dz); return [-dz / l, dx / l]; };
  const N = segs.map(normal);
  // The outline moved in by d metres, corner i (the start of segment i) mitred between its two sides
  const inset = (d) => segs.map((s, i) => {
    const a = N[(i + n - 1) % n], b = N[i], k = Math.max(0.35, 1 + a[0] * b[0] + a[1] * b[1]);
    return [s[0] - (a[0] + b[0]) / k * d, s[1] - (a[1] + b[1]) / k * d];
  });
  // Part of a hollow wall: segment i, its outside at the outline and its inside at ring, y0 to y1, all six faces
  const panel = (m, i, ring, y0, y1) => {
    const s = segs[i], a = ring[i], b = ring[(i + 1) % n], L = Math.hypot(s[2] - s[0], s[3] - s[1]);
    wall(m, s[0], s[1], s[2], s[3], y0, y1, 0, L / 8, y0 / 22.8, y1 / 22.8); wall(m, b[0], b[1], a[0], a[1], y0, y1, 0, L / 8, y0 / 22.8, y1 / 22.8);
    quad(m, [s[0], y1, s[1]], [s[2], y1, s[3]], [b[0], y1, b[1]], [a[0], y1, a[1]]); quad(m, [a[0], y0, a[1]], [b[0], y0, b[1]], [s[2], y0, s[3]], [s[0], y0, s[1]]);
  };
  // The open ends of a panel, where it meets an opening
  const ends = (m, i, ring, y0, y1) => {
    const s = segs[i], a = ring[i], b = ring[(i + 1) % n];
    wall(m, a[0], a[1], s[0], s[1], y0, y1); wall(m, s[2], s[3], b[0], b[1], y0, y1);
  };
  const core = inset(1.0), thin = inset(0.45), PIER = 24.97 - 1.55;   // PIER: the x of the balconies' back wall
  let strip = 0, run = 0;
  segs.forEach((s, i) => {
    const [ax, az, bx, bz, k] = s, L = Math.hypot(bx - ax, bz - az), prev = segs[(i + n - 1) % n][4];
    // Ground floor: dark glass 1 m behind white piers, then a deep white band
    wall("dark", core[i][0], core[i][1], ...core[(i + 1) % n], 0, Y_BASE);
    if (k === "w" && L > 0.9) { panel("wall", i, core, 0, Y_BASE); ends("wall", i, core, 0, Y_BASE); }
    wall("wall", ax, az, bx, bz, Y_BASE, Y_GLASS, 0, L / 8, 0.05, 0.1);
    // The shaft
    if (k === "g") {
      if (prev !== "g") { strip += 3; run = 0; }
      const u = strip / 8 + run / 21.6; run += L;                     // 2.7 m of glass is one strip of the texture
      wall("glass", ax, az, bx, bz, Y_GLASS, Y_SHAFT, u, u + L / 21.6, (strip % 16) / 16, (strip % 16 + FLOORS) / 16);
    } else if (k === "b") {
      // A stack of balconies: back and side walls, then a slab and a solid parapet each floor
      const lo = Math.min(az, bz), hi = Math.max(az, bz);
      wall("recess", PIER, hi, PIER, lo, Y_GLASS, Y_SHAFT, az > 0 ? 0 : 1, az > 0 ? 1 : 0, 0, FLOORS);
      wall("wall", ax, hi, PIER, hi, Y_GLASS, Y_SHAFT, 0, 0.2, 0, FLOORS / 8); wall("wall", PIER, lo, ax, lo, Y_GLASS, Y_SHAFT, 0, 0.2, 0, FLOORS / 8);
      quad("wall", [PIER, Y_SHAFT, lo], [ax, Y_SHAFT, lo], [ax, Y_SHAFT, hi], [PIER, Y_SHAFT, hi]);
      for (let f = 0; f < FLOORS; f++) {
        const y = Y_GLASS + f * FH;
        box("trim", PIER, y - 0.1, lo + 0.03, ax - 0.2, y + 0.1, hi - 0.03);
        box("trim", ax - 0.2, y - 0.25, lo + 0.03, ax + 0.06, y + 1.05, hi - 0.03);
      }
    } else wall("wall", ax, az, bx, bz, Y_GLASS, Y_SHAFT, 0, L / 8, Y_GLASS / 22.8, Y_SHAFT / 22.8);
    // The top story: white bands with windows between them in the west, open frames in the east
    const open = (ax + bx) / 2 > X_OPEN, gap = k === "g" || k === "b";
    panel("wall", i, thin, Y_SHAFT, Y_SILL); panel("wall", i, thin, Y_HEAD, Y_PARAPET);
    if (!gap) { panel("wall", i, thin, Y_SILL, Y_HEAD); if (open) ends("wall", i, thin, Y_SILL, Y_HEAD); }
    else if (!open) wall("glass", ...thin[i], ...thin[(i + 1) % n], Y_SILL, Y_HEAD, 0.004 + (i % 8) / 8, (i % 8) / 8 + 0.12, 0.13, 0.182);
  });
  flat("trim", segs.map((s) => [s[0], s[1]]), Y_BASE, { down: true });   // the soffit over the ground floor

  // ---- The roof
  const inner = inset(0.4), west = inner.filter((p) => p[0] < X_OPEN), east = inner.filter((p) => p[0] >= X_OPEN);
  // The outline starts at the south-west, so the east part is one run of it and the west part wraps round its start
  const k0 = inner.findIndex((p) => p[0] >= X_OPEN), k1 = inner.length - [...inner].reverse().findIndex((p) => p[0] >= X_OPEN);
  const zS = inner[k0][1], zN = inner[k1 - 1][1];
  const westRing = [...inner.slice(0, k0), [X_OPEN, zS], [X_OPEN, zN], ...inner.slice(k1)];
  const eastRing = [[X_OPEN, zN], [X_OPEN, zS], ...inner.slice(k0, k1)];
  flat("roof", westRing, Y_ROOF); flat("roof", eastRing, Y_POOL);
  wall("wall", X_OPEN, zS, X_OPEN, zN, Y_POOL, Y_ROOF + 1.05, 0, 3, 0, 0.2); wall("wall", X_OPEN - 0.25, zN, X_OPEN - 0.25, zS, Y_ROOF, Y_ROOF + 1.05, 0, 3, 0, 0.05);
  quad("trim", [X_OPEN - 0.25, Y_ROOF + 1.05, zN], [X_OPEN - 0.25, Y_ROOF + 1.05, zS], [X_OPEN, Y_ROOF + 1.05, zS], [X_OPEN, Y_ROOF + 1.05, zN]);
  // Two flights of stairs from the sun deck down to the pool deck, north and south of the east well
  for (const [z0, z1] of [[-9.6, -7.0], [7.0, 9.6]]) {
    for (let i = 0; i < 12; i++) box("tan", X_OPEN + 0.02 + i * 0.27, Y_POOL + 0.02, z0, X_OPEN + 0.02 + (i + 1) * 0.27, Y_ROOF - i * 0.33, z1);
    for (const z of [z0 - 0.2, z1]) for (let i = 0; i < 4; i++) box("trim", X_OPEN + 0.03 + i * 0.81, Y_POOL + 0.03, z, X_OPEN + 0.03 + (i + 1) * 0.81, Y_ROOF + 0.9 - i * 1.0, z + 0.2);
  }
  // The pool, in its tan border
  {
    const [x0, z0, x1, z1] = [12.7, -6.8, 19.6, 6.0], y = Y_POOL + 0.08;
    flat("tan", rect(x0 - 1.0, z0 - 1.0, x1 + 1.0, z1 + 1.0), Y_POOL + 0.06);
    for (const r of [rect(x0 - 0.3, z0 - 0.3, x1 + 0.3, z0), rect(x0 - 0.3, z1, x1 + 0.3, z1 + 0.3), rect(x0 - 0.3, z0, x0, z1), rect(x1, z0, x1 + 0.3, z1)]) solid("trim", r, Y_POOL + 0.05, Y_POOL + 0.24);
    quad("pool", [x0, y + 0.06, z1], [x1, y + 0.06, z1], [x1, y + 0.06, z0], [x0, y + 0.06, z0]);
  }
  // Loungers: a tan frame and a gray cushion with a raised head, facing dir along x or z
  const lounger = (x, z, y, alongX) => {
    const [a, b] = alongX ? [0.95, 0.33] : [0.33, 0.95];
    box("tan", x - a, y + 0.02, z - b, x + a, y + 0.3, z + b); box("cushion", x - a + 0.06, y + 0.3, z - b + 0.06, x + a - 0.06, y + 0.4, z + b - 0.06);
    if (alongX) box("cushion", x + a - 0.6, y + 0.4, z - b + 0.06, x + a - 0.06, y + 0.7, z + b - 0.06); else box("cushion", x - a + 0.06, y + 0.4, z - b + 0.06, x + a - 0.06, y + 0.7, z - b + 0.6);
  };
  for (let i = 0; i < 5; i++) { lounger(14.2 + i * 1.25, -9.6, Y_POOL, false); lounger(14.2 + i * 1.25, 9.3, Y_POOL, false); }
  for (const z of [-7, -5.7, -4.4, -3.1, 3.2, 4.5, 5.8, 7.1]) lounger(22.6, z, Y_POOL, true);
  for (let i = 0; i < 6; i++) lounger(-13.6, -4.2 + i * 1.4, Y_ROOF, true);
  for (let i = 0; i < 4; i++) lounger(-10.2 + i * 1.3, 8.0, Y_ROOF, false);
  // Planters in the pool deck's corners and along the south parapet
  for (const [x, z] of [[23.0, 9.9], [23.0, -9.5], [10.2, 10.7], [-21.8, 9.6], [-21.8, -9.2]]) { const y = x > X_OPEN ? Y_POOL : Y_ROOF; box("slab", x - 0.45, y + 0.02, z - 0.45, x + 0.45, y + 0.6, z + 0.45); blob("shrub", x, y + 0.95, z, 0.6, 0.55, x); }
  // The penthouse, with a parapet round its gray roof, and the stepped shoulders of the two mechanical wells
  {
    const hollow = (ring, c, y0, y1, floorMat, yf, x0, z0, x1, z1) => {
      const r = ordered(ring), q = ordered(chamfered(x0 + 0.3, z0 + 0.3, x1 - 0.3, z1 - 0.3, c));
      solidSides("wall", r, y0, y1); solidSides("wall", [...q].reverse(), yf, y1);
      flat("trim", r, y1, { holes: [q] }); flat(floorMat, q, yf, { s: 8 });
    };
    const solidSides = (m, r, y0, y1) => r.forEach(([x, z], i) => { const [p, q] = r[(i + 1) % r.length]; wall(m, x, z, p, q, y0, y1, 0, Math.hypot(p - x, q - z) / 8, y0 / 22.8, y1 / 22.8); });
    const P = [-4.6, -9.0, 5.4, 8.7];
    hollow(chamfered(...P, 0.9), 0.8, Y_ROOF, Y_TOP, "grey", Y_TOP - 0.35, ...P);
    // West well: the cooling tower with two fans
    const A = [-11.6, -5.2, -4.55, 5.4]; hollow(chamfered(A[0], A[1], A[2] + 1, A[3], 0.9).map(([x, z]) => [Math.min(x, -4.55), z]), 0.8, Y_ROOF, 167.5, "well", Y_ROOF + 0.4, ...A);
    box("unit", -10.0, Y_ROOF + 0.5, -2.7, -6.2, 166.0, 3.0);
    for (const z of [-1.25, 1.55]) {
      solid("metal", ellipse(-8.1, z, 1.25, 1.25, 0, Math.PI * 2, 20).slice(0, -1), 166.0, 166.35, { top: "well" });
      box("unit", -9.3, 166.4, z - 0.1, -6.9, 166.46, z + 0.1); box("unit", -8.2, 166.47, z - 1.2, -8.0, 166.53, z + 1.2);
    }
    // East well: a boxed unit under a hatch, on the pool deck's side
    const B = [5.35, -5.2, 11.4, 4.9]; hollow(chamfered(B[0] - 1, B[1], B[2], B[3], 0.9).map(([x, z]) => [Math.max(x, 5.35), z]), 0.8, Y_POOL, 169.0, "well", Y_ROOF + 0.4, ...B);
    box("unit", 7.2, Y_ROOF + 0.5, -2.9, 10.0, 165.6, 2.6);
    // On the penthouse roof: a round tank cap, vents, hatches and the flagpole-like antenna the aerials show
    const y = Y_TOP - 0.33;
    solid("trim", ellipse(0.3, -7.6, 0.85, 0.85, 0, Math.PI * 2, 18).slice(0, -1), y, y + 0.7);
    box("unit", 2.7, y, -6.7, 3.9, y + 0.9, -5.4); box("unit", 3.1, y, -8.2, 4.1, y + 0.5, -7.3); box("metal", 3.9, y, -4.0, 4.5, y + 1.2, -3.4);
    for (let i = 0; i < 4; i++) box("metal", -4.0, y, -7.9 + i * 0.75, -3.3, y + 0.55, -7.4 + i * 0.75);
    box("slab", 0.0, y, 3.9, 0.9, y + 0.12, 4.8); box("slab", 0.0, y, -0.6, 0.9, y + 0.12, 0.3); box("metal", 0.4, y + 0.12, -0.2, 0.5, y + 3.6, -0.1);
  }

  // ---- The west canopy: white columns and edge beam, and seven glazed pyramids; the front doors are behind it
  {
    const x0 = -27.6, x1 = -25.05, z0 = -9.0, z1 = 11.4, y0 = 4.0, y1 = 4.9, c = 0.8;
    const ring = [[x1, z0], [x0 + c, z0], [x0, z0 + c], [x0, z1 - c], [x0 + c, z1], [x1, z1]];
    solid("trim", ring, y0, y1, { bottom: true });
    const p = (z1 - z0 - 1.4) / 7;
    for (let i = 0; i <= 7; i++) box("trim", x0 + 0.15, 0, z0 + 0.7 + i * p - 0.2, x0 + 0.6, y0, z0 + 0.7 + i * p + 0.2);
    for (let i = 0; i < 7; i++) {
      const a = z0 + 0.7 + i * p + 0.12, b = a + p - 0.24, l = x0 + 0.35, r = x1 - 0.1, mx = (l + r) / 2, mz = (a + b) / 2, y = y1 + 0.03, t = [mx, y1 + 0.85, mz];
      for (const [q, s] of [[[l, y, b], [r, y, b]], [[r, y, b], [r, y, a]], [[r, y, a], [l, y, a]], [[l, y, a], [l, y, b]]]) tri("skylight", q, s, t);
      // Ribs along the pyramid's four edges
      for (const [cx, cz] of [[l, a], [r, a], [r, b], [l, b]]) { const w = 0.05; quad("trim", [cx - w, y + 0.05, cz], [cx + w, y + 0.05, cz], [mx + w, t[1] + 0.05, mz], [mx - w, t[1] + 0.05, mz]); quad("trim", [cx + w, y + 0.05, cz], [cx - w, y + 0.05, cz], [mx - w, t[1] + 0.05, mz], [mx + w, t[1] + 0.05, mz]); }
    }
    // The doors: a glazed vestibule in tan metal frames, under the canopy's middle
    box("dark", -25.35, 0, -2.0, -24.2, 3.0, 3.1);
    for (const z of [-2.0, -0.75, 0.5, 1.75, 3.0]) box("tan", -25.45, 0.12, z - 0.05, -25.36, 3.0, z + 0.05);
    box("tan", -25.45, 3.01, -2.1, -24.9, 3.25, 3.15);
  }

  // ---- The ground: the turning court, the plaza and their edges
  // Rounded blobs for trees and shrubs: a lumpy icosahedron
  function blob(m, x, y, z, r, h, seed) {
    const g = new THREE.IcosahedronGeometry(1, 1).toNonIndexed(), a = g.attributes.position;
    const at = (i) => { const p = [a.getX(i), a.getY(i), a.getZ(i)], k = 0.86 + 0.26 * rnd(Math.round(p[0] * 50) * 3.1 + Math.round(p[1] * 50) * 7.7 + Math.round(p[2] * 50) * 1.3 + seed); return [x + p[0] * r * k, y + p[1] * h * k, z + p[2] * r * k]; };
    for (let i = 0; i < a.count; i += 3) tri(m, at(i), at(i + 1), at(i + 2));
    g.dispose();
  }
  const tree = (x, z, r, h, seed) => {
    box("bark", x - 0.13, 0.1, z - 0.13, x + 0.13, h * 0.5, z + 0.13);
    const m = rnd(seed) > 0.5 ? "leaf" : "leaf2";
    blob(m, x, h * 0.62, z, r, h * 0.36, seed); blob(m === "leaf" ? "leaf2" : "leaf", x + r * 0.35, h * 0.76, z - r * 0.3, r * 0.6, h * 0.24, seed + 3);
  };
  // Paving: the court in asphalt with concrete walks, the garage ramp's lane north of the tower, the plaza in pavers
  solid("slab", rect(-52, -15.6, -24.0, 1.2), 0, 0.06);
  solid("asphalt", [[-51.9, -10.6], [-43.2, -10.6], [-40.6, -13.2], [-35, -13.2], [-33.2, -11.6], [-29.4, -11.6], [-29.4, -0.6], [-45.2, -0.6], [-46.2, -1.6], [-51.9, -1.6]], 0.02, 0.12);
  solid("asphalt", [[-23.9, -15.7], [9.2, -16.5], [9.2, -13.4], [-23.9, -13.2]], 0, 0.06);
  const plaza = [[-26.9, 11.6], [-24.3, 11.6], [-24.3, 10], [23, 10], [23, -10], [10, -10], [10, -16.6], [28.9, -17.0], [27.6, 50.3], [-26.9, 50.7]];
  solid("slab", plaza, 0, 0.05, { top: "paver" });
  // The plaza's parapet, over the drop to the ramps and lower streets
  for (const l of [[[-24.0, -15.9], [29.1, -17.1]], [[29.1, -17.1], [27.8, 50.4]], [[27.8, 50.6], [-27, 51.0]]]) curb("slab", l, 0.4, 0, 1.1);
  curb("slab", [[-26.9, 22], [-26.9, 50.9]], 0.3, 0, 0.7);
  // The octagon planter in the turning court, and the court's two corner beds
  solid("slab", ellipse(-38.4, -5.4, 2.9, 2.9, Math.PI / 8, Math.PI * 2.125, 8).slice(0, -1), 0.05, 0.55, { top: "soil" });
  for (let i = 0; i < 6; i++) blob("shrub", -38.4 + 1.5 * Math.cos(i * 1.047), 0.8, -5.4 + 1.5 * Math.sin(i * 1.047), 0.75, 0.5, i);
  tree(-38.4, -5.4, 1.5, 5.0, 91);
  for (const [x0, z0, x1, z1] of [[-51.4, -14.9, -43.2, -11.3], [-34.2, -15.2, -28.5, -12.6]]) { solid("slab", rect(x0, z0, x1, z1), 0.03, 0.4, { top: "grass" }); for (let x = x0 + 0.9; x < x1 - 0.5; x += 1.35) blob("shrub", x, 0.65, (z0 + z1) / 2 + rnd(x) - 0.5, 0.75, 0.5, x); }
  // The oval: a planted ring inside a white curb, the fenced court pad in it, and the walk outside
  const CX = 0.5, CZ = 31.6, RX = 22.8, RZ = 15.4;
  const oval = ellipse(CX, CZ, RX, RZ, -0.72, Math.PI + 0.72, 56);
  solid("grass", oval, 0.02, 0.18);
  const pad = rect(-17.9, 22.1, 19.0, 40.6);
  solid("slab", pad, 0.05, 0.26);
  quad("court", [-11.4, 0.32, 37.2], [12.4, 0.32, 37.2], [12.4, 0.32, 25.9], [-11.4, 0.32, 25.9]);
  curb("trim", ellipse(CX, CZ, RX + 0.15, RZ + 0.15, -0.72, Math.PI + 0.72, 56), 0.3, 0, 0.5);
  // The net, and the fence: posts with top and middle rails
  box("trim", 0.47, 0.3, 26.0, 0.53, 1.3, 37.1);
  for (let x = -17.9; x < 19.1; x += 3.69) for (const z of [22.1, 40.6]) box("metal", x - 0.04, 0.2, z - 0.04, x + 0.04, 3.2, z + 0.04);
  for (let z = 25.18; z < 40; z += 3.08) for (const x of [-17.9, 19.0]) box("metal", x - 0.04, 0.2, z - 0.04, x + 0.04, 3.2, z + 0.04);
  for (const y of [1.6, 3.2]) { for (const z of [22.1, 40.6]) box("metal", -17.85, y, z - 0.025, 18.95, y + 0.05, z + 0.025); for (const x of [-17.9, 19.0]) box("metal", x - 0.025, y + 0.06, 22.1, x + 0.025, y + 0.11, 40.6); }
  // The two half-moon beds beside the plaza's middle
  for (const [cx, w] of [[-11.6, 5.8], [14.0, 4.9]]) { solid("trim", [...ellipse(cx, 21.7, w, 4.0, Math.PI, Math.PI * 2, 18)], 0.03, 0.6, { top: "grass" }); for (let i = -3; i <= 3; i++) blob("shrub", cx + i * w * 0.24, 0.85, 20.6 - 0.8 * rnd(i + cx), 0.75, 0.55, i + cx); }
  // Planting south of the oval walk, on both corners, and along the east parapet
  const corner = (sx, xe) => { const a = ellipse(CX, CZ, RX + 3.3, RZ + 2.6, 0.42, Math.PI / 2, 20).map(([x, z]) => [CX + sx * (x - CX), z]).filter(([x]) => Math.abs(x) < Math.abs(xe) - 0.2); solid("grass", [...a, [CX, 50.1], [xe, 50.1], [xe, a[0][1]]], 0.03, 0.2); };
  corner(1, 27.2); corner(-1, -26.4);
  for (let i = 0; i < 12; i++) blob("shrub", -24.8 + i * 1.55, 0.6, 48.9 - 0.4 * rnd(i), 0.85, 0.6, i + 40);
  for (let i = 0; i < 6; i++) blob("shrub", 17.5 + i * 1.6, 0.6, 48.7 - rnd(i + 9), 0.85, 0.6, i + 60);
  // The curved garden wall and beds round the tower's north-east corner
  curb("trim", [...ellipse(20.2, -8.0, 7.4, 7.2, -Math.PI * 0.86, 0, 18), [27.4, 0]], 0.25, 0, 0.7);
  solid("grass", [[27.9, -15], [28.6, -15], [28.4, 6], [27.75, 6]], 0.03, 0.35);
  for (let i = 0; i < 12; i++) blob("shrub", 28.2 - i * 0.02, 0.65, -14 + i * 1.65, 0.5, 0.55, i + 80);
  for (const [x, z] of [[11.4, -15.2], [13.4, -15.4], [25.6, -15.2]]) blob("shrub", x, 0.8, z, 1.1, 0.8, x);
  // Trees, where the 2021 aerial shows their crowns
  [[-19.2, 28.2, 3.4, 8], [-18.7, 34.6, 3, 7.5], [-21.0, 43.2, 3.8, 9], [-12.9, 43.2, 3.6, 8.5], [-5.5, 43.6, 3.3, 8], [6.4, 43.4, 3.4, 8.5], [13.7, 42.2, 3.3, 8], [20.4, 38.4, 3.2, 8], [21.4, 30.8, 3.4, 8.5], [20.0, 25.4, 2.8, 7.5], [12.8, 20.2, 2.8, 7], [-14.0, 20.4, 1.6, 4.5], [0.2, 48.7, 2.2, 6], [23.4, 47.2, 2.0, 5.5]]
    .forEach(([x, z, r, h], i) => tree(x, z, r, h, i * 7 + 1));
  // Benches and lamps on the plaza (the aerials show both; their shapes are assumed)
  for (let i = 0; i < 5; i++) box("tan", -3.4 + i * 1.8, 0.08, 20.2, -2.0 + i * 1.8, 0.5, 20.7);
  for (const [x, z] of [[-19.4, 15.6], [-6, 15.4], [4.4, 15.4], [20.8, 16.4], [-24.6, 34], [25.4, 34], [-31.0, -12.2], [-46.5, -0.2]]) { box("metal", x - 0.06, 0.05, z - 0.06, x + 0.06, 3.6, z + 0.06); box("trim", x - 0.2, 3.6, z - 0.2, x + 0.2, 4.0, z + 0.2); }

  // ---- One mesh a material
  let triangles = 0;
  for (const [k, g] of Object.entries(G)) {
    if (!g.p.length) continue;
    const b = new THREE.BufferGeometry();
    b.setAttribute("position", new THREE.Float32BufferAttribute(g.p, 3)); b.setAttribute("normal", new THREE.Float32BufferAttribute(g.n, 3)); b.setAttribute("uv", new THREE.Float32BufferAttribute(g.u, 2));
    const m = new THREE.Mesh(b, M[k]); m.name = "the-parkshore-" + k; m.castShadow = m.receiveShadow = true; group.add(m); triangles += g.p.length / 9;
  }
  const [ox, oz] = toLocal(THE_PARKSHORE_CENTRE, origin);
  group.position.set(ox, 0, oz);
  group.userData.counts = { triangles, materials: group.children.length };
  return group;
}
