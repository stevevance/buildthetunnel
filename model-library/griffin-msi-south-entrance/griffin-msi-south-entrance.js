// The Griffin Museum of Science and Industry's South Portico (the Richard H. Driehaus Foundation South Portico), rebuilt as
// an accessible full-time entrance facing Jackson Park and the Columbia Basin: RAMSA's $22 million project, ground broken
// Oct. 13, 2026, due December 2027. For Chicago Cityscape's Development Map, drawn finished in the lighter "proposed" look.
// Only the entrance: the existing portico's columns, entablature and pediment as plain context, the rebuilt steps, a
// terrace with an outdoor cafe, a glass elevator from the plaza, and the glass wall behind the columns. The museum itself
// stays the basemap's OSM extrusion (no footprints function on purpose). Standalone: not in the cab-ride film.
//
// Where the numbers come from (model-library/griffin-msi-south-entrance/griffin-msi-south-entrance.md):
//   Measured
//   - The portico's width (33.0 m) and front line: OpenStreetMap way 24826230 (the museum), the south projection between
//     lon -87.58311 and -87.58271 at lat 41.790016-41.790022; the arm's wings step back to lat 41.790055 (z = -17.2 here).
//   - Levels, from Cook County's 2022 LiDAR (ISGS DTM/DSM, a north-south line at lon -87.58291, every 2 m): the plaza at
//     the foot of the steps 178.64-178.75 m NAVD88 (= y 0 here); a landing 180.0 m (+1.3, the terrace level); the top of
//     the steps at the portico 181.15 m (+2.4, the porch floor); the Columbia Basin's water 176.56 m, its edge about 21 m
//     south of the portico's front (z = +8.6 here); the portico's roof 202.7 m at its front edge (+24, the pediment's
//     apex) and the arm's roof 205.6 m behind it.
//   Assumed (no drawings or renderings could be read; the Sun-Times rendering is credited to Alden Studios for RAMSA):
//   - Eight unfluted columns 1.56 m across, 12.7 m shafts, spaced 4.1 m; the entablature 3.4 m deep; the pediment.
//   - The glass wall 2.2 m behind the column line, full width, to the entablature's underside, mullions every 2 m.
//   - The terrace at the +1.3 m landing, 44 m wide, its two wings carrying the cafe (24 tables with umbrellas); six steps
//     to the porch, eight down to the plaza in the middle 20 m; glass balustrades on a stone curb.
//   - One glass elevator tower (3 x 3 m, 4.6 m tall) on the plaza in front of the east wing, serving the terrace.
//   - Planters on the plaza; the basin's stone coping; all colours.
//
//   import * as THREE from "three";
//   import { buildGriffinMsiSouthEntrance, GRIFFIN_MSI_SOUTH_ENTRANCE_CENTRE } from "./griffin-msi-south-entrance.js";
//   scene.add(buildGriffinMsiSouthEntrance({ THREE, origin: GRIFFIN_MSI_SOUTH_ENTRANCE_CENTRE }));
//
// Coordinates are local metres, x east, y up, z south, from `origin` ([lon, lat]; by default the CENTRE below):
// x = (lon - lon0) * 111320 * cos(lat0), z = (lat0 - lat) * 111070. y = 0 is the plaza grade; the map has no terrain.
// Plain geometry, no textures or DOM: runs in node too. Matte throughout (roughness >= 0.5, metalness <= 0.2).
// Counts (model-library/griffin-msi-south-entrance/refs/check.mjs): see NOTES-entry.md; 8 materials, one merged mesh per material.
export const GRIFFIN_MSI_SOUTH_ENTRANCE_CENTRE = [-87.58291, 41.7899];
// [W, S, E, N]: x -22..22, z -18.6..8.6 from the CENTRE
export const GRIFFIN_MSI_SOUTH_ENTRANCE_BBOX = [-87.583175, 41.789823, -87.582645, 41.790067];

