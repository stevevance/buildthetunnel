// Logan Square, Chicago: the Illinois Centennial Monument (Henry Bacon, architect; Evelyn Longman, sculptor; 1918), the green
// round it, the plank-pattern walk where Milwaukee Avenue used to cut through, and the streets and bikeway round the
// square as rebuilt by the City in 2024-2026. For Chicago Cityscape's Development Map. It joins la-placita on the north.
//
// Where the numbers come from (logan-square.md has the full list):
//   Curbs, islands, paths, trees and benches: OpenStreetMap as edited May to December 2026, after the streets opened. The north
//     curb and its lane lines: read by eye from a fall 2026 vertical view. Lane counts, arrows, hatching and paver
//     crossings elsewhere: the City's plan of the two-way layout, checked against the user's June 2026 photos.
//   Monument heights: published (base 15 ft 3 in, column 42 ft 6 in, eagle 10 ft = 20.7 m) and the 2022 LiDAR (top 20.6 m over
//     its terrace). The rise of the lawn, the terrace and the steps, and the tree heights: 2022 LiDAR.
//   Assumed: lane line positions away from the north side (about 1 m; refs/check-markings.mjs tests widths, arrows and crossings), lamp places on the walk, the relief's exact figures.
//   y = 0 is 181.96 m NAVD88, as in la-placita. Asphalt 2 cm, lines 6 cm, curbs and lawns 17 cm.
// The reliefs are figures suggested by shape; no lettering. { trees: false } leaves the trees out.
import { shift, rings, arc, beside, band, smooth, cut, loganSquareKit } from "../_lib/logan-square-kit.js";

export const LOGAN_SQUARE_CENTRE = [-87.70680, 41.92832];
export const LOGAN_SQUARE_BBOX = [-87.70816, 41.92755, -87.70496, 41.92923];

// ---------- outlines, [east, north] from [-87.7080, 41.9295] ----------
// the square's curb, clockwise from the north (OpenStreetMap way 1394180015, May 2026; its north side by eye)
const ISLAND = [[112.9, -86.4], [130, -86.2], [148.7, -85.6], [154.4, -85.9], [161, -87.2], [166.6, -89.8], [172.7, -93.6], [177.4, -97.1], [181, -103], [183.3, -109.2], [184.1, -114.3], [184, -130.9], [183.8, -133.3], [183.3, -136.5], [182.8, -139.3], [181.5, -141.5], [179.7, -143.4], [165.6, -152], [163.8, -153], [162.4, -153.7], [155, -157.4], [145.9, -160.9], [138.6, -162.4], [115.8, -163.8], [56.9, -164.2], [53.1, -164.2], [45.3, -163.7], [41.1, -162.5], [34.6, -159.5], [28.2, -153.1], [24.2, -147.7], [21.7, -143], [20.4, -138.3], [19.5, -133.2], [19.4, -118.3], [19.5, -115.9], [20.1, -111.6], [20.8, -107.8], [22.7, -103.3], [25.6, -102.7], [34.4, -93.2], [45.9, -83.1], [46.7, -80.3], [51.8, -75.4], [52.8, -73.9], [55, -72.6], [59.5, -72.1], [63.5, -72.9], [65, -73.8], [66.7, -75], [69.8, -77.2], [75.7, -80.6], [85.9, -84], [92.9, -85.5], [99.1, -86.1]];
const SQUARE = smooth(ISLAND, 1, true);
// north curb from la-placita's edge to Troy Street, then on to the Logan Boulevard slip lane
const NORTH = [[70, -61.6], [73.6, -66], [78, -69.4], [83, -72], [90, -74.2], [97, -75.3], [102, -75.9], [103.6, -75.2], [106.4, -72.8], [109, -72.4], [135, -72.4], [138, -73], [141.5, -74.7], [146, -75.1], [150, -74.7], [153, -72.6], [154.6, -69.5], [154.8, -62]];
const EAST = [[159.4, -62], [159.4, -72], [160.4, -74.5], [163, -75.6], [165.5, -75.2], [167.6, -73.3], [169.5, -72.7], [174.5, -74.3], [179.5, -77.4], [184.5, -81.7], [189.5, -86.5], [191.8, -92.5], [191, -96], [191.8, -101], [193.5, -107], [195.6, -111.8], [198.4, -113.9], [203.7, -114.2], [212.9, -114], [243, -113.2]];
// the corner of Milwaukee and Logan Boulevard's eastbound service drive, and Milwaukee's north curb
const CORNER = [[243, -155.7], [211.5, -155.7], [210.5, -151.6], [207, -149.2], [202, -148.7], [198.6, -150], [197, -153], [197.4, -157.4], [200, -161.8], [204.6, -165.9], [248.4, -202.3]];
// the south curb: Milwaukee, Logan and round into Kedzie Boulevard
const SOUTH = [[240, -212.4], [196.1, -175.8], [188.3, -170.3], [182.7, -168.1], [179.5, -167.1], [176.4, -166.4], [170.4, -167.4], [156, -173.6], [149.1, -176.2], [137.5, -178.3], [95.9, -178.8], [89.5, -177.3], [84.4, -177.4], [79.2, -178.9], [72.4, -186], [70.4, -188.9], [68.5, -192.6], [67.4, -194.7], [65.7, -204], [65.9, -215]];
const KEDZIE = [[50.2, -215], [50.1, -211.8], [46.5, -197.6], [40.6, -185], [38.5, -182.4], [34.6, -177.4], [31.1, -183.6], [31.2, -185.1], [31.6, -215]];
const WEST = [[25.1, -215], [25.1, -182.7], [22.1, -179.5], [8, -179.4], [3.4, -178.1], [1.3, -176.1], [1.1, -172.1], [.8, -146.3], [2.3, -146.3], [6.5, -149.5], [6.6, -146.6], [3.9, -135.9], [.1, -131.9], [-3.8, -130.4], [-12.1, -130.6]];
const WRIGHT = [[-12.1, -121.3], [.3, -121.4], [4.6, -120.4], [5.9, -118.6], [7, -109.2], [9, -103.1], [9.3, -101.1], [7.8, -100.8], [7.1, -102.9], [6, -109.1], [1.2, -109.2], [.5, -87.1], [.2, -80], [3.2, -73.2], [7.8, -70.9], [20.2, -71.8], [20.4, -84.3], [23.2, -84], [24, -80], [26.6, -77], [31, -73], [33.8, -70.6], [36, -69.8], [38.6, -68], [41, -64.8]];
const SEAM = [[50.4, -76.6], [58, -77.4], [66, -74]];                                                              // la-placita's own road ends on this line
const ROAD = [...NORTH.slice(1), ...EAST, ...CORNER, ...SOUTH, ...KEDZIE, ...WEST, ...WRIGHT, ...SEAM];
// cul-de-sacs: Logan's westbound service drive and Kedzie's northbound one
const LOGAN_DRIVE = [[243, -91], [203.5, -91], [200.6, -92.4], [199, -94.6], [198.8, -98], [199.8, -101.2], [201.6, -103.8], [204.2, -105.1], [208.2, -104.6], [211, -102], [213.6, -99.3], [216.5, -98.9], [243, -98.9]];
const KEDZIE_DRIVE = [[75, -215], [75.3, -198.7], [74.3, -196.4], [75.1, -191.6], [77, -189.3], [79.4, -187.8], [82.1, -186.9], [85, -187.1], [87.4, -188.3], [89, -190.6], [89.4, -194], [90.1, -215]];
// raised islands and medians in the roads
const LOGAN_POINT = [[196, -116.9], [199.2, -119.2], [202.2, -119.3], [226.8, -119.7], [218.5, -122.5], [202, -128.6], [200.5, -129.2], [196.2, -133.1]];
const LOGAN_BED = [[212, -142.4], [214, -139.6], [218.5, -137], [225, -134.3], [235, -131.9], [243, -131.2], [243, -145.6], [220, -145.2], [214.5, -144.6]];
const DELTA = [[51.4, -180.4], [54.9, -178.2], [57.8, -177.9], [66.7, -177.1], [67.6, -177.8], [67.8, -179], [64.2, -183.7], [62.9, -185.6], [61, -189.6], [58.7, -195.8], [56.7, -196.1], [53.8, -187.9], [52.6, -185.4], [51.1, -182.2]];
const MEDIANS = [[[14.9, -152.4], [13.9, -152.7], [13.9, -154.2], [29.3, -175.4], [30.9, -177.8], [31.1, -183.6], [34.6, -177.4], [33.2, -175.4]],
  [[15.2, -108.7], [15.4, -106.9], [14.4, -106.2], [13.5, -106.7], [12, -116.1], [11.8, -118.1], [11.7, -123.2], [12.9, -125.9], [13.6, -125.9], [14, -124.9], [14.3, -118.2], [14.5, -116]],
  [[140.6, -80], [141.3, -79.4], [152.7, -79.4], [153.4, -80.1], [153.4, -81.6], [152.7, -82.2], [141.3, -82.2], [140.6, -81.6]]];
