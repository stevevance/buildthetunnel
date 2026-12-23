// The CTA Red Line Extension's 130th Street station, the new southern terminal of the Red Line, between Altgeld Gardens
// (and the oval lawn of the park east of it) and the Kensington Branch, south of the E 130th St overpass. Walsh-VINCI
// Transit Community Partners (design-build, contract awarded August 2024); construction summer 2027 to spring 2029,
// service in 2030. Not part of the CrossTowner network and not in any film: a standalone model, for fun and for sharing as
// glTF, like salt-shed.js. Version 2 (November 28, 2026): rebuilt on the RLE parts kit (rle-kit.js) with the dimensions
// read from CTA's 2022 Final EIS plan-and-profile sheets (refs/rle/DIMENSIONS.md, dimensions.json).
// Version 3 (November 28, 2026): on kit v3 (the platform signs' address line "1300 E | 13000 S"; the E number is estimated
// from the longitude, 2.6 km east of State Street), lighter (37 people instead of 52, baked into one mesh and one material;
// the walk's trees at icosahedron detail 1), and the plaza's and the walk's trees 15 m tall with high crowns, as VIS02 draws
// them; re-checked against VIS01 and VIS02 with cameras solved by least squares (scratchpad rle/polish2/solve.py). It uses
// no kit pier or stair (the overpass is its own), and no rendering shows a standing monolith sign. 191,893 triangles,
// 64 materials (as exported to glTF).
// Version 4 (November 28, 2026): side platforms and a stub end (Steven, 2026-11-28: "it looks like 130th has side platforms
// and a stub end track whereas our flyover shows the track continuing beyond where it should"). Two side platforms, 520 ft
// (158.5 m) long and 4.4 m wide, outside Tracks 1 and 2, which stay 13'-0" apart (no swing); both tracks end in bumpers
// under the closed section at the entrance block's north face (about 289+99 at the bumper heads), and a concourse at
// platform level crosses the track ends to join the platforms; the yard lead ends in a bumper 6 m north of the west
// platform. Nothing runs on beside the stationhouse any more. The stationhouse, plaza, bus canopy and lot don't move.
// Version 5 (November 28, 2026): the buses lie along the sawtooth bays' long curbs, westbound with their doors at the curb
// (Steven: "buses pull in and are parallel to the long side of the sawtooth"), the teeth turned to suit. Nothing else moved:
// CTA's January 2026 site plan, georeferenced to OpenStreetMap's streets, puts the track ends about 130 m north of v4 and
// the 2022 sheets put them about 100 m south, so the station's position is unresolved (NOTES.md, "RLE 130th v5").
//
// What it draws, north to south:
//   - The E 130th St overpass (about 277+80 to 278+40), with the road 5.85 m over the top of rail, on fill either side.
//   - Three tracks on ballast on a low fill: the yard lead (west), Track 1 (southbound) and Track 2 (northbound), 3.96 m
//     apart under the overpass; a double crossover between Tracks 1 and 2 and a crossover from Track 1 to the yard lead,
//     between 278+80 and 284+40, just south of the overpass. The yard lead ends in a bumper north of the platforms (v4).
//     Third rail outside, with cover boards.
//   - Two side platforms (v4), 158.5 m, 4.4 m wide, 1.07 m over the rails, the west one against the station's west wall,
//     the east one with a glass railing on its back; their middle under open white canopies, their south part under a
//     closed white roof behind the station's red glass screen; the north 30 m open.
//   - The stub end: Tracks 1 and 2 end in bumpers under the closed section, and a concourse joins the two platforms across
//     the track ends and leads into the entrance block.
//   - The station's west wall along the tracks (dark brick, the red screen above it, the white "ALTGELD GARDENS" panel);
//     the entrance block (red brick, taller, its glass front under a dark canopy, the roundel and "130th Station"); and the
//     long dark-brick stationhouse to its south, beside the tail tracks.
//   - West of it: the plaza (pavers, brick seat terraces stepping down from the wall, round concrete seats, a grid of
//     trees, bollards, lights, bike racks), the tree-lined walk to the park road, the bus area with its flat white canopy
//     across the apron and five sawtooth bays on its south side, the park-and-ride lot north of the plaza, and the park road.
//
// Where the numbers come from:
//   - Track and heights: CTA, Red Line Extension Final EIS (August 2022), Appendix F plan and profile, sheets CT-1029 and
//     CT-1030 (refs/rle/DIMENSIONS.md and dimensions.json): stationing (south is +), three tracks 13'-0" (3.96 m) apart,
//     Track 2 swinging to 35'-2" (10.71 m) from Track 1 by 286+00, the full spread 286+00 to 293+40, the crossovers 278+80
//     to 284+40, the track ends at 293+40 (no bumpers labeled), the 130th St overpass at 277+80 to 278+40, and the profile:
//     top of rail (TOR) 12.17 ft north of 287+00, rising to 13.11 at 290+00 and back to 12.26 at 293+00, over existing
//     ground of 5.3 to 8.3 ft. The model's ground is flat, at 6.95 ft on the drawings' datum (the mean of the ground from
//     287+00 to 293+00), so the rails stand 1.59 to 1.88 m over it (the sheets give 1.46 to 2.15 m over the uneven ground),
//     and the overpass's road (31.35 ft) 7.44 m over it, 5.85 m over the rails.
//   - Where: the drawings' plan sheets (1 in = 50 ft, with their north arrow) put 130th St's overpass 466 m (278+10 to
//     293+40) and the diagonal road at about 281+10 375 m north of the track ends. Measured that way from OpenStreetMap's
//     E 130th St (ways 435502180, 773670630) and that road (24068369), where they cross the RLE construction ways, the track
//     ends fall 19 to 30 m north of OpenStreetMap's bumpers; the model takes 24 m. The tracks' line and heading (24.1
//     degrees east of south) and their offsets across still follow OpenStreetMap's ways 1523188664, 1524103136 and
//     1524103154, which agree with the drawings' spacing within 0.7 m. Chicago Cityscape's stations_cta (gid 149) and the
//     repo's RLE GTFS stop are 75 and 160 m off and aren't used.
//   - Design: CTA's renderings (transitchicago.com/rle/renderings): the plaza views of June 18, 2026 (VIS01 to VIS03), the
//     January 16, 2026 meeting board (site plan, aerial), and the April 8, 2025 stationhouse and aerial views. The site
//     plan gives the order (platform, closed section, entrance block, stationhouse along the tracks), the platform's length
//     (about 128 m, with the closed part), the bus canopy across the apron with the sawtooth bays on its south side. The
//     renderings give the massing, the materials and the plaza. Version 3 read an island from them and the 2022 drawings;
//     version 4 follows Steven's reading of the 2026 renderings (side platforms, a stub end): VIS01 and the January 2026
//     aerial show lawn and trees east of the closed section and no track beside the stationhouse, and the site plan's
//     track strip ends at the building's north end. June 2026 replaces January's kiss-and-ride loop with the parking
//     lot, and the April 2025 solar-panelled canopies with flat white roofs; this follows June 2026.
//   Assumed (in no published drawing): the platforms' height (1.07 m over TOR, the 7000-series floor), width (4.4 m, as in
//   the other three stations) and edges (1.55 m from the track centres); the stub end's exact position (the 2022 sheets
//   end all three tracks at about 293+20 to 293+50, beside where the stationhouse now stands; v4 ends them at the entrance
//   block, as the 2026 renderings show); the concourse across the track ends, and how riders get down from it to the
//   plaza (inside the entrance block, not modelled); the yard lead's end north of the platforms (no rendering shows a
//   third track beside the station); the crossovers' exact form (one double, one single); the
//   stationhouse's plan and heights (entrance block 8.2 m, the rest 6 m), read from the renderings and the site plan;
//   the west wall's 4 m offset from the yard lead (the site plan draws no yard lead, so the buildings move 4 m west for
//   it); the bus area, the lot, the plaza's layout, trees, lights, people and buses; the overpass's structure.
//   Left out: the Kensington Branch east of the tracks, the forest preserve road, signals, fare equipment, the inside.
//   Reference images: model-library/rle-130th/rle-130th.md.
//
//   import * as THREE from "three";
//   import { buildRle130th, RLE_130TH_CENTRE } from "./rle-130th.js";
//   scene.add(buildRle130th({ THREE, origin: RLE_130TH_CENTRE }));
//
// Coordinates are local meters, x east, z south, y up, from `origin` ([lon, lat]; by default the film's, Roosevelt Rd at the
// lakefront). Pass { origin: RLE_130TH_CENTRE } to put the frame's origin (version 3's island centre line at 293+40; since
// version 4 the running tracks' centre line is at s = -3.375 and the stub end at t = -103.8) at (0, 0, 0), on the ground. (Version 1 put that point at OpenStreetMap's bumpers, 24 m further south-south-east.) It needs a
// browser (or another DOM with <canvas>): the textures are painted on canvas, here and in the kit. Nothing random.
//
// Version 8 (December 22, 2026): the finish 103rd and 111th Streets got (the kit's finish "fine"), for what this ground-level
// station has. The walls are fine brick (dark, and red round the entrance); the entrance's glass is a real recessed front on
// each side of its corner, on lit lobbies, between red piers (VIS02, VIS03); the stationhouse has windows with frames and
// glass; the screen over the west wall is see-through perforated red panels in frames; the platforms have picket railings,
// blue-and-white edges and white canopies with standing seams; the plaza (VIS02) has gravel tree pits, grey discs and a winding
// band in its paving, planted beds of grasses, warm brick terraces; leafy trees, softer asphalt, cars with cabins and wheels.
// Errors put right: the terraces hid the lower half of the white panel (steps 0.3 m, not 0.45); the overpass's side slopes faced inward and didn't show, and its ends stood open (now solid fill
// with wing walls); round seats, crossovers, stall paint and paving shared planes and flickered; the floating pieces. New option:
// parkingLot: false leaves out the park-and-ride (the Development Map draws no parking lots).
// 202,870 triangles, 55 materials.
import { rleKit } from "../rle-kit/rle-kit.js";

