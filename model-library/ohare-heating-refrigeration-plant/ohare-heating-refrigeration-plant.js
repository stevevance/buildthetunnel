/*
 * The Heating and Refrigeration (H&R) Plant at Chicago O'Hare International Airport, as it stands in 2025: the black steel
 * and glass H&R Building (CDA building 450) and its three cooling towers (North 460, South 456, East 457).
 *
 * Naess & Murphy (later C.F. Murphy Associates; chief designer Stanislaw Z. Gladych, project manager Carter Manny Jr.),
 * 1962. The north addition (C.F. Murphy Associates with John Dolio & Associates) was completed in 1974; the west addition,
 * which rebuilt the original front 21 m farther west, in 1987. Cooling towers: South 1994, North 2006-2007, East 2014.
 *
 * What it draws
 *   - All four walls of the building in glass: 62 x 18 modules, five panes high, in tinted transparent glass, with the exposed
 *     columns in front, slimmer mullions between, and the lower beam floating past the concrete foundation.
 *   - Behind the glass, simply: the slab, the aisle's H columns, the two-story office core, eight high-temperature water
 *     generators, nine chillers with their pumps, and the red, green and magenta mains.
 *   - The white roof with its walkway pads, skylights, air handlers, penthouse, two large and six smaller stacks, small pipes.
 *   - The entrance and its terrace, two loading docks and three small platforms.
 *   - The towers: fans, fan rings, louvers, corrugated or concrete walls, stair towers, magenta pipes, lamp posts.
 *
 * Where the numbers come from (sources: ohare-heating-refrigeration-plant.md)
 *   - Outlines: OpenStreetMap ways 163500120, 163500125, 163500135, 163500136 and 1473994740 (the north loading dock).
 *   - Measured, 2022 LiDAR: roof 13.9 m; penthouse, skylight and unit places and heights; stack tops 24.4 m; the towers'
 *     decks (9.0, 12.2, 7.9 m) and fan ring tops (10.4, 13.9, 9.5 m); the north dock 1.3 m.
 *   - Measured, 2025 county aerial: fans, pipes, walkway pads, stairs, the size of the stacks.
 *   - Scaled from the City's floor plan in the FAA's 2022 environmental assessment: the 2.59 m module, the 7.76 m bays, the
 *     generators, chillers, core, partitions, docks and entrance.
 *   - Photos (assessment, 2019; Warren LeMay, 2025): five rows of panes, colors, louvers, stair towers.
 *   - Assumed: the machines' heights and the pipes' runs indoors, the end walls' column spacing, railing and lamp details.
 *
 * Coordinates: local meters, x east, y up, z south, about OHARE_HR_PLANT_CENTRE; any origin works. y = 0 is the grade around
 * the plant, 199.5 m NAVD88 (2022 LiDAR), the same rule as the finished neighbors, each of which puts its own site's grade
 * on the map's flat ground (Terminal 2's and 3's aprons, 199.0-199.2 m; the Hilton's grade, 197.6 m).
 */
export const OHARE_HR_PLANT_CENTRE = [-87.898415, 41.979195];
// [west, south, east, north]
export const OHARE_HR_PLANT_BBOX = [-87.898736, 41.978442, -87.897199, 41.980083];

const LON0 = -87.898415, LAT0 = 41.979195;
const KZ = 111070;

/* OpenStreetMap's outlines, in local meters from the center: the building, the three towers and the north loading dock */
const OSM_RINGS = {
  163500120: [[-22.86, 80.59], [-23.31, -80.27], [23.49, -80.4], [23.94, 80.46]],
  163500125: [[77.2, -52.0], [67.26, -51.94], [67.24, -55.73], [66.96, -97.91], [76.9, -97.97]],
  163500135: [[61.61, 50.31], [47.46, 50.27], [47.62, -5.2], [61.78, -5.15]],
  163500136: [[99.57, 43.57], [88.37, 43.61], [88.22, -14.52], [93.82, -14.53], [93.8, -19.98], [99.41, -19.99]],
  1473994740: [[23.63, -31.39], [28.41, -31.41], [28.45, -16.01], [23.67, -15.98]],
};

// The building's plain rectangle (OpenStreetMap's is within 0.3 m of it)
const B = { x0: -23.1, x1: 23.7, z0: -80.35, z1: 80.5 };
const NX = 18, NZ = 62;                                  // window modules on the short and long sides
const BASE = 0.75, SILL = 1.25, HEAD = 13.2, ROOF = 13.86, TOP = 13.98, ROWS = 5;
const zAt = (i) => B.z0 + ((B.z1 - B.z0) * i) / NZ;      // the i-th mullion line from the north
const xAt = (i) => B.x0 + ((B.x1 - B.x0) * i) / NX;      // the i-th mullion line from the west

// How far the group moves for another origin
function shift(origin) {
  return [(LON0 - origin[0]) * 111320 * Math.cos(origin[1] * Math.PI / 180), (origin[1] - LAT0) * KZ];
}

// A small repeatable variation, 0 to 1
const vary = (n) => { const s = Math.sin(n * 127.1 + 11.7) * 43758.5453; return s - Math.floor(s); };

