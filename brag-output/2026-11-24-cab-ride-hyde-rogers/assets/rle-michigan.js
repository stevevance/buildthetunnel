// Michigan Avenue station (116th Street) on the CTA Red Line Extension, as the CTA and its design-builder (Walsh-VINCI
// Transit Community Partners) show it in their renderings of June 18, 2026 (published on transitchicago.com/rle/renderings
// in the fall of 2026), built from the shared RLE parts kit (rle-kit.js) and sized from CTA's 2022 Final EIS plan-and-
// profile drawings. Not built yet: the CTA broke ground on the RLE in April 2026 and plans to open it in 2030. A standalone
// model, for fun and for sharing as glTF; it is not part of the CrossTowner network or the cab-ride film.
//
// What it draws (kit parts unless noted "own"):
//   - The elevated guideway, two tracks 3.96 m apart, on the northeast side of the Union Pacific's Villa Grove Subdivision,
//     from 200 m northwest of the station's middle to 190 m southeast of it, cut off square: a 9.2 m box girder on single
//     round columns for the approaches, and a 15.9 m station deck on heavier hammerhead piers, every 85 ft (25.9 m), with
//     the 85 ft span centred on Michigan Avenue.
//   - Two side platforms, 158.5 m (520 ft) long and 4.2 m wide, and one double canopy over both platforms and both tracks (102 m).
//   - The red elevator towers (one per platform) and red stair enclosures: the main stair beside the near tower rising to
//     the northwest, the auxiliary stair east of Michigan Avenue rising to the platforms' southeast end, and the far
//     side's stair (assumed).
//   - The stationhouse under the guideway, west of Michigan Avenue: 21 m long (v3), grey-brown brick, glass front facing the
//     plaza with "Michigan Avenue Station" and the roundel.
//   - Own: the plaza between the station and the new street on its north side (pale concrete with diagonal red-brick bands),
//     the "Roseland" sign, a short piece of Michigan Avenue (red bus lanes, brick crosswalks) and of the new street, the
//     lawn east of Michigan Avenue, the utility building, the blue roundel on the deck's fascia.
//   - Kit furniture and life: planters, benches, bollards, bike racks under the main stair, two bus shelters, light poles,
//     trees, people, a CTA bus at the shelters and one on the new street, and an 8-car 7000-series train stopped at the far
//     (southbound) platform.
//
// Where the numbers come from (see refs/rle-michigan/SOURCES.md and refs/rle/DIMENSIONS.md):
//   - Measured, CTA RLE Final EIS (August 2022), Appendix F plan and profile, sheets CT-1017 and CT-1018: top of rail 8.02
//     to 8.96 m above the ground across the station and 8.44 m over Michigan Avenue (the profile, every 100 ft); the model
//     stands on flat ground, so top of rail is 8.45 m throughout. The stationhouse's length, 136 ft (41.5 m; it was 160 ft
//     in the 2021 Supplemental EA). The deck's width at stations, about 16 m (52.4 ft), and the track centres between
//     stations, 13 ft (3.96 m), used here through the station because the renderings show side platforms.
//   - From the 2015 Draft EIS typical sections (FEIS appendix, part 2): the 85 ft span over Michigan Avenue, and the
//     superstructure's depth (about 7'-6" from top of rail to soffit), which leaves 6.16 m under the girders.
//   - From the renderings (VIS01-VIS03 of June 18, 2026, the exhibit board of March 10, 2026, the plaza plan and aerial of
//     January 16, 2026, and the aerial and stationhouse views of April 8, 2025), matched by camera: the layout (side
//     platforms under one canopy, the near platform at the deck's edge; the towers, stairs, stationhouse, plaza and bus
//     shelters, and their order along the line), the canopy's height, the colours.
//   - Where it is: the guideway's line is OpenStreetMap's railway=construction way 1524103124 ("Red Line Extension",
//     November 2026), 29 m northeast of the nearer UP track; Michigan Avenue crosses it 40 m southeast of
//     RLE_MICHIGAN_CENTRE. The stationhouse's side of the line, the plaza and the new street come from the January 2026
//     plan, drawn with south at the top.
//   - The ground: Cook County's 2022 LiDAR (ISGS IL_Cook_DTM_2022) gives 184.0 m NAVD88 at RLE_MICHIGAN_CENTRE.
//
// Assumed, not from any drawing: the platform's height (1.1 m above top of rail) and its ends (no drawing shows
// them; 520 ft (158.5 m), the FEIS length, from 161+28 to 166+48: inside the 2022 sheets' spread track centres, which hold
// from 160+70, and north of the centre pocket track's stub at about 167+65; the auxiliary stair lands at its southeast
// end, by the drawings' auxiliary entrance at 166+59); the
// canopy's clear height (4.2 m, read from VIS02); the stairs' runs; the far side's stair; the stationhouse's depth and
// height (15 x 5 m) and its place along the line (from the 2025 aerial; the 2022 drawing puts it nearer Michigan Avenue);
// the towers' size; the pier caps; the bus shelters' places and sizes; the utility building.
//
// Coordinates are local metres, x east, z south, y up, from `origin` ([lon, lat]; by default RLE_MICHIGAN_CENTRE, so the
// station's middle is at (0, 0, 0)): x = (lon - lon0) * 111320 * cos(lat0), z = (lat0 - lat) * 111070. Everything is
// built in the station's own frame (X along the tracks to the southeast, Z across them toward the UP, to the southwest)
// and turned into place. It needs a browser (or another DOM with <canvas>) for the textures. Nothing random.
//
// Version 3 (November 28, 2026): on kit v3, and re-checked against VIS01 and VIS02 with cameras solved by least squares
// (the 103rd agent's cam.py; scratchpad rle/polish2/solve.py). The station piers carry the deck's edge beams on pedestals
// (0.79 m; carryWidth 15.4 m); the platform signs' address line reads "100 E | 11600 S" (Michigan Avenue is 100 E, 116th
// Street 11600 S); the stairs are straight flights (landings: 0) in closed 4.2 m enclosures without legs, as both renderings
// draw them. Following the renderings over the FEIS: the stationhouse is 21 m long (X -26 to -5), not 136 ft (41.5 m), so
// the pier at X 1.1 stands free in the plaza (VIS01 shows it just past the stationhouse's end, VIS02 in front of the
// wall), and the fascia's roundel moved beside it (X 5). The pier at X -24.8, inside the stationhouse, keeps the wide cap
// (no rendering shows it). No rendering shows a standing monolith sign here, so there is none. 181,606 triangles,
// 62 materials (as exported to glTF).

