// CTA Red Line Extension, 103rd Street station (proposed; "103rd Street (near Eggleston Avenue)"), on the elevated guideway
// the RLE builds beside the Union Pacific's Villa Grove Subdivision, between S Eggleston Ave and the UP tracks, over W 103rd
// St in Washington Heights. Design-build by Walsh VINCI Transit Community Partners; CTA expects it to open in 2030. Not part
// of the CrossTowner network and not in any film: a standalone model, for fun and for sharing as glTF (tools/export-models.mjs
// or the scratchpad exporter builds it by name). Version 3 (November 28, 2026): on the polished parts kit (rle-kit.js v3),
// laid out from CTA's 2022 plan-and-profile sheets (refs/rle/DIMENSIONS.md, dimensions.json) and then matched camera by camera
// to CTA's renderings, which win where the two disagree (see "Version 3" below).
//
// What it draws (all of the station from kit parts; the site is the module's own):
//   - The guideway (kit guideway, pier, trackPair): two tracks 3.96 m apart on a box girder, 2.29 m from top of rail to
//     soffit, on single round-column hammerhead piers. Through the station the deck widens to 15.9 m for two side platforms;
//     beyond it the plain 9.24 m girder with parapets runs on to about 180 m north and south and stops on a pier. The span
//     over W 103rd St is 35 m (piers 22 m north and 13 m south of its centre line, as the renderings show); the station's
//     other spans are 24-25 m, and 34 m beyond it. Station piers carry the deck's edge beams on pedestals (kit v3).
//   - Two side platforms (kit platform), 4.4 m wide and 128 m long, from 68 m north of the 103rd St centre line to 60 m south
//     of it, 1.07 m above the rail; each under its own canopy (kit canopy, columns on the deck's outer edge; 60 m north to
//     38 m south), "103rd" signs, glass windscreens.
//   - A stopped southbound 8-car 7000-series train at the west platform (kit train), as in VIS01.
//   - The main stationhouse north of 103rd (kit stationhouse, dark brick, glass front facing the north plaza): since version 4
//     the January 2026 plan's "STATION" outline, 22.0 m wide and 28.8 m long, 35.4 to 64.2 m north of the 103rd St centre
//     line, 4.4 m tall, under the deck and both stairs. In it, on each side of the deck: a red elevator tower rising through
//     its north corner to the platform (two elevators, one per platform), and one red enclosure rising south out of its roof
//     to the platform, holding a stair (outboard) and an escalator pair (inboard), with a red box at its foot on the
//     building's side (kit elevatorTower, stairEnclosure; the solid red skirts under the flights are the module's own, as the
//     kit has none). A freestanding monolith sign in the south plaza (kit v3, VIS03). North of the stationhouse, two low
//     service buildings (the plan's two small rectangles; their use is not labelled).
//   - The exit-only auxiliary entrance south of 103rd: on each side of the deck a red exit enclosure (kit exitEnclosure)
//     24-33 m south of the street's centre line, and a red stair enclosure rising south from it to the platform. No
//     elevator there (version 4).
//   - The plazas (kit pavers, planters, bollards, seat block, bike racks, Divvy dock, pylon, light poles, bus shelters,
//     trees, people), the red sawtooth screen toward the railroad, a CTA bus (#7900, VIS01) on 103rd; W 103rd St with red
//     bus lanes, S Eggleston Ave (two-way); the Union Pacific's two tracks and their crossing of 103rd, with gates.
//
// Where the numbers come from:
//   - Measured (CTA, Red Line Extension Final EIS, August 2022, Appendix F plan and profile, sheet CT-1007, and the 2015
//     Draft EIS typical sections in its part 2; read into refs/rle/DIMENSIONS.md): aerial, west of the UP; the top-of-rail
//     profile every 100 ft (TOR 29.78 ft = 9.08 m above W 103rd St at 64+60, a crest; the model's ground is flat at the
//     street's level, so the rail falls to 8.8 m at the platform's north end and 8.95 m at its south end, as the profile
//     does); 2.29 m (7'-6") top of rail to soffit, so 6.8 m under the girders at 103rd; 3.96 m
//     (13'-0") track centres between stations; the 9.24 m (30'-4") deck between stations. (The 2022 entrances, 62+28 to
//     66+05, were for an island platform; the platform's ends here come from the 2025 aerial.)
//   - Read from the renderings (CTA, transitchicago.com/rle): the April 8, 2025 aerial and stationhouse views, the June 18,
//     2026 views VIS01-VIS04, and the January 16, 2026 meeting-board plan: side platforms (two canopies, the near one on the
//     deck's edge, a train beside the near platform, a stair and a tower on each side), the towers' and stairs' places, the
//     stationhouse's place and front, the two exit enclosures beside 103rd with their stairs rising south (VIS04, the
//     newest), the plaza furniture, the screen, the bus and the train. The renderings were matched by camera (the side-by-
//     sides are in model-library/rle-103rd/rle-103rd.md's list), so these positions are fitted to the pictures, not measured.
//   - The site: OpenStreetMap (November 2026): the guideway's centre line is the middle of the RLE's two railway=construction
//     ways 1125364745 and 1524103124 at 103rd St (no offset); the UP's ways 58060389 and 58064707 (20.6 and 24.6 m east of
//     it); W 103rd St and S Eggleston Ave (its centre line 14.4 m west). The bearing (0.92 degrees east of south) follows the
//     UP.
//
// Assumed (in no drawing): the platform height (1.07 m, the 7000-series floor), width (4.4 m, so that the deck comes to the
// drawings' 16 m) and length (520 ft, 158.5 m, the FEIS length: the 2025 aerial's 128 m stretched 15.25 m at each end, 61+90 to
// 67+10, inside the 2022 sheets' spread track centres, 60+75 to 68+40); the platform edge 1.55 m from the track centre (the 2015
// island section's 5'-7" would leave a 28 cm gap to a 7000-series car); the canopies'
// extent and height; the positions of the piers that no rendering shows (all but the three nearest 103rd); the piers' sizes (after the 2015 sections); the towers',
// stairs' and stationhouse's sizes; the plaza layout and furniture; the streets' widths. The park-and-ride lot is not drawn.
//
// Version 3, matched to the renderings: each rendering's camera (position, target, vertical field of view) was solved by least
// squares from features it shares with the model (the piers' bases and caps, the stationhouse's corners, the deck's vanishing
// point), the model rendered from it beside the rendering, and the model moved to fit. What moved, against the drawings:
//   - the piers by 103rd: 35 m apart, not 85 ft (the April 2025 aerial: 22 m north and 13 m south of the centre line; VIS01);
//   - the stationhouse: its front 23.5 m north of 103rd, 14.5 m deep (the aerial), 12.4 m wide and 4.4 m tall (the 2025
//     stationhouse view and VIS02, scaled by the 6.8 m soffit; the drawings have 14.3 m; v2's 6.6 m does not fit either view);
//   - the north stairs: 24 m long, rising south from 54 m to 30 m north of 103rd, so that they pass over the stationhouse's west
//     half and land just short of its front (the aerial puts the top at 31 m, VIS02 nearer); straight flights (landings: 0);
//   - the bus (crossing Eggleston eastbound), the roundel pylon, the Divvy dock and the monolith, back-projected from the
//     solved cameras; Eggleston's street trees south of 103rd dropped (none in VIS01).
// The cameras: the session scratchpad's rle/103rd-v3/cams2.json. Counts: about 178,000 triangles, 63 materials.
//
// Version 4 (December 4, 2026; Steven: "are there really 3 elevators? usually cta would put the elevators connected to the
// station house, not this far away"): the stationhouse and the elevators, from sources that version 3 misread.
//   - CTA's September 2025 meeting deck (slide 9): "elevators and escalators in main stationhouse on north side of W. 103rd
//     St" and an "exit-only auxiliary station on south side".
//   - The January 2026 board's plan enlargement, georeferenced to OpenStreetMap: the two alleys either side of 103rd St
//     (OSM ways 38781462 and 723983668, 51.8 m north and 53.5 m south of the centre line) are 201 px apart on it, so 0.524 m
//     per pixel (+-0.015: the alleys read to +-5 px); the Union Pacific's tracks (20.6 and 24.6 m east) then fall within
//     1 px and 103rd St's centre line within 2 px (1 m). A pixel is half a metre, so a plan dimension is +-1 m at best.
//     The "STATION" outline: 22.0 m wide (11.0 m either side of the centre line), from 35.4 to 64.2 m north of 103rd St,
//     with an entrance recess 11 m wide in its south face. Version 3's stationhouse (23.5-38 m north) stood in the plan's
//     north plaza, and its 12.4 m width was scaled as if the building stood beside the pier.
//   - The April 2025 aerial: one tall red tower on each side at the canopies' north end, at the foot of the red stair,
//     against the low building. They are the stationhouse's elevators: two, one per platform, now in its north corners
//     (version 3 had them 79 m north, at the stretched platforms' ends). The canopies now start at the towers (60.2 m north).
//   - No source shows an elevator south of 103rd: VIS03's red at the right is the east stair, and VIS04 (June 2026) shows
//     only the exit enclosures. Version 3's tower at the east platform's south end is gone.
// Assumed in version 4: where in the stationhouse the elevators and escalators are (the plan shows no interior; the towers'
// place along the line is the aerial's), the escalators sharing the stairs' red enclosures, the building's height, and the
// two service buildings' height and use. Not changed, though the plan differs: the plan's piers stand 70 and 21.5 m north
// and 10.5, 31.4 and 54.5 m south of 103rd St (the model's: 86, 54 and 22 north; 13, 35 and 57 south), and its outline of
// the structure overhead is 21 m wide (the model's deck: 15.9 m).
// Version 5 (December 22, 2026): the kit's "fine" finish and new streets; see rle-103rd.md. Counts: about 184,000 triangles (198,000 before the kit's 2026-12-31 cut), 59 materials.
//
// Coordinates are local metres, x east, z south, y up, from `origin` ([lon, lat]). Pass { origin: RLE_103RD_CENTRE } to put
// the guideway's centre line over the middle of 103rd St at (0, 0, 0). It needs a browser (or another DOM with <canvas>):
// the textures are painted on canvas. Nothing is random.
import { rleKit } from "../rle-kit/rle-kit.js";

