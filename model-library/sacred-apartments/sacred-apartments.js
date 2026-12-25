/*
 * SACRED Apartments, 9212 S. Burley Ave, South Chicago: five floors, 81 affordable homes over a shop on 92nd St, a block and a half from the
 * Metra Electric's 93rd St terminus, for a cab-ride film and Chicago Cityscape's Development Map. Landon Bone Baker Architects for Interfaith
 * Housing Development Corporation and Claretian Associates; under construction since 2025. Replaces OpenStreetMap way 1547802233.
 *
 * Plan in feet from the building's north-east corner: E runs west, Z runs south, y = 0 is the sidewalk.
 *
 *   WRITTEN ON THE DRAWINGS (Plan Commission deck, June 16, 2022): floors at 14, 24, 34 and 44 ft, roof 56 ft, parapet 59 ft 6 in, overall lengths.
 *   SCALED FROM THE DRAWINGS (about 0.3 m either way): outline, windows, colored panels, setbacks, parking, planting, fence.
 *   MATCHED BY EYE to the architect's renderings: colors, the green fins, the low brick wall and fence on Burley Ave.
 *   ASSUMED: how deep windows and recesses sit, storefront bars, roof units.
 *   LEFT BLANK: the mural wall by the entrance and every sign.
 *
 * Sources: model-library/sacred-apartments/sacred-apartments.md
 *   import { buildSacredApartments, sacredApartmentsBuildingFootprints } from "./sacred-apartments.js";
 */
export const SACRED_APARTMENTS_CENTRE = [-87.545741, 41.728203];     // the north-east corner
export const SACRED_APARTMENTS_BBOX = [-87.54636, 41.72698, -87.54571, 41.728213];
const KX = (lat) => 111320 * Math.cos(lat * Math.PI / 180), KY = 111070;
const FT = 0.3048, TURN = 0.0162;                                    // the streets here run about 0.9 degrees off north
const OUTLINE = [[0, 0], [161, 0], [161, 60.5], [63, 60.5], [63, 217.5], [58, 217.5], [58, 273.6], [0, 273.6]];

// The building this model replaces, as closed rings of local metres [x, z, ...] round origin
export function sacredApartmentsBuildingFootprints(origin = SACRED_APARTMENTS_CENTRE) {
  const cx = (SACRED_APARTMENTS_CENTRE[0] - origin[0]) * KX(origin[1]), cz = (origin[1] - SACRED_APARTMENTS_CENTRE[1]) * KY;
  const c = Math.cos(TURN), s = Math.sin(TURN);
  return [[...OUTLINE, OUTLINE[0]].flatMap(([e, z]) => { const x = -e * FT, d = z * FT; return [cx + x * c + d * s, cz - x * s + d * c]; })];
}

// The planting plan's trees, [E, Z] in feet; sacredApartmentsTrees gives them as [x, z] metres round origin
const TREES = [[641, 181], [719, 181], [798, 181], [886, 181], [973, 181], [1061, 181], [1148, 181], [1236, 181], [1323, 181], [1400, 181], [1192, 228], [1279, 229], [1367, 229], [1457, 273], [1597, 232], [1148, 277], [1277, 392], [1277, 478],
  [1454, 392], [1454, 477], [1106, 585], [1182, 603], [1145, 642], [1227, 642], [1317, 643], [1400, 645], [1543, 645], [1593, 594], [428, 487], [477, 519], [469, 628], [447, 719], [382, 762], [470, 782], [556, 619], [617, 605], [674, 628],
  [745, 529], [824, 540], [935, 537], [1013, 519], [718, 480], [783, 488], [861, 497], [914, 471], [995, 474], [901, 626]].map(([p, q]) => [(q - 241) / 3.498, (p - 117) / 3.498]);
const place = (origin) => {
  const cx = (SACRED_APARTMENTS_CENTRE[0] - origin[0]) * KX(origin[1]), cz = (origin[1] - SACRED_APARTMENTS_CENTRE[1]) * KY, c = Math.cos(TURN), s = Math.sin(TURN);
  return ([e, z]) => { const x = -e * FT, d = z * FT; return [cx + x * c + d * s, cz - x * s + d * c]; };
};
export const sacredApartmentsTrees = (origin = SACRED_APARTMENTS_CENTRE) => TREES.map(place(origin));
// The whole site, to clear what stood there before, as [x, z] corners round origin
export const sacredApartmentsSite = (origin = SACRED_APARTMENTS_CENTRE) => [[-22, -8], [168, -8], [168, 136], [121, 136], [121, 432], [-22, 432]].map(place(origin));

