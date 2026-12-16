/*
 * 1000M, 1000 S Michigan Ave, Chicago: the 73-storey residential tower by Helmut Jahn / JAHN (structure by Magnusson
 * Klemencic Associates; opened June 2024), on the west side of Michigan Ave between the Standard Oil Building (north)
 * and the eight-storey Graphic Arts (Lightner/Leightner) Building at 1006 S Michigan (south). Made for Chicago
 * Cityscape's Real-Time Development Map; standalone, not in the film. Until 2026-12-15 it was a plain box in the
 * Michigan Ave streetwall model (model-library/michigan-avenue/); that entry is gone and this module draws it.
 *
 * What is drawn: a ten-storey base, rectangular in plan and in lighter glass, over the east half of the lot; the
 * podium west of it to the alley (OSM's 10-level and 8-level parts); and the tower above level 11, blue glass with
 * floor lines and mullions, its east and west faces curved and its north and south ends flat with chamfered corners.
 * From level 11 to level 20 the south face leans out over the Graphic Arts Building on sloping columns, 18 ft (5.5 m)
 * by level 20, over a 19 ft (5.8 m) "fire lid" slab at level 11 that roofs the gap above the older building; from
 * level 23 to the top both ends lean out a little more (the perimeter columns "walk outward"). A glass crown band,
 * the roof, a window-washing (BMU) arm and a slim mast.
 *
 * Coordinates: local metres, x east, y up, z south, about THOUSAND_M_CENTRE; correct for any origin.
 * x = (lon - lon0) * 111320 * cos(lat0), z = (lat0 - lat) * 111070. y = 0 is the Michigan Ave sidewalk, 180.80 m
 * NAVD88 (2022 Cook County LiDAR bare earth, median of the west sidewalk, 180.68-180.89); walls start 0.5 m below it.
 *
 * MEASURED
 *   - Lot and parts: OSM way 1013794039 (1000M) and its building:part ways 1433561727 (8 levels, south-west podium),
 *     1433561728 (10 levels, north-west podium), 1433561729 (74 levels, the tower to the ground) and 1433561730 (from
 *     level 12, the 5.3 m strip over the Graphic Arts Building), refs/osm.json, refs/osm-parts.py.
 *   - The cantilever's reach: STRUCTURE magazine ("Walking on Air", MKA): levels 1-10 straight and rectangular; an
 *     18 ft sloped extension of the south facade between levels 11 and 20, each floor reaching farther south; a 19 ft
 *     fire-lid slab at level 11 over the neighbour; vertical again from level 20; curved east and west faces, flat
 *     north and south faces with diagonal planes as the columns walk outward over the top 50 storeys (floor plate
 *     +900 sq ft); 73 storeys, 788 ft. OSM's strip (14.9-15.3 to 19.7-20.2 m south of the centre) matches the 18 ft.
 *   - Neighbours, 2022 LiDAR (refs/lidar-grid.py, lidar-grid.csv, 3 m grid): Graphic Arts roof 31 m above the
 *     sidewalk with rooftop structures to 34-36 m; Standard Oil 85-91 m, its south wall 24 m north of the centre.
 *     The 2022 flight caught 1000M at about 13 m (the core at 25-28 m), so the LiDAR gives nothing of its own heights.
 * ASSUMED
 *   - Heights: level 1 7.0 m, levels 2-10 3.35 m (level 11 at 37.15 m); levels 11-73 3.14 m (roof slab 234.97 m);
 *     the crown band to 240.2 m (788 ft, STRUCTURE; OSM height 240); the mast to 245.4 m (805 ft, ENR's figure, taken
 *     as the top of the rooftop gear). Podium: 8 levels to 30.45 m, 10 levels to 36.5 m (OSM level counts).
 *   - Plan: tower 29.5 m east-west (x 6.5-36.0, OSM's west curve and the Michigan lot line), curves with a 3.5 m
 *     sagitta, 2.0 x 1.0 m corner chamfers; north face 20.1 m north of the centre, south root on the lot line
 *     (pulled 0.2 m north of OSM's shared line with the Graphic Arts Building, so no wall is coplanar with its
 *     north wall). The top-50-storey lean as 1.8 m at each end (the floor-plate growth, and the widening seen in the
 *     Commons photo). The fire lid's thickness (0.55 m, underside 36.45 m: 5.45 m above the Graphic Arts roof as the
 *     streetwall model draws it at 31.0 m) and its width (the base's, less 0.5 m each side).
 *   - Every colour, the 1.5 m mullion module, the BMU and mast sizes (from the Commons photo's roofline).
 *
 *   - Glass shades: levels 1-10 lightest, the sloped levels 11-20 a little lighter than the blue shaft, the crown
 *     darker (the Commons photo shows the light base and the floor lines; the rest is judgement).
 *
 * Sources: model-library/1000m-thousand-m/1000m-thousand-m.md. Weight: 525 triangles, 7 materials (one 256 px canvas texture
 * shared by the five glass looks); builds in about 4 ms. No imports; THREE comes from the caller.
 */

