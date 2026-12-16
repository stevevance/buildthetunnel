// The Ogilvie Transportation Center and the tower over its head house, 500 W Madison St (Murphy/Jahn, 1987; built as
// the Northwestern Atrium Center, later Citicorp Center, now the Accenture Tower; not Citadel Center, 131 S Dearborn).
// Metra's Union Pacific North, Northwest and West lines end here, on a train shed raised over Washington and Randolph
// streets, from the tower's concourse north to the Lake St viaduct, between Clinton St (west) and Canal St (east). For the
// cab-ride film (brag-output/2026-11-24-cab-ride-hyde-rogers), as a shareable module like salt-shed.js.
//
// What it draws:
//   - 500 W Madison: a granite podium the width of the block (Madison St to the train shed, 15 m), the tower's slab (81 m
//     along Madison, 37 m deep, 160 m to its main roof, a 170 m crown in the middle), the curved glass cascade that drops
//     from the slab to the podium over Madison St (the arched, glazed atrium's face), a tall central glass bay on Madison,
//     an arched glazed entrance in the podium's Madison face, and the stepped terraces down the north side to the shed
//     (82 m at the sides and 42 m in the middle, then 30 m and 22 m).
//   - The train shed: the deck at the platforms' level over the whole block, enclosed below between the streets; eight
//     island platforms and sixteen tracks; a roof of eight 12 m bays, ridged over the track pairs (with skylights) and
//     dipping over the platforms, the west four bays to 60 m north of Randolph St and the east four to Randolph St; the
//     Clinton St and Canal St walls at the platforms' level; columns on the platforms.
//   - North of the roof, the open deck where the tracks gather into ten that leave over the Lake St viaduct (under the
//     CTA's Lake St "L", which the city layer draws), and a stub of the embankment beyond.
//
// Where the numbers come from (film frame metres, x east, z south, from [-87.620063, 41.863968]):
//   - Measured, Cook County's 2022 LiDAR (ISGS IL_Cook_DSM_2022 / IL_Cook_DTM_2022, US survey feet x 0.3048006096), a
//     3 m grid over the block (model-library/ogilvie-500-west-madison/refs/lidar_grid.py, lidar_grid.csv, lidar_read.py):
//       street level 180.6 m NAVD88; Madison St's north curb z -2003, Washington St z -2130..-2146, Randolph St
//       z -2268..-2285, Lake St z -2405..-2428 (the "L" over it at 11-12 m); the block x -1743..-1647 (96 m);
//       the podium 15 m (its east and west edges); the slab x -1733..-1652, z -2053..-2016, DSM up to 171 m (glass gives
//       sparse returns: 90th percentile 160 m, taken as the main roof, the middle highest, taken as a 170 m crown);
//       the north terraces 22, 30, 40-87 m; the Madison cascade 20-57 m at z -2011..-2005; a column at x -1700 reading
//       130-148 m to z -2008 (the central bay); the train shed's roof 11.4-12.6 m with ridges every 12 m at
//       x -1743 + 12k; the roof's north ends (x < -1691 to z -2350; the rest to z -2290); the tracks on the open deck
//       5.3-5.5 m over the street, and 5.2 m north of Lake St, where the track bed narrows to x -1742..-1696.
//   - Assumed: the 160 m main roof (the published height, 588 ft / 179 m, includes the crown and its mechanical floors;
//     the LiDAR reads lower because of the glass), the shapes of the cascade (a quarter ellipse) and of the crown, the
//     terraces' split into three parts across the slab, the arched entrance, the curtain wall's module (3 x 4 m) and its
//     colours (blue-green glass and gray spandrels), the granite's colour; the platforms' count and spacing (eight
//     islands, 4.4 m wide, tracks 4 m either side of each), their low height (Metra's low platforms), the columns every
//     15 m, the deck's 0.9 m depth, how the tracks gather north of the roof (a straight fan into ten at 4.4 m), the walls'
//     glazing, the under-deck walls as plain storefronts.
//   - Not drawn: the concourse's interior, the Clinton St and Canal St entrances' canopies, the pedway, the station's signs,
//     trains, people, the switches and signals of the throat, the Lake St "L" (the city layer's).
//   Sources: model-library/ogilvie-500-west-madison/ogilvie-500-west-madison.md. 5,022 triangles and 16 materials (counted on export).
//
//   import { buildOgilvie500WestMadison, ogilvie500WestMadisonSite } from "./ogilvie-500-west-madison.js";
//   scene.add(buildOgilvie500WestMadison({ THREE, origin: city.origin }));
//
// It needs a browser (or another DOM with <canvas>) for the curtain wall's texture; without one the glass is plain.
const FILM_ORIGIN = [-87.620063, 41.863968];
const KX0 = 111320 * Math.cos(FILM_ORIGIN[1] * Math.PI / 180), KY = 111070;
const fromFilm = (x, z) => [+(FILM_ORIGIN[0] + x / KX0).toFixed(6), +(FILM_ORIGIN[1] - z / KY).toFixed(6)];
export const OGILVIE_500_WEST_MADISON_CENTRE = fromFilm(-1695, -2205);             // the block's middle, on Washington's north side
export const OGILVIE_500_WEST_MADISON_BBOX = [...fromFilm(-1749, -2003), ...fromFilm(-1642, -2442)];   // west, south, east, north

