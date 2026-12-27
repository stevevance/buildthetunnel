// A shared parts kit for CTA's four Red-Purple Modernization (RPM) stations, Lawrence, Argyle, Berwyn and Bryn Mawr (opened
// July 20, 2025), and for the space under the line between them (rpm-under-l). It holds the parts, the corridor's alignment,
// every pier, and who draws which stretch. Sources and notes: rpm-kit.md. Every dimension, measured or assumed, and
// OpenStreetMap's stationhouses, stairs, escalators and elevators in lon/lat and kit metres: DIMENSIONS.md.
//
// A STATION MODULE, in short:
//   import { rpmKit, sectionFrame, crossDims, RPM_STATIONS } from "../rpm-kit/rpm-kit.js";
//   export function buildRpmLawrence({ THREE, origin, ground = false }) {
//     const K = rpmKit({ THREE }), f = sectionFrame("lawrence", origin), st = RPM_STATIONS.lawrence, c = crossDims("lawrence"), S = new THREE.Group();
//     S.add(K.section("lawrence", { ground }));                      // its girders, tracks, railings and piers, and nothing past its limits
//     const [a, b] = st.platform, cols = K.canopy({ length: st.canopy[1] - st.canopy[0] });
//     S.add(K.place(K.platform({ length: b - a, width: c.platformWidth, gap: c.gap, name: st.name, address: st.address }), (a + b) / 2, K.D.deck, 0));
//     S.add(K.place(cols, (st.canopy[0] + st.canopy[1]) / 2, K.D.surface, 0));
//     ... stationhouses, stairs, its own pieces, all in kit metres (f.toKit(lon, lat) gives [x, z]) ...
//     const g = K.bake(S, "rpm-lawrence"); g.position.set(...f.position); g.rotation.y = f.rotationY; return g;
//   }
// Do not call guideway(), tracks() or pier() for the line itself: section() places them, so that the pieces meet.
//
// CONVENTIONS. Metres, y up. Linear parts run along x, centred on x = 0, with z across. In a section's frame +x is north along
// the line and +z is east of its axis; x = 0 is the site pack's centre latitude (a gap's south end). Fronts (walls, doors,
// gates, signs) lie on z = 0 and face +z: rotate by +PI/2 to face north (+x), by -PI/2 to face south. y = 0 is:
//   - the street: section, piers, stationhouse parts, stairs, escalator, elevator, street furniture;
//   - the girders' deck (D.deck, 8.0 above the street): guideway, tracks, doubleGuideway, centreDeck, platform (surface at + 1.5);
//   - the platform's surface (D.surface, 9.5): canopy;    the soffit they hang from (D.soffit, 5.0): hangingScreens, floodlight.
// Nothing is random; textures are canvases drawn in code. One kit per model: it shares its materials.
//
// THE CORRIDOR. s is metres due north of latitude 41.97765, the coordinate for everything along the line.
//   RPM_NODES      the alignment's nodes [s, e, inner track spacing]; straight between them
//   lineAt(s)      the axis there: { lon, lat, e, inner, zc, bearing }
//   RPM_SECTIONS   who draws what, once each: { id, model, from, to } (s). A pier on a seam belongs to the station
//   sectionFrame(id, origin)   { position, rotationY, range, x(s), s(x), toKit(lon, lat) }; stationFrame is the same function
//   crossDims(id)  a station's { inner, zc (girder centres at +-zc), gap (between the girders), platformWidth }
//   RPM_PIERS      every pier [s, type "pair" | "wall" | "bent", block, "good" | "fair" | "assumed"]
//   RPM_STREETS    the cross streets' s;  RPM_CENTRE_DECK  the siding's deck [from, to];  RPM_STATIONS  names, platform, canopy, elevator (kit x)
//   section(id, { detail ["full" for stations | "light" for gaps], ground [false], piers [true], skipPiers [[]] (their s, for a pier you
//       replace, such as Berwyn's round one), railings [true], tracks [true] })
//     ground: false draws nothing under the line; true a plain strip, top at y = 0; or a THREE.Object3D in the section's frame
//       (the trail and plazas from rpm-under-l) to lay there. Give every station builder the same option, default false.
//     Station: 9,300-12,200 triangles. All four gaps, light: about 10,400 together. "light" and "full" have the same surfaces.
//
// PARTS (defaults in brackets; D. is RPM_DEFAULTS; triangles at the defaults or the size given):
//   guideway({ length, width [D.girderWidth], depth, soffitWidth, parapets [[true, true]] (-z, +z; true | "rail" | false), segment [3] })   76 any length
//   tracks({ length, centres [[-1.9, 1.9]], detail ["full"], thirdRail [true] })   18 per m full; 116 any length light
//   doubleGuideway({ length, innerTracks, inner [false], outer [true], detail })   both girders and all four tracks
//   centreDeck({ length, width [4.8], detail, track [true] })
//   pier({ height [D.soffit], column [1.75], capWidth [4.5], capDepth, capLength, chamfer })   70: a chamfered column, a cap flared across the line
//   roundPier({ height, radius [1.0], flare [0.5], flareHeight, collar [0] (height of a ceiling's dark ring) })   440: Berwyn's
//   wallPier({ height, length [1.4], width [5], neck })   20
//   platform({ length, width, gap, openings [[[x0, x1, z0, z1, "x+" | "x-"]]] (stairwells, guarded but for the named end), name, address,
//       signs, benches, windbreaks, trackers (x's; [auto]; [] for none), avoid [[]] (the canopy's columns, in the platform's own x) })   3,000 for 170 m; 520 bare
//   canopy({ length, width [7.8], bay [7.3], skylight [3.4], split [[]] (x ranges where a column becomes two posts beside a stairwell), splitAt
//       [1.75], units [[]] (roof units' x's) })   2,200 for 160 m; userData.columns: its columns' x's
//   panelWall({ width, height, thickness [0.3], color ["white" | "red"], base [0.42] (granite), coping [0.14], openings [[{ x0, x1, y0, y1 }]], trim (a light line) })   28
//   storefront({ bays [[{ w, door } | { w, solid }]], doorHeight [2.35], height [4.4], frame ["black" | "stainless" | "red"] })   290
//   entryCanopy({ width, depth, thick, back, lights, fascia ["black" | any material name] }) y = 0 its underside   64
//   louverBox({ width, height, depth })   10     roundelSign({ size, name })   14     nameSign({ name, width })   14
//   exitGates({ width, height, rotogates [[-1.7, 1.7]], door [true], header })   760
//   lobby({ width, depth, height, gates [4], booth, fare [2], back [true], art }) the lit room behind a storefront, z = 0 to -depth   350
//   stationhouse({ width, depth, height, bay, bayHeight, name, color, entry ["doors" | "gates"], louver, art }) a plain one   950; gates 1,050
//   artPanel({ key, width, height, palette, motif ["blocks" | "waves" | "circles" | "leaves" | "shards"], seed })   14: seeded shapes in an
//       artwork's colors; never the artist's image. labels.art(key, o) gives the same as a label for your own quad
//   stairs({ rise [D.surface], width, landing, slope, walls [1.05] (their height), cap (never above this y), midRail })   330; userData.run
//   escalator({ rise, width, flat, walls [0], cap })   330; userData.run (18.9 at the default rise). Both rise along +x from x = 0
//   elevator({ rise, width [3.4] (x), depth [2.4] (z), above [5.4], doors [["z+", "z+"]] (street, platform), from })   350: it comes through the canopy
//   turnstiles({ n })   150     kiosk()   62     farecardMachines({ n })   100
//   hoops({ n })   640     bikeRack({ n }) (rle-kit's)   960     binPair()   480     bollard()   48     signPost({ text })   34     sidewalk({ width, depth, height })   10
//   hangingScreens({ rows })   140     floodlight()   28
//   From rle-kit.js as they are: person (1,640), crowd({ n }) (1,600 a head: the dearest thing here), tree (680), trees, train({ cars }) (5,600 for 8), railcar.
// Tools: builder(name) (rle-kit's: quad, tri, box, prismX, geo, cyl, rod, sign), board(b, label, centre, w, h, rotY, { both }), labels (platform,
// name, roundel, tracker, text, noEntry, art), slot(key, w, h, draw) (your own sign on the shared 1024 px sheet), place(g, x, y, z, rotY), count(g), bake(g), M, P, D, R.
//
// buildRpmKit() is a made-up 80 m sample for the check, not a real station; { show: "corridor" } draws all eight sections instead.

import { rleKit } from "../rle-kit/rle-kit.js";

export const RPM_PALETTE = {
  ctaRed: "#c60c30", panelRed: "#d3131f", white: "#eeefed", joint: "#8b8b89", black: "#232427", cream: "#e4dfd2",
  metal: "#8e9092", concrete: "#cbc6bd", concreteLight: "#d6d2ca", granite: "#8c8a88", terrazzo: "#77787a",
  tactile: "#3f86c6", roof: "#f1f3f4", signGrey: "#4a4b4f", stainless: "#b9bbbc", glass: "#8fa3ad", screen: "#15161a",
};

// metres; which are measured and which assumed: DIMENSIONS.md
export const RPM_DEFAULTS = {
  soffit: 5.0, girderDepth: 3.0, deck: 8.0, tor: 0.45, platformHeight: 1.05, surface: 9.5,
  girderWidth: 8.6, soffitWidth: 4.3, parapetHeight: 1.05, parapetThick: 0.22,
  trackCentres: 3.8, innerTracks: 9.0, edgeGap: 1.55, platformWidth: 5.9, platformLength: 160, tactile: 0.61,
  column: 1.75, capWidth: 4.5, capDepth: 1.9, roundRadius: 1.0, pierSpacing: 35.5,
  canopyWidth: 7.8, canopyClear: 3.1, canopyBay: 7.3, skylight: 3.4,
  panelW: 0.76, panelH: 0.27, wingHeight: 3.6, bayHeight: 4.7, doorHeight: 2.35,
};

