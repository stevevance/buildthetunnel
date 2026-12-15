// The Division/Orleans area: the buildings round the Brown Line station and tower that model-library/division-orleans/division-orleans.js
// proposes at Division St and the el (310 W Division), with the Jewel-Osco shopping centre at Division and Sedgwick.
// For the cab-ride film (brag-output/2026-11-24-cab-ride-hyde-rogers: the hero 360 view at t = 231.65 s, 1.3 km west of
// here and 380 m up) and the orbit round the station, and Chicago Cityscape's Development Map. It draws only buildings and
// parking lots: no streets, no el, no station. It leaves clear the library's lot (Cook County parcel 17-04-220-050) and the
// CTA's right of way (17-04-500-*) from Chicago Ave to North Ave, which division-orleans.js and the tracks draw.
// Steven (2026-12-10): "refine the nearby buildings, add a jewel-osco shopping center".
//
// What stands here (244 buildings within about 300 m of Division St at the el):
//   - South of Division, east of the el, Planned Development 136 (Onni's Old Town Park, 303 W Division / 1140 N Wells /
//     202 W Hill): Atrium Village's 9-story slab (79'-6"), and Onni's three towers on their podiums: phase 1 at Division
//     and Wells (32 stories, 341'-8"), phase 2 at Wells and Hill (39 stories, 430'-0"), phase 3 at Hill by the el (41
//     stories, 447'-2"; option `phase3`). The surface lot at Atrium Village's north-west corner holds the CTA's 30 x 100 ft
//     "Future Transit Station" easement (PD 136's CTA Easement Area Map); it stays a parking lot here, no building.
//   - North of Division, east of the library: The Venetian (230 W Division, 15 floors over a low wing), The Neapolitan's
//     tower (1212 N Wells), the Old Town townhouses on Scott and Goethe Sts.
//   - West of the el: the 1201-1249 N Orleans apartments, 343 W Old Town Ct (7 floors), Margaret Manor (1121 N Orleans),
//     St. Joseph's, Seward Park's field house (375 W Elm), the Goethe and Evergreen row houses, The Hudson (437 W Division).
//   - The Jewel-Osco centre (424 W Division, OSM way 210717496): the store (99 x 70 m, 7.9 m with a raised 11 m spine)
//     with its entrance, glass front and "Jewel-Osco" sign facing its lot; 400 W Division (Wells Fargo, Pearle Vision) at
//     Sedgwick; the Old Town Square strip on Clybourn; the 11,300 m² lot (option `parking`) with striped stalls, parked
//     cars, light poles and cart corrals.
//
// Where each dimension comes from:
//   - Footprints, measured: OpenStreetMap (Overpass, 2026-12-10; model-library/division-orleans-area/refs/osm.json).
//   - Heights, measured: the 2022 Cook County LiDAR (ISGS IL_Cook_DSM_2022 minus IL_Cook_DTM_2022, 2 ft rasters): the
//     median of the roof pixels over 2 m, 0.6 m in from the walls (model-library/division-orleans-area/refs/make-footprints.py). Where a
//     tall part stands over a low one the LiDAR's tall pixels give the tower's plate and height (The Venetian, The
//     Neapolitan, 1225 Old Town...). Ground: the DTM's median, relative to 180.9 m NAVD88 (division-orleans.js's street);
//     with { film: true } every building stands on y = 0, as the film's city does.
//   - The LiDAR holds nothing higher than about 68 m above the ground here: tall towers come back as holes. Onni's three
//     towers' plates are those holes (measured), their heights PD 136's (SO2019-5519, site plan, Plan Commission
//     2018-12-20). 1212 N LaSalle's tower (27 floors in OSM) is drawn at 3.0 m a floor, assumed.
//   - Roof colours, measured: the USDA NAIP aerial of August 2019 (the median colour inside each footprint). Onni's phase 2
//     and 3 towers rose after it, so theirs are assumed.
//   - Assumed: wall colours (named buildings chosen by hand, the rest seeded from palettes of Chicago brick and precast),
//     storey heights (3.0-3.1 m; 4 m schools; 4.2 m shopfronts), window sizes and spacing, the coping, the curtain walls'
//     slab edges and mullions, the mechanical crowns, the Jewel's entrance vestibule, sign, glass front and colours; the
//     parking layout (2.75 x 5.4 m stalls, 7.4 m aisles, rows east-west), the cars, poles and corrals.
//
// Sources: OpenStreetMap contributors (ODbL); ISGS / Cook County 2022 LiDAR (public); USDA NAIP 2019 (public domain);
// Cook County parcels (77tz-riq7); City of Chicago PD 136 ordinance SO2019-5519. model-library/division-orleans-area/division-orleans-area.md.
// Counts: 68,143 triangles (instances counted: 21,502 windows, 438 cars), 17 materials, built in about 45 ms; without
// parking 54,006 and 10 (userData.counts). Checked against its GLB, loaded back.
//
//   import { buildDivisionOrleansArea, divisionOrleansAreaSite } from "./division-orleans-area.js";
//   scene.add(buildDivisionOrleansArea({ THREE, origin: city.origin, film: true }));
//
// Coordinates are local metres, x east, z south, y up, from `origin` ([lon, lat]; by default the film's): x = (lon - lon0)
// 111320 cos(lat0), z = (lat0 - lat) 111070. Static parts are merged into one mesh per material; windows, cars, poles and
// corrals are InstancedMeshes. One canvas texture (the signs, 1024 x 256). No Math.random (variation from a seed).
import { BUILDINGS, PARKING, EASEMENT } from "./parts/footprints.js";