// --- the measured layout, in the film frame ---
const BX0 = -1743, BX1 = -1647;                      // the block (the shed's walls)
const MADISON = -2003, PODIUM_N = -2080, PODIUM_H = 15;
const SLAB = { x0: -1733, x1: -1652, zs: -2016, zn: -2053, top: 160 };
const CROWN = { x0: -1712, x1: -1664, zs: -2019, zn: -2050, top: 170 };
const STREETS = [[-2129, -2146], [-2267, -2285]];   // Washington, Randolph (z, south edge first is the larger z)
const LAKE = [-2405, -2428];
const DECK = { z0: -2080, z1: -2405, top: 5.0, bottom: 4.1 };
const RAIL_TOP = 5.42, PLAT_TOP = 5.6;
const ROOF = { ridge: 12.6, valley: 11.4, bay: 12, westEnd: -2350, eastEnd: -2290 };
const PLATFORMS = Array.from({ length: 8 }, (_, k) => BX0 + 6 + 12 * k);    // island centres
const PLAT_S = -2086;

function shift(origin) {                             // the film frame's origin in `origin`'s frame
  const KX = 111320 * Math.cos(origin[1] * Math.PI / 180);
  return [(FILM_ORIGIN[0] - origin[0]) * KX, (origin[1] - FILM_ORIGIN[1]) * KY];
}
const r2 = (v) => +v.toFixed(2);
function gridRing(origin, x0, x1, z0, z1) {
  const [sx, sz] = shift(origin);
  const r = [[x0, z0], [x1, z0], [x1, z1], [x0, z1]].map(([x, z]) => [r2(x + sx), r2(z + sz)]).flat();
  return [...r, r[0], r[1]];
}
// The ground the model stands on, for clearing the city layer's buildings and trees: the block from Madison St's north
// curb to 10 m short of Lake St (city-wide.js i = 19850, 38413, 37743, 37744, 37739, 35062, 35064-35068, 36844; not the
// Lake St "L"'s stair at Clinton, 37740, nor anything east of Canal St or west of Clinton St).
export function ogilvie500WestMadisonSite(origin = FILM_ORIGIN) {
  return [gridRing(origin, -1749, -1642, MADISON, -2394)];
}
// The modeled buildings' footprints: the tower's podium, then the train shed with its deck (to Lake St's south side)
export function ogilvie500WestMadisonFootprints(origin = OGILVIE_500_WEST_MADISON_CENTRE) {
  return [gridRing(origin, -1739, -1643, -2004, PODIUM_N), gridRing(origin, BX0, BX1, PODIUM_N, DECK.z1)];
}