import { rleKit } from "./rle-kit.js";

export const RLE_MICHIGAN_CENTRE = [-87.621052, 41.683564];       // the middle of the station, on the guideway's centre line

// the station's frame: the tracks' heading to the southeast, as [x, z] (OpenStreetMap way 1524103124, 34.3 degrees south of east)
const AX = [0.82599, 0.56367];
// heights above the ground (m), from the FEIS profile (top of rail) and the 2015 sections (girder depth)
const TOR = 8.45;                                                 // top of rail
const DECK = TOR - 0.35;                                          // the girder's top (the kit's trackPair puts the rail 0.35 m above it)
const SOFFIT = TOR - 2.29;                                        // 7'-6" from top of rail to soffit: 6.16 m clear
const PLAT = TOR + 1.1;                                           // the platforms' surface (assumed 1.1 m above top of rail)
const TC = 3.96 / 2;                                              // each track's centre, +-Z (13 ft between them)
const EDGE = TC + 1.55;                                           // the platforms' track edge
const PW = 4.2;                                                   // platform width
const DECK_HALF = EDGE + PW + 0.22;                               // 7.95: the station deck is 15.9 m wide
const MICH_X = 40;                                                // Michigan Avenue's centre line crosses the tracks' centre line
const SPAN = 25.908;                                              // 85 ft
const PIERS = [-6, -5, -4, -3, -2, -1, 0, 1].map((i) => MICH_X + SPAN / 2 + i * SPAN);   // the station piers: -102.46 ... 78.86
const ST0 = PIERS[0], ST1 = PIERS[PIERS.length - 1];                             // the station deck, X
const END0 = -200, END1 = 190;                                    // where the model's guideway stops, X
const P0 = -84, P1 = 74.5;                                        // the platforms, X (158.5 m = 520 ft, the FEIS length; 161+28 to 166+48)
const C0 = -54, C1 = 48;                                          // the canopy, X
const H0 = -26, H1 = -5, HD = 7.5, HH = 5.0;                      // the stationhouse: X, half-depth, height (v3: 21 m, VIS01 and VIS02)
const TOWER_X = -22, TOWER_FAR_X = -18, TW = 4.0, TD = 3.6, TH = 15.6;
const SW = 3.2, RUN = 20;                                         // the stairs: width, horizontal run of the flight

