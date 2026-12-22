/*
 * State/Lake, the CTA Loop elevated station over Lake St at State St, as rebuilt (closed 5 January 2026, opening
 * planned for 2029): Skidmore, Owings & Merrill's design (with TranSystems; CDOT for the CTA; F.H. Paschen building
 * it). A 480 ft (146 m) glass canopy in a shallow barrel vault over both tracks and both widened platforms, swelling
 * at State St into an inverted bowl (a "lens") over public balconies that look up and down State St; no columns in
 * the State St intersection (a clear span between bents on Lake St); street stairs from the State St sidewalks up to
 * the balconies at all four corners, escalators at the north-west and south-east corners, a glass elevator at each
 * corner of State and Lake, fare control on the balconies (turnstiles, a kiosk), and a flyover bridge over the tracks
 * joining the inner and outer platforms. Also the Loop structure along Lake St for the station's length plus about 30 m
 * each way: columns on plinths, cross girders, track girders, ties, running rails and third rails. Made for Chicago
 * Cityscape's Development Map; standalone, not in the film. No trains, no neighbouring buildings, no street furniture,
 * no sidewalks (the map draws the ground), and not the Lake Red Line subway entrances (SOM's surface joint with them
 * isn't shown in any source found).
 *
 * Coordinates: local metres about STATE_LAKE_STATION_CENTRE (the middle of State St on the line of the el): x east
 * (along Lake St), y up, z south. y = 0 is the street grade, 180.85 m NAVD88 (2022 Cook County LiDAR bare earth,
 * 180.7-181.0 m along Lake St). Lake St and the el run within 0.3 degrees of due east here, so no grid turn.
 *
 * MEASURED (2022 Cook County LiDAR, ISGS DSM/DTM services; OSM; model-library/state-lake-station/refs/lidar-*.csv, osm.json)
 *   - Top of the el's deck 6.5 m above grade along the whole 264 m profile (DSM - DTM, 6.3-6.6 m); the deck about 8 m
 *     wide east of the station (x +77).
 *   - Lake St 23.3 m between building faces (z -11.8 to +11.5); the el on its middle line (OSM tracks 1 and 2, lat
 *     41.88575-41.88578).
 *   - State St between building faces at the corners (LiDAR at z = +-14): x -17.05 to +17.05 south of Lake, -19.05 to
 *     +18.05 north (CENTRE is set midway); curbs about +-10 m from the DTM's step.
 *   - State St's posted clearance under the old structure 13 ft 4 in (OSM maxheight).
 * FROM THE DESIGN (CTA, SOM renderings June 2021, model-library/state-lake-station/private/; CTA and ASCE texts)
 *   - Canopy 480 ft long (ASCE Civil Engineering, Aug 2021): x -73.2 to +73.2, centred on State St.
 *   - Barrel vault over both platforms and tracks; the bowl at State St; frit glass on a rectangular grid of ribs with
 *     transverse ribs every 10 ft (the pre-built 10 ft sections, ASCE); a white tube along the eaves (renderings 3, 5).
 *   - Platforms "double the current width" (CTA): 7.3 m each, from 3.3 m to 10.6 m off the middle line.
 *   - Eight-car platforms (ENR): 136.6 m long, x -68.3 to +68.3.
 *   - Four elevators, one at each corner of State and Lake; two escalators; balconies facing north and south over
 *     State St; a walkway joining the inner and outer platforms; turnstiles and a kiosk under the canopy (CTA, ENR,
 *     renderings 4 and 6); street stairs rising along the State St sidewalk (rendering "street view", night).
 *   - No columns in the intersection (CTA): the State St span is x -22 to +22.
 * ASSUMED
 *   - Track centres +-1.9 m; rails 6.45-6.62 m (top of rail 6.62), ties 6.30-6.48 m; track girders 5.5-6.35 m, the
 *     State St span's girders 4.4-6.3 m (4.4 m clearance); cross girders 4.6-5.6 m on columns at z +-6.2 (0.7 m
 *     square, on 1.1 m concrete plinths); bents every 15.25 m (50 ft) out from +-22 m.
 *   - Platform deck 7.0-7.45 m (0.83 m above top of rail); glass rails 1.1 m.
 *   - Canopy eaves 10.6 m at z +-10.6, vault crown 14.6 m; the bowl an ellipse 44 x 33 m in plan (kept 1.2 m inside
 *     the corner buildings), rim 10.6 m, crown 17.0 m; balcony deck an ellipse 42 x 31 m.
 *   - Stairs 2.4 m wide at x +-(11.0-13.4), two flights of 21 risers with a landing; escalators 1.3 m wide at 30
 *     degrees at x +-(13.8-15.1); street elevators 2.2 m shafts on the Lake St sidewalks at x +-(18.4-20.6), z
 *     +-(8.3-10.5); the bridge 3 m wide at 11.5 m, x -8.6 to -5.6, with a stair and an elevator on each platform.
 *
 * Sources: model-library/state-lake-station/state-lake-station.md. Counts are on the group as userData.counts (and in
 * model-library/state-lake-station/stills/state-lake-station.json): 34,580 triangles (692 instances: ties, columns, plinths,
 * posts, turnstiles), 11 materials, one 512 px canvas texture.
 * Lint: `node tools/scene-lint.mjs --query devmap-models=state-lake-station --station state-lake-station` (no
 * state-lake-station issues).
 */
