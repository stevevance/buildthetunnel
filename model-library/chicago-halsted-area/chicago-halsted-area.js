// The Chicago/Halsted area: the buildings round the CrossTowner's Chicago/Halsted stop (Chicago Ave and Halsted St, River
// West), where the cab-ride film's two 360 views stand ("hero", 380 m over the station at about t = 222 s, and "platform",
// on the west platform at about t = 209.6 s). For the cab-ride film (brag-output/2026-11-24-cab-ride-hyde-rogers), as a
// shareable module like howard-clark-area.js. It draws only buildings: no ground, streets, viaducts, line or station.
//
// What stands here (155 buildings within about 430 m of the stop, plus WaterSaver's two):
//   - WaterSaver Faucet Co.'s headquarters, 701 W Erie St (OSM way 210307938, "WaterSaver Faucet Co.", building=office,
//     Chicago building id 344697), 300 m south of the stop: a 61 x 60 m main block between Huron and Erie, Halsted to
//     Union, and a wedge-shaped west wing (city layer i 7936) between it and the Metra embankment. Drawn in detail:
//     dark grey horizontal metal panels over a charcoal masonry base, ribbon glazing on the wing, the glazed entrance
//     under a cantilevered grey canopy with the white "WaterSaver" sign beside it, loading doors on Union, rooftop units.
//   - River West's brick timber lofts and newer mid-rise flats west of Halsted; three- and two-flats and townhouses on
//     the side streets; the towers east of the river (the Montgomery Ward complex's neighbours, 40-80 m); low industrial
//     boxes along the rail spur.
//   - Not here, drawn by other modules (their sites are kept clear): Bally's resort on the Freedom Center site, Freedom
//     Center North (chicago-700w.js), Prairie Material (prairie-material.js), the viaducts' bridge house
//     (chicago-halsted-viaducts.js), Halsted Pointe, the north portal, the Ohio feeder, the Low Line.
//
// Where each dimension comes from:
//   - Footprints, measured: OpenStreetMap, as the film's city layer has them (assets/city-wide.js and city-corridor.js,
//     Overpass, November 2026; Overpass itself was refused on the droplet for this run). WaterSaver's name, address,
//     use and outline: OSM via Nominatim (way 210307938), which matches the city layer's i 4807 to 0.5 m.
//   - Heights, measured: the 2022 Cook County LiDAR (ISGS IL_Cook_DSM_2022 minus IL_Cook_DTM_2022), the median of up to
//     25 DSM samples on the roof less the lowest DTM sample 3 m outside the footprint (model-library/chicago-halsted-area/refs/
//     lidar_heights.py, heights.json). To the main roof, so parapets are in. WaterSaver: main block 13.6 m (max 14.4),
//     west wing 15.2 m with an 18.5 m strip along its east side (a 2 m DSM grid over the block, wsgrid.json); its 41
//     rooftop-unit cells are the grid cells 0.8-5 m above the main roof, each drawn 2 x 2 m at its measured height.
//   - WaterSaver's facade, measured from a photo (the company's own contact page, wsflab.com, kept in refs/.../private/):
//     the horizontal panels, the charcoal base, the wing's three ribbon bands, the recessed glass entrance and its
//     canopy, the sign's look. Assumed: which face the photo shows (the north face, on Huron, from the embankment being
//     on the wing's side), the entrance's width (9 m) and place (at the wing), the panels' 1.5 m courses, the clerestory
//     band on the Erie and Union faces, the three loading doors on Union.
//   - Ground, measured: the same DTM samples, above 180.5 m NAVD88 (chicago-halsted-viaducts.js's street grade); with
//     { film: true } every building stands on y = 0 instead, as the film's city does.
//   - Assumed for the rest: building type from size, height and street frontage (no OSM tags were available, so none is
//     named), storey heights (4.0 m lofts, 3.2 m flats, 3.1 m towers, 4.4 m shopfronts), window sizes and spacing,
//     brick and panel colours (seeded per building), flat roofs, the towers' spandrel bands. No roof setbacks: the
//     LiDAR's medians and maxima were taken per building, not mapped.
//
// Sources: OpenStreetMap contributors (ODbL); ISGS / Cook County 2022 LiDAR (public); USDA NAIP (public domain, for
// checking footprints); WaterSaver Faucet Co.'s website. model-library/chicago-halsted-area/chicago-halsted-area.md.
// Counts: 31,441 triangles (12,627 window, joint, spandrel and door instances counted), 24 materials, built in 150-650 ms.
//
//   import { buildChicagoHalstedArea, chicagoHalstedAreaSite } from "./chicago-halsted-area.js";
//   scene.add(buildChicagoHalstedArea({ THREE, origin: city.origin, film: true }));
//
// Coordinates are local metres, x east, z south, y up, from `origin` ([lon, lat]; by default the film's): x = (lon - lon0)
// 111320 cos(lat0), z = (lat0 - lat) 111070. Static parts are merged into one mesh per material; windows, panel joints,
// spandrels and rooftop units are InstancedMeshes. One canvas texture (the sign, 512 px). No Math.random.
import { BUILDINGS, WATERSAVER } from "./parts/footprints.js";
import { buildHalstedLofts, HALSTED_LOFTS } from "./parts/halsted-lofts.js";