export function buildSacredApartments({ THREE, origin = SACRED_APARTMENTS_CENTRE, grounds = true } = {}) {
  const group = new THREE.Group();
  group.name = "sacred-apartments";
  group.position.set((SACRED_APARTMENTS_CENTRE[0] - origin[0]) * KX(origin[1]), 0, (origin[1] - SACRED_APARTMENTS_CENTRE[1]) * KY);
  group.rotation.y = TURN;

  // ---------------------------------------------------------------- looks
  let seed = 11;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  const tex = (n, w, h, draw) => {
    const c = document.createElement("canvas"); c.width = c.height = n; draw(c.getContext("2d"), n);
    const t = new THREE.CanvasTexture(c);
    t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; t.repeat.set(1 / w, 1 / h);
    return t;
  };
  const brick = (mortar, mix) => tex(512, 7.5, 5.4, (g, n) => {      // 7.5 by 5.4 ft of running bond
    const cols = 11, rows = 24, w = n / cols, h = n / rows;
    g.fillStyle = mortar; g.fillRect(0, 0, n, n);
    for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
      const x = (i + (j % 2) / 2) * w; g.fillStyle = mix[Math.floor(rnd() * mix.length)];
      g.fillRect(x + 1, j * h + 1, w - 2, h - 2); if (x + w > n) g.fillRect(x - n + 1, j * h + 1, w - 2, h - 2);
    }
  });
  const panels = tex(512, 16, 20, (g, n) => {                        // fiber cement boards of a few pale tones
    const mix = ["#e4e2dc", "#dcdad4", "#e9e7e2", "#d6d5d0"], cols = 8, w = n / cols;
    for (let i = 0; i < cols; i++) for (let y = -((i * 97) % 200); y < n; y += 256) for (const k of [0, 1]) {
      g.fillStyle = mix[(i * 3 + k) % 4]; g.fillRect(i * w, y + k * 128, w, 128);
      g.strokeStyle = "#b9b7b1"; g.lineWidth = 1.5; g.strokeRect(i * w, y + k * 128, w, 128);
    }
  });
  const look = (color, roughness = 0.9, map = null, metalness = 0) => new THREE.MeshStandardMaterial({ color: map ? 0xffffff : color, roughness, metalness, map });
  const M = {
    brick: look(0, 0.95, brick("#8c7468", ["#8f5646", "#86503f", "#99604e", "#7c4a3b", "#93594a"])),
    dark: look(0, 0.95, brick("#5b4f4a", ["#5f433b", "#573d36", "#694a41"])),
    white: look(0, 0.9, panels),
    yellow: look("#d9a92e", 0.8), teal: look("#2f7f7a", 0.7), blank: look("#e6e2d8", 0.9),
    glass: look("#7f8f9c", 0.45, null, 0.1), store: look("#6d7f88", 0.45, null, 0.1), frame: look("#2c2f33", 0.65, null, 0.1),
    coping: look("#3f4145", 0.6, null, 0.1), trim: look("#77716a", 0.7, null, 0.1), roof: look("#d9d8d2", 0.95), unit: look("#c1c4c3", 0.8),
    asphalt: look("#5d5e60", 0.98), line: look("#e8e6df", 0.9), curb: look("#c9c6be", 0.95), rubber: look("#c08a4e", 0.95), court: look("#8a9aa3", 0.95), grass: look("#7f955c", 1),
  };

  // ---------------------------------------------------------------- one buffer per material; x = -E, all in feet until the end
  const buf = {};
  for (const k of Object.keys(M)) buf[k] = { p: [], n: [], t: [] };
  function quad(m, P, n, uv) {
    const [a, b, c] = P, u = b.map((v, i) => v - a[i]), w = c.map((v, i) => v - a[i]);
    const g = (u[1] * w[2] - u[2] * w[1]) * n[0] + (u[2] * w[0] - u[0] * w[2]) * n[1] + (u[0] * w[1] - u[1] * w[0]) * n[2], B = buf[m];
    for (const i of g > 0 ? [0, 1, 2, 0, 2, 3] : [0, 2, 1, 0, 3, 2]) { B.p.push(...P[i].map((v) => v * FT)); B.n.push(...n); B.t.push(...uv[i]); }
  }
  /*
   * A face is one side of the building: d is the compass side it looks toward, at is its plane (E for east and west, Z for north and south).
   * Positions along it are E (north and south) or Z (east and west); off pushes a point outward.
   */
  const OUT = { E: [1, 0, 0], W: [-1, 0, 0], N: [0, 0, -1], S: [0, 0, 1] };
  const pt = (d, at, u, y, off = 0) => d === "E" ? [-at + off, y, u] : d === "W" ? [-at - off, y, u] : d === "N" ? [-u, y, at - off] : [-u, y, at + off];
  const along = (d) => d === "E" || d === "W" ? [0, 0, 1] : [-1, 0, 0];   // the direction in which u grows
  const strip = (m, d, at, a, b, y0, y1, off = 0) => quad(m, [pt(d, at, a, y0, off), pt(d, at, b, y0, off), pt(d, at, b, y1, off), pt(d, at, a, y1, off)], OUT[d], [[a, y0], [b, y0], [b, y1], [a, y1]]);
  // A bar standing out from the wall between two offsets
  function bar(m, d, at, a, b, y0, y1, o0, o1) {
    strip(m, d, at, a, b, y0, y1, o1);
    const v = along(d), uv = [[0, 0], [1, 0], [1, 1], [0, 1]];
    for (const [y, n] of [[y0, [0, -1, 0]], [y1, [0, 1, 0]]]) quad(m, [pt(d, at, a, y, o0), pt(d, at, b, y, o0), pt(d, at, b, y, o1), pt(d, at, a, y, o1)], n, uv);
    for (const [u, k] of [[a, -1], [b, 1]]) quad(m, [pt(d, at, u, y0, o0), pt(d, at, u, y0, o1), pt(d, at, u, y1, o1), pt(d, at, u, y1, o0)], v.map((q) => q * k), uv);
  }
  function box(m, e0, e1, z0, z1, y0, y1, top = m) {
    strip(m, "E", e0, z0, z1, y0, y1); strip(m, "W", e1, z0, z1, y0, y1); strip(m, "N", z0, e0, e1, y0, y1); strip(m, "S", z1, e0, e1, y0, y1);
    level(top, e0, e1, z0, z1, y1); if (y0 > 0.5) level(m, e0, e1, z0, z1, y0, -1);
  }
  const level = (m, e0, e1, z0, z1, y, k = 1) => quad(m, [[-e0, y, z0], [-e1, y, z0], [-e1, y, z1], [-e0, y, z1]], [0, k, 0], [[e0, z0], [e1, z0], [e1, z1], [e0, z1]]);
  // A window set back in its wall: glass, sides, frame, an upright where two sashes meet, and the low vent's bar
  function pane(m, d, at, h, deep = 0.55) {
    const w = h.b - h.a, uv = [[0, 0], [1, 0], [1, 1], [0, 1]], v = along(d), glass = h.glass || "glass", f = 0.2;
    strip(glass, d, at, h.a, h.b, h.y0, h.y1, -deep);
    for (const [u, k] of [[h.a, 1], [h.b, -1]]) quad(m, [pt(d, at, u, h.y0, -deep), pt(d, at, u, h.y0), pt(d, at, u, h.y1), pt(d, at, u, h.y1, -deep)], v.map((q) => q * k), uv);
    for (const [y, k] of [[h.y0, 1], [h.y1, -1]]) quad(m, [pt(d, at, h.a, y, -deep), pt(d, at, h.b, y, -deep), pt(d, at, h.b, y), pt(d, at, h.a, y)], [0, k, 0], uv);
    const o = -deep + 0.12;
    strip("frame", d, at, h.a, h.a + f, h.y0, h.y1, o); strip("frame", d, at, h.b - f, h.b, h.y0, h.y1, o);
    strip("frame", d, at, h.a, h.b, h.y0, h.y0 + f, o); strip("frame", d, at, h.a, h.b, h.y1 - f, h.y1, o);
    if (h.bars) { for (let i = 1; i < h.bars; i++) strip("frame", d, at, h.a + w * i / h.bars - 0.12, h.a + w * i / h.bars + 0.12, h.y0, h.y1, o); if (h.head) strip("frame", d, at, h.a, h.b, h.head - 0.12, h.head + 0.12, o); return; }
    const vent = h.y0 + 1.9, split = w > 5 ? (h.flip ? h.a + w * 0.39 : h.a + w * 0.61) : null;
    if (split) strip("frame", d, at, split - 0.15, split + 0.15, h.y0, h.y1, o);
    const [va, vb] = split ? (h.flip ? [h.a, split] : [split, h.b]) : [h.a, h.b];
    strip("frame", d, at, va, vb, vent - 0.1, vent + 0.1, o);
  }
  // A wall with holes, then what fills them
  function wall(m, d, at, a, b, y0, y1, holes = [], fill = true) {
    const H = holes.map((h) => ({ ...h, a: Math.max(h.a, a), b: Math.min(h.b, b), y1: Math.min(h.y1, y1) })).filter((h) => h.b - h.a > 0.4 && h.y1 - h.y0 > 0.4 && h.y0 >= y0 - 0.01);
    const C = [...new Set([a, b, ...H.flatMap((h) => [h.a, h.b])])].sort((p, q) => p - q);
    for (let i = 0; i + 1 < C.length; i++) {
      const mid = (C[i] + C[i + 1]) / 2; let y = y0;
      for (const h of H.filter((q) => q.a < mid && q.b > mid).sort((p, q) => p.y0 - q.y0)) { if (h.y0 > y + 0.01) strip(m, d, at, C[i], C[i + 1], y, h.y0); y = Math.max(y, h.y1); }
      if (y < y1 - 0.01) strip(m, d, at, C[i], C[i + 1], y, y1);
    }
    if (fill) for (const h of H) pane(m, d, at, h);
  }

  // ---------------------------------------------------------------- windows, read off the elevations (sheet pixels to feet)
  const FLOOR = [2.6, 14.3, 24.3, 34.3, 44.3], TALL = [7, 8.1, 8.1, 8.1, 8.1];
  const rows = (list, floors) => floors.flatMap((k) => list.map(([a, b, flip]) => ({ a: Math.min(a, b), b: Math.max(a, b), y0: FLOOR[k], y1: FLOOR[k] + TALL[k], flip })));
  const read = (f, list) => list.map(([a, b, flip]) => [f(a), f(b), flip]);
  const UPPER = [1, 2, 3, 4], ALL = [0, 1, 2, 3, 4];
  const north = read((p) => (p - 275) / 6.9, [[320, 367], [512, 531], [533, 552], [581, 599], [602, 620], [666, 683], [686, 733, 1], [750, 797, 1], [815, 834], [859, 878], [880, 896], [925, 942], [1010, 1039],
    [1081, 1127, 1], [1149, 1197, 1], [1230, 1246], [1249, 1268], [1338, 1356]]);
  const east = read((p) => (1297 - p) / 4.08, [[193, 220, 1], [264, 275], [298, 309], [312, 323], [359, 370], [373, 383], [440, 451], [454, 464], [513, 523], [537, 561], [578, 604], [621, 647], [663, 690], [774, 785], [787, 798],
    [847, 858], [861, 871], [905, 916], [918, 928], [966, 994, 1], [1011, 1037], [1052, 1063], [1076, 1102], [1128, 1138], [1151, 1177, 1], [1197, 1208], [1210, 1220], [1254, 1281]]);
  const west = read((p) => (p - 170) / 4.12, [[221, 232], [250, 260], [262, 274], [338, 350], [352, 362], [372, 383], [456, 466], [469, 480], [498, 525], [557, 568], [590, 617, 1], [699, 725, 1], [745, 756], [802, 812], [815, 826],
    [886, 896], [898, 908], [942, 953], [982, 1008], [1022, 1043, 1], [1075, 1089], [1106, 1134], [1142, 1168], [1192, 1202], [1204, 1214], [1273, 1283]]);
  const south = read((p) => (1372 - p) / 6.95, [[303, 322], [386, 402], [406, 424], [451, 497], [501, 547], [582, 600], [604, 622], [664, 683], [686, 703], [743, 760], [774, 820], [841, 887], [891, 909], [992, 1010], [1090, 1107], [1112, 1130], [1295, 1343]]);
  const LIST = { N: north, E: east, W: west, S: south };

  /*
   * The building as blocks. Each has its E and Z extents, a bottom and top, a skin, and the sides that are seen; those get windows on the
   * floors listed. The other sides are plain walls, seen only past a lower or recessed neighbor.
   */
  function block(m, e0, e1, z0, z1, y0, y1, sides, floors = ALL, list = LIST) {
    const cover = 1.1, lid = y1 - cover;
    for (const d of "NESW") {
      const at = { E: e0, W: e1, N: z0, S: z1 }[d], [a, b] = d === "E" || d === "W" ? [z0, z1] : [e0, e1];
      if (!sides.includes(d)) { strip(m, d, at, a, b, y0, y1, -0.08); continue; }
      wall(m, d, at, a, b, y0, y1, rows(list[d].filter(([p, q]) => (p + q) / 2 > a && (p + q) / 2 < b), floors.filter((k) => FLOOR[k] >= y0 && FLOOR[k] + 8 < y1)));
      bar("coping", d, at, a, b, y1, y1 + 0.35, -1, 0.15);
      strip("coping", { E: "W", W: "E", N: "S", S: "N" }[d], { E: e0 + 1, W: e1 - 1, N: z0 + 1, S: z1 - 1 }[d], a, b, lid, y1 + 0.35);
    }
    level("roof", e0, e1, z0, z1, lid);
  }
  const B = 59.5, W5 = 57.9, W4 = 46, R = 56, G = 13.6;               // tops: brick, white, four-story part, recesses; the shop's top
  // Tall glazing in the narrow links between blocks, with a solid band at each floor
  function link(d, at, a, b, y0 = 0) {
    for (let k = 0; k < 5; k++) {
      const f = k ? 13.2 + 10 * (k - 1) : 0, t = 13.2 + 10 * k - 1.2;
      if (f < y0 - 1) continue;
      wall("trim", d, at, a, b, f, k < 4 ? t + 1.2 : R, [{ a: a + 0.2, b: b - 0.2, y0: f + 0.3, y1: Math.min(t, R - 2), bars: 2, glass: "store" }]);
    }
  }

  // 92nd St, east to west
  block("brick", 0, 27, 0, 63.5, G, B, "NES", UPPER);
  block("yellow", 27, 30.4, 1.6, 30, G, R, "N", []);
  block("brick", 30.4, 87.7, 0, 30, G, B, "N", UPPER);
  block("yellow", 87.7, 90.3, 1.6, 30, G, R, "N", [1, 2, 3], { ...LIST, N: [[87.9, 90.1]] });
  block("brick", 90.3, 114.6, 0, 28, G, B, "NW", UPPER, { ...LIST, W: [[21, 26]] });
  block("white", 114.6, 138.4, 0, 28, G, W4, "N", UPPER);
  block("yellow", 138.4, 140.7, 1.6, 28, G, W4 - 2, "N", [1, 2], { ...LIST, N: [[138.6, 140.5]] });
  block("white", 140.7, 160.7, 0, 28, G, W4, "NW", UPPER);
  block("white", 142, 160.7, 28, 60.5, G, W4, "WS", UPPER);
  block("yellow", 139.6, 142, 28, 59, G, W4 - 2, "S", []);
  block("white", 129, 139.6, 28, 60.5, G, W4, "S", UPPER);
  block("white", 77.3, 129, 28, 60.5, G, W5, "SW", UPPER, { ...LIST, W: [] });
  block("brick", 49, 77.3, 30, 57.5, 0, B, "S");
  // The long wing's Burley side, north to south
  block("yellow", 1.5, 27, 63.5, 81.4, 34, R, "E", UPPER);
  block("brick", 0, 27, 81.4, 113.7, G, B, "ES", UPPER, { ...LIST, S: [] });
  wall("brick", "E", 0, 17.2, 63.5, 0, G, rows(east.filter(([p]) => p > 17.5 && p < 63), [0]));
  wall("brick", "E", 0, 63.5, 113.7, 0, G, rows(east.filter(([p]) => p > 63 && p < 113), [0]));
  wall("brick", "E", 0, 63.5, 81.4, G, 34, rows(east.filter(([p]) => p > 63 && p < 81), [1, 2]));
  level("trim", 0, 1.6, 63.5, 81.4, 34);
  strip("brick", "S", 113.7, 0, 27, 0, G);
  block("white", 5.4, 27, 120.8, 130.4, G, W5, "EN", UPPER, { ...LIST, N: [] });
  block("blank", 6.9, 27, 130.4, 142.4, G, R, "E", []);              // the wall that is to take a mural
  block("white", 5.4, 27, 142.4, 213.5, 0, W5, "EN", ALL, { ...LIST, N: [] });
  block("brick", 0, 27, 220, 250.3, 0, B, "EN", ALL, { ...LIST, N: [] });
  block("yellow", 1.5, 27, 250.3, 253, 0, R, "E", []);
  block("brick", 0, 27, 253, 273.6, 0, B, "ES");
  // Its courtyard side
  block("brick", 34, 58, 65.8, 119.2, 0, B, "WNS", ALL, { ...LIST, N: [], S: [] });
  block("white", 34, 62.9, 125.2, 163, G, W5, "WNS", UPPER, { ...LIST, N: [], S: [] });
  block("white", 34, 62.9, 169.6, 196.8, 0, W5, "WN", ALL, { ...LIST, N: [] });
  block("yellow", 34, 61.4, 196.8, 212, 0, R, "W");
  block("white", 34, 62.9, 212, 217.5, 0, W5, "WS", ALL, { ...LIST, S: [] });
  block("brick", 34, 58, 217.5, 248, 0, B, "W");
  block("yellow", 34, 56.5, 248, 250.6, 0, R, "W", []);
  block("brick", 30.8, 58, 250.6, 273.6, 0, B, "WS");
  // The corridor between, and the glazed links where it reaches daylight
  level("roof", 26, 58, 30, 272, R - 1.1); level("roof", 5, 27, 113, 121, R - 1.1); level("roof", 5, 27, 213, 220, R - 1.1); level("roof", 27, 115, 29, 58, R - 1.1);
  link("E", 7.5, 113.7, 120.8, 13); link("E", 7.5, 213.5, 220); link("W", 56, 57.5, 65.8); link("W", 56, 119.2, 125.2); link("W", 56, 163, 169.6); link("S", 272.4, 27, 30.8);

  // ---------------------------------------------------------------- the shop front on 92nd St
  const nf = (p) => (p - 275) / 6.9, shop = (d, at, list, y1 = 12) => list.forEach(([a, b, m, bars, door]) => {
    if (m === "store" && d === "N") for (let i = 0; i <= bars; i++) { const u = a + 0.15 + (b - a - 0.3) * i / bars; bar("teal", d, at, u - 0.09, u + 0.09, 0.3, y1, 0, 0.55); }
    if (m === "store") wall("frame", d, at, a, b, 0, y1, [{ a: a + 0.15, b: b - 0.15, y0: 0.25, y1: y1 - 0.2, bars, head: door ? 8 : 9, glass: "store" }]);
    else strip(m, d, at, a, b, 0, y1);
  });
  shop("N", 0.6, [[461, 485, "store", 1], [485, 512, "dark"], [512, 567, "store", 2], [567, 594, "teal"], [594, 620, "store", 1], [620, 665, "dark"], [665, 694, "store", 1], [694, 712, "dark"], [712, 797, "store", 3], [797, 842, "dark"],
    [842, 897, "store", 2], [897, 924, "teal"], [924, 980, "store", 2], [980, 1013, "dark"], [1013, 1035, "store", 1, 1], [1035, 1080, "dark"], [1080, 1187, "store", 4], [1187, 1228, "teal"], [1228, 1312, "store", 4, 1], [1312, 1384, "dark"]]
    .map(([a, b, ...r]) => [nf(a), nf(b), ...r]));
  bar("trim", "N", 0, 27, 160.9, 12, G, -1, 0.35);
  strip("dark", "W", 160.7, 0.6, 60.5, 0, G); strip("trim", "W", 160.7, -0.3, 60.7, 12, G, 0.35);
  shop("S", 60.5, [[0, 3.7, "dark"], [3.7, 11.6, "store", 2], [11.6, 15.6, "dark"], [15.6, 19.5, "store", 1], [19.5, 23.1, "dark"], [23.1, 37, "store", 4, 1], [37, 40.5, "dark"], [40.5, 44.4, "store", 1], [44.4, 48.3, "dark"], [48.3, 52.3, "store", 1], [52.3, 57.3, "dark"], [57.3, 83.4, "dark"]]
    .map(([a, b, ...r]) => [160.7 - b, 160.7 - a, ...r]));
  bar("trim", "S", 60.5, 103.4, 160.7, 12, G, -1, 0.3);
  bar("yellow", "S", 60.5, 124, 137.6, 9.4, 10, 0, 3.5);
  // The corner: two stories of green upright fins in front of dark glass
  for (const [d, a, b] of [["N", 0, 27], ["E", 0, 17.2]]) {
    strip("store", d, 0, a, b, 0, G, -0.5); strip("frame", d, 0, a, b, 12.6, 14, 0.03);
    for (let u = a + 0.3; u < b; u += 1.15) { if (d === "N" && u > 4.2 && u < 9.8) { bar("teal", d, 0, u - 0.17, u + 0.17, 9, 22.6, 0.05, 0.75); continue; } bar("teal", d, 0, u - 0.17, u + 0.17, 0.3, 22.6, 0.05, 0.75); }
    bar("teal", d, 0, a, b, 22.2, 22.8, 0, 0.85); bar("teal", d, 0, a, b, 12.4, 13, 0, 0.8);
  }

  // ---------------------------------------------------------------- the entrance on Burley Ave, under its yellow canopy
  shop("E", 11, [[113.7, 124, "store", 3], [124, 131, "store", 2, 1], [131, 142.4, "store", 3]]);
  level("trim", 5.4, 27, 113.7, 142.4, 12.9, -1);
  box("yellow", 0.5, 12, 114.2, 142, 11.6, 13.1);
  strip("yellow", "N", 142.3, 5.4, 11, 0, 12.8); strip("yellow", "E", 5.4, 114.5, 119, 0, 11.6);
  // The community room on the courtyard
  shop("W", 61.2, [[125.2, 158, "store", 6, 1], [158, 163, "dark"]]); strip("dark", "N", 125.2, 34, 61.2, 0, G); strip("dark", "S", 163, 34, 61.2, 0, G);
  level("trim", 34, 62.9, 125.2, 163, 12.6, -1); bar("trim", "W", 61.2, 125.2, 163, 12, G, 0, 1.7);

  // ---------------------------------------------------------------- yellow panels, where the elevations shade them
  const accent = (d, at, u0, u1, y0, y1) => bar("yellow", d, at, u0, u1, y0, y1, 0, 0.06);
  for (const [u0, u1, y0, y1] of [[35.3, 38.5, 44.3, 52.4], [35.3, 38.5, 14.3, 22.4], [21.2, 23.8, 32.6, 44.2], [57, 59.6, 22.6, 34.2], [89.5, 92.3, 9.8, 24.2], [103.9, 106.7, 32.6, 44.2], [242.1, 244.8, 22.6, 34.2]]) accent("E", 0, u0, u1, y0, y1);
  for (const [u0, u1, y0, y1] of [[148.4, 154.8, 9.8, 14.2], [169.4, 175.8, 32.6, 34.1], [169.4, 175.8, 22.6, 24.1], [189.4, 192, 42.6, 44.1], [189.4, 192, 32.6, 34.1], [203.9, 206.6, 9.8, 24.2]]) accent("E", 5.4, u0, u1, y0, y1);
  for (const [u0, u1, y0, y1] of [[34.9, 37.4, 32.6, 44.2], [69.4, 75.8, 32.6, 34.1], [69.4, 75.8, 22.6, 24.1], [156.9, 160.7, 14, 32.4]]) accent("N", 0, u0, u1, y0, y1);
  accent("W", 160.7, 0, 6.8, 14, 32.4);
  // and three larger ones with windows in them
  const around = (a, b, y0, y1, floors) => wall("yellow", "E", -0.06, a, b, y0, y1, rows(east.filter(([p, q]) => (p + q) / 2 > a && (p + q) / 2 < b), floors), false);
  around(104, 113.7, 0, 9.8, [0]); around(220, 231, 14, 32.6, [1, 2]); around(264, 273.6, 0, 9.8, [0]);
  // Brick that steps in and out, beside the windows
  const relief = (d, at, a, b, k0, k1) => { for (let y = FLOOR[k0]; y < FLOOR[k1] + 8; y += 0.9) bar("brick", d, at, a, b, y, y + 0.42, 0, 0.12); };
  relief("E", 0, 41.5, 46.8, 1, 2); relief("E", 0, 11.2, 17.5, 3, 4); relief("E", 0, 60.2, 63.3, 3, 4); relief("E", 0, 97, 102.5, 3, 4); relief("E", 0, 254.5, 262.5, 1, 3); relief("N", 0, 14, 26, 2, 3); relief("N", 0, 98, 105, 2, 3); relief("W", 58, 109, 117, 3, 4); relief("S", 273.6, 13, 21, 1, 2);

  // ---------------------------------------------------------------- roof
  for (const [e, z, w, d, h] of [[14, 22, 7, 10, 5], [60, 16, 9, 7, 5], [100, 16, 7, 7, 4.5], [104, 44, 8, 8, 5], [150, 30, 8, 8, 4.5], [46, 92, 8, 12, 5], [15, 98, 7, 8, 4.5], [46, 145, 8, 10, 5], [16, 178, 8, 12, 5], [46, 240, 8, 10, 5], [14, 236, 7, 8, 4.5]]) {
    const y = e > 129 ? W4 - 1.1 : R; box("unit", e - w / 2, e + w / 2, z - d / 2, z + d / 2, y, y + h + 1.5);
  }
  box("dark", 33, 45, 47, 60, R - 2, R + 8, "roof"); box("dark", 36, 50, 113, 122, R - 2, R + 10, "roof");

  // ---------------------------------------------------------------- the courtyard, the low wall and fence on Burley Ave, and parking for 44 cars
  if (grounds) {
    const sheet = (m, e0, e1, z0, z1, y) => level(m, e0, e1, z0, z1, y), line = (e0, e1, z0, z1) => sheet("line", e0, e1, z0, z1, 0.46);
    sheet("grass", 63, 121, 61, 277, 0.18); sheet("grass", 121, 168, 61, 134, 0.18); sheet("grass", -8, 119, 285, 427, 0.18); sheet("grass", -7.5, 0, 20, 112, 0.18); sheet("grass", -7.5, 5, 163, 273, 0.18);
    sheet("curb", -8, 119, 277, 285, 0.24); sheet("curb", -8, 11, 122, 162, 0.24); sheet("curb", 63, 100, 113, 152, 0.26); sheet("curb", 100, 112, 61, 152, 0.26); sheet("curb", 118, 160, 61, 72, 0.26); sheet("curb", 74, 80, 152, 277, 0.26);
    sheet("rubber", 86, 113, 172, 222, 0.28); sheet("court", 86, 117, 232, 272, 0.28);
    sheet("asphalt", 1, 110, 311, 405, 0.32); sheet("asphalt", 17, 94, 289, 424, 0.32); sheet("asphalt", -8, 2, 390, 408, 0.33);
    for (let i = 0; i <= 10; i++) { const z = 312 + i * 8.7; line(94, 110, z - 0.15, z + 0.15); if (z < 382) line(1, 17, z - 0.15, z + 0.15); if (i > 1 && i < 7) line(38, 74, z - 0.15, z + 0.15); }
    for (let i = 0; i <= 9; i++) { const e = 17.5 + i * 8.4; line(e - 0.15, e + 0.15, 408, 424); if (i < 9) line(e - 0.15, e + 0.15, 289, 307); }
    for (const z of [327, 378]) box("curb", 37, 73, z, z + 9, 0, 0.75, "grass");
    let gold = false;
    for (const [z0, z1] of [[20, 112], [163, 273]]) for (let z = z0; z < z1 - 6; z += 18) {
      box("brick", -5.4, -4.4, z, Math.min(z + 8, z1), 0, 3, "coping");
      const k = (gold = !gold) ? "yellow" : "frame";
      for (let p = z + 8.3; p < Math.min(z + 18, z1); p += 0.7) bar(k, "E", -4.8, p, p + 0.3, 0.3, 3.4, 0, 0.12);
    }
  }

  for (const [k, b] of Object.entries(buf)) {
    if (!b.p.length) continue;
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(b.p, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(b.n, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(b.t, 2));
    const mesh = new THREE.Mesh(g, M[k]); mesh.name = "sacred-" + k; mesh.castShadow = !["line", "asphalt", "grass", "rubber", "court"].includes(k); mesh.receiveShadow = true;
    group.add(mesh);
  }
  return group;
}