function local(origin) {
  const KX = 111320 * Math.cos(origin[1] * Math.PI / 180), KY = 111070;
  return (lon, lat) => [(lon - origin[0]) * KX, (origin[1] - lat) * KY];
}
// the station's frame (X along, Z across) to local metres from origin
function frame(origin) {
  const [cx, cz] = local(origin)(...RLE_MICHIGAN_CENTRE);
  return (X, Z) => [cx + X * AX[0] - Z * AX[1], cz + X * AX[1] + Z * AX[0]];
}

// The ground the model stands on, as closed rings of local metres [x0, z0, x1, z1, ..., x0, z0], for clearing
// OpenStreetMap's buildings: the guideway's right-of-way (16 m wide) for the whole length modelled, and the station's site
// (stationhouse, stairs, towers, plaza, bus shelters and the stair east of Michigan Avenue). In November 2026 no
// OpenStreetMap building stands inside them (the lots were cleared and mapped as such).
export function rleMichiganSite(origin = RLE_MICHIGAN_CENTRE) {
  const F = frame(origin);
  const ring = (pts) => { const r = pts.flatMap(([X, Z]) => F(X, Z)); return [...r, r[0], r[1]]; };
  return [
    ring([[END0, -8], [END1, -8], [END1, 8], [END0, 8]]),
    ring([[-70, -34], [88, -34], [88, 13], [-70, 13]]),
  ];
}

