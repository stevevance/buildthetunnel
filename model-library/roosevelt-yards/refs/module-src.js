// The Roosevelt Rd rail yards: the two coach yards on the west bank of the Chicago River's South Branch, between Canal St
// and the river, from Polk St south to 16th St, with Roosevelt Rd crossing over them on its viaduct:
//   - Amtrak's Chicago maintenance facility (the 14th Street Coach Yard) on the east, by the river: yard tracks on both
//     sides of Roosevelt Rd, the Car Shop, the 16th Street Diesel Shop and car washer at the south end, two long
//     open-sided service-and-inspection sheds, and smaller shops;
//   - Metra's 14th Street yard (the BNSF line's coach yard, dispatched by BNSF) on the west, by Canal St: the Metra Car
//     Shop, the Consolidated Control Facility, the car washing facility north of Roosevelt Rd;
//   - between them the main tracks into Union Station (Amtrak's and BNSF's Chicago Subdivisions).
// For the cab-ride film (brag-output/2026-11-24-cab-ride-hyde-rogers), which sees them from 250-330 m up over The 78,
// 600-1,300 m away, while the train is in the tunnel under Roosevelt Rd and the river; a shareable module like
// north-ave-yard.js.
//
// What it draws: the yard land as one ballast-coloured ground; 246 tracks (a ballast strip painted with ties, two rails);
// service roads; the buildings as extruded footprints with doors where tracks enter them; crew footbridges; lighting
// towers; and (option `trains`) the trains standing in the yards: Amtrak Superliners, single-level cars and locomotives,
// Metra gallery cars and locomotives, all instanced boxes with painted bands, and one detailed Amtrak train
// (model-library/amtrak-cardinal/amtrak-cardinal.js, unchanged) beside the Car Shop.
//
// Where the numbers come from (measured unless under "Assumed"):
//   - Tracks, buildings' footprints and names, service roads, footbridges: OpenStreetMap (December 2026, through the
//     Chicago Cityscape CLI): railway=rail ways, clipped to Canal St, Polk St (41.8717) and 16th St (41.8597); the
//     Canadian National's St. Charles Air Line (on its own viaduct over the yard's south end) and tunnels under the
//     buildings north of Polk St are left out.
//   - Heights: Cook County's 2022 LiDAR (ISGS IL_Cook_DTM_2022 and IL_Cook_DSM_2022, as 1 m rasters): each building's
//     roof is the median of the surface over its footprint (Metra Car Shop 13.8 m, Amtrak Car Shop 9.7 m, Diesel Shop
//     13.2 m, the unnamed Amtrak shop north of it 15.1 m, the washers 7.1 and 7.6 m). The two service-and-inspection
//     sheds are not in OpenStreetMap: they are the LiDAR surface's long blocks 7.3-7.4 m up (202 x 18 m south of
//     Roosevelt Rd, 91 x 18 m north of it), as rectangles. The lighting towers are the LiDAR's isolated returns more
//     than 17 m up on the yard land (19 of them, 17-25 m).
//   - The ground: the track bed is 179.2 m NAVD88 south of Roosevelt Rd and 178.1 m north of it; Canal St is 180.3-
//     182.4 m; Roosevelt Rd's deck is 184.7-186.7 m (6-8 m over the tracks); the river is 175.6 m.
//   - The trains: where the spring 2022 LiDAR's surface stands 2.6-6.4 m over a yard track for 20 m or more (46
//     stretches: 2,560 m on Amtrak's tracks, 750 m on Metra's). The NAIP aerial (USGS NAIP Plus) shows the same pattern.
//   Assumed: the yard is drawn flat at `level` (it really falls 1 m to the north and sits 1-4 m below Canal St); 16 more
//   Metra trains on the BNSF yard's longer tracks (the LiDAR caught that yard nearly empty; at midday on a weekday it is
//   full); which cars make up each train, their simplified shapes and liveries; the locomotive at the south end of
//   Metra's trains; the buildings' flat roofs, wall and roof colours and door sizes; the sheds' open sides and columns;
//   the footbridges' height (7 m) and section; the towers' design; the service roads' width (5 m).
//   Left out: the St. Charles Air Line's and B&OCT's viaducts and bridges at 16th St, Roosevelt Rd's viaduct (its own
//   model; nothing but tracks and ground stands within 20 m of its centreline), the Union Station power plant (its own
//   model, off the site), signals, switch stands, the wash racks' equipment, parked road vehicles.
//   Reference images and plots: model-library/roosevelt-yards/roosevelt-yards.md.
//
// Counts: 55,575 triangles (instances counted), 29 materials with trains; 22,987 and 13 without.
//
//   import * as THREE from "three";
//   import { buildRooseveltYards, rooseveltYardsSite } from "../../../brag-output/2026-11-24-cab-ride-hyde-rogers/model-library/roosevelt-yards/refs/roosevelt-yards.js";
//   scene.add(buildRooseveltYards({ THREE }));
//
// Coordinates are local metres, x east, z south, y up, from `origin` ([lon, lat]; by default the film's, Roosevelt Rd at
// the lakefront). Options: trains (true): the standing trains; level (0.15): the yard ground's height.
// It needs a browser (or another DOM with <canvas>): the ties and roof seams are painted on canvas textures.
// This file is assembled from model-library/roosevelt-yards/refs/module-src.js and the data block that generate-data.py writes
// (model-library/roosevelt-yards/refs/build-module.sh); change those, not this file.
import { buildAmtrakCardinal } from "../../../brag-output/2026-11-24-cab-ride-hyde-rogers/model-library/roosevelt-yards/refs/amtrak-cardinal.js";
const FILM_ORIGIN = [-87.620063, 41.863968];
/*__DATA__*/
const GAUGE = 1.435, TIE_EVERY = 0.6, GAP = 0.7;
const C0 = ROOSEVELT_YARDS_CENTRE[0], C1 = ROOSEVELT_YARDS_CENTRE[1];

