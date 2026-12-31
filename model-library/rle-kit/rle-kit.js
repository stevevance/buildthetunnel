// A shared parts kit for the CTA Red Line Extension's four stations (103rd, 111th, Michigan, 130th), so that their models
// look like one design family: the same guideway, platforms, canopies, red towers and stairs, stationhouse shells, plaza
// furniture, trees, people, a CTA bus and a 7000-series train. Built for rle-103rd.js, rle-111th.js, rle-michigan.js and
// rle-130th.js; not part of the CrossTowner network.
//
// Where the looks come from: CTA's renderings (transitchicago.com/rle/renderings; local copies in refs/rle-*/private/):
//   - the guideway, platforms, railings, signs, bollards, seat blocks, planting, the bus: "103rd Street Station"
//     VIS01 (June 18, 2026) and the 103rd aerial (April 8, 2025);
//   - the piers (kit v4, pier()): Alex Cannon's photos of the piers standing on the line (Bluesky, November 20, 2026; local
//     copies in refs/rle/private/bsky-acannon-2026-11-20/, see refs/rle/SOURCES.md), the station piers' depth from 111th VIS03;
//   - the canopies (blue-grey metal roofs on white steel, light undersides, glass windscreens), the red towers and the red
//     perforated stair enclosures: the 103rd and 111th aerials (April 8, 2025) and Michigan's VIS02 (June 18, 2026);
//   - the stationhouse shells (dark brick, glass fronts, the roundel, "<Name> Station"): 111th VIS01 (May 22, 2026),
//     103rd VIS01, the 130th stationhouse rendering (red brick);
//   - the trees: cab-ride.js's plantTrees() crowns (lumpy icosahedron lobes, shaded underneath), with more lobes.
//   - the people: people.js, used as it is (peopleKit; standing figures and walkers).
// Assumed: every dimension. CTA's drawings are being read into refs/rle/DIMENSIONS.md and dimensions.json; until then the
// sizes in KIT_DEFAULTS are placeholders, read from the renderings by eye, and every builder takes them as parameters.
//
// Use:
//   import { rleKit, KIT_DEFAULTS, PALETTE } from "./rle-kit.js";
//   const K = rleKit({ THREE });                  // one kit per scene: it shares its textures and materials
//   const g = K.guideway({ length: 120 }); g.position.y = 8.8; scene.add(g);
//
// Conventions (all builders): local metres, y up; a linear part runs along x, centred on x = 0 (so it spans -length/2 to
// +length/2), with z across it (+z is its right-hand side looking toward +x). Each builder returns a THREE.Group (a few
// merged meshes, one per material) named after the part. Where y = 0 is:
//   - the ground: pier, towers, stairs, exit enclosure, stationhouse, plaza parts, trees, people, bus, ballastedTrack;
//   - the top of the girder's deck: guideway (the girder hangs below), trackPair, bumper, platform (its surface is at
//     tor + height);
//   - the platform's walking surface: canopy;
//   - the top of rail: railcar, train.
// Nothing is random: every variation comes from a seed through hash(). Textures are drawn on canvas in code, so the kit
// needs a browser (or another DOM with <canvas>).
//
// Builders and their parameters (defaults in brackets; "D." means KIT_DEFAULTS):
//   guideway({ length [40], depth [D.girderDepth], width [D.girderWidth], soffitWidth [D.soffitWidth], parapets [[true,
//       true]] (the -z and +z sides), parapetHeight [D.parapetHeight], segment [3] (joint spacing, texture) })
//   pier({ height [D.pierHeight] (ground to the cap's top = the girder's soffit), capWidth [D.capWidth] (across, z),
//       capDepth [D.capDepth; station deeper] (band + facets), capLength [D.capLength] (along x), column ["round" | "rect"],
//       radius [D.columnRadius], columnSize [[1.4, 2.0]] (x, z, for "rect"), band [D.capBand] (the cap's vertical top band),
//       chamfer [D.capChamfer] (its corners, in plan), neck [0.7], segments [32], carryWidth, deckWidth [carryWidth + 0.5],
//       pedestal, pedestalSize [[1.4, 0.9]], edgeBeamWidth [0.55], style ["faceted" | "crossbeam" (v6) | "station" (v5) |
//       "hammerhead" (v3)] })
//     style "crossbeam" (kit v6, the stations' piers; Steven's interview of November 28): a plain round column under a
//       hammerhead crossbeam across the line, out to carryWidth (its tips under the edge beams; default deckWidth - 0.5),
//       capLength [2.7] (along x), capDepth [2.4] (its depth at the column), band or tipDepth [0.9] (at the tips), chamfer
//       [0.25] (its corners, in plan), depth (deck top above `height`, the spine's soffit) [pedestal + D.edgeBeam, or
//       D.girderDepth]; its flat top sits under the edge beams' bearings, the spine girder bedded into it; no ribs, no pedestals
//     style "station" (kit v5, 111th VIS03): a trumpet cap under the spine girder only, capWidth [D.stationCap[0]] (a
//       capWidth over 8 falls back to it), capLength [D.stationCap[1]], capDepth [D.stationCap[2]], lip [0.25]; the deck's
//       wings carried by a transverse rib each side (cantilever [true], ribWidth [0.6]) out to the edge beams, spine (the
//       spine's soffit width) [D.soffitWidth], depth (deck top above the cap) [pedestal + D.edgeBeam, or D.girderDepth]; no pedestals
//   trackPair({ length [40], centres [D.trackCentres] (between the two tracks; or an array of track z's), gauge
//       [D.gauge], tor [D.tor] (top of rail above the deck), thirdRail ["inside" | "outside" | "none"], coverBoard [true],
//       plinthGap [4.5] (plinth length), fasteners [true] })
//   bumper({ tor [D.tor], gauge [D.gauge] }) a hydraulic buffer stop facing -x, centred on its track (z = 0)
//   ballastedTrack({ length [40], tracks [[-2.25, 2.25]] (track z's), railTop [0.5] (above the ground), gauge, tieSpacing
//       [0.6], thirdRail ["outside"] }) at-grade track on a ballast bed, for 130th
//   platform({ kind ["side" | "island"], length [D.platformLength], width [D.sidePlatformWidth | D.islandPlatformWidth],
//       tor [D.tor], height [D.platformHeight] (surface above top of rail), base [0] (the slab's underside), tactile
//       [D.tactileWidth], railing [true] (side: the back edge), screens [[]] (x ranges of glass windscreens, [[x0, x1], ...]),
//       benches [auto] (x's), bins [auto] (x's), signs [auto] (x's), name ["103rd"], signHeight [2.6] (bottom of the sign)
//       }) side: the track edge on z = 0, the platform toward +z; island: centred, track edges at +-width/2
//   canopy({ length [100], kind ["single" | "double"], z0, z1 (the roof's extent across; single [-0.3, width], double
//       [-width/2, width/2]), width [D.sidePlatformWidth + 0.3] (single) or [D.canopyDoubleWidth] (double), columns [auto]
//       (z's of the column lines: single the back edge, double both outer edges), clear [D.canopyClear] (surface to the
//       roof's underside), bay [D.canopyBay], pitch [0.3] (rise toward +z across the roof; negative falls), screens
//       [false] (glass windscreens on the column line) })
//   elevatorTower({ width [D.towerWidth] (x), depth [D.towerDepth] (z), height [D.towerHeight], doors [[{ face: "+z",
//       y: 0 }]] (faces "+x" "-x" "+z" "-z", y of the door's sill), glass [true] (a vertical glass strip on +z) })
//   stairEnclosure({ kind ["stair" | "escalator"], rise [D.platformDeck] , run [rise * 1.7] (horizontal, along +x),
//       width [D.stairWidth], height [3.2] (clear over the treads), landingBottom [2], landingTop [3], legs [true] (red posts
//       to the ground under the top landing and the upper flight), stringers [false] (red steel plate stringers, 0.9 m
//       deep, under both edges of the flights and the top landing: a self-supporting stair, for use with legs: false) })
//       rises along +x from the ground at x = 0 (the foot of the flight; the bottom landing is at -landingBottom..0)
//   exitEnclosure({ width [5] (x), depth [3.4] (z), height [3.2], turnstiles [3] (high-wheel exit turnstiles, on the +z
//       face), sign ["Exit only"] })
//   stationhouse({ width [D.stationhouse[0]] (x), depth [...[1]] (z), height [...[2]], brick ["dark" | "brown" | "red" |
//       "#hex"], front [{ x0, x1 }] (the glass front's extent on the +z face; default the middle 60 %), name ["103rd"],
//       roundel [true], sideGlass [false] (glass doors on -z too) }) the front faces +z
//   pylon({ height [4.6], name [null] }) a CTA wayfinding pylon with the roundel
//   monolith({ name ["103rd"], line2 ["Station"], height [3.6], width [1.3], depth [0.45], roundel ["blue"] }) a freestanding
//       station or neighbourhood sign for a plaza: a dark slab, the roundel over the name, a red band at the foot
//   lightPole({ height [7], arm [0.9] })   bollard({ height [1.0] })   trashCan()   bench({ length [1.8] })
//   planter({ width [6], depth [2.4], curb [0.45] (height), seed [1], density [1] }) a concrete curb with grasses, shrubs
//       and flowers
//   bikeRack({ n [5], spacing [0.9] })   divvyDock({ n [8], spacing [0.85] })
//   busShelter({ length [4.6], depth [1.6], height [2.6] })
//   seatBlock({ text ["ROSELAND"], length [2.6], height [0.55], depth [0.7] }) cast-stone, the name cut in both long faces
//   pavers({ width [20] (x), depth [12] (z), paver [0.6], bandEvery [6] (m between brick bands, along x), bandWidth [0.9],
//       bands ["x" | "z" | "none"] (the bands run across x or across z) }) a slab 0.05 m thick
//   tree({ height [9], crown [3] (radius), seed [1], detail [2] (icosahedron subdivision; 1 for far-off trees) })   trees([{ x, z, height, crown, seed }])
//   person({ kind, seed, walking [false] }) and crowd({ n, width, depth, seed, walkers [0.4] }) from people.js
//   bus({ route ["103"], dest ["103rd ST"], number ["7900"] }) a 40-foot CTA bus facing +x, its centre at x = 0
//   railcar({ number ["7001"], route ["Red Line"], dest ["95th / 130th"], cab ["+x" | "-x" | "both" | "none"] })
//   train({ cars [8], number [7001] (first car's), dest }) n railcars coupled, centred on x = 0, facing +x
//   signs: platformSign(name, w, h), stationSign(name), roundel("white" | "blue"), exitSign(text), and the materials they
//       make (cached by text), for placing your own.
// Also on the kit: P (the palette), M (shared materials), hash(n), and bake(group) (merges a group's meshes by material,
// for a station module that has placed many kit parts).
//
// rleKit({ THREE, seed [1], peopleDetail ["low"], finish ["standard" | "fine"] }). finish "fine" (December 22, 2026; used by
// all four RLE stations; the library's default stays "standard") swaps in closer drawings of
// the same parts, with the same names, sizes and parameters:
//   - stairEnclosure, exitEnclosure: see-through perforated panels (a low-opacity texture, no alpha test), ribs outside, a
//     darker frame inside, folded edges; also walls [[true, true]] (the -z and +z side walls), for enclosures side by side;
//   - elevatorTower: panel seams, corner trims, a sunk roof, glazed doors; glass defaults to false (CTA's towers are solid);
//   - canopy: H-columns with brackets, a 13 cm roof with standing seams, a gutter and spouts; platform: picket and solid
//     railing panels, the blue tactile strip between white lines, glazed windbreaks;
//   - guideway: outriggers and bracing under the wings, a cable tray, scored fascia; pier: a flared head under the crossbeam,
//     framed arms, form joints and stains, a bent drainpipe; stationhouse: fine brick, a lit lobby behind glass doors, roof plant;
//   - trees (leaf clusters), planter (grasses and perennials in drifts), pavers (colours [[...]] and bands), asphalt.
//   New parts, only with "fine": fence({ length, pitch [7], lo [2.6], hi [4.4], saw [false] }), boulders([{ x, z, r, seed }]),
//   plantBed(builder, x0, x1, z0, z1, y, seed, perSquareMetre, size), builder(name), ibox, strut; for walls a station draws
//   itself (Michigan's angled door wall, 130th's entrance block): brick(hex), the fine brick's material, a 2 m tile;
//   glassFront({ width, height [3.4], brick, recess [1.3], lobby [6], canopy [true] }), a recessed glass front on a lit lobby, for
//   an opening in a wall facing +z in the plane z = 0; picketRail(builder, [x, y, z], [x, y, z]); materials M.walk, M.bed,
//   M.under, M.formed, M.column, M.pipe, M.lobby, M.leaf, M.plant.
// Repeated pieces are InstancedMesh; bake() keeps them, grouped by shape and material.
//
// For the glTF export: everything is MeshStandardMaterial except the people, whose matcap materials the exporter swaps for
// standard ones (tools/export-models.mjs does). Trees are plain meshes with vertex colours (glTF COLOR_0).

import { peopleKit } from "../_lib/people.js";

// ---- the shared palette (sRGB hex) ----
export const PALETTE = {
  ctaRed: "#c60c30",          // CTA's brand red (signs, tabs, the Red Line)
  towerRed: "#d9261c",        // the towers' and stair enclosures' painted panels, as bright as the renderings show them
  towerRedDark: "#a81a14",    // their joints and frames
  ctaBlue: "#00a1de",         // the blue roundel under the guideway
  busBlue: "#20418f", busRed: "#c8102e",
  brickDark: "#58565a",       // 103rd: dark grey brick
  brickBrown: "#5b4d47",      // 111th: dark brown-grey brick
  brickRed: "#8d3d2e",        // 130th: red brick
  concrete: "#cac7c0", concreteDark: "#a9a69f", concreteWarm: "#d2c8b6", castStone: "#bdae98",
  glass: "#2e3d48", windscreen: "#c6dbe5",
  steel: "#e2e3e1",           // white-painted steel (canopy frames, railings)
  darkSteel: "#2c2d30", stainless: "#c4c8cb",
  roof: "#7d91a5",            // the canopies' blue-grey metal
  soffit: "#eceeef",          // the canopies' undersides: light, never black
  tactile: "#f0bf2c", asphalt: "#54555a", pavers: "#c9c6c0", paverBand: "#8f7363",
  soil: "#5b4a3a", grass: "#7d9a4f", grassDry: "#b8b06a", flower: "#e8c43a",
  trunk: "#5b4632", leaves: ["#5a8a40", "#6a9a4b", "#4f7d3a", "#77a352"],
  divvy: "#3db7e4", amber: "#ffb000",
};

// ---- one set of sign styles ----
export const SIGN_STYLES = {
  font: "Helvetica, Arial, sans-serif",
  platform: { bg: "#76777a", fg: "#ffffff", sub: "#e4e4e4", tab: PALETTE.ctaRed },   // grey, "103rd" in white, red arrow tabs (103rd VIS01)
  station: { bg: "#4b4a4d", fg: "#f2f2f2" },                               // "111th Station" (111th VIS01)
  exit: { bg: "#1f1f21", fg: "#ffffff" },
  seat: { bg: PALETTE.castStone, fg: "#8e7f6b" },                         // the names cut in the seat blocks
};

// ---- shared dimensions (metres). PLACEHOLDERS until refs/rle/dimensions.json lands: pass the real ones as parameters ----
export const KIT_DEFAULTS = {
  girderWidth: 9.0, girderDepth: 2.2, soffitWidth: 5.2, parapetHeight: 1.1, parapetThick: 0.25,
  pierHeight: 6.6, pierSpacing: 26,
  columnRadius: 1.2, capWidth: 6.4, capDepth: 3.4, capLength: 3.4, capBand: 0.85, capChamfer: 0.45,   // kit v4: piers as built (photos)
  edgeBeam: 1.15, carryWidth: 15.4,                 // a station deck's edge beams (depth below its top); a station pier's cap
  stationCap: [4.4, 3.6, 2.0],                      // kit v5: a station pier's trumpet cap, across x along x deep (111th VIS03)
  trackCentres: 4.3, gauge: 1.435, tor: 0.35,
  platformHeight: 1.05, platformEdge: 1.55,         // surface above top of rail; track centre to the platform edge
  sidePlatformWidth: 4.2, islandPlatformWidth: 7.6, platformLength: 155, tactileWidth: 0.61, railingHeight: 1.07,
  canopyClear: 3.6, canopyBay: 9.0, canopyDoubleWidth: 17.0,
  towerWidth: 4.0, towerDepth: 3.6, towerHeight: 15.8,
  platformDeck: 10.2,                               // a platform's height above the street (111th), for the stairs' rise
  stairWidth: 3.2, stationhouse: [21, 20, 4.8],
  car: { length: 14.63, width: 2.84, height: 3.66, floor: 1.07 },   // CTA 7000-series: 48 ft, 9 ft 4 in
  bus: { length: 12.2, width: 2.59, height: 3.2 },                  // a New Flyer XD40
};

