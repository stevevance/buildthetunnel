// The Michigan Avenue station (116th St) for the RLE flyover film: a drop-in that adds everything at the station except the
// guideway deck, tracks, parapets and piers (the flyover draws those). A port of the Cab ride's assets/rle-michigan.js
// (version 3, matched by camera to CTA's renderings) into the flyover's frame, for a camera 100-500 m away.
//
// What it adds, and from which rendering (refs/rle-michigan/SOURCES.md):
//   - Two side platforms, 4.4 m wide (inner edges at |z| 3.53, outer at 7.93), 158.5 m (520 ft, the FEIS length) long,
//     x -84 to 74.5 (161+28 to 166+48), so the auxiliary stair lands at their south-east end, and ONE double canopy
//     over both platforms and both tracks, x -54 to 48, 4.2 m clear (VIS02, the April 8, 2025 aerial).
//   - The red elevator towers, one per platform, at the stationhouse (x -22 on the plaza side, -18 on the far side), the
//     tall centre tower of the 2025 aerial and VIS01.
//   - The main stair: its foot beside the near tower, rising north-west (VIS01, the 2025 aerial, the March 2026 board);
//     the far side's stair the same way (assumed); the auxiliary stair east of Michigan Avenue, its foot at x 70, rising
//     north-west to the platforms' south-east end (the 2025 aerial's left-hand stair, seen from the north-east).
//   - The stationhouse under the guideway, x -26 to -5 (21 m), grey-brown brick, glass front facing the plaza (-z)
//     (VIS01, VIS02, the 2025 stationhouse view); the small utility building north-west of it.
//   - The plaza (pale concrete, diagonal red-brick bands) between the station and the new street along its north side,
//     and the plaza piece east of Michigan Avenue with the lawn beyond it (the January 2026 plan and aerial); the new
//     street itself (10 m, not built yet, so not in the imagery); planters, benches, bollards, the bike racks under the
//     main stair, the two bus shelters on the new street, light poles, the roundel pylon, the "Roseland" sign, trees,
//     people, two CTA buses. Optional: the stopped 8-car train at the far platform.
// Not drawn (the flyover's imagery has it): Michigan Avenue and its sidewalks.
//
// Frame (the flyover's): origin on the RLE centre line, 40 m north-west of Michigan Avenue's centre line (the station's
// middle in rle-michigan.js too, so its X, Z are the flyover's x, z unchanged); x along the line to the south-east, z to the
// right of travel (south-west, toward the UP), y up. Heights are the flyover's: top of rail dt + 0.35, platform dt + 1.40.
// Nothing random.

export const RLE_MICHIGAN_PLATFORM = [-84, 74.5];     // the platforms' ends (x): fit the flyover's wide deck to these

