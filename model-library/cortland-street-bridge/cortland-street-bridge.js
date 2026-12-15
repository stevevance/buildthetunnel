// The Cortland Street bridge over the North Branch of the Chicago River (1902, the first trunnion bascule in the
// United States, a Chicago Landmark), drawn lowered: closed to boats, open to traffic. Two leaves meet mid-river; each
// side of the roadway has a riveted truss whose top chord sweeps up from about 1.5 m at mid-river to a 6.4 m peak over
// the trunnion, then down the curved rack (quadrant) to the deck on land, with a lattice portal over the road at each
// end. Sidewalks outside the trusses behind a steel plate parapet; the bridge tender's house stands at the north-east
// corner on the east bank. Drawn as rehabilitated (in 2026 it is closed for reconstruction; OSM: opening 2027-09).
//
// Dimensions (local metres, a along the bridge from the east river wall to the west one, b lateral, + to the north):
//   ends and width   OSM man_made=bridge way 705792408 (the moving span between river walls): 37.4 m long, 18.6 m
//                    wide, square ends. Measured (OSM), and the 2022 LiDAR's water gap agrees (38 m).
//   deck level       LiDAR DSM 182.5 m NAVD88 on the deck, the same as the street at both ends; water 175.6 m, so
//                    6.9 m down. Measured. In the film the river sits waterY = -2.44 below the ground (cab-ride.js
//                    RIVER_DOWN), so the piers reach that far; the GLB uses the measured 6.9 m.
//   trusses          at b = +-5.9 m (DSM ridge lines). Measured. Top chord: 6.4 m above the deck at the trunnion,
//                    about 3.8 m 4 m out, 2.5 m 8 m out (DSM), 1.6 m at mid-river (DSM 183-184). Measured roughly
//                    (1.2 m grid on thin members). The rack's curve, the panel points and the lattice are from photos
//                    (Commons), assumed in detail. Roadway 11.4 m and sidewalks 3.1 m wide: from the DSM and NAIP,
//                    approximate.
//   tender's house   the city layer's footprint (OSM), about 4.6 x 4.0 m; top 5.8 m above the street (DSM). Measured.
//                    Walls, hip roof and windows assumed (no photo of it saved).
//   piers, floor     trunnion piers, floor beams and girders under the deck: assumed.
// Sources: model-library/cortland-street-bridge/cortland-street-bridge.md.
// Counts: 4,064 triangles (338 instanced boxes and a roof), 8 materials. Matte steel (roughness 0.7, metalness 0.15) for the
// Development Map.

export const CORTLAND_STREET_BRIDGE_CENTRE = [-87.664278, 41.916964];
const FILM_ORIGIN = [-87.620063, 41.863968];
const EAST = [-87.66406535, 41.91701305];   // middle of the span's east end (OSM 705792408)
const WEST = [-87.66449043, 41.91691495];   // and its west end
const DECK_Y = 0.06;                         // the roadway's top, just over the city layer's street
const TRUSS_B = 5.9;
const SIDE_A = [1, 0, 0], SIDE_B = [0, 0, 1];
// the tender's house, in the bridge's (a, b)
const HOUSE = { a0: -5.4, a1: -0.8, b0: 9.4, b1: 13.4, eave: 3.6, top: 5.8 };

function frame(origin) {
  const KX = 111320 * Math.cos(origin[1] * Math.PI / 180), KY = 111070;
  const L = (lon, lat) => [(lon - origin[0]) * KX, (origin[1] - lat) * KY];
  const e = L(...EAST), w = L(...WEST), len = Math.hypot(w[0] - e[0], w[1] - e[1]);
  const u = [(w[0] - e[0]) / len, (w[1] - e[1]) / len], nb = [-u[1], u[0]];   // nb: + b, to the north
  const at = (a, b) => [e[0] + a * u[0] + b * nb[0], e[1] + a * u[1] + b * nb[1]];
  const ll = (a, b) => { const [x, z] = at(a, b); return [origin[0] + x / KX, origin[1] - z / KY]; };
  return { e, u, len, at, ll };
}