export const CHICAGO_HALSTED_AREA_CENTRE = [-87.647364, 41.895754];   // the Chicago/Halsted stop (CrossTowner GTFS)
const FILM_ORIGIN = [-87.620063, 41.863968];
const KS = 111320 * Math.cos(CHICAGO_HALSTED_AREA_CENTRE[1] * Math.PI / 180);
const T = { LOFT: 0, HOUSE: 1, SHOP: 2, TOWER: 3, BOX: 4, GARAGE: 5 };
const TYPE_NAMES = ["loft or mid-rise", "townhouse or flat", "shopfronts", "tower", "industrial", "garage"];

function place(origin) {   // stop-local metres -> metres from `origin`
  const ko = 111320 * Math.cos(origin[1] * Math.PI / 180);
  const ox = (CHICAGO_HALSTED_AREA_CENTRE[0] - origin[0]) * ko, oz = (origin[1] - CHICAGO_HALSTED_AREA_CENTRE[1]) * 111070;
  return (x, z) => [ox + x * ko / KS, oz + z];
}
const ring = (p) => { const r = []; for (let i = 0; i + 1 < p.length; i += 2) r.push([p[i], p[i + 1]]); if (r.length > 1 && r[0][0] === r[r.length - 1][0] && r[0][1] === r[r.length - 1][1]) r.pop(); return r; };
const ALL_RINGS = () => [...BUILDINGS.map((b) => b[3]), WATERSAVER.main.ring, WATERSAVER.wing.ring];

// Each building's footprint, as closed rings [x0, z0, x1, z1, ..., x0, z0] in local metres, for clearing the city layer.
export function chicagoHalstedAreaFootprints(origin = FILM_ORIGIN) {
  const P = place(origin);
  return ALL_RINGS().map((p) => { const r = ring(p).map(([x, z]) => P(x, z)).flat(); return [...r, r[0], r[1]]; });
}
export const chicagoHalstedAreaSite = chicagoHalstedAreaFootprints;
export function chicagoHalstedAreaBBox(origin = FILM_ORIGIN) {
  const f = chicagoHalstedAreaFootprints(origin).flat(), xs = f.filter((_, i) => i % 2 === 0), zs = f.filter((_, i) => i % 2);
  return [Math.min(...xs), Math.min(...zs), Math.max(...xs), Math.max(...zs)];
}
// Every building with its source heights: city-layer index (assets/city-wide.js / city-corridor.js `i`), [lon, lat] of
// its centre, the type drawn, the LiDAR height drawn, the LiDAR roof maximum, and the city layer's (OSM) height.
export function chicagoHalstedAreaBuildings() {
  const ll = (p) => { const r = ring(p); const cx = r.reduce((s, q) => s + q[0], 0) / r.length, cz = r.reduce((s, q) => s + q[1], 0) / r.length; return [+(CHICAGO_HALSTED_AREA_CENTRE[0] + cx / KS).toFixed(6), +(CHICAGO_HALSTED_AREA_CENTRE[1] - cz / 111070).toFixed(6)]; };
  return [
    { name: "WaterSaver Faucet Co., main block (OSM way 210307938)", i: 4807, at: ll(WATERSAVER.main.ring), type: "office and works", height: WATERSAVER.main.h, roofMax: WATERSAVER.main.max, osmHeight: 6 },
    { name: "WaterSaver Faucet Co., west wing", i: 7936, at: ll(WATERSAVER.wing.ring), type: "office", height: WATERSAVER.wing.h, roofMax: WATERSAVER.wing.max, osmHeight: 6 },
    ...BUILDINGS.map((b) => ({ name: null, i: b[4], at: ll(b[3]), type: TYPE_NAMES[b[0]], height: b[1], roofMax: b[6], osmHeight: b[5] })),
  ];
}

