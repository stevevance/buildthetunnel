// The island entrance to the CTA Blue Line's Chicago station (800 N Milwaukee Ave, the Milwaukee-Dearborn subway of
// 1951): the stairway from the traffic island in the middle of the Chicago / Milwaukee / Ogden intersection down to the
// north end of the mezzanine. In the "Your New Blue" program (2019-20) CTA rebuilt the station and put a new "entry kiosk"
// over each stair opening; the island's, a steel enclosure made off site and set on a new concrete foundation, went in
// February 6-24, 2020. For the cab-ride film (brag-output/2026-11-24-cab-ride-hyde-rogers), as a shareable module like
// salt-shed.js. It replaces OpenStreetMap's box there (city-wide.js, building i = 9491, 6.3 x 1.9 m, drawn 6 m tall).
//
// What it draws:
//   - The kiosk: 7.9 m long and 2.5 m wide, its long side along Milwaukee Ave (bearing 309 degrees, to the north-west),
//     3.5 m to the top of its flat roof. A curb-high plinth, brushed-steel panels to 1.0 m along both sides and the closed
//     south-east end, glass above them to the roof, dark painted steel posts every 1.3 m, a flat roof with a 0.5 m fascia.
//   - The stair opening inside, dark, with the first treads picked out in the granite of the 2019-20 rebuild, and a
//     handrail down each side. The open end, to the north-west (toward Chicago Ave and the island's crosswalks).
//   - CTA signs on the fascia at both ends and both sides: the station name, "Chicago", in white on CTA's dark gray, over a
//     band of the Blue Line's blue with "Blue Line" in it; and a round "L"-style blue roundel at the open end.
//
// Where the numbers come from:
//   - Which entrance and when: Chicago-L.org's station page (the island stairway closed for the kiosk February 6-24, 2020;
//     the other two stairways got theirs the same winter) and CTA's "Your New Blue" improvements page ("new entry kiosks at
//     each stair opening", granite treads and risers, glazed tile, lighting), with its rendering of a kiosk at Grand
//     (model-library/chicago-blue-entrance/refs/cta-ynb-grand-rendering.jpg: a steel-framed glass kiosk, steel panels low on the sides,
//     the station's sign high on the end).
//   - Where: OpenStreetMap (November 2026): the railway=subway_entrance node 2162253293 (-87.6550095, 41.8961233) on the
//     island, and its building, city-wide.js i = 9491. The station node is 736035818.
//   - Size and height: Cook County's 2022 LiDAR (ISGS, IL_Cook_DSM_2022 and IL_Cook_DTM_2022, US survey feet x
//     0.3048006096), sampled every 0.5 m in the kiosk's own frame: a flat top 3.5 m over the island (DTM median 180.67 m
//     NAVD88), 7.9 m (+-0.5) by 2.5 m (+-0.5), its middle 0.25 m south-east of OSM's box and its axis along OSM's.
//   Assumed: which end is open (the north-west; the LiDAR can't tell), the panel and post spacing and their colors (the
//   brushed steel and dark gray of the Grand rendering), the glass all the way to the roof, the signs' layout and where
//   they hang, the roundel, the handrails, the stair's look from above. Not seen in any photograph taken since 2020 that
//   is allowed here (Commons has only platform views); the kiosk's real colors and signs want checking.
//   Left out: the island's curbs and paving (the city layer draws the island), the traffic signal and light poles the
//   LiDAR shows beside it.
//
// The rest of the station's kiosks, and Grand's (buildBlueLineKiosks, BLUE_LINE_KIOSKS): the same kiosk, at the north
// stairway (north side of Chicago Ave, i = 9492) and the west one (south-west corner, i = 9493), and at Grand's three
// (521 N Milwaukee; on Halsted St north of Grand, i = 9490; north side of Grand, i = 9488; south side, i = 9489). Each from
// the 2022 LiDAR in strips along its axis (3.4-3.5 m tall, 8.0-8.4 x 2.5 m, square to the street grid), the OSM
// subway_entrance nodes, and Nearmap's vertical of March 9, 2026 (model-library/chicago-blue-entrance/private/; with Steven's OK),
// which shows the kiosks' roofs blue (the island's too; the model's are gray, kept as first built) and the one on Halsted
// darker. Each OSM node sits 0.4-1.3 m inside one end, the end away from the intersection: taken as the open end, the
// stair running down toward the mezzanine under the intersection (assumed). By that rule the island kiosk would open to
// the south-east (its node, 2162253293, is 0.1 m inside that end), not the north-west drawn here: unverified.
//   Reference images: model-library/chicago-blue-entrance/chicago-blue-entrance.md.
//
//   import * as THREE from "three";
//   import { buildChicagoBlueEntrance, chicagoBlueEntranceSite, buildBlueLineKiosks, blueLineKiosksSite } from "./chicago-blue-entrance.js";
//   scene.add(buildChicagoBlueEntrance({ THREE }), buildBlueLineKiosks({ THREE }));
//
// Coordinates are local meters, x east, z south, y up, from `origin` ([lon, lat]; by default the film's, Roosevelt Rd at the
// lakefront). Pass { origin: CHICAGO_BLUE_ENTRANCE_CENTRE } to have the kiosk's middle at (0, 0, 0). It needs a browser (or
// another DOM with <canvas>): the signs are painted on canvas textures.
export const CHICAGO_BLUE_ENTRANCE_CENTRE = [-87.655051, 41.89614];    // the middle of the kiosk's roof, +-0.5 m
const FILM_ORIGIN = [-87.620063, 41.863968];