function wallTexture(THREE) {                         // one curtain-wall module, 3 m wide and one 4 m floor high
  if (typeof document === "undefined") return null;
  const c = document.createElement("canvas"); c.width = c.height = 128;
  const g = c.getContext("2d");
  g.fillStyle = "#4f6f78"; g.fillRect(0, 0, 128, 128);
  const grd = g.createLinearGradient(0, 0, 128, 96); grd.addColorStop(0, "#6c8b93"); grd.addColorStop(1, "#3e5a63");
  g.fillStyle = grd; g.fillRect(0, 0, 128, 92);
  g.fillStyle = "#a9aeb0"; g.fillRect(0, 92, 128, 36);          // the spandrel
  g.fillStyle = "#c9cdcf"; g.fillRect(0, 0, 5, 128); g.fillRect(0, 90, 128, 4);   // mullion and sill
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 4;
  if ("colorSpace" in t) t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

export function buildOgilvie500WestMadison({ THREE, origin = FILM_ORIGIN } = {}) {
  const root = new THREE.Group();
  root.name = "ogilvie-500-west-madison";
  const [sx, sz] = shift(origin);

  // No specular term on any material (specularIntensity 0): the Development Map's camera puts the eye at the model's
  // origin, so a specular highlight flares in a cone on large flat roofs (seen on the Shedd Aquarium, 2026-12-16)
  const mat = (name, color, roughness = 0.85, metalness = 0, extra = {}) =>
    Object.assign(new THREE.MeshPhysicalMaterial({ color, roughness, metalness, specularIntensity: 0, ...extra }), { name: `ogilvie-${name}` });
  const tex = wallTexture(THREE);
  const M = {
    granite: mat("granite", 0x9c918a, 0.8), graniteDark: mat("granite-dark", 0x5e5651, 0.75),
    wall: mat("curtain-wall", tex ? 0xffffff : 0x55737b, 0.55, 0.1, tex ? { map: tex } : {}),
    atrium: mat("atrium-glass", 0x8fb0b8, 0.5, 0.15, { side: THREE.DoubleSide }),
    roof: mat("tower-roof", 0x8a8883, 0.9),
    shedRoof: mat("shed-roof", 0x5f6870, 0.75, 0.15),
    ceiling: mat("shed-ceiling", 0xc4c7c3, 0.9, 0, { emissive: 0x3a3c3a }),     // (lit a little, as the shed's lamps do)
    skylight: mat("shed-skylight", 0x9fb6bf, 0.5, 0.15, { side: THREE.DoubleSide }),
    shedWall: mat("shed-wall", 0x4c5a63, 0.6, 0.15),
    steel: mat("steel", 0x3c4a55, 0.6, 0.2),
    concrete: mat("concrete", 0x9b978f, 0.95),
    platform: mat("platform", 0xb0aba2, 0.95), edge: mat("platform-edge", 0xd6b62e, 0.8),
    ballast: mat("ballast", 0x5d5853, 1), rail: mat("rail", 0x6d635a, 0.6, 0.2),
    store: mat("storefront", tex ? 0x9a9e9c : 0x6a7370, 0.7, 0.1, tex ? { map: tex } : {}),
  };
  const acc = new Map();                               // material -> { p: [], n: [], u: [] }
  const bucket = (m) => { if (!acc.has(m)) acc.set(m, { p: [], n: [], u: [] }); return acc.get(m); };
  const MOD = [3, 4];
  // a flat polygon (3 or 4 points, counter-clockwise seen from outside), world-scale UVs
  const face = (m, pts) => {
    const [a, b, c] = pts.map((q) => new THREE.Vector3(...q));
    const n = new THREE.Vector3().subVectors(b, a).cross(new THREE.Vector3().subVectors(c, a)).normalize();
    if (!isFinite(n.x)) return;
    const t = Math.abs(n.y) > 0.7 ? null : new THREE.Vector3(-n.z, 0, n.x).normalize();
    const B = bucket(m);
    const uv = (q) => t ? [(q[0] * t.x + q[2] * t.z) / MOD[0], q[1] / MOD[1]] : [q[0] / MOD[0], q[2] / MOD[0]];
    const tris = pts.length === 4 ? [0, 1, 2, 0, 2, 3] : [0, 1, 2];
    for (const i of tris) { const q = pts[i]; B.p.push(q[0] + sx, q[1], q[2] + sz); B.n.push(n.x, n.y, n.z); B.u.push(...uv(q)); }
  };
  const box = (m, x0, x1, y0, y1, z0, z1, mTop = m) => {
    if (x0 > x1) [x0, x1] = [x1, x0]; if (z0 > z1) [z0, z1] = [z1, z0];
    face(mTop, [[x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]]);
    face(m, [[x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]]);
    face(m, [[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]]);     // south
    face(m, [[x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0]]);     // north
    face(m, [[x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1]]);     // east
    face(m, [[x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]]);     // west
  };
  // a box along a segment in plan (for rails and ballast), w wide, from y0 to y1
  const beam = (m, ax, az, bx, bz, w, y0, y1) => {
    const L = Math.hypot(bx - ax, bz - az), ex = -(bz - az) / L * w / 2, ez = (bx - ax) / L * w / 2;
    const A = [ax - ex, az - ez], B2 = [bx - ex, bz - ez], C = [bx + ex, bz + ez], D = [ax + ex, az + ez];
    const ring = [A, B2, C, D];
    const area = ring.reduce((s, p, i) => { const q = ring[(i + 1) % 4]; return s + p[0] * q[1] - q[0] * p[1]; }, 0);
    const R = area > 0 ? ring : [...ring].reverse();     // so the sides face out
    face(m, R.map(([x, z]) => [x, y1, z]).reverse());
    for (let i = 0; i < 4; i++) { const p = R[i], q = R[(i + 1) % 4]; face(m, [[p[0], y0, p[1]], [p[0], y1, p[1]], [q[0], y1, q[1]], [q[0], y0, q[1]]]); }
  };
  // a prism along x from x0 to x1 over a closed (z, y) profile; each edge's material by `pick(edge index, normal y)`
  const prism = (prof, x0, x1, pick) => {
    const area = prof.reduce((s, p, i) => { const q = prof[(i + 1) % prof.length]; return s + p[0] * q[1] - q[0] * p[1]; }, 0);
    const P = area > 0 ? prof : [...prof].reverse();
    for (let i = 0; i < P.length; i++) {
      const [za, ya] = P[i], [zb, yb] = P[(i + 1) % P.length];
      const ny = -(zb - za) / Math.hypot(zb - za, yb - ya);      // the outward normal's y (the profile runs counter-clockwise)
      const m = pick(area > 0 ? i : (2 * P.length - 2 - i) % P.length, ny);
      if (!m) continue;
      face(m, [[x0, ya, za], [x1, ya, za], [x1, yb, zb], [x0, yb, zb]]);
    }
    const tri = THREE.ShapeUtils.triangulateShape(P.map(([z, y]) => new THREE.Vector2(z, y)), []);
    for (const [a, b, c] of tri) {
      face(pick("cap"), [[x1, P[a][1], P[a][0]], [x1, P[b][1], P[b][0]], [x1, P[c][1], P[c][0]]].reverse());
      face(pick("cap"), [[x0, P[a][1], P[a][0]], [x0, P[b][1], P[b][0]], [x0, P[c][1], P[c][0]]]);
    }
  };

  // ---- 500 W Madison ----
  box(M.granite, -1739, -1643, 0, PODIUM_H, MADISON - 1, PODIUM_N, M.roof);
  box(M.graniteDark, -1739.4, -1642.6, 0, 1.2, MADISON - 0.6, PODIUM_N + 0.4);              // the base course
  box(M.graniteDark, -1739.3, -1642.7, PODIUM_H - 0.6, PODIUM_H + 0.4, MADISON - 0.7, PODIUM_N + 0.3);   // the coping
  // the cascade: a quarter ellipse from the podium's top on Madison to the slab's face
  const CURVE = []; for (let i = 0; i <= 10; i++) { const a = i / 10 * Math.PI / 2; CURVE.push([SLAB.zs + 12 * Math.cos(a), PODIUM_H + 33 * Math.sin(a)]); }
  const profile = (north) => [...CURVE, [SLAB.zs, SLAB.top], [SLAB.zn, SLAB.top],
    [SLAB.zn, north], [-2062, north], [-2062, 30], [-2071, 30], [-2071, 22], [-2077, 22], [-2077, PODIUM_H]];
  const NC = CURVE.length - 1;                           // edges 0..NC-1 are the cascade
  const pick = (prof) => (i, ny) => {
    if (i === "cap") return M.wall;
    if (i === prof.length - 1) return null;               // the bottom edge, inside the podium
    if (i < NC) return M.atrium;
    return ny > 0.7 ? M.roof : M.wall;
  };
  const side = profile(82), mid = profile(42);
  prism(side, SLAB.x0, -1709, pick(side));
  prism(mid, -1709, -1685, pick(mid));
  prism(side, -1685, SLAB.x1, pick(side));
  box(M.wall, CROWN.x0, CROWN.x1, SLAB.top, CROWN.top, CROWN.zs, CROWN.zn, M.roof);       // the crown
  box(M.roof, CROWN.x0 + 8, CROWN.x1 - 8, CROWN.top, CROWN.top + 2.5, CROWN.zs - 5, CROWN.zn + 5);   // its mechanical deck
  box(M.wall, -1706, -1690, PODIUM_H, 145, -2009, SLAB.zs + 0.1, M.roof);                 // the central bay on Madison
  // the arched glazed entrance in the podium's Madison face (a half disc, 28 m across)
  box(M.wall, -1739.05, -1642.95, 1.2, 6.8, PODIUM_N + 0.05, MADISON - 0.95, M.wall);     // the glazed shopfronts round the podium
  { const cx = -1691, R = 13, y0 = 1.2, zf = MADISON - 0.9, N = 16;
    for (let i = 0; i < N; i++) {
      const a = Math.PI * i / N, b = Math.PI * (i + 1) / N;
      face(M.atrium, [[cx, y0, zf], [cx + R * Math.cos(a), y0 + R * Math.sin(a), zf], [cx + R * Math.cos(b), y0 + R * Math.sin(b), zf]]);
    }
    for (let i = 0; i <= 8; i++) box(M.graniteDark, cx - R + i * R / 4 - 0.15, cx - R + i * R / 4 + 0.15, y0, y0 + R * Math.sqrt(Math.max(0, 1 - ((i - 4) / 4) ** 2)), zf - 0.05, zf + 0.15);
  }

  // ---- the train shed ----
  // the deck, the Lake St viaduct, and the stub of embankment north of it
  box(M.concrete, BX0, BX1, DECK.bottom, DECK.top, DECK.z0, DECK.z1);
  box(M.steel, -1744, -1696, DECK.bottom - 0.3, DECK.top, LAKE[0], LAKE[1], M.concrete);
  box(M.concrete, -1742, -1700, 0, DECK.top, LAKE[1], -2440);
  // enclosed under the deck between the streets
  const blocks = [[PODIUM_N, STREETS[0][0]], [STREETS[0][1], STREETS[1][0]], [STREETS[1][1], DECK.z1 + 1]];
  for (const [z0, z1] of blocks) box(M.store, BX0 + 0.3, BX1 - 0.3, 0, DECK.bottom, z0, z1, M.concrete);
  for (const [z0, z1] of STREETS) for (const x of [BX0, BX1]) box(M.steel, x - 0.4, x + 0.4, DECK.bottom - 0.6, DECK.top + 0.2, z0 - 0.5, z1 + 0.5);   // the bridges' fascias
  // the platforms, their edges and columns
  const colAt = [];
  PLATFORMS.forEach((x, k) => {
    const end = k < 4 ? ROOF.westEnd : ROOF.eastEnd;
    box(M.platform, x - 2.2, x + 2.2, DECK.top, PLAT_TOP, PLAT_S, end);
    for (const [e0, e1] of [[x - 2.2, x - 1.6], [x + 1.6, x + 2.2]]) {             // the yellow strips along both edges
      const y = PLAT_TOP + 0.01;
      face(M.edge, [[e0, y, PLAT_S], [e1, y, PLAT_S], [e1, y, end], [e0, y, end]]);
    }
    for (let z = PLAT_S - 6; z > end + 3; z -= 15) colAt.push([x, z]);
  });
  // the tracks: straight under the roof, then a fan into ten across the Lake St viaduct
  const TRACKS = PLATFORMS.flatMap((x) => [x - 4, x + 4]);
  TRACKS.forEach((x, i) => {
    const j = Math.round(i * 9 / 15), tx = -1740 + 4.4 * j, zs = x > -1695 ? ROOF.eastEnd - 2 : ROOF.westEnd - 2;
    const pts = [[x, PLAT_S + 4], [x, zs], [tx, LAKE[0] - 3], [tx, -2440]];
    for (let s = 0; s < 3; s++) {
      const [a, b] = [pts[s], pts[s + 1]];
      beam(M.ballast, a[0], a[1], b[0], b[1], 3.2, DECK.top - 0.05, DECK.top + 0.22);
      const L = Math.hypot(b[0] - a[0], b[1] - a[1]), ox = -(b[1] - a[1]) / L, oz = (b[0] - a[0]) / L;
      for (const g of [-0.75, 0.75]) beam(M.rail, a[0] + ox * g, a[1] + oz * g, b[0] + ox * g, b[1] + oz * g, 0.08, DECK.top + 0.22, RAIL_TOP);
    }
    box(M.steel, x - 1, x + 1, DECK.top + 0.2, DECK.top + 1.3, PLAT_S + 2.5, PLAT_S + 3.3);   // the bumping post
  });
  // the roof: per bay, two slopes from the ridges down to the valley over the platform, skylights along the ridges
  for (let k = 0; k < 8; k++) {
    const xa = BX0 + ROOF.bay * k, xb = xa + ROOF.bay, xm = (xa + xb) / 2, z0 = PODIUM_N, z1 = k < 4 ? ROOF.westEnd : ROOF.eastEnd;
    face(M.shedRoof, [[xa, ROOF.ridge, z0], [xa, ROOF.ridge, z1], [xm, ROOF.valley, z1], [xm, ROOF.valley, z0]].reverse());
    face(M.shedRoof, [[xm, ROOF.valley, z0], [xm, ROOF.valley, z1], [xb, ROOF.ridge, z1], [xb, ROOF.ridge, z0]].reverse());
    const lo = 0.12;                                     // the ceiling under both slopes
    face(M.ceiling, [[xa, ROOF.ridge - lo, z0], [xa, ROOF.ridge - lo, z1], [xm, ROOF.valley - lo, z1], [xm, ROOF.valley - lo, z0]]);
    face(M.ceiling, [[xm, ROOF.valley - lo, z0], [xm, ROOF.valley - lo, z1], [xb, ROOF.ridge - lo, z1], [xb, ROOF.ridge - lo, z0]]);
    const f = 1.4 / 6, dy = ROOF.ridge - ROOF.valley;
    face(M.skylight, [[xa, ROOF.ridge + 0.05, z0], [xa, ROOF.ridge + 0.05, z1], [xa + 1.4, ROOF.ridge - dy * f + 0.05, z1], [xa + 1.4, ROOF.ridge - dy * f + 0.05, z0]].reverse());
    face(M.skylight, [[xb - 1.4, ROOF.ridge - dy * f + 0.05, z0], [xb - 1.4, ROOF.ridge - dy * f + 0.05, z1], [xb, ROOF.ridge + 0.05, z1], [xb, ROOF.ridge + 0.05, z0]].reverse());
    box(M.steel, xa, xb, ROOF.valley - 0.6, ROOF.ridge + 0.15, z1 + 0.25, z1 - 0.25);       // the end fascia
    box(M.steel, xm - 0.3, xm + 0.3, ROOF.valley - 0.7, ROOF.valley, z0 - 0.5, z1 + 0.5);    // the valley girder
  }
  // the Clinton St and Canal St walls at the platforms' level, then parapets along the open deck
  box(M.shedWall, BX0, BX0 + 0.4, DECK.top, ROOF.ridge + 0.15, PODIUM_N, ROOF.westEnd);
  box(M.shedWall, BX1 - 0.4, BX1, DECK.top, ROOF.ridge + 0.15, PODIUM_N, ROOF.eastEnd);
  for (let z = PODIUM_N - 6; z > ROOF.westEnd; z -= 6) box(M.steel, BX0 - 0.25, BX0, DECK.top, ROOF.ridge, z - 0.2, z + 0.2);
  for (let z = PODIUM_N - 6; z > ROOF.eastEnd; z -= 6) box(M.steel, BX1, BX1 + 0.25, DECK.top, ROOF.ridge, z - 0.2, z + 0.2);
  box(M.concrete, BX0, BX0 + 0.35, DECK.top, DECK.top + 1.1, ROOF.westEnd, DECK.z1);
  box(M.concrete, BX1 - 0.35, BX1, DECK.top, DECK.top + 1.1, ROOF.eastEnd, DECK.z1);

  for (const [m, B] of acc) {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(B.p, 3));
    g.setAttribute("normal", new THREE.Float32BufferAttribute(B.n, 3));
    g.setAttribute("uv", new THREE.Float32BufferAttribute(B.u, 2));
    g.computeBoundingSphere();
    const mesh = new THREE.Mesh(g, m); mesh.name = m.name; mesh.castShadow = mesh.receiveShadow = true;
    root.add(mesh);
  }
  // the columns, instanced
  const cg = new THREE.BoxGeometry(0.5, ROOF.valley - 0.7 - PLAT_TOP, 0.5);
  const cols = new THREE.InstancedMesh(cg, M.steel, colAt.length); cols.name = "ogilvie-columns";
  const m4 = new THREE.Matrix4();
  colAt.forEach(([x, z], i) => cols.setMatrixAt(i, m4.makeTranslation(x + sx, (PLAT_TOP + ROOF.valley - 0.7) / 2, z + sz)));
  cols.castShadow = true; root.add(cols);
  return root;
}
