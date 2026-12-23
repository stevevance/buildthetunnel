// Woodlawn Social, 1021-1043 E. 63rd St and 6300-6312 S. Greenwood Ave, Woodlawn, Chicago: a proposed six-story building
// with 64 affordable apartments over two shops, for Chicago Cityscape's Real-Time Development Map. The building and its own
// site only; the corner parcel at Ellis Ave isn't part of the project and isn't drawn.
//
// Developer Preservation of Affordable Housing (POAH), architect HED. Zoning matter O2026-0030586, introduced December 8,
// 2026. Drawn from the application's sheets A-00 to A-04, revised November 20, 2026: site and landscape plan, plans of level 1
// and levels 2 to 6, four elevations. The 2023 design (Koning Eizenberg and HED: five stories and ten townhomes) isn't used.
//
// Local metres: x east, y up, z south; y = 0 is Level 1. Drawn in feet in the site's own frame: u east and v south from the
// site's north-west corner, h up; the frame is turned 0.765 degrees, parallel to the lot's north line.
//
//   PRINTED ON THE SHEETS
//   - The site: 233'-9" along 63rd St, 149'-0" along Greenwood Ave, with the alley's jog 86'-9" from the west and 23'-6" deep;
//     setbacks 15'-8" (east), 10'-0" (west), 20'-0" (rear); plaza at most 70 by 50 ft; at least 21 parking spaces.
//   SCALED from the sheets (about 0.4 ft either way): both floor plates, every window, panel, door and brick joint, the paths,
//     fences, trees, stalls, islands, loading area, curbs.
//   HEIGHT: as drawn, 70.9 ft to the white parapets and 74 ft to the gray ones; floors 11 ft apart. The "80'-0" MAX." label
//     is the zoning limit, not the drawn height: by the sheets' scale its line is 68.4 ft up.
//   PLACE: Cook County's 2025 parcels. Their 63rd St line is 4 ft shorter than the printed one, so the model keeps the
//     printed width and splits the difference as the street curbs on the 2025 aerial show (2 ft at each end).
//   ASSUMED: the windows facing the plaza on the two gray wings (seen only edge-on, or not at all), roof units, plant species,
//     the plaza beds' outlines, benches, the parapets' thickness, shades behind the glass, brick and pavement tones.
//
// Options: `parking` (on: 21 stalls, the loading area, the private drive and the alley; off: that ground is left bare).
//
// Sources and notes: model-library/woodlawn-social/woodlawn-social.md
//   Size: about 59,000 triangles, 34 materials; one mesh per material, InstancedMesh for repeated parts, canvas textures up to 1024 px.
//
//   import { buildWoodlawnSocial, woodlawnSocialSite } from "./woodlawn-social.js";
//   scene.add(buildWoodlawnSocial({ THREE, origin: city.origin }));

const FT = 0.3048;
const LOT_NW = [-87.6001486, 41.7803875], TURN = 0.765 * Math.PI / 180;   // the site's north-west corner; its north line's turn
export const WOODLAWN_SOCIAL_CENTRE = [-87.5997203, 41.7802546];                  // the middle of the building (u 116, v 50)
export const WOODLAWN_SOCIAL_BBOX = [-87.60033, 41.77997, -87.59921, 41.78044];   // [west, south, east, north]
const KX = (lat) => 111320 * Math.cos(lat * Math.PI / 180), KY = 111070;

// Site feet (u, v) to metres from the centre
const CT = Math.cos(TURN), ST = Math.sin(TURN);
const O = [(LOT_NW[0] - WOODLAWN_SOCIAL_CENTRE[0]) * KX(WOODLAWN_SOCIAL_CENTRE[1]), (WOODLAWN_SOCIAL_CENTRE[1] - LOT_NW[1]) * KY];
const toXZ = ([u, v]) => [O[0] + (u * CT + v * ST) * FT, O[1] + (-u * ST + v * CT) * FT];
const LOT = [[0, 0], [233.75, 0], [233.75, 149], [86.9, 149], [86.9, 126.3], [0, 126.3]];

// The site, as closed rings of local metres [x, z, ...] from `origin`: clears the city's buildings, and the map's `replaces`
export function woodlawnSocialSite(origin = WOODLAWN_SOCIAL_CENTRE) {
  const cx = (WOODLAWN_SOCIAL_CENTRE[0] - origin[0]) * KX(origin[1]), cz = (origin[1] - WOODLAWN_SOCIAL_CENTRE[1]) * KY;
  return [[...LOT, LOT[0]].flatMap((p) => { const [x, z] = toXZ(p); return [x + cx, z + cz]; })];
}
export const woodlawnSocialBuildingFootprints = woodlawnSocialSite;           // the name the Development Map's list uses

// ---- heights, feet above Level 1, scaled from the elevations
const Y1 = 10.5, JOINT = [10.5, 23.5, 34.5, 45.6, 56.6], WHITE = 70.9, GRAY = 74, DARK = 70.1, ROOF = 68.4;   // JOINT: the brick joint under each upper floor
const SILL = (k) => 14.6 + 11.04 * k, WH = 6.2;                               // the upper floors' windows, k = 0 (2nd floor) to 4 (6th)

// ---- windows, read off the elevations floor by floor from the 2nd up. Each run is [from, to, kind] in the scanned sheet's
// pixels (9.63 to a foot): S a single window, L and R a wide one with its narrow light on the left or right, Y a yellow panel
const PX = 9.63, S = (x) => [x, x + 30, "S"], Lw = (x) => [x, x + 63, "L"], Rw = (x) => [x, x + 63, "R"], Y = (a, b) => [a, b, "Y"];
const N = (x) => 216.9 - (x - 22) / PX, SO = (x) => 15.2 + (x - 16) / PX, EA = (x) => 98.8 - (x - 20) / PX, WE = (x) => 8.5 + (x - 95) / PX;   // sheet pixels to u (north, south) or v (east, west)
const five = (r) => [r, r, r, r, r];
const NE = [[S(65), S(107), Y(137, 155), Lw(208), Y(271, 281)], [S(65), S(107), Y(180, 210), Lw(210)]], NW = [[Lw(1742), Y(1805, 1833), S(1859), S(1904)], [Y(1714, 1743), Lw(1743), S(1860), S(1905), Y(1935, 1969)]];
const WIN = {
  northEast: [NE[0], NE[1], NE[0], NE[1], NE[0]], northWest: [NW[0], NW[1], NW[0], NW[1], NW[0]],
  darkEast: five([Rw(342)]), darkWest: five([Lw(1611)]),
  grayEast: five([Lw(468), Y(531, 561), S(585), S(629)]), grayWest: five([S(1341), S(1384), Rw(1486), Y(1549, 1580)]),
  southWest: [[S(211), Y(299, 318), Rw(318)], [S(211), Rw(318)], [Y(192, 210), S(210), Rw(318)], [S(211), Y(299, 318), Rw(318)], [Y(192, 210), S(210), Rw(318)]],
  darkSouthWest: five([S(459)]), darkSouthEast: five([S(1566)]),
  southMid: [[Lw(742), S(861), S(957), Y(1033, 1052), S(1052), Lw(1180), S(1311)], [Lw(742), Y(842, 861), S(861), S(957), S(1052), Lw(1180), Y(1293, 1312), S(1312)],
    [Lw(742), S(861), S(957), S(1052), Y(1161, 1180), Lw(1180), S(1311)], [Lw(742), S(861), Y(938, 957), S(957), S(1052), Lw(1180), S(1311)], [Lw(742), Y(842, 861), S(861), S(957), S(1052), Lw(1180), Y(1293, 1312), S(1312)]],
  southEast: [[Lw(1686), Y(1808, 1827), S(1827)], [Lw(1686), S(1827)], [Y(1666, 1686), Lw(1686), S(1827)], [Lw(1686), Y(1808, 1827), S(1827)], [Y(1666, 1686), Lw(1686), S(1827)]],
  eastA: [[S(43), Y(177, 196), S(196), S(314), S(406)], [S(43), S(196), S(314), Y(344, 373), S(406)], [S(43), Y(73, 103), S(196), S(314), S(406)], [S(43), S(196), Y(284, 314), S(314), S(406)], [S(43), Y(166, 196), S(196), S(314), S(406)]],
  eastB: [[Lw(487), Y(550, 634), S(634), S(727), Y(757, 777), S(821)], [Lw(487), S(634), Y(706, 727), S(727), S(821)], [Lw(487), S(634), S(727), Y(757, 820), S(820)], [Y(444, 487), Lw(487), S(634), Y(706, 727), S(727), S(821)], [Lw(487), S(634), S(727), Y(757, 820), S(820)]],
  westA: [[S(122), S(229), Y(259, 298), S(316), Y(346, 365), S(427), Lw(541)], [Y(96, 122), S(122), Y(203, 229), S(229), S(314), S(427), Y(457, 541), Lw(541)], [S(122), Y(152, 171), S(230), S(316), Y(346, 383), S(427), Lw(541)],
    [Y(96, 122), S(122), Y(202, 229), S(229), S(314), S(426), Y(456, 474), Lw(541)], [S(120), Y(150, 169), S(227), S(314), S(426), Y(456, 541), Lw(541)]],
  westB: [[S(676), Y(706, 778), S(778), S(916)], [S(676), S(778), Y(898, 916), S(916)], [S(676), S(778), S(916)], [S(676), S(778), Y(808, 827), S(916)], [S(676), S(778), Y(878, 916), S(916)]],
};
// The white brick's upright joints, [floor, sheet pixel]
const SEAM = { northEast: [[0, 181], [3, 46], [4, 181]], northWest: [[0, 1846], [2, 1846], [4, 1846]], southWest: [[0, 272], [2, 272], [4, 272]], southEast: [[1, 1778], [3, 1778]],
  eastA: [[0, 122], [1, 389], [2, 122], [3, 257], [4, 122]], eastB: [[0, 706], [1, 590], [2, 467], [2, 885], [3, 793], [4, 706]], westA: [[0, 182], [0, 408], [1, 290], [2, 182], [2, 408], [3, 290], [4, 180], [4, 408]], westB: [[1, 854], [3, 854]] };

