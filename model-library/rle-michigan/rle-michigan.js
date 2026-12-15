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
// Where the numbers come from (see model-library/rle-michigan/rle-michigan.md and refs/rle/DIMENSIONS.md):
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
//     November 2026), 29 m northeast of the nearer UP track; Michigan Avenue crosses it 37.44 m southeast of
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
//
// Version 4 (November 28, 2026; Steven, comparing the flyover with VIS01): (1) the main stair is an open perforated-mesh
// enclosure on red plate stringers with no posts (kit stringers: true; the mesh cloned a little see-through), its foot on
// the plaza 1.5 m past the tower, rising northwest to the platform's edge under the canopy, the bike racks under its low
// end; the other two stairs the same build. (2) The stationhouse sits under the guideway (front 1.15 m inside the deck's
// edge), dark brick, glass doors facing the plaza, the red tower against its northwest corner (X -26 to -22) with brick
// behind it. (3) The "new street" is the bus road of the January 2026 plan: one-way toward Michigan Avenue, one 6.5 m
// lane with arrows and no centre line, parallel to the tracks along the plaza (the bus shelters on it), then a 20 m curve
// to meet Michigan Avenue square; both buses face Michigan. The plaza runs to its curb; a crosswalk across it and one
// across Michigan at the plaza's corner (VIS01); trees off its asphalt, grates under those on the plaza; poles, bollards
// and the pylon follow its curb. 175,890 triangles, 64 materials (glTF).
//
// Version 7 (November 28, 2026; Steven's plan sketch: "the doors of the station house are supposed to face michigan avenue,
// and that wall also needs to be parallel to michigan ave"): the stationhouse is one brick mass in two parts, A on the tracks
// (X 4.3 to 11.4, Z -11.65 to 1.15) and B, a wedge south-east of it whose east wall, with the glass doors and the roundel,
// faces Michigan Avenue and runs parallel to it (54.2 degrees to the tracks, from OSM); the near tower at A's east corner (X
// 11.4 to 15.4); the main stair rises north-west from A's north-west face (foot at X 4.3), 7.1 m clear of the tower; a walk
// from Michigan's sidewalk to the doors; the Roseland sign by the pier south-east of the doors. No pier stands in the house
// now (the one at X -24.8 is free on the plaza, with the others' crossbeam cap).
//
// Version 8 (November 28, 2026; Steven, of the flyover: "now the pier is in the middle of the road"): Michigan Avenue where
// it really is. OSM's centre line (ways 1323985095, 33834704) crosses the line at X 37.44, not 40, at a bearing of 178.47
// degrees, not due south; the March 2026 Nearmap vertical gives 13.1 m (43 ft) curb to curb and a 66 ft (20.1 m)
// right-of-way, 3.5 m of sidewalk each side. The street, its lines and crosswalk, the plaza's edge, the walk to the doors and
// the bus road's junction (still square, so the curve turns 35.84 degrees) follow it. The station piers keep the FEIS's 85 ft
// span, now centred on the real centre line, so they stand at X -105.05 ... 76.30 (24.49 and 50.39 either side of Michigan),
// 2.7 m back from the curbs, 1.47 m clear of the stationhouse's tip.