function local(origin) {
  const KX = 111320 * Math.cos(origin[1] * Math.PI / 180), KY = 111070;
  return (lon, lat) => [(lon - origin[0]) * KX, (origin[1] - lat) * KY];
}
// a data list [dLon, dLat, ...] as [[x, z], ...] in local metres
const pts = (L, a) => { const o = []; for (let i = 0; i < a.length; i += 2) o.push(L(C0 + a[i] / 1e6, C1 + a[i + 1] / 1e6)); return o; };
const flat2 = (p) => p.flatMap(([x, z]) => [+x.toFixed(2), +z.toFixed(2)]);

// The yard land, as closed rings of local metres [x0, z0, x1, z1, ..., x0, z0], for clearing the city layer's buildings
// and trees. (The Union Station power plant's parcel and the ComEd substation north of it are not in it.)
export function rooseveltYardsSite(origin = FILM_ORIGIN) {
  const L = local(origin);
  return SITE.map((r) => flat2(pts(L, r)));
}
// [west, south, east, north]
export const ROOSEVELT_YARDS_BBOX = (() => {
  let w = Infinity, s = Infinity, e = -Infinity, n = -Infinity;
  for (const r of SITE) for (let i = 0; i < r.length; i += 2) { w = Math.min(w, r[i]); e = Math.max(e, r[i]); s = Math.min(s, r[i + 1]); n = Math.max(n, r[i + 1]); }
  return [C0 + w / 1e6, C1 + s / 1e6, C0 + e / 1e6, C1 + n / 1e6].map((v) => +v.toFixed(6));
})();
// the OpenStreetMap buildings this model draws (and so replaces), as closed rings of local metres
export function rooseveltYardsBuildingFootprints(origin = ROOSEVELT_YARDS_CENTRE) {
  const L = local(origin);
  return BUILDINGS.filter((b) => b[0] > 0).map((b) => flat2(pts(L, b[4])));
}