export const THOUSAND_M_CENTRE = [-87.62483, 41.86990];
// [west, south, east, north]: the lot, the cantilever and fire lid over the Graphic Arts Building, the top's lean
export const THOUSAND_M_BBOX = [-87.62529, 41.86970, -87.62438, 41.87012];

// ---- Heights (m above the Michigan Ave sidewalk) ----
const Y1 = 7.0;                      // top of the lobby storey
const PODIUM_FH = 3.35;              // levels 2-10
const Y11 = Y1 + 9 * PODIUM_FH;      // 37.15, level 11: the fire lid and the start of the tower's slope
const FH = 3.14;                     // levels 11-73
const Y20 = Y11 + 9 * FH;            // 65.41, the slope ends; the south face is vertical again
const Y23 = Y11 + 12 * FH;           // 74.83, the top 50 storeys start leaning out
const YROOF = Y11 + 63 * FH;         // 234.97, roof slab of level 73: the crown band starts
const YTOP = 240.2;                  // 788 ft
const YMAST = 245.4;                 // 805 ft

// ---- Plan (local metres about the centre) ----
// The ten-storey base: OSM's tower part as a rectangle (STRUCTURE: levels 1-10 rectangular)
const BASE = { w: 6.3, e: 36.2, n: -20.3, s: 14.7 };
// The tower: apexes of the curved west and east faces, their sagitta, the corner chamfers, the ends' positions
const XW = 6.5, XE = 36.0, SAG = 3.5, CHX = 2.0, CHZ = 1.0, SEG = 20;
const ZN0 = -20.1, ZS0 = 14.7, REACH = 5.49, LEAN = 1.8;
// The podium parts (OSM 1433561728 north-west, 1433561727 south-west), their east edges 0.3 m inside the base and
// the south-west part's north edge 0.3 m inside the north-west part, so no two walls are coplanar
const PODIUM_N = [[-37.1, -18.5], [6.6, -19.85], [6.6, -6.5], [-36.7, -5.5]];
const PODIUM_S = [[-36.7, -5.8], [6.6, -6.8], [6.6, 15.17], [-2.3, 15.3], [-35.7, 16.1]];
// The ground outline: OSM way 1013794039 without its 5 m strip over the Graphic Arts Building (that strip is at
// level 12 and up; the Graphic Arts Building keeps its own footprint)
const OUTLINE = [[-37.1, -18.5], [-36.7, -5.5], [-35.7, 16.3], [-2.3, 15.5], [8.5, 15.3], [36.4, 14.9], [36.3, 12.3],
  [36.1, -2.7], [35.8, -20.3], [32.7, -20.3], [31.2, -23.3], [14.9, -20.1], [11.4, -20.0]];

function shift(origin) {
  const k = 111320 * Math.cos(origin[1] * Math.PI / 180);
  return [(THOUSAND_M_CENTRE[0] - origin[0]) * k, (origin[1] - THOUSAND_M_CENTRE[1]) * 111070];
}