// Closed rings of local metres [x, z, ...]: the span, its approaches and the tender's house, for clearing the city
// layer's buildings (its box for the house) and trees.
export function cortlandStreetBridgeSite(origin = FILM_ORIGIN) {
  const f = frame(origin);
  const r = [[-10, -10.5], [f.len + 10, -10.5], [f.len + 10, 14], [-10, 14]].flatMap(([a, b]) => f.at(a, b));
  return [[...r, r[0], r[1]]];
}

// [west, south, east, north] and the building footprints this model replaces (lon/lat rings), for the Development Map.
export const CORTLAND_STREET_BRIDGE_BBOX = (() => {
  const f = frame(FILM_ORIGIN), p = [[-10, -10.5], [f.len + 10, -10.5], [f.len + 10, 14], [-10, 14]].map(([a, b]) => f.ll(a, b));
  return [Math.min(...p.map((q) => q[0])), Math.min(...p.map((q) => q[1])), Math.max(...p.map((q) => q[0])), Math.max(...p.map((q) => q[1]))];
})();
export function cortlandStreetBridgeBuildingFootprints() {
  const f = frame(FILM_ORIGIN), { a0, a1, b0, b1 } = HOUSE;
  const r = [[a0, b0], [a1, b0], [a1, b1], [a0, b1]].map(([a, b]) => f.ll(a, b));
  return [[...r, r[0]]];
}

