/*
 * O'Hare International Airport, Terminal 3 (American Airlines and others): the headhouse along the upper (departures)
 * and lower roadways, the Rotunda Building (#6) and the Central ATAC block where it meets Terminal 2, and Concourses
 * G, H, K and L with the L stinger (gates L20-L28), as they stand in 2026. Made for Chicago Cityscape's Real-Time
 * Development Map; standalone, not in the film. Each gate in OSM (G, H, K and L) gets one apron-drive jet bridge,
 * retracted: a fixed link and rotunda against the concourse, the tunnel swung back along the wall, the cab parked.
 *
 * Terminal 3 ends at the Rotunda's west side, where Terminal 2 (Building #4) and Concourse E/F begin (the
 * ohare-terminal-2 and ohare-global-terminal models). NOT DRAWN: aircraft, the apron, taxiways and paving, the main
 * parking garage, the Terminal 5 parking garage, the ATS people mover and its stations, the roadway viaducts (the upper
 * departures roadway and its canopy), the control towers (Tower 910 and the ramp towers on the concourses), cargo and
 * hangar areas, surface parking lots, people and cars.
 *
 * Coordinates: local metres, x east, y up, z south, about OHARE_TERMINAL_3_CENTRE; correct for any origin.
 * y = 0 is the curb grade at the departures frontage: the upper-level roadway deck in front of the headhouse,
 * 202.9 m NAVD88 (2022 DSM 202.84-203.01 across the deck). The lower (arrivals) roadway is at y -5.1 (197.8 m) and the
 * apron at y -3.7 (199.2 m), so the buildings stand from y -5.3 (landside) or -3.9 (airside), 0.2 m into the ground.
 *
 * MEASURED
 *   - Footprints: OSM, simplified to 0.3 m: Terminal 3 (Building #8) relation 20666734, Rotunda (Building #6) way
 *     163500134, Central ATAC 682380605, Concourse G 163500107, Hall of Flags 163500109, H/K Link 682076017,
 *     Concourse H 163500108, Concourse K 163500110, Concourse L 682076016, Concourse L Stinger 675104517. Gates: OSM
 *     aeroway=gate nodes G1A-G21, H1A-H18, K1-K20, L1A-L28 (the gates OSM shows as built).
 *   - Heights: 2022 Cook County LiDAR, ISGS DSM on a 6 m grid inside the footprints (median, not peak) minus the DTM
 *     (model-library/ohare-terminal-3/refs/lidar-grid.csv, lidar-heights.png): concourse roofs 207.6-208.1 m (y 4.7-5.2) with a
 *     raised centre spine to about 211.4 (y 8.5); L stinger connector 208.5 (y 5.6) and its gate block 211.2 (y 8.3);
 *     headhouse outer bays 211.3 (y 8.4) and its ridge 216.0 (y 13.1), about 14 m wide; Hall of Flags 211.0 (y 8.1)
 *     with a spine to 215.5; H/K Link 211.3 (y 8.4) and the high hall at the H/K junction to 219.5 (y 16.6); Rotunda
 *     ring 213-214.8 (y 10.1-11.9) round a lower centre (y about 9); Central ATAC 215.4 (y 12.5).
 *   - Ground: departures deck 202.9, lower roadway 197.4-198.1, apron 199.0-199.3 (DTM).
 * FROM PHOTOS (model-library/ohare-terminal-3/ohare-terminal-3.md)
 *   - Concourse spines are glazed barrel vaults over a clerestory (the Concourse H photo); walls are light metal panel
 *     over a continuous ribbon of hold-room glazing, dark below at ramp level (the apron photo).
 * ASSUMED
 *   - Spine, ridge and hall plan positions and widths (read off the LiDAR heightmap, +-3 m); the clerestory height
 *     (1.6 m), vault rise and the glazed crown strip; the landside headhouse wall as full-height curtain wall.
 *   - Glazing band y 0.9-3.9 (the concourse level about 4.3 m above the apron); jet bridges: floor at y 0.6, tunnel
 *     18 m long, 2.8 m wide, swung 55 degrees back toward the wall; rotunda 2 m radius, 5.5 m out; cab 3.5 m.
 *   - Rooftop units and flat-roof skylights: placed on a regular rhythm, not surveyed.
 *   - The 2022 DSM reads ground along a strip of the headhouse's apron side near Concourse L (x 0-60, z -170 to -60);
 *     the 2018 DEM is bare earth there too. Drawn roofed, to the OSM footprint (not verified).
 *
 * Sources: model-library/ohare-terminal-3/ohare-terminal-3.md. Counts are on the group as userData.counts (and in
 * model-library/ohare-terminal-3/stills/ohare-terminal-3.json): 14,985 triangles (230 instances: 81 jet bridges in two
 * InstancedMeshes, and 68 rooftop units and roof skylights), 9 materials, 2 canvas textures (512 and 256 px).
 * Lint: `node tools/scene-lint.mjs --query devmap-models=ohare-terminal-3 --station ohare-terminal-3`.
 */