// The tower's north and south faces at height y: the slope of levels 11-20, then the lean of the top 50 storeys
function ends(y) {
  const slope = Math.min(1, Math.max(0, (y - Y11) / (Y20 - Y11)));
  const lean = Math.min(1, Math.max(0, (y - Y23) / (YTOP - Y23)));
  return [ZN0 - LEAN * lean, ZS0 + REACH * slope + LEAN * lean];
}

// The tower's plan at height y, as one ring: north end, east curve, south end, west curve (2 * SEG + 6 points)
function towerRing(y) {
  const [zn, zs] = ends(y);
  const z0 = zn + CHZ, z1 = zs - CHZ, zm = (z0 + z1) / 2, h = (z1 - z0) / 2;
  const pts = [[XW + SAG + CHX, zn], [XE - SAG - CHX, zn]];
  // East face, north to south: a parabola bulging out to XE at mid-length
  for (let i = 0; i <= SEG; i++) { const z = z0 + (z1 - z0) * i / SEG, t = (z - zm) / h; pts.push([XE - SAG * t * t, z]); }
  pts.push([XE - SAG - CHX, zs], [XW + SAG + CHX, zs]);
  // West face, south to north
  for (let i = 0; i <= SEG; i++) { const z = z1 - (z1 - z0) * i / SEG, t = (z - zm) / h; pts.push([XW + SAG * t * t, z]); }
  return pts;
}

