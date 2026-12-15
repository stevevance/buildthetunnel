// The Howard/Clark area: the buildings round the CrossTowner's proposed Howard/Clark stop (model-library/howard-clark/howard-clark.js) on the
// UP North at Howard St, the Chicago-Evanston line, where the cab-ride film ends (the train stands there about 323-338 s).
// For the cab-ride film (brag-output/2026-11-24-cab-ride-hyde-rogers), as a shareable module like salt-shed.js. It draws
// only the buildings: no ground, streets, line or station (howard-clark.js has those, and its site is kept clear).
//
// What stands here (119 buildings within about 250 m of the station, the shopping centre's big boxes to 300 m):
//   - Rogers Park's courtyard apartment buildings and three-flats west of the line and south of Howard, 3 and 4 storeys
//     (10-13 m), brick with limestone bases and copings; frame and brick houses and their garages behind them.
//   - The shopfront buildings along Howard and Clark St / Chicago Ave, 1-2 storeys, shopfronts on the street faces.
//   - South-east of Howard and Clark, the shopping centre's big boxes (11-15 m, flat roofs, storefront bands).
//   - North of Howard, in Evanston, the tower at Chicago Ave (51 m to its main roof) and the low buildings round it.
//
// Where each dimension comes from:
//   - Footprints, measured: OpenStreetMap (as of the film's city layer, assets/city-corridor.js, built from Overpass in
//     November 2026). The names and OSM tags weren't available to this run (see model-library/howard-clark-area/howard-clark-area.md), so
//     no building is named and each one's use is inferred from its size, height and street frontage.
//   - Heights, measured: the 2022 Cook County LiDAR (ISGS IL_Cook_DSM_2022 minus IL_Cook_DTM_2022), the median of up
//     to 9 DSM samples on the roof less the lowest DTM sample 3 m outside the footprint (model-library/howard-clark-area/refs/
//     lidar_heights.py, heights.json). That's to the main roof, so it includes parapets; the gable houses' figure is
//     taken as the ridge.
//   - Ground, measured: the same DTM samples, relative to Howard St under the bridge (183.85 m NAVD88, howard-clark.js's
//     y = 0); with { film: true } every building stands on y = 0 instead, as the film's city does.
//   - Assumed: storey heights (3.2 m flats, 2.9 m tower, 4.2 m shopfronts), window sizes and spacing, the limestone
//     base (0.9 m) and coping (0.45 m), the gable roofs (ridge along the footprint's longer side, 2.4 m high), the
//     brick colours (seeded from a palette of Chicago common, red, brown and buff brick), the big boxes' tan
//     block and storefront bands. Facades weren't matched to photos: no open photo of these buildings was found in time.
//
// Sources: OpenStreetMap contributors (ODbL); ISGS / Cook County 2022 LiDAR (public). model-library/howard-clark-area/howard-clark-area.md.
// Counts: 60,961 triangles (9,631 window and sill instances counted), 14 materials, built in about 90 ms.
//
//   import { buildHowardClarkArea, howardClarkAreaSite } from "./howard-clark-area.js";
//   scene.add(buildHowardClarkArea({ THREE, origin: city.origin, film: true }));
//
// Coordinates are local metres, x east, z south, y up, from `origin` ([lon, lat]; by default the film's): x = (lon - lon0)
// 111320 cos(lat0), z = (lat0 - lat) 111070. Static parts are merged into one mesh per material; windows and sills are
// InstancedMeshes. No textures, no Math.random (variation from a seed per building).
import { BUILDINGS } from "./parts/footprints.js";

export const HOWARD_CLARK_AREA_CENTRE = [-87.6768795, 42.019417];  // as HOWARD_CLARK_CENTRE: the line on Howard's centreline
const FILM_ORIGIN = [-87.620063, 41.863968];
const KS = 111320 * Math.cos(HOWARD_CLARK_AREA_CENTRE[1] * Math.PI / 180);
const T = { APT: 0, HOUSE: 1, SHOP: 2, TOWER: 3, BOX: 4, GARAGE: 5 };

function place(origin) {   // station-local metres -> metres from `origin`
  const ko = 111320 * Math.cos(origin[1] * Math.PI / 180);
  const ox = (HOWARD_CLARK_AREA_CENTRE[0] - origin[0]) * ko, oz = (origin[1] - HOWARD_CLARK_AREA_CENTRE[1]) * 111070;
  return (x, z) => [ox + x * ko / KS, oz + z];
}
const ring = (b) => { const r = []; for (let i = 0; i + 1 < b[3].length; i += 2) r.push([b[3][i], b[3][i + 1]]); if (r.length > 1 && r[0][0] === r[r.length - 1][0] && r[0][1] === r[r.length - 1][1]) r.pop(); return r; };