export const STATE_LAKE_STATION_CENTRE = [-87.627944, 41.88576];
// [west, south, east, north]: the el from x -104 to +104, and State St to the stair and escalator feet
export const STATE_LAKE_STATION_BBOX = [-87.629198, 41.885499, -87.62669, 41.886021];

const shift = (origin) => {
  const [lon0, lat0] = origin, [lon, lat] = STATE_LAKE_STATION_CENTRE;
  return [(lon - lon0) * 111320 * Math.cos(lat0 * Math.PI / 180), (lat0 - lat) * 111070];
};

// ---- Plan and levels (see the header) ----
const EL_END = 103.5;                       // the el drawn to x +-103.5 (canopy ends +-73.2, plus 30 m)
const TRACKS = [-1.9, 1.9];                 // track centres, z (north = outer, Loop track 1; south = inner)
const BENTS = [22, 37.25, 52.5, 67.75, 83, 98.25];
const SPAN = 22;                            // the clear span over State St, x -22 to +22
const COL_Z = 6.2;
const PLAT = { x: 68.3, z0: 3.3, z1: 10.6, y0: 7.0, y: 7.45 };
const CAN = { x: 73.2, eave: 10.6, ez: 10.6, crown: 14.6, a: 22, b: 16.5, rim: 10.6, rise: 6.4 };
const DECK = { a: 21, b: 15.5 };            // the balcony deck's ellipse
const TUBE_R = (CAN.ez ** 2 + (CAN.crown - CAN.eave) ** 2) / (2 * (CAN.crown - CAN.eave));
const TUBE_YC = CAN.crown - TUBE_R;
const tubeY = (z) => TUBE_YC + Math.sqrt(Math.max(0, TUBE_R ** 2 - z * z));
const domeR2 = (x, z) => (x / CAN.a) ** 2 + (z / CAN.b) ** 2;
const canopyY = (x, z) => {
  let y = -Infinity;
  if (Math.abs(z) <= CAN.ez + 1e-6 && Math.abs(x) <= CAN.x) y = tubeY(z);
  const r2 = domeR2(x, z);
  if (r2 <= 1 + 1e-6) y = Math.max(y, CAN.rim + CAN.rise * (1 - r2));
  return y;
};
const deckRimZ = (x) => DECK.b * Math.sqrt(Math.max(0, 1 - (x / DECK.a) ** 2));
const STAIR = { x0: 11.0, x1: 13.4 }, ESC = { x0: 13.8, x1: 15.1 }, LIFT = { x0: 18.4, x1: 20.6, z0: 8.3, z1: 10.5 };
const BRIDGE = { x0: -8.6, x1: -5.6, y: 11.5, z: 9.9 };

const COL = {
  steel: 0x55615a, concrete: 0xaaa79f, deck: 0xb9b6ae, white: 0xe6e8e6, rail: 0x6c645c, tie: 0x4b3d30,
  tactile: 0xd6b324, dark: 0x3e4447, stainless: 0xb3b7b8, glass: 0xc9dde2,
};