// the vehicles: [x0, x1, y0, y1, half width, color] boxes, y from the top of rail, the front toward +x
const STEEL = 0xb6babc, GLASS = 0x1b232b, TRUCK = 0x25272a, ROOF = 0x8b8f91, A_BLUE = 0x17477f, A_RED = 0xc4122f, M_BLUE = 0x1f55a8, M_ORANGE = 0xe0601f;
const running = (h) => [[-h + 2.0, -h + 4.7, 0.1, 1.0, 1.3, TRUCK], [h - 4.7, h - 2.0, 0.1, 1.0, 1.3, TRUCK], [-h + 5.2, h - 5.2, 0.5, 1.0, 1.15, 0x3a3d40]];
const VEH = {
  // Metra's gallery car: 25.9 m, fluted stainless, two rows of windows, a thin blue line
  gallery: { len: 25.9, parts: [[-12.95, 12.95, 1.0, 4.55, 1.5, STEEL], [-12.9, 12.9, 4.55, 4.82, 1.15, ROOF], [-11.4, 11.4, 1.9, 2.65, 1.55, GLASS], [-11.4, 11.4, 3.35, 3.95, 1.55, 0x24303a], [-12.95, 12.95, 2.85, 3.0, 1.55, M_BLUE], ...running(12.95)] },
  // Metra's locomotive (F40PH-3 size): blue below, an orange stripe, silver above
  mloco: { len: 17.2, parts: [[-8.6, 8.6, 1.0, 2.3, 1.55, M_BLUE], [-8.6, 8.6, 2.3, 2.55, 1.56, M_ORANGE], [-8.6, 8.6, 2.55, 4.45, 1.5, 0xc7cacb], [-8.2, 7.0, 4.45, 4.7, 1.05, 0x4a4d50], [7.9, 8.65, 3.2, 3.95, 1.3, GLASS], ...running(8.6)] },
  // Amtrak's Superliner: 25.9 m, two levels, a blue band at the upper windows over a red line
  superliner: { len: 25.9, parts: [[-12.95, 12.95, 0.6, 4.75, 1.55, STEEL], [-12.9, 12.9, 4.75, 4.92, 1.2, ROOF], [-12.95, 12.95, 3.3, 4.1, 1.6, A_BLUE], [-11.5, 11.5, 3.45, 3.95, 1.65, GLASS], [-12.95, 12.95, 3.16, 3.3, 1.6, A_RED], [-6, 6, 1.7, 2.25, 1.6, GLASS], ...running(12.95)] },
  // Amtrak's single-level cars (Amfleet, Horizon, Venture): 26 m, a blue window band over a red line
  single: { len: 26.0, parts: [[-13, 13, 1.0, 3.75, 1.55, STEEL], [-12.9, 12.9, 3.75, 4.0, 1.15, ROOF], [-13, 13, 2.35, 3.15, 1.6, A_BLUE], [-11.3, 11.3, 2.5, 3.0, 1.65, GLASS], [-13, 13, 2.22, 2.35, 1.6, A_RED], ...running(13)] },
  // Amtrak's locomotive (P42 or Charger size): blue below a red line, silver above
  aloco: { len: 21.0, parts: [[-10.5, 10.5, 1.0, 2.3, 1.52, A_BLUE], [-10.5, 10.5, 2.3, 2.43, 1.53, A_RED], [-10.5, 10.5, 2.43, 4.3, 1.5, 0xc4c8ca], [-10, 8.8, 4.3, 4.45, 1.05, 0x55585b], [9.8, 10.55, 3.0, 3.8, 1.25, GLASS], ...running(10.5)] },
};