// Each building's footprint, as closed rings [x0, z0, x1, z1, ..., x0, z0] in local metres, for clearing the city layer.
export function howardClarkAreaFootprints(origin = FILM_ORIGIN) {
  const P = place(origin);
  return BUILDINGS.map((b) => { const r = ring(b).map(([x, z]) => P(x, z)).flat(); return [...r, r[0], r[1]]; });
}
export const howardClarkAreaSite = howardClarkAreaFootprints;
export function howardClarkAreaBBox(origin = FILM_ORIGIN) {
  const f = howardClarkAreaFootprints(origin).flat(), xs = f.filter((_, i) => i % 2 === 0), zs = f.filter((_, i) => i % 2);
  return [Math.min(...xs), Math.min(...zs), Math.max(...xs), Math.max(...zs)];
}

function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

// Howard St (z = 0) and Clark St / Chicago Ave (from howard-clark.js's ROADS), for which faces are shopfronts.
const CLARK = [[8.9, -203.2], [21.4, -135.1], [35.9, -56.3], [39.9, -30.9], [46.3, 0.8], [54.7, 30.1], [65.7, 64.7], [85.2, 126.4], [98, 167.1], [107.8, 199.5]];
function nearStreet(x, z) {
  if (Math.abs(z) < 14) return true;
  for (let i = 1; i < CLARK.length; i++) {
    const a = CLARK[i - 1], b = CLARK[i], dx = b[0] - a[0], dz = b[1] - a[1];
    const t = Math.max(0, Math.min(1, ((x - a[0]) * dx + (z - a[1]) * dz) / (dx * dx + dz * dz)));
    if (Math.hypot(x - a[0] - t * dx, z - a[1] - t * dz) < 14) return true;
  }
  return false;
}