const rng = (seed) => () => {                                                 // seeded random (mulberry32)
  seed = (seed + 0x6D2B79F5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

// ---- geometry, in feet: x = u, y = h, z = v
const T0 = () => ({ p: [], u: [] });
const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const unit = (a) => { const l = Math.hypot(...a) || 1; return a.map((v) => v / l); };
function quad(T, a, b, c, d, n, uvs) {                                        // a-b-c-d facing n; uvs default to metres on the face
  const cr = cross(sub(b, a), sub(c, a));
  if (cr[0] * n[0] + cr[1] * n[1] + cr[2] * n[2] < 0) { [b, d] = [d, b]; if (uvs) uvs = [uvs[0], uvs[3], uvs[2], uvs[1]]; }
  let uv;
  if (Math.abs(n[1]) > 0.7) uv = (v) => [v[0] * FT, v[2] * FT];
  else { const l = Math.hypot(n[0], n[2]) || 1, tx = -n[2] / l, tz = n[0] / l; uv = (v) => [(v[0] * tx + v[2] * tz) * FT, v[1] * FT]; }
  const vs = [a, b, c, d], q = uvs || vs.map(uv);
  for (const i of [0, 1, 2, 0, 2, 3]) { T.p.push(...vs[i]); T.u.push(...q[i]); }
}
function box(T, x0, x1, y0, y1, z0, z1, skip = "") {                          // skip: faces nobody sees, of "x X y Y z Z" (capital: the far side)
  [x0, x1] = [Math.min(x0, x1), Math.max(x0, x1)]; [z0, z1] = [Math.min(z0, z1), Math.max(z0, z1)];
  const v = (i, j, k) => [i ? x1 : x0, j ? y1 : y0, k ? z1 : z0], on = (f) => !skip.includes(f);
  if (on("X")) quad(T, v(1, 0, 0), v(1, 1, 0), v(1, 1, 1), v(1, 0, 1), [1, 0, 0]);
  if (on("x")) quad(T, v(0, 0, 0), v(0, 0, 1), v(0, 1, 1), v(0, 1, 0), [-1, 0, 0]);
  if (on("Y")) quad(T, v(0, 1, 0), v(0, 1, 1), v(1, 1, 1), v(1, 1, 0), [0, 1, 0]);
  if (on("y")) quad(T, v(0, 0, 0), v(1, 0, 0), v(1, 0, 1), v(0, 0, 1), [0, -1, 0]);
  if (on("Z")) quad(T, v(0, 0, 1), v(1, 0, 1), v(1, 1, 1), v(0, 1, 1), [0, 0, 1]);
  if (on("z")) quad(T, v(0, 0, 0), v(0, 1, 0), v(1, 1, 0), v(1, 0, 0), [0, 0, -1]);
}
function beam(T, a, b, w, h = w) {                                            // a square-section member from a to b
  const d = unit(sub(b, a)), ref = Math.abs(d[1]) > 0.9 ? [1, 0, 0] : [0, 1, 0], s = unit(cross(d, ref)), u = cross(s, d), neg = (v) => v.map((x) => -x);
  const c = (P, i, j) => [0, 1, 2].map((k) => P[k] + s[k] * i * w / 2 + u[k] * j * h / 2);
  quad(T, c(a, 1, -1), c(b, 1, -1), c(b, 1, 1), c(a, 1, 1), s); quad(T, c(a, -1, -1), c(b, -1, -1), c(b, -1, 1), c(a, -1, 1), neg(s));
  quad(T, c(a, -1, 1), c(b, -1, 1), c(b, 1, 1), c(a, 1, 1), u); quad(T, c(a, -1, -1), c(b, -1, -1), c(b, 1, -1), c(a, 1, -1), neg(u));
  quad(T, c(a, -1, -1), c(a, 1, -1), c(a, 1, 1), c(a, -1, 1), neg(d)); quad(T, c(b, -1, -1), c(b, 1, -1), c(b, 1, 1), c(b, -1, 1), d);
}
// A wall's own frame from plan point a to b: at(s, y, out) is s feet along it, y up, `out` feet in front of it
function frame(a, b) {
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]), d = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], n = [d[1], 0, -d[0]];
  const at = (s, y, o = 0) => [a[0] + d[0] * s + n[0] * o, y, a[1] + d[1] * s + n[2] * o];
  return { L, n, at,
    flat: (T, s0, s1, y0, y1, o = 0, uvs) => quad(T, at(s0, y0, o), at(s1, y0, o), at(s1, y1, o), at(s0, y1, o), n, uvs),
    bar: (T, s0, s1, y0, y1, o0, o1, caps = true) => {                         // a box standing off the wall from o0 to o1; caps: its top and bottom
      const t = [d[0], 0, d[1]], m = t.map((v) => -v);
      quad(T, at(s0, y0, o1), at(s1, y0, o1), at(s1, y1, o1), at(s0, y1, o1), n);
      quad(T, at(s0, y0, o0), at(s0, y0, o1), at(s0, y1, o1), at(s0, y1, o0), m); quad(T, at(s1, y0, o0), at(s1, y0, o1), at(s1, y1, o1), at(s1, y1, o0), t);
      if (caps) { quad(T, at(s0, y1, o0), at(s1, y1, o0), at(s1, y1, o1), at(s0, y1, o1), [0, 1, 0]); quad(T, at(s0, y0, o0), at(s1, y0, o0), at(s1, y0, o1), at(s0, y0, o1), [0, -1, 0]); }
    } };
}