// One 256 px canvas for all the glass: a storey high and 3 m wide (two 1.5 m panes), a light slab line at its foot.
// Each glass material tints it. Returns null outside a browser (the colours alone then carry the looks).
function glassTexture(THREE) {
  if (typeof document === "undefined") return null;
  const c = document.createElement("canvas");
  c.width = c.height = 256;
  const g = c.getContext("2d");
  const sky = g.createLinearGradient(0, 0, 0, 256);
  sky.addColorStop(0, "#e6eef6"); sky.addColorStop(0.8, "#c9d8e6"); sky.addColorStop(1, "#c4d3e2");
  g.fillStyle = sky; g.fillRect(0, 0, 256, 256);
  g.fillStyle = "#f6f8fa"; g.fillRect(0, 228, 256, 28);   // slab edge and spandrel (the floor line)
  g.fillStyle = "#a9b8c8"; g.fillRect(0, 226, 256, 2);    // its shadow line
  g.fillStyle = "#a3b3c3"; g.fillRect(0, 0, 3, 256); g.fillRect(128, 0, 3, 256);   // mullions
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.anisotropy = 4;
  if (THREE.SRGBColorSpace) t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

export function buildThousandM({ THREE, origin = THOUSAND_M_CENTRE, rooftop = true } = {}) {
  const tex = glassTexture(THREE);
  // One matte material per look: MeshPhysicalMaterial with no specular term (the map's eye sits at the origin, and
  // any specular makes bright cones on flat faces), roughness >= 0.5 and metalness <= 0.2 (no white streaks)
  const mat = (name, color, map = null, extra = {}) => new THREE.MeshPhysicalMaterial({
    name, color, map, roughness: 0.6, metalness: 0.05, specularIntensity: 0, ...extra });
  const M = {
    glass: mat("1000m-thousand-m-glass", tex ? 0x78a6d2 : 0x5f8cbe, tex),          // the tower above level 11
    glassMid: mat("1000m-thousand-m-glass-mid", tex ? 0x9bbbd9 : 0x7ba0c6, tex),    // levels 11-20, the sloped section
    glassLow: mat("1000m-thousand-m-glass-low", tex ? 0xbecfdb : 0x97b0c4, tex),    // levels 1-10, lighter
    podium: mat("1000m-thousand-m-podium", tex ? 0xb2b8bb : 0x8e9aa3, tex),         // the podium west of the tower
    crown: mat("1000m-thousand-m-crown", tex ? 0x6a8fbd : 0x4f74a3, tex),           // the crown band
    roof: mat("1000m-thousand-m-roof", 0x8e9399, null, { roughness: 0.9 }),
    metal: mat("1000m-thousand-m-metal", 0xb9bec4, null, { roughness: 0.6, metalness: 0.15 }),
  };
  const buf = new Map(Object.keys(M).map((k) => [k, { p: [], uv: [] }]));

  // One triangle, wound so its normal points along `want`
  function tri(m, a, b, c, ua, ub, uc, want) {
    const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2], vx = c[0] - a[0], vy = c[1] - a[1], vz = c[2] - a[2];
    const n = [uy * vz - uz * vy, uz * vx - ux * vz, ux * vy - uy * vx];
    if (n[0] * want[0] + n[1] * want[1] + n[2] * want[2] < 0) { [b, c] = [c, b]; [ub, uc] = [uc, ub]; }
    const B = buf.get(m);
    B.p.push(...a, ...b, ...c); B.uv.push(...ua, ...ub, ...uc);
  }
  const quad = (m, a, b, c, d, ua, ub, uc, ud, want) => { tri(m, a, b, c, ua, ub, uc, want); tri(m, a, c, d, ua, uc, ud, want); };
  const centroid = (r) => r.reduce((s, [x, z]) => [s[0] + x / r.length, s[1] + z / r.length], [0, 0]);
  const arcs = (r) => { const u = [0]; for (let i = 1; i <= r.length; i++) { const [x0, z0] = r[i - 1], [x1, z1] = r[i % r.length]; u.push(u[i - 1] + Math.hypot(x1 - x0, z1 - z0)); } return u; };

  // Walls between two rings with the same number of points (a loft); u by arc length (3 m a tile), v by storey
  function loft(m, ra, ya, rb, yb, vBase, vH) {
    const [cx, cz] = centroid(ra), ua = arcs(ra), ub = arcs(rb), n = ra.length;
    const va = (ya - vBase) / vH, vb = (yb - vBase) / vH;
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n;
      const want = [(ra[i][0] + ra[j][0]) / 2 - cx, 0, (ra[i][1] + ra[j][1]) / 2 - cz];
      quad(m, [ra[i][0], ya, ra[i][1]], [ra[j][0], ya, ra[j][1]], [rb[j][0], yb, rb[j][1]], [rb[i][0], yb, rb[i][1]],
        [ua[i] / 3, va], [ua[i + 1] / 3, va], [ub[i + 1] / 3, vb], [ub[i] / 3, vb], want);
    }
  }
  const prism = (m, r, y0, y1, vBase, vH) => loft(m, r, y0, r, y1, vBase, vH);
  // A flat roof over a ring (any simple polygon)
  function cap(m, r, y) {
    const tris = THREE.ShapeUtils.triangulateShape(r.map(([x, z]) => new THREE.Vector2(x, z)), []);
    for (const [a, b, c] of tris) tri(m, [r[a][0], y, r[a][1]], [r[b][0], y, r[b][1]], [r[c][0], y, r[c][1]],
      [r[a][0] / 3, r[a][1] / 3], [r[b][0] / 3, r[b][1] / 3], [r[c][0] / 3, r[c][1] / 3], [0, 1, 0]);
  }
  // A box (no bottom face when `floor` is false: it stands sunk into a roof)
  function box(m, x0, x1, y0, y1, z0, z1, floor = true) {
    const P = (x, y, z) => [x, y, z], O = [0, 0], U = [1, 0], V = [1, 1], W = [0, 1];
    quad(m, P(x0, y1, z0), P(x1, y1, z0), P(x1, y1, z1), P(x0, y1, z1), O, U, V, W, [0, 1, 0]);
    if (floor) quad(m, P(x0, y0, z0), P(x1, y0, z0), P(x1, y0, z1), P(x0, y0, z1), O, U, V, W, [0, -1, 0]);
    quad(m, P(x0, y0, z0), P(x1, y0, z0), P(x1, y1, z0), P(x0, y1, z0), O, U, V, W, [0, 0, -1]);
    quad(m, P(x0, y0, z1), P(x1, y0, z1), P(x1, y1, z1), P(x0, y1, z1), O, U, V, W, [0, 0, 1]);
    quad(m, P(x0, y0, z0), P(x0, y0, z1), P(x0, y1, z1), P(x0, y1, z0), O, U, V, W, [-1, 0, 0]);
    quad(m, P(x1, y0, z0), P(x1, y0, z1), P(x1, y1, z1), P(x1, y1, z0), O, U, V, W, [1, 0, 0]);
  }

  // ---- The ten-storey base (lobby storey, then levels 2-10), its roof round the tower ----
  const base = [[BASE.w, BASE.n], [BASE.e, BASE.n], [BASE.e, BASE.s], [BASE.w, BASE.s]];
  prism("glassLow", base, -0.5, Y1, 0, Y1);
  prism("glassLow", base, Y1, Y11, Y1, PODIUM_FH);
  cap("roof", base, Y11);

  // ---- The podium west of the tower: 10 levels (north-west), 8 levels (south-west) ----
  const yPN = 36.5, yPS = Y1 + 7 * PODIUM_FH;   // 36.5 (0.65 m under the base's roof), 30.45
  prism("podium", PODIUM_N, -0.5, Y1, 0, Y1);
  prism("podium", PODIUM_N, Y1, yPN, Y1, (yPN - Y1) / 9);
  cap("roof", PODIUM_N, yPN);
  prism("podium", PODIUM_S, -0.5, Y1, 0, Y1);
  prism("podium", PODIUM_S, Y1, yPS, Y1, PODIUM_FH);
  cap("roof", PODIUM_S, yPS);

  // ---- The fire lid at level 11: 19 ft south of the lot line, over the Graphic Arts Building's roof ----
  box("metal", BASE.w + 0.5, BASE.e - 0.5, Y11 - 0.7, Y11 - 0.15, BASE.s - 0.2, BASE.s + 5.79);

  // ---- The tower: the slope (11-20), straight (20-23), the lean (23-73), the crown band ----
  const levels = [Y11, Y20, Y23, YROOF];
  for (let i = 0; i + 1 < levels.length; i++) {
    loft(i ? "glass" : "glassMid", towerRing(levels[i]), levels[i], towerRing(levels[i + 1]), levels[i + 1], Y11, FH);
  }
  loft("crown", towerRing(YROOF), YROOF, towerRing(YTOP), YTOP, YROOF, YTOP - YROOF);
  cap("roof", towerRing(YTOP), YTOP);

  // ---- Rooftop: the BMU (window-washing arm) and a slim mast ----
  if (rooftop) {
    box("metal", 19.5, 23.0, YTOP - 0.3, YTOP + 2.4, -8.5, -5.5, false);
    box("metal", 13.5, 29.0, YTOP + 2.2, YTOP + 2.9, -7.4, -6.6);
    box("metal", 20.6, 21.6, YTOP - 0.3, YMAST, 6.0, 7.0, false);
    box("metal", 18.6, 23.6, YTOP - 0.3, YTOP + 1.6, 9.0, 12.0, false);
  }

  // One merged mesh per material
  const group = new THREE.Group();
  group.name = "1000m-thousand-m";
  for (const [k, B] of buf) {
    if (!B.p.length) continue;
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(B.p, 3));
    geo.setAttribute("uv", new THREE.Float32BufferAttribute(B.uv, 2));
    geo.computeVertexNormals();
    const mesh = new THREE.Mesh(geo, M[k]);
    mesh.name = `1000m-thousand-m-${k}`;
    group.add(mesh);
  }
  const [ox, oz] = shift(origin);
  group.position.set(ox, 0, oz);
  return group;
}

// The footprint that clears the city layer's buildings and trees: 1000M's ground outline (not the Graphic Arts
// Building under the cantilever)
export function thousandMSite(origin = THOUSAND_M_CENTRE) {
  const [ox, oz] = shift(origin);
  return OUTLINE.map(([x, z]) => [x + ox, z + oz]);
}

// Flat closed rings [x, z, x, z, ...] in local metres about origin, first point repeated last: 1000M's own OSM outline
// on the ground, for the map's `replaces`
export function thousandMBuildingFootprints(origin = THOUSAND_M_CENTRE) {
  const [ox, oz] = shift(origin);
  return [OUTLINE].map((r) => [...r, r[0]].flatMap(([x, z]) => [x + ox, z + oz]));
}