// the island kiosk's own frame: a along it (to the north-west, the open end), c across it (to the north-east)
const AX = [-0.7762, -0.6305];                                   // along, as [x, z]: bearing 309.1 degrees
const LEN = 7.9, WID = 2.5, TOP = 3.5, FASCIA = 0.5, PANEL = 1.0, PLINTH = 0.15, BAY = 1.3;

// The station's other entrances, and Grand's (521 N Milwaukee, the same subway and the same 2019-20 kiosks): each kiosk's
// middle ([lon, lat], +-0.5 m), the bearing of its axis toward its open end (degrees clockwise from north), its length and
// width (m), its station and the city-wide.js box it replaces. Sizes and middles from the 2022 LiDAR (3.4-3.5 m tall, every
// one); the axes square to the street grid. The open end is the one by OpenStreetMap's subway_entrance node (each node is
// 0.4-1.3 m inside one end), away from the intersection, so the stair runs down toward the mezzanine under it (assumed).
export const BLUE_LINE_KIOSKS = [
  { id: "chicago-north", name: "Chicago", centre: [-87.654978, 41.896363], bearing: 90, len: 8.3, wid: 2.5, osm: 2162253295, city: 9492 },
  { id: "chicago-west", name: "Chicago", centre: [-87.655605, 41.896182], bearing: 270, len: 8.0, wid: 2.5, osm: 2162253294, city: 9493 },
  { id: "grand-halsted", name: "Grand", centre: [-87.647725, 41.891527], bearing: 0, len: 8.4, wid: 2.5, osm: 369631470, city: 9490 },
  { id: "grand-north", name: "Grand", centre: [-87.648042, 41.891264], bearing: 270, len: 8.3, wid: 2.5, osm: 3654876207, city: 9488 },
  { id: "grand-south", name: "Grand", centre: [-87.647854, 41.891109], bearing: 270, len: 8.3, wid: 2.5, osm: 9282112426, city: 9489 },
];
const axisOf = (bearing) => { const b = bearing * Math.PI / 180; return [+Math.sin(b).toFixed(6), +(-Math.cos(b)).toFixed(6)]; };

function local(origin) {
  const KX = 111320 * Math.cos(origin[1] * Math.PI / 180), KY = 111070;
  return (lon, lat) => [(lon - origin[0]) * KX, (origin[1] - lat) * KY];
}
// a kiosk's footprint and a meter round it, as a closed ring of local meters [x0, z0, x1, z1, ..., x0, z0]
function ring(origin, centre, ax, len, wid) {
  const [cx, cz] = local(origin)(...centre), ex = [-ax[1], ax[0]];
  const P = (a, c) => [cx + a * ax[0] + c * ex[0], cz + a * ax[1] + c * ex[1]];
  const a = len / 2 + 1, c = wid / 2 + 1;
  const r = [P(-a, -c), P(a, -c), P(a, c), P(-a, c)].flat();
  return [...r, r[0], r[1]];
}
// The ground the model stands on, as closed rings, for clearing OpenStreetMap's buildings: the island kiosk and a meter
// round it (it takes in city-wide.js i = 9491).
export function chicagoBlueEntranceSite(origin = FILM_ORIGIN) {
  return [ring(origin, CHICAGO_BLUE_ENTRANCE_CENTRE, AX, LEN, WID)];
}
// The same for the other kiosks (city-wide.js i = 9488, 9489, 9490, 9492, 9493).
export function blueLineKiosksSite(origin = FILM_ORIGIN) {
  return BLUE_LINE_KIOSKS.map((k) => ring(origin, k.centre, axisOf(k.bearing), k.len, k.wid));
}