export const RLE_130TH_BBOX = [-87.59712, 41.65528, -87.59262, 41.66034];   // [west, south, east, north], round everything drawn
export const RLE_130TH_CENTRE = [-87.593221, 41.656015];         // the frame's origin: v3's island centre line at 293+40
const FILM_ORIGIN = [-87.620063, 41.863968];

// ---- the station's own frame: t along the tracks (+ to the south-south-east, 0 at 293+40), s across (+ east-north-east)
const ANG = Math.atan2(0.408, 0.913);                            // 24.1 degrees east of south, from OpenStreetMap's tracks
const AX = [Math.sin(ANG), Math.cos(ANG)];                       // along, as [x, z]
const EX = [Math.cos(ANG), -Math.sin(ANG)];                      // across, to the east-north-east
const FT = 0.3048;
const T_OF = (sta) => (sta - 29340) * FT;                        // stationing (feet, e.g. 28600 for 286+00) to t
// track centres (s): all three straight, 13'-0" (3.96 m) apart. Version 4: side platforms outside the two running tracks,
// so Track 2 no longer swings east to 35'-2" for an island (s = 0 stays where version 3's island centre line was, so the
// frame and RLE_130TH_CENTRE don't move; the running tracks' centre line is now at s = -3.375)
const S_T1 = -10.71 / 2, S_YL = S_T1 - 3.96, S_T2N = S_T1 + 3.96;
const S_MID = (S_T1 + S_T2N) / 2;
const sT2 = () => S_T2N;
// top of rail over the model's ground, from the FEIS profile (TOR on Track 2, every 100 ft; the ground taken as 6.95 ft)
const G0 = 6.95;
const PROFILE = [[26700, 12.17], [28600, 12.17], [28700, 12.32], [28800, 12.62], [28900, 12.92], [29000, 13.11], [29100, 12.86],
  [29200, 12.56], [29300, 12.26], [29340, 12.20]];
const torY = (t) => {
  const sta = t / FT + 29340;
  if (sta <= PROFILE[0][0]) return (PROFILE[0][1] - G0) * FT;
  for (let i = 1; i < PROFILE.length; i++) if (sta <= PROFILE[i][0]) {
    const [a, ya] = PROFILE[i - 1], [b, yb] = PROFILE[i];
    return (ya + (yb - ya) * (sta - a) / (b - a) - G0) * FT;
  }
  return (PROFILE[PROFILE.length - 1][1] - G0) * FT;
};
const OVERPASS = { t: (T_OF(27780) + T_OF(27840)) / 2, w: 18.3, road: (31.35 - G0) * FT };
// The stub end (version 4, Steven 2026-11-28, from CTA's 2026 renderings and site plan): Tracks 1 and 2 end in bumpers under
// the closed section, at the entrance block's north face, not at 293+40 beside the stationhouse as the 2022 sheets have them
const EN_T0 = T_OF(29020) + 2;                                   // the entrance block's north face (where version 3 put it): -95.5
const T_RAIL = EN_T0 - 5.7;                                      // the running tracks' rail ends (the bumpers' heads 2.6 m north)
const T_BUMP = T_RAIL - 2.6;                                     // the bumper heads: a train stops just north of here
// two side platforms, 520 ft (158.5 m) long, 4.4 m wide, edges 1.55 m from the track centres (as in 103rd, 111th, Michigan),
// running from the stub-end concourse north; joined across the track ends by the concourse (T_RAIL + 0.2 to EN_T0)
const PLAT = { t0: T_RAIL + 0.2 - 158.5, t1: T_RAIL + 0.2, w: 4.4, h: 1.07, eW: S_T1 - 1.55, eE: S_T2N + 1.55 };
const P3_T0 = T_OF(28600);                                       // version 3's platform north end: the lot and the plaza keep it
const YL_END = PLAT.t0 - 6;                                      // the yard lead's rail end, north of the west platform
const SHED_T = -140;                                             // where the closed section (white roof, red screen) begins
const WALL_S = S_YL - 2.8;                                       // the west wall along the tracks
const NORTH = -505;                                              // the model's north edge

function local(origin) {
  const KX = 111320 * Math.cos(origin[1] * Math.PI / 180), KY = 111070;
  return (lon, lat) => [(lon - origin[0]) * KX, (origin[1] - lat) * KY];
}
// The ground the model stands on, as closed rings of local meters [x0, z0, x1, z1, ..., x0, z0], for clearing OpenStreetMap's
// buildings: the station, its plaza, bus area and parking (one ring), and the tracks' right-of-way north of it to the
// overpass (another).
export function rle130thSite(origin = FILM_ORIGIN) {
  const [cx, cz] = local(origin)(...RLE_130TH_CENTRE);
  const P = (s, t) => [cx + s * EX[0] + t * AX[0], cz + s * EX[1] + t * AX[1]];
  const ring = (pts) => { const r = pts.flatMap(([s, t]) => P(s, t)); return [...r, r[0], r[1]]; };
  return [
    ring([[-108, -240], [12, -240], [12, 6], [-108, 6]]),
    ring([[-20, NORTH], [14, NORTH], [14, -240], [-20, -240]]),
  ];
}

// the station's buildings, for the Development Map's `replaces`, as closed rings of local meters: the entrance block, the
// stationhouse's two parts, and the closed section over the platforms' south end
export function rle130thBuildingFootprints(origin = RLE_130TH_CENTRE) {
  const [cx, cz] = local(origin)(...RLE_130TH_CENTRE), t1 = EN_T0 + 18, e = WALL_S + 0.2;
  return [[-26, e, EN_T0, t1], [-25, e, t1, -43], [-22, e, -43, -12], [WALL_S - 0.45, PLAT.eE + PLAT.w + 0.3, SHED_T, EN_T0]]
    .map(([a, b, c, d]) => [[a, c], [b, c], [b, d], [a, d], [a, c]].flatMap(([s, t]) => [cx + s * EX[0] + t * AX[0], cz + s * EX[1] + t * AX[1]]));
}