export function buildRooseveltYards({ THREE, origin = FILM_ORIGIN, trains = true, level = 0.15 }) {
  const L = local(origin), g = new THREE.Group(), Y = level;
  g.name = "roosevelt-yards";
  const std = (color, extra = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.95, metalness: 0, side: THREE.DoubleSide, ...extra });
  const lifted = (n) => ({ polygonOffset: true, polygonOffsetFactor: -n, polygonOffsetUnits: -n });   // (so flat layers don't flicker from far off)
  const mesh = (pos, mat, uv = null, name = "") => {
    if (!pos.length) return null;
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
    if (uv) geo.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
    geo.computeVertexNormals();
    const m = new THREE.Mesh(geo, mat); m.name = name; g.add(m); return m;
  };
  const quad = (arr, a, b, c, d) => arr.push(...a, ...b, ...c, ...a, ...c, ...d);
  // a polyline's points moved `o` metres to its right
  const offsetLine = (p, o) => p.map((q, i) => {
    const a = p[Math.max(0, i - 1)], b = p[Math.min(p.length - 1, i + 1)], d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    return [q[0] - (b[1] - a[1]) / d * o, q[1] + (b[0] - a[0]) / d * o];
  });
  const ribbon = (arr, p, o0, o1, y) => {
    const a = offsetLine(p, o0), b = offsetLine(p, o1);
    for (let i = 0; i + 1 < p.length; i++) quad(arr, [a[i][0], y, a[i][1]], [b[i][0], y, b[i][1]], [b[i + 1][0], y, b[i + 1][1]], [a[i + 1][0], y, a[i + 1][1]]);
  };
  // a flat polygon (an open ring of [x, z]) at height y, as triangles (and their planar uv, a repeat every `rep` metres)
  const cap = (arr, p, y, uv = null, rep = 1) => {
    for (const t of THREE.ShapeUtils.triangulateShape(p.map(([x, z]) => new THREE.Vector2(x, z)), [])) for (const i of t) {
      arr.push(p[i][0], y, p[i][1]);
      if (uv) uv.push(p[i][0] / rep, p[i][1] / rep);
    }
  };
  const open = (ring) => { const p = pts(L, ring); p.pop(); return p; };
  const canvasTex = (w, h, draw) => {
    const cv = document.createElement("canvas"); cv.width = w; cv.height = h; draw(cv.getContext("2d"));
    const t = new THREE.CanvasTexture(cv);
    t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
    return t;
  };

  // ---- the ground: the yard land in ballast, the service roads on it ----
  const ground = [], roads = [];
  for (const ring of SITE) cap(ground, open(ring), Y);
  for (const r of ROADS) ribbon(roads, pts(L, r), -2.5, 2.5, Y + 0.05);
  mesh(ground, std(0x7b756b, { roughness: 1, ...lifted(1) }), null, "ground");
  mesh(roads, std(0x56544f, { roughness: 1, ...lifted(2) }), null, "service-roads");

  // ---- the tracks: a ballast strip painted with its ties, and two rails ----
  const lines = TRACKS.map(([cls, inside, a]) => {
    const p = pts(L, a), cum = [0];
    for (let i = 1; i < p.length; i++) cum.push(cum[i - 1] + Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]));
    return { cls, inside, p, cum, len: cum[cum.length - 1] };
  });
  const at = (ln, s) => {
    s = Math.min(Math.max(s, 0), ln.len);
    let i = 1; while (i < ln.cum.length - 1 && ln.cum[i] < s) i++;
    const a = ln.p[i - 1], b = ln.p[i], t = (s - ln.cum[i - 1]) / ((ln.cum[i] - ln.cum[i - 1]) || 1);
    return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
  };
  const strip = [], stripUv = [], rail = [];
  const RAIL_TOP = Y + 0.3;
  lines.forEach(({ p, cum }, k) => {
    const y = Y + 0.1 + 0.006 * (k % 5);                                // (lifted a little differently, so crossings don't flicker)
    ribbon(strip, p, -1.6, 1.6, y);
    for (let i = 0; i + 1 < p.length; i++) { const v0 = cum[i] / TIE_EVERY, v1 = cum[i + 1] / TIE_EVERY; stripUv.push(0, v0, 1, v0, 1, v1, 0, v0, 1, v1, 0, v1); }
    for (const o of [-GAUGE / 2, GAUGE / 2]) {
      ribbon(rail, p, o - 0.04, o + 0.04, RAIL_TOP);
      const a = offsetLine(p, o - 0.04), b = offsetLine(p, o + 0.04);
      for (let i = 0; i + 1 < p.length; i++) for (const e of [a, b]) quad(rail, [e[i][0], y, e[i][1]], [e[i + 1][0], y, e[i + 1][1]], [e[i + 1][0], RAIL_TOP, e[i + 1][1]], [e[i][0], RAIL_TOP, e[i][1]]);
    }
  });
  const tieTex = canvasTex(64, 32, (c) => {
    c.fillStyle = "#6f6a62"; c.fillRect(0, 0, 64, 32);                   // ballast, 3.2 m across (20 px a metre)
    c.fillStyle = "#3d3832"; c.fillRect(6, 10, 52, 13);                   // a tie, 2.6 m long (one every TIE_EVERY)
  });
  mesh(strip, std(0xffffff, { map: tieTex, roughness: 1, ...lifted(3) }), stripUv, "track-beds");
  mesh(rail, std(0x8c8f91, { roughness: 0.55, metalness: 0.2, ...lifted(4) }), null, "rails");

  // ---- the buildings: OpenStreetMap's footprints (and the LiDAR's two sheds) raised to their LiDAR roofs ----
  const boxes = { steel: [], door: [] };                                 // [x, y, z, length, height, width, yaw], instanced below
  const walls = { 1: [], 2: [], 3: [] }, roofs = { 1: [], 2: [], 3: [] }, roofUv = { 1: [], 2: [], 3: [] };
  for (const [, , h, kind0, ring] of BUILDINGS) {
    const p = open(ring), kind = kind0 || 1, top = Y + h, shed = kind === 3;
    for (let i = 0; i < p.length; i++) {
      const a = p[i], b = p[(i + 1) % p.length], y0 = shed ? top - 1.8 : Y - 0.5;
      quad(walls[kind], [a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], top, b[1]], [a[0], top, a[1]]);
      if (shed) {                                                        // (open sides: a fascia on columns every 12 m or so)
        const d = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.round(d / 12));
        for (let k = 0; k < n; k++) boxes.steel.push([a[0] + (b[0] - a[0]) * k / n, Y + (h - 1.8) / 2, a[1] + (b[1] - a[1]) * k / n, 0.45, h - 1.8, 0.45, 0]);
      }
    }
    cap(roofs[kind], p, top, roofUv[kind], 6);
  }
  const seamTex = canvasTex(64, 64, (c) => {
    c.fillStyle = "#ffffff"; c.fillRect(0, 0, 64, 64);
    c.fillStyle = "#d9d7d2"; c.fillRect(0, 0, 3, 64);                     // a seam every 6 m
    c.fillStyle = "#eeece8"; c.fillRect(30, 0, 2, 64);
  });
  const WALL = { 1: 0xa9afb3, 2: 0xb5a991, 3: 0x8e9398 }, ROOFC = { 1: 0xe2e0da, 2: 0xb9b7b0, 3: 0xecebe6 };
  for (const k of [1, 2, 3]) {
    mesh(walls[k], std(WALL[k], { roughness: 0.85 }), null, "walls-" + k);
    mesh(roofs[k], std(ROOFC[k], { map: seamTex, roughness: 0.9 }), roofUv[k], "roofs-" + k);
  }
  // doors where tracks enter a building: a dark opening at each end of the track's stretch inside
  for (const ln of lines) if (ln.inside) for (const [s, s2] of [[0, 1], [ln.len, ln.len - 1]]) {
    const a = at(ln, s), b = at(ln, s2);
    boxes.door.push([a[0], Y + 2.9, a[1], 0.5, 5.6, 4.6, Math.atan2(-(b[1] - a[1]), b[0] - a[0])]);
  }
  // ---- crew footbridges: an enclosed walkway 7 m up on posts ----
  for (const f of FOOTBRIDGES) {
    const p = pts(L, f);
    for (let i = 0; i + 1 < p.length; i++) {
      const a = p[i], b = p[i + 1], d = Math.hypot(b[0] - a[0], b[1] - a[1]);
      boxes.steel.push([(a[0] + b[0]) / 2, Y + 7.9, (a[1] + b[1]) / 2, d + 0.4, 2.4, 2.4, Math.atan2(-(b[1] - a[1]), b[0] - a[0])]);
    }
    for (const q of [p[0], p[p.length - 1]]) boxes.steel.push([q[0], Y + 3.4, q[1], 0.7, 6.8, 0.7, 0]);
  }
  const unit = new THREE.BoxGeometry(1, 1, 1), m4 = new THREE.Matrix4(), q4 = new THREE.Quaternion(), UP = new THREE.Vector3(0, 1, 0);
  const steelMat = std(0x7d8286, { roughness: 0.7, metalness: 0.2 });
  const instBoxes = (list, mat, name) => {
    if (!list.length) return;
    const im = new THREE.InstancedMesh(unit, mat, list.length); im.name = name;
    list.forEach(([x, y, z, sx, sy, sz, yaw], i) => { m4.compose(new THREE.Vector3(x, y, z), q4.setFromAxisAngle(UP, yaw), new THREE.Vector3(sx, sy, sz)); im.setMatrixAt(i, m4); });
    g.add(im);
  };
  instBoxes(boxes.steel, steelMat, "steel");
  instBoxes(boxes.door, std(0x22252a, { roughness: 0.9 }), "doors");

  // ---- the lighting towers: a tapered pole, a ring of floodlights on top ----
  {
    const pole = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.2, 0.42, 1, 6).translate(0, 0.5, 0), steelMat, LIGHTS.length);
    const head = new THREE.InstancedMesh(new THREE.CylinderGeometry(1.5, 1.5, 0.5, 10), steelMat, LIGHTS.length);
    const lamp = new THREE.InstancedMesh(new THREE.CylinderGeometry(1.3, 1.3, 0.12, 10), new THREE.MeshStandardMaterial({ color: 0xfff3d6, emissive: 0xffe9b8, emissiveIntensity: 0.9, roughness: 0.6 }), LIGHTS.length);
    pole.name = "light-poles"; head.name = "light-heads"; lamp.name = "light-lamps";
    LIGHTS.forEach(([dx, dy, h], i) => {
      const [x, z] = L(C0 + dx / 1e6, C1 + dy / 1e6);
      m4.compose(new THREE.Vector3(x, Y, z), q4.identity(), new THREE.Vector3(1, h, 1)); pole.setMatrixAt(i, m4);
      m4.makeTranslation(x, Y + h + 0.1, z); head.setMatrixAt(i, m4);
      m4.makeTranslation(x, Y + h - 0.2, z); lamp.setMatrixAt(i, m4);
    });
    g.add(pole, head, lamp);
  }

  // ---- the trains standing in the yards ----
  let vehicles = 0;
  if (trains) {
    const fleet = { gallery: [], mloco: [], superliner: [], single: [], aloco: [] };
    const put = (ln, type, sc, flip) => {
      const half = VEH[type].len / 2 - 2.6, a = at(ln, sc - half), b = at(ln, sc + half);   // (square to the chord between its trucks)
      fleet[type].push([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, Math.atan2(-(b[1] - a[1]), b[0] - a[0]) + (flip ? Math.PI : 0)]);
    };
    RUNS.forEach(([ti, s0, s1], k) => {
      const ln = lines[ti], amtrak = ln.cls === 1, room = s1 - s0, seed = (ti * 7 + k * 13) % 10;
      const car = amtrak ? (seed < 5 ? "superliner" : "single") : "gallery", loco = amtrak ? "aloco" : "mloco";
      let nl = room < 58 ? (amtrak ? Math.floor((room + GAP) / (VEH[loco].len + GAP)) : 0) : (amtrak && room > 230 ? 2 : 1);
      const nc = room < 58 && amtrak ? 0 : Math.floor((room - nl * (VEH[loco].len + GAP) + GAP) / (VEH[car].len + GAP));
      // Metra's locomotive stands at the south (outbound) end; Amtrak's at either end
      const locoAtStart = amtrak ? seed % 2 === 0 : at(ln, s0)[1] > at(ln, s1)[1];
      const seq = [...Array(nl).fill(loco), ...Array(Math.max(nc, 0)).fill(car)];
      if (!locoAtStart) seq.reverse();
      let s = s0 + (room - seq.reduce((t, v) => t + VEH[v].len + GAP, -GAP)) / 2;
      for (const v of seq) { put(ln, v, s + VEH[v].len / 2, v === loco && locoAtStart); s += VEH[v].len + GAP; }
    });
    const vehMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.6, metalness: 0.15 });
    const col = new THREE.Color();
    for (const [type, list] of Object.entries(fleet)) {
      if (!list.length) continue;
      const pos = [], cols = [];
      for (const [x0, x1, y0, y1, hw, hex] of VEH[type].parts) {
        const P = [[x0, y0, -hw], [x1, y0, -hw], [x1, y1, -hw], [x0, y1, -hw], [x0, y0, hw], [x1, y0, hw], [x1, y1, hw], [x0, y1, hw]];
        col.setHex(hex);
        for (const f of [[0, 3, 2, 1], [4, 5, 6, 7], [3, 7, 6, 2], [0, 1, 5, 4], [1, 2, 6, 5], [0, 4, 7, 3]]) for (const i of [0, 1, 2, 0, 2, 3]) { pos.push(...P[f[i]]); cols.push(col.r, col.g, col.b); }
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
      geo.setAttribute("color", new THREE.Float32BufferAttribute(cols, 3));
      geo.computeVertexNormals();
      const im = new THREE.InstancedMesh(geo, vehMat, list.length); im.name = "trains-" + type;
      list.forEach(([x, z, yaw], i) => { m4.compose(new THREE.Vector3(x, RAIL_TOP, z), q4.setFromAxisAngle(UP, yaw), new THREE.Vector3(1, 1, 1)); im.setMatrixAt(i, m4); });
      g.add(im); vehicles += list.length;
    }
    // the detailed Amtrak train (a Charger and six single-level cars), on a straight track the LiDAR shows occupied
    for (const [ti, s0, dir] of CARDINALS) {
      const ln = lines[ti], T = buildAmtrakCardinal({ THREE }), len = T.userData.length || 177.85;
      const a = at(ln, s0 + 1), b = at(ln, s0 + 1 + len), [f, r] = dir > 0 ? [b, a] : [a, b];
      T.position.set(f[0], RAIL_TOP, f[1]); T.rotation.y = Math.atan2(-(f[1] - r[1]), f[0] - r[0]);
      T.name = "amtrak-cardinal"; g.add(T); vehicles += 7;
    }
  }

  // counts (instances counted)
  let tris = 0; const mats = new Set();
  g.traverse((o) => {
    if (!o.isMesh) return;
    const n = o.isInstancedMesh ? o.count : 1, geo = o.geometry;
    tris += n * (geo.index ? geo.index.count : geo.attributes.position.count) / 3;
    (Array.isArray(o.material) ? o.material : [o.material]).forEach((m) => mats.add(m));
  });
  g.userData.counts = { triangles: Math.round(tris), materials: mats.size, tracks: lines.length, buildings: BUILDINGS.length, lights: LIGHTS.length, vehicles };
  return g;
}