export function addRleMichiganStation(group, { THREE, K, dt = 8.1, train = false, vehicles = true, people = true } = {}) {
  const TOR = dt + 0.35, PLAT = TOR + 1.05;
  const TC = 2.15, EDGE = 3.53, PW = 4.4, DECK_HALF = EDGE + PW + 0.02;
  const MICH_X = 40, AX = [0.82599, 0.56367];         // Michigan Ave's crossing; the line's heading (OSM way 1524103124)
  const [P0, P1] = RLE_MICHIGAN_PLATFORM, C0 = -54, C1 = 48;
  const H0 = -26, H1 = -5, HD = 7.5, HH = 5.0;
  const TOWER_X = -22, TOWER_FAR_X = -18, TW = 4.0, TD = 3.6, TH = PLAT + 4.6;
  const SW = 3.2, RUN = 20;

  const S = new THREE.Group(); S.name = "rle-michigan-drop-in";
  const put = (o, X, y, Z, ry = 0) => { o.position.set(X, y, Z); o.rotation.y = ry; S.add(o); return o; };

  // ---- the site's own textures and materials ----
  const hash = (i) => { const s = Math.sin(i * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
  const tex = (w, h, draw, repeat = true) => {
    const cv = document.createElement("canvas"); cv.width = w; cv.height = h; draw(cv.getContext("2d"), w, h);
    const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
    if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping;
    return t;
  };
  const speckle = (c, w, h, n, a, seed) => { for (let i = 0; i < n; i++) { c.fillStyle = hash(seed + i * 3) > 0.5 ? `rgba(255,255,255,${a})` : `rgba(0,0,0,${a})`; c.fillRect(hash(seed + i * 3 + 1) * w, hash(seed + i * 3 + 2) * h, 2, 2); } };
  const plazaTex = tex(512, 512, (c, w, h) => {      // 16 m: pale concrete slabs with diagonal red-brick bands (VIS01)
    c.fillStyle = "#cfccc6"; c.fillRect(0, 0, w, h); speckle(c, w, h, 2500, 0.05, 7);
    c.strokeStyle = "rgba(0,0,0,0.10)"; c.lineWidth = 1.5;
    for (let x = 0; x <= w; x += 64) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, h); c.stroke(); }
    for (let y = 0; y <= h; y += 128) { c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke(); }
    c.save(); c.beginPath(); c.rect(0, 0, w, h); c.clip();
    for (let k = -1; k <= 1; k++) { const x0 = k * w + 120; c.fillStyle = "#9c4a38"; c.beginPath(); c.moveTo(x0, h); c.lineTo(x0 + 36, h); c.lineTo(x0 + 36 + w, 0); c.lineTo(x0 + w, 0); c.fill(); }
    c.restore();
  });
  const grassTex = tex(256, 256, (c, w, h) => {
    c.fillStyle = "#6f8f45"; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 3000; i++) { c.fillStyle = hash(i) > 0.5 ? "rgba(40,70,20,0.18)" : "rgba(170,190,90,0.15)"; c.fillRect(hash(i + 7) * w, hash(i + 13) * h, 2, 3); }
  });
  const roselandTex = tex(512, 256, (c, w, h) => {
    c.fillStyle = "#77777a"; c.fillRect(0, 0, w, h);
    c.fillStyle = "#f2f2f2"; c.font = "bold 66px Helvetica, Arial, sans-serif"; c.textBaseline = "top"; c.fillText("ROSELAND", 30, 30);
    c.font = "22px Helvetica, Arial, sans-serif"; c.fillStyle = "#dcdcdc";
    ["Originally settled by Dutch immigrants,", "Roseland got its name from the residents'", "tidy flower gardens."].forEach((s, i) => c.fillText(s, 30, 120 + i * 30));
  }, false);
  const M = {};
  const mat = (k, o, tile = 1) => { M[k] = { m: new THREE.MeshStandardMaterial({ roughness: 0.85, metalness: 0, ...o }), tile }; };
  mat("plaza", { map: plazaTex }, 16); mat("grass", { map: grassTex }, 6);
  mat("asphalt", { color: 0x4a4b4d }); mat("sidewalk", { color: 0xc4c1bb }); mat("brickPave", { color: 0x9a4636 });
  mat("yellow", { color: 0xe9b824 }); mat("stone", { color: 0x6f6f72, roughness: 0.8 });
  mat("utility", { color: 0xcfd0cf }); mat("roofFlat", { color: 0x8d8f91, roughness: 0.9 }); mat("roseland", { map: roselandTex });
  const box = (k, x0, x1, y0, y1, z0, z1) => { const m = new THREE.Mesh(new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0), M[k].m); m.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); S.add(m); return m; };
  const flat = (k, pts, y) => {                       // a flat polygon [[X, Z], ...] at height y, UVs in metres
    const geo = new THREE.ShapeGeometry(new THREE.Shape(pts.map(([X, Z]) => new THREE.Vector2(X, -Z)))); geo.rotateX(-Math.PI / 2);
    const p = geo.attributes.position, uv = geo.attributes.uv, t = M[k].tile;
    for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) / t, -p.getZ(i) / t);
    const m = new THREE.Mesh(geo, M[k].m); m.position.y = y; S.add(m); return m;
  };

  // ======== platforms and the double canopy ========
  const plat = { kind: "side", length: P1 - P0, width: PW, name: "Michigan Ave", grid: "100 E | 11600 S", benches: [-50, -30, -8, 14, 36], signs: [-55, -20, 20, 45] };
  put(K.platform(plat), (P0 + P1) / 2, dt, -EDGE, Math.PI);   // the near (northbound) platform, north-east (-z)
  put(K.platform(plat), (P0 + P1) / 2, dt, EDGE);             // the far (southbound) platform
  put(K.canopy({ length: C1 - C0, kind: "double", z0: -DECK_HALF + 0.05, z1: DECK_HALF - 0.05, columns: [-DECK_HALF + 0.55, DECK_HALF - 0.55], clear: 4.2, pitch: 0, bay: 10 }), (C0 + C1) / 2, PLAT, 0);
  if (train) put(K.train({ cars: 8, number: 7101, dest: "130th" }), (P0 + P1) / 2, TOR, TC);

  // ======== towers and stairs ========
  const TZ = DECK_HALF + TD / 2 + 0.1, SZ = DECK_HALF + SW / 2 + 0.15;
  put(K.elevatorTower({ width: TW, depth: TD, height: TH, doors: [{ face: "-z", y: 0 }, { face: "+z", y: PLAT }] }), TOWER_X, 0, -TZ);
  put(K.elevatorTower({ width: TW, depth: TD, height: TH, doors: [{ face: "+z", y: 0 }, { face: "-z", y: PLAT }] }), TOWER_FAR_X, 0, TZ);
  const stair = (lb = 2) => K.stairEnclosure({ rise: PLAT, run: RUN, width: SW, height: 4.2, landingBottom: lb, landingTop: 3, landings: 0, legs: false });
  put(stair(), TOWER_X - TW / 2 - 2.5, 0, -SZ, Math.PI);          // the main stair, rising north-west
  put(stair(), TOWER_FAR_X - TW / 2 - 2.5, 0, SZ, Math.PI);       // the far side's (assumed)
  put(stair(5), P1 - 2.5 + RUN, 0, -SZ, Math.PI);                 // the auxiliary stair east of Michigan Ave

  // ======== the stationhouse and the utility building ========
  const HX = (H0 + H1) / 2;
  put(K.stationhouse({ width: H1 - H0, depth: 2 * HD, height: HH, brick: "#7a706a", name: "Michigan Avenue", front: { x0: -(-10 - HX), x1: -(-18.5 - HX) } }), HX, 0, 0, Math.PI);
  box("utility", -54, -42, 0, 4.2, -14.5, -9.5); box("roofFlat", -54.2, -41.8, 4.2, 4.35, -14.7, -9.3);

  // ======== the ground: plazas, lawn, the new street ========
  const kz = AX[1] / AX[0], mX = (off, Z) => MICH_X + off / AX[0] + Z * kz;   // Michigan Ave's lines (20 m ROW) as X at Z
  flat("plaza", [[-66, -33], [mX(-10, -33), -33], [mX(-10, 9), 9], [-70, 9], [-70, -8]], 0.02);
  flat("plaza", [[mX(10, -18), -18], [86, -18], [86, 12], [mX(10, 12), 12]], 0.02);
  flat("grass", [[mX(10, -60), -60], [130, -60], [130, -18], [mX(10, -18), -18]], 0.01);
  flat("asphalt", [[mX(-10, -43), -43], [mX(-10, -33), -33], [-150, -33], [-150, -43]], 0.012);
  flat("sidewalk", [[mX(-10, -33), -33], [mX(-10, -31), -31], [-150, -31], [-150, -33]], 0.022);
  flat("sidewalk", [[mX(-10, -45), -45], [mX(-10, -43), -43], [-150, -43], [-150, -45]], 0.022);   // its north sidewalk (2026-11-28: the crosswalk at X -2 to 2 ended in nothing)
  for (let X = -140; X < -5; X += 8) flat("yellow", [[X, -38.1], [X + 4, -38.1], [X + 4, -37.9], [X, -37.9]], 0.016);
  flat("brickPave", [[-2, -33], [2, -33], [2, -43], [-2, -43]], 0.017);

  // ======== furniture, the Roseland sign ========
  for (const [X, Z, w, d, sd] of [[-24, -20, 9, 4, 2], [-8, -24, 10, 4, 3], [8, -18, 8, 4, 5], [-40, -24, 8, 4, 7], [-30, -14, 6, 2.6, 11], [14, -13.5, 6, 2.6, 13]])
    put(K.planter({ width: w, depth: d, seed: sd }), X, 0, Z);
  for (const [X, Z, r] of [[-24, -17.3, 0], [-8, -21.3, 0], [8, -15.3, 0], [-36, -21.3, 0], [-30, -27, Math.PI]]) put(K.bench(), X, 0, Z, r);
  for (let X = -62; X < mX(-10, -32) - 1; X += 2.6) put(K.bollard(), X, 0, -31.6);
  for (let Z = -29; Z < 8; Z += 2.6) put(K.bollard(), mX(-10, Z) - 1.0, 0, Z);
  put(K.bikeRack({ n: 8 }), -34, 0, -SZ);
  for (const X of [-44, -58]) put(K.busShelter({ length: 9, depth: 3.0, height: 3.2 }), X, 0, -30.4, Math.PI);
  for (const X of [-60, -30, 0]) put(K.lightPole({ height: 7 }), X, 0, -32.6, -Math.PI / 2);
  put(K.pylon({ name: "Michigan Ave" }), 14, 0, -27);
  box("stone", -2.2, -1.8, 0, 1.3, -13.8, -10.2);
  { const rs = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 1.2), M.roseland.m); rs.position.set(-1.78, 0.7, -12); rs.rotation.y = Math.PI / 2; S.add(rs); }

  // ======== trees, people, buses ========
  const T = [];
  for (let Z = -82; Z <= 20; Z += 11) if (Math.abs(Z) > 11) T.push({ x: mX(11.5, Z), z: Z, height: 9, crown: 3.0 });
  for (let Z = -86; Z <= -44; Z += 11) T.push({ x: mX(-11.5, Z), z: Z, height: 9, crown: 3.0 });
  for (const [X, Z] of [[80, -40], [95, -55], [110, -30], [70, -62], [102, -14], [-80, 18], [-50, 20], [-20, 22], [10, 21], [40, 19], [-100, -30], [-120, -20]])
    T.push({ x: X, z: Z, height: 10, crown: 3.4 });
  // a tree grate for the street tree on the east plaza (2026-11-28: no tree stands on bare paving)
  { const gg = new THREE.BoxGeometry(1.5, 0.065, 1.5), gm = new THREE.MeshStandardMaterial({ color: 0x3b3b3a, roughness: 0.9 }); gm.name = "treeGrate";
    for (const t of T) if (t.z > -18 && t.z < 12 && t.x > mX(10, t.z) && t.x < 86) put(new THREE.Mesh(gg, gm), t.x, 0.0325, t.z); }
  put(K.trees(T.map((t, i) => ({ ...t, seed: i + 3, detail: 1 }))), 0, 0, 0);
  if (people) {
    put(K.crowd({ n: 30, width: 70, depth: 12, seed: 4, walkers: 0.6 }), -18, 0, -22);
    put(K.crowd({ n: 8, width: 18, depth: 6, seed: 8, walkers: 0.6 }), 60, 0, -14);
    put(K.crowd({ n: 10, width: 90, depth: 1.6, seed: 5 }), -8, PLAT, -EDGE - 2.4);
    put(K.crowd({ n: 6, width: 70, depth: 1.6, seed: 6 }), -8, PLAT, EDGE + 2.4);
  }
  if (vehicles) {
    put(K.bus({ route: "119", dest: "119 Michigan", number: "1844" }), -48, 0, -35.8, Math.PI);
    put(K.bus({ route: "115", dest: "115 Pullman", number: "1902" }), -6, 0, -40.4, Math.PI);
  }

  const baked = K.bake(S, "rle-michigan-drop-in");
  baked.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  group.add(baked);
  return group;
}
