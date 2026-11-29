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
// Version 4 (2026-11-28, as rle-michigan.js v4, from VIS01 and the January 2026 plan): the stairs are open mesh enclosures
// on plate stringers, no posts, the main stair's foot on the plaza 1.5 m past the tower, bike racks under its low end; the
// stationhouse under the deck (front at z -6.8), dark brick, the tower against its north-west corner (x -26 to -22); the
// "new street" is now the one-way bus road toward Michigan Ave: parallel to the line at z -33 to -39.5, a 20 m curve at
// x -36, then square to Michigan Ave (its asphalt stops at Michigan's west curb), arrows, no centre line, both buses facing
// Michigan; trees, poles, bollards and the pylon moved off it.
// Version 7 (2026-11-28, as rle-michigan.js v7, from Steven's plan sketch): the stationhouse is one brick mass in two parts, A
// on the tracks (x 4.3 to 11.4, z -11.65 to 1.15) and B, a wedge south-east of it whose east wall, with the glass doors and
// the roundel, faces Michigan Ave and runs parallel to it (54.2 degrees to the tracks, OSM); the tower at A's east corner (x
// 11.4 to 15.4); the main stair rises north-west from A's north-west face (foot at x 4.3), 7.1 m clear of the tower; a walk
// from Michigan's sidewalk to the doors; the Roseland sign by the pier south-east of the doors. (v5 and v6 described below.)
// Version 8 (2026-11-28, as rle-michigan.js v8): Michigan Ave where it really is (OSM: centre line at x 37.44, bearing
// 178.47; Nearmap: 13.1 m curb to curb, 66 ft right-of-way), so the plaza's edge, the walk to the doors, the bus road's
// square junction and the bollards meet the imagery's street; the station piers (RLE_MICHIGAN_PIERS) keep the FEIS's 85 ft
// span centred on it: 24.49 and 50.39 either side of Michigan, -1.42 north-west of the house.
//
// Frame (the flyover's): origin on the RLE centre line, 37.44 m north-west of Michigan Avenue's centre line (the station's
// middle in rle-michigan.js too, so its X, Z are the flyover's x, z unchanged); x along the line to the south-east, z to the
// right of travel (south-west, toward the UP), y up. Heights are the flyover's: top of rail dt + 0.35, platform dt + 1.40.
// Nothing random.

export const RLE_MICHIGAN_PLATFORM = [-84, 74.5];     // the platforms' ends (x): fit the flyover's wide deck to these
// v8: the station piers, as rle-michigan.js puts them (x): every 85 ft, the 85 ft span over Michigan Ave centred on its real
// centre line (x 37.44), so 24.49 and 50.39 stand either side of it, off the roadway, and -1.42 north-west of the house
export const RLE_MICHIGAN_PIERS = [-6, -5, -4, -3, -2, -1, 0, 1].map((i) => +(37.44 + 25.908 / 2 + i * 25.908).toFixed(2));