export function buildCortlandStreetBridge({ THREE, origin = FILM_ORIGIN, waterY = -2.44 }) {
  const f = frame(origin), L = f.len, HALF = L / 2;
  const g = new THREE.Group();
  g.name = "cortland-street-bridge";
  const fr = new THREE.Group();                       // the bridge's frame: x = a, z = b
  fr.position.set(f.e[0], 0, f.e[1]);
  fr.rotation.y = Math.atan2(-f.u[1], f.u[0]);
  g.add(fr);

  const M = (name, color, roughness = 0.85, metalness = 0) => Object.assign(new THREE.MeshStandardMaterial({ color, roughness, metalness }), { name });
  const mats = {
    steel: M("cortland-steel", 0x7a3727, 0.7, 0.15),        // the oxide red of the photos
    deck: M("cortland-asphalt", 0x4b4b4d, 0.95),
    walk: M("cortland-sidewalk", 0xb8b4ab, 0.9),
    pier: M("cortland-concrete", 0xa39f96, 0.9),
    yellow: M("cortland-barrier", 0xd4ad2c, 0.8),          // the yellow concrete curbs at the land ends
    wall: M("cortland-house-wall", 0xcdbfa3, 0.9),
    glass: M("cortland-glass", 0x34424c, 0.55, 0.15),
  };
  const roofMat = M("cortland-house-roof", 0x56595d, 0.85);
  const lists = Object.fromEntries(Object.keys(mats).map((k) => [k, []]));
  const q = new THREE.Quaternion(), p3 = new THREE.Vector3(), s3 = new THREE.Vector3(), m4 = new THREE.Matrix4();
  const V = (a, y, b) => new THREE.Vector3(a, y, b);
  const box = (k, a0, a1, y0, y1, b0, b1) => lists[k].push(new THREE.Matrix4().compose(
    p3.set((a0 + a1) / 2, (y0 + y1) / 2, (b0 + b1) / 2), q.identity(), s3.set(Math.abs(a1 - a0), Math.abs(y1 - y0), Math.abs(b1 - b0))));
  // a member from A to B, w across (along `side`) by h
  const beam = (k, A, B, w, h, side = SIDE_B, ext = 0) => {   // ext: metres added at each end (closes the notches on a curve)
    const z = new THREE.Vector3().subVectors(B, A), len = z.length() + 2 * ext;
    if (len < 1e-3) return;
    z.normalize();
    const x = new THREE.Vector3(...side), y = new THREE.Vector3();
    x.addScaledVector(z, -x.dot(z)).normalize();
    y.crossVectors(z, x);
    q.setFromRotationMatrix(m4.makeBasis(x, y, z));
    lists[k].push(new THREE.Matrix4().compose(p3.addVectors(A, B).multiplyScalar(0.5), q, s3.set(w, h, len)));
  };

  // deck, sidewalks, parapets (a little onto the street at both ends, so no gap shows)
  const A0 = -0.6, A1 = L + 0.6;
  box("deck", A0, A1, -0.3, DECK_Y, -5.7, 5.7);
  box("steel", HALF - 0.08, HALF + 0.08, DECK_Y, DECK_Y + 0.012, -5.7, 5.7);       // the joint between the leaves
  for (const sg of [-1, 1]) {
    box("walk", A0, A1, -0.25, 0.2, sg * 6.1, sg * 9.3);
    box("steel", A0, A1, 0.2, 1.25, sg * 9.17, sg * 9.31);                          // plate parapet
    box("steel", A0, A1, 1.25, 1.36, sg * 9.08, sg * 9.4);                          // its cap
    for (let a = 0; a <= L + 0.01; a += L / 16) box("steel", a - 0.08, a + 0.08, 0.2, 1.25, sg * 9.02, sg * 9.17);   // stiffeners
  }
  // floor system: floor beams, stringers; a girder under each truss, deepest at the trunnion
  for (let a = 0.6; a < L - 0.3; a += 2.45) box("steel", a - 0.15, a + 0.15, -1.15, -0.3, -9.2, 9.2);
  for (const b of [-4.2, -2.1, 0, 2.1, 4.2]) box("steel", 0.3, L - 0.3, -0.75, -0.3, b - 0.12, b + 0.12);

  const H = (s) => s <= 1 ? 0.3 + 6.1 * Math.sqrt(Math.max(0, 1 - ((1 - s) / 6) ** 2))   // the rack's quarter-ellipse
    : 1.5 + 4.9 * Math.exp(-(s - 1) / 5.2);                                               // the top chord's sweep
  const PANELS = [-3, -1, 1, 3.2, 5.6, 8.2, 11, 14, HALF - 0.25];
  for (const end of [0, 1]) {
    const aOf = (s) => end ? L - s : s;
    for (const sg of [-1, 1]) {
      const b = sg * TRUSS_B;
      box("steel", aOf(-5.2), aOf(HALF), 0.1, 1.1, b - 0.225, b + 0.225);              // bottom chord (a plate girder)
      for (let i = 0; i < 6; i++) {                                                    // girder under it
        const s0 = HALF * i / 6, s1 = HALF * (i + 1) / 6, yb = -0.9 - 1.4 * Math.exp(-(s0 + s1) / 2 / 4);
        box("steel", aOf(s0), aOf(s1), yb, -0.3, b - 0.25, b + 0.25);
      }
      for (let i = 0; i < 10; i++) {                                                   // the rack, -5 to 1
        const s0 = -5 + 6 * (1 - Math.cos(Math.PI / 2 * i / 10)), s1 = -5 + 6 * (1 - Math.cos(Math.PI / 2 * (i + 1) / 10));
        beam("steel", V(aOf(s0), H(s0), b), V(aOf(s1), H(s1), b), 0.5, 0.9, SIDE_B, 0.2);
      }
      for (let s = 1; s < HALF - 0.01; s += 1) {                                       // top chord
        const s1 = Math.min(HALF, s + 1);
        beam("steel", V(aOf(s), H(s), b), V(aOf(s1), H(s1), b), 0.5, 0.6, SIDE_B, 0.12);
      }
      PANELS.forEach((s, i) => {
        beam("steel", V(aOf(s), 1.1, b), V(aOf(s), H(s), b), 0.45, 0.35);
        const n = PANELS[i + 1];
        if (n === undefined) return;
        beam("steel", V(aOf(s), 1.1, b), V(aOf(n), H(n) - 0.2, b), 0.3, 0.18);         // lattice: both diagonals
        beam("steel", V(aOf(s), H(s) - 0.2, b), V(aOf(n), 1.1, b), 0.3, 0.18);
      });
      beam("steel", V(aOf(HALF), 1.1, b), V(aOf(HALF), H(HALF), b), 0.45, 0.35);         // the leaf's tip post
      box("yellow", aOf(-5.4), aOf(-9.5), 0, 0.9, b - 0.3, b + 0.3);                     // curb on land
    }
    // portal over the road at the trunnion: two cross girders, plan bracing, knee braces
    for (const s of [-1, 1]) {
      const y = H(s) - 0.35;
      beam("steel", V(aOf(s), y, -TRUSS_B), V(aOf(s), y, TRUSS_B), 0.4, 0.7, SIDE_A);
      for (const sg of [-1, 1]) beam("steel", V(aOf(s), y - 1.9, sg * TRUSS_B), V(aOf(s), y - 0.2, sg * (TRUSS_B - 1.7)), 0.3, 0.25, SIDE_A);
    }
    const yp = (H(-1) + H(1)) / 2 - 0.35;
    for (const sg of [-1, 1]) beam("steel", V(aOf(-1), yp, -sg * TRUSS_B), V(aOf(1), yp, sg * TRUSS_B), 0.25, 0.25, [0, 1, 0]);
    // trunnion pier at the river wall
    box("pier", aOf(-4.5), aOf(0.4), waterY - 1.2, -0.35, -10.3, 10.3);
  }

  // the bridge tender's house, north-east corner, on the east bank
  const { a0, a1, b0, b1, eave, top } = HOUSE;
  box("pier", a0 - 0.2, a1 + 0.2, 0, 0.5, b0 - 0.2, b1 + 0.2);
  box("wall", a0, a1, 0.5, eave, b0, b1);
  box("wall", a0 - 0.3, a1 + 0.3, eave, eave + 0.2, b0 - 0.3, b1 + 0.3);
  box("glass", a0 + 0.4, a1 - 0.4, 1.4, 2.9, b0 - 0.04, b1 + 0.04);                   // a band of windows, all round
  box("glass", a0 - 0.04, a1 + 0.04, 1.4, 2.9, b0 + 0.4, b1 - 0.4);
  for (let i = 1; i < 4; i++) box("wall", a0 + (a1 - a0) * i / 4 - 0.06, a0 + (a1 - a0) * i / 4 + 0.06, 1.4, 2.9, b0 - 0.07, b1 + 0.07);
  for (let i = 1; i < 3; i++) box("wall", a0 - 0.07, a1 + 0.07, 1.4, 2.9, b0 + (b1 - b0) * i / 3 - 0.06, b0 + (b1 - b0) * i / 3 + 0.06);
  const pyr = new THREE.ConeGeometry(Math.SQRT1_2, 1, 4, 1);
  pyr.rotateY(Math.PI / 4);
  const roof = new THREE.Mesh(pyr, roofMat);
  roof.name = "cortland-house-roof";
  roof.scale.set(a1 - a0 + 0.6, top - eave - 0.2, b1 - b0 + 0.6);
  roof.position.set((a0 + a1) / 2, eave + 0.2 + (top - eave - 0.2) / 2, (b0 + b1) / 2);
  roof.castShadow = roof.receiveShadow = true;
  fr.add(roof);

  const unit = new THREE.BoxGeometry(1, 1, 1);
  let tris = pyr.index.count / 3;
  for (const k of Object.keys(lists)) {
    const list = lists[k];
    if (!list.length) continue;
    const im = new THREE.InstancedMesh(unit, mats[k], list.length);
    list.forEach((m, i) => im.setMatrixAt(i, m));
    im.instanceMatrix.needsUpdate = true;
    im.computeBoundingSphere?.();
    im.name = "cortland-" + k;
    im.castShadow = im.receiveShadow = true;
    fr.add(im);
    tris += list.length * 12;
  }
  g.userData.counts = { triangles: tris, materials: Object.keys(mats).length + 1 };
  return g;
}