export const DIVISION_ORLEANS_AREA_CENTRE = [-87.6368, 41.9038];   // as DIVISION_ORLEANS_CENTRE: Division St, 22 m east of the el
export const DIVISION_ORLEANS_AREA_BBOX = [-87.64101, 41.90061, -87.63311, 41.90657];   // [W, S, E, N], the footprints
export const DIVISION_ORLEANS_AREA_GROUND_NAVD88 = 180.9;
const FILM_ORIGIN = [-87.620063, 41.863968];
const KS = 111320 * Math.cos(DIVISION_ORLEANS_AREA_CENTRE[1] * Math.PI / 180);

function place(origin) {   // site-local metres -> metres from `origin`
  const ko = 111320 * Math.cos(origin[1] * Math.PI / 180);
  const ox = (DIVISION_ORLEANS_AREA_CENTRE[0] - origin[0]) * ko, oz = (origin[1] - DIVISION_ORLEANS_AREA_CENTRE[1]) * 111070;
  return (x, z) => [ox + x * ko / KS, oz + z];
}
const ringOf = (f) => { const r = []; for (let i = 0; i + 1 < f.length; i += 2) r.push([f[i], f[i + 1]]); const a = r[0], b = r[r.length - 1]; if (r.length > 1 && a[0] === b[0] && a[1] === b[1]) r.pop(); return r; };
const area2 = (r) => { let a = 0; for (let i = 0; i < r.length; i++) { const p = r[i], q = r[(i + 1) % r.length]; a += p[0] * q[1] - q[0] * p[1]; } return a; };
const ccw = (r) => (area2(r) < 0 ? r.slice().reverse() : r);   // so that each edge's outward normal is (dz, -dx)
function inside(x, z, r) { let c = false; for (let i = 0, j = r.length - 1; i < r.length; j = i++) { const [xi, zi] = r[i], [xj, zj] = r[j]; if ((zi > z) !== (zj > z) && x < xi + (z - zi) * (xj - xi) / (zj - zi)) c = !c; } return c; }
function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
function offsetRing(r, d) {   // r counter-clockwise (ccw()); d > 0 outward
  return r.map((p, i) => {
    const a = r[(i - 1 + r.length) % r.length], b = r[(i + 1) % r.length];
    const n1 = norm(p[0] - a[0], p[1] - a[1]), n2 = norm(b[0] - p[0], b[1] - p[1]);
    let nx = n1[1] + n2[1], nz = -n1[0] - n2[0]; const L = Math.hypot(nx, nz) || 1; nx /= L; nz /= L;
    const c = Math.max(0.5, nx * n1[1] - nz * n1[0]);
    return [p[0] + nx * d / c, p[1] + nz * d / c];
  });
}
function norm(x, z) { const L = Math.hypot(x, z) || 1; return [x / L, z / L]; }

// Each building's footprint, as closed rings [x0, z0, x1, z1, ..., x0, z0] in local metres, for clearing the city layer.
export function divisionOrleansAreaSite(origin = FILM_ORIGIN) {
  const P = place(origin);
  return BUILDINGS.map((b) => { const r = ringOf(b[4]).map(([x, z]) => P(x, z)).flat(); return [...r, r[0], r[1]]; });
}