// The canopy glass: a 10 ft x 5 ft cell of frit dots in a white rib frame (alpha where there's no frit)
function canopyTexture(THREE) {
  if (typeof document === "undefined") return null;
  const c = document.createElement("canvas"); c.width = c.height = 512;
  const g = c.getContext("2d");
  g.fillStyle = "rgba(214,229,233,0.30)"; g.fillRect(0, 0, 512, 512);
  g.fillStyle = "rgba(250,250,250,0.55)";
  for (let i = 0; i < 16; i++) for (let j = 0; j < 16; j++) { g.beginPath(); g.arc(16 + i * 32, 16 + j * 32, 5, 0, 2 * Math.PI); g.fill(); }
  g.fillStyle = "rgba(236,238,236,1)";
  g.fillRect(0, 0, 512, 18); g.fillRect(0, 0, 18, 512); g.fillRect(0, 494, 512, 18); g.fillRect(494, 0, 18, 512);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 4;
  if ("colorSpace" in t) t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

export function buildStateLakeStation({ THREE, origin = STATE_LAKE_STATION_CENTRE, approaches = true } = {}) {
  // One matte material per look (roughness >= 0.5, metalness <= 0.2)
  const mat = (name, color, extra = {}) => new THREE.MeshStandardMaterial({ name: `state-lake-${name}`, color, roughness: 0.75, metalness: 0, ...extra });
  const canTex = canopyTexture(THREE);
  const M = {
    steel: mat("el-steel", COL.steel, { roughness: 0.7, metalness: 0.2 }),
    concrete: mat("concrete", COL.concrete, { roughness: 0.9 }),
    deck: mat("platform-deck", COL.deck, { roughness: 0.85 }),
    white: mat("white-metal", COL.white, { roughness: 0.55, metalness: 0.15 }),
    rail: mat("rail", COL.rail, { roughness: 0.6, metalness: 0.2 }),
    tie: mat("ties", COL.tie, { roughness: 0.9 }),
    tactile: mat("tactile-edge", COL.tactile, { roughness: 0.8 }),
    dark: mat("escalator-dark", COL.dark, { roughness: 0.6, metalness: 0.2 }),
    stainless: mat("stainless", COL.stainless, { roughness: 0.5, metalness: 0.2 }),
    railGlass: mat("glass-rails", COL.glass, { roughness: 0.5, metalness: 0.1, transparent: true, opacity: 0.38, depthWrite: false, side: THREE.DoubleSide }),
    canopy: mat("canopy-glass", canTex ? 0xffffff : COL.glass, { roughness: 0.55, metalness: 0.1, map: canTex, transparent: true, opacity: canTex ? 1 : 0.4, depthWrite: false, side: THREE.DoubleSide }),
  };
  // geometry soups, one per material: non-indexed position, normal and uv arrays
  const S = Object.fromEntries(Object.keys(M).map((k) => [k, { p: [], n: [], u: [] }]));
  const put = (k, geo, m4) => {
    let g = geo.index ? geo.toNonIndexed() : geo;
    if (m4) g.applyMatrix4(m4);
    if (!g.attributes.normal) g.computeVertexNormals();
    const s = S[k], uv = g.attributes.uv;
    for (const v of g.attributes.position.array) s.p.push(v); for (const v of g.attributes.normal.array) s.n.push(v);
    if (uv) for (const v of uv.array) s.u.push(v); else for (let i = 0; i < g.attributes.position.count; i++) s.u.push(0, 0);
  };
  const box = (k, x0, x1, y0, y1, z0, z1) => {
    const g = new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0);
    g.translate((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); put(k, g);
  };
  const Y = new THREE.Vector3(0, 1, 0), Z = new THREE.Vector3(0, 0, 1);
  // a box from point a to point b (centre line), w across (horizontal), h up (square to the line, in its vertical plane)
  const beam = (k, a, b, w, h) => {
    const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), d = B.clone().sub(A), len = d.length();
    const g = new THREE.BoxGeometry(w, h, len);
    const fwd = d.clone().normalize(), side = new THREE.Vector3().crossVectors(Y, fwd);
    if (side.lengthSq() < 1e-9) side.set(1, 0, 0); side.normalize();
    const up = new THREE.Vector3().crossVectors(fwd, side);
    const m = new THREE.Matrix4().makeBasis(side, up, fwd).setPosition(A.clone().add(B).multiplyScalar(0.5));
    put(k, g, m);
  };
  // a round tube through points (open cylinders, 8 sides) and a ball at each inner joint
  const tube = (k, pts, r) => {
    for (let i = 0; i + 1 < pts.length; i++) {
      const A = new THREE.Vector3(...pts[i]), B = new THREE.Vector3(...pts[i + 1]), d = B.clone().sub(A), len = d.length();
      if (len < 1e-4) continue;
      const g = new THREE.CylinderGeometry(r, r, len + r * 0.6, 8, 1, true);
      const q = new THREE.Quaternion().setFromUnitVectors(Y, d.normalize());
      put(k, g, new THREE.Matrix4().compose(A.clone().add(B).multiplyScalar(0.5), q, new THREE.Vector3(1, 1, 1)));
    }
  };
  const inst = { };   // name -> { geo, mat, list: [Matrix4] }
  const addInst = (name, geoFn, k, m4) => { (inst[name] ||= { geo: geoFn, mat: k, list: [] }).list.push(m4); };
  const unitBox = () => { const g = new THREE.BoxGeometry(1, 1, 1); g.translate(0, 0.5, 0); return g; };
  const placed = (x, y, z, sx, sy, sz) => new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion(), new THREE.Vector3(sx, sy, sz));

  const xEnd = approaches ? EL_END : CAN.x + 1;
  const bents = BENTS.filter((b) => b <= xEnd).flatMap((b) => [-b, b]);
  const station = (bx) => Math.abs(bx) <= PLAT.x;

  // ---- The Loop structure: plinths and columns, cross girders, track girders, ties, rails ----
  for (const bx of bents) {
    for (const s of [-1, 1]) {
      addInst("plinths", unitBox, "concrete", placed(bx, -0.3, s * COL_Z, 1.1, 0.75, 1.1));
      addInst("columns", unitBox, "steel", placed(bx, 0.3, s * COL_Z, 0.7, 4.45, 0.7));
    }
    const zz = station(bx) ? 10.8 : 6.9;
    box("steel", bx - 0.3, bx + 0.3, 4.6, 5.6, -zz, zz);
  }
  const girderZ = TRACKS.flatMap((t) => [t - 0.8, t + 0.8]);
  for (const gz of girderZ) {
    box("steel", -SPAN - 0.25, SPAN + 0.25, 4.4, 6.3, gz - 0.25, gz + 0.25);                      // over State St
    for (const s of [-1, 1]) box("steel", s > 0 ? SPAN + 0.15 : -xEnd, s > 0 ? xEnd : -SPAN - 0.15, 5.5, 6.35, gz - 0.2, gz + 0.2);
  }
  // platform girders (under the platform's inner and outer edges), deeper over State St
  for (const s of [-1, 1]) for (const pz of [3.75, 10.15]) {
    box("steel", -SPAN - 0.25, SPAN + 0.25, 4.4, 7.1, s * pz - 0.25, s * pz + 0.25);
    box("steel", SPAN + 0.15, PLAT.x - 0.15, 5.5, 7.15, s * pz - 0.2, s * pz + 0.2);
    box("steel", -PLAT.x + 0.15, -SPAN - 0.15, 5.5, 7.15, s * pz - 0.2, s * pz + 0.2);
  }
  for (const t of TRACKS) {
    for (let x = -xEnd + 0.4; x <= xEnd - 0.3; x += 0.75) addInst("ties", unitBox, "tie", placed(x, 6.18, t, 0.22, 0.3, 2.6));
    for (const rz of [t - 0.75, t + 0.75]) box("rail", -xEnd, xEnd, 6.45, 6.62, rz - 0.04, rz + 0.04);
    const third = t < 0 ? t - 1.15 : t + 1.15;   // third rail on the outside of each track (inside the ties' ends)
    box("rail", -xEnd + 0.5, xEnd - 0.5, 6.42, 6.58, third - 0.05, third + 0.05);
  }

  // ---- The platforms: one deck per side, the 7.3 m strip and the balcony half-ellipse at State St ----
  const xr = DECK.a * Math.sqrt(1 - (PLAT.z1 / DECK.b) ** 2);    // where the deck's ellipse meets the strip's edge
  for (const s of [-1, 1]) {
    const sh = new THREE.Shape();
    const P = (x, z) => [x, -s * z];   // shape space: (x, -z) so that rotateX(-90) brings it back to (x, z)
    sh.moveTo(...P(-PLAT.x, PLAT.z0)); sh.lineTo(...P(PLAT.x, PLAT.z0)); sh.lineTo(...P(PLAT.x, PLAT.z1)); sh.lineTo(...P(xr, PLAT.z1));
    const t0 = Math.asin(PLAT.z1 / DECK.b);
    for (let i = 1; i < 48; i++) { const t = t0 + (Math.PI - 2 * t0) * i / 48; sh.lineTo(...P(DECK.a * Math.cos(t), DECK.b * Math.sin(t))); }
    sh.lineTo(...P(-xr, PLAT.z1)); sh.lineTo(...P(-PLAT.x, PLAT.z1)); sh.closePath();
    const g = new THREE.ExtrudeGeometry(sh, { depth: PLAT.y - PLAT.y0, bevelEnabled: false, curveSegments: 1 });
    g.rotateX(-Math.PI / 2); g.translate(0, PLAT.y0, 0);
    // the walking surface (upward caps) in the deck's grey; the soffit (downward caps) and the sides, the fascia, white
    const ni = g.toNonIndexed();
    if (!ni.attributes.normal) ni.computeVertexNormals();
    const parts = { deck: { position: [], normal: [], uv: [] }, white: { position: [], normal: [], uv: [] } };
    const nrm = ni.attributes.normal.array;
    for (let t = 0; t < ni.attributes.position.count; t += 3) {
      const k = nrm[t * 3 + 1] > 0.5 ? "deck" : "white";
      for (const a of ["position", "normal", "uv"]) {
        const src = ni.attributes[a], n = src.itemSize;
        parts[k][a].push(...src.array.slice(t * n, (t + 3) * n));
      }
    }
    for (const [k, p] of Object.entries(parts)) {
      const part = new THREE.BufferGeometry();
      part.setAttribute("position", new THREE.Float32BufferAttribute(p.position, 3));
      part.setAttribute("normal", new THREE.Float32BufferAttribute(p.normal, 3));
      part.setAttribute("uv", new THREE.Float32BufferAttribute(p.uv, 2));
      put(k, part);
    }
    // tactile edge strip along the track side, and the glass rails: outer edge, platform ends, round the balcony
    box("tactile", -PLAT.x + 0.1, PLAT.x - 0.1, 7.38, 7.48, s * 3.36 - (s < 0 ? 0.6 : 0), s * 3.36 + (s > 0 ? 0.6 : 0));
    const glassRun = (x0, x1, z) => { box("railGlass", x0, x1, 7.35, 8.5, z - 0.02, z + 0.02); box("white", x0, x1, 8.46, 8.56, z - 0.05, z + 0.05); };
    for (const [x0, x1] of [[-PLAT.x + 0.1, -LIFT.x1 - 0.1], [-LIFT.x0 + 0.1, -xr - 0.1], [xr + 0.1, LIFT.x0 - 0.1], [LIFT.x1 + 0.1, PLAT.x - 0.1]]) glassRun(x0, x1, s * 10.47);
    for (const ex of [-1, 1]) {
      box("railGlass", ex * (PLAT.x - 0.17) - 0.02, ex * (PLAT.x - 0.17) + 0.02, 7.35, 8.5, Math.min(s * 3.9, s * 10.4), Math.max(s * 3.9, s * 10.4));
      box("white", ex * (PLAT.x - 0.17) - 0.05, ex * (PLAT.x - 0.17) + 0.05, 8.46, 8.56, Math.min(s * 3.9, s * 10.4), Math.max(s * 3.9, s * 10.4));
    }
    // balcony rail round the ellipse, 0.3 m in, with gaps at the stairs (both corners) and the escalator (one corner)
    const gaps = [[STAIR.x0 - 0.15, STAIR.x1 + 0.15], [-STAIR.x1 - 0.15, -STAIR.x0 + 0.15]];
    gaps.push(s > 0 ? [ESC.x0 - 0.15, ESC.x1 + 0.15] : [-ESC.x1 - 0.15, -ESC.x0 + 0.15]);
    const N = 40, ta = Math.asin((PLAT.z1 - 0.2) / (DECK.b - 0.3));
    for (let i = 0; i < N; i++) {
      const tA = ta + (Math.PI - 2 * ta) * i / N, tB = ta + (Math.PI - 2 * ta) * (i + 1) / N;
      const A = [(DECK.a - 0.3) * Math.cos(tA), s * (DECK.b - 0.3) * Math.sin(tA)], B = [(DECK.a - 0.3) * Math.cos(tB), s * (DECK.b - 0.3) * Math.sin(tB)];
      const mx = (A[0] + B[0]) / 2;
      if (gaps.some(([g0, g1]) => mx > g0 - 0.3 && mx < g1 + 0.3)) continue;
      beam("railGlass", [A[0], 7.925, A[1]], [B[0], 7.925, B[1]], 0.04, 1.15);
      beam("white", [A[0], 8.51, A[1]], [B[0], 8.51, B[1]], 0.1, 0.1);
    }
    // fare control on the balcony: two banks of six turnstiles, glass fare line between, the customer assistance kiosk
    const fz = s * 11.4;
    for (const side of [-1, 1]) for (let k = 0; k < 6; k++) addInst("turnstiles", unitBox, "stainless", placed(side * (4.2 + 0.95 * k), 7.35, fz, 0.22, 1.05, 0.9));
    for (const [x0, x1] of [[-13.6, -9.4], [-3.7, 3.7], [9.4, 13.6]]) box("railGlass", x0, x1, 7.35, 8.45, fz - 0.02, fz + 0.02);
    box("stainless", -1.2, 1.2, 7.35, 9.9, Math.min(s * 12.3, s * 14.1), Math.max(s * 12.3, s * 14.1));
    box("white", -1.45, 1.45, 9.85, 10.05, Math.min(s * 12.05, s * 14.35), Math.max(s * 12.05, s * 14.35));
  }

  // ---- The canopy: vault and bowl as one glass surface, ribs and eave tubes in white ----
  {
    const pos = [], uv = [], idx = [];
    const grid = (xs, zsAt) => {
      const base = pos.length / 3, nz = zsAt(xs[0]).length;
      for (const x of xs) for (const z of zsAt(x)) { pos.push(x, canopyY(x, z), z); uv.push(x / 3.048, z / 1.524); }
      for (let i = 0; i + 1 < xs.length; i++) for (let j = 0; j + 1 < nz; j++) {
        const a = base + i * nz + j, b = a + nz;
        idx.push(a, b, a + 1, a + 1, b, b + 1);
      }
    };
    const lin = (a, b, n) => Array.from({ length: n + 1 }, (_, i) => a + (b - a) * i / n);
    const xs = [...lin(-CAN.x, -26, 16), ...lin(-26, 26, 104).slice(1), ...lin(26, CAN.x, 16).slice(1)];
    grid(xs, () => lin(-CAN.ez, CAN.ez, 40));
    const xc = CAN.a * Math.sqrt(1 - (CAN.ez / CAN.b) ** 2);
    for (const s of [-1, 1]) grid(lin(-xc, xc, 60), (x) => lin(s * CAN.ez, s * CAN.b * Math.sqrt(Math.max(0, 1 - (x / CAN.a) ** 2)), 12));
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
    g.setIndex(idx); g.computeVertexNormals();
    put("canopy", g);
    // eave tubes along the vault's edges and round the bowl's rim; transverse ribs at the posts and the ends
    for (const s of [-1, 1]) {
      for (const e of [-1, 1]) tube("white", [[e * xc, CAN.eave, s * CAN.ez], [e * CAN.x, CAN.eave, s * CAN.ez]], 0.3);
      const t0 = Math.asin(CAN.ez / CAN.b), ring = [];
      for (let i = 0; i <= 40; i++) { const t = t0 + (Math.PI - 2 * t0) * i / 40; ring.push([CAN.a * Math.cos(t), CAN.rim, s * CAN.b * Math.sin(t)]); }
      tube("white", ring, 0.3);
    }
    const ribXs = [22.9, 30, 37.25, 44.9, 52.5, 60.1, 67.75, CAN.x - 0.15].flatMap((x) => [-x, x]);
    for (const x of ribXs) tube("white", lin(-CAN.ez, CAN.ez, 16).map((z) => [x, canopyY(x, z) - 0.12, z]), x === CAN.x - 0.15 || x === -(CAN.x - 0.15) ? 0.25 : 0.14);
    // the bowl's two main ribs, along State St and along Lake St
    tube("white", lin(-CAN.b + 0.05, CAN.b - 0.05, 30).map((z) => [0, canopyY(0, z) - 0.12, z]), 0.16);
    tube("white", lin(-CAN.a + 0.4, CAN.a - 0.4, 30).map((x) => [x, canopyY(x, 0) - 0.12, 0]), 0.16);
    // posts: at the platform's outer edge under the vault, and round the balcony's rim under the bowl
    for (const x of ribXs) if (Math.abs(x) <= PLAT.x) for (const s of [-1, 1]) addInst("posts", unitBox, "white", placed(x, 7.35, s * 10.35, 0.3, 3.4, 0.3));
    for (const s of [-1, 1]) for (const x of [-7, 0, 7]) {
      const z = s * (deckRimZ(x) - 0.4);
      addInst("posts", unitBox, "white", placed(x, 7.35, z, 0.3, canopyY(x, z) + 0.15 - 7.35, 0.3));
    }
  }

  // ---- Street stairs (all four corners), escalators (north-west, south-east), elevators (each corner) ----
  const RISER = 7.40 / 42, TREAD = 0.28;
  // one flight: from its top edge (along +dir), descending n risers; a, b the across range; returns the bottom edge
  const flight = (along, top, yTop, n, dir, a0, a1) => {
    for (let j = 1; j < n; j++) {
      const yt = yTop - j * RISER, p0 = top + dir * (j - 1) * TREAD, p1 = top + dir * j * TREAD;
      if (along === "z") box("concrete", a0, a1, yt - RISER - 0.1, yt, Math.min(p0, p1), Math.max(p0, p1));
      else box("concrete", Math.min(p0, p1), Math.max(p0, p1), yt - RISER - 0.1, yt, a0, a1);
    }
    const bot = top + dir * (n - 1) * TREAD, yBot = yTop - n * RISER;
    for (const [aa, off] of [[a0, -0.1], [a1, 0.1]]) {
      const sa = aa + off / 2;
      const A = along === "z" ? [sa, yTop - 0.35, top] : [top, yTop - 0.35, sa], B = along === "z" ? [sa, yBot - 0.35, bot] : [bot, yBot - 0.35, sa];
      beam("white", A, B, 0.25, 0.5);                                         // stringers
      const Ag = along === "z" ? [aa - 0.02 * Math.sign(off), yTop + 0.5, top] : [top, yTop + 0.5, aa - 0.02 * Math.sign(off)];
      const Bg = along === "z" ? [aa - 0.02 * Math.sign(off), yBot + 0.5, bot] : [bot, yBot + 0.5, aa - 0.02 * Math.sign(off)];
      beam("railGlass", Ag, Bg, 0.04, 1.0);                                   // glass sides
    }
    return bot;
  };
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    const x0 = sx > 0 ? STAIR.x0 : -STAIR.x1, x1 = sx > 0 ? STAIR.x1 : -STAIR.x0, xm = (x0 + x1) / 2;
    const zRim = deckRimZ(Math.abs(xm) + 1.2);                                // the rim at the stair's outer side
    // top landing (tucked 0.4 m under the deck's edge), upper flight, mid landing, lower flight
    const zt0 = zRim - 0.45, zt1 = deckRimZ(Math.abs(xm) - 1.2) + 0.3;
    box("concrete", x0, x1, 7.1, 7.40, Math.min(sz * zt0, sz * zt1), Math.max(sz * zt0, sz * zt1));
    const b1 = flight("z", sz * zt1, 7.40, 21, sz, x0, x1);
    const yl = 7.40 - 21 * RISER;
    box("concrete", x0, x1, yl - 0.3, yl, Math.min(b1, b1 + sz * 1.8), Math.max(b1, b1 + sz * 1.8));
    for (const px of [x0 + 0.2, x1 - 0.2]) addInst("posts", unitBox, "white", placed(px, -0.1, b1 + sz * 0.9, 0.2, yl - 0.1, 0.2));
    flight("z", b1 + sz * 1.8, yl, 21, sz, x0, x1);
    // the escalator beside it, at the north-west and south-east corners
    if (sx === sz) {
      const e0 = sx > 0 ? ESC.x0 : -ESC.x1, e1 = sx > 0 ? ESC.x1 : -ESC.x0, em = (e0 + e1) / 2;
      const zr = deckRimZ(Math.abs(em));
      const zTop = zr - 0.35, zInc = zr + 1.7, run = 7.40 / Math.tan(Math.PI / 6), zFoot = zInc + run;
      box("dark", e0, e1, 6.4, 7.40, Math.min(sz * zTop, sz * zInc), Math.max(sz * zTop, sz * zInc));
      box("dark", e0, e1, -0.6, 0.12, Math.min(sz * zFoot, sz * (zFoot + 2)), Math.max(sz * zFoot, sz * (zFoot + 2)));
      beam("dark", [em, 7.40 - 0.55, sz * zInc], [em, 0.12 - 0.55, sz * zFoot], 1.3, 1.1);
      for (const ex of [e0 + 0.08, e1 - 0.08]) {
        beam("railGlass", [ex, 7.40 + 0.5, sz * (zInc - 1)], [ex, 0.12 + 0.5, sz * (zFoot + 1)], 0.04, 0.9);
        beam("dark", [ex, 7.40 + 1.0, sz * (zInc - 1.2)], [ex, 0.12 + 1.0, sz * (zFoot + 1.2)], 0.1, 0.08);
      }
      addInst("posts", unitBox, "white", placed(em, -0.1, sz * (zInc + run / 2), 0.35, 7.40 / 2 - 0.5, 0.35));
    }
    // the corner elevator: glass shaft, white corner posts, white cap
    const lx0 = sx > 0 ? LIFT.x0 : -LIFT.x1, lx1 = sx > 0 ? LIFT.x1 : -LIFT.x0;
    const lz0 = Math.min(sz * LIFT.z0, sz * LIFT.z1), lz1 = Math.max(sz * LIFT.z0, sz * LIFT.z1);
    box("railGlass", lx0, lx1, -0.1, 9.8, lz0, lz1);
    box("white", lx0 - 0.08, lx1 + 0.08, 9.75, 10.0, lz0 - 0.08, lz1 + 0.08);
    for (const px of [lx0, lx1]) for (const pz of [lz0, lz1]) addInst("posts", unitBox, "white", placed(px, -0.1, pz, 0.16, 9.9, 0.16));
  }

  // ---- The flyover bridge over the tracks, with a stair and an elevator down to each platform ----
  {
    const B = BRIDGE;
    box("deck", B.x0 + 0.1, B.x1 - 0.1, B.y - 0.4, B.y, -B.z, B.z);
    // side girders and glass rails; the west side open where the stairs leave (|z| > 8.1)
    for (const [gx, z0, z1] of [[B.x1, -B.z, B.z], [B.x0, -8.1, 8.1]]) {
      box("white", gx - 0.15, gx + 0.1, B.y - 1.0, B.y + 0.12, z0 - 0.05, z1 + 0.05);
      box("railGlass", gx - 0.04, gx, B.y + 0.05, B.y + 1.15, z0, z1);
      box("white", gx - 0.07, gx + 0.03, B.y + 1.1, B.y + 1.2, z0, z1);
    }
    for (const s of [-1, 1]) {
      const z0 = Math.min(s * 8.3, s * 9.8), z1 = Math.max(s * 8.3, s * 9.8);
      flight("x", B.x0 + 0.1, B.y, 23, -1, z0, z1);
      const ez0 = Math.min(s * 7.4, s * 9.6), ez1 = Math.max(s * 7.4, s * 9.6);
      box("railGlass", B.x1 + 0.1, B.x1 + 2.3, PLAT.y - 0.1, 13.9, ez0, ez1);
      box("white", B.x1 + 0.02, B.x1 + 2.38, 13.85, 14.1, ez0 - 0.08, ez1 + 0.08);
      for (const px of [B.x1 + 0.1, B.x1 + 2.3]) for (const pz of [ez0, ez1]) addInst("posts", unitBox, "white", placed(px, PLAT.y - 0.1, pz, 0.16, 6.5, 0.16));
    }
  }

  // ---- Meshes ----
  const inner = new THREE.Group();
  const counts = { triangles: 0, materials: 0, instances: 0 };
  const used = new Set();
  for (const [k, s] of Object.entries(S)) {
    if (!s.p.length) continue;
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(s.p, 3));
    g.setAttribute("normal", new THREE.Float32BufferAttribute(s.n, 3));
    g.setAttribute("uv", new THREE.Float32BufferAttribute(s.u, 2));
    const m = new THREE.Mesh(g, M[k]); m.name = `state-lake-${k}`;
    if (k === "canopy" || k === "railGlass") m.renderOrder = 1;
    inner.add(m); used.add(M[k]); counts.triangles += s.p.length / 9;
  }
  for (const [name, { geo, mat: k, list }] of Object.entries(inst)) {
    const g = geo(), im = new THREE.InstancedMesh(g, M[k], list.length);
    list.forEach((m4, i) => im.setMatrixAt(i, m4));
    im.instanceMatrix.needsUpdate = true; im.computeBoundingSphere?.();
    im.name = `state-lake-${name}`; inner.add(im); used.add(M[k]);
    counts.triangles += list.length * (g.index ? g.index.count : g.attributes.position.count) / 3; counts.instances += list.length;
  }
  counts.materials = used.size;
  const group = new THREE.Group();
  group.name = "state-lake-station";
  const [ox, oz] = shift(origin);
  group.position.set(ox, 0, oz);
  group.add(inner);
  group.userData.counts = counts;
  return group;
}