// the northbound Milwaukee bikeway along the north side, and the shared path round the square (OpenStreetMap; north side by eye)
const BIKE_NORTH = smooth([[71, -60.4], [75.2, -63.9], [80, -67.2], [85, -69.3], [90, -71], [96, -71.9], [103, -71.2], [108, -70.4], [140, -69.9], [147, -69.2], [151, -68.2], [154.8, -67.9], [159.4, -67.8], [165.5, -67.8], [170.5, -69], [176, -72], [183, -76.2], [189, -80.6], [192.8, -85.2], [195.6, -91], [196.4, -98], [196.9, -104.6], [198.8, -110.3], [200.3, -114.2], [200.4, -119.3], [200.5, -128]], 1);
const RING = smooth([[180.9, -134.4], [178.2, -139.2], [176, -140.6], [162.4, -149.1], [159.1, -151], [147.6, -155.3], [139.3, -157.8], [126, -158.9], [92.9, -159.1], [52.3, -159.1], [44.8, -158.5], [40.1, -156.8], [33.3, -152.1], [27.6, -144], [25.7, -141.5], [23.4, -135.1], [23, -126], [23, -115.8], [24.4, -110.3], [26.6, -106.6], [29.1, -103.7], [46.6, -87.4], [49.9, -85.4], [58.8, -84.2], [67.3, -83.7], [82.9, -85.9], [98.3, -87.8], [114.4, -88.2], [148.8, -88.1], [153.1, -88.2], [160, -89.7], [163.9, -92.9], [166.8, -97.7], [170, -105.5], [172.3, -109.5], [176.7, -114], [178.7, -116.5], [180.5, -119.8], [180.9, -132.1]], 2);
const PATHS = [[[91.9, -97.3], [92.5, -122], [93, -148.8], [93, -162.7]], [[59.5, -79.3], [58.7, -82], [58.8, -84.2], [59.5, -89.7], [60.9, -93.6], [64.8, -97.9], [70.3, -101], [74.9, -102.7]], [[56.8, -162], [56.8, -159.1], [57.4, -154.3], [59.8, -149.2], [63.1, -144.8], [66.9, -141.9], [72.6, -138.2]],
  [[91.9, -97.3], [83.6, -97.6], [78.2, -100.1], [74.9, -102.7], [72.5, -105.9], [70.9, -109.2], [69.1, -114.5], [68.4, -122.4], [69, -127.8], [69.9, -133.1], [72.6, -138.2], [76.8, -143.1], [83.7, -147.3], [93, -148.8]], [[148.6, -86], [148.8, -88.1], [149.2, -99.4], [151.5, -101.5], [151.6, -105.3], [144.5, -114]]];