export const RLE_103RD_BBOX = [-87.63440, 41.70516, -87.63265, 41.70872];   // [west, south, east, north], round everything drawn
export const RLE_103RD_CENTRE = [-87.633411, 41.707051];         // the middle of OSM's two RLE ways, over the 103rd St centre line
const FILM_ORIGIN = [-87.620063, 41.863968];

// ---- the station's own frame: u across (east), v along (south), metres from the centre; turned PHI about y ----
const PHI = 0.016;                                               // the bearing: 0.92 degrees east of south (the UP's)
const FT = 0.3048;
// top of rail (CT-1007 profile, ft, station -> elevation), measured from W 103rd St's ground (23.97 ft at 64+60)
const PROFILE = [[5600, 50.05], [5800, 50.95], [6000, 51.85], [6100, 52.3], [6200, 52.75], [6300, 53.2], [6400, 53.64],
  [6460, 53.75], [6500, 53.73], [6600, 53.37], [6700, 52.87], [6800, 52.37], [6900, 51.87], [7000, 51.37]];
const STA0 = 6463, GROUND_FT = 23.97;                            // 103rd St's centre line; its ground
export function rle103rdTor(v) {                                // top of rail above the street, m, at v (m south of 103rd)
  const s = STA0 + v / FT;
  let i = 0; while (i < PROFILE.length - 2 && PROFILE[i + 1][0] < s) i++;
  const [s0, e0] = PROFILE[i], [s1, e1] = PROFILE[i + 1], t = (s - s0) / (s1 - s0);
  return (e0 + (e1 - e0) * t - GROUND_FT) * FT;
}
const TOR_D = 0.35;                                              // kit: top of rail above the deck's top
const DEPTH = 7.5 * FT;                                          // top of rail to soffit (2015: +-7'-6")
const TC = 13.0 * FT / 2;                                        // track centres at +-1.98 (13'-0")
const EDGE = TC + 1.55;                                          // platform edges at |u| = 3.53
const PW = 4.4, DECKW = 2 * (EDGE + PW) + 0.04;                  // side platforms; the deck 15.9 m (drawings: about 16 m)
const PLAT_H = 1.07;
const EDGE_BEAM = 1.15;                                          // the wide deck's edge beams, below its top (kit default)
const GRID = "400 W | 10300 S";                                  // the platform signs' address line
const P_N = -83.25, P_S = 75.25;                                 // the platforms' ends (v): 520 ft (158.5 m), 61+90 to 67+10
// the piers: the 85 ft span over 103rd centred on the street; the station's spans; then 85 ft spans to the ends
const PIERS_ST = [-86, -54, -22, 13, 35, 57, 78];
const PIERS = [-174, -140, -112, ...PIERS_ST, 104, 130, 164, 198];
const D_N = -86, D_S = 78;                                       // the wide station deck's ends (on piers)
/*
 * The stationhouse. 360-page patch (2026-12-04, Steven: "the station house is in the roadway"): the renderings' fit put
 * its west face at u -13.9, 2.3 m into S Eggleston Ave (its east curb at u -11.6; Cook County's at about -9.7), so it is
 * moved 3.9 m east, its west face 1.6 m inside the plaza's edge, toward where CTA's 2022 drawings have it (under the
 * structure, its east side about 16 ft east of Track 2). It still stands between the piers at v -54 and -22. Was
 * { u0: -13.9, u1: -1.5 }.
 * Version 4 (2026-12-04): rebuilt from the January 2026 plan (see the header): 22.0 m wide, centred under the deck, 35.4
 * to 64.2 m north of 103rd St. Its west face (u -11.0) is 3.0 m east of Eggleston's east curb (u -14.0), with the plaza's
 * paving between them as the sidewalk. Was { u0: -10.0, u1: 2.4, v0: -38, v1: -23.5, h: 4.4 }.
 */