export function buildRleMichigan({ THREE, origin = RLE_MICHIGAN_CENTRE }) {
  const K = rleKit({ THREE });
  const root = new THREE.Group();
  root.name = "rle-michigan";
  const F = frame(origin), [ox, oz] = F(0, 0);
  const S = new THREE.Group();                                    // the station's frame
  S.name = "rle-michigan-station-frame";
  const put = (o, X, y, Z, ry = 0, parent = S) => { o.position.set(X, y, Z); o.rotation.y = ry; parent.add(o); return o; };

  // ======== the site's own textures, drawn in code ========
  const tex = (w, h, draw, repeat = true) => {
    const cv = document.createElement("canvas"); cv.width = w; cv.height = h;
    draw(cv.getContext("2d"), w, h);
    const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
    if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping;
    return t;
  };
  const FONT = '"Helvetica Neue", Helvetica, Arial, "Liberation Sans", "DejaVu Sans", sans-serif';
  const hash = (i) => { const s = Math.sin(i * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
  const speckle = (c, w, h, n, a, seed) => {
    for (let i = 0; i < n; i++) {
      c.fillStyle = hash(seed + i * 3) > 0.5 ? `rgba(255,255,255,${a})` : `rgba(0,0,0,${a})`;
      c.fillRect(hash(seed + i * 3 + 1) * w, hash(seed + i * 3 + 2) * h, 2, 2);
    }
  };
  const shade = (hex, v) => {
    const n = parseInt(hex.slice(1), 16), f = (x) => Math.max(0, Math.min(255, Math.round(x * (1 + v))));
    return `rgb(${f(n >> 16)},${f((n >> 8) & 255)},${f(n & 255)})`;
  };
  const concreteTex = (col, seed) => tex(256, 256, (c, w, h) => {
    c.fillStyle = col; c.fillRect(0, 0, w, h); speckle(c, w, h, 900, 0.05, seed);
    c.fillStyle = "rgba(0,0,0,0.10)"; c.fillRect(0, 0, w, 1.5); c.fillRect(0, 0, 1.5, h);
  });
  // the plaza: 16 m tile, pale concrete slabs with diagonal red-brick bands (VIS01, the January 2026 plan)
  const plazaTex = tex(512, 512, (c, w, h) => {
    c.fillStyle = "#cfccc6"; c.fillRect(0, 0, w, h); speckle(c, w, h, 2500, 0.05, 7);
    c.strokeStyle = "rgba(0,0,0,0.10)"; c.lineWidth = 1.5;
    for (let x = 0; x <= w; x += 64) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, h); c.stroke(); }
    for (let y = 0; y <= h; y += 128) { c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke(); }
    c.save(); c.beginPath(); c.rect(0, 0, w, h); c.clip();
    for (let k = -1; k <= 1; k++) {
      const x0 = k * w + 120;
      c.fillStyle = "#9c4a38"; c.beginPath();
      c.moveTo(x0, h); c.lineTo(x0 + 36, h); c.lineTo(x0 + 36 + w, 0); c.lineTo(x0 + w, 0); c.fill();
      c.strokeStyle = "rgba(60,20,12,0.35)"; c.lineWidth = 1;
      for (let j = 0; j < 36; j += 9) { c.beginPath(); c.moveTo(x0 + j, h); c.lineTo(x0 + j + w, 0); c.stroke(); }
    }
    c.restore();
  });
  const brickPaveTex = tex(128, 128, (c, w, h) => {
    c.fillStyle = "#8a3f30"; c.fillRect(0, 0, w, h);
    for (let r = 0; r < 8; r++) for (let k = -1; k < 5; k++) {
      c.fillStyle = shade("#a24c39", hash(r * 9 + k) * 0.2 - 0.1);
      c.fillRect(k * 32 + (r % 2) * 16 + 1, r * 16 + 1, 30, 14);
    }
  });
  const asphaltTex = tex(256, 256, (c, w, h) => { c.fillStyle = "#4a4b4d"; c.fillRect(0, 0, w, h); speckle(c, w, h, 1600, 0.06, 3); });
  const grassTex = tex(256, 256, (c, w, h) => {
    c.fillStyle = "#6f8f45"; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 3000; i++) { c.fillStyle = hash(i) > 0.5 ? "rgba(40,70,20,0.18)" : "rgba(170,190,90,0.15)"; c.fillRect(hash(i + 7) * w, hash(i + 13) * h, 2, 3); }
  });
  const gravelTex = tex(256, 256, (c, w, h) => { c.fillStyle = "#8c8578"; c.fillRect(0, 0, w, h); speckle(c, w, h, 3000, 0.12, 21); });
  // the blue roundel on the deck's fascia over the plaza (VIS01, VIS02)
  const roundelTex = tex(256, 256, (c, w, h) => {
    c.clearRect(0, 0, w, h);
    c.fillStyle = "#ffffff"; c.beginPath(); c.arc(128, 128, 124, 0, 7); c.fill();
    c.fillStyle = "#00a1de"; c.beginPath(); c.arc(128, 128, 112, 0, 7); c.fill();
    c.fillStyle = "#ffffff"; c.font = `italic bold 104px ${FONT}`; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("cta", 128, 132);
  }, false);
  // the "Roseland" sign: a dark grey cast slab with the name and a line of history (VIS02, VIS03)
  const roselandTex = tex(512, 256, (c, w, h) => {
    c.fillStyle = "#77777a"; c.fillRect(0, 0, w, h);
    c.fillStyle = "#f2f2f2"; c.font = `bold 66px ${FONT}`; c.textAlign = "left"; c.textBaseline = "top"; c.fillText("ROSELAND", 30, 30);
    c.font = `22px ${FONT}`; c.fillStyle = "#dcdcdc";
    ["Originally settled by Dutch immigrants,", "Roseland got its name from the residents'", "tidy flower gardens."].forEach((s, i) => c.fillText(s, 30, 120 + i * 30));
  }, false);

  const M = {};
  const mat = (k, opts, tile = 1) => { M[k] = { m: new THREE.MeshStandardMaterial({ roughness: 0.85, metalness: 0, ...opts }), tile }; M[k].m.name = `rle-michigan-${k}`; };
  mat("utility", { map: concreteTex("#cfd0cf", 9) }, 4);
  mat("roofFlat", { color: 0x8d8f91, roughness: 0.9 });
  mat("plaza", { map: plazaTex }, 16);
  mat("brickPave", { map: brickPaveTex }, 1.5);
  mat("sidewalk", { map: concreteTex("#c4c1bb", 11) }, 1.5);
  mat("asphalt", { map: asphaltTex }, 4);
  mat("grass", { map: grassTex }, 6);
  mat("gravel", { map: gravelTex }, 4);
  mat("dark", { color: 0x3b3d40, roughness: 0.6, metalness: 0.3 });
  mat("stone", { color: 0x6f6f72, roughness: 0.8 });
  mat("white", { color: 0xf4f4f4 });
  mat("yellow", { color: 0xe9b824 });
  mat("busLane", { color: 0x9a3f33, roughness: 0.95 });
  mat("roundel", { map: roundelTex, transparent: true, alphaTest: 0.05 });
  mat("roseland", { map: roselandTex });

  // ======== the site's own geometry helpers (station frame, metres) ========
  const add = (geo, k, parent = S) => { const m = new THREE.Mesh(geo, M[k].m); parent.add(m); return m; };
  const box = (k, x0, x1, y0, y1, z0, z1, parent = S) => {
    const geo = new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0);
    const m = add(geo, k, parent); m.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); return m;
  };
  // a flat horizontal polygon [[X, Z], ...] at height y, UVs in metres (planar)
  const flat = (k, pts, y, parent = S) => {
    const shape = new THREE.Shape(pts.map(([X, Z]) => new THREE.Vector2(X, -Z)));
    const geo = new THREE.ShapeGeometry(shape); geo.rotateX(-Math.PI / 2);
    const p = geo.attributes.position, uv = geo.attributes.uv, t = M[k].tile;
    for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) / t, -p.getZ(i) / t);
    const m = add(geo, k, parent); m.position.y = y; return m;
  };
  const plane = (k, w, h, parent = S) => add(new THREE.PlaneGeometry(w, h), k, parent);

  // ======== the guideway (kit) ========
  put(K.guideway({ length: ST1 - ST0, width: 2 * DECK_HALF, soffitWidth: 11, depth: DECK - SOFFIT, parapets: [false, false] }), (ST0 + ST1) / 2, DECK, 0);
  put(K.guideway({ length: ST0 - END0, width: 9.2, depth: DECK - SOFFIT }), (END0 + ST0) / 2, DECK, 0);
  put(K.guideway({ length: END1 - ST1, width: 9.2, depth: DECK - SOFFIT }), (ST1 + END1) / 2, DECK, 0);
  // the station deck's ends: a white fascia across the step from 15.9 m to 9.2 m
  for (const x of [ST0, ST1]) for (const sg of [-1, 1]) box("white", x - 0.15, x + 0.15, DECK - 0.6, PLAT - 0.05, sg * 4.6, sg * DECK_HALF);
  // piers: the station's every 85 ft (a hammerhead across the whole deck), the approaches' every 85 ft too
  for (const X of PIERS) {
    const inHouse = X > H0 && X < H1;                             // a lower cap where it stands inside the stationhouse
    // kit v6: hammerheads, a crossbeam out under the edge beams (Steven, November 28); inside the stationhouse, v4's low cap
    put(K.pier(inHouse ? { height: SOFFIT, capWidth: 14.5, capDepth: 0.9, radius: 1.1, pedestal: DECK - SOFFIT - 1.15, carryWidth: 2 * DECK_HALF - 0.5 }
      : { style: "crossbeam", height: SOFFIT, radius: 1.22, carryWidth: 2 * DECK_HALF - 0.5, depth: DECK - SOFFIT, spine: 11 }), X, 0, 0);
  }
  for (let X = ST0 - SPAN; X > END0 + 5; X -= SPAN) put(K.pier({ height: SOFFIT, capWidth: 6.4 }), X, 0, 0);
  for (let X = ST1 + SPAN; X < END1 - 5; X += SPAN) put(K.pier({ height: SOFFIT, capWidth: 6.4 }), X, 0, 0);
  put(K.trackPair({ length: END1 - END0, centres: 2 * TC, tor: TOR - DECK, thirdRail: "inside" }), (END0 + END1) / 2, DECK, 0);
  // the blue roundel on the deck's fascia, facing the plaza
  const rd = plane("roundel", 2.0, 2.0); rd.position.set(5, DECK - 0.9, -DECK_HALF - 0.05); rd.rotation.y = Math.PI;

  // ======== platforms and canopy (kit) ========
  const plat = { kind: "side", length: P1 - P0, width: PW, tor: TOR - DECK, height: PLAT - TOR, name: "Michigan Ave", grid: "100 E | 11600 S",
    benches: [-50, -30, -8, 14, 36], signs: [-55, -20, 20, 45] };
  put(K.platform(plat), (P0 + P1) / 2, DECK, -EDGE, Math.PI);       // the near (northbound) platform, on the northeast side
  put(K.platform(plat), (P0 + P1) / 2, DECK, EDGE);                 // the far (southbound) platform
  put(K.canopy({ length: C1 - C0, kind: "double", z0: -DECK_HALF + 0.05, z1: DECK_HALF - 0.05, columns: [-DECK_HALF + 0.55, DECK_HALF - 0.55],
    clear: 4.2, pitch: 0, bay: 10 }), (C0 + C1) / 2, PLAT, 0);

  // ======== towers and stairs (kit) ========
  const TZ = DECK_HALF + TD / 2 + 0.1, SZ = DECK_HALF + SW / 2 + 0.15;
  put(K.elevatorTower({ width: TW, depth: TD, height: TH, doors: [{ face: "-z", y: 0 }, { face: "+z", y: PLAT }] }), TOWER_X, 0, -TZ);
  put(K.elevatorTower({ width: TW, depth: TD, height: TH, doors: [{ face: "+z", y: 0 }, { face: "-z", y: PLAT }] }), TOWER_FAR_X, 0, TZ);
  const stair = () => K.stairEnclosure({ rise: PLAT, run: RUN, width: SW, height: 4.2, landingBottom: 2, landingTop: 3, landings: 0, legs: false });
  // the main stair: its foot beside the near tower, rising to the northwest (VIS01, the 2025 aerial, the 2026 board)
  put(stair(), TOWER_X - TW / 2 - 2.5, 0, -SZ, Math.PI);
  // the far side's stair (assumed), the same way
  put(stair(), TOWER_FAR_X - TW / 2 - 2.5, 0, SZ, Math.PI);
  // the auxiliary stair east of Michigan Avenue: its foot to the southeast, landing at the platforms' southeast end
  put(K.stairEnclosure({ rise: PLAT, run: RUN, width: SW, height: 4.2, landingBottom: 5, landingTop: 3, landings: 0, legs: false }), P1 - 2.5 + RUN, 0, -SZ, Math.PI);

  // ======== the stationhouse (kit) and the utility building (own) ========
  const HX = (H0 + H1) / 2;
  // the glass front faces the plaza (northeast, -Z), its entrance just southeast of the tower (X -18.5 to -10); turned round, so
  // the kit's local x is -X
  put(K.stationhouse({ width: H1 - H0, depth: 2 * HD, height: HH, brick: "#7a706a", name: "Michigan Avenue",
    front: { x0: -(-10 - HX), x1: -(-18.5 - HX) } }), HX, 0, 0, Math.PI);
  box("utility", -54, -42, 0, 4.2, -14.5, -9.5);
  box("roofFlat", -54.2, -41.8, 4.2, 4.35, -14.7, -9.3);

  // ======== the ground: plaza, Michigan Avenue, the new street, lawn (own) ========
  // Michigan Avenue's right-of-way lines, as X at a given Z (it runs north-south; ROW 20 m, curbs 15 m apart)
  const kz = AX[1] / AX[0];
  const mX = (off, Z) => MICH_X + off / AX[0] + Z * kz;
  flat("plaza", [[-66, -33], [mX(-10, -33), -33], [mX(-10, 9), 9], [-70, 9], [-70, -8]], 0.02);
  flat("plaza", [[mX(10, -18), -18], [86, -18], [86, 12], [mX(10, 12), 12]], 0.02);
  flat("grass", [[mX(10, -60), -60], [130, -60], [130, -18], [mX(10, -18), -18]], 0.01);
  flat("gravel", [[END0, -7], [-70, -7], [-70, 7], [END0, 7]], 0.005);
  flat("gravel", [[86, -7], [END1, -7], [END1, 7], [86, 7]], 0.005);
  const W = new THREE.Group(); W.name = "rle-michigan-streets"; root.add(W);
  {
    const [mx, mz] = F(MICH_X, 0);
    const strip = (k, x0, x1, z0, z1, y) => {
      const geo = new THREE.PlaneGeometry(x1 - x0, z1 - z0); geo.rotateX(-Math.PI / 2);
      const uv = geo.attributes.uv, t = M[k].tile; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * (x1 - x0) / t, uv.getY(i) * (z1 - z0) / t);
      const m = add(geo, k, W); m.position.set(mx + (x0 + x1) / 2, y, mz + (z0 + z1) / 2); return m;
    };
    const zN = -90, zS = 30;
    strip("asphalt", -7.5, 7.5, zN, zS, -0.04);
    strip("sidewalk", -10, -7.5, zN, zS, 0.0); strip("sidewalk", 7.5, 10, zN, zS, 0.0);
    // lane markings: double yellow, dashed white, red bus lanes along the curbs (the 2025 aerial)
    for (const x of [-0.12, 0.12]) strip("yellow", x - 0.06, x + 0.06, zN, zS, -0.03);
    strip("busLane", -7.4, -4.1, zN, zS, -0.035); strip("busLane", 4.1, 7.4, zN, zS, -0.035);
    for (let z = zN; z < zS; z += 9) for (const x of [-4.0, 4.0]) strip("white", x - 0.06, x + 0.06, z, z + 3, -0.03);
    const [, kzW] = F(3.9, -52.8);                                // the crosswalk at the new street
    strip("brickPave", -7.5, 7.5, kzW - mz + 6, kzW - mz + 10, -0.025);
  }
  // the new street along the plaza's north side (Kensington Avenue carried west of Michigan; the 2026 plan), 10 m wide
  flat("asphalt", [[mX(-10, -43), -43], [mX(-10, -33), -33], [-150, -33], [-150, -43]], -0.03);
  flat("sidewalk", [[mX(-10, -33), -33], [mX(-10, -31), -31], [-150, -31], [-150, -33]], 0.0);
  flat("sidewalk", [[mX(-10, -45), -45], [mX(-10, -43), -43], [-150, -43], [-150, -45]], 0.0);   // its north sidewalk (2026-11-28: the crosswalk at X -2 to 2 ended in nothing)
  for (let X = -140; X < -5; X += 8) flat("yellow", [[X, -38.1], [X + 4, -38.1], [X + 4, -37.9], [X, -37.9]], -0.02);
  flat("brickPave", [[-2, -33], [2, -33], [2, -43], [-2, -43]], -0.025);

  // ======== the plaza's furniture (kit) and the Roseland sign (own) ========
  for (const [X, Z, w, d, sd] of [[-24, -20, 9, 4, 2], [-8, -24, 10, 4, 3], [8, -18, 8, 4, 5], [-40, -24, 8, 4, 7], [-30, -14, 6, 2.6, 11], [14, -13.5, 6, 2.6, 13]])
    put(K.planter({ width: w, depth: d, seed: sd }), X, 0, Z);
  for (const [X, Z, r] of [[-24, -17.3, 0], [-8, -21.3, 0], [8, -15.3, 0], [-36, -21.3, 0], [-30, -27, Math.PI]]) put(K.bench(), X, 0, Z, r);
  for (let X = -62; X < mX(-10, -32) - 1; X += 2.6) put(K.bollard(), X, 0, -31.6);
  for (let Z = -29; Z < 8; Z += 2.6) put(K.bollard(), mX(-10, Z) - 1.0, 0, Z);
  put(K.bikeRack({ n: 8 }), -34, 0, -SZ);                          // under the main stair's flight (VIS01)
  for (const X of [-44, -58]) put(K.busShelter({ length: 9, depth: 3.0, height: 3.2 }), X, 0, -30.4, Math.PI);
  for (const X of [-60, -30, 0]) put(K.lightPole({ height: 7 }), X, 0, -32.6, -Math.PI / 2);
  put(K.pylon({ name: "Michigan Ave" }), 14, 0, -27);
  // the "Roseland" sign in the planting southeast of the entrance, facing southeast (VIS03; VIS02 shows it by the pier)
  box("stone", -2.2, -1.8, 0, 1.3, -13.8, -10.2);
  const rs = plane("roseland", 3.4, 1.2); rs.position.set(-1.78, 0.7, -12); rs.rotation.y = Math.PI / 2;

  // ======== trees, people, buses and a train (kit) ========
  const T = [];
  for (let Z = -82; Z <= 20; Z += 11) { const X = mX(11.5, Z); if (Math.abs(Z) > 11) T.push({ x: X, z: Z, height: 9, crown: 3.0 }); }
  for (let Z = -86; Z <= -44; Z += 11) T.push({ x: mX(-11.5, Z), z: Z, height: 9, crown: 3.0 });
  for (const [X, Z] of [[80, -40], [95, -55], [110, -30], [70, -62], [102, -14], [-80, 18], [-50, 20], [-20, 22], [10, 21], [40, 19], [-100, -30], [-120, -20]])
    T.push({ x: X, z: Z, height: 10, crown: 3.4 });
  // a tree grate for the street tree on the east plaza (2026-11-28: no tree stands on bare paving)
  { const gg = new THREE.BoxGeometry(1.5, 0.065, 1.5), gm = new THREE.MeshStandardMaterial({ color: 0x3b3b3a, roughness: 0.9 }); gm.name = "treeGrate";
    for (const t of T) if (t.z > -18 && t.z < 12 && t.x > mX(10, t.z) && t.x < 86) put(new THREE.Mesh(gg, gm), t.x, 0.0325, t.z); }
  put(K.trees(T.map((t, i) => ({ ...t, seed: i + 3, detail: 1 }))), 0, 0, 0);   // detail 1: a lighter glTF
  put(K.crowd({ n: 38, width: 70, depth: 12, seed: 4, walkers: 0.6 }), -18, 0, -22);
  put(K.crowd({ n: 8, width: 18, depth: 6, seed: 8, walkers: 0.6 }), 60, 0, -14);
  put(K.crowd({ n: 12, width: 90, depth: 1.6, seed: 5 }), -8, PLAT, -EDGE - 2.4);
  put(K.crowd({ n: 6, width: 70, depth: 1.6, seed: 6 }), -8, PLAT, EDGE + 2.4);
  put(K.bus({ route: "119", dest: "119 Michigan", number: "1844" }), -48, 0, -35.8, Math.PI);
  put(K.bus({ route: "115", dest: "115 Pullman", number: "1902" }), -6, 0, -40.4, Math.PI);
  put(K.train({ cars: 8, number: 7101, dest: "130th" }), (P0 + P1) / 2, TOR, TC);

  // merge the station's meshes by material (fewer draw calls, a smaller glTF), then turn it into place
  const baked = K.bake(S, "rle-michigan-station");
  baked.position.set(ox, 0, oz);
  baked.rotation.y = Math.atan2(-AX[1], AX[0]);                   // local +X to the southeast, +Z to the southwest
  root.add(baked);
  return root;
}