// ---------- lane markings ----------
// One smooth centre line per roadway, the yellow; every other line is that curve moved sideways. Traffic keeps right: lanes to the right of
// a centre line (positive offsets, metres) run the way its points go, lanes to the left run back. Layout: the City's two-way plan, the
// fall 2026 view on the north side, OpenStreetMap's lane counts. refs/check-markings.mjs tests all of this against the curbs.
//   lines:  [offset, from, to, "solid" | "dash"], from and to being the nearest points on the centre line (null = its end)
//   lanes:  [inner offset, outer offset or "curb", from, to], what the check measures
//   arrows: [inner offset, outer offset or curb width, where, "t" | "l" | "r" and so on]; each is centred in its lane and points with its traffic
export const LOGAN_SQUARE_LEGS = [
  { id: "west, Wrightwood to Kedzie", c: [[13.5, -126.2], [13.2, -131], [13.7, -137], [15.8, -143], [19.6, -148.7], [25.9, -156.4], [31.6, -163.5], [34, -166.4]],
    lines: [[3.2, null, null, "dash"], [-3, null, [13.9, -138.4], "solid"]],
    lanes: [[0, 3.2, null, null], [3.2, "curb", null, null], [0, -3, null, [13.9, -138.4]], [-3, "curb", null, [13.9, -138.4]], [0, "-curb", [15.8, -143], null]],
    arrows: [[0, 3.2, [28.6, -159.8], "l"], [3.2, 6.4, [28.6, -159.8], "t"], [0, -3, [13.3, -134], "l"], [-3, -5.9, [13.3, -134], "t"]] },
  { id: "northwest, Milwaukee to Wrightwood", c: [[45.1, -72.3], [36.6, -80.05], [28.1, -87.8], [23.3, -92.8], [19.4, -97.9], [16.5, -102.4], [14.7, -106]],
    lines: [[3.4, null, [16, -103.4], "dash"], [6.7, [38, -78.8], [29.6, -86.4], "solid"], [-3.4, null, [26.4, -89.5], "solid"], [-6.8, [40.6, -76.4], [28.8, -87.2], "solid"]],
    lanes: [[0, 3.4, null, [16, -103.4]], [3.4, "curb", null, [14.9, -105.6]], [0, -3.4, null, [26.4, -89.5]], [-3.4, "curb", null, [26.4, -89.5]], [0, "-curb", [22, -94], null]],
    arrows: [[0, 3.4, [22, -94.4], "t"], [3.4, 6.6, [22, -94.4], "tr"], [0, -3.4, [40.4, -76.6], "l"], [-3.4, -6.8, [40.4, -76.6], "r"]] },
  { id: "north, Milwaukee to Troy", c: [[70, -72.6], [75.6, -76], [80, -78.3], [85, -80.2], [92.4, -82], [98, -82.6], [106, -82.8], [118, -82.7], [140.6, -82.2]],
    lines: [[-3.3, null, [100, -82.7], "solid"], [-3.3, [100, -82.7], [112, -82.8], "dash"], [-6.5, [104.4, -82.8], [137.6, -82.3], "solid"]],
    lanes: [[0, "curb", null, null], [0, -3.3, null, [112, -82.8]], [-3.3, "curb", null, [112, -82.8]]],
    arrows: [[0, -3.3, [79, -77.8], "l"], [0, -3.3, [94, -82.2], "l"], [-3.3, -6.5, [79, -77.8], "t"]] },
  { id: "northeast, Troy to Logan", c: [[177.6, -89], [182.4, -94.4], [185.9, -100], [188.3, -105.6], [189.9, -111.4], [190.6, -117.6], [190.7, -125.6]],
    lines: [[3, [179, -90.4], null, "dash"]],
    lanes: [[0, 3, [179, -90.4], null], [3, "curb", [180, -91.5], null], [0, "-curb", null, null]],
    arrows: [[0, 3, [190.6, -118.4], "t"], [3, 6.4, [190.6, -118.4], "r"], [0, -4.6, [189.4, -109.4], "t"]] },
  { id: "Logan Boulevard, east", c: [[205.6, -135], [211, -132.5], [218, -129.3], [225, -126.5], [232, -124.3], [238, -122.8], [241.8, -122.1]],
    lines: [[3.3, [211, -132.5], null, "dash"], [6.7, [228, -125.5], null, "solid"], [-2.9, null, null, "dash"], [-5.75, [228.4, -125.4], null, "dash"]],
    lanes: [[0, 3.3, [211, -132.5], null], [3.3, "curb", [212, -132], null], [0, -2.9, null, null], [-2.9, "curb", null, [225, -126.5]], [-2.9, -5.75, [228.4, -125.4], null], [-5.75, "curb", [230, -124.9], null]],
    arrows: [[0, -2.9, [212.6, -131.8], "t"], [-2.9, -5.9, [212.6, -131.8], "t"]] },
  { id: "Milwaukee, southeast", c: [[193.1, -166.1], [199.75, -171.42], [241.4, -206.14]],
    lines: [[3.2, [199.75, -171.42], null, "solid"], [3.8, [199.75, -171.42], null, "solid"], [-2.9, null, null, "solid"], [-5.8, null, null, "solid"]],
    lanes: [[0, 3.2, [199.75, -171.42], null], [0, -2.9, null, null], [-2.9, -5.8, null, null]],
    arrows: [[0, -2.9, [201.6, -173], "l"], [-2.9, -5.8, [201.6, -173], "t"]] },
  { id: "Logan, south side", c: [[61.8, -170.1], [90, -170], [116, -169.9], [128, -169.4], [138, -168.5], [147, -166.6], [156, -163.2], [165.3, -158.8]],
    lines: [[3.15, [93, -170], null, "dash"], [6.35, [92, -170], [139, -168.4], "solid"], [6.35, [141, -168], null, "dash"], [-2.95, null, [78, -170], "solid"], [-2.95, [78, -170], [159, -161.9], "dash"]],
    lanes: [[0, 3.15, [93, -170], null], [3.15, 6.35, [92, -170], null], [6.35, "curb", [150, -165.6], null], [0, -2.95, null, [159, -161.9]], [-2.95, "curb", null, [159, -161.9]]],
    arrows: [[0, 3.15, [157, -162.8], "t"], [3.15, 6.35, [157, -162.8], "t"], [6.35, 9.5, [157, -162.8], "r"], [0, -2.95, [70, -170.1], "l"], [-2.95, -5.9, [70, -170.1], "t"]] },
  { id: "Kedzie Boulevard", c: [[49.9, -187.8], [51.7, -191.4], [53.7, -196], [55.6, -201.6], [56.7, -207.4], [57.1, -214.4]],
    lines: [[3.4, null, null, "dash"], [-2.87, [55.2, -199.6], null, "solid"], [-5.73, [56.6, -206], null, "solid"]],
    lanes: [[0, 3.4, null, null], [3.4, "curb", null, null], [0, -2.87, [55.2, -199.6], null], [0, "-curb", null, [53, -193.4]], [-2.87, -5.73, [56.6, -206], null], [-5.73, "curb", [56.6, -206], null]],
    arrows: [[0, -2.87, [56.9, -209], "t"], [-2.87, -5.73, [56.9, -209], "r"], [-5.73, -8.6, [56.9, -209], "r"]] },
  // the right-turn road from Kedzie into Logan: two lanes one way, so its middle line is white
  { id: "Kedzie to Logan turn", white: true, c: [[62.6, -205.6], [62.9, -200], [63.9, -194.6], [65.1, -191]], lines: [], lanes: [[0, "curb", [63.9, -194.6], null], [0, "-curb", [63.4, -197.4], null]], arrows: [] },
  { id: "Logan Boulevard's right-turn lane", white: true, bare: true, c: [[236, -116.4], [221, -116.7], [206, -116.8]], lines: [], lanes: [[0, "curb", [226, -116.6], [207, -116.8]], [0, "-curb", [226, -116.6], [207, -116.8]]], arrows: [[0, 0, [214, -116.8], "r"]] },   // one lane: nothing painted but its arrow
  { id: "Kedzie to Logan turn, past the crosswalk", white: true, c: [[69.2, -183.2], [72, -180], [75.6, -177.2], [80, -175], [85.6, -173.6], [93, -173.15]], lines: [], lanes: [[0, "curb", null, null], [0, "-curb", null, [71.4, -180.6]]], arrows: [[0, 3.6, [73.6, -178.6], "t"], [0, -3.6, [73.6, -178.6], "t"]] },
];
// a centre line drawn fine: a smooth curve through its points, a point about every metre, with the distance run
export const spline = (p) => {
  const o = []; for (let i = 0; i + 1 < p.length; i++) { const b = p[i], c = p[i + 1], a = p[i - 1] || [2 * b[0] - c[0], 2 * b[1] - c[1]], d = p[i + 2] || [2 * c[0] - b[0], 2 * c[1] - b[1]], L = (u, v) => Math.sqrt(Math.hypot(v[0] - u[0], v[1] - u[1])), t1 = L(a, b), t2 = t1 + L(b, c), t3 = t2 + L(c, d), n = Math.max(1, Math.round((t2 - t1) ** 2));
    for (let k = 0; k < n; k++) { const t = t1 + (t2 - t1) * k / n, m = (u, v, x, y) => [0, 1].map((j) => (u[j] * (y - t) + v[j] * (t - x)) / (y - x)), A1 = m(a, b, 0, t1), A2 = m(b, c, t1, t2), A3 = m(c, d, t2, t3); o.push(m(m(A1, A2, 0, t2), m(A2, A3, t1, t3), t1, t2)); } } o.push(p.at(-1)); return o; };