// ======== the corridor, Lawrence Ave to Ardmore Ave ========
// s: metres due north of latitude 41.97765 (1 degree = 111,070 m), the one coordinate along the line. e: metres east of
// longitude -87.6586, at that latitude. The line's axis is midway between tracks 2 and 3 (OpenStreetMap), straight between nodes.
export const RPM_ORIGIN = [-87.6586, 41.97765];
export const RPM_NODES = [     // [s, e, inner track spacing]: every section starts and stops at one of these, at a pier
  [-1014.5, 12.97, 8.7], [-799.3, 9.37, 8.7], [-584.1, 5.98, 9.5], [-368.2, 1.5, 9.5], [-52, -4.59, 9.0], [180.8, -9.38, 9.0],
  [607.8, -18.23, 9.2], [887.4, -24.34, 9.2], [1058.2, -30.05, 6.0],
];
// Who draws what: each stretch once. A pier on a seam belongs to the station.
export const RPM_SECTIONS = [
  { id: "lawrence", model: "rpm-lawrence", nodes: [0, 1] }, { id: "gap-1", model: "rpm-under-l", nodes: [1, 2] },
  { id: "argyle", model: "rpm-argyle", nodes: [2, 3] }, { id: "gap-2", model: "rpm-under-l", nodes: [3, 4] },
  { id: "berwyn", model: "rpm-berwyn", nodes: [4, 5] }, { id: "gap-3", model: "rpm-under-l", nodes: [5, 6] },
  { id: "bryn-mawr", model: "rpm-bryn-mawr", nodes: [6, 7] }, { id: "gap-4", model: "rpm-under-l", nodes: [7, 8] },
].map((q) => ({ ...q, from: RPM_NODES[q.nodes[0]][0], to: RPM_NODES[q.nodes[1]][0] }));
// The cross streets' centre lines, s where each meets the line (OpenStreetMap; Argyle: midway between its two stationhouses).
export const RPM_STREETS = { Lawrence: -956.5, Ainslie: -679.6, Argyle: -486, Winona: -268.4, Foster: -145.1, Berwyn: 58, Balmoral: 260.4, Catalpa: 463.6, "Bryn Mawr": 666.9, Hollywood: 868.9, Ardmore: 1071 };
// Every pier: [s, type, block, how sure]. pair: a column under each two-track girder; wall: a wall pier on the axis, under the
// platform or the centre deck; bent: the end bent at Ardmore. good: read off CTA's plan boards and fitted to the streets and
// OSM's stationhouses, within about 3.5 m; fair: fitted to the streets alone, about 5 m; assumed: no board shows it.
export const RPM_PIERS = [
  [-1014.5, "pair", "south of Lawrence", "assumed"],
  [-979, "pair", "south of Lawrence", "assumed"],
  [-942.5, "pair", "Lawrence-Ainslie", "good"],
  [-906.4, "pair", "Lawrence-Ainslie", "good"],
  [-882.1, "wall", "Lawrence-Ainslie", "good"],
  [-870.8, "pair", "Lawrence-Ainslie", "good"],
  [-865.7, "wall", "Lawrence-Ainslie", "good"],
  [-848.3, "wall", "Lawrence-Ainslie", "good"],
  [-834.9, "pair", "Lawrence-Ainslie", "good"],
  [-799.3, "pair", "Lawrence-Ainslie", "good"],
  [-763.4, "pair", "Lawrence-Ainslie", "good"],
  [-730.8, "pair", "Lawrence-Ainslie", "good"],
  [-697.8, "pair", "Lawrence-Ainslie", "good"],
  [-656, "pair", "Ainslie-Argyle", "good"],
  [-619.9, "pair", "Ainslie-Argyle", "good"],
  [-584.1, "pair", "Ainslie-Argyle", "good"],
  [-552.9, "wall", "Ainslie-Argyle", "good"],
  [-548.2, "pair", "Ainslie-Argyle", "good"],
  [-538.6, "wall", "Ainslie-Argyle", "good"],
  [-512.5, "pair", "Ainslie-Argyle", "good"],
  [-476.1, "pair", "Argyle-Winona", "good"],
  [-440.7, "pair", "Argyle-Winona", "good"],
  [-418, "wall", "Argyle-Winona", "good"],
  [-404.3, "pair", "Argyle-Winona", "good"],
  [-404.3, "wall", "Argyle-Winona", "good"],
  [-368.2, "pair", "Argyle-Winona", "good"],
  [-368.2, "wall", "Argyle-Winona", "good"],
  [-331.8, "pair", "Argyle-Winona", "good"],
  [-331.8, "wall", "Argyle-Winona", "good"],
  [-295.7, "pair", "Argyle-Winona", "good"],
  [-295.7, "wall", "Argyle-Winona", "good"],
  [-253.2, "pair", "Winona-Foster", "fair"],
  [-253.2, "wall", "Winona-Foster", "fair"],
  [-220.8, "pair", "Winona-Foster", "fair"],
  [-220.8, "wall", "Winona-Foster", "fair"],
  [-191.1, "pair", "Winona-Foster", "fair"],
  [-191.1, "wall", "Winona-Foster", "fair"],
  [-161.3, "pair", "Winona-Foster", "fair"],
  [-161.3, "wall", "Winona-Foster", "fair"],
  [-123.1, "pair", "Foster-Berwyn", "good"],
  [-123.1, "wall", "Foster-Berwyn", "good"],
  [-87.7, "pair", "Foster-Berwyn", "good"],
  [-87.7, "wall", "Foster-Berwyn", "good"],
  [-52, "pair", "Foster-Berwyn", "good"],
  [-52, "wall", "Foster-Berwyn", "good"],
  [-16.5, "pair", "Foster-Berwyn", "good"],
  [-16.5, "wall", "Foster-Berwyn", "good"],
  [-4.5, "wall", "Foster-Berwyn", "good"],
  [13.5, "pair", "Foster-Berwyn", "good"],
  [46.6, "pair", "Foster-Berwyn", "good"],
  [84.8, "pair", "Berwyn-Balmoral", "good"],
  [108.7, "wall", "Berwyn-Balmoral", "good"],
  [114.8, "pair", "Berwyn-Balmoral", "good"],
  [123.7, "wall", "Berwyn-Balmoral", "good"],
  [141.8, "wall", "Berwyn-Balmoral", "good"],
  [150.7, "pair", "Berwyn-Balmoral", "good"],
  [180.8, "pair", "Berwyn-Balmoral", "good"],
  [213.8, "pair", "Berwyn-Balmoral", "good"],
  [243.8, "pair", "Berwyn-Balmoral", "good"],
  [280, "pair", "Balmoral-Catalpa", "fair"],
  [316.3, "pair", "Balmoral-Catalpa", "fair"],
  [346.3, "pair", "Balmoral-Catalpa", "fair"],
  [379.5, "pair", "Balmoral-Catalpa", "fair"],
  [415.6, "pair", "Balmoral-Catalpa", "fair"],
  [445.8, "pair", "Balmoral-Catalpa", "fair"],
  [480.9, "pair", "Catalpa-Bryn Mawr", "good"],
  [514, "pair", "Catalpa-Bryn Mawr", "good"],
  [544.3, "pair", "Catalpa-Bryn Mawr", "good"],
  [577.6, "pair", "Catalpa-Bryn Mawr", "good"],
  [607.8, "pair", "Catalpa-Bryn Mawr", "good"],
  [641.1, "pair", "Catalpa-Bryn Mawr", "good"],
  [679, "pair", "Bryn Mawr-Hollywood", "good"],
  [715.3, "pair", "Bryn Mawr-Hollywood", "good"],
  [734, "wall", "Bryn Mawr-Hollywood", "good"],
  [749.5, "wall", "Bryn Mawr-Hollywood", "good"],
  [751.6, "pair", "Bryn Mawr-Hollywood", "good"],
  [767.6, "wall", "Bryn Mawr-Hollywood", "good"],
  [782.9, "wall", "Bryn Mawr-Hollywood", "good"],
  [785.2, "pair", "Bryn Mawr-Hollywood", "good"],
  [801.4, "wall", "Bryn Mawr-Hollywood", "good"],
  [818.8, "pair", "Bryn Mawr-Hollywood", "good"],
  [855.4, "pair", "Bryn Mawr-Hollywood", "good"],
  [887.4, "pair", "Hollywood-Ardmore", "fair"],
  [923.2, "pair", "Hollywood-Ardmore", "fair"],
  [956.4, "pair", "Hollywood-Ardmore", "fair"],
  [992.4, "pair", "Hollywood-Ardmore", "fair"],
  [1028.3, "pair", "Hollywood-Ardmore", "fair"],
  [1058.2, "bent", "Hollywood-Ardmore", "fair"],
];
export const RPM_CENTRE_DECK = [-397.7, -19.3];                  // the middle siding's deck, between the two pairs of tracks from Argyle's platform to Berwyn's

// kit x of the station groups: 0 at the site pack's centre latitude, north positive. platform and canopy: kit x ranges
export const RPM_STATIONS = {
  lawrence: { name: "Lawrence", address: ["4800N", "1200W"], centre: [-87.65847, 41.96935], ground: 179.7, platform: [-85.6, 79], canopy: [-82.4, 76.3], elevator: -7 },
  argyle: { name: "Argyle", address: ["5000N", "1200W"], centre: [-87.65857, 41.9734], ground: 179.3, platform: [-86, 74.3], canopy: [-85.3, 73.3], elevator: 25 },
  berwyn: { name: "Berwyn", address: ["5300N", "1200W"], centre: [-87.6587, 41.9778], ground: 179.0, platform: [-36, 126.5], canopy: [-35.1, 126], elevator: 4 },
  "bryn-mawr": { name: "Bryn Mawr", address: ["5600N", "1200W"], centre: [-87.6588, 41.9838], ground: 179.0, platform: [-30, 151.3], canopy: [-29.3, 150.3], elevator: 3 },
};
const KX0 = 111320 * Math.cos(RPM_ORIGIN[1] * Math.PI / 180), KZ0 = 111070;
// the axis at s: { e, lon, lat, inner (the inner tracks' spacing), zc (each girder's centre from the axis), bearing (degrees from north) }
export function lineAt(s) {
  const n = RPM_NODES; let i = 0; while (i < n.length - 2 && s > n[i + 1][0]) i++;
  const [a, b] = [n[i], n[i + 1]], t = (s - a[0]) / (b[0] - a[0]), e = a[1] + (b[1] - a[1]) * t, inner = a[2] + (b[2] - a[2]) * t;
  return { s, e, lon: RPM_ORIGIN[0] + e / KX0, lat: RPM_ORIGIN[1] + s / KZ0, inner, zc: (inner + RPM_DEFAULTS.trackCentres) / 2, bearing: Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI };
}
// A section's place in a scene: const f = sectionFrame("lawrence", origin); group.position.set(...f.position); group.rotation.y = f.rotationY.
// f.x(s) -> kit x; f.s(x) -> s; f.range -> the section's [x0, x1]; f.toKit(lon, lat) -> [x (north along the line), z (east of its axis)].
// x = 0: a station's site pack centre; a gap's south end.
export function sectionFrame(id, origin = RPM_ORIGIN) {
  const q = RPM_SECTIONS.find((r) => r.id === id), a = RPM_NODES[q.nodes[0]], b = RPM_NODES[q.nodes[1]], L = Math.hypot(b[1] - a[1], b[0] - a[0]), e = (b[1] - a[1]) / L, n = (b[0] - a[0]) / L;
  const st = RPM_STATIONS[id], s0 = st ? (st.centre[1] - RPM_ORIGIN[1]) * KZ0 : a[0], p = lineAt(s0), kx = 111320 * Math.cos(origin[1] * Math.PI / 180);
  const px = (p.lon - origin[0]) * kx, pz = (origin[1] - p.lat) * KZ0, x = (s) => (s - s0) / n;
  return { id, section: q, station: st || null, position: [px, 0, pz], rotationY: Math.atan2(n, e), x, s: (v) => s0 + v * n, range: [x(q.from), x(q.to)], axis: [e, n],
    toKit(lon, lat) { const E = (lon - p.lon) * KX0, N = (lat - p.lat) * KZ0; return [E * e + N * n, E * n - N * e]; } };
}
export const stationFrame = sectionFrame;
// a station's cross dimensions: zc (girder centres), gap (between the girders), platformWidth
export function crossDims(id) { const q = RPM_SECTIONS.find((r) => r.id === id), i = RPM_NODES[q.nodes[0]][2], zc = (i + RPM_DEFAULTS.trackCentres) / 2; return { inner: i, zc, gap: 2 * zc - RPM_DEFAULTS.girderWidth, platformWidth: i - 2 * RPM_DEFAULTS.edgeGap }; }