const WALL = {   // by OSM id: chosen by hand (assumed)
  210680533: 0xd6c6a8, 210680529: 0xc9c3b8, 210679813: 0x9a6b4c, 405410178: 0x7b5646, 590824742: 0x7b5646, 718976937: 0x6f6b66,
  234424673: 0x8e5d47, 210679928: 0x9b6b4d, 210679268: 0x8d4e3a, 210717496: 0xc4b08f, 210679950: 0xb7a383, 210680690: 0xcfc9bf,
  210679253: 0xb9aa8f, 210680481: 0xb9a68a,
};
const BRICK = [0x8a4b38, 0x9c6b4e, 0x6f4a3a, 0xb49a7a, 0xa85f45, 0x7d5a48, 0x8e5440, 0x6a4536, 0xa77c5c];
const PRECAST = [0xc9c2b4, 0xb8ad9c, 0x9d968c, 0xd6cfc2, 0xa89c8a];
const GLASS = { glass: 0x6f8696, glass2: 0x5d7586, glass3: 0x7f93a0 };
// windows by kind: [storey, first sill, width, height, spacing]
const WIN = { 0: [3.1, 0.9, 1.3, 1.6, 3.0], 1: [3.0, 0.9, 1.0, 1.5, 2.4], 2: [3.1, 4.4, 1.3, 1.6, 3.0], 3: [3.0, 0.9, 1.7, 1.8, 2.3], 6: [9, 2.2, 1.1, 3.8, 4.5], 7: [4.0, 1.0, 2.2, 1.9, 3.4] };
const DIV_N = -12, DIV_S = 6.3;   // Division St's lot lines (z): the library's lot to the north, PD 136's to the south