export function buildRle130th({ THREE, origin = FILM_ORIGIN, parkingLot = true }) {
  const [cx, cz] = local(origin)(...RLE_130TH_CENTRE);
  const K = rleKit({ THREE, finish: "fine" });
  const g = new THREE.Group();
  g.name = "rle-130th";
  g.position.set(cx, 0, cz);
  const f = new THREE.Group();                                   // the station's frame: local x = s, local z = t
  f.rotation.y = ANG;
  g.add(f);
  const kf = new THREE.Group();                                  // the kit's frame inside it: kit x = -t (north), kit z = s
  kf.rotation.y = Math.PI / 2;
  f.add(kf);
  const kitParts = new THREE.Group(); kitParts.name = "kit-parts"; kf.add(kitParts);
  const loose = new THREE.Group(); loose.name = "trees-people"; kf.add(loose);   // kept as they are (vertex colours, matcaps)
  // place a kit part at (s, y, t), its +x turned to point along (ds, dt) (default: north, up the line)
  const put = (o, s, y, t, dir = [0, -1], into = kitParts) => {
    o.position.set(-t, y, s); o.rotation.y = Math.atan2(-dir[0], -dir[1]); into.add(o); return o;
  };

  // the kit's boxes, instanced, given in this frame: s0..s1, y0..y1, t0..t1 (the kit's x is -t, its z is s)
  const kb = K.builder("fittings"), ib = (k, s0, s1, y0, y1, t0, t1) => K.ibox(kb, k, -t1, -t0, y0, y1, s0, s1);
  const beds = K.builder("beds"), plants = (s0, s1, t0, t1, y, seed, n = 1.6, size = 1) => K.plantBed(beds, -t1, -t0, s0, s1, y, seed, n, size);

  // ======== textures, painted in code ========
  const canvas = (w, h) => { const cv = document.createElement("canvas"); cv.width = w; cv.height = h; return [cv, cv.getContext("2d")]; };
  const texOf = (cv, repeat = true) => {
    const t = new THREE.CanvasTexture(cv);
    t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
    if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping;
    return t;
  };
  const hash = K.hash;
  const grid = (base, line, n, noise) => {                       // pavers, concrete, asphalt: n x n cells a repeat
    const [cv, c] = canvas(256, 256);
    c.fillStyle = base; c.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 400 * noise; i++) { c.fillStyle = `rgba(${hash(i) > 0.5 ? "255,255,255" : "0,0,0"},0.07)`; c.fillRect(hash(i + 1) * 256, hash(i + 2) * 256, 2, 2); }
    c.strokeStyle = line; c.lineWidth = 1.5;
    for (let i = 0; i <= n; i++) { const p = i * 256 / n; c.beginPath(); c.moveTo(p, 0); c.lineTo(p, 256); c.moveTo(0, p); c.lineTo(256, p); c.stroke(); }
    return texOf(cv);
  };
  const roundel = (c, x, y, r) => {
    c.fillStyle = "#ffffff"; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill();
    c.fillStyle = "#c60c30"; c.beginPath(); c.arc(x, y, r * 0.86, 0, 7); c.fill();
    c.fillStyle = "#ffffff"; c.font = `italic bold ${r * 0.9}px Helvetica, Arial, sans-serif`;
    c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("cta", x, y + r * 0.04);
  };
  const signTex = (() => {                                       // on the red brick: "130th Station" and the roundel, 9 m x 1.8 m
    const [cv, c] = canvas(1024, 205);
    c.clearRect(0, 0, 1024, 205);                                // (v8: on the brick itself)
    c.fillStyle = "#ffffff"; c.font = "500 70px Helvetica, Arial, sans-serif"; c.textAlign = "right"; c.textBaseline = "middle";
    c.fillText("130th Station", 820, 106);
    roundel(c, 920, 102, 80);
    return texOf(cv, false);
  })();
  const muralTex = (() => {                                      // the white panel on the wall by the terraces
    const [cv, c] = canvas(1024, 160);
    c.fillStyle = "#efeeea"; c.fillRect(0, 0, 1024, 160);
    c.fillStyle = "#56565a"; c.font = "bold 96px Helvetica, Arial, sans-serif"; c.textAlign = "center"; c.textBaseline = "middle";
    c.fillText("ALTGELD GARDENS", 512, 84);
    return texOf(cv, false);
  })();
  const grassTex = (() => {                                      // mown lawn, 8 m
    const [cv, c] = canvas(256, 256); c.fillStyle = "#829e54"; c.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 5000; i++) { c.fillStyle = hash(i) > 0.5 ? "rgba(45,75,25,0.16)" : "rgba(180,195,105,0.14)"; c.fillRect(hash(i + 7) * 256, hash(i + 13) * 256, 2, 3); }
    return texOf(cv);
  })();
  const gravelTex = (() => { const [cv, c] = canvas(128, 128); c.fillStyle = "#a9a7a2"; c.fillRect(0, 0, 128, 128);
    for (let i = 0; i < 2600; i++) { c.fillStyle = ["rgba(60,58,55,0.35)", "rgba(255,255,255,0.35)", "rgba(120,115,108,0.4)"][Math.floor(hash(i * 1.7) * 3)]; c.fillRect(hash(i + 3) * 128, hash(i + 11) * 128, 2.5, 2.5); } return texOf(cv); })();
  const M = {};
  const mat = (k, o, map, scale) => { M[k] = { m: new THREE.MeshStandardMaterial({ roughness: 0.85, metalness: 0, ...o, map: map || null }), scale: scale || null }; };
  // the kit's materials where it has the look; [the kit's, metres a repeat]
  const use = (k, m, t = 1) => { M[k] = { m, scale: [t, t] }; };
  use("brickDark", K.brick("#61585c"), 2); use("brickRed", K.brick("#b22c2b"), 2); use("brickWarm", K.brick("#ad6a54"), 2);
  use("coping", K.M.white); use("white", K.M.white); use("steel", K.M.darkSteel); use("concrete", K.M.formed, 3); use("walk", K.M.walk, 6);
  use("asphalt", K.M.asphalt, 8); use("bridge", K.M.formed, 3); use("glass", K.M.windscreen); use("disc", K.M.under); use("bed", K.M.bed, 3);
  mat("roof", { color: 0xe8e8e5, roughness: 0.75 });
  mat("pavers", {}, grid("#c4c3be", "#adaca7", 6, 2), [3.6, 3.6]);
  mat("paversWarm", {}, grid("#cbab92", "#b39078", 8, 2), [2.4, 2.4]);
  mat("grass", {}, grassTex, [8, 8]);
  mat("fill", { color: 0xe6e2c4 }, M.grass.m.map, [8, 8]);                              // the grassed slopes of the track fill
  mat("subgrade", { color: 0x7d776d });
  mat("sign", { roughness: 0.6, transparent: true, alphaTest: 0.4 }, signTex);
  mat("mural", {}, muralTex);
  mat("gravel", {}, gravelTex, [1.5, 1.5]);
  mat("yellow", { color: 0xd9ab2c });

  // ======== geometry of our own, collected a material at a time in the frame's coordinates (s, y, t) ========
  const B = {};
  const bin = (k) => B[k] || (B[k] = { p: [], n: [], u: [] });
  const face = (k, a, b, c, d, n, uv) => {                       // a quad a-b-c-d, counter-clockwise seen from n
    const q = bin(k);
    for (const [p, w] of [[a, uv[0]], [b, uv[1]], [c, uv[2]], [a, uv[0]], [c, uv[2]], [d, uv[3]]]) {
      q.p.push(p[0], p[1], p[2]); q.n.push(n[0], n[1], n[2]); q.u.push(w[0], w[1]);
    }
  };
  // a box centered at (s, y, t) with sizes (ws, h, wt), y its bottom, turned `yaw` about its vertical axis
  const box = (k, s, y, t, ws, h, wt, o = {}) => {
    const yaw = o.yaw || 0, cs = Math.cos(yaw), sn = Math.sin(yaw);
    const sc = M[k].scale || [1, 1], whole = !!o.whole;
    const P = (a, b, c) => [s + a * cs + c * sn, y + b, t - a * sn + c * cs];
    const R = (v) => [v[0] * cs + v[2] * sn, v[1], -v[0] * sn + v[2] * cs];
    const hx = ws / 2, hz = wt / 2;
    const uv = (w, hh) => whole ? [[0, 0], [1, 0], [1, 1], [0, 1]] : [[0, 0], [w / sc[0], 0], [w / sc[0], hh / sc[1]], [0, hh / sc[1]]];
    const F = o.faces || (y <= 0.001 ? "nsewt" : "nsewtb");      // (v8: no underside on the ground)
    if (F.includes("e")) face(k, P(hx, 0, hz), P(hx, 0, -hz), P(hx, h, -hz), P(hx, h, hz), R([1, 0, 0]), uv(wt, h));
    if (F.includes("w")) face(k, P(-hx, 0, -hz), P(-hx, 0, hz), P(-hx, h, hz), P(-hx, h, -hz), R([-1, 0, 0]), uv(wt, h));
    if (F.includes("s")) face(k, P(-hx, 0, hz), P(hx, 0, hz), P(hx, h, hz), P(-hx, h, hz), R([0, 0, 1]), uv(ws, h));
    if (F.includes("n")) face(k, P(hx, 0, -hz), P(-hx, 0, -hz), P(-hx, h, -hz), P(hx, h, -hz), R([0, 0, -1]), uv(ws, h));
    if (F.includes("t")) face(k, P(-hx, h, hz), P(hx, h, hz), P(hx, h, -hz), P(-hx, h, -hz), [0, 1, 0], uv(ws, wt));
    if (F.includes("b")) face(k, P(-hx, 0, -hz), P(hx, 0, -hz), P(hx, 0, hz), P(-hx, 0, hz), [0, -1, 0], uv(ws, wt));
  };
  const span = (k, s0, s1, y0, y1, t0, t1, o) => box(k, (s0 + s1) / 2, y0, (t0 + t1) / 2, s1 - s0, y1 - y0, t1 - t0, o);
  const flat = (k, s0, s1, t0, t1, y) => span(k, s0, s1, y - 0.01, y, t0, t1, { faces: "t" });
  // a flat sign or panel on a wall: facing -s (west), +t (south), +s or -t, its center at (s, y, t), w wide and h tall
  const panel = (k, side, s, y, t, w, h) => {
    const d = 0.04;
    if (side === "w") box(k, s - d / 2, y - h / 2, t, d, h, w, { faces: "w", whole: true });
    if (side === "e") box(k, s + d / 2, y - h / 2, t, d, h, w, { faces: "e", whole: true });
    if (side === "s") box(k, s, y - h / 2, t + d / 2, w, h, d, { faces: "s", whole: true });
    if (side === "n") box(k, s, y - h / 2, t - d / 2, w, h, d, { faces: "n", whole: true });
  };
  // a flat-topped prism over a convex outline [[s, t], ...], y0 to y1
  const prism = (k, pts, y0, y1) => {
    const area = pts.reduce((a, p, i) => { const q = pts[(i + 1) % pts.length]; return a + p[0] * q[1] - q[0] * p[1]; }, 0);
    const P = area > 0 ? pts : [...pts].reverse(), q = bin(k), sc = M[k].scale || [1, 1];
    for (let i = 1; i + 1 < P.length; i++) for (const p of [P[0], P[i + 1], P[i]]) { q.p.push(p[0], y1, p[1]); q.n.push(0, 1, 0); q.u.push(p[0] / sc[0], p[1] / sc[1]); }
    for (let i = 0; i < P.length; i++) {
      const a = P[i], b = P[(i + 1) % P.length], n = [b[1] - a[1], 0, -(b[0] - a[0])], l = Math.hypot(n[0], n[2]);
      face(k, [b[0], y0, b[1]], [a[0], y0, a[1]], [a[0], y1, a[1]], [b[0], y1, b[1]], [n[0] / l, 0, n[2] / l], [[0, 0], [l / sc[0], 0], [l / sc[0], (y1 - y0) / sc[1]], [0, (y1 - y0) / sc[1]]]);
    }
  };
  // a cross-section [[s, y], ...] (a closed outline, counter-clockwise seen from the north) swept from t0 to t1, with the
  // section's s shifted by ds(t); used for the track fill and the overpass's road fill. Sides only (and the top as drawn)
  const sweep = (k, sec, t0, t1, n, ds = () => 0, dy = () => 0) => {
    for (let i = 0; i < n; i++) {
      const ta = t0 + (t1 - t0) * i / n, tb = t0 + (t1 - t0) * (i + 1) / n;
      for (let j = 0; j + 1 < sec.length; j++) {
        const [s0, y0] = sec[j], [s1, y1] = sec[j + 1];
        const a = [s0 + ds(ta, s0), y0 + dy(ta, y0), ta], b = [s1 + ds(ta, s1), y1 + dy(ta, y1), ta], c = [s1 + ds(tb, s1), y1 + dy(tb, y1), tb], d = [s0 + ds(tb, s0), y0 + dy(tb, y0), tb];
        const nn = [-(y1 - y0), s1 - s0, 0], l = Math.hypot(nn[0], nn[1]) || 1;
        face(k, a, d, c, b, [nn[0] / l, nn[1] / l, 0], [[0, 0], [tb - ta, 0], [tb - ta, Math.hypot(s1 - s0, y1 - y0)], [0, Math.hypot(s1 - s0, y1 - y0)]]);
      }
    }
  };

  // ======== the ground: lawn under the whole site ========
  flat("grass", -112, 40, NORTH, 30, 0);

  // ======== the track fill: a low embankment, its top 0.5 m under the rails, 2:1 grassed slopes ========
  {
    const tEnd = EN_T0 + 1, n = 60;                               // to the entrance block (v4: no tail tracks beyond)
    // (v8: from the platforms' north end on, the station's west wall holds the fill in; its slope ran on through the wall and
    // over the terraces and the entrance's corner)
    const ts = Array.from({ length: n + 1 }, (_, i) => NORTH + (tEnd - NORTH) * i / n), cutT = PLAT.t0 + 0.02; ts.push(cutT); ts.sort((a, b) => a - b);
    { const h = torY(cutT) - 0.5, w0 = S_YL - 3.0; face("fill", [w0 - 2 * h, 0, cutT], [w0, 0, cutT], [w0, h, cutT], [w0, h, cutT], [0, 0, 1], [[0, 0], [0.5, 0], [0.5, 0.2], [0.5, 0.2]]); }
    for (let i = 0; i <= n; i++) {
      const ta = ts[i], tb = ts[i + 1], held = ta >= cutT - 0.001;
      const sec = (t) => { const w0 = held ? WALL_S - 0.1 : S_YL - 3.0, w1 = PLAT.eE + PLAT.w + 1.0, h = torY(t) - 0.5; return [[held ? w0 - 0.01 : w0 - 2 * h, 0], [w0, h], [w1, h], [w1 + 2 * h, 0]]; };
      const A = sec(ta), Bq = sec(tb);
      for (let j = 0; j < 3; j++) {
        const k = j === 1 ? "subgrade" : "fill";
        const a = [A[j][0], A[j][1], ta], b = [A[j + 1][0], A[j + 1][1], ta], c = [Bq[j + 1][0], Bq[j + 1][1], tb], d = [Bq[j][0], Bq[j][1], tb];
        const nn = [-(A[j + 1][1] - A[j][1]), A[j + 1][0] - A[j][0], 0], l = Math.hypot(nn[0], nn[1]);
        face(k, a, d, c, b, [nn[0] / l, nn[1] / l, 0], [[0, 0], [1.06, 0], [1.06, 0.35], [0, 0.35]]);
      }
      if (i === n) { const q = Bq; face("fill", [q[0][0], 0, tb], [q[3][0], 0, tb], [q[2][0], q[2][1], tb], [q[1][0], q[1][1], tb], [0, 0, 1], [[0, 0], [1, 0], [1, 1], [0, 1]]); }
    }
  }

  // ======== the tracks: the kit's ballasted track, chained in short straight pieces along each centre line ========
  // A piece's rails sit at the profile's height at its middle; the line itself is straight here (OpenStreetMap's ways bend
  // less than 0.3 m over the model's 500 m), so only Track 2's swing and the crossovers need the short pieces.
  const trackPath = (path, side, step, dy = 0) => {                      // path: [[s, t], ...]; side: the third rail "inside"/"outside"/"none"
    for (let i = 0; i + 1 < path.length; i++) {
      const [sa, ta] = path[i], [sb, tb] = path[i + 1];
      const L = Math.hypot(sb - sa, tb - ta), n = Math.max(1, Math.ceil(L / step));
      for (let j = 0; j < n; j++) {
        const s0 = sa + (sb - sa) * j / n, t0 = ta + (tb - ta) * j / n, s1 = sa + (sb - sa) * (j + 1) / n, t1 = ta + (tb - ta) * (j + 1) / n;
        const l = Math.hypot(s1 - s0, t1 - t0), tm = (t0 + t1) / 2;
        const p = K.ballastedTrack({ length: l + 0.02, tracks: [0], railTop: 0.5, thirdRail: side });
        put(p, (s0 + s1) / 2, torY(tm) - 0.5 + dy, tm, [s0 - s1, t0 - t1]);
      }
    }
  };
  trackPath([[S_YL, NORTH], [S_YL, YL_END]], "inside", 40);                       // the yard lead (third rail to the west), a stub
  trackPath([[S_T1, NORTH], [S_T1, T_RAIL]], "inside", 40);                       // Track 1, to the stub end
  trackPath([[S_T2N, NORTH], [S_T2N, T_RAIL]], "outside", 40);                    // Track 2, the same
  // crossovers: a double crossover between Tracks 1 and 2 (279+00 to 280+80), and Track 1 to the yard lead (282+60 to 284+00)
  const XA = [T_OF(27900), T_OF(28080)], XB = [T_OF(28260), T_OF(28400)];
  trackPath([[S_T1, XA[0]], [S_T2N, XA[1]]], "none", 60, -0.004);   // (v8: 4 and 8 mm lower, so rails that cross don't share a plane)
  trackPath([[S_T2N, XA[0]], [S_T1, XA[1]]], "none", 60, -0.008);
  trackPath([[S_T1, XB[0]], [S_YL, XB[1]]], "none", 60, -0.004);
  // bumpers at the ends: their heads face north, their frames run back to the end of the rails
  for (const [s, t] of [[S_T1, T_RAIL], [S_T2N, T_RAIL], [S_YL, YL_END]]) put(K.bumper({ tor: 0.5 }), s, torY(t) - 0.478, t - 2.6, [0, 1]);

  // ======== the side platforms (kit), their canopies (kit), the stub-end concourse and the closed section ========
  // v4: two side platforms outside Tracks 1 and 2, the west one backing onto the station's west wall, the east one onto the
  // lawn; the tracks end in bumpers at T_RAIL and a concourse at platform level crosses the track ends to join the two
  // platforms and lead into the entrance block (how it gets down to the plaza, inside the block, is not modelled)
  const pmid = (PLAT.t0 + PLAT.t1) / 2, plen = PLAT.t1 - PLAT.t0;
  const yN = torY(PLAT.t0), yS = torY(PLAT.t1), ymid = (yN + yS) / 2, grade = Math.atan2(yS - yN, plen);
  const platTop = (t) => yN + (yS - yN) * (t - PLAT.t0) / plen + PLAT.h;  // the walking surface at t
  const whiteRoof = M.roof.m;   // the renderings' roofs are white
  const tc0 = P3_T0 + 4, tc1 = SHED_T;                            // the open canopies: over version 3's stretch; the north 30 m open
  for (const [se, dir, rz] of [[PLAT.eW, [0, 1], grade], [PLAT.eE, [0, -1], -grade]]) {   // west (facing -s), east (+s)
    const p = K.platform({ kind: "side", length: plen, width: PLAT.w, tor: 0.5, height: PLAT.h, base: -(ymid - 0.5), name: "130th",
      railing: false, screens: [[-plen / 2 + 50, -plen / 2 + 62], [-plen / 2 + 80, -plen / 2 + 92]], signHeight: 2.4,
      grid: "1300 E | 13000 S" });
    put(p, se, ymid - 0.5, pmid, dir); p.rotation.z = rz;
    const c = K.canopy({ length: tc1 - tc0, kind: "single", width: PLAT.w + 0.3, clear: 3.0, bay: 9, pitch: 0.25 });
    put(c, se, platTop((tc0 + tc1) / 2), (tc0 + tc1) / 2, dir); c.rotation.z = rz;
    c.traverse((o) => { if (o.isMesh && o.material === K.M.roof) o.material = whiteRoof; });
  }
  const BACK_E = PLAT.eE + PLAT.w, BACK_W = PLAT.eW - PLAT.w;     // the platforms' back edges (s)
  // railings: the east platform's back edge under the open sky and canopy (glass in steel), both platforms' north ends
  // (v8: the kit's white picket railing)
  { const at = (s, t) => [-t, platTop(t), s];
    K.picketRail(kb, at(BACK_E - 0.06, PLAT.t0 + 0.06), at(BACK_E - 0.06, SHED_T));
    for (const [a, b] of [[BACK_W + 0.1, PLAT.eW - 0.1], [PLAT.eE + 0.1, BACK_E - 0.1]]) K.picketRail(kb, at(a, PLAT.t0 + 0.06), at(b, PLAT.t0 + 0.06)); }
  // the strip between the west platform's back and the wall, just under the platform's surface
  span("concrete", WALL_S - 0.05, BACK_W, 0, Math.min(platTop(PLAT.t0), platTop(PLAT.t1)) - 0.03, PLAT.t0 + 0.05, PLAT.t1);
  // the concourse across the track ends, at platform level, its north face over the rail ends (a glass guard along it)
  const yC = platTop(PLAT.t1);
  span("concrete", BACK_W, BACK_E, 0, yC, PLAT.t1, EN_T0);
  span("glass", PLAT.eW, PLAT.eE, yC, yC + 1.1, PLAT.t1, PLAT.t1 + 0.06);
  for (let k = 0; k <= 4; k++) { const s = PLAT.eW + 0.05 + k * (PLAT.eE - PLAT.eW - 0.1) / 4; ib("darkSteel", s - 0.03, s + 0.03, yC - 0.05, yC + 1.1, PLAT.t1 - 0.02, PLAT.t1 + 0.08); }
  span("steel", PLAT.eW, PLAT.eE, yC + 1.1, yC + 1.16, PLAT.t1 - 0.01, PLAT.t1 + 0.07);
  const shedY = platTop(SHED_T) + 3.0;                            // the closed section's roof (underside), level with the canopies
  span("roof", WALL_S - 0.3, BACK_E + 0.4, shedY, shedY + 0.45, SHED_T, EN_T0);
  span("white", WALL_S - 0.42, BACK_E + 0.52, shedY + 0.2, shedY + 0.72, SHED_T - 0.05, SHED_T + 0.3);
  for (let t = SHED_T + 0.9; t < EN_T0 - 0.2; t += 0.62) ib(M.roof.m, WALL_S + 0.12, BACK_E + 0.28, shedY + 0.43, shedY + 0.52, t - 0.015, t + 0.015);   // standing seams
  span("white", BACK_E + 0.3, BACK_E + 0.5, shedY - 0.2, shedY + 0.7, SHED_T, EN_T0);
  span("brickRed", WALL_S - 0.45, WALL_S + 0.1, shedY + 0.2, shedY + 0.75, SHED_T, EN_T0);   // the red parapet over the screen
  for (let t = SHED_T + 4; t < PLAT.t1; t += 9) box("white", BACK_E - 0.3, platTop(t), t, 0.35, shedY - platTop(t) + 0.05, 0.35);   // columns on the east platform
  span("brickDark", BACK_E, BACK_E + 0.3, 0, platTop(SHED_T) + 1.1, SHED_T, EN_T0);          // the closed section's east wall
  for (let t = SHED_T; t <= EN_T0; t += 2.25) ib("darkSteel", BACK_E + 0.2, BACK_E + 0.34, platTop(SHED_T) + 1.05, shedY + 0.02, Math.min(t, EN_T0 - 0.05) - 0.035, Math.min(t, EN_T0 - 0.05) + 0.035);
  span("glass", BACK_E + 0.25, BACK_E + 0.28, platTop(SHED_T) + 1.1, shedY, SHED_T, EN_T0);    // and its glass above

  // ======== the west wall: dark brick to above the platform, the red screen over it to the roofs ========
  const WALL_H = 3.4;
  span("brickDark", WALL_S - 0.45, WALL_S, 0, WALL_H, PLAT.t0, EN_T0);
  span("coping", WALL_S - 0.5, WALL_S + 0.05, WALL_H, WALL_H + 0.12, PLAT.t0, EN_T0);
  span("concrete", WALL_S - 0.5, WALL_S - 0.4, 0, 0.3, PLAT.t0, EN_T0);                       // its base course
  // v8: perforated panels, see-through, in frames 1.5 m apart, heavier every third, a rail at mid height (VIS03)
  { const y0 = WALL_H + 0.12, y1 = shedY + 0.2, sc = WALL_S - 0.38, n = Math.round((EN_T0 - SHED_T) / 1.5), st = (EN_T0 - SHED_T) / n, u = (EN_T0 - SHED_T) / 0.45, v = (y1 - y0) / 0.45;
    kb.quad("redMesh", [-SHED_T, y0, sc], [-EN_T0, y0, sc], [-EN_T0, y1, sc], [-SHED_T, y1, sc], 1, [[0, 0], [u, 0], [u, v], [0, v]]);
    for (let i = 0; i <= n; i++) { const t = Math.max(SHED_T + 0.05, Math.min(EN_T0 - 0.05, SHED_T + i * st)), w = i % 3 ? 0.03 : 0.055; ib("redSolid", sc - 0.05, sc + 0.06, y0 - 0.02, y1 + 0.02, t - w, t + w); if (i % 3 === 0) ib("darkSteel", sc + 0.06, sc + 0.2, y0 - 0.02, y1 + 0.02, t - 0.06, t + 0.06); }
    for (const y of [y0, (y0 + y1) / 2, y1 - 0.1]) ib("redSolid", sc - 0.03, sc + 0.04, y, y + 0.08, SHED_T, EN_T0); }
  for (let t = PLAT.t0; t <= SHED_T; t += 3) ib("steel", WALL_S - 0.3, WALL_S - 0.18, WALL_H + 0.1, platTop(PLAT.t0) + 2.66, t - 0.035 + 0.04, t + 0.035 + 0.04);
  ib("steel", WALL_S - 0.31, WALL_S - 0.17, platTop(PLAT.t0) + 2.6, platTop(PLAT.t0) + 2.68, PLAT.t0, SHED_T);
  span("glass", WALL_S - 0.26, WALL_S - 0.23, WALL_H + 0.1, platTop(PLAT.t0) + 2.6, PLAT.t0, SHED_T);     // a glass screen above the wall
  panel("mural", "w", WALL_S - 0.45, 2.0, EN_T0 - 14, 17, 2.6);

  // ======== the entrance block and the stationhouse ========
  const EN = { s0: -26, s1: WALL_S + 0.2, t0: EN_T0, t1: EN_T0 + 18, h: 8.2 };
  // v8: red brick with two openings, one each side of the plaza corner, each a recessed glass front onto its own lit lobby
  const GH = 4.7, ENW = [EN.t0 + 4, EN.t0 + 17], ENN = [EN.s0 + 0.9, EN.s0 + 8.1];
  span("brickRed", EN.s0, EN.s1, 0, EN.h, EN.t0, EN.t1, { faces: "es" });
  for (const [a, b, y0, y1] of [[EN.t0, ENW[0], 0, EN.h], [ENW[1], EN.t1, 0, EN.h], [ENW[0], ENW[1], GH, EN.h]]) span("brickRed", EN.s0, EN.s1, y0, y1, a, b, { faces: "w" });
  for (const [a, b, y0, y1] of [[EN.s0, ENN[0], 0, EN.h], [ENN[1], EN.s1, 0, EN.h], [ENN[0], ENN[1], GH, EN.h]]) span("brickRed", a, b, y0, y1, EN.t0, EN.t1, { faces: "n" });
  put(K.glassFront({ width: 13, height: GH, brick: "#b22c2b", recess: 0.9, lobby: 6, canopy: false }), EN.s0, 0, (ENW[0] + ENW[1]) / 2, [0, 1]);
  put(K.glassFront({ width: 7.2, height: GH, brick: "#b22c2b", recess: 0.7, lobby: 3.7, canopy: false }), (ENN[0] + ENN[1]) / 2, 0, EN.t0, [-1, 0]);
  for (let i = 1; i < 5; i++) span("brickRed", EN.s0 + 0.02, EN.s0 + 0.8, 0.02, GH, ENW[0] + i * 2.6 - 0.4, ENW[0] + i * 2.6 + 0.4);   // the piers between its panes (VIS02)
  span("coping", EN.s0 - 0.1, EN.s1 + 0.1, EN.h, EN.h + 0.25, EN.t0 - 0.1, EN.t1 + 0.1);
  span("roof", EN.s0 + 0.3, EN.s1 - 0.3, EN.h + 0.05, EN.h + 0.29, EN.t0 + 0.3, EN.t1 - 0.3, { faces: "t" });
  span("steel", EN.s0 - 2.2, EN.s0, 4.9, 5.25, EN.t0, EN.t0 + 17.5);     // the dark canopy over the doors
  span("steel", EN.s0 - 2.2, EN.s0 + 9, 4.9, 5.25, EN.t0 - 2.2, EN.t0);
  panel("sign", "w", EN.s0, 6.9, EN.t0 + 9, 8.5, 1.7);
  panel("sign", "n", EN.s0 + 6.5, 6.9, EN.t0, 8.5, 1.7);
  // the long stationhouse beside the tail tracks: dark brick, punched windows, a white roof and coping, a penthouse
  const SH = [{ s0: -25, t0: EN.t1, t1: -43 }, { s0: -22, t0: -43, t1: -12 }], SH_H = 6.0;
  for (const p of SH) {
    span("brickDark", p.s0, WALL_S + 0.2, 0, SH_H, p.t0, p.t1);
    span("coping", p.s0 - 0.1, WALL_S + 0.3, SH_H, SH_H + 0.25, p.t0, p.t1 + 0.1);
    span("roof", p.s0 + 0.2, WALL_S, SH_H + 0.05, SH_H + 0.29, p.t0, p.t1, { faces: "t" });
    span("concrete", p.s0 - 0.05, p.s0 + 0.05, 0, 0.3, p.t0 + 0.05, p.t1 + 0.05);
    // v8: windows in pairs with a plain bay between (VIS02), a light frame proud of the brick, glass, a mullion and a sill
    const n = Math.floor((p.t1 - p.t0 - 3) / 2.6); for (let i = 0; i < n; i++) { if (i % 3 === 2) continue; const t = p.t0 + 2.4 + i * 2.6;
      ib("steel", p.s0 - 0.05, p.s0 + 0.05, 1.05, 3.45, t - 0.8, t + 0.8); ib("busGlass", p.s0 - 0.075, p.s0 + 0.03, 1.15, 3.35, t - 0.7, t + 0.7); ib("steel", p.s0 - 0.1, p.s0, 1.15, 3.35, t - 0.03, t + 0.03); ib("steel", p.s0 - 0.1, p.s0, 2.6, 2.66, t - 0.7, t + 0.7); ib("steel", p.s0 - 0.13, p.s0, 0.98, 1.06, t - 0.86, t + 0.86); }
  }
  for (let i = 0; i < 3; i++) { const s = SH[1].s0 + 2.2 + i * 2.7, t = SH[1].t1; ib("steel", s - 0.8, s + 0.8, 1.05, 3.45, t - 0.05, t + 0.05); ib("busGlass", s - 0.7, s + 0.7, 1.15, 3.35, t - 0.03, t + 0.075); ib("steel", s - 0.03, s + 0.03, 1.15, 3.35, t, t + 0.1); }
  ib("stainless", -25.06, -24.9, 0, 2.3, -45.6, -44.4);           // a staff door
  span("brickDark", -21, -15, SH_H, SH_H + 2.2, EN.t1 + 2, EN.t1 + 26);   // the penthouse over the north end
  span("coping", -21.1, -14.9, SH_H + 2.2, SH_H + 2.4, EN.t1 + 1.9, EN.t1 + 26.1);
  for (let i = 0; i < 5; i++) { const s = -18 + (i % 2) * 2.6, t = -36 + i * 5, y = SH_H + 0.25;   // rooftop units: a curb, a cabinet with louvres, a fan
    ib("darkSteel", s - 0.7, s + 0.7, y, y + 0.2, t - 1, t + 1); ib("steel", s - 0.8, s + 0.8, y + 0.18, y + 1.15, t - 1.1, t + 1.1); ib("darkSteel", s - 0.45, s + 0.45, y + 1.14, y + 1.24, t - 0.45, t + 0.45);
    for (let k = 0; k < 5; k++) ib("darkSteel", s - 0.84, s - 0.78, y + 0.32 + k * 0.16, y + 0.38 + k * 0.16, t - 0.9, t + 0.9); if (i < 4) ib("steel", -17.2, -16.7, y, y + 0.45, t + 1.05, t + 3.95); }
  for (const [s, t] of [[-20, -88], [-16, -82], [-18.5, -84]]) { ib("steel", s - 0.6, s + 0.6, EN.h + 0.25, EN.h + 0.9, t - 0.6, t + 0.6); ib("darkSteel", s - 0.35, s + 0.35, EN.h + 0.88, EN.h + 0.98, t - 0.35, t + 0.35); }

  // ======== the plaza, the seat terraces, the walk to the road ========
  const PZ = { s0: -62, t0: SHED_T + 2, t1: EN.t1 };
  flat("pavers", PZ.s0, WALL_S - 0.45, PZ.t0, EN.t0 - 2.2, 0.06);
  flat("pavers", PZ.s0, EN.s0, EN.t0 - 2.2, PZ.t1, 0.06); flat("pavers", EN.s0, WALL_S - 0.45, EN.t0 - 2.2, EN.t0, 0.06);   // (v8: up to the doors; grass showed there)
  flat("pavers", -96, PZ.s0, -126, -104, 0.06);                   // the walk west to the road's crosswalk
  flat("paversWarm", -30, WALL_S - 0.45, PZ.t0 + 4, EN.t0 - 3, 0.085);   // the terraces' warm paving
  // brick seat terraces, stepping down from the wall to the plaza, with planting between
  for (let i = 0; i < 4; i++) span("brickWarm", WALL_S - 0.45 - 4 - i * 2.2, WALL_S - 0.45 - 4 - i * 2.2 + 2.2, 0, 0.3 * (4 - i), PZ.t0 + 10 + i * 1.5, EN.t0 - 6 - i * 0.8);
  for (let i = 0; i < 3; i++) span("brickWarm", -27 + i * 0.9, -25.5 + i * 0.9, 0, 0.45 * (i + 1), PZ.t0 + 6, PZ.t0 + 20);
  // the bed behind the terraces, along the wall as far as the white panel, tall grasses in it (VIS03)
  span("brickWarm", WALL_S - 4.44, WALL_S - 0.5, 0, 0.5, PZ.t0 + 2, EN_T0 - 23.5); span("bed", WALL_S - 4.2, WALL_S - 0.52, 0.4, 0.53, PZ.t0 + 2.24, EN_T0 - 23.74, { faces: "t" });
  plants(WALL_S - 4.1, WALL_S - 0.8, PZ.t0 + 2.4, EN_T0 - 23.9, 0.52, 4, 1.5, 1.15);
  for (const [s, t] of [[-36, -112], [-33, -108], [-38, -104], [-44, -110], [-41, -100]]) {     // round concrete seats
    kb.cyl("formed", -t, s, 0.8, 0, 0.47, 24);        // v8: true cylinders
  }
  // v8 (VIS02): gravel tree pits instead of strips; grey discs and a winding band set in the paving
  const PITS = []; for (let s = -58; s <= -34; s += 8) for (let t = PZ.t0 + 9; t <= -96; t += 8) PITS.push([s, t]);
  for (const [s, t] of PITS) flat("gravel", s - 1.25, s + 1.25, t - 1.5, t + 1.5, 0.085);
  const disc = (s, t, rr) => { const q = bin("disc"); for (let k = 0; k < 28; k++) { const a = k * Math.PI / 14, b = a + Math.PI / 14; for (const p of [[s, t], [s + rr * Math.cos(b), t + rr * Math.sin(b)], [s + rr * Math.cos(a), t + rr * Math.sin(a)]]) { q.p.push(p[0], 0.085, p[1]); q.n.push(0, 1, 0); q.u.push(0, 0); } } };
  for (const [s, t, rr] of [[-90, -109, 1.5], [-82, -121.5, 1.1], [-72, -108.5, 1.7], [-66.5, -122, 1], [-54, -109, 1.6], [-46, -125.4, 1.4], [-46, -108.6, 1.1], [-38, -125, 1.6], [-54, -101.4, 1.2], [-54, -125, 1]]) disc(s, t, rr);
  { const bt = (s) => -117 + 1.55 * Math.sin((s + 95) / 7.2), N = 72, at = (i) => -95.5 + i * 60 / N; for (let i = 0; i < N; i++) { const a = at(i), b = at(i + 1); face("disc", [a, 0.085, bt(a) + 0.38], [b, 0.085, bt(b) + 0.38], [b, 0.085, bt(b) - 0.38], [a, 0.085, bt(a) - 0.38], [0, 1, 0], [[0, 0], [1, 0], [1, 1], [0, 1]]); } }
  // planted bed between the plaza and the parking (VIS01)
  span("bed", PZ.s0 + 1, -19, 0, 0.05, PZ.t0 - 2.7, PZ.t0 - 0.2, { faces: "t" }); plants(PZ.s0 + 1.3, -19.3, PZ.t0 - 2.5, PZ.t0 - 0.4, 0.04, 9, 1.1, 1);

  // ======== the park road, the bus apron and its canopy, the parking ========
  flat("asphalt", -105, -96, NORTH + 60, 30, 0.03);              // the park road
  flat("walk", -110, -105.16, NORTH + 60, 30, 0.07); span("concrete", -105.16, -105, 0, 0.11, NORTH + 60, 30);
  for (let t = NORTH + 63; t < 26; t += 9) if (t < -132 || t > -104) flat("white", -100.56, -100.44, t, t + 3, 0.055);   // lane dashes            // its sidewalk
  // the crosswalk over the road (S Greenwood Ave) to the walk. Version 6: the second one, at t -60 to -40, ended in the bus
  // apron's open asphalt (no sidewalk on the road's east side there) and is gone
  for (let t = -126; t < -106; t += 1.4) flat("white", -105, -96, t, t + 0.7, 0.055);
  // the bus apron, from the road to the stationhouse
  flat("asphalt", -96, -22, EN.t1 - 6, -6, 0.03);
  flat("asphalt", -96, PZ.s0, EN.t0 - 4, EN.t1 - 6, 0.03);
  // the bus canopy: a flat white roof on two rows of columns, across the apron; the island under it, sawtooth bays to the south
  const BC = { s0: -84, s1: -34, t0: -66, t1: -53, y: 5.0 };
  span("concrete", BC.s0, BC.s1, 0, 0.18, BC.t0, BC.t1);
  // A tooth: the curb runs out 2.8 m over each 9.6 m bay, deepest at its east (+s) end. Version 5 (Steven, 2026-11-28:
  // "buses pull in and are parallel to the long side of the sawtooth"): the teeth face the other way from v4, so that a bus
  // pulls in westbound (-s) along a tooth's long side with its doors (on its right) at the curb and its nose at the step of
  // the tooth to its west; a block at the island's west end gives the first bay its step.
  const BAY = { pitch: 9.6, deep: 3.2, shallow: 0.4 };
  const BAY_U = [8.8 / Math.hypot(8.8, 2.8), 2.8 / Math.hypot(8.8, 2.8)];   // along a tooth's long side, to the east (+s, +t)
  const BAY_N = [-BAY_U[1], BAY_U[0]];                                       // out from that curb, into the apron
  const bayCurb = (i) => [BC.s0 + 1 + i * BAY.pitch, BC.t1 + BAY.shallow];  // the west end of bay i's long curb
  span("concrete", BC.s0, BC.s0 + 1, 0, 0.18, BC.t1, BC.t1 + BAY.deep);
  for (let i = 0; i < 5; i++) {
    const s0 = BC.s0 + 1 + i * BAY.pitch;
    prism("concrete", [[s0, BC.t1], [s0 + 9.6, BC.t1], [s0 + 9.6, BC.t1 + BAY.deep], [s0 + 8.8, BC.t1 + BAY.deep], [s0, BC.t1 + BAY.shallow]], 0, 0.18);
  }
  for (let s = BC.s0 + 2; s <= BC.s1 - 1; s += 8) for (const t of [BC.t0 + 2.5, BC.t1 - 2.5]) box("white", s, 0.18, t, 0.35, BC.y - 0.18, 0.35);
  span("white", BC.s0 - 2, BC.s1 + 1.5, BC.y, BC.y + 0.5, BC.t0 - 1.5, BC.t1 + 1.5);
  span("roof", BC.s0 - 1.9, BC.s1 + 1.4, BC.y + 0.5, BC.y + 0.55, BC.t0 - 1.4, BC.t1 + 1.4, { faces: "t" });
  // v8: the canopy's ribbed roof, beams on each pair of columns, base plates, lights (VIS01)
  for (let s = BC.s0 - 1.3; s < BC.s1 + 1; s += 0.62) ib("steel", s - 0.015, s + 0.015, BC.y + 0.53, BC.y + 0.61, BC.t0 - 1.38, BC.t1 + 1.38);
  for (let s = BC.s0 + 2; s <= BC.s1 - 1; s += 8) { ib("steel", s - 0.13, s + 0.13, BC.y - 0.32, BC.y + 0.02, BC.t0 - 0.9, BC.t1 + 0.9); for (const t of [BC.t0 + 2.5, BC.t1 - 2.5]) ib("darkSteel", s - 0.28, s + 0.28, 0.16, 0.22, t - 0.28, t + 0.28); for (const t of [BC.t0 + 4.2, BC.t1 - 4.2]) ib("lamp", s + 2.4, s + 4.8, BC.y - 0.06, BC.y + 0.01, t - 0.08, t + 0.08); }
  for (let s = BC.s0 + 4; s < BC.s1; s += 9.6) for (const t of [BC.t0 + 4.5, BC.t1 - 4.5]) put(K.bench({ length: 2.2 }), s, 0.18, t, [1, 0]);
  // bus bay markings
  // bus bay markings (v5): each bay's outer edge, a line parallel to its curb 3.3 m out, the length of a bus
  for (let i = 0; i < 5; i++) {
    const [ps, pt] = bayCurb(i), a = 0.5 + 6.25, o = 3.3;
    box("white", ps + a * BAY_U[0] + o * BAY_N[0], 0.03, pt + a * BAY_U[1] + o * BAY_N[1], 0.15, 0.025, 12.5, { yaw: Math.atan2(BAY_U[0], BAY_U[1]) });
  }
  // Version 6 (Steven, 2026-11-28: "we cant have trees growing out of asphalt or a crosswalk to nowhere"): curbed planted
  // strips under the trees that stood on the apron's asphalt: one along the plaza's south edge, broken for a crosswalk to the
  // bus island (paved where it breaks; the plaza is flush, so no ramp there, and a curb ramp up onto the island's north
  // curb), and one along the apron's west edge by the road, south of the buses' way in
  const plantedStrip = (s0, s1, t0, t1) => { span("concrete", s0, s1, 0, 0.15, t0, t1); span("bed", s0 + 0.15, s1 - 0.15, 0, 0.175, t0 + 0.15, t1 - 0.15, { faces: "t" }); plants(s0 + 0.35, s1 - 0.35, t0 + 0.35, t1 - 0.35, 0.16, Math.round(-s0), 0.9, 1); };
  plantedStrip(-66, -49, EN.t1, EN.t1 + 3); plantedStrip(-44, -36, EN.t1, EN.t1 + 3);
  plantedStrip(-96, -89, -46, -6);
  flat("pavers", -49, -44, EN.t1, EN.t1 + 3, 0.06);
  for (let s = -49; s < -44; s += 1.4) flat("white", s, s + 0.7, EN.t1 + 3.2, BC.t0 - 1.6, 0.055);
  face("concrete", [-49, 0.03, BC.t0 - 1.4], [-44, 0.03, BC.t0 - 1.4], [-44, 0.18, BC.t0], [-49, 0.18, BC.t0], [0, 0.994, -0.107], [[0, 0], [1, 0], [1, 1], [0, 1]]);
  // the park-and-ride, north of the plaza: rows of 2.7 m stalls, a planted strip along the wall
  const LOT = { t0: P3_T0 - 10, t1: PZ.t0 - 3 };
  if (parkingLot) flat("asphalt", -96, WALL_S - 6, LOT.t0, LOT.t1, 0.03);
  span("grass", WALL_S - 6, WALL_S - 0.5, 0, 0.15, P3_T0 + 2, PZ.t0);
  const STALL = [[-24.5, -19], [-37, -31.5], [-42.5, -37], [-55, -49.5], [-60.5, -55], [-73, -67.5], [-78.5, -73]];
  if (parkingLot) {
    for (const [s0, s1] of STALL) for (let t = LOT.t0 + 4; t <= LOT.t1 - 3.9; t += 2.7) flat("white", s0, s1, t - 0.05, t + 0.05, 0.052);
    for (const s of [-39.75, -57.75, -75.75]) { span("concrete", s - 0.75, s + 0.75, 0, 0.17, LOT.t0 + 6, LOT.t1 - 6); span("grass", s - 0.6, s + 0.6, 0, 0.2, LOT.t0 + 6.15, LOT.t1 - 6.15, { faces: "t" }); }
    // the cars, about two thirds full, the same every build: a body, a tapered glass cabin, a roof, two axles of wheels
    const UB = new THREE.BoxGeometry(1, 1, 1), cab = new THREE.BoxGeometry(1, 1, 1), axle = new THREE.CylinderGeometry(0.33, 0.33, 1, 8); axle.rotateX(Math.PI / 2);
    { const a = cab.attributes.position; for (let i = 0; i < a.count; i++) if (a.getY(i) > 0) { a.setX(i, a.getX(i) * 0.7); a.setZ(i, a.getZ(i) * 0.84); } cab.computeVertexNormals(); }
    const cars = K.builder("cars"), paints = ["#9aa1a8", "#3e4653", "#a83a32", "#eeeeea", "#70777d", "#e6e6e2", "#2e3134"].map((c) => new THREE.Color(c)), O = new THREE.Object3D();
    const at = (k, geo, x, y, z, l, h, w, tint) => { O.position.set(x, y, z); O.scale.set(l, h, w); O.updateMatrix(); cars.inst(k, geo, O.matrix.clone(), tint); };   // x along the car
    let car = 0;
    STALL.forEach(([s0, s1], row) => { for (let t = LOT.t0 + 5.35; t < LOT.t1 - 5; t += 2.7) {
      car++; if (hash(car * 1.7) < 0.35) continue;
      const sc = (s0 + s1) / 2, d = row % 2 ? 0.2 : -0.2, c = paints[Math.floor(hash(car + 9) * paints.length)], suv = hash(car + 4) > 0.5 ? 0.18 : 0;
      at("white", UB, sc, 0.62, t, 4.5, 0.62, 1.8, c); at("busGlass", cab, sc + d, 1.17 + suv / 2, t, suv ? 3.3 : 2.7, 0.52 + suv, 1.66); at("white", UB, sc + d, 1.435 + suv, t, (suv ? 3.3 : 2.7) * 0.72, 0.07, 1.42, c);
      for (const e of [-1.4, 1.4]) at("black", axle, sc + e, 0.36, t, 1, 1, 1.84);
    } });
    const cg = cars.done(); put(cg, 0, 0, 0, [1, 0]); }             // (its x is s, its z is t)

  // ======== the 130th St overpass: a deck over the three tracks, the road on fill either side ========
  {
    const t0 = OVERPASS.t - OVERPASS.w / 2, t1 = OVERPASS.t + OVERPASS.w / 2, yr = OVERPASS.road;
    const a0 = S_YL - 7, a1 = S_T2N + 9;                          // the abutments
    span("bridge", a0, a1, yr - 1.6, yr, t0, t1);                  // the deck and its girders
    for (const tt of [t0 + 0.25, t1 - 0.25]) span("bridge", a0 - 40, a1 + 30, yr - 0.05, yr + 1.0, tt - 0.25, tt + 0.25);   // parapets
    flat("asphalt", a0 - 40, a1 + 30, t0 + 0.5, t1 - 0.5, yr + 0.02);
    for (const [s0, s1] of [[a0 - 1.2, a0], [a1, a1 + 1.2]]) span("bridge", s0, s1, 0, yr - 1.6, t0 - 0.5, t1 + 0.5);
    // girders under the deck, the road's lines
    for (let i = 0; i < 8; i++) { const t = t0 + 1.2 + i * (t1 - t0 - 2.4) / 7; ib("formed", a0 + 0.02, a1 - 0.02, yr - 2.1, yr - 1.55, t - 0.25, t + 0.25); }
    const tm = (t0 + t1) / 2; for (const d of [-0.14, 0.14]) flat("yellow", a0 - 40, a1 + 30, tm + d - 0.05, tm + d + 0.05, yr + 0.045); for (let s = a0 - 39; s < a1 + 27; s += 6) for (const d of [-3.6, 3.6]) flat("white", s, s + 2.4, tm + d - 0.06, tm + d + 0.06, yr + 0.045);
    // the road's fill, sloping 2:1 away from the deck's edges. v8: solid, its slopes facing out (they faced in, and didn't show),
    // a concrete wing wall at the abutment's end and a grassed face where the model stops
    const g2 = 2 * yr, slopeN = [0, 0.894, -0.447], slopeS = [0, 0.894, 0.447], uvF = (w) => [[0, 0], [w / 8, 0], [w / 8, 2.08], [0, 2.08]];
    for (const [s0, s1] of [[a0 - 40, a0 - 1.2], [a1 + 1.2, a1 + 30]]) {
      face("fill", [s1, 0, t0 - g2], [s0, 0, t0 - g2], [s0, yr, t0], [s1, yr, t0], slopeN, uvF(s1 - s0)); face("fill", [s0, 0, t1 + g2], [s1, 0, t1 + g2], [s1, yr, t1], [s0, yr, t1], slopeS, uvF(s1 - s0));
      flat("fill", s0, s1, t0, t1, yr);
      const k = (s) => (s === a0 - 1.2 || s === a1 + 1.2) ? "bridge" : "fill";
      face(k(s0), [s0, 0, t0 - g2], [s0, 0, t1 + g2], [s0, yr, t1], [s0, yr, t0], [-1, 0, 0], [[0, 0], [16, 0], [11, 2.5], [5, 2.5]]);
      face(k(s1), [s1, 0, t1 + g2], [s1, 0, t0 - g2], [s1, yr, t0], [s1, yr, t1], [1, 0, 0], [[0, 0], [16, 0], [11, 2.5], [5, 2.5]]);
    }
  }

  // ======== kit furniture: lights, bollards, bikes, the pylon, buses ========
  // Version 7 (Steven, 2026-11-28: "there's a light pole in the middle of the asphalt"): the park road's poles stood 1.5 m
  // inside the lot's and the apron's asphalt, which runs on from the road's with no curb. They stay at s -94.5 only on the
  // walk's pavers, the bare ground south of the lot and the apron's planted strip; of the three on the apron, the north one
  // moves onto the walk's pavers and the other two across the road to its west sidewalk; the five in the lot's west aisle
  // give way to four on the lot's west grass median, midway between its trees
  for (let t = LOT.t0 + 4; t <= -10; t += 19) {
    if (t < LOT.t1) continue;
    let s = -94.5, tt = t;
    if (t > -104 && t < -46) { if (t < -95) tt = -105; else s = -107.5; }
    put(K.lightPole({ height: 8 }), s, 0, tt, [1, 0]);
  }
  if (parkingLot) for (let t = LOT.t0 + 12; t <= LOT.t1 - 6; t += 24) put(K.lightPole({ height: 8 }), -75.75, 0.2, t, [1, 0]);
  for (const [s, t] of [[-56, -132], [-46, -120], [-36, -126], [-56, -110], [-46, -98], [-30, -100], [-66, -122], [-80, -122], [-66, -108], [-80, -108]]) put(K.lightPole({ height: 7 }), s, 0.04, t, [1, 0]);
  for (let s = -93; s <= -63; s += 3) for (const t of [-125.6, -104.4]) put(K.bollard(), s, 0.06, t);
  for (let t = PZ.t0 + 1; t <= -100; t += 2.6) put(K.bollard(), PZ.s0 - 0.5, 0.06, t);
  for (let s = -60; s <= -30; s += 2.6) put(K.bollard(), s, 0.06, EN.t1 - 6.5);
  put(K.bikeRack({ n: 8, spacing: 0.9 }), EN.s0 - 5, 0.06, EN.t1 - 9, [0, 1]);
  put(K.bikeRack({ n: 6, spacing: 0.9 }), EN.s0 - 8, 0.06, EN.t1 - 9, [0, 1]);
  flat("pavers", -84, -72, -103.9, -99.3, 0.06); put(K.divvyDock({ n: 9 }), -78, 0.085, -101, [1, 0]);
  put(K.pylon({ height: 4.6, name: "130th" }), -93, 0.06, -114, [0, 1]);
  for (const [s, t] of [[-48, -12], [-26, -12]]) put(K.trashCan(), s, 0.06, t);
  // CTA buses: three in the sawtooth bays, one on the apron, one on the road. Version 5: each bus lies along its bay's long
  // curb (heading west, -s, and 17.7 degrees toward the island), its right side 0.3 m off the curb with the front door at it,
  // its nose 1 m short of the next tooth's step (v4 had them square to the canopy, noses to the curb)
  for (const [i, route, num] of [[0, "34", "8858"], [2, "N5", "7820"], [3, "111A", "8211"]]) {
    const [ps, pt] = bayCurb(i), a = 1.0 + 6.1, o = 0.3 + 2.59 / 2;
    put(K.bus({ route, dest: "130th / ALTGELD", number: num }), ps + a * BAY_U[0] + o * BAY_N[0], 0.03, pt + a * BAY_U[1] + o * BAY_N[1], [-BAY_U[0], -BAY_U[1]]);
  }
  put(K.bus({ route: "34", dest: "SOUTH MICHIGAN", number: "7964" }), -78, 0.03, -30, [0, -1]);
  put(K.bus({ route: "N5", dest: "130th / ALTGELD", number: "1102" }), -98.5, 0.03, -150, [0, 1]);

  // ======== trees (kit) ========
  const spots = [];
  let ti = 0;
  const tr = (s, t, h = 9, c = 3, detail = 1) => spots.push({ x: -t, z: s, height: h * (0.9 + 0.2 * hash(ti * 3.1)), crown: c * (0.9 + 0.2 * hash(ti * 5.3)), seed: ++ti, detail });
  for (const [s, t] of PITS) tr(s + (hash(t) - 0.5) * 0.8, t, 13, 3.6, 2);   // the plaza's tree grid
  for (let s = -92; s <= -64; s += 7) for (const t of [-129, -100]) tr(s, t, 15, 3.4);                            // the walk to the road (detail 1, v3)
  if (parkingLot) for (let t = LOT.t0 + 8; t <= LOT.t1 - 8; t += 12) for (const s of [-39.75, -57.75, -75.75]) tr(s, t, 8, 2.8);    // the lot's islands
  for (let t = P3_T0 + 6; t <= PZ.t0; t += 11) tr(WALL_S - 3.2, t, 8, 2.4);                                    // along the wall
  for (let t = -44; t <= 0; t += 12) tr(-92, t, 9, 3);                                                           // the apron's road edge, on its strip (v6)
  for (let s = -86; s <= -40; s += 11) if (s < -66) ti++; else tr(s, -76, 8, 2.6);   // between the plaza and the bus apron, on its strip (v6: the two west of the plaza, on the apron's lane, dropped)
  for (let i = 0; i < 18; i++) tr(-114 - 8 * hash(i * 1.3), NORTH + 70 + i * 24 + 6 * hash(i * 2.9), 11, 3.6);       // across the road
  for (let i = 0; i < 20; i++) tr(16 + 18 * hash(i * 4.1), NORTH + 20 + i * 26 + 5 * hash(i * 1.9), 12, 4);         // east of the tracks (woods)
  loose.add(K.trees(spots));

  // ======== people (kit, from people.js) ========
  const crowds = new THREE.Group(); crowds.name = "people"; loose.add(crowds);
  const people = (n, s, t, ws, wt, seed, y = 0.07, walkers = 0.5) => { const c = K.crowd({ n, width: wt, depth: ws, seed, walkers }); put(c, s, y, t, [0, -1], crowds); };
  people(11, -42, -112, 30, 36, 3);                              // the plaza
  people(3, -26, PZ.t0 + 29, 3, 12, 5, 0.09);                    // on the terraces
  people(4, -79, -115, 26, 18, 7, 0.07, 0.8);                   // the walk
  people(4, -60, -59, 40, 3, 9, 0.19, 0.2);                     // waiting for buses
  people(4, PLAT.eE + 2.4, PLAT.t1 - 40, 2.4, 60, 11, platTop(PLAT.t1 - 40) + 0.012, 0.3);   // on the platforms
  people(3, PLAT.eW - 2.4, PLAT.t1 - 50, 2.4, 50, 13, platTop(PLAT.t1 - 50) + 0.012, 0.3);
  loose.remove(crowds); loose.add(K.bake(crowds, "people"));   // one mesh and one material for all the people (v3)

  // ======== one mesh per material for our own geometry; the kit parts baked by material ========
  for (const [k, q] of Object.entries(B)) {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(q.p, 3));
    geo.setAttribute("normal", new THREE.Float32BufferAttribute(q.n, 3));
    geo.setAttribute("uv", new THREE.Float32BufferAttribute(q.u, 2));
    const mesh = new THREE.Mesh(geo, M[k].m);
    mesh.name = k;
    f.add(mesh);
  }
  kitParts.add(kb.done()); kitParts.add(beds.done());
  const baked = K.bake(kitParts, "kit-parts");
  kf.remove(kitParts);
  kf.add(baked);
  return g;
}
