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
//   - The base the shed stands on, from the 1911 Chicago & North Western terminal (buildViaduct): two clock fronts over
//     Washington Blvd, tan brick side walls along Canal St and Clinton St, the steel crossing at Randolph St, posts under
//     the Lake St viaduct, and the passages under the tracks.
//   - The train shed (2026-12-22, bent to the block's true angle): the deck at the platforms' level over the whole block,
//     eight island platforms, sixteen tracks; a white membrane roof with a long recessed slot over each track (one beside each wall
//     and seven pairs), frames, seams, vents; the west part to 61 m north of Randolph St, the east part to 16 m.
//   - North of the roof, the ballasted deck: the platforms' ends, the long white canopy, the coach yard's canopies, and the
//     tracks gathering into ten over the Lake St viaduct (under the CTA's "L", which the city layer draws), then with two switches
//     straight on to the twelve that ogilvie-embankment.js starts with at z -2442.6.
//
// Where the numbers come from (film frame metres, x east, z south, from [-87.620063, 41.863968]):
//   - Measured, Cook County's 2022 LiDAR (ISGS IL_Cook_DSM_2022 / IL_Cook_DTM_2022, US survey feet x 0.3048006096), a
//     3 m grid over the block (model-library/ogilvie-500-west-madison/refs/lidar_grid.py, lidar_grid.csv, lidar_read.py):
//       street level 180.6 m NAVD88; Madison St's north curb z -2003, Washington St z -2130..-2146, Randolph St
//       z -2268..-2285, Lake St z -2405..-2428 (the "L" over it at 11-12 m); the block x -1743..-1647 (96 m);
//       the podium 15 m (its east and west edges); the slab x -1733..-1652, z -2053..-2016, DSM up to 171 m (glass gives
//       sparse returns: 90th percentile 160 m, taken as the main roof, the middle highest, taken as a 170 m crown);
//       the north terraces 22, 30, 40-87 m; the Madison cascade 20-57 m at z -2011..-2005; a column at x -1700 reading
//     130-148 m to z -2008 (the central bay); the train shed's roof 11.1-12.6 m; the tracks on the open deck 5.3-5.5 m over
//     the street; the canopies 10-11 m.
//   - Off the County's 2025 aerial: the slots, frames, seams, the roof's ends (z -2349.6 and -2304.2), the platforms' north
//     ends, the canopies, the tracks' way out (the table SHED).
//   - Assumed: the 160 m main roof (the published height, 588 ft / 179 m, includes the crown and its mechanical floors;
//     the LiDAR reads lower because of the glass), the shapes of the cascade (a quarter ellipse) and of the crown, the
//     terraces' split into three parts across the slab, the arched entrance, the curtain wall's module (3 x 4 m) and its
//     colours (blue-green glass and gray spandrels), the granite's colour; the platforms' width (4.4 m) and low
//     height, the posts every 15 m, the deck's 0.5 m depth, the slots' depth and glass, how eleven tracks merge into five.
//   - The base (2026-12-22): wall lines and carriageways from OpenStreetMap; tops from the LiDAR (clock frame up to 18.5 m,
//     balustrade 16.2-16.5, side walls 13-14.7); the fronts' bays, arches, windows scaled from the user's
//     photos. What's assumed is listed in the .md.
//   - Not drawn: the concourse's interior, the pedway, the station's signs,
//     trains, people, the switches and signals of the throat, the Lake St "L" (the city layer's).
//   Sources: model-library/ogilvie-500-west-madison/ogilvie-500-west-madison.md. 115,140 triangles and 41 materials (counted on export).
//
//   import { buildOgilvie500WestMadison, ogilvie500WestMadisonSite } from "./ogilvie-500-west-madison.js";
//   scene.add(buildOgilvie500WestMadison({ THREE, origin: city.origin }));
//
// It needs a browser (or another DOM with <canvas>) for the curtain wall's texture; without one the glass is plain.
const FILM_ORIGIN = [-87.620063, 41.863968];
const KX0 = 111320 * Math.cos(FILM_ORIGIN[1] * Math.PI / 180), KY = 111070;
const fromFilm = (x, z) => [+(FILM_ORIGIN[0] + x / KX0).toFixed(6), +(FILM_ORIGIN[1] - z / KY).toFixed(6)];
export const OGILVIE_500_WEST_MADISON_CENTRE = fromFilm(-1695, -2205);             // the block's middle, on Washington's north side
export const OGILVIE_500_WEST_MADISON_BBOX = [...fromFilm(-1750, -2003), ...fromFilm(-1642, -2443)];   // west, south, east, north

// --- the measured layout, in the film frame ---
const MADISON = -2003, PODIUM_N = -2080, PODIUM_H = 15;
const SLAB = { x0: -1733, x1: -1652, zs: -2016, zn: -2053, top: 160 };
const CROWN = { x0: -1712, x1: -1664, zs: -2019, zn: -2050, top: 170 };
const STREETS = [[-2116.5, -2152.2], [-2262.9, -2288.3]];   // Washington, Randolph, wall to wall with their sidewalks (south edge first)
const WASHINGTON_ROWS = [-2121.9, -2130.2, -2138.5, -2146.8], RANDOLPH_ROWS = [-2266.4, -2274.75, -2283.1];   // the posts, between OSM's carriageways
const LAKE = [-2405, -2428];
const DECK = { z0: -2080, z1: -2405, top: 5.0, bottom: 4.1 };
const RAIL_TOP = 5.42, PLAT_TOP = 5.6;
const PLAT_S = -2086;

function shift(origin) {                             // the film frame's origin in `origin`'s frame
  const KX = 111320 * Math.cos(origin[1] * Math.PI / 180);
  // film metres are a hair longer than local ones this far from the film's origin: the last term puts the block's middle
  // (x -1695) on its true spot, 0.55 m east on the map, and is zero in the film
  return [(FILM_ORIGIN[0] - origin[0]) * KX - 1695 * (KX / KX0 - 1), (origin[1] - FILM_ORIGIN[1]) * KY];
}
const r2 = (v) => +v.toFixed(2);
const gridRing = (origin, x0, x1, z0, z1) => planRing(origin, [[x0, z0], [x1, z0], [x1, z1], [x0, z1]]);
function planRing(origin, pts) {
  const [sx, sz] = shift(origin);
  const r = pts.map(([x, z]) => [r2(x + sx), r2(z + sz)]).flat();
  return [...r, r[0], r[1]];
}
// The ground the model stands on, for clearing the city layer's buildings and trees: the block from Madison St's north
// curb to 10 m short of Lake St (city-wide.js i = 19850, 38413, 37743, 37744, 37739, 35062, 35064-35068, 36844; not the
// Lake St "L"'s stair at Clinton, 37740, nor anything east of Canal St or west of Clinton St).
export function ogilvie500WestMadisonSite(origin = FILM_ORIGIN) {
  return [planRing(origin, [[-1749, MADISON], [-1642, MADISON], [-1642, -2394], [-1750.5, -2394], [-1749, -2300]])];
}
// The modeled buildings' footprints: the tower's podium, then the train shed with its deck (to Lake St's south side)
export function ogilvie500WestMadisonFootprints(origin = OGILVIE_500_WEST_MADISON_CENTRE) {
  return [gridRing(origin, -1739, -1643, -2004, PODIUM_N), planRing(origin, [[-1742.4, PODIUM_N], [-1645.4, PODIUM_N], [-1646.9, -2155.6], [-1649.3, -2262.9], [-1650.9, -2304.3], [-1652.9, -2404.6], [-1749.5, -2404.6], [-1748.4, -2349.7], [-1746.3, -2262.9], [-1744.6, -2155.6], [-1743.6, -2113.1]])];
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

export function buildOgilvie500WestMadison({ THREE, origin = FILM_ORIGIN, sign = null } = {}) {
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
    towerTop: mat("tower-top", 0xd3d0c7, 0.95), terrace: mat("tower-terrace", 0x627b8f, 0.7),
    ceiling: mat("shed-ceiling", 0xc4c7c3, 0.9, 0, { emissive: 0x3a3c3a }),     // (lit a little, as the shed's lamps do)
    steel: mat("steel", 0x3c4a55, 0.6, 0.2),
    concrete: mat("concrete", 0x9b978f, 0.95),
    platform: mat("platform", 0xb0aba2, 0.95), edge: mat("platform-edge", 0xd6b62e, 0.8),
    ballast: mat("ballast", 0x5d5853, 1), rail: mat("rail", 0x6d635a, 0.6, 0.2),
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
    return ny > 0.7 ? (i === NC + 1 ? M.towerTop : M.terrace) : M.wall;
  };
  const side = profile(82), mid = profile(42);
  prism(side, SLAB.x0, -1709, pick(side));
  prism(mid, -1709, -1685, pick(mid));
  prism(side, -1685, SLAB.x1, pick(side));
  box(M.wall, CROWN.x0, CROWN.x1, SLAB.top, CROWN.top, CROWN.zs, CROWN.zn, M.towerTop);   // the crown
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
  box(M.steel, -1744, -1696, DECK.bottom - 0.3, DECK.top, LAKE[0], LAKE[1], M.concrete);
  // the walls, the clock fronts, the deck out to them and the passages under it
  buildViaduct({ THREE, root, sx, sz, mat, M, slabTop: DECK.top, sign });

  for (const [m, B] of acc) {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(B.p, 3));
    g.setAttribute("normal", new THREE.Float32BufferAttribute(B.n, 3));
    g.setAttribute("uv", new THREE.Float32BufferAttribute(B.u, 2));
    g.computeBoundingSphere();
    const mesh = new THREE.Mesh(g, m); mesh.name = m.name; mesh.castShadow = mesh.receiveShadow = true;
    root.add(mesh);
  }
  return root;
}

// ================================================================================================================
// The 1911 terminal's base: the stone and brick walls along Canal St and Clinton St, the two clock fronts over
// Washington Blvd, the crossings, and the passages under the tracks. See the header for what was measured.
// ================================================================================================================
const WASHINGTON = { c: -2134.35, half: 21.25 };       // the clock fronts' middle and half length (z)
// The wall lines off OpenStreetMap's outlines, each from left to right as seen from its own street
const WALLS = {
  canalSouth: [-1645.4, -2080.1, -1645.9, -2113.1], canalFront: [-1645.9, -2113.1, -1646.9, -2155.6],
  canalMidA: [-1647.6, -2155.6, -1648.9, -2201], canalMidB: [-1648.9, -2201, -1649.3, -2262.9], canalRandolph: [-1649.3, -2262.9, -1649.8, -2288.3],
  canalShed: [-1649.8, -2288.3, -1650.9, -2304.3], canalNorth: [-1650.9, -2304.3, -1652.9, -2404.6],
  clintonNorth: [-1749.5, -2404.6, -1748.4, -2349.7], clintonShed: [-1748.4, -2349.7, -1746.9, -2288.3],
  clintonRandolph: [-1746.9, -2288.3, -1746.3, -2262.9], clintonMid: [-1746.3, -2262.9, -1743.8, -2155.6],
  clintonFront: [-1744.6, -2155.6, -1743.6, -2113.1], clintonSouth: [-1742.6, -2113.1, -1742.4, -2080.1],
  lakeEnd: [-1652.9, -2404.6, -1749.5, -2404.6],
};
/*
 * The train shed, off the 2025 aerial straightened between the two walls (refs/ortho-2025.jpg; s = metres from the Clinton St
 * wall, of 97). Sixteen slots, one over each track: a single one beside each wall and seven pairs between the platforms.
 */