export function buildHowardClarkArea({ THREE, origin = FILM_ORIGIN, film = false } = {}) {
  const P = place(origin);
  const std = (color, roughness = 0.9, extra = {}) => new THREE.MeshStandardMaterial({ color, roughness, metalness: 0, side: THREE.DoubleSide, ...extra });
  const BRICKS = [0xa0523a, 0x8e4a35, 0x7a4632, 0xb36a4a, 0x9c7a5a, 0xc7a27a, 0x6e3b2c];   // red, brown, dark, common, buff...
  const M = {
    brick: BRICKS.map((c) => std(c, 0.92)),
    lime: std(0xd8cdb4, 0.85), roof: std(0x4a4846, 0.95), shingle: std(0x5a4f48, 0.9), siding: std(0xc9c3b6, 0.85),
    box: std(0xbfae92, 0.9), coping: std(0x8a8378, 0.85),
    glass: std(0x2a3540, 0.5, { metalness: 0.15 }),
  };
  const geo = new Map();   // material -> positions
  const push = (m, ...tris) => { if (!geo.has(m)) geo.set(m, []); geo.get(m).push(...tris); };
  const quad = (m, a, b, y0, y1) => push(m, a[0], y0, a[1], b[0], y0, b[1], b[0], y1, b[1], a[0], y0, a[1], b[0], y1, b[1], a[0], y1, a[1]);
  const win = [], sill = [];   // [x, y, z, angle, w, h]

  BUILDINGS.forEach((b, k) => {
    const [type, h, g] = b, R = rng(k * 7919 + 17);
    let pts = ring(b).map(([x, z]) => P(x, z));
    let area = 0; for (let i = 0; i < pts.length; i++) { const p = pts[i], q = pts[(i + 1) % pts.length]; area += p[0] * q[1] - q[0] * p[1]; }
    if (area < 0) pts = pts.reverse();   // counter-clockwise in x, z (so x-z cross > 0), outward normal = (dz, -dx)
    const base = film ? 0 : g, skirt = base - 1.0, top = base + h;
    const brick = type === T.BOX ? M.box : type === T.HOUSE && R() < 0.35 ? M.siding : M.brick[Math.floor(R() * M.brick.length)];
    const eave = type === T.HOUSE ? top - 2.4 : top;
    const [lx, lz] = [(P(0, 0)[0]), (P(0, 0)[1])];
    for (let i = 0; i < pts.length; i++) {
      const a = pts[i], c = pts[(i + 1) % pts.length], dx = c[0] - a[0], dz = c[1] - a[1], len = Math.hypot(dx, dz);
      if (len < 0.05) continue;
      const nx = dz / len, nz = -dx / len, ang = Math.atan2(nx, nz);
      const mx = (a[0] + c[0]) / 2 - lx, mz = (a[1] + c[1]) / 2 - lz, street = nearStreet(mx, mz);
      // walls: limestone base and coping on the masonry flats, brick between
      if (type === T.APT || type === T.SHOP) {
        quad(type === T.SHOP && street ? M.coping : M.lime, a, c, skirt, base + 0.9);
        quad(brick, a, c, base + 0.9, top - 0.45); quad(M.lime, a, c, top - 0.45, top);
      } else if (type === T.BOX) { quad(M.box, a, c, skirt, top - 0.8); quad(M.coping, a, c, top - 0.8, top); }
      else quad(brick, a, c, skirt, eave);
      if (type === T.GARAGE || len < 2.5) continue;
      const out = 0.04, wx = (u, y, w, hh, list) => list.push([a[0] + dx * u + nx * out, y, a[1] + dz * u + nz * out, ang, w, hh]);
      // shopfronts: a glass band on the street faces of the shops and big boxes
      if ((type === T.SHOP || type === T.BOX) && street && len > 4) {
        const n = Math.max(1, Math.floor((len - 1) / 4.5));
        for (let j = 0; j < n; j++) wx((j + 0.5) / n, base + 0.5 + 1.5, len / n - 0.6, 3.0, win);
      }
      if (type === T.BOX) continue;
      const storey = type === T.TOWER ? 2.9 : type === T.SHOP ? 3.4 : 3.2;
      const first = type === T.SHOP ? 4.2 : 1.0, floors = Math.max(1, Math.floor((eave - base - first - 0.6) / storey + 0.35));
      const pitch = type === T.TOWER ? 1.9 : 2.7, n = Math.floor((len - 1.2) / pitch);
      const ww = type === T.TOWER ? 1.4 : type === T.HOUSE ? 0.9 : 1.0 + (R() < 0.5 ? 0.2 : 0), wh = type === T.TOWER ? 1.9 : 1.6;
      for (let f = 0; f < floors; f++) {
        const y = base + first + f * storey + (type === T.SHOP ? 0.6 : 0.5) + wh / 2;
        if (y + wh / 2 > eave - 0.5) break;
        for (let j = 0; j < n; j++) {
          if (type === T.HOUSE && n > 3 && j % 2) continue;
          const u = (j + 0.5) / n;
          wx(u, y, ww, wh, win);
          if (type === T.APT) wx(u, y - wh / 2 - 0.08, ww + 0.2, 0.14, sill);
        }
      }
    }
    // roofs: flat, or a gable over the house's oriented box
    if (type === T.HOUSE) {
      let best = 0, ux = 1, uz = 0;
      for (let i = 0; i < pts.length; i++) { const a = pts[i], c = pts[(i + 1) % pts.length], L = Math.hypot(c[0] - a[0], c[1] - a[1]); if (L > best) { best = L; ux = (c[0] - a[0]) / L; uz = (c[1] - a[1]) / L; } }
      let s0 = 1e9, s1 = -1e9, t0 = 1e9, t1 = -1e9;
      for (const [x, z] of pts) { const s = x * ux + z * uz, t = -x * uz + z * ux; s0 = Math.min(s0, s); s1 = Math.max(s1, s); t0 = Math.min(t0, t); t1 = Math.max(t1, t); }
      const W = (s, t) => [s * ux - t * uz, s * uz + t * ux], tm = (t0 + t1) / 2;
      const [p00, p10, p11, p01, r0, r1] = [W(s0, t0 - 0.3), W(s1, t0 - 0.3), W(s1, t1 + 0.3), W(s0, t1 + 0.3), W(s0, tm), W(s1, tm)];
      push(M.shingle, p00[0], eave, p00[1], r1[0], top, r1[1], p10[0], eave, p10[1], p00[0], eave, p00[1], r0[0], top, r0[1], r1[0], top, r1[1]);
      push(M.shingle, p11[0], eave, p11[1], r0[0], top, r0[1], p01[0], eave, p01[1], p11[0], eave, p11[1], r1[0], top, r1[1], r0[0], top, r0[1]);
      // gable ends (both windings so they show from either side)
      for (const [e0, e1, r] of [[p00, p01, r0], [p10, p11, r1]]) push(brick, e0[0], eave, e0[1], e1[0], eave, e1[1], r[0], top, r[1], e1[0], eave, e1[1], e0[0], eave, e0[1], r[0], top, r[1]);
      // under the eaves (the footprint may not fill the box): a flat ceiling at the eave
    }
    const tri = THREE.ShapeUtils.triangulateShape(pts.map(([x, z]) => new THREE.Vector2(x, z)), []);
    const roofY = type === T.HOUSE ? eave : top - (type === T.GARAGE ? 0 : 0.35);
    const rm = type === T.HOUSE ? M.shingle : M.roof;
    for (const [i, j, l] of tri) push(rm, pts[i][0], roofY, pts[i][1], pts[l][0], roofY, pts[l][1], pts[j][0], roofY, pts[j][1]);
  });

  const group = new THREE.Group();
  group.name = "howard-clark-area";
  for (const [m, a] of geo) {
    const gm = new THREE.BufferGeometry();
    gm.setAttribute("position", new THREE.Float32BufferAttribute(a, 3));
    gm.computeVertexNormals();
    const mesh = new THREE.Mesh(gm, m); mesh.castShadow = mesh.receiveShadow = true; group.add(mesh);
  }
  const inst = (list, mat, name, depth) => {
    if (!list.length) return;
    const g = depth ? new THREE.BoxGeometry(1, 1, depth) : new THREE.PlaneGeometry(1, 1);
    if (depth) g.translate(0, 0, depth / 2);
    const im = new THREE.InstancedMesh(g, mat, list.length), o = new THREE.Object3D();
    list.forEach(([x, y, z, ang, w, hh], i) => { o.position.set(x, y, z); o.rotation.set(0, ang, 0); o.scale.set(w, hh, 1); o.updateMatrix(); im.setMatrixAt(i, o.matrix); });
    im.name = name; group.add(im);
  };
  inst(win, M.glass, "windows", 0);
  inst(sill, M.lime, "sills", 0.12);
  return group;
}