export function buildChicagoBlueEntrance({ THREE, origin = FILM_ORIGIN }) {
  const root = kiosk(THREE, origin, CHICAGO_BLUE_ENTRANCE_CENTRE, AX, LEN, WID, "Chicago");
  root.name = "chicago-blue-entrance";
  return root;
}
export function buildBlueLineKiosks({ THREE, origin = FILM_ORIGIN }) {
  const root = new THREE.Group();
  root.name = "blue-line-kiosks";
  for (const k of BLUE_LINE_KIOSKS) {
    const one = kiosk(THREE, origin, k.centre, axisOf(k.bearing), k.len, k.wid, k.name);
    one.name = k.id; root.add(one);
  }
  return root;
}

// One kiosk: its middle at `centre`, open toward `ax` ([x, z], a unit vector), `len` by `wid`, signed `name`.
function kiosk(THREE, origin, centre, ax, len, wid, name) {
  const [cx, cz] = local(origin)(...centre), root = new THREE.Group();
  root.position.set(cx, 0, cz);
  const g = new THREE.Group();                                   // in the kiosk's frame: x along (toward the open end), z across (to its right), y up
  g.rotation.y = Math.atan2(-ax[1], ax[0]);                      // turns local +x onto ax
  root.add(g);

  const mat = (color, o = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.6, metalness: 0.1, ...o });
  const STEEL = mat(0x3a3e42, { roughness: 0.5, metalness: 0.4 });          // the dark painted frame
  const BRUSHED = mat(0xa9adb0, { roughness: 0.35, metalness: 0.6 });       // the low panels
  const CONCRETE = mat(0xb9b6ae, { roughness: 0.9 });
  const GLASS = new THREE.MeshStandardMaterial({ color: 0xbcd3dc, roughness: 0.08, metalness: 0.2, transparent: true, opacity: 0.32, depthWrite: false, side: THREE.DoubleSide });
  const DARK = mat(0x1d1f22, { roughness: 0.95 });
  const GRANITE = mat(0x6e6c6a, { roughness: 0.7 });
  const box = (w, h, d, m, x, y, z) => { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); b.position.set(x, y, z); g.add(b); return b; };

  const hl = len / 2, hw = wid / 2, roofY = TOP - FASCIA;
  // the plinth: a concrete curb round the opening
  box(len, PLINTH, 0.3, CONCRETE, 0, PLINTH / 2, hw - 0.15);
  box(len, PLINTH, 0.3, CONCRETE, 0, PLINTH / 2, -hw + 0.15);
  box(0.3, PLINTH, wid, CONCRETE, -hl + 0.15, PLINTH / 2, 0);
  // the stair opening: dark, the top treads in granite, stepping away from the open (+x) end
  box(len - 0.6, 0.02, wid - 0.6, DARK, 0, 0.03, 0);
  for (let k = 0; k < 7; k++) box(0.12, 0.02, wid - 0.7, GRANITE, hl - 0.9 - k * 0.3, 0.045, 0);
  // the low steel panels, both sides and the closed end
  box(len, PANEL - PLINTH, 0.06, BRUSHED, 0, (PANEL + PLINTH) / 2, hw - 0.03);
  box(len, PANEL - PLINTH, 0.06, BRUSHED, 0, (PANEL + PLINTH) / 2, -hw + 0.03);
  box(0.06, PANEL - PLINTH, wid, BRUSHED, -hl + 0.03, (PANEL + PLINTH) / 2, 0);
  // the glass over them, to the fascia
  const pane = (w, x, z, ry) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, roofY - PANEL), GLASS);
    m.position.set(x, (roofY + PANEL) / 2, z); m.rotation.y = ry; m.renderOrder = 2; g.add(m);
  };
  pane(len, 0, hw - 0.03, 0); pane(len, 0, -hw + 0.03, 0); pane(wid, -hl + 0.03, 0, Math.PI / 2);
  // the posts: every BAY along both sides, and the corners; the rails at the top of the panels
  const nb = Math.round(len / BAY);
  for (let k = 0; k <= nb; k++) {
    const x = -hl + 0.05 + k * (len - 0.1) / nb;
    for (const z of [hw - 0.05, -hw + 0.05]) box(0.1, roofY, 0.1, STEEL, x, roofY / 2, z);
  }
  box(0.1, roofY, 0.1, STEEL, -hl + 0.05, roofY / 2, 0);
  for (const z of [hw - 0.05, -hw + 0.05]) box(len, 0.08, 0.1, STEEL, 0, PANEL, z);
  box(0.1, 0.08, wid, STEEL, -hl + 0.05, PANEL, 0);
  // the roof: a slab and its fascia, overhanging 0.15 m
  box(len + 0.3, FASCIA, wid + 0.3, STEEL, 0, roofY + FASCIA / 2, 0);
  box(len + 0.2, 0.04, wid + 0.2, mat(0x8d9093, { roughness: 0.8 }), 0, TOP + 0.02, 0);
  // the handrails down each side of the stair
  for (const z of [hw - 0.35, -hw + 0.35]) {
    box(len - 1.2, 0.05, 0.05, BRUSHED, 0.1, 0.95, z);           // (level: the stair's fall is below the street)
    for (const x of [hl - 0.6, -hl + 0.8]) box(0.05, 0.95, 0.05, BRUSHED, x, 0.475, z);
  }

  // the signs, on canvas: "Chicago" in white on CTA dark gray, over a Blue Line band
  const sign = (wM, hM) => {
    const W = 1024, H = Math.round(W * hM / wM), cv = document.createElement("canvas");
    cv.width = W; cv.height = H;
    const x = cv.getContext("2d");
    x.fillStyle = "#2b2d2f"; x.fillRect(0, 0, W, H);
    const band = Math.round(H * 0.34);
    x.fillStyle = "#00a1de"; x.fillRect(0, H - band, W, band);
    x.fillStyle = "#ffffff"; x.textBaseline = "middle";
    x.font = `bold ${Math.round((H - band) * 0.62)}px Helvetica, Arial, sans-serif`;
    x.fillText(name, H * 0.25, (H - band) / 2);
    x.font = `bold ${Math.round(band * 0.6)}px Helvetica, Arial, sans-serif`;
    x.fillText("Blue Line", H * 0.25, H - band / 2);
    const tex = new THREE.CanvasTexture(cv);
    tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4;
    return new THREE.MeshStandardMaterial({ map: tex, roughness: 0.6 });
  };
  const signAt = (wM, x, z, ry) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(wM, FASCIA - 0.08), sign(wM, FASCIA - 0.08));
    m.position.set(x, roofY + FASCIA / 2, z); m.rotation.y = ry; g.add(m);
  };
  signAt(3.6, 0, hw + 0.151, 0);                                  // the north-east side
  signAt(3.6, 0, -hw - 0.151, Math.PI);                           // the south-west side
  signAt(wid, hl + 0.151, 0, Math.PI / 2);                        // the open end
  signAt(wid, -hl - 0.151, 0, -Math.PI / 2);                      // the closed end
  // the roundel at the open end: a blue disc on a short post off the corner, 2.6 m up
  const disc = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.05, 32), mat(0x00a1de, { roughness: 0.4 }));
  disc.rotation.z = Math.PI / 2; disc.position.set(hl + 0.05, 2.55, hw + 0.45); g.add(disc);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.035, 8, 32), mat(0xffffff, { roughness: 0.4 }));
  ring.rotation.y = Math.PI / 2; ring.position.set(hl + 0.085, 2.55, hw + 0.45); g.add(ring);
  box(0.06, 0.06, 0.45, STEEL, hl + 0.05, 2.55, hw + 0.2);
  return root;
}