export function buildDivisionOrleansArea({ THREE, origin = FILM_ORIGIN, film = false, parking = true, phase3 = true } = {}) {
  const P = place(origin);
  const group = new THREE.Group(); group.name = "division-orleans-area";
  const S = (name, o) => new THREE.MeshStandardMaterial({ name: "doa-" + name, ...o });
  const MAT = {
    wall: S("wall", { vertexColors: true, roughness: 0.9 }), roof: S("roof", { vertexColors: true, roughness: 0.95 }),
    coping: S("coping", { color: 0xd3ccbf, roughness: 0.8 }), glass: S("curtain-wall", { vertexColors: true, roughness: 0.5, metalness: 0.2 }),
    band: S("slab-edge", { color: 0xdfe2e3, roughness: 0.6 }), shop: S("shopfront", { color: 0x2a363e, roughness: 0.5, metalness: 0.2 }),
    eifs: S("eifs", { color: 0xe9dfc9, roughness: 0.9 }), crown: S("crown", { color: 0x8f9396, roughness: 0.7 }),
    asphalt: S("asphalt", { color: 0x3d3f42, roughness: 1 }), paint: S("paint", { color: 0xe6e4da, roughness: 0.9 }),
    red: S("jewel-red", { color: 0xb3262d, roughness: 0.7 }),
  };
  const buf = {}; for (const k in MAT) buf[k] = { p: [], c: [] };
  const col3 = (hex) => [((hex >> 16) & 255) / 255, ((hex >> 8) & 255) / 255, (hex & 255) / 255];
  const tri = (k, a, b, c, col = [1, 1, 1]) => { buf[k].p.push(...a, ...b, ...c); buf[k].c.push(...col, ...col, ...col); };
  const quad = (k, a, b, c, d, col) => { tri(k, a, b, c, col); tri(k, a, c, d, col); };
  const V = (x, y, z) => { const [X, Z] = P(x, z); return [X, y, Z]; };
  // walls of a counter-clockwise ring, y0..y1; returns the edges for windows
  const walls = (k, r, y0, y1, col) => { for (let i = 0; i < r.length; i++) { const a = r[i], b = r[(i + 1) % r.length]; quad(k, V(a[0], y0, a[1]), V(a[0], y1, a[1]), V(b[0], y1, b[1]), V(b[0], y0, b[1]), col); } };
  const flat = (k, r, y, col) => {
    const idx = THREE.ShapeUtils.triangulateShape(r.map(([x, z]) => new THREE.Vector2(x, z)), []);
    for (const [i, j, l] of idx) {
      const a = r[i], b = r[j], c = r[l];
      const up = (b[1] - a[1]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[1] - a[1]) > 0;
      if (up) tri(k, V(a[0], y, a[1]), V(b[0], y, b[1]), V(c[0], y, c[1]), col); else tri(k, V(a[0], y, a[1]), V(c[0], y, c[1]), V(b[0], y, b[1]), col);
    }
  };
  const prism = (r, y0, y1, wk, wc, rc, coping = true) => {
    walls(wk, r, y0, y1, wc);
    if (coping && y1 - y0 > 3) { const o = offsetRing(r, 0.15); walls("coping", o, y1 - 0.4, y1 + 0.1); flat("roof", o, y1 + 0.1, rc); }
    else flat("roof", r, y1, rc);
  };
  const rect = (x0, z0, x1, z1) => ccw([[x0, z0], [x1, z0], [x1, z1], [x0, z1]]);
  const wins = [];    // [x, y, z, angle, w, h, shade]
  const winRow = (r, y0, y1, spec, rand, skipLow = 0) => {
    const [st, sill, w, h, sp] = spec;
    for (let i = 0; i < r.length; i++) {
      const a = r[i], b = r[(i + 1) % r.length], L = Math.hypot(b[0] - a[0], b[1] - a[1]); if (L < sp) continue;
      const tx = (b[0] - a[0]) / L, tz = (b[1] - a[1]) / L, nx = tz, nz = -tx, n = Math.floor((L - 0.8) / sp), m0 = (L - (n - 1) * sp) / 2;
      for (let y = y0 + Math.max(sill, skipLow); y + h < y1 - 0.5; y += st)
        for (let j = 0; j < n; j++) { const s = m0 + j * sp; wins.push([a[0] + tx * s + nx * 0.06, y + h / 2, a[1] + tz * s + nz * 0.06, Math.atan2(nx, nz), w, h, rand()]); }
    }
  };
  const curtain = (r, y0, y1, gc) => {
    walls("glass", r, y0, y1, col3(gc));
    const o = offsetRing(r, 0.07);
    for (let y = y0 + 3.1; y < y1 - 1; y += 3.1) walls("band", o, y, y + 0.35);
    for (let i = 0; i < o.length; i++) {
      const a = o[i], b = o[(i + 1) % o.length], L = Math.hypot(b[0] - a[0], b[1] - a[1]), tx = (b[0] - a[0]) / L, tz = (b[1] - a[1]) / L;
      for (let s = 1.6; s < L - 0.3; s += 1.6) { const x = a[0] + tx * s, z = a[1] + tz * s; quad("band", V(x - tx * 0.06, y0, z - tz * 0.06), V(x - tx * 0.06, y1, z - tz * 0.06), V(x + tx * 0.06, y1, z + tz * 0.06), V(x + tx * 0.06, y0, z + tz * 0.06)); }
    }
    flat("roof", r, y1, col3(0x8d9295));
    // the mechanical crown: the plate's middle 40%, 5 m
    const xs = r.map((p) => p[0]), zs = r.map((p) => p[1]), x0 = Math.min(...xs), x1 = Math.max(...xs), z0 = Math.min(...zs), z1 = Math.max(...zs);
    const cr = rect(x0 + (x1 - x0) * 0.3, z0 + (z1 - z0) * 0.3, x1 - (x1 - x0) * 0.3, z1 - (z1 - z0) * 0.3);
    walls("crown", cr, y1, y1 + 5); flat("roof", cr, y1 + 5, col3(0x9a9a98));
  };
  const lots = PARKING.map((p) => ccw(ringOf(p[1]))).concat([ccw(ringOf(EASEMENT))]);
  const onStreet = (x, z) => (z > DIV_N - 2 && z < DIV_S + 2);
  const facing = (r, i, test) => { const a = r[i], b = r[(i + 1) % r.length], L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, mx = (a[0] + b[0]) / 2, mz = (a[1] + b[1]) / 2, nx = (b[1] - a[1]) / L, nz = -(b[0] - a[0]) / L; return test(mx + nx * 6, mz + nz * 6) && L > 5; };
  const shopfront = (r, i, y0, top = 3.6) => {
    const a = r[i], b = r[(i + 1) % r.length], L = Math.hypot(b[0] - a[0], b[1] - a[1]), tx = (b[0] - a[0]) / L, tz = (b[1] - a[1]) / L, nx = tz * 0.05, nz = -tx * 0.05;
    const p = (s, y) => V(a[0] + tx * s + nx, y, a[1] + tz * s + nz);
    quad("shop", p(0.6, y0 + 0.4), p(0.6, y0 + top), p(L - 0.6, y0 + top), p(L - 0.6, y0 + 0.4));
  };
  const signs = [];   // [x, y, z, angle, w, h, row]
  const south = (k, xa, xb, ya, yb, z) => quad(k, V(xb, ya, z), V(xb, yb, z), V(xa, yb, z), V(xa, ya, z));   // a quad facing south (+z)
  const RINGS = BUILDINGS.map((b) => { const r = ringOf(b[4]), xs = r.map((p) => p[0]), zs = r.map((p) => p[1]); return [r, Math.min(...xs), Math.max(...xs), Math.min(...zs), Math.max(...zs)]; });

  for (const b of BUILDINGS) {
    const [id, kind, H, g, , roofRGB, ex] = b;
    const r = ccw(ringOf(b[4])), y0 = film ? 0 : g, rand = rng(id % 2147483647);
    const rc = roofRGB.map((v) => 0.82 * v / 255);   // (NAIP reads bright: darkened a little, assumed)
    let wc = WALL[id] ?? (kind === 3 || kind === 7 ? (rand() < 0.5 ? PRECAST : BRICK) : kind === 6 ? [0xb9aa8f, 0xa39274] : BRICK)[Math.floor(rand() * 9) % (kind === 6 ? 2 : kind === 3 || kind === 7 ? 5 : 9)];
    if (ex.w) { curtain(r, y0, y0 + H, GLASS[ex.w]); }
    else {
      prism(r, y0, y0 + H, "wall", col3(wc), rc, kind !== 5);
      const spec = WIN[kind], street = r.some((_, i) => facing(r, i, onStreet));
      if (spec) winRow(r, y0, y0 + H, spec, rand, (kind === 0 || kind === 3) && H > 8 && street ? 4.4 : 0);
      for (let i = 0; i < r.length; i++) {
        if (kind === 2 && (facing(r, i, onStreet) || facing(r, i, (x, z) => lots.some((l) => inside(x, z, l))))) shopfront(r, i, y0);
        else if ((kind === 0 || kind === 3) && H > 8 && facing(r, i, onStreet)) shopfront(r, i, y0);
      }
    }
    for (const t of ex.t || []) {
      const [x0, z0, x1, z1, th, style] = t;
      if (style === "glass3" && !phase3) continue;
      const tr = rect(x0, z0, x1, z1);
      if (style.startsWith("glass")) curtain(tr, y0 + H, y0 + th, GLASS[style]);
      else { prism(tr, y0 + H, y0 + th, "wall", col3(wc), rc); winRow(tr, y0 + H, y0 + th, WIN[kind === 7 ? 7 : 3], rand); }
    }
    if (id === 210717496) {   // the Jewel-Osco: the raised spine over the entrance, the vestibule, the glass front, the sign
      const top = y0 + H;
      prism(rect(-239.5, -170, -220, -112.2), top - 0.5, y0 + 11.0, "eifs", undefined, rc);
      south("red", -239.6, -219.9, top - 0.2, top + 0.3, -112.1);
      for (const [xa, xb] of [[-243.5, -238], [-222, -218.6]]) south("shop", xa, xb, y0 + 0.3, y0 + 3.4, -111.95);
      const vr = rect(-237, -112.1, -223, -108.6);
      walls("shop", vr, y0, y0 + 4.2); prism(rect(-238, -112.1, -222, -107.6), y0 + 4.2, y0 + 4.8, "eifs", undefined, col3(0xd9d3c6), false);
      signs.push([-229.75, top + 1.5, -112.0, 0, 15.5, 2.6, 0]);
      south("eifs", -262, -244, top - 1.1, top - 0.4, -113.94); south("eifs", -244, -218, top - 1.1, top - 0.4, -111.94);
    }
    if (id === 210679950) { signs.push([-165.5, y0 + 5.0, -14.9, 0, 7, 1.0, 1]); signs.push([-152, y0 + 5.0, -14.9, 0, 7, 1.0, 2]); }
  }

  // parking lots (option): asphalt, stalls in east-west rows, cars, light poles, the Jewel's cart corrals
  const cars = [], poles = [], corrals = [];
  if (parking) {
    const builtOn = (x, z) => RINGS.some(([r, x0, x1, z0, z1]) => x >= x0 && x <= x1 && z >= z0 && z <= z1 && inside(x, z, r));
    lots.forEach((l, li) => {
      const id = li < PARKING.length ? PARKING[li][0] : 1, jewel = id === 149480260, rand = rng(id % 2147483647);
      flat("asphalt", l, (film ? 0 : 0) + 0.04);
      const xs = l.map((p) => p[0]), zs = l.map((p) => p[1]);
      const ok = (x, z) => inside(x, z, l) && !builtOn(x, z);
      for (let zr = Math.min(...zs) + 1.2; zr + 5.4 < Math.max(...zs); zr += 18.2) {
        for (const [zA, face] of [[zr, 1], [zr + 5.4, -1]]) {
          for (let x = Math.min(...xs) + 1; x + 2.75 < Math.max(...xs); x += 2.75) {
            const cx = x + 1.375, cz = zA + 2.7;
            if (!(ok(x + 0.1, zA + 0.3) && ok(x + 2.65, zA + 0.3) && ok(x + 0.1, zA + 5.1) && ok(x + 2.65, zA + 5.1))) continue;
            quad("paint", V(x - 0.06, 0.06, zA + 0.2), V(x + 0.06, 0.06, zA + 0.2), V(x + 0.06, 0.06, zA + 5.2), V(x - 0.06, 0.06, zA + 5.2));
            const u = rand();
            if (jewel && u > 0.985) corrals.push([cx, cz, 0]);
            else if (u < (jewel ? 0.62 : 0.5)) cars.push([cx, cz, face > 0 ? 0 : Math.PI, rand()]);
          }
        }
        for (let x = Math.min(...xs) + 14; x < Math.max(...xs); x += 32) if (ok(x, zr + 5.4)) poles.push([x, zr + 5.4]);
      }
    });
  }

  // merge the static buffers
  for (const k in buf) {
    if (!buf[k].p.length) continue;
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(buf[k].p, 3));
    if (MAT[k].vertexColors) geo.setAttribute("color", new THREE.Float32BufferAttribute(buf[k].c, 3));
    geo.computeVertexNormals();
    const mesh = new THREE.Mesh(geo, MAT[k]); mesh.name = "doa-" + k; group.add(mesh);
  }
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), v = new THREE.Vector3(), s = new THREE.Vector3(), c = new THREE.Color();
  const inst = (name, geo, mat, list, set, colour) => {
    if (!list.length) return;
    const im = new THREE.InstancedMesh(geo, mat, list.length); im.name = name;
    list.forEach((it, i) => { set(it); m4.compose(v, q, s); im.setMatrixAt(i, m4); if (colour) im.setColorAt(i, colour(it)); });
    im.instanceMatrix.needsUpdate = true; group.add(im);
  };
  const at = (x, y, z, ang, sx, sy, sz) => { const [X, Z] = P(x, z); v.set(X, y, Z); q.setFromEuler(e.set(0, ang, 0)); s.set(sx, sy, sz); };
  inst("doa-windows", new THREE.PlaneGeometry(1, 1), S("window", { color: 0xffffff, roughness: 0.5, metalness: 0.15 }), wins,
    (w) => at(w[0], w[1], w[2], w[3], w[4], w[5], 1), (w) => c.setHex(w[6] < 0.08 ? 0x8a7a5e : w[6] < 0.55 ? 0x2c3741 : 0x3d4a55));
  if (cars.length) {
    const body = new THREE.BoxGeometry(1.8, 0.75, 4.4).translate(0, 0.55, 0), cab = new THREE.BoxGeometry(1.55, 0.55, 2.3).translate(0, 1.2, -0.2);
    const CAR = [0x1d1f22, 0xe9e9e6, 0x8e9396, 0x5b6066, 0x7a1d1d, 0x22324e, 0xbfc2c3, 0x2f3d33];
    inst("doa-cars", body, S("car", { color: 0xffffff, roughness: 0.55, metalness: 0.2 }), cars, (k) => at(k[0], 0, k[1], k[2], 1, 1, 1), (k) => c.setHex(CAR[Math.floor(k[3] * 8)]));
    inst("doa-car-glass", cab, S("car-glass", { color: 0x1d2328, roughness: 0.5, metalness: 0.2 }), cars, (k) => at(k[0], 0, k[1], k[2], 1, 1, 1));
  }
  const metal = S("pole", { color: 0x55595d, roughness: 0.6, metalness: 0.2 });
  inst("doa-light-poles", new THREE.CylinderGeometry(0.09, 0.13, 9, 6).translate(0, 4.5, 0), metal, poles, (p) => at(p[0], 0, p[1], 0, 1, 1, 1));
  inst("doa-light-heads", new THREE.BoxGeometry(0.5, 0.18, 1.6).translate(0, 9, 0), S("lamp", { color: 0xfff4d8, emissive: 0xffe9b0, emissiveIntensity: 0.4, roughness: 0.6 }), poles, (p) => at(p[0], 0, p[1], 0, 1, 1, 1));
  if (corrals.length) {   // two rails and a back hoop, 1.6 x 4.6 m, and the red sign on the back
    const parts = [[0.05, 1.0, 4.6, -0.8, 0.5, 0], [0.05, 1.0, 4.6, 0.8, 0.5, 0], [1.6, 1.0, 0.05, 0, 0.5, -2.3]].map(([w, h, d, x, y, z]) => new THREE.BoxGeometry(w, h, d).translate(x, y, z).toNonIndexed());
    const merged = new THREE.BufferGeometry(), pos = [];
    for (const g of parts) pos.push(...g.attributes.position.array);
    merged.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); merged.computeVertexNormals();
    inst("doa-cart-corrals", merged, metal, corrals, (k) => at(k[0], 0, k[1], 0, 1, 1, 1));
    inst("doa-corral-signs", new THREE.BoxGeometry(1.2, 0.6, 0.04).translate(0, 1.45, -2.3), MAT.red, corrals, (k) => at(k[0], 0, k[1], 0, 1, 1, 1));
  }
  // the signs: one 1024 x 256 canvas (Jewel-Osco; Wells Fargo; Pearle Vision), when there's a document to draw it in
  if (signs.length && typeof document !== "undefined") {
    const cv = document.createElement("canvas"); cv.width = 1024; cv.height = 256; const x = cv.getContext("2d");
    x.fillStyle = "#e9dfc9"; x.fillRect(0, 0, 1024, 160);
    x.fillStyle = "#c8102e"; x.font = "bold italic 118px Georgia, 'Times New Roman', serif"; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText("Jewel-Osco", 512, 84);
    x.fillStyle = "#cd1409"; x.fillRect(0, 160, 512, 96); x.fillStyle = "#ffcd41"; x.font = "bold 56px Arial, sans-serif"; x.fillText("WELLS FARGO", 256, 210);
    x.fillStyle = "#1c2f5e"; x.fillRect(512, 160, 512, 96); x.fillStyle = "#ffffff"; x.font = "52px Arial, sans-serif"; x.fillText("Pearle Vision", 768, 210);
    const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4;
    const sm = S("signs", { map: tex, roughness: 0.7 });
    const UV = [[0, 160 / 256, 1, 1], [0, 0, 0.5, 96 / 256], [0.5, 0, 1, 96 / 256]];   // u0, v0, u1, v1 (v up)
    const pos = [], uv = [];
    for (const [sx, sy, sz, , w, h, row] of signs) {
      const [u0, v0, u1, v1] = UV[row], a = V(sx - w / 2, sy - h / 2, sz + 0.02), b = V(sx + w / 2, sy - h / 2, sz + 0.02), cc = V(sx + w / 2, sy + h / 2, sz + 0.02), d = V(sx - w / 2, sy + h / 2, sz + 0.02);
      pos.push(...a, ...b, ...cc, ...a, ...cc, ...d); uv.push(u0, v0, u1, v0, u1, v1, u0, v0, u1, v1, u0, v1);
    }
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.computeVertexNormals();
    const mesh = new THREE.Mesh(g, sm); mesh.name = "doa-signs"; group.add(mesh);
  }
  let tris = 0; const mats = new Set();
  group.traverse((o) => { if (!o.isMesh) return; const n = (o.geometry.index ? o.geometry.index.count : o.geometry.attributes.position.count) / 3; tris += n * (o.isInstancedMesh ? o.count : 1); mats.add(o.material); });
  group.userData.counts = { triangles: Math.round(tris), materials: mats.size, buildings: BUILDINGS.length, windows: wins.length, cars: cars.length };
  return group;
}
