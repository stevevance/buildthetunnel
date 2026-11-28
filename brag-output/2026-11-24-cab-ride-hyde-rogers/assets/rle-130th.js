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
//
// What it draws, north to south:
//   - The E 130th St overpass (about 277+80 to 278+40), with the road 5.85 m over the top of rail, on fill either side.
//   - Three tracks on ballast on a low fill: the yard lead (west), Track 1 (southbound) and Track 2 (northbound), 3.96 m
//     apart under the overpass; a double crossover between Tracks 1 and 2 and a crossover from Track 1 to the yard lead,
//     between 278+80 and 284+40, just south of the overpass; then Track 2 swings east (a reverse curve, 281+00 to 286+00)
//     to 10.71 m from Track 1 for the island platform. Third rail outside, with cover boards.
//   - The island platform, 286+00 to 290+20 (128 m, 7.3 m wide, 1.07 m over the rails), its north part under an open canopy
//     and its south part, with Track 1 and the yard lead, under a closed white roof behind the station's red glass screen.
//   - South of the platform, Tracks 1 and 2 run on as tail tracks beside the stationhouse to bumpers at 293+40, where the
//     drawings end them; the yard lead stops beside them at about 293+05.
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
//     renderings give the massing, the materials and the plaza; they show an island (one canopy over the middle of the
//     tracks, one track either side), as the drawings do. June 2026 replaces January's kiss-and-ride loop with the parking
//     lot, and the April 2025 solar-panelled canopies with flat white roofs; this follows June 2026.
//   Assumed (in no published drawing): the platform's height (1.07 m over TOR, the 7000-series floor) and width (7.3 m: the
//   2015 section's 5'-7" from track centre to edge, on the 2022 spacing); its ends; the tail tracks along the stationhouse
//   (the drawings run Tracks 1 and 2 to 293+40, and the site plan puts the stationhouse beside them, south of the
//   platform), and how riders get from the island to the stationhouse (not drawn; probably under the tracks, which stand on
//   fill; nothing of it is modelled); the yard lead's south end; the crossovers' exact form (one double, one single); the
//   stationhouse's plan and heights (entrance block 8.2 m, the rest 6 m), read from the renderings and the site plan;
//   the west wall's 4 m offset from the yard lead (the site plan draws no yard lead, so the buildings move 4 m west for
//   it); the bus area, the lot, the plaza's layout, trees, lights, people and buses; the overpass's structure.
//   Left out: the Kensington Branch east of the tracks, the forest preserve road, signals, fare equipment, the inside.
//   Reference images: refs/rle-130th/SOURCES.md.
//
//   import * as THREE from "three";
//   import { buildRle130th, RLE_130TH_CENTRE } from "./rle-130th.js";
//   scene.add(buildRle130th({ THREE, origin: RLE_130TH_CENTRE }));
//
// Coordinates are local meters, x east, z south, y up, from `origin` ([lon, lat]; by default the film's, Roosevelt Rd at the
// lakefront). Pass { origin: RLE_130TH_CENTRE } to put the island's centre line at the platform tracks' ends (293+40) at
// (0, 0, 0), on the ground. (Version 1 put that point at OpenStreetMap's bumpers, 24 m further south-south-east.) It needs a
// browser (or another DOM with <canvas>): the textures are painted on canvas, here and in the kit. Nothing random.
import { rleKit } from "./rle-kit.js";

export const RLE_130TH_CENTRE = [-87.593221, 41.656015];         // the island's centre line at the track ends, 293+40
const FILM_ORIGIN = [-87.620063, 41.863968];

// ---- the station's own frame: t along the tracks (+ to the south-south-east, 0 at 293+40), s across (+ east-north-east)
const ANG = Math.atan2(0.408, 0.913);                            // 24.1 degrees east of south, from OpenStreetMap's tracks
const AX = [Math.sin(ANG), Math.cos(ANG)];                       // along, as [x, z]
const EX = [Math.cos(ANG), -Math.sin(ANG)];                      // across, to the east-north-east
const FT = 0.3048;
const T_OF = (sta) => (sta - 29340) * FT;                        // stationing (feet, e.g. 28600 for 286+00) to t
// track centres (s): Track 1 and the yard lead are straight; Track 2 swings east from 13 ft to 35'-2" from Track 1
const S_T1 = -10.71 / 2, S_YL = S_T1 - 3.96, S_T2 = 10.71 / 2, S_T2N = S_T1 + 3.96;
const SWING = [T_OF(28100), T_OF(28600)];                        // Track 2's reverse curve
const sT2 = (t) => {
  if (t <= SWING[0]) return S_T2N;
  if (t >= SWING[1]) return S_T2;
  const u = (t - SWING[0]) / (SWING[1] - SWING[0]);
  return S_T2N + (S_T2 - S_T2N) * (1 - Math.cos(Math.PI * u)) / 2;
};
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
const PLAT = { t0: T_OF(28600), t1: T_OF(29020), w: 7.3, h: 1.07 };   // the island: north and south ends, width, height over TOR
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

