/*
 * The former Union Station Power House (OpenStreetMap: "Union Station Power Plant"), 301 W. Taylor St., Chicago: the
 * Art Deco boiler house Graham, Anderson, Probst & White built in 1931 on the west bank of the South Branch, 100 m north
 * of Roosevelt Rd, to heat and power Union Station. Out of service since 2011 and mothballed; Amtrak has sought to
 * demolish it and Preservation Chicago has fought that. No source found says it has come down, so it is modeled as it
 * stands: one tall buff block with strips of tall windows and two black steel stacks on its roof.
 *
 * Measured
 *   - Footprint: OpenStreetMap way 155559109, a 26.5 x 33.1 m rectangle turned 6.8 degrees from the grid (parallel to the
 *     river wall), which the 2022 LiDAR's 31-34 m plateau matches to about a metre.
 *   - Heights, 2022 Cook County LiDAR (ISGS DSM and DTM), above the ground beside the building (179.0 m NAVD88):
 *     the roof 31.0 m; its parapets 33-34 m; a raised middle 10 m wide and 33.0 m high along the whole roof; the east
 *     stack's rim 56.6 m and the west stack's 54 m (its highest sample was 53.5 m), each about 4 m across at the rim;
 *     the river 3 m below the dock; a 3 m lean-to on the north wall.
 *   - The stacks' centres: OpenStreetMap ways 1483938271 and 1483938272, 15.8 m apart, which the LiDAR confirms.
 *   - The river wall: OpenStreetMap way 1325476088 (man_made=quay), 3.8 m east of the east wall.
 * From photos (model-library/union-station-power-plant/union-station-power-plant.md): the lighter base and belt course; the strips of windows, nine in
 *   three threes on the long (east and west) walls and six in three pairs on the south wall, each under a stone block; the
 *   set-back attic above the coping; black banded stacks with almost no taper; two black flues on the north wall and a
 *   thin rust-coloured one on the west wall, all rising past the roof.
 * Assumed: the strips' exact spacing (read off two oblique photos, laid out symmetrically); the north wall like the
 *   south one; the east wall like the west one; floor heights behind the strips (spandrels every 3.1 m); the stacks'
 *   2.3 m radius at the roof; the flues' sizes; the doors; the dock's surface and the fender piles; all colours.
 * Left out: the "301 TAYLOR" letters on the south attic, the insulated steam pipe and its bridge to the yard, the yard's
 *   electrical gear, and the low growth along the river north of the building (LiDAR 3-7 m; not identified).
 *
 * Sources: model-library/union-station-power-plant/union-station-power-plant.md. Generator scripts: model-library/union-station-power-plant/refs/lidar-grid.py.
 * Counts: 9,728 triangles, 14 materials (10 merged meshes, 5 instanced); builds in about 12 ms.
 *
 * Coordinates are local metres, y up: x = (lon - lon0) * 111320 * cos(lat0), z = (lat0 - lat) * 111070. The model has
 * its own frame: u across the building toward the river (east), v along it toward Roosevelt Rd (south).
 */
const FILM_ORIGIN = [-87.620063, 41.863968];
export const UNION_STATION_POWER_PLANT_CENTRE = [-87.635478, 41.868528];                 // the footprint's middle
export const UNION_STATION_POWER_PLANT_BBOX = [-87.63572, 41.86832, -87.63523, 41.86877];  // west, south, east, north

const TURN = 6.76 * Math.PI / 180;
const AX = [Math.sin(TURN), Math.cos(TURN)];        // v, along the building toward the south, as [x, z]
const CX = [Math.cos(TURN), -Math.sin(TURN)];       // u, across it toward the river
const HL = 16.56, HW = 13.24;                       // half the length and half the width
const BASE = 7.6, BELT = 8.0, WALL = 31.8, ROOF = 31.0, ATTIC = 33.6, MONITOR = 33.0;
const STRIP = { w: 1.15, y0: BELT, y1: 26.6, cap: 27.9 };
const LONG = [-12.03, -9.76, -7.49, -2.27, 0, 2.27, 7.49, 9.76, 12.03];   // the strips' middles on the east and west walls
const SHORT = [-8.5, -6.3, -1.1, 1.1, 6.3, 8.5];                          // and on the south and north walls
const STACKS = [{ u: -7.66, v: -5.05, top: 54.0 }, { u: 8.15, v: -5.05, top: 56.6 }];
const STACK_R0 = 2.3, STACK_R1 = 2.0, SEG = 28;
const QUAY = 17.05, WATER = -3.2, DOCK = 0.25;       // the river wall's face (u), the river and the dock's surface (y)
const PARCEL = [-16.5, -23.5, 17.6, 20.5];          // u0, v0, u1, v1: the building, its dock and a strip round it
const LEAN_TO = [-12.5, -HL - 4.6, -2.5, -HL];

