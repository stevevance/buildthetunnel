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
//     the northwest, two auxiliary stairs east of Michigan Avenue (one per platform) rising from the southeast to the
//     canopy's southeast end, and the far side's stair (assumed).
//   - The stationhouse under the guideway, west of Michigan Avenue: 21 m long (v3), grey-brown brick, glass front facing the
//     plaza with "Michigan Avenue Station" and the roundel.
//   - Own: the plaza between the station and the new street on its north side (pale concrete with diagonal red-brick bands),
//     the "Roseland" sign, a short piece of Michigan Avenue (brick crosswalks) and of the new street, the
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
// from 160+70, and north of the centre pocket track's stub at about 167+65; until v10 the auxiliary stair landed at
// its southeast end, by the drawings' auxiliary entrance at 166+59); the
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

//
// Version 9 (December 22, 2026): the finish 103rd and 111th Streets got (the kit's finish "fine"), and what the renderings of
// June 18, 2026 show round it. Nothing on the tracks moved. Michigan Avenue
// has plain asphalt (VIS01), not the 2025 aerial's red bus lanes. The stationhouse is fine brick with a recessed glass front onto a
// lit lobby, roof plant and a metal coping; the plaza is laid in broad diagonal bands of grey and taupe stone with one brick
// walk from the corner to the stair (VIS01), its beds flush and planted in drifts; the bus shelters are VIS01's folded
// standing-seam roofs on posts; a red zigzag fence stands behind the station toward the railroad (VIS01, VIS02), on the
// plaza's edge, which runs 3.5 m further to meet it; kerbs, softer asphalt, brick panels in Michigan Avenue's west walk.
// Errors put right: the ground's layers were 0.5 to 1 cm apart, or in one plane, and flickered (now 2 cm or more); the
// auxiliary stair's foot stood past the end of its paving; the planter by the pier moved 2.6 m for the walk. New options
// (as at 103rd): train: false leaves out the stopped train; makeTrain(opts) builds it instead of the kit.
// 192,846 triangles, 54 materials.
//
// Version 10 (December 23, 2026): two auxiliary stairs east of Michigan Avenue, one per platform, as CTA's April 2025 aerial and
// January 2026 plan show (there was only the near one). Each has a long enclosed landing at its foot, away from the street:
// 0.67 of the flight's length in the aerial (145 to 217 px along the enclosure's top edge), so 13.4 m for the 20 m flight; the
// plan's boxes scale to about 14 m. Both sources put the feet's outer ends 46 m southeast of Michigan Avenue's centre line and
// the top landings at the canopy's southeast end, so the near stair moved 22 m toward the street with its landing. The paving
// runs 4.5 m past both feet. Mirrored about the tracks: the plan's spacing between the two is a little less (about 16 m, not 19.4). 196,704 triangles, 54 materials.
//
// Version 11 (December 31, 2026; Steven: "it should just be 1 lane each direction, total of 2 lanes"): Michigan Avenue has one
// lane each way. The dashed white lines that split it into four 3.3 m lanes are gone; the curbs stay 13.1 m apart. The bus road's
// corner is the June 2026 rendering's (VIS01; Steven circled the old one): both curbs curve into Michigan's on a 6 m radius (scaled by
// eye), the walk wraps round the corner between the curb and the plaza, with a brick panel in it, the brick walk stops at the
// plaza's edge behind a row of bollards, and both crosswalks stand past the curve. The curbs run on through the crosswalks, let
// down, where a slot showed the ground under the model.
//
// Version 12 (December 31, 2026; Steven: "the station house is set back further from Michigan Avenue than our model is showing"):
// the station house, near tower and main stair stand 21.5 m further northwest, the bus road turns at X -58, and the beds, benches,
// bus shelters and brick walk follow the January 2026 plan and VIS01; see rle-michigan.md. 176,387 triangles, 54 materials.

import { rleKit } from "../rle-kit/rle-kit.js";

export const RLE_MICHIGAN_BBOX = [-87.62340, 41.68200, -87.61890, 41.68490];   // [west, south, east, north], round everything drawn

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
// v12: the January 2026 plan's pier in front of the doors stands at X 16.3 (it was 24.49), the ones west of it every 85 ft from there
const PIERS = [...[-5, -4, -3, -2, -1, 0].map((i) => 16.3 + i * SPAN), MICH_X + SPAN / 2, MICH_X + SPAN * 1.5];   // the station piers: -113.24 ... 76.30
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
// v12 (Steven: "the station house is set back further from Michigan Avenue"): the tower, house and main stair stand SB further northwest.
// The January 2026 plan, scaled by State Street to Michigan Avenue (201 m), puts the door wall 31 m from Michigan's centre line, and
// VIS01's camera, solved from the tower, agrees within a meter or two; it was 15.6 m. The wall runs on to the deck's far edge, as both show
const SB = 21.5;
const AX1 = 11.4 - SB, AX0 = AX1 - 7.1, AZ0 = -(DECK_HALF + 0.1 + TD), BZ0 = AZ0 + TD, AZ1 = BZ0 + 15.4;   // A: X -17.2 to -10.1, Z -11.65 to 7.35; BZ0: the tower's back face
const TOWER_X = AX1 + TW / 2, BW = [AX1 + TW, BZ0], WLEN = (AZ1 - BZ0) / DM[1];   // the tower at A's east corner; the door wall's north end and length (11.35 m)
const wallX = (Z, o = 0) => BW[0] + o * NM[0] + (Z - BZ0 - o * NM[1]) * DM[0] / DM[1];   // the door wall's line, o m out from it, as X at Z (the tip: X 22.05)
const AUX_L = 13.4, AUX_X = 83.5;                                 // v10: the auxiliary stairs' bottom landings: length, outer ends' X (46 m from Michigan Avenue's centre line)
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