const ST = { u0: -11.0, u1: 11.0, v0: -64.2, v1: -35.4, h: 4.4 };
const EL = { v: ST.v0 + 1.85, w: 4.0, d: 3.6 };                  // the elevator towers (centre, length, depth): in the stationhouse's north corners
const UP_TRACKS = [20.6, 24.6];                                  // the Union Pacific's track centres (u)
// S Eggleston Ave's curbs (u). 360-page patch (2026-12-04, Steven: "the stairs are over the road"): the west stair, its
// lobby and the elevator tower reach u -12.3, past the old east curb (-11.6), so the street is moved 2.4 m west, its east
// curb 1.7 m clear of them. Was [-19.8, -11.6]. (Chicago Cityscape's scene moves Cook County's pavement to match.)
const EGG = [-22.2, -14.0];

function local(origin) {
  const KX = 111320 * Math.cos(origin[1] * Math.PI / 180), KY = 111070;
  return (lon, lat) => [(lon - origin[0]) * KX, (origin[1] - lat) * KY];
}
const frame = (cx, cz) => (u, v) => [cx + u * Math.cos(PHI) + v * Math.sin(PHI), cz - u * Math.sin(PHI) + v * Math.cos(PHI)];

// The ground the model stands on, as closed rings of local metres [x0, z0, x1, z1, ..., x0, z0], for clearing OpenStreetMap's
// buildings that were demolished for the line: the guideway's right-of-way (12 m wide) over the whole model, widened through
// the station to take in the towers, stairs, plazas and the screen.
export function rle103rdSite(origin = FILM_ORIGIN) {
  const P = frame(...local(origin)(...RLE_103RD_CENTRE));
  const V_N = PIERS[0] - 2, V_S = PIERS[PIERS.length - 1] + 2;
  const ring = [[-6, V_N], [6, V_N], [6, D_N - 2], [15, D_N - 2], [15, D_S + 2], [6, D_S + 2], [6, V_S], [-6, V_S],
    [-6, D_S + 2], [EGG[1], D_S + 2], [EGG[1], D_N - 2], [-6, D_N - 2]];
  const r = ring.flatMap(([u, v]) => P(u, v));
  return [[...r, r[0], r[1]]];
}

// The new buildings' outlines (the stationhouse with its towers, the two service buildings, the two exit enclosures), as
// closed rings [x0, z0, ...] of local metres round origin, for a map's own buildings standing there
export function rle103rdBuildingFootprints(origin = RLE_103RD_CENTRE) {
  const P = frame(...local(origin)(...RLE_103RD_CENTRE)), su = DECKW / 2 + 1.45;
  return [[ST.u0, ST.u1, ST.v0, ST.v1], [-6.3, -3.1, -80.2, -69.7], [3.1, 6.3, -77.6, -69.7], [-su - 2.4, -su + 2.4, 24, 33], [su - 2.4, su + 2.4, 24, 33]]
    .map(([a, b, c, d]) => [[a, c], [b, c], [b, d], [a, d], [a, c]].flatMap(([u, v]) => P(u, v)));
}