const FACES = [
  { name: "east", axis: "u", sign: 1, half: HL, strips: LONG },
  { name: "west", axis: "u", sign: -1, half: HL, strips: LONG },
  { name: "south", axis: "v", sign: 1, half: HW, strips: SHORT },
  { name: "north", axis: "v", sign: -1, half: HW, strips: SHORT },
];
// a box on a wall, as [u0, u1, y0, y1, v0, v1]: s along the wall, d out from its face (negative: into the building)
function onFace(f, s0, s1, y0, y1, d0, d1) {
  const h = f.axis === "u" ? HW : HL, a = f.sign * (h + d0), b = f.sign * (h + d1);
  const lo = Math.min(a, b), hi = Math.max(a, b);
  return f.axis === "u" ? [lo, hi, y0, y1, s0, s1] : [s0, s1, y0, y1, lo, hi];
}
function centreAt(origin) {
  const KX = 111320 * Math.cos(origin[1] * Math.PI / 180);
  return [(UNION_STATION_POWER_PLANT_CENTRE[0] - origin[0]) * KX, (origin[1] - UNION_STATION_POWER_PLANT_CENTRE[1]) * 111070];
}
// a rectangle of the model's frame as a flat closed ring of local metres [x0, z0, x1, z1, ..., x0, z0]
function ringOf(origin, u0, v0, u1, v1) {
  const [ox, oz] = centreAt(origin);
  const P = (u, v) => [+(ox + u * CX[0] + v * AX[0]).toFixed(2), +(oz + u * CX[1] + v * AX[1]).toFixed(2)];
  const r = [P(u0, v0), P(u1, v0), P(u1, v1), P(u0, v1)].flat();
  return [...r, r[0], r[1]];
}
// The ground the model stands on, for clearing the city layer's buildings and trees: the plant's own parcel from 3 m
// west of its west wall to the river wall (it takes in city-wide.js i = 10349 and 10350, the two stacks).
export function unionStationPowerPlantSite(origin = FILM_ORIGIN) {
  return [ringOf(origin, ...PARCEL)];
}
// The modeled buildings' footprints (the power house, then its lean-to), so a map can hide its own copies of them
export function unionStationPowerPlantFootprints(origin = UNION_STATION_POWER_PLANT_CENTRE) {
  return [ringOf(origin, -HW, -HL, HW, HL), ringOf(origin, ...LEAN_TO)];
}