export function buildGriffinMsiSouthEntrance({ THREE, origin = GRIFFIN_MSI_SOUTH_ENTRANCE_CENTRE } = {}) {
  const C = GRIFFIN_MSI_SOUTH_ENTRANCE_CENTRE;
  const KX = 111320 * Math.cos(origin[1] * Math.PI / 180), KY = 111070;
  const g = new THREE.Group();
  g.name = "griffin-msi-south-entrance";
  g.position.set((C[0] - origin[0]) * KX, 0, (origin[1] - C[1]) * KY);

  const mat = (name, color, o = {}) => Object.assign(new THREE.MeshStandardMaterial({ color, roughness: 0.85, metalness: 0, ...o }), { name });
  const M = {
    stone: mat("portico-stone", 0xe6dfcf),                       // existing: columns, entablature, pediment, porch
    steps: mat("granite-steps", 0xdcd6ca, { roughness: 0.9 }),
    paving: mat("terrace-paving", 0xefebe2, { roughness: 0.95 }),
    glass: mat("glass", 0xbfd6de, { roughness: 0.5, metalness: 0.1, transparent: true, opacity: 0.5, depthWrite: false }),
    metal: mat("frames", 0x8c9296, { roughness: 0.6, metalness: 0.2 }),
    canvas: mat("umbrellas", 0xf7f4ec, { roughness: 0.9, side: THREE.DoubleSide }),
    furniture: mat("cafe-furniture", 0x9a958c, { roughness: 0.7, metalness: 0.1 }),
    green: mat("planting", 0x98b37f, { roughness: 0.95 }),
  };

  const parts = {};
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), s = new THREE.Vector3(), p = new THREE.Vector3(), UP = new THREE.Vector3(0, 1, 0);
  const put = (key, geo, x, y, z, sx = 1, sy = 1, sz = 1) => {
    m4.compose(p.set(x, y, z), q.setFromAxisAngle(UP, 0), s.set(sx, sy, sz));
    const gg = geo.index ? geo.toNonIndexed() : geo.clone();
    gg.applyMatrix4(m4);
    (parts[key] ||= []).push(gg);
  };
  const BOX = new THREE.BoxGeometry(1, 1, 1);
  const box = (key, x0, x1, y0, y1, z0, z1) => put(key, BOX, (x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2, x1 - x0, y1 - y0, z1 - z0);

  const PORCH = 2.4, TERR = 1.3, FRONT = -13.2, WING = -17.2;   // levels (y) and lines (z), measured

  // --- existing portico (context) ---
  box("stone", -16.6, 16.6, 0, PORCH, -18.6, FRONT);                                  // porch floor
  const shaft = new THREE.CylinderGeometry(0.68, 0.78, 12.7, 16, 1, true);
  for (let i = 0; i < 8; i++) {
    const x = -14.35 + i * 4.1, z = -14.6;
    box("stone", x - 0.95, x + 0.95, PORCH, PORCH + 0.5, z - 0.95, z + 0.95);         // base
    put("stone", shaft, x, PORCH + 0.5 + 6.35, z);
    box("stone", x - 1.0, x + 1.0, 15.6, 16.2, z - 1.0, z + 1.0);                     // capital
  }
  box("stone", -16.6, 16.6, 16.2, 19.6, -18.6, FRONT);                                // entablature
  const ped = new THREE.Shape([new THREE.Vector2(-16.6, 0), new THREE.Vector2(16.6, 0), new THREE.Vector2(0, 4.4)]);
  put("stone", new THREE.ExtrudeGeometry(ped, { depth: 5.0, bevelEnabled: false }), 0, 19.6, -18.6); // to +24, measured

  // --- the glass wall behind the columns ---
  const GZ = -16.8;
  box("glass", -15.8, 15.8, PORCH, 16.2, GZ - 0.03, GZ + 0.03);
  for (let x = -15.8; x <= 15.81; x += 31.6 / 16) box("metal", x - 0.06, x + 0.06, PORCH, 16.2, GZ - 0.12, GZ + 0.12);
  for (const y of [PORCH, 5.4, 9.0, 12.6, 16.1]) box("metal", -15.8, 15.8, y - 0.06, y + 0.06, GZ - 0.12, GZ + 0.12);
  box("metal", -2.0, 2.0, PORCH, 5.4, GZ + 0.12, GZ + 0.5);                           // entrance doors' frame

  // --- steps: porch to terrace (6), terrace to plaza (8, middle 20 m) ---
  const T1 = 0.42, R1 = (PORCH - TERR) / 7;
  for (let i = 1; i <= 6; i++) box("steps", -16.6, 16.6, 0, PORCH - i * R1, FRONT + (i - 1) * T1, FRONT + i * T1);
  const TZ = FRONT + 6 * T1;                                                          // -10.68, the terrace's north edge
  const SZ = -4.0, T2 = 0.475, R2 = TERR / 8;
  for (let i = 1; i <= 7; i++) box("steps", -10, 10, 0, TERR - i * R2, SZ + (i - 1) * T2, SZ + i * T2);

  // --- terrace ---
  const WF = 1.5;                                                                     // the wings' south face
  box("paving", -10, 10, 0, TERR, TZ, SZ);
  for (const sg of [-1, 1]) {
    const [a, b] = sg < 0 ? [-22, -10] : [10, 22];
    box("paving", a, b, 0, TERR, TZ, WF);
    box("paving", sg < 0 ? -22 : 16.6, sg < 0 ? -16.6 : 22, 0, TERR, WING, TZ);        // beside the porch steps
  }
  // balustrades: stone curb, glass panel, metal rail
  const rail = (x0, x1, z0, z1) => {
    box("steps", x0, x1, TERR, TERR + 0.25, z0, z1);
    const cx = (x0 + x1) / 2, cz = (z0 + z1) / 2, alongX = x1 - x0 > z1 - z0;
    box("glass", alongX ? x0 : cx - 0.02, alongX ? x1 : cx + 0.02, TERR + 0.25, TERR + 1.05, alongX ? cz - 0.02 : z0, alongX ? cz + 0.02 : z1);
    box("metal", alongX ? x0 : cx - 0.05, alongX ? x1 : cx + 0.05, TERR + 1.05, TERR + 1.12, alongX ? cz - 0.05 : z0, alongX ? cz + 0.05 : z1);
  };
  rail(-22, -14.6, WF - 0.4, WF); rail(-14.6 + 3.2, -10, WF - 0.4, WF);              // gap: the elevator mirror is a planter
  rail(10, 11, WF - 0.4, WF); rail(14, 22, WF - 0.4, WF);                              // gap at the elevator
  rail(-22, -21.6, WING, WF); rail(21.6, 22, WING, WF);
  rail(-10.4, -10, SZ, WF); rail(10, 10.4, SZ, WF);
  box("green", -14.6, -11.4, TERR, TERR + 0.6, WF - 0.9, WF - 0.1);                   // planter in the west gap

  // --- elevator: glass tower on the plaza at the east wing, plaza to terrace ---
  const E = { x0: 11, x1: 14, z0: WF, z1: WF + 3, top: 4.6 };
  box("glass", E.x0 + 0.1, E.x1 - 0.1, 0, E.top - 0.3, E.z0 + 0.1, E.z1 - 0.1);
  for (const x of [E.x0, E.x1 - 0.15]) for (const z of [E.z0, E.z1 - 0.15]) box("metal", x, x + 0.15, 0, E.top, z, z + 0.15);
  box("metal", E.x0 - 0.2, E.x1 + 0.2, E.top - 0.3, E.top, E.z0 - 0.2, E.z1 + 0.2);  // roof
  box("metal", E.x0, E.x1, 1.0, 1.08, E.z0 + 0.15, E.z1 - 0.15);                      // car floor at mid-trip

  // --- outdoor cafe on both wings: tables with umbrellas, two chairs each ---
  const umb = new THREE.ConeGeometry(1.25, 0.45, 8, 1, true);
  const top = new THREE.CylinderGeometry(0.42, 0.42, 0.04, 10);
  const pole = new THREE.CylinderGeometry(0.03, 0.03, 2.3, 4, 1, true);
  for (const sg of [-1, 1]) for (let c = 0; c < 3; c++) for (let r = 0; r < 4; r++) {
    const x = sg * (12.6 + c * 3.4), z = -8.9 + r * 2.85;
    if (sg > 0 && c === 0 && r === 3) continue;                                       // keep the elevator's landing clear
    put("furniture", top, x, TERR + 0.74, z);
    put("metal", pole, x, TERR + 1.15, z);
    put("canvas", umb, x, TERR + 2.45, z);
    for (const d of [-0.75, 0.75]) {
      box("furniture", x + d - 0.22, x + d + 0.22, TERR + 0.42, TERR + 0.47, z - 0.22, z + 0.22);
      const bx = x + d + Math.sign(d) * 0.2;
      box("furniture", bx - 0.03, bx + 0.03, TERR, TERR + 0.9, z - 0.22, z + 0.22);
    }
  }

  // --- plaza, planters, the basin's coping ---
  box("paving", -22, 22, 0, 0.05, SZ + 7 * T2, 8.2);
  box("steps", -22, 22, 0, 0.45, 8.2, 8.6);
  for (const x of [-19, -14, 15.5, 19.5]) {
    box("steps", x - 1.6, x + 1.6, 0, 0.5, 4.6, 6.4);
    box("green", x - 1.45, x + 1.45, 0.5, 0.65, 4.75, 6.25);
  }

  // merge: one mesh per material
  for (const [key, list] of Object.entries(parts)) {
    let n = 0;
    for (const gg of list) n += gg.attributes.position.count;
    const pos = new Float32Array(n * 3), nor = new Float32Array(n * 3);
    let o = 0;
    for (const gg of list) {
      pos.set(gg.attributes.position.array, o * 3);
      nor.set(gg.attributes.normal.array, o * 3);
      o += gg.attributes.position.count;
      gg.dispose();
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    geo.setAttribute("normal", new THREE.BufferAttribute(nor, 3));
    geo.computeBoundingSphere();
    const mesh = new THREE.Mesh(geo, M[key]);
    mesh.name = `griffin-msi-south-entrance-${key}`;
    if (key === "glass") mesh.renderOrder = 1;
    g.add(mesh);
  }
  return g;
}
