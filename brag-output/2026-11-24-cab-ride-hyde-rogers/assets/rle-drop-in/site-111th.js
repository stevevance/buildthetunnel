// The 111th Street station for the RLE flyover film: a drop-in that adds everything at the station except the guideway
// deck, tracks, parapets and piers (the flyover draws those). A port of the Cab ride's assets/rle-111th.js (version 3,
// its plaza matched by camera to CTA's June 18, 2026 renderings) into the flyover's frame, for a camera 100-500 m away.
// The Agape Center is the flyover's own and is not drawn here.
//
// What it adds, and from which rendering (refs/rle-111th/SOURCES.md):
//   - Two side platforms, 4.4 m wide (inner edges at |z| 3.53, outer at 7.93), 158.5 m (520 ft, the FEIS length) long, ending 14.3 m north of 111th
//     St's centre line (the 2022 drawings' entrances bracket them; assumed ends), "111th" signs; a single canopy over the
//     south 105 m of each (the April 8, 2025 aerial: two canopies, the tracks open between them).
//   - A red elevator tower at the south end of each platform, 17 m north of the street, |z| 10.1 (the 2025 aerial; VIS01
//     shows the east one at the stationhouse's north-east corner).
//   - The east stair: its foot on the walkway beside the Agape Center, rising south to a top landing just north of the
//     tower (beside it, not into it), a short red bridge across to the platform; self-supporting on plate stringers, no
//     posts (VIS01: the enclosure climbs toward the tower, right behind it).
//   - The exit-only auxiliary stairs at the north end: one down from each platform, feet to the north, with red exit
//     enclosures (the 2025 aerial).
//   - The stationhouse on the north side of 111th St, square to the street, its glass front on the north sidewalk facing
//     111th (+x), 17.5 x 22 m, mostly under the deck (VIS01, the January 2026 street view).
//   - The plaza from the stationhouse north to 110th St (VIS02-VIS04B, through solved cameras): the beige walk under the
//     deck's east edge, the hexagonal play court, the dining and red-hexagon courts, planting beds with boulders, the
//     asphalt path with bollards and the lawn with trees east of it, double-headed light poles, the red zigzag screen on
//     the west side, the market court with produce stands and the "Farmers' Market" banner, the 110th Place cul-de-sac,
//     the monolith where the Agape walkway meets the plaza; the walkway between the station and the Agape Center, bike
//     racks, bollards on the north curb, people, a #111 bus on 111th St. Optional: the stopped 8-car train.
// Not drawn (the flyover's imagery has them): 111th St and its sidewalks, the UP tracks, the parking lot south of 111th.
//
// Frame (the flyover's): origin on the RLE centre line at the station's c; x along the line toward its south end, z to the
// right of travel (west), y up. 111th St's centre line crosses at x = 81.5 (STREET_X). rle-111th.js works in local metres
// (x east, z south) with the line curving south of the street; through the platforms it is straight, heading 1.27 degrees
// east of south. So line-relative things (z metres along, u east of the line) go to x = STREET_X + z, z = -u, and the few
// placed in its absolute metres (the stationhouse, the walkway) go through ABS(), a rotation and shift that puts the line
// at the street, (7.95, 0), on (STREET_X, 0). Heights are the flyover's: platform surface dt + 1.40. Nothing random.

export const RLE_111TH_STREET_X = 81.5;
export const RLE_111TH_PLATFORM = [RLE_111TH_STREET_X - 14.33 - 158.5, RLE_111TH_STREET_X - 14.33];    // [-91.3, 67.2]: 520 ft

