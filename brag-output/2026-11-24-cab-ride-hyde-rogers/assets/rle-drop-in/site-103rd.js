// The 103rd Street station for the RLE flyover film: a drop-in that adds everything at the station except the guideway
// deck, tracks, parapets and piers (the flyover draws those). A port of the Cab ride's assets/rle-103rd.js (version 3,
// matched camera by camera to CTA's renderings) into the flyover's frame, for a camera 100-500 m away.
//
// What it adds, and from which rendering (as rle-103rd.js has them; refs/rle-103rd/SOURCES.md):
//   - Two side platforms (kit platform, 4.4 m wide, inner edges at |z| 3.53, outer at 7.93), 158.5 m (520 ft, the FEIS length) long
//     from 83.25 m north of 103rd St to 75.25 m south of it (CTA's April 8, 2025 aerial's 128 m, stretched 15.25 m each end), "103rd" signs, windscreens; a single canopy over
//     each, 63.5 m north to 38 m south.
//   - North of 103rd, on each side: a red elevator tower at the platform's north end, and a red stair whose foot (a red
//     lobby) is 54 m north of the street, rising south toward the street to land 30 m north of it, over the stationhouse's
//     west half (the 2025 aerial: the near stair's low end at the left, by its lobby, its top toward 103rd; VIS02, VIS04).
//   - South of 103rd, on each side: a red exit-only enclosure 24-33 m south of the street and a stair rising south from it,
//     away from the street, to the platform (the 2025 aerial, VIS04); a red tower at the east platform's south end (VIS03).
//   - The main stationhouse north of 103rd (dark brick, its glass front facing the north plaza, 23.5 m north of the street;
//     the aerial, the 2025 stationhouse view, VIS02), on the east (-z) side under the deck.
//   - The plazas (pavers from Eggleston's east curb to the screen, 10.2 m clear of the street's centre line each way),
//     planters, bollards, "WASHINGTON HEIGHTS" seat blocks, bike racks, a Divvy dock, the roundel pylon, the monolith,
//     light poles, two bus shelters on 103rd, the red sawtooth screen toward the railroad (VIS01-VIS04), trees, people,
//     the #103 bus (VIS01). Optional: the stopped 8-car train at the west platform (VIS01).
// Not drawn (the flyover's imagery has them): W 103rd St, S Eggleston Ave, the sidewalks, the Union Pacific tracks.
//
// Frame (the flyover's): origin on the RLE centre line over 103rd St's centre line; x along the line toward its south end,
// z to the right of travel (west), y up from the ground. rle-103rd.js's frame is u east, v south, so x = v, z = -u (the
// inner group S is turned PI/2). Heights are the flyover's: top of rail dt + 0.35, platform surface dt + 1.40 (flat; the
// Cab ride's model follows the 2022 profile instead).
//
// Assumed (as in rle-103rd.js): platform length and ends, canopy extent, the towers', stairs' and stationhouse's sizes,
// the plaza layout and furniture. Nothing random.

export const RLE_103RD_PLATFORM = [-83.25, 75.25];         // the platforms' ends (x): fit the flyover's wide deck to these