export function buildRle130th({ THREE, origin = FILM_ORIGIN }) {
  const [cx, cz] = local(origin)(...RLE_130TH_CENTRE);
  const K = rleKit({ THREE });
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

  // ======== textures, painted in code ========
  const canvas = (w, h) => { const cv = document.createElement("canvas"); cv.width = w; cv.height = h; return [cv, cv.getContext("2d")]; };
  const texOf = (cv, repeat = true) => {
    const t = new THREE.CanvasTexture(cv);
    t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
    if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping;
    return t;
  };
  const hash = K.hash;
  const brick = (base, mortar) => {                              // 2 m wide, 1 m tall: 13 courses
    const [cv, c] = canvas(256, 128);
    c.fillStyle = base; c.fillRect(0, 0, 256, 128);
    for (let r = 0; r < 13; r++) {
      const y = r * 128 / 13;
      for (let b = -1; b < 5; b++) {
        const x = b * 77 + (r % 2) * 38;
        c.fillStyle = `rgba(0,0,0,${0.05 + 0.1 * hash(r * 7 + b)})`; c.fillRect(x, y, 77, 128 / 13);
      }
      c.fillStyle = mortar; c.fillRect(0, y, 256, 1.4);
      for (let b = 0; b < 5; b++) c.fillRect(b * 77 + (r % 2) * 38, y, 1.4, 128 / 13);
    }
    return texOf(cv);
  };
  const grid = (base, line, n, noise) => {                       // pavers, concrete, asphalt: n x n cells a repeat
    const [cv, c] = canvas(256, 256);
    c.fillStyle = base; c.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 400 * noise; i++) { c.fillStyle = `rgba(${hash(i) > 0.5 ? "255,255,255" : "0,0,0"},0.07)`; c.fillRect(hash(i + 1) * 256, hash(i + 2) * 256, 2, 2); }
    c.strokeStyle = line; c.lineWidth = 1.5;
    for (let i = 0; i <= n; i++) { const p = i * 256 / n; c.beginPath(); c.moveTo(p, 0); c.lineTo(p, 256); c.moveTo(0, p); c.lineTo(256, p); c.stroke(); }
    return texOf(cv);
  };
  const redScreenTex = (() => {                                  // the red glass screen: 1.5 m bays, a band at mid height
    const [cv, c] = canvas(128, 128);
    c.fillStyle = "#d8342a"; c.fillRect(0, 0, 128, 128);
    c.fillStyle = "#ea5a48"; c.fillRect(6, 6, 116, 50);
    c.fillStyle = "#9a1d16"; c.fillRect(0, 0, 6, 128); c.fillRect(0, 60, 128, 6); c.fillRect(0, 0, 128, 4); c.fillRect(0, 124, 128, 4);
    return texOf(cv);
  })();
  const windowTex = (() => {                                     // a punched window, 6 m bays
    const [cv, c] = canvas(256, 128);
    c.fillStyle = "#3a393c"; c.fillRect(0, 0, 256, 128);
    c.fillStyle = "#dcdcd8"; c.fillRect(78, 30, 100, 64);
    c.fillStyle = "#4b5d6c"; c.fillRect(82, 34, 92, 56);
    c.fillStyle = "#8ea3b3"; c.fillRect(82, 34, 92, 14);
    c.fillStyle = "#dcdcd8"; c.fillRect(126, 34, 4, 56);
    return texOf(cv);
  })();
  const storefrontTex = (() => {                                 // the entrance's glass between red brick piers, 2.4 m bays
    const [cv, c] = canvas(256, 128);
    c.fillStyle = "#c22a26"; c.fillRect(0, 0, 256, 128);
    c.fillStyle = "#33424e"; c.fillRect(40, 0, 176, 128);
    c.fillStyle = "#6f8797"; c.fillRect(40, 0, 176, 36);
    c.fillStyle = "#1f2226"; c.fillRect(40, 38, 176, 4); c.fillRect(126, 0, 4, 128);
    return texOf(cv);
  })();
  const roundel = (c, x, y, r) => {
    c.fillStyle = "#ffffff"; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill();
    c.fillStyle = "#c60c30"; c.beginPath(); c.arc(x, y, r * 0.86, 0, 7); c.fill();
    c.fillStyle = "#ffffff"; c.font = `italic bold ${r * 0.9}px Helvetica, Arial, sans-serif`;
    c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("cta", x, y + r * 0.04);
  };
  const signTex = (() => {                                       // on the red brick: "130th Station" and the roundel, 9 m x 1.8 m
    const [cv, c] = canvas(1024, 205);
    c.fillStyle = "#c22a26"; c.fillRect(0, 0, 1024, 205);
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
  const stallTex = (() => {                                      // a parking row: white stripes every 2.7 m on asphalt
    const [cv, c] = canvas(128, 128);
    c.fillStyle = "#4f5055"; c.fillRect(0, 0, 128, 128);
    c.fillStyle = "#e8e8e4"; c.fillRect(0, 0, 4, 128);
    return texOf(cv);
  })();

  const M = {};
  const mat = (k, o, map, scale) => { M[k] = { m: new THREE.MeshStandardMaterial({ roughness: 0.85, metalness: 0, ...o, map: map || null }), scale: scale || null }; };
  mat("brickDark", {}, brick("#45444a", "#5c5b61"), [2, 1]);
  mat("brickRed", {}, brick("#c42c27", "#a8231f"), [2, 1]);
  mat("coping", { color: 0xe9e9e6 });
  mat("roof", { color: 0xe4e4e1 });
  mat("pavers", {}, grid("#cfcdc7", "#bab8b2", 6, 1), [3.6, 3.6]);
  mat("paversWarm", {}, grid("#c9a58c", "#b08c74", 8, 1), [2.4, 2.4]);
  mat("concrete", {}, grid("#c4c2bb", "#adaba4", 2, 1), [3, 3]);
  mat("asphalt", {}, grid("#55565b", "#55565b", 1, 2), [6, 6]);
  mat("stalls", {}, stallTex, [2.7, 5.5]);
  mat("grass", { color: 0x86a457 });
  mat("fill", { color: 0x8f9c64 });                              // the grassed slopes of the track fill
  mat("subgrade", { color: 0x7d776d });
  mat("steel", { color: 0x2b2c30, metalness: 0.4, roughness: 0.5 });
  mat("white", { color: 0xf3f3f0 });
  mat("redScreen", { transparent: true, opacity: 0.88, roughness: 0.35 }, redScreenTex, [1.5, 2.4]);
  mat("glass", { color: 0x9fb4c0, transparent: true, opacity: 0.4, roughness: 0.1 });
  mat("windows", {}, windowTex, [6, 6]);
  mat("storefront", { roughness: 0.4 }, storefrontTex, [2.4, 4.2]);
  mat("sign", { roughness: 0.6 }, signTex);
  mat("mural", {}, muralTex);
  mat("bridge", { color: 0xb9b6ae });
  mat("car", { color: 0x9aa1a8, metalness: 0.3, roughness: 0.4 });
  mat("car2", { color: 0x3e4653, metalness: 0.3, roughness: 0.4 });
  mat("car3", { color: 0xa83a32, metalness: 0.3, roughness: 0.4 });
  mat("car4", { color: 0xeeeeea, metalness: 0.3, roughness: 0.4 });
  mat("carGlass", { color: 0x2a3036, roughness: 0.2 });
  mat("gravel", { color: 0x9c9890 });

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
    const F = o.faces || "nsewtb";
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
    const tEnd = 3, n = 60;
    for (let i = 0; i < n; i++) {
      const ta = NORTH + (tEnd - NORTH) * i / n, tb = NORTH + (tEnd - NORTH) * (i + 1) / n;
      const sec = (t) => { const w0 = S_YL - 3.0, w1 = Math.max(sT2(t), S_T1) + 3.0, h = torY(t) - 0.5; return [[w0 - 2 * h, 0], [w0, h], [w1, h], [w1 + 2 * h, 0]]; };
      const A = sec(ta), Bq = sec(tb);
      for (let j = 0; j < 3; j++) {
        const k = j === 1 ? "subgrade" : "fill";
        const a = [A[j][0], A[j][1], ta], b = [A[j + 1][0], A[j + 1][1], ta], c = [Bq[j + 1][0], Bq[j + 1][1], tb], d = [Bq[j][0], Bq[j][1], tb];
        const nn = [-(A[j + 1][1] - A[j][1]), A[j + 1][0] - A[j][0], 0], l = Math.hypot(nn[0], nn[1]);
        face(k, a, d, c, b, [nn[0] / l, nn[1] / l, 0], [[0, 0], [1, 0], [1, 1], [0, 1]]);
      }
      if (i === n - 1) { const q = Bq; face("fill", [q[0][0], 0, tb], [q[3][0], 0, tb], [q[2][0], q[2][1], tb], [q[1][0], q[1][1], tb], [0, 0, 1], [[0, 0], [1, 0], [1, 1], [0, 1]]); }
    }
  }

  // ======== the tracks: the kit's ballasted track, chained in short straight pieces along each centre line ========
  // A piece's rails sit at the profile's height at its middle; the line itself is straight here (OpenStreetMap's ways bend
  // less than 0.3 m over the model's 500 m), so only Track 2's swing and the crossovers need the short pieces.
  const trackPath = (path, side, step) => {                      // path: [[s, t], ...]; side: the third rail "inside"/"outside"/"none"
    for (let i = 0; i + 1 < path.length; i++) {
      const [sa, ta] = path[i], [sb, tb] = path[i + 1];
      const L = Math.hypot(sb - sa, tb - ta), n = Math.max(1, Math.ceil(L / step));
      for (let j = 0; j < n; j++) {
        const s0 = sa + (sb - sa) * j / n, t0 = ta + (tb - ta) * j / n, s1 = sa + (sb - sa) * (j + 1) / n, t1 = ta + (tb - ta) * (j + 1) / n;
        const l = Math.hypot(s1 - s0, t1 - t0), tm = (t0 + t1) / 2;
        const p = K.ballastedTrack({ length: l + 0.02, tracks: [0], railTop: 0.5, thirdRail: side });
        put(p, (s0 + s1) / 2, torY(tm) - 0.5, tm, [s0 - s1, t0 - t1]);
      }
    }
  };
  const along = (fs, t0, t1, n) => Array.from({ length: n + 1 }, (_, i) => { const t = t0 + (t1 - t0) * i / n; return [fs(t), t]; });
  const YL_END = T_OF(29305);
  trackPath([[S_YL, NORTH], [S_YL, YL_END]], "inside", 40);                       // the yard lead (third rail to the west)
  trackPath([[S_T1, NORTH], [S_T1, 0]], "inside", 40);                            // Track 1
  trackPath([[S_T2N, NORTH], [S_T2N, SWING[0]]], "outside", 40);                  // Track 2: under the overpass,
  trackPath(along(sT2, SWING[0], SWING[1], 24), "outside", 7);                    // the swing east,
  trackPath([[S_T2, SWING[1]], [S_T2, 0]], "outside", 40);                        // and on to the end
  // crossovers: a double crossover between Tracks 1 and 2 (279+00 to 280+80), and Track 1 to the yard lead (282+60 to 284+00)
  const XA = [T_OF(27900), T_OF(28080)], XB = [T_OF(28260), T_OF(28400)];
  trackPath([[S_T1, XA[0]], [S_T2N, XA[1]]], "none", 60);
  trackPath([[S_T2N, XA[0]], [S_T1, XA[1]]], "none", 60);
  trackPath([[S_T1, XB[0]], [S_YL, XB[1]]], "none", 60);
  // bumpers at the ends: their heads face north, their frames run back to the end of the rails
  for (const [s, t] of [[S_T1, 0], [S_T2, 0], [S_YL, YL_END]]) put(K.bumper({ tor: 0.5 }), s, torY(t) - 0.5, t - 2.6, [0, 1]);

  // ======== the island platform (kit), its canopy (kit) and the closed section ========
  const pmid = (PLAT.t0 + PLAT.t1) / 2, plen = PLAT.t1 - PLAT.t0;
  const yN = torY(PLAT.t0), yS = torY(PLAT.t1), ymid = (yN + yS) / 2, grade = Math.atan2(yS - yN, plen);
  const platTop = (t) => yN + (yS - yN) * (t - PLAT.t0) / plen + PLAT.h;  // the walking surface at t
  {
    const p = K.platform({ kind: "island", length: plen, width: PLAT.w, tor: 0.5, height: PLAT.h, base: -(ymid - 0.5), name: "130th",
      screens: [[-plen / 2 + 20, -plen / 2 + 32], [-plen / 2 + 50, -plen / 2 + 62]], signHeight: 2.4,
      grid: "1300 E | 13000 S" });
    put(p, 0, ymid - 0.5, pmid); p.rotation.z = -grade;
    // the open canopy over the north part, from the west wall to the island's east edge, columns on the wall and the island
    const z0 = WALL_S - 0.2, z1 = PLAT.w / 2 + 0.6, cl = 3.0, tc0 = PLAT.t0 + 4, tc1 = SHED_T;
    const c = K.canopy({ length: tc1 - tc0, kind: "double", z0, z1, columns: [WALL_S + 0.3, 0], clear: cl, bay: 9, pitch: 0.25 });
    put(c, 0, platTop((tc0 + tc1) / 2), (tc0 + tc1) / 2); c.rotation.z = -grade;
    // the renderings draw the 130th roofs white, not the kit's blue-grey metal
    const whiteRoof = new THREE.MeshStandardMaterial({ color: 0xe8e8e5, roughness: 0.7 });
    c.traverse((o) => { if (o.isMesh && o.material === K.M.roof) o.material = whiteRoof; });
  }
  const shedY = platTop(SHED_T) + 3.0;                            // the closed section's roof (underside), level with the canopy
  span("roof", WALL_S - 0.3, PLAT.w / 2 + 0.6, shedY, shedY + 0.45, SHED_T, PLAT.t1 + 2);
  span("white", WALL_S - 0.4, PLAT.w / 2 + 0.7, shedY + 0.2, shedY + 0.7, SHED_T, SHED_T + 0.3);
  span("white", PLAT.w / 2 + 0.5, PLAT.w / 2 + 0.7, shedY - 0.2, shedY + 0.7, SHED_T, PLAT.t1 + 2);
  span("brickRed", WALL_S - 0.45, WALL_S + 0.1, shedY + 0.2, shedY + 0.75, SHED_T, PLAT.t1 + 2);   // the red parapet over the screen
  for (let t = SHED_T + 4; t < PLAT.t1; t += 9) box("white", 0, platTop(t), t, 0.35, shedY - platTop(t), 0.35);   // columns on the island
  span("glass", PLAT.w / 2 + 0.55, PLAT.w / 2 + 0.6, platTop(SHED_T) + 2.4, shedY, SHED_T, PLAT.t1 + 2);           // clerestory glass east

  // ======== the west wall: dark brick to above the platform, the red screen over it to the roofs ========
  const WALL_H = 3.4;
  span("brickDark", WALL_S - 0.45, WALL_S, 0, WALL_H, PLAT.t0 + 4, PLAT.t1 + 2);
  span("coping", WALL_S - 0.5, WALL_S + 0.05, WALL_H, WALL_H + 0.12, PLAT.t0 + 4, SHED_T);
  span("redScreen", WALL_S - 0.3, WALL_S - 0.15, WALL_H, shedY + 0.2, SHED_T, PLAT.t1 + 2);
  for (let t = SHED_T; t <= PLAT.t1 + 2; t += 4.5) box("steel", WALL_S - 0.22, WALL_H, t, 0.12, shedY - WALL_H, 0.12);
  span("glass", WALL_S - 0.3, WALL_S - 0.2, WALL_H, platTop(PLAT.t0) + 2.6, PLAT.t0 + 4, SHED_T);     // a glass screen under the open canopy
  panel("mural", "w", WALL_S - 0.45, 2.0, PLAT.t1 - 12, 17, 2.6);

  // ======== the entrance block and the stationhouse ========
  const EN = { s0: -26, s1: WALL_S + 0.2, t0: PLAT.t1 + 2, t1: PLAT.t1 + 20, h: 8.2 };
  span("brickRed", EN.s0, EN.s1, 0, EN.h, EN.t0, EN.t1);
  span("coping", EN.s0 - 0.1, EN.s1 + 0.1, EN.h, EN.h + 0.25, EN.t0 - 0.1, EN.t1 + 0.1);
  span("roof", EN.s0 + 0.3, EN.s1 - 0.3, EN.h + 0.05, EN.h + 0.27, EN.t0 + 0.3, EN.t1 - 0.3, { faces: "t" });
  panel("storefront", "w", EN.s0, 2.4, EN.t0 + 10.5, 13, 4.8);   // the glass front to the plaza, between red piers
  panel("storefront", "n", EN.s0 + 4.5, 2.4, EN.t0, 7.2, 4.8);    // and round the corner, to the terraces
  span("steel", EN.s0 - 2.2, EN.s0, 4.9, 5.25, EN.t0 - 2.2, EN.t0 + 17.5);     // the dark canopy over the doors
  span("steel", EN.s0 - 2.2, EN.s0 + 9, 4.9, 5.25, EN.t0 - 2.2, EN.t0);
  panel("sign", "w", EN.s0, 6.9, EN.t0 + 9, 8.5, 1.7);
  panel("sign", "n", EN.s0 + 6.5, 6.9, EN.t0, 8.5, 1.7);
  // the long stationhouse beside the tail tracks: dark brick, punched windows, a white roof and coping, a penthouse
  const SH = [{ s0: -25, t0: EN.t1, t1: -43 }, { s0: -22, t0: -43, t1: -12 }], SH_H = 6.0;
  for (const p of SH) {
    span("brickDark", p.s0, WALL_S + 0.2, 0, SH_H, p.t0, p.t1);
    span("coping", p.s0 - 0.1, WALL_S + 0.3, SH_H, SH_H + 0.25, p.t0, p.t1 + 0.1);
    span("roof", p.s0 + 0.2, WALL_S, SH_H + 0.05, SH_H + 0.27, p.t0, p.t1, { faces: "t" });
    panel("windows", "w", p.s0, SH_H / 2, (p.t0 + p.t1) / 2 + 1, p.t1 - p.t0 - 6, SH_H);
  }
  panel("windows", "s", (SH[1].s0 + WALL_S) / 2, SH_H / 2, SH[1].t1, WALL_S - SH[1].s0 - 2, SH_H);
  span("brickDark", -21, -15, SH_H, SH_H + 2.2, EN.t1 + 2, EN.t1 + 26);   // the penthouse over the north end
  span("coping", -21.1, -14.9, SH_H + 2.2, SH_H + 2.4, EN.t1 + 1.9, EN.t1 + 26.1);
  for (let i = 0; i < 5; i++) box("steel", -18 + (i % 2) * 2.6, SH_H + 0.27, -36 + i * 5, 1.6, 1.0, 2.2);   // rooftop units

  // ======== the plaza, the seat terraces, the walk to the road ========
  const PZ = { s0: -62, t0: SHED_T + 2, t1: EN.t1 };
  flat("pavers", PZ.s0, WALL_S - 0.45, PZ.t0, EN.t0 - 2.2, 0.04);
  flat("pavers", PZ.s0, EN.s0, EN.t0 - 2.2, PZ.t1, 0.04);
  flat("pavers", -96, PZ.s0, -126, -104, 0.04);                   // the walk west to the road's crosswalk
  flat("paversWarm", -30, WALL_S - 0.45, PZ.t0 + 4, EN.t0 - 3, 0.05);   // the terraces' warm paving
  // brick seat terraces, stepping down from the wall to the plaza, with planting between
  for (let i = 0; i < 4; i++) span("brickRed", WALL_S - 0.45 - 4 - i * 2.2, WALL_S - 0.45 - 4 - i * 2.2 + 2.2, 0, 0.45 * (4 - i), PZ.t0 + 10 + i * 1.5, EN.t0 - 6 - i * 0.8);
  for (let i = 0; i < 3; i++) span("brickRed", -27 + i * 0.9, -25.5 + i * 0.9, 0, 0.45 * (i + 1), PZ.t0 + 6, PZ.t0 + 20);
  span("grass", WALL_S - 4.4, WALL_S - 0.45, 0, 0.5, PZ.t0 + 2, PZ.t0 + 9);
  for (const [s, t] of [[-36, -112], [-33, -108], [-38, -104], [-44, -110], [-41, -100]]) {     // round concrete seats
    const seg = 12, r = 0.8;
    for (let i = 0; i < seg; i++) box("concrete", s, 0, t, 2 * r * Math.sin(Math.PI / seg) + 0.02, 0.45, 2 * r * Math.cos(Math.PI / seg), { yaw: (i * Math.PI) / seg });
  }
  // planted strips with gravel under the plaza's tree grid
  for (let s = -58; s <= -34; s += 8) span("gravel", s - 1.2, s + 1.2, 0.04, 0.06, PZ.t0 + 6, PZ.t1 - 4, { faces: "t" });

  // ======== the park road, the bus apron and its canopy, the parking ========
  flat("asphalt", -105, -96, NORTH + 60, 30, 0.03);              // the park road
  flat("concrete", -110, -105, NORTH + 60, 30, 0.04);            // its sidewalk
  for (const t0 of [-126, -60]) for (let t = t0; t < t0 + 20; t += 1.4) flat("white", -105, -96, t, t + 0.7, 0.035);   // crosswalks
  // the bus apron, from the road to the stationhouse
  flat("asphalt", -96, -22, EN.t1 - 6, -6, 0.03);
  flat("asphalt", -96, PZ.s0, EN.t0 - 4, EN.t1 - 6, 0.03);
  // the bus canopy: a flat white roof on two rows of columns, across the apron; the island under it, sawtooth bays to the south
  const BC = { s0: -84, s1: -34, t0: -66, t1: -53, y: 5.0 };
  span("concrete", BC.s0, BC.s1, 0, 0.18, BC.t0, BC.t1);
  for (let i = 0; i < 5; i++) {                                  // a tooth: the curb steps out 3 m over each 10 m bay
    const s0 = BC.s0 + 1 + i * 9.6;
    prism("concrete", [[s0, BC.t1], [s0 + 9.6, BC.t1], [s0 + 9.6, BC.t1 + 0.4], [s0 + 0.8, BC.t1 + 3.2], [s0, BC.t1 + 3.2]], 0, 0.18);
  }
  for (let s = BC.s0 + 2; s <= BC.s1 - 1; s += 8) for (const t of [BC.t0 + 2.5, BC.t1 - 2.5]) box("white", s, 0.18, t, 0.35, BC.y - 0.18, 0.35);
  span("white", BC.s0 - 2, BC.s1 + 1.5, BC.y, BC.y + 0.5, BC.t0 - 1.5, BC.t1 + 1.5);
  span("roof", BC.s0 - 1.9, BC.s1 + 1.4, BC.y + 0.5, BC.y + 0.55, BC.t0 - 1.4, BC.t1 + 1.4, { faces: "t" });
  for (let s = BC.s0 + 4; s < BC.s1; s += 9.6) for (const t of [BC.t0 + 4.5, BC.t1 - 4.5]) put(K.bench({ length: 2.2 }), s, 0.18, t, [1, 0]);
  // bus bay markings
  for (let i = 0; i <= 5; i++) { const s = BC.s0 + 1 + i * 9.6; box("white", s + 4, 0.03, BC.t1 + 9, 0.15, 0.01, 12, { yaw: -0.55 }); }
  // the park-and-ride, north of the plaza: rows of 2.7 m stalls, a planted strip along the wall
  const LOT = { t0: PLAT.t0 - 10, t1: PZ.t0 - 3 };
  flat("asphalt", -96, WALL_S - 6, LOT.t0, LOT.t1, 0.03);
  span("grass", WALL_S - 6, WALL_S - 0.45, 0, 0.15, PLAT.t0 + 2, PZ.t0);
  const STALL = [[-24.5, -19], [-37, -31.5], [-42.5, -37], [-55, -49.5], [-60.5, -55], [-73, -67.5], [-78.5, -73]];
  for (const [s0, s1] of STALL) flat("stalls", s0, s1, LOT.t0 + 4, LOT.t1 - 4, 0.035);
  for (const s of [-39.75, -57.75, -75.75]) span("grass", s - 0.6, s + 0.6, 0, 0.2, LOT.t0 + 6, LOT.t1 - 6);
  let car = 0;
  for (const [s0, s1] of STALL) {
    for (let t = LOT.t0 + 5.35; t < LOT.t1 - 5; t += 2.7) {
      car++;
      if (hash(car * 1.7) < 0.35) continue;                      // about two thirds full, the same every build
      const k = ["car", "car2", "car3", "car4", "car", "car4"][Math.floor(hash(car + 9) * 6)], sc = (s0 + s1) / 2, d = s0 < -45 && (STALL.findIndex((r) => r[0] === s0) % 2) ? 0.3 : -0.3;
      box(k, sc, 0.25, t, 4.5, 0.7, 1.8); box("carGlass", sc + d, 0.95, t, 2.3, 0.5, 1.6); box(k, sc + d, 1.42, t, 2.1, 0.06, 1.5);
    }
  }

  // ======== the 130th St overpass: a deck over the three tracks, the road on fill either side ========
  {
    const t0 = OVERPASS.t - OVERPASS.w / 2, t1 = OVERPASS.t + OVERPASS.w / 2, yr = OVERPASS.road;
    const a0 = S_YL - 7, a1 = S_T2N + 9;                          // the abutments
    span("bridge", a0, a1, yr - 1.6, yr, t0, t1);                  // the deck and its girders
    for (const tt of [t0 + 0.25, t1 - 0.25]) span("bridge", a0 - 40, a1 + 30, yr, yr + 1.0, tt - 0.25, tt + 0.25);   // parapets
    flat("asphalt", a0 - 40, a1 + 30, t0 + 0.5, t1 - 0.5, yr + 0.02);
    for (const [s0, s1] of [[a0 - 1.2, a0], [a1, a1 + 1.2]]) span("bridge", s0, s1, 0, yr - 1.6, t0 - 0.5, t1 + 0.5);
    // the road's fill, sloping 2:1 away from the deck's edges
    for (const [s0, s1] of [[a0 - 40, a0 - 1.2], [a1 + 1.2, a1 + 30]]) {
      sweep("fill", [[s0, 0], [s0, yr]], t0 - 2 * yr, t0, 1, () => 0, (t, y) => y ? 0 : 0);
      face("fill", [s0, 0, t0 - 2 * yr], [s1, 0, t0 - 2 * yr], [s1, yr, t0], [s0, yr, t0], [0, 0.89, -0.45], [[0, 0], [1, 0], [1, 1], [0, 1]]);
      face("fill", [s1, 0, t1 + 2 * yr], [s0, 0, t1 + 2 * yr], [s0, yr, t1], [s1, yr, t1], [0, 0.89, 0.45], [[0, 0], [1, 0], [1, 1], [0, 1]]);
      flat("fill", s0, s1, t0, t1, yr);
    }
  }

  // ======== kit furniture: lights, bollards, bikes, the pylon, buses ========
  for (let t = LOT.t0 + 4; t <= -10; t += 19) put(K.lightPole({ height: 8 }), -94.5, 0, t, [1, 0]);
  for (const [s, t] of [[-56, -132], [-46, -120], [-36, -126], [-56, -110], [-46, -98], [-30, -100], [-66, -122], [-80, -122], [-66, -108], [-80, -108]]) put(K.lightPole({ height: 7 }), s, 0, t, [1, 0]);
  for (let s = -93; s <= -63; s += 3) for (const t of [-127.5, -102.5]) put(K.bollard(), s, 0.04, t);
  for (let t = PZ.t0 + 1; t <= -100; t += 2.6) put(K.bollard(), PZ.s0 - 0.5, 0.04, t);
  for (let s = -60; s <= -30; s += 2.6) put(K.bollard(), s, 0.04, EN.t1 - 6.5);
  put(K.bikeRack({ n: 8, spacing: 0.9 }), EN.s0 - 5, 0.04, EN.t1 - 9, [0, 1]);
  put(K.bikeRack({ n: 6, spacing: 0.9 }), EN.s0 - 8, 0.04, EN.t1 - 9, [0, 1]);
  put(K.divvyDock({ n: 9 }), -78, 0.04, -101, [1, 0]);
  put(K.pylon({ height: 4.6, name: "130th" }), -93, 0.04, -114, [0, 1]);
  for (const [s, t] of [[-48, -12], [-26, -12]]) put(K.trashCan(), s, 0.04, t);
  // CTA buses: three nosed into the sawtooth bays (angled, fronts to the curb), one on the apron, one on the road
  for (const [i, route, num] of [[0, "34", "8858"], [2, "N5", "7820"], [3, "111A", "8211"]]) {
    const s = BC.s0 + 1 + i * 9.6 + 5.2, ang = 0.62;
    put(K.bus({ route, dest: "130th / ALTGELD", number: num }), s + 5.0 * Math.sin(ang), 0.03, BC.t1 + 3.4 + 5.6 * Math.cos(ang), [-Math.sin(ang), -Math.cos(ang)]);
  }
  put(K.bus({ route: "34", dest: "SOUTH MICHIGAN", number: "7964" }), -78, 0.03, -30, [0, -1]);
  put(K.bus({ route: "N5", dest: "130th / ALTGELD", number: "1102" }), -98.5, 0.03, -150, [0, 1]);

  // ======== trees (kit) ========
  const spots = [];
  let ti = 0;
  const tr = (s, t, h = 9, c = 3, detail = 1) => spots.push({ x: -t, z: s, height: h * (0.9 + 0.2 * hash(ti * 3.1)), crown: c * (0.9 + 0.2 * hash(ti * 5.3)), seed: ++ti, detail });
  for (let s = -58; s <= -34; s += 8) for (let t = PZ.t0 + 9; t <= -96; t += 8) tr(s + (hash(t) - 0.5), t, 15, 3.6, 2);   // the plaza's tree grid
  for (let s = -92; s <= -64; s += 7) for (const t of [-129, -100]) tr(s, t, 15, 3.4);                            // the walk to the road (detail 1, v3)
  for (let t = LOT.t0 + 6; t <= LOT.t1 - 6; t += 12) for (const s of [-39.75, -57.75, -75.75]) tr(s, t, 8, 2.8);    // the lot's islands
  for (let t = PLAT.t0 + 6; t <= PZ.t0; t += 11) tr(WALL_S - 3.2, t, 8, 2.4);                                    // along the wall
  for (let t = -44; t <= 0; t += 12) tr(-92, t, 9, 3);                                                           // the apron's road edge
  for (let s = -86; s <= -40; s += 11) tr(s, -76, 8, 2.6);                                                        // between the plaza and the bus apron
  for (let i = 0; i < 18; i++) tr(-114 - 8 * hash(i * 1.3), NORTH + 70 + i * 24 + 6 * hash(i * 2.9), 11, 3.6);       // across the road
  for (let i = 0; i < 20; i++) tr(16 + 18 * hash(i * 4.1), NORTH + 20 + i * 26 + 5 * hash(i * 1.9), 12, 4);         // east of the tracks (woods)
  loose.add(K.trees(spots));

  // ======== people (kit, from people.js) ========
  const crowds = new THREE.Group(); crowds.name = "people"; loose.add(crowds);
  const people = (n, s, t, ws, wt, seed, y = 0.04, walkers = 0.5) => { const c = K.crowd({ n, width: wt, depth: ws, seed, walkers }); put(c, s, y, t, [0, -1], crowds); };
  people(15, -42, -112, 30, 36, 3);                              // the plaza
  people(4, -22, PZ.t0 + 14, 6, 18, 5, 0.5);                    // on the terraces
  people(5, -79, -115, 26, 18, 7, 0.04, 0.8);                   // the walk
  people(6, -60, -59, 40, 3, 9, 0.18, 0.2);                     // waiting for buses
  people(8, 0, PLAT.t1 - 34, 4, 70, 11, platTop(PLAT.t1 - 34) + 0.012, 0.3);   // on the platform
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
  const baked = K.bake(kitParts, "kit-parts");
  kf.remove(kitParts);
  kf.add(baked);
  return g;
}