const SHED = {
  west: [[-2080, -1742.5], [-2113.1, -1742.7], [-2155.6, -1743.8], [-2262.9, -1746.3], [-2288.35, -1746.9], [-2349.6, -1748.4], [-2404.6, -1749.5]],
  east: [[-2080, -1645.4], [-2113.1, -1645.9], [-2155.6, -1647.4], [-2201, -1648.9], [-2262.9, -1649.3], [-2288.35, -1649.8], [-2304.2, -1650.9], [-2404.6, -1652.9]],
  slots: [3.8, 12.05, 15.45, 23.65, 27.45, 35.6, 39.45, 47.65, 51.5, 59.65, 63.45, 71.7, 75.45, 83.8, 87.25, 95.3],
  platforms: [7.9, 19.6, 31.55, 43.6, 55.6, 67.6, 79.6, 91.3],
  lean: { 11: -1.8, 12: -1.1, 13: -1.8, 14: -0.65, 15: -1.7 },          // how far west these have curved by the roof's end
  endW: -2349.6, endE: -2304.2, split: 58.3,                            // the roof's two north ends, and where it steps back
  slotS: -2169.4, bandS: -2100.4,                                       // the slots' south ends; the flat strip by the tower
  frames: [-2184.6, -2215.6, -2231, -2246.6, -2262.4, -2275.2, -2288, -2317.8, -2333.8], joints: [-2200.2, -2302.5],
  crossings: [-2184.6, -2200.2, -2215.6, -2231, -2246.6, -2262.4, -2275.2, -2288, -2302.5, -2317.8, -2333.8],
  aprons: {                                                             // platforms north of the roof: z, west edge, east edge
    0: [[-2356.6, -1742.1, -1738.2]], 1: [[-2375, -1731.2, -1726.6], [-2388, -1730.6, -1726.9]],
    2: [[-2398, -1720.4, -1716.6], [-2411.5, -1720.4, -1717.2]], 3: [[-2365, -1707.6, -1703.8], [-2380.6, -1708.2, -1706.0]], 4: [[-2357.7, -1695.6, -1693.4]],
  },
  lake: [-1736.7, -1732.15, -1731.75, -1725.8, -1721.8, -1715.5, -1711.3, -1706.5, -1700.5, -1697.6],   // the ten tracks at Lake St's south side (the last is 1.9 m west of the aerial's, to stay on the deck)
  lakeN: [-1734.3, -1731.2, -1729.3, -1726.1, -1722.0, -1716.4, -1711.4, -1706.8, -1703.1, -1698.8],     // and at its north side
  // where they cross into ogilvie-embankment.js, and their lean there (dx/dz); refs/scripts/correct.py of that model prints these
  joint: [[-1732.21, -0.1383], [-1731.42, 0.0175], [-1727.69, -0.1176], [-1726.85, 0.04], [-1721.92, -0.0088], [-1716.66, 0.0197], [-1711.79, 0.0246], [-1706.37, -0.0167], [-1705.65, 0.1663], [-1701.45, 0.1832]],
  branches: [[[-2429, -1712.0], [-1714.41, 0.219]], [[-2424, -1706.8], [-1710.54, 0.211]]],              // two switches off the seventh and eighth: where each starts and where it crosses
  lanes: [0, 1, 2, 3, 4, 5, 6, 7, 7, 8, 8, 8, 9, 9, 9, 9],              // which of the ten each track runs into
  throat: {
    0: [[-2380, -1741.2]], 2: [[-2388, -1732.5]], 3: [[-2388, -1725]], 4: [[-2398, -1722.2]], 5: [[-2398, -1714.8]], 6: [[-2380, -1710]], 7: [[-2380, -1704.1]], 8: [[-2380, -1700.4]],
    9: [[-2325, -1687.8], [-2350, -1690.6], [-2380, -1697]], 10: [[-2330, -1685], [-2350, -1687.8], [-2380, -1695]], 11: [[-2330, -1681], [-2350, -1685], [-2380, -1693.8]],
    12: [[-2330, -1677], [-2350, -1682], [-2380, -1692]], 13: [[-2330, -1670.8], [-2350, -1678.5], [-2380, -1690.5]], 14: [[-2330, -1666.8], [-2350, -1675.3], [-2380, -1689.3]], 15: [[-2330, -1662], [-2350, -1672], [-2380, -1688.2]],
  },
};
const H = { spring: 4.0, crown: 4.85, string0: 5.9, string1: 6.5, cornice0: 12.55, cornice1: 13.5, wallTop: 13.9, lowTop: 7.3 };
const BAY = 4.13;                                      // one pilaster bay of the side walls, one arch below (photos, OSM length)
const SEEDED = (i) => { const s = Math.sin(i * 127.1 + 11.7) * 43758.5453; return s - Math.floor(s); };