export function rleKit({ THREE, seed = 1, peopleDetail = "low", finish = "standard" } = {}) {
  const D = KIT_DEFAULTS, P = PALETTE, S = SIGN_STYLES;
  const hash = (n) => { const x = Math.sin((n + seed * 0.618) * 91.7 + 17.3) * 43758.5453; return x - Math.floor(x); };

  // ======== canvas textures ========
  const cv = (w, h, draw) => { const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d"), w, h); return c; };
  const tex = (c, repeat = true) => {
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
    if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping;
    return t;
  };
  const shade = (hex, v) => {
    const n = parseInt(hex.slice(1), 16), f = (x) => Math.max(0, Math.min(255, Math.round(x * (1 + v))));
    return `rgb(${f(n >> 16)},${f((n >> 8) & 255)},${f(n & 255)})`;
  };
  const speckle = (x, w, h, n, a, k) => {             // fine, seeded grain
    for (let i = 0; i < n; i++) { const v = hash(k + i * 0.37); x.fillStyle = v < 0.5 ? `rgba(0,0,0,${a})` : `rgba(255,255,255,${a})`;
      x.fillRect(hash(k + i * 1.31) * w, hash(k + i * 2.17) * h, 1.5, 1.5); }
  };
  // 4 m square of brick: 0.2 m courses, running bond, varied by course
  const brickCanvas = (base) => cv(256, 256, (x, w, h) => {
    x.fillStyle = shade(base, -0.25); x.fillRect(0, 0, w, h);
    for (let r = 0; r < 20; r++) for (let c = 0; c < 11; c++) {
      x.fillStyle = shade(base, (hash(r * 11 + c) - 0.5) * 0.22);
      x.fillRect(((c + (r % 2) * 0.5) * 25.6) % w - 1, r * 12.8 + 1, 24, 11);
    }
  });
  const concreteCanvas = (base, joint) => cv(256, 256, (x, w, h) => {     // one tile of concrete; joint: "u" (a line across u = 0), "v", or none
    x.fillStyle = base; x.fillRect(0, 0, w, h); speckle(x, w, h, 2500, 0.05, 3);
    x.fillStyle = shade(base, -0.18); if (joint === "u") x.fillRect(0, 0, 3, h); if (joint === "v") x.fillRect(0, 0, w, 3);
  });
  const T = {
    concrete: concreteCanvas(P.concrete), panel: concreteCanvas(P.concrete, "u"), girder: concreteCanvas(P.concrete, "v"),
    platform: cv(256, 256, (x, w, h) => {                 // 4 m: broom-finished concrete with saw-cut joints
      x.fillStyle = "#bfbcb5"; x.fillRect(0, 0, w, h); speckle(x, w, h, 3000, 0.05, 7);
      x.fillStyle = "#a9a59e"; x.fillRect(0, 0, 2, h); x.fillRect(0, 0, w, 2);
    }),
    tactile: cv(64, 64, (x, w, h) => {                    // 0.6 m: truncated domes
      x.fillStyle = P.tactile; x.fillRect(0, 0, w, h); x.fillStyle = shade(P.tactile, -0.2);
      for (let i = 0; i < 6; i++) for (let j = 0; j < 6; j++) { x.beginPath(); x.arc(5 + i * 10.6, 5 + j * 10.6, 2.6, 0, 7); x.fill(); }
    }),
    redPanel: cv(256, 256, (x, w, h) => {                 // 4.8 m: the towers' panels, 1.2 x 2.4 m, fine joints
      x.fillStyle = P.towerRed; x.fillRect(0, 0, w, h);
      for (let i = 0; i < 4; i++) { x.fillStyle = `rgba(0,0,0,${0.03 + 0.03 * (i % 2)})`; x.fillRect(i * 64, 0, 64, h); }
      x.fillStyle = "rgba(90,0,0,0.5)"; for (let i = 0; i < w; i += 64) x.fillRect(i, 0, 2, h); for (let j = 0; j < h; j += 128) x.fillRect(0, j, w, 2);
    }),
    redMesh: cv(128, 128, (x, w, h) => {                  // 2 m: perforated red panels (alpha), frames at the edges
      x.clearRect(0, 0, w, h); x.fillStyle = P.towerRed; x.fillRect(0, 0, w, h);      // solid panels, about 12 % open
      x.globalCompositeOperation = "destination-out";
      for (let i = 0; i < 16; i++) for (let j = 0; j < 16; j++) { x.beginPath(); x.arc(4 + i * 8, 4 + j * 8, 1.6, 0, 7); x.fill(); }
      x.globalCompositeOperation = "source-over"; x.fillStyle = P.towerRedDark; x.fillRect(0, 0, 5, h); x.fillRect(0, 0, w, 5);
    }),
    railing: cv(64, 64, (x, w, h) => {                    // 0.5 m wide x 1.07 m: white pickets (alpha)
      x.clearRect(0, 0, w, h); x.fillStyle = "rgba(232,233,231,1)";
      for (let i = 0; i < 4; i++) x.fillRect(i * 16 + 6, 0, 4, h);
      x.fillRect(0, 0, w, 5); x.fillRect(0, h - 5, w, 5);
    }),
    roof: cv(256, 256, (x, w, h) => {                     // 4 m: blue-grey standing-seam metal
      x.fillStyle = P.roof; x.fillRect(0, 0, w, h);
      for (let i = 0; i < w; i += 16) { x.fillStyle = shade(P.roof, 0.18); x.fillRect(i, 0, 2, h); x.fillStyle = shade(P.roof, -0.1); x.fillRect(i + 2, 0, 2, h); }
    }),
    soffit: cv(256, 256, (x, w, h) => {                   // 4 m: light panels with thin joints
      x.fillStyle = P.soffit; x.fillRect(0, 0, w, h); x.fillStyle = "#d3d6d8";
      for (let i = 0; i < w; i += 64) x.fillRect(i, 0, 2, h); x.fillRect(0, 0, w, 2);
    }),
    ballast: cv(256, 256, (x, w, h) => { x.fillStyle = "#b0aaa0"; x.fillRect(0, 0, w, h); speckle(x, w, h, 9000, 0.18, 11); }),
    curtain: cv(256, 256, (x, w, h) => {                  // 3 m x 3 m of storefront: glass, dark mullions, a transom
      x.fillStyle = P.glass; x.fillRect(0, 0, w, h);
      const gr = x.createLinearGradient(0, 0, w, h); gr.addColorStop(0, "rgba(160,190,210,0.25)"); gr.addColorStop(1, "rgba(0,0,0,0)");
      x.fillStyle = gr; x.fillRect(0, 0, w, h);
      x.fillStyle = "#1c1d1f"; x.fillRect(0, 0, 8, h); x.fillRect(124, 0, 6, h); x.fillRect(0, 0, w, 8); x.fillRect(0, 70, w, 6);
    }),
    asphalt: cv(256, 256, (x, w, h) => { x.fillStyle = P.asphalt; x.fillRect(0, 0, w, h); speckle(x, w, h, 6000, 0.07, 13); }),
    stainless: cv(128, 128, (x, w, h) => {               // fluted stainless (railcar sides), 1 m
      x.fillStyle = P.stainless; x.fillRect(0, 0, w, h);
      for (let j = 0; j < h; j += 8) { x.fillStyle = "rgba(255,255,255,0.25)"; x.fillRect(0, j, w, 2); x.fillStyle = "rgba(0,0,0,0.08)"; x.fillRect(0, j + 4, w, 2); }
    }),
  };
  const paverCache = {};
  const paverTex = (paver, bandEvery, bandWidth, bands) => {
    const key = [paver, bandEvery, bandWidth, bands].join("|");
    if (paverCache[key]) return paverCache[key];
    const px = 512 / bandEvery;                          // texture spans bandEvery metres
    const c = cv(512, 512, (x, w, h) => {
      x.fillStyle = P.pavers; x.fillRect(0, 0, w, h); speckle(x, w, h, 4000, 0.05, 17);
      x.strokeStyle = "#ada9a2"; x.lineWidth = 1.5;
      for (let i = 0; i <= w; i += paver * px) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i, h); x.stroke(); x.beginPath(); x.moveTo(0, i); x.lineTo(w, i); x.stroke(); }
      if (bands !== "none") {                             // "x": a band across x (constant u) every tile; "z": across z
        const bw = bandWidth * px, X = bands === "x";
        x.fillStyle = P.paverBand; X ? x.fillRect(0, 0, bw, h) : x.fillRect(0, 0, w, bw);
        x.strokeStyle = shade(P.paverBand, -0.3); x.lineWidth = 1;     // brick joints, 0.1 x 0.2 m pavers
        for (let j = 0; j < h; j += 0.1 * px) { x.beginPath(); X ? (x.moveTo(0, j), x.lineTo(bw, j)) : (x.moveTo(j, 0), x.lineTo(j, bw)); x.stroke(); }
      }
    });
    const t = tex(c);
    return (paverCache[key] = { tex: t, span: bandEvery });
  };

  // ======== materials ========
  const M = {};
  const std = (o) => new THREE.MeshStandardMaterial({ roughness: 0.85, metalness: 0, side: THREE.DoubleSide, ...o });
  const col = (hex) => new THREE.Color(hex);
  Object.assign(M, {
    concrete: std({ map: tex(T.concrete) }), panel: std({ map: tex(T.panel) }), concreteDark: std({ color: col(P.concreteDark) }),
    girder: std({ map: tex(T.girder), color: 0xf2f2f2 }), platform: std({ map: tex(T.platform) }),
    face: std({ color: col("#8f8c86") }), tactile: std({ map: tex(T.tactile), roughness: 0.7 }),
    red: std({ map: tex(T.redPanel), roughness: 0.6 }), redSolid: std({ color: col(P.towerRed), roughness: 0.6 }),
    redDark: std({ color: col(P.towerRedDark), roughness: 0.6 }),
    redMesh: std({ map: tex(T.redMesh), alphaTest: 0.5, roughness: 0.6 }),     // reads opaque from a distance (the renderings)
    railing: std({ map: tex(T.railing), transparent: true, alphaTest: 0.4, roughness: 0.5 }),
    steel: std({ color: col(P.steel), roughness: 0.5, metalness: 0.15 }),
    darkSteel: std({ color: col(P.darkSteel), roughness: 0.5, metalness: 0.3 }),
    rail: std({ color: 0x6d6661, roughness: 0.35, metalness: 0.7 }), railHead: std({ color: 0xb9b6b2, roughness: 0.3, metalness: 0.85 }),
    plinth: std({ color: col("#b8b5ae") }), coverBoard: std({ color: col("#9b8c6c"), roughness: 0.9 }),
    insulator: std({ color: col("#d9cfa8") }), tie: std({ color: col("#8f8981") }), ballast: std({ map: tex(T.ballast) }),
    glass: std({ map: tex(T.curtain), roughness: 0.15, metalness: 0.3 }), glassPlain: std({ color: col(P.glass), roughness: 0.12, metalness: 0.35 }),
    windscreen: std({ color: col(P.windscreen), roughness: 0.08, transparent: true, opacity: 0.32, depthWrite: false }),
    roof: std({ map: tex(T.roof), roughness: 0.45, metalness: 0.3 }),
    soffit: std({ map: tex(T.soffit), emissive: col("#9c9ea0"), roughness: 0.9 }),     // reads light even in the roof's shade
    steelUnder: std({ color: col(P.steel), emissive: col("#7a7c7e"), roughness: 0.5, metalness: 0.1 }),
    tie2: std({ color: col("#6b5a48") }), asphalt: std({ map: tex(T.asphalt) }),
    soil: std({ color: col(P.soil), roughness: 1 }), grass: std({ color: col(P.grass), roughness: 1 }),
    grassDry: std({ color: col(P.grassDry), roughness: 1 }), flower: std({ color: col(P.flower), roughness: 0.9 }),
    shrub: std({ color: col("#4c6f34"), roughness: 1 }), castStone: std({ color: col(P.castStone), roughness: 0.95 }),
    white: std({ color: 0xf4f4f2, roughness: 0.4 }), black: std({ color: 0x1b1b1d, roughness: 0.6 }),
    rubber: std({ color: 0x18181a, roughness: 0.95 }), hub: std({ color: 0x9a9da0, roughness: 0.4, metalness: 0.6 }),
    busWhite: std({ color: 0xf1f2f0, roughness: 0.35 }), busBlue: std({ color: col(P.busBlue), roughness: 0.4 }),
    busRed: std({ color: col(P.busRed), roughness: 0.4 }), busGlass: std({ color: 0x1c2228, roughness: 0.06, metalness: 0.6 }), stainless: std({ map: tex(T.stainless), roughness: 0.3, metalness: 0.75 }),
    ctaRed: std({ color: col(P.ctaRed), roughness: 0.5 }), ctaBlue: std({ color: col(P.ctaBlue), roughness: 0.5 }),
    divvy: std({ color: col(P.divvy), roughness: 0.45 }), lamp: std({ color: 0xfff6dc, emissive: 0xfff1c8, emissiveIntensity: 0.6 }),
    headlight: std({ color: 0xffffff, emissive: 0xfff7e0, emissiveIntensity: 0.8 }), tail: std({ color: 0xc0201a, emissive: 0x800000 }),
    wood: std({ color: col("#9a7552"), roughness: 0.8 }),
  });
  for (const k of Object.keys(M)) M[k].name = `rle-${k}`;
  Object.assign(M, { rubber: M.black, busWhite: M.white, tie: M.face, plinth: M.concreteDark });   // look-alikes share one material
  const brickMats = {};
  const brickMat = (b) => {
    const hex = { dark: P.brickDark, brown: P.brickBrown, red: P.brickRed }[b] || b;
    return brickMats[hex] || (brickMats[hex] = std({ name: `rle-brick-${hex}`, map: tex(brickCanvas(hex)) }));
  };

  // ---- signs (materials cached by text) ----
  const signCache = {};
  const signMat = (key, w, h, draw) => signCache[key] || (signCache[key] = std({ name: `rle-sign-${key}`, map: tex(cv(w, h, draw), false), roughness: 0.6,
    ...(key.startsWith("roundel|") ? { transparent: true, alphaTest: 0.5 } : {}) }));                // a roundel: only the disc shows
  const arrowTab = (x, cx, cy, r, dir) => {              // a white disc with a red arrow
    x.fillStyle = "#fff"; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill();
    x.fillStyle = S.platform.tab; x.beginPath(); x.moveTo(cx + dir * r * 0.6, cy); x.lineTo(cx - dir * r * 0.1, cy - r * 0.5);
    x.lineTo(cx - dir * r * 0.1, cy - r * 0.18); x.lineTo(cx - dir * r * 0.6, cy - r * 0.18); x.lineTo(cx - dir * r * 0.6, cy + r * 0.18);
    x.lineTo(cx - dir * r * 0.1, cy + r * 0.18); x.lineTo(cx - dir * r * 0.1, cy + r * 0.5); x.fill();
  };
  const signDefs = {   // each: [cache key, canvas w, h, draw]; signs.* makes a material of one, labels.* a slot in the atlas
    // the platform name sign: white, the name in black, red tabs with arrows at both ends (103rd VIS01)
    platformSign: (name, grid = null) => def(`plat|${name}|${grid}`, 1024, 256, (x, w, h) => {   // grid: a small address line, "0 W 10300 S"
      x.fillStyle = S.platform.bg; x.fillRect(0, 0, w, h);
      x.fillStyle = S.platform.tab; x.fillRect(0, 0, 150, h); x.fillRect(w - 150, 0, 150, h);
      arrowTab(x, 75, h / 2, 52, -1); arrowTab(x, w - 75, h / 2, 52, 1);
      x.fillStyle = S.platform.fg; x.textAlign = "center"; x.textBaseline = "middle";
      x.font = `bold 150px ${S.font}`; x.fillText(name, grid ? w / 2 - 90 : w / 2, h / 2 + 6, grid ? w - 520 : w - 340);
      if (grid) { x.fillStyle = S.platform.sub; x.font = `500 40px ${S.font}`; x.textAlign = "left"; grid.split(/\s*\|\s*/).forEach((t, i, a) => x.fillText(t, w - 330, h / 2 + (i - (a.length - 1) / 2) * 48)); }
    }),
    // "<Name> Station" on the stationhouse's band, white on dark grey, with a small roundel at the left (111th VIS01)
    stationSign: (name) => def(`stn|${name}`, 1024, 160, (x, w, h) => {
      x.fillStyle = S.station.bg; x.fillRect(0, 0, w, h);
      drawRoundel(x, 80, h / 2, 62, "white");
      x.fillStyle = S.station.fg; x.textAlign = "left"; x.textBaseline = "middle";
      x.font = `500 92px ${S.font}`; x.fillText(`${name} Station`, 170, h / 2 + 4, w - 190);
    }),
    roundel: (style = "white") => def(`roundel|${style}`, 256, 256, (x) => { x.clearRect(0, 0, 256, 256); drawRoundel(x, 128, 128, 124, style); }),
    exitSign: (text = "Exit only") => def(`exit|${text}`, 512, 128, (x, w, h) => {
      x.fillStyle = S.exit.bg; x.fillRect(0, 0, w, h); x.fillStyle = S.exit.fg; x.textAlign = "center"; x.textBaseline = "middle";
      x.font = `bold 72px ${S.font}`; x.fillText(text, w / 2, h / 2 + 3);
    }),
    seat: (text) => def(`seat|${text}`, 1024, 192, (x, w, h) => {
      x.fillStyle = S.seat.bg; x.fillRect(0, 0, w, h); speckle(x, w, h, 3000, 0.06, 5);
      x.textAlign = "center"; x.textBaseline = "middle"; x.font = `bold 110px ${S.font}`;
      x.fillStyle = "rgba(255,255,255,0.35)"; x.fillText(text, w / 2 + 3, h / 2 + 7, w - 60);
      x.fillStyle = S.seat.fg; x.fillText(text, w / 2, h / 2 + 4, w - 60);
    }),
    busFront: (route, dest) => def(`busf|${route}|${dest}`, 1024, 128, (x, w, h) => {
      x.fillStyle = "#101010"; x.fillRect(0, 0, w, h); x.fillStyle = P.amber; x.textBaseline = "middle";
      x.font = `bold 100px ${S.font}`; x.textAlign = "left"; x.fillText(route, 24, h / 2 + 4);
      x.font = `bold 76px ${S.font}`; x.textAlign = "center"; x.fillText(dest, w / 2 + 110, h / 2 + 4, w - 300);
    }),
    trainFront: (route, dest) => def(`trf|${route}|${dest}`, 512, 128, (x, w, h) => {
      x.fillStyle = "#101010"; x.fillRect(0, 0, w, h); x.fillStyle = "#ffffff"; x.textAlign = "center"; x.textBaseline = "middle";
      x.font = `bold 46px ${S.font}`; x.fillText(dest, w / 2, h / 2 + 2, w - 20);
      x.fillStyle = P.ctaRed; x.fillRect(0, 0, w, 14);
    }),
    monolith: (name, line2) => def(`mono|${name}|${line2}`, 512, 460, (x, w, h) => {   // white type on the monolith's dark grey
      x.fillStyle = P.darkSteel; x.fillRect(0, 0, w, h); x.fillStyle = "#ffffff"; x.textAlign = "center"; x.textBaseline = "middle";
      const words = String(name).split(" "), fs = words.some((t) => t.length > 6) ? 92 : 120;
      x.font = `bold ${fs}px ${S.font}`; words.forEach((t, i) => x.fillText(t, w / 2, 90 + i * fs * 1.05, w - 30));
      if (line2) { x.font = `500 64px ${S.font}`; x.fillStyle = "#d9d9d9"; x.fillText(line2, w / 2, 110 + words.length * fs * 1.05, w - 30); }
    }),
    number: (text, bg = "#f1f2f0", fg = "#1b1b1d") => def(`num|${text}|${bg}`, 256, 96, (x, w, h) => {
      x.fillStyle = bg; x.fillRect(0, 0, w, h); x.fillStyle = fg; x.textAlign = "center"; x.textBaseline = "middle";
      x.font = `bold 64px ${S.font}`; x.fillText(text, w / 2, h / 2 + 3);
    }),
  };
  const def = (...a) => a;
  // the small signs drawn into one shared 2048 px atlas (one material for every name, number and destination sign)
  const atlas = { c: null, mat: null, x: 0, y: 0, row: 0, keys: {} }, AT = 2048;
  const lab = (key, w, h, draw) => {
    if (atlas.keys[key]) return atlas.keys[key];
    if (!atlas.c) { atlas.c = document.createElement("canvas"); atlas.c.width = atlas.c.height = AT; atlas.mat = std({ name: "rle-labels", map: tex(atlas.c, false), roughness: 0.6 }); }
    if (atlas.x + w + 4 > AT) { atlas.x = 0; atlas.y += atlas.row; atlas.row = 0; }
    if (atlas.y + h + 4 > AT) return (atlas.keys[key] = { mat: signMat(key, w, h, draw), uv: [0, 0, 1, 1] });   // full: a material of its own
    const x = atlas.c.getContext("2d"), ax = atlas.x + 2, ay = atlas.y + 2;
    x.save(); x.translate(ax, ay); x.beginPath(); x.rect(0, 0, w, h); x.clip(); draw(x, w, h); x.restore();
    atlas.x += w + 4; atlas.row = Math.max(atlas.row, h + 4); atlas.mat.map.needsUpdate = true;
    return (atlas.keys[key] = { mat: atlas.mat, uv: [(ax + 1) / AT, 1 - (ay + h - 1) / AT, (ax + w - 1) / AT, 1 - (ay + 1) / AT] });
  };
  const signs = {}, labels = {};
  for (const [k, f] of Object.entries(signDefs)) { signs[k] = (...a) => signMat(...f(...a)); labels[k] = (...a) => lab(...f(...a)); }
  function drawRoundel(x, cx, cy, r, style) {
    if (style === "blue") {                              // white rim, blue disc, white "cta" (103rd VIS01's roundel under the deck)
      x.fillStyle = "#ffffff"; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill();
      x.fillStyle = P.ctaBlue; x.beginPath(); x.arc(cx, cy, r * 0.88, 0, 7); x.fill();
      x.fillStyle = "#ffffff";
    } else {
      x.fillStyle = "#ececea"; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill();
      x.strokeStyle = "#1d1d1b"; x.lineWidth = r * 0.08; x.beginPath(); x.arc(cx, cy, r * 0.86, 0, 7); x.stroke();
      x.fillStyle = "#1d1d1b";
    }
    x.font = `italic bold ${Math.round(r * 0.74)}px ${S.font}`; x.textAlign = "center"; x.textBaseline = "middle";
    x.fillText("cta", cx, cy + r * 0.04);
  }

  // ======== geometry: a builder that bins triangles by material and merges them ========
  function builder(name) {
    const bins = new Map(), extra = [], insts = new Map();
    const bin = (k) => {
      const m = typeof k === "string" ? M[k] : k;
      if (!m) throw new Error(`rle-kit: no material "${k}"`);
      if (!bins.has(m)) bins.set(m, { p: [], n: [], uv: [] });
      return bins.get(m);
    };
    const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
    const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
    const norm = (v) => { const l = Math.hypot(...v) || 1; return [v[0] / l, v[1] / l, v[2] / l]; };
    const B = {
      // a quad a-b-c-d (counter-clockwise seen from its front); texture tiled every `tile` m (a number or [u, v]), or
      // uvs [[u, v] x 4] given outright
      quad(k, a, b, c, d, tile = 1, uvs) {
        const o = bin(k), e1 = sub(b, a), e2 = sub(d, a), n = norm(cross(e1, e2));
        const [tu, tv] = Array.isArray(tile) ? tile : [tile, tile];
        const lu = Math.hypot(...e1) / tu, lv = Math.hypot(...e2) / tv;
        const U = uvs || [[0, 0], [lu, 0], [lu, lv], [0, lv]];
        for (const i of [0, 1, 2, 0, 2, 3]) { o.p.push(...[a, b, c, d][i]); o.n.push(...n); o.uv.push(...U[i]); }
      },
      tri(k, a, b, c, uv = [[0, 0], [1, 0], [0, 1]]) {
        const o = bin(k), n = norm(cross(sub(b, a), sub(c, a)));
        [a, b, c].forEach((v, i) => { o.p.push(...v); o.n.push(...n); o.uv.push(...uv[i]); });
      },
      box(k, x0, x1, y0, y1, z0, z1, tile = 1, skip = "") {
        if (x0 > x1) [x0, x1] = [x1, x0]; if (y0 > y1) [y0, y1] = [y1, y0]; if (z0 > z1) [z0, z1] = [z1, z0];
        if (!skip.includes("x+")) B.quad(k, [x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1], tile);
        if (!skip.includes("x-")) B.quad(k, [x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0], tile);
        if (!skip.includes("z+")) B.quad(k, [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1], tile);
        if (!skip.includes("z-")) B.quad(k, [x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0], tile);
        if (!skip.includes("y+")) B.quad(k, [x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0], tile);
        if (!skip.includes("y-")) B.quad(k, [x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1], tile);
      },
      // a polygon [[z, y], ...] in the cross-section, extruded along x from x0 to x1, with end caps
      prismX(k, x0, x1, poly, tile = 1, caps = true) {
        let area = 0; poly.forEach(([z, y], i) => { const [z2, y2] = poly[(i + 1) % poly.length]; area += z * y2 - z2 * y; });
        const pts = area > 0 ? poly.slice().reverse() : poly;
        let run = 0;
        pts.forEach(([z, y], i) => {
          const [z2, y2] = pts[(i + 1) % pts.length], L = Math.hypot(z2 - z, y2 - y);
          const tu = Array.isArray(tile) ? tile[0] : tile;
          B.quad(k, [x0, y, z], [x0, y2, z2], [x1, y2, z2], [x1, y, z], 1,
            [[run / tu, x0 / tu], [(run + L) / tu, x0 / tu], [(run + L) / tu, x1 / tu], [run / tu, x1 / tu]]);
          run += L;
        });
        if (!caps) return;
        const tris = THREE.ShapeUtils.triangulateShape(poly.map(([z, y]) => new THREE.Vector2(z, y)), []);
        const tu = Array.isArray(tile) ? tile[0] : tile;
        for (const [i, j, l] of tris) for (const x of [x0, x1]) {
          const v = [poly[i], poly[j], poly[l]].map(([z, y]) => [x, y, z]), uv = [poly[i], poly[j], poly[l]].map(([z, y]) => [z / tu, y / tu]);
          const nx = cross(sub(v[1], v[0]), sub(v[2], v[0]))[0];
          if ((x === x1) === (nx > 0)) B.tri(k, v[0], v[1], v[2], uv); else B.tri(k, v[0], v[2], v[1], [uv[0], uv[2], uv[1]]);
        }
      },
      // any three.js geometry, placed by position [x, y, z], rotation [x, y, z] and scale (a number or [x, y, z])
      geo(k, g, pos = [0, 0, 0], rot = [0, 0, 0], scale = 1) {
        const m = new THREE.Matrix4().compose(new THREE.Vector3(...pos), new THREE.Quaternion().setFromEuler(new THREE.Euler(...rot)),
          new THREE.Vector3(...(Array.isArray(scale) ? scale : [scale, scale, scale])));
        const h = (g.index ? g.toNonIndexed() : g.clone()).applyMatrix4(m);
        if (!h.attributes.normal) h.computeVertexNormals();
        const o = bin(k), p = h.attributes.position, n = h.attributes.normal, uv = h.attributes.uv;
        for (let i = 0; i < p.count; i++) { o.p.push(p.getX(i), p.getY(i), p.getZ(i)); o.n.push(n.getX(i), n.getY(i), n.getZ(i)); o.uv.push(uv ? uv.getX(i) : 0, uv ? uv.getY(i) : 0); }
        h.dispose();
      },
      cyl(k, x, z, r, y0, y1, seg = 12, r1 = r) { B.geo(k, new THREE.CylinderGeometry(r1, r, y1 - y0, seg), [x, (y0 + y1) / 2, z]); },
      // a rod between two points
      rod(k, a, b, r = 0.03, seg = 6) {
        const A = new THREE.Vector3(...a), Bv = new THREE.Vector3(...b), d = Bv.clone().sub(A), L = d.length();
        const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize());
        const e = new THREE.Euler().setFromQuaternion(q);
        B.geo(k, new THREE.CylinderGeometry(r, r, L, seg, 1, true), A.add(Bv).multiplyScalar(0.5).toArray(), [e.x, e.y, e.z]);
      },
      // a flat sign: centre [x, y, z], w x h, facing +z turned by rotY (both sides show the face; DoubleSide)
      sign(k, c, w, h, rotY = 0) {                   // k: a material, or a label from the atlas ({ mat, uv: [u0, v0, u1, v1] })
        const cs = Math.cos(rotY), sn = Math.sin(rotY), at = (dx, dy) => [c[0] + dx * cs, c[1] + dy, c[2] - dx * sn];
        const [m, U] = k && k.uv ? [k.mat, k.uv] : [k, [0, 0, 1, 1]];
        B.quad(m, at(-w / 2, -h / 2), at(w / 2, -h / 2), at(w / 2, h / 2), at(-w / 2, h / 2), 1, [[U[0], U[1]], [U[2], U[1]], [U[2], U[3]], [U[0], U[3]]]);
      },
      add(o) { extra.push(o); return o; },
      // one copy of a repeated shape: material, a geometry shared by every copy, its Matrix4, and a tint (THREE.Color) if any
      inst(k, geo, matrix, tint = null) {
        const m = typeof k === "string" ? M[k] : k, key = `${m.uuid}|${geo.uuid}`;
        if (!insts.has(key)) insts.set(key, { m, geo, list: [], tinted: false });
        const o = insts.get(key); o.list.push([matrix, tint]); if (tint) o.tinted = true;
      },
      done() {
        const g = new THREE.Group(); g.name = name;
        for (const [m, o] of bins) {
          if (!o.p.length) continue;
          const geo = new THREE.BufferGeometry();
          geo.setAttribute("position", new THREE.Float32BufferAttribute(o.p, 3));
          geo.setAttribute("normal", new THREE.Float32BufferAttribute(o.n, 3));
          geo.setAttribute("uv", new THREE.Float32BufferAttribute(o.uv, 2));
          geo.computeBoundingSphere();
          const mesh = new THREE.Mesh(geo, m); mesh.name = `${name}-${Object.keys(M).find((k) => M[k] === m) || "mat"}`;
          g.add(mesh);
        }
        for (const { m, geo, list, tinted } of insts.values()) {
          const im = new THREE.InstancedMesh(geo, m, list.length), white = new THREE.Color(1, 1, 1);
          list.forEach(([mx, t], i) => { im.setMatrixAt(i, mx); if (tinted) im.setColorAt(i, t || white); });
          im.name = `${name}-${Object.keys(M).find((k) => M[k] === m) || "mat"}-copies`; g.add(im);
        }
        extra.forEach((o) => g.add(o));
        return g;
      },
    };
    return B;
  }

  // ======== guideway ========
  function guideway({ length = 40, depth = D.girderDepth, width = D.girderWidth, soffitWidth = D.soffitWidth, parapets = [true, true],
    parapetHeight = D.parapetHeight, segment = 3, edgeBeam, edgeBeamWidth = 0.55 } = {}) {
    const b = builder("guideway"), x0 = -length / 2, x1 = length / 2, W = width / 2, s = soffitWidth / 2, t = Math.min(W - 0.6, s + 0.7);
    // the box girder: the deck slab with its wings, the sloping webs, the soffit (a section, extruded)
    b.prismX("girder", x0, x1, [[-W, 0], [W, 0], [W, -0.32], [t, -0.62], [s, -depth], [-s, -depth], [-t, -0.62], [-W, -0.32]], segment);
    // a wide station deck (wider than 12 m) carries its platforms on edge beams under the wing tips, pier to pier, sitting
    // on the piers' pedestals (103rd VIS01: the deep fascia under the platforms); edgeBeam: their depth below the deck's top
    edgeBeam = edgeBeam ?? (width > 12 ? D.edgeBeam : 0);
    if (edgeBeam > 0.32) for (const sg of [-1, 1]) {
      const zo = sg * W, zi = sg * (W - edgeBeamWidth);
      b.box("girder", x0, x1, -edgeBeam, -0.32, zo, zi, segment, "x+x-");
      b.box("concreteDark", x0, x1, -edgeBeam - 0.04, -edgeBeam + 0.04, zo + sg * 0.025, zo - sg * 0.06, 1, "x+x-");   // a drip edge
    } else {
      b.box("concreteDark", x0, x1, -0.38, -0.27, W - 0.06, W + 0.025);             // drip edges under the wing tips
      b.box("concreteDark", x0, x1, -0.38, -0.27, -W - 0.025, -W + 0.06);
    }
    parapets.forEach((on, i) => {
      if (!on) return;
      const sg = i ? 1 : -1, z0 = sg * W, z1 = sg * (W - D.parapetThick);
      b.box("panel", x0, x1, 0, parapetHeight, z0, z1, segment, "y-");
      b.box("concreteDark", x0, x1, parapetHeight - 0.03, parapetHeight + 0.05, z0 + sg * 0.03, z1 - sg * 0.03);
    });
    return b.done();
  }
  // A pier as built on the line (kit v4; Alex Cannon's photos of November 20, 2026, refs/rle/SOURCES.md): a plain round
  // column (2.4 m) with a short neck under a deep, solid cap. The cap is a vertical band at the top (band) over planar
  // faces that taper steeply down to the neck, an inverted, truncated pyramid with chamfered corners: eight planar
  // trapezoids from the band's chamfered rectangle (capLength along x, capWidth across, chamfer) down to an octagon around
  // the neck. Wider across the line than along it, so the front face (facing along x) is a wide trapezoid and the side
  // face a narrower one. A station pier (capWidth over 12 m) is the same cap scaled out to carryWidth and deeper (111th
  // VIS03), reaching the deck's edge (deckWidth; default carryWidth + 0.5, which is how the four stations size it) with a
  // pedestal under each edge beam (pedestal: its height above the cap; D.girderDepth - D.edgeBeam matches guideway()'s
  // defaults; 0 for none). tipDepth is the old name for band; flare is ignored; style "hammerhead" gives v3's bell and plate.
  function pier({ height = D.pierHeight, capWidth = D.capWidth, capDepth, capLength, column = "round", radius = D.columnRadius,
    columnSize = [1.4, 2.0], tipDepth, flare, carryWidth, pedestal, pedestalSize = [1.4, 0.9], style = "faceted", band, chamfer,
    neck = 0.7, segments = 32, deckWidth, edgeBeamWidth = 0.55, ...stationOpts } = {}) {
    if (style === "crossbeam") return crossbeamPier({ height, radius, segments, carryWidth, deckWidth, pedestal, edgeBeamWidth,
      beamLength: capLength, rootDepth: capDepth, tipDepth: band ?? tipDepth, chamfer, ...stationOpts });
    if (style === "station") return stationPier({ height, capWidth, capLength, capDepth, radius, segments, carryWidth, deckWidth, pedestal, edgeBeamWidth, ...stationOpts });
    if (style === "hammerhead") return hammerheadPier({ height, capWidth, capDepth, capLength, column, radius, columnSize, tipDepth, flare, carryWidth, pedestal, pedestalSize });
    const b = builder("pier"), station = capWidth > 12, round = column === "round";
    carryWidth = carryWidth ?? (station ? D.carryWidth : 0);
    pedestal = pedestal ?? (station ? D.girderDepth - D.edgeBeam : 0);
    deckWidth = deckWidth ?? (carryWidth > 0 ? carryWidth + 0.5 : 0);
    let hw = Math.max(capWidth, carryWidth) / 2;
    if (pedestal > 0 && deckWidth) hw = Math.max(hw, deckWidth / 2);   // the cap's tips reach under the edge beams' outer faces
    const W = hw * 2, colX = round ? 2 * radius : columnSize[0], colZ = round ? 2 * radius : columnSize[1];
    const L = Math.max(capLength ?? (station ? D.capLength + 0.4 : D.capLength), colX + 0.5);
    capDepth = Math.min(capDepth ?? (station ? D.capDepth + 0.13 * (W - D.capWidth) : D.capDepth), station ? 0.55 * height : height - 1);
    const bandH = Math.min(band ?? tipDepth ?? (station ? D.capBand + 0.15 : D.capBand), capDepth);
    const ch = Math.max(0.05, Math.min(chamfer ?? (station ? D.capChamfer + 0.15 : D.capChamfer), L / 2 - 0.3, hw - 0.3));
    const c0 = height - capDepth, yb = height - bandH;              // the cap's underside (the neck's top); the band's underside
    neck = round ? Math.max(0, Math.min(neck, c0 - 0.5)) : 0;
    // a chamfered rectangle, 8 corners in order around y: half-lengths hx (x), hz (z), chamfer c
    const ring = (hx, hz, c) => [[hx, -(hz - c)], [hx, hz - c], [hx - c, hz], [-(hx - c), hz], [-hx, hz - c], [-hx, -(hz - c)], [-(hx - c), -hz], [hx - c, -hz]];
    const rn = radius + 0.04, top = ring(L / 2, hw, ch);           // the neck stands 4 cm proud of the column (a construction joint)
    const bot = round ? ring(rn, rn, rn * (1 - Math.tan(Math.PI / 8))) : ring(colX / 2, colZ / 2, 0.08);   // round: the octagon around the neck
    const face = (p, q, r, s, tile) => {                           // a planar quad, turned to face away from the pier's axis
      const n = [(q[1] - p[1]) * (s[2] - p[2]) - (q[2] - p[2]) * (s[1] - p[1]), 0, (q[0] - p[0]) * (s[1] - p[1]) - (q[1] - p[1]) * (s[0] - p[0])];
      if (n[0] * (p[0] + r[0]) + n[2] * (p[2] + r[2]) >= 0) b.quad("concrete", p, q, r, s, tile); else b.quad("concrete", s, r, q, p, tile);
    };
    const loft = (A, yA, Bq, yB) => { for (let i = 0; i < 8; i++) { const j = (i + 1) % 8;
      face([Bq[i][0], yB, Bq[i][1]], [Bq[j][0], yB, Bq[j][1]], [A[j][0], yA, A[j][1]], [A[i][0], yA, A[i][1]], 2); } };
    const lid = (R, y, up) => { for (let i = 0; i < 8; i++) { const j = (i + 1) % 8, o = [0, y, 0], p = [R[i][0], y, R[i][1]], q = [R[j][0], y, R[j][1]];
      const nUp = (p[2] * q[0] - p[0] * q[2]) > 0; if (nUp === up) b.tri("concrete", o, p, q); else b.tri("concrete", o, q, p); } };
    loft(top, height, top, yb);                                    // the band
    if (yb - c0 > 0.01) loft(top, yb, bot, c0);                    // the tapering facets
    lid(top, height, true); lid(bot, c0, false);
    if (round) {
      b.geo("concrete", new THREE.CylinderGeometry(radius, radius, c0 - neck + 0.02, segments, 1, true), [0, (c0 - neck + 0.02) / 2, 0]);
      if (neck > 0) b.geo("concrete", new THREE.CylinderGeometry(rn, rn, neck, segments), [0, c0 - neck / 2, 0]);
    } else b.box("concrete", -colX / 2, colX / 2, 0, c0, -colZ / 2, colZ / 2, 2, "y+y-");
    const zb = Math.min(hw - 0.9, D.soffitWidth / 2 - 0.5), xb = Math.min(0.9, L / 2 - 0.45);
    for (const x of [-xb, xb]) for (const z of [-0.9, 0.9, -zb, zb])   // bearings under the two girders' ends
      b.box("darkSteel", x - 0.3, x + 0.3, height, height + 0.06, z - 0.3, z + 0.3, 1, "y-");
    if (pedestal > 0) for (const sg of [-1, 1]) {                  // under the edge beams: the outer face flush with the deck's edge
      const pz = Math.max(pedestalSize[1], edgeBeamWidth + 0.2), zo = deckWidth ? Math.min(hw, deckWidth / 2) : hw, zc = sg * (zo - pz / 2);
      const px = Math.min(L - 0.2, pedestalSize[0]) / 2;
      b.box("concrete", -px, px, height, height + pedestal - 0.06, zc - pz / 2, zc + pz / 2, 2, "y-");
      b.box("darkSteel", -px + 0.15, px - 0.15, height + pedestal - 0.06, height + pedestal, zc - 0.3, zc + 0.3);   // its bearing
    }
    return b.done();
  }
  // kit v5: a station pier as CTA's renderings draw it (111th VIS03, the near pier and the next ones down the walk): a plain
  // round column whose cap flares smoothly, like a trumpet, to about two column widths at its top (D.stationCap: 4.4 m
  // across, 3.6 m along, 2.0 m deep, measured against the 2.44 m column through the solved VIS03 camera), carrying only the
  // spine girder. The deck's wider parts cantilever out past it: at each pier a slim transverse rib each side runs from
  // inside the spine's web out under the wing to the edge beam, deep at the spine and tapering to the beam's depth. No
  // pedestals. capWidth over 8 (a v4 call's deck-wide cap) falls back to the default.
  function stationPier({ height = D.pierHeight, capWidth, capLength, capDepth, radius = D.columnRadius, segments = 32, carryWidth,
    deckWidth, pedestal, edgeBeam = D.edgeBeam, edgeBeamWidth = 0.55, depth, spine = D.soffitWidth, cantilever = true,
    ribWidth = 0.6, lip = 0.25 } = {}) {
    const b = builder("pier");
    const az = (capWidth != null && capWidth <= 8 ? capWidth : D.stationCap[0]) / 2, ax = Math.max(radius + 0.3, (capLength ?? D.stationCap[1]) / 2);
    capDepth = Math.min(capDepth ?? D.stationCap[2], height - 1.5); lip = Math.min(lip, 0.3 * capDepth);
    const r0 = radius + 0.02, c0 = height - capDepth, yl = height - lip, n = 12, f = (t) => Math.pow(t, 1.5);
    const prof = []; for (let i = 0; i <= n; i++) { const t = i / n; prof.push(new THREE.Vector2(r0 + (ax - r0) * f(t), c0 + (yl - c0) * t)); }
    prof.push(new THREE.Vector2(ax, height));
    const cap = new THREE.LatheGeometry(prof, segments), cp = cap.attributes.position;
    for (let i = 0; i < cp.count; i++) {                              // stretch across (z) to az, round at the column
      const t = Math.min(1, Math.max(0, (cp.getY(i) - c0) / (yl - c0))), rx = r0 + (ax - r0) * f(t), rz = r0 + (az - r0) * f(t);
      cp.setZ(i, cp.getZ(i) * rz / rx);
    }
    cap.computeVertexNormals(); b.geo("concrete", cap);
    b.geo("concrete", new THREE.CylinderGeometry(radius, radius, c0 + 0.02, segments, 1, true), [0, (c0 + 0.02) / 2, 0]);
    for (const x of [-0.9, 0.9]) for (const z of [-0.9, 0.9])        // bearings under the spine
      b.box("darkSteel", x - 0.3, x + 0.3, height, height + 0.06, z - 0.3, z + 0.3, 1, "y-");
    deckWidth = deckWidth ?? (carryWidth > 0 ? carryWidth + 0.5 : 0);
    depth = depth ?? (pedestal != null && pedestal > 0 ? pedestal + edgeBeam : D.girderDepth);
    const W = deckWidth / 2, s = spine / 2, eb = deckWidth > 12 ? edgeBeam : 0.45, top = height + depth;
    if (cantilever && W - edgeBeamWidth > s + 0.5) for (const sg of [-1, 1]) {
      const zr = sg * Math.max(az, s - 0.3), zt = sg * (W - edgeBeamWidth + 0.05);
      b.prismX("girder", -ribWidth / 2, ribWidth / 2, [[zr, top - 0.4], [zt, top - 0.3], [zt, top - eb + 0.08], [zr, height + 0.2]], 2);
    }
    return b.done();
  }
  // kit v6: a station pier as a hammerhead with a crossbeam (Steven, November 28: v4's "triangle is too fat and starts too
  // low", v5 "looks like a mushroom" and has no triangle under the outer parts of the track; he asked for a "hammerhead
  // crossbeam"; 111th VIS03 and the piers beyond it). A plain round column (2.44 m, VIS03) carries a crossbeam across the
  // line, nearly the deck's width (carryWidth), its tips under the edge beams. The top is flat, just under the edge
  // beams' bearings, so the spine girder beds into it and no pedestals are needed; the underside is a slim triangle, 2.4 m
  // deep at the column sloping up to 0.9 m at the tips, meeting the column with a plain shoulder (no flare, no lip). 2.7 m
  // along the line, its corners chamfered in plan. Depths set by eye against VIS03's second pier (its head about 0.75 column widths below the soffit), not measured.
  function crossbeamPier({ height = D.pierHeight, radius = 1.22, segments = 32, carryWidth, deckWidth, pedestal, edgeBeam = D.edgeBeam,
    edgeBeamWidth = 0.55, depth, beamLength, rootDepth, tipDepth, chamfer } = {}) {
    const b = builder("pier");
    deckWidth = deckWidth ?? (carryWidth > 0 ? carryWidth + 0.5 : D.carryWidth + 0.5);
    carryWidth = carryWidth ?? deckWidth - 0.5;
    depth = depth ?? (pedestal != null && pedestal > 0 ? pedestal + edgeBeam : D.girderDepth);
    const top = height + depth, eb = deckWidth > 12 ? edgeBeam : 0.36, yT = Math.max(height, top - eb - 0.06);
    const hw = Math.max(carryWidth / 2, radius + 1), hx = Math.max(beamLength ?? 2.7, 2 * radius + 0.2) / 2;
    rootDepth = Math.min(rootDepth ?? 2.4, yT - 1.5); tipDepth = Math.min(tipDepth ?? 0.9, rootDepth);
    const c0 = yT - rootDepth, ch = Math.max(0.05, Math.min(chamfer ?? 0.25, hx - 0.3)), rz = radius + 0.05;
    const ring = (ax, az, c) => [[ax, -(az - c)], [ax, az - c], [ax - c, az], [-(ax - c), az], [-ax, az - c], [-ax, -(az - c)], [-(ax - c), -az], [ax - c, -az]];
    const face = (p, q, r, s) => {                                    // a planar quad, turned to face away from the pier's axis
      const n = [(q[1] - p[1]) * (s[2] - p[2]) - (q[2] - p[2]) * (s[1] - p[1]), 0, (q[0] - p[0]) * (s[1] - p[1]) - (q[1] - p[1]) * (s[0] - p[0])];
      if (n[0] * (p[0] + r[0]) + n[2] * (p[2] + r[2]) >= 0) b.quad("concrete", p, q, r, s, 2); else b.quad("concrete", s, r, q, p, 2);
    };
    const loft = (A, yA, B, yB) => { for (let i = 0; i < 8; i++) { const j = (i + 1) % 8;
      face([B[i][0], yB, B[i][1]], [B[j][0], yB, B[j][1]], [A[j][0], yA, A[j][1]], [A[i][0], yA, A[i][1]]); } };
    const lid = (R, y, up) => { for (let i = 0; i < 8; i++) { const j = (i + 1) % 8, o = [0, y, 0], p = [R[i][0], y, R[i][1]], q = [R[j][0], y, R[j][1]];
      if (((p[2] * q[0] - p[0] * q[2]) > 0) === up) b.tri("concrete", o, p, q); else b.tri("concrete", o, q, p); } };
    const tip = ring(hx, hw, ch), root = ring(hx, rz, ch);
    loft(tip, yT, tip, yT - tipDepth);                                // the tips' vertical band
    loft(tip, yT - tipDepth, root, c0);                               // the triangle: sloping up from the column to the tips
    lid(tip, yT, true); lid(root, c0, false);
    b.geo("concrete", new THREE.CylinderGeometry(radius, radius, c0 + 0.02, segments, 1, true), [0, (c0 + 0.02) / 2, 0]);
    for (const sg of [-1, 1]) {                                       // bearings under the edge beams
      const zc = sg * Math.min(hw - 0.25, deckWidth / 2 - edgeBeamWidth / 2);
      b.box("darkSteel", -0.45, 0.45, yT, yT + 0.06, zc - 0.25, zc + 0.25, 1, "y-");
    }
    return b.done();
  }
  // v3's hammerhead pier (103rd VIS01, the 103rd aerial): a round column that flares in a bell into a cap like a plate.
  // pier({ style: "hammerhead" }) still builds it; the defaults here are v3's.
  function hammerheadPier({ height = D.pierHeight, capWidth = D.capWidth, capDepth, capLength = 2.2, column = "round",
    radius = 0.95, columnSize = [1.4, 2.0], tipDepth, flare, carryWidth, pedestal, pedestalSize = [1.4, 0.9] } = {}) {
    const b = builder("pier"), station = capWidth > 12;
    carryWidth = carryWidth ?? (station ? D.carryWidth : 0);
    capWidth = Math.max(capWidth, carryWidth);
    pedestal = pedestal ?? (station ? D.girderDepth - D.edgeBeam : 0);
    capDepth = capDepth ?? (station ? 2.1 : 1.9);
    const c0 = height - capDepth, hw = capWidth / 2;
    tipDepth = tipDepth ?? Math.max(0.75, capDepth * 0.42);
    const bw = column === "round" ? Math.max(radius * 1.3, capWidth * 0.15) : columnSize[1] / 2;   // the cap's neck, half its width
    if (column === "round") {
      flare = flare ?? Math.max(0.9, Math.min(2.4, c0 * 0.3));
      b.cyl("concrete", 0, 0, radius, 0, c0 - flare + 0.01, 20);
      // the bell: from the column's circle out to the neck's ellipse (capLength/2 along x, bw across), curving outward
      const g = new THREE.CylinderGeometry(1, 1, flare, 24, 6, true), a = g.attributes.position, ax = Math.max(capLength / 2, radius);
      for (let i = 0; i < a.count; i++) {
        const t = a.getY(i) / flare + 0.5, e = t * t, r = Math.hypot(a.getX(i), a.getZ(i)) || 1;
        a.setXYZ(i, (a.getX(i) / r) * (radius + (ax - radius) * e), a.getY(i), (a.getZ(i) / r) * (radius + (bw - radius) * e));
      }
      g.computeVertexNormals(); b.geo("concrete", g, [0, c0 - flare / 2, 0]); g.dispose();
    } else {
      const [cx, cz] = columnSize; b.box("concrete", -cx / 2, cx / 2, 0, c0, -cz / 2, cz / 2);
    }
    const cl = Math.max(capLength, column === "round" ? radius * 2 + 0.2 : columnSize[0] + 0.2);
    b.prismX("concrete", -cl / 2, cl / 2, [[-hw, height], [hw, height], [hw, height - tipDepth], [bw, c0], [-bw, c0], [-hw, height - tipDepth]], 2);
    for (const z of [-0.9, 0.9, -Math.min(hw - 0.9, D.soffitWidth / 2 - 0.5), Math.min(hw - 0.9, D.soffitWidth / 2 - 0.5)])   // bearings under the girder
      b.box("darkSteel", -0.35, 0.35, height, height + 0.06, z - 0.3, z + 0.3);
    if (pedestal > 0) for (const sg of [-1, 1]) {
      const zc = sg * (hw - pedestalSize[1] / 2 - 0.05), px = Math.min(cl, pedestalSize[0]) / 2;
      b.box("concrete", -px, px, height, height + pedestal - 0.06, zc - pedestalSize[1] / 2, zc + pedestalSize[1] / 2, 2, "y-");
      b.box("darkSteel", -px + 0.15, px - 0.15, height + pedestal - 0.06, height + pedestal, zc - 0.3, zc + 0.3);   // its bearing
    }
    return b.done();
  }
  function railPair(b, x0, x1, zc, gauge, top) {           // two running rails centred on zc, their heads' top at `top`
    for (const sg of [-1, 1]) {
      const z = zc + sg * (gauge / 2 + 0.035);
      b.box("rail", x0, x1, top - 0.172, top - 0.157, z - 0.075, z + 0.075, 1, "x+x-");
      b.box("rail", x0, x1, top - 0.157, top - 0.03, z - 0.009, z + 0.009, 1, "x+x-");
      b.box("railHead", x0, x1, top - 0.05, top, z - 0.036, z + 0.036, 1, "x+x-");
    }
  }
  function thirdRailAt(b, x0, x1, z, top, cover) {
    b.box("rail", x0, x1, top - 0.08, top + 0.05, z - 0.04, z + 0.04, 1, "x+x-");
    for (let x = x0 + 1.5; x < x1; x += 3) b.box("insulator", x - 0.08, x + 0.08, top - 0.2, top - 0.055, z - 0.06, z + 0.06, 1, "y-");
    if (cover) {
      b.box("coverBoard", x0, x1, top + 0.16, top + 0.19, z - 0.16, z + 0.16, 1, "x+x-");
      for (let x = x0 + 1.5; x < x1; x += 3) b.box("darkSteel", x - 0.03, x + 0.03, top - 0.2, top + 0.175, z + 0.12, z + 0.145);
    }
  }
  function trackPair({ length = 40, centres = D.trackCentres, gauge = D.gauge, tor = D.tor, thirdRail = "inside", coverBoard = true,
    plinthGap = 4.5, fasteners = true } = {}) {
    const b = builder("trackPair"), x0 = -length / 2, x1 = length / 2;
    const zs = Array.isArray(centres) ? centres : [-centres / 2, centres / 2];
    zs.forEach((zc, ti) => {
      for (const sg of [-1, 1]) {
        const z = zc + sg * (gauge / 2 + 0.035);
        for (let x = x0; x < x1 - 0.01; x += plinthGap) b.box("plinth", x + 0.06, Math.min(x1, x + plinthGap) - 0.06, -0.02, tor - 0.195, z - 0.32, z + 0.32, 1, "y-");
        if (fasteners) for (let x = x0 + 0.38; x < x1; x += 0.76) b.box("darkSteel", x - 0.08, x + 0.08, tor - 0.19, tor - 0.15, z - 0.17, z + 0.17, 1, "y-z+z-x+x-");   // their tops only (2026-12-31): the sides are 4 cm high
      }
      railPair(b, x0, x1, zc, gauge, tor);
      if (thirdRail !== "none") {
        const toward = zs.length > 1 ? (zc < (zs[0] + zs[zs.length - 1]) / 2 ? 1 : -1) : 1;   // the side facing the other track
        const sg = thirdRail === "inside" ? toward : -toward, z = zc + sg * (gauge / 2 + 0.75);
        for (let x = x0; x < x1 - 0.01; x += plinthGap) b.box("plinth", x + 0.06, Math.min(x1, x + plinthGap) - 0.06, -0.02, tor - 0.225, z - 0.15, z + 0.15);
        thirdRailAt(b, x0, x1, z, tor + 0.03, coverBoard);
      }
    });
    return b.done();
  }
  function bumper({ tor = D.tor, gauge = D.gauge } = {}) {
    const b = builder("bumper"), g = gauge / 2 + 0.035, y = tor;
    for (const sg of [-1, 1]) {                              // two frames back from the rails
      b.box("darkSteel", 0, 2.4, y - 0.15, y + 0.1, sg * g - 0.06, sg * g + 0.06);
      b.rod("darkSteel", [0.2, y + 0.9, sg * g], [2.2, y + 0.05, sg * g], 0.06);
      b.box("darkSteel", 0, 0.3, y, y + 1.15, sg * g - 0.08, sg * g + 0.08);
    }
    b.box("darkSteel", -0.05, 0.25, y + 0.55, y + 1.2, -g - 0.15, g + 0.15);      // the head beam
    for (const z of [-0.55, 0.55]) b.geo("steel", new THREE.CylinderGeometry(0.12, 0.12, 0.6, 12), [-0.3, y + 0.85, z], [0, 0, Math.PI / 2]);   // buffers
    b.box("ctaRed", -0.08, -0.05, y + 0.6, y + 1.15, -g - 0.1, g + 0.1);          // a red face with a white band
    b.box("white", -0.09, -0.08, y + 0.82, y + 0.92, -g - 0.1, g + 0.1);
    return b.done();
  }
  function ballastedTrack({ length = 40, tracks = [-2.25, 2.25], railTop = 0.5, gauge = D.gauge, tieSpacing = 0.6, thirdRail = "outside" } = {}) {
    const b = builder("ballastedTrack"), x0 = -length / 2, x1 = length / 2, tieTop = railTop - 0.172;
    const zMin = Math.min(...tracks) - 2.2, zMax = Math.max(...tracks) + 2.2, h = tieTop - 0.05;
    b.prismX("ballast", x0, x1, [[zMin - h * 1.5, 0], [zMax + h * 1.5, 0], [zMax, h], [zMin, h]], 3);
    tracks.forEach((zc, ti) => {
      for (let x = x0 + tieSpacing / 2; x < x1; x += tieSpacing) b.box("tie", x - 0.13, x + 0.13, tieTop - 0.18, tieTop - 0.025, zc - 1.3, zc + 1.3, 1, "y-z+z-");
      railPair(b, x0, x1, zc, gauge, railTop);
      if (thirdRail !== "none") {
        const mid = (Math.min(...tracks) + Math.max(...tracks)) / 2, out = zc < mid ? -1 : 1, sg = thirdRail === "outside" ? out : -out;
        thirdRailAt(b, x0, x1, zc + sg * (gauge / 2 + 0.75), railTop + 0.03, true);
      }
    });
    return b.done();
  }

  // ======== platforms ========
  function bench({ length = 1.8 } = {}) { const b = builder("bench"); addBench(b, 0, 0, 0, length, 0); return b.done(); }
  function addBench(b, x, y, z, L = 1.8, facing = 0) {     // a steel bench with a back; facing: 0 faces +z, 1 faces -z
    const s = facing ? -1 : 1;
    for (const dx of [-L / 2 + 0.15, L / 2 - 0.15]) { b.box("darkSteel", x + dx - 0.03, x + dx + 0.03, y, y + 0.44, z - 0.22, z + 0.22); b.box("darkSteel", x + dx - 0.03, x + dx + 0.03, y + 0.44, y + 0.85, z - s * 0.22 - 0.03, z - s * 0.22 + 0.03); }
    for (let i = 0; i < 4; i++) b.box("stainless", x - L / 2, x + L / 2, y + 0.44, y + 0.47, z - 0.22 + i * 0.11 + 0.01, z - 0.22 + i * 0.11 + 0.09);
    for (let i = 0; i < 3; i++) b.box("stainless", x - L / 2, x + L / 2, y + 0.55 + i * 0.1, y + 0.62 + i * 0.1, z - s * 0.24 - 0.015, z - s * 0.24 + 0.015);
  }
  function trashCan() { const b = builder("trashCan"); addBin(b, 0, 0, 0); return b.done(); }
  function addBin(b, x, y, z) {
    b.cyl("black", x, z, 0.3, y, y + 0.95, 10); b.cyl("darkSteel", x, z, 0.33, y + 0.95, y + 1.02, 10);
    b.cyl("black", x, z, 0.06, y + 1.02, y + 1.12, 8);
  }
  function addSign(b, name, x, y, z, rotY = 0, w = 2.4, h = 0.6, grid = null) {   // a platform sign on two hangers from above (to y + h + 1.2)
    b.sign(labels.platformSign(name, grid), [x, y + h / 2, z], w, h, rotY);
    b.box("darkSteel", x - w / 2 - 0.03, x + w / 2 + 0.03, y - 0.03, y, z - 0.05, z + 0.05);
    b.box("darkSteel", x - w / 2 - 0.03, x + w / 2 + 0.03, y + h, y + h + 0.03, z - 0.05, z + 0.05);
  }
  function platform({ kind = "side", length = D.platformLength, width, tor = D.tor, height = D.platformHeight, base = 0,
    tactile = D.tactileWidth, railing = true, screens = [], benches, bins, signs: signXs, name = "103rd", signHeight = 2.6, grid = null } = {}) {
    const b = builder(`platform-${kind}`), x0 = -length / 2, x1 = length / 2, top = tor + height;
    width = width ?? (kind === "island" ? D.islandPlatformWidth : D.sidePlatformWidth);
    const [z0, z1] = kind === "island" ? [-width / 2, width / 2] : [0, width];
    const edges = kind === "island" ? [[z0, 1], [z1, -1]] : [[z0, 1]];          // [edge z, direction inward]
    b.box("platform", x0, x1, top - 0.25, top, z0, z1, 4);
    b.box("concreteDark", x0 + 0.2, x1 - 0.2, base, top - 0.25, z0 + 0.25, z1 - 0.25, 4, "y+");      // the slab's support wall
    for (const [ze, d] of edges) {
      b.box("face", x0, x1, top - 0.32, top - 0.02, ze - d * 0.02, ze + d * 0.1);                    // the edge's face (the nosing)
      b.box("tactile", x0, x1, top - 0.02, top + 0.024, ze, ze + d * tactile, 0.6, "y-");
      b.box("white", x0, x1, top - 0.02, top + 0.022, ze + d * tactile, ze + d * (tactile + 0.1), 1, "y-");          // a white line behind it
    }
    // railings on the side platform's back edge and on the ends
    if (railing) {
      const rails = [];
      if (kind === "side") rails.push([[x0, z1 - 0.05], [x1, z1 - 0.05]]);
      rails.push([[x0 + 0.05, z0], [x0 + 0.05, z1]], [[x1 - 0.05, z0], [x1 - 0.05, z1]]);
      for (const [[ax, az], [bx, bz]] of rails) {
        const L = Math.hypot(bx - ax, bz - az), nx = (bx - ax) / L, nz = (bz - az) / L;
        b.quad("railing", [ax, top, az], [bx, top, bz], [bx, top + D.railingHeight, bz], [ax, top + D.railingHeight, az], [0.5, D.railingHeight]);
        b.rod("steel", [ax, top + D.railingHeight, az], [bx, top + D.railingHeight, bz], 0.03);
        for (let s = 0; s <= L + 0.01; s += 2) b.box("steel", ax + nx * s - 0.035, ax + nx * s + 0.035, top, top + D.railingHeight + 0.03, az + nz * s - 0.035, az + nz * s + 0.035);
      }
    }
    // glass windscreens: on the back edge (side) or down the middle (island), panels 1.5 m with steel frames
    const zs = kind === "side" ? z1 - 0.25 : 0;
    for (const [a, c] of screens) {
      for (let x = a; x < c - 0.01; x += 1.5) {
        const e = Math.min(c, x + 1.5);
        b.box("windscreen", x + 0.03, e - 0.03, top + 0.15, top + 2.4, zs - 0.01, zs + 0.01);
        b.box("steel", x - 0.04, x + 0.04, top, top + 2.45, zs - 0.04, zs + 0.04);
      }
      b.box("steel", a, c, top + 2.4, top + 2.48, zs - 0.04, zs + 0.04); b.box("steel", c - 0.04, c + 0.04, top, top + 2.45, zs - 0.04, zs + 0.04);
      b.box("steel", a, c, top + 0.08, top + 0.15, zs - 0.03, zs + 0.03);
    }
    // furniture: benches and bins back from the edge, name signs facing the track(s)
    const step = (n, off) => Array.from({ length: n }, (_, i) => x0 + (i + off) * (length / n));
    const nb = Math.max(1, Math.round(length / 30));
    const zb = kind === "side" ? z1 - 0.9 : 0;
    for (const x of benches ?? step(nb, 0.5)) {
      if (kind === "side") addBench(b, x, top, zb, 1.8, 1); else { addBench(b, x, top, -0.45, 1.8, 1); addBench(b, x, top, 0.45, 1.8, 0); }
    }
    for (const x of bins ?? step(nb, 0.5).map((x) => x + 1.6)) addBin(b, x, top, kind === "side" ? z1 - 0.6 : 0);
    for (const x of signXs ?? step(Math.max(2, Math.round(length / 35)), 0.5).map((x) => x + 5)) {
      if (kind === "side") addSign(b, name, x, top + signHeight, z1 - 0.45, Math.PI, 2.4, 0.6, grid);
      else { addSign(b, name, x, top + signHeight, 0, 0, 2.4, 0.6, grid); b.sign(labels.platformSign(name, grid), [x, top + signHeight + 0.3, -0.012], 2.4, 0.6, Math.PI); }
      if (kind === "side") for (const dx of [-1.0, 1.0]) b.box("darkSteel", x + dx - 0.03, x + dx + 0.03, top, top + signHeight, z1 - 0.48, z1 - 0.42);
    }
    return b.done();
  }

  // ======== canopy ========
  function canopy({ length = 100, kind = "single", width, z0, z1, columns, clear = D.canopyClear, bay = D.canopyBay, pitch = 0.3, screens = false } = {}) {
    const b = builder(`canopy-${kind}`), x0 = -length / 2, x1 = length / 2;
    width = width ?? (kind === "double" ? D.canopyDoubleWidth : D.sidePlatformWidth + 0.3);
    if (z0 === undefined) [z0, z1] = kind === "double" ? [-width / 2, width / 2] : [-0.3, width - 0.3];
    columns = columns ?? (kind === "double" ? [z0 + 0.6, z1 - 0.6] : [z1 - 0.5]);
    const y = (z) => clear + pitch * (z - z0) / (z1 - z0);                       // the roof's underside at z
    const th = 0.28, beamD = kind === "double" ? 0.75 : 0.5;
    const nb = Math.max(1, Math.round(length / bay)), bx = length / nb;
    // roof: blue-grey metal on top, a light soffit underneath, white fascia all round
    b.quad("roof", [x0, y(z0) + th, z0], [x0, y(z1) + th, z1], [x1, y(z1) + th, z1], [x1, y(z0) + th, z0], 4);
    b.quad("soffit", [x0, y(z0), z0], [x1, y(z0), z0], [x1, y(z1), z1], [x0, y(z1), z1], 4);
    b.prismX("white", x0 - 0.06, x1 + 0.06, [[z0 - 0.08, y(z0) - 0.12], [z0, y(z0) - 0.12], [z0, y(z0) + th + 0.05], [z0 - 0.08, y(z0) + th + 0.05]]);
    b.prismX("white", x0 - 0.06, x1 + 0.06, [[z1, y(z1) - 0.12], [z1 + 0.08, y(z1) - 0.12], [z1 + 0.08, y(z1) + th + 0.05], [z1, y(z1) + th + 0.05]]);
    for (const x of [x0 - 0.06, x1 + 0.06]) b.quad("white", [x, y(z0) - 0.12, z0], [x, y(z1) - 0.12, z1], [x, y(z1) + th + 0.05, z1], [x, y(z0) + th + 0.05, z0]);
    // white steel: cross beams at every column (tapering to the cantilevered edges), purlins, columns with knee braces
    for (let i = 0; i <= nb; i++) {
      const x = x0 + i * bx;
      const zc = columns;
      const prof = [[z0, y(z0)], [z1, y(z1)], [z1, y(z1) - 0.18]];
      if (kind === "double") prof.push([zc[1], y(zc[1]) - beamD], [zc[0], y(zc[0]) - beamD]); else prof.push([zc[0], y(zc[0]) - beamD]);
      prof.push([z0, y(z0) - 0.18]);
      b.prismX("steelUnder", x - 0.1, x + 0.1, prof);
      for (const z of zc) {
        b.box("steel", x - 0.13, x + 0.13, 0, y(z) - beamD + 0.02, z - 0.13, z + 0.13);
        b.box("steel", x - 0.2, x + 0.2, 0, 0.12, z - 0.2, z + 0.2);
      }
    }
    for (const f of [0.15, 0.5, 0.85]) { const z = z0 + f * (z1 - z0); b.box("steelUnder", x0, x1, y(z) - 0.16, y(z), z - 0.06, z + 0.06, 1, "x+x-"); }
    // lights along the soffit
    for (const f of [0.3, 0.7]) { const z = z0 + f * (z1 - z0); for (let x = x0 + bx / 2; x < x1; x += bx) b.box("lamp", x - 0.6, x + 0.6, y(z) - 0.05, y(z) - 0.01, z - 0.08, z + 0.08); }
    if (screens) for (const z of columns) for (let i = 0; i < nb; i++) {
      const xa = x0 + i * bx + 0.15, xb = x0 + (i + 1) * bx - 0.15;
      b.box("windscreen", xa, xb, 0.15, 2.4, z - 0.01, z + 0.01); b.box("steel", xa, xb, 2.4, 2.47, z - 0.04, z + 0.04);
    }
    return b.done();
  }

  // ======== vertical circulation ========
  function elevatorTower({ width = D.towerWidth, depth = D.towerDepth, height = D.towerHeight, doors = [{ face: "+z", y: 0 }], glass = true } = {}) {
    const b = builder("elevatorTower"), w = width / 2, d = depth / 2;
    b.box("red", -w, w, 0, height - 0.6, -d, d, 4.8, "y-");
    b.box("redSolid", -w - 0.12, w + 0.12, height - 0.6, height, -d - 0.12, d + 0.12);        // the cap
    b.box("redDark", -w - 0.13, w + 0.13, height - 0.62, height - 0.56, -d - 0.13, d + 0.13);
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) b.box("redDark", sx * w - 0.08, sx * w + 0.08, 0, height - 0.6, sz * d - 0.08, sz * d + 0.08);   // corner trims
    if (glass) b.box("glassPlain", -0.45, 0.45, 2.8, height - 1.4, d + 0.005, d + 0.03);            // a vision strip up the face
    for (const { face = "+z", y = 0 } of doors) {
      const dw = 1.1, dh = 2.3, o = 0.02;
      const at = { "+z": [-dw / 2, dw / 2, d, d + o], "-z": [-dw / 2, dw / 2, -d - o, -d], "+x": [w, w + o, -dw / 2, dw / 2], "-x": [-w - o, -w, -dw / 2, dw / 2] }[face];
      b.box("stainless", at[0], at[1], y, y + dh, at[2], at[3]);
      const f = 0.1, isZ = face.includes("z");
      b.box("darkSteel", isZ ? at[0] - f : at[0], isZ ? at[1] + f : at[1], y + dh, y + dh + f, isZ ? at[2] : at[2] - f, isZ ? at[3] : at[3] + f);
    }
    return b.done();
  }
  // landings: mid-landings on a stair (not an escalator), [auto] one per 3.7 m of rise past the first (no flight rises more
  // than 12 ft), each landingLength [1.8] m long, set within the same run (so the flights steepen a little; 0 for none)
  function stairEnclosure({ kind = "stair", rise = D.platformDeck, run, width = D.stairWidth, height = 3.2, landingBottom = 2, landingTop = 3, legs = true, stringers = false,
    landings, landingLength = 1.8 } = {}) {
    run = run ?? rise * 1.7;
    const b = builder(kind === "escalator" ? "escalatorEnclosure" : "stairEnclosure"), w = width / 2;
    let nl = kind === "stair" ? (landings ?? Math.max(0, Math.ceil(rise / 3.7) - 1)) : 0;
    while (nl > 0 && run - nl * landingLength < rise * 1.25) nl--;              // keep the flights no steeper than 1 : 1.25
    const fr = (run - nl * landingLength) / (nl + 1), fh = rise / (nl + 1);   // each flight's run and rise
    const knots = [[0, 0]];                                                   // the floor's profile: [x, y] at each break
    for (let i = 0; i <= nl; i++) { const x = knots[knots.length - 1][0], y = i * fh; knots.push([x + fr, y + fh]); if (i < nl) knots.push([x + fr + landingLength, y + fh]); }
    const xa = -landingBottom, xb = run + landingTop;
    const yAt = (x) => { if (x <= 0) return 0; if (x >= run) return rise;
      for (let i = 1; i < knots.length; i++) { const [x0, y0] = knots[i - 1], [x1, y1] = knots[i]; if (x <= x1) return y0 + (y1 - y0) * (x - x0) / (x1 - x0 || 1); } return rise; };
    // the floor: the landings and the flights
    b.box("concrete", run, xb, rise - 0.35, rise, -w, w);
    b.box("concrete", xa, 0, 0, 0.05, -w, w);
    for (let i = 1; i < knots.length; i++) {
      const [x0, y0] = knots[i - 1], [x1, y1] = knots[i];
      b.quad("concrete", [x0, y0 - 0.35, w], [x1, y1 - 0.35, w], [x1, y1 - 0.35, -w], [x0, y0 - 0.35, -w], 2);   // the underside
      for (const sg of [-1, 1]) b.quad("concreteDark", [x0, y0 - 0.35, sg * w], [x1, y1 - 0.35, sg * w], [x1, y1, sg * w], [x0, y0, sg * w]);
      if (y1 === y0) b.box("concrete", x0, x1, y0 - 0.02, y0, -w + 0.05, w - 0.05, 1, "y-");                     // a mid-landing
    }
    if (kind === "stair") {
      const n = Math.max(2, Math.round(fh / 0.178)), tr = fr / n, rr = fh / n;
      for (let f = 0; f <= nl; f++) {
        const fx = f * (fr + landingLength), fy = f * fh;
        for (let i = 0; i < n; i++) b.box("concrete", fx + i * tr, fx + (i + 1) * tr, fy + i * rr, fy + (i + 1) * rr, -w + 0.05, w - 0.05, 1, "y-x-");
      }
      for (const z of [-w + 0.08, 0, w - 0.08]) for (let i = 1; i < knots.length; i++)                         // handrails
        b.rod("stainless", [knots[i - 1][0], knots[i - 1][1] + 0.9, z], [knots[i][0], knots[i][1] + 0.9, z], 0.025);
    } else {
      const units = [-w / 2, w / 2], uw = w - 0.15;                            // two escalators side by side
      for (const zc of units) {
        b.quad("darkSteel", [-1, 0.06, zc + uw / 2 - 0.1], [run + 1, rise + 0.06, zc + uw / 2 - 0.1], [run + 1, rise + 0.06, zc - uw / 2 + 0.1], [-1, 0.06, zc - uw / 2 + 0.1]);
        for (const sg of [-1, 1]) {
          const z = zc + sg * uw / 2;
          b.quad("windscreen", [-1, 0.1, z], [run + 1, rise + 0.1, z], [run + 1, rise + 1.0, z], [-1, 1.0, z]);
          b.rod("black", [-1.2, 1.0, z], [run + 1.2, rise + 1.0, z], 0.05);
          b.quad("stainless", [-1.2, 0, z - 0.06 * sg], [run + 1.2, rise, z - 0.06 * sg], [run + 1.2, rise + 0.12, z - 0.06 * sg], [-1.2, 0.12, z - 0.06 * sg]);
        }
      }
    }
    // the enclosure: perforated red sides and roof following the slope, solid red edge beams and frames
    const ys = (x) => yAt(x) + height;
    const pts = [xa, ...knots.map(([x]) => x), xb];
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i], c = pts[i + 1];
      for (const sg of [-1, 1]) b.quad("redMesh", [a, yAt(a), sg * w], [c, yAt(c), sg * w], [c, ys(c), sg * w], [a, ys(a), sg * w], 2);
      b.quad("redMesh", [a, ys(a), -w], [c, ys(c), -w], [c, ys(c), w], [a, ys(a), w], 2);
      for (const sg of [-1, 1]) b.rod("redSolid", [a, ys(a), sg * w], [c, ys(c), sg * w], 0.09, 4);
      for (const sg of [-1, 1]) b.rod("redSolid", [a, yAt(a) + 0.05, sg * w], [c, yAt(c) + 0.05, sg * w], 0.07, 4);
    }
    for (let x = xa; x <= xb + 0.01; x += 2.4) for (const sg of [-1, 1]) b.box("redDark", x - 0.05, x + 0.05, yAt(x), ys(x), sg * w - 0.05, sg * w + 0.05);
    b.quad("redMesh", [xb, rise, -w], [xb, rise, w], [xb, ys(xb), w], [xb, ys(xb), -w], 2);   // the closed top end (open at the bottom)
    if (legs) for (let x = run; x <= xb + 0.01; x += Math.max(1, landingTop)) for (const sg of [-1, 1]) b.box("redSolid", x - 0.15, x + 0.15, 0, rise - 0.35, sg * (w - 0.2) - 0.15, sg * (w - 0.2) + 0.15);
    if (legs && rise > 4) for (const f of [0.55, 0.8]) { const x = run * f; for (const sg of [-1, 1]) b.box("redSolid", x - 0.15, x + 0.15, 0, yAt(x) - 0.35, sg * (w - 0.2) - 0.15, sg * (w - 0.2) + 0.15); }
    if (stringers) {                                                           // plate stringers under both edges, foot to top landing
      const sp = [...knots, [xb, rise]], D0 = 0.35, D1 = 1.25;
      for (let i = 1; i < sp.length; i++) {
        const [x0, y0] = sp[i - 1], [x1, y1] = sp[i];
        for (const sg of [-1, 1]) {
          const z = sg * (w + 0.06);
          b.quad("redSolid", [x0, y0 - D0, z], [x1, y1 - D0, z], [x1, y1 - D1, z], [x0, y0 - D1, z]);
          b.quad("redSolid", [x0, y0 - D1, z - 0.12], [x1, y1 - D1, z - 0.12], [x1, y1 - D1, z + 0.12], [x0, y0 - D1, z + 0.12]);   // the bottom flange
        }
      }
      b.box("redSolid", xb - 0.3, xb, rise - D1, rise - D0, -w - 0.06, w + 0.06);   // the end beam under the top landing's edge
    }
    return b.done();
  }
  function exitEnclosure({ width = 5, depth = 3.4, height = 3.2, turnstiles = 3, sign = "Exit only" } = {}) {
    const b = builder("exitEnclosure"), w = width / 2, d = depth / 2;
    for (const x of [-w, w]) b.quad("redMesh", [x, 0, -d], [x, 0, d], [x, height, d], [x, height, -d], 2);
    b.quad("redMesh", [-w, 0, -d], [w, 0, -d], [w, height, -d], [-w, height, -d], 2);
    b.box("redSolid", -w - 0.1, w + 0.1, height, height + 0.25, -d - 0.1, d + 0.1);              // a solid roof
    for (const x of [-w, w]) for (const z of [-d, d]) b.box("redDark", x - 0.08, x + 0.08, 0, height, z - 0.08, z + 0.08);
    b.box("concrete", -w, w, 0, 0.05, -d, d);
    // high-wheel exit turnstiles across the +z face: a cage of bars, a central post with arms
    const tw = width / turnstiles;
    for (let i = 0; i < turnstiles; i++) {
      const xc = -w + tw * (i + 0.5);
      b.cyl("stainless", xc, d - 0.6, 0.05, 0, 2.2, 8);
      for (let k = 0; k < 8; k++) { const a = (k / 8) * Math.PI; b.rod("stainless", [xc, 0.15 + k * 0.26, d - 0.6], [xc + Math.cos(a) * 0.6, 0.15 + k * 0.26, d - 0.6 + Math.sin(a) * 0.6], 0.02, 4); }
      b.box("darkSteel", xc - tw / 2, xc - tw / 2 + 0.06, 0, 2.3, d - 1.2, d);                     // dividers
      b.box("darkSteel", xc - tw / 2, xc + tw / 2, 2.25, 2.35, d - 1.2, d);
    }
    b.box("darkSteel", w - 0.06, w, 0, 2.3, d - 1.2, d);
    b.sign(labels.exitSign(sign), [0, height - 0.5, d + 0.02], 1.8, 0.45);
    return b.done();
  }

  // ======== stationhouse ========
  function stationhouse({ width = D.stationhouse[0], depth = D.stationhouse[1], height = D.stationhouse[2], brick = "dark", front, name = "103rd",
    roundel = true, sideGlass = false } = {}) {
    const b = builder("stationhouse"), w = width / 2, d = depth / 2, bm = brickMat(brick);
    const f = front ?? { x0: -width * 0.3, x1: width * 0.3 }, gh = Math.min(3.4, height - 1.2);
    // brick walls, with the glass front cut out of the +z face
    b.box(bm, -w, w, 0, height, -d, d, 4, "z+");
    b.quad(bm, [-w, gh, d], [w, gh, d], [w, height, d], [-w, height, d], 4);
    b.quad(bm, [-w, 0, d], [f.x0, 0, d], [f.x0, gh, d], [-w, gh, d], 4);
    b.quad(bm, [f.x1, 0, d], [w, 0, d], [w, gh, d], [f.x1, gh, d], 4);
    b.quad("glass", [f.x0, 0, d + 0.02], [f.x1, 0, d + 0.02], [f.x1, gh, d + 0.02], [f.x0, gh, d + 0.02], 3);
    b.box("darkSteel", f.x0 - 0.12, f.x1 + 0.12, gh, gh + 0.15, d, d + 0.08);                     // the head of the glass
    const doors = Math.max(2, Math.round((f.x1 - f.x0) / 3));
    for (let i = 0; i < doors; i++) { const x = f.x0 + (i + 0.5) * (f.x1 - f.x0) / doors; b.box("stainless", x - 0.05, x + 0.05, 1.0, 1.06, d + 0.02, d + 0.1); }
    b.box("steel", -w - 0.08, w + 0.08, height, height + 0.25, -d - 0.08, d + 0.08);                // the coping
    b.box("concreteDark", -w + 0.3, w - 0.3, height + 0.25, height + 0.27, -d + 0.3, d - 0.3);   // the roof
    b.box("concrete", -w - 0.05, w + 0.05, 0, 0.35, -d - 0.05, d + 0.05, 2, "y-");               // the base course
    // the sign band over the glass: "<Name> Station" with the roundel, and a big roundel on the brick beside it
    const sw = Math.min(6.4, f.x1 - f.x0), sh = sw / 6.4;
    b.sign(labels.stationSign(name), [f.x0 + sw / 2, gh + 0.35 + sh / 2, d + 0.03], sw, sh);
    if (roundel) for (const x of [f.x1 + 1.2]) if (x + 0.8 < w) b.sign(signs.roundel("white"), [x, gh - 0.4, d + 0.03], 1.4, 1.4);
    if (sideGlass) b.quad("glass", [f.x1, 0, -d - 0.02], [f.x0, 0, -d - 0.02], [f.x0, gh, -d - 0.02], [f.x1, gh, -d - 0.02], 3);
    return b.done();
  }

  // ======== plaza and street furniture ========
  function pylon({ height = 4.6, name = null } = {}) {
    const b = builder("pylon");
    b.box("darkSteel", -0.32, 0.32, 0, height, -0.13, 0.13);
    b.box("ctaRed", -0.33, 0.33, height - 2.0, height - 1.9, -0.14, 0.14);
    for (const s of [1, -1]) {
      b.sign(signs.roundel("white"), [0, height - 0.45, s * 0.135], 0.56, 0.56, s > 0 ? 0 : Math.PI);
      if (name) b.sign(labels.number(name, "#2c2d30", "#ffffff"), [0, height - 1.25, s * 0.135], 0.6, 0.22, s > 0 ? 0 : Math.PI);
    }
    b.box("concrete", -0.45, 0.45, 0, 0.12, -0.25, 0.25);
    return b.done();
  }
  // a freestanding station monolith for a plaza (the plaza renderings): a dark slab on a concrete plinth, the blue roundel
  // at the top of both faces, the name and a second line ("Station", or a neighbourhood) under it, a red band at the foot
  function monolith({ name = "103rd", line2 = "Station", height = 3.6, width = 1.3, depth = 0.45, roundel = "blue" } = {}) {
    const b = builder("monolith"), w = width / 2, d = depth / 2;
    b.box("concrete", -w - 0.15, w + 0.15, 0, 0.3, -d - 0.15, d + 0.15, 2, "y-");
    b.box("darkSteel", -w, w, 0.3, height, -d, d, 1, "y-");
    b.box("ctaRed", -w - 0.005, w + 0.005, 0.45, 0.6, -d - 0.005, d + 0.005, 1, "y+y-");
    const sw = width * 0.92, lab = labels.monolith(name, line2);
    for (const s of [1, -1]) {
      b.sign(signs.roundel(roundel), [0, height - w * 0.95, s * (d + 0.006)], width * 0.72, width * 0.72, s > 0 ? 0 : Math.PI);
      b.sign(lab, [0, height - width * 1.25 - sw * 0.45, s * (d + 0.006)], sw, sw * 0.9, s > 0 ? 0 : Math.PI);
    }
    return b.done();
  }
  function lightPole({ height = 7, arm = 0.9 } = {}) {
    const b = builder("lightPole");
    b.cyl("darkSteel", 0, 0, 0.09, 0, height, 10, 0.06); b.cyl("darkSteel", 0, 0, 0.16, 0, 0.6, 10, 0.12);
    b.box("darkSteel", 0, arm, height - 0.12, height - 0.04, -0.04, 0.04);
    b.box("darkSteel", arm - 0.1, arm + 0.45, height - 0.18, height - 0.04, -0.14, 0.14);
    b.box("lamp", arm - 0.08, arm + 0.43, height - 0.2, height - 0.18, -0.12, 0.12);
    return b.done();
  }
  function bollard({ height = 1.0 } = {}) {
    const b = builder("bollard");
    b.cyl("black", 0, 0, 0.1, 0, height - 0.05, 8); b.geo("black", new THREE.SphereGeometry(0.1, 8, 3, 0, Math.PI * 2, 0, Math.PI / 2), [0, height - 0.05, 0]);
    b.cyl("stainless", 0, 0, 0.102, height - 0.25, height - 0.2, 8);
    return b.done();
  }
  function planter({ width = 6, depth = 2.4, curb = 0.45, seed: sd = 1, density = 1 } = {}) {
    const b = builder("planter"), w = width / 2, d = depth / 2, t = 0.2;
    b.box("concrete", -w, w, 0, curb, -d, -d + t, 2); b.box("concrete", -w, w, 0, curb, d - t, d, 2);
    b.box("concrete", -w, -w + t, 0, curb, -d, d, 2); b.box("concrete", w - t, w, 0, curb, -d, d, 2);
    b.box("soil", -w + t, w - t, 0, curb - 0.08, -d + t, d - t);
    const n = Math.round(width * depth * 2.2 * density);
    const grass = new THREE.ConeGeometry(0.22, 1, 5, 1, true), shrub = new THREE.IcosahedronGeometry(0.4, 0), bloom = new THREE.IcosahedronGeometry(0.07, 0);
    for (let i = 0; i < n; i++) {
      const u = hash(sd * 31 + i * 1.7), v = hash(sd * 17 + i * 2.3), k = hash(sd * 7 + i * 0.9);
      const x = -w + t + 0.2 + u * (width - 2 * t - 0.4), z = -d + t + 0.2 + v * (depth - 2 * t - 0.4), y = curb - 0.08;
      if (k < 0.55) { const h = 0.6 + hash(i + sd) * 0.6; for (let j = 0; j < 4; j++) { const a = j * 1.57 + k * 9; b.geo(k < 0.3 ? "grassDry" : "grass", grass, [x + Math.cos(a) * 0.1, y + h / 2, z + Math.sin(a) * 0.1], [Math.sin(a) * 0.25, 0, Math.cos(a) * 0.25], [0.45, h * (0.8 + 0.1 * j), 0.45]); } }
      else if (k < 0.85) b.geo("shrub", shrub, [x, y + 0.3, z], [0, k * 7, 0], [1, 0.8, 1]);
      else { b.geo("grass", grass, [x, y + 0.25, z], [0, 0, 0], [0.6, 0.5, 0.6]); b.geo("flower", bloom, [x, y + 0.52, z]); b.geo("flower", bloom, [x + 0.1, y + 0.45, z - 0.06]); }
    }
    return b.done();
  }
  function bikeRack({ n = 5, spacing = 0.9 } = {}) {
    const b = builder("bikeRack");
    for (let i = 0; i < n; i++) {
      const x = (i - (n - 1) / 2) * spacing;
      b.geo("darkSteel", new THREE.TorusGeometry(0.3, 0.025, 6, 12, Math.PI), [x, 0.6, 0], [0, Math.PI / 2, 0]);
      for (const z of [-0.3, 0.3]) b.cyl("darkSteel", x, z, 0.025, 0, 0.6, 6);
    }
    return b.done();
  }
  function addBike(b, x, z, rot = 0, frameMat = "divvy") {   // a bicycle along x (or turned by rot about y), wheels on the ground
    const c = Math.cos(rot), s = Math.sin(rot), at = (dx, y) => [x + dx * c, y, z - dx * s];
    for (const dx of [-0.52, 0.52]) b.geo("rubber", new THREE.TorusGeometry(0.33, 0.025, 6, 16), at(dx, 0.35), [0, rot, 0]);
    b.rod(frameMat, at(-0.52, 0.35), at(0, 0.75), 0.03); b.rod(frameMat, at(0, 0.75), at(0.45, 0.8), 0.03);
    b.rod(frameMat, at(0.45, 0.8), at(0.52, 0.35), 0.025); b.rod(frameMat, at(-0.1, 0.35), at(0.45, 0.8), 0.03);
    b.rod("black", at(0.4, 1.0), at(0.45, 0.8), 0.02); b.rod("black", at(0.3, 1.0), at(0.5, 1.0), 0.02);
    const [sx, , sz] = at(-0.12, 0); b.box("black", sx - 0.12, sx + 0.12, 0.85, 0.9, sz - 0.06, sz + 0.06);         // the saddle
    b.rod("black", at(-0.08, 0.85), at(0, 0.6), 0.02);
  }
  function divvyDock({ n = 8, spacing = 0.85 } = {}) {
    const b = builder("divvyDock"), L = n * spacing;
    b.box("darkSteel", -L / 2 - 1, L / 2, 0, 0.06, -0.3, 0.3);                                    // the base plate
    b.box("divvy", -L / 2 - 0.9, -L / 2 - 0.4, 0, 2.0, -0.25, 0.25);                               // the kiosk
    b.box("glassPlain", -L / 2 - 0.88, -L / 2 - 0.42, 1.2, 1.6, 0.252, 0.26);
    for (let i = 0; i < n; i++) {
      const x = -L / 2 + (i + 0.5) * spacing;
      b.box("darkSteel", x - 0.06, x + 0.06, 0, 0.85, -0.12, 0.12);                                  // a dock
      b.box("divvy", x - 0.065, x + 0.065, 0.6, 0.7, -0.125, 0.125);
      if (hash(i * 3.1 + 2) < 0.8) addBike(b, x, 0.8, -Math.PI / 2);
    }
    return b.done();
  }
  function busShelter({ length = 4.6, depth = 1.6, height = 2.6 } = {}) {
    const b = builder("busShelter"), w = length / 2, d = depth / 2;
    b.box("windscreen", -w, w, 0.1, height - 0.15, -d, -d + 0.02);                                // back glass
    for (const x of [-w, w]) b.box("windscreen", x - 0.01, x + 0.01, 0.1, height - 0.15, -d, d * 0.2);
    for (const x of [-w, w]) for (const z of [-d, d * 0.2]) b.box("darkSteel", x - 0.05, x + 0.05, 0, height, z - 0.05, z + 0.05);
    b.box("darkSteel", -w - 0.2, w + 0.2, height, height + 0.12, -d - 0.1, d + 0.25);             // the roof
    b.box("white", -w - 0.17, w + 0.17, height - 0.03, height + 0.03, -d - 0.07, d + 0.22, 1, "y+");
    b.box("lamp", -w + 0.1, -w + 1.3, 0.3, 2.1, -d + 0.03, -d + 0.1);                             // the lit ad panel
    addBench(b, 0.6, 0, -d + 0.35, 2.0, 0);
    b.sign(signs.roundel("white"), [w - 0.4, height - 0.25, d * 0.2 + 0.075], 0.4, 0.4);
    return b.done();
  }
  function seatBlock({ text = "ROSELAND", length = 2.6, height = 0.55, depth = 0.7 } = {}) {
    const b = builder("seatBlock"), w = length / 2, d = depth / 2;
    b.box("castStone", -w, w, 0, height, -d, d, 1, "z+z-");
    for (const sg of [1, -1]) b.sign(labels.seat(text), [0, height / 2, sg * d], length, height, sg > 0 ? 0 : Math.PI);
    b.box("castStone", -w + 0.05, w - 0.05, height, height + 0.02, -d + 0.05, d - 0.05);
    return b.done();
  }
  function pavers({ width = 20, depth = 12, paver = 0.6, bandEvery = 6, bandWidth = 0.9, bands = "x" } = {}) {
    const b = builder("pavers"), t = paverTex(paver, bandEvery, bandWidth, bands);
    const m = paverMats[t.tex.uuid] || (paverMats[t.tex.uuid] = std({ name: "rle-pavers", map: t.tex }));
    b.box(m, -width / 2, width / 2, 0, 0.05, -depth / 2, depth / 2, t.span, "y-");
    return b.done();
  }
  const paverMats = {};

  // ======== trees (cab-ride.js's plantTrees() crowns, with more lobes) ========
  const crownCache = {};
  const crownShape = (shape, detail) => {
    const key = `${shape}|${detail}`; if (crownCache[key]) return crownCache[key];
    const lobes = [[0, 0, 0, 0.74], [0.52, 0.1, 0.2, 0.52], [-0.46, 0.06, -0.3, 0.55], [0.1, 0.4, -0.38, 0.5], [-0.18, 0.36, 0.46, 0.5],
      [0.36, -0.18, -0.42, 0.44], [-0.42, -0.14, 0.34, 0.44], [0.02, 0.62, 0.04, 0.46]]
      .slice(0, 6 + (shape % 3)).map(([x, y, z, r], k) => [x + (hash(shape * 7 + k) - 0.5) * 0.2, y, z + (hash(shape * 7 + k + 0.5) - 0.5) * 0.2, r]);
    const pos = [], colr = [], nrm = [];
    for (const [cx, cy, cz, r] of lobes) {
      const g = new THREE.IcosahedronGeometry(r, r > 0.6 ? detail : Math.min(detail, 1)), a = g.attributes.position;   // only the main lobe at full detail
      for (let i = 0; i < a.count; i++) {
        const x = a.getX(i), y = a.getY(i), z = a.getZ(i), n = 1 + (hash(shape + x * 13.1 + y * 7.7 + z * 3.3) - 0.5) * 0.28;
        const px = cx + x * n, py = cy + y * n * 0.9, pz = cz + z * n;
        pos.push(px, py, pz);
        const l = Math.hypot(x, y, z) || 1; nrm.push(x / l, y / l, z / l);       // smooth: each lobe shades as a ball, not facets
        const sh = (0.55 + 0.45 * Math.min(1, Math.max(0, (py + 0.6) / 1.3)) * (0.75 + 0.25 * l / r)) * (0.86 + 0.14 * hash(x * 5.1 + z * 3.7 + shape));
        colr.push(sh, sh, sh);
      }
      g.dispose();
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("color", new THREE.Float32BufferAttribute(colr, 3));
    g.setAttribute("normal", new THREE.Float32BufferAttribute(nrm, 3));
    return (crownCache[key] = g);
  };
  const leafMats = P.leaves.map((c, i) => new THREE.MeshStandardMaterial({ name: `rle-leaves${i}`, color: col(c), vertexColors: true, roughness: 1 }));
  const trunkMat = new THREE.MeshStandardMaterial({ name: "rle-trunk", color: col(P.trunk), roughness: 1 });
  const trunkGeo = new THREE.CylinderGeometry(0.12, 0.22, 1, 6, 1, true);      // open: the ground and the crown hide its ends
  function tree({ height = 9, crown = 3, seed: sd = 1, detail = 2 } = {}) {
    const g = new THREE.Group(); g.name = "tree";
    const h = height * (0.92 + hash(sd * 3.3) * 0.16), r = crown * (0.9 + hash(sd * 5.1) * 0.2);
    const trunk = new THREE.Mesh(trunkGeo, trunkMat); trunk.scale.set(1 + r * 0.04, h * 0.55, 1 + r * 0.04); trunk.position.y = h * 0.275; g.add(trunk);
    for (const k of [0, 1, 2]) {                                       // three limbs into the crown
      const a = k * 2.1 + sd, limb = new THREE.Mesh(trunkGeo, trunkMat);
      limb.scale.set(0.5, r * 0.8, 0.5); limb.position.set(Math.cos(a) * r * 0.2, h * 0.55 + r * 0.25, Math.sin(a) * r * 0.2);
      limb.rotation.set(Math.sin(a) * 0.5, 0, -Math.cos(a) * 0.5); g.add(limb);
    }
    const c = new THREE.Mesh(crownShape(1 + Math.floor(hash(sd * 1.7) * 3), detail), leafMats[Math.floor(hash(sd * 9.7) * leafMats.length)]);
    c.name = "crown"; c.position.y = h - r * 0.8; c.rotation.y = hash(sd) * 6.28; c.scale.set(r * 1.15, r * 0.95, r * 1.15);
    g.add(c);
    return g;
  }
  function trees(spots, { merge = true } = {}) {   // merged: the trunks in one mesh, the crowns in one per leaf colour
    const g = new THREE.Group(); g.name = "trees";
    spots.forEach((s, i) => { const t = tree({ height: s.height, crown: s.crown, seed: s.seed ?? i + 1, detail: s.detail ?? 2 }); t.position.set(s.x, s.y ?? 0, s.z); g.add(t); });
    return merge ? bake(g, "trees") : g;
  }

  // ======== people (people.js) ========
  // people.js models its figures for close-ups (about 7,000 triangles each). The stations see them from 10 m and more, so
  // the kit hands people.js a THREE whose round geometries take about half the segments (same shapes, about 1,300
  // triangles a person). rleKit({ peopleDetail: "full" }) gives people.js the real THREE.
  const lowTHREE = (() => {
    const L = { ...THREE }, h = (n, lo, hi) => Math.max(lo, Math.min(hi, Math.round(n * 0.5)));
    L.SphereGeometry = class extends THREE.SphereGeometry { constructor(r, w = 32, v = 16, ...a) { super(r, h(w, 5, 7), h(v, 3, 5), ...a); } };
    L.CylinderGeometry = class extends THREE.CylinderGeometry { constructor(rt, rb, ht, rs = 32, hs = 1, ...a) { super(rt, rb, ht, h(rs, 5, 6), hs, ...a); } };
    L.CapsuleGeometry = class extends THREE.CapsuleGeometry { constructor(r, l, cs = 4, rs = 8, ...a) { super(r, l, 1, h(rs, 6, 6), ...a); } };
    L.TorusGeometry = class extends THREE.TorusGeometry { constructor(r, t, rs = 12, ts = 48, ...a) { super(r, t, 3, h(ts, 6, 10), ...a); } };
    L.LatheGeometry = class extends THREE.LatheGeometry { constructor(pts, seg = 12, ...a) { super(pts, h(seg, 6, 8), ...a); } };
    L.ExtrudeGeometry = class extends THREE.ExtrudeGeometry { constructor(sh, o = {}) { super(sh, { ...o, bevelSegments: 1, curveSegments: 1 }); } };
    return L;
  })();
  let PK = null;
  const pk = () => PK || (PK = peopleKit({ THREE: peopleDetail === "full" ? THREE : lowTHREE }));
  function person({ kind, seed: sd = 1, walking = false } = {}) {
    const p = pk(), g = walking ? p.walker(sd) : kind ? p.person(kind, sd) : p.crowd(sd);
    return peopleDetail === "full" ? g : simplerBits(g);
  }
  // 2026-12-31 (Steven: about 10% fewer triangles in rle-michigan): a person's parts under 6 cm (eyes, brows, ears, buttons, wrists) keep
  // their place, size and colour with fewer faces: a small ball is an octahedron shaded round (8 triangles, was 30), a small
  // rounded box a plain one (12, was 60)
  let BITS = null;
  function simplerBits(g) {
    if (!BITS) { const o = new THREE.BufferGeometry(), v = [1, 0, 0, -1, 0, 0, 0, 1, 0, 0, -1, 0, 0, 0, 1, 0, 0, -1];
      o.setAttribute("position", new THREE.BufferAttribute(new Float32Array(v.map((n) => n * 1.12)), 3)); o.setAttribute("normal", new THREE.BufferAttribute(new Float32Array(v), 3));   // 1.12: a ball's area, seen from any side
      o.setIndex([0, 2, 4, 2, 1, 4, 1, 3, 4, 3, 0, 4, 2, 0, 5, 1, 2, 5, 3, 1, 5, 0, 3, 5]); BITS = { ball: o, box: new THREE.BoxGeometry(1, 1, 1) }; }
    g.updateMatrixWorld(true); const sc = new THREE.Vector3(), sz = new THREE.Vector3();
    g.traverse((m) => { if (!m.isMesh) return;
      const q = m.geometry, bit = q.type === "SphereGeometry" ? BITS.ball : q.type === "ExtrudeGeometry" ? BITS.box : null; if (!bit) return;
      if (!q.boundingBox) q.computeBoundingBox(); q.boundingBox.getSize(sz).multiply(m.getWorldScale(sc));
      if (Math.max(sz.x, sz.y, sz.z) < 0.06) m.geometry = bit; });
    return g;
  }
  function crowd({ n = 12, width = 10, depth = 4, seed: sd = 1, walkers = 0.4, merge = true } = {}) {
    const g = new THREE.Group(); g.name = "crowd";
    for (let i = 0; i < n; i++) {
      const k = sd * 100 + i, f = person({ seed: k, walking: hash(k * 1.3) < walkers });
      f.position.set((hash(k * 2.1) - 0.5) * width, 0, (hash(k * 3.7) - 0.5) * depth); f.rotation.y = hash(k * 5.3) * Math.PI * 2;
      g.add(f);
    }
    if (!merge) return g;
    const out = new THREE.Group(); out.name = "crowd";               // merged: one mesh, coloured by vertex, one material
    g.updateMatrixWorld(true); const parts = []; g.traverse((o) => o.isMesh && parts.push(o));
    mergeColoured(parts, new THREE.Matrix4(), "crowd").forEach((m) => out.add(m));
    return out;
  }

  // ======== a 40-foot CTA bus ========
  /*
   * 360-page patch (2026-12-04, Steven: "the bus should be refined"): a New Flyer Xcelsior XD40 in CTA's white, read from
   * the 40-foot buses CTA runs. The front is raked (the windscreen leans back 14 cm over its height, a black mask wraps
   * round onto the sides) with the destination sign above it and a folded bike rack on the bumper; dark tinted windows in a
   * band with black pillars; two doors on the curb side, glazed full height; the blue-over-red stripes broken at the doors;
   * wheels seen in black wheel arches; mirrors on arms ahead of the front corners; the air-conditioning pod at the rear of
   * the roof; the engine's louvres, a small window and the tail lights at the back. Assumed: the sizes of every part.
   */
  function bus({ route = "103", dest = "103rd ST", number = "7900" } = {}) {
    const b = builder("bus"), { length: L, width: W, height: H } = D.bus, l = L / 2, w = W / 2, y0 = 0.32;
    const F = l - 0.32;                                                                      // where the raked front cap begins
    // the body: white, its roof's edges rounded, the skirt tucked in a little below the stripes
    const sec = [[-w + 0.05, y0], [w - 0.05, y0], [w, 0.6], [w, H - 0.25], [w - 0.12, H - 0.08], [w - 0.3, H], [-w + 0.3, H], [-w + 0.12, H - 0.08], [-w, H - 0.25], [-w, 0.6]];
    b.prismX("busWhite", -l, F, sec, 1, true);
    // the front cap, drawn in side profile (x, y) and carried across the bus: bumper, raked windscreen, sign header
    const cap = new THREE.Shape([[F, y0], [l, y0], [l, 1.05], [l - 0.14, 2.5], [l - 0.2, H - 0.12], [F, H]].map(([x, y]) => new THREE.Vector2(x, y)));
    b.geo("busWhite", new THREE.ExtrudeGeometry(cap, { depth: W - 0.06, bevelEnabled: false }), [0, 0, -w + 0.03]);
    const slope = (y) => l - 0.14 * (y - 1.05) / 1.45;                                       // the windscreen's face, x at height y
    for (const [ya, yb] of [[1.1, 2.46]]) b.quad("busGlass", [slope(ya) + 0.025, ya, -w + 0.1], [slope(ya) + 0.025, ya, w - 0.1], [slope(yb) + 0.025, yb, w - 0.1], [slope(yb) + 0.025, yb, -w + 0.1]);
    b.box("black", l - 0.035, l + 0.004, 1.05, 1.12, -w + 0.06, w - 0.06);                  // the windscreen's lower frame
    // the black mask wrapping round onto each side of the cap, and the driver's and door's front windows behind it
    for (const sg of [-1, 1]) {
      const z = sg * (w + 0.022);
      b.quad("busGlass", [F - 0.9, 1.15, z], [slope(1.15) - 0.03, 1.15, z], [slope(2.45) - 0.03, 2.45, z], [F - 0.9, 2.45, z]);
    }
    // the destination sign in a black header, above the windscreen
    b.box("black", l - 0.22, l - 0.12, 2.56, H - 0.14, -w + 0.12, w - 0.12);
    b.sign(labels.busFront(route, dest), [l - 0.095, 2.78, 0], W - 0.5, 0.26, Math.PI / 2);
    // bumper, headlights (paired, low at the corners), the folded bike rack
    b.box("black", l - 0.04, l + 0.07, 0.26, 0.56, -w + 0.02, w - 0.02);
    for (const sg of [-1, 1]) for (const dz of [0, 0.24]) b.box("headlight", l, l + 0.02, 0.66, 0.8, sg * (w - 0.22 - dz) - 0.09, sg * (w - 0.22 - dz) + 0.09);
    b.box("darkSteel", l + 0.07, l + 0.12, 0.5, 1.0, -0.62, 0.62);
    for (const zz of [-0.55, 0, 0.55]) b.box("stainless", l + 0.12, l + 0.2, 0.52, 0.98, zz - 0.03, zz + 0.03);
    b.box("stainless", l + 0.12, l + 0.22, 0.92, 0.98, -0.62, 0.62);
    // the side windows: dark glass in a band, black pillars; on the curb side (+z) broken by the two doors
    const doors = [[F - 1.25, F - 0.1], [-0.65, 0.6]];
    const runs = (sg) => {
      const r = [], cuts = sg > 0 ? doors : [];
      let x = -l + 0.45;
      for (const [d0, d1] of [...cuts, [F - 0.9, F - 0.9]].sort((p, q) => p[0] - q[0])) { if (d0 - x > 0.3) r.push([x, d0 - 0.08]); x = Math.max(x, d1 + 0.08); }
      return r;
    };
    for (const sg of [-1, 1]) {
      const z = sg * (w + 0.006);
      for (const [x0, x1] of runs(sg)) {
        b.box("black", x0 - 0.04, x1 + 0.04, 1.24, 2.5, z - 0.02, z + 0.018);
        b.box("busGlass", x0, x1, 1.3, 2.44, z - 0.043, z + 0.043);
        for (let x = x0 + 1.4; x < x1 - 0.3; x += 1.4) b.box("black", x - 0.05, x + 0.05, 1.33, 2.41, z - 0.066, z + 0.066);
      }
      // the stripes, blue over red, broken at the doors
      for (const [x0, x1] of sg > 0 ? [[-l + 0.15, doors[1][0] - 0.05], [doors[1][1] + 0.05, doors[0][0] - 0.05], [doors[0][1] + 0.05, l - 0.05]] : [[-l + 0.15, l - 0.05]]) {
        b.box("busBlue", x0, x1, 1.0, 1.12, z - 0.02, z + 0.018);
        b.box("busRed", x0, x1, 0.88, 0.98, z - 0.02, z + 0.018);
      }
    }
    // the doors on the curb side: two leaves each, glazed nearly full height, in stainless frames
    for (const [xa, xb] of doors) {
      const z = w + 0.012, xm = (xa + xb) / 2;
      b.box("stainless", xa, xb, 0.36, 2.52, z - 0.03, z + 0.012);
      for (const [p, q] of [[xa + 0.06, xm - 0.03], [xm + 0.03, xb - 0.06]]) b.box("busGlass", p, q, 0.5, 2.42, z - 0.01, z + 0.036);
      b.box("black", xm - 0.02, xm + 0.02, 0.38, 2.48, z - 0.01, z + 0.06);
    }
    b.sign(labels.number(number), [-l + 2.2, 2.75, w + 0.026], 0.7, 0.26);
    // the wheels, seen in black arches; their tyres and hubs drawn on the side and as short cylinders underneath
    for (const x of [l - 2.4, -l + 3.4]) for (const sg of [-1, 1]) {
      const z = sg * (w + 0.024);
      b.geo("black", new THREE.CircleGeometry(0.64, 24, 0, Math.PI), [x, 0.5, z]);
      b.box("black", x - 0.64, x + 0.64, y0 + 0.02, 0.5, z - 0.03, z);
      b.geo("rubber", new THREE.CircleGeometry(0.5, 24), [x, 0.5, z + sg * 0.022]);
      b.geo("hub", new THREE.CircleGeometry(0.29, 20), [x, 0.5, z + sg * 0.044]);
      b.geo("darkSteel", new THREE.CircleGeometry(0.08, 12), [x, 0.5, z + sg * 0.066]);
      b.geo("rubber", new THREE.CylinderGeometry(0.5, 0.5, 0.3, 18), [x, 0.5, sg * (w - 0.17)], [Math.PI / 2, 0, 0]);
    }
    // mirrors: an arm from each front corner forward and out, a tall black head at its end
    for (const sg of [-1, 1]) {
      b.rod("black", [F + 0.1, 2.55, sg * (w - 0.05)], [l + 0.22, 2.62, sg * (w + 0.22)], 0.025);
      b.box("black", l + 0.17, l + 0.27, 2.05, 2.62, sg * (w + 0.2) - 0.08, sg * (w + 0.2) + 0.08);
    }
    // the roof: the air-conditioning pod toward the rear, rounded, and two escape hatches ahead of it
    b.prismX("busWhite", -l + 0.6, -l + 3.6, [[-0.98, H], [0.98, H], [0.92, H + 0.24], [0.76, H + 0.32], [-0.76, H + 0.32], [-0.92, H + 0.24]], 1, true);
    for (const x of [0.6, 2.8]) b.box("darkSteel", x - 0.45, x + 0.45, H, H + 0.04, -0.4, 0.4);
    // the back: the engine's louvres, a small window, the tail lights, the bumper
    b.box("busGlass", -l - 0.024, -l + 0.02, 1.9, 2.45, -w + 0.35, w - 0.35);
    for (let y = 0.62; y < 1.5; y += 0.11) b.box("black", -l - 0.024, -l + 0.02, y, y + 0.05, -0.85, 0.85);
    for (const sg of [-1, 1]) b.box("tail", -l - 0.03, -l, 0.6, 1.2, sg * (w - 0.17) - 0.1, sg * (w - 0.17) + 0.1);
    b.box("black", -l - 0.06, -l + 0.02, 0.26, 0.52, -w + 0.02, w - 0.02);
    return b.done();
  }

  // ======== a CTA 7000-series railcar ========
  function railcar({ number = "7001", route = "Red Line", dest = "95th / 130th", cab = "+x" } = {}) {
    const b = builder("railcar"), { length: L, width: W, height: H, floor: F } = D.car, l = L / 2, w = W / 2, yb = 0.95;
    const sec = [[-w + 0.08, yb], [w - 0.08, yb], [w, 1.3], [w, H - 0.45], [w - 0.18, H - 0.15], [w - 0.5, H], [-w + 0.5, H], [-w + 0.18, H - 0.15], [-w, H - 0.45], [-w, 1.3]];
    b.prismX("stainless", -l + 0.05, l - 0.05, sec, 1, false);
    for (const sg of [-1, 1]) {
      const z = sg * (w + 0.004);
      b.box("black", -l + 0.3, l - 0.3, F + 0.85, F + 1.75, z - 0.02, z + 0.02);             // the black window band
      b.box("ctaRed", -l + 0.3, l - 0.3, F + 0.62, F + 0.7, z - 0.02, z + 0.02);             // red and blue stripes
      b.box("busBlue", -l + 0.3, l - 0.3, F + 0.52, F + 0.6, z - 0.02, z + 0.02);
      for (const xd of [-L / 4, L / 4]) {                                                     // two double doors a side
        b.box("stainless", xd - 0.68, xd + 0.68, F, F + 1.95, z - sg * 0.02, z + sg * 0.042);
        b.box("glassPlain", xd - 0.6, xd - 0.06, F + 1.0, F + 1.75, z + sg * 0.03, z + sg * 0.064);
        b.box("glassPlain", xd + 0.06, xd + 0.6, F + 1.0, F + 1.75, z + sg * 0.03, z + sg * 0.064);
        b.box("black", xd - 0.015, xd + 0.015, F, F + 1.95, z + sg * 0.03, z + sg * 0.086);
      }
      b.sign(labels.number(number, "#c4c8cb"), [l - 1.2, F + 0.3, z + sg * 0.022], 0.6, 0.22, sg > 0 ? 0 : Math.PI);
    }
    const end = (x, isCab) => {
      const s = Math.sign(x);
      b.quad(isCab ? "black" : "stainless", [x, yb, -w + 0.08], [x, yb, w - 0.08], [x, H - 0.1, w - 0.4], [x, H - 0.1, -w + 0.4]);
      if (isCab) {
        b.box("glassPlain", x - 0.01 * s, x + 0.022 * s, F + 0.95, F + 1.85, -w + 0.25, w - 0.25);
        b.sign(labels.trainFront(route, dest), [x + 0.025 * s, F + 2.1, 0], 1.3, 0.32, s > 0 ? Math.PI / 2 : -Math.PI / 2);
        for (const sg of [-1, 1]) b.box("headlight", x, x + 0.04 * s, F + 0.25, F + 0.4, sg * 0.95 - 0.12, sg * 0.95 + 0.12);
        b.box("ctaRed", x - 0.02 * s, x + 0.024 * s, F + 0.6, F + 0.7, -w + 0.1, w - 0.1);
      } else b.box("darkSteel", x - 0.01 * s, x + 0.024 * s, F, F + 2.0, -0.45, 0.45);           // the end door
    };
    end(l - 0.05, cab === "+x" || cab === "both"); end(-l + 0.05, cab === "-x" || cab === "both");
    b.box("darkSteel", -l + 2.8, l - 2.8, 0.55, yb + 0.03, -w + 0.3, w - 0.3);                           // underfloor equipment
    for (const xt of [-l + 2.3, l - 2.3]) {                                                    // trucks
      b.box("darkSteel", xt - 1.3, xt + 1.3, 0.3, 0.72, -1.05, 1.05);
      for (const dx of [-0.95, 0.95]) for (const sg of [-1, 1]) b.geo("darkSteel", new THREE.CylinderGeometry(0.36, 0.36, 0.12, 10), [xt + dx, 0.36, sg * 0.75], [Math.PI / 2, 0, 0]);
    }
    for (const x of [-l, l]) b.box("darkSteel", x - Math.sign(x) * 0.05, x + Math.sign(x) * 0.25, 0.75, 0.95, -0.15, 0.15);   // couplers
    return b.done();
  }
  function train({ cars = 8, number = 7001, route = "Red Line", dest = "95th / 130th" } = {}) {
    const g = new THREE.Group(); g.name = `train-${cars}`;
    const pitch = D.car.length + 0.3, x0 = -((cars - 1) * pitch) / 2;
    for (let i = 0; i < cars; i++) {
      const c = railcar({ number: String(number + i), route, dest, cab: cars === 1 ? "both" : i === cars - 1 ? "+x" : i === 0 ? "-x" : "none" });
      c.position.x = x0 + i * pitch; g.add(c);
    }
    return g;
  }

  // ======== finish: "fine" (December 22, 2026; 103rd and 111th) ========
  // The same parts, in the same places and sizes, drawn closer to CTA's renderings. rleKit({ finish: "fine" }) swaps these in
  // for the builders of the same names; without it every builder is as it was. What each one adds is in
  // this file's header. Repeated pieces are InstancedMesh (builder's inst()), which bake() keeps and groups.
  const fineKit = () => {
    // ---- textures ----
    const grain = (x, w, h, n, a, k, r = 1.5) => { for (let i = 0; i < n; i++) { const v = hash(k + i * 0.37); x.fillStyle = v < 0.5 ? `rgba(0,0,0,${a})` : `rgba(255,255,255,${a})`; x.fillRect(hash(k + i * 1.31) * w, hash(k + i * 2.17) * h, r, r); } };
    const blotch = (x, w, h, n, a, k, R = 40) => { for (let i = 0; i < n; i++) { const cx = hash(k + i * 1.9) * w, cy = hash(k + i * 3.3) * h, r = R * (0.4 + hash(k + i * 5.7)), c = hash(k + i * 7.1) < 0.5 ? "0,0,0" : "255,255,255";
      for (const ox of [-w, 0, w]) for (const oy of [-h, 0, h]) { if (cx + ox + r < 0 || cx + ox - r > w || cy + oy + r < 0 || cy + oy - r > h) continue; const g = x.createRadialGradient(cx + ox, cy + oy, 0, cx + ox, cy + oy, r); g.addColorStop(0, `rgba(${c},${a})`); g.addColorStop(1, `rgba(${c},0)`); x.fillStyle = g; x.fillRect(cx + ox - r, cy + oy - r, 2 * r, 2 * r); } } };
    const rgb = (hex) => { const n = parseInt(hex.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
    // 0.45 m of perforated red metal: 12 x 12 staggered holes, drawn as low alpha, so far off the mipmaps settle on one even,
    // see-through red (no alphaTest: nothing to sparkle)
    const perfC = cv(256, 256, (x, w, h) => {
      const im = x.createImageData(w, h), [r, g, b] = rgb(P.towerRed), p = w / 12;
      for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
        const row = Math.floor(j / p), dx = ((i + (row % 2) * p / 2) % p) - p / 2, dy = (j % p) - p / 2, e = Math.max(0, Math.min(1, (Math.hypot(dx, dy) - p * 0.27) / 2.5));
        const k = (j * w + i) * 4; im.data[k] = r; im.data[k + 1] = g; im.data[k + 2] = b; im.data[k + 3] = 255 * (0.2 + 0.7 * e);
      }
      x.putImageData(im, 0, 0);
    });
    const redC = cv(512, 512, (x, w, h) => {              // 4.8 m: 1.2 x 2.4 m panels, folded seams with a lit and a shaded edge
      x.fillStyle = P.towerRed; x.fillRect(0, 0, w, h);
      for (let i = 0; i < 4; i++) for (let j = 0; j < 2; j++) { x.fillStyle = `rgba(${hash(i * 3 + j) < 0.5 ? "0,0,0" : "255,120,90"},${0.02 + 0.05 * hash(i * 5 + j * 11)})`; x.fillRect(i * 128, j * 256, 128, 256); }
      for (let i = 0; i < w; i += 128) { x.fillStyle = "rgba(70,0,0,0.6)"; x.fillRect(i, 0, 4, h); x.fillStyle = "rgba(255,150,130,0.35)"; x.fillRect(i + 4, 0, 2, h); }
      for (let i = 64; i < w; i += 128) { x.fillStyle = "rgba(70,0,0,0.16)"; x.fillRect(i, 0, 2, h); }
      for (let j = 0; j < h; j += 256) { x.fillStyle = "rgba(70,0,0,0.6)"; x.fillRect(0, j, w, 4); }
    });
    const brickC = (base) => cv(512, 512, (x, w, h) => {  // 2 m: 28 fine courses of long bricks, raked joints
      x.fillStyle = shade(base, -0.34); x.fillRect(0, 0, w, h); const ch = h / 28, bw = w / 7;
      for (let r = 0; r < 28; r++) for (let c = 0; c < 8; c++) {
        const v = hash(r * 7 + (c % 7) * 1.7), x0 = (c + (r % 2) * 0.5) * bw - bw * (r % 2 ? 1 : 0);
        x.fillStyle = shade(base, (v - 0.5) * 0.3); x.fillRect(x0 + 1.5, r * ch + 2, bw - 3, ch - 4);
        x.fillStyle = "rgba(255,255,255,0.07)"; x.fillRect(x0 + 1.5, r * ch + 2, bw - 3, 2);
      }
      grain(x, w, h, 5000, 0.05, 41);
    });
    const concC = cv(512, 512, (x, w, h) => {             // 3 m of formed concrete: soft clouding, a form joint each way, tie holes
      x.fillStyle = "#cfccc5"; x.fillRect(0, 0, w, h); blotch(x, w, h, 26, 0.035, 51, 110); grain(x, w, h, 5000, 0.035, 53);
      x.fillStyle = "rgba(70,66,60,0.3)"; x.fillRect(0, 0, w, 2); x.fillRect(0, 0, 2, h);
      x.fillStyle = "rgba(60,56,50,0.35)"; for (const i of [128, 384]) for (const j of [128, 384]) { x.beginPath(); x.arc(i, j, 4, 0, 7); x.fill(); }
    });
    const colC = cv(1024, 512, (x, w, h) => {             // a round column, once round and its whole height: lifts, two seams, rain streaks from the cap
      x.fillStyle = "#cfccc5"; x.fillRect(0, 0, w, h); blotch(x, w, h, 40, 0.035, 61, 120); grain(x, w, h, 7000, 0.03, 63);
      for (let i = 0; i < 46; i++) { const sx = hash(i * 2.3 + 65) * w, L = h * (0.12 + 0.5 * hash(i * 3.1 + 66)), ww = 4 + 16 * hash(i * 4.7 + 67), g = x.createLinearGradient(0, 0, 0, L); g.addColorStop(0, `rgba(92,84,72,${0.05 + 0.12 * hash(i * 1.3 + 68)})`); g.addColorStop(1, "rgba(92,84,72,0)"); x.fillStyle = g; x.fillRect(sx, 0, ww, L); }
      x.fillStyle = "rgba(70,66,60,0.32)"; for (const j of [0.34, 0.67]) x.fillRect(0, h * j, w, 2); for (const i of [0.25, 0.75]) x.fillRect(w * i, 0, 2, h);
      const g = x.createLinearGradient(0, h, 0, h * 0.9); g.addColorStop(0, "rgba(80,74,64,0.22)"); g.addColorStop(1, "rgba(80,74,64,0)"); x.fillStyle = g; x.fillRect(0, h * 0.9, w, h * 0.1);
    });
    const railC = cv(256, 256, (x, w, h) => {             // 1 m of white picket railing panel: nine flat pickets in a frame
      x.fillStyle = "rgba(240,241,239,0.04)"; x.fillRect(0, 0, w, h); x.fillStyle = "#eef0ee";
      for (let i = 0; i < 9; i++) x.fillRect((i + 0.5) * w / 9 - 5, 0, 10, h); x.fillRect(0, 0, w, 12); x.fillRect(0, h - 22, w, 14);
    });
    const tacC = cv(128, 128, (x, w, h) => {              // 0.6 m: the renderings' blue tactile strip
      x.fillStyle = "#3f93cf"; x.fillRect(0, 0, w, h);
      for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) { const cx = 8 + i * 16, cy = 8 + j * 16; x.fillStyle = "rgba(0,30,60,0.35)"; x.beginPath(); x.arc(cx + 1, cy + 1, 4.6, 0, 7); x.fill(); x.fillStyle = "#79bde8"; x.beginPath(); x.arc(cx, cy, 4, 0, 7); x.fill(); }
    });
    // foliage, four cells of one picture: top left a spray of leaves and top right a tuft of plain blades (both neutral, tinted
    // by vertex colour); bottom left a feather-reed grass in flower, bottom right a fern-like perennial, in their own greens
    const leafC = cv(512, 512, (x) => {
      const cell = (cx, cy, base, f) => { x.save(); x.beginPath(); x.rect(cx, cy, 256, 256); x.clip(); x.translate(cx, cy); x.fillStyle = base; x.fillRect(0, 0, 256, 256); f(); x.restore(); };
      cell(0, 0, "rgba(170,180,150,0.03)", () => {
        for (let i = 0; i < 420; i++) { const a = hash(i * 1.7 + 71) * 6.283, r = Math.sqrt(hash(i * 2.9 + 72)) * 108 * (0.82 + 0.18 * Math.sin(a * 5 + 1)), v = 95 + 150 * (i / 420) * (0.7 + 0.3 * hash(i * 3.7 + 73));
          x.save(); x.translate(128 + Math.cos(a) * r, 128 + Math.sin(a) * r); x.rotate(hash(i * 4.1 + 74) * 6.283); x.fillStyle = `rgb(${v * 0.96},${v},${v * 0.86})`; x.beginPath(); x.ellipse(0, 0, 9, 4.4, 0, 0, 7); x.fill(); x.restore(); } });
      const blades = (n, k, top, colour, plume) => { for (let i = 0; i < n; i++) { const u = hash(i * 1.9 + k) - 0.5, L = top * (0.6 + 0.4 * hash(i * 2.7 + k)), x0 = 128 + u * 70, x1 = 128 + u * 235, y1 = 254 - L, xm = 128 + u * 110; x.strokeStyle = colour(i / n, hash(i * 3.3 + k)); x.lineWidth = 2.6; x.beginPath(); x.moveTo(x0, 256); x.quadraticCurveTo(xm, 256 - L * 0.7, x1, y1); x.stroke();
        if (plume && i % 4 === 0) { x.save(); x.translate(128 + u * 170, 256 - top * (0.86 + 0.1 * hash(i + k))); x.rotate(u * 0.7); x.fillStyle = ["#cdb58a", "#b89a6c", "#dcc9a2"][i % 3]; x.beginPath(); x.ellipse(0, 0, 4.6, 24, 0, 0, 7); x.fill(); x.restore(); } } };
      cell(256, 0, "rgba(170,180,140,0.03)", () => blades(130, 201, 238, (t, h) => { const v = 120 + 120 * t * (0.6 + 0.4 * h); return `rgb(${v * 0.95},${v},${v * 0.8})`; }));
      cell(0, 256, "rgba(120,120,70,0.03)", () => blades(130, 301, 224, (t, h) => { const v = 0.6 + 0.6 * t * (0.6 + 0.4 * h); return `rgb(${112 * v},${124 * v},${62 * v})`; }, true));
      cell(256, 256, "rgba(90,120,60,0.03)", () => { for (let i = 0; i < 240; i++) { const a = -Math.PI / 2 + (hash(i * 1.7 + 401) - 0.5) * 2.7, r = 235 * Math.sqrt(hash(i * 2.3 + 402)), v = 0.55 + 0.6 * (i / 240); x.save(); x.translate(128 + Math.cos(a) * r * 0.52, 250 + Math.sin(a) * r * 0.86); x.rotate(a + (hash(i * 3.1) - 0.5) * 1.8); x.fillStyle = `rgb(${84 * v},${122 * v},${54 * v})`; x.beginPath(); x.ellipse(0, 0, 14, 4.2, 0, 0, 7); x.fill(); x.restore(); } });
    });
    const bedC = cv(256, 256, (x, w, h) => {              // 3 m of a planted bed's floor: dark mulch, mostly hidden by low leaves
      x.fillStyle = "#5d5540"; x.fillRect(0, 0, w, h); const cs = ["#5f6a40", "#6a7448", "#665c44", "#55603a", "#544a38"];
      for (let i = 0; i < 5000; i++) { x.fillStyle = cs[Math.floor(hash(i * 1.1 + 81) * 5)]; x.beginPath(); x.ellipse(hash(i * 2.3 + 82) * w, hash(i * 3.1 + 83) * h, 3, 1.4, hash(i) * 6.28, 0, 7); x.fill(); }
    });
    const lobbyC = cv(512, 256, (x, w, h) => {            // the lobby's back wall, lit: warm panels, a darker doorway and base
      const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#fff0c9"); g.addColorStop(1, "#d9bd8a"); x.fillStyle = g; x.fillRect(0, 0, w, h);
      x.fillStyle = "rgba(120,90,50,0.35)"; for (let i = 0; i < w; i += 64) x.fillRect(i, 0, 2, h); x.fillRect(0, h * 0.42, w, 2);
      x.fillStyle = "#7d6a52"; x.fillRect(0, h - 20, w, 20); x.fillStyle = "#6b7178"; x.fillRect(70, h * 0.3, 80, h * 0.7); x.fillRect(330, h * 0.3, 110, h * 0.7); x.fillStyle = "#c9d3d6"; x.fillRect(78, h * 0.36, 30, h * 0.5); x.fillRect(112, h * 0.36, 30, h * 0.5);
    });
    const asphC = cv(512, 512, (x, w, h) => { x.fillStyle = "#6c6c6e"; x.fillRect(0, 0, w, h); blotch(x, w, h, 30, 0.02, 91, 90); grain(x, w, h, 14000, 0.05, 93); });
    const walkC = cv(512, 512, (x, w, h) => {             // 6 m of sidewalk: 1.5 m squares, tooled joints, slight differences
      x.fillStyle = "#c9c6bf"; x.fillRect(0, 0, w, h);
      for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { x.fillStyle = `rgba(${hash(i * 4 + j + 95) < 0.5 ? "0,0,0" : "255,255,255"},${0.05 * hash(i * 7 + j * 3)})`; x.fillRect(i * 128, j * 128, 128, 128); }
      grain(x, w, h, 6000, 0.035, 97); x.fillStyle = "rgba(90,86,78,0.45)"; for (let i = 0; i < w; i += 128) { x.fillRect(i, 0, 2, h); x.fillRect(0, i, w, 2); }
    });
    const seamC = cv(256, 64, (x, w, h) => { x.fillStyle = "#93a3b4"; x.fillRect(0, 0, w, h); blotch(x, w, h, 10, 0.03, 99, 50); });

    // ---- materials: the shared names restyled, plus a few new ones ----
    const restyle = (k, c, o = {}) => { M[k].map = tex(c); M[k].color.set(0xffffff); Object.assign(M[k], o); M[k].needsUpdate = true; };
    restyle("red", redC); restyle("redMesh", perfC, { transparent: true, alphaTest: 0, depthWrite: false });
    restyle("railing", railC, { alphaTest: 0, depthWrite: false }); restyle("tactile", tacC); restyle("asphalt", asphC); restyle("roof", seamC, { metalness: 0.1, roughness: 0.6 });
    M.stainless.metalness = 0.25; M.stainless.roughness = 0.5; M.girder.emissive.set("#3d3b37"); M.rail.metalness = 0.3; M.railHead.metalness = 0.4; M.concreteDark.color.set("#aeaba3");
    const add = (k, o) => { M[k] = std(o); M[k].name = `rle-${k}`; };
    add("formed", { map: tex(concC), emissive: col("#1c1b19") }); add("column", { map: tex(colC) }); add("under", { color: col("#aeaca6"), emissive: col("#262522"), roughness: 0.8 });
    add("walk", { map: tex(walkC) }); add("bed", { map: tex(bedC), roughness: 1 }); add("pipe", { color: col("#8d8070"), roughness: 0.55, metalness: 0.2 });
    add("tactileLine", { color: col("#e3ad2c") }); add("lobby", { map: tex(lobbyC), emissive: col("#a88850"), roughness: 0.9 });
    add("leaf", { map: tex(leafC, false), emissive: col("#39431f"), alphaTest: 0.4, vertexColors: true, roughness: 1 }); M.leaf.emissiveMap = M.leaf.map; add("plant", { vertexColors: true, roughness: 1 });
    M.face = M.concreteDark; M.tie2 = M.wood;
    const bricks = {}, fineBrick = (b) => { const hex = { dark: "#6a615b", brown: "#6b5f57", red: P.brickRed }[b] || b; return bricks[hex] || (bricks[hex] = std({ name: `rle-brick-${hex}`, map: tex(brickC(hex)) })); };

    // ---- instanced shapes ----
    const UB = new THREE.BoxGeometry(1, 1, 1), I4 = new THREE.Object3D();
    const m4 = (p, s = [1, 1, 1], r = [0, 0, 0]) => { I4.position.set(...p); I4.rotation.set(...r); I4.scale.set(...s); I4.updateMatrix(); return I4.matrix.clone(); };
    const ibox = (b, k, x0, x1, y0, y1, z0, z1, r) => b.inst(k, UB, m4([(x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2], [Math.abs(x1 - x0), Math.abs(y1 - y0), Math.abs(z1 - z0)], r));
    const strut = (b, k, p, q, t = 0.08, w = t) => {      // a square bar from p to q
      const d = [q[0] - p[0], q[1] - p[1], q[2] - p[2]], L = Math.hypot(...d), Q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(1, 0, 0), new THREE.Vector3(...d).normalize());
      b.inst(k, UB, new THREE.Matrix4().compose(new THREE.Vector3((p[0] + q[0]) / 2, (p[1] + q[1]) / 2, (p[2] + q[2]) / 2), Q, new THREE.Vector3(L, t, w)));
    };
    // a bar following a slope in x-y, z0..z1 wide, from ya (its foot) to ya + h at each end: a parallelepiped with vertical ends
    const slope = (b, k, x0, y0, x1, y1, h, z0, z1, tile = 1) => {
      const a = [x0, y0], c = [x1, y1], v = (p, dy, z) => [p[0], p[1] + dy, z]; if (z0 > z1) [z0, z1] = [z1, z0];
      b.quad(k, v(a, 0, z1), v(c, 0, z1), v(c, h, z1), v(a, h, z1), tile); b.quad(k, v(c, 0, z0), v(a, 0, z0), v(a, h, z0), v(c, h, z0), tile);
      b.quad(k, v(a, h, z1), v(c, h, z1), v(c, h, z0), v(a, h, z0), tile); b.quad(k, v(a, 0, z0), v(c, 0, z0), v(c, 0, z1), v(a, 0, z1), tile);
      b.quad(k, v(a, 0, z0), v(a, 0, z1), v(a, h, z1), v(a, h, z0), tile); b.quad(k, v(c, 0, z1), v(c, 0, z0), v(c, h, z0), v(c, h, z1), tile);
    };
    const geoOf = (pos, nor, colr, uv) => { const g = new THREE.BufferGeometry(); for (const [k, a, n] of [["position", pos, 3], ["normal", nor, 3], ["color", colr, 3], ["uv", uv, 2]]) if (a) g.setAttribute(k, new THREE.Float32BufferAttribute(a, n)); g.computeBoundingSphere(); return g; };
    const card = (o, c, n, size, turn, tint, up) => {     // a leaf spray facing n at c; `up`: the normal it's lit with
      const N = new THREE.Vector3(...n).normalize(), A = new THREE.Vector3(Math.cos(turn), Math.sin(turn), 0).applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), N)), Bv = N.clone().cross(A), h = size / 2;
      const v = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([s, t]) => [c[0] + (A.x * s + Bv.x * t) * h, c[1] + (A.y * s + Bv.y * t) * h, c[2] + (A.z * s + Bv.z * t) * h]), U = [[0.005, 0.505], [0.495, 0.505], [0.495, 0.995], [0.005, 0.995]];
      for (const i of [0, 1, 2, 0, 2, 3]) { o.p.push(...v[i]); o.n.push(...up); o.u.push(...U[i]); o.c.push(...tint); }
    };
    // a tree: a crown of leaf clusters (each a dark core under sprays of leaves), a tapering trunk and limbs reaching into it.
    // Unit size: the crown's radius is 1 about its own centre; the wood's height is 1 from the ground to that centre
    const crownGeos = [0, 1, 2].map((sh) => {
      const o = { p: [], n: [], u: [], c: [] }, core = { p: [], n: [], c: [] }, hh = (k) => hash(sh * 57 + k + 900), N = 13;
      for (let k = 0; k < N; k++) {
        const t = (k + 0.5) / N, y = 0.86 - 1.42 * t, R = Math.sqrt(Math.max(0, 1 - (y * 0.95) ** 2)) * (0.62 + 0.14 * hh(k)), a = k * 2.399 + hh(k + 20) * 0.7, r = 0.42 + 0.14 * hh(k + 40), cx = Math.cos(a) * R, cz = Math.sin(a) * R, cy = y * 0.72, tone = 0.8 + 0.3 * hh(k + 60);
        const g = new THREE.IcosahedronGeometry(r * 0.86, 0), q = g.attributes.position;
        for (let i = 0; i < q.count; i++) { const px = q.getX(i), py = q.getY(i), pz = q.getZ(i), f = 0.3 * tone * (0.8 + 0.35 * (cy + py)); core.p.push(cx + px, cy + py, cz + pz); const l = Math.hypot(px, py, pz); core.n.push(px / l, py / l, pz / l); core.c.push(f * 0.5, f * 0.7, f * 0.32); }
        g.dispose();
        for (let j = 0; j < 13; j++) {                    // sprays over the cluster's outer side
          const u = 1 - 1.55 * ((j + 0.5) / 13), b = j * 2.399 + k, s = Math.sqrt(1 - u * u); let d = [Math.cos(b) * s + cx * 0.55, u + cy * 0.5 + 0.1, Math.sin(b) * s + cz * 0.55]; const l = Math.hypot(...d); d = d.map((v) => v / l);
          const c = [cx + d[0] * r * 0.92, cy + d[1] * r * 0.88, cz + d[2] * r * 0.92], w = Math.hypot(c[0], c[1] + 0.5, c[2]), lit = tone * (0.6 + 0.4 * Math.min(1, Math.max(0, (c[1] + 0.6) / 1.2))) * (0.88 + 0.24 * hh(k * 13 + j + 100));
          card(o, c, [d[0] + (hh(j + k * 3) - 0.5) * 0.7, d[1] + (hh(j + k * 5 + 9) - 0.5) * 0.7, d[2] + (hh(j + k * 7 + 5) - 0.5) * 0.7], 0.62 + 0.16 * hh(j * 3 + k), hh(j * 7 + k) * 6.28, [lit * 0.46, lit * 0.62, lit * 0.27], [c[0] / w, (c[1] + 0.5) / w, c[2] / w]);
        }
      }
      return [geoOf(o.p, o.n, o.c, o.u), geoOf(core.p, core.n, core.c, null)];
    });
    const woodGeo = (() => {
      const o = { p: [], n: [], c: [] }, tube = (a, b, ra, rb, seg = 6) => { const d = new THREE.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]), L = d.length(), g = new THREE.CylinderGeometry(rb, ra, L, seg, 1, true).toNonIndexed(); g.applyMatrix4(new THREE.Matrix4().compose(new THREE.Vector3((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2), new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()), new THREE.Vector3(1, 1, 1)));
        for (let i = 0; i < g.attributes.position.count; i++) { o.p.push(g.attributes.position.getX(i), g.attributes.position.getY(i), g.attributes.position.getZ(i)); o.n.push(g.attributes.normal.getX(i), g.attributes.normal.getY(i), g.attributes.normal.getZ(i)); o.c.push(0.13, 0.1, 0.075); } g.dispose(); };
      tube([0, 0, 0], [0.01, 0.1, 0], 0.05, 0.034, 7); tube([0.01, 0.1, 0], [0.02, 0.62, 0.01], 0.034, 0.024, 7); tube([0.02, 0.62, 0.01], [0, 1.1, 0], 0.024, 0.01, 5);
      for (let k = 0; k < 5; k++) { const a = k * 2.4 + 0.4, y = 0.5 + k * 0.06; tube([0.015, y, 0], [Math.cos(a) * 0.24, y + 0.3, Math.sin(a) * 0.24], 0.015, 0.006, 4); }
      return geoOf(o.p, o.n, o.c, null);
    })();
    const treeTints = [[1, 1, 1], [0.88, 0.95, 0.9], [1.1, 1.06, 0.9], [0.94, 1.03, 0.98]].map((c) => new THREE.Color(...c));
    const plantTree = (b, { x = 0, y = 0, z = 0, height = 9, crown = 3, seed: sd = 1 }) => {
      const h = height * (0.92 + hash(sd * 3.3) * 0.16), r = crown * (0.92 + hash(sd * 5.1) * 0.2), hr = r * 1.02, yc = h - hr * 0.95, [cg, kg] = crownGeos[Math.floor(hash(sd * 1.7) * 3)], tint = treeTints[Math.floor(hash(sd * 9.7) * 4)];
      const m = m4([x, y + yc, z], [r, hr, r * (0.92 + 0.16 * hash(sd * 7.3))], [0, hash(sd) * 6.28, 0]);
      b.inst("leaf", cg, m, tint); b.inst("plant", kg, m, tint); b.inst("plant", woodGeo, m4([x, y, z], [r * 1.3, yc, r * 1.3], [0, sd * 1.3, 0]));
    };
    const fTree = (o = {}) => { const b = builder("tree"); plantTree(b, o); return b.done(); };
    const fTrees = (spots) => { const b = builder("trees"); spots.forEach((s, i) => plantTree(b, { ...s, seed: s.seed ?? i + 1 })); return b.done(); };

    // ---- planting: feather-reed and switch grasses, perennials, planted in drifts ----
    // a tuft: cards of fine blades leaning out all round a middle, so it's full from the side and from above. cell: which of the
    // foliage picture's cells; lean: how far the tips stand out
    const tuftGeo = (cell, n, lean, w, tint) => {
      const o = { p: [], n: [], u: [], c: [] }, [cu, cvv] = [(cell % 2) * 0.5, cell < 2 ? 0.5 : 0], U = [[cu + 0.01, cvv + 0.004], [cu + 0.49, cvv + 0.004], [cu + 0.49, cvv + 0.495], [cu + 0.01, cvv + 0.495]];
      for (let i = 0; i < n; i++) { const a = i * 6.283 / n + 0.3 * hash(i + cell), out = lean * (i % 2 ? 1 : 0.45), c = Math.cos(a), s = Math.sin(a), h = 1 - out * 0.35, v = [[-s * -w / 2 + c * 0.04, 0, c * -w / 2 + s * 0.04], [-s * w / 2 + c * 0.04, 0, c * w / 2 + s * 0.04], [-s * w / 2 + c * out, h, c * w / 2 + s * out], [-s * -w / 2 + c * out, h, c * -w / 2 + s * out]];
        for (const k of [0, 1, 2, 0, 2, 3]) { const f = k > 1 ? 1 : 0.55; o.p.push(...v[k]); o.n.push(c * 0.9, 0.42, s * 0.9); o.u.push(...U[k]); o.c.push(tint[0] * f, tint[1] * f, tint[2] * f); } }
      return geoOf(o.p, o.n, o.c, o.u);
    };
    const moundGeo = (sd) => { const o = { p: [], n: [], u: [], c: [] }; for (let i = 0; i < 7; i++) { const a = i * 1.047, top = i === 6, d = top ? [0, 1, 0] : [Math.cos(a) * 0.75, 0.75, Math.sin(a) * 0.75], t = 0.75 + 0.25 * hash(sd + i); card(o, top ? [0, 0.5, 0] : [Math.cos(a) * 0.26, 0.3, Math.sin(a) * 0.26], d, 0.8, i * 1.3, [t * 0.42, t * 0.6, t * 0.26], [d[0] * 0.5, 1, d[2] * 0.5]); } return geoOf(o.p, o.n, o.c, o.u); };
    const bloomGeo = (() => { const o = { p: [], n: [], c: [] }; for (let i = 0; i < 9; i++) { const a = i * 2.399, r = 0.36 * Math.sqrt((i + 0.4) / 9), x = Math.cos(a) * r, z = Math.sin(a) * r, y = 0.62 - r * 0.45 + 0.06 * hash(i + 5), s = 0.034; for (const [p, q, t] of [[[-s * 1.2, 0, -s], [0, 0.015, s * 1.4], [s * 1.2, 0, -s]]]) for (const v of [p, q, t]) { o.p.push(x + v[0], y + v[1], z + v[2]); o.n.push(0, 1, 0); o.c.push(1, 1, 1); } } return geoOf(o.p, o.n, o.c, null); })();
    const reed = tuftGeo(2, 7, 0.42, 0.85, [1.1, 1.1, 1.05]), blue = tuftGeo(1, 7, 0.6, 1, [0.36, 0.5, 0.36]), gold = tuftGeo(1, 7, 0.55, 0.9, [0.6, 0.6, 0.25]), fern = tuftGeo(3, 6, 0.6, 1, [1, 1, 1]), mounds = [moundGeo(1), fern];
    const blooms = ["#f0c22e", "#a487c9", "#f3efe2", "#d98ba6"].map(col);
    // plants over a rectangle x0..x1, z0..z1 of the builder's frame, their feet at y; n: plants per square metre
    const plantBed = (b, x0, x1, z0, z1, y, sd, n = 1.6, size = 1) => {
      const W = x1 - x0, H = z1 - z0, count = Math.round(W * H * n), K = Math.max(3, Math.round(W * H / 7)), cen = Array.from({ length: K }, (_, i) => [hash(sd * 3.1 + i * 1.7) * W, hash(sd * 5.3 + i * 2.9) * H, Math.floor(hash(sd * 7.7 + i * 4.1) * 6)]);
      const cols = Math.max(1, Math.round(Math.sqrt(count * W / H))), rows = Math.max(1, Math.round(count / cols));
      for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) {
        const k = sd * 131 + i * 17.3 + j * 5.9, u = (i + 0.15 + 0.7 * hash(k)) / cols * W, v = (j + 0.15 + 0.7 * hash(k + 0.7)) / rows * H; let best = 1e9, sp = 0; for (const [cu, cvv, s] of cen) { const d = (cu - u) ** 2 + (cvv - v) ** 2; if (d < best) { best = d; sp = s; } }
        const s = size * (0.8 + 0.45 * hash(k + 1.9)), t = 0.85 + 0.3 * hash(k + 2.7), tint = new THREE.Color(t, t, t * 0.95), p = [x0 + u, y, z0 + v], r = [0, hash(k + 3.1) * 6.28, 0];
        if (sp < 3) b.inst("leaf", [reed, blue, gold][sp], m4(p, [s * 1.1, s * [1.3, 0.7, 0.85][sp], s * 1.1], r), tint);
        else { b.inst("leaf", mounds[i % 2], m4(p, [s * 1.1, s * 0.85, s * 1.1], r), tint); if (hash(k + 4.4) < 0.6) b.inst("plant", bloomGeo, m4([p[0], y + 0.04, p[2]], [s * 1.1, s * 0.95, s * 1.1], r), blooms[(sp - 3 + Math.floor(sd)) % 4]); }
      }
    };
    const fPlanter = ({ width = 6, depth = 2.4, curb = 0.45, seed: sd = 1, density = 1 } = {}) => {
      const b = builder("planter"), w = width / 2, d = depth / 2, t = 0.2;
      // (a curb under 0.2 m is a flush bed, as at 111th: no frame, the plants spilling a little over its edges)
      if (curb < 0.2) { plantBed(b, -w, w, -d, d, 0, sd, 3.2 * density, 1.25); return b.done(); }
      b.box("formed", -w, w, -0.02, curb, -d, -d + t, 3, "y-"); b.box("formed", -w, w, -0.02, curb, d - t, d, 3, "y-");
      b.box("formed", -w, -w + t, -0.02, curb, -d + t, d - t, 3, "y-z+z-"); b.box("formed", w - t, w, -0.02, curb, -d + t, d - t, 3, "y-z+z-");
      b.box("bed", -w + t, w - t, 0, curb - 0.06, -d + t, d - t, 3, "y-x+x-z+z-");
      plantBed(b, -w + t + 0.15, w - t - 0.15, -d + t + 0.15, d - t - 0.15, curb - 0.07, sd, 2.9 * density, 1);
      return b.done();
    };
    // boulders: rough, flat-faced stones, [{ x, z, r, seed }]
    const rockGeos = [1, 2, 3].map((s) => { const g = new THREE.IcosahedronGeometry(1, 1), a = g.attributes.position; for (let i = 0; i < a.count; i++) { const x = a.getX(i), y = a.getY(i), z = a.getZ(i), f = 0.84 + 0.3 * hash(Math.round(x * 50) * 1.3 + Math.round(y * 50) * 2.1 + Math.round(z * 50) * 3.7 + s * 9); a.setXYZ(i, x * f, Math.max(-0.5, Math.min(0.72, y * f)), z * f); } g.computeVertexNormals(); return g; });
    const boulders = (list) => { const b = builder("boulders"); list.forEach(({ x, y = 0, z, r = 0.6, seed: s = 1 }) => { const t = 0.85 + 0.25 * hash(s * 3.3); b.inst("under", rockGeos[Math.floor(hash(s) * 3)], m4([x, y + r * 0.28, z], [r * 1.3, r * 0.85, r], [0, s * 1.7, 0]), new THREE.Color(t, t * 0.99, t * 0.97)); }); return b.done(); };

    // ---- the structure ----
    const fGuideway = (o = {}) => {
      const { length = 40, depth = D.girderDepth, width = D.girderWidth, soffitWidth = D.soffitWidth, parapets = [true, true], parapetHeight = D.parapetHeight, brackets = true } = o;
      const g = guideway(o), b = builder("guideway"), x0 = -length / 2, x1 = length / 2, W = width / 2, s = soffitWidth / 2, t = Math.min(W - 0.6, s + 0.7), wide = width > 12;
      const n = Math.max(1, Math.round(length / (wide ? 3.05 : 4))), dx = length / n, zo = W - (wide ? 0.53 : 0.12), yo = wide ? -1.0 : -0.42;
      if (brackets && zo - t > 0.4) for (let i = 0; i < n; i++) {
        const x = x0 + (i + 0.5) * dx;                    // steel outriggers under the wings, square to the line
        for (const sg of [-1, 1]) { b.prismX("under", x - 0.05, x + 0.05, [[sg * (t - 0.1), -0.6], [sg * zo, -0.3], [sg * zo, yo], [sg * (t - 0.28), wide ? -1.45 : -1.0]], 1);
          if (wide) { strut(b, "under", [x, -0.72, sg * (t + 0.05)], [x + (i < n - 1 ? dx : 0.3), -0.72, sg * zo], 0.07); strut(b, "under", [x, -0.8, sg * zo], [x + (i < n - 1 ? dx : 0.3), -0.8, sg * (t + 0.05)], 0.07); } }
      }
      if (wide) for (const sg of [-1, 1]) {               // a cable tray hung under the outriggers, on hangers
        const z = sg * (t + 0.75), y = -1.42; for (const dz of [-0.2, 0.2]) b.box("darkSteel", x0, x1, y, y + 0.09, z + dz - 0.015, z + dz + 0.015, 1, "x+x-");
        for (let x = x0 + 0.6; x < x1; x += 1.8) ibox(b, "darkSteel", x - 0.02, x + 0.02, y + 0.02, y + 0.05, z - 0.18, z + 0.18);
        for (let i = 0; i < n; i++) { const x = x0 + (i + 0.5) * dx; ibox(b, "darkSteel", x - 0.02, x + 0.02, y, -0.55, z - 0.24, z - 0.2); }
      }
      // scored lines along the fascia: the parapets', and the station deck's edge beams with their panel joints
      parapets.forEach((on, i) => { const sg = i ? 1 : -1; if (on) for (const y of [0.24, 0.5, 0.76]) b.box("under", x0, x1, y, y + 0.03, sg * (W - 0.05), sg * (W + 0.022), 1, `x+x-${sg > 0 ? "z-" : "z+"}`); });
      if (wide) for (const sg of [-1, 1]) { b.box("under", x0, x1, -0.62, -0.58, sg * (W - 0.05), sg * (W + 0.022), 1, "x+x-"); for (let i = 0; i <= n; i += 2) { const x = Math.max(x0 + 0.03, Math.min(x1 - 0.03, x0 + i * dx)); ibox(b, "under", x - 0.02, x + 0.02, -1.1, -0.34, sg * (W - 0.05), sg * (W + 0.024)); } }
      const extra = b.done(); [...extra.children].forEach((c) => g.add(c)); return g;
    };
    // a rainwater pipe from under the deck, in along the pier's cap, bending down the column to a shoe at its foot
    const downpipe = (b, pts, r = 0.1) => { for (let i = 1; i < pts.length; i++) b.rod("pipe", pts[i - 1], pts[i], r, 6); for (let i = 1; i < pts.length - 1; i++) b.geo("pipe", new THREE.SphereGeometry(r * 1.12, 6, 4), pts[i]); };
    const fPier = (o = {}) => {
      const g = pier(o), h = o.height ?? D.pierHeight, r = o.radius ?? (o.style === "crossbeam" ? 1.22 : D.columnRadius), b = builder("pier");
      g.traverse((m) => { if (m.isMesh && m.material === M.concrete) m.material = M.formed; });
      const collar = (y, x, z) => { b.box("pipe", x - 0.05, x + 0.14, y, y + 0.07, z - 0.16, z + 0.16); };
      if (o.style === "crossbeam") {
        const depth = o.depth ?? D.girderDepth, dw = o.deckWidth ?? (o.carryWidth ? o.carryWidth + 0.5 : D.carryWidth + 0.5), yT = Math.max(h, h + depth - (dw > 12 ? D.edgeBeam : 0.36) - 0.06), root = Math.min(o.capDepth ?? 2.4, yT - 1.5), tipD = Math.min(o.band ?? o.tipDepth ?? 0.9, root), c0 = yT - root, hw = Math.max((o.carryWidth ?? dw - 0.5) / 2, r + 1), hx = Math.max(o.capLength ?? 2.7, 2 * r + 0.2) / 2;
        // the column's flared head: an eight-sided collar opening from the round shaft up into the crossbeam (VIS02, VIS04)
        const ring = (ax, az, c) => [[ax, -(az - c)], [ax, az - c], [ax - c, az], [-(ax - c), az], [-ax, az - c], [-ax, -(az - c)], [-(ax - c), -az], [ax - c, -az]], q = r + 0.03, lo = ring(q, q, q * 0.586), hi = ring(hx - 0.03, r + 1.05, 0.5), ya = c0 - 0.95, yb = c0 + 0.32;
        for (let i = 0; i < 8; i++) { const j = (i + 1) % 8; b.quad("formed", [lo[j][0], ya, lo[j][1]], [lo[i][0], ya, lo[i][1]], [hi[i][0], yb, hi[i][1]], [hi[j][0], yb, hi[j][1]], 3); b.quad("formed", [lo[j][0], ya - 0.12, lo[j][1]], [lo[i][0], ya - 0.12, lo[i][1]], [lo[i][0], ya, lo[i][1]], [lo[j][0], ya, lo[j][1]], 3); }
        // the arms' faces: a raised border round a sunk panel, both sides (VIS02)
        const low = (z) => yT - tipD - (root - tipD) * Math.max(0, (hw - Math.abs(z)) / (hw - r - 0.05)), zA = r + 1.35, zB = hw - 0.3;
        for (const sx of [-1, 1]) for (const sz of [-1, 1]) { const xo = sx * (hx + 0.045), xi = sx * (hx - 0.03), bar = (za, ya0, ya1, zb, yb0, yb1) => { const f = (z, y, x) => [x, y, sz * z]; for (const [p, q1, u, v] of [[f(za, ya0, xo), f(zb, yb0, xo), f(zb, yb1, xo), f(za, ya1, xo)], [f(za, ya0, xi), f(zb, yb0, xi), f(zb, yb0, xo), f(za, ya0, xo)], [f(za, ya1, xi), f(zb, yb1, xi), f(zb, yb1, xo), f(za, ya1, xo)]]) b.quad("formed", p, q1, u, v, 3); };
          bar(zA, yT - 0.2, yT - 0.03, zB, yT - 0.2, yT - 0.03); bar(zA, low(zA) + 0.05, low(zA) + 0.23, zB, low(zB) + 0.05, low(zB) + 0.23); bar(zB - 0.16, low(zB) + 0.26, yT - 0.23, zB, low(zB) + 0.26, yT - 0.23); bar(zA, low(zA) + 0.26, yT - 0.23, zA + 0.16, low(zA + 0.16) + 0.26, yT - 0.23); }
        const px = r + 0.16, pz = 0.55;                   // its pipe: out of the deck beside the spine, down the arm's face and the shaft
        downpipe(b, [[hx + 0.17, yT + 0.25, 3.3], [hx + 0.17, yT - 0.55, 3.0], [hx + 0.17, c0 + 0.45, pz + 0.5], [px, ya - 0.35, pz], [px, 0.45, pz], [px + 0.22, 0.12, pz]]);
        for (const y of [ya - 0.6, (ya - 0.6) / 2 + 0.3, 0.7]) collar(y, px - 0.06, pz);
        // the shaft, drawn again just outside the plain one with its own once-round texture
        b.geo("column", new THREE.CylinderGeometry(r + 0.022, r + 0.022, ya + 0.02, 32, 1, true), [0, (ya + 0.02) / 2 - 0.01, 0]);
      } else {
        const cd = Math.min(o.capDepth ?? D.capDepth, h - 1), top = h - cd - 0.7, px = r + 0.14;
        b.geo("column", new THREE.CylinderGeometry(r + 0.022, r + 0.022, top, 32, 1, true), [0, top / 2, 0]);
        downpipe(b, [[1.98, h - 0.5, 0.9], [1.98, h - 1.1, 0.85], [px, top + 0.05, 0.4], [px, 0.45, 0.4], [px + 0.22, 0.12, 0.4]], 0.09); for (const y of [top - 0.5, 0.7]) collar(y, px - 0.05, 0.4);
      }
      const extra = b.done(); [...extra.children].forEach((c) => g.add(c)); return g;
    };

    // ---- platforms and canopies ----
    const fPlatform = ({ kind = "side", length = D.platformLength, width, tor = D.tor, height = D.platformHeight, base = 0, tactile = D.tactileWidth, railing = true, screens = [], benches, bins, signs: signXs, name = "103rd", signHeight = 2.6, grid = null } = {}) => {
      const b = builder(`platform-${kind}`), x0 = -length / 2, x1 = length / 2, top = tor + height, side = kind === "side", RH = D.railingHeight;
      width = width ?? (side ? D.sidePlatformWidth : D.islandPlatformWidth); const [z0, z1] = side ? [0, width] : [-width / 2, width / 2];
      b.box("platform", x0, x1, top - 0.25, top, z0, z1, 4); b.box("concreteDark", x0 + 0.2, x1 - 0.2, base - 0.02, top - 0.24, z0 + 0.35, z1 - 0.3, 4, "y+y-");
      for (const [ze, d] of side ? [[z0, 1]] : [[z0, 1], [z1, -1]]) {     // the edge: a white nosing, the blue tactile strip, a white line behind it (VIS01, 111th VIS02)
        b.box("white", x0 + 0.03, x1 - 0.03, top - 0.2, top + 0.024, ze - d * 0.025, ze + d * 0.1, 1, "y-"); b.box("tactile", x0 + 0.03, x1 - 0.03, top - 0.02, top + 0.026, ze + d * 0.1, ze + d * (0.1 + tactile), 0.6, "y-"); b.box("white", x0 + 0.03, x1 - 0.03, top - 0.02, top + 0.024, ze + d * (0.1 + tactile), ze + d * (0.24 + tactile), 1, "y-");
      }
      if (railing) {                                      // picket panels between posts, a top rail and a kick plate; every third bay a solid panel
        const rails = []; if (side) rails.push([[x0, z1 - 0.06], [x1, z1 - 0.06]]); rails.push([[x0 + 0.06, z0 + 0.1], [x0 + 0.06, z1 - 0.1]], [[x1 - 0.06, z0 + 0.1], [x1 - 0.06, z1 - 0.1]]);
        for (const [[ax, az], [bx, bz]] of rails) {
          const L = Math.hypot(bx - ax, bz - az), nx = (bx - ax) / L, nz = (bz - az) / L, n = Math.max(1, Math.round(L / 2.4)), st = L / n, P3 = (s, y) => [ax + nx * s, top + y, az + nz * s];
          strut(b, "steel", P3(0, RH), P3(L, RH), 0.07, 0.09); strut(b, "steel", P3(0, 0.07), P3(L, 0.07), 0.06, 0.05);
          for (let i = 0; i <= n; i++) { const p = P3(i * st, 0); ibox(b, "steel", p[0] - 0.04, p[0] + 0.04, top - 0.06, top + RH + 0.06, p[2] - 0.045, p[2] + 0.045);
            if (i < n) { const a = P3(i * st + 0.05, 0.1), c = P3((i + 1) * st - 0.05, 0.1), w = st - 0.1; if (n > 6 && i % 4 === 2) strut(b, "steel", P3(i * st + 0.12, 0.55), P3((i + 1) * st - 0.12, 0.55), 0.78, 0.025); else b.quad("railing", a, c, [c[0], top + RH - 0.03, c[2]], [a[0], top + RH - 0.03, a[2]], 1, [[0, 0], [w, 0], [w, 1], [0, 1]]); } }
        }
      }
      const zs = side ? z1 - 0.32 : 0;                    // windbreaks: glass in white frames with short returns and a glazed hood; inside, a bench
      for (const [a, c] of screens) for (let xa = a; xa < c - 2; xa += 9) {
        const xb = Math.min(c, xa + 6), n = Math.max(1, Math.round((xb - xa) / 1.5)), st = (xb - xa) / n, zi = zs - 1.15;
        b.box("windscreen", xa, xb, top + 0.15, top + 2.35, zs - 0.012, zs + 0.012);
        for (let i = 0; i <= n; i++) { const x = xa + i * st; ibox(b, "steel", x - 0.035, x + 0.035, top - 0.03, top + 2.45, zs - 0.04, zs + 0.04); }
        for (const x of side ? [xa, xb] : []) { b.box("windscreen", x - 0.012, x + 0.012, top + 0.15, top + 2.35, zi, zs - 0.05); ibox(b, "steel", x - 0.035, x + 0.035, top - 0.03, top + 2.45, zi - 0.07, zi); ibox(b, "steel", x - 0.03, x + 0.03, top + 2.35, top + 2.42, zi, zs - 0.04); }
        ibox(b, "steel", xa - 0.06, xb + 0.06, top + 2.44, top + 2.5, side ? zi - 0.12 : zs - 0.08, zs + 0.08); ibox(b, "steel", xa, xb, top + 0.09, top + 0.15, zs - 0.03, zs + 0.03);
      }
      const step = (n, off) => Array.from({ length: n }, (_, i) => x0 + (i + off) * (length / n)), nb = Math.max(1, Math.round(length / 30)), zb = side ? z1 - 0.95 : 0;
      for (const x of benches ?? step(nb, 0.5)) { if (side) addBench(b, x, top, zb, 1.8, 1); else { addBench(b, x, top, -0.45, 1.8, 1); addBench(b, x, top, 0.45, 1.8, 0); } }
      for (const x of bins ?? step(nb, 0.5).map((x) => x + 1.6)) addBin(b, x, top, side ? z1 - 0.62 : 0);
      for (const x of signXs ?? step(Math.max(2, Math.round(length / 35)), 0.5).map((x) => x + 5)) {
        const y = top + signHeight, z = side ? z1 - 0.62 : 0;
        ibox(b, "darkSteel", x - 1.23, x + 1.23, y - 0.03, y + 0.63, z - 0.03, z + 0.03); for (const s of [-1, 1]) b.sign(labels.platformSign(name, grid), [x, y + 0.3, z + s * 0.055], 2.4, 0.6, s > 0 ? 0 : Math.PI);
        if (side) for (const dx of [-1.0, 1.0]) ibox(b, "darkSteel", x + dx - 0.03, x + dx + 0.03, top - 0.02, y, z - 0.025, z + 0.025); else for (const dx of [-0.9, 0.9]) ibox(b, "darkSteel", x + dx - 0.015, x + dx + 0.015, y + 0.6, y + 1.8, z - 0.015, z + 0.015);
      }
      return b.done();
    };
    const fCanopy = ({ length = 100, kind = "single", width, z0, z1, columns, clear = D.canopyClear, bay = D.canopyBay, pitch = 0.3, screens = false } = {}) => {
      const b = builder(`canopy-${kind}`), x0 = -length / 2, x1 = length / 2, dbl = kind === "double";
      width = width ?? (dbl ? D.canopyDoubleWidth : D.sidePlatformWidth + 0.3); if (z0 === undefined) [z0, z1] = dbl ? [-width / 2, width / 2] : [-0.3, width - 0.3];
      columns = columns ?? (dbl ? [z0 + 0.6, z1 - 0.6] : [z1 - 0.5]);
      const y = (z) => clear + pitch * (z - z0) / (z1 - z0), th = 0.13, nb = Math.max(1, Math.round(length / bay)), bx = length / nb, beamD = dbl ? 0.75 : 0.46, ang = -Math.atan2(pitch, z1 - z0), zm = (z0 + z1) / 2, wr = Math.hypot(z1 - z0, pitch);
      b.quad("roof", [x0, y(z0) + th, z0], [x0, y(z1) + th, z1], [x1, y(z1) + th, z1], [x1, y(z0) + th, z0], 4); b.quad("soffit", [x0, y(z0), z0], [x1, y(z0), z0], [x1, y(z1), z1], [x0, y(z1), z1], 4);
      // a thin white edge all round; standing seams across the roof every 0.6 m
      for (const [z, s] of [[z0, -1], [z1, 1]]) b.box("white", x0 - 0.05, x1 + 0.05, y(z) - 0.03, y(z) + th + 0.03, z, z + s * 0.05);
      for (const [x, s] of [[x0, -1], [x1, 1]]) b.prismX("white", Math.min(x, x + s * 0.05), Math.max(x, x + s * 0.05), [[z0, y(z0) - 0.03], [z1, y(z1) - 0.03], [z1, y(z1) + th + 0.03], [z0, y(z0) + th + 0.03]]);
      const ns = Math.round(length / 0.62); for (let i = 1; i < ns; i++) b.inst("roof", UB, m4([x0 + i * length / ns, y(zm) + th + 0.012, zm], [0.03, 0.07, wr - 0.02], [ang, 0, 0]));
      // the gutter along the low edge, an open trough on straps, with a spout down each third column
      const gl = pitch >= 0 ? z0 : z1, gs = pitch >= 0 ? -1 : 1, gy = y(gl) - 0.05; b.box("steel", x0, x1, gy - 0.03, gy, gl + gs * 0.05, gl + gs * 0.2, 1, "x+x-"); b.box("steel", x0, x1, gy - 0.03, gy + 0.1, gl + gs * 0.2, gl + gs * 0.23, 1, "x+x-");
      for (let i = 0; i <= nb; i++) {                     // the frames: a slim column, its arm tapering out to the roof's edges, a bracket under it
        const x = Math.max(x0 + 0.12, Math.min(x1 - 0.12, x0 + i * bx)), pr = [[z0 + 0.04, y(z0) - 0.02], [z1 - 0.04, y(z1) - 0.02], [z1 - 0.04, y(z1) - 0.14]];
        if (dbl) pr.push([columns[1], y(columns[1]) - beamD], [columns[0], y(columns[0]) - beamD]); else pr.push([columns[0], y(columns[0]) - beamD]); pr.push([z0 + 0.04, y(z0) - 0.13]);
        b.prismX("steelUnder", x - 0.06, x + 0.06, pr);
        for (const z of columns) {
          for (const dx of [-0.11, 0.11]) ibox(b, "steel", x + dx - 0.015, x + dx + 0.015, -0.04, y(z) - 0.16, z - 0.1, z + 0.1); ibox(b, "steel", x - 0.1, x + 0.1, -0.04, y(z) - 0.2, z - 0.02, z + 0.02);   // a rolled H-section
          ibox(b, "steel", x - 0.2, x + 0.2, -0.02, 0.04, z - 0.2, z + 0.2); strut(b, "steel", [x, y(z) - 1.15, z - 0.12], [x, y(z - 1.1) - 0.36, z - 1.1], 0.07);
          if (i % 3 === 1) b.rod("steel", [x + 0.2, 0.02, z + 0.16], [x + 0.2, y(z) - 0.02, z + 0.16], 0.045, 6);
        }
      }
      for (const f of [0.18, 0.5, 0.82]) { const z = z0 + f * (z1 - z0); b.box("steelUnder", x0 + 0.06, x1 - 0.06, y(z) - 0.12, y(z) - 0.0, z - 0.04, z + 0.04, 1, "x+x-y+"); }
      for (const f of [0.34, 0.66]) { const z = z0 + f * (z1 - z0); for (let i = 0; i < nb; i++) for (const q of [0.28, 0.72]) { const x = x0 + (i + q) * bx; ibox(b, "lamp", x - 0.75, x + 0.75, y(z) - 0.08, y(z) - 0.03, z - 0.06, z + 0.06); } }
      if (screens) for (const z of columns) for (let i = 0; i < nb; i++) { const xa = x0 + i * bx + 0.2, xb = x0 + (i + 1) * bx - 0.2; b.box("windscreen", xa, xb, 0.15, 2.4, z - 0.012, z + 0.012); ibox(b, "steel", xa, xb, 2.4, 2.46, z - 0.03, z + 0.03); }
      return b.done();
    };

    // ---- the red parts ----
    const PERF = 0.45;                                     // metres a perforated tile covers
    const fTower = ({ width = D.towerWidth, depth = D.towerDepth, height = D.towerHeight, doors = [{ face: "+z", y: 0 }], glass = false } = {}) => {
      const b = builder("elevatorTower"), w = width / 2, d = depth / 2, H = height;
      b.box("red", -w, w, -0.02, H - 0.35, -d, d, 4.8, "y-y+"); b.box("concreteDark", -w + 0.2, w - 0.2, H - 0.5, H - 0.3, -d + 0.2, d - 0.2, 2, "y-");   // the roof, sunk behind a folded parapet
      for (const s of [-1, 1]) { b.box("redSolid", -w - 0.09, w + 0.09, H - 0.55, H, s * (d + 0.09), s * (d - 0.2)); b.box("redSolid", s * (w + 0.09), s * (w - 0.2), H - 0.55, H, -d + 0.2, d - 0.2, 1, "z+z-"); }
      ibox(b, "steel", -0.7, 0.5, H - 0.32, H + 0.35, -0.5, 0.5); ibox(b, "darkSteel", -0.5, 0.3, H + 0.34, H + 0.4, -0.34, 0.34);   // a vent on it
      for (const sx of [-1, 1]) for (const sz of [-1, 1]) ibox(b, "redDark", sx * w - 0.07, sx * w + 0.07, -0.02, H - 0.55, sz * d - 0.07, sz * d + 0.07);
      const fin = (len, put2) => { const n = Math.max(1, Math.round(len / 1.2)); for (let i = 1; i < n; i++) put2(-len / 2 + i * len / n); };   // standing seams between the panels
      fin(width, (x) => { for (const s of [-1, 1]) ibox(b, "redSolid", x - 0.02, x + 0.02, 0, H - 0.55, s * (d - 0.02), s * (d + 0.045)); }); fin(depth, (z) => { for (const s of [-1, 1]) ibox(b, "redSolid", s * (w - 0.02), s * (w + 0.045), 0, H - 0.55, z - 0.02, z + 0.02); });
      for (let y = 2.4; y < H - 1; y += 2.4) ibox(b, "redDark", -w - 0.024, w + 0.024, y - 0.015, y + 0.015, -d - 0.024, d + 0.024);
      if (glass) b.box("glassPlain", -0.45, 0.45, 2.8, H - 1.4, d - 0.02, d + 0.07);
      for (const { face = "+z", y = 0 } of doors) {      // a frame, two leaves with vision glass, a header
        const isZ = face.includes("z"), s = face[0] === "+" ? 1 : -1, at = (k, a0, a1, ya, yb, o0, o1) => isZ ? b.box(k, a0, a1, ya, yb, s * (d + o0), s * (d + o1)) : b.box(k, s * (w + o0), s * (w + o1), ya, yb, a0, a1);
        at("darkSteel", -0.72, 0.72, y, y + 2.45, -0.02, 0.07); at("stainless", -0.6, -0.012, y + 0.02, y + 2.3, 0.05, 0.095); at("stainless", 0.012, 0.6, y + 0.02, y + 2.3, 0.05, 0.095); for (const q of [-1, 1]) at("glassPlain", q * 0.3 - 0.17, q * 0.3 + 0.17, y + 0.9, y + 2.0, 0.09, 0.12); at("steel", -0.85, 0.85, y + 2.45, y + 2.52, -0.02, 0.5);
      }
      return b.done();
    };
    // the stairs: walls [-z, +z] says which side walls to draw (false where another enclosure stands against that side)
    const fStair = ({ kind = "stair", rise = D.platformDeck, run, width = D.stairWidth, height = 3.2, landingBottom = 2, landingTop = 3, legs = true, stringers = false, landings, landingLength = 1.8, walls = [true, true] } = {}) => {
      run = run ?? rise * 1.7; const b = builder(kind === "escalator" ? "escalatorEnclosure" : "stairEnclosure"), w = width / 2;
      let nl = kind === "stair" ? (landings ?? Math.max(0, Math.ceil(rise / 3.7) - 1)) : 0; while (nl > 0 && run - nl * landingLength < rise * 1.25) nl--;
      const fr = (run - nl * landingLength) / (nl + 1), fh = rise / (nl + 1), knots = [[0, 0]];
      for (let i = 0; i <= nl; i++) { const x = knots[knots.length - 1][0], y = i * fh; knots.push([x + fr, y + fh]); if (i < nl) knots.push([x + fr + landingLength, y + fh]); }
      const xa = -landingBottom, xb = run + landingTop, yAt = (x) => { if (x <= 0) return 0; if (x >= run) return rise; for (let i = 1; i < knots.length; i++) { const [p, q] = knots[i - 1], [r, s] = knots[i]; if (x <= r) return q + (s - q) * (x - p) / (r - p || 1); } return rise; };
      // the floor: landings, soffits, precast treads with a shadow under each nosing, handrails
      b.box("concrete", run, xb - 0.03, rise - 0.3, rise, -w + 0.03, w - 0.03, 2); b.box("concrete", xa, 0, -0.02, 0.09, -w + 0.03, w - 0.03, 2, "y-");
      for (let i = 1; i < knots.length; i++) { const [p, q] = knots[i - 1], [r, s] = knots[i]; b.quad("under", [p, q - 0.35, w - 0.03], [r, s - 0.35, w - 0.03], [r, s - 0.35, -w + 0.03], [p, q - 0.35, -w + 0.03], 2); if (s === q) b.box("concrete", p, r, q - 0.05, q, -w + 0.05, w - 0.05, 2, "y-"); }
      if (kind === "stair") {
        const n = Math.max(2, Math.round(fh / 0.178)), tr = fr / n, rr = fh / n;
        for (let f = 0; f <= nl; f++) { const fx = f * (fr + landingLength), fy = f * fh; for (let i = 0; i < n; i++) { ibox(b, "platform", fx + i * tr - 0.03, fx + (i + 1) * tr, fy + (i + 1) * rr - 0.06, fy + (i + 1) * rr, -w + 0.06, w - 0.06); b.quad("concreteDark", [fx + i * tr, fy + i * rr, -w + 0.06], [fx + i * tr, fy + i * rr, w - 0.06], [fx + i * tr, fy + (i + 1) * rr - 0.05, w - 0.06], [fx + i * tr, fy + (i + 1) * rr - 0.05, -w + 0.06]); } }
        for (const z of [-w + 0.14, 0, w - 0.14]) for (let i = 1; i < knots.length; i++) b.rod("stainless", [knots[i - 1][0], knots[i - 1][1] + 0.92, z], [knots[i][0], knots[i][1] + 0.92, z], 0.028);
      } else for (const zc of [-w / 2, w / 2]) {          // two escalators: dark steps, stainless skirts, glass balustrades, black handrails
        const uw = w - 0.2; b.quad("darkSteel", [-0.8, 0.12, zc + uw / 2 - 0.08], [run + 0.8, rise + 0.08, zc + uw / 2 - 0.08], [run + 0.8, rise + 0.08, zc - uw / 2 + 0.08], [-0.8, 0.12, zc - uw / 2 + 0.08]);
        for (let i = 0, n = Math.round(run / 0.8); i < n; i++) ibox(b, "stainless", (i + 0.5) * run / n - 0.03, (i + 0.5) * run / n + 0.03, yAt((i + 0.5) * run / n) + 0.1, yAt((i + 0.5) * run / n) + 0.17, zc - uw / 2 + 0.1, zc + uw / 2 - 0.1);
        for (const s of [-1, 1]) { const z = zc + s * uw / 2; b.quad("windscreen", [-0.8, 0.25, z], [run + 0.8, rise + 0.2, z], [run + 0.8, rise + 0.95, z], [-0.8, 0.95, z]); b.rod("black", [-1, 0.98, z], [run + 1, rise + 0.98, z], 0.05); slope(b, "stainless", -0.9, 0.02, run + 0.9, rise + 0.02, 0.24, z - 0.04, z + 0.04); }
      }
      // the enclosure. Perforated red panels, see-through, on a dark red frame inside; ribs outside at each panel's fold;
      // the panels turned in along the top and bottom edges
      const ys = (x) => yAt(x) + height, pts = [xa, ...knots.map(([x]) => x).filter((x) => x > xa + 0.05), xb], both = [-1, 1].filter((s) => walls[s < 0 ? 0 : 1]);
      for (let i = 0; i < pts.length - 1; i++) {
        const a = pts[i], c = pts[i + 1], L = Math.hypot(c - a, yAt(c) - yAt(a)), uv = (u, v) => [u / PERF, v / PERF]; if (c - a < 0.02) continue;
        for (const s of both) { b.quad("redMesh", [a, yAt(a), s * w], [c, yAt(c), s * w], [c, ys(c), s * w], [a, ys(a), s * w], 1, [uv(a, yAt(a)), uv(c, yAt(c)), uv(c, ys(c)), uv(a, ys(a))]);
          slope(b, "redSolid", a, ys(a) - 0.2, c, ys(c) - 0.2, 0.26, s * (w - 0.06), s * (w + 0.1)); slope(b, "redSolid", a, yAt(a) - 0.26, c, yAt(c) - 0.26, 0.36, s * (w - 0.025), s * (w + 0.1)); slope(b, "redDark", a, yAt(a) + height * 0.5, c, yAt(c) + height * 0.5, 0.09, s * (w - 0.14), s * (w - 0.05)); }
        b.quad("redMesh", [a, ys(a), -w], [c, ys(c), -w], [c, ys(c), w], [a, ys(a), w], 1, [uv(0, -w), uv(L, -w), uv(L, w), uv(0, w)]);
      }
      for (let x = xa + 0.4; x < xb - 0.1; x += 0.8) for (const s of both) ibox(b, "redSolid", x - 0.02, x + 0.02, yAt(x) + 0.08, ys(x) - 0.18, s * (w - 0.01), s * (w + 0.08));
      const nf = Math.max(1, Math.round((xb - xa) / 2.4)); for (let i = 0; i <= nf; i++) { const x = Math.max(xa + 0.06, Math.min(xb - 0.06, xa + i * (xb - xa) / nf)); for (const s of both) ibox(b, "redDark", x - 0.05, x + 0.05, yAt(x) - 0.05, ys(x) - 0.03, s * (w - 0.15), s * (w - 0.04)); ibox(b, "redDark", x - 0.05, x + 0.05, ys(x) - 0.14, ys(x) - 0.03, -w + 0.02, w - 0.02); }
      for (let x = xa + 0.8; x < xb - 0.2; x += 1.6) ibox(b, "redSolid", x - 0.025, x + 0.025, ys(x) - 0.01, ys(x) + 0.075, -w + 0.02, w - 0.02, [0, 0, Math.atan2(yAt(x + 0.1) - yAt(x - 0.1), 0.2)]);
      b.quad("redMesh", [xb, rise, -w], [xb, rise, w], [xb, ys(xb), w], [xb, ys(xb), -w], 1, [[0, 0], [2 * w / PERF, 0], [2 * w / PERF, height / PERF], [0, height / PERF]]); ibox(b, "redSolid", xb - 0.05, xb + 0.08, ys(xb) - 0.2, ys(xb) + 0.065, -w - 0.09, w + 0.09);
      const post = (x, y) => { for (const s of [-1, 1]) ibox(b, "redSolid", x - 0.15, x + 0.15, -0.02, y - 0.34, s * (w - 0.2) - 0.15, s * (w - 0.2) + 0.15); };
      if (legs) for (let x = run; x <= xb + 0.01; x += Math.max(1, landingTop)) post(Math.min(x, xb - 0.2), rise); if (legs && rise > 4) for (const f of [0.55, 0.8]) post(run * f, yAt(run * f));
      if (stringers) {                                    // the plate girders under both edges, with stiffeners and a bottom flange
        const sp = [...knots, [xb, rise]]; for (let i = 1; i < sp.length; i++) { const [p, q] = sp[i - 1], [r, s] = sp[i]; for (const sg of [-1, 1]) { slope(b, "redSolid", p, q - 1.25, r, s - 1.25, 1.02, sg * (w + 0.03), sg * (w + 0.075)); slope(b, "redSolid", p, q - 1.29, r, s - 1.29, 0.06, sg * (w - 0.08), sg * (w + 0.18)); } }
        for (let x = 1.2; x < xb; x += 1.6) for (const sg of [-1, 1]) ibox(b, "redDark", x - 0.02, x + 0.02, yAt(x) - 1.22, yAt(x) - 0.27, sg * (w + 0.07), sg * (w + 0.15)); ibox(b, "redSolid", xb - 0.3, xb - 0.02, rise - 1.25, rise - 0.32, -w, w);
      }
      return b.done();
    };
    const fExit = ({ width = 5, depth = 3.4, height = 3.2, turnstiles = 3, sign = "Exit only" } = {}) => {
      const b = builder("exitEnclosure"), w = width / 2, d = depth / 2, H = height, q = (a, c, L) => b.quad("redMesh", [a[0], 0.05, a[1]], [c[0], 0.05, c[1]], [c[0], H, c[1]], [a[0], H, a[1]], 1, [[0, 0], [L / PERF, 0], [L / PERF, H / PERF], [0, H / PERF]]);
      b.box("concrete", -w, w, -0.02, 0.09, -d, d, 2, "y-"); q([-w, -d], [-w, d], depth); q([w, -d], [w, d], depth); q([w, -d], [-w, -d], width); b.quad("redMesh", [-w, 2.5, d], [w, 2.5, d], [w, H, d], [-w, H, d], 1, [[0, 0], [width / PERF, 0], [width / PERF, (H - 2.5) / PERF], [0, (H - 2.5) / PERF]]);
      b.quad("redMesh", [-w, H + 0.1, d], [w, H + 0.1, d], [w, H + 0.1, -d], [-w, H + 0.1, -d], 1, [[0, 0], [width / PERF, 0], [width / PERF, depth / PERF], [0, depth / PERF]]);
      for (const s of [-1, 1]) { ibox(b, "redSolid", -w - 0.1, w + 0.1, H - 0.1, H + 0.2, s * (d - 0.05), s * (d + 0.1)); ibox(b, "redSolid", s * (w - 0.05), s * (w + 0.1), H - 0.1, H + 0.2, -d + 0.05, d - 0.05); ibox(b, "redSolid", s * (w - 0.03), s * (w + 0.08), 0, 0.3, -d, d - 0.05); } ibox(b, "redSolid", -w, w, 0, 0.3, -d - 0.08, -d + 0.03);
      const along = (len, st, f) => { const n = Math.max(1, Math.round(len / st)); for (let i = 0; i <= n; i++) f(-len / 2 + i * len / n); };
      along(depth - 0.1, 0.8, (z) => { for (const s of [-1, 1]) ibox(b, "redSolid", s * (w - 0.01), s * (w + 0.07), 0.28, H - 0.08, z - 0.02, z + 0.02); }); along(width - 0.1, 0.8, (x) => { ibox(b, "redSolid", x - 0.02, x + 0.02, 0.28, H - 0.08, -d - 0.07, -d + 0.01); ibox(b, "redSolid", x - 0.02, x + 0.02, 2.5, H - 0.08, d - 0.01, d + 0.07); });
      along(depth - 0.3, 2.4, (z) => { for (const s of [-1, 1]) ibox(b, "redDark", s * (w - 0.15), s * (w - 0.05), 0.05, H, z - 0.05, z + 0.05); ibox(b, "redDark", -w + 0.05, w - 0.05, H - 0.08, H + 0.06, z - 0.05, z + 0.05); }); for (const s of [-1, 1]) for (const y of [H * 0.35, H * 0.68]) ibox(b, "redDark", s * (w - 0.13), s * (w - 0.05), y, y + 0.08, -d + 0.1, d - 0.1);
      ibox(b, "redSolid", -w, w, 2.36, 2.52, d - 0.06, d + 0.09);
      const tw = width / turnstiles; for (let i = 0; i < turnstiles; i++) { const xc = -w + tw * (i + 0.5); b.cyl("stainless", xc, d - 0.7, 0.05, 0.05, 2.3, 8); for (let k = 0; k < 8; k++) { const a = (k % 4) * 0.785 + 0.2, y = 0.3 + k * 0.24; strut(b, "stainless", [xc - Math.cos(a) * 0.55, y, d - 0.7 - Math.sin(a) * 0.55], [xc + Math.cos(a) * 0.55, y, d - 0.7 + Math.sin(a) * 0.55], 0.035); }
        ibox(b, "darkSteel", xc - tw / 2 + 0.03, xc - tw / 2 + 0.1, 0.05, 2.35, d - 1.3, d - 0.08); } ibox(b, "darkSteel", w - 0.1, w - 0.03, 0.05, 2.35, d - 1.3, d - 0.08); ibox(b, "darkSteel", -w + 0.05, w - 0.05, 2.28, 2.35, d - 1.3, d - 0.08);
      b.sign(labels.exitSign(sign), [0, 2.85, d + 0.1], 1.8, 0.45); return b.done();
    };

    // ---- the stationhouse: fine brick, a recessed glass front onto a lit lobby, a thin canopy over it, a flat roof with its plant ----
    const fHouse = ({ width = D.stationhouse[0], depth = D.stationhouse[1], height = D.stationhouse[2], brick = "dark", front, name = "103rd", roundel = true, sideGlass = false } = {}) => {
      const b = builder("stationhouse"), w = width / 2, d = depth / 2, bm = fineBrick(brick), f = front ?? { x0: -width * 0.3, x1: width * 0.3 }, gh = Math.min(3.4, height - 1.2), RC = 1.3, LB = 6;
      const face = (s, open) => {                         // the wall on side s (+1 the front), with its opening
        const z = s * d, q = (xa, xb, ya, yb) => s > 0 ? b.quad(bm, [xa, ya, z], [xb, ya, z], [xb, yb, z], [xa, yb, z], 2) : b.quad(bm, [xb, ya, z], [xa, ya, z], [xa, yb, z], [xb, yb, z], 2);
        if (!open) return q(-w, w, 0, height); q(-w, f.x0, 0, height); q(f.x1, w, 0, height); q(f.x0, f.x1, gh, height);
        const zg = z - s * RC, zl = z - s * LB;           // reveal, glass line, the lobby's back wall
        for (const x of [f.x0, f.x1]) { b.quad(bm, [x, 0, z], [x, 0, zg], [x, gh, zg], [x, gh, z], 2); b.quad("lobby", [x, 0, zg], [x, 0, zl], [x, gh, zl], [x, gh, zg], 1, [[0, 0], [0.45, 0], [0.45, 1], [0, 1]]); }
        b.quad("soffit", [f.x0, gh, z], [f.x1, gh, z], [f.x1, gh, zl], [f.x0, gh, zl], 4); b.quad("platform", [f.x0, 0.07, z], [f.x1, 0.07, z], [f.x1, 0.07, zl], [f.x0, 0.07, zl], 4); const nu = Math.max(1, Math.round((f.x1 - f.x0) / 6.5)); b.quad("lobby", [f.x0, 0, zl], [f.x1, 0, zl], [f.x1, gh, zl], [f.x0, gh, zl], 1, [[0, 0], [nu, 0], [nu, 1], [0, 1]]);
        b.box("windscreen", f.x0, f.x1, 0.1, gh, zg - 0.012, zg + 0.012); const n = Math.max(4, Math.round((f.x1 - f.x0) / 1.1)), st = (f.x1 - f.x0) / n;
        for (let i = 0; i <= n; i++) ibox(b, "darkSteel", f.x0 + i * st - 0.035, f.x0 + i * st + 0.035, 0.05, gh, zg - 0.07, zg + 0.07); for (const [ya, yb] of [[0.05, 0.16], [2.35, 2.43], [gh - 0.1, gh - 0.0]]) ibox(b, "darkSteel", f.x0, f.x1, ya, yb, zg - 0.055, zg + 0.055);
        for (let i = 1; i < n - 1; i++) if (i % 3) ibox(b, "stainless", f.x0 + (i + (i % 3 === 1 ? 0.86 : 0.14)) * st - 0.02, f.x0 + (i + (i % 3 === 1 ? 0.86 : 0.14)) * st + 0.02, 0.85, 1.5, zg + s * 0.05, zg + s * 0.12);   // door pulls
        for (let i = 0; i < nu * 2; i++) { const x = f.x0 + (i + 0.5) * (f.x1 - f.x0) / (nu * 2); ibox(b, "lamp", x - 0.6, x + 0.6, gh - 0.07, gh - 0.025, z - s * (RC + 1.2) - 0.08, z - s * (RC + 1.2) + 0.08); ibox(b, "lamp", x - 0.12, x + 0.12, gh - 0.07, gh - 0.025, z - s * 0.6 - 0.12, z - s * 0.6 + 0.12); }
        for (let i = 0; i < 5; i++) { const x = (f.x0 + f.x1) / 2 + (i - 2) * 0.85; ibox(b, "stainless", x - 0.1, x + 0.1, 0.07, 1.05, zl + s * 1.2, zl + s * 2.4); }   // fare gates
        ibox(b, "darkSteel", f.x0 - 0.25, f.x1 + 0.25, gh + 0.0, gh + 0.13, z - s * 0.05, z + s * 1.1); ibox(b, "white", f.x0 - 0.2, f.x1 + 0.2, gh - 0.03, gh + 0.02, z + s * 0.03, z + s * 1.05);   // the canopy over the doors
      };
      face(1, true); face(-1, sideGlass); b.quad(bm, [w, 0, d], [w, 0, -d], [w, height, -d], [w, height, d], 2); b.quad(bm, [-w, 0, -d], [-w, 0, d], [-w, height, d], [-w, height, -d], 2);
      for (const s of [-1, 1]) { ibox(b, "darkSteel", -w - 0.06, w + 0.06, height - 0.02, height + 0.12, s * (d + 0.06), s * (d - 0.3)); ibox(b, "darkSteel", s * (w + 0.06), s * (w - 0.3), height - 0.02, height + 0.12, -d + 0.3, d - 0.3); ibox(b, "formed", s * (w - 0.1), s * (w + 0.04), -0.02, 0.3, -d - 0.04, d + 0.04); }   // the coping; a low concrete base
      for (const [xa, xb, s, on] of [[-w, f.x0, 1, 1], [f.x1, w, 1, 1], [-w, f.x0, -1, 1], [f.x1, w, -1, 1], [f.x0, f.x1, -1, !sideGlass]]) if (on) ibox(b, "formed", xa, xb, -0.02, 0.3, s * (d - 0.1), s * (d + 0.04));
      b.quad("platform", [-w + 0.3, height - 0.12, d - 0.3], [w - 0.3, height - 0.12, d - 0.3], [w - 0.3, height - 0.12, -d + 0.3], [-w + 0.3, height - 0.12, -d + 0.3], 4);
      // roof plant, in the middle third: two air handlers with louvres, a duct between them, a hatch, vents
      const ry = height - 0.14, u = Math.min(2.2, w * 0.3); for (const [x, z] of [[-u, -d * 0.45], [u * 0.8, -d * 0.1]]) { ibox(b, "darkSteel", x - 1.2, x + 1.2, ry, ry + 0.2, z - 0.7, z + 0.7); ibox(b, "steel", x - 1.3, x + 1.3, ry + 0.18, ry + 1.15, z - 0.8, z + 0.8); for (let k = 0; k < 5; k++) ibox(b, "under", x - 1.05, x - 0.1, ry + 0.32 + k * 0.14, ry + 0.38 + k * 0.14, z - 0.825, z + 0.825); b.cyl("darkSteel", x + 0.6, z, 0.42, ry + 1.13, ry + 1.2, 14); }
      ibox(b, "steel", -u, u * 0.8, ry, ry + 0.5, -d * 0.29 - 0.25, -d * 0.29 + 0.25); ibox(b, "steel", -0.5, 0.5, ry, ry + 0.4, d * 0.4 - 0.5, d * 0.4 + 0.5); for (const [x, z] of [[u * 0.9, d * 0.3], [-u * 0.9, d * 0.15], [u * 0.2, -d * 0.75]]) b.cyl("steel", x, z, 0.09, ry, ry + 0.6, 8);
      const sw = Math.min(6.4, f.x1 - f.x0), sh = sw / 6.4; b.sign(labels.stationSign(name), [f.x0 + sw / 2, gh + 0.2 + sh / 2, d + 0.03], sw, Math.min(sh, height - gh - 0.3)); if (roundel && f.x1 + 2 < w) b.sign(signs.roundel("white"), [f.x1 + 1.2, gh - 0.4, d + 0.03], 1.4, 1.4);
      return b.done();
    };

    // ---- for walls a station draws itself: the stationhouse's glass front alone, and a run of the platforms' picket railing ----
    const glassFront = ({ width = 6, height = 3.4, brick = "dark", recess = 1.3, lobby = 6, canopy = true } = {}) => {
      const b = builder("glassFront"), w = width / 2, gh = height, bm = fineBrick(brick), zg = -recess, zl = -lobby, n = Math.max(3, Math.round(width / 1.1)), st = width / n;
      for (const x of [-w, w]) { b.quad(bm, [x, 0, 0], [x, 0, zg], [x, gh, zg], [x, gh, 0], 2); b.quad("lobby", [x, 0, zg], [x, 0, zl], [x, gh, zl], [x, gh, zg], 1, [[0, 0], [0.45, 0], [0.45, 1], [0, 1]]); }
      b.quad("soffit", [-w, gh, 0], [w, gh, 0], [w, gh, zl], [-w, gh, zl], 4); b.quad("platform", [-w, 0.1, zg], [w, 0.1, zg], [w, 0.1, zl], [-w, 0.1, zl], 4);
      b.box("formed", -w, w, -0.02, 0.098, zg, 0.02, 3, "y-x+x-");      // the threshold
      const nu = Math.max(1, Math.round(width / 6.5)); b.quad("lobby", [-w, 0, zl], [w, 0, zl], [w, gh, zl], [-w, gh, zl], 1, [[0, 0], [nu, 0], [nu, 1], [0, 1]]);
      b.box("windscreen", -w, w, 0.12, gh, zg - 0.012, zg + 0.012);
      for (let i = 0; i <= n; i++) ibox(b, "darkSteel", -w + i * st - 0.035, -w + i * st + 0.035, 0.05, gh, zg - 0.07, zg + 0.07);
      for (const [ya, yb] of [[0.05, 0.18], [2.35, 2.43], [gh - 0.1, gh - 0.02]]) ibox(b, "darkSteel", -w, w, ya, yb, zg - 0.05, zg + 0.05);
      for (let i = 1; i < n - 1; i++) if (i % 3) { const x = -w + (i + (i % 3 === 1 ? 0.86 : 0.14)) * st; ibox(b, "stainless", x - 0.02, x + 0.02, 0.85, 1.5, zg + 0.05, zg + 0.12); }   // door pulls
      for (let i = 0; i < nu * 2; i++) { const x = -w + (i + 0.5) * width / (nu * 2); if (lobby > recess + 1.4) ibox(b, "lamp", x - 0.6, x + 0.6, gh - 0.07, gh - 0.025, zg - 1.2, zg - 1.04); ibox(b, "lamp", x - 0.12, x + 0.12, gh - 0.07, gh - 0.025, -0.72, -0.48); }
      if (canopy) { ibox(b, "darkSteel", -w - 0.25, w + 0.25, gh, gh + 0.13, -0.05, 1.1); ibox(b, "white", -w - 0.2, w + 0.2, gh - 0.03, gh + 0.02, 0.03, 1.05); }
      return b.done();
    };
    const picketRail = (b, p, q) => {                      // posts, a top rail, a kick plate and picket panels from p to q (its foot)
      const L = Math.hypot(q[0] - p[0], q[2] - p[2]), n = Math.max(1, Math.round(L / 2.4)), RH = D.railingHeight, at = (f, y) => [p[0] + (q[0] - p[0]) * f, p[1] + (q[1] - p[1]) * f + y, p[2] + (q[2] - p[2]) * f];
      strut(b, "steel", at(0, RH), at(1, RH), 0.07, 0.09); strut(b, "steel", at(0, 0.07), at(1, 0.07), 0.06, 0.05);
      for (let i = 0; i <= n; i++) { const c = at(i / n, 0); ibox(b, "steel", c[0] - 0.04, c[0] + 0.04, c[1] - 0.06, c[1] + RH + 0.06, c[2] - 0.045, c[2] + 0.045); if (i < n) b.quad("railing", at(i / n, 0.1), at((i + 1) / n, 0.1), at((i + 1) / n, RH - 0.03), at(i / n, RH - 0.03), 1, [[0, 0], [L / n, 0], [L / n, 1], [0, 1]]); }
    };

    // ---- the red fence along the railroad: from x = 0 to `length`, facing +z; zigzag (111th) or sawtooth (103rd) along the top ----
    // Perforated panels hung clear of the ground on dark posts, a second, denser layer making the darker band with its own
    // zigzag foot, a folded cap along the top edge
    const fence = ({ length = 60, pitch = 7, lo = 2.6, hi = 4.4, saw = false, last = true } = {}) => {
      const b = builder("fence"), hp = pitch / 2, n = Math.floor(length / hp), top = (i, end) => saw ? (end ? hi : lo) : ((i + (end ? 1 : 0)) % 2 ? hi : lo), mid = (lo + hi) / 2;
      const pan = (z, xa, a0, a1, xb, b0, b1) => b.quad("redMesh", [xa, a0, z], [xb, b0, z], [xb, b1, z], [xa, a1, z], 1, [[xa / PERF, a0 / PERF], [xb / PERF, b0 / PERF], [xb / PERF, b1 / PERF], [xa / PERF, a1 / PERF]]);
      for (let i = 0; i < n; i++) {
        const xa = i * hp, xb = xa + hp, ha = top(i, 0), hb = top(i, 1), fold = i % 2 ? 0.12 : -0.12;
        pan(0, xa, 0.14, ha, xb, 0.14, hb); pan(fold * 0.5, xa, mid - (ha - mid) * 0.6 - 1.75, ha - 1.0, xb, mid - (hb - mid) * 0.6 - 1.75, hb - 1.0);
        strut(b, "redSolid", [xa, ha, 0], [xb, hb, 0], 0.07, 0.09); if (saw) ibox(b, "redSolid", xb - 0.04, xb + 0.04, lo, hi, -0.045, 0.045);
        ibox(b, "darkSteel", xa - 0.05, xa + 0.05, -0.02, Math.min(ha, saw ? lo : ha) - 0.03, -0.17, -0.07); for (const y of [0.3, 2.1]) ibox(b, "darkSteel", xa, xb, y, y + 0.06, -0.12, -0.07);
        for (let k = 1; k < 4; k++) { const x = xa + k * hp / 4; ibox(b, "redSolid", x - 0.015, x + 0.015, 0.14, ha + (hb - ha) * k / 4 - 0.03, 0.0, 0.06); }
      }
      if (last) ibox(b, "darkSteel", n * hp - 0.05, n * hp + 0.05, -0.02, lo - 0.03, -0.17, -0.07); return b.done();
    };

    // ---- plaza paving in the renderings' mixed stones: stripes of colour across x or z, or one colour ----
    const stoneCache = {};
    const fPavers = ({ width = 20, depth = 12, paver = 0.6, bandEvery = 6, bands = "x", colours = ["#b9b4ac", "#a59d94", "#b9b4ac", "#8f8078", "#c4c0b9", "#9d948c"] } = {}) => {
      const span = bandEvery * 2, key = [paver, span, bands, colours].join("|"), m = stoneCache[key] || (stoneCache[key] = std({ name: "rle-pavers", map: tex(cv(1024, 1024, (x, w, h) => {
        const rows = Math.round(span / 0.3), cols = Math.round(span / paver), rh = h / rows, cw = w / cols, n = colours.length;
        x.save(); if (bands === "x") { x.translate(w, 0); x.rotate(Math.PI / 2); }
        for (let r = 0; r < rows; r++) { const base = colours[Math.floor(r / rows * n) % n]; for (let c = -1; c <= cols; c++) { const v = hash(((c + cols) % cols) * 3.7 + r * 1.9 + 7), pick = hash(((c + cols) % cols) * 1.3 + r * 5.1) < 0.05 && bands !== "none" ? colours[(Math.floor(r / rows * n) + 1) % n] : base; x.fillStyle = shade(pick, (v - 0.5) * 0.12); x.fillRect((c + (r % 2) * 0.5) * cw + 0.8, r * rh + 0.8, cw - 1.6, rh - 1.6); } }
        x.restore(); x.globalCompositeOperation = "destination-over"; x.fillStyle = shade(colours[0], -0.28); x.fillRect(0, 0, w, h); x.globalCompositeOperation = "source-over"; grain(x, w, h, 9000, 0.03, 17);
      })) }));
      const b = builder("pavers"); b.box(m, -width / 2, width / 2, -0.02, 0.05, -depth / 2, depth / 2, span, "y-"); return b.done();
    };
    // small furniture is built once and instanced: the same geometry each time, so bake() groups the copies
    const protos = {}, once = (name, f) => (o = {}) => { const k = name + JSON.stringify(o), g = protos[k] || (protos[k] = f(o)), out = new THREE.Group(); out.name = g.name; g.updateMatrixWorld(true);
      g.traverse((m) => { if (!m.isMesh) return; const i = new THREE.InstancedMesh(m.geometry, m.material, m.isInstancedMesh ? m.count : 1); if (m.isInstancedMesh) { i.instanceMatrix.copy(m.instanceMatrix); } else i.setMatrixAt(0, m.matrixWorld); i.name = m.name; out.add(i); }); return out; };
    return { guideway: fGuideway, pier: fPier, platform: fPlatform, canopy: fCanopy, elevatorTower: fTower, stairEnclosure: fStair, exitEnclosure: fExit, stationhouse: fHouse, planter: fPlanter, plantBed, boulders, fence, pavers: fPavers, tree: fTree, trees: fTrees,
      bollard: once("bollard", bollard), lightPole: once("lightPole", lightPole), bikeRack: once("bikeRack", bikeRack), bench: once("bench", bench), trashCan: once("trashCan", trashCan), builder, ibox, strut,
      brick: fineBrick, glassFront, picketRail };
  };

  // merge a group's meshes by material (world transforms baked in), e.g. after placing many kit parts
  function bake(group, name = group.name) {
    group.updateMatrixWorld(true);
    const inv = new THREE.Matrix4().copy(group.matrixWorld).invert(), b = builder(name), keep = [];
    group.traverse((o) => {
      if (!o.isMesh) return;
      if (o.isInstancedMesh) {                               // copies stay copies, grouped by shape and material across the model
        const m = new THREE.Matrix4().multiplyMatrices(inv, o.matrixWorld);
        for (let i = 0; i < o.count; i++) { const x = new THREE.Matrix4(); o.getMatrixAt(i, x); let t = null; if (o.instanceColor) { t = new THREE.Color(); o.getColorAt(i, t); } b.inst(o.material, o.geometry, x.premultiply(m), t); }
        return;
      }
      if (o.geometry.attributes.color || Array.isArray(o.material) || o.material.isMeshMatcapMaterial) { keep.push(o); return; }
      const m = new THREE.Matrix4().multiplyMatrices(inv, o.matrixWorld), h = o.geometry.clone().applyMatrix4(m);
      b.geo(o.material, h); h.dispose();
    });
    const out = b.done(), colour = [];
    for (const o of keep) {
      if (!Array.isArray(o.material) && !o.isInstancedMesh && (o.geometry.attributes.color || o.material.isMeshMatcapMaterial)) { colour.push(o); continue; }
      const c = o.clone(); c.matrix.multiplyMatrices(inv, o.matrixWorld); c.matrix.decompose(c.position, c.quaternion, c.scale); out.add(c);
    }
    mergeColoured(colour, inv, name).forEach((m) => out.add(m));
    return out;
  }
  // merge vertex-coloured meshes (the trees' crowns) by material, and matcap meshes (people.js's people, one material per
  // colour) into one mesh with their colours baked into the vertices and one shared matcap material; inv: the frame
  const matcapMats = new Map();
  const matcapMerged = (t) => matcapMats.get(t) || matcapMats.set(t, new THREE.MeshMatcapMaterial({ name: "rle-people", vertexColors: true, matcap: t, side: THREE.DoubleSide })).get(t);
  function mergeColoured(meshes, inv, name) {
    const groups = new Map();
    for (const o of meshes) {
      let m = o.material, tint = null;
      if (m.isMeshMatcapMaterial && !o.geometry.attributes.color) { tint = m.color; m = matcapMerged(m.matcap); }
      if (!groups.has(m)) groups.set(m, []);
      groups.get(m).push([o, tint]);
    }
    const out = [], v = new THREE.Vector3(), nm = new THREE.Matrix3(), mw = new THREE.Matrix4();
    for (const [m, list] of groups) {
      let nv = 0, ni = 0;
      for (const [o] of list) { const n = o.geometry.attributes.position.count; nv += n; ni += o.geometry.index ? o.geometry.index.count : n; }
      const pos = new Float32Array(nv * 3), nor = new Float32Array(nv * 3), colr = new Float32Array(nv * 3), idx = new Uint32Array(ni);
      let ov = 0, oi = 0;
      for (const [o, tint] of list) {
        const gm = o.geometry, Pa = gm.attributes.position, Na = gm.attributes.normal, Ca = gm.attributes.color, n = Pa.count;
        mw.multiplyMatrices(inv, o.matrixWorld); nm.getNormalMatrix(mw);
        for (let i = 0; i < n; i++) {
          const j = (ov + i) * 3;
          v.fromBufferAttribute(Pa, i).applyMatrix4(mw); pos[j] = v.x; pos[j + 1] = v.y; pos[j + 2] = v.z;
          if (Na) { v.fromBufferAttribute(Na, i).applyMatrix3(nm).normalize(); nor[j] = v.x; nor[j + 1] = v.y; nor[j + 2] = v.z; }
          if (tint) { colr[j] = tint.r; colr[j + 1] = tint.g; colr[j + 2] = tint.b; }
          else if (Ca) { colr[j] = Ca.getX(i); colr[j + 1] = Ca.getY(i); colr[j + 2] = Ca.getZ(i); }
          else colr[j] = colr[j + 1] = colr[j + 2] = 1;
        }
        if (gm.index) for (let i = 0; i < gm.index.count; i++) idx[oi + i] = gm.index.getX(i) + ov;
        else for (let i = 0; i < n; i++) idx[oi + i] = ov + i;
        oi += gm.index ? gm.index.count : n; ov += n;
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute("position", new THREE.BufferAttribute(pos, 3)); geo.setAttribute("normal", new THREE.BufferAttribute(nor, 3));
      geo.setAttribute("color", new THREE.BufferAttribute(colr, 3)); geo.setIndex(new THREE.BufferAttribute(idx, 1));
      geo.computeBoundingSphere();
      const mesh = new THREE.Mesh(geo, m); mesh.name = `${name}-${m.isMeshMatcapMaterial ? "people" : "crowns"}`; out.push(mesh);
    }
    return out;
  }

  return {
    P, S, M, D, hash, signs, labels, bake,
    guideway, pier, trackPair, bumper, ballastedTrack,
    platform, canopy, elevatorTower, stairEnclosure, exitEnclosure, stationhouse,
    pylon, monolith, lightPole, bollard, trashCan, bench, planter, bikeRack, divvyDock, busShelter, seatBlock, pavers,
    tree, trees, person, crowd, people: pk, bus, railcar, train,
    ...(finish === "fine" ? fineKit() : {}),
  };
}