export function buildOhareHeatingRefrigerationPlant({ THREE, origin = OHARE_HR_PLANT_CENTRE, interior = true } = {}) {
  const group = new THREE.Group();
  group.name = 'ohare-heating-refrigeration-plant';
  const [ox, oz] = shift(origin);
  group.position.set(ox, 0, oz);

  // ---- Materials (matte: roughness >= 0.5, metalness <= 0.2) ----
  const M = {};
  const mat = (name, color, extra = {}) => {
    M[name] = new THREE.MeshStandardMaterial({ color, roughness: 0.8, metalness: 0.05, ...extra });
    M[name].name = name;
  };
  mat('black steel', '#30363b', { roughness: 0.7 });
  mat('tinted glass', '#ffffff', { roughness: 0.5, transparent: true, opacity: 0.72, vertexColors: true, side: THREE.DoubleSide, depthWrite: false });
  mat('black panel', '#191c1f');
  mat('white roof', '#e6e5df');
  mat('walkway pad', '#bdb4a3');
  mat('skylight', '#33383b');
  mat('roof unit', '#6f787b');
  mat('concrete', '#a89f8e');
  mat('old concrete', '#8f8778');
  mat('stack concrete', '#7d7f79');
  mat('stack metal', '#8d938f');
  mat('gray steel', '#5d666a');
  mat('louver', '#b9bcb8');
  mat('dark opening', '#1d2022');
  mat('fan ring', '#d9dbd6');
  mat('fan blade', '#eceeea');
  mat('tower deck', '#a3a79f');
  mat('magenta pipe', '#a5527f');
  mat('green pipe', '#2f9a72');
  mat('red pipe', '#b8322a');
  mat('blue chiller', '#3f6f9d');
  mat('generator', '#a9adac');
  mat('office wall', '#cfc9b8');
  mat('shop floor', '#8b7f68');
  mat('yellow rail', '#d8ab2b');
  // Corrugated siding: horizontal ribs, one 1.2 m tile of six
  const ribs = document.createElement('canvas'); ribs.width = 8; ribs.height = 128;
  {
    const g = ribs.getContext('2d');
    for (let y = 0; y < 128; y++) {
      const t = 0.5 + 0.5 * Math.sin((y / 128) * Math.PI * 2 * 6), v = Math.round(136 + 44 * t);
      g.fillStyle = `rgb(${v},${v + 2},${v})`; g.fillRect(0, y, 8, 1);
    }
  }
  const ribTex = new THREE.CanvasTexture(ribs);
  ribTex.wrapS = ribTex.wrapT = THREE.RepeatWrapping; ribTex.colorSpace = THREE.SRGBColorSpace;
  mat('corrugated siding', '#ffffff', { map: ribTex });

  // ---- One merged mesh per material ----
  const bins = {};
  // Adds a geometry to its material's bin, moved by a matrix; color only matters for the glass
  const add = (name, geo, m, color) => {
    const b = (bins[name] ??= { p: [], n: [], u: [], c: [], i: [], k: 0 });
    if (m) geo.applyMatrix4(m);
    const P = geo.attributes.position, N = geo.attributes.normal, U = geo.attributes.uv;
    for (let i = 0; i < P.count; i++) {
      b.p.push(P.getX(i), P.getY(i), P.getZ(i)); b.n.push(N.getX(i), N.getY(i), N.getZ(i)); b.u.push(U.getX(i), U.getY(i));
      if (color) b.c.push(...color);
    }
    const I = geo.index;
    for (let i = 0; i < (I ? I.count : P.count); i++) b.i.push(b.k + (I ? I.getX(i) : i));
    b.k += P.count; geo.dispose();
  };
  const V = (x, y, z) => new THREE.Vector3(x, y, z);
  // A box from its two corners
  const box = (name, x0, x1, y0, y1, z0, z1) => add(name, new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0),
    new THREE.Matrix4().makeTranslation((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2));
  // A straight bar or pipe between two points; sides 4 makes a square bar
  const rod = (name, a, b, r, sides = 8) => {
    const d = V(...b).sub(V(...a)), len = d.length();
    const q = new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), d.normalize());
    add(name, new THREE.CylinderGeometry(r, r, len, sides, 1, r < 0.12),
      new THREE.Matrix4().compose(V((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2), q, V(1, 1, 1)));
  };
  // A pipe along several points, with a ball at each bend
  const pipe = (name, pts, r, sides = 10) => {
    for (let i = 1; i < pts.length; i++) rod(name, pts[i - 1], pts[i], r, sides);
    for (let i = 1; i < pts.length - 1; i++) add(name, new THREE.SphereGeometry(r, sides, 6), new THREE.Matrix4().makeTranslation(...pts[i]));
  };
  // A flat four-sided panel, its texture scaled in meters
  const quad = (name, a, b, c, d, color, tile = 1.2) => {
    const g = new THREE.BufferGeometry(), n = V(...b).sub(V(...a)).cross(V(...d).sub(V(...a))).normalize();
    const w = V(...a).distanceTo(V(...b)) / tile, h = V(...a).distanceTo(V(...d)) / tile;
    g.setAttribute('position', new THREE.Float32BufferAttribute([...a, ...b, ...c, ...d], 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute([0, 1, 2, 3].flatMap(() => [n.x, n.y, n.z]), 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute([0, 0, w, 0, w, h, 0, h], 2));
    g.setIndex([0, 1, 2, 0, 2, 3]);
    add(name, g, null, color);
  };

  // ==== The H&R Building ====
  // The concrete foundation, set back so the steel floats past it, and the floor slab
  box('concrete', B.x0 + 1.0, B.x1 - 1.0, 0, BASE - 0.05, B.z0 + 1.0, B.z1 - 1.0);
  box('shop floor', B.x0 + 0.7, B.x1 - 0.7, BASE - 0.1, SILL - 0.1, B.z0 + 0.7, B.z1 - 0.7);
  // The beams around the bottom and the top
  for (const [y0, y1] of [[BASE, SILL], [HEAD, TOP]]) {
    box('black steel', B.x0 + 0.3, B.x0 + 0.65, y0, y1, B.z0 + 0.3, B.z1 - 0.3);
    box('black steel', B.x1 - 0.65, B.x1 - 0.3, y0, y1, B.z0 + 0.3, B.z1 - 0.3);
    box('black steel', B.x0 + 0.65, B.x1 - 0.65, y0, y1, B.z0 + 0.3, B.z0 + 0.65);
    box('black steel', B.x0 + 0.65, B.x1 - 0.65, y0, y1, B.z1 - 0.65, B.z1 - 0.3);
  }
  // The roof deck, inside the top beam
  box('white roof', B.x0 + 0.65, B.x1 - 0.65, ROOF - 0.35, ROOF, B.z0 + 0.65, B.z1 - 0.65);

  /*
   * The black panels that closed the west wall's two temporary equipment doors, by module from the north: two modules wide
   * and three rows high (2025 photo). The louver is in the top row above the second one. DOOR is the entrance's module.
   */
  const PANELS = [19, 20, 31, 32], LOUVER = 31, DOOR = 44;
  const rowY = (r) => SILL + ((HEAD - SILL) * r) / ROWS;
  // One wall: its glass and frame. at(i, d) gives the plan point at mullion line i, d meters inside the outline
  const wall = (count, at, colOf, west) => {
    for (let i = 0; i < count; i++) {
      const [ax, az] = at(i, 0.5), [bx, bz] = at(i + 1, 0.5);
      for (let r = 0; r < ROWS; r++) {
        if (west && r < 3 && PANELS.includes(i)) continue;
        if (west && i === LOUVER && r === 4) continue;
        if (west && i === DOOR && r === 0) continue;
        const t = 0.10 + 0.05 * vary(i * 7 + r * 31 + count + (west ? 5 : 0));
        quad('tinted glass', [ax, rowY(r), az], [bx, rowY(r), bz], [bx, rowY(r + 1), bz], [ax, rowY(r + 1), az], [t * 0.72, t * 0.88, t]);
      }
    }
    // The horizontal bars between the rows of panes
    for (let r = 1; r < ROWS; r++) {
      const [ax, az] = at(0, 0.6), [bx, bz] = at(count, 0.34);
      box('black steel', Math.min(ax, bx), Math.max(ax, bx), rowY(r) - 0.06, rowY(r) + 0.06, Math.min(az, bz), Math.max(az, bz));
    }
    // Columns (an H section standing in front, down to its footing) and the slimmer mullions between them
    for (let i = 0; i <= count; i++) {
      const [px, pz] = at(i, 0), [qx, qz] = at(i, 0.44), dx = Math.sign(qx - px), dz = Math.sign(qz - pz);
      const sx = Math.abs(dz), sz = Math.abs(dx);        // along the wall
      if (colOf(i)) {
        const f = (d0, d1, w, y0, y1) => box('black steel',
          Math.min(px + dx * d0, px + dx * d1) - sx * w, Math.max(px + dx * d0, px + dx * d1) + sx * w, y0, y1,
          Math.min(pz + dz * d0, pz + dz * d1) - sz * w, Math.max(pz + dz * d0, pz + dz * d1) + sz * w);
        f(0, 0.05, 0.16, 0.12, TOP - 0.06); f(0.05, 0.36, 0.035, 0.12, TOP - 0.06); f(0.36, 0.41, 0.16, 0.12, TOP - 0.06);
        box('concrete', px + dx * 0.2 - 0.3, px + dx * 0.2 + 0.3, 0, 0.14, pz + dz * 0.2 - 0.3, pz + dz * 0.2 + 0.3);
      } else {
        box('black steel', Math.min(px + dx * 0.2, px + dx * 0.56) - sx * 0.05, Math.max(px + dx * 0.2, px + dx * 0.56) + sx * 0.05,
          BASE - 0.02, TOP - 0.04, Math.min(pz + dz * 0.2, pz + dz * 0.56) - sz * 0.05, Math.max(pz + dz * 0.2, pz + dz * 0.56) + sz * 0.05);
      }
    }
  };
  // Bays of three modules, with one module over at each end of the long sides (floor plan); the ends' columns are assumed
  const longCol = (i) => i % 3 === 1, endCol = (i) => i % 3 === 0 && i > 0 && i < NX;
  // The long walls' at() keeps the corners' ends inside the end walls' glass line
  const zc = (i) => Math.min(Math.max(zAt(i), B.z0 + 0.5), B.z1 - 0.5), xc = (i) => Math.min(Math.max(xAt(i), B.x0 + 0.5), B.x1 - 0.5);
  wall(NZ, (i, d) => [B.x0 + d, zc(i)], longCol, true);
  wall(NZ, (i, d) => [B.x1 - d, zc(i)], longCol, false);
  wall(NX, (i, d) => [xc(i), B.z0 + d], endCol, false);
  wall(NX, (i, d) => [xc(i), B.z1 - d], endCol, false);

  // The west wall's panels, louver and entrance doors
  for (const i of [19, 31]) box('black panel', B.x0 + 0.42, B.x0 + 0.53, SILL - 0.05, rowY(3) - 0.02, zAt(i) + 0.06, zAt(i + 2) - 0.06);
  box('black panel', B.x0 + 0.5, B.x0 + 0.6, rowY(4) + 0.06, HEAD, zAt(LOUVER) + 0.06, zAt(LOUVER + 1) - 0.06);
  for (let k = 0; k < 4; k++) box('louver', B.x0 + 0.36, B.x0 + 0.48, rowY(4) + 0.3 + k * 0.52, rowY(4) + 0.42 + k * 0.52, zAt(LOUVER) + 0.12, zAt(LOUVER + 1) - 0.12);
  const dz0 = zAt(DOOR), dz1 = zAt(DOOR + 1), dm = (dz0 + dz1) / 2;
  box('black panel', B.x0 + 0.62, B.x0 + 0.7, SILL - 0.4, rowY(1) - 0.06, dz0 + 0.08, dz1 - 0.08);
  for (const [a, b] of [[dz0 + 0.3, dm - 0.12], [dm + 0.12, dz1 - 0.3]]) box('skylight', B.x0 + 0.5, B.x0 + 0.58, SILL + 0.15, rowY(1) - 0.25, a, b);

  // The entrance terrace, its steps and planters; the aisle runs through to the east dock
  const T0 = 31.1, T1 = 39.0;
  box('concrete', B.x0 - 3.4, B.x0 + 0.95, 0, 0.8, T0, T1);
  box('concrete', B.x0 - 3.1, B.x0 - 0.4, 0.8, 1.15, T0 + 0.1, T0 + 1.3);
  box('concrete', B.x0 - 3.1, B.x0 - 0.4, 0.8, 1.15, T1 - 1.3, T1 - 0.1);

  // Loading docks on the east side: the north one (OpenStreetMap way 1473994740, 1.3 m by LiDAR) and the one by the core
  box('concrete', 23.95, 28.4, 0, 1.3, -31.4, -16.0);
  box('concrete', 23.95, 30.4, 0, 1.2, 28.8, 41.1);
  for (const [x, z0, z1, y] of [[28.3, -31.3, -16.1, 1.3], [30.3, 28.9, 41.0, 1.2]]) {
    for (const h of [0.55, 1.05]) rod('yellow rail', [x, y + h, z0], [x, y + h, z1], 0.035, 4);
    for (let k = 0; k <= 5; k++) rod('yellow rail', [x, y, z0 + ((z1 - z0) * k) / 5], [x, y + 1.05, z0 + ((z1 - z0) * k) / 5], 0.035, 4);
  }
  // Small steel platforms: the employees' door near the north end, two service doors, and the south wall's
  const platform = (x0, x1, z0, z1) => {
    box('black steel', x0, x1, 1.02, 1.2, z0, z1);
    for (const x of [x0 + 0.2, x1 - 0.2]) for (const z of [z0 + 0.2, z1 - 0.2]) box('black steel', x - 0.1, x + 0.1, 0, 1.02, z - 0.1, z + 0.1);
  };
  platform(23.95, 26.6, -75.9, -71.8); platform(23.95, 27.2, 0.5, 2.5); platform(23.95, 27.2, 60.0, 62.0);
  platform(12.4, 16.0, 80.75, 83.4);

  // ---- The roof ----
  // Walkway pads: a ring just inside the edge, and the main runs seen on the aerial
  const pad = (x0, x1, z0, z1) => box('walkway pad', x0, x1, ROOF - 0.02, ROOF + 0.06, z0, z1);
  pad(-21.9, -21.2, -78.6, 78.8); pad(22.0, 22.7, -78.6, 78.8); pad(-21.2, 22.0, -78.6, -77.9); pad(-21.2, 22.0, 78.1, 78.8);
  pad(-13.7, -13.0, -77.9, 78.1); pad(-6.2, -5.5, -32, 0.4); pad(2.2, 2.9, -41, 18); pad(16.4, 17.1, 33, 54); pad(20.0, 20.7, -33, 8);
  pad(-13.0, 16.4, 22.3, 23.0); pad(-21.2, -13.7, -28.8, -28.1); pad(-13.0, -6.2, -13.2, -12.5); pad(2.9, 14.0, -21.5, -20.8); pad(2.9, 20.0, -5.6, -4.9);
  pad(10.2, 10.9, 52, 77); pad(-13.0, 2, -68.6, -67.9); pad(4.7, 5.4, -58, -46);

  // The skylights, 1.9 x 3.0 m and 0.6 m high, by rows from west to east (LiDAR and aerial): low dark boxes with one bar each way
  const LIGHTS = [
    [-18.7, [-65.9, -49.2, -33.6, -26.1, -20.0, -11.1, -3.2, 12.5, 51.4, 67.0]],
    [-11.0, [-66.0, -57.2, -49.2, -41.6, -33.8, -26.0, -20.2, -11.1, -3.2, 4.8, 12.4, 20.0, 28.0, 36.0, 43.8, 51.2, 59.1, 67.0, 74.7]],
    [7.2, [-72.8, -56.9, -49.5, -41.6, -33.7, -26.3, -18.6, -11.1, -3.2, 4.6, 12.1, 20.0, 51.2, 59.0, 66.8, 74.4]],
    [15.1, [-72.8, -57.4, -49.5, -41.6, -33.7, -26.3, -18.9, -11.1, -3.4, 4.6, 12.1, 19.8, 27.8, 35.6, 43.4, 51.2, 58.9, 66.8, 74.4]],
  ];
  for (const [x, zs] of LIGHTS) for (const z of zs) {
    box('skylight', x - 0.95, x + 0.95, ROOF, ROOF + 0.6, z - 1.45, z + 1.45);
    box('gray steel', x - 0.95, x + 0.95, ROOF + 0.6, ROOF + 0.66, z - 0.05, z + 0.05);
    box('gray steel', x - 0.05, x + 0.05, ROOF + 0.6, ROOF + 0.68, z - 1.45, z + 1.45);
  }
  // Small dark vents, 1.2-1.4 m high (LiDAR)
  for (const [x, z] of [[-3.8, -23.3], [-3.8, -16.0], [-3.8, -8.1], [-3.8, 0], [-3.8, -46.5], [4.6, -34.0], [4.6, -26.1], [4.6, -18.8],
    [4.6, -12.0], [4.9, -4.1], [5.0, 3.9], [4.9, 11.8], [4.9, 19.1], [-5.3, 29.2], [-5.3, 43.8], [-5.2, 56.4], [-5.0, 72.2], [5.2, 53.0], [5.5, 68.6], [19.7, -49.3], [-15.3, 12.7]])
    box('skylight', x - 0.65, x + 0.65, ROOF, ROOF + 1.25, z - 0.9, z + 0.9);
  // Six low hatches in the north-west corner (aerial)
  for (const x of [-19.6, -15.9, -11.7]) for (const z of [-76.1, -73.7]) box('skylight', x - 0.6, x + 0.6, ROOF, ROOF + 0.35, z - 0.7, z + 0.7);
  // Air handlers, about 2 m high, with a lower hood at the north end: seven on the east side, two on the west
  for (const z of [-20.9, -11.8, -3.8, 4.1, 58.4, 66.5, 74.0]) {
    box('roof unit', 16.8, 19.9, ROOF + 0.15, ROOF + 2.1, z - 1.9, z + 2.2);
    box('gray steel', 17.2, 19.4, ROOF + 0.15, ROOF + 1.4, z - 2.9, z - 1.9);
    box('louver', 17.1, 19.6, ROOF + 2.1, ROOF + 2.18, z - 0.1, z + 1.9);
  }
  box('roof unit', 16.5, 19.3, ROOF + 0.1, ROOF + 1.95, -31.0, -25.6);
  for (const z of [-35.2, -27.4]) {
    box('gray steel', -9.0, -6.8, ROOF + 0.1, ROOF + 2.0, z - 1.9, z + 3.2);
    box('gray steel', -8.7, -7.2, ROOF + 0.1, ROOF + 1.3, z - 3.6, z - 1.9);
  }
  // The white penthouse near the north end, 2.6 m high
  box('white roof', 7.9, 13.8, ROOF, ROOF + 2.6, -63.2, -59.1);

  // Stacks: two large ones on the west side, six smaller on the east, tops at 24.4 m (LiDAR and photo agree)
  const stack = (name, x, z, r) => {
    box('gray steel', x - r - 0.35, x + r + 0.35, ROOF, ROOF + 0.7, z - r - 0.35, z + r + 0.35);
    add(name, new THREE.CylinderGeometry(r, r, 24.4 - ROOF - 0.7, 20, 1, true), new THREE.Matrix4().makeTranslation(x, (24.4 + ROOF + 0.7) / 2, z));
    add(name, new THREE.CylinderGeometry(r + 0.06, r + 0.06, 0.35, 20, 1, true), new THREE.Matrix4().makeTranslation(x, 24.27, z));
    add('dark opening', new THREE.CylinderGeometry(r - 0.02, r - 0.02, 0.05, 20), new THREE.Matrix4().makeTranslation(x, 24.3, z));
  };
  stack('stack metal', -16.2, -33.9, 0.72); stack('stack metal', -16.2, -25.9, 0.72);
  [-26.6, -19.1, -11.1, -3.4, 4.1, 12.1].forEach((z, i) => stack(i < 2 ? 'stack metal' : 'stack concrete', 12.4, z, 0.5));
  // Small exhaust pipes: four at the north end and one at the south
  for (const [x, z] of [[-15.3, -70.3], [2.1, -67.9], [-4.4, -64.9], [19.8, -68.2], [-18.6, 75.0]]) {
    rod('gray steel', [x, ROOF, z], [x, ROOF + 1.3, z], 0.3, 12); rod('gray steel', [x, ROOF + 1.3, z], [x, ROOF + 1.5, z], 0.42, 12);
  }

  // ---- Behind the glass (places from the floor plan, heights and pipe runs assumed) ----
  if (interior) {
    const F = SILL - 0.1;
    // The aisle's columns: the 1962 and 1974 west fronts, left standing inside
    for (let i = 1; i <= NZ; i += 3) box('black steel', -2.1, -1.7, F - 0.05, ROOF - 0.4, zAt(i) - 0.2, zAt(i) + 0.2);
    // The two-story office core, across the whole building, with its window bands and the aisle through it
    for (const [x0, x1] of [[-20.6, -2.4], [0.4, 21.2]]) {
      box('office wall', x0, x1, F, 8.0, 24.6, 45.2);
      for (const y of [2.0, 5.4]) {
        box('dark opening', x0 + 0.5, x1 - 0.5, y, y + 1.7, 24.5, 45.3);
      }
    }
    box('gray steel', -20.8, 21.4, 8.0, 8.2, 24.4, 45.4);
    // Glass partitions at the generator room, the 1974 joint and the south-west electrical vault
    for (const z of [zAt(6), zAt(24)]) for (let k = 1; k <= 8; k++) box('black steel', xAt(k * 2) - 0.06, xAt(k * 2) + 0.06, F - 0.05, ROOF - 0.4, z - 0.06, z + 0.06);
    // Generators 1-8: gray casings with a red header, each under its stack
    const gen = (x0, x1, z, xs) => {
      box('generator', x0, x1, F, 6.4, z - 1.9, z + 1.9); box('gray steel', x0 + 0.8, x1 - 0.8, 6.4, 7.6, z - 1.1, z + 1.1);
      rod('gray steel', [xs, 7.4, z], [xs, ROOF - 0.4, z], 0.5, 10);
      pipe('red pipe', [[x0 - 0.6, 2.2, z + 1.2], [x0 - 0.6, 9.2, z + 1.2], [x1 + 0.5, 9.2, z + 1.2]], 0.25, 8);
    };
    for (const z of [-26.6, -19.1, -11.1, -3.4, 4.1, 12.1]) gen(4.2, 14.0, z, 12.4);
    for (const z of [-33.9, -25.9]) gen(-18.6, -8.2, z, -16.2);
    // Chillers 1-9: a pair of blue shells, a gray compressor on top, a green pump beside it
    for (const [x, z] of [[-16.3, 52.4], [-16.3, 63.1], [6.4, 72.0], [16.6, -39.9], [16.6, -48.5], [16.6, -57.4], [-16.3, -58.3], [-16.3, -45.6], [-12.2, 14.6]]) {
      for (const [dx, y, r] of [[-1.0, 2.7, 0.95], [1.0, 2.7, 0.95]]) rod('blue chiller', [x + dx, y, z - 2.6], [x + dx, y, z + 2.6], r, 14);
      box('generator', x - 1.2, x + 1.2, 3.7, 5.0, z - 1.4, z + 1.4);
      rod('green pipe', [x - 1.4, 2.2, z + 4.0], [x + 1.4, 2.2, z + 4.0], 0.7, 12);
      pipe('green pipe', [[x + 1.4, 2.2, z + 4.0], [x + 1.4, 8.6, z + 4.0], [x > 0 ? 3.0 : -6.0, 8.6, z + 4.0]], 0.38, 10);
      pipe('magenta pipe', [[x, 4.4, z - 2.2], [x, 10.0, z - 2.2], [x > 0 ? 21.0 : -4.6, 10.0, z - 2.2]], 0.42, 10);
    }
    // The mains along the building, either side of the core, with the yellow catwalk
    for (const [z0, z1] of [[-62.0, 23.5], [46.5, 77.0]]) {
      rod('green pipe', [-6.0, 8.6, z0], [-6.0, 8.6, z1], 0.5, 12); rod('green pipe', [3.0, 8.6, z0], [3.0, 8.6, z1], 0.5, 12);
      rod('magenta pipe', [-4.6, 10.0, z0], [-4.6, 10.0, z1], 0.6, 12); rod('magenta pipe', [21.0, 10.0, z0], [21.0, 10.0, z1], 0.6, 12);
      rod('red pipe', [19.6, 9.0, z0], [19.6, 9.0, z1], 0.3, 10); rod('red pipe', [-20.6, 9.4, z0], [-20.6, 9.4, z1], 0.3, 10);
      box('gray steel', -0.9, 0.3, 6.9, 7.0, z0, z1);
      for (const x of [-0.9, 0.3]) rod('yellow rail', [x, 8.0, z0], [x, 8.0, z1], 0.04, 4);
    }
    // The emergency turbine generators in the north end room
    for (const x of [-12, -4, 6, 14]) box('generator', x - 1.4, x + 1.4, F, 4.2, -77.5, -68.5);
  }

  // ==== The cooling towers ====
  // One fan: its ring, the dark throat, blades and hub
  const fan = (x, z, deck, top, r, blades, turn) => {
    add('fan ring', new THREE.CylinderGeometry(r, r + 0.18, top - deck, 32, 1, true), new THREE.Matrix4().makeTranslation(x, (deck + top) / 2, z));
    // the ring's inside, facing in, and its flat rim
    const inner = new THREE.CylinderGeometry(r - 0.22, r - 0.22, top - deck - 0.05, 32, 1, true);
    const n = inner.attributes.normal; for (let i = 0; i < n.count; i++) n.setXYZ(i, -n.getX(i), 0, -n.getZ(i));
    const ix = inner.index; for (let i = 0; i < ix.count; i += 3) { const t = ix.getX(i); ix.setX(i, ix.getX(i + 1)); ix.setX(i + 1, t); }
    add('gray steel', inner, new THREE.Matrix4().makeTranslation(x, (deck + top) / 2, z));
    add('fan ring', new THREE.RingGeometry(r - 0.22, r, 32), new THREE.Matrix4().makeTranslation(x, top, z).multiply(new THREE.Matrix4().makeRotationX(-Math.PI / 2)));
    add('dark opening', new THREE.CircleGeometry(r - 0.22, 32), new THREE.Matrix4().makeTranslation(x, deck + 0.08, z).multiply(new THREE.Matrix4().makeRotationX(-Math.PI / 2)));
    const y = top - 0.55;
    for (let k = 0; k < blades; k++) {
      const m = new THREE.Matrix4().makeTranslation(x, y, z).multiply(new THREE.Matrix4().makeRotationY(turn + (k * Math.PI * 2) / blades))
        .multiply(new THREE.Matrix4().makeTranslation(r * 0.5, 0, 0)).multiply(new THREE.Matrix4().makeRotationX(0.25));
      add('fan blade', new THREE.BoxGeometry(r * 0.86, 0.06, r * 0.17), m);
    }
    rod('fan blade', [x, y - 0.3, z], [x, y + 0.18, z], r * 0.13, 12);
  };
  // A railing along a line, with posts about every 2.4 m
  const rail = (name, a, b, y) => {
    const n = Math.max(1, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / 2.4));
    for (const h of [0.55, 1.05]) rod(name, [a[0], y + h, a[1]], [b[0], y + h, b[1]], 0.03, 4);
    for (let k = 0; k <= n; k++) { const x = a[0] + ((b[0] - a[0]) * k) / n, z = a[1] + ((b[1] - a[1]) * k) / n; rod(name, [x, y, z], [x, y + 1.05, z], 0.03, 4); }
  };
  // An open steel stair tower: four posts, landings and flights that turn back, rising along z
  const stairs = (x0, x1, z0, z1, y0, y1) => {
    const n = Math.max(2, Math.round((y1 - y0) / 2.9)), h = (y1 - y0) / n, xm = (x0 + x1) / 2;
    for (const x of [x0, x1]) for (const z of [z0, z1]) box('gray steel', x - 0.08, x + 0.08, y0, y1 + 1.1, z - 0.08, z + 0.08);
    for (let k = 0; k < n; k++) {
      const up = k % 2 === 0, a = up ? z0 + 0.8 : z1 - 0.8, b = up ? z1 - 0.8 : z0 + 0.8, ya = y0 + k * h, x = up ? (x0 + xm) / 2 : (xm + x1) / 2, w = (xm - x0) / 2 - 0.08;
      // the flight, a tilted plate, with its two rails
      const m = new THREE.Matrix4().makeTranslation(x, ya + h / 2, (a + b) / 2).multiply(new THREE.Matrix4().makeRotationX(-Math.atan2(h, b - a) + (b < a ? Math.PI : 0)));
      add('gray steel', new THREE.BoxGeometry(w * 2, 0.14, Math.hypot(h, b - a)), m);
      for (const s of [-w, w]) rod('gray steel', [x + s, ya + 1, a], [x + s, ya + h + 1, b], 0.035, 4);
      const zl = up ? [z1 - 0.8, z1] : [z0, z0 + 0.8];
      box('gray steel', x0, x1, ya + h - 0.1, ya + h, zl[0], zl[1]);
      for (const z of [up ? z1 : z0]) rod('gray steel', [x0, ya + h + 1.05, z], [x1, ya + h + 1.05, z], 0.035, 4);
    }
  };
  // Lamp posts on a tower's deck
  const lamp = (x, y, z) => { rod('gray steel', [x, y, z], [x, y + 2.6, z], 0.045, 6); box('louver', x - 0.22, x + 0.22, y + 2.55, y + 2.75, z - 0.16, z + 0.16); };

  /*
   * A corrugated tower (North, East): concrete basin, the open air inlet with its posts and slanted louver blades, siding
   * above, the deck and its railing. inlet is the height of the inlet's top.
   */
  const metalTower = (x0, x1, z0, z1, deck, inlet) => {
    box('concrete', x0 - 0.15, x1 + 0.15, 0, 0.8, z0 - 0.15, z1 + 0.15);
    box('dark opening', x0 + 0.9, x1 - 0.9, 0.8, inlet, z0 + 0.2, z1 - 0.2);
    const n = Math.round((z1 - z0) / 2.3);
    for (const [x, s] of [[x0 + 0.12, 1], [x1 - 0.12, -1]]) {
      for (let k = 0; k <= n; k++) { const z = z0 + 0.12 + ((z1 - z0 - 0.24) * k) / n; box('louver', x - 0.09, x + 0.09, 0.8, inlet, z - 0.09, z + 0.09); }
      for (let k = 0; k < 3; k++) {
        const y = 0.95 + ((inlet - 0.95) * k) / 3;
        add('gray steel', new THREE.BoxGeometry(0.62, 0.05, z1 - z0 - 0.3), new THREE.Matrix4().makeTranslation(x + s * 0.32, y + 0.2, (z0 + z1) / 2).multiply(new THREE.Matrix4().makeRotationZ(-s * 0.6)));
      }
    }
    // siding on four sides, and the end walls down to the basin
    quad('corrugated siding', [x0, inlet, z0], [x0, inlet, z1], [x0, deck + 0.1, z1], [x0, deck + 0.1, z0]);
    quad('corrugated siding', [x1, inlet, z1], [x1, inlet, z0], [x1, deck + 0.1, z0], [x1, deck + 0.1, z1]);
    quad('corrugated siding', [x1, 0.8, z0], [x0, 0.8, z0], [x0, deck + 0.1, z0], [x1, deck + 0.1, z0]);
    quad('corrugated siding', [x0, 0.8, z1], [x1, 0.8, z1], [x1, deck + 0.1, z1], [x0, deck + 0.1, z1]);
    box('dark opening', x0 + 0.05, x1 - 0.05, inlet, inlet + 0.08, z0 + 0.05, z1 - 0.05);
    box('tower deck', x0 + 0.03, x1 - 0.03, deck - 0.2, deck, z0 + 0.03, z1 - 0.03);
    for (const x of [x0 + 0.12, x1 - 0.12]) rail('gray steel', [x, z0 + 0.12], [x, z1 - 0.12], deck);
    for (const z of [z0 + 0.12, z1 - 0.12]) rail('gray steel', [x0 + 0.12, z], [x1 - 0.12, z], deck);
  };

  // ---- North Cooling Tower (2006-2007): five fans, magenta risers on the east side, the stair on the south platform ----
  {
    const x0 = 67.1, x1 = 77.05, z0 = -97.9, z1 = -52.0, D = 9.0;
    metalTower(x0, x1, z0, z1, D, 2.4);
    [-93.0, -83.9, -74.8, -65.5, -56.4].forEach((z, i) => {
      fan(71.7, z, D, 10.4, 3.15, 7, i * 0.37);
      // riser, elbow into the wall at two thirds of its height (2019 photo)
      pipe('magenta pipe', [[78.6, 0.9, z], [78.6, 6.2, z], [76.9, 6.2, z]], 0.38, 12);
      lamp(x1 - 0.4, D, z + 4.4 > z1 ? z1 - 0.5 : z + 4.4);
    });
    rod('gray steel', [78.6, 0.9, -96.5], [78.6, 0.9, -50.5], 0.42, 12);
    for (let k = 0; k < 9; k++) box('concrete', 78.35, 78.85, 0, 0.5, -96 + k * 5.6, -95.6 + k * 5.6);
    box('concrete', 66.4, 77.8, 0, 0.75, -51.8, -46.6);
    stairs(67.4, 70.2, -51.3, -47.2, 0.75, D);
    rail('yellow rail', [66.5, -46.7], [77.7, -46.7], 0.75); rail('yellow rail', [77.7, -46.7], [77.7, -51.6], 0.75);
  }

  // ---- East Cooling Tower (2014; "Southeast" in OpenStreetMap): six fans, the magenta header along its west side ----
  {
    const x0 = 88.4, x1 = 99.5, z0 = -11.6, z1 = 43.3, D = 7.9;
    metalTower(x0, x1, z0, z1, D, 2.4);
    [-6.9, 2.1, 11.6, 20.6, 29.8, 38.8].forEach((z, i) => {
      fan(94.2, z, D, 9.5, 3.75, 8, 0.2 + i * 0.29);
      pipe('magenta pipe', [[85.7, 1.5, z + 0.3], [85.7, 6.0, z + 0.3], [88.5, 6.0, z + 0.3]], 0.36, 12);
      // the header's A-frame support
      rod('gray steel', [84.6, 0, z - 3.2], [85.7, 1.4, z - 3.2], 0.09, 4); rod('gray steel', [86.8, 0, z - 3.2], [85.7, 1.4, z - 3.2], 0.09, 4);
      lamp(x1 - 0.4, D, z + 4.5 > z1 ? z1 - 0.5 : z + 4.5);
    });
    pipe('magenta pipe', [[85.7, 1.5, -7.6], [85.7, 1.5, 45.2], [93.2, 1.5, 45.2], [93.2, 1.5, 43.2]], 0.5, 12);
    // the concrete pump platform at the north end, with its yellow railing, and the stair
    box('concrete', 93.8, 99.45, 0, 2.5, -19.95, -11.8);
    rail('yellow rail', [93.9, -19.85], [99.35, -19.85], 2.5); rail('yellow rail', [93.9, -19.85], [93.9, -14.8], 2.5); rail('yellow rail', [99.35, -19.85], [99.35, -12.0], 2.5);
    box('gray steel', 94.4, 98.9, 2.5, 2.58, -19.4, -13.2);
    box('concrete', 88.4, 93.8, 0, 0.8, -14.8, -11.8);
    stairs(89.0, 92.4, -14.5, -12.0, 0.8, D);
  }

  // ---- South Cooling Tower (1994): concrete, two rows of twelve louvered vents on each long side, six fans ----
  {
    const x0 = 47.55, x1 = 61.7, z0 = -5.15, z1 = 50.3, D = 12.2, PAR = 12.55;
    box('old concrete', x0, x1, 0, D, z0, z1);
    for (const [a, b, c, d] of [[x0, x0 + 0.25, z0, z1], [x1 - 0.25, x1, z0, z1], [x0 + 0.25, x1 - 0.25, z0, z0 + 0.25], [x0 + 0.25, x1 - 0.25, z1 - 0.25, z1]]) box('old concrete', a, b, D, PAR, c, d);
    const pitch = (z1 - z0) / 12;
    for (const [x, s] of [[x0, -1], [x1, 1]]) for (let k = 0; k < 12; k++) {
      const a = z0 + k * pitch + 0.6, b = z0 + (k + 1) * pitch - 0.6;
      // lower vents: open blades over a dark hole; upper vents: closed pale blades
      for (const [y0, y1, back, blade, n] of [[0.5, 4.4, 'dark opening', 'louver', 8], [5.7, 9.4, 'louver', 'fan ring', 7]]) {
        const X = (d0, d1) => (s < 0 ? [x - d1, x - d0] : [x + d0, x + d1]);
        box(back, ...X(-0.1, 0.06), y0, y1, a, b);
        for (let j = 0; j < n; j++) { const y = y0 + ((y1 - y0) * (j + 0.5)) / n; box(blade, ...X(0.02, 0.16), y - 0.07, y + 0.07, a + 0.05, b - 0.05); }
        box(blade, ...X(0, 0.2), y1, y1 + 0.12, a - 0.12, b + 0.12); box(blade, ...X(0, 0.2), y0 - 0.12, y0, a - 0.12, b + 0.12);
        for (const z of [a - 0.12, b]) box(blade, ...X(0, 0.2), y0, y1, z, z + 0.12);
      }
    }
    const ZF = [-0.6, 8.65, 17.9, 27.0, 36.3, 45.3];
    ZF.forEach((z, i) => {
      fan(54.75, z, D, 13.9, 3.6, 9, 0.1 + i * 0.33);
      // the low partitions between the cells
      if (i) box('old concrete', x0 + 2.4, x1 - 0.9, D, D + 0.3, (z + ZF[i - 1]) / 2 - 0.12, (z + ZF[i - 1]) / 2 + 0.12);
      lamp(x1 - 0.5, D, z + 3.9);
    });
    // the pipes and catwalk along the deck's west edge, and the east pipe
    for (const x of [48.5, 49.5]) rod('louver', [x, D + 0.45, z0 + 1], [x, D + 0.45, z1 - 1], 0.22, 10);
    rod('gray steel', [x1 - 0.9, D + 0.35, z0 + 1], [x1 - 0.9, D + 0.35, z1 - 1], 0.16, 8);
    box('roof unit', x1 - 2.6, x1 - 1.15, D - 0.1, D + 1.6, 39.6, 42.0);
    // the north side: the stair tower and two magenta intakes that enter above the first story
    stairs(52.6, 58.4, -8.6, -5.4, 0, D);
    for (const x of [49.0, 60.2]) {
      pipe('magenta pipe', [[x, 0, -6.7], [x, 4.6, -6.7], [x, 4.6, -5.1]], 0.6, 14);
      rod('magenta pipe', [x, 0.35, -6.7], [x, 0.6, -6.7], 0.8, 14);
    }
  }

  // ---- Turn the bins into meshes ----
  for (const [name, b] of Object.entries(bins)) {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(b.p, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(b.n, 3));
    if (M[name].map) g.setAttribute('uv', new THREE.Float32BufferAttribute(b.u, 2));
    if (M[name].vertexColors) g.setAttribute('color', new THREE.Float32BufferAttribute(b.c, 3));
    g.setIndex(b.i);
    const mesh = new THREE.Mesh(g, M[name]); mesh.name = name;
    if (name === 'tinted glass') mesh.renderOrder = 1;
    group.add(mesh);
  }
  return group;
}

/*
 * The OpenStreetMap buildings this model replaces (ways 163500120, 163500125, 163500135, 163500136, and 1473994740, the
 * loading dock on the building's east side), as closed flat rings [x, z, x, z, ...] of local meters around the origin.
 */
export function ohareHeatingRefrigerationPlantBuildingFootprints(origin = OHARE_HR_PLANT_CENTRE) {
  const [ox, oz] = shift(origin);
  return Object.values(OSM_RINGS).map((r) => [...r, r[0]].flatMap(([x, z]) => [x + ox, z + oz]));
}

// The model's own area, one ring of [x, z] local meters
export function ohareHeatingRefrigerationPlantSite(origin = OHARE_HR_PLANT_CENTRE) {
  const [ox, oz] = shift(origin);
  return [[-26.6, 83.5], [-26.6, -80.6], [66.2, -98.4], [79.2, -98.4], [100, -20.3], [100, 46], [84.4, 46], [62.5, 51], [27.5, 83.5]].map(([x, z]) => [x + ox, z + oz]);
}