export function buildWoodlawnSocial({ THREE, origin = WOODLAWN_SOCIAL_CENTRE, parking = true } = {}) {
  const group = new THREE.Group();
  group.name = "woodlawn-social";
  group.position.set((WOODLAWN_SOCIAL_CENTRE[0] - origin[0]) * KX(origin[1]), 0, (origin[1] - WOODLAWN_SOCIAL_CENTRE[1]) * KY);
  const body = new THREE.Group();
  body.name = "woodlawn-social-body"; body.position.set(O[0], 0, O[1]); body.rotation.y = TURN;
  group.add(body);

  // ---------------------------------------------------------------- looks
  const hasDom = typeof document !== "undefined";
  const shade = (hex, k) => "#" + new THREE.Color(hex).multiplyScalar(k).getHexString();
  const canvasTex = (w, h, draw, rx = 1, ry = 1) => {
    if (!hasDom) return null;
    const cv = document.createElement("canvas"); cv.width = w; cv.height = h; draw(cv.getContext("2d"), w, h);
    const t = new THREE.CanvasTexture(cv); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry); t.anisotropy = 8;
    if (THREE.SRGBColorSpace) t.colorSpace = THREE.SRGBColorSpace;
    return t;
  };
  const DK = "#25282a";
  const pane = (g, x, y, w, h, r) => {                                        // one light of glass: sky above, a dark room or a shade behind
    const k = 0.86 + r() * 0.26, v = g.createLinearGradient(0, y, 0, y + h); v.addColorStop(0, shade(0xc4d9e6, k)); v.addColorStop(1, shade(0x7f9bad, k));
    g.fillStyle = v; g.fillRect(x, y, w, h);
    const q = r(); if (q < 0.35) { g.fillStyle = "rgba(236,238,236,.55)"; g.fillRect(x, y, w, h * (0.25 + r() * 0.4)); } else if (q < 0.6) { g.fillStyle = "rgba(38,50,60,.34)"; g.fillRect(x, y + h * 0.3, w, h * 0.7); }
  };
  // The apartments' windows, frames painted: eight single ones in the top row, eight wide ones below (narrow light on the left)
  const winTex = canvasTex(1024, 512, (g) => {
    const r = rng(63);
    for (let i = 0; i < 8; i++) {
      const x = i * 128; g.fillStyle = DK; g.fillRect(x, 0, 128, 512);
      pane(g, x + 12, 11, 104, 152, r); pane(g, x + 12, 178, 104, 67, r);                                             // a tall light over a hopper
      pane(g, x + 6, 267, 29, 152, r); pane(g, x + 43, 267, 79, 152, r); pane(g, x + 6, 434, 116, 67, r);
    }
  });
  const slatTex = canvasTex(128, 128, (g) => {                                // the accent panels: horizontal boards, eight to 1.2 m
    const r = rng(17); for (let j = 0; j < 8; j++) { g.fillStyle = shade(0xe8bc68, 0.93 + r() * 0.13); g.fillRect(0, j * 16, 128, 16); g.fillStyle = shade(0xe8bc68, 0.68); g.fillRect(0, j * 16, 128, 2.5); }
  }, 1 / 1.2, 1 / 1.2);
  const curtainTex = canvasTex(512, 512, (g) => {                             // the corridors' glass wall: four panels, one floor high, with a spandrel line
    const r = rng(29);
    for (let i = 0; i < 4; i++) {
      const x = i * 128, k = 0.93 + r() * 0.12, v = g.createLinearGradient(0, 0, 0, 512); v.addColorStop(0, shade(0xbcd6ea, k)); v.addColorStop(1, shade(0x8fb2cd, k)); g.fillStyle = v; g.fillRect(x, 0, 128, 512);
      g.fillStyle = "rgba(60,84,104,.28)"; g.fillRect(x, 0, 128, 92); g.fillStyle = "rgba(40,58,72,.16)"; g.fillRect(x, 330, 128, 182);
      g.fillStyle = "#3a4249"; g.fillRect(x, 0, 4, 512); g.fillRect(x + 124, 0, 4, 512); g.fillRect(x, 0, 128, 8); g.fillRect(x, 90, 128, 9);
    }
  });
  const shopTex = canvasTex(512, 512, (g) => {                                // storefront: four bays with a transom, a lit room behind
    const r = rng(41);
    for (let i = 0; i < 4; i++) {
      const x = i * 128, v = g.createLinearGradient(0, 0, 0, 512); v.addColorStop(0, "#b9d0dd"); v.addColorStop(0.5, "#8fa9b8"); v.addColorStop(1, "#6d8391"); g.fillStyle = v; g.fillRect(x, 0, 128, 512);
      g.fillStyle = "rgba(255,226,170,.28)"; g.fillRect(x, 150, 128, 170); g.fillStyle = "rgba(34,42,48,.35)"; g.fillRect(x + r() * 60, 300 + r() * 50, 50 + r() * 30, 212);
      g.fillStyle = DK; g.fillRect(x, 0, 6, 512); g.fillRect(x + 122, 0, 6, 512); g.fillRect(x, 0, 128, 10); g.fillRect(x, 136, 128, 12); g.fillRect(x, 498, 128, 14);
    }
  });
  const brickTex = (hex, seed, vary, joint) => canvasTex(512, 512, (g) => {   // face brick, 8 by 2 2/3 in with joints: 9 by 27 to a 1.83 m tile
    const r = rng(seed); g.fillStyle = shade(hex, joint); g.fillRect(0, 0, 512, 512);
    for (let j = 0; j < 27; j++) for (let i = -1; i < 9; i++) { g.fillStyle = shade(hex, 1 + (r() - 0.5) * vary); g.fillRect(i * 56.9 + (j % 2) * 28.4 + 1, j * 18.96 + 1.5, 54.6, 16.4); }
  }, 1 / 1.83, 1 / 1.83);
  const speckle = (hex, seed, joint, w) => canvasTex(256, 256, (g) => {
    const r = rng(seed); g.fillStyle = shade(hex, 1); g.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 700; i++) { g.fillStyle = shade(hex, 0.9 + r() * 0.2); g.fillRect(r() * 256, r() * 256, 3, 3); }
    if (joint) { g.fillStyle = shade(hex, 0.78); g.fillRect(0, 0, 256, 3); g.fillRect(0, 0, 3, 256); }
  }, 1 / w, 1 / w);
  const paverTex = canvasTex(256, 256, (g) => {                               // plaza paving, 0.4 by 0.2 m
    const r = rng(12); g.fillStyle = "#8d8880"; g.fillRect(0, 0, 256, 256);
    for (let j = 0; j < 8; j++) for (let i = -1; i < 4; i++) { g.fillStyle = shade(0xbdb5a9, 0.9 + r() * 0.2); g.fillRect(i * 64 + (j % 2) * 32 + 1, j * 32 + 1, 62, 30); }
  }, 1 / 1.6, 1 / 1.6);
  const woodTex = canvasTex(128, 128, (g) => { const r = rng(8); for (let i = 0; i < 8; i++) { g.fillStyle = shade(0xb98a54, 0.88 + r() * 0.24); g.fillRect(i * 16, 0, 16, 128); g.fillStyle = "rgba(60,35,18,.45)"; g.fillRect(i * 16, 0, 1.5, 128); } }, 1 / 1.2, 1 / 1.2);
  const leafTex = (hex, seed) => canvasTex(128, 128, (g) => {
    const r = rng(seed); g.clearRect(0, 0, 128, 128);
    for (let i = 0; i < 560; i++) { g.fillStyle = shade(hex, 0.62 + r() * 0.75); g.beginPath(); g.ellipse(r() * 128, r() * 128, 3 + r() * 3, 1.8 + r() * 1.6, r() * 3.1, 0, 7); g.fill(); }
  });
  const accTex = canvasTex(128, 128, (g) => {                                 // the accessible stalls' symbol, simplified
    g.strokeStyle = g.fillStyle = "#e9e9e4"; g.lineWidth = 10; g.beginPath(); g.arc(58, 80, 28, -0.3, 4.2); g.stroke(); g.beginPath(); g.arc(56, 18, 10, 0, 7); g.fill();
    g.beginPath(); g.moveTo(56, 34); g.lineTo(56, 72); g.lineTo(88, 72); g.lineTo(100, 104); g.stroke();
  });

  const M = {};                                                               // matte everywhere (roughness >= 0.5, metalness <= 0.2), for the Development Map
  const mat = (name, color, map, extra = {}) => (M[name] = new THREE.MeshStandardMaterial({ name, color: map ? 0xffffff : color, roughness: 0.85, metalness: 0, ...(map ? { map } : {}), ...extra }));
  const lit = (t, k) => ({ roughness: 0.5, metalness: 0.05, ...(t ? { emissive: 0xffffff, emissiveMap: t, emissiveIntensity: k } : {}) });
  mat("window", 0x8fa9b8, winTex, lit(winTex, 0.2)); mat("curtain", 0xa5c4da, curtainTex, lit(curtainTex, 0.2)); mat("shop", 0x8ba0ac, shopTex, lit(shopTex, 0.22));
  mat("white", 0xe8e5e1, brickTex(0xe8e5e1, 3, 0.07, 0.87)); mat("gray", 0xa9a19b, brickTex(0xa9a19b, 5, 0.14, 0.86)); mat("dark", 0x665b58, brickTex(0x665b58, 7, 0.2, 0.8));
  mat("accent", 0xe8bc68, slatTex, { roughness: 0.75 }); mat("frame", 0x25282a, null, { roughness: 0.6, metalness: 0.2 }); mat("joint", 0x77716d);
  mat("panel", 0xdedcd8); mat("coping", 0xd3d0cb); mat("copingDark", 0x4d4643); mat("soffit", 0xb98a54, woodTex); mat("slab", 0xcfccc6);
  mat("doorGray", 0x8b8582, null, { roughness: 0.65, metalness: 0.15 });
  mat("roof", 0xd2d1cc, speckle(0xd2d1cc, 4, false, 3)); mat("gravel", 0xa9a69e, speckle(0xa9a69e, 6, false, 1.4)); mat("unit", 0xb1b5b5, null, { roughness: 0.65, metalness: 0.2 });
  mat("walk", 0xc6c2b8, speckle(0xc6c2b8, 7, true, 1.5)); mat("curb", 0xaaa69c); mat("paver", 0xbdb5a9, paverTex); mat("soil", 0x5a4d3e); mat("lawn", 0x7f9a52, speckle(0x7f9a52, 9, false, 2));
  mat("asphalt", 0x6f7073, speckle(0x6f7073, 14, false, 3)); mat("alley", 0x9f9c95, speckle(0x9f9c95, 15, true, 4)); mat("stripe", 0xe9e9e4);
  mat("symbol", 0xe9e9e4, accTex, { alphaTest: 0.4 }); mat("light", 0xfff2d8, null, { emissive: 0xffe6b8, emissiveIntensity: 0.7 }); mat("wood", 0xb98a54, woodTex); mat("bark", 0x5d4c3c);
  mat("mesh", 0x2b2e30, null, { transparent: true, opacity: 0.42, side: THREE.DoubleSide, depthWrite: false, roughness: 0.6, metalness: 0.1 });
  const leafy = hasDom ? { alphaTest: 0.5, side: THREE.DoubleSide, roughness: 1 } : { roughness: 1 };
  mat("leaf", 0x5d7f3b, leafTex(0x5d7f3b, 31), leafy); mat("leafB", 0x7f9848, leafTex(0x7f9848, 32), leafy); mat("bloom", 0x9a7fa8, leafTex(0x9a7fa8, 33), leafy);

  const B = {}, G = (m) => (B[m] ??= T0());
  let tris = 0;
  const geoOf = (T) => {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(T.p.map((v) => v * FT), 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(T.u, 2));
    if (T.n) g.setAttribute("normal", new THREE.Float32BufferAttribute(T.n, 3)); else g.computeVertexNormals();
    return g;
  };
  const dummy = new THREE.Object3D();
  const inst = (name, m, T, places) => {                                      // one part repeated: [u, h, v, turn, scale]
    const im = new THREE.InstancedMesh(geoOf(T), M[m], places.length);
    places.forEach(([x, y, z, r = 0, k = 1], i) => { dummy.scale.setScalar(k); dummy.position.set(x * FT, y * FT, z * FT); dummy.rotation.set(0, r, 0); dummy.updateMatrix(); im.setMatrixAt(i, dummy.matrix); });
    im.name = "woodlawn-social-" + name; body.add(im); tris += T.p.length / 9 * places.length;
  };
  const part = (draw) => { const T = T0(); draw(T); return T; };
  // A level plate from a plan outline (and holes): its top, and its underside and edge if it has a thickness
  const plate = (m, ring, y, { t = 0, edge = m, under = m, holes = [], sides = true } = {}) => {
    const V = (r) => r.map(([a, b]) => new THREE.Vector2(a, b)), all = [ring, ...holes].flat(), tri = THREE.ShapeUtils.triangulateShape(V(ring), holes.map(V));
    const put = (T, h, n) => { for (const f of tri) { let [a, b, c] = f.map((i) => all[i]); if (((b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]) > 0) === (n > 0)) [b, c] = [c, b]; for (const q of [a, b, c]) { T.p.push(q[0], h, q[1]); T.u.push(q[0] * FT, q[1] * FT); } } };
    put(G(m), y, 1);
    if (t) { put(G(under), y - t, -1); if (sides) for (const [r, out] of [[ring, 1], ...holes.map((h) => [h, -1])]) ringWall(edge, r, y - t, y, out); }
  };
  const area = (r) => r.reduce((s, p, i) => { const q = r[(i + 1) % r.length]; return s + p[0] * q[1] - q[0] * p[1]; }, 0);
  const ringWall = (m, ring, y0, y1, out = 1) => {                            // the upright faces round a plan outline, facing out (or in)
    const s = area(ring) > 0 ? out : -out;
    ring.forEach((a, i) => { const b = ring[(i + 1) % ring.length], l = Math.hypot(b[0] - a[0], b[1] - a[1]); if (l > 0.01) quad(G(m), [a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], [(b[1] - a[1]) / l * s, 0, -(b[0] - a[0]) / l * s]); });
  };
  const inset = (r, d) => { const s = area(r) > 0 ? 1 : -1; return r.map((p, i) => { const a = r[(i + r.length - 1) % r.length], b = r[(i + 1) % r.length], n1 = unit([p[1] - a[1], -(p[0] - a[0]), 0]), n2 = unit([b[1] - p[1], -(b[0] - p[0]), 0]), m = [n1[0] + n2[0], n1[1] + n2[1]], k = d * s / Math.max(0.5, 1 + n1[0] * n2[0] + n1[1] * n2[1]); return [p[0] - m[0] * k, p[1] - m[1] * k]; }); };

  // ---------------------------------------------------------------- walls
  // Walls run clockwise seen from above, so `out` is outside and s grows from right to left for someone looking at the wall
  const vr = rng(101), DEEP = 0.42;
  const glazing = (f, s0, s1, y0, y1, o, m, cell, row = [0, 1], flip = false) => {   // one cell of a painted texture, upright from outside
    const [l, r] = flip ? [cell[1], cell[0]] : cell; f.flat(G(m), s0, s1, y0, y1, o, [[r, row[0]], [l, row[0]], [l, row[1]], [r, row[1]]]);
  };
  // A stretch of wall from ya to yb with openings [{ s0, s1, y0, y1 }]: the brick round them and their reveals
  const pierced = (f, m, ya, yb, opens) => {
    let s = 0;
    for (const o of [...opens].sort((p, q) => p.s0 - q.s0)) {
      if (o.s0 > s + 0.01) f.flat(G(m), s, o.s0, ya, yb);
      if (o.y0 > ya + 0.01) f.flat(G(m), o.s0, o.s1, ya, o.y0); if (o.y1 < yb - 0.01) f.flat(G(m), o.s0, o.s1, o.y1, yb);
      const t = f.at(1, 0).map((v, i) => v - f.at(0, 0)[i]), side = (x, n) => quad(G("frame"), f.at(x, o.y0, -DEEP), f.at(x, o.y0), f.at(x, o.y1), f.at(x, o.y1, -DEEP), n);
      if (o.s0 > 0.05) side(o.s0, t); if (o.s1 < f.L - 0.05) side(o.s1, t.map((v) => -v));
      if (o.y0 > ya + 0.01) quad(G("frame"), f.at(o.s0, o.y0, -DEEP), f.at(o.s1, o.y0, -DEEP), f.at(o.s1, o.y0), f.at(o.s0, o.y0), [0, 1, 0]);
      quad(G("frame"), f.at(o.s0, o.y1, -DEEP), f.at(o.s1, o.y1, -DEEP), f.at(o.s1, o.y1), f.at(o.s0, o.y1), [0, -1, 0]);
      s = o.s1;
    }
    if (s < f.L - 0.01) f.flat(G(m), s, f.L, ya, yb);
  };
  // An upper wall from a to b: rows = WIN's five floors, to(px) = distance along the wall for a sheet pixel
  const upper = (m, a, b, top, rows, to, { seams, joints = false, bands = JOINT, sill = SILL } = {}) => {
    const f = frame(a, b); bands = [...bands, top];
    for (let k = 0; k + 1 < bands.length; k++) {
      const y0 = sill(k), y1 = y0 + WH, items = (rows?.[k] ?? []).map(([p, q, kind]) => ({ s0: Math.max(0, Math.min(to(p), to(q))), s1: Math.min(f.L, Math.max(to(p), to(q))), kind })).sort((p, q) => p.s0 - q.s0), runs = [];
      for (const i of items) { const l = runs.at(-1); if (l && i.s0 - l.s1 < 0.3) { l.parts.at(-1).s1 = i.s0; l.parts.push(i); l.s1 = i.s1; } else runs.push({ s0: i.s0, s1: i.s1, y0, y1, parts: [i] }); }
      pierced(f, m, bands[k], bands[k + 1], runs);
      for (const { parts } of runs) for (const i of parts) {
        if (i.kind === "Y") { f.bar(G("accent"), Math.max(0.06, i.s0), Math.min(f.L - 0.06, i.s1), y0, y1, -DEEP, -0.1, false); continue; }
        const c = Math.floor(vr() * 8); glazing(f, i.s0, i.s1, y0, y1, -DEEP + 0.02, "window", [c / 8 + 0.002, (c + 1) / 8 - 0.002], i.kind === "S" ? [0.5, 1] : [0, 0.5], i.kind === "R");
      }
      if (joints && k) f.flat(G("joint"), 0, f.L, bands[k] - 0.16, bands[k] + 0.16, 0.09);
      for (const [n, p] of seams ?? []) if (n === k) f.flat(G("joint"), to(p) - 0.14, to(p) + 0.14, bands[k] + 0.16, bands[k + 1] - (k === 4 ? 0 : 0.16), 0.09);
    }
    if (joints) f.bar(G("copingDark"), 0, f.L, Y1 - 0.25, Y1 + 0.12, -0.2, 0.12);
    return f;
  };
  const along = (a, b, coord, axis) => { const L = Math.hypot(b[0] - a[0], b[1] - a[1]); return (p) => (coord(p) - a[axis]) / (b[axis] - a[axis]) * L; };
  const face = (m, a, b, top, key, coord, axis, opt = {}) => upper(m, a, b, top, WIN[key], along(a, b, coord, axis), { seams: SEAM[key], joints: m === "white" && key !== "southMid", ...opt });
  const plain = (m, a, b, y0, y1) => { const f = frame(a, b); f.flat(G(m), 0, f.L, y0, y1); };

  // ---- levels 2 to 6, plan corners in site feet
  const W = { nw: [15.2, 8.5], ne: [43.2, 2.3], e: [57, 62], se: [59.6, 97.8], sw: [32.1, 101.2], w: [28.3, 65.4] };         // the west wing's outer bar, white
  const GW = { nw: [53.3, 4.4], ne: [81.7, 0.5], se: [89.5, 63.2], sw: [61, 63.2] }, GE = { nw: [147.4, 2.7], ne: [176, 2.7], se: [176, 63.2], sw: [147.4, 63.2] };   // the gray bars facing the plaza
  const E = { nw: [188.9, 0.5], ne: [216.9, 4.5], e: [209.9, 54.5], se: [210.2, 98.8], sw: [181.3, 98.8], w: [181.3, 51.5] };   // the east wing's outer bar, white
  const RW = [[44.9, 9.8], [54, 9.1]], RE = [[176, 7.4], [187.9, 7.4]], SV = 96.1, GV = 62.9;                                  // the dark recesses at the corridors' ends; the south wall; the plaza's glass wall
  const TW = [65.7, 88.9], TE = [155.4, 174.4], TS = 98.8, TN = 91.4;                                                         // the two stair towers

  face("white", W.nw, W.ne, WHITE, "northWest", N, 0); face("white", E.nw, E.ne, WHITE, "northEast", N, 0);
  face("dark", ...RW, DARK, "darkWest", N, 0); face("dark", ...RE, DARK, "darkEast", N, 0);
  face("gray", GW.nw, GW.ne, GRAY, "grayWest", N, 0); face("gray", GE.nw, GE.ne, GRAY, "grayEast", N, 0);
  face("white", E.ne, E.e, WHITE, "eastB", EA, 1); face("white", E.e, E.se, WHITE, "eastA", EA, 1);
  face("white", W.sw, W.w, WHITE, "westB", WE, 1); face("white", W.w, W.nw, WHITE, "westA", WE, 1);
  face("white", E.se, E.sw, WHITE, "southEast", SO, 0); face("white", W.se, W.sw, WHITE, "southWest", SO, 0);
  face("dark", [181.3, SV], [TE[1], SV], DARK, "darkSouthEast", SO, 0); face("dark", [TW[0], SV], [W.se[0], SV], DARK, "darkSouthWest", SO, 0);
  face("white", [TE[0], SV], [TW[1], SV], DARK, "southMid", SO, 0);
  const HALF = { bands: [Y1, 29, 40, 51.1, 62.2], sill: (k) => 20.1 + 11.04 * k };                                            // the stairs' windows sit half a floor up
  for (const [[u0, u1], cut, px, half] of [[TW, 82, 531, 664], [TE, 163.4, 1501, 1396]]) {
    const w = (p, q, x, opt) => upper("gray", [p, TS], [q, TS], GRAY, opt ? [...Array(4).fill([S(x)]), []] : five([S(x)]), along([p, TS], [q, TS], SO, 0), opt);
    u0 === TW[0] ? (w(u1, cut - 5, half, HALF), w(cut - 5, u0, px)) : (w(u1, cut + 1.4, px), w(cut + 1.4, u0, half, HALF));
    plain("gray", [u1, TN], [u1, TS], Y1, GRAY); plain("gray", [u0, TS], [u0, TN], Y1, GRAY); plain("panel", [u0, TN], [u1, TN], ROOF - 1, GRAY);
  }
  // the bars' other sides: the returns at the recesses, and above the lower roofs a pale panel
  plain("white", W.ne, W.e, Y1, WHITE); plain("white", W.e, W.se, Y1, WHITE); plain("white", E.sw, E.w, Y1, WHITE); plain("white", E.w, E.nw, Y1, WHITE);
  for (const [a, b, first] of [[GW.sw, GW.nw, false], [GE.ne, GE.se, true]]) { const f = frame(a, b), s = first ? 12 : f.L - 12; f.flat(G(first ? "gray" : "panel"), 0, s, Y1, GRAY); f.flat(G(first ? "panel" : "gray"), s, f.L, Y1, GRAY); }
  plain("panel", GW.se, GW.sw, ROOF - 2, GRAY); plain("panel", GE.se, GE.sw, ROOF - 2, GRAY);
  { // the plaza sides of the two gray bars; the windows' order follows the rooms on the plan
    const row = [[4, 10.6, "L"], [18, 21.1, "S"], [29, 32.1, "S"], [38.4, 45, "R"], [45, 47.9, "Y"], [54, 57.1, "S"]], alt = row.map(([p, q, k]) => (k === "Y" ? [35.5, 38.4, "Y"] : [p, q, k]));
    const rows = [row, alt, row, alt, row]; upper("gray", GW.ne, GW.se, GRAY, rows, (p) => p);
    upper("gray", GE.sw, GE.nw, GRAY, [alt, row, alt, row, alt], (p) => 60.5 - p);
  }
  { // the corridors' glass wall over the plaza, in blue glass and yellow panels
    const f = frame([GW.se[0], GV], [GE.sw[0], GV]), at = (p) => f.L - (N(698) - N(p)), top = 68, odd = [3, 7, 11], even = [0, 1, 4, 5, 8, 9, 12, 13], lines = [12.6, 23.5, 34.5, 45.6, 56.6, top];
    for (let k = 0; k < 5; k++) for (let i = -1; i < 14; i++) {
      const s1 = i < 0 ? f.L : at(729 + 37.4 * i), s0 = i === 13 ? 0 : at(729 + 37.4 * (i + 1)), c = Math.floor(vr() * 4);
      if ((k % 2 ? even : odd).includes(i)) { f.bar(G("accent"), s0, s1, lines[k], lines[k + 1], 0, 0.12, false); f.flat(G("frame"), s0, s1, lines[k + 1] - 0.14, lines[k + 1] + 0.14, 0.17); }
      else glazing(f, s0, s1, lines[k], lines[k + 1], 0, "curtain", [c / 4, (c + 1) / 4]);
    }
    f.bar(G("panel"), 0, f.L, top, DARK, -0.4, 0.5);
  }
  // ---- undersides, roofs and parapets
  const bars = [[[W.nw, W.ne, W.e, W.se, W.sw, W.w], WHITE, "coping"], [[GW.nw, GW.ne, GW.se, GW.sw], GRAY, "coping"], [[GE.nw, GE.ne, GE.se, GE.sw], GRAY, "coping"], [[E.nw, E.ne, E.e, E.se, E.sw, E.w], WHITE, "coping"],
    [[[TW[0], TN], [TW[1], TN], [TW[1], TS], [TW[0], TS]], GRAY, "coping"], [[[TE[0], TN], [TE[1], TN], [TE[1], TS], [TE[0], TS]], GRAY, "coping"]];
  for (const [ring, top, c] of bars) {
    const q = inset(ring, 0.9); plate(c, ring, top + 0.3, { t: 0.3, under: c, holes: [q] }); ringWall("panel", q, ROOF, top, -1); plate("roof", q, top === GRAY ? 70.6 : ROOF);
    plate("soffit", ring, Y1, { t: 0.02, sides: false });
  }
  const MID = [W.ne, ...RW, GW.nw, GW.sw, GW.se, [GW.se[0], GV], [GE.sw[0], GV], GE.sw, GE.se, ...RE, E.nw, E.w, [181.3, SV], [W.se[0], SV], W.e].filter((p) => p !== W.ne && p !== GW.nw && p !== E.nw);
  plate("roof", MID, ROOF - 0.3);
  for (const [a, b] of [RW, RE, [[GW.se[0], GV], [GE.sw[0], GV]], [[181.3, SV], [TE[1], SV]], [[TE[0], SV], [TW[1], SV]], [[TW[0], SV], [W.se[0], SV]]]) { const f = frame(a, b); f.bar(G("coping"), 0, f.L, DARK, DARK + 0.3, -0.9, 0.06); f.bar(G("panel"), 0, f.L, ROOF - 0.4, DARK, -0.85, -0.45, false); }
  // roof units, low and well back; the one that shows above the west parapet is where the west elevation has it
  const rtu = (u, v, w, d, h) => { box(G("unit"), u, u + w, ROOF + 0.4, ROOF + h, v, v + d, "y"); box(G("frame"), u + w * 0.2, u + w * 0.8, ROOF + h, ROOF + h + 0.2, v + d * 0.2, v + d * 0.8, "y"); box(G("frame"), u + 0.4, u + w - 0.4, ROOF - 0.3, ROOF + 0.4, v + 0.4, v + d - 0.4, "yY"); };
  rtu(47, 86.4, 7, 4.1, 4.4);
  for (let i = 0; i < 9; i++) rtu(93 + i * 6.4, 73, 3.6, 2.6, 3.6); for (let i = 0; i < 9; i++) rtu(93 + i * 6.4, 79, 3.6, 2.6, 3.6);
  for (let i = 0; i < 5; i++) { rtu(35 + i * 1.5, 24 + i * 7, 3, 3.4, 3); rtu(196 - i, 22 + i * 7, 3, 3.4, 3); }
  rtu(66, 70, 13, 7, 5.2); rtu(158, 80, 9, 7, 5); box(G("panel"), 103, 106, ROOF - 0.3, ROOF + 2.6, 88, 92, "y"); box(G("panel"), 143, 146, ROOF - 0.3, ROOF + 2.6, 88, 92, "y");
  for (const [a, b] of [[60, 60 + 5.6], [165, 170]]) for (const v of [28, 46]) box(G("unit"), a, b, 71, 73.6, v, v + 4, "y");

  // ---------------------------------------------------------------- level 1
  const G1 = [[17.5, 11.6], [44.3, 6.3], [44.7, 8.6], [82.2, 4.4], [87, 46.4], [128.8, 46.4], [128.8, 50.4], [138.2, 50.4], [138.2, 41.4], [147.9, 41.4], [147.9, 6.8], [188.2, 6.8], [188.6, 4.7], [216, 8.4], [209.6, 52.4], [209.6, 95.8], [32.4, 95.8], [29, 67]];
  // One wall of the ring: openings [from, to, kind, sill, head] in feet of u (axis 0) or v (axis 1). G glass, D glass with a pair of
  // doors in it, Y a yellow door, K a gray one, P a glass panel door, O the overhead door
  const base = (i, m, axis = 0, opens = []) => {
    const a = G1[i], b = G1[(i + 1) % G1.length], f = frame(a, b), to = along(a, b, (p) => p, axis);
    const list = opens.map(([p, q, kind, y0 = 0, y1 = 10, door]) => ({ s0: Math.max(0, Math.min(to(p), to(q))), s1: Math.min(f.L, Math.max(to(p), to(q))), y0, y1, kind, door: door && [Math.min(to(door[0]), to(door[1])), Math.max(to(door[0]), to(door[1]))] }));
    pierced(f, m, 0, Y1, list);
    for (const o of list) {
      if (o.kind === "G") {
        const n = Math.max(1, Math.round((o.s1 - o.s0) / 3.9)), w = (o.s1 - o.s0) / n; for (let j = 0; j < n; j++) { const c = Math.floor(vr() * 4); glazing(f, o.s0 + j * w, o.s0 + j * w + w, o.y0, o.y1, -DEEP + 0.03, "shop", [c / 4, (c + 1) / 4], [0, 1]); }
        if (o.door) { const [p, q] = o.door, k = q - p > 5 ? 2 : 1; f.bar(G("frame"), p - 0.25, q + 0.25, 0, 7.4, -DEEP, -0.24); for (let j = 0; j < k; j++) { const d = (q - p) / k; glazing(f, p + j * d + 0.12, p + j * d + d - 0.12, 0.25, 7.1, -0.1, "window", [0.627, 0.748], [0.5, 1]); } }
      } else f.flat(G({ Y: "accent", K: "doorGray", O: "doorGray", P: "shop" }[o.kind]), o.s0, o.s1, o.y0, o.y1, -DEEP + 0.03, o.kind === "P" ? [[0.25, 0], [0, 0], [0, 0.7], [0.25, 0.7]] : undefined);
      if (o.kind === "O") for (let y = 1.2; y < 6.5; y += 1.2) f.bar(G("frame"), o.s0, o.s1, y, y + 0.06, -DEEP, -DEEP + 0.06);
    }
    return f;
  };
  const D7 = [0, 7];
  base(0, "dark", 0, [[17.8, 43.8, "G", 0, 10, [27, 33.2]]]); base(1, "dark", 1); base(2, "dark", 0, [[53, 81.4, "G", 0, 10, [60.8, 66.7]]]);
  base(3, "dark", 1, [[5.6, 16, "G"], [28, 39, "G"]]); base(4, "dark", 0, [[91.2, 102.9, "G"], [116.4, 125.3, "G"]]); base(5, "dark", 1); base(6, "dark", 0, [[129, 138, "G", 0, 10, [132.4, 135.5]]]); base(7, "dark", 1);
  base(8, "dark", 0, [[139.4, 145, "G"]]); base(9, "dark", 1, [[14.6, 27, "G", 0, 10, [23, 26]], [30, 36.4, "G"]]); base(10, "dark", 0, [[148.4, 187, "G", 0, 10, [164.2, 170.4]]]); base(11, "dark", 1); base(12, "dark");
  base(13, "dark", 1, [[18.9, 21.9, "Y", 0, 7.8], [21.9, 34.3, "G", 3, 10]]);
  base(14, "dark", 1, [[53, 65.4, "G", 3, 10], [65.4, 68.4, "Y", 0, 7.8], [73.6, 76.8, "K", ...D7]]);
  base(15, "dark", 0, [[60.4, 63.5, "K", ...D7], [68.3, 71.4, "K", ...D7], [93.9, 97.2, "K", ...D7], [107.1, 110.2, "K", ...D7], [149, 156.6, "G", 0, 10, [152.2, 154.8]], [177, 179.9, "K", ...D7], [184.3, 192.3, "O", ...D7]]);
  { // the west side: white brick under the south apartment, dark by the shop, and the slanted jamb between them
    base(16, "white", 1, [[74.8, 77.8, "Y", 0, 7.8], [77.8, 89.8, "G", 3, 10]]);
    const a = G1[17], b = G1[0], f = base(17, "dark", 1, [[45.4, 48.4, "Y", 0, 7.8], [48.4, 62.7, "G", 3, 10], [12, 33.7, "G"]]), to = along(a, b, (p) => p, 1), P = (v, y, o = 0.12) => f.at(to(v), y, o);
    quad(G("white"), P(67, 0), P(62.7, 0), P(58.9, Y1), P(67, Y1), f.n); quad(G("white"), P(62.7, 0, -DEEP), P(62.7, 0), P(58.9, Y1), P(58.9, Y1, -DEEP), [0, 0.3, -1]);
  }
  plate("roof", G1, Y1 + 0.03);                                               // its own roof, where nothing stands over it
  { // the plaza's lower roof, its deep fascia over the entrance
    const r = [[87.6, 46.2], [126.6, 41.5], [147.4, 41.5], [147.4, GV], [89.5, GV]]; plate("gravel", r, 12.5); plate("soffit", r, Y1 + 0.06, { t: 0.1, sides: false });
    for (const [a, b] of [[r[0], r[1]], [r[1], r[2]]]) { const f = frame(a, b); f.bar(G("slab"), 0, f.L, Y1 + 0.02, 12.9, -0.8, 0); }
    for (const [u, v] of [[96, 44.2], [108, 43], [120, 43.6], [131, 45], [136, 45], [142, 43.4]]) box(G("light"), u - 0.3, u + 0.3, Y1 - 0.12, Y1 - 0.05, v - 0.3, v + 0.3, "Y");
  }

  // ---------------------------------------------------------------- the ground
  const arc = (cx, cz, r, a0, a1, n = 8) => Array.from({ length: n + 1 }, (_, i) => { const a = (a0 + (a1 - a0) * i / n) * Math.PI / 180; return [cx + Math.cos(a) * r, cz + Math.sin(a) * r]; });
  const blob = (pts) => pts.flatMap((p1, i) => { const n = pts.length, p0 = pts[(i + n - 1) % n], p2 = pts[(i + 1) % n], p3 = pts[(i + 2) % n]; return [0, 0.2, 0.4, 0.6, 0.8].map((t) => [0, 1].map((k) => 0.5 * (2 * p1[k] + (p2[k] - p0[k]) * t + (2 * p0[k] - 5 * p1[k] + 4 * p2[k] - p3[k]) * t * t + (3 * p1[k] - p0[k] - 3 * p2[k] + p3[k]) * t * t * t))); });
  const WK = 0.45, KERB = 251, X1 = 233.75, PITS = [14.8, 37.7, 79.9, 102.8, 131.6, 176].map((u) => [[u - 2.4, -10], [u + 2.4, -10], [u + 2.4, -5.2], [u - 2.4, -5.2]]);
  const curbed = (ring, open = []) => { const c = area(ring) > 0 ? ring : [...ring].reverse(); c.forEach((a, i) => { const b = c[(i + 1) % c.length]; if (Math.hypot(a[0] - b[0], a[1] - b[1]) > 0.05 && !open.some((t) => t(a) && t(b))) frame(a, b).bar(G("curb"), 0, Math.hypot(a[0] - b[0], a[1] - b[1]), -0.05, WK + 0.03, -0.5, 0); }); };
  const lawnN = [[241.2, 16], [250.4, 16], [250.4, 117.5], [241.2, 117.5]];                                                   // Greenwood Ave's parkway
  const north = [[0, -11.1], ...arc(KERB - 5, -6.1, 5, 270, 360, 6), [KERB, 118.7], [X1, 118.7], [X1, 0], [0, 0]];
  plate("walk", north, WK, { holes: [...PITS, lawnN] }); curbed(north, [(p) => p[1] >= -0.01 && p[1] < 0.01, (p) => p[0] === X1, (p) => p[0] === 0]);
  plate("lawn", lawnN, WK + 0.05); for (const r of PITS) plate("soil", r, WK - 0.05);
  const lawnS = [[241.2, 141.6], [250.4, 141.6], [250.4, 149], [241.2, 149]], south = [[X1, 140.6], [KERB, 140.6], [KERB, 149], [X1, 149]];
  plate("walk", south, WK, { holes: [lawnS] }); plate("lawn", lawnS, WK + 0.05); curbed(south, [(p) => p[1] === 149, (p) => p[0] === X1]);
  // beds: grass or planting inside a low edge. West yard, plaza, east yard, the islands by the drive
  const beds = { west: [[0.5, 1], [6.3, 14], [3, 22], [5.4, 37.8], [12.8, 42], [16, 50], [16.2, 60.5], [0.5, 60.5]], westEnd: [[0.5, 89], [16.6, 89.2], [16.6, 95.6], [0.5, 98]],
    plaza: blob([[104, 5], [117, 3], [121, 14], [116.4, 24], [125, 33], [118, 38], [104, 37.4], [94, 33.6], [96, 24], [100.6, 14]]), plazaEast: [[139.6, 2], [146.6, 2], [146.6, 20], [141, 20], [138.6, 24], [138.4, 22], [143.2, 11.4]], plazaEastS: blob([[143, 30], [146.2, 29], [146.4, 38], [142, 38.6]]),
    east: [[229, 13.4], [233.2, 20], [233.2, 98.6], [221.4, 98.6], [221.6, 66]], isleN: [[221.9, 102.6], [X1 - 0.3, 102.6], [X1 - 0.3, 118.6], ...arc(225.9, 114.6, 4, 90, 180)], isleS: [...arc(218.3, 144.6, 4, 180, 270), [X1 - 0.3, 140.6], [X1 - 0.3, 148], [214.3, 148]] };
  if (parking) beds.isleW = [[60.8, 103], [74.1, 103], [74.1, 118.6], ...arc(64.8, 117.6, 4, 60, 180, 6)];
  const paved = [[0, 0], [X1, 0], [X1, 102.4], [0, 102.4]], inPaved = ["west", "westEnd", "plaza", "plazaEast", "plazaEastS", "east"];
  plate("paver", paved, WK + 0.02, { holes: inPaved.map((k) => beds[k]) });
  for (const [a, b] of [[[X1, 102.4], [0, 102.4]], [[0, 102.4], [0, 0]]]) frame(a, b).flat(G("curb"), 0, Math.hypot(a[0] - b[0], a[1] - b[1]), 0, WK + 0.02);
  for (const [k, r] of Object.entries(beds)) { const q = inset(r, 0.4), y = WK + 0.25; plate("curb", r, y, { holes: [q] }); ringWall("curb", r, 0, y); ringWall("curb", q, WK - 0.2, y, -1); plate(/^(west|east|westEnd)$/.test(k) ? "lawn" : "soil", q, WK + 0.12); }
  // fences: a dark picket fence round each side yard, with gates, and lights along the paths
  const fence = (pts) => { for (let i = 1; i < pts.length; i++) { const f = frame(pts[i - 1], pts[i]), n = Math.max(1, Math.round(f.L / 7)); f.flat(G("mesh"), 0, f.L, WK + 0.3, WK + 4.7); for (const y of [WK + 0.4, WK + 4.7]) f.bar(G("frame"), 0, f.L, y, y + 0.16, -0.08, 0.08); for (let j = 0; j <= n; j++) { const s = Math.min(f.L - 0.1, Math.max(0.1, f.L * j / n)); f.bar(G("frame"), s - 0.1, s + 0.1, WK, WK + 5, -0.1, 0.1); } } };
  fence([[6.8, 14], [17.6, 12.8]]); fence([[17.4, 89], [31.6, 89]]); fence([[216, 14.6], [229, 14.4]]); fence([[210, 94], [220.8, 94]]); fence([[229.2, 14.4], [220.8, 66], [220.8, 101.8]]);
  const racks = part((T) => { for (const z of [-1.1, 1.1]) box(T, -0.08, 0.08, 0, 2.8, z - 0.08, z + 0.08, "y"); box(T, -0.08, 0.08, 2.8, 2.96, -1.18, 1.18); });
  inst("bike-racks", "frame", racks, Array.from({ length: 8 }, (_, i) => [7, WK, 64 + i * 3, 0.0 + Math.PI / 2]));
  // the planters beside the apartments' own doors
  const boxes = [[23.4, 51.4, 0.2], [24.4, 58, 0.2], [27, 70, 0.11], [28.4, 82.4, 0.11], [216.3, 24, -0.15], [215.2, 31, -0.15], [212.4, 51, -0.08], [211.8, 58, 0]];
  inst("planters", "copingDark", part((T) => box(T, -1, 1, 0, 1.7, -2.6, 2.6, "y")), boxes.map(([u, v, r]) => [u, WK, v, r]));
  inst("benches", "wood", part((T) => { box(T, -3, 3, 1.1, 1.5, -0.8, 0.8); for (const x of [-2.4, 2.4]) box(T, x - 0.2, x + 0.2, 0, 1.1, -0.7, 0.7, "Yy"); }), [[91.6, WK, 24, 1.35], [100, WK, 9.6, -1.2], [128.4, WK, 27, 1.2], [135.6, WK, 14, 1.9], [110, WK, 41, 0]]);

  if (parking) { // the stalls, loading area, private drive and alley
    const DY = 0.12, LY = 0.24;
    plate("asphalt", [[0, 102.4], [X1, 102.4], [X1, 149], [86.9, 149], [86.9, 126.3], [0, 126.3]], DY, { holes: [beds.isleW, beds.isleN, beds.isleS] });
    plate("alley", [[-50, 126.3], [86.9, 126.3], [86.9, 149], [72, 149], [72, 142], [-50, 142]], DY); plate("alley", [[X1, 118.7], [KERB, 118.7], [KERB, 140.6], [X1, 140.6]], DY + 0.02);
    const line = (u0, u1, v0, v1) => quad(G("stripe"), [u0, LY, v0], [u1, LY, v0], [u1, LY, v1], [u0, LY, v1], [0, 1, 0]);
    const st = (u, v0 = 103, v1 = 118.8) => line(u - 0.17, u + 0.17, v0, v1), hatch = (u0, u1, v0, v1) => { for (let v = v0 + 1; v + 2.6 < v1; v += 2.6) quad(G("stripe"), [u0 + 0.3, LY, v + 1.6], [u1 - 0.3, LY, v], [u1 - 0.3, LY, v + 0.35], [u0 + 0.3, LY, v + 1.95], [0, 1, 0]); };
    for (const u of [2.4, 7.2, 18.4, 26.7, 35.2, 43.8, 52.3, 60.5]) st(u); hatch(2.4, 7.2, 103, 118.8);                       // west row: the accessible stall and five more
    for (const u of [82.6, 91.1, 99.9, 108.3, 116.9, 125.5, 134, 142.4, 150.8, 159.4, 167.9, 178.7, 184.1]) st(u); hatch(74.6, 82.6, 103, 118.8); hatch(178.7, 184.1, 103, 118.8);   // north side of the drive: eleven and an accessible aisle
    for (const u of [104.2, 126.2, 148, 169.9, 192.1]) st(u, 141.2, 148);                                                     // four parallel stalls along the south line
    for (const [a, b] of [[184.5, 209.7]]) { line(a, b, 103.4, 103.75); line(a, b, 113, 113.35); st(a, 103.4, 113.3); st(b, 103.4, 113.3); }   // the 10 by 25 ft loading area
    for (const u of [12.8, 173.3]) quad(G("symbol"), [u - 2, LY + 0.02, 115.5], [u + 2, LY + 0.02, 115.5], [u + 2, LY + 0.02, 111.5], [u - 2, LY + 0.02, 111.5], [0, 1, 0], [[0, 0], [1, 0], [1, 1], [0, 1]]);
    inst("wheel-stops", "curb", part((T) => box(T, -3, 3, 0, 0.45, -0.25, 0.25, "y")), [12.8, 22.5, 31, 39.5, 48, 56.4, 86.8, 95.5, 104.1, 112.6, 121.2, 129.8, 138.2, 146.6, 155.1, 163.6, 173.3].map((u) => [u, DY, 104.4]));
    box(G("curb"), 86.9, 214.3, 0, 0.6, 148.4, 148.95, "y");
    box(G("unit"), 64.6, 70.4, WK, WK + 4.6, 108.4, 114.4, "y"); box(G("walk"), 63.6, 71.4, 0, WK + 0.3, 107.4, 115.4, "y");   // the transformer the plan draws on the west island
  }

  // ---------------------------------------------------------------- planting
  const leaves = (n, R, h, r0, seed) => {                                     // overlapping leafy blobs with smooth normals
    const T = { p: [], u: [], n: [] }, r = rng(seed), g = new THREE.IcosahedronGeometry(1, 1), pos = g.attributes.position, uv = g.attributes.uv;
    for (let i = 0; i < n; i++) {
      const a = i * 2.4, k = Math.sqrt((i + 0.5) / n), y = h + (r() - 0.4) * R * 1.3 * (1.15 - k * 0.55), cx = Math.cos(a) * k * R * 0.72, cz = Math.sin(a) * k * R * 0.72, s = r0 * (0.8 + r() * 0.5);
      for (let j = 0; j < pos.count; j++) {
        const v = [pos.getX(j), pos.getY(j), pos.getZ(j)], w = s * (1 + 0.16 * Math.sin(v[0] * 5 + i) * Math.cos(v[2] * 4 - i)), m = unit([v[0] + cx / R * 0.8, v[1] + 0.35, v[2] + cz / R * 0.8]);
        T.p.push(cx + v[0] * w, y + v[1] * w * 0.85, cz + v[2] * w); T.u.push(uv.getX(j) * s * 0.9 + i * 0.37, uv.getY(j) * s * 0.6 + i * 0.21); T.n.push(...m);
      }
    }
    return T;
  };
  const tr = rng(77), T = (u, v, k) => [u, WK + 0.1, v, tr() * 6, k];
  const trees = [...[14.8, 37.7, 79.9, 102.8, 131.6, 176].map((u) => T(u, -7.6, 0.82)), T(6, 53, 0.95), T(240.4 + 3, 33.7, 1), T(226, 52, 0.95), T(225.4, 79.3, 0.95), T(244.4, 72.4, 1), T(244, 95, 1), T(230, 108, 0.9)];
  const small = [T(3.6, 9, 0.52), T(7.8, 93.7, 0.5), T(110.5, 7.2, 0.6), T(106, 27, 0.56), T(98, 32, 0.56), T(117, 35, 0.56), T(219, 144.6, 0.42)], all = [...trees, ...small];
  inst("tree-trunks", "bark", part((T1) => { beam(T1, [0, 0, 0], [0.15, 10, 0.1], 0.6); for (const [x, z] of [[3, 1], [-2.4, 2], [0.4, -3.2], [-1, 0.4]]) beam(T1, [0.15, 9, 0.1], [x, 16, z], 0.3); }), all);
  inst("tree-crowns", "leaf", leaves(13, 9, 18, 3.5, 5), all.filter((_, i) => i % 2 === 0)); inst("tree-crowns-b", "leafB", leaves(13, 8.4, 18.5, 3.5, 9), all.filter((_, i) => i % 2));
  const clump = leaves(1, 1.2, 0.8, 1.35, 3), green = [], pale = [], bloom = [], br = rng(19);
  const sow = (list, y = WK) => list.forEach(([u, v], i) => [green, pale, bloom, green, pale][Math.abs(i * 7 + Math.floor(u)) % 5].push([u + (br() - 0.5) * 0.7, y, v + (br() - 0.5) * 0.7, br() * 6, 0.75 + br() * 0.6]));
  const within = (p, r) => { let c = false; for (let i = 0, j = r.length - 1; i < r.length; j = i++) if ((r[i][1] > p[1]) !== (r[j][1] > p[1]) && p[0] < (r[j][0] - r[i][0]) * (p[1] - r[i][1]) / (r[j][1] - r[i][1]) + r[i][0]) c = !c; return c; };
  const grid = (r, step) => { const xs = r.map((p) => p[0]), zs = r.map((p) => p[1]), q = inset(r, 1.3), o = []; for (let x = Math.min(...xs); x < Math.max(...xs); x += step) for (let z = Math.min(...zs); z < Math.max(...zs); z += step) if (within([x, z], q)) o.push([x, z]); return o; };
  for (const k of ["plaza", "plazaEast", "plazaEastS", "isleN", "isleS"]) sow(grid(beds[k], 2.1));
  sow(grid(beds.west, 2.4).filter(([u, v]) => u < 4.4 || v > 55)); sow(grid(beds.westEnd, 2.4)); sow(grid(beds.east, 2.4).filter(([u, v]) => u > 230 || v < 26 || v > 92));
  if (parking) sow(grid(beds.isleW, 2.2).filter(([, v]) => v < 106.8 || v > 116)); for (const r of PITS) sow(grid([[r[0][0] - 0.6, r[0][1] - 0.6], [r[1][0] + 0.6, r[1][1] - 0.6], [r[2][0] + 0.6, r[2][1] + 0.6], [r[3][0] - 0.6, r[3][1] + 0.6]], 2), WK - 0.2);
  for (const [u, v, r] of boxes) sow([-1.6, 0, 1.6].map((d) => [u + Math.sin(r) * d, v + Math.cos(r) * d]), WK + 1.4);
  inst("shrubs", "leaf", clump, green); inst("shrubs-b", "leafB", clump, pale); inst("flowers", "bloom", clump, bloom);

  // ---------------------------------------------------------------- one mesh per material
  for (const [name, T1] of Object.entries(B)) {
    if (!T1.p.length) continue;
    const mesh = new THREE.Mesh(geoOf(T1), M[name]); mesh.name = `woodlawn-social-${name}`; body.add(mesh); tris += T1.p.length / 9;
  }
  const used = new Set(); group.traverse((o) => { if (o.isMesh) used.add(o.material.name); });
  group.userData = { triangles: Math.round(tris), materials: used.size, stories: 6, homes: 64 };
  return group;
}