// the buildings the station stands in place of, for the Development Map's `replaces`: the stationhouse, the elevator towers and
// the utility building, as closed rings of local metres
export function rleMichiganBuildingFootprints(origin = RLE_MICHIGAN_CENTRE) {
  const F = frame(origin), TZ = DECK_HALF + 0.1, rect = (a, b, c, d) => [[a, c], [b, c], [b, d], [a, d]];
  return [[[AX0, AZ0], [AX1 + TW, AZ0], BW, [wallX(AZ1), AZ1], [AX0, AZ1]],
    rect(TOWER_FAR_X - TW / 2, TOWER_FAR_X + TW / 2, TZ, TZ + TD), rect(-54, -44, -14.5, -9.5)]
    .map((q) => [...q, q[0]].flatMap(([X, Z]) => F(X, Z)));
}

export function buildRleMichigan({ THREE, origin = RLE_MICHIGAN_CENTRE, train = true, makeTrain = null }) {
  const K = rleKit({ THREE, finish: "fine" });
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
  // the plaza (VIS01): broad diagonal bands of pale grey, warm grey and taupe stone, in long pavers; 16 m a repeat
  const plazaTex = tex(1024, 1024, (c, w, h) => {
    const cols = ["#c6c4bf", "#aea69f", "#bdbab4", "#a0948c"], bw = w / 4, len = Math.SQRT2 * w;
    for (let k = -4; k < 4; k++) { c.fillStyle = cols[(k + 8) % 4]; c.beginPath(); c.moveTo(k * bw, h); c.lineTo((k + 1) * bw + 1, h); c.lineTo((k + 1) * bw + 1 + w, 0); c.lineTo(k * bw + w, 0); c.fill(); }
    for (let i = 0; i < 1100; i++) { c.fillStyle = hash(i * 3 + 1) > 0.5 ? "rgba(255,255,255,0.10)" : "rgba(40,30,25,0.08)"; c.fillRect(Math.floor(hash(i * 3 + 2) * 27) * 38.4 / 1.0, Math.floor(hash(i * 3 + 3) * 53) * 19.3, 38.4, 19.3); }
    speckle(c, w, h, 7000, 0.05, 7);
    c.fillStyle = "rgba(60,54,48,0.20)"; for (let y = 0, j = 0; y < h; y += h / 53, j++) { c.fillRect(0, y, w, 1.3); for (let x = (j % 2) * 19; x < w; x += w / 27) c.fillRect(x, y, 1.3, h / 53); }
    c.strokeStyle = "rgba(70,62,56,0.45)"; c.lineWidth = 2.5; for (let k = -4; k <= 4; k++) { c.beginPath(); c.moveTo(k * bw, h); c.lineTo(k * bw + w, 0); c.stroke(); }
  });
  const brickPaveTex = tex(256, 256, (c, w, h) => {
    c.fillStyle = "#7d4a3c"; c.fillRect(0, 0, w, h);
    for (let r = 0; r < 16; r++) for (let k = -1; k < 9; k++) {
      c.fillStyle = shade("#9c5443", hash(r * 9 + ((k + 8) % 8) * 1.7) * 0.36 - 0.18);
      c.fillRect(k * 32 + (r % 2) * 16 + 1, r * 16 + 1, 30, 14);
    }
  });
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
  // the kit's own where it has the look, so the model stays light; [the kit's name, metres a repeat]
  for (const [k, kk, tile] of [["sidewalk", "walk", 6], ["asphalt", "asphalt", 8], ["dark", "darkSteel", 1], ["stone", "under", 1], ["white", "white", 1], ["bed", "bed", 3], ["bedRoof", "platform", 4], ["concrete", "formed", 3]]) M[k] = { m: K.M[kk], tile };
  mat("plaza", { map: plazaTex }, 16);
  mat("brickPave", { map: brickPaveTex }, 1.8);
  mat("grass", { map: grassTex }, 6);
  mat("gravel", { map: gravelTex }, 4);
  mat("yellow", { color: 0xd9ab2c });
  mat("roundel", { map: roundelTex, transparent: true, alphaTest: 0.5 });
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
  // a kerb: a thin concrete upstand along a path of [[X, Z], ...], w wide to its right, top at y
  const kerb = (path, w = 0.16, y = 0.12) => { const b = K.builder("kerb");
    const off = path.map(([X, Z], i) => { const a = path[Math.max(0, i - 1)], c = path[Math.min(path.length - 1, i + 1)], l = Math.hypot(c[0] - a[0], c[1] - a[1]); return [X - (c[1] - a[1]) / l * w, Z + (c[0] - a[0]) / l * w]; });
    for (let i = 1; i < path.length; i++) { const [p, q, u, v] = [path[i - 1], path[i], off[i], off[i - 1]];
      b.quad("formed", [v[0], y, v[1]], [u[0], y, u[1]], [q[0], y, q[1]], [p[0], y, p[1]], 3);
      b.quad("formed", [q[0], -0.03, q[1]], [p[0], -0.03, p[1]], [p[0], y, p[1]], [q[0], y, q[1]], 3); b.quad("formed", [v[0], -0.03, v[1]], [u[0], -0.03, u[1]], [u[0], y, u[1]], [v[0], y, v[1]], 3); }
    S.add(b.done()); };
  const plane = (k, w, h, parent = S) => add(new THREE.PlaneGeometry(w, h), k, parent);

  // ======== the guideway (kit) ========
  put(K.guideway({ length: ST1 - ST0, width: 2 * DECK_HALF, soffitWidth: 11, depth: DECK - SOFFIT, parapets: [false, false] }), (ST0 + ST1) / 2, DECK, 0);
  put(K.guideway({ length: ST0 - END0, width: 9.2, depth: DECK - SOFFIT }), (END0 + ST0) / 2, DECK, 0);
  put(K.guideway({ length: END1 - ST1, width: 9.2, depth: DECK - SOFFIT }), (ST1 + END1) / 2, DECK, 0);
  // the station deck's ends: a white fascia across the step from 15.9 m to 9.2 m
  for (const x of [ST0, ST1]) for (const sg of [-1, 1]) box("concrete", x - 0.15, x + 0.15, DECK - 1.1, PLAT - 0.35, Math.min(sg * 4.55, sg * (DECK_HALF - 0.05)), Math.max(sg * 4.55, sg * (DECK_HALF - 0.05)));
  // piers: the station's every 85 ft (a hammerhead across the whole deck), the approaches' every 85 ft too
  for (const X of PIERS) {
    const inHouse = X > AX0 - 1.5 && X < wallX(AZ1) + 1.5;         // a lower cap where it would stand inside the stationhouse (v7: none does)
    // kit v6: hammerheads, a crossbeam out under the edge beams (Steven, November 28); inside the stationhouse, v4's low cap
    put(K.pier(inHouse ? { height: SOFFIT, capWidth: 14.5, capDepth: 0.9, radius: 1.1, pedestal: DECK - SOFFIT - 1.15, carryWidth: 2 * DECK_HALF - 0.5 }
      : { style: "crossbeam", height: SOFFIT, radius: 1.22, carryWidth: 2 * DECK_HALF - 0.5, depth: DECK - SOFFIT, spine: 11 }), X, 0, 0);
  }
  for (let X = ST0 - SPAN; X > END0 + 5; X -= SPAN) put(K.pier({ height: SOFFIT + 0.025, capWidth: 6.4 }), X, 0, 0);
  for (let X = ST1 + SPAN; X < END1 - 5; X += SPAN) put(K.pier({ height: SOFFIT + 0.025, capWidth: 6.4 }), X, 0, 0);
  put(K.trackPair({ length: END1 - END0, centres: 2 * TC, tor: TOR - DECK, thirdRail: "inside" }), (END0 + END1) / 2, DECK, 0);
  // the blue roundel on the deck's fascia, facing the plaza
  const rd = plane("roundel", 2.0, 2.0); rd.position.set(5, DECK - 0.9, -DECK_HALF - 0.05); rd.rotation.y = Math.PI;

  // ======== platforms and canopy (kit) ========
  const plat = { kind: "side", length: P1 - P0, width: PW, tor: TOR - DECK, height: PLAT - TOR, name: "Michigan Ave", grid: "100 E | 11600 S",
    benches: [-50, -30, -8, 14, 36], signs: [-55, -20, 20, 45], screens: [[-46, -34], [2, 14]] };
  put(K.platform(plat), (P0 + P1) / 2, DECK, -EDGE, Math.PI);       // the near (northbound) platform, on the northeast side
  put(K.platform(plat), (P0 + P1) / 2, DECK, EDGE);                 // the far (southbound) platform
  put(K.canopy({ length: C1 - C0, kind: "double", z0: -DECK_HALF + 0.05, z1: DECK_HALF - 0.05, columns: [-DECK_HALF + 0.55, DECK_HALF - 0.55],
    clear: 4.2, pitch: 0, bay: 10 }), (C0 + C1) / 2, PLAT, 0);

  // ======== towers and stairs (kit) ========
  const TZ = DECK_HALF + TD / 2 + 0.1, SZ = DECK_HALF + SW / 2 + 0.15;
  put(K.elevatorTower({ width: TW, depth: TD, height: TH, doors: [{ face: "+z", y: PLAT }] }), TOWER_X, 0, -TZ);   // v6: no plaza-level door (Steven; VIS01 shows none)
  put(K.elevatorTower({ width: TW, depth: TD, height: TH, doors: [{ face: "+z", y: 0 }, { face: "-z", y: PLAT }] }), TOWER_FAR_X, 0, TZ);
  // perforated, see-through enclosures on red plate stringers with no posts (VIS01); v9: the kit's
  const stair = (lb = 2, run = RUN) => K.stairEnclosure({ rise: PLAT, run, width: SW, height: 4.2, landingBottom: lb, landingTop: 3, landings: 0, legs: false, stringers: true });
  // the main stair: v7: its foot against the stationhouse's part A (its north-west face), 7.1 m clear of the near tower, rising
  // to the northwest, its top landing (X -16.7 to -19.7) under the canopy at the platform's edge (Steven's sketch, VIS01)
  const STAIR_FOOT = AX0 - 2;   // v7: its bottom landing (2 m) against A's north-west face, its north-east side about on A's north-east face's line
  put(stair(2, RUN_MAIN), STAIR_FOOT, 0, -SZ, Math.PI);
  // the far side's stair (assumed), the same way
  put(stair(), TOWER_FAR_X - TW / 2 - 3.5, 0, SZ, Math.PI);
  // v10: the auxiliary stairs east of Michigan Avenue, one per platform: their feet to the southeast, in enclosed landings
  // AUX_L long that end at AUX_X (the plan), their top landings at the canopy's southeast end
  for (const sg of [-1, 1]) put(stair(AUX_L), AUX_X - AUX_L, 0, sg * SZ, Math.PI);

  // ======== the stationhouse (kit) and the utility building (own) ========
  // v7 (Steven's plan sketch): one brick mass in two parts, A on the tracks and B the wedge whose east wall faces Michigan
  // Avenue; the notch at A's east corner holds the tower (overlapping it 3 cm, so no faces coincide). B's own wall stands 0.25 m
  // behind the door wall, a thin kit stationhouse (glass doors, the "Michigan Avenue Station" band, the roundel by the tower)
  // turned to face Michigan; A's other walls are plain brick, as VIS01 shows them
  // v9: walls of fine brick with a formed base and a dark metal coping, a sunk roof with its plant, and in the door wall the
  // kit's recessed glass front onto a lit lobby (3.9 m deep, what the wedge has room for)
  { const br = K.brick("#8b7b71"), e = 0.03, RIM = 0.3, house = [[AX0, AZ0], [AX1 + e, AZ0], [AX1 + e, BZ0 - e], [BW[0], BZ0 - e], [wallX(AZ1), AZ1], [AX0, AZ1]];
    const b = K.builder("stationhouse"), W2 = house.length, inward = (pts, d) => pts.map((p, i) => {   // the outline moved in by d (its walls run with the inside on their right, seen from above)
      const a = pts[(i + W2 - 1) % W2], c = pts[(i + 1) % W2], n = (u, v) => { const l = Math.hypot(v[0] - u[0], v[1] - u[1]); return [-(v[1] - u[1]) / l, (v[0] - u[0]) / l]; }, n1 = n(a, p), n2 = n(p, c), k = d / (1 + n1[0] * n2[0] + n1[1] * n2[1]);
      return [p[0] + (n1[0] + n2[0]) * k, p[1] + (n1[1] + n2[1]) * k]; });
    const wall = (m, p, q, y0, y1, t = 2) => b.quad(m, [q[0], y0, q[1]], [p[0], y0, p[1]], [p[0], y1, p[1]], [q[0], y1, q[1]], t);
    const OPEN = [[2.7, 8.3], [13.6, 17.2]], GH = 3.4, on = (s, o = 0) => [BW[0] + s * DM[0] + o * NM[0], BW[1] + s * DM[1] + o * NM[1]], base = inward(house, -0.05), out = inward(house, -0.07), rim = inward(house, RIM);
    house.forEach((p, i) => { const q = house[(i + 1) % W2];
      if (i === 3) { let a = p, f = base[3];                       // v12: two glass fronts (VIS01): the doors by the tower and a narrower one at the wall's far end
        for (const [s0, s1] of OPEN) { wall(br, a, on(s0), 0, HH); wall(br, on(s0), on(s1), GH, HH); wall("formed", f, on(s0, 0.05), -0.02, 0.3, 3); a = on(s1); f = on(s1, 0.05); }
        wall(br, a, q, 0, HH); wall("formed", f, base[4], -0.02, 0.3, 3); }
      else { wall(br, p, q, 0, HH); if (i !== 1 && i !== 2) wall("formed", base[i], base[(i + 1) % W2], -0.02, 0.3, 3); }
      const j = (i + 1) % W2;                                      // the coping: its outer face, its top, its inner face
      wall("darkSteel", out[i], out[j], HH - 0.1, HH + 0.14, 1); wall("darkSteel", rim[j], rim[i], HH - 0.2, HH + 0.14, 1);
      b.quad("darkSteel", [out[i][0], HH + 0.14, out[i][1]], [rim[i][0], HH + 0.14, rim[i][1]], [rim[j][0], HH + 0.14, rim[j][1]], [out[j][0], HH + 0.14, out[j][1]], 1); });
    // the roof plant, on the part no higher than the deck allows: two air handlers, a duct, a hatch, vents
    for (const [X, Z, w, d] of [[7.4 - SB, -1.6, 2.4, 1.5], [12.4 - SB, -3.4, 2.4, 1.5]]) { K.ibox(b, "darkSteel", X - w / 2 + 0.1, X + w / 2 - 0.1, HH - 0.1, HH + 0.1, Z - d / 2 + 0.1, Z + d / 2 - 0.1); K.ibox(b, "steel", X - w / 2, X + w / 2, HH + 0.08, HH + 0.85, Z - d / 2, Z + d / 2);
      for (let k = 0; k < 4; k++) K.ibox(b, "darkSteel", X - w / 2 + 0.2, X + w / 2 - 0.2, HH + 0.2 + k * 0.15, HH + 0.26 + k * 0.15, Z + d / 2 - 0.02, Z + d / 2 + 0.03); }
    K.ibox(b, "steel", 8.55 - SB, 11.25 - SB, HH - 0.1, HH + 0.35, -2.7, -2.25); K.ibox(b, "steel", 5.6 - SB, 6.6 - SB, HH - 0.1, HH + 0.3, -10.4, -9.4); for (const [X, Z] of [[8.6 - SB, -9.6], [9.8 - SB, -10.2], [15.6 - SB, -3.4]]) b.cyl("steel", X, Z, 0.09, HH - 0.1, HH + 0.5, 8);
    S.add(b.done()); flat("bedRoof", inward(house, RIM - 0.02), HH - 0.08);
    const yaw = Math.atan2(NM[0], NM[1]);
    OPEN.forEach(([s0, s1], i) => { const mid = on((s0 + s1) / 2);
    put(K.glassFront({ width: s1 - s0, height: GH, brick: "#8b7b71", lobby: i ? 2.4 : 3.9 }), mid[0], 0, mid[1], yaw);   // its +z out to Michigan, its +x north to the tower
    // the lettering it had: the station's name over the doors, the roundel toward the tower
    const sg = K.builder("station signs"), sw = s1 - s0, sh = sw / 6.4; sg.sign(K.labels.stationSign("Michigan Avenue"), [0, GH + 0.25 + sh / 2, 0.04], sw, sh); if (!i) sg.sign(K.signs.roundel("white"), [sw / 2 + 1.2, GH - 0.3, 0.05], 1.4, 1.4);
    put(sg.done(), mid[0], 0, mid[1], yaw); }); }
  { const b = K.builder("utility");                               // the utility building (VIS01): pale formed panels, steel doors, louvres
    b.box("formed", -54, -44, 0, 4.2, -14.5, -9.5, 3, "y-y+"); K.ibox(b, "steel", -54.12, -43.88, 4.1, 4.36, -14.62, -9.38); K.ibox(b, "platform", -53.8, -44.2, 4.3, 4.4, -14.3, -9.7);
    for (const X of [-52, -47.5]) { K.ibox(b, "stainless", X - 0.9, X + 0.9, 0, 2.3, -14.55, -14.4); K.ibox(b, "darkSteel", X - 0.015, X + 0.015, 0.05, 2.28, -14.58, -14.5); }
    for (let k = 0; k < 7; k++) K.ibox(b, "darkSteel", -50.4, -49, 1.2 + k * 0.2, 1.31 + k * 0.2, -14.57, -14.4);
    K.ibox(b, "steel", -51, -48.6, 4.38, 5.2, -12.8, -11.4); S.add(b.done()); }

  // ======== the ground: plaza, Michigan Avenue, the new street, lawn (own) ========
  // Michigan Avenue's lines, as X at a given Z, off m east of its centre line (v8: at OSM's bearing, 178.47 degrees, 54.16 to
  // the tracks, so a width across it is 1.23 times longer along them; ROW 20.1 m, curbs 13.1 m apart)
  const kz = DM[0] / DM[1];
  const mX = (off, Z) => MICH_X + off / DM[1] + Z * kz;
  // ======== the bus road (v4; the January 2026 plan, VIS01) ========
  // One-way toward Michigan Avenue, one 6.5 m lane: it runs beside the plaza parallel to the tracks (curb at Z -17, the
  // bus shelters on it), turns 35.84 degrees on a 20 m curve at X -58 (v12, from the plan; it was -36, which made the plaza 16 m too deep), and meets Michigan Avenue square (v8: the real Michigan, 1.53 degrees off east-west).
  // road(u) gives [X, Z, dX, dZ] at u metres from its west end (X -150); roadPt(u, o) is o metres to its right (+ toward the plaza)
  const RZ = -20.5, RHW = 3.25, RCX = -57.8, RR = 20, RTH = Math.PI / 2 - MB, RE = [Math.cos(RTH), -Math.sin(RTH)];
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
  // (v9: each layer 2 cm or more above the one under it: gravel and lawn 0.02, asphalt 0, lanes 0.022, paint 0.045, paving 0.07, brick
  // in it 0.092, kerbs 0.12)
  flat("asphalt", band(0, U_END, -RHW, RHW), 0);
  // v11 (VIS01): the curbs curve into Michigan's on a 6 m radius and its walk wraps round the corner. WK is the walks' width; corner(sg, r) is
  // the quarter circle of radius r about the curve's centre, from the bus road (sg 1: the plaza's side, -1: the north side) to Michigan
  const CR = 6, WK = MROW - MCURB, UC = U_END - CR;                 // UC: where the curve starts
  const corner = (sg, r, a0 = 0, a1 = 90, n = 16) => Array.from({ length: n + 1 }, (_, i) => { const a = (a0 + (a1 - a0) * i / n) * Math.PI / 180;
    return roadPt(UC + r * Math.sin(a), sg * (RHW + CR - r * Math.cos(a))); });
  for (const sg of [1, -1]) {
    flat("asphalt", [...corner(sg, CR), roadPt(U_END, sg * RHW)], 0);
    flat("sidewalk", sg > 0 ? [...corner(1, CR - 0.1), ...corner(1, CR - WK).reverse()]
      : [...corner(-1, CR - 0.1), roadPt(U_ROW, -RHW - CR), roadPt(U_ROW, -RHW - 2), roadPt(UC, -RHW - 2)], 0.07);
  }
  flat("sidewalk", band(0, UC, -RHW - 2, -RHW - 0.1), 0.07);                                       // its north sidewalk, to the corner
  flat("sidewalk", band(uAtX(-82), UC, RHW + 0.1, RHW + WK), 0.07);                                // and the one between the plaza and its curb (the shelters stand on it)
  { const ring = [...corner(1, CR - 0.55, 24, 74), ...corner(1, CR - 1.85, 24, 74).reverse()]; flat("brickPave", ring, 0.092); }   // the corner's own brick panel
  const X1 = UC - 0.5, X0 = X1 - 4;                                 // the crosswalk across it, before the curve
  flat("brickPave", band(X0, X1, -RHW, RHW), 0.024); for (const u of [X0 - 0.4, X1]) flat("white", band(u, u + 0.4, -RHW, RHW), 0.046);
  // arrows toward Michigan Avenue in the lane's middle; no centre line
  for (const u of [40, 75, U_END - 32, U_END - 14.5]) { const [X, Z, dx, dz] = road(u), P = (a, b) => [X + dx * a - dz * b, Z + dz * a + dx * b];
    flat("white", [P(-2.2, -0.15), P(0.6, -0.15), P(0.6, -0.55), P(2.2, 0), P(0.6, 0.55), P(0.6, 0.15), P(-2.2, 0.15)], 0.045); }
  // the plaza west of Michigan Avenue: from the station to the bus road's walk and Michigan's right-of-way (v11; it ran to the road's curb)
  const ZF = 12.5;                                                  // the plaza's back edge, at the red fence (v9; was 9)
  const PLAZA_W = [[-84, ZF], [-84, -8], ...roadUs(uAtX(-82), UC).map((u) => roadPt(u, RHW + WK)), ...corner(1, CR - WK).slice(1), [mX(-MROW, ZF), ZF]];
  flat("plaza", PLAZA_W, 0.07);
  // the brick walk from the corner to the seats at the near tower's foot (VIS01: it ends there, at three benches in front of a planting
  // bed along the tower and the brick wall; it leads to no door). v11: its corner end stops at the plaza's edge, behind the walk that wraps
  // round the corner, and its other end at that bed; each side is carried out to both
  const FOOT = [10.6 - SB, AZ0 - 2.95];                                  // its end at the bed: half across the tower, half across the wall beside it
  { const a = [-9.9, -46.2], c = FOOT, l = Math.hypot(a[0] - c[0], a[1] - c[1]), t = [(a[0] - c[0]) / l, (a[1] - c[1]) / l];
    const at = (o, d) => [c[0] + t[0] * d - t[1] * o, c[1] + t[1] * d + t[0] * o], out = (o) => { let d = l - 6; while (d < l + 6 && inside(PLAZA_W, ...at(o, d))) d += 0.02; return at(o, d - 0.02); }, foot = (o) => at(o, -t[0] * o / t[1]);
    flat("brickPave", [foot(-1.75), ...Array.from({ length: 15 }, (_, i) => out(-1.75 + i * 0.25)), foot(1.75)], 0.092); }
  // the red zigzag fence behind the station, toward the railroad (VIS01, VIS02: its peaks under the deck)
  { const x1 = mX(-MROW, ZF - 0.2) - 0.8; put(K.fence({ length: x1 + 83.5, pitch: 8, lo: 2.4, hi: 4.0 }), -83.5, 0.05, ZF - 0.25, 0).rotation.y = 0; }
  // v7: the walk from Michigan Avenue's sidewalk to the doors, square to the door wall (VIS01's light walk)
  { const at = (s, o) => [BW[0] + s * DM[0] + o * NM[0], BW[1] + s * DM[1] + o * NM[1]];
    const toRow = (s) => { const [X, Z] = at(s, 0); return -MROW - (X - MICH_X - Z * kz) * DM[1]; };   // metres out to Michigan's right-of-way
    flat("sidewalk", [at(2.3, 0), at(8.6, 0), at(8.6, toRow(8.6)), at(2.3, toRow(2.3))], 0.092); }
  flat("plaza", [[mX(MROW, -18), -18], [AUX_X + 4.5, -18], [AUX_X + 4.5, 13], [mX(MROW, 13), 13]], 0.07);   // v10: on past both auxiliary stairs' feet
  flat("grass", [[mX(MROW, -60), -60], [130, -60], [130, -18], [mX(MROW, -18), -18]], 0.02);
  flat("gravel", [[END0, -7], [-84, -7], [-84, 7], [END0, 7]], 0.02);
  flat("gravel", [[86, -7], [END1, -7], [END1, 7], [86, 7]], 0.02);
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
    strip("asphalt", -C, C, zN, zS, 0);
    // v4: the west sidewalk stops for the bus road, which meets Michigan Avenue square
    const ja = along(F(...roadPt(U_END, -RHW))), jb = along(F(...roadPt(U_END, RHW)));
    // v11: the walks start past the corners' curves; the crosswalk is past the south one's
    const w0 = jb + CR + 0.5, w1 = w0 + 4;
    strip("sidewalk", -R, -C - 0.1, zN, ja - CR, 0.07); strip("sidewalk", -R, -C - 0.1, jb + CR, zS, 0.07); strip("sidewalk", C + 0.1, R, zN, zS, 0.07);
    // the curbs run on without a break, let down to 4.5 cm at the crosswalks, under the walks' edges: where they stopped short, the
    // ground under the model showed through. A strip of asphalt under each closes the hairline along its foot
    { const kb = K.builder("kerbs"); for (const [z0, z1, y] of [[zN, w0 - 0.4, 0.12], [w0 - 0.4, w1 + 0.4, 0.045], [w1 + 0.4, zS, 0.12]]) K.ibox(kb, "formed", C, C + 0.16, -0.03, y, z0, z1); MG.add(kb.done()); }
    { const S1 = RHW + zS - jb, N1 = -RHW - (ja - zN), W0 = RHW + w0 - jb - 0.4, W1 = RHW + w1 - jb + 0.4, side = (o0, o1) => [roadPt(U_END, o0), roadPt(U_END, o1)], along2 = (u0, u1, o) => roadUs(u0, u1).map((u) => roadPt(u, o));
      const south = along2(uAtX(-82), UC, RHW), north = along2(0, UC, -RHW).reverse();
      kerb(along2(uAtX(-82), X0 - 0.4, RHW)); kerb(along2(X0 - 0.4, X1 + 0.4, RHW), 0.16, 0.045); kerb([roadPt(X1 + 0.4, RHW), ...corner(1, CR), ...side(W0, W0).slice(1)]);
      kerb(side(W0, W1), 0.16, 0.045); kerb(side(W1, S1));
      kerb([roadPt(U_END, N1), ...corner(-1, CR).reverse(), roadPt(X1 + 0.4, -RHW)]); kerb(along2(X0 - 0.4, X1 + 0.4, -RHW).reverse(), 0.16, 0.045); kerb(along2(0, X0 - 0.4, -RHW).reverse());
      const under = (path) => { const off = (d) => path.map(([X, Z], i) => { const a = path[Math.max(0, i - 1)], c = path[Math.min(path.length - 1, i + 1)], l = Math.hypot(c[0] - a[0], c[1] - a[1]); return [X - (c[1] - a[1]) / l * d, Z + (c[0] - a[0]) / l * d]; }); flat("asphalt", [...off(-0.12), ...off(0.15).reverse()], -0.025); };
      under([...south, ...corner(1, CR).slice(1), roadPt(U_END, S1)]); under([roadPt(U_END, N1), ...corner(-1, CR).reverse(), ...north.slice(1)]);
      strip("asphalt", C - 0.12, C + 0.15, zN, zS, -0.025); under(side(-RHW - CR, RHW + CR)); }
    // brick panels in the walks beside the kerb, with gaps between (VIS01, VIS02)
    for (let z = zN + 2; z < zS - 9; z += 11) { if (z + 8 < ja - CR - 0.5 || z > w1 + 1) strip("brickPave", -C - 1.7, -C - 0.4, z, z + 8, 0.092); if (z + 8 < w0 - 1 || z > w1 + 1) strip("brickPave", C + 0.4, C + 1.7, z, z + 8, 0.092); }
    // lane markings: a double yellow line only (v11: one lane each way, no lane lines)
    for (const x of [-0.12, 0.12]) { strip("yellow", x - 0.06, x + 0.06, zN, w0 - 0.7, 0.045); strip("yellow", x - 0.06, x + 0.06, w1 + 0.7, zS, 0.045); }
    // (v9: no red bus lanes: the 2025 aerial had them, the newer VIS01 shows plain asphalt)
    strip("brickPave", -C, C, w0, w1, 0.024); for (const z of [w0 - 0.4, w1]) strip("white", -C, C, z, z + 0.4, 0.045);   // v4: the crosswalk at the plaza's corner, south of the bus road (VIS01)
  }

  // ======== the plaza's furniture (kit) and the Roseland sign (own) ========
  const PY = 0.07;                                                  // the paving's surface
  // v11: the bed along the tower and the wall beside it (VIS01) takes the place of two that stood off them, one of them on the walk's line
  // v12: VIS01's beds, each [X, Z, width, depth, seed, angle]: along Michigan Avenue (AM), along the bus road's walk (AR) and by the stair
  const AM = -Math.atan2(DM[1], DM[0]), AR = -Math.atan2(RE[1], RE[0]);
  const BEDS = [[-12.9, AZ0 - 1.65, 10, 2.6, 5, 0], [0.1, -31.2, 12, 3.4, 3, AM], [6.6, -21.6, 4.6, 2.8, 13, AM], [18.9, -6.2, 6.5, 2.6, 11, AM], [-23.6, -29.6, 12, 3.8, 2, AR], [-39, -17.6, 7, 3, 7, 0]];
  const turned = ([X, Z, , , , ry], a, b) => [X + a * Math.cos(ry) + b * Math.sin(ry), Z - a * Math.sin(ry) + b * Math.cos(ry)];   // a point of a bed: a along it, b across it
  // each [X, Z, angle]: three at the walk's end, the others backed onto a bed, facing the plaza
  const SEATS = [...[-3.2, 0.8, 3.4].map((d) => [-12.9 + d, FOOT[1] - 0.35, Math.PI]), [...turned(BEDS[1], -2.6, 2.05), AM], [...turned(BEDS[1], 2.6, 2.05), AM], [...turned(BEDS[4], 2, 2.3), AR], [...turned(BEDS[5], 0, -1.9), Math.PI]];
  for (const [X, Z, w, d, sd, ry] of BEDS) { flat("bed", [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([i, j]) => turned([X, Z, w, d, sd, ry], i * w / 2, j * d / 2)), 0.115); put(K.planter({ width: w - 0.7, depth: d - 0.7, curb: 0.1, seed: sd, density: 0.8 }), X, 0.1, Z, ry); }
  SEATS.forEach(([X, Z, r], i) => put(K.bench(), X, i === 1 || i === 2 ? 0.092 : PY, Z, r));
  // v11 (VIS01): the bollards stand along the plaza's edge, from the shelters round the corner and on down Michigan Avenue
  const POSTS = [];
  { const e = 0.35, path = [...roadUs(UC - 22, UC).map((u) => roadPt(u, RHW + WK + e)), ...corner(1, CR - WK - e).slice(1)]; for (let Z = roadPt(U_ROW, RHW + CR)[1]; Z < 8; Z += 0.5) path.push([mX(-MROW, Z) - e / DM[1], Z]);
    let d = 0, last = path[0]; for (const q of path) { const l = Math.hypot(q[0] - last[0], q[1] - last[1]); let k = 2.2 - d; for (; k <= l; k += 2.2) { const X = last[0] + (q[0] - last[0]) * k / l, Z = last[1] + (q[1] - last[1]) * k / l; if (PIERS.every((p) => Math.hypot(X - p, Z) > 2.2)) { put(K.bollard(), X, PY, Z); POSTS.push([X, Z]); } } d = l - (k - 2.2); last = q; } }
  for (const dz of [-0.9, 1.0]) put(K.bikeRack({ n: 7 }), STAIR_FOOT - 9, PY, -SZ + dz);               // under the main stair's low end, 6-12 m up the flight (VIS01)
  // v9: VIS01's shelters: two standing-seam wings folded up from a valley beam, on a row of paired posts; a bench under each
  const shelter = K.builder("bus canopy");
  { const L = 10, w = 2.6, yv = 3.5, rise = 0.75, t = 0.1, n = 4;
    for (const sg of [-1, 1]) { const zi = sg * 0.12, zo = sg * w, P = (x, z, y) => [x, y, z], yo = yv + rise;
      const up = [P(-L / 2, zi, yv + t), P(L / 2, zi, yv + t), P(L / 2, zo, yo + t), P(-L / 2, zo, yo + t)], dn = [P(-L / 2, zi, yv), P(L / 2, zi, yv), P(L / 2, zo, yo), P(-L / 2, zo, yo)];
      if (sg > 0) { shelter.quad("roof", up[3], up[2], up[1], up[0], 4); shelter.quad("soffit", ...dn, 4); } else { shelter.quad("roof", ...up, 4); shelter.quad("soffit", dn[3], dn[2], dn[1], dn[0], 4); }
      const a = sg * -Math.atan2(rise, w - 0.12), zc = (zi + zo) / 2, yc = yv + rise / 2 + t, len = Math.hypot(rise, w - 0.12);
      for (let i = 1; i < 16; i++) { const x = -L / 2 + i * L / 16; K.ibox(shelter, "roof", x - 0.015, x + 0.015, yc - 0.03, yc + 0.045, zc - len / 2, zc + len / 2, [a, 0, 0]); }
      K.ibox(shelter, "white", -L / 2 - 0.05, L / 2 + 0.05, yo - 0.04, yo + t + 0.04, zo - sg * 0.02, zo + sg * 0.06);
      for (let i = 0; i < n; i++) { const x = -L / 2 + 1.1 + i * (L - 2.2) / (n - 1); K.strut(shelter, "steel", [x, yv - 0.1, 0], [x, yo - 0.08, sg * (w - 0.15)], 0.14, 0.09); } }
    K.ibox(shelter, "steel", -L / 2, L / 2, yv - 0.14, yv + 0.05, -0.16, 0.16);
    for (let i = 0; i < n; i++) { const x = -L / 2 + 1.1 + i * (L - 2.2) / (n - 1); for (const d of [-0.12, 0.12]) K.ibox(shelter, "steel", x + d - 0.05, x + d + 0.05, -0.02, yv - 0.1, -0.08, 0.08); K.ibox(shelter, "steel", x - 0.26, x + 0.26, -0.02, 0.04, -0.2, 0.2); }
  }
  const shelter0 = shelter.done();
  for (const u of [X0 - 11, uAtX(-71)]) { const [X, Z] = roadPt(u, RHW + 2.3), [bx, bz] = roadPt(u, RHW + 3), ry = roadDir(u); put(shelter0.clone(), X, PY, Z, ry); put(K.bench({ length: 2.4 }), bx, PY, bz, ry + Math.PI); SEATS.push([bx, bz, ry]); }   // v12 (VIS01): one by the corner's crosswalk, one on the straight leg
  for (const u of [uAtX(-79), X0 - 24, X0 - 2]) { const [X, Z] = roadPt(u, RHW + 0.7); put(K.lightPole({ height: 7 }), X, PY, Z, -Math.PI / 2 + roadDir(u)); }
  { const [X, Z] = roadPt(X0 - 2, RHW + WK + 1.4); put(K.pylon({ name: "Michigan Ave" }), X, 0, Z); }   // v4: at the plaza's corner (it stood in Michigan Ave)
  // the "Roseland" sign in the planting southeast of the entrance, facing southeast (VIS03; VIS02 shows it by the pier)
  box("stone", 24.3, 24.7, 0, 1.36, 3.2, 6.8); box("bed", 23.4, 26.0, 0, 0.115, 2.4, 7.6); { const pb = K.builder("sign bed"); K.plantBed(pb, 24.95, 25.85, 2.6, 7.4, 0.1, 17, 3, 0.36); K.plantBed(pb, 23.5, 24.1, 2.6, 7.4, 0.1, 18, 3, 0.8); S.add(pb.done()); }   // low in front, so the sign reads   // v7: by the pier south-east of the doors (the stair now crosses its old place)
  const rs = plane("roseland", 3.4, 1.2); rs.position.set(24.725, 0.74, 5); rs.rotation.y = Math.PI / 2;

  // ======== trees, people, buses and a train (kit) ========
  const T = [];
  for (let Z = -82; Z <= 20; Z += 11) { const X = mX(11.5, Z); if (Math.abs(Z) > 11) T.push({ x: X, z: Z, height: 9, crown: 3.0 }); }
  for (let Z = -86; Z <= -44; Z += 11) T.push({ x: mX(-11.5, Z), z: Z, height: 9, crown: 3.0 });
  for (const [X, Z] of [[80, -40], [95, -55], [110, -30], [70, -62], [102, -14], [-80, 18], [-50, 20], [-20, 22], [10, 21], [36, 19], [-100, -30], [-120, -20]])
    T.push({ x: X, z: Z, height: 10, crown: 3.4 });
  const TT = T.map((t, i) => ({ ...t, seed: i + 3, detail: 1 })).filter((t) => roadDist(t.x, t.z) > RHW + 2.5);   // v4: none on the bus road or its sidewalk
  // tree grates for the trees on paving (2026-11-28: no tree stands on bare paving; v4: and on the west plaza)
  { const gg = new THREE.BoxGeometry(1.5, 0.1, 1.5), gm = K.M.darkSteel;
    for (const t of TT) if ((t.z > -18 && t.z < 12 && t.x > mX(MROW, t.z) && t.x < 86) || inside(PLAZA_W, t.x, t.z)) put(new THREE.Mesh(gg, gm), t.x, 0.05, t.z); }
  put(K.trees(TT), 0, 0, 0);   // detail 1: a lighter glTF
  // v11 (Steven): nobody stands in a bed, a bench, a bollard or somebody else: whoever would is moved to the nearest clear spot
  { const stood = [], near = (X, Z, [x, z, w, d, ry], m) => { const c = Math.cos(ry), n = Math.sin(ry), a = X - x, b = Z - z; return Math.abs(a * c - b * n) < w / 2 + m && Math.abs(a * n + b * c) < d / 2 + m; };
    const HOUSE = [[AX0 - 0.6, AZ0 - 0.6], [AX1 + TW + 0.6, AZ0 - 0.6], [BW[0] + 0.7, BW[1]], [wallX(AZ1) + 0.7, AZ1 + 0.6], [AX0 - 0.6, AZ1 + 0.6]];
    const clear = (X, Z, y) => stood.every(([x, z, h]) => Math.abs(h - y) > 1 || Math.hypot(X - x, Z - z) > 0.95) && (y > 1 || (BEDS.every(([x, z, w, d, , ry]) => !near(X, Z, [x, z, w, d, ry], 0.65)) && !inside(HOUSE, X, Z) && (X > 30 || inside(PLAZA_W, X, Z))
      && SEATS.every(([x, z, ry]) => !near(X, Z, [x, z, 1.8, 0.5, ry], 0.45)) && POSTS.every(([x, z]) => Math.hypot(X - x, Z - z) > 0.5)));
    const people = (o, X, y, Z, ry = 0) => { const c = K.crowd({ ...o, merge: false }), cs = Math.cos(ry), sn = Math.sin(ry);
      for (const f of c.children) { const { x, z } = f.position, w = (dx, dz) => [X + (x + dx) * cs + (z + dz) * sn, Z - (x + dx) * sn + (z + dz) * cs];
        let dx = 0, dz = 0; for (let i = 1; !clear(...w(dx, dz), y) && i < 6000; i++) { const a = i * 2.4, r = 0.12 * Math.sqrt(i); dx = y > 1 ? r : r * Math.cos(a); dz = y > 1 ? 0 : r * Math.sin(a); }
        f.position.x += dx; f.position.z += dz; stood.push([...w(dx, dz), y]); }
      put(c, X, y, Z, ry); };
    people({ n: 26, width: 50, depth: 18, seed: 4, walkers: 0.6 }, -14, PY, -24);
    people({ n: 8, width: 18, depth: 5, seed: 8, walkers: 0.6 }, 60, PY, -14.8);
    people({ n: 6, width: 7, depth: 3, seed: 9, walkers: 0.6 }, BW[0] + 5.5 * DM[0] + 3.2 * NM[0], 0.095, BW[1] + 5.5 * DM[1] + 3.2 * NM[1], Math.atan2(NM[0], NM[1]));   // v7: at the doors
    people({ n: 9, width: 90, depth: 1.6, seed: 5 }, -8, PLAT + 0.01, -EDGE - 2.4);
    people({ n: 6, width: 70, depth: 1.6, seed: 6 }, -8, PLAT + 0.01, EDGE + 2.4); }
  // v4: the bus road is one-way toward Michigan Avenue, so both buses face that way: one at the shelters, one on the leg
  put(K.bus({ route: "119", dest: "119 Michigan", number: "1844" }), -71, 0, RZ + 1.2, 0);
  { const u = X0 - 14, [X, Z] = road(u); put(K.bus({ route: "115", dest: "115 Pullman", number: "1902" }), X, 0, Z, roadDir(u)); }
  if (train) put((makeTrain || K.train)({ cars: 8, number: 7101, dest: "130th" }), (P0 + P1) / 2, TOR, TC);

  // merge the station's meshes by material (fewer draw calls, a smaller glTF), then turn it into place
  const baked = K.bake(S, "rle-michigan-station");
  baked.position.set(ox, 0, oz);
  baked.rotation.y = Math.atan2(-AX[1], AX[0]);                   // local +X to the southeast, +Z to the southwest
  root.add(baked);
  return root;
}