function canvasTexture(THREE, w, h, draw, repeat = true) {
  if (typeof document === "undefined") return null;
  const c = document.createElement("canvas"); c.width = w; c.height = h;
  draw(c.getContext("2d"), w, h);
  const t = new THREE.CanvasTexture(c);
  if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.anisotropy = 8;
  if ("colorSpace" in t) t.colorSpace = THREE.SRGBColorSpace;
  return t;
}
const shade = (rgb, k) => `rgb(${rgb.map((v) => Math.max(0, Math.min(255, Math.round(v * k)))).join(",")})`;
// running-bond masonry: `cols` x `rows` units on the canvas, each a little lighter or darker
const masonry = (rgb, joint, cols, rows, gap, spread) => (g, w, h) => {
  g.fillStyle = joint; g.fillRect(0, 0, w, h);
  const bw = w / cols, bh = h / rows;
  for (let r = 0; r < rows; r++) for (let c = -1; c < cols; c++) {
    const i = r * 131 + ((c + cols) % cols) * 7;
    g.fillStyle = shade(rgb, 1 - spread / 2 + spread * SEEDED(i));
    g.fillRect((c + (r % 2 ? 0.5 : 0)) * bw + gap / 2, r * bh + gap / 2, bw - gap, bh - gap);
  }
};
// the openings' joinery: a many-paned window at the left, a pair of glazed doors under a transom at the right
const joinery = (g, w, h) => {
  g.fillStyle = "#262b2d"; g.fillRect(0, 0, w, h);
  const pane = (x, y, a, b, i) => { const k = 0.85 + 0.4 * SEEDED(i); g.fillStyle = shade([66, 80, 86], k); g.fillRect(x, y, a, b); g.fillStyle = shade([88, 104, 110], k); g.fillRect(x, y, a, b * 0.3); };
  for (let r = 0; r < 6; r++) for (let c = 0; c < 4; c++) pane(8 + c * 61, 8 + r * 84, 54, 76, r * 4 + c);
  const X = w / 2;
  for (let c = 0; c < 4; c++) pane(X + 10 + c * 60, 10, 52, 120, 40 + c);
  for (let c = 0; c < 2; c++) { pane(X + 24 + c * 116, 160, 92, 250, 50 + c); g.fillStyle = "#8d8a80"; g.fillRect(X + (c ? 134 : 116), 290, 6, 60); }
};
// the shed's white membrane, 6 m square: lapped sheets, a little soil along the laps
const membrane = (g, w, h) => {
  g.fillStyle = "#e9e8e3"; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 46; i++) { g.fillStyle = `rgba(150,143,128,${(0.02 + 0.05 * SEEDED(i)).toFixed(3)})`; g.fillRect(SEEDED(i + 90) * w * 0.9, SEEDED(i + 200) * h * 0.8, 6 + 26 * SEEDED(i + 300), 30 + 90 * SEEDED(i + 400)); }
  for (let i = 0; i < 3; i++) { g.fillStyle = "rgba(150,144,130,0.16)"; g.fillRect(i * w / 3, 0, 7, h); g.fillStyle = "rgba(130,124,112,0.3)"; g.fillRect(i * w / 3, 0, 2, h); }
  g.fillStyle = "rgba(130,124,112,0.22)"; g.fillRect(0, 0, w, 2);
};
function buildViaduct({ THREE, root, sx, sz, mat, M, slabTop, sign }) {
  const V3 = THREE.Vector3;
  // ---- materials: one per look ----
  const stoneTex = canvasTexture(THREE, 512, 512, masonry([176, 163, 145], "#857a6b", 4, 8, 3, 0.14));
  const brickTex = canvasTexture(THREE, 512, 512, masonry([170, 153, 127], "#8c7f6b", 10, 30, 2, 0.15));
  const paneTex = canvasTexture(THREE, 512, 512, joinery, false);
  const roofTex = canvasTexture(THREE, 512, 512, membrane);
  const signTex = sign ? canvasTexture(THREE, 2048, 598, sign, false) : null;   // (a painter: (context, width, height))
  const W = {
    ashlar: mat("ashlar", stoneTex ? 0xffffff : 0xa89d8e, 0.95, 0, { vertexColors: true, ...(stoneTex ? { map: stoneTex } : {}) }),
    brick: mat("tan-brick", brickTex ? 0xffffff : 0xa8916f, 0.95, 0, { vertexColors: true, ...(brickTex ? { map: brickTex } : {}) }),
    trim: mat("stone-trim", 0xab9d89, 0.95), soot: mat("stone-sooted", 0x82776a, 0.98), clean: mat("stone-clean", 0xbbae9b, 0.92),
    plinth: mat("plinth-granite", 0x877e73, 0.95),
    panes: mat("viaduct-windows", paneTex ? 0xffffff : 0x3e494d, 0.6, 0, paneTex ? { map: paneTex } : {}),
    clock: mat("clock-face", 0xf2f0e8, 0.8, 0, { emissive: 0x2c2b28 }), black: mat("clock-black", 0x25262a, 0.8),
    painted: mat("painted-steel", 0x857b6f, 0.85), under: mat("under-track-steel", 0x474540, 0.9),
    soffit: mat("under-track-deck", 0x4c4943, 0.95),
    white: mat("whitewash", 0x8a8172, 0.95),
    walk: mat("shaded-walk", 0x6f6b63, 0.95),
    lamp: mat("lamp", 0xfff0cf, 0.8, 0, { emissive: 0xffd58a }),
    ...(sign ? { sign: mat("sign", 0xffffff, 0.8, 0, signTex ? { map: signTex } : {}) } : {}), board: mat("dark-metal", 0x2b2c2e, 0.85),
    roof: mat("shed-membrane", roofTex ? 0xffffff : 0xe9e8e3, 0.95, 0, roofTex ? { map: roofTex } : {}), oldRoof: mat("shed-membrane-old", 0xcbc9c1, 0.95),
    slot: mat("shed-slot-glass", 0x34393b, 0.7), bar: mat("shed-slot-bars", 0x8b979b, 0.9), seam: mat("shed-seams", 0xc9c6bc, 0.95), vent: mat("shed-vents", 0x5b5a56, 0.9), soil: mat("shed-soil", 0x99917f, 1),
    throat: mat("throat-ballast", 0x8d877e, 1), tie: mat("ties", 0x5a5048, 1),
    canopy: mat("canopy-copper", 0x7f9c8d, 0.85, 0, { side: THREE.DoubleSide }),
  };
  const TILE = new Map([[W.ashlar, [4.8, 4.8]], [W.brick, [2.2, 2.2]]]);   // metres per texture tile
  // soot by height: darker just under the string course and under the cornice, a little at the foot
  const near = (y, a, b) => y <= b && y >= a ? (y - a) / (b - a) : 0;
  const sootAt = (y) => 1 - 0.3 * near(y, 4.9, H.string0) - 0.34 * near(y, 11, H.cornice0) - 0.12 * near(1.6 - y, 0, 1.6);

  // ---- merged geometry, in a wall's own frame: u along it, y up, d out from it ----
  const acc = new Map();
  const tri = (m, pts, uvs) => {                       // three corners, counter-clockwise from outside
    if (!acc.has(m)) acc.set(m, { p: [], n: [], u: [], c: [] });
    const B = acc.get(m), [a, b, c] = pts;
    const e = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], f = [c[0] - a[0], c[1] - a[1], c[2] - a[2]];
    const n = [e[1] * f[2] - e[2] * f[1], e[2] * f[0] - e[0] * f[2], e[0] * f[1] - e[1] * f[0]], l = Math.hypot(...n);
    if (l < 1e-7) return;
    for (let i = 0; i < 3; i++) {
      B.p.push(pts[i][0] + sx, pts[i][1], pts[i][2] + sz); B.n.push(n[0] / l, n[1] / l, n[2] / l); B.u.push(uvs[i][0], uvs[i][1]);
      const k = sootAt(pts[i][1]); B.c.push(k, k * 0.995, k * 0.985);
    }
  };
  const quad = (m, p, uv) => { tri(m, [p[0], p[1], p[2]], [uv[0], uv[1], uv[2]]); tri(m, [p[0], p[2], p[3]], [uv[0], uv[2], uv[3]]); };
  const frame = ([ax, az, bx, bz]) => {
    const L = Math.hypot(bx - ax, bz - az), ux = (bx - ax) / L, uz = (bz - az) / L;
    return { L, ax, az, ux, uz, at: (u, y, d) => [ax + u * ux - d * uz, y, az + u * uz + d * ux], basis: new THREE.Matrix4().makeBasis(new V3(ux, 0, uz), new V3(0, 1, 0), new V3(-uz, 0, ux)) };
  };
  const tileOf = (m) => TILE.get(m) || [1, 1];
  // a box in a wall's frame; `ys` cuts its outer face into courses so the soot can grade
  const lbox = (f, m, u0, u1, y0, y1, d0, d1, ys = []) => {
    const [tu, tv] = tileOf(m), uv = (a, b) => [a / tu, b / tv];
    const cut = [y0, ...ys.filter((y) => y > y0 + 0.01 && y < y1 - 0.01), y1];
    for (let i = 0; i + 1 < cut.length; i++) {
      const a = cut[i], b = cut[i + 1];
      quad(m, [f.at(u0, a, d1), f.at(u1, a, d1), f.at(u1, b, d1), f.at(u0, b, d1)], [uv(u0, a), uv(u1, a), uv(u1, b), uv(u0, b)]);
      quad(m, [f.at(u1, a, d0), f.at(u0, a, d0), f.at(u0, b, d0), f.at(u1, b, d0)], [uv(u1, a), uv(u0, a), uv(u0, b), uv(u1, b)]);
      quad(m, [f.at(u1, a, d1), f.at(u1, a, d0), f.at(u1, b, d0), f.at(u1, b, d1)], [uv(d1, a), uv(d0, a), uv(d0, b), uv(d1, b)]);
      quad(m, [f.at(u0, a, d0), f.at(u0, a, d1), f.at(u0, b, d1), f.at(u0, b, d0)], [uv(d0, a), uv(d1, a), uv(d1, b), uv(d0, b)]);
    }
    quad(m, [f.at(u0, y1, d1), f.at(u1, y1, d1), f.at(u1, y1, d0), f.at(u0, y1, d0)], [uv(u0, d1), uv(u1, d1), uv(u1, d0), uv(u0, d0)]);
    if (y0 > 0.01) quad(m, [f.at(u0, y0, d0), f.at(u1, y0, d0), f.at(u1, y0, d1), f.at(u0, y0, d1)], [uv(u0, d0), uv(u1, d0), uv(u1, d1), uv(u0, d1)]);
  };
  // a counter-clockwise polygon (a, b) pushed from w0 to w1; `at(a, b, w)` places it, right-handed
  const extrude = (m, poly, w0, w1, at) => {
    const [tu, tv] = tileOf(m), uv = (a, b) => [a / tu, b / tv];
    const area = poly.reduce((s, p, i) => { const q = poly[(i + 1) % poly.length]; return s + p[0] * q[1] - q[0] * p[1]; }, 0);
    const P = area > 0 ? poly : [...poly].reverse();
    for (const t of THREE.ShapeUtils.triangulateShape(P.map(([a, b]) => new THREE.Vector2(a, b)), [])) {
      const q = t.map((i) => P[i]), s = (q[1][0] - q[0][0]) * (q[2][1] - q[0][1]) - (q[2][0] - q[0][0]) * (q[1][1] - q[0][1]);
      if (s < 0) q.reverse();
      tri(m, q.map(([a, b]) => at(a, b, w1)), q.map(([a, b]) => uv(a, b)));
      tri(m, [...q].reverse().map(([a, b]) => at(a, b, w0)), [...q].reverse().map(([a, b]) => uv(a, b)));
    }
    P.forEach((p, i) => { const q = P[(i + 1) % P.length], l = Math.hypot(q[0] - p[0], q[1] - p[1]);
      if (at.skip && at.skip(p, q)) return;
      quad(m, [at(...p, w1), at(...p, w0), at(...q, w0), at(...q, w1)], [uv(w1, 0), uv(w0, 0), uv(w0, l), uv(w1, l)]); });
  };
  const upright = (f) => (u, y, d) => f.at(u, y, d);                       // a wall slab with openings: polygon in (u, y)
  const along = (f) => (d, y, w) => f.at(-w, y, d);                        // a moulding: profile in (d, y), run along u
  const moulding = (f, m, prof, u0, u1) => extrude(m, prof, -u1, -u0, along(f));
  const plan = (x, z, w) => [x, w, -z];                                    // a slab: polygon in (x, -z), height w

  // ---- repeated parts, instanced ----
  const wedge = new THREE.BoxGeometry(1, 1, 1);        // an arch stone, wider at its outer end
  { const p = wedge.attributes.position; for (let i = 0; i < p.count; i++) p.setX(i, p.getX(i) * (p.getY(i) > 0 ? 1.12 : 0.88)); }
  const lathe = (pts, n) => new THREE.LatheGeometry(pts.map(([r, y]) => new THREE.Vector2(r, y)), n);
  const cube = new THREE.BoxGeometry(1, 1, 1), sheet = new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2);
  const KIT = {
    block: [cube, W.trim], sooted: [cube, W.soot], cleaned: [cube, W.clean], foot: [cube, W.plinth], stone: [wedge, W.trim],
    shaft: [lathe([[0.44, 0], [0.44, 0.14], [0.37, 0.24], [0.365, 1.3], [0.35, 1.31], [0.36, 1.34], [0.345, 2.6], [0.33, 2.61], [0.34, 2.64], [0.31, 3.75], [0.34, 3.8], [0.34, 3.86], [0.42, 4.0]], 14), W.trim],
    baluster: [lathe([[0.13, 0], [0.13, 0.09], [0.075, 0.16], [0.15, 0.38], [0.07, 0.74], [0.09, 0.8], [0.13, 0.96], [0.13, 1.05]], 8), W.clean],
    boss: [new THREE.CylinderGeometry(0.24, 0.27, 0.1, 14).rotateX(Math.PI / 2), W.trim],
    painted: [cube, W.painted], steel: [cube, W.under], lamp: [cube, W.lamp], globe: [new THREE.IcosahedronGeometry(0.2, 1), W.lamp],
    roofbar: [cube, W.oldRoof], vent: [cube, W.vent], post: [cube, M.steel], bar: [sheet, W.bar], soil: [sheet, W.soil],
    tie: [new THREE.PlaneGeometry(2.5, 0.26).rotateX(-Math.PI / 2), W.tie], dark: [cube, W.board], ink: [cube, W.black], whitewash: [cube, W.white],
  };
  const placed = {}; let serial = 0;
  // one part: its centre (u, y, d) in the wall's frame, its size, and a turn in the wall's plane
  const put = (f, kind, u, y, d, su = 1, sy = 1, sd = 1, turn = 0) => {
    const m4 = f.basis.clone(); if (turn) m4.multiply(new THREE.Matrix4().makeRotationZ(turn));
    m4.scale(new V3(su, sy, sd)); const p = f.at(u, y, d); m4.setPosition(p[0] + sx, p[1], p[2] + sz);
    const plain = kind === "roofbar" || kind === "vent" || kind === "post" || kind === "bar" || kind === "lamp" || kind === "globe" || kind === "ink" || kind === "dark";
    const k = plain ? 1 : (0.9 + 0.17 * SEEDED(++serial)) * (kind === "steel" || kind === "whitewash" || kind === "soil" ? 1 : sootAt(y));
    (placed[kind] ||= []).push([m4, k]);
  };

  // ---- shared pieces of wall ----
  const arc = (c, half, spring, crown, n = 10) => {    // a segmental arch, left springing to right
    const rise = crown - spring, R = (half * half + rise * rise) / (2 * rise), t = Math.asin(half / R), cy = crown - R;
    return { R, t, cy, pts: Array.from({ length: n + 1 }, (_, i) => { const a = -t + 2 * t * i / n; return [c + R * Math.sin(a), cy + R * Math.cos(a)]; }) };
  };
  // the storey at the street: one slab with every opening cut out of it. holes: { c, half, spring, crown, sill, flat }
  const pierced = (f, m, u0, u1, top, d0, d1, holes) => {
    const P = [[u0, 0]];
    for (const h of holes) {
      P.push([h.c - h.half, 0]);
      if (h.flat) P.push([h.c - h.half, h.crown], [h.c + h.half, h.crown]); else for (const p of arc(h.c, h.half, h.spring, h.crown).pts) P.push(p);
      P.push([h.c + h.half, 0]);
    }
    P.push([u1, 0], [u1, top], [u0, top]);
    const at = upright(f); at.skip = (p, q) => p[1] < 0.01 && q[1] < 0.01;   // (nothing faces the ground)
    extrude(m, P, d0, d1, at);
  };
  const archStones = (f, h, n, top, cap, out) => {
    const a = arc(h.c, h.half, h.spring, h.crown), pitch = 2 * a.t / n;
    for (let i = 0; i < n; i++) {
      const t = -a.t + pitch * (i + 0.5), yi = a.cy + a.R * Math.cos(t), len = Math.min(cap, (top - yi) / Math.cos(t)), r = a.R + len / 2 - 0.03;
      put(f, "stone", h.c + r * Math.sin(t), a.cy + r * Math.cos(t), out / 2 - 0.13, (a.R + len / 2) * pitch * 0.84, len, out + 0.26, -t);
    }
  };
  const bands = (f, kind, u0, u1, y0, y1, pitch, d0, d1) => {
    const n = Math.round((y1 - y0) / pitch), s = (y1 - y0) / n;
    for (let i = 0; i < n; i++) put(f, kind, (u0 + u1) / 2, y0 + s * (i + 0.5), (d0 + d1) / 2, u1 - u0, s - 0.1, d1 - d0);
  };
  const STRING = (k) => [[-0.2, 5.87], [0.18 * k, 5.87], [0.24 * k, 6.08], [0.46 * k, 6.18], [0.46 * k, 6.36], [0.06, H.string1], [-0.2, H.string1]];
  const SLICES = [1.6, 4.9, H.string0, 11, H.cornice0];

  /*
   * A side wall: arched openings between banded piers at the street, then (where the shed's roof is) tan brick panels
   * between pilasters under a cornice. `kind(i)` names each bay's opening.
   */
  const sideWall = (f, u0, u1, { tall = true, kind = () => "window", lower = true, top = H.lowTop, trims = true, skip = () => false } = {}) => {
    const n = Math.max(1, Math.round((u1 - u0) / BAY)), w = (u1 - u0) / n, holes = [];
    if (lower) {
      for (let i = 0; i < n; i++) {
        const k = kind(i), wide = k === "shop", c = u0 + w * (i + 0.5);
        holes.push({ c, half: wide ? 1.4 : 1.02, spring: wide ? 3.1 : 3.3, crown: wide ? 3.95 : 3.9, k });
      }
      pierced(f, W.brick, u0, u1, trims ? H.string0 : top, -0.5, 0, holes);
      holes.forEach((h, i) => {
        archStones(f, h, 9, 5.3, 0.95, 0.12);
        const s0 = h.k === "window" ? 1.3 : 0.02, a = h.k === "window" ? 0 : 0.5, top0 = h.crown + 0.02;
        quad(W.panes, [f.at(h.c - h.half, s0, -0.34), f.at(h.c + h.half, s0, -0.34), f.at(h.c + h.half, top0, -0.34), f.at(h.c - h.half, top0, -0.34)], [[a, 0], [a + 0.5, 0], [a + 0.5, 1], [a, 1]]);
        if (h.k === "window") put(f, "foot", h.c, 0.65, -0.12, h.half * 2 - 0.02, 1.3, 0.42);
        const l = i ? holes[i - 1].c + holes[i - 1].half : u0, r = h.c - h.half;
        for (const [a0, b0] of [[l, r], ...(i === n - 1 ? [[h.c + h.half, u1]] : [])]) {
          put(f, "foot", (a0 + b0) / 2, 0.62, -0.1, b0 - a0 + 0.04, 1.24, 0.5);
          bands(f, "block", a0 + 0.02, b0 - 0.02, 1.27, 3.3, 0.5, -0.3, 0.08);
        }
      });
    }
    if (trims) moulding(f, W.soot, STRING(0.8), u0 - 0.03, u1 + 0.03);
    if (!tall) {
      if (trims) { lbox(f, W.brick, u0, u1, H.string1 - 0.02, top, -0.4, 0); lbox(f, W.clean, u0, u1, top, top + 0.14, -0.48, 0.08); }
      return;
    }
    lbox(f, W.brick, u0, u1, H.string0, H.wallTop, -0.5, 0, SLICES);
    lbox(f, W.clean, u0, u1, H.wallTop, H.wallTop + 0.16, -0.58, 0.1);
    moulding(f, W.soot, [[-0.1, 12.3], [0.24, 12.3], [0.3, 12.55], [0.6, 12.7], [0.62, 12.98], [0.1, 13.15], [-0.1, 13.15]], u0, u1);
    for (let i = 0; i <= n; i++) {                     // the pilasters, with stone caps and feet
      const c = Math.min(Math.max(u0 + w * i, u0 + 0.5), u1 - 0.5);
      lbox(f, W.brick, c - 0.46, c + 0.46, H.string1, 11.8, 0, 0.26, SLICES);
      put(f, "block", c, 11.98, 0.16, 1.16, 0.36, 0.42); put(f, "block", c, 6.68, 0.15, 1.08, 0.4, 0.38);
    }
    for (let i = 0; i < n; i++) if (!skip(u0 + w * (i + 0.5))) lbox(f, W.brick, u0 + w * (i + 0.5) - 1.1, u0 + w * (i + 0.5) + 1.1, 7.25, 11.3, 0, 0.07, SLICES);
  };

  // the flat steel openings: a panelled lintel on panelled posts. posts are [u, width]
  const steelFront = (f, u0, u1, posts, y0, y1) => {
    lbox(f, W.painted, u0, u1, y0, y1, -0.9, 0.05);
    put(f, "painted", (u0 + u1) / 2, y0 + 0.1, 0.07, u1 - u0, 0.2, 0.12); put(f, "painted", (u0 + u1) / 2, y1 - 0.1, 0.07, u1 - u0, 0.2, 0.12);
    posts.forEach(([u, w], i) => {
      lbox(f, W.painted, u - w / 2, u + w / 2, 0.55, y0 + 0.01, -0.8, 0.1);
      put(f, "foot", u, 0.28, -0.35, w + 0.4, 0.56, 1.3); put(f, "painted", u, y0 - 0.12, -0.35, w + 0.24, 0.24, 1.16);
      put(f, "painted", u, (y0 + y1) / 2, 0.1, w, y1 - y0 - 0.5, 0.14); put(f, "painted", u, 2.4, 0.11, w - 0.34, 2.7, 0.06);
      if (i) { const p = posts[i - 1], a = p[0] + p[1] / 2 + 0.3, b = u - w / 2 - 0.3; if (b - a > 0.6) put(f, "painted", (a + b) / 2, (y0 + y1) / 2, 0.06, b - a, y1 - y0 - 0.62, 0.06); }
    });
  };

  // ---- the clock ----
  const clock = (f, c, y, d) => {
    const flat = (m, r0, r1, a0, a1, n, w) => {        // a flat ring, facing out
      for (let i = 0; i < n; i++) { const a = a0 + (a1 - a0) * i / n, b = a0 + (a1 - a0) * (i + 1) / n, p = (r, t) => f.at(c + r * Math.sin(t), y + r * Math.cos(t), w);
        const z = [[0, 0], [0, 0], [0, 0], [0, 0]];
        if (r0 > 0) quad(m, [p(r0, a), p(r0, b), p(r1, b), p(r1, a)], z); else tri(m, [p(0, 0), p(r1, b), p(r1, a)], z); }
    };
    flat(W.clock, 0, 1.16, 0, 2 * Math.PI, 40, d + 0.03);
    flat(W.black, 1.07, 1.12, 0, 2 * Math.PI, 40, d + 0.05); flat(W.black, 0.98, 1.01, 0, 2 * Math.PI, 40, d + 0.05); flat(W.black, 0.6, 0.63, 0, 2 * Math.PI, 40, d + 0.05);
    for (let i = 0; i < 60; i++) { const t = i * Math.PI / 30; put(f, "ink", c + 1.04 * Math.sin(t), y + 1.04 * Math.cos(t), d + 0.045, i % 5 ? 0.018 : 0.045, 0.07, 0.02, -t); }
    // the hours as strokes: each [offset across, lean] in a numeral; feet toward the middle
    const ROMAN = ["XII", "I", "II", "III", "IIII", "V", "VI", "VII", "VIII", "IX", "X", "XI"], WIDE = { I: 0.085, V: 0.16, X: 0.17 };
    ROMAN.forEach((s, h) => {
      const t = h * Math.PI / 6, W0 = [...s].reduce((q, ch) => q + WIDE[ch], 0); let x = -W0 / 2, layer = 0;
      const stroke = (o, lean, thick) => { const r = 0.805; put(f, "ink", c + r * Math.sin(t) + o * Math.cos(t), y + r * Math.cos(t) - o * Math.sin(t), d + 0.045 + 0.004 * (layer++ % 2), thick, 0.29 / Math.cos(lean), 0.02, -t + lean); };
      for (const ch of s) {
        const m = x + WIDE[ch] / 2;
        if (ch === "I") stroke(m, 0, 0.042); else if (ch === "V") { stroke(m - 0.032, 0.2, 0.046); stroke(m + 0.032, -0.2, 0.022); } else { stroke(m, 0.42, 0.046); stroke(m, -0.42, 0.022); }
        x += WIDE[ch];
      }
    });
    const hand = (deg, len, wide, w) => { const t = deg * Math.PI / 180, r = len / 2 - 0.13; put(f, "ink", c + r * Math.sin(t), y + r * Math.cos(t), d + w, wide, len + 0.26, 0.025, -t); };
    hand(304.5, 0.6, 0.085, 0.085); hand(54, 0.95, 0.055, 0.115); put(f, "ink", c, y, d + 0.1, 0.15, 0.15, 0.07, Math.PI / 4);   // 10:09
    // the carved wreath round the face
    const ringAt = (r0, r1, n) => { const o = [], q = []; for (let i = 0; i < n; i++) { const a = i / n * 2 * Math.PI; o.push([c + r1 * Math.sin(a), y + r1 * Math.cos(a)]); q.push([c + r0 * Math.sin(a), y + r0 * Math.cos(a)]); }
      for (let i = 0; i < n; i++) { const j = (i + 1) % n; const at = upright(f); extrude(W.trim, [q[i], o[i], o[j], q[j]], d - 0.05, d + 0.16, Object.assign((a, b, w) => f.at(a, b, w), { skip: (p1, p2) => (p1 === q[i] && p2 === o[i]) || (p1 === o[i] && p2 === q[i]) || (p1 === o[j] && p2 === q[j]) || (p1 === q[j] && p2 === o[j]) })); } };
    ringAt(1.16, 1.56, 40);
    for (let i = 0; i < 28; i++) { const t = i * Math.PI / 14; put(f, "block", c + 1.37 * Math.sin(t), y + 1.37 * Math.cos(t), d + 0.17, 0.2, 0.24, 0.1, -t + 0.35); }
  };

  /*
   * A clock front, 42.5 m long. Arches 8.3 m apart over the three carriageways, narrower ones over the sidewalks, a column
   * over each pier and each keystone; on Clinton St the three middle ones are flat steel spans.
   */
  const front = (f, steel) => {
    const c = f.L / 2, L = f.L, off = (o) => c + o;
    const big = [-8.3, 0, 8.3].map((o) => ({ c: off(o), half: 3.4, spring: H.spring, crown: H.crown }));
    const small = [-15.5, 15.5].map((o) => ({ c: off(o), half: 2.35, spring: H.spring, crown: 4.75 }));
    const holes = steel ? [small[0], { c, half: 11.7, crown: 5.7, flat: true }, small[1]] : [small[0], ...big, small[1]];
    pierced(f, W.ashlar, 0, L, H.string0, -1, 0, holes);
    for (const h of small) archStones(f, h, 11, 5.75, 1.3, 0.22);
    if (!steel) for (const h of big) { archStones(f, h, 15, 5.75, 1.3, 0.22); put(f, "block", h.c, 5.33, 0.16, 0.62, 1.12, 0.42); put(f, "cleaned", h.c, 5.6, 0.3, 0.7, 0.34, 0.34); }
    // the banded piers and their granite feet; the end pavilions are banded to the cornice
    const piers = [[-12.42, 1.45], ...(steel ? [] : [[-4.15, 1.5], [4.15, 1.5]]), [12.42, 1.45]];
    for (const [o, w] of piers) {
      put(f, "foot", off(o), 0.72, -0.5, w + 0.3, 1.44, 1.34); bands(f, "block", off(o) - w / 2 - 0.09, off(o) + w / 2 + 0.09, 1.46, H.spring, 0.5, -1.08, 0.13);
      put(f, "sooted", off(o), 5.15, 0.17, 0.44, 1.0, 0.3);
    }
    for (const s of [-1, 1]) {
      const a = off(s * 17.85), b = off(s * 21.25), u0 = Math.min(a, b), u1 = Math.max(a, b), q0 = Math.min(off(s * 19.2), b), q1 = Math.max(off(s * 19.2), b);
      put(f, "foot", (u0 + u1) / 2 + s * 0.02, 0.72, -0.5, 3.6, 1.44, 1.34); bands(f, "block", u0 - 0.06, u1 + 0.06, 1.46, H.spring, 0.5, -1.08, 0.1);
      bands(f, "block", q0 - 0.03, q1 + 0.03, H.spring + 0.03, H.string0 - 0.03, 0.5, -0.3, 0.1); bands(f, "block", q0 - 0.03, q1 + 0.03, H.string1 + 0.05, 11.5, 0.5, -0.3, 0.12);
    }
    if (steel) steelFront(f, off(-11.72), off(11.72), [[off(-11.4), 0.5], [off(-4.15), 1.0], [off(4.15), 1.0], [off(11.4), 0.5]], 4.5, 5.72);
    // the upper storey
    lbox(f, W.ashlar, 0, L, H.string0, H.cornice0 + 0.1, -0.6, 0, SLICES);
    moulding(f, W.soot, STRING(1), -0.1, L + 0.1);
    lbox(f, W.ashlar, -0.02, L + 0.02, 11.52, H.cornice0, -0.3, 0.52);           // the entablature the columns carry
    moulding(f, W.soot, [[-0.5, H.cornice0], [0.56, H.cornice0], [0.64, 12.8], [1.0, 12.92], [1.06, 13.2], [1.14, 13.34], [0.3, H.cornice1], [-0.5, H.cornice1]], -0.35, L + 0.35);
    for (const o of [-18.55, -12.45, -8.3, -4.15, 0, 4.15, 8.3, 12.45, 18.55]) {
      put(f, "block", off(o), 6.91, 0.36, 1.0, 0.86, 0.76); put(f, "shaft", off(o), 7.32, 0.3); put(f, "block", off(o), 11.42, 0.28, 0.9, 0.2, 0.62);
      put(f, "boss", off(o), 12.05, 0.55);
    }
    for (const o of [-15.5, -10.375, -6.225, -2.075, 2.075, 6.225, 10.375, 15.5]) {   // the blind windows
      const u = off(o);
      lbox(f, W.brick, u - 1.0, u + 1.0, 7.0, 10.42, -0.1, 0.02);
      for (const s of [-1, 1]) put(f, "block", u + s * 1.17, 8.72, 0.05, 0.34, 3.44, 0.2);
      put(f, "block", u, 10.62, 0.06, 2.9, 0.4, 0.22); put(f, "block", u, 11.0, 0.05, 2.5, 0.36, 0.14); put(f, "sooted", u, 11.27, 0.12, 2.96, 0.18, 0.36);
      put(f, "block", u, 6.93, 0.08, 2.9, 0.16, 0.26); put(f, "boss", u, 6.68, 0.03, 0.6, 0.6, 0.8);
    }
    // the balustrade between solid piers
    lbox(f, W.clean, 0, L, H.cornice1 - 0.01, 14.35, -0.45, 0.28);
    for (const s of [-1, 1]) {
      const span = (a, b) => [Math.min(off(s * a), off(s * b)), Math.max(off(s * a), off(s * b))];
      { const [a, b] = span(18.4, 21.25); lbox(f, W.clean, a, b, 14.34, 16.0, -0.5, 0.34); lbox(f, W.clean, a - 0.1, b + 0.1, 16.0, 16.26, -0.6, 0.44); }
      { const [a, b] = span(4.6, 18.42); lbox(f, W.clean, a, b, 15.39, 15.72, -0.4, 0.23); }
      for (const [o, w] of [[12.45, 0.95], [8.3, 0.95], [15.42, 0.4]]) { put(f, "cleaned", off(s * o), 15.1, -0.085, w, 1.54, w > 0.5 ? 0.78 : 0.66); if (w > 0.5) put(f, "cleaned", off(s * o), 15.95, -0.085, w + 0.18, 0.2, 0.94); }
      for (const [a, b] of [[4.75, 7.8], [8.8, 11.95], [12.95, 15.2], [15.64, 18.38]]) {
        const n = Math.round((b - a) / 0.43); for (let i = 0; i < n; i++) put(f, "baluster", off(s * (a + (b - a) * (i + 0.5) / n)), 14.345, -0.085);
      }
      // the scrolled shoulder beside the clock's frame
      const sh = [[2.5, 13.6], [4.72, 13.6], [4.72, 15.95], [4.45, 16.12], [4.1, 16.08], [3.85, 15.88], [3.5, 15.9], [3.1, 16.2], [2.8, 16.62], [2.5, 16.7]].map(([o, y]) => [off(s * o), y]);
      extrude(W.clean, sh, -0.42, 0.25, upright(f)); put(f, "boss", off(s * 4.32), 15.78, 0.26, 1, 1, 1);
      // the frame's side strips and their caps
      lbox(f, W.trim, ...span(1.95, 2.6), 13.6, 16.75, -0.66, 0.52); lbox(f, W.clean, ...span(1.84, 2.74), 16.75, 17.0, -0.76, 0.64);
      for (let i = 0; i < 7; i++) put(f, "block", off(s * 2.27), 14.35 + i * 0.34, 0.52, 0.3, 0.26, 0.1);
    }
    const cy = 15.62, hoodAt = (r, n, a0) => Array.from({ length: n + 1 }, (_, i) => { const a = -a0 + 2 * a0 * i / n; return [off(r * Math.sin(a)), cy + r * Math.cos(a)]; });
    extrude(W.trim, [[off(-2.0), 13.6], [off(2.0), 13.6], ...hoodAt(2.25, 18, 1.09).reverse()], -0.6, 0.36, upright(f));
    { const a = hoodAt(2.2, 18, 1.02), b = hoodAt(2.52, 18, 1.02); for (let i = 0; i < 18; i++) extrude(W.clean, [a[i], a[i + 1], b[i + 1], b[i]], -0.72, 0.66, Object.assign((u, y, d) => f.at(u, y, d), { skip: (p, q) => (i > 0 && (p === a[i] && q === b[i] || p === b[i] && q === a[i])) || (i < 17 && (p === a[i + 1] && q === b[i + 1] || p === b[i + 1] && q === a[i + 1])) })); }
    clock(f, c, cy, 0.36);
    return c;
  };

  // ---- the walls, street by street ----
  const F = Object.fromEntries(Object.entries(WALLS).map(([k, v]) => [k, frame(v)]));
  const every = (n, a, b) => (i) => i % n === n - 1 ? a : b;
  sideWall(F.canalSouth, 0, F.canalSouth.L, { kind: every(4, "shop", "window") });
  const canalKind = (i) => i < 4 || i > 21 ? "window" : i % 6 === 3 ? "shop" : "door";
  sideWall(F.canalMidA, 0, F.canalMidA.L, { kind: canalKind }); sideWall(F.canalMidB, 0, F.canalMidB.L, { kind: (i) => canalKind(i + 11) });
  sideWall(F.canalShed, 0, F.canalShed.L, { kind: () => "window" });
  sideWall(F.canalNorth, 0, F.canalNorth.L, { tall: false, kind: every(5, "shop", "window") });
  sideWall(F.clintonNorth, 0, F.clintonNorth.L, { tall: false, kind: every(4, "shop", "window") });
  sideWall(F.clintonShed, 0, F.clintonShed.L, { kind: every(4, "shop", "window") });
  sideWall(F.clintonMid, 0, F.clintonMid.L, { kind: (i) => i % 5 === 2 ? "shop" : i % 5 === 4 ? "door" : "window" });
  sideWall(F.clintonSouth, 0, F.clintonSouth.L, { kind: every(3, "shop", "window") });
  front(F.canalFront, false);
  const adAt = front(F.clintonFront, true);
  // the two crossings of Randolph St: steel at the street, the brick storey carried across
  for (const f of [F.canalRandolph, F.clintonRandolph]) {
    const flip = f === F.clintonRandolph, u = (z) => flip ? z - f.az : f.az - z, g = [-2263.15, ...RANDOLPH_ROWS, -2288.05].map(u).sort((a, b) => a - b);
    sideWall(f, 0, f.L, { lower: false });
    steelFront(f, Math.min(u(-2262.9), u(-2288.3)), Math.max(u(-2262.9), u(-2288.3)), g.map((v, i) => [v, i === 0 || i === g.length - 1 ? 0.5 : 0.9]), 4.4, H.string0);
  }
  // the end of the block at Lake St, beside and under the viaduct; a parapet only where no track leaves
  sideWall(F.lakeEnd, 0, F.lakeEnd.L, { tall: false, trims: false, top: 4.98, kind: () => "window" });
  for (const [x0, x1] of [[-1652.9, -1695.6], [-1744.4, -1749.5]]) { const a = -1652.9 - x0, b = -1652.9 - x1; lbox(F.lakeEnd, W.brick, a, b, 4.97, H.lowTop, -0.4, 0); lbox(F.lakeEnd, W.clean, a, b, H.lowTop, H.lowTop + 0.14, -0.48, 0.08); }
  // a short return beside the tower's podium
  { const f = frame([-1742.35, -2080.25, -1738.9, -2080.25]); lbox(f, W.brick, 0, f.L, 0, H.wallTop, -0.4, 0, SLICES); lbox(f, W.clean, 0, f.L, H.wallTop, H.wallTop + 0.16, -0.48, 0.1); }

  // ---- the deck, out to the walls ----
  const inner = (names, d) => names.flatMap((k) => { const f = F[k]; return [f.at(0, 0, d), f.at(f.L, 0, d)]; }).map((p) => [p[0], -p[2]]);
  const east = inner(["canalSouth", "canalFront", "canalMidA", "canalMidB", "canalRandolph", "canalShed", "canalNorth"], -0.3);
  const west = inner(["clintonNorth", "clintonShed", "clintonRandolph", "clintonMid", "clintonFront", "clintonSouth"], -0.3);
  const tidy = (r) => r.filter((p, i) => { const q = r[(i + 1) % r.length]; return Math.hypot(p[0] - q[0], p[1] - q[1]) > 0.02; });
  { const ring = tidy([...east, ...west]).map(([x, y]) => [x, Math.min(y, 2404.4)]);
    extrude(M.concrete, ring, 4.8, slabTop, plan); extrude(W.soffit, ring, 4.5, 4.8, plan); }
  // north of the roof the deck is ballast from wall to wall
  { const N = [...inner(["canalNorth"], -0.3), ...inner(["clintonNorth"], -0.3)].map(([x, y]) => [x, Math.min(y, 2404.4)]); extrude(W.throat, [...N, [-1748, 2349.7], [-1690.6, 2349.7], [-1689.3, 2304.3]], slabTop - 0.05, slabTop + 0.03, plan); }

  // ---- a sign on the Clinton St front, only if the caller brings one ----
  if (sign) { const f = F.clintonFront, c = adAt, w = 14.63 / 2, y0 = 7.0, y1 = 8.25, y2 = 12.52;
    lbox(f, W.board, c - w - 0.1, c + w + 0.1, y0, y2 + 0.08, 1.2, 1.42);
    quad(W.sign, [f.at(c - w, y1, 1.45), f.at(c + w, y1, 1.45), f.at(c + w, y2, 1.45), f.at(c - w, y2, 1.45)], [[0, 0], [1, 0], [1, 1], [0, 1]]);
    for (let i = 0; i < 6; i++) put(f, "dark", c, y0 + 0.12 + i * 0.2, 1.46, 2 * w + 0.1, 0.1, 0.1);
    for (const s of [-1, 1]) put(f, "dark", c + s * (w + 0.06), (y1 + y2) / 2, 1.44, 0.12, y2 - y1 + 0.1, 0.12);
    put(f, "dark", c, y2 + 0.05, 1.44, 2 * w + 0.24, 0.1, 0.12);
    lbox(f, W.board, c - w, c + w, 6.86, 6.94, 1.2, 2.05);                                   // the catwalk
    for (let i = 0; i < 8; i++) { const u = c - 6.225 + 12.45 / 7 * i; put(f, "dark", u, 6.78, 1.0, 0.1, 0.12, 2.1); put(f, "dark", u, 11.77, 0.85, 0.08, 0.1, 0.8); }
    for (let i = 0; i < 5; i++) { const u = c - 5.6 + 2.8 * i; put(f, "dark", u, 6.9, 2.4, 0.06, 0.06, 0.8); put(f, "dark", u, 6.97, 2.75, 0.62, 0.12, 0.26); put(f, "lamp", u, 7.05, 2.72, 0.5, 0.05, 0.18); }
  }
  // ---- the canopies over the station's doors (OpenStreetMap's outlines) ----
  { const f = frame([-1648.03, -2169.7, -1649.15, -2233]), a = 0, b = f.L;
    moulding(f, W.canopy, [[0, 5.2], [3.3, 4.42], [3.3, 4.56], [0, 5.72]], a, b); lbox(f, W.under, a - 0.04, b + 0.04, 4.33, 4.62, 3.22, 3.38);
    for (let i = 0; i <= 15; i++) { const u = a + 0.1 + (b - a - 0.2) * i / 15; put(f, "steel", u, 4.74, 1.0, 0.1, 0.12, 2.0); }
    for (let i = 0; i < 15; i++) { put(f, "globe", 2.6 + 4.13 * i, 3.75, 0.46); put(f, "steel", 2.6 + 4.13 * i, 3.5, 0.22, 0.06, 0.06, 0.5); }
    const g = F.clintonMid, u0 = -2210.3 - g.az, u1 = -2188.5 - g.az, m = (u0 + u1) / 2, P = Array.from({ length: 17 }, (_, i) => { const t = Math.PI * i / 16; return [m - 10.9 * Math.sign(Math.cos(t)) * Math.abs(Math.cos(t)) ** 0.5, 4.4 * Math.sin(t) ** 0.5]; });
    extrude(W.canopy, P, -4.52, -4.36, (u, d, w2) => g.at(u, -w2, d)); 
    for (let i = 0; i < 6; i++) put(g, "steel", u0 + 1.8 + (u1 - u0 - 3.6) * i / 5, 4.26, 2.0, 0.12, 0.14, 4.0);
  }

  // ---- under the tracks ----
  const flat = frame([0, 0, 1, 0]);                    // x along, z out: for parts placed straight in the film's frame
  const passage = (zs, zn, rows, xw, xe, curb) => {
    // whitewashed walls with a gray dado, shallow piers and plain service doors; raised sidewalks along them
    for (const [z, s] of [[zs, 1], [zn, -1]]) {
      lbox(flat, W.white, xw, xe, 0, 4.55, Math.min(z, z + s * 0.35), Math.max(z, z + s * 0.35));
      put(flat, "steel", (xw + xe) / 2, 0.6, z - s * 0.02, xe - xw, 0.9, 0.1);
      for (let x = xw + 4; x < xe - 3; x += 9.2) { put(flat, "whitewash", x, 2.25, z - s * 0.06, 0.7, 4.4, 0.22); if (SEEDED(x) > 0.55) put(flat, "steel", x + 4.6, 1.25, z - s * 0.03, 1.1, 2.3, 0.14); }
      const c = s > 0 ? curb[0] : curb[1]; lbox(flat, W.walk, xw - 0.9, xe + 0.9, 0, 0.14, Math.min(z, c), Math.max(z, c));
    }
    rows.forEach((z, r) => {
      const n = Math.round((xe - xw - 3) / 4.6), step = (xe - xw - 3) / n;
      put(flat, "steel", (xw + xe) / 2, 4.26, z, xe - xw, 0.5, 0.42);                    // the row's girder
      if (r > 0 && r < rows.length - 1) lbox(flat, W.walk, xw + 1, xe - 1, 0, 0.55, z - 0.28, z + 0.28);
      for (let i = 0; i <= n; i++) {
        const x = xw + 1.5 + step * i;                   // an H-shaped post: two flanges and a web, a foot and a head
        put(flat, "steel", x - 0.17, 2.1, z, 0.05, 3.9, 0.36); put(flat, "steel", x + 0.17, 2.1, z, 0.05, 3.9, 0.36); put(flat, "steel", x, 2.1, z, 0.3, 3.9, 0.05);
        put(flat, "steel", x, 0.33, z, 0.6, 0.66, 0.6); put(flat, "steel", x, 3.85, z, 0.62, 0.36, 0.5);
        if (i < n && i % 2 === 0) for (const s of [-1, 1]) { put(flat, "steel", x + step / 2, 4.0, z + s * 0.5, 0.06, 0.1, 0.7); put(flat, "lamp", x + step / 2, 3.9, z + s * 0.85, 0.42, 0.12, 0.3); }
      }
    });
    const m = Math.round((xe - xw) / 2.3); for (let i = 0; i <= m; i++) put(flat, "steel", xw + (xe - xw) * i / m, 4.36, (zs + zn) / 2, 0.22, 0.3, zs - zn);   // cross beams
  };
  passage(...STREETS[0], WASHINGTON_ROWS, -1743.2, -1647.2, [WASHINGTON.c + 11.95, WASHINGTON.c - 11.95]);
  passage(...STREETS[1], RANDOLPH_ROWS, -1745.8, -1650.2, [-2266.0, -2283.5]);
  // Lake St: posts under the viaduct's edges and between its carriageways (the "L" stands over it in the city layer)
  for (const z of [-2407.4, -2416.9, -2426.4]) {
    put(flat, "steel", -1720, 3.62, z, 47.6, 0.4, 0.5);
    for (let x = -1742.5; x < -1697; x += 5) { put(flat, "steel", x, 1.75, z, 0.36, 3.5, 0.36); put(flat, "steel", x, 0.25, z, 0.7, 0.5, 0.7); }
  }

  /*
   * ---- the train shed, bent to the block ----
   * `at(s, z)` is the plan rule for everything inside: s metres across from the Clinton St wall, out of 97, between the two
   * real wall lines at that z. Slots, tracks, platforms, posts and girders all use it, so they lean west together.
   */
  const table = (T) => (z) => { let i = 0; while (i < T.length - 2 && z < T[i + 1][0]) i++; const [a, b] = [T[i], T[i + 1]]; return a[1] + (b[1] - a[1]) * Math.min(1, Math.max(0, (z - a[0]) / (b[0] - a[0]))); };
  const lineW = table(SHED.west), lineE = table(SHED.east), at = (s, z) => lineW(z) + (lineE(z) - lineW(z)) * s / 97;
  const lean = (i, z) => (SHED.lean[i] || 0) * Math.min(1, Math.max(0, (-2280 - z) / 24)) ** 1.6;   // the slots that curve west at the north-east corner
  const { slots: SL, platforms: PL, endW, endE, slotS, bandS, split } = SHED;
  // the roof's edge at z: just inside the face of whichever wall stands there (zm picks the wall)
  const edgeOf = (names, z, zm) => { for (const k of names) { const w = WALLS[k], lo = Math.min(w[1], w[3]), hi = Math.max(w[1], w[3]); if (zm >= lo && zm <= hi) return F[k].at(Math.abs(z - w[1]) * F[k].L / Math.abs(w[3] - w[1]), 0, -0.3)[0]; } return at(0, z); };
  const EASTS = ["canalSouth", "canalFront", "canalMidA", "canalMidB", "canalRandolph", "canalShed"], WESTS = ["clintonShed", "clintonRandolph", "clintonMid", "clintonFront", "clintonSouth"];
  // the cross-section: valleys over the platforms, ridges between the two tracks of a pair
  const NODES = [[0, 12.25], ...PL.flatMap((v, k) => [[v, 11.5], ...(k < 7 ? [[(SL[2 * k + 1] + SL[2 * k + 2]) / 2, 12.5]] : [])]), [97, 12.3]];
  const roofY = (s) => { let i = 0; while (i < NODES.length - 2 && s > NODES[i + 1][0]) i++; const [a, b] = [NODES[i], NODES[i + 1]]; return a[1] + (b[1] - a[1]) * (s - a[0]) / (b[0] - a[0]); };
  const STEPS = [-2100.4, -2113.1, -2134, -2155.6, slotS, -2201, -2232, -2262.9, -2280, -2284, -2288.35, -2292, -2296, -2300, endE, -2327, endW];
  const uvp = (p) => [p[0] / 6, p[2] / 6];
  const up = (m, a, b, c, d) => quad(m, [a, b, c, d], [uvp(a), uvp(b), uvp(c), uvp(d)]);
  const section = (za, zb, withSlots, s1) => {          // points across, each with the material that follows it
    const zm = (za + zb) / 2, west = (z) => edgeOf(WESTS, z, zm), east = (z) => s1 < 97 ? at(s1, z) : edgeOf(EASTS, z, zm), P = [{ x: west, y: NODES[0][1], m: W.roof }];
    const items = [...NODES.slice(1, -1).map(([s, y], j) => ({ s, y, x: (z) => at(s + (j % 2 ? (lean(j, z) + lean(j + 1, z)) / 2 : 0), z) })), ...(withSlots ? SL.map((s, i) => ({ s, i, slot: true })) : [])].filter((q) => q.s < s1).sort((a, b) => a.s - b.s);
    for (const q of items) {
      if (!q.slot) { P.push({ x: q.x, y: q.y, m: W.roof }); continue; }
      const y = roofY(q.s), pt = (o, h, m) => P.push({ x: (z) => at(q.s + o + lean(q.i, z), z), y: y + h, m });
      pt(-0.74, 0, W.roof); pt(-0.74, 0.32, W.roof); pt(-0.5, 0.32, W.roof); pt(-0.5, -0.36, W.slot); pt(0.5, -0.36, W.roof); pt(0.5, 0.32, W.roof); pt(0.74, 0.32, W.roof); pt(0.74, 0, W.roof);
    }
    P.push({ x: east, y: s1 < 97 ? roofY(s1) : NODES[NODES.length - 1][1], m: null });
    return P;
  };
  for (let i = 0; i + 1 < STEPS.length; i++) {
    const za = STEPS[i], zb = STEPS[i + 1], s1 = zb < endE - 0.1 ? split : 97;
    const P = section(za, zb, za <= slotS + 0.01, s1), C = section(za, zb, false, s1);
    for (let j = 0; j + 1 < P.length; j++) { const a = P[j], b = P[j + 1]; up(a.m, [a.x(za), a.y, za], [b.x(za), b.y, za], [b.x(zb), b.y, zb], [a.x(zb), a.y, zb]); }
    for (let j = 0; j + 1 < C.length; j++) { const a = C[j], b = C[j + 1]; up(M.ceiling, [a.x(zb), a.y - 0.5, zb], [b.x(zb), b.y - 0.5, zb], [b.x(za), b.y - 0.5, za], [a.x(za), a.y - 0.5, za]); }
  }
  // boards standing across the roof: the ends of the shed, and the step up to the flat strip beside the tower
  const board = (m, z, s0, s1, lo, hi, thick) => {
    const C = section(z + 0.01, z - 0.01, false, s1).filter((q) => q.x(z) >= at(s0, z) - 0.6), pts = C.map((q) => [q.x(z), q.y]);
    if (s0 > 0) pts.unshift([at(s0, z), roofY(s0)]);
    for (let j = 0; j + 1 < pts.length; j++) { const [a, b] = [pts[j], pts[j + 1]]; if (b[0] - a[0] > 0.05) extrude(m, [[a[0], lo(a[1])], [b[0], lo(b[1])], [b[0], hi(b[1])], [a[0], hi(a[1])]], z - thick, z, upright(flat)); }
  };
  board(W.oldRoof, endW + 0.1, 0, split, (y) => y - 0.95, (y) => y + 0.14, 0.3); board(W.oldRoof, endE + 0.1, split, 97, (y) => y - 0.95, (y) => y + 0.14, 0.3);
  { const f = frame([at(split, endE), endE, at(split, endW), endW]); lbox(f, W.oldRoof, 0, f.L, roofY(split) - 0.95, roofY(split) + 0.14, -0.1, 0.2); }
  // the flat, older strip beside the tower, with the air handlers and curbs the aerial shows
  board(W.oldRoof, bandS + 0.1, 0, 97, (y) => y - 0.3, () => 13.0, 0.25);
  { const x = (names, z) => edgeOf(names, z, -2090); up(W.oldRoof, [x(WESTS, -2080), 13.0, -2080], [x(EASTS, -2080), 13.0, -2080], [x(EASTS, bandS), 13.0, bandS], [x(WESTS, bandS), 13.0, bandS]); }
  for (const s of [12.2, 17.2]) { put(flat, "roofbar", at(s, -2083), 13.75, -2083, 3.2, 1.5, 3.0); for (const o of [-0.75, 0.75]) for (const q of [-0.7, 0.7]) put(flat, "vent", at(s, -2083) + o, 14.52, -2083 + q, 0.95, 0.12, 0.95); }
  for (const s of [32, 49.5, 66.5]) put(flat, "vent", at(s, -2083.5), 13.3, -2083.5, 3.2, 0.6, 2.0);
  put(flat, "roofbar", at(86, -2084), 13.6, -2084, 1.6, 1.2, 3.6);

  // the frames across the slots, the seams, the glazing bars, the small vents on the ridges and the soiling in the valleys
  const inRoof = (s, z) => z > endE || s < split - 0.5;
  for (const z of SHED.frames) for (let k = 0; k <= 8; k++) {
    const a = k === 0 ? 0 : 2 * k - 1, b = k === 8 ? 15 : 2 * k; if (!inRoof(SL[b], z)) continue;
    const xa = at(SL[a] + lean(a, z), z) - 1.15, xb = at(SL[b] + lean(b, z), z) + 1.15; put(flat, "roofbar", (xa + xb) / 2, roofY(SL[a]) + 0.4, z, xb - xa, 0.24, 0.3);
  }
  for (const [z, w, m] of [...SHED.frames.map((z) => [z, 0.1, W.seam]), ...SHED.joints.map((z) => [z, 0.26, W.vent]), ...[-2107.9, -2115.7, -2123.4, -2131.4, -2139.2, -2147, -2154.4, -2162].map((z) => [z, 0.08, W.seam])]) {
    const C = section(z + 0.01, z - 0.01, false, z < endE ? split : 97);
    for (let j = 0; j + 1 < C.length; j++) { const a = C[j], b = C[j + 1]; up(m, [a.x(z), a.y + 0.03, z + w / 2], [b.x(z), b.y + 0.03, z + w / 2], [b.x(z), b.y + 0.03, z - w / 2], [a.x(z), a.y + 0.03, z - w / 2]); }
  }
  SL.forEach((s, i) => { const end = i < 9 ? endW : endE; put(flat, "roofbar", at(s, slotS), roofY(s), slotS - 0.1, 1.48, 0.7, 0.3); for (let z = slotS - 4; z > end + 2; z -= 3.9) put(flat, "bar", at(s + lean(i, z), z), roofY(s) - 0.3, z, 1.0, 1, 0.12); });
  const VENTS = []; { const Z = [slotS, ...SHED.crossings, endW]; for (let i = 0; i + 1 < Z.length; i++) for (const f of [0.26, 0.76]) VENTS.push(Z[i] + (Z[i + 1] - Z[i]) * f); for (let z = -2107.4; z > -2168; z -= 7.7) VENTS.push(z); }
  for (const z of VENTS) for (let k = 1; k <= 7; k++) { const s = NODES[2 * k][0]; if (inRoof(s, z)) put(flat, "vent", at(s, z) + (lean(2 * k - 1, z) + lean(2 * k, z)) / 2, 12.62, z, 0.62, 0.3, 0.62); }
  PL.forEach((s, k) => { for (const [n, z] of [...SHED.crossings, -2154, -2139.5, -2122, -2108].entries()) { const r = SEEDED(k * 37 + n * 5); if (r > 0.22 && inRoof(s, z)) put(flat, "soil", at(s, z + r * 2), 11.59, z + r * 2, 0.55 + 0.3 * r, 1, r > 0.8 ? 6.5 : 1.6 + 2 * r); } });
  SL.forEach((s, i) => { for (let n = 0; n < 5; n++) { const r = SEEDED(i * 53 + n * 11 + 3), z = -2165 + n * 12.4 + r * 6; if (r > 0.42) put(flat, "soil", at(s, z), roofY(s) + 0.08, z, 0.22 + 0.3 * r, 1, 2.5 + 5 * r); } });

  // under the roof: the girders in the valleys, on posts along the platforms
  PL.forEach((s, k) => {
    const end = k < 5 ? endW : endE, Z = STEPS.filter((z) => z >= end - 0.01 && ![-2284, -2292, -2296, -2300].includes(z)); Z.unshift(-2080.2);
    for (let i = 0; i + 1 < Z.length; i++) { const f = frame([at(s, Z[i]), Z[i], at(s, Z[i + 1]), Z[i + 1]]); lbox(f, M.steel, 0, f.L, 10.45, 11.02, -0.28, 0.28); }
    for (let z = PLAT_S - 6; z > end + 3; z -= 15) put(flat, "post", at(s, z), (PLAT_TOP + 10.46) / 2, z, 0.46, 10.46 - PLAT_TOP, 0.46);
  });
  // the platforms: 4.4 m wide in the shed; north of it each one's own outline off the aerial, with its yellow edges
  const PZ = [PLAT_S, -2113.1, -2155.6, -2201, -2262.9, -2288.35];
  PL.forEach((s, k) => {
    const end = k < 5 ? endW : endE, S = [...PZ, end].map((z) => [z, at(s, z) - 2.2, at(s, z) + 2.2]); S.push(...(SHED.aprons[k] || []));
    const y = PLAT_TOP, lo = slabTop - 0.02;
    for (let i = 0; i + 1 < S.length; i++) {
      const [za, a0, a1] = S[i], [zb, b0, b1] = S[i + 1];
      up(M.platform, [a0, y, za], [a1, y, za], [b1, y, zb], [b0, y, zb]);
      up(M.platform, [a0, lo, za], [a0, y, za], [b0, y, zb], [b0, lo, zb]); up(M.platform, [a1, y, za], [a1, lo, za], [b1, lo, zb], [b1, y, zb]);
      up(M.edge, [a0, y + 0.02, za], [a0 + 0.55, y + 0.02, za], [b0 + 0.55, y + 0.02, zb], [b0, y + 0.02, zb]); up(M.edge, [a1 - 0.55, y + 0.02, za], [a1, y + 0.02, za], [b1, y + 0.02, zb], [b1 - 0.55, y + 0.02, zb]);
    }
    const [z, a, b] = S[S.length - 1]; up(M.platform, [b, lo, z], [a, lo, z], [a, y, z], [b, y, z]);
    if (SHED.aprons[k]) up(M.edge, [a, y + 0.03, z + 0.55], [b, y + 0.03, z + 0.55], [b, y + 0.03, z], [a, y + 0.03, z]);
  });
  // the white canopies on posts: the long one over the third platform, and the coach yard's beside Canal St
  const canopy = (S, y, posts) => {
    for (let i = 0; i + 1 < S.length; i++) { const [za, a0, a1] = S[i], [zb, b0, b1] = S[i + 1]; extrude(W.roof, [[a0, -za], [a1, -za], [b1, -zb], [b0, -zb]], y - 0.35, y, plan); }
    if (!posts) return; const [za, a0, a1] = S[0], [zb, b0, b1] = S[S.length - 1], n = Math.round((za - zb) / 9);
    for (let i = 0; i <= n; i++) { const t = (i + 0.3) / (n + 0.6), x = (a0 + a1) / 2 * (1 - t) + (b0 + b1) / 2 * t, z = za + (zb - za) * t; put(flat, "post", x, (slabTop + 0.05 + y - 0.35) / 2, z, 0.3, y - 0.4 - slabTop, 0.3); put(flat, "soil", x + (SEEDED(i) - 0.5) * (a1 - a0) * 0.5, y + 0.03, z + 2, 0.4, 1, 1.2 + SEEDED(i + 9)); }
  };
  canopy([[endW - 0.25, -1720.1, -1713.7], [-2397.6, -1721.4, -1715.2]], 11.1, true);
  canopy([[-2350, -1668.0, -1665.6], [-2397, -1669.2, -1666.4]], 10.2, true); canopy([[-2330, -1657.2, -1654.4], [-2397, -1659.4, -1655.8]], 10.2, true);
  canopy([[-2397, -1670.4, -1653.6], [-2403.4, -1670.4, -1653.6]], 11.2, false); for (const x of [-1669.8, -1662, -1654.4]) put(flat, "post", x, 7.9, -2402.6, 0.35, 5.9, 0.35);
  for (const [x0, x1, z0, z1, y] of [[-1686.6, -1683.3, -2399.4, -2390.1, 8.0], [-1680.8, -1677.7, -2399.6, -2393.4, 8.0], [-1683.5, -1676.2, -2386.8, -2377.8, 8.2]]) { lbox(flat, W.oldRoof, x0, x1, slabTop, y, z0, z1); lbox(flat, W.roof, x0 - 0.15, x1 + 0.15, y, y + 0.15, z0 - 0.15, z1 + 0.15); }

  /*
   * The tracks: one under each slot, then off the aerial into the ten that cross Lake St, two of which
   * split north of it, straight on to where ogilvie-embankment.js takes over (z -2442.6).
   */
  const JOIN = -2442.6;
  [...SL, ...SHED.branches].forEach((s, i) => {
    const branch = i >= SL.length, end = branch ? s[0][0] : i < 9 ? endW : endE, own = (z) => at(s + lean(i, z), z), lane = SHED.lanes[i];
    const [xj, lj] = branch ? s[1] : SHED.joint[lane];
    const K = branch ? [s[0], [JOIN, xj]] : [[end + 12, own(end + 12)], [end, own(end)], ...(SHED.throat[i] || []), [-2410, SHED.lake[lane]], [-2428, SHED.lakeN[lane]], [JOIN, xj]];
    const slope = K.map((_, j) => { const a = K[Math.max(0, j - 1)], b = K[Math.min(K.length - 1, j + 1)]; return (b[1] - a[1]) / (b[0] - a[0]); });
    slope[K.length - 1] = lj; if (branch) slope[0] = 0.02;       // (in line with the embankment's track, and with the track it leaves)
    const curve = (z) => { let j = 0; while (j < K.length - 2 && z < K[j + 1][0]) j++; const h = K[j + 1][0] - K[j][0], t = (z - K[j][0]) / h, u = 1 - t; return K[j][1] * (1 + 2 * t) * u * u + slope[j] * h * t * u * u + K[j + 1][1] * t * t * (3 - 2 * t) - slope[j + 1] * h * t * t * u; };
    const Z = branch ? [end] : [PLAT_S + 4, -2113.1, -2155.6, -2201, -2262.9, -2280, -2288.35, ...(i > 9 ? [-2293, -2298.5] : []), end], n = Math.ceil((end - JOIN) / (branch ? 3 : 6.5));
    const pts = Z.map((z) => [branch ? s[0][1] : own(z), z]); for (let j = 1; j <= n; j++) { const z = end + (JOIN - end) * j / n; pts.push([curve(z), z]); }
    const lo = slabTop - 0.02, bed = slabTop + 0.2; let carry = 0;
    for (let j = 0; j + 1 < pts.length; j++) {
      const [a, b] = [pts[j], pts[j + 1]], L = Math.hypot(b[0] - a[0], b[1] - a[1]), ox = -(b[1] - a[1]) / L, oz = (b[0] - a[0]) / L;   // (ox, oz): to the right, going north
      const p = (q, o, y) => [q[0] + ox * o, y, q[1] + oz * o];
      up(M.ballast, p(a, -1.4, bed), p(a, 1.4, bed), p(b, 1.4, bed), p(b, -1.4, bed));
      up(M.ballast, p(a, -1.6, lo), p(a, -1.4, bed), p(b, -1.4, bed), p(b, -1.6, lo)); up(M.ballast, p(a, 1.4, bed), p(a, 1.6, lo), p(b, 1.6, lo), p(b, 1.4, bed));
      for (const g of [-0.75, 0.75]) {
        up(M.rail, p(a, g - 0.04, RAIL_TOP), p(a, g + 0.04, RAIL_TOP), p(b, g + 0.04, RAIL_TOP), p(b, g - 0.04, RAIL_TOP));
        up(M.rail, p(a, g - 0.04, bed), p(a, g - 0.04, RAIL_TOP), p(b, g - 0.04, RAIL_TOP), p(b, g - 0.04, bed)); up(M.rail, p(a, g + 0.04, RAIL_TOP), p(a, g + 0.04, bed), p(b, g + 0.04, bed), p(b, g + 0.04, RAIL_TOP));
      }
      if (a[1] <= end + 0.01) { let t = carry; for (; t < L; t += 1.45) { const m4 = new THREE.Matrix4().makeRotationY(-Math.atan2(oz, ox)); m4.setPosition(a[0] + (b[0] - a[0]) * t / L + sx, bed + 0.025 + 0.004 * (i % 4), a[1] + (b[1] - a[1]) * t / L + sz); (placed.tie ||= []).push([m4, 0.8 + 0.4 * SEEDED(++serial)]); } carry = t - L; }
    }
    if (!branch) put(flat, "steel", own(PLAT_S + 3), slabTop + 0.75, PLAT_S + 2.9, 2, 1.1, 0.8);     // the bumping post
  });
  // the fill's first metres, out to the embankment's edges, and its ballast rising to the embankment's 5.17 m
  extrude(M.concrete, [[-1737.2, 2428], [-1696, 2428], [-1699.6, 2442.6], [-1736.4, 2442.6]], 0, slabTop, plan);
  { const z0 = -2428, z1 = JOIN, y0 = slabTop + 0.03, y1 = 5.17, w0 = -1737.2, e0 = -1696, w1 = -1736.4, e1 = -1699.6;
    up(M.ballast, [w0, y0, z0], [e0, y0, z0], [e1, y1, z1], [w1, y1, z1]); up(M.concrete, [e0, y0, z0], [w0, y0, z0], [w0, slabTop, z0], [e0, slabTop, z0]);
    up(M.concrete, [w0, slabTop, z0], [w0, y0, z0], [w1, y1, z1], [w1, slabTop, z1]); up(M.concrete, [e0, y0, z0], [e0, slabTop, z0], [e1, slabTop, z1], [e1, y1, z1]); }

  // ---- into the scene ----
  for (const [m, B] of acc) {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(B.p, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(B.n, 3));
    g.setAttribute("uv", new THREE.Float32BufferAttribute(B.u, 2));
    if (m.vertexColors) g.setAttribute("color", new THREE.Float32BufferAttribute(B.c, 3));
    const mesh = new THREE.Mesh(g, m); mesh.name = `${m.name}-walls`; mesh.castShadow = mesh.receiveShadow = true; root.add(mesh);
  }
  const col = new THREE.Color();
  for (const [kind, list] of Object.entries(placed)) {
    const mesh = new THREE.InstancedMesh(KIT[kind][0], KIT[kind][1], list.length); mesh.name = `ogilvie-viaduct-${kind}`;
    list.forEach(([m4, k], i) => { mesh.setMatrixAt(i, m4); mesh.setColorAt(i, col.setRGB(k, k * 0.995, k * 0.98)); });
    mesh.castShadow = mesh.receiveShadow = true; mesh.computeBoundingSphere(); root.add(mesh);
  }
}