export function buildRle103rd({ THREE, origin = FILM_ORIGIN, train = true, makeTrain = null }) {   // 360-page patch: makeTrain(opts) builds the stopped train in place of the kit's train() (Chicago Cityscape passes its CTA 7000-series, model/cta-7000.js)   // 360-page patch: train: false leaves out the stopped train (Chicago Cityscape's platform view, where it would hide everything west of the line)
  const [cx, cz] = local(origin)(...RLE_103RD_CENTRE);
  const K = rleKit({ THREE, finish: "fine" });
  const g = new THREE.Group();
  g.name = "rle-103rd";
  g.position.set(cx, 0, cz);
  const S = new THREE.Group();                                    // everything, in the station's frame (x = u, z = v)
  S.rotation.y = PHI;
  g.add(S);
  const KIT = new THREE.Group(); KIT.name = "kit-parts"; S.add(KIT);
  // place a kit part: at (u, y, v), turned ry about y. A linear kit part (along its x) runs south with ry = -PI/2 (its +z then
  // points west) and north with ry = +PI/2 (its +z points east).
  const put = (o, u, y, v, ry = 0) => { o.position.set(u, y, v); o.rotation.y = ry; KIT.add(o); return o; };
  const ALONG_W = -Math.PI / 2, ALONG_E = Math.PI / 2;
  const SIDES = [-1, 1];
  const side = (s) => (s < 0 ? ALONG_W : ALONG_E);               // a part whose +z faces outward on side s

  // ======== canvas textures and materials for the site ========
  const canvas = (w, h, draw) => { const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d"), w, h); return c; };
  const tex = (c, repeat = true) => {
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
    if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping;
    return t;
  };
  const signText = (txt, opts = {}) => canvas(opts.w || 512, opts.h || 128, (x, w, h) => {
    x.fillStyle = opts.bg || "#ffffff"; x.fillRect(0, 0, w, h);
    x.fillStyle = opts.fg || "#1d1d1b"; x.textAlign = "center"; x.textBaseline = "middle";
    x.font = `bold ${opts.size || 78}px Helvetica, Arial, sans-serif`;
    x.fillText(txt, w / 2, h / 2 + 2);
  });
  const M = {};
  const mat = (k, o) => (M[k] = new THREE.MeshStandardMaterial({ roughness: 0.85, metalness: 0, side: THREE.DoubleSide, ...o }));
  mat("rail", { color: 0x6a6460, roughness: 0.4, metalness: 0.6 });
  mat("ballast", { color: 0xb0aaa0 });
  mat("lawn", { map: tex(canvas(256, 256, (x, w, h) => {          // 8 m of mown grass, faintly mottled
    x.fillStyle = "#86965f"; x.fillRect(0, 0, w, h);
    for (let i = 0; i < 5000; i++) { x.fillStyle = K.hash(i * 1.3) < 0.5 ? "rgba(60,80,30,0.14)" : "rgba(190,200,130,0.12)"; x.fillRect(K.hash(i * 2.1) * w, K.hash(i * 3.7) * h, 3, 3); }
  })), roughness: 1 });
  M.asphalt = K.M.asphalt; M.sidewalk = K.M.walk; M.formed = K.M.formed; M.curb = K.M.concreteDark;   // the kit's
  mat("white", { color: 0xf3f3f1 });
  mat("yellow", { color: 0xe9b92a });
  mat("busRed", { color: 0xa8382f });
  M.concreteDark = K.M.concreteDark; M.darkSteel = K.M.darkSteel; // the kit's own (the same colours)
  M.red = K.M.red;                                               // the kit's red cladding, for the stairs' skirts
  M.busOnly = new THREE.MeshStandardMaterial({ map: tex(signText("BUS ONLY", { bg: "#a8382f", fg: "#f4f4f2", size: 80 }), false), roughness: 0.8 });

  // ======== site geometry, collected a material at a time (station frame: [u, y, v]) ========
  const B = {};
  const bin = (k) => B[k] || (B[k] = { p: [], uv: [] });
  const quad = (k, a, b, c, d, ua = [0, 0], ub = [1, 0], uc = [1, 1], ud = [0, 1]) => {
    const q = bin(k);
    q.p.push(...a, ...b, ...c, ...a, ...c, ...d);
    q.uv.push(...ua, ...ub, ...uc, ...ua, ...uc, ...ud);
  };
  const box = (k, u0, u1, y0, y1, v0, v1) => {
    quad(k, [u0, y0, v1], [u1, y0, v1], [u1, y1, v1], [u0, y1, v1]);
    quad(k, [u1, y0, v0], [u0, y0, v0], [u0, y1, v0], [u1, y1, v0]);
    quad(k, [u1, y0, v1], [u1, y0, v0], [u1, y1, v0], [u1, y1, v1]);
    quad(k, [u0, y0, v0], [u0, y0, v1], [u0, y1, v1], [u0, y1, v0]);
    quad(k, [u0, y1, v1], [u1, y1, v1], [u1, y1, v0], [u0, y1, v0]);
  };
  const prismV = (k, v0, v1, poly) => {                           // a convex (u, y) polygon extruded along v
    const n = poly.length;
    for (let i = 1; i < n - 1; i++) for (const v of [v0, v1]) {
      const q = bin(k), [a, b, c] = [poly[0], poly[i], poly[i + 1]];
      q.p.push(a[0], a[1], v, b[0], b[1], v, c[0], c[1], v); q.uv.push(0, 0, 1, 0, 1, 1);
    }
    for (let i = 0; i < n; i++) { const [a, b] = [poly[i], poly[(i + 1) % n]]; quad(k, [a[0], a[1], v0], [a[0], a[1], v1], [b[0], b[1], v1], [b[0], b[1], v0]); }
  };
  const flat = (k, u0, u1, v0, v1, y) => quad(k, [u0, y, v1], [u1, y, v1], [u1, y, v0], [u0, y, v0],
    [u0 / 8, -v1 / 8], [u1 / 8, -v1 / 8], [u1 / 8, -v0 / 8], [u0 / 8, -v0 / 8]);

  /*
   * ======== the guideway: one kit girder per span ========
   * 360-page patch (2026-12-04, Steven: "the elevated guideway is disjointed at several pylons"): each span was laid flat
   * at the profile's height at its middle, so on the 0.5% grade the deck stepped 10-15 cm at every pier. Now each span
   * slopes from the profile's height at one pier to its height at the next (its middle at their average), so the spans meet.
   */
  const deckY = (v) => rle103rdTor(v) - TOR_D;
  for (let i = 0; i < PIERS.length - 1; i++) {
    const v0 = PIERS[i], v1 = PIERS[i + 1], vm = (v0 + v1) / 2, wide = v0 >= D_N && v1 <= D_S;
    const y0 = deckY(v0), y1 = deckY(v1), len = Math.hypot(v1 - v0, y1 - y0), pitch = Math.atan2(y1 - y0, v1 - v0);
    // (ALONG_W turns the part's +x to the south, toward v1, so a positive turn about its z raises the v1 end)
    put(K.guideway(wide ? { length: len, width: DECKW, depth: DEPTH - TOR_D, soffitWidth: 8.4, parapets: [false, false] }
      : { length: len, width: 9.24, depth: DEPTH - TOR_D, soffitWidth: 5.2, parapets: [true, true] }), 0, (y0 + y1) / 2, vm, ALONG_W).rotation.z = pitch;
    put(K.trackPair({ length: len, centres: 2 * TC, fasteners: false }), 0, (y0 + y1) / 2, vm, ALONG_W).rotation.z = pitch;
  }
  for (const v of PIERS) {
    const station = v >= D_N && v <= D_S;
    // kit v6: station piers are hammerheads, a crossbeam across the deck out under the edge beams (Steven, November 28)
    put(K.pier({ height: deckY(v) + TOR_D - DEPTH, radius: station ? 1.22 : 1.2,
      ...(station ? { style: "crossbeam", carryWidth: DECKW - 0.5, depth: DEPTH - TOR_D, spine: 8.4 } : { capWidth: 6.4 }) }), 0, 0, v, ALONG_W);
  }
  // the wide deck's end walls, where it steps down to the plain girder
  for (const v of [D_N, D_S]) box("concreteDark", -DECKW / 2, DECKW / 2, deckY(v) - (DEPTH - TOR_D), deckY(v) + 1.1, v - 0.3, v + 0.3);

  // ======== the side platforms, canopies, signs, the stopped train ========
  const pm = (P_N + P_S) / 2, PL = P_S - P_N, surf = (v) => rle103rdTor(v) + PLAT_H;
  const C_N = EL.v + EL.w / 2 + 0.15, C_S = 38;                    // the canopies' ends (v): from the elevator towers' south faces (version 4; was -63.5)
  for (const s of SIDES) {
    put(K.platform({ kind: "side", length: PL, width: PW, tor: TOR_D, height: PLAT_H, name: "103rd",
      screens: [[-30, -18], [8, 20]], grid: GRID }), s * EDGE, deckY(pm), pm, side(s));
    put(K.canopy({ length: C_S - C_N, kind: "single", width: PW + 0.3, clear: 3.9, pitch: 0.35 }), s * EDGE, surf((C_N + C_S) / 2), (C_N + C_S) / 2, side(s));
  }
  // a southbound train stopped at the west platform (CTA runs on the right: southbound on the west track)
  if (train) put((makeTrain || K.train)({ cars: 8, number: 7121, dest: "130th" }), -TC, rle103rdTor(-4), -4, ALONG_W);   // 360-page patch: the `if`

  // the stairs' red skirts (not in the kit): the renderings clad each flight's underside and sides in solid red panels, 1.4 m
  // deep below the treads, and the landing at the top down to the deck, with no posts; the kit's stairEnclosure (legs: false)
  // draws the treads, the mesh enclosure and the landing
  const skirt = (uc, foot, run, rise) => {
    const w = STAIR_W / 2 + 0.06, d = 1.4, y = (t) => rise * t - 0.2;
    for (const sg of [-1, 1]) quad("red", [uc + sg * w, Math.max(0, y(0) - d), foot], [uc + sg * w, y(1) - d, foot + run], [uc + sg * w, y(1), foot + run], [uc + sg * w, Math.max(0.05, y(0)), foot],
      [0, 0], [run / 2, 0], [run / 2, 0.7], [0, 0.7]);
    quad("red", [uc - w, y(1) - d, foot + run], [uc + w, y(1) - d, foot + run], [uc + w, Math.max(0, y(0) - d), foot], [uc - w, Math.max(0, y(0) - d), foot], [0, 0], [2, 0], [2, run / 2], [0, run / 2]);
    for (const sg of [-1, 1]) quad("red", [uc + sg * w, rise - 0.2 - d, foot + run], [uc + sg * w, rise - 0.2 - d, foot + run + 3.5], [uc + sg * w, rise - 0.2, foot + run + 3.5], [uc + sg * w, rise - 0.2, foot + run],
      [0, 0], [1.75, 0], [1.75, 0.7], [0, 0.7]);
    quad("red", [uc - w, rise - 0.2 - d, foot + run], [uc + w, rise - 0.2 - d, foot + run], [uc + w, rise - 0.2 - d, foot + run + 3.5], [uc - w, rise - 0.2 - d, foot + run + 3.5]);
  };

  // ======== the main stationhouse (north of 103rd), with the elevators, the escalators and the stairs in it ========
  // (version 4: the January 2026 plan's outline; the glass front is the plan's entrance recess, u -6.3 to 4.7)
  put(K.stationhouse({ width: ST.u1 - ST.u0, depth: ST.v1 - ST.v0, height: ST.h, brick: "dark", name: "103rd Street",
    front: { x0: -6.3, x1: 4.7 } }), (ST.u0 + ST.u1) / 2, 0, (ST.v0 + ST.v1) / 2, 0);
  const STAIR_W = 4.0, SU = DECKW / 2 + STAIR_W / 2 - 0.55;        // stair centre lines, tucked 0.55 m under the deck's edge
  for (const s of SIDES) {
    // the elevator: a red tower rising through the stationhouse's north corner (0.15 m proud of its north wall, 0.25 m of
    // its side wall), its ground-floor door inside the building, its car door at platform level on the inboard face
    const top = surf(EL.v);
    put(K.elevatorTower({ width: EL.w, depth: EL.d, height: top + 4.6, doors: [{ face: "-z", y: top }] }), s * (DECKW / 2 + 1.5), 0, EL.v, side(s));
    // the stair and the escalators: one red enclosure rising south out of the stationhouse's roof (their feet are inside
    // it, 6 m from the elevator) to a landing on the platform's outer edge: the stair in the outer half, an escalator pair
    // in the inner half; a red box on the building's side at their foot, up to the elevator tower (no door: the way in
    // is through the stationhouse)
    const foot = -54, run = 24, rise = surf(foot + run) - 0.02;
    const enc = { rise, run, width: STAIR_W / 2, height: 4.2, landingBottom: 0.1, landingTop: 3.5, legs: false };
    const boxN = EL.v + EL.w / 2 - 0.05;                          // the box's north face, just inside the tower's south face
    put(K.elevatorTower({ width: foot - boxN, depth: 5.0, height: 6.0, glass: false, doors: [] }), s * (SU + 0.4), 0, (foot + boxN) / 2, side(s));
    put(K.stairEnclosure({ ...enc, landings: 0, walls: s > 0 ? [true, false] : [false, true] }), s * (SU + STAIR_W / 4), 0, foot, ALONG_W);
    put(K.stairEnclosure({ ...enc, kind: "escalator", walls: s > 0 ? [false, true] : [true, false] }), s * (SU - STAIR_W / 4), 0, foot, ALONG_W);
    skirt(s * SU, foot, run, rise);
  }
  // two low service buildings north of the stationhouse, under the deck: the plan's two small rectangles in a paved yard
  // (their use isn't labelled; 3.2 m tall is assumed)
  { const sb = K.builder("service buildings");                   // formed concrete, a metal coping, steel doors and louvres (assumed)
    for (const [u0, u1, v0, v1] of [[-6.3, -3.1, -80.2, -69.7], [3.1, 6.3, -77.6, -69.7]]) {
      sb.box("formed", u0, u1, 0, 3.2, v0, v1, 3, "y-"); K.ibox(sb, "darkSteel", u0 - 0.06, u1 + 0.06, 3.1, 3.3, v0 - 0.06, v1 + 0.06); K.ibox(sb, "platform", u0 + 0.2, u1 - 0.2, 3.28, 3.33, v0 + 0.2, v1 - 0.2);
      for (const v of [v0 + 2, v1 - 2.4]) { const w = u0 < 0 ? u0 : u1, o = Math.sign(w); K.ibox(sb, "stainless", w - o * 0.02, w + o * 0.05, 0, 2.2, v - 0.55, v + 0.55); for (let k = 0; k < 5; k++) K.ibox(sb, "darkSteel", w - o * 0.02, w + o * 0.05, 1.3 + k * 0.2, 1.4 + k * 0.2, v + 1, v + 2.2); }
    }
    put(sb.done(), 0, 0, 0); }

  // ======== the exit-only auxiliary entrance (south of 103rd) ========
  for (const s of SIDES) {
    const ev = 28.5;                                             // the exit enclosure's centre (2025 aerial, VIS04)
    put(K.exitEnclosure({ width: 4.8, depth: 9.0, height: 4.4, turnstiles: 3, sign: "Stop! No entry" }), s * SU, 0, ev, Math.PI);
    const foot = ev + 4.5, run = 18, rise = surf(foot + run) - 0.02;
    put(K.stairEnclosure({ rise, run, width: STAIR_W, height: 4.2, landingBottom: 0.1, landingTop: 3.5, legs: false, landings: 0 }), s * SU, 0, foot, ALONG_W);
    skirt(s * SU, foot, run, rise);
  }
  // (version 4: no elevator south of 103rd. Version 3's tower at the east platform's south end is gone: CTA's September 2025
  // deck puts the elevators in the main stationhouse, and VIS03 and VIS04 show only the exit enclosures and their stairs.)

  // ======== the plazas ========
  const plazaU0 = EGG[1] + 0.1, plazaU1 = 14.2;
  const pav = (v0, v1) => put(K.pavers({ width: plazaU1 - plazaU0, depth: v1 - v0, bandEvery: 7, bands: "z", colours: ["#b0aaa3", "#a69e96", "#9a8f86", "#a69e96", "#b0aaa3", "#b5b2ae", "#938478"] }), (plazaU0 + plazaU1) / 2, 0.0, (v0 + v1) / 2);
  pav(-83.3, -10.2); pav(10.2, 60);
  // planters: the prairie beds at the plaza corners on 103rd (VIS01, VIS04) and along the stationhouse
  for (const [u, v, w, d, sd] of [[-6.5, -13.8, 8, 3.4, 1], [9.5, -15, 6, 3.6, 2], [-6.8, 13.6, 7.5, 3.4, 3], [10.2, 14.5, 6.5, 3.6, 4],
    [10.5, 44, 5, 2.6, 5]]) put(K.planter({ width: w, depth: d, seed: sd }), u, 0, v);
  // bollards along the plazas' street edges and round the bus area
  for (let u = plazaU0 + 0.6; u <= 13.6; u += 1.7) { if (Math.abs(u - 0) < 2) continue; put(K.bollard(), u, 0, -10.9); put(K.bollard(), u, 0, 10.9); }
  for (let v = -20; v <= -13; v += 1.6) put(K.bollard(), 5.4, 0, v);
  // the "WASHINGTON HEIGHTS" seat block in front of the pier (VIS02), benches, bins
  put(K.seatBlock({ text: "WASHINGTON HEIGHTS", length: 4.6 }), 0.6, 0, -19.4);
  put(K.seatBlock({ text: "WASHINGTON HEIGHTS", length: 3.4 }), -4.5, 0, 26, Math.PI / 2);
  put(K.bench(), 4.4, 0, -25, Math.PI); put(K.trashCan(), 3.2, 0, -27);
  // bike racks and a Divvy dock (VIS01, VIS03), the pylon with the blue roundel, light poles
  put(K.bikeRack({ n: 8 }), 11.8, 0, -24, ALONG_W);
  put(K.divvyDock({ n: 10 }), 6.0, 0, 51.5, ALONG_W);                 // under the deck's east edge (VIS03)
  put(K.bikeRack({ n: 6 }), -9.6, 0, 34, ALONG_W);
  put(K.pylon({ name: "103rd" }), 2.6, 0, -25);                     // the roundel pylon beside the north pier (VIS01, VIS02)
  put(K.monolith({ name: "103rd", line2: "Station" }), 6.2, 0, 41);  // the tall standing sign in the south plaza (VIS03)
  for (const [u, v] of [[-10.6, -16], [9.8, -31], [-12.5, -46], [-9.6, 17], [9.6, 23], [-9.6, 40], [9.6, 42]]) put(K.lightPole(), u, 0, v, u < 0 ? 0 : Math.PI);
  // bus shelters on 103rd, west of Eggleston and east of the plaza
  put(K.busShelter(), -27, 0, -9.0); put(K.busShelter(), -27, 0, 9.0, Math.PI);
  // the red sawtooth screen along the east side, toward the railroad (VIS02)
  for (const [v0, v1] of [[-78, -11], [11, 60]]) put(K.fence({ length: v1 - v0, pitch: 8, lo: 2.4, hi: 3.7, saw: true }), 14.6, 0, v0, ALONG_W);

  // ======== trees, people, the bus ========
  const T = [];
  for (let v = -78, i = 0; v <= 56; v += 11, i++) if (v < -12 || v > 50) T.push({ u: EGG[0] - 1.6, v, height: 8.5 + (i % 3), crown: 2.8 + (i % 2) * 0.6, seed: 10 + i });
  for (const [u, v, i] of [[-24, -30, 2], [-10.6, 52, 3], [12.8, -33, 4], [12.6, 36, 5], [-30, -14, 6], [-31, 14, 7],
    [30, -16, 8], [-24, 60, 9], [-36, -40, 11]]) T.push({ u, v, height: 8 + (i % 3) * 1.2, crown: 2.6 + (i % 2) * 0.7, seed: 40 + i });
  put(K.trees(T.map(({ u, v, ...t }) => ({ x: u, z: v, ...t }))), 0, 0, 0);
  // tree grates (2026-11-28: no tree stands on bare paving): Eggleston's street trees in its west sidewalk, the plazas' on the pavers
  { const gb = K.builder("tree grates");
    for (const t of T) if ((t.u > EGG[0] - 3.2 && t.u < EGG[0]) || (t.u > plazaU0 && t.u < plazaU1 && Math.abs(t.v) > 10.2)) K.ibox(gb, "darkSteel", t.u - 0.75, t.u + 0.75, 0, 0.08, t.v - 0.75, t.v + 0.75);
    put(gb.done(), 0, 0, 0); }
  // people: on the platforms, in the plazas, at the stops
  for (const s of SIDES) put(K.crowd({ n: 14, width: 80, depth: 2.6, seed: s > 0 ? 11 : 12, walkers: 0.3 }), s * (EDGE + 2.0), surf(-10), -14, side(s));
  put(K.crowd({ n: 14, width: 16, depth: 9, seed: 21, walkers: 0.6 }), 0, 0, -16);
  put(K.crowd({ n: 10, width: 18, depth: 20, seed: 22, walkers: 0.6 }), 2, 0, 30);
  put(K.crowd({ n: 4, width: 4, depth: 1.4, seed: 23, walkers: 0 }), -27, 0, -10.4);
  // CTA bus 7900 on 103rd, eastbound, crossing Eggleston (VIS01, back-projected from its solved camera)
  put(K.bus({ route: "103", dest: "103rd ST", number: "7900" }), -16, 0, 2.6, 0);

  // ======== the streets, the railroad beside the station ========
  flat("lawn", -45, 32, -84, 64, -0.03);
  // Each layer lies 2 cm or more above the one under it: lawn -0.03, asphalt 0, bus lanes 0.022, paint 0.045, sidewalks 0.05,
  // curbs and ramp plates 0.08
  const EG0 = EGG[0], EG1 = EGG[1], EGM = (EG0 + EG1) / 2, RAMP_W = 12;                        // RAMP_W: where 103rd starts up to the railroad
  flat("asphalt", -60, RAMP_W, -7, 7, 0.0);                                                  // W 103rd St
  flat("asphalt", EG0, EG1, -84, -7, 0.0); flat("asphalt", EG0, EG1, 7, 64, 0.0);            // S Eggleston Ave, two-way
  for (const s of SIDES) { const v = (a, b, k, u0, u1, y) => flat(k, u0, u1, Math.min(s * a, s * b), Math.max(s * a, s * b), y), far = s < 0 ? 84 : 64;
    v(7, 10.2, "sidewalk", -60, EG0, 0.05); v(7, 10.2, "sidewalk", EG1, 14.6, 0.05); v(10.2, far, "sidewalk", EG0 - 3.2, EG0, 0.05);
    v(s < 0 ? 83.3 : 60, far, "sidewalk", EG1, EG1 + 1.6, 0.05);
    const curb = (u0, u1, v0, v1) => box("curb", u0, u1, 0, 0.08, Math.min(s * v0, s * v1), Math.max(s * v0, s * v1));
    curb(-60, EG0 - 4, 6.98, 7.16); curb(EG0 - 0.4, EG0 + 0.0, 6.98, 7.16); curb(EG1 + 4, 14.6, 6.98, 7.16); curb(EG0 - 0.16, EG0 + 0.02, 10.4, far); curb(EG1 - 0.02, EG1 + 0.12, 10.4, far);
    // curb ramps: brick-red tactile plates where each crosswalk meets the sidewalk
    for (const u of [EG0 - 3.4, EG1 + 1.0]) box("busRed", u + 0.2, u + 2.4, 0, 0.08, Math.min(s * 7.15, s * 7.75), Math.max(s * 7.15, s * 7.75));
    for (const [a, b] of [[EG0 - 0.75, EG0 - 0.15], [EG1 + 0.15, EG1 + 0.75]]) box("busRed", a, b, 0, 0.08, Math.min(s * 7.9, s * 9.7), Math.max(s * 7.9, s * 9.7));
    // crosswalks: bars laid along the traffic, stepped across the street (VIS01, the aerial; until December 2026 they ran the wrong way)
    for (let k = 0; k < 7; k++) { const u = EG0 + 0.45 + k * 1.15; box2(u, u + 0.6, s * 7.4, s * 10); }
    for (let u = EG0 + (s < 0 ? 0.3 : 4.3); u < EG0 + 0.4 + (s < 0 ? 0 : 4); u += 9) box2(u, u + 3.6, s * 11, s * 11.45);          // stop lines
  }
  function box2(u0, u1, v0, v1) { flat("white", u0, u1, Math.min(v0, v1), Math.max(v0, v1), 0.045); }
  for (const u of [EG0 - 3.4, EG1 + 0.8]) for (let k = 0; k < 11; k++) box2(u, u + 2.8, -6.6 + k * 1.24, -6.0 + k * 1.24);
  box2(EG0 - 4.9, EG0 - 4.45, 0.3, 6.7); box2(EG1 + 4.6, EG1 + 5.05, -6.7, -0.3);             // stop lines on 103rd
  for (const [a, b] of [[-60, EG0 - 5], [EG1 + 5.2, RAMP_W]]) { for (const dv of [-0.14, 0.14]) flat("yellow", a, b, dv - 0.05, dv + 0.05, 0.045); for (let u = a + 1; u < b - 2; u += 6) box2(u, u + 2.4, (a < EG0 ? 1 : -1) * 3.48, (a < EG0 ? 1 : -1) * 3.6); }
  for (const [a, b] of [[-84, -12], [12, 64]]) for (const du of [-0.14, 0.14]) flat("yellow", EGM + du - 0.05, EGM + du + 0.05, a, b, 0.045);
  flat("busRed", -60, EG0 - 5, -6.95, -3.6, 0.022); flat("busRed", EG1 + 5.2, RAMP_W, 3.6, 6.95, 0.022);   // bus-only lanes, softly edged in white
  box2(-60, EG0 - 5, -3.62, -3.5); box2(EG1 + 5.2, RAMP_W, 3.5, 3.62);
  quad("busOnly", [-36, 0.045, -6.6], [-31, 0.045, -6.6], [-31, 0.045, -4.0], [-36, 0.045, -4.0]);
  quad("busOnly", [8, 0.045, 6.6], [3, 0.045, 6.6], [3, 0.045, 4.0], [8, 0.045, 4.0]);
  // the Union Pacific: ballast, ties, rails; its crossing of 103rd; the gates
  for (const t of UP_TRACKS) {
    prismV("ballast", -84, 64, [[t - 2.4, 0], [t + 2.4, 0], [t + 1.6, 0.35], [t - 1.6, 0.35]]);
    const tb = K.builder("ties"); for (let v = -83.6; v < 64; v += 0.6) if (Math.abs(v) > 7.2) K.ibox(tb, "wood", t - 1.3, t + 1.3, 0.3, 0.48, v - 0.11, v + 0.11); put(tb.done(), 0, 0, 0);
    for (const r of [-0.7175, 0.7175]) box("rail", t + r - 0.035, t + r + 0.035, 0.5, 0.67, -84, 64);
  }
  // 103rd St climbs to the crossing on short ramps, its panels just under the rails' heads (until December 2026 the panels
  // were a sheet 0.55 m up with the street running flat underneath)
  prismV("asphalt", -7, 7, [[RAMP_W, 0], [40, 0], [33.4, 0.0], [27.6, 0.6], [17.6, 0.6]]);
  for (const t of UP_TRACKS) { box("formed", t - 0.62, t + 0.62, 0.55, 0.645, -6.9, 6.9); for (const o of [-1.25, 1.25]) box("formed", t + o - 0.42, t + o + 0.42, 0.55, 0.645, -6.9, 6.9); }
  flat("asphalt", 33.4, 40, -7, 7, 0.02);
  // Each gate stands at the right-hand curb of the lanes it stops (west of the tracks on the south curb for eastbound
  // traffic, east of them on the north curb for westbound), its arm across those lanes to 1.3 m short of the centre line.
  // (Until 2026-12-04 the arms ran along 103rd St, beside it, from the opposite corners.)
  for (const [u, v, dir] of [[17.6, 8.6, 1], [27.6, -8.6, -1]]) {
    box("darkSteel", u - 0.12, u + 0.12, 0, 4.2, v - 0.12, v + 0.12); box("darkSteel", u - 0.1, u + 0.1, 1.05, 1.37, Math.min(v + dir * 0.7, v - dir * 0.36), Math.max(v + dir * 0.7, v - dir * 0.36));   // the arm's pivot and counterweight
    for (let i = 0; i < 7; i++) { const a = v - dir * (0.3 + i), b = v - dir * (1.3 + i); box(i % 2 ? "busRed" : "white", u - 0.06, u + 0.06, 1.15, 1.27, Math.min(a, b), Math.max(a, b)); }
  }

  // ======== the meshes ========
  for (const [k, q] of Object.entries(B)) {
    if (!q.p.length) continue;
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(q.p, 3));
    geo.setAttribute("uv", new THREE.Float32BufferAttribute(q.uv, 2));
    geo.computeVertexNormals();
    const m = new THREE.Mesh(geo, M[k]);
    m.name = k;
    S.add(m);
  }
  // merge the kit parts by material (the people and the trees' vertex-coloured crowns are kept as they are)
  S.remove(KIT);
  const baked = K.bake(KIT, "station");
  S.add(baked);
  return g;
}