function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

// `skip`: other models' sites (flat [x, z, ...] rings in the same frame); a building standing on one is left out (the film
// passes the Ogilvie embankment's, whose fill some of OSM's footprints overlap)
export function buildChicagoHalstedArea({ THREE, origin = FILM_ORIGIN, film = false, waterSaver = true, skip = [] } = {}) {
  const P = place(origin);
  // lighter than the agent's first colours, and no metalness (the film has no reflections to light it): Steven, 2026-12-08,
  // "the buildings here seem very dark"
  const std = (name, color, roughness = 0.9, extra = {}) => { const m = new THREE.MeshStandardMaterial({ color, roughness, metalness: 0, side: THREE.DoubleSide, ...extra }); m.name = name; return m; };
  const BRICKS = [0xa95e45, 0x9c5a45, 0x8a5240, 0xbb7656, 0xb59573, 0xd0b089];   // red, brown, dark, common, buff, cream
  const M = {
    brick: BRICKS.map((c, i) => std("brick" + i, c, 0.92)),
    lime: std("limestone", 0xd5cab2, 0.85), roof: std("roof", 0x9b978f, 0.95), coping: std("coping", 0x8a8378, 0.85),
    panel: [std("panel-grey", 0x8d9093, 0.7), std("panel-white", 0xd9d8d2, 0.7), std("panel-charcoal", 0x63676b, 0.7)],
    box: std("block", 0xb9ab92, 0.9), glass: std("glass", 0x48596a, 0.5),
    curtain: std("curtain-wall", 0x7e94a5, 0.5), spandrel: std("spandrel", 0x5a6067, 0.6),
    // WaterSaver
    wsPanel: std("ws-panel", 0xa3a8ab, 0.6), wsJoint: std("ws-joint", 0x80858a, 0.7),
    wsBase: std("ws-base", 0x5d6164, 0.85), wsGlass: std("ws-glass", 0x6f8a99, 0.5),
    canopy: std("ws-canopy", 0xb8bcbf, 0.6), rtu: std("rooftop-unit", 0xc2c4c1, 0.7),
    door: std("dock-door", 0x8a8d90, 0.7),
  };
  const geo = new Map();   // material -> positions
  const push = (m, ...v) => { if (!geo.has(m)) geo.set(m, []); geo.get(m).push(...v); };
  const quad = (m, a, b, y0, y1) => push(m, a[0], y0, a[1], b[0], y0, b[1], b[0], y1, b[1], a[0], y0, a[1], b[0], y1, b[1], a[0], y1, a[1]);
  const box = (m, cx, cz, w, d, y0, y1, ang = 0) => {   // an oriented box, w along `ang`'s x
    const c = Math.cos(ang), s = Math.sin(ang), Q = (u, v) => [cx + u * c - v * s, cz + u * s + v * c];
    const p = [Q(-w / 2, -d / 2), Q(w / 2, -d / 2), Q(w / 2, d / 2), Q(-w / 2, d / 2)];
    for (let i = 0; i < 4; i++) quad(m, p[i], p[(i + 1) % 4], y0, y1);
    push(m, p[0][0], y1, p[0][1], p[1][0], y1, p[1][1], p[2][0], y1, p[2][1], p[0][0], y1, p[0][1], p[2][0], y1, p[2][1], p[3][0], y1, p[3][1]);
  };
  const flatTop = (m, pts, y) => {
    const tris = THREE.ShapeUtils.triangulateShape(pts.map(([x, z]) => new THREE.Vector2(x, z)), []);
    for (const t of tris) for (const k of t) push(m, pts[k][0], y, pts[k][1]);
  };
  const inst = new Map();   // material -> [x, y, z, angle, w, h]
  const add = (m, ...e) => { if (!inst.has(m)) inst.set(m, []); inst.get(m).push(e); };
  const ccw = (p) => { let a = 0; for (let i = 0; i < p.length; i++) { const q = p[i], r = p[(i + 1) % p.length]; a += q[0] * r[1] - r[0] * q[1]; } return a < 0 ? p.slice().reverse() : p; };
  // walk a ring's faces: f(a, c, len, nx, nz, ang, put) with put(u, y, w, h, m) a facade plane out from the wall
  const faces = (pts, f) => {
    for (let i = 0; i < pts.length; i++) {
      const a = pts[i], c = pts[(i + 1) % pts.length], dx = c[0] - a[0], dz = c[1] - a[1], len = Math.hypot(dx, dz);
      if (len < 0.05) continue;
      const nx = dz / len, nz = -dx / len, ang = Math.atan2(nx, nz);
      f(a, c, len, nx, nz, ang, (u, y, w, h, m, out = 0.05) => add(m, a[0] + dx * u + nx * out, y, a[1] + dz * u + nz * out, ang, w, h));
    }
  };
  const [lx, lz] = P(0, 0);
  const nearStreet = (x, z) => Math.abs(z - lz + 72) < 16 || Math.abs(x - lx + 30) < 16;   // Chicago Ave, Halsted St

  BUILDINGS.forEach((b, k) => {
    if (HALSTED_LOFTS.includes(b[4])) return;                      // (drawn in detail: parts/halsted-lofts.js)
    const [type, h, g] = b, R = rng(b[4] * 7919 + 17);
    const pts = ccw(ring(b[3]).map(([x, z]) => P(x, z)));
    const within = (x, z) => skip.some((r) => { let hit = false; for (let i = 0, j = r.length - 2; i < r.length; j = i, i += 2) if ((r[i + 1] > z) !== (r[j + 1] > z) && x < (r[j] - r[i]) * (z - r[i + 1]) / (r[j + 1] - r[i + 1]) + r[i]) hit = !hit; return hit; });
    const cxz = pts.reduce((s, p) => [s[0] + p[0] / pts.length, s[1] + p[1] / pts.length], [0, 0]);
    if (skip.length && (within(...cxz) || pts.filter((p) => within(...p)).length >= 2)) return;
    const base = film ? 0 : g, skirt = base - 1.0, top = base + h;
    const modern = type === T.TOWER || (type === T.LOFT && (h > 24 || R() < 0.4));
    const wall = type === T.BOX ? M.box : modern ? M.panel[Math.floor(R() * 3)] : M.brick[Math.floor(R() * M.brick.length)];
    faces(pts, (a, c, len, nx, nz, ang, put) => {
      const street = nearStreet((a[0] + c[0]) / 2, (a[1] + c[1]) / 2);
      if (type === T.TOWER) quad(M.curtain, a, c, skirt, top);
      else if (type === T.BOX || type === T.GARAGE) { quad(wall, a, c, skirt, top - 0.6); quad(M.coping, a, c, top - 0.6, top); }
      else { quad(type === T.SHOP && street ? M.coping : modern ? wall : M.lime, a, c, skirt, base + 0.8); quad(wall, a, c, base + 0.8, top - 0.5); quad(modern ? wall : M.lime, a, c, top - 0.5, top); }
      if (type === T.GARAGE || len < 2.5) return;
      if ((type === T.SHOP || type === T.BOX && street) && street && len > 4) {   // shopfront glass
        const n = Math.max(1, Math.floor((len - 1) / 5));
        for (let j = 0; j < n; j++) put((j + 0.5) / n, base + 2.0, len / n - 0.7, 3.0, M.glass);
      }
      if (type === T.BOX) {   // a few high windows and a dock door
        const n = Math.floor(len / 9);
        for (let j = 0; j < n; j++) put((j + 0.5) / n, top - 2.4, 2.4, 1.2, M.glass);
        if (len > 12 && R() < 0.5) put(0.5 + (R() - 0.5) * 0.4, base + 2.1, 3.6, 4.2, M.door);
        return;
      }
      if (type === T.TOWER) {   // spandrel bands, one per floor per face
        for (let y = base + 4.5; y < top - 1.5; y += 3.1) put(0.5, y, len, 0.9, M.spandrel);
        return;
      }
      const storey = type === T.LOFT ? (modern ? 3.3 : 4.0) : type === T.SHOP ? 3.4 : 3.2;
      const first = type === T.SHOP ? 4.4 : type === T.LOFT ? 1.2 : 1.0;
      const pitch = type === T.LOFT ? (modern ? 2.2 : 3.1) : 2.5, n = Math.floor((len - 1.0) / pitch);
      const ww = type === T.LOFT ? (modern ? 1.7 : 1.9) : 1.0, wh = type === T.LOFT ? (modern ? 2.0 : 2.4) : 1.7;
      for (let y = base + first + 0.9 + wh / 2; y + wh / 2 < top - 0.6; y += storey)
        for (let j = 0; j < n; j++) put((j + 0.5) / n, y, ww, wh, M.glass);
    });
    flatTop(M.roof, pts, top);
  });

  const sign = [];   // [x, y, z, angle] of WaterSaver's sign
  if (waterSaver) buildWaterSaver();
  function buildWaterSaver() {
    const W = WATERSAVER, base = film ? 0 : W.main.g;
    const main = ccw(ring(W.main.ring).map(([x, z]) => P(x, z))), wing = ccw(ring(W.wing.ring).map(([x, z]) => P(x, z)));
    const mTop = base + W.main.h, wTop = base + W.wing.h, BASE = 3.6;
    // the main block's west edge (its two westmost corners), along which the wing's tall strip and the entrance sit
    // (OSM's ring has an extra corner 6 m up its west side, so take the northmost and southmost of the western corners)
    const minX = Math.min(...main.map((p) => p[0])), west = main.filter((p) => p[0] < minX + 3);
    const wN = west.reduce((m, p) => (p[1] < m[1] ? p : m)), wS = west.reduce((m, p) => (p[1] > m[1] ? p : m));
    // main block: charcoal base, grey horizontal panels with joints every 1.5 m, coping
    faces(main, (a, c, len, nx, nz, ang, put) => {
      quad(M.wsBase, a, c, base - 1, base + BASE); quad(M.wsPanel, a, c, base + BASE, mTop - 0.4); quad(M.coping, a, c, mTop - 0.4, mTop);
      for (let y = base + BASE + 1.5; y < mTop - 0.6; y += 1.5) put(0.5, y, len, 0.05, M.wsJoint, 0.03);
      const facing = Math.abs(nz) > Math.abs(nx) ? (nz > 0 ? "S" : "N") : nx > 0 ? "E" : "W";
      if (facing === "S" || facing === "E") put(0.5, mTop - 2.6, len - 8, 1.4, M.wsGlass);   // a clerestory band (assumed)
      if (facing === "E") for (const u of [0.3, 0.45, 0.6]) put(u, base + 2.2, 3.7, 4.3, M.door);   // loading doors on Union
      if (facing === "N") {   // the entrance at the west end, the sign east of it (the company's photo)
        const u0 = (Math.hypot(wN[0] - a[0], wN[1] - a[1]) < 1 ? 0 : 1);   // which end is the north-west corner
        const at = (d) => (u0 === 0 ? d / len : 1 - d / len);
        put(at(5.5), base + 2.3, 9, 4.4, M.wsGlass, 0.02);
        box(M.canopy, a[0] + (c[0] - a[0]) * at(5.5) + nx * 1.6, a[1] + (c[1] - a[1]) * at(5.5) + nz * 1.6, 11, 3.2, base + 4.6, base + 5.0, Math.atan2(c[1] - a[1], c[0] - a[0]));
        sign.push([a[0] + (c[0] - a[0]) * at(16) + nx * 0.12, base + 6.4, a[1] + (c[1] - a[1]) * at(16) + nz * 0.12, ang]);
      }
    });
    flatTop(M.roof, main, mTop);
    // the west wing: base, three ribbon bands of glass between panels, and the tall strip along the main block
    faces(wing, (a, c, len, nx, nz, ang, put) => {
      quad(M.wsBase, a, c, base - 1, base + 1.2); quad(M.wsPanel, a, c, base + 1.2, wTop - 0.4); quad(M.coping, a, c, wTop - 0.4, wTop);
      if (len < 3) return;
      for (let f = 0; f < 3; f++) put(0.5, base + 2.6 + f * 4.4, len - 1.0, 2.6, M.wsGlass);
    });
    flatTop(M.roof, wing, wTop);
    const sx = wS[0] - wN[0], sz = wS[1] - wN[1], L = Math.hypot(sx, sz), sAng = Math.atan2(sz, sx);
    // (the LiDAR's 18.5 m strip runs the block's full length, where the wing narrows to nothing at Erie: drawn 3 m wide, from
    // the ground, so it stands as a wall rather than overhangs)
    box(M.wsPanel, (wN[0] + wS[0]) / 2 - 1.6 * sz / L, (wN[1] + wS[1]) / 2 + 1.6 * sx / L, L, 3, base - 1, base + W.wing.max, sAng);
    // rooftop units (LiDAR cells)
    for (const [x, z, hh] of W.units) { const [px, pz] = P(x, z); box(M.rtu, px, pz, 1.8, 1.8, mTop, mTop + Math.min(hh, 3), 0); }
  }

  const group = new THREE.Group();
  group.name = "chicago-halsted-area";
  group.add(buildHalstedLofts({ THREE, P }));
  for (const [m, v] of geo) {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(v, 3));
    g.computeVertexNormals();
    const mesh = new THREE.Mesh(g, m); mesh.name = m.name; group.add(mesh);
  }
  const plane = new THREE.PlaneGeometry(1, 1), o = new THREE.Object3D();
  for (const [m, list] of inst) {
    const im = new THREE.InstancedMesh(plane, m, list.length); im.name = m.name + "-instances";
    list.forEach(([x, y, z, ang, w, h], i) => { o.position.set(x, y, z); o.rotation.set(0, ang, 0); o.scale.set(w, h, 1); o.updateMatrix(); im.setMatrixAt(i, o.matrix); });
    group.add(im);
  }
  // the sign: white panel, blue ring logo, "WaterSaver" and its tag line (canvas texture where there's a document)
  for (const [x, y, z, ang] of sign) {
    let map = null;
    if (typeof document !== "undefined") {
      const cv = document.createElement("canvas"); cv.width = 512; cv.height = 160; const c = cv.getContext("2d");
      c.fillStyle = "#f4f6f7"; c.fillRect(0, 0, 512, 160);
      for (let r = 0; r < 4; r++) { c.strokeStyle = r % 2 ? "#4aa3d8" : "#16508f"; c.lineWidth = 7; c.beginPath(); c.arc(78, 80, 52 - r * 11, 0, Math.PI * 2); c.stroke(); }
      c.fillStyle = "#16508f"; c.font = "bold 62px Helvetica, Arial, sans-serif"; c.textBaseline = "middle"; c.fillText("WaterSaver", 150, 70);
      c.font = "bold 19px Helvetica, Arial, sans-serif"; c.fillText("INNOVATIVE PRODUCTS FOR RESEARCH", 152, 122);
      map = new THREE.CanvasTexture(cv); map.colorSpace = THREE.SRGBColorSpace;
    }
    const mat = new THREE.MeshStandardMaterial({ color: map ? 0xffffff : 0xeef1f2, map, roughness: 0.6, metalness: 0 }); mat.name = "ws-sign";
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(4.8, 1.5), mat); mesh.name = "watersaver-sign";
    mesh.position.set(x, y, z); mesh.rotation.set(0, ang, 0); group.add(mesh);
  }
  return group;
}