// pad: the dock's surface and the ground under the building (a map with its own ground turns it off)
export function buildUnionStationPowerPlant({ THREE, origin = FILM_ORIGIN, pad = true } = {}) {
  const root = new THREE.Group();
  root.name = "union-station-power-plant";
  const [ox, oz] = centreAt(origin);
  const M = new THREE.Matrix4().makeBasis(new THREE.Vector3(CX[0], 0, CX[1]), new THREE.Vector3(0, 1, 0), new THREE.Vector3(AX[0], 0, AX[1])).setPosition(ox, 0, oz);

  const mat = (name, color, roughness = 0.9, metalness = 0, extra = {}) => Object.assign(new THREE.MeshStandardMaterial({ color, roughness, metalness, ...extra }), { name: `uspp-${name}` });
  const brick = mat("brick", 0xa8997e), stone = mat("stone", 0xc4b393), glass = mat("glass", 0x252a2e, 0.5, 0.1);
  const sash = mat("spandrel", 0x6a4636, 0.8), door = mat("door", 0x4d4842, 0.8), roof = mat("roof", 0x4b4a47, 0.95);
  const stack = mat("stack", 0x202124, 0.75, 0.15, { side: THREE.DoubleSide }), band = mat("stack-band", 0x303236, 0.7, 0.15, { side: THREE.DoubleSide });
  const soot = mat("soot", 0x0c0c0d, 1), rust = mat("rust", 0x6e3f2c, 0.85, 0.1), metal = mat("cabinet", 0x8e9296, 0.7, 0.15);
  const ground = mat("dock", 0x8f8b84, 0.95), concrete = mat("river-wall", 0xa29f97, 0.9), timber = mat("pile", 0x4a3a2c, 0.9);

  // static parts merge into one mesh per material; repeated parts are instances of a unit shape
  const merged = new Map(), instanced = [];
  const put = (m, g, u, y, v) => {
    const n = (g.index ? g.toNonIndexed() : g).translate(u, y, v).applyMatrix4(M);
    if (!merged.has(m)) merged.set(m, []);
    merged.get(m).push(n);
  };
  const box = (m, u0, u1, y0, y1, v0, v1) => put(m, new THREE.BoxGeometry(u1 - u0, y1 - y0, v1 - v0), (u0 + u1) / 2, (y0 + y1) / 2, (v0 + v1) / 2);
  const cyl = (m, u, v, y0, y1, r0, r1, open = false) => put(m, new THREE.CylinderGeometry(r1, r0, y1 - y0, SEG, 1, open), u, (y0 + y1) / 2, v);
  const UNIT = { box: new THREE.BoxGeometry(1, 1, 1), ring: new THREE.CylinderGeometry(1, 1, 1, SEG, 1, true), pile: new THREE.CylinderGeometry(1, 1, 1, 10) };
  const T = new THREE.Matrix4(), S = new THREE.Matrix4();
  const inst = (shape, m, u, y, v, sx, sy, sz) => {
    let set = instanced.find((i) => i.shape === shape && i.m === m);
    if (!set) instanced.push(set = { shape, m, list: [] });
    set.list.push(M.clone().multiply(T.makeTranslation(u, y, v)).multiply(S.makeScale(sx, sy, sz)));
  };
  const ibox = (m, u0, u1, y0, y1, v0, v1) => inst("box", m, (u0 + u1) / 2, (y0 + y1) / 2, (v0 + v1) / 2, u1 - u0, y1 - y0, v1 - v0);

  // the block: a core, then each wall as piers between the strips of windows
  // (the plant is seen from 900 m: no surface lies just behind another one, so nothing flickers; the core stands well back)
  box(brick, -HW + 1.2, HW - 1.2, 0, ROOF - 0.05, -HL + 1.2, HL - 1.2);
  box(roof, -HW + 1.3, HW - 1.3, ROOF - 0.05, ROOF + 0.05, -HL + 1.3, HL - 1.3);
  box(brick, -4.9, 5.4, ROOF, MONITOR, -HL + 1.3, HL - 1.3);                       // the raised middle of the roof
  box(roof, -5.05, 5.55, MONITOR, MONITOR + 0.08, -HL + 1.3, HL - 1.3);
  for (const f of FACES) {
    const span = f.half + 0.12, attic = f.half - 0.9, hw = STRIP.w / 2;
    // the base, with its doors (south) and windows (under each strip) set into it: s0, s1, y0, y1
    const openings = f.name === "south" ? [[-5.6, -1.4, 0, 4.6], [1.5, 5.7, 0, 4.6]] : f.strips.map((c) => [c - hw, c + hw, 2.6, 4.6]);
    let b = -span;
    for (const [s0, s1, y0, y1] of openings) {
      box(stone, ...onFace(f, b, s0, 0, BASE, -0.35, 0.12));
      b = s1;
      if (y0 > 0) box(stone, ...onFace(f, s0, s1, 0, y0, -0.35, 0.12));
      box(stone, ...onFace(f, s0, s1, y1, BASE, -0.35, 0.12));
      ibox(door, ...onFace(f, s0, s1, y0, y1, -0.35, -0.1));
    }
    box(stone, ...onFace(f, b, span, 0, BASE, -0.35, 0.12));
    box(stone, ...onFace(f, -span - 0.06, span + 0.06, BASE, BELT, -0.35, 0.18));  // the belt course
    box(brick, ...onFace(f, -f.half, f.half, STRIP.cap, WALL, -0.35, 0));          // the wall above the strips
    box(stone, ...onFace(f, -span, span, WALL, WALL + 0.3, -1.0, 0.1));            // the coping and the ledge behind it
    box(brick, ...onFace(f, -attic, attic, ROOF, ATTIC, -1.3, -0.9));              // the set-back attic
    box(stone, ...onFace(f, -attic - 0.05, attic + 0.05, ATTIC, ATTIC + 0.2, -1.35, -0.85));
    let s = -f.half;
    for (const c of f.strips) {
      box(brick, ...onFace(f, s, c - hw, BELT, STRIP.cap, -0.35, 0));
      s = c + hw;
      let y = STRIP.y0;                                                             // glass and spandrels stacked, never layered
      for (let sp = 10.6; sp < STRIP.y1 - 1; sp += 3.1) {
        box(glass, ...onFace(f, c - hw, c + hw, y, sp, -0.36, -0.3));
        ibox(sash, ...onFace(f, c - hw, c + hw, sp, sp + 0.9, -0.36, -0.22));
        y = sp + 0.9;
      }
      box(glass, ...onFace(f, c - hw, c + hw, y, STRIP.y1, -0.36, -0.3));
      ibox(stone, ...onFace(f, c - hw, c + hw, STRIP.y1, STRIP.cap, -0.36, 0.07));  // the block over the strip
    }
    box(brick, ...onFace(f, s, f.half, BELT, STRIP.cap, -0.35, 0));
  }
  // the two stacks on the roof: black steel, banded, open at the top
  for (const k of STACKS) {
    const r = (y) => STACK_R0 + (STACK_R1 - STACK_R0) * (y - ROOF) / (k.top - ROOF);
    cyl(stack, k.u, k.v, ROOF, ROOF + 1.2, STACK_R0 + 0.3, STACK_R0 + 0.3);         // its collar on the roof
    put(soot, new THREE.CircleGeometry(r(k.top - 1.5) - 0.02, SEG).rotateX(-Math.PI / 2), k.u, k.top - 1.5, k.v);
    let y0 = ROOF;                                                                  // plates between the bands, never under them
    for (let y = ROOF + 3.2; y < k.top - 1.5; y += 2.45) {
      cyl(stack, k.u, k.v, y0, y - 0.08, r(y0), r(y - 0.08), true);
      inst("ring", band, k.u, y, k.v, r(y) + 0.05, 0.16, r(y) + 0.05);
      y0 = y + 0.08;
    }
    cyl(stack, k.u, k.v, y0, k.top - 0.5, r(y0), r(k.top - 0.5), true);
    inst("ring", band, k.u, k.top - 0.25, k.v, STACK_R1 + 0.1, 0.5, STACK_R1 + 0.1);   // the rim
  }
  // the north wall's two flues and their breeching, the west wall's thin rust-coloured stack, the lean-to
  for (const u of [5.0, 8.6]) cyl(stack, u, -HL - 0.95, 0, 36.5, 0.65, 0.65);
  box(stack, 3.6, 10.0, 0, 3.0, -HL - 1.9, -HL);
  cyl(rust, -HW - 0.65, -5.0, 0, 38.5, 0.38, 0.38);
  box(brick, LEAN_TO[0], LEAN_TO[2], 0, 3.2, LEAN_TO[1], LEAN_TO[3]);
  box(roof, LEAN_TO[0] - 0.15, LEAN_TO[2] + 0.15, 3.2, 3.32, LEAN_TO[1] - 0.15, LEAN_TO[3]);
  for (let i = 0; i < 3; i++) box(metal, -16.0, -14.5, DOCK, 2.3, 5.5 + i * 3.1, 8.1 + i * 3.1);   // cabinets by the west wall

  // the dock and the river wall, with fender piles
  if (pad) box(ground, PARCEL[0], QUAY - 0.5, WATER, DOCK, PARCEL[1], PARCEL[3]);
  box(concrete, QUAY - 0.5, QUAY, WATER, DOCK + 0.3, PARCEL[1], PARCEL[3]);
  for (let v = PARCEL[1] + 1.5; v < PARCEL[3]; v += 3) inst("pile", timber, QUAY + 0.25, (WATER - 0.2 + 0.8) / 2, v, 0.18, 1.0 - WATER, 0.18);

  for (const [m, parts] of merged) {
    let n = 0;
    for (const g of parts) n += g.attributes.position.count;
    const pos = new Float32Array(n * 3), nor = new Float32Array(n * 3);
    let o = 0;
    for (const g of parts) { pos.set(g.attributes.position.array, o); nor.set(g.attributes.normal.array, o); o += g.attributes.position.count * 3; }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    geo.setAttribute("normal", new THREE.BufferAttribute(nor, 3));
    const mesh = new THREE.Mesh(geo, m);
    mesh.name = m.name; mesh.castShadow = mesh.receiveShadow = true;
    root.add(mesh);
  }
  for (const { shape, m, list } of instanced) {
    const mesh = new THREE.InstancedMesh(UNIT[shape], m, list.length);
    list.forEach((mx, i) => mesh.setMatrixAt(i, mx));
    mesh.instanceMatrix.needsUpdate = true;
    mesh.name = `${m.name}-${shape}s`; mesh.castShadow = mesh.receiveShadow = true;
    root.add(mesh);
  }
  return root;
}