const nearest = (q, c) => c.reduce((b, p, i) => { const d = Math.hypot(p[0] - q[0], p[1] - q[1]); return d < b[0] ? [d, i] : b; }, [1e9, 0])[1];
// a leg's line at an offset to the right, between two places
export const legLine = (leg, off, a = null, b = null) => { const c = spline(leg.c); return beside(c, -off).slice(a ? nearest(a, c) : 0, b ? nearest(b, c) + 1 : c.length); };
// where a leg's arrow goes: [east, north, heading in degrees]
export const legArrow = (leg, [o1, o2, where]) => { const c = spline(leg.c), i = Math.min(c.length - 2, Math.max(1, nearest(where, c))), m = (o1 + o2) / 2, q = beside(c, -m)[i], h = Math.atan2(c[i + 1][1] - c[i - 1][1], c[i + 1][0] - c[i - 1][0]) * 180 / Math.PI; return [q[0], q[1], m > 0 || leg.white ? h : h + 180]; };
// the painted medians: the taper west of the refuge island, and the long nose east of it [outline, cross strokes]
export const HATCHES = [[[[104, -82.65], [112, -82.1], [122, -81.1], [131, -80.1], [140.6, -79.5]], [[113, -82.2, 114.4, -82.6], [119, -81.7, 120.8, -82.55], [125, -81, 127.4, -82.45], [131, -80.4, 134, -82.35]]],
  [[[177.6, -89], [174.4, -86], [171, -83.8], [167, -82], [164.2, -80.9], [162.3, -80.7], [161.2, -81.4], [161.4, -82.4], [163.2, -83.3], [167, -84.4], [171.2, -85.7], [174.6, -87.2], [177.6, -89]], [[164.6, -81.1, 165.4, -83.9], [168.6, -82.8, 169.4, -85], [172.4, -84.8, 172.8, -86.2]]]];
// stop lines, each across its approaching lanes only
export const STOPS = [[[34.1, -166.3], [29, -171.4]], [[45.6, -72.5], [50.4, -76.8]], [[69.8, -72.3], [73.9, -67.4]], [[190.6, -125.8], [184.5, -127.9]], [[205.5, -134.9], [205.5, -127.6]], [[193.2, -166], [197.5, -162.4]], [[165.6, -159], [173.8, -166]], [[61.8, -170], [61.8, -164.5]], [[50.3, -187.9], [53.6, -187.9]], [[60.9, -190.4], [69.2, -190.9]], [[-5.6, -126.2], [-5.6, -130.4]]];
// white ladder crosswalks, and the green crossings beside them that carry the bikeway over every road: [from, to, width]
export const CROSSWALKS = [[[-3.4, -121.6], [-3.4, -130.4], 3], [[6.4, -115.6], [12, -115.6], 3], [[14.7, -115.6], [19.4, -115.6], 3], [[148.1, -75.2], [148.1, -79.3], 3], [[148.1, -82.4], [148.1, -85.5], 3], [[41, -162.7], [31.9, -172.6], 2.8], [[29, -175.8], [23.7, -181], 2.6], [[40.9, -185.4], [52.4, -185.4], 3], [[63.6, -184.9], [72.6, -185.2], 2.8], [[57.4, -164.4], [57.4, -177.8], 3], [[184.2, -130.6], [195.9, -126.6], 2.6], [[163.8, -153.4], [179.4, -166.8], 3.6], [[186, -168.9], [197.4, -159.5], 2.6], [[202.9, -114.3], [202.9, -119.2], 3], [[203, -128.4], [203, -148.6], 3]];
export const BIKE_CROSSINGS = [[[54, -164.4], [54.4, -178.2], 1.8], [[44.8, -163.8], [33.8, -175.6], 1.8], [[61.8, -187.6], [70.1, -188.2], 1.8], [[6.6, -118.6], [11.6, -118.6], 1.8], [[14.6, -118.6], [19.2, -118.6], 1.8], [[42.4, -60.2], [52.6, -73], 1.6], [[70, -63.2], [62.8, -71.6], 1.6], [[154.9, -67.8], [159.3, -67.8], 2], [[200.4, -114.1], [200.4, -119.2], 2], [[200.5, -129.6], [200.2, -148.6], 1.8], [[184.2, -133.7], [196.2, -129.4], 1.8], [[167, -151.4], [182.6, -165.5], 1.8], [[183.8, -166.7], [197.8, -154.7], 1.8], [[205.9, -146.4], [211.4, -144.5], 1.8]];
// the bikeway across the corner of Milwaukee and Logan
const BIKE_CORNER = [[204, -165.9], [201.6, -162.6], [199.6, -158.4], [199, -154.4], [199.4, -151.4], [200.2, -149.2]];

// for refs/check-markings.mjs: everything with a curb, and the bikeway's lines off the road
export const LOGAN_SQUARE_CURBS = { closed: [SQUARE, LOGAN_POINT, LOGAN_BED, DELTA, ...MEDIANS], open: [NORTH, EAST, CORNER, SOUTH, KEDZIE, WEST, WRIGHT], road: ROAD };

const BASE = [55.8, -123.4], T = 1.53;                                                                              // the monument's centre and its terrace's height
// the lawn's rise to the terrace, over the curb's height: a mound with a stairway cut in its east side (2022 LiDAR)
const soft = (t) => { const k = Math.min(1, Math.max(0, t)); return k * k * (3 - 2 * k); };
const mound = (x, n) => {
  const dx = Math.max(45 - x, 0, x - 66.7), dn = Math.max(-134.1 - n, 0, n + 112.3), rise = 1.31 * (1 - soft(Math.hypot(dx, dn) / 20));
  const c = x > 71 ? 1 - soft((Math.abs(n + 122.7) - 3.6) / 4.5) : 0, low = x < 75.7 ? 1.19 - (x - 71.3) / 4.4 * 1.1 : .09 * (1 - soft((x - 80) / 12));
  return rise + (Math.min(rise, low) - rise) * c;
};
export function loganSquareSite(origin = LOGAN_SQUARE_CENTRE) { return rings([ROAD, LOGAN_DRIVE, KEDZIE_DRIVE], origin); }
// the monument's own footprint (OpenStreetMap way 163901343)
export function loganSquareBuildingFootprints(origin = LOGAN_SQUARE_CENTRE) { return rings([[[53.1, -126], [52.9, -120.6], [58.3, -120.4], [58.5, -125.8]]], origin); }