export function addRle103rdStation(group, { THREE, K, dt = 8.8, train = false, vehicles = true, people = true } = {}) {
  const TOR = dt + 0.35, SURF = TOR + 1.05;          // top of rail, the platforms' surface
  const TC = 2.15, EDGE = 3.53, PW = 4.4, DECKW = 2 * (EDGE + PW) + 0.04;
  const [P_N, P_S] = RLE_103RD_PLATFORM;
  const ST = { u0: -13.9, u1: -1.5, v0: -38, v1: -23.5, h: 4.4 };   // the stationhouse (u east, v south)
  const EGG = [-19.8, -11.6];                         // S Eggleston Ave's curbs (u)
  const GRID = "400 W | 10300 S";

  const parts = new THREE.Group(); parts.name = "rle-103rd-drop-in";
  const S = new THREE.Group(); S.rotation.y = Math.PI / 2; parts.add(S);   // rle-103rd.js's frame: (u, v) -> (x, z) = (v, -u)
  const put = (o, u, y, v, ry = 0) => { o.position.set(u, y, v); o.rotation.y = ry; S.add(o); return o; };
  const ALONG_W = -Math.PI / 2, ALONG_E = Math.PI / 2, SIDES = [-1, 1];
  const side = (s) => (s < 0 ? ALONG_W : ALONG_E);   // a part whose +z faces outward on side s (u)

  // ---- the module's own geometry (the stairs' skirts, the screen), a material at a time ----
  const canvas = (w, h, draw) => { const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d"), w, h); return c; };
  const sawtooth = canvas(256, 128, (x, w, h) => {   // 8 m of the red screen, 3.6 m tall: sawtooth top, mesh
    x.clearRect(0, 0, w, h);
    x.fillStyle = "rgba(201,42,48,0.62)";
    for (let i = 0; i < 2; i++) { x.beginPath(); x.moveTo(i * 128, h); x.lineTo(i * 128, 40); x.lineTo(i * 128 + 128, 6); x.lineTo(i * 128 + 128, h); x.fill(); }
    x.fillStyle = "rgba(160,24,30,0.85)";
    for (let i = 0; i < 2; i++) { x.beginPath(); x.moveTo(i * 128 + 64, h); x.lineTo(i * 128 + 128, 6); x.lineTo(i * 128 + 128, h); x.fill(); }
  });
  const st = new THREE.CanvasTexture(sawtooth); st.colorSpace = THREE.SRGBColorSpace; st.wrapS = st.wrapT = THREE.RepeatWrapping;
  const M = { screen: new THREE.MeshStandardMaterial({ map: st, transparent: true, alphaTest: 0.2, side: THREE.DoubleSide, roughness: 0.85 }), red: K.M.red };
  const B = {};
  const quad = (k, a, b, c, d, ua = [0, 0], ub = [1, 0], uc = [1, 1], ud = [0, 1]) => {
    const q = B[k] || (B[k] = { p: [], uv: [] });
    q.p.push(...a, ...b, ...c, ...a, ...c, ...d); q.uv.push(...ua, ...ub, ...uc, ...ua, ...uc, ...ud);
  };
  const STAIR_W = 4.0, SU = DECKW / 2 + STAIR_W / 2 - 0.55;   // stair centre lines, tucked 0.55 m under the deck's edge
  // the stairs' red skirts: each flight's underside and sides clad in solid red, 1.4 m deep, and the top landing's
  const skirt = (uc, foot, run, rise) => {
    const w = STAIR_W / 2 + 0.03, d = 1.4, y = (t) => rise * t - 0.36;
    for (const sg of [-1, 1]) quad("red", [uc + sg * w, Math.max(0, y(0) - d), foot], [uc + sg * w, y(1) - d, foot + run], [uc + sg * w, y(1), foot + run], [uc + sg * w, Math.max(0.05, y(0)), foot],
      [0, 0], [run / 2, 0], [run / 2, 0.7], [0, 0.7]);
    quad("red", [uc - w, y(1) - d, foot + run], [uc + w, y(1) - d, foot + run], [uc + w, Math.max(0, y(0) - d), foot], [uc - w, Math.max(0, y(0) - d), foot], [0, 0], [2, 0], [2, run / 2], [0, run / 2]);
    for (const sg of [-1, 1]) quad("red", [uc + sg * w, rise - 0.36 - d, foot + run], [uc + sg * w, rise - 0.36 - d, foot + run + 3.5], [uc + sg * w, rise - 0.3, foot + run + 3.5], [uc + sg * w, rise - 0.3, foot + run],
      [0, 0], [1.75, 0], [1.75, 0.7], [0, 0.7]);
    quad("red", [uc - w, rise - 0.36 - d, foot + run], [uc + w, rise - 0.36 - d, foot + run], [uc + w, rise - 0.36 - d, foot + run + 3.5], [uc - w, rise - 0.36 - d, foot + run + 3.5]);
  };

  // ======== the side platforms and canopies ========
  const pm = (P_N + P_S) / 2, C_N = -63.5, C_S = 38;
  for (const s of SIDES) {
    put(K.platform({ kind: "side", length: P_S - P_N, width: PW, name: "103rd", screens: [[-30, -18], [8, 20]], grid: GRID }), s * EDGE, dt, pm, side(s));
    put(K.canopy({ length: C_S - C_N, kind: "single", width: PW + 0.3, clear: 3.9, pitch: 0.35 }), s * EDGE, SURF, (C_N + C_S) / 2, side(s));
  }
  if (train) put(K.train({ cars: 8, number: 7121, dest: "130th" }), -TC, TOR, -4, ALONG_W);   // southbound, west track

  // ======== the stationhouse (north of 103rd) and the north towers and stairs ========
  put(K.stationhouse({ width: ST.u1 - ST.u0, depth: ST.v1 - ST.v0, height: ST.h, brick: "dark", name: "103rd Street",
    front: { x0: -2.6, x1: 2.85 } }), (ST.u0 + ST.u1) / 2, 0, (ST.v0 + ST.v1) / 2, 0);
  for (const s of SIDES) {
    const tv = P_N + 4;                               // the elevator tower at the platform's north end
    put(K.elevatorTower({ width: 4.0, depth: 3.6, height: SURF + 4.6, doors: [{ face: "+x", y: 0 }, { face: "-z", y: SURF }] }), s * (DECKW / 2 + 1.5), 0, tv, side(s));
    const foot = -54, run = 24, rise = SURF - 0.02;   // the stair: a red lobby at its foot, the flight rising south
    put(K.elevatorTower({ width: 6.0, depth: 5.0, height: 6.0, glass: false, doors: [{ face: "+z", y: 0 }] }), s * (SU + 0.4), 0, foot - 3, side(s));
    put(K.stairEnclosure({ rise, run, width: STAIR_W, height: 4.2, landingBottom: 0.1, landingTop: 3.5, legs: false, landings: 0 }), s * SU, 0, foot, ALONG_W);
    skirt(s * SU, foot, run, rise);
  }
  // ======== the exit-only auxiliary entrance (south of 103rd) ========
  for (const s of SIDES) {
    const ev = 28.5;
    put(K.exitEnclosure({ width: 4.8, depth: 9.0, height: 4.4, turnstiles: 3, sign: "Stop! No entry" }), s * SU, 0, ev, Math.PI);
    const foot = ev + 4.5, run = 18, rise = SURF - 0.02;
    put(K.stairEnclosure({ rise, run, width: STAIR_W, height: 4.2, landingBottom: 0.1, landingTop: 3.5, legs: false, landings: 0 }), s * SU, 0, foot, ALONG_W);
    skirt(s * SU, foot, run, rise);
  }
  put(K.elevatorTower({ width: 4.0, depth: 3.6, height: SURF + 4.6, doors: [{ face: "-x", y: 0 }, { face: "-z", y: SURF }] }), DECKW / 2 + 1.5, 0, P_S - 2, ALONG_E);

  // ======== the plazas and their furniture ========
  const plazaU0 = EGG[1] + 0.1, plazaU1 = 14.2;
  const pav = (v0, v1) => put(K.pavers({ width: plazaU1 - plazaU0, depth: v1 - v0, bandEvery: 7, bandWidth: 1.2, bands: "z" }), (plazaU0 + plazaU1) / 2, 0.0, (v0 + v1) / 2);
  pav(-78, -10.2); pav(10.2, 60);
  for (const [u, v, w, d, sd] of [[-6.5, -13.8, 8, 3.4, 1], [9.5, -15, 6, 3.6, 2], [-6.8, 13.6, 7.5, 3.4, 3], [10.2, 14.5, 6.5, 3.6, 4], [10.5, 44, 5, 2.6, 5]])
    put(K.planter({ width: w, depth: d, seed: sd }), u, 0, v);
  for (let u = plazaU0 + 0.6; u <= 13.6; u += 1.7) { if (Math.abs(u) < 2) continue; put(K.bollard(), u, 0, -10.9); put(K.bollard(), u, 0, 10.9); }
  for (let v = -20; v <= -13; v += 1.6) put(K.bollard(), 5.4, 0, v);
  put(K.seatBlock({ text: "WASHINGTON HEIGHTS", length: 4.6 }), 0.6, 0, -19.4);
  put(K.seatBlock({ text: "WASHINGTON HEIGHTS", length: 3.4 }), -4.5, 0, 26, Math.PI / 2);
  put(K.bench(), 4.4, 0, -25, Math.PI); put(K.trashCan(), 3.2, 0, -27);
  put(K.bikeRack({ n: 8 }), 11.8, 0, -24, ALONG_W);
  put(K.divvyDock({ n: 10 }), 6.0, 0, 51.5, ALONG_W);
  put(K.bikeRack({ n: 6 }), -9.6, 0, 34, ALONG_W);
  put(K.pylon({ name: "103rd" }), 2.6, 0, -25);
  put(K.monolith({ name: "103rd", line2: "Station" }), 6.2, 0, 41);
  for (const [u, v] of [[-10.6, -16], [9.8, -31], [-10.6, -40], [-9.6, 17], [9.6, 23], [-9.6, 40], [9.6, 42]]) put(K.lightPole(), u, 0, v, u < 0 ? 0 : Math.PI);
  put(K.busShelter(), -27, 0, -9.0); put(K.busShelter(), -27, 0, 9.0, Math.PI);
  for (const [v0, v1] of [[-78, -11], [11, 60]])
    quad("screen", [14.6, 0, v0], [14.6, 0, v1], [14.6, 3.6, v1], [14.6, 3.6, v0], [0, 0], [(v1 - v0) / 8, 0], [(v1 - v0) / 8, 1], [0, 1]);

  // ======== trees, people, the bus ========
  const T = [];
  for (let v = -78, i = 0; v <= 56; v += 11, i++) if (v < -12 || v > 50) T.push({ u: EGG[0] - 1.6, v, height: 8.5 + (i % 3), crown: 2.8 + (i % 2) * 0.6, seed: 10 + i });
  for (const [u, v, i] of [[-24, -30, 2], [-10.6, 52, 3], [12.6, -40, 4], [12.6, 36, 5], [-30, -14, 6], [-31, 14, 7], [30, -16, 8], [-24, 60, 9], [-36, -40, 11]])
    T.push({ u, v, height: 8 + (i % 3) * 1.2, crown: 2.6 + (i % 2) * 0.7, seed: 40 + i });
  put(K.trees(T.map(({ u, v, ...t }) => ({ x: u, z: v, detail: 1, ...t }))), 0, 0, 0);
  // tree grates (2026-11-28: no tree stands on bare paving): Eggleston's street trees in its west sidewalk, the plazas' on the pavers
  { const gg = new THREE.BoxGeometry(1.5, 0.065, 1.5), gm = new THREE.MeshStandardMaterial({ color: 0x3b3b3a, roughness: 0.9 }); gm.name = "treeGrate";
    for (const t of T) if ((t.u > EGG[0] - 3.2 && t.u < EGG[0]) || (t.u > plazaU0 && t.u < plazaU1 && Math.abs(t.v) > 10.2)) put(new THREE.Mesh(gg, gm), t.u, 0.0325, t.v); }
  if (people) {
    for (const s of SIDES) put(K.crowd({ n: 10, width: 80, depth: 2.6, seed: s > 0 ? 11 : 12, walkers: 0.3 }), s * (EDGE + 2.0), SURF, -14, side(s));
    put(K.crowd({ n: 12, width: 16, depth: 9, seed: 21, walkers: 0.6 }), 0, 0, -16);
    put(K.crowd({ n: 8, width: 18, depth: 20, seed: 22, walkers: 0.6 }), 2, 0, 30);
    put(K.crowd({ n: 4, width: 4, depth: 1.4, seed: 23, walkers: 0 }), -27, 0, -10.4);
  }
  if (vehicles) put(K.bus({ route: "103", dest: "103rd ST", number: "7900" }), -16, 0, 2.6, 0);   // eastbound, crossing Eggleston (VIS01)

  // ======== the meshes ========
  for (const [k, q] of Object.entries(B)) {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(q.p, 3));
    geo.setAttribute("uv", new THREE.Float32BufferAttribute(q.uv, 2));
    geo.computeVertexNormals();
    S.add(new THREE.Mesh(geo, M[k]));
  }
  const baked = K.bake(parts, "rle-103rd-drop-in");
  baked.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  group.add(baked);
  return group;
}