export const OHARE_TERMINAL_3_CENTRE = [-87.9000, 41.9760];
// [west, south, east, north]: the footprints and gates plus 25 m (the jet bridges)
export const OHARE_TERMINAL_3_BBOX = /*BBOX*/;
// The departures curb (y = 0), NAVD88 metres
export const OHARE_TERMINAL_3_CURB_NAVD88 = 202.9;

/*DATA*/
const APRON = -3.7, LANDSIDE = -5.1, FLOOR = 0.6;
// Roof heights (y) per part; no two the same (no shared roof planes where footprints overlap)
const ROOF = { headhouse: 8.5, rotunda: 9.0, atac: 12.5, g: 4.8, hof: 8.1, hkLink: 8.4, h: 5.2, k: 5.0, l: 4.7, stinger: 5.6 };
const BASE = { headhouse: LANDSIDE - 0.2, rotunda: LANDSIDE - 0.2, atac: LANDSIDE - 0.2 };
// Raised centre spines (glazed barrel vaults over a clerestory): [part, x0, z0, x1, z1, width, crown y]
const SPINES = [
  ['g', -270, 84, -270, 316, 8, 8.4],
  ['h', -36, 158, -36, 336, 8, 8.6],
  ['k', 48, 98, 262, 178, 8, 8.5],
  ['l', 86, -146, 276, -102, 8, 8.3],
  ['hof', -86, -18, -47, 58, 8, 11.8],
  ['headhouse', -208, -6, 44, -178, 14, 13.1],
];
// The L stinger's gate block (y 8.3) and the H/K junction hall (to y 16.6)
const BLOCKS = [{ part: 'stinger', ring: [163, -306, 318, -304, 318, -284, 163, -284], top: 8.3 }];
const HALL = { ring: [-27, 80, 30, 99, -26, 143], eave: 12.6, apex: 16.6 };
const ROT = { x: -268, z: 46, rOut: 27.5, rIn: 17, ring: 11.4, dome: 12.6 };

const toPairs = (a) => { const r = []; for (let i = 0; i < a.length; i += 2) r.push([a[i], a[i + 1]]); return r; };
const area = (r) => { let s = 0; for (let i = 0; i < r.length; i++) { const [x0, z0] = r[i], [x1, z1] = r[(i + 1) % r.length]; s += x0 * z1 - x1 * z0; } return s / 2; };
// Rings turned so that (-dz, dx) of each edge points outward
const outward = (r) => (area(r) > 0 ? r.slice().reverse() : r);
const inside = ([x, z], r) => { let c = false; for (let i = 0, j = r.length - 1; i < r.length; j = i++) { const [x1, z1] = r[i], [x2, z2] = r[j]; if ((z1 > z) !== (z2 > z) && x < (x2 - x1) * (z - z1) / (z2 - z1) + x1) c = !c; } return c; };
// An outward ring moved d metres inward (mitred, the mitre capped at 3d)
const inset = (r, d) => r.map((p, i) => {
  const a = r[(i + r.length - 1) % r.length], b = r[(i + 1) % r.length];
  const n = (q0, q1) => { const L = Math.hypot(q1[0] - q0[0], q1[1] - q0[1]) || 1; return [-(q1[1] - q0[1]) / L, (q1[0] - q0[0]) / L]; };
  const n1 = n(a, p), n2 = n(p, b), k = Math.min(3, 1 / Math.max(0.17, (1 + n1[0] * n2[0] + n1[1] * n2[1]) / 2));
  return [p[0] - d * k * (n1[0] + n2[0]) / 2, p[1] - d * k * (n1[1] + n2[1]) / 2];
});
// A deterministic hash in [0, 1) (no Math.random)
const hash = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };

function shift(origin) {
  const [lon0, lat0] = origin;
  const k = 111320 * Math.cos(lat0 * Math.PI / 180);
  return [(OHARE_TERMINAL_3_CENTRE[0] - lon0) * k, (lat0 - OHARE_TERMINAL_3_CENTRE[1]) * 111070];
}

function canvasTexture(THREE, w, h, draw) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  return t;
}

export function buildOhareTerminal3({ THREE, origin = OHARE_TERMINAL_3_CENTRE, jetBridges = true } = {}) {
  const group = new THREE.Group();
  group.name = 'ohare-terminal-3';
  const [ox, oz] = shift(origin);
  /*
   * The Development Map's ground is y = 0 and the apron sits 3.7 m below the departures deck, so the group is
   * lifted to put the apron (APRON = -3.7) on the map's ground; the landside roadway parts dip 1.4 m under it.
   */
  group.position.set(ox, -APRON, oz);

  // ---- Materials (matte: roughness >= 0.5, metalness <= 0.2) ----
  // Concourse wall: 12 m wide x 12 m tall, from y -5.2: dark ramp level, a light sill, the hold-room glazing band
  // (y 0.9-3.9) with mullions every 1.5 m, light metal panel above with seams every 1.5 m.
  const wallTex = canvasTexture(THREE, 512, 512, (g, w, h) => {
    const Y = (y) => h - ((y + 5.2) / 12) * h;
    g.fillStyle = '#d9d6cf'; g.fillRect(0, 0, w, h);
    g.fillStyle = '#5d5a55'; g.fillRect(0, Y(0.4), w, Y(-5.2) - Y(0.4));
    g.fillStyle = '#4a4844'; for (let i = 0; i < 8; i++) g.fillRect(i * 64 + 8, Y(-1.2), 40, Y(-3.6) - Y(-1.2));
    g.fillStyle = '#c4c1ba'; g.fillRect(0, Y(0.9), w, Y(0.4) - Y(0.9));
    g.fillStyle = '#3e5566'; g.fillRect(0, Y(3.9), w, Y(0.9) - Y(3.9));
    g.fillStyle = 'rgba(160,190,210,0.35)'; g.fillRect(0, Y(3.9), w, (Y(0.9) - Y(3.9)) * 0.35);
    g.fillStyle = '#2b3036'; for (let i = 0; i < 8; i++) g.fillRect(i * 64, Y(3.9), 4, Y(0.9) - Y(3.9));
    g.fillStyle = '#bdb9b1'; for (let i = 0; i < 8; i++) g.fillRect(i * 64 + 30, 0, 2, Y(3.9));
    g.fillStyle = '#b5b1a9'; g.fillRect(0, Y(4.1), w, Y(3.9) - Y(4.1));
  });
  wallTex.wrapS = THREE.RepeatWrapping; wallTex.wrapT = THREE.ClampToEdgeWrapping;
  // Curtain wall: 6 m x 7.2 m tile, mullions every 1.5 m, transoms every 1.8 m
  const glassTex = canvasTexture(THREE, 256, 256, (g, w, h) => {
    const grd = g.createLinearGradient(0, 0, 0, h); grd.addColorStop(0, '#5f7f95'); grd.addColorStop(1, '#3c566a');
    g.fillStyle = grd; g.fillRect(0, 0, w, h);
    g.fillStyle = '#2a2f35'; for (let i = 0; i < 4; i++) g.fillRect(i * 64, 0, 4, h);
    g.fillStyle = '#4a5157'; for (let j = 0; j < 4; j++) g.fillRect(0, j * 64, w, 3);
  });
  glassTex.wrapS = glassTex.wrapT = THREE.RepeatWrapping;
  const M = {
    wall: new THREE.MeshStandardMaterial({ name: 'ord3-wall', map: wallTex, roughness: 0.8, metalness: 0.1, side: THREE.DoubleSide }),
    curtain: new THREE.MeshStandardMaterial({ name: 'ord3-curtain', map: glassTex, roughness: 0.5, metalness: 0.2, side: THREE.DoubleSide }),
    roof: new THREE.MeshStandardMaterial({ name: 'ord3-roof', color: 0xc9cbc8, roughness: 0.95, metalness: 0.0 }),
    vault: new THREE.MeshStandardMaterial({ name: 'ord3-vault', color: 0xe6e7e4, roughness: 0.6, metalness: 0.2, side: THREE.DoubleSide }),
    skylight: new THREE.MeshStandardMaterial({ name: 'ord3-skylight', color: 0x7f9fb3, roughness: 0.5, metalness: 0.2, side: THREE.DoubleSide }),
    rotunda: new THREE.MeshStandardMaterial({ name: 'ord3-rotunda', color: 0xb9b5ac, roughness: 0.8, metalness: 0.1, side: THREE.DoubleSide }),
    equip: new THREE.MeshStandardMaterial({ name: 'ord3-equipment', color: 0x9a9c9b, roughness: 0.7, metalness: 0.2 }),
    bridge: new THREE.MeshStandardMaterial({ name: 'ord3-jetbridge', color: 0xd4d6d6, roughness: 0.6, metalness: 0.2 }),
    bridgeDark: new THREE.MeshStandardMaterial({ name: 'ord3-jetbridge-dark', color: 0x3b3f44, roughness: 0.7, metalness: 0.2 }),
  };

  // ---- Merged static geometry, one buffer per material ----
  const B = {};
  const buf = (k) => (B[k] ||= { p: [], uv: [] });
  const tri = (k, a, b, c, ua = [0, 0], ub = [0, 0], uc = [0, 0]) => { const o = buf(k); o.p.push(...a, ...b, ...c); o.uv.push(...ua, ...ub, ...uc); };
  const quad = (k, a, b, c, d, ua, ub, uc, ud) => { tri(k, a, b, c, ua, ub, uc); tri(k, a, c, d, ua, uc, ud); };
  // Walls round an outward ring from y0 to y1; uvs in metres (wall: 12 m tile from y -5.2; curtain: 6 x 7.2 m)
  const wallUV = (k, s, y) => (k === 'wall' ? [s / 12, (y + 5.2) / 12] : k === 'curtain' ? [s / 6, y / 7.2] : [s / 10, y / 10]);
  function walls(r, y0, y1, pick) {
    let s = 0;
    for (let i = 0; i < r.length; i++) {
      const [ax, az] = r[i], [bx, bz] = r[(i + 1) % r.length], L = Math.hypot(bx - ax, bz - az);
      const k = typeof pick === 'function' ? pick(ax, az, bx, bz) : pick;
      quad(k, [ax, y0, az], [bx, y0, bz], [bx, y1, bz], [ax, y1, az], wallUV(k, s, y0), wallUV(k, s + L, y0), wallUV(k, s + L, y1), wallUV(k, s, y1));
      s += L;
    }
  }
  // A flat cap (with holes) at y, facing up
  function cap(k, r, y, holes = []) {
    const faces = THREE.ShapeUtils.triangulateShape(r.map(([x, z]) => new THREE.Vector2(x, z)), holes.map((h) => h.map(([x, z]) => new THREE.Vector2(x, z))));
    const pts = r.concat(...holes);
    for (const [a, b, c] of faces) {
      const A = pts[a], Bp = pts[b], C = pts[c];
      const up = (Bp[1] - A[1]) * (C[0] - A[0]) - (Bp[0] - A[0]) * (C[1] - A[1]) > 0;
      const P = (q) => [q[0], y, q[1]], U = (q) => [q[0] / 10, q[1] / 10];
      if (up) tri(k, P(A), P(Bp), P(C), U(A), U(Bp), U(C)); else tri(k, P(A), P(C), P(Bp), U(A), U(C), U(Bp));
    }
  }

  // ---- The buildings: walls from the ground to the measured roof, flat roofs ----
  const R = {};
  for (const part of Object.keys(RINGS)) R[part] = outward(toPairs(RINGS[part]));
  for (const [part, r] of Object.entries(R)) {
    const y0 = BASE[part] ?? APRON - 0.2, y1 = ROOF[part];
    const pick = part === 'headhouse'
      // the landside (north-west) face of the headhouse is curtain wall; the rest panel
      ? (ax, az, bx, bz) => { const L = Math.hypot(bx - ax, bz - az) || 1; return (-(bz - az) / L) * -0.57 + ((bx - ax) / L) * -0.82 > 0.6 ? 'curtain' : 'wall'; }
      : part === 'rotunda' ? 'rotunda' : 'wall';
    // walls 0.15 m inside the roof's edge, so neighbours sharing an OSM edge keep their walls 0.3 m apart
    walls(inset(r, 0.15), y0, y1, pick);
    cap('roof', r, y1);
  }
  // The L stinger's gate block (inset 0.5 m from the stinger's walls)
  for (const b of BLOCKS) { const r = outward(toPairs(b.ring)); walls(r, ROOF[b.part] - 0.3, b.top, 'wall'); cap('roof', r, b.top); }

  // ---- Spines: a 1.6 m glazed clerestory, then a barrel vault with a glazed crown ----
  const SEG = 8;
  for (const [part, x0, z0, x1, z1, w, crown] of SPINES) {
    const yb = ROOF[part] - 0.3, yw = ROOF[part] + 1.6, L = Math.hypot(x1 - x0, z1 - z0);
    const tx = (x1 - x0) / L, tz = (z1 - z0) / L, nx = -tz, nz = tx, hw = w / 2;
    const at = (t, s, y) => [x0 + tx * t + nx * s, y, z0 + tz * t + nz * s];
    walls(outward([[x0 + nx * hw, z0 + nz * hw], [x1 + nx * hw, z1 + nz * hw], [x1 - nx * hw, z1 - nz * hw], [x0 - nx * hw, z0 - nz * hw]]), yb, yw, 'curtain');
    const prof = []; for (let i = 0; i <= SEG; i++) { const a = Math.PI * i / SEG; prof.push([hw * Math.cos(a), yw + (crown - yw) * Math.sin(a)]); }
    for (let i = 0; i < SEG; i++) {
      const [s0, y0] = prof[i], [s1, y1] = prof[i + 1], k = i === 3 || i === 4 ? 'skylight' : 'vault';
      quad(k, at(0, s0, y0), at(L, s0, y0), at(L, s1, y1), at(0, s1, y1), [0, 0], [L / 10, 0], [L / 10, 1], [0, 1]);
      tri('vault', at(0, 0, yw), at(0, s0, y0), at(0, s1, y1)); tri('vault', at(L, 0, yw), at(L, s1, y1), at(L, s0, y0));
    }
  }

  // ---- The H/K junction hall: a clerestory triangle under a three-sided pyramid roof ----
  {
    const r = outward(toPairs(HALL.ring));
    walls(r, ROOF.hkLink - 0.3, HALL.eave, 'curtain');
    const c = [r.reduce((s, p) => s + p[0], 0) / r.length, r.reduce((s, p) => s + p[1], 0) / r.length];
    for (let i = 0; i < r.length; i++) {
      const a = r[i], b = r[(i + 1) % r.length];
      tri('vault', [a[0], HALL.eave, a[1]], [b[0], HALL.eave, b[1]], [c[0], HALL.apex, c[1]]);
    }
  }

  // ---- The Rotunda: a raised ring roof round a lower centre and its glazed dome ----
  {
    const circ = (rad, n = 48) => { const r = []; for (let i = 0; i < n; i++) { const a = 2 * Math.PI * i / n; r.push([ROT.x + rad * Math.cos(a), ROT.z + rad * Math.sin(a)]); } return r; };
    const outer = outward(circ(ROT.rOut)), inner = outward(circ(ROT.rIn));
    walls(outer, ROOF.rotunda - 0.3, ROT.ring, 'rotunda');
    walls(inner.slice().reverse(), ROOF.rotunda - 0.3, ROT.ring, 'curtain');
    cap('roof', outer, ROT.ring, [inner.slice().reverse()]);
    const rd = ROT.rIn - 1.5, ny = 4, n = 32;
    for (let j = 0; j < ny; j++) for (let i = 0; i < n; i++) {
      const p = (jj, ii) => { const b = (Math.PI / 2) * jj / ny, a = 2 * Math.PI * ii / n, rr = rd * Math.cos(b); return [ROT.x + rr * Math.cos(a), ROOF.rotunda - 0.3 + (ROT.dome - ROOF.rotunda + 0.3) * Math.sin(b), ROT.z + rr * Math.sin(a)]; };
      quad('skylight', p(j, i), p(j, i + 1), p(j + 1, i + 1), p(j + 1, i), [0, 0], [1, 0], [1, 1], [0, 1]);
    }
  }

  for (const [k, o] of Object.entries(B)) {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(o.p, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(o.uv, 2));
    g.computeVertexNormals();
    const mesh = new THREE.Mesh(g, M[k]); mesh.name = `ord3-${k}`; group.add(mesh);
  }

  // ---- Instanced parts ----
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), v = new THREE.Vector3(), sc = new THREE.Vector3(1, 1, 1);
  function instanced(name, geom, mat, list) {
    if (!list.length) return;
    const im = new THREE.InstancedMesh(geom, mat, list.length); im.name = name;
    list.forEach((mx, i) => im.setMatrixAt(i, mx)); im.instanceMatrix.needsUpdate = true; group.add(im);
  }
  // Rooftop units beside the spines, every 26 m, alternating sides; flat-roof skylights beside the headhouse ridge
  const units = [], lights = [];
  SPINES.forEach(([part, x0, z0, x1, z1, w], si) => {
    const L = Math.hypot(x1 - x0, z1 - z0), tx = (x1 - x0) / L, tz = (z1 - z0) / L, nx = -tz, nz = tx, r = R[part];
    for (let t = 13, i = 0; t < L - 8; t += 26, i++) {
      const side = i % 2 ? 1 : -1, off = side * (w / 2 + 4 + 3 * hash(si * 50 + i));
      const p = [x0 + tx * t + nx * off, z0 + tz * t + nz * off];
      if (!inside(p, r)) continue;
      q.setFromAxisAngle(v.set(0, 1, 0), Math.atan2(-tz, tx));
      units.push(new THREE.Matrix4().compose(new THREE.Vector3(p[0], ROOF[part] - 0.2, p[1]), q.clone(), new THREE.Vector3(1 + 0.5 * hash(si * 50 + i + 7), 1, 1)));
    }
    if (part === 'headhouse') for (let t = 8; t < L - 6; t += 12) for (const s of [-16.5, 16.5]) {
      const p = [x0 + tx * t + nx * s, z0 + tz * t + nz * s];
      if (!inside(p, r)) continue;
      q.setFromAxisAngle(v.set(0, 1, 0), Math.atan2(-tz, tx));
      lights.push(new THREE.Matrix4().compose(new THREE.Vector3(p[0], ROOF.headhouse - 0.2, p[1]), q.clone(), sc));
    }
  });
  const unitGeo = new THREE.BoxGeometry(5, 2.2, 3); unitGeo.translate(0, 1.1, 0);
  instanced('ord3-rooftop-units', unitGeo, M.equip, units);
  const lightGeo = new THREE.BoxGeometry(6, 0.9, 3); lightGeo.translate(0, 0.45, 0);
  instanced('ord3-roof-skylights', lightGeo, M.skylight, lights);

  // Jet bridges: one per gate, on the nearest long concourse wall, retracted
  if (jetBridges) {
    const bodyParts = [], darkParts = [];
    const box = (list, sx, sy, sz, x, y, z, rot = 0) => { const g = new THREE.BoxGeometry(sx, sy, sz); g.rotateY(rot); g.translate(x, y, z); list.push(g); };
    const cyl = (list, r, h, x, y, z) => { const g = new THREE.CylinderGeometry(r, r, h, 12); g.translate(x, y, z); list.push(g); };
    // local frame: x out from the wall, z along it, y up from the concourse floor (y = FLOOR)
    const A = 55 * Math.PI / 180, TL = 18, rx = 5.5;
    const ex = rx + Math.cos(A) * TL, ez = Math.sin(A) * TL, drop = FLOOR - APRON;
    box(bodyParts, rx + 0.3, 3.0, 2.6, (rx + 0.3) / 2 - 0.4, 1.5, 0);       // fixed link, 0.4 m into the wall
    cyl(bodyParts, 2.0, 3.4, rx, 1.6, 0);                                       // rotunda
    box(bodyParts, TL, 3.0, 2.8, rx + Math.cos(A) * TL / 2, 1.5, Math.sin(A) * TL / 2, -A); // tunnel
    box(darkParts, 3.6, 3.3, 3.8, ex + Math.cos(A) * 1.6, 1.55, ez + Math.sin(A) * 1.6, -A); // cab
    cyl(darkParts, 0.35, drop, rx, -drop / 2, 0);                               // rotunda column
    const wx = rx + Math.cos(A) * TL * 0.72, wz = Math.sin(A) * TL * 0.72;
    box(darkParts, 0.7, drop, 0.7, wx, -drop / 2, wz);                          // drive column
    box(darkParts, 1.2, 1.0, 3.4, wx, -drop + 0.5, wz, -A);                    // wheel bogie
    const merge = (list) => {
      const pos = [], nor = [], uv = [];
      for (const g0 of list) { const g = g0.toNonIndexed(); pos.push(...g.attributes.position.array); nor.push(...g.attributes.normal.array); uv.push(...g.attributes.uv.array); }
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
      return g;
    };
    const CONC = ['g', 'h', 'k', 'l', 'stinger', 'hkLink', 'hof', 'headhouse', 'rotunda'];
    const mats = [];
    for (const [ref, gx, gz] of GATES) {
      let best = null;
      for (const part of CONC) {
        const r = R[part];
        for (let i = 0; i < r.length; i++) {
          const [ax, az] = r[i], [bx, bz] = r[(i + 1) % r.length], dx = bx - ax, dz = bz - az, L2 = dx * dx + dz * dz;
          if (L2 < 64) continue; // walls shorter than 8 m (jogs) don't take a bridge
          const t = Math.max(0.1, Math.min(0.9, ((gx - ax) * dx + (gz - az) * dz) / L2));
          const fx = ax + t * dx, fz = az + t * dz, d = Math.hypot(gx - fx, gz - fz);
          // the foot must be on an outside wall, not inside another part
          if (!best || d < best.d) {
            const L = Math.sqrt(L2), nx = -dz / L, nz = dx / L;
            const out = [fx + nx * 1.5, fz + nz * 1.5];
            if (CONC.some((p) => p !== part && inside(out, R[p]))) continue;
            best = { d, fx, fz, nx, nz };
          }
        }
      }
      if (!best || best.d > 60) continue;
      const X = new THREE.Vector3(best.nx, 0, best.nz), Y = new THREE.Vector3(0, 1, 0), Z = new THREE.Vector3().crossVectors(X, Y);
      const mx = new THREE.Matrix4().makeBasis(X, Y, Z); mx.setPosition(best.fx, FLOOR, best.fz);
      mats.push(mx);
    }
    instanced('ord3-jet-bridges', merge(bodyParts), M.bridge, mats);
    instanced('ord3-jet-bridge-cabs', merge(darkParts), M.bridgeDark, mats);
  }

  // ---- Counts ----
  let triangles = 0, instances = 0; const used = new Set();
  group.traverse((o) => { if (!o.isMesh) return; const n = o.isInstancedMesh ? o.count : 1; if (o.isInstancedMesh) instances += o.count; triangles += n * (o.geometry.index ? o.geometry.index.count : o.geometry.attributes.position.count) / 3; used.add(o.material.name); });
  const bridges = group.getObjectByName('ord3-jet-bridges');
  group.userData.counts = { triangles: Math.round(triangles), materials: used.size, instances, jetBridges: bridges ? bridges.count : 0 };
  return group;
}

// The footprint that clears the city layer's buildings and trees: the drawn buildings' outer rings
export function ohareTerminal3Site(origin = OHARE_TERMINAL_3_CENTRE) {
  return ohareTerminal3BuildingFootprints(origin, { jetBridges: false });
}

// Flat closed rings [x, z, x, z, ...] about origin (first point repeated last): every building drawn, and with
// jetBridges the small OSM buildings at the gates (rotundas, stairs, ramp rooms) that the jet bridges stand in for.
export function ohareTerminal3BuildingFootprints(origin = OHARE_TERMINAL_3_CENTRE, { jetBridges = true } = {}) {
  const [ox, oz] = shift(origin);
  const rings = Object.values(RINGS).map(toPairs);
  if (jetBridges) rings.push(...SMALL.map(toPairs));
  return rings.map((r) => [...r, r[0]].flatMap(([x, z]) => [x + ox, z + oz]));
}