export function rpmKit({ THREE, seed = 1, peopleDetail = "low" } = {}) {
  const R = rleKit({ THREE, seed, peopleDetail, finish: "fine" }), D = RPM_DEFAULTS, P = RPM_PALETTE, hash = R.hash;
  const col = (h) => new THREE.Color(h);
  const cv = (w, h, draw) => { const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d"), w, h); return c; };
  const tex = (c, repeat = true) => { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; };
  const tint = (hex, v) => { const n = parseInt(hex.slice(1), 16), f = (q) => Math.max(0, Math.min(255, Math.round(q * (1 + v)))); return "rgb(" + f(n >> 16) + "," + f((n >> 8) & 255) + "," + f(n & 255) + ")"; };
  const grain = (x, w, h, n, a, k) => { for (let i = 0; i < n; i++) { x.fillStyle = hash(k + i * 0.37) < 0.5 ? "rgba(0,0,0," + a + ")" : "rgba(255,255,255," + a + ")"; x.fillRect(hash(k + i * 1.31) * w, hash(k + i * 2.17) * h, 2, 2); } };
  const std = (name, o) => new THREE.MeshStandardMaterial({ name: "rpm-" + name, roughness: 0.8, metalness: 0, side: THREE.DoubleSide, ...o });

  // ======== textures ========
  const concreteTex = (base, joint) => tex(cv(256, 256, (x, w, h) => {      // smooth cast concrete; a joint across v = 0
    x.fillStyle = base; x.fillRect(0, 0, w, h); grain(x, w, h, 700, 0.025, 3);
    for (let i = 0; i < 5; i++) { x.fillStyle = "rgba(90,80,65,0.022)"; x.fillRect(hash(i + 40) * w, 0, 8 + hash(i + 50) * 26, h); }
    if (joint) { x.fillStyle = "rgba(60,56,50,0.42)"; x.fillRect(0, h - 2, w, 2); }
  }));
  const panelTex = (base, joint, vary) => tex(cv(512, 512, (x, w, h) => {    // 4 x 8 glazed panels, stack bond
    x.fillStyle = joint; x.fillRect(0, 0, w, h);
    for (let r = 0; r < 8; r++) for (let c = 0; c < 4; c++) { x.fillStyle = tint(base, (hash(r * 7 + c * 3.1) - 0.5) * vary); x.fillRect(c * 128 + 1, r * 64 + 1.5, 126, 61);
      x.fillStyle = "rgba(255,255,255,0.16)"; x.fillRect(c * 128 + 1, r * 64 + 1.5, 126, 2); }
  }));
  const metalTex = tex(cv(128, 128, (x, w, h) => { x.fillStyle = P.metal; x.fillRect(0, 0, w, h); x.fillStyle = "rgba(20,20,22,0.55)"; x.fillRect(0, h - 1.5, w, 1.5); }));
  const roofTex = tex(cv(128, 128, (x, w, h) => { x.fillStyle = P.roof; x.fillRect(0, 0, w, h); x.fillStyle = "rgba(90,105,120,0.30)"; for (let i = 0; i < 4; i++) x.fillRect(0, i * 32, w, 1.5); grain(x, w, h, 120, 0.02, 8); }));
  const skyTex = tex(cv(128, 128, (x, w, h) => { x.fillStyle = "#eef1f2"; x.fillRect(0, 0, w, h); x.fillStyle = "rgba(120,130,138,0.5)"; for (let i = 0; i < 4; i++) x.fillRect(0, i * 32, w, 2); }));
  const pavTex = tex(cv(256, 256, (x, w, h) => { x.fillStyle = P.concreteLight; x.fillRect(0, 0, w, h); grain(x, w, h, 900, 0.03, 5); x.strokeStyle = "rgba(70,66,60,0.45)"; x.lineWidth = 2; x.strokeRect(0, 0, w, h); }));
  const tactTex = tex(cv(64, 64, (x, w, h) => { x.fillStyle = P.tactile; x.fillRect(0, 0, w, h); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { x.fillStyle = "rgba(255,255,255,0.28)"; x.beginPath(); x.arc(i * 16 + 8, j * 16 + 8, 4.5, 0, 7); x.fill(); } }));
  const ribTex = tex(cv(64, 64, (x, w, h) => { x.fillStyle = "#2b2c2f"; x.fillRect(0, 0, w, h); x.fillStyle = "#141416"; for (let i = 0; i < 4; i++) x.fillRect(0, i * 16, w, 6); }));
  const terTex = tex(cv(256, 256, (x, w, h) => { x.fillStyle = P.terrazzo; x.fillRect(0, 0, w, h); grain(x, w, h, 5000, 0.16, 11); }));
  const granTex = tex(cv(128, 128, (x, w, h) => { x.fillStyle = P.granite; x.fillRect(0, 0, w, h); grain(x, w, h, 2600, 0.2, 13); }));
  const grilleTex = tex(cv(128, 128, (x, w, h) => { x.clearRect(0, 0, w, h); x.fillStyle = "#77746d"; for (let i = 0; i < 8; i++) x.fillRect(i * 16 + 5, 0, 6, h); }));

  const walkTex = tex(cv(128, 128, (x, w, h) => { x.fillStyle = "#4a4d51"; x.fillRect(0, 0, w, h); grain(x, w, h, 260, 0.05, 17); x.fillStyle = "#34363a"; x.fillRect(0, 0, 1.5, h); x.fillStyle = "#8b8e91"; for (const y of [14, 114]) x.fillRect(8, y, 3, 3); }));
  // the plinths' tops: one clip plate on each side of the rail, every 0.76 m
  const clipTex = tex(cv(64, 64, (x, w, h) => { x.fillStyle = P.concrete; x.fillRect(0, 0, w, h); grain(x, w, h, 60, 0.03, 19); x.fillStyle = "#29292b"; x.fillRect(22, 12, 20, 40); x.fillStyle = "#6a6a6c"; for (const y of [16, 44]) { x.fillRect(25, y, 3, 4); x.fillRect(36, y, 3, 4); } }));
  const glow = (n, map, k) => std(n, { map, emissive: 0xffffff, emissiveMap: map, emissiveIntensity: k });     // light bounced off the street, so undersides don't go black
  const M = {
    concrete: glow("concrete", concreteTex(P.concrete, true), 0.13), pier: glow("pier", concreteTex(P.concrete, false), 0.08), ground: std("ground", { color: col("#a39d92") }),
    platform: std("platform", { map: pavTex }), tactile: std("tactile", { map: tactTex, roughness: 0.7 }),
    white: std("panel-white", { map: panelTex(P.white, P.joint, 0.035), roughness: 0.55 }), red: std("panel-red", { map: panelTex(P.panelRed, "#7d0c14", 0.08), roughness: 0.55 }),
    granite: std("granite", { map: granTex }), terrazzo: std("terrazzo", { map: terTex, roughness: 0.5 }),
    black: std("black", { color: col(P.black), roughness: 0.55 }), ribbed: std("ribbed", { map: ribTex }),
    cream: std("cream-steel", { color: col(P.cream), roughness: 0.55 }), metal: std("metal", { map: metalTex, emissive: 0xffffff, emissiveMap: metalTex, emissiveIntensity: 0.22, roughness: 0.55 }),
    roof: std("roof", { map: roofTex, roughness: 0.6 }), sky: std("translucent", { map: skyTex, emissive: col("#ffffff"), emissiveMap: skyTex, emissiveIntensity: 0.35, roughness: 0.6 }),
    glass: std("glass", { color: col(P.glass), roughness: 0.5, transparent: true, opacity: 0.3, depthWrite: false }),
    stainless: std("stainless", { color: col(P.stainless), roughness: 0.5, metalness: 0.2 }), soffitWhite: std("soffit-white", { color: 0xf3f2ee, emissive: 0xffffff, emissiveIntensity: 0.18 }),
    light: std("light", { color: 0xffffff, emissive: 0xfff8ea, emissiveIntensity: 0.9 }), under: std("underside", { color: col("#5d5f62") }),
    rail: std("rail", { color: col("#4d3a31"), roughness: 0.8 }), railHead: std("rail-head", { color: col("#6d625b"), roughness: 0.5, metalness: 0.25 }), thirdRail: std("third-rail", { color: col("#3c302a"), roughness: 0.75 }),
    walkway: std("walkway", { map: walkTex }), clips: std("clips", { map: clipTex }),
    grille: std("grille", { map: grilleTex, alphaTest: 0.4, roughness: 0.6 }),
  };

  // ======== the sign atlas: every sign, screen and artwork shares one material per 1024 px sheet ========
  const atlas = []; const slots = {};
  function slot(key, w, h, draw) {
    if (slots[key]) return slots[key];
    let a = atlas[atlas.length - 1];
    if (a && a.x + w > 1024) { a.x = 0; a.y += a.row + 4; a.row = 0; }
    if (!a || a.y + h > 1024) { const c = document.createElement("canvas"); c.width = c.height = 1024; const t = tex(c, false);
      a = { c, t, x: 0, y: 0, row: 0, m: std("signs" + (atlas.length || ""), { map: t, emissive: 0xffffff, emissiveMap: t, emissiveIntensity: 0.22, roughness: 0.6 }) }; atlas.push(a); }
    const g = a.c.getContext("2d"); g.save(); g.translate(a.x, a.y); g.beginPath(); g.rect(0, 0, w, h); g.clip(); draw(g, w, h); g.restore(); a.t.needsUpdate = true;
    const e = 1 / 1024, s = { mat: a.m, uv: [(a.x + 1) * e, 1 - (a.y + h - 1) * e, (a.x + w - 1) * e, 1 - (a.y + 1) * e] };
    a.x += w + 4; a.row = Math.max(a.row, h); return (slots[key] = s);
  }
  const F = "Helvetica, Arial, sans-serif";
  const words = (x, s, px, X, Y, fill, align = "left", weight = "bold", max) => { x.fillStyle = fill; x.font = weight + " " + px + "px " + F; x.textAlign = align; x.textBaseline = "middle"; x.fillText(s, X, Y, max); };
  const trainIcon = (x, X, Y, s) => { x.fillStyle = "#fff"; x.fillRect(X, Y, s * 0.8, s); x.fillStyle = P.ctaRed; x.fillRect(X + s * 0.12, Y + s * 0.15, s * 0.56, s * 0.38); x.fillRect(X + s * 0.12, Y + s * 0.68, s * 0.14, s * 0.14); x.fillRect(X + s * 0.54, Y + s * 0.68, s * 0.14, s * 0.14); };
  const labels = {
    platform: (name, address = []) => slot("p|" + name + address, 640, 108, (x, w, h) => {       // the May 2025 photos: grey, red end block and tab
      x.fillStyle = P.signGrey; x.fillRect(0, 0, w, h); x.fillStyle = P.ctaRed; x.fillRect(0, 0, 44, h); x.fillRect(w - 120, 0, 120, h); trainIcon(x, 10, 40, 28);
      words(x, name, 62, 62, h / 2 + 2, "#fff", "left", "bold", 300); address.forEach((t, i) => words(x, t, 30, 385, 36 + i * 36, "#fff")); }),
    name: (name) => slot("n|" + name, 400, 96, (x, w, h) => { x.fillStyle = "#fff"; x.fillRect(0, 0, w, h); x.fillStyle = P.ctaRed; x.fillRect(0, 0, w, 62); trainIcon(x, 14, 14, 34);
      words(x, name, 40, 56, 33, "#fff", "left", "bold", 330); words(x, "cta Red Line", 24, w - 12, 80, "#111", "right"); }),
    roundel: () => slot("roundel", 256, 256, (x, w, h) => { x.fillStyle = "#fbfbfa"; x.fillRect(0, 0, w, h); x.strokeStyle = "#8d8a86"; x.lineWidth = 12; x.beginPath(); x.arc(128, 128, 94, 0, 7); x.stroke();
      x.lineWidth = 3; x.beginPath(); x.arc(128, 128, 80, 0, 7); x.stroke(); x.fillStyle = "#77736f"; x.font = "italic bold 84px " + F; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText("cta", 126, 130); }),
    tracker: (rows = [["95th/Dan Ryan", "1 min"], ["Howard", "3 min"]]) => slot("t|" + rows, 256, 160, (x, w, h) => { x.fillStyle = P.screen; x.fillRect(0, 0, w, h);
      rows.forEach(([a, m], i) => { x.fillStyle = P.ctaRed; x.fillRect(6, 24 + i * 48, w - 12, 44); words(x, a, 24, 14, 46 + i * 48, "#fff", "left", "bold", 160); words(x, m, 22, w - 12, 46 + i * 48, "#fff", "right"); }); }),
    text: (s, bg = P.ctaRed, fg = "#fff") => slot("x|" + s + bg + fg, 256, 56, (x, w, h) => { x.fillStyle = bg; x.fillRect(0, 0, w, h); words(x, s, 32, w / 2, h / 2 + 1, fg, "center", "bold", w - 16); }),
    column: (name, to) => slot("c|" + name + to, 96, 140, (x, w, h) => { x.fillStyle = "#2a2d31"; x.fillRect(0, 0, w, h); words(x, name[0], 66, w / 2, 42, "#fff", "center", "bold", w - 16); words(x, name, 17, w / 2, 86, "#fff", "center", "bold", w - 10); x.fillStyle = P.ctaRed; x.fillRect(0, 102, w, 38); words(x, to, 16, w / 2, 121, "#fff", "center", "bold", w - 10); }),     // on the platform's columns
    noEntry: () => slot("noentry", 256, 72, (x, w, h) => { x.fillStyle = P.ctaRed; x.fillRect(0, 0, w, h); for (const X of [32, w - 32]) { x.fillStyle = "#fff"; x.beginPath(); x.arc(X, h / 2, 24, 0, 7); x.fill(); x.fillStyle = P.ctaRed; x.fillRect(X - 17, h / 2 - 5, 34, 10); }
      words(x, "Exit only", 34, w / 2, h / 2, "#fff", "center", "bold", 130); }),
    recycle: () => slot("rec", 64, 32, (x, w, h) => { x.fillStyle = "#1d6fb8"; x.fillRect(0, 0, w, h); }),
    // a suggestion of an artwork: its palette in seeded shapes, never the artist's image
    art: (key, { palette = ["#1d3f72", "#e8b23a", "#c7402d", "#5aa7a0", "#f2ead8"], motif = "blocks", seed: sd = 1, w: W = 512, h: H = 200 } = {}) => slot("a|" + key + motif + sd + palette, W, H, (x, w, h) => {
      const q = (i) => hash(sd * 31.7 + i), c = (i) => palette[Math.floor(q(i) * palette.length) % palette.length];
      x.fillStyle = palette[palette.length - 1]; x.fillRect(0, 0, w, h);
      if (motif === "waves") for (let i = 0; i < 16; i++) { x.strokeStyle = c(i); x.lineWidth = 6 + q(i + 40) * 16; x.beginPath(); for (let X = 0; X <= w; X += 12) x.lineTo(X, i * h / 15 + Math.sin(X / (40 + q(i) * 50) + q(i + 9) * 6) * 14); x.stroke(); }
      else if (motif === "circles") for (let i = 0; i < 60; i++) { x.fillStyle = c(i); x.beginPath(); x.arc(q(i + 100) * w, q(i + 200) * h, 6 + q(i + 300) * h * 0.16, 0, 7); x.fill(); }
      else if (motif === "leaves") for (let i = 0; i < 80; i++) { x.fillStyle = c(i); x.beginPath(); x.ellipse(q(i + 100) * w, q(i + 200) * h, 8 + q(i + 300) * 26, 4 + q(i + 5) * 8, q(i + 400) * 6.3, 0, 7); x.fill(); }
      else if (motif === "shards") for (let i = 0; i < 70; i++) { x.fillStyle = c(i); const X = q(i + 100) * w, Y = q(i + 200) * h, r = 14 + q(i + 300) * h * 0.3; x.beginPath(); for (let k = 0; k < 3; k++) x.lineTo(X + Math.cos(q(i + 400) * 6 + k * 2.1) * r, Y + Math.sin(q(i + 400) * 6 + k * 2.1) * r); x.fill(); }
      else for (let i = 0; i < 90; i++) { x.fillStyle = c(i); x.fillRect(q(i + 100) * w - 20, q(i + 200) * h - 16, 14 + q(i + 300) * 74, 10 + q(i + 400) * 46); }
    }),
  };

  // ======== helpers ========
  const builder = (n) => R.builder(n), B4 = "x+x-";
  const PT = [D.panelW * 4, D.panelH * 8];
  // a board with the label on its +z face (and, both = true, on its -z face too), centred at c, turned by rotY
  function board(b, label, c, w, h, rotY = 0, { both = false, thick = 0.08, k = M.black } = {}) {
    const s = Math.sin(rotY), q = Math.cos(rotY), off = thick / 2 + 0.012;
    b.geo(k, new THREE.BoxGeometry(w, h, thick), c, [0, rotY, 0]);
    b.sign(label, [c[0] + s * off, c[1], c[2] + q * off], w - 0.02, h - 0.02, rotY);
    if (both) b.sign(label, [c[0] - s * off, c[1], c[2] - q * off], w - 0.02, h - 0.02, rotY + Math.PI);
  }
  const place = (g, x = 0, y = 0, z = 0, rotY = 0) => { g.position.set(x, y, z); g.rotation.y = rotY; return g; };
  const count = (g) => { let t = 0; g.traverse((o) => { if (o.isMesh) t += (o.geometry.index ? o.geometry.index.count : o.geometry.attributes.position.count) / 3 * (o.isInstancedMesh ? o.count : 1); }); return Math.round(t); };

  // ======== guideway ========
  function guideway({ length = 40, width = D.girderWidth, depth = D.girderDepth, soffitWidth = D.soffitWidth, parapets = [true, true], parapetHeight = D.parapetHeight, segment = 3 } = {}) {
    const b = builder("guideway"), x0 = -length / 2, x1 = length / 2, w = width / 2, s = soffitWidth / 2, t = D.parapetThick;
    const half = [[w, 0], [w, -0.42], [s + 1.0, -0.95], [s + 0.62, -1.2], [s + 0.22, -depth + 0.38], [s + 0.08, -depth + 0.12], [s - 0.18, -depth]];     // the deck's wing, a rounded haunch, the web, a rounded corner
    b.prismX(M.concrete, x0, x1, [...half, ...half.map(([z, y]) => [-z, y]).reverse()], segment);
    [-1, 1].forEach((sg, i) => {
      const p = parapets[i], a = Math.min(sg * w, sg * (w - t)), c = Math.max(sg * w, sg * (w - t));
      if (p === "rail") { for (const y of [0.55, 1.07]) b.box(M.stainless, x0, x1, y - 0.025, y + 0.025, sg * (w - 0.12) - 0.025, sg * (w - 0.12) + 0.025, 1, B4);
        for (let x = x0 + 1; x < x1; x += 2.4) b.box(M.stainless, x - 0.03, x + 0.03, 0, 1.05, sg * (w - 0.12) - 0.03, sg * (w - 0.12) + 0.03, 1, "y-y+"); }
      else if (p) { const h = parapetHeight, f = (y0, z0, y1, z1) => b.quad(M.concrete, [x0, y0, z0], [x0, y1, z1], [x1, y1, z1], [x1, y0, z0], 1, [[0, x0 / segment], [0.3, x0 / segment], [0.3, x1 / segment], [0, x1 / segment]]);       // no underside: it would lie in the deck
        f(h, a, 0, a); f(0, c, h, c); f(h, c, h, a); for (const x of [x0, x1]) b.quad(M.concrete, [x, 0, a], [x, 0, c], [x, h, c], [x, h, a], segment); }
    });
    return b.done();
  }
  // direct-fixation tracks at the z's in centres; y = 0 the deck. As in Steven Vance's photos of July 25, 2025: brown rails clipped
  // to short plinths, and between a pair of tracks a dark grey walkway with a bare third rail on insulators along each side of it (no
  // cover boards). outer: the sides (z) that get a walkway along the parapet. detail "light" drops the plinth joints, the insulators
  // and the rails' hidden faces; every surface that both draw is in the same place
  function tracks({ length = 40, centres = [-D.trackCentres / 2, D.trackCentres / 2], tor = D.tor, detail = "full", thirdRail = true, outer = [] } = {}) {
    const b = builder("tracks"), x0 = -length / 2, x1 = length / 2, light = detail === "light", sk = light ? B4 + "y-" : B4, C = 0.76;
    centres.forEach((zc, i) => {
      const step = light ? length : length / Math.max(1, Math.round(length / (C * 4))), gapx = light ? 0 : 0.06, yp = tor - 0.17;
      for (const sg of [-1, 1]) { const z = zc + sg * 0.7525;
        for (let x = x0; x < x1 - 0.01; x += step) { const p = x + gapx, q = x + step - gapx, n = light ? length / C : 4; b.box(M.pier, p, q, 0, yp, z - 0.32, z + 0.32, 4, light ? sk + "y+" : "y-y+");
          b.quad(M.clips, [p, yp, z + 0.32], [q, yp, z + 0.32], [q, yp, z - 0.32], [p, yp, z - 0.32], 1, [[0, 0], [n, 0], [n, 1], [0, 1]]); }
        b.box(M.rail, x0, x1, tor - 0.17, tor - 0.155, z - 0.075, z + 0.075, 1, B4 + "y-"); if (!light) b.box(M.rail, x0, x1, tor - 0.155, tor - 0.045, z - 0.009, z + 0.009, 1, B4 + "y-y+"); b.box(M.railHead, x0, x1, tor - 0.045, tor, z - 0.036, z + 0.036, 1, sk); }
      if (!thirdRail) return;
      const z = zc + (centres.length > 1 && i ? -1 : 1) * 1.47, y = tor + 0.03;
      b.box(M.thirdRail, x0, x1, y - 0.09, y - 0.075, z - 0.065, z + 0.065, 1, B4); b.box(M.thirdRail, x0, x1, y - 0.075, y + 0.015, z - 0.014, z + 0.014, 1, B4 + "y-y+"); b.box(M.thirdRail, x0, x1, y + 0.015, y + 0.055, z - 0.04, z + 0.04, 1, B4 + "y+");
      b.quad(M.railHead, [x0, y + 0.055, z + 0.04], [x1, y + 0.055, z + 0.04], [x1, y + 0.055, z - 0.04], [x0, y + 0.055, z - 0.04]);
      if (!light) for (let x = x0 + 1.5; x < x1; x += 3) { b.box(M.black, x - 0.13, x + 0.13, 0, 0.13, z - 0.1, z + 0.1, 1, "y-"); b.cyl(M.cream, x, z, 0.045, 0.13, y - 0.09, 7); }
    });
    // walkways: a concrete kerb with dark panels on it
    const walk = (za, zb, ka, kb, hid = "") => { b.box(M.pier, x0, x1, 0, tor - 0.05, ka, kb, 4, B4 + "y-y+" + hid); b.box(M.walkway, x0, x1, tor - 0.05, tor, za, zb, [1.2, 1.2], B4 + hid); };
    if (thirdRail && centres.length > 1) { const m = (centres[0] + centres[1]) / 2, h = (centres[1] - centres[0]) / 2 - 1.47 - 0.08; if (h > 0.12) walk(m - h, m + h, m - h + 0.09, m + h - 0.09); }
    for (const sg of outer) { const e = D.girderWidth / 2 - D.parapetThick - 0.004, a = 3.3, z = [sg * a, sg * e].sort((p, q) => p - q), k = [sg * (a + 0.09), sg * e].sort((p, q) => p - q); walk(...z, ...k, sg > 0 ? "z+" : "z-"); }
    return b.done();
  }
  function doubleGuideway({ length = 40, innerTracks = D.innerTracks, inner = false, outer = true, detail = "full", ...o } = {}) {
    const g = new THREE.Group(); g.name = "doubleGuideway"; const zc = innerTracks / 2 + D.trackCentres / 2;
    for (const sg of [-1, 1]) { g.add(place(guideway({ length, parapets: sg < 0 ? [outer, inner] : [inner, outer], ...o }), 0, 0, sg * zc)); g.add(place(tracks({ length, detail, outer: outer ? [sg] : [] }), 0, 0, sg * zc)); }
    return g;
  }
  function centreDeck({ length = 40, width = 4.8, detail = "full", track = true } = {}) {      // the siding's deck between the girders; y = 0 their deck
    const g = new THREE.Group(), b = builder("centreDeck"); g.name = "centreDeck"; b.box(M.concrete, -length / 2, length / 2, -0.8, -0.015, -width / 2 + 0.03, width / 2 - 0.03, 3); g.add(b.done()); if (track) g.add(place(tracks({ length, centres: [0], detail }), 0, -0.015, 0)); return g;
  }
  // One whole section of the corridor in its own frame (sectionFrame): girders, tracks, piers, the centre deck where there is
  // one, and railings on the girders' open inner edges. y = 0 the street. The gaps are lofted between the neighbouring stations'
  // end planes, so every surface meets at the seams.
  function section(id, { detail = RPM_STATIONS[id] ? "full" : "light", ground = false, piers = true, skipPiers = [], railings = true, tracks: withTracks = true } = {}) {
    const f = sectionFrame(id), S = new THREE.Group(), [xa, xb] = f.range, L = xb - xa, xm = (xa + xb) / 2, A = RPM_NODES[f.section.nodes[0]], Z = RPM_NODES[f.section.nodes[1]];
    const zA = (A[2] + D.trackCentres) / 2, dz = f.station ? 0 : (Z[2] - A[2]) / 2, inEdge = zA - D.girderWidth / 2;
    for (const sg of [-1, 1]) { S.add(place(guideway({ length: L, parapets: sg < 0 ? [true, false] : [false, true] }), xm, D.deck, sg * zA)); if (withTracks) S.add(place(tracks({ length: L, detail, outer: [sg] }), xm, D.deck, sg * zA)); }
    const clip = (r) => { const a = Math.max(xa, f.x(r[0])), c = Math.min(xb, f.x(r[1])); return c > a + 0.05 ? [a, c] : null; };
    const cd = clip(RPM_CENTRE_DECK); if (cd) S.add(place(centreDeck({ length: cd[1] - cd[0], width: inEdge * 2, detail, track: withTracks }), (cd[0] + cd[1]) / 2, D.deck, 0));
    if (railings) { let open = [[xa, xb]]; for (const c of [cd, f.station && f.station.platform]) if (c) open = open.flatMap(([p, q]) => [[p, Math.min(q, c[0])], [Math.max(p, c[1]), q]].filter(([u, v]) => v > u + 0.3));
      const b = builder("railings"), z = inEdge + 0.12; for (const [p, q] of open) for (const sg of [-1, 1]) { for (const y of [0.55, 1.07]) b.box(M.stainless, p, q, D.deck + y - 0.025, D.deck + y + 0.025, sg * z - 0.025, sg * z + 0.025, 1, B4);
        const n = Math.max(1, Math.round((q - p) / (detail === "light" ? 3 : 2.4))); for (let i = 0; i <= n; i++) { const x = p + 0.03 + (q - p - 0.06) * i / n; b.box(M.stainless, x - 0.025, x + 0.025, D.deck, D.deck + 1.05, sg * z - 0.028, sg * z + 0.028, 1, "y-y+"); } } S.add(b.done()); }
    if (ground === true) { const b = builder("ground"), w = zA + D.girderWidth / 2; b.box(M.ground, xa, xb, -0.12, 0, -w, w, 4, "y-"); S.add(b.done()); }
    S.updateMatrixWorld(true); const out = R.bake(S, "section-" + id);
    // the gaps' loft: an end plane square to the neighbouring station, and girders that follow the track spacing
    let at = (x, z) => [x, z];
    if (!f.station) {
      const end = (k) => { const nb = RPM_SECTIONS.find((r) => RPM_STATIONS[r.id] && r.nodes.includes(f.section.nodes[k])); if (!nb) return [0, 1]; const [e, n] = sectionFrame(nb.id).axis, [E, N] = f.axis; return [n * E - e * N, n * N + e * E]; };   // the station's east-of-axis direction, in this frame
      const nA = end(0), nB = end(1);
      at = (x, z) => { const t = (x - xa) / L, zb = z + Math.sign(z) * dz * Math.max(0, Math.min(1, (Math.abs(z) - 1.7) / (inEdge - 1.7))); return [xa + (nA[0] * z) * (1 - t) + t * (L + nB[0] * zb), nA[1] * z * (1 - t) + t * nB[1] * zb]; };
      out.traverse((o) => { if (!o.isMesh) return; const p = o.geometry.attributes.position; for (let i = 0; i < p.count; i++) { const [X, Zz] = at(p.getX(i), p.getZ(i)); p.setX(i, X); p.setZ(i, Zz); } p.needsUpdate = true; o.geometry.computeBoundingSphere(); });
    }
    if (piers) for (const [s, type] of RPM_PIERS) {
      const edge = s === f.section.from || s === f.section.to, mine = f.station ? s >= f.section.from && s <= f.section.to : s > f.section.from && (s < f.section.to || (s === f.section.to && type === "bent"));
      if (!mine || skipPiers.includes(s)) continue; const x = f.x(s);
      if (type === "wall") { const under = cd && x > cd[0] - 0.1 && x < cd[1] + 0.1; out.add(place(wallPier({ height: under ? D.deck - 0.7 : D.surface - 0.72, neck: inEdge * 2 - 0.5 }), x, 0, 0)); }
      else for (const sg of [-1, 1]) { const [X, Zz] = at(x, sg * zA); out.add(place(pier(type === "bent" ? { capWidth: 5, column: 2.2 } : {}), X, 0, Zz)); }
    }
    if (ground && ground.isObject3D) out.add(ground);
    out.updateMatrixWorld(true); return out;
  }

  // ======== piers ========
  function pier({ height = D.soffit, column = D.column, capWidth = D.capWidth, capDepth = D.capDepth, capLength = column + 0.5, chamfer = 0.26, band = 0.22, bearings = 0.12 } = {}) {
    const b = builder("pier"), hc = column / 2, top = height - bearings;
    const ring = (y, hx, hz, ch) => [[hx, y, hz - ch], [hx - ch, y, hz], [-hx + ch, y, hz], [-hx, y, hz - ch], [-hx, y, -hz + ch], [-hx + ch, y, -hz], [hx - ch, y, -hz], [hx, y, -hz + ch]];
    const rs = [ring(0, hc, hc, chamfer), ring(top - capDepth, hc, hc, chamfer), ring(top - band, capLength / 2, capWidth / 2, chamfer), ring(top, capLength / 2, capWidth / 2, chamfer)];
    for (let r = 0; r < 3; r++) for (let i = 0; i < 8; i++) { const j = (i + 1) % 8; b.quad(M.pier, rs[r][j], rs[r][i], rs[r + 1][i], rs[r + 1][j], 4); }
    for (let i = 1; i < 7; i++) b.tri(M.pier, rs[3][0], rs[3][i + 1], rs[3][i], [[0, 0], [0.3, 0], [0.3, 0.3]]);
    for (const z of [-1, 1]) b.box(M.under, -0.4, 0.4, top - 0.001, height, z * 1.2 - 0.35, z * 1.2 + 0.35, 1, "y-y+");
    return b.done();
  }
  function roundPier({ height = D.soffit, radius = D.roundRadius, flare = 0.5, flareHeight = 0.9, collar = 0, segments = 40 } = {}) {
    const b = builder("roundPier"), pts = [[radius, 0], [radius, height - flareHeight]];
    for (let i = 1; i <= 4; i++) { const t = i / 4; pts.push([radius + flare * t * t, height - flareHeight + flareHeight * t]); }
    b.geo(M.pier, new THREE.LatheGeometry(pts.map(([r, y]) => new THREE.Vector2(r, y)), segments));
    b.geo(M.pier, new THREE.CircleGeometry(radius + flare, segments), [0, height, 0], [-Math.PI / 2, 0, 0]);
    if (collar) b.geo(M.black, new THREE.RingGeometry(radius + 0.02, radius + 0.35, segments), [0, collar, 0], [Math.PI / 2, 0, 0]);
    return b.done();
  }
  function wallPier({ height = D.surface - 0.72, length = 1.4, width = 5, neck = 3.4 } = {}) {      // wide between the girders' webs, narrow between their decks
    const b = builder("wallPier"), y = D.deck - 1.35, l = length / 2; b.box(M.pier, -l, l, 0, y, -width / 2, width / 2, 4, "y-"); b.box(M.pier, -l, l, y, height, -neck / 2, neck / 2, 4, "y-"); return b.done(); }

  // ======== platform ========
  function platform({ length = D.platformLength, width = D.platformWidth, tor = D.tor, height = D.platformHeight, openings = [], gap = 3.6, name = null, address = [], signs = null, benches = null, windbreaks = null,
    trackers = null, avoid = [], signHeight = 2.75, hang = D.canopyClear + 0.1, beams = 3.65 } = {}) {
    const b = builder("platform"), x0 = -length / 2, x1 = length / 2, y = tor + height, w = width / 2, e = w - 0.08 - D.tactile, th = 0.28;
    // the walking surface, cut round the openings
    const xs = [...new Set([x0, x1, ...openings.flatMap((o) => [o[0], o[1]])])].sort((p, q) => p - q);
    for (let i = 0; i < xs.length - 1; i++) {
      const [a, c] = [xs[i], xs[i + 1]], cut = openings.filter((o) => o[0] < c - 1e-6 && o[1] > a + 1e-6).map((o) => [o[2], o[3]]).sort((p, q) => p[0] - q[0]);
      let z = -e; for (const [za, zb] of [...cut, [e, e]]) { if (za > z + 1e-6) { b.quad(M.platform, [a, y, za], [c, y, za], [c, y, z], [a, y, z], 1.5, [[a / 1.5, za / 1.5], [c / 1.5, za / 1.5], [c / 1.5, z / 1.5], [a / 1.5, z / 1.5]]); b.quad(M.under, [a, y - th, z], [c, y - th, z], [c, y - th, za], [a, y - th, za], 1); } z = Math.max(z, zb); }
    }
    for (const sg of [-1, 1]) {
      const [a, c] = [sg * e, sg * (w - 0.08)].sort((p, q) => p - q), [d, f] = [sg * (w - 0.08), sg * w].sort((p, q) => p - q);
      b.quad(M.tactile, [x0, y, c], [x1, y, c], [x1, y, a], [x0, y, a], 0.6); b.quad(M.stainless, [x0, y, f], [x1, y, f], [x1, y, d], [x0, y, d], 1);
      b.quad(M.under, [x0, y - th, Math.min(sg * e, sg * w)], [x1, y - th, Math.min(sg * e, sg * w)], [x1, y - th, Math.max(sg * e, sg * w)], [x0, y - th, Math.max(sg * e, sg * w)], 1);
      b.quad(M.pier, [x0, y - th, sg * w], [x1, y - th, sg * w], [x1, y, sg * w], [x0, y, sg * w], 4);
      const zi = sg * (gap / 2 + 0.35); b.box(M.pier, x0, x1, 0, y - th - 0.001, zi - 0.12, zi + 0.12, 4, "y-y+");      // the bearing wall on the girder's inner wing
    }
    for (const x of [x0, x1]) b.quad(M.pier, [x, y - th, -w], [x, y - th, w], [x, y, w], [x, y, -w], 4);
    for (let x = x0 + 0.6; x < x1; x += beams) if (!openings.some((o) => x > o[0] - 0.2 && x < o[1] + 0.2)) b.box(M.black, x - 0.1, x + 0.1, y - th - 0.42, y - th - 0.002, -gap / 2 - 0.22, gap / 2 + 0.22, 1, "y+");
    for (const o of openings) guard(b, o, y);
    const clear = (x, r = 2) => !openings.some((o) => x > o[0] - r && x < o[1] + r), auto = (n, off) => { const L = []; for (let i = 0; i < n; i++) { const x = x0 + (i + off) * length / n; if (clear(x)) L.push(x); } return L; };
    const N = Math.max(1, Math.round(length / 27)), bays = avoid.slice(1).map((x, i) => (x + avoid[i]) / 2).filter((x) => clear(x, 2.4));       // avoid: the canopy's columns; furniture goes midway between them
    const free = (x) => bays.length ? bays.reduce((p, q) => (Math.abs(q - x) < Math.abs(p - x) ? q : p)) : x;
    for (const x of windbreaks || [...new Set(auto(N, 0.5).map(free))]) windbreak(b, x, y);
    for (const x of benches || [...new Set(auto(N, 0.2).map(free))]) bench(b, x, y);
    if (name) for (const x of signs || auto(N * 2, 0.25)) for (const z of [-1, 1]) hangingSign(b, x, y + signHeight, z * 1.55, y + hang, name, address);
    for (const x of trackers || auto(Math.ceil(N / 2), 0.35)) tracker(b, x, y + signHeight, 0, y + hang + 0.3);
    return b.done();
  }
  function guard(b, [xa, xb, za, zb, open = "x+"], y) {       // a glass and steel guard on three sides of a stairwell; open: the side the stair arrives at
    const run = (p, q) => { const ax = Math.abs(p[0] - q[0]) > 1e-6; b.quad(M.glass, [p[0], y + 0.1, p[1]], [q[0], y + 0.1, q[1]], [q[0], y + 1.0, q[1]], [p[0], y + 1.0, p[1]], 1);
      const lo = [Math.min(p[0], q[0]), Math.min(p[1], q[1])], hi = [Math.max(p[0], q[0]), Math.max(p[1], q[1])], r = 0.03;
      b.box(M.stainless, lo[0] - (ax ? 0 : r), hi[0] + (ax ? 0 : r), y + 1.02, y + 1.08, lo[1] - (ax ? r : 0), hi[1] + (ax ? r : 0));
      const n = Math.max(1, Math.round((ax ? hi[0] - lo[0] : hi[1] - lo[1]) / 1.8)); for (let i = 0; i <= n; i++) { const X = p[0] + (q[0] - p[0]) * i / n, Z = p[1] + (q[1] - p[1]) * i / n; b.box(M.stainless, X - 0.025, X + 0.025, y, y + 1.02, Z - 0.025, Z + 0.025, 1, "y-y+"); } };
    run([xa, za], [xb, za]); run([xa, zb], [xb, zb]); if (open !== "x-") run([xa, za], [xa, zb]); if (open !== "x+") run([xb, za], [xb, zb]);
  }
  function bench(b, x, y, z = 0, L = 1.8) {
    b.box(M.stainless, x - L / 2, x + L / 2, y + 0.42, y + 0.47, z - 0.42, z + 0.42); for (const s of [-1, 1]) b.box(M.black, x + s * (L / 2 - 0.25) - 0.03, x + s * (L / 2 - 0.25) + 0.03, y, y + 0.42, z - 0.36, z + 0.36, 1, "y-y+");
    for (const t of [-0.45, 0, 0.45]) b.box(M.stainless, x + t * L - 0.02, x + t * L + 0.02, y + 0.47, y + 0.68, z - 0.4, z + 0.4, 1, "y-");
  }
  function windbreak(b, x, y, L = 4.2, H = 2.3) {              // an H in plan: a glass spine along the platform, a glass wing at each end
    for (const [a, c, d, f] of [[x - L / 2, x + L / 2, 0, 0], [x - L / 2, x - L / 2, -0.95, 0.95], [x + L / 2, x + L / 2, -0.95, 0.95]]) {
      b.quad(M.glass, [a, y + 0.2, d], [c, y + 0.2, f], [c, y + H - 0.06, f], [a, y + H - 0.06, d], 1);
      for (const h of [0.17, H - 0.03]) b.box(M.stainless, a - 0.03, c + 0.03, y + h - 0.03, y + h + 0.03, d - 0.03, f + 0.03); }
    for (const [X, Z] of [[-0.5, 0], [0, 0], [0.5, 0], [-0.5, -0.95], [-0.5, 0.95], [0.5, -0.95], [0.5, 0.95]]) b.box(M.stainless, x + X * L - 0.035, x + X * L + 0.035, y, y + H + 0.01, Z - 0.035, Z + 0.035, 1, "y-");
    for (const s of [-1, 1]) { b.box(M.stainless, x - 1.2, x + 1.2, y + 0.42, y + 0.47, s * 0.1, s * 0.52); for (const t of [-0.9, 0.9]) b.box(M.black, x + t - 0.03, x + t + 0.03, y, y + 0.42, s * 0.14, s * 0.46, 1, "y-y+"); }
  }
  function hangingSign(b, x, y, z, top, name, address) {
    board(b, labels.platform(name, address), [x, y, z], 3.0, 0.5, 0, { both: true, thick: 0.12, k: M.black });
    for (const s of [-1, 1]) b.box(M.cream, x + s * 1.05 - 0.05, x + s * 1.05 + 0.05, y + 0.25, top + 0.75, z - 0.05, z + 0.05, 1, "y-y+");
  }
  function tracker(b, x, y, z, top) {                           // two back-to-back screens facing along the platform
    for (const s of [-1, 1]) board(b, labels.tracker(), [x + s * 0.12, y, z], 0.95, 0.6, s * Math.PI / 2, { thick: 0.08 });
    b.box(M.black, x - 0.04, x + 0.04, y + 0.3, top + 1.05, z - 0.04, z + 0.04, 1, "y-y+");
  }

  // ======== canopy: y = 0 the platform's surface ========
  function canopy({ name, length = 100, width = D.canopyWidth, clear = D.canopyClear, bay = D.canopyBay, skylight = D.skylight, split = [], splitAt = 1.75, units = [], lights = true } = {}) {
    const b = builder("canopy"), x0 = -length / 2, x1 = length / 2, s = skylight / 2, w = width / 2, yr = clear + 1.55, ys = clear + 1.12, ye = clear + 0.78, T = 3.65;
    for (const sg of [-1, 1]) {
      const q = (k, p, r, t) => { const [A, C] = sg > 0 ? [p, r] : [r, p]; b.quad(k, [x0, C[1], sg * C[0]], [x0, A[1], sg * A[0]], [x1, A[1], sg * A[0]], [x1, C[1], sg * C[0]], 1, [[0, x0 / t], [1, x0 / t], [1, x1 / t], [0, x1 / t]]); };
      q(M.sky, [0, yr], [s, ys], 2.4); q(M.roof, [s, ys], [w, ye], 2.4);                                          // the roof: one plane each side of the ridge
      q(M.metal, [s + 0.12, clear + 0.1], [s, ys - 0.012], T);                                                   // the deep metal fascia beside the skylight
      q(M.metal, [w - 1.05, clear + 0.02], [s + 0.12, clear + 0.1], T); q(M.metal, [w, ye - 0.1], [w - 1.05, clear + 0.02], T);   // the soffit, flaring up to a thin edge
      q(M.roof, [w, ye], [w, ye - 0.1], 2.4);
      for (const x of [x0, x1]) { b.tri(M.sky, [x, yr, 0], [x, ys, sg * s], [x, ys, 0]); b.quad(M.metal, [x, ys, sg * s], [x, clear + 0.1, sg * (s + 0.12)], [x, clear + 0.02, sg * (w - 1.05)], [x, ye - 0.05, sg * w], 9); }
      b.box(M.cream, x0, x1, ys - 0.3, ys - 0.1, sg * (s - 0.12) - 0.07, sg * (s - 0.12) + 0.07);                      // the edge beam
      const zm = s * 0.5, ym = (yr + ys) / 2; b.box(M.cream, x0, x1, ym - 0.17, ym - 0.05, sg * zm - 0.04, sg * zm + 0.04, 1, B4);
      if (lights) b.box(M.light, x0 + 0.5, x1 - 0.5, clear + 0.04, clear + 0.075, sg * (s + 0.55) - 0.06, sg * (s + 0.55) + 0.06, 1, "y+");
    }
    b.box(M.cream, x0, x1, yr - 0.2, yr - 0.06, -0.05, 0.05, 1, B4);
    const beam = (x, a, c, h, t) => { const d = [c[0] - a[0], c[1] - a[1]], L = Math.hypot(...d); b.geo(M.cream, new THREE.BoxGeometry(t, h, L), [x, (a[1] + c[1]) / 2, (a[0] + c[0]) / 2], [-Math.atan2(d[1], d[0]), 0, 0]); };
    const n = Math.max(1, Math.round(length / bay)), step = length / n;
    for (let i = 0; i < n * 2; i++) { const x = x0 + (i + 0.5) * step / 2; for (const sg of [-1, 1]) beam(x, [0, yr - 0.17], [sg * (s - 0.05), ys - 0.17], 0.2, 0.13); }
    const cols = [];
    for (let i = 0; i < n; i++) {
      const x = x0 + (i + 0.5) * step, two = split.some(([a, c]) => x > a && x < c); cols.push(x);
      if (two) for (const sg of [-1, 1]) b.box(M.cream, x - 0.12, x + 0.12, 0, ys - 0.3, sg * splitAt - 0.1, sg * splitAt + 0.1, 1, "y-y+");
      else { b.box(M.cream, x - 0.022, x + 0.022, 0, 2.3, -0.15, 0.15, 1, "z+z-y-y+"); for (const sg of [-1, 1]) { b.box(M.cream, x - 0.18, x + 0.18, 0, 2.35, sg * 0.15, sg * 0.18, 1, "y-");     // an H column; the photos show the sign on its two broad faces
          if (name) b.sign(labels.column(name, sg > 0 ? "to Howard" : "to 95th"), [x, 1.24, sg * 0.192], 0.34, 0.5, sg > 0 ? 0 : Math.PI); }
        b.box(M.cream, x - 0.17, x + 0.17, 2.18, 2.36, -0.15, 0.15, 1, "z+z-");
        for (const sg of [-1, 1]) beam(x, [0, 2.2], [sg * (s - 0.12), ys - 0.2], 0.24, 0.2); }
    }
    for (const x of units) { const z = -w * 0.68, y = ye + (ys - ye) * 0.62; b.box(M.metal, x - 0.5, x + 0.5, y - 0.25, y + 0.35, z - 0.5, z + 0.5, 9, "y-"); }
    const g = b.done(); g.userData.columns = cols; return g;
  }

  // ======== stationhouse parts: fronts face +z on the plane z = 0, y = 0 the sidewalk ========
  function panelWall({ width = 6, height = D.wingHeight, thickness = 0.3, color = "white", base = 0.42, coping = 0.14, openings = [], y0 = 0, trim = false } = {}) {
    const b = builder("panelWall"), k = color === "red" ? M.red : M.white, x0 = -width / 2, x1 = width / 2, top = y0 + height - coping, g = y0 + base;
    const wall = (a, c, lo, hi, m) => { if (c - a > 0.01 && hi - lo > 0.01) for (const [z, f] of [[0, 1], [-thickness, 0]]) { const p = f ? [a, c] : [c, a], uv = m === M.granite ? [1, 1] : PT; b.quad(m, [p[0], lo, z], [p[1], lo, z], [p[1], hi, z], [p[0], hi, z], 1, [[(p[0] - x0) / uv[0], (lo - g) / uv[1]], [(p[1] - x0) / uv[0], (lo - g) / uv[1]], [(p[1] - x0) / uv[0], (hi - g) / uv[1]], [(p[0] - x0) / uv[0], (hi - g) / uv[1]]]); } };
    const col2 = (a, c, lo, hi) => { wall(a, c, lo, Math.min(hi, g), M.granite); wall(a, c, Math.max(lo, g), hi, k); };
    let x = x0; for (const o of openings.slice().sort((p, q) => p.x0 - q.x0)) { col2(x, o.x0, y0, top); col2(o.x0, o.x1, y0, o.y0 || 0); col2(o.x0, o.x1, o.y1, top);
      for (const X of [o.x0, o.x1]) b.quad(M.black, [X, o.y0 || 0, 0], [X, o.y0 || 0, -thickness], [X, o.y1, -thickness], [X, o.y1, 0]); b.quad(M.black, [o.x0, o.y1, 0], [o.x1, o.y1, 0], [o.x1, o.y1, -thickness], [o.x0, o.y1, -thickness]); x = o.x1; }
    col2(x, x1, y0, top);
    for (const X of [x0, x1]) { b.quad(k, [X, g, 0], [X, g, -thickness], [X, top, -thickness], [X, top, 0], PT); b.quad(M.granite, [X, y0, 0], [X, y0, -thickness], [X, g, -thickness], [X, g, 0]); }
    if (coping) b.box(M.black, x0 - 0.03, x1 + 0.03, top, y0 + height, -thickness - 0.03, 0.03);
    if (trim) b.box(M.light, x0 + 0.05, x1 - 0.05, top - 0.05, top - 0.01, 0.005, 0.05);
    return b.done();
  }
  // bays: [{ w, door: true | false, solid: true (a white pilaster) }]; upper: glass above the transom bar
  function storefront({ bays = [{ w: 1.95, door: true }, { w: 0.75, solid: true }, { w: 1.95, door: true }, { w: 0.75, solid: true }, { w: 1.95, door: true }], doorHeight = D.doorHeight, height = 4.4, frame = "black" } = {}) {
    const b = builder("storefront"), W = bays.reduce((a, c) => a + c.w, 0), F2 = M[frame], t = 0.05, bar = doorHeight + 0.42; let x = -W / 2;
    b.box(F2, -W / 2, W / 2, height - 0.1, height, -0.09, 0.09); b.box(F2, -W / 2, W / 2, bar - 0.17, bar + 0.02, -0.1, 0.1);
    for (const y of [x, -x]) b.box(F2, y - t, y + t, 0, height - 0.1, -0.08, 0.08, 1, "y-y+");
    bays.forEach((c, i) => {
      const a = x, e = x + c.w; x = e; if (i) b.box(F2, a - t, a + t, 0, height - 0.1, -0.08, 0.08, 1, "y-y+");
      if (c.solid) { b.box(M.soffitWhite, a + t, e - t, 0.42, bar - 0.17, -0.05, 0.05, 1, "y-y+"); b.box(M.granite, a + t, e - t, 0, 0.42, -0.07, 0.07, 1, "y-"); }
      else {
        b.quad(M.glass, [a + t, 0.12, 0], [e - t, 0.12, 0], [e - t, bar - 0.17, 0], [a + t, bar - 0.17, 0]);
        b.box(F2, a + t, e - t, 0, 0.14, -0.05, 0.05); if (c.door) { const m = (a + e) / 2; b.box(F2, a + t, e - t, doorHeight - 0.06, doorHeight + 0.04, -0.06, 0.06);
          b.box(F2, m - 0.06, m + 0.06, 0.14, doorHeight - 0.06, -0.05, 0.05, 1, "y-y+"); for (const s of [-1, 1]) b.box(M.stainless, m + s * 0.12 - 0.015, m + s * 0.12 + 0.015, 0.9, 1.3, 0.06, 0.1); }
      }
      b.quad(M.glass, [a + t, bar + 0.02, 0], [e - t, bar + 0.02, 0], [e - t, height - 0.1, 0], [a + t, height - 0.1, 0]);
    });
    const g = b.done(); g.userData.width = W; return g;
  }
  function entryCanopy({ width = 9, depth = 2.4, thick = 0.5, back = 0, lights = 4, fascia = "black" } = {}) {       // y = 0 its underside; it stands out from z = -back to z = depth
    const b = builder("entryCanopy"), k = M[fascia], w = width / 2;
    b.box(k, -w, w, 0, thick, -back, depth, 1, "y-"); b.box(k, -w - 0.05, w + 0.05, thick, thick + 0.07, -back, depth + 0.05);
    b.quad(M.soffitWhite, [-w, 0, -back], [w, 0, -back], [w, 0, depth], [-w, 0, depth]);
    for (let i = 0; i < lights; i++) { const x = -w + (i + 0.5) * width / lights; b.box(M.light, x - 0.35, x + 0.35, -0.03, 0.005, depth * 0.5 - 0.06, depth * 0.5 + 0.06, 1, "y+"); }
    return b.done();
  }
  function louverBox({ width = 3.6, height = 2.2, depth = 3 } = {}) { const b = builder("louverBox"); b.box(M.ribbed, -width / 2, width / 2, 0, height, -depth, 0, 0.6, "y-"); return b.done(); }
  function roundelSign({ size = 1.3, name = null } = {}) { const b = builder("roundelSign"); board(b, labels.roundel(), [0, size / 2, 0.05], size, size); if (name) board(b, labels.name(name), [0, -size * 0.13, 0.05], size, size * 0.24); return b.done(); }
  function nameSign({ name = "Station", width = 1.7 } = {}) { const b = builder("nameSign"); board(b, labels.name(name), [0, 0, 0.05], width, width * 0.24); return b.done(); }
  function exitGates({ width = 5, height = 3.2, rotogates = [-1.7, 1.7], door = true, header = 2.3 } = {}) {         // a steel grille with full-height exit turnstiles and a double emergency door
    const b = builder("exitGates"), w = width / 2, st = M.stainless; const holes = [...rotogates.map((x) => [x - 0.75, x + 0.75]), ...(door ? [[-0.92, 0.92]] : [])].sort((p, q) => p[0] - q[0]);
    const gr = (a, c, lo, hi) => { if (c - a > 0.02) b.quad(M.grille, [a, lo, 0], [c, lo, 0], [c, hi, 0], [a, hi, 0], 1, [[a, 0], [c, 0], [c, 1], [a, 1]]); };
    gr(-w, w, header + 0.1, height); let x = -w; for (const [a, c] of holes) { gr(x, a, 0.08, header - 0.02); x = Math.max(x, c); } gr(x, w, 0.08, header - 0.02);
    for (const y of [header + 0.04, height - 0.04]) b.box(st, -w, w, y - 0.06, y + 0.06, -0.05, 0.05); for (const X of [-w, w, ...holes.flat()]) b.box(st, X - 0.04, X + 0.04, 0, header - 0.02, -0.05, 0.05, 1, "y-y+");
    if (door) { for (const s of [-1, 1]) { gr(Math.min(0, s * 0.86), Math.max(0, s * 0.86), 0.1, header - 0.04); board(b, labels.noEntry(), [s * 0.45, 1.5, 0.05], 0.62, 0.22, 0, { thick: 0.03 }); } b.box(st, -0.04, 0.04, 0.06, header - 0.02, -0.04, 0.04, 1, "y+y-"); }
    for (const X of rotogates) { b.cyl(st, X, -0.55, 0.05, 0, header, 8); for (let a = 0; a < 3; a++) { const an = a * 2.094 + 0.5; for (let i = 0; i < 11; i++) b.rod(st, [X, 0.2 + i * 0.19, -0.55], [X + Math.cos(an) * 0.62, 0.2 + i * 0.19, -0.55 + Math.sin(an) * 0.62], 0.018, 4); }
      board(b, labels.noEntry(), [X, header + 0.42, 0.08], 1.1, 0.31, 0, { thick: 0.04 }); }
    return b.done();
  }

  // ======== vertical circulation: rises along +x from the foot at x = 0, z centred ========
  function flight(b, x, y, rise, run, w) { const n = Math.max(2, Math.round(rise / 0.17)), r = rise / n, t = run / (n - 1 || 1);
    for (let i = 0; i < n; i++) { const X = x + i * t, Y = y + i * r; b.quad(M.granite, [X, Y, w], [X, Y, -w], [X, Y + r, -w], [X, Y + r, w]); if (i < n - 1) b.quad(M.granite, [X, Y + r, w], [X + t, Y + r, w], [X + t, Y + r, -w], [X, Y + r, -w]); } }
  // the side walls and underside of a sloping run: pts [[x, y], ...] the walking line; up: wall height over it; cap: never above this y
  function sideWalls(b, pts, w, { up = 1.05, cap = 1e9, outer = M.ribbed, inner = M.white, t = 0.12, down = 0.4, floor = null } = {}) {
    for (let i = 0; i < pts.length - 1; i++) { const [p, q] = [pts[i], pts[i + 1]], lo = (r) => floor ?? r[1] - down, hi = (r) => Math.min(r[1] + up, cap);
      for (const sg of [-1, 1]) for (const [z, k] of [[sg * w, inner], [sg * (w + t), outer]]) b.quad(k, [p[0], lo(p), z], [q[0], lo(q), z], [q[0], hi(q), z], [p[0], hi(p), z], 1, k === M.white ? [p, q, q, p].map((r, j) => [r[0] / PT[0], (j < 2 ? lo(r) : hi(r)) / PT[1]]) : [p, q, q, p].map((r, j) => [r[0] / 0.6, (j < 2 ? lo(r) : hi(r)) / 0.6]));
      for (const sg of [-1, 1]) b.quad(M.stainless, [p[0], hi(p), sg * w], [q[0], hi(q), sg * w], [q[0], hi(q), sg * (w + t)], [p[0], hi(p), sg * (w + t)]);
      if (floor === null) b.quad(M.under, [p[0], lo(p), -w - t], [q[0], lo(q), -w - t], [q[0], lo(q), w + t], [p[0], lo(p), w + t]); }
    for (const [x, y] of [pts[0], pts[pts.length - 1]]) for (const sg of [-1, 1]) b.quad(M.stainless, [x, floor ?? y - down, sg * w], [x, floor ?? y - down, sg * (w + t)], [x, Math.min(y + up, cap), sg * (w + t)], [x, Math.min(y + up, cap), sg * w]);
  }
  function stairs({ rise = D.surface, width = 1.8, landing = 1.5, slope = 0.58, walls = 1.05, cap, midRail = false } = {}) {
    const b = builder("stairs"), w = width / 2, h = rise / 2, run = h / slope, x1 = run + landing, x2 = x1 + run;
    flight(b, 0, 0, h, run, w); b.quad(M.granite, [run, h, w], [x1, h, w], [x1, h, -w], [run, h, -w]); flight(b, x1, h, h, run, w);
    sideWalls(b, [[0, 0], [run, h], [x1, h], [x2, rise]], w, { up: walls, cap: cap ?? 1e9 });
    for (const z of [-w + 0.08, w - 0.08, ...(midRail ? [0] : [])]) for (const [p, q] of [[[0, 0.92, z], [run, h + 0.92, z]], [[run, h + 0.92, z], [x1, h + 0.92, z]], [[x1, h + 0.92, z], [x2, rise + 0.92, z]]]) b.rod(M.stainless, p, q, 0.025, 5);
    const g = b.done(); g.userData.run = x2; return g;
  }
  function escalator({ rise = D.surface, width = 1.0, flat = 1.2, walls = 0, cap } = {}) {
    const b = builder("escalator"), w = width / 2, run = rise / Math.tan(Math.PI / 6), x2 = flat * 2 + run, n = Math.round(rise / 0.2), pts = [[0, 0], [flat, 0], [flat + run, rise], [x2, rise]];
    b.quad(M.stainless, [0, 0.01, w], [flat, 0.01, w], [flat, 0.01, -w], [0, 0.01, -w]); b.quad(M.stainless, [flat + run, rise, w], [x2, rise, w], [x2, rise, -w], [flat + run, rise, -w]);
    for (let i = 0; i < n; i++) { const X = flat + i * run / n, Y = i * rise / n; b.quad(M.black, [X, Y, w], [X, Y, -w], [X, Y + rise / n, -w], [X, Y + rise / n, w]); b.quad(M.stainless, [X, Y + rise / n, w], [X + run / n, Y + rise / n, w], [X + run / n, Y + rise / n, -w], [X, Y + rise / n, -w]); }
    sideWalls(b, pts, w, { up: 0.25, inner: M.stainless, outer: M.stainless, t: 0.22, down: 0.75 });
    for (const sg of [-1, 1]) for (let i = 0; i < 3; i++) { const [p, q] = [pts[i], pts[i + 1]], z = sg * (w + 0.11); b.quad(M.glass, [p[0], p[1] + 0.25, z], [q[0], q[1] + 0.25, z], [q[0], q[1] + 0.9, z], [p[0], p[1] + 0.9, z]); b.rod(M.black, [p[0], p[1] + 0.93, z], [q[0], q[1] + 0.93, z], 0.045, 6); }
    if (walls) sideWalls(b, pts, w + 0.4, { up: walls, cap: cap ?? 1e9, down: 0.9 });
    const g = b.done(); g.userData.run = x2; return g;
  }
  function elevator({ rise = D.surface, width = 3.4, depth = 2.4, above = 5.4, doors = ["z+", "z+"], from = 0, pitch = 2.4 } = {}) {    // a glass shaft (x by z); above: its roof over the platform; from: glass starts here, concrete below
    const b = builder("elevator"), w = width / 2, d = depth / 2, H = rise + above;
    if (from) b.box(M.pier, -w, w, 0, from, -d, d, 4, "y-y+");
    b.box(M.glass, -w + 0.04, w - 0.04, from, H - 0.5, -d + 0.04, d - 0.04, 1, "y-y+");
    for (const X of [-w, -w / 3, w / 3, w]) for (const Z of [-d, d]) b.box(M.black, X - 0.05, X + 0.05, from, H - 0.5, Z - 0.05, Z + 0.05, 1, "y-y+");
    for (let y = from; y < H - 1; y += pitch) { for (const Z of [-d, d]) b.box(M.black, -w + 0.05, w - 0.05, y, y + 0.09, Z - 0.045, Z + 0.045, 1, B4); for (const X of [-w, w]) b.box(M.black, X - 0.045, X + 0.045, y, y + 0.09, -d + 0.05, d - 0.05, 1, "z+z-"); }
    b.box(M.metal, -w - 0.1, w + 0.1, H - 0.5, H - 0.08, -d - 0.1, d + 0.1, 9); b.box(M.roof, -w - 0.16, w + 0.16, H - 0.079, H, -d - 0.16, d + 0.16, 2.4, "y-");
    b.box(M.stainless, -w + 0.45, w - 0.45, rise - 0.05, rise + 2.4, -d + 0.35, d - 0.35);        // the car, at the platform
    doors.forEach((f, i) => { const y = i ? rise : 0, s = f[1] === "+" ? 1 : -1; if (f[0] === "z") { b.box(M.stainless, -0.75, 0.75, y, y + 2.35, s * (d + 0.06) - 0.05, s * (d + 0.06) + 0.05); b.box(M.black, -0.012, 0.012, y + 0.02, y + 2.2, s * (d + 0.12) - 0.008, s * (d + 0.12) + 0.008); }
      else { b.box(M.stainless, s * (w + 0.06) - 0.05, s * (w + 0.06) + 0.05, y, y + 2.35, -0.75, 0.75); b.box(M.black, s * (w + 0.12) - 0.008, s * (w + 0.12) + 0.008, y + 0.02, y + 2.2, -0.012, 0.012); } });
    return b.done();
  }
  function turnstiles({ n = 4, pitch = 0.95 } = {}) {               // a row across x, passed along z
    const b = builder("turnstiles"); for (let i = 0; i <= n; i++) { const x = (i - n / 2) * pitch; b.box(M.stainless, x - 0.13, x + 0.13, 0, 1.02, -0.75, 0.75, 1, "y-"); b.box(M.black, x - 0.1, x + 0.1, 1.02, 1.06, 0.3, 0.6, 1, "y-");
      if (i < n) b.box(M.stainless, x + 0.13, x + pitch - 0.45, 0.74, 0.79, -0.03, 0.03); } return b.done();
  }
  function kiosk({ width = 2.0, depth = 1.8, height = 2.5 } = {}) { const b = builder("kiosk"), w = width / 2, d = depth / 2;
    b.box(M.stainless, -w, w, 0, 1.0, -d, d, 1, "y-"); b.box(M.glass, -w + 0.03, w - 0.03, 1.0, height - 0.2, -d + 0.03, d - 0.03, 1, "y-y+"); b.box(M.black, -w - 0.05, w + 0.05, height - 0.2, height, -d - 0.05, d + 0.05);
    for (const x of [-w, w]) for (const z of [-d, d]) b.box(M.black, x - 0.04, x + 0.04, 1.0, height - 0.2, z - 0.04, z + 0.04, 1, "y-y+"); return b.done(); }
  function farecardMachines({ n = 3 } = {}) { const b = builder("farecardMachines"); for (let i = 0; i < n; i++) { const x = (i - (n - 1) / 2) * 0.95; b.box(M.stainless, x - 0.42, x + 0.42, 0, 1.85, -0.35, 0.35, 1, "y-"); board(b, labels.text("Ventra", "#1d6fb8"), [x, 1.62, 0.38], 0.8, 0.2, 0, { thick: 0.02 }); b.box(M.black, x - 0.25, x + 0.25, 1.05, 1.42, 0.33, 0.38, 1, "z-"); } return b.done(); }
  // the lit room behind a storefront: it runs from z = 0 back to z = -depth
  function lobby({ width = 9, depth = 8, height = 3.4, gates = 4, booth = true, fare = 2, back = true, art = null } = {}) {
    const g = new THREE.Group(), b = builder("lobby"), w = width / 2; g.name = "lobby";
    b.quad(M.terrazzo, [-w, 0.02, 0], [w, 0.02, 0], [w, 0.02, -depth], [-w, 0.02, -depth], 2); b.quad(M.soffitWhite, [-w, height, -depth], [w, height, -depth], [w, height, 0], [-w, height, 0]);
    if (back) b.quad(M.white, [-w, 0.02, -depth], [w, 0.02, -depth], [w, height, -depth], [-w, height, -depth], PT); for (const s of [-1, 1]) b.quad(M.white, [s * w, 0.02, 0], [s * w, 0.02, -depth], [s * w, height, -depth], [s * w, height, 0], PT);
    for (let z = -1.2; z > -depth + 0.6; z -= 2.2) for (const x of [-w * 0.5, w * 0.5]) b.box(M.light, x - 0.6, x + 0.6, height - 0.04, height - 0.005, z - 0.07, z + 0.07, 1, "y+");
    if (art) { const L = labels.art(art.key || "art", art); b.sign(L, [0, height * 0.58, -depth + 0.03], art.width || width * 0.7, art.height || 1.6); }
    g.add(b.done()); if (gates) g.add(place(turnstiles({ n: gates }), -w + 0.6 + gates * 0.475, 0.02, -depth * 0.55)); if (booth) g.add(place(kiosk(), w - 1.3, 0.02, -depth * 0.55)); if (fare) g.add(place(farecardMachines({ n: fare }), w - 0.4, 0.02, -depth * 0.22, -Math.PI / 2));
    return g;
  }
  function artPanel({ key = "art", width = 4, height = 1.6, ...o } = {}) { const b = builder("artPanel"); board(b, labels.art(key, o), [0, height / 2, 0.05], width, height, 0, { thick: 0.06 }); return b.done(); }
  // a plain stationhouse: the front on z = 0 facing +z, the building behind it; low panel wings beside a taller glass bay under a black canopy
  function stationhouse({ width = 10.6, depth = 16, height = D.wingHeight, bay = 7.35, bayHeight = D.bayHeight, name = null, color = "white", canopyOut = 1.8, louver = true, entry = "doors", art = null } = {}) {
    const g = new THREE.Group(); g.name = "stationhouse"; const w = width / 2, wing = (width - bay) / 2, B2 = bay / 2, d2 = 7, front = bayHeight - 0.02;
    for (const s of [-1, 1]) { g.add(place(panelWall({ width: wing, height, color, trim: true }), s * (B2 + wing / 2), 0, 0.02)); g.add(place(panelWall({ width: depth - 0.3, height }), s * w, 0, -0.3 - (depth - 0.3) / 2, s * Math.PI / 2)); }
    g.add(place(panelWall({ width: width - 0.6, height }), 0, 0, -depth, Math.PI));
    if (entry === "doors") { g.add(place(storefront({ height: front }), 0, 0, -0.15)); g.add(place(lobby({ width: bay - 0.1, depth: 9, height: height - 0.35, art }), 0, 0, -0.4)); } else g.add(place(exitGates({ width: bay, height: front, rotogates: [-2.3, 2.3] }), 0, 0, -0.15));
    g.add(place(entryCanopy({ width: bay + 0.9, depth: canopyOut + 0.4, thick: 0.45 }), 0, bayHeight, -0.4));
    const b = builder("roof"); b.box(M.roof, -w + 0.3, w - 0.3, height - 0.3, height - 0.16, -depth + 0.3, -0.32, 2.4); 
    for (const s of [-1, 1]) b.box(M.black, s * (B2 + 0.03) - 0.07, s * (B2 + 0.03) + 0.07, height - 0.15, bayHeight - 0.03, -d2, -0.05, 1, "y-"); b.box(M.black, -B2, B2, height - 0.15, bayHeight - 0.03, -d2 - 0.1, -d2, 1, "y-"); b.box(M.roof, -B2 - 0.1, B2 + 0.1, bayHeight, bayHeight + 0.12, -d2 - 0.1, -0.401, 2.4);
    g.add(b.done()); if (name) g.add(place(nameSign({ name, width: 1.75 }), 0, D.doorHeight + 0.34, -0.03));
    if (louver) g.add(place(louverBox({ width: 3.2, height: 2.6, depth: 4.4 }), 0, bayHeight + 0.12, -1.6));
    return g;
  }

  // ======== street furniture ========
  const bikeRack = (o = {}) => R.bikeRack(o);
  function hoops({ n = 4, spacing = 1.0 } = {}) { const b = builder("hoops"); for (let i = 0; i < n; i++) b.geo(M.stainless, new THREE.TorusGeometry(0.32, 0.03, 5, 12, Math.PI), [(i - (n - 1) / 2) * spacing, 0.5, 0], [0, Math.PI / 2, 0]), [-1, 1].forEach((s) => b.cyl(M.stainless, (i - (n - 1) / 2) * spacing, s * 0.32, 0.03, 0, 0.5, 5)); return b.done(); }
  function binPair() { const b = builder("binPair"); for (const s of [-1, 1]) { b.cyl(M.stainless, s * 0.42, 0, 0.3, 0.04, 1.0, 20); b.cyl(M.black, s * 0.42, 0, 0.27, 1.0, 1.06, 20); b.cyl(M.stainless, s * 0.42, 0, 0.31, 1.06, 1.12, 20);
    b.sign(s < 0 ? labels.recycle() : labels.text(" ", "#1b1b1d"), [s * 0.42, 0.9, 0.315], 0.3, 0.12); } return b.done(); }
  function bollard({ height = 1.0, radius = 0.09 } = {}) { const b = builder("bollard"); b.cyl(M.stainless, 0, 0, radius, 0, height, 12); return b.done(); }
  function hangingScreens({ drop = 0.55, rows, rotY = 0 } = {}) {   // y = 0 the soffit it hangs from: two screens angled apart, facing +z, with a camera dome
    const b = builder("hangingScreens"), y = -drop - 0.35; b.box(M.black, -0.35, 0.35, -0.06, 0, -0.25, 0.25, 1, "y+"); b.box(M.black, -0.06, 0.06, -drop - 0.3, -0.06, -0.06, 0.06, 1, "y-y+");
    for (const s of [-1, 1]) board(b, labels.tracker(rows), [s * 0.42, y, 0.1], 0.98, 0.62, s * 0.7, { thick: 0.12 }); b.geo(M.stainless, new THREE.SphereGeometry(0.1, 8, 6), [0, y - 0.42, 0.1]); b.box(M.black, -0.04, 0.04, y - 0.36, y, -0.02, 0.06);
    const g = b.done(); g.rotation.y = rotY; return g;
  }
  function floodlight({ drop = 0.6 } = {}) { const b = builder("floodlight"); for (const s of [-1, 1]) b.box(M.stainless, s * 0.2 - 0.02, s * 0.2 + 0.02, -drop, 0, -0.02, 0.02, 1, "y-y+"); b.box(M.stainless, -0.24, 0.24, -drop - 0.14, -drop, -0.18, 0.18, 1, "y-"); b.quad(M.light, [-0.24, -drop - 0.14, -0.18], [0.24, -drop - 0.14, -0.18], [0.24, -drop - 0.14, 0.18], [-0.24, -drop - 0.14, 0.18]); return b.done(); }
  function sidewalk({ width = 20, depth = 6, height = 0.15, curb = "z+" } = {}) { const b = builder("sidewalk"); b.box(M.platform, -width / 2, width / 2, 0, height, -depth / 2, depth / 2, 1.5, "y-"); return b.done(); }
  function signPost({ text = "No smoking" } = {}) { const b = builder("signPost"); for (const s of [-1, 1]) b.box(M.stainless, s * 0.25 - 0.03, s * 0.25 + 0.03, 0, 1.75, -0.03, 0.03, 1, "y-"); board(b, labels.text(text), [0, 1.5, 0.06], 0.62, 0.36, 0, { thick: 0.03 }); return b.done(); }

  const bake = (g, n) => R.bake(g, n);
  return { D, P, M, R, hash, labels, slot, builder, board, place, count, bake,
    section, guideway, tracks, doubleGuideway, centreDeck, pier, roundPier, wallPier, platform, canopy,
    panelWall, storefront, entryCanopy, louverBox, roundelSign, nameSign, exitGates, lobby, stationhouse, artPanel,
    stairs, escalator, elevator, turnstiles, kiosk, farecardMachines,
    bikeRack, hoops, binPair, bollard, hangingScreens, floodlight, sidewalk, signPost,
    person: R.person, crowd: R.crowd, tree: R.tree, trees: R.trees, train: R.train, railcar: R.railcar };
}

// ======== the sample: 80 m of line (kit +x = north) over one street, a plain stationhouse on its north side ========
export const RPM_KIT_CENTRE = [-87.65847, 41.96935];             // a stand-in place: the sample isn't a real station
export const RPM_KIT_BBOX = [-87.65868, 41.96897, -87.65826, 41.96973];
export function rpmKitSite(origin = RPM_KIT_CENTRE) {
  const kx = 111320 * Math.cos(origin[1] * Math.PI / 180), ox = (RPM_KIT_CENTRE[0] - origin[0]) * kx, oz = (origin[1] - RPM_KIT_CENTRE[1]) * 111070;
  return [[-12, -40.5], [12, -40.5], [12, 40.5], [-12, 40.5]].map(([x, z]) => [x + ox, z + oz]);
}
export function buildRpmKit({ THREE, origin = RPM_KIT_CENTRE, people = true, show = "sample", detail } = {}) {
  if (show === "corridor") {                                     // every section in its place, to look at the seams
    const K = rpmKit({ THREE }), g = new THREE.Group(); g.name = "rpm-corridor";
    for (const q of RPM_SECTIONS) { const f = sectionFrame(q.id, origin), s = K.section(q.id, detail ? { detail } : {}); s.position.set(...f.position); s.rotation.y = f.rotationY; g.add(s); }
    return g;
  }
  const K = rpmKit({ THREE }), { D, place } = K, S = new THREE.Group(), kx = 111320 * Math.cos(origin[1] * Math.PI / 180), zc = D.innerTracks / 2 + D.trackCentres / 2;
  S.add(place(K.doubleGuideway({ length: 80 }), 0, D.deck, 0));
  for (const x of [-31, 4.5, 38]) for (const s of [-1, 1]) S.add(place(K.pier(), x, 0, s * zc));
  // north of the street (x -16..3.5): the house front at x = 3.5 looks south, so its +z turns to -x
  S.add(place(K.platform({ length: 72, name: "Sample", address: ["0000N", "1200W"], openings: [[13.4, 31.6, -0.95, 0.95, "x+"]], windbreaks: [-21, -7], benches: [-28, -14, 34.6], signs: [-28, -14, 0, 22], trackers: [-18, 1] }), 2, D.deck, 0).translateX(-2));
  S.add(place(K.canopy({ length: 70, split: [[12, 32]], units: [-30] }), 0, D.surface, 0));
  S.add(place(K.escalator({ walls: 2.7, cap: D.surface - 0.3 }), 12.6, 0, 0));
  S.add(place(K.elevator({ doors: ["x-", "x-"] }), 8.4, 0, 0));
  S.add(place(K.stationhouse({ name: "Sample", depth: 30, louver: false, art: { key: "s", motif: "waves" } }), 3.5, 0, 0, -Math.PI / 2));
  S.add(place(K.sidewalk({ width: 25, depth: 6, height: 0.12 }), 0.4, -0.12, 0, -Math.PI / 2)); S.add(place(K.sidewalk({ width: 25, depth: 4, height: 0.12 }), -20, -0.12, 0, Math.PI / 2));
  S.add(place(K.hangingScreens({}), 0.8, D.soffit, -zc, -Math.PI / 2)); S.add(place(K.hangingScreens({}), 0.8, D.soffit, zc, -Math.PI / 2));
  S.add(place(K.floodlight(), -4, D.soffit, -zc)); S.add(place(K.floodlight(), -4, D.soffit, zc));
  S.add(place(K.binPair(), 0.5, 0, 4.2, -Math.PI / 2)); S.add(place(K.bikeRack({ n: 4 }), 0.3, 0.02, 10, Math.PI / 2)); for (const z of [-11.4, -9.4, 8.2]) S.add(place(K.bollard(), -1.8, 0, z)); S.add(place(K.signPost(), 1.6, 0, -4.4, -Math.PI / 2));
  if (people) { S.add(place(K.crowd({ n: 5, width: 7, depth: 3, seed: 4 }), 0.4, 0.02, 0, Math.PI / 2)); S.add(place(K.crowd({ n: 6, width: 20, depth: 3.4, seed: 9 }), -16, D.surface + 0.02, 0)); }
  const g = new THREE.Group(); g.name = "rpm-kit"; S.updateMatrixWorld(true); const baked = K.bake(S, "sample"); baked.rotation.y = Math.PI / 2; g.add(baked);
  g.position.set((RPM_KIT_CENTRE[0] - origin[0]) * kx, 0, (origin[1] - RPM_KIT_CENTRE[1]) * 111070);
  return g;
}