export function addRle111thStation(group, { THREE, K, dt = 8.6, train = false, vehicles = true, people = true, streetX = RLE_111TH_STREET_X } = {}) {
  const TOR = dt + 0.35, SURF = TOR + 1.05;
  const TC = 2.15, P_EDGE = 3.53, P_W = 4.4, CANOPY_LEN = 105;
  const P_N = streetX - 14.33 - 158.5, P_S = streetX - 14.33, pLen = P_S - P_N, pMid = (P_N + P_S) / 2;
  const M = K.M;
  const LX = (z) => streetX + z, LZ = (u) => -u;     // line-relative (z along, u east) -> flyover
  const YAW = 0.0222, TH = Math.PI / 2 - YAW, cT = Math.cos(TH), sT = Math.sin(TH);
  const OX = streetX - 7.95 * cT, OZ = 7.95 * sT;
  const ABS = (x, z) => [x * cT + z * sT + OX, -x * sT + z * cT + OZ];   // rle-111th.js's absolute metres -> flyover
  const ABS_RY = TH;                                  // add to an absolute yaw

  const parts = new THREE.Group(); parts.name = "rle-111th-drop-in";
  const put = (o, x, y, z, ry = 0) => { o.position.set(x, y, z); o.rotation.y = ry; parts.add(o); return o; };
  const putAbs = (o, x, y, z, ry = 0) => { const [X, Z] = ABS(x, z); return put(o, X, y, Z, ry + ABS_RY); };
  const putL = (o, z, u, y = 0, ry = 0) => put(o, LX(z), y, LZ(u), ry);
  const boxG = (mat, x0, x1, y0, y1, z0, z1) => { const m = new THREE.Mesh(new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0), mat); m.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); return m; };

  // ======== the platforms and canopies ========
  for (const side of [1, -1]) {                       // east (turned PI: its +z points east, -z here), west
    const flip = side > 0, ry = flip ? Math.PI : 0;
    const scr = flip ? [[-pLen / 2 + 1, -pLen / 2 + CANOPY_LEN - 1]] : [[pLen / 2 - CANOPY_LEN + 1, pLen / 2 - 1]];
    const signs = []; for (let x = -pLen / 2 + 12; x < pLen / 2 - 6; x += 24) signs.push(x);
    put(K.platform({ kind: "side", length: pLen, width: P_W, name: "111th", grid: "11100 S | 350 W", screens: scr, signs }), pMid, dt, -side * P_EDGE, ry);
    put(K.canopy({ length: CANOPY_LEN, kind: "single", width: P_W + 0.3, screens: false }), P_S - CANOPY_LEN / 2, SURF, -side * P_EDGE, ry);
  }
  if (train) put(K.train({ cars: 8, number: 7111, dest: "95th / Dan Ryan" }), P_N + 1 + 4 * 14.93, TOR, -TC, Math.PI);   // northbound, east track

  // ======== the red towers and stairs ========
  const towerH = SURF + 4.6;
  putL(K.elevatorTower({ width: 4.4, depth: 4.0, height: towerH, doors: [{ face: "+x", y: 0 }, { face: "-z", y: SURF }] }), -17, 10.1, 0, Math.PI);
  putL(K.elevatorTower({ width: 4.4, depth: 4.0, height: towerH, doors: [{ face: "+x", y: 0 }, { face: "-z", y: SURF }] }), -17, -10.1, 0, 0);
  // the east stair, rising south (VIS01): its foot on the walkway to the north, its top landing just north of the tower
  // (0.1 m clear of its north face at z -19.2), a short bridge from that landing across to the platform; no posts, it
  // hangs on red plate stringers from the bridge at the deck edge
  { const rise = SURF, run = rise * 1.6, LT = 3, zTop = -17 - 2.2 - 0.1 - LT, zFoot = zTop - run;
    putL(K.stairEnclosure({ rise, run, width: 3.2, landingTop: LT, legs: false, stringers: true }), zFoot, 11.2, 0, 0);
    const br = new THREE.Group(); br.add(boxG(M.red, -1.5, 1.5, -0.3, 3.0, -2.6, 2.6)); putL(br, zTop + LT / 2, 9.4, rise, 0); }
  { const xTop = P_N + 12, rise = SURF, run = rise * 1.6;              // the exit-only stairs at the north end, feet north
    for (const side of [1, -1]) put(K.stairEnclosure({ rise, run, width: 3.0, landingTop: 3 }), xTop - run, 0, -side * 9.8, 0);
    for (const side of [1, -1]) put(K.exitEnclosure({ width: 5, depth: 3.4, sign: "Exit only" }), xTop - run - 4.5, 0, -side * 9.8, side < 0 ? Math.PI : 0); }

  // ======== the stationhouse (square to 111th St; its front faces the street) and the Agape walkway ========
  const SH = { x0: 1.0, x1: 18.5, z0: -33, z1: -11, h: 4.8 };
  putAbs(K.stationhouse({ width: SH.x1 - SH.x0, depth: SH.z1 - SH.z0, height: SH.h, brick: "brown", name: "111th", front: { x0: -4.5, x1: 4.5 }, sideGlass: true }), (SH.x0 + SH.x1) / 2, 0, (SH.z0 + SH.z1) / 2);
  putAbs(K.pavers({ width: 5, depth: 25, bands: "none" }), 24.5, 0.02, -23.5);
  putAbs(K.bikeRack({ n: 5 }), 24.6, 0, -16.5, Math.PI / 2);
  for (let x = -6; x < 26; x += 2.4) putAbs(K.bollard(), x, 0, -8.3);
  putAbs(K.trashCan(), 20.5, 0, -9.6);
  plaza();

  // ======== trees, people, the bus ========
  { const spots = [];
    for (let z = -47, i = 0; z > -200; z -= 13, i++) if (z < -110 || z > -92) spots.push({ x: LX(z), z: LZ(22.5 + (i % 3) * 1.7), height: 8.5 + (i % 3), crown: 3.1 + (i % 2) * 0.5, seed: 1 + i, detail: 1 });
    for (const [z, u, i] of [[-86, 12.2, 0], [-91, 11.8, 1], [-129, 12.2, 2], [-151, 11.9, 3]]) spots.push({ x: LX(z), z: LZ(u), height: 7, crown: 2.5, seed: 40 + i, detail: 1 });
    parts.add(K.trees(spots)); }
  if (people) {
    for (const side of [1, -1]) put(K.crowd({ n: 3, width: 40, depth: 2.4, seed: side > 0 ? 3 : 5 }), P_S - 40, SURF, -side * (P_EDGE + 2.0), 0);
    putAbs(K.crowd({ n: 6, width: 22, depth: 2.5, seed: 7, walkers: 0.7 }), 8, 0, -9.3);
    const crowd = (z, u, y, o) => putL(K.crowd(o), z, u, y);
    crowd(-53, 6.5, 0.06, { n: 5, width: 6, depth: 6, seed: 13, walkers: 0.8 });
    crowd(-44, 3.0, 0.05, { n: 3, width: 3, depth: 3, seed: 17, walkers: 0 });
    crowd(-58, 6.8, 0.05, { n: 4, width: 2.4, depth: 26, seed: 9, walkers: 0.9 });
    crowd(-190, 6.0, 0.06, { n: 8, width: 9, depth: 16, seed: 21, walkers: 0.5 });
  }
  if (vehicles) putAbs(K.bus({ route: "111", dest: "111th/King Drive", number: "8111" }), 42, 0, 3.6);

  const baked = K.bake(parts, "rle-111th-drop-in");
  baked.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  group.add(baked);
  return group;

  // ======== the plaza, 111th St to 110th St (rle-111th.js's plaza(), line-relative: z along, u east) ========
  function plaza() {
    const mat = (hex, o = {}) => new THREE.MeshStandardMaterial({ color: hex, roughness: 0.95, ...o });
    const PM = { beige: mat(0xd8c7a3), grey: mat(0x9d9b95), ground: mat(0x55633a), lawn: mat(0x7d984d), rock: mat(0x8e8c87, { flatShading: true }),
      wood: mat(0x9a7350, { roughness: 0.8 }), redPave: mat(0xbf3b30), post: mat(0x2b2d30, { roughness: 0.6, metalness: 0.4 }) };
    const hh = (n) => { const v = Math.sin(n * 12.9898 + 78.233) * 43758.5453; return v - Math.floor(v); };
    const slab = (m, zA, zB, u0, u1, y = 0.05, t = 0.06) => { const o = new THREE.Mesh(new THREE.BoxGeometry(Math.abs(zB - zA), t, u1 - u0), m); o.position.set(LX((zA + zB) / 2), y - t / 2, LZ((u0 + u1) / 2)); parts.add(o); return o; };
    const disc = (m, z, u, r, y, rot = 0, seg = 6) => { const o = new THREE.Mesh(new THREE.CircleGeometry(r, seg), m); o.rotation.set(-Math.PI / 2, 0, rot); o.position.set(LX(z), y, LZ(u)); parts.add(o); return o; };
    const cv = document.createElement("canvas"); cv.width = cv.height = 512; const c = cv.getContext("2d");   // the play court's lines
    c.fillStyle = "#e5d5b3"; c.fillRect(0, 0, 512, 512); c.strokeStyle = "#ffffff"; c.lineWidth = 8;
    const hp = (r) => { c.beginPath(); for (let k = 0; k <= 6; k++) { const a = k * Math.PI / 3; c[k ? "lineTo" : "moveTo"](256 + r * Math.cos(a), 256 + r * Math.sin(a)); } c.stroke(); };
    hp(232); hp(150); hp(58);
    for (let k = 0; k < 6; k++) { const a = k * Math.PI / 3 + Math.PI / 6; c.beginPath(); c.moveTo(256 + 50 * Math.cos(a), 256 + 50 * Math.sin(a)); c.lineTo(256 + 200 * Math.cos(a), 256 + 200 * Math.sin(a)); c.stroke(); }
    const pt = new THREE.CanvasTexture(cv); pt.colorSpace = THREE.SRGBColorSpace; PM.play = new THREE.MeshStandardMaterial({ map: pt, roughness: 0.9 });

    slab(PM.ground, -36, -205, -12, 14.5, 0.02, 0.04);
    slab(PM.beige, -34, -205, 5, 8.5, 0.05, 0.06);
    slab(M.asphalt, -36, -205, 14.5, 19, 0.045, 0.06);
    slab(PM.lawn, -41, -205, 19, 34, 0.03, 0.04);
    slab(PM.beige, -96, -105, 8.5, 14.5, 0.05, 0.06);
    for (const z of [-66, -118, -141, -163]) slab(PM.beige, z, z - 3, -4.5, 5, 0.05, 0.06);
    slab(PM.beige, -179, -205, -9.5, 14.5, 0.055, 0.06);
    slab(M.asphalt, -95, -107, 19, 46, 0.05, 0.06); disc(M.asphalt, -101, 27, 9.5, 0.052, 0, 24);   // 110th Place, its cul-de-sac
    disc(PM.grey, -50, 4.5, 8.2, 0.054, 0.3); disc(PM.play, -53, 6.5, 5.2, 0.065); disc(PM.grey, -43, 1.6, 4.4, 0.056, 0.5); disc(PM.grey, -77, 5.5, 6.6, 0.054, 0.1);
    for (const [dz, du] of [[-2, -1], [1.6, 1.2], [0.4, -3.2], [-3.2, 2.4], [2.9, -1.6], [-0.8, 3.6]]) disc(PM.redPave, -77 + dz, 5.5 + du, 0.95, 0.062);
    const table = (z, u, n = 4, rot = 0) => { const x = LX(z), zz = LZ(u);
      const add = (w, h, d, dx, dy, dz) => { const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), PM.wood); o.position.set(x + dx, dy, zz + dz); o.rotation.y = rot; parts.add(o); };
      add(0.9, 0.05, 0.9, 0, 0.73, 0); add(0.1, 0.7, 0.1, 0, 0.38, 0);
      for (let k = 0; k < n; k++) { const a = rot + k * 2 * Math.PI / n + Math.PI / 4, dx = Math.cos(a) * 0.9, dz = Math.sin(a) * 0.9; add(0.5, 0.45, 0.5, dx, 0.28, dz); add(0.5, 0.5, 0.5, dx * 1.3, 0.55, dz * 1.3); } };
    table(-42.5, 2.6); table(-45.2, 4.9, 4, 0.5); table(-75, 4.2); table(-79.4, 7.2, 4, 0.4);
    table(-190.5, 9.2, 2); table(-196.8, 10.2, 2, 0.6); table(-193.6, 12.4, 2, 0.3);
    const bed = (zA, zB, u0, u1, sd, rot = 0) => putL(K.planter({ width: u1 - u0, depth: Math.abs(zB - zA), curb: 0.12, seed: sd, density: 0.5 }), (zA + zB) / 2, (u0 + u1) / 2, 0, rot + Math.PI / 2);
    [[-36, -45], [-60, -70], [-84, -95], [-106, -117], [-121, -137], [-143, -158]].forEach(([a, b], i) => bed(a, b, 9.0, 14.2, 50 + i, i % 2 ? 0.05 : -0.04));
    [[-38, -62], [-68, -88], [-93, -113], [-120, -138], [-144, -160]].forEach(([a, b], i) => bed(a, b, -10.8, -4.4, 60 + i, i % 2 ? -0.03 : 0.03));
    [[-58.5, -64], [-84.5, -89], [-108, -114], [-123, -136], [-146, -158]].forEach(([a, b], i) => bed(a, b, -3, 4, 70 + i, 0.1));
    [[-40, 9.5], [-41.4, 10.1], [-39.2, 10.8], [-61.5, 9.4], [-63, 9.9], [-65.6, 4.3], [-66.8, 5.0], [-65.2, 3.5], [-88.2, 9.6], [-90, 9.3],
     [-110, 9.5], [-127.5, 9.7], [-129.4, 9.3], [-60.8, 1.6], [-62.2, 2.3], [-150, 9.5], [-71.5, 4.6], [-72.6, 3.8]].forEach(([z, u], i) => {
      const r = 0.42 + hh(i * 7 + 3) * 0.38, o = new THREE.Mesh(new THREE.IcosahedronGeometry(r, 0), PM.rock);
      o.scale.set(1.35, 0.7, 1); o.rotation.y = i * 1.3; o.position.set(LX(z), r * 0.3, LZ(u)); parts.add(o); });
    for (let z = -46; z > -200; z -= 15) for (const r of [0, Math.PI]) putL(K.lightPole({ height: 5.0, arm: 0.75 }), z, 4.3, 0, Math.PI / 2 + r);
    for (let z = -40; z > -204; z -= 4.5) putL(K.bollard(), z, 14.7, 0.05);
    putL(K.monolith({ name: "111th", line2: "Station" }), -38.5, 15.5, 0.05, Math.PI / 2);
    // the red zigzag screen on the west side, 12.5 m west of the centre line
    { const P = 7.0, lo = 2.6, hi = 4.4, u = -12.5, za = -36, zb = -205, pan = [], puv = [], band = [];
      const tri = (arr, uv, A, B, C) => { arr.push(...A, ...B, ...C, ...A, ...C, ...B); if (uv) uv.push(A[3], A[4], B[3], B[4], C[3], C[4], A[3], A[4], C[3], C[4], B[3], B[4]); };
      for (let i = 0; za - (i + 1) * P / 2 >= zb; i++) {
        const z0 = za - i * P / 2, z1 = z0 - P / 2, h0 = i % 2 ? hi : lo, h1 = i % 2 ? lo : hi, x0 = LX(z0), x1 = LX(z1), w0 = LZ(u), w1 = LZ(u), l0 = -z0 / 2, l1 = -z1 / 2;
        const v = (x, y, z, l) => [x, y, z, l, y / 2];
        tri(pan, puv, v(x0, 0, w0, l0), v(x1, 0, w1, l1), v(x1, h1, w1, l1)); tri(pan, puv, v(x0, 0, w0, l0), v(x1, h1, w1, l1), v(x0, h0, w0, l0));
        tri(band, null, [x0, h0 - 1.35, w0], [x1, h1 - 1.35, w1], [x1, h1 - 0.55, w1]); tri(band, null, [x0, h0 - 1.35, w0], [x1, h1 - 0.55, w1], [x0, h0 - 0.55, w0]);
        parts.add(boxG(PM.post, x0 - 0.05, x0 + 0.05, 0, h0, w0 - 0.05, w0 + 0.05));
      }
      const strip = (arr) => { const out = []; for (let k = 0; k < arr.length; k += 5) out.push(arr[k], arr[k + 1], arr[k + 2]); return out; };
      const mk = (pos, uv, m) => { const geo = new THREE.BufferGeometry(); geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
        geo.setAttribute("uv", new THREE.Float32BufferAttribute(uv || new Array(pos.length / 3 * 2).fill(0), 2)); geo.computeVertexNormals(); parts.add(new THREE.Mesh(geo, m)); };
      mk(strip(pan), puv, M.redMesh); mk(band, null, M.red); }
    { const bc = document.createElement("canvas"); bc.width = 1024; bc.height = 256; const b = bc.getContext("2d");   // the market banner
      b.fillStyle = "#f3f0e8"; b.fillRect(0, 0, 1024, 256); b.fillStyle = "#b5322a"; b.font = "bold 150px 'Arial Narrow', Arial, sans-serif"; b.textAlign = "center"; b.textBaseline = "middle"; b.fillText("FARMERS' MARKET", 512, 136, 980);
      const t = new THREE.CanvasTexture(bc); t.colorSpace = THREE.SRGBColorSpace;
      putL(new THREE.Mesh(new THREE.PlaneGeometry(6, 1.5), new THREE.MeshStandardMaterial({ map: t, roughness: 0.85 })), -180, -12.35, 2.3, Math.PI); }
    { const pc = document.createElement("canvas"); pc.width = 256; pc.height = 128; const p = pc.getContext("2d"); p.fillStyle = "#6e4c2f"; p.fillRect(0, 0, 256, 128);   // produce stands
      const cols = ["#d8402c", "#f2a23a", "#f4d03f", "#7cb342", "#3d8b3d", "#8e3b6e", "#e57373", "#c0ca33", "#e8e0c8"];
      for (let i = 0; i < 240; i++) { p.fillStyle = cols[Math.floor(hh(i * 3 + 1) * cols.length)]; p.beginPath(); p.arc(hh(i * 3 + 2) * 256, hh(i * 3 + 3) * 128, 5 + hh(i * 5 + 7) * 6, 0, 7); p.fill(); }
      const t = new THREE.CanvasTexture(pc); t.colorSpace = THREE.SRGBColorSpace; PM.produce = new THREE.MeshStandardMaterial({ map: t, roughness: 0.7 });
      for (const [z, u, r] of [[-197.2, 7.6, 0.6], [-194.2, 8.5, 0.6], [-183.2, 3.8, 0.2], [-185.4, 5.6, 0.2], [-187.4, 1.4, -0.3], [-191.2, 4.0, 0.9]]) {
        const st = new THREE.Group(), add = (geo, m, px, py, pz, rx = 0) => { const o = new THREE.Mesh(geo, m); o.position.set(px, py, pz); o.rotation.x = rx; st.add(o); };
        add(new THREE.BoxGeometry(2.2, 0.75, 1.0), PM.wood, 0, 0.375, 0); add(new THREE.BoxGeometry(2.1, 0.22, 1.0), PM.produce, 0, 0.92, 0.05, -0.45); add(new THREE.BoxGeometry(2.1, 0.7, 0.35), PM.produce, 0, 1.3, -0.48);
        putL(st, z, u, 0.06, r + Math.PI / 2); } }
  }
}