import { rleKit } from "../rle-kit/rle-kit.js";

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
const MICH_X = 37.44;                                             // Michigan Avenue's centre line crosses the tracks' centre line (v8: OSM way 1323985095; was 40)
const MROW = 10.06, MCURB = 6.55;                                 // v8: Michigan's half widths: its 66 ft right-of-way and 13.1 m curb to curb (the March 2026 Nearmap vertical)
const SPAN = 25.908;                                              // 85 ft
const PIERS = [-6, -5, -4, -3, -2, -1, 0, 1].map((i) => MICH_X + SPAN / 2 + i * SPAN);   // the station piers: -105.05 ... 76.30 (v8)
const ST0 = PIERS[0], ST1 = PIERS[PIERS.length - 1];                             // the station deck, X
const END0 = -200, END1 = 190;                                    // where the model's guideway stops, X
const P0 = -84, P1 = 74.5;                                        // the platforms, X (158.5 m = 520 ft, the FEIS length; 161+28 to 166+48)
const C0 = -54, C1 = 48;                                          // the canopy, X
const HH = 5.0, RUN_MAIN = 19;                                    // the stationhouse's height; the main stair's run (its top landing stays under the canopy)
const TOWER_FAR_X = -18, TW = 4.0, TD = 3.6, TH = 15.6;
// v7 (Steven's plan sketch, scaled by the tower, about 0.035 m a pixel): the stationhouse is part A on the tracks, 7.1 m along
// them (the gap between the tower and the main stair) and 12.8 m across, its north-east face flush with the tower's, and part
// B south-east of it, whose door wall runs parallel to Michigan Avenue from the tower's south corner to A's south-west line,
// its middle 15.6 m from Michigan's centre line (5.6 m behind its right-of-way, as sketched)
const MB = (178.47 - 124.31) * Math.PI / 180;                     // Michigan Ave's angle to the tracks (54.16 degrees): its bearing by the station (OSM way 1323985095) less the line's
const DM = [Math.cos(MB), Math.sin(MB)], NM = [DM[1], -DM[0]];   // along Michigan Ave (southward) and the door wall's outward normal (east), as [X, Z]
const AX1 = 11.4, AX0 = AX1 - 7.1, AZ0 = -(DECK_HALF + 0.1 + TD), BZ0 = AZ0 + TD, AZ1 = BZ0 + 9.2;   // A: X 4.3 to 11.4, Z -11.65 to 1.15; BZ0: the tower's back face
const TOWER_X = AX1 + TW / 2, BW = [AX1 + TW, BZ0], WLEN = (AZ1 - BZ0) / DM[1];   // the tower at A's east corner; the door wall's north end and length (11.35 m)
const wallX = (Z, o = 0) => BW[0] + o * NM[0] + (Z - BZ0 - o * NM[1]) * DM[0] / DM[1];   // the door wall's line, o m out from it, as X at Z (the tip: X 22.05)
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
    ring([[-70, -41], [-36, -41], [-6, -62], [10, -62], [10, -34], [88, -34], [88, 13], [-70, 13]]),   // v4: with the bus road's leg to Michigan Ave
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
  mat("brick", { color: 0xc2a292, roughness: 0.9 });               // v6: the angled wing (VIS01's grey-brown #6d5a50, lightened for the deck's shade)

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
    const inHouse = X > AX0 - 1.5 && X < wallX(AZ1) + 1.5;         // a lower cap where it would stand inside the stationhouse (v7: none does)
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
  put(K.elevatorTower({ width: TW, depth: TD, height: TH, doors: [{ face: "+z", y: PLAT }] }), TOWER_X, 0, -TZ);   // v6: no plaza-level door (Steven; VIS01 shows none)
  put(K.elevatorTower({ width: TW, depth: TD, height: TH, doors: [{ face: "+z", y: 0 }, { face: "-z", y: PLAT }] }), TOWER_FAR_X, 0, TZ);
  // v4 (VIS01): open perforated-mesh enclosures on red plate stringers, no posts; the mesh a little see-through, so the
  // treads and frames show (a clone of the kit's redMesh, for the stairs only)
  const openMesh = K.M.redMesh.clone(); openMesh.name = "rle-michigan-stairMesh"; openMesh.transparent = true; openMesh.opacity = 0.62; openMesh.depthWrite = false;
  const stair = (lb = 2, run = RUN) => { const g = K.stairEnclosure({ rise: PLAT, run, width: SW, height: 4.2, landingBottom: lb, landingTop: 3, landings: 0, legs: false, stringers: true });
    g.traverse((o) => { if (o.isMesh && o.material === K.M.redMesh) o.material = openMesh; }); return g; };
  // the main stair: v7: its foot against the stationhouse's part A (its north-west face), 7.1 m clear of the near tower, rising
  // to the northwest, its top landing (X -16.7 to -19.7) under the canopy at the platform's edge (Steven's sketch, VIS01)
  const STAIR_FOOT = AX0 - 2;   // v7: its bottom landing (2 m) against A's north-west face, its north-east side about on A's north-east face's line
  put(stair(2, RUN_MAIN), STAIR_FOOT, 0, -SZ, Math.PI);
  // the far side's stair (assumed), the same way
  put(stair(), TOWER_FAR_X - TW / 2 - 3.5, 0, SZ, Math.PI);
  // the auxiliary stair east of Michigan Avenue: its foot to the southeast, landing at the platforms' southeast end
  put(stair(5), P1 - 2.5 + RUN, 0, -SZ, Math.PI);

  // ======== the stationhouse (kit) and the utility building (own) ========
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
  box("utility", -54, -44, 0, 4.2, -14.5, -9.5);                  // v5: 2 m shorter, clear of the moved stair's stringers
  box("roofFlat", -54.2, -43.8, 4.2, 4.35, -14.7, -9.3);

  // ======== the ground: plaza, Michigan Avenue, the new street, lawn (own) ========
  // Michigan Avenue's lines, as X at a given Z, off m east of its centre line (v8: at OSM's bearing, 178.47 degrees, 54.16 to
  // the tracks, so a width across it is 1.23 times longer along them; ROW 20.1 m, curbs 13.1 m apart)
  const kz = DM[0] / DM[1];
  const mX = (off, Z) => MICH_X + off / DM[1] + Z * kz;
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
  flat("asphalt", band(0, U_END, -RHW, RHW), -0.03);
  flat("sidewalk", band(0, U_ROW, -RHW - 2, -RHW), 0.0);                                   // its north sidewalk, to Michigan's
  flat("brickPave", band(U_ROW - 6, U_ROW - 2, -RHW, RHW), -0.025);                        // the crosswalk across it by Michigan Ave (VIS01)
  // arrows toward Michigan Avenue in the lane's middle; no centre line
  for (const u of [40, 75, U_END - 28, U_END - 12]) { const [X, Z, dx, dz] = road(u), P = (a, b) => [X + dx * a - dz * b, Z + dz * a + dx * b];
    flat("white", [P(-2.2, -0.15), P(0.6, -0.15), P(0.6, -0.55), P(2.2, 0), P(0.6, 0.55), P(0.6, 0.15), P(-2.2, 0.15)], -0.02); }
  // the plaza west of Michigan Avenue: from the station to the bus road's curb and Michigan's right-of-way
  const PLAZA_W = [[-70, 9], [-70, -8], ...roadUs(uAtX(-66), U_ROW).map((u) => roadPt(u, RHW)), [mX(-MROW, 9), 9]];
  flat("plaza", PLAZA_W, 0.02);
  // v7: the walk from Michigan Avenue's sidewalk to the doors, square to the door wall (VIS01's light walk)
  { const at = (s, o) => [BW[0] + s * DM[0] + o * NM[0], BW[1] + s * DM[1] + o * NM[1]];
    const toRow = (s) => { const [X, Z] = at(s, 0); return -MROW - (X - MICH_X - Z * kz) * DM[1]; };   // metres out to Michigan's right-of-way
    flat("sidewalk", [at(2.3, 0), at(8.6, 0), at(8.6, toRow(8.6)), at(2.3, toRow(2.3))], 0.03); }
  flat("plaza", [[mX(MROW, -18), -18], [86, -18], [86, 12], [mX(MROW, 12), 12]], 0.02);
  flat("grass", [[mX(MROW, -60), -60], [130, -60], [130, -18], [mX(MROW, -18), -18]], 0.01);
  flat("gravel", [[END0, -7], [-70, -7], [-70, 7], [END0, 7]], 0.005);
  flat("gravel", [[86, -7], [END1, -7], [END1, 7], [86, 7]], 0.005);
  const W = new THREE.Group(); W.name = "rle-michigan-streets"; root.add(W);
  {
    // v8: at OSM's position and bearing: the strips are laid out across (x, east) and along (z, south) the street in a group
    // centred on the crossing and turned 1.53 degrees from north-south
    const [mx, mz] = F(MICH_X, 0), TH = (180 - 178.47) * Math.PI / 180, C = MCURB, R = MROW;
    const MG = new THREE.Group(); MG.name = "michigan-ave"; MG.position.set(mx, 0, mz); MG.rotation.y = TH; W.add(MG);
    const along = ([x, z]) => (x - mx) * Math.sin(TH) + (z - mz) * Math.cos(TH);   // a local point's distance along the street from the crossing
    const strip = (k, x0, x1, z0, z1, y) => {
      const geo = new THREE.PlaneGeometry(x1 - x0, z1 - z0); geo.rotateX(-Math.PI / 2);
      const uv = geo.attributes.uv, t = M[k].tile; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * (x1 - x0) / t, uv.getY(i) * (z1 - z0) / t);
      const m = add(geo, k, MG); m.position.set((x0 + x1) / 2, y, (z0 + z1) / 2); return m;
    };
    const zN = -90, zS = 30;
    strip("asphalt", -C, C, zN, zS, -0.04);
    // v4: the west sidewalk stops for the bus road, which meets Michigan Avenue square
    const ja = along(F(...roadPt(U_END, -RHW))), jb = along(F(...roadPt(U_END, RHW)));
    strip("sidewalk", -R, -C, zN, ja, 0.0); strip("sidewalk", -R, -C, jb, zS, 0.0); strip("sidewalk", C, R, zN, zS, 0.0);
    // lane markings: double yellow, dashed white, red bus lanes along the curbs (the 2025 aerial)
    for (const x of [-0.12, 0.12]) strip("yellow", x - 0.06, x + 0.06, zN, zS, -0.03);
    strip("busLane", -C + 0.1, -3.35, zN, zS, -0.035); strip("busLane", 3.35, C - 0.1, zN, zS, -0.035);   // v8: four 3.3 m lanes
    for (let z = zN; z < zS; z += 9) for (const x of [-3.27, 3.27]) strip("white", x - 0.06, x + 0.06, z, z + 3, -0.03);
    strip("brickPave", -C, C, jb + 1, jb + 5, -0.025);   // v4: the crosswalk at the plaza's corner, south of the bus road (VIS01)
  }

  // ======== the plaza's furniture (kit) and the Roseland sign (own) ========
  for (const [X, Z, w, d, sd] of [[-24, -20, 9, 4, 2], [-8, -24, 10, 4, 3], [5, -18.5, 8, 4, 5], [-40, -24, 8, 4, 7], [-30, -14, 6, 2.6, 11], [12.5, -14.9, 4, 2.6, 13]])
    put(K.planter({ width: w, depth: d, seed: sd }), X, 0, Z);
  for (const [X, Z, r] of [[-24, -17.3, 0], [-8, -21.3, 0], [5, -15.8, 0], [-36, -21.3, 0], [-30, -27, Math.PI]]) put(K.bench(), X, 0, Z, r);
  for (let u = uAtX(-62); u < U_ROW - 1; u += 2.6) { const [X, Z] = roadPt(u, RHW + 1.4); put(K.bollard(), X, 0, Z); }   // v4: along the bus road's curb
  for (let Z = roadPt(U_ROW, RHW)[1] + 2; Z < 8; Z += 2.6) { const X = mX(-MROW, Z) - 1.0; if (PIERS.every((p) => Math.hypot(X - p, Z) > 2.2)) put(K.bollard(), X, 0, Z); }   // v8: none against a pier
  put(K.bikeRack({ n: 7 }), STAIR_FOOT - 9, 0, -SZ);               // under the main stair's low end, 6-12 m up the flight (VIS01)
  for (const X of [-44, -58]) put(K.busShelter({ length: 9, depth: 3.0, height: 3.2 }), X, 0, -30.4, Math.PI);   // on the bus road's straight leg (VIS01)
  for (const u of [uAtX(-60), U_ROW - 24, U_ROW - 10]) { const [X, Z] = roadPt(u, RHW + 0.7); put(K.lightPole({ height: 7 }), X, 0, Z, -Math.PI / 2 + roadDir(u)); }
  { const [X, Z] = roadPt(U_ROW - 9, RHW + 3); put(K.pylon({ name: "Michigan Ave" }), X, 0, Z); }   // v4: at the plaza's corner (it stood in Michigan Ave)
  // the "Roseland" sign in the planting southeast of the entrance, facing southeast (VIS03; VIS02 shows it by the pier)
  box("stone", 24.3, 24.7, 0, 1.3, 3.2, 6.8);   // v7: by the pier south-east of the doors (the stair now crosses its old place)
  const rs = plane("roseland", 3.4, 1.2); rs.position.set(24.72, 0.7, 5); rs.rotation.y = Math.PI / 2;

  // ======== trees, people, buses and a train (kit) ========
  const T = [];
  for (let Z = -82; Z <= 20; Z += 11) { const X = mX(11.5, Z); if (Math.abs(Z) > 11) T.push({ x: X, z: Z, height: 9, crown: 3.0 }); }
  for (let Z = -86; Z <= -44; Z += 11) T.push({ x: mX(-11.5, Z), z: Z, height: 9, crown: 3.0 });
  for (const [X, Z] of [[80, -40], [95, -55], [110, -30], [70, -62], [102, -14], [-80, 18], [-50, 20], [-20, 22], [10, 21], [36, 19], [-100, -30], [-120, -20]])
    T.push({ x: X, z: Z, height: 10, crown: 3.4 });
  const TT = T.map((t, i) => ({ ...t, seed: i + 3, detail: 1 })).filter((t) => roadDist(t.x, t.z) > RHW + 2.5);   // v4: none on the bus road or its sidewalk
  // tree grates for the trees on paving (2026-11-28: no tree stands on bare paving; v4: and on the west plaza)
  { const gg = new THREE.BoxGeometry(1.5, 0.065, 1.5), gm = new THREE.MeshStandardMaterial({ color: 0x3b3b3a, roughness: 0.9 }); gm.name = "treeGrate";
    for (const t of TT) if ((t.z > -18 && t.z < 12 && t.x > mX(MROW, t.z) && t.x < 86) || inside(PLAZA_W, t.x, t.z)) put(new THREE.Mesh(gg, gm), t.x, 0.0325, t.z); }
  put(K.trees(TT), 0, 0, 0);   // detail 1: a lighter glTF
  put(K.crowd({ n: 36, width: 60, depth: 12, seed: 4, walkers: 0.6 }), -22, 0, -22);
  put(K.crowd({ n: 8, width: 18, depth: 6, seed: 8, walkers: 0.6 }), 60, 0, -14);
  put(K.crowd({ n: 6, width: 7, depth: 3, seed: 9, walkers: 0.6 }), BW[0] + 5.5 * DM[0] + 3.2 * NM[0], 0, BW[1] + 5.5 * DM[1] + 3.2 * NM[1], Math.atan2(NM[0], NM[1]));   // v7: at the doors
  put(K.crowd({ n: 12, width: 90, depth: 1.6, seed: 5 }), -8, PLAT, -EDGE - 2.4);
  put(K.crowd({ n: 6, width: 70, depth: 1.6, seed: 6 }), -8, PLAT, EDGE + 2.4);
  // v4: the bus road is one-way toward Michigan Avenue, so both buses face that way: one at the shelters, one on the leg
  put(K.bus({ route: "119", dest: "119 Michigan", number: "1844" }), -51, 0, RZ + 1.2, 0);
  { const u = U_END - 20, [X, Z] = road(u); put(K.bus({ route: "115", dest: "115 Pullman", number: "1902" }), X, 0, Z, roadDir(u)); }
  put(K.train({ cars: 8, number: 7101, dest: "130th" }), (P0 + P1) / 2, TOR, TC);

  // merge the station's meshes by material (fewer draw calls, a smaller glTF), then turn it into place
  const baked = K.bake(S, "rle-michigan-station");
  baked.position.set(ox, 0, oz);
  baked.rotation.y = Math.atan2(-AX[1], AX[0]);                   // local +X to the southeast, +Z to the southwest
  root.add(baked);
  return root;
}