export function addRleMichiganStation(group, { THREE, K, dt = 8.1, train = false, vehicles = true, people = true } = {}) {
  const TOR = dt + 0.35, PLAT = TOR + 1.05;
  const TC = 2.15, EDGE = 3.53, PW = 4.4, DECK_HALF = EDGE + PW + 0.02;
  const MICH_X = 37.44, AX = [0.82599, 0.56367];      // Michigan Ave's crossing (v8: OSM way 1323985095; was 40); the line's heading (OSM way 1524103124)
  const MROW = 10.06, MCURB = 6.55, PIERS = RLE_MICHIGAN_PIERS;   // v8: Michigan's half widths (66 ft right-of-way, 13.1 m curb to curb; Nearmap, March 2026)
  const [P0, P1] = RLE_MICHIGAN_PLATFORM, C0 = -54, C1 = 48;
  const HH = 5.0, RUN_MAIN = 19;                                    // the stationhouse's height; the main stair's run (its top landing stays under the canopy)
  const TOWER_FAR_X = -18, TW = 4.0, TD = 3.6, TH = PLAT + 4.6;
  // v7 (Steven's plan sketch, scaled by the tower, about 0.035 m a pixel): the stationhouse is part A on the tracks, 7.1 m along
  // them (the gap between the tower and the main stair) and 12.8 m across, its north-east face flush with the tower's, and part
  // B south-east of it, whose door wall runs parallel to Michigan Avenue from the tower's south corner to A's south-west line,
  // its middle 15.6 m from Michigan's centre line (5.6 m behind its right-of-way, as sketched)
  const MB = (178.47 - 124.31) * Math.PI / 180;                     // Michigan Ave's angle to the tracks (54.16 degrees): its bearing by the station (OSM way 1323985095) less the line's
  const DM = [Math.cos(MB), Math.sin(MB)], NM = [DM[1], -DM[0]];   // along Michigan Ave (southward) and the door wall's outward normal (east), as [X, Z]
  const AX1 = 11.4, AX0 = AX1 - 7.1, AZ0 = -(DECK_HALF + 0.1 + TD), BZ0 = AZ0 + TD, AZ1 = BZ0 + 9.2;   // A: X 4.3 to 11.4, Z -11.65 to 1.15; BZ0: the tower's back face
  const TOWER_X = AX1 + TW / 2, BW = [AX1 + TW, BZ0], WLEN = (AZ1 - BZ0) / DM[1];   // the tower at A's east corner; the door wall's north end and length (11.35 m)
  const wallX = (Z, o = 0) => BW[0] + o * NM[0] + (Z - BZ0 - o * NM[1]) * DM[0] / DM[1];   // the door wall's line, o m out from it, as X at Z (the tip: X 22.05)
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
  mat("white", { color: 0xf4f4f4 }); mat("brick", { color: 0xc2a292, roughness: 0.9 });   // v4: the bus road's arrows; v6: the angled wing's brick (VIS01, lightened for the deck's shade)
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
  put(K.elevatorTower({ width: TW, depth: TD, height: TH, doors: [{ face: "+z", y: PLAT }] }), TOWER_X, 0, -TZ);   // v6: no plaza-level door (Steven; VIS01 shows none)
  put(K.elevatorTower({ width: TW, depth: TD, height: TH, doors: [{ face: "+z", y: 0 }, { face: "-z", y: PLAT }] }), TOWER_FAR_X, 0, TZ);
  // v4 (VIS01): open perforated-mesh enclosures on red plate stringers, no posts, the mesh a little see-through
  const openMesh = K.M.redMesh.clone(); openMesh.name = "rle-michigan-stairMesh"; openMesh.transparent = true; openMesh.opacity = 0.62; openMesh.depthWrite = false;
  const stair = (lb = 2, run = RUN) => { const g = K.stairEnclosure({ rise: PLAT, run, width: SW, height: 4.2, landingBottom: lb, landingTop: 3, landings: 0, legs: false, stringers: true });
    g.traverse((o) => { if (o.isMesh && o.material === K.M.redMesh) o.material = openMesh; }); return g; };
  const STAIR_FOOT = AX0 - 2;   // v7: its bottom landing (2 m) against A's north-west face, its north-east side about on A's north-east face's line; the main stair,
  put(stair(2, RUN_MAIN), STAIR_FOOT, 0, -SZ, Math.PI);                      // rising north-west to the platform's edge under the canopy (top landing X -16.7 to -19.7)
  put(stair(), TOWER_FAR_X - TW / 2 - 3.5, 0, SZ, Math.PI);       // the far side's (assumed)
  put(stair(5), P1 - 2.5 + RUN, 0, -SZ, Math.PI);                 // the auxiliary stair east of Michigan Ave

  // ======== the stationhouse and the utility building ========
  // v7 (Steven's plan sketch): one brick mass in two parts, A on the tracks and B the wedge whose east wall faces Michigan
  // Avenue; the notch at A's east corner holds the tower (overlapping it 3 cm, so no faces coincide). B's own wall stands 0.25 m
  // behind the door wall, a thin kit stationhouse (glass doors, the "Michigan Avenue Station" band, the roundel by the tower)
  // turned to face Michigan; A's other walls are plain brick, as VIS01 shows them
  { const e = 0.03, g = 0.08, house = [[AX0, AZ0], [AX1 + e, AZ0], [AX1 + e, BZ0 - e], [wallX(BZ0 - e, -0.25), BZ0 - e], [wallX(AZ1, -0.25), AZ1], [AX0, AZ1]];
    const cope = [[AX0 - g, AZ0 - g], [AX1 + g, AZ0 - g], [AX1 + g, BZ0 - g], [wallX(BZ0 - g, g), BZ0 - g], [wallX(AZ1 + g, g), AZ1 + g], [AX0 - g, AZ1 + g]];
    for (const [pts, mm, y0, y1] of [[house, M.brick.m, 0, HH], [cope, K.M.steel, HH, HH + 0.24]]) {   // the light coping, as the kit's (v6)
      const geo = new THREE.ExtrudeGeometry(new THREE.Shape(pts.map(([X, Z]) => new THREE.Vector2(X, -Z))), { depth: y1 - y0, bevelEnabled: false });
      geo.rotateX(-Math.PI / 2); const m = new THREE.Mesh(geo, mm); m.position.y = y0; S.add(m); }
    const KL = WLEN - 0.4, kw = KL / 2, c = [BW[0] + kw * DM[0] - 0.4 * NM[0], BW[1] + kw * DM[1] - 0.4 * NM[1]];   // stops 0.4 m short of the tip
    put(K.stationhouse({ width: KL, depth: 0.8, height: HH, brick: "#c2a292", name: "Michigan Avenue", front: { x0: kw - 8.3, x1: kw - 2.7 } }),
      c[0], 0, c[1], Math.atan2(NM[0], NM[1])); }   // the kit's front (+z) to the east, its +x north to the tower: 5.6 m of glass, 2.7 m short of the tower
  box("utility", -54, -44, 0, 4.2, -14.5, -9.5); box("roofFlat", -54.2, -43.8, 4.2, 4.35, -14.7, -9.3);   // v5: shorter, clear of the stair

  // ======== the ground: plazas, lawn, the new street ========
  const kz = DM[0] / DM[1], mX = (off, Z) => MICH_X + off / DM[1] + Z * kz;   // Michigan Ave's lines as X at Z, off m east of its centre (v8: at its real bearing)
  // ======== the bus road (v4; the January 2026 plan, VIS01) ========
  // One-way toward Michigan Avenue, one 6.5 m lane: it runs beside the plaza parallel to the tracks (curb at Z -33, the
  // bus shelters on it), turns 35.84 degrees on a 20 m curve at X -36, and meets Michigan Avenue square (v8: the real Michigan, 1.53 degrees off east-west).
  // road(u) gives [X, Z, dX, dZ] at u metres from its west end (X -150); roadPt(u, o) is o metres to its right (+ toward the plaza)
  const RZ = -36.25, RHW = 3.25, RCX = -36, RR = 20, RTH = Math.PI / 2 - MB, RE = [Math.cos(RTH), -Math.sin(RTH)];
  const RTL = RR * Math.tan(RTH / 2), RX0 = -150, RL1 = RCX - RTL - RX0, RLA = RR * RTH;
  const sAt = (off) => (MICH_X + off / DM[1] + RZ * kz - RCX) / (RE[0] - RE[1] * kz);   // along the east leg from the corner to a line of Michigan Ave
  const U_ROW = RL1 + RLA + sAt(-MROW) - RTL, U_END = RL1 + RLA + sAt(-MCURB) - RTL;          // Michigan's right-of-way line, its west curb
  const road = (u) => {
    if (u <= RL1) return [RX0 + u, RZ, 1, 0];
    if (u <= RL1 + RLA) { const p = (u - RL1) / RR; return [RCX - RTL + RR * Math.sin(p), RZ - RR + RR * Math.cos(p), Math.cos(p), -Math.sin(p)]; }
    const s = RTL + u - RL1 - RLA; return [RCX + RE[0] * s, RZ + RE[1] * s, RE[0], RE[1]];
  };
  const roadPt = (u, o) => { const [X, Z, dx, dz] = road(u); return [X - dz * o, Z + dx * o]; };
  const roadDir = (u) => { const [, , dx, dz] = road(u); return Math.atan2(-dz, dx); };   // rotation.y that turns +x along the road
  const uAtX = (X) => X - RX0;                                                           // on the straight leg
  const roadUs = (u0, u1) => { const us = []; for (let u = u0; u < u1; u += 2) us.push(u); us.push(u1); return us; };
  const band = (u0, u1, o0, o1) => { const us = roadUs(u0, u1); return [...us.map((u) => roadPt(u, o0)), ...us.reverse().map((u) => roadPt(u, o1))]; };
  const roadDist = (X, Z) => { let d = 1e9; for (let u = 0; u <= U_END; u += 1) { const [x, z] = road(u); d = Math.min(d, Math.hypot(X - x, Z - z)); } return d; };
  const inside = (poly, X, Z) => { let c = false; for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) { const [xi, zi] = poly[i], [xj, zj] = poly[j];
    if ((zi > Z) !== (zj > Z) && X < (xj - xi) * (Z - zi) / (zj - zi) + xi) c = !c; } return c; };
  flat("asphalt", band(0, U_END, -RHW, RHW), 0.012);
  flat("sidewalk", band(0, U_ROW, -RHW - 2, -RHW), 0.022);                                 // its north sidewalk, to Michigan's
  flat("brickPave", band(U_ROW - 6, U_ROW - 2, -RHW, RHW), 0.017);                         // the crosswalk across it by Michigan Ave (VIS01)
  // arrows toward Michigan Avenue in the lane's middle; no centre line
  for (const u of [40, 75, U_END - 28, U_END - 12]) { const [X, Z, dx, dz] = road(u), P = (a, b) => [X + dx * a - dz * b, Z + dz * a + dx * b];
    flat("white", [P(-2.2, -0.15), P(0.6, -0.15), P(0.6, -0.55), P(2.2, 0), P(0.6, 0.55), P(0.6, 0.15), P(-2.2, 0.15)], 0.016); }
  // the plaza west of Michigan Avenue: from the station to the bus road's curb and Michigan's right-of-way
  const PLAZA_W = [[-70, 9], [-70, -8], ...roadUs(uAtX(-66), U_ROW).map((u) => roadPt(u, RHW)), [mX(-MROW, 9), 9]];
  flat("plaza", PLAZA_W, 0.02);
  // v7: the walk from Michigan Avenue's sidewalk to the doors, square to the door wall (VIS01's light walk)
  { const at = (s, o) => [BW[0] + s * DM[0] + o * NM[0], BW[1] + s * DM[1] + o * NM[1]];
    const toRow = (s) => { const [X, Z] = at(s, 0); return -MROW - (X - MICH_X - Z * kz) * DM[1]; };   // metres out to Michigan's right-of-way
    flat("sidewalk", [at(2.3, 0), at(8.6, 0), at(8.6, toRow(8.6)), at(2.3, toRow(2.3))], 0.03); }
  flat("plaza", [[mX(MROW, -18), -18], [86, -18], [86, 12], [mX(MROW, 12), 12]], 0.02);
  flat("grass", [[mX(MROW, -60), -60], [130, -60], [130, -18], [mX(MROW, -18), -18]], 0.01);

  // ======== furniture, the Roseland sign ========
  for (const [X, Z, w, d, sd] of [[-24, -20, 9, 4, 2], [-8, -24, 10, 4, 3], [5, -18.5, 8, 4, 5], [-40, -24, 8, 4, 7], [-30, -14, 6, 2.6, 11], [12.5, -14.9, 4, 2.6, 13]])
    put(K.planter({ width: w, depth: d, seed: sd }), X, 0, Z);
  for (const [X, Z, r] of [[-24, -17.3, 0], [-8, -21.3, 0], [5, -15.8, 0], [-36, -21.3, 0], [-30, -27, Math.PI]]) put(K.bench(), X, 0, Z, r);
  for (let u = uAtX(-62); u < U_ROW - 1; u += 2.6) { const [X, Z] = roadPt(u, RHW + 1.4); put(K.bollard(), X, 0, Z); }   // v4: along the bus road's curb
  for (let Z = roadPt(U_ROW, RHW)[1] + 2; Z < 8; Z += 2.6) { const X = mX(-MROW, Z) - 1.0; if (PIERS.every((p) => Math.hypot(X - p, Z) > 2.2)) put(K.bollard(), X, 0, Z); }   // v8: none against a pier
  put(K.bikeRack({ n: 7 }), STAIR_FOOT - 9, 0, -SZ);              // under the main stair's low end (VIS01)
  for (const X of [-44, -58]) put(K.busShelter({ length: 9, depth: 3.0, height: 3.2 }), X, 0, -30.4, Math.PI);
  for (const u of [uAtX(-60), U_ROW - 24, U_ROW - 10]) { const [X, Z] = roadPt(u, RHW + 0.7); put(K.lightPole({ height: 7 }), X, 0, Z, -Math.PI / 2 + roadDir(u)); }
  { const [X, Z] = roadPt(U_ROW - 9, RHW + 3); put(K.pylon({ name: "Michigan Ave" }), X, 0, Z); }   // v4: at the plaza's corner
  box("stone", 24.3, 24.7, 0, 1.3, 3.2, 6.8);   // v7: by the pier south-east of the doors (the stair now crosses its old place)
  { const rs = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 1.2), M.roseland.m); rs.position.set(24.72, 0.7, 5); rs.rotation.y = Math.PI / 2; S.add(rs); }

  // ======== trees, people, buses ========
  const T = [];
  for (let Z = -82; Z <= 20; Z += 11) if (Math.abs(Z) > 11) T.push({ x: mX(11.5, Z), z: Z, height: 9, crown: 3.0 });
  for (let Z = -86; Z <= -44; Z += 11) T.push({ x: mX(-11.5, Z), z: Z, height: 9, crown: 3.0 });
  for (const [X, Z] of [[80, -40], [95, -55], [110, -30], [70, -62], [102, -14], [-80, 18], [-50, 20], [-20, 22], [10, 21], [36, 19], [-100, -30], [-120, -20]])
    T.push({ x: X, z: Z, height: 10, crown: 3.4 });
  const TT = T.map((t, i) => ({ ...t, seed: i + 3, detail: 1 })).filter((t) => roadDist(t.x, t.z) > RHW + 2.5);   // v4: none on the bus road
  // tree grates for the trees on paving (2026-11-28; v4: and on the west plaza)
  { const gg = new THREE.BoxGeometry(1.5, 0.065, 1.5), gm = new THREE.MeshStandardMaterial({ color: 0x3b3b3a, roughness: 0.9 }); gm.name = "treeGrate";
    for (const t of TT) if ((t.z > -18 && t.z < 12 && t.x > mX(MROW, t.z) && t.x < 86) || inside(PLAZA_W, t.x, t.z)) put(new THREE.Mesh(gg, gm), t.x, 0.0325, t.z); }
  put(K.trees(TT), 0, 0, 0);
  if (people) {
    put(K.crowd({ n: 28, width: 60, depth: 12, seed: 4, walkers: 0.6 }), -22, 0, -22);
    put(K.crowd({ n: 8, width: 18, depth: 6, seed: 8, walkers: 0.6 }), 60, 0, -14);
    put(K.crowd({ n: 6, width: 7, depth: 3, seed: 9, walkers: 0.6 }), BW[0] + 5.5 * DM[0] + 3.2 * NM[0], 0, BW[1] + 5.5 * DM[1] + 3.2 * NM[1], Math.atan2(NM[0], NM[1]));   // v7: at the doors
    put(K.crowd({ n: 10, width: 90, depth: 1.6, seed: 5 }), -8, PLAT, -EDGE - 2.4);
    put(K.crowd({ n: 6, width: 70, depth: 1.6, seed: 6 }), -8, PLAT, EDGE + 2.4);
  }
  if (vehicles) {
    // v4: the bus road is one-way toward Michigan Avenue: one bus at the shelters, one on the leg to Michigan
    put(K.bus({ route: "119", dest: "119 Michigan", number: "1844" }), -51, 0, RZ + 1.2, 0);
    { const u = U_END - 20, [X, Z] = road(u); put(K.bus({ route: "115", dest: "115 Pullman", number: "1902" }), X, 0, Z, roadDir(u)); }
  }

  const baked = K.bake(S, "rle-michigan-drop-in");
  baked.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  group.add(baked);
  return group;
}