// The site: Lake St between the building faces for the el's drawn length, and State St to the stair and escalator
// feet; one ring of [x, z] local metres round origin, clearing the city layer's buildings and trees
export function stateLakeStationSite(origin = STATE_LAKE_STATION_CENTRE) {
  const [ox, oz] = shift(origin);
  return [[-104, -11.5], [-16.8, -11.5], [-16.8, -31], [16.8, -31], [16.8, -11.5], [104, -11.5],
    [104, 11.4], [16.8, 11.4], [16.8, 31], [-16.8, 31], [-16.8, 11.4], [-104, 11.4]].map(([x, z]) => [x + ox, z + oz]);
}

// OSM's building=roof ways on the site (the old station's stair canopies on the Lake St sidewalks and a shelter on the
// State St sidewalk north of Lake), which the basemap draws and the new station replaces: flat closed rings
// [x, z, x, z, ...] of local metres round origin, the same form as lakeShore400BuildingFootprints(). x east, z south.
const OSM_ROOFS = [
  [[-87.6274823, 41.8856455], [-87.6274827, 41.8856916], [-87.6273906, 41.8856920], [-87.6273902, 41.8856459]],
  [[-87.6269554, 41.8858732], [-87.6269541, 41.8858439], [-87.6267717, 41.8858434], [-87.6267717, 41.8858743]],
  [[-87.6277381, 41.8859827], [-87.6277963, 41.8860176], [-87.6277949, 41.8859382], [-87.6277362, 41.8859163]],
];
export function stateLakeStationBuildingFootprints(origin = STATE_LAKE_STATION_CENTRE) {
  const [lon0, lat0] = origin, k = 111320 * Math.cos(lat0 * Math.PI / 180);
  return OSM_ROOFS.map((r) => [...r, r[0]].flatMap(([lon, lat]) => [(lon - lon0) * k, (lat0 - lat) * 111070]));
}