export function buildLoganSquare({ THREE, origin = LOGAN_SQUARE_CENTRE, trees = true } = {}) {
  const root = new THREE.Group(); root.name = "logan-square"; const [ox, oz] = shift(origin); root.position.set(ox, 0, oz);
  const K = loganSquareKit(THREE, root), { M, flat, sides, lane, kerb, tube, ladder, dashes, arrow, box, lathe, ball, quad, tri } = K, double = (p) => K.double(p, .08), t6 = K.tile(6), C = .17, L = .06;

  // ---------- streets ----------
  flat(M.asphalt, ROAD, .02, K.turned(14)); for (const d of [LOGAN_DRIVE, KEDZIE_DRIVE]) flat(M.asphalt, d, .02, K.turned(14));
  // the curbs along everything outside the square
  for (const c of [NORTH, EAST, CORNER, SOUTH.slice(0), KEDZIE.slice(0, 6), KEDZIE.slice(6), WEST, WRIGHT.slice(0, 2).concat(WRIGHT.slice(2)), [...LOGAN_DRIVE], KEDZIE_DRIVE]) kerb(M.rim, beside(c, c === LOGAN_DRIVE || c === KEDZIE_DRIVE ? -.1 : .1), .2, 0, C + .035);
  const raised = (m, ring, uv) => { flat(m, ring, C, uv); sides(M.rim, ring, 0, C); lane(M.rim, beside([...K.ccw(ring), K.ccw(ring)[0]], .1), .2, C + .035); };
  raised(M.grass, LOGAN_POINT, t6); raised(M.grass, LOGAN_BED, t6); raised(M.grass, DELTA, t6);
  flat(M.concrete, [[196, -117], [199.2, -119.25], [204.6, -119.6], [204.6, -127.4], [200.5, -129], [196.3, -132.8]], C + .02, t6);                    // where the crossings land, on both islands
  lane(M.concrete, [[52.4, -184.9], [63.6, -185]], 2.8, C + .02, t6); lane(M.concrete, [[57.8, -178], [57.8, -184]], 2.4, C + .02, t6); lane(M.path, smooth([[54.6, -178.6], [55.2, -183], [57.6, -186.6], [61.4, -187.6]], 2), 1.8, C + .045); MEDIANS.forEach((m) => raised(M.concrete, m, t6));

  // ---------- ground outside the roads: walks, verges and corners, a curb higher than the street ----------
  const up = (m, ring, y = C, uv = t6) => flat(m, ring, y, uv);
  // north side: front walks, a strip of grass, then the bikeway beside the curb
  const fronts = [[153.2, -60.3], [93, -60.3], [87.6, -64], [77.4, -55.6]];
  up(M.concrete, [...NORTH.slice(0, -1), [154.8, -62], [153.2, -62], ...fronts]);
  up(M.grass, [[96, -66.2], [146.4, -66.1], [146.4, -68], [140, -68.4], [108, -68.9], [103, -69.7], [96, -70.3], [90, -69.4], [86, -67.6], [88, -66.4]], C + .02);
  up(M.grass, [[95, -60.4], [152, -60.4], [152, -63.2], [95, -63.4]], C + .02); up(M.grass, [[148.3, -70.3], [153.2, -69.6], [152.2, -72.2], [149.7, -74.1], [146, -74.4], [141.8, -74], [139, -72.8], [141, -71.4]], C + .02);
  up(M.concrete, [...EAST.slice(0, 18), [203.7, -105.2], ...LOGAN_DRIVE.slice(2, 8).reverse(), [203.5, -91], [203.5, -87.2], [202.4, -87.2], [202.4, -63], [159.4, -62]]);
  up(M.grass, [[161, -70.2], [165.4, -70.1], [165.6, -74], [163, -74.9], [161.1, -73.8]], C + .02); up(M.grass, [[168.4, -64.6], [201.6, -64.6], [201.6, -86], [196, -86], [193.8, -81.6], [189.8, -78.6], [183.6, -74.1], [176.6, -70.1], [170.8, -67], [168.4, -66.4]], C + .02);
  up(M.grass, [[170.4, -70.8], [175.4, -73.8], [182.2, -78], [188, -82.4], [190.8, -86], [189.7, -84.4], [185.4, -80.4], [180.2, -76], [175, -72.9]], C + .02);
  up(M.grass, [[205.6, -106.8], [209.4, -105.8], [214.4, -100.6], [243, -100.2], [243, -112], [212.9, -112.6], [205.6, -112.8]], C + .02);
  up(M.concrete, [[203.7, -114.2], [212.9, -114], [243, -113.2], [243, -98.9], [216.5, -98.9], [213.6, -99.3], [211, -102], [208.2, -104.6], [204.2, -105.1], [203.7, -105.2]]);
  up(M.concrete, [[243, -91], [203.5, -91], [203.5, -87.2], [243, -87.2]]);
  // the corner of Milwaukee, and its two walks
  up(M.concrete, [...CORNER, [250.8, -199.4], [204.6, -161.9], [204.2, -160.4], [243, -160.4]]); up(M.grass, [[206.3, -154.4], [210, -154.4], [209.3, -152.3], [206.6, -150.4], [203.4, -150], [203.6, -152.4]], C + .02);
  up(M.concrete, [...SOUTH.slice(0, 15), [70.4, -188.9], [77, -189.3], ...KEDZIE_DRIVE.slice(5, 11), [89.4, -194], [90.1, -215], [94.2, -215], [94.2, -185.4], [178.9, -185.4], [199, -184.4], [203.2, -184.4], [238.2, -214.6]]);
  up(M.grass, [[156.6, -174.6], [170.4, -168.9], [176.4, -167.8], [179, -168.4], [179.2, -179.6], [169, -179.8], [168.6, -176.6]], C + .02); up(M.grass, [[182.2, -169.7], [188, -171.8], [194.8, -176.6], [198, -179.9], [181.6, -179.8]], C + .02);
  // Kedzie Boulevard's planted medians and the west side's walks
  up(M.grass, [...KEDZIE.slice(0, 6), [31.1, -183.6], [31.2, -185.1], [31.6, -215]], C); lane(M.concrete, [[32, -185.1], [40.4, -185.2]], 2.6, C + .02, t6);
  up(M.grass, [...SOUTH.slice(15), [75, -215], [75.3, -198.7], [74.3, -196.4], [75.1, -191.6], [77, -189.3]], C); lane(M.path, smooth([[69.6, -188.2], [69.6, -193.5], [68.6, -199], [68.4, -206], [70.2, -215]], 1), 2, C + .02);
  up(M.concrete, [...WEST.slice(0, 15), [-12.1, -133.6], [-5.4, -133.6], [-5.4, -215]]); up(M.grass, [[-1, -138.4], [2.6, -138.4], [4.8, -146.6], [4.6, -147], [-1, -145.6]], C + .02); up(M.grass, [[-2, -147.8], [-.6, -147.8], [-.4, -176], [2.6, -180.8], [8, -181.2], [21, -181.2], [21.6, -184], [-2, -184]], C + .02); up(M.grass, [[-2, -187], [21, -187], [21, -215], [-2, -215]], C + .02);
  up(M.concrete, [...WRIGHT.slice(0, 13), [-6.2, -80], [-6.2, -117.6], [-12.1, -117.6]]); up(M.concrete, [[.2, -80], ...WRIGHT.slice(13, 15), [3.2, -71.6], [-6.2, -71.6], [-6.2, -80]]);
  up(M.grass, [[-2.6, -90.4], [-.7, -90.4], [-.1, -107.6], [-2.6, -107.6]], C + .02);
  // the paved ground round the Paseo Prairie Garden, meeting la-placita's curb and station pavement (its beds are in minnekirken)
  const placita = beside([[41, -64.8], [43, -60], [42.8, -56.5], [40.8, -51.5], [32.7, -43.8], [29, -41], [24, -38.5], [17.66, -31.46]], .23);
  up(M.concrete, [...placita, [14.2, -35.66], [2.4, -49.92], [-2.75, -45.68], [-6.2, -49.9], [-6.2, -71.6], [3.2, -71.6], ...WRIGHT.slice(14)]);

  lane(M.green, [[34.8, -53], [37.6, -55.9], [39.8, -58.9]], 1.9, C + .02);                                         // where the southbound bikeway meets the crossing
  // ---------- the square ----------
  const H = { y: C, grid: 3 }, on = (m, ring, y, uv = t6, grid = 3) => flat(m, ring, y, uv, [], false, grid);
  sides(M.rim, SQUARE, .01, C); lane(M.rim, beside([...SQUARE, SQUARE[0]], -.1), .2, C + .03);
  const inch = (ring, d) => beside(ring, d, true), from = SQUARE.findIndex(([x, n]) => x > 180 && n < -138), to = SQUARE.findIndex(([x, n], i) => i > 3 && x < 60 && n > -72);
  K.over(mound, () => {
    on(M.grass, inch(SQUARE, -.2), H.y);
    // the paved belt inside the curb (east corner, south, west and north), with the shared path in lighter concrete
    const belt = [...SQUARE.slice(from), ...SQUARE.slice(0, 3)]; for (let i = 0; i + 1 < belt.length; i++) { const s = belt.slice(Math.max(0, i - 1), i + 3), k = i ? 1 : 0, A = beside(s, -.2), B = beside(s, belt[i][1] < -150 ? -6.4 : -5.1); quad(M.concrete, [...B[k], C + .04], [...B[k + 1], C + .04], [...A[k + 1], C + .04], [...A[k], C + .04], t6); }
    lane(M.pad, [...RING, RING[0]], 3, C + .06, t6);
    on(M.concrete, [[175, -141], [179.4, -135.6], [181, -131], [183.6, -131], [183.4, -136.4], [182.4, -139.6], [181, -141.6], [179.2, -143.2], [176, -145]], C + .048);   // the square's southeast corner
    PATHS.forEach((p) => { const q = smooth(p, 2), f = [q[0]]; q.forEach((b, i) => { if (!i) return; const a = q[i - 1], l = Math.hypot(b[0] - a[0], b[1] - a[1]), k = Math.ceil(l / 2.2); for (let j = 1; j <= k; j++) f.push([a[0] + (b[0] - a[0]) * j / k, a[1] + (b[1] - a[1]) * j / k]); }); lane(M.concrete, f, 2.4, C + .05 + PATHS.indexOf(p) * .004, t6); });
    on(M.concrete, [[75.6, -119.4], [75.6, -126], [93, -125.2], [93, -119.6]], C + .068, t6, 2.2);
    lane(M.concrete, [[93.6, -122], [110, -121.8], [128, -121.6]], 3.2, C + .068, t6);
  });
  // the walk along Milwaukee Avenue's old line: bands of plain walk, slabs, and concrete stamped like planks
  const s0 = [97.3, -97.2], u = [.766, -.6425], v = [.6425, .766], across = (q) => (q[0] - s0[0]) * v[0] + (q[1] - s0[1]) * v[1], alongIt = (q) => (q[0] - s0[0]) * u[0] + (q[1] - s0[1]) * u[1];
  const strip = (m, a, b, y, uv) => flat(m, cut(cut(inch(SQUARE, -.3), (q) => across(q) - a), (q) => b - across(q)), y, uv), wuv = (k) => (q) => [across(q) / k, alongIt(q) / k];
  strip(M.concrete, -1.4, 1.4, C + .075, wuv(5)); strip(M.pad, 1.4, 6.3, C + .075, wuv(9)); strip(M.planks, 6.3, 15.2, C + .075, wuv(4)); strip(M.pad, 15.2, 16.9, C + .075, wuv(9)); strip(M.concrete, 16.9, 19.4, C + .075, wuv(5));
  // red-brown pavers and green pads where paths meet the crossings
  for (const r of [[[57.4, -77.6], [60.6, -76.4], [67.6, -82.4], [64.6, -84.8]], [[53, -80.6], [55.4, -78], [58, -80.4], [55.8, -83]], [[20, -113.6], [26, -113.6], [26, -119], [20, -119]], [[45.6, -157.2], [61, -157.2], [61, -163.8], [45.6, -163.4]], [[145.4, -85], [151.6, -85.2], [151.6, -89.8], [145.4, -89.8]]]) flat(M.paver, r, C + .1, K.tile(2.6));
  for (const r of [[[58.6, -74.6], [60.6, -73.2], [62.6, -73.7], [63.4, -75.2], [61.6, -76.6]], [[53.4, -76.8], [54.8, -74.8], [56.8, -76.4], [55.2, -78.4]]]) flat(M.green, r, C + .12);
  lane(M.path, [[59.4, -76], [57.2, -78.2], [52.3, -83.2]], 2, C + .085); ladder([58.4, -82.4], [62.2, -78.4], 2, M.line, C + .13, .4);

  // ---------- the bikeway ----------
  lane(M.path, BIKE_NORTH.filter(([x]) => x < 152), 2.1, C + .05); lane(M.path, [...BIKE_NORTH.filter(([x, n]) => x > 160 && n > -112.6), [200.2, -113.8]], 2.1, C + .05); lane(M.path, [[200.4, -119.5], [200.5, -128.9]], 2.1, C + .05);
  for (const p of [[[71, -60.4], [75.2, -63.9], [80, -67.2], [84, -69]], [[148.6, -68.9], [151, -68.2], [154.5, -67.9]], [[159.7, -67.8], [165.5, -67.8]], [[190.4, -82.2], [192.8, -85.2], [194.7, -89]]]) lane(M.green, p, 2.1, C + .07);
  lane(M.concrete, [[157.1, -64.4], [157.1, -71]], 4.4, .1, t6);                                                   // Troy Street's raised crossing
  for (const [x, n, d] of [[100, -71.6, 175], [125, -70.1, 180], [181, -75, 143], [196.6, -100, 95]]) { arrow(x, n, d, "t", M.line, .55, C + .08); }
  // Milwaukee's bike lanes, at street level between the painted lines and the curbs, step up to the bikeway at the corner
  lane(M.path, BIKE_CORNER, 1.9, C + .05); for (const w of [[3.8, 5.7, [204, -175]], [-5.8, -7.5, [208, -178.5]]]) arrow(...legArrow(LOGAN_SQUARE_LEGS[5], w), "t", M.line, .55);
  BIKE_CROSSINGS.forEach(([a, b, w], i) => ladder(a, b, w, M.green, i === 7 ? .13 : .1));

  // ---------- lane lines, all from the centre lines above ----------
  for (const leg of LOGAN_SQUARE_LEGS) {
    if (leg.white && !leg.bare) dashes(spline(leg.c), 2.4, 3.6); else if (!leg.white) double(spline(leg.c));
    for (const [off, a, b, how] of leg.lines) { const p = legLine(leg, off, a, b); if (how === "dash") dashes(p, 2.4, 3.6); else lane(M.line, p, .12, L); }
    for (const a of leg.arrows) arrow(...legArrow(leg, a), a[3], M.line, .85);
  }
  for (const [outline, strokes] of HATCHES) { const o = spline(outline); lane(M.yellow, o, .13, .08); for (const [a, b, c, d] of strokes) lane(M.yellow, [[a, b], [c, d]], .2, .08); }
  STOPS.forEach((p) => lane(M.line, p, .5, L));
  CROSSWALKS.forEach(([a, b, w]) => ladder(a, b, w));

  // ---------- the monument ----------
  const deck = [[45, -134.1], [66.7, -134.1], [66.7, -112.3], [45, -112.3]]; K.prism(M.concrete, deck, 1.1, T, 5); flat(M.concrete, [[66.7, -126.2], [71.4, -126.2], [71.4, -119.3], [66.7, -119.3]], T, K.tile(5)); sides(M.concrete, [[66.7, -126.2], [71.4, -126.2], [71.4, -119.3], [66.7, -119.3]], .8, T);
  for (let i = 0; i < 7; i++) box(M.granite, 71.4 + i * .62, -126, .2, 71.4 + (i + 1) * .62, -119.5, T - (i + 1) * .155, 0, false);        // the stairway down to the east walk
  for (const n of [-126.2, -119.3]) box(M.granite, 71, n - .3, .2, 75.9, n + .3, T - .5, 0, false);
  K.at(...BASE, 0, T, () => {
    [6, 5.45, 4.9].forEach((r, i) => K.prism(M.granite, [[-r, -r], [r, -r], [r, r], [-r, r]], i * .23, (i + 1) * .23)); K.prism(M.granite, [[-3, -3], [3, -3], [3, 3], [-3, 3]], .69, 1.22);
    lathe(M.marble, [[2.28, 1.22], [2.28, 1.42], [2.2, 1.52], [2.05, 1.6], [1.96, 1.66]], 48);
    // the drum: robed and working figures in low relief, seated ones at the four quarters, shaped by swelling the stone
    const Z0 = 1.66, Z1 = 3.82, bump = (a, z) => { const N = 14, k = a / 6.28318 * N, i = Math.floor(k), x = (k - i - .5) * 1.12, q = (z - Z0) / (Z1 - Z0), seat = i % 4 === 1, g = (cx, cz, rx, rz) => { const d = ((x - cx) / rx) ** 2 + ((q - cz) / rz) ** 2; return d < 1 ? Math.sqrt(1 - d) : 0; }, lean = ((i * 7) % 5 - 2) * .05;
      const body = seat ? Math.max(g(0, .80, .13, .085), g(0, .58, .34, .2) * .9, g(0, .33, .5, .17) * 1.25, g(0, .16, .4, .17), g(0, .5, .62, .5) * .28) : Math.max(g(lean, .87, .12, .08), g(lean, .64, .3, .2) * .9, g(lean * .5, .32, .33, .34) * .8, g(.24 + lean, .58, .1, .2) * .7, g(-.24, .52, .1, .22) * .6);
      return body * (.21 + .02 * Math.sin(x * 26 + q * 5) * (q < .5 ? 1 : 0)); };
    const A = 280, B = 30, P0 = (a, q) => { const z = Z0 + (Z1 - Z0) * q, r = 1.86 + (q > .001 && q < .999 ? bump(a, z) : 0); return [Math.cos(a) * r, Math.sin(a) * r, z]; }, N0 = (a, q) => { const e = .012, a1 = P0(a - e, q), a2 = P0(a + e, q), b1 = P0(a, q - .02), b2 = P0(a, q + .02), g = [0, 1, 2].map((k) => a2[k] - a1[k]), h = [0, 1, 2].map((k) => b2[k] - b1[k]); return [g[1] * h[2] - g[2] * h[1], g[2] * h[0] - g[0] * h[2], g[0] * h[1] - g[1] * h[0]]; };
    for (let j = 0; j < B; j++) for (let i = 0; i < A; i++) { const c = [[i, j], [i + 1, j], [i + 1, j + 1], [i, j + 1]].map(([p, q]) => [p / A * 6.28318, q / B]); quad(M.marble, ...c.map((q) => P0(...q)), undefined, c.map((q) => N0(...q))); }
    lathe(M.marble, [[1.86, 3.82], [2.06, 3.9], [2.1, 4.02], [2.02, 4.06], [1.5, 4.06]], 48); lathe(M.marble2, [[1.36, 4.06], [1.36, 4.6], [1.3, 4.65], [1, 4.65]], 40);
    // the column: twenty flutes, a slight swelling, thirteen drums; it narrows from 1.0 to 0.79 m in radius
    const Y0 = 4.65, TOP = 16.72, fl = 20, seg = 5, R = (t) => 1 - .21 * t + .035 * Math.sin(Math.PI * Math.min(1, t * 1.05)), n = fl * seg, P = (i, t) => { const a = i / n * 6.28318, k = (i % seg) / seg, r = R(t) * (1 - .062 * Math.sin(Math.PI * k)); return [Math.cos(a) * r, Math.sin(a) * r, Y0 + (TOP - Y0) * t]; };
    for (let j = 0; j < 13; j++) for (let i = 0; i < n; i++) quad(j % 3 === 1 ? M.marble2 : M.marble, P(i, j / 13), P(i + 1, j / 13), P(i + 1, (j + 1) / 13), P(i, (j + 1) / 13));
    lathe(M.marble, [[.8, 16.72], [.83, 16.76], [.83, 16.8], [.86, 16.84], [1.0, 17.0], [1.12, 17.16], [1.14, 17.24]], 40); box(M.marble, -1.2, -1.2, 17.24, 1.2, 1.2, 17.6);
    // the eagle on its block, facing east down Logan Boulevard, wings half raised
    box(M.eagle, -.62, -.62, 17.6, .62, .62, 18.15); ball(M.eagle, [0, 0, 18.2], [.55, .5, .24], 9, 4); const E = M.eagle;
    ball(E, [.02, 0, 19.12], [.36, .34, .68], 10, 7); ball(E, [.18, 0, 19.72], [.2, .19, .36], 9, 5); ball(E, [.27, 0, 20.12], [.22, .165, .18], 9, 5); tri(E, [.42, -.08, 20.18], [.7, 0, 20.02], [.42, .08, 20.18]); tri(E, [.42, .08, 20.18], [.7, 0, 20.02], [.42, 0, 20.0]); tri(E, [.42, 0, 20.0], [.7, 0, 20.02], [.42, -.08, 20.18]);
    for (const g of [-1, 1]) { tube(E, [.06, g * .17, 18.3], [.03, g * .17, 18.75], .1, .17, 7); for (const d of [-.1, 0, .1]) tube(E, [.06, g * .17, 18.42], [.32, g * .17 + d, 18.36], .05, .03, 5);
      // a wing: raised at the shoulder, then broad and hanging, its lower edge cut into feather tips
      const W = (p, q, k) => { const lead = [-.04 - .42 * p * p, .27 + .85 * p, 19.72 + .62 * Math.sin(p * 2.3) - .25 * p], drop = (1.3 + .35 * Math.sin(p * 3.1)) * (1 - .45 * p * p) + .1 * Math.abs(Math.sin(p * 18.85)) * q, x = lead[0] - .22 * q - .12 * Math.sin(q * 3) + k * (.09 * (1 - q) + .025) + .022 * k * Math.cos(p * 37.7) * q; return [x, g * (lead[1] + .04 * q), lead[2] - drop * q]; };
      const NP = 24, NQ = 5; for (let i = 0; i < NP; i++) for (let j = 0; j < NQ; j++) for (const k of [-1, 1]) { const c = [W(i / NP, j / NQ, k), W((i + 1) / NP, j / NQ, k), W((i + 1) / NP, (j + 1) / NQ, k), W(i / NP, (j + 1) / NQ, k)]; quad(E, ...(g * k > 0 ? [...c].reverse() : c)); }
      for (let i = 0; i < NP; i++) for (const q of [0, 1]) { const c = [W(i / NP, q, -1), W((i + 1) / NP, q, -1), W((i + 1) / NP, q, 1), W(i / NP, q, 1)]; quad(E, ...((q ? -g : g) > 0 ? c : [...c].reverse())); } quad(E, ...(g > 0 ? [W(1, 0, -1), W(1, 1, -1), W(1, 1, 1), W(1, 0, 1)] : [W(1, 0, 1), W(1, 1, 1), W(1, 1, -1), W(1, 0, -1)])); }
    for (let i = -2; i <= 2; i++) tube(E, [-.2, i * .05, 18.85], [-.62, i * .1, 18.28], .1, .05, 5);
  });

  // ---------- lamps, benches, flagpole ----------
  const hi = (x, n) => C + mound(x, n) + .04;
  // the terrace's lamps: green iron posts with white acorn globes, on stone blocks
  K.repeat("terrace lamps", [[65.8, -119.5], [66.2, -125.8], [58.8, -133.6], [52.6, -133.7], [45.5, -126.2], [45.4, -120.1], [52, -112.8], [58.2, -112.8]].map(([x, n]) => [x, n, T]), () => {
    box(M.granite, -.32, -.32, 0, .32, .32, .34); lathe(M.patina, [[.26, .34], [.24, .5], [.14, .72], [.1, 1], [.075, 1.1], [.06, 3.6], [.12, 3.66], [.07, 3.74], [.16, 3.86]], 10); lathe(M.lamp, [[.14, 3.86], [.21, 4.05], [.19, 4.28], [.1, 4.44]], 10); lathe(M.patina, [[.12, 4.44], [.06, 4.52], [.01, 4.68]], 8); });
  K.repeat("stone benches", [[55.5, -133.2, 0], [45.7, -123.4, 90], [55.3, -112.9, 0]].map(([x, n, d]) => [x, n, T, d * Math.PI / 180]), () => { box(M.granite, -1, -.25, .38, 1, .25, .5); for (const x of [-.7, .7]) box(M.granite, x - .14, -.2, 0, x + .14, .2, .38); });
  const seat = (l) => l.map(([x, n, d]) => [x, n, hi(x, n), d * Math.PI / 180]);
  K.repeat("benches", seat([[96, -153.1, 90], [89.7, -151.5, -90], [89.7, -135, -90], [95.7, -135.2, 90], [82.2, -118.2, 180], [86, -118.1, 180], [89.1, -118, 180], [89.3, -126.4, 0], [85.7, -126.5, 0], [82.8, -126.6, 0], [94.9, -101, 90], [94.9, -106.9, 90], [89.1, -106.9, -90], [110.6, -108.9, -40], [142.8, -136.7, -40], [157.3, -149, -40], [166.5, -130.4, 140], [156, -121.8, 140], [121.2, -92.7, 140]]), K.bench);
  // the walk's black lamps, with a hooped arm and a hanging globe
  const post = (s, t, d) => [s0[0] + u[0] * s + v[0] * t, s0[1] + u[1] * s + v[1] * t, C + .07, d * Math.PI / 180];
  K.repeat("walk lamps", [...[2, 24, 46, 68].map((s) => post(s, .4, 50)), ...[10, 31, 56, 74].map((s) => post(s, 18.2, 230))], () => {
    lathe(M.rim, [[.36, 0], [.36, .06], [.2, .06]], 10); lathe(M.black, [[.2, .06], [.19, .3], [.1, .5], [.085, 1.2], [.07, 5.2], [.1, 5.25], [.05, 5.4]], 9); const c = arc(.95, 5.3, .95, 180, 20, 9, 1.1); c.slice(1).forEach((q, i) => tube(M.black, [c[i][0], 0, c[i][1]], [q[0], 0, q[1]], .045, .04, 6)); const [ex, ey] = c.at(-1); tube(M.black, [ex, 0, ey], [ex, 0, ey - .4], .03, .03, 5); lathe(M.black, [[.24, ey - .75], [.2, ey - .55], [.07, ey - .4]], 9, ex); lathe(M.lamp, [[.06, ey - 1.05], [.17, ey - .9], [.2, ey - .75]], 9, ex); });
  K.at(110.9, -130, 0, C, () => { lathe(M.rim, [[.5, 0], [.5, .15], [.1, .15]], 10); tube(M.stone, [0, 0, .1], [0, 0, 12], .09, .05, 8); ball(M.stone, [0, 0, 12.08], [.12, .12, .12], 6, 4); });

  // ---------- trees: places from OpenStreetMap (2026) in the square, and from the LiDAR round it; heights from the LiDAR ----------
  if (trees) {
    K.trees([[66.4, -136, 4], [42.4, -135, 4], [40.7, -126.1, 5.3], [42.9, -111.4, 8.5], [66.5, -108.6, 10.3], [47.6, -103, 9], [47.5, -91.4, 15.2], [33.9, -107.3, 13.2], [31.2, -115.8, 14.7], [33.6, -142.5, 10.6], [42.3, -147.7, 9.6], [73.9, -149.1, 14.1], [85.9, -153.3, 14.9], [102.5, -155.4, 7.9], [97.2, -148.9, 12.6], [87.7, -143.3, 10.5], [100.3, -132.4, 15.6], [96.8, -128.6, 14.5], [89.2, -130, 13.7], [85.6, -114.5, 9.4], [87.8, -110, 14.1], [95.9, -109.7, 15.8], [105.8, -112.8, 10.1], [83.1, -94, 15.5], [75.7, -92.5, 16.4], [68.3, -92, 15.4], [63, -90.3, 6.2], [72.1, -96.5, 15.4], [129.3, -93.5, 11.2], [138.2, -90.9, 8], [145.6, -95.4, 7], [156, -101.5, 14.2], [155.7, -93, 14.4], [162.1, -98.6, 14], [172.2, -103.9, 11.1], [178.8, -104.4, 10.2], [141.3, -140.5, 8.4], [134.5, -145.1, 12.3], [141.9, -153.3, 9], [126.6, -153.8, 14.5], [116.1, -154.9, 12.6], [115.2, -148.8, 14.2], [121, -148.5, 14.5], [127.1, -142.1, 12], [117.2, -128.9, 13.3], [124.6, -131.3, 10.2]], hi);
    K.trees([[108, -65.2, 14], [112, -61.6, 14], [123, -66.8, 14.5], [131, -61.6, 13], [139, -66.4, 13], [146, -61.6, 11], [171.6, -65.6, 10.4], [180, -67.6, 12], [190.4, -69.6, 14.5], [-1.6, -106, 8.9], [-1.6, -92, 9.4], [.6, -141, 11], [-1, -164, 13], [-1.2, -175, 12.6], [10, -182.6, 13], [15.4, -189.4, 13], [18.6, -209, 14], [36, -202, 13.7], [41.4, -190.6, 10.6], [46, -207.6, 7.8], [71, -212, 9.5], [72.4, -202.6, 9.2], [103, -181.4, 6.3], [127, -181.4, 5], [143, -180, 8.6], [162, -181, 4.9], [222.6, -141.6, 9.2], [228.4, -136.4, 9.7], [239, -141, 10.8], [223, -108, 8.2], [225.6, -102.6, 10.9], [235, -104, 8.3], [241, -103, 11]], () => C, 150);
  }
  K.flush(); return root;
}
