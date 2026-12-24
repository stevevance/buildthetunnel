/*
 * Frances Cabrini Rowhouses, Near North Side, Chicago: the 56 low brick rows the Chicago Housing Authority opened in 1942 (architects
 * Holsman, Burmeister and others), between Oak St, Hudson Ave, the urban farm north of Chicago Ave, and the alley west of Cambridge
 * Ave. For Chicago Cityscape's Development Map. People live here: the model shows what the sources show and adds no damage.
 *
 * Two groups, drawn differently (CHA, "Cabrini NOW" final report, September 2026):
 *   - RENOVATED AND LIVED IN: the 17 rows west of Cambridge Ave, 146 homes, rehabilitated in 2009. Pale gray roofs with condensers and
 *     hatches, dark metal edges, dark-framed windows, concrete canopies and stoops, black railings, planting beds, steel stairs on the
 *     court side, courts with lawns and two play areas.
 *   - VACANT: the 39 rows east of Cambridge Ave, behind a chain-link fence. White-framed upper windows (most still in place in the April
 *     2022 photo), ground-floor doors and windows behind gray panels, brick chimneys, roofs as patched and stained as the 2025 aerial
 *     shows them. No row had been demolished in that aerial, and the 2026 report still describes them as standing.
 *   900 N Hudson Ave, the former management building, is drawn plainly: no clear photo of it was found.
 *
 * Where the numbers come from (details and sources: cabrini-rowhouses.md):
 *   - Measured: outlines and the fence line, OpenStreetMap; heights and roof slopes, Cook County's 2022 LiDAR: 3-story rows slope from
 *     about 7.2 m on the entrance side to 8.4 m on the court side, 2-story rows are flat at 5.5 m, 900 N Hudson falls from 6.0 to 4.4 m.
 *     Roof shades, courts, walks, beds and trees: the county's 2025 aerial (tree heights: LiDAR).
 *   - Scaled from photos (about +-0.3 m): window and door sizes and spacing, canopies, stairs.
 *   - Assumed: heights of the 11 rows south of the LiDAR extract (same as their columns'), the facades no photo shows (Oak, Hudson, the
 *     court sides of the vacant rows), which upper windows are missing (about one in eight), the fence's height (1.8 m), shrubs, trunks.
 *
 * Replaces these OpenStreetMap ways: every id in ROWS below.
 *
 *   import { buildCabriniRowhouses } from "./cabrini-rowhouses.js";
 *   scene.add(buildCabriniRowhouses({ THREE, origin }));
 *
 * Local meters, x east, z south, y up, round origin ([lon, lat]; by default the site's center). Textures are painted on canvases, so it
 * needs a DOM. 102,247 triangles, 8 materials.
 */
export const CABRINI_ROWHOUSES_CENTRE = [-87.641303, 41.898712];
export const CABRINI_ROWHOUSES_BBOX = [-87.642534, 41.896911, -87.639928, 41.900440];   // west, south, east, north

const DATUM = [-87.6421, 41.8999];   // the point the measurements below are taken from
/*
 * The rows lean 1.74 degrees off the compass. (a, b) are meters along the rows' own axes: a across Cambridge Ave to the east, b south.
 */
const K = 0.0303;
const world = (a, b) => [a + K * b, b - K * a];

/*
 * OpenStreetMap way, address, renovated?, stories (1 = the former management building), entrance side, a0, b0, a1, b1, and the roof's
 * brightness in the 2025 aerial as 4 strips of 24 hex digits (0 dark, f white), trees left out.
 */
const ROWS = [
  [210307705, "517-533 W Walton Street", 1, 3, "N", -26.66, 15.30, -2.28, 23.85, "eededcccddedeeddddedcddeeebedddddedcbcddddcbccddeddedddddddbdddddddcedddeddddddddddddddddddddddd"],
  [210307695, "516-532 W Delaware Place", 1, 3, "S", -26.76, 45.66, -2.26, 54.47, "fddddddddddddddddddddddeeddddddddddbdddddddcdddddfbdddddbcdcddddddccceddeddddddddddddddccddcdddd"],
  [210307703, "517-533 W Delaware Place", 1, 3, "N", -26.65, 70.48, -2.27, 79.02, "edddddddcdddeeeedddddddeeedcedddddc8bcbcbccdddddeeeddddddddcddddcdddddddddddddddddddddddddddddde"],
  [210307697, "516-532 W Locust Street", 1, 3, "S", -27.05, 100.95, -2.37, 109.50, "edddddddddddddddddddddddeddddddddddbdddddddeedddde8cdddddbdccddcddcdbedddedddddddcdcddddcdccddde"],
  [210307721, "521-533 W Locust Street", 1, 3, "N", -26.78, 125.68, -2.41, 134.19, "dddddddddeecedddddddddddceccddddcbdbcddccdcdeeddfedddddddddcddddddddeeddddddddddddddddddddccbbcd"],
  [210307696, "516-532 W Iowa Street", 1, 3, "S", -26.87, 156.17, -2.35, 164.68, "eddddddddddddddddddddddeededdddddddddddddddeedddbecbddcddbdcccdcddbeeeddedcddcdddddddddddddddddd"],
  [210307749, "527-533 W Iowa Street", 1, 3, "N", -26.59, 180.69, -2.24, 189.10, "ddcdddddeddeddddeffeddddcdbcdddddccccccbdddeeedddecddddddddcdddcdeddeedddddddddddddddddddddddddd"],
  [210307694, "516-532 W Chestnut Street", 1, 3, "S", -26.55, 211.34, -2.35, 219.73, "ddddddddddddddddddddddddeddddddddddbddddddddedddefcddddddbcccddcddbeddcddccdddddddcbdddcceeddddd"],
  [210307702, "517-533 W Chestnut Street", 1, 3, "N", -26.74, 235.87, -2.52, 244.27, "edddddeddedddddccedeccdecfccdddcdcddddccbeceeeedfedddddcddddddddddddddddeddddddddddddddddddddddd"],
  [210307698, "516-532 W Pearson Street", 1, 3, "S", -26.68, 266.36, -2.33, 274.62, "edddddddddddddddeeddddddfdddddddddddddddddeddddddecdddccdcddddcccdbdddededddddddddddddddcddddddd"],
  [210307704, "517-533 W Pearson Street", 1, 3, "N", -26.56, 290.92, -2.36, 299.30, "ddcdddecdeddddcbcdedddddcebccebcccdddddcccbdeeedeeddddddddddddddddcdeedddddddddddddddddddddddddd"],
  [210308477, "956-970 N Cambridge Avenue", 1, 3, "E", 1.86, 19.45, 10.65, 50.11, "fdddddddddddddddddddddddfdedddddddddddddddddedddebcbcddddccdddddddcabdbcfdecddddddcecdddddedddde"],
  [210308420, "930-944 N Cambridge Avenue", 1, 3, "E", 1.98, 74.78, 10.11, 105.13, "edddddddddddddddddddddddeddcddddddddddddddddddddeccaddddddddedddcccdcbddeddbcdddddceddddddcdcddd"],
  [210308327, "900-914 N Cambridge Avenue", 1, 3, "E", 1.69, 129.97, 10.43, 160.30, "ddddddddddddddeeeeeeddeedddddddddddddddddddddddddcdecdcddddcdcccccdccdccedcceecdddcddcdeddddcedd"],
  [210308313, "870-884 N Cambridge Avenue", 1, 3, "E", 1.93, 184.85, 10.09, 215.02, "edddddddddddddddddddddddedddddddddddddddddddddddeddeddcdddcdddddcadcbedcedddeeddddbddddddcddbddd"],
  [210308201, "840-854 N Cambridge Avenue", 1, 3, "E", 2.02, 240.33, 10.09, 270.67, "eddddddddddddddddddddddddddddddddddddddddddddddddceecdccdbdddddddbddcfcddddddecdddccdcdddcddddde"],
  [210308138, "814-826 N Cambridge Avenue", 1, 3, "E", 1.90, 295.20, 10.40, 319.76, "edddddddddddddddddddddddeddcdddddddddddddddddddddcddeddbcdcdddddcbddcbddedddddeccbdddccdccdddccc"],
  [210308482, "971-985 N Cambridge Avenue", 0, 3, "W", 26.55, -6.02, 35.25, 18.70, "dccccbbbabbbccbbccccbccdcccbbbbb9abbcbbaa8bbbcccdccbbbbbbbbbbaaaaabbbbccdbabbbbbbbbbbbbbabbbbccc"],
  [210308445, "941-969 N Cambridge Avenue", 0, 3, "W", 26.63, 23.90, 35.10, 72.24, "baaaabbbbaa999abbbbbbbbbba89aaaabba889aa9bbbabbbba99aaaaba98889aabbbbbbbba98aaaaaa99aaaa99babbbb"],
  [210308378, "911-939 N Cambridge Avenue", 0, 3, "W", 26.50, 89.75, 34.59, 138.07, "56557a8677a7667756656566688a99888875778768a98976589a99a8a987999a8a9a8a86687767977667787767767776"],
  [210308318, "877-909 N Cambridge Avenue", 0, 3, "W", 26.57, 144.02, 34.76, 192.35, "76577676677779986665556568a9a99777767777878987965777877887887888778867a6667676677777687666676665"],
  [210308217, "847-875 N Cambridge Avenue", 0, 3, "W", 26.60, 210.03, 34.70, 258.20, "e7a678879a88799aa9a999ae858899988a989bb9a9aaabac98877a78b9bfedbaaae9aaac86c666988ab9cbb9dbed9ddc"],
  [210308144, "815-845 N Cambridge Avenue", 0, 3, "W", 26.79, 264.75, 34.71, 312.93, "66666666897a6aa865544343679aa9a68965779a7566655469b787786bab69aa88676653666667766666656565543366"],
  [210308433, "936-946 N Mohawk Street", 0, 2, "E", 51.26, -3.65, 59.88, 25.63, "5b769999999999999999899b9986999999999989999969895b88999977878999a999788969999999789999a999988999"],
  [210308392, "920-934 N Mohawk Street", 0, 2, "E", 51.31, 31.24, 59.77, 72.12, "797756545777777777767765987556665677777777887765998377778977777777778557898658779957777577778657"],
  [210308329, "900-918 N Mohawk Street", 0, 2, "E", 51.06, 89.80, 59.70, 136.89, "c999aaaaaaa9ba99aaaaabbcb97a9aaaaaaaaaa9ccbbabbbab9aabbbbabbacbaaaab9bbbcbaabbbbaabaaaaaabbbbbbb"],
  [210308266, "854-872 N Mohawk Street", 0, 2, "E", 51.19, 145.26, 59.58, 192.23, "c888abbbaccbbccddbcbaa9cc9899abbbbcbaccbdccb889cc9a99bbcbbccbccccccc999cc989aaaabbbbaaaabbbbabbc"],
  [210308192, "836-852 N Mohawk Street", 0, 2, "E", 51.22, 209.90, 59.51, 255.64, "cbabaabaabbbdcccbccbbcccbaababbbaaabcccbacbbbabbbabbbaaaaabbcbbaabbbbccccbbbaaaaaaabdccbcbbcbccc"],
  [210308147, "816-834 N Mohawk Street", 0, 2, "E", 51.18, 260.38, 59.80, 309.62, "cbbbbbbaabbcccbbbaab7bbbcabbbbbbabbccccbabab72bbcbcbbbbbbcccbbcbaaab7225ccccbbbbbbbccbbbbaaa625b"],
  [210307589, "461-485 W Oak Street", 0, 3, "N", 64.46, -44.07, 103.75, -35.41, "dba9a8aaccccddca88a667aaeb988abcd9ccdcbba995598adc999abccabcddbd9998a99adbaaa8a8778acaa3aaa799aa"],
  [210308444, "939-955 N Mohawk Street", 0, 2, "W", 75.44, -24.06, 83.86, 20.91, "88799998888888887777787788788aa987889aa878889a977768889887989997677798a7887788888779988787888788"],
  [210308397, "921-937 N Mohawk Street", 0, 2, "W", 74.97, 25.74, 83.33, 71.49, "eeefeeefffeffefeffedcdc9ecc9dddedddceedddedcab8ded9ceedeedeeeeedeeddaabaecccdddedcebedededdda9ad"],
  [210308333, "901-919 N Mohawk Street", 0, 2, "W", 75.41, 89.79, 83.59, 137.06, "cbbbabbbbbbcdcccbbddddddc9899bbbbbddccbabbbccccdca689abbbbcdccaabbbcaccdb8bb9abbbbbccbbaaabbcccc"],
  [210308280, "855-873 N Mohawk Street", 0, 2, "W", 75.52, 145.09, 83.80, 192.29, "9999999a99999999a99899999999a99aa9aaaa9aa99aaaa998aa999bf9aaa9999a9aaa9999aa999aa99aaa99aa99aaa9"],
  [210308194, "837-853 N Mohawk Street", 0, 2, "W", 75.49, 209.77, 83.79, 255.66, "d998889abcccdddddddddddda9776ccccacbddddcccddcdcb87c5cc7cc9cdddcbdcdc9ddc9655666c9ccaddcccbcccdd"],
  [210308151, "817-835 N Mohawk Street", 0, 2, "W", 75.53, 260.53, 83.84, 309.77, "99999aa99999aa999999989795528699a989aaaa9aa8aaa9987888677999899988899788946499979999996899464789"],
  [210308442, "938-954 N Cleveland Avenue", 0, 2, "E", 100.26, -24.18, 108.68, 20.80, "7767888777788778777688977a9a478779898b88887925a56c89645893587986379887966788a9988998999998777796"],
  [210308393, "920-936 N Cleveland Avenue", 0, 2, "E", 100.19, 26.42, 108.79, 72.16, "7888888888889788898878888799888899a68885998888888789888887969a89a99aa8887989987789a9888888998888"],
  [210308328, "900-918 N Cleveland Avenue", 0, 2, "E", 100.35, 89.69, 108.58, 136.95, "f95888886888878888885788d45a9866999bfa87966779a768887778899dba9887788888c9d8777b9efca9db8898877a"],
  [210308265, "854-872 N Cleveland Avenue", 0, 2, "E", 100.20, 145.17, 108.58, 192.43, "8888887a7898987888987888888998867899888678989888889888887999888778888989888888899878988989988888"],
  [210308191, "836-852 N Cleveland Avenue", 0, 2, "E", 100.07, 209.81, 108.52, 255.55, "59677777777767777779779869887777777767775678968868878677776677776778876969887877877777778879a848"],
  [210308139, "814-834 N Cleveland Avenue", 0, 2, "E", 100.18, 260.56, 108.74, 315.47, "aa8aba8c9ac9998777689798888aeeedadcd9a9787478686a999dedccdeddb9888668677b88acccccddccba898576488"],
  [210307578, "437-459 W Oak Street", 0, 3, "N", 109.85, -43.51, 149.28, -34.80, "7997777876a77a89977879b76b787a9779879998a898798868ab7889869aaba9b89a898a9a96676767666677676689ed"],
  [210680423, "939-955 N Cleveland Avenue", 0, 2, "W", 124.50, -24.17, 132.98, 20.80, "6787777776887668667866777ba8aaa89787787888578b87788a79777777777787778887777567788877887877677777"],
  [210680408, "921-937 N Cleveland Avenue", 0, 2, "W", 124.39, 26.43, 132.84, 72.03, "888787876777776777677777899a97877988884778888877789778877767877677775867887885447989988788787777"],
  [210680395, "901-919 N Cleveland Avenue", 0, 2, "W", 124.42, 89.70, 132.61, 136.81, "9999999a99998999aaa999999aaaaa999aaabba9aaaaa9a99999999999875aa9aaaaaa9a7899999998a99aa9aaa9aaaa"],
  [210680355, "855-873 N Cleveland Avenue", 0, 2, "W", 124.40, 145.14, 132.63, 192.20, "667667777877777676666654777787777ab99aa77669a98577788777789a699676789a957788777678b987777678ba96"],
  [210680345, "837-853 N Cleveland Avenue", 0, 2, "W", 124.42, 209.82, 132.73, 255.71, "ecbcadddddedeccba999a9aadaaa9dddddeedcabb79bb769db9aacdccddbcbbbbbbbbb89dba999bbbbbbbbbbbbbbbb66"],
  [210680325, "815-835 N Cleveland Avenue", 0, 2, "W", 124.26, 260.43, 133.06, 315.48, "8997888888898789999898968999999877875688878898659899797666886887678777589a9998888388888888999998"],
  [210680430, "954-984 N Hudson Avenue", 0, 3, "E", 149.07, -30.09, 157.61, 18.10, "edddb8adedd8bbddeecbbbdcedddbbeeeecbaabdeeedcdfeeebddeeeeecba9acedccbdeededceeeeffccbabdfedcccfe"],
  [210680410, "924-952 N Hudson Avenue", 0, 3, "E", 149.15, 23.88, 157.52, 72.06, "eeeedeeded6dd89abdfffcddddeedddede97d88acedddecddddeddedeeb96479bedeeccdeddeddeeedbbaa9addcddeed"],
  [210680396, "906-922 N Hudson Avenue", 0, 3, "E", 148.97, 89.72, 157.42, 120.08, "6aa86b789ba9ddffefdffeec6788899bcb888cccccffbbcf677abc8878adcab9bbadebef7aaa9a9babaddacbbeefefff"],
  [210680393, "900 N Hudson Avenue", 0, 1, "E", 145.70, 129.25, 158.24, 152.60, "ddcaaaabbaccaabdbcbcded9bcaaa99aaccca99aaaaacc98edaa989baabba64aaaaaaba8cda986acabccbabbaaabcdee"],
  [210680384, "876-892 N Hudson Avenue", 0, 3, "E", 148.79, 161.85, 157.75, 192.40, "caaa99aa7aaaaaabbcbcbcbba978a76965a7aaaaaabba9abc9547a644469c989969b98acec8788788acdddccdbb79bcd"],
  [210680348, "846-874 N Hudson Avenue", 0, 3, "E", 148.85, 209.70, 157.69, 257.73, "d8b699999999d99999999aaad8865999d999ebbc99993849c8664999edb9b9cedc983a79c778679cedba88bdedb75349"],
  [210680322, "814-844 N Hudson Avenue", 0, 3, "E", 149.03, 263.97, 157.43, 312.60, "deeebcccdddddddeecdebcccacccbbceddddccdddabaccccdbacbdddddbbbbceeeb94cccb9aabeefedbaaaccddaacccc"],
];

// OpenStreetMap's outlines, x, z round DATUM, for hiding the basemap's own buildings
const RINGS = {
  210307705: [-25.93, 24.65, -26.17, 16.11, -1.81, 15.38, -1.58, 23.92],
  210307695: [-25.11, 55.28, -25.35, 46.75, -0.99, 45.73, -0.61, 54.41],
  210307703: [-24.25, 79.83, -24.48, 71.28, -0.13, 70.57, 0.11, 78.96],
  210307697: [-23.73, 110.31, -23.97, 101.77, 0.69, 101.06, 0.93, 109.44],
  210307721: [-22.71, 135.01, -22.95, 126.62, 1.4, 125.75, 1.64, 134.14],
  210307696: [-21.74, 165.49, -22.13, 157.11, 2.38, 156.24, 2.61, 164.63],
  210307749: [-20.87, 189.59, -21.11, 181.5, 3.24, 180.93, 3.48, 189.16],
  210307694: [-19.9, 220.22, -20.14, 212.14, 4.06, 211.73, 4.15, 219.81],
  210307702: [-19.34, 245.06, -19.42, 236.68, 4.62, 235.97, 4.86, 244.34],
  210307698: [-18.36, 275.25, -18.45, 267.17, 5.75, 266.6, 5.99, 274.69],
  210307704: [-17.34, 300.1, -17.74, 292.03, 6.31, 290.99, 6.7, 299.08],
  210308477: [3.38, 50.03, 2.72, 19.38, 11.24, 19.15, 11.91, 49.79],
  210308420: [5.38, 105.06, 4.25, 74.72, 12.31, 74.48, 13.29, 104.66],
  210308327: [6.91, 160.24, 5.63, 130.05, 14, 129.66, 15.28, 159.85],
  210308313: [8.44, 214.96, 7.78, 184.79, 15.69, 184.7, 16.51, 214.72],
  210308201: [10.28, 270.6, 9.3, 240.27, 17.38, 240.03, 18.2, 270.37],
  210308138: [11.72, 319.69, 10.85, 295.15, 18.76, 294.9, 19.21, 294.91, 20.08, 319.45, 18.56, 319.44],
  210308482: [27.12, 17.86, 26.47, -6.83, 35.07, -7.05, 35.72, 17.64],
  210308445: [28.92, 71.43, 27.36, 23.1, 35.73, 22.84, 37.29, 71.16],
  210308378: [30.68, 137.27, 29.4, 88.94, 37.31, 88.7, 38.74, 137.03],
  210308318: [32.53, 191.54, 30.94, 143.21, 39, 142.97, 40.59, 191.3],
  210308217: [34.43, 257.39, 32.99, 209.22, 41.06, 208.98, 42.5, 257.15],
  210308144: [36.27, 312.12, 34.83, 263.95, 42.6, 263.7, 44.19, 311.87],
  210308433: [52.29, 24.06, 51.16, -5.06, 59.52, -5.45, 60.66, 23.81],
  210308392: [53.58, 70.56, 52.26, 29.7, 60.63, 29.43, 61.95, 70.3],
  210308329: [55.2, 135.18, 54.35, 88.23, 62.42, 88.15, 63.42, 135.09],
  210308266: [57.34, 190.67, 55.59, 143.71, 63.65, 143.48, 65.41, 190.43],
  210308192: [58.96, 254.08, 57.65, 208.35, 65.87, 208.11, 67.02, 253.84],
  210308147: [60.81, 308.04, 59.07, 258.96, 67.45, 258.57, 69.18, 307.81],
  210307589: [63.39, -37.5, 63.15, -46.03, 102.42, -47.08, 102.65, -38.55],
  210308444: [76.07, 18.6, 74.76, -26.21, 83.13, -26.6, 84.44, 18.37],
  210308397: [77.13, 69.21, 75.82, 23.47, 84.04, 23.24, 85.5, 68.96],
  210308333: [79.56, 134.76, 78.25, 87.5, 86.31, 87.28, 87.62, 134.53],
  210308280: [81.47, 190, 79.92, 142.82, 88.05, 142.56, 89.63, 189.73],
  210308194: [83.46, 253.36, 81.85, 207.63, 89.92, 207.23, 91.53, 252.97],
  210308151: [85, 307.48, 83.42, 258.24, 91.64, 258, 93.22, 307.09],
  210308442: [100.89, 17.74, 99.57, -27.22, 107.95, -27.47, 109.26, 17.5],
  210308393: [102.6, 69.12, 100.99, 23.38, 109.36, 23.15, 110.97, 68.73],
  210308328: [104.51, 133.91, 103.07, 86.65, 111.29, 86.4, 112.73, 133.65],
  210308265: [106.03, 189.4, 104.61, 142.14, 112.98, 141.88, 114.41, 189.14],
  210308191: [107.81, 252.5, 106.66, 206.77, 114.88, 206.52, 116.19, 252.26],
  210308139: [109.77, 312.41, 108.08, 257.53, 116.6, 257.29, 118.29, 312.17],
  210307578: [108.79, -38.13, 108.55, -46.66, 147.82, -48.03, 148.21, -39.64],
  210680423: [125.24, 17.03, 123.77, -27.95, 132.15, -28.18, 133.61, 16.64],
  210680408: [126.65, 68.24, 125.19, 22.66, 133.57, 22.43, 135.02, 68.01],
  210680395: [128.57, 133.02, 127.26, 85.92, 135.33, 85.69, 136.64, 132.8],
  210680355: [130.22, 188.39, 129.04, 141.36, 137.03, 141.16, 138.22, 188.19],
  210680345: [132.17, 251.93, 130.86, 206.05, 139.08, 205.81, 140.38, 251.7],
  210680325: [133.81, 311.68, 132.28, 256.66, 140.96, 256.42, 142.49, 311.45],
  210680430: [149.61, 13.56, 148.17, -34.61, 156.7, -34.84, 157.98, 13.33],
  210680410: [151.46, 67.53, 149.87, 19.36, 158.24, 19.12, 159.68, 67.29],
  210680396: [152.61, 115.54, 151.77, 85.2, 160.14, 84.98, 160.97, 115.31],
  210680393: [150.32, 148.17, 149.64, 124.83, 162.08, 124.48, 162.28, 131.38, 161.09, 131.42, 161.37, 141.06, 162.66, 141.01, 162.86, 147.8],
  210680384: [154.82, 187.89, 153.7, 157.4, 162.46, 157.08, 163.58, 187.56],
  210680348: [156.66, 253.2, 155.52, 205.18, 164.05, 204.95, 165.33, 252.96],
  210680322: [158.5, 307.92, 157.21, 259.45, 165.43, 259.2, 166.72, 307.83],
};

// Trees from the 2025 aerial: x, z, crown radius, height (0 = outside the LiDAR extract), 1 = in pink bloom
const TREES = [
  [45.5, 5.5, 11.4, 19, 0], [45.5, 34, 10.5, 19.1, 0], [42.5, 44.5, 8.4, 19.3, 0], [44, 55, 9, 19.3, 0], [60.5, 74.5, 9, 10.9, 0], [79.4, 74.5, 7.5, 10.6, 0],
  [108.5, 73.6, 6.6, 12, 0], [50, 106, 10.5, 16.4, 0], [47, 116.5, 9, 20.2, 0], [55.4, 100, 6, 11.9, 0], [92, 103, 7.5, 10.8, 0], [98, 107.5, 6.6, 11.6, 0],
  [99.5, 127, 5.4, 16.5, 0], [48.5, 274.9, 5.4, 0, 0], [101, 281.5, 11.4, 0, 0], [92, 278.5, 7.5, 0, 0], [96.5, 220, 11.4, 15.2, 0], [136.4, -20, 8.4, 13.1, 0],
  [137, -0.5, 8.4, 14.8, 0], [136.4, 31, 9, 10.5, 0], [148.4, 56.5, 4.2, 6, 1], [146.6, 25, 4.2, 6.5, 1], [155, 119.5, 6, 7.4, 1], [155, 149.5, 4.8, 8.4, 1],
  [141.5, 172, 7.5, 18.5, 0], [152, 172, 6.6, 17.8, 0], [147.5, 230.5, 10.5, 0, 0], [144.5, 244, 8.4, 0, 0], [149, 223, 7.5, 0, 0], [144.5, 284.5, 8.4, 0, 0],
  [152, 274, 7.5, 0, 0], [165.5, 311.5, 11.4, 0, 0], [147.5, 317.5, 8.4, 0, 0], [104, 314.5, 8.4, 0, 0], [128, 322, 9, 0, 0], [101, 323.5, 7.2, 0, 0],
  [163.1, 36.4, 3, 3.6, 0], [164, 49, 3, 4.3, 0], [163.4, 64, 3.6, 3.7, 0], [165.5, 94, 3.9, 5.7, 0], [166.1, 105.1, 3.9, 5.8, 0], [165.8, 121, 3.9, 7.7, 0],
  [167, 130.6, 3.6, 6.3, 0], [167, 145.9, 3.6, 5.7, 0], [169.1, 206.5, 3.6, 7.7, 0], [169.1, 223, 3.6, 0, 0], [169.1, 235, 3.9, 0, 0], [170.6, 262, 3.9, 0, 0],
  [171.8, 277, 3.3, 0, 0], [171.8, 287.5, 3.6, 0, 0], [163.4, -20, 3.6, 4.4, 0], [163.4, -5, 3, 5.5, 0], [163.1, 11.5, 2.4, 2.8, 0], [117.5, -52.1, 3.6, 3.9, 0],
  [128.9, -52.1, 3.6, 3.9, 0], [146, -51.5, 3.6, 3.5, 0], [156.5, -47, 7.2, 6.7, 0], [-19.7, 89.3, 5.1, 12.9, 0], [-4.8, 27.7, 2.3, 5.7, 0], [0.3, 37.7, 1.9, 5.8, 0],
  [-21.1, 42.7, 2.3, 5.8, 0], [-17.9, 61.3, 2.8, 10.1, 0], [-12.7, 65.1, 4.2, 12.3, 0], [-6.7, 61.3, 3.3, 9.4, 0], [-2, 63.7, 2.6, 7.8, 0], [-11.8, 117.3, 5.6, 12, 0],
  [-18.3, 117.3, 2.8, 10.4, 0], [-2.5, 120.1, 3.7, 10, 0], [-2.9, 143.5, 8.9, 13.3, 0], [-11.5, 201.3, 7.9, 13, 0], [1.5, 204.5, 5.6, 12.4, 0], [-12.9, 195.2, 5.6, 13, 0],
  [-9.7, 228.3, 3.9, 0, 0], [0.6, 230.7, 3.3, 0, 0], [-14.3, 230.7, 2.3, 0, 0], [-14.3, 248.4, 2.8, 0, 0], [3.9, 247.5, 2.5, 0, 0], [7.1, 258.2, 2.5, 0, 0],
  [-3.6, 263.8, 2.5, 0, 0], [4.8, 264.3, 2.8, 0, 0], [-11.5, 281.1, 4.2, 0, 0], [-6.9, 284.8, 3.3, 0, 0], [1.5, 281.5, 2.8, 0, 0], [6.7, 302.1, 2.6, 0, 0],
  [-10.1, 310, 6.5, 0, 0], [1.5, 310, 5.6, 0, 0],
];

// The chain-link fence round the vacant rows: OpenStreetMap way 1365015535
const FENCE = [[26.47, -6.83], [24.06, -6.66], [26.99, 71.16], [28.42, 81.54], [31.88, 201.91], [34.73, 319.89], [56.18, 319.78], [56.03, 309.55],
  [96.59, 308.63], [96.77, 315.25], [170.9, 313.63], [167.69, 196.36], [165.49, 84.22], [165.08, 77.26], [161.9, -52.0], [158.04, -55.39],
  [45.63, -52.01], [46.7, -7.49], [35.07, -7.05]];

// How far DATUM lies from origin, in local meters
const shift = ([lon, lat]) => [(DATUM[0] - lon) * 111320 * Math.cos((lat * Math.PI) / 180), (lat - DATUM[1]) * 111070];

// A small repeatable random number generator, so every build is the same
const seeded = (s) => () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };

/* ---- textures, painted in code ---- */
function canvas(w, h) { const c = document.createElement("canvas"); c.width = w; c.height = h; return [c, c.getContext("2d")]; }

// Buff brick: 32 courses in 2.56 m, each brick a slightly different shade
function brickCanvas() {
  const [c, g] = canvas(512, 512), r = seeded(7);
  g.fillStyle = "#d8cdbb"; g.fillRect(0, 0, 512, 512);
  for (let row = 0; row < 32; row++) {
    for (let i = -1; i < 11; i++) {
      const v = 226 + r() * 29, w = r() * 10;
      g.fillStyle = "rgb(" + [v, v - w * 0.5, v - w * 1.1].map(Math.round).join() + ")";
      g.fillRect(i * 48 + (row % 2) * 24 + 1, row * 16 + 1, 46, 14);
    }
  }
  return c;
}

// Fine mottling for lawns and paving, multiplied by each surface's own color
function mottleCanvas(seed, low, dots, alpha) {
  const [c, g] = canvas(512, 512), r = seeded(seed);
  g.fillStyle = "#f4f4f4"; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < dots; i++) {
    const v = Math.round(low + r() * (255 - low)), s = 2 + r() * r() * 34, x = r() * 512, y = r() * 512;
    g.fillStyle = "rgba(" + v + "," + v + "," + v + "," + alpha + ")";
    for (const dx of [-512, 0, 512]) for (const dy of [-512, 0, 512]) { g.beginPath(); g.arc(x + dx, y + dy, s, 0, 7); g.fill(); }
  }
  return c;
}

// Openings, one 128 x 160 cell each; a cell's outer edge also colors the opening's sides
const CELL = { white: 0, gone: 1, board: 2, panel: 3, vacantDoor: 4, dark: 5, darkPair: 6, door: 7 };
function openingsCanvas() {
  const [c, g] = canvas(1024, 160);
  const cell = (i, fill) => { g.fillStyle = fill; g.fillRect(i * 128, 0, 128, 160); return i * 128; };
  const glass = (x, y, w, h, top, bottom) => { const q = g.createLinearGradient(0, y, 0, y + h); q.addColorStop(0, top); q.addColorStop(1, bottom); g.fillStyle = q; g.fillRect(x, y, w, h); };
  let x = cell(0, "#e9e7e0"); glass(x + 17, 17, 94, 59, "#4a5256", "#2c3235"); glass(x + 17, 85, 94, 58, "#343b3e", "#23282a");
  x = cell(1, "#8b7a62"); glass(x + 9, 9, 110, 142, "#25221f", "#35302b");
  x = cell(2, "#d9d2c4"); g.fillStyle = "#6a3022"; g.fillRect(x + 12, 12, 104, 136); g.fillStyle = "#5b281c"; g.fillRect(x + 62, 12, 4, 136);
  x = cell(3, "#6e6a63"); g.fillStyle = "#7f7b73"; g.fillRect(x + 8, 8, 112, 144); g.fillStyle = "#716d66"; for (let y = 20; y < 148; y += 12) g.fillRect(x + 12, y, 104, 3);
  x = cell(4, "#57524b"); g.fillStyle = "#6f6a62"; g.fillRect(x + 10, 8, 108, 152); g.fillStyle = "#5f5a53"; g.fillRect(x + 16, 80, 96, 4);
  x = cell(5, "#2d3438"); glass(x + 16, 16, 96, 58, "#93a08f", "#74836f"); glass(x + 16, 86, 96, 58, "#4f5b56", "#38423f");
  x = cell(6, "#2d3438"); for (const o of [10, 69]) { glass(x + o, 16, 49, 58, "#93a08f", "#74836f"); glass(x + o, 86, 49, 58, "#4f5b56", "#38423f"); }
  x = cell(7, "#23282b"); g.fillStyle = "#3a4246"; g.fillRect(x + 12, 10, 104, 150); g.fillStyle = "#262c2f"; for (let i = 24; i < 110; i += 14) g.fillRect(x + i, 16, 5, 140); g.fillRect(x + 12, 84, 104, 7);
  return c;
}

// Every roof as one strip, 512 x 36: its brightness from the 2025 aerial, smoothed, with felt seams and light mottling on top
function roofsCanvas() {
  const [c, g] = canvas(1024, 1024), [s, q] = canvas(24, 4), r = seeded(31);
  g.fillStyle = "#8d8f8c"; g.fillRect(0, 0, 1024, 1024);
  g.imageSmoothingEnabled = true; g.imageSmoothingQuality = "high";
  ROWS.forEach((row, n) => {
    const x = (n % 2) * 512, y = (n >> 1) * 36, shade = row[9], k = row[2] ? 0.84 : 0.76;
    for (let i = 0; i < 96; i++) {
      const v = Math.round((parseInt(shade[i], 16) * 16 + 8) * k);
      q.fillStyle = "rgb(" + v + "," + v + "," + (v + (row[2] ? 2 : -5)) + ")"; q.fillRect(i % 24, i / 24 | 0, 1, 1);
    }
    g.drawImage(s, 0.4, 0.3, 23.2, 3.4, x, y, 512, 36);
    g.fillStyle = "rgba(40,42,42,0.10)";
    for (let i = 10; i < 512; i += 10) g.fillRect(x + i, y, 1, 36);
    for (let i = 0; i < (row[2] ? 14 : 60); i++) {
      g.fillStyle = r() < 0.6 ? "rgba(35,36,34,0.09)" : "rgba(235,238,235,0.09)";
      g.beginPath(); g.ellipse(x + 12 + r() * 488, y + 6 + r() * 24, 3 + r() * 9, 1.5 + r() * 4, 0, 0, 7); g.fill();
    }
  });
  return c;
}

/* ---- the builder ---- */
export function buildCabriniRowhouses({ THREE, origin = CABRINI_ROWHOUSES_CENTRE } = {}) {
  const [ox, oz] = shift(origin), rnd = seeded(1942);
  const group = new THREE.Group(); group.name = "cabrini-rowhouses";

  // One bag of triangles per material, merged into one mesh each at the end
  const bags = {}, bag = (m) => (bags[m] ||= { p: [], n: [], u: [], c: [], i: [] });
  const colors = {}, rgb = (hex) => (colors[hex] ||= new THREE.Color(hex).toArray());
  const tint = (hex, k) => rgb(hex).map((v) => Math.min(1, v * k));

  // A flat four-sided face; it turns itself to face the way "out" points
  function quad(m, pts, out, uv, col) {
    const [A, B, C, D] = pts, e = [B[0] - A[0], B[1] - A[1], B[2] - A[2]], f = [D[0] - A[0], D[1] - A[1], D[2] - A[2]];
    let N = [e[1] * f[2] - e[2] * f[1], e[2] * f[0] - e[0] * f[2], e[0] * f[1] - e[1] * f[0]];
    const flip = N[0] * out[0] + N[1] * out[1] + N[2] * out[2] < 0, len = Math.hypot(...N) || 1; N = N.map((v) => (flip ? -v : v) / len);
    const g = bag(m), s = g.p.length / 3;
    pts.forEach((p, k) => { g.p.push(p[0] + ox, p[1], p[2] + oz); g.n.push(...N); g.u.push(...(uv ? uv[k] : [0, 0])); g.c.push(...col); });
    g.i.push(...(flip ? [s, s + 2, s + 1, s, s + 3, s + 2] : [s, s + 1, s + 2, s, s + 2, s + 3]));
  }

  // A frame along a row: s along it from 0, t from its entrance side (0) to its back, both in meters
  function frame(row) {
    const [, , , , side, a0, b0, a1, b1] = row;
    const F = { E: [a1, b0, 0, 1, -1, 0], W: [a0, b0, 0, 1, 1, 0], N: [a0, b0, 1, 0, 0, 1], S: [a0, b1, 1, 0, 0, -1] }[side];
    const long = side === "E" || side === "W";
    return frameAt(...F, long ? b1 - b0 : a1 - a0, long ? a1 - a0 : b1 - b0);
  }
  function frameAt(a, b, sa, sb, ta, tb, L, W) {
    const at = (s, t, y) => { const [x, z] = world(a + sa * s + ta * t, b + sb * s + tb * t); return [x, y, z]; };
    const dir = (da, db) => { const [x, z] = world(da, db); return [x, 0, z]; };
    return { at, S: dir(sa, sb), T: dir(ta, tb), L, W };
  }
  const neg = (v) => v.map((q) => -q), UP = [0, 1, 0], DOWN = [0, -1, 0];
  const AXES = frameAt(0, 0, 1, 0, 0, 1, 0, 0);      // the plain (a, b) plane

  // A box in a frame. skip: letters of faces to leave out (f front, k back, l left, r right, t top, b bottom)
  function box(m, F, s0, s1, t0, t1, y0, y1, hex, skip = "b") {
    const P = F.at, col = Array.isArray(hex) ? hex : rgb(hex), w = s1 - s0, d = t1 - t0, h = y1 - y0, v = (a, c) => [[0, 0], [a, 0], [a, c], [0, c]].map((q) => [q[0] / 2.56, q[1] / 2.56]);
    if (!skip.includes("f")) quad(m, [P(s0, t0, y0), P(s1, t0, y0), P(s1, t0, y1), P(s0, t0, y1)], neg(F.T), v(w, h), col);
    if (!skip.includes("k")) quad(m, [P(s0, t1, y0), P(s1, t1, y0), P(s1, t1, y1), P(s0, t1, y1)], F.T, v(w, h), col);
    if (!skip.includes("l")) quad(m, [P(s0, t0, y0), P(s0, t1, y0), P(s0, t1, y1), P(s0, t0, y1)], neg(F.S), v(d, h), col);
    if (!skip.includes("r")) quad(m, [P(s1, t0, y0), P(s1, t1, y0), P(s1, t1, y1), P(s1, t0, y1)], F.S, v(d, h), col);
    if (!skip.includes("t")) quad(m, [P(s0, t0, y1), P(s1, t0, y1), P(s1, t1, y1), P(s0, t1, y1)], UP, v(w, d), col);
    if (!skip.includes("b")) quad(m, [P(s0, t0, y0), P(s1, t0, y0), P(s1, t1, y0), P(s0, t1, y0)], DOWN, v(w, d), col);
  }

  // A window, door or panel standing 6 cm off a wall. wall: f front, k back, l and r the ends; q = distance along that wall
  function opening(F, wall, q, y, w, h, kind, inset) {
    const O = 0.06, c = CELL[kind], u0 = (c * 128 + 2) / 1024, u1 = (c * 128 + 126) / 1024, e = (c * 128 + 5) / 1024;
    const at = { f: (s, o, Y) => F.at(s, inset - o, Y), k: (s, o, Y) => F.at(s, F.W - inset + o, Y), l: (s, o, Y) => F.at(inset - o, s, Y), r: (s, o, Y) => F.at(F.L - inset + o, s, Y) }[wall];
    const out = { f: neg(F.T), k: F.T, l: neg(F.S), r: F.S }[wall], along = wall === "f" || wall === "k" ? F.S : F.T;
    const a = q - w / 2, b = q + w / 2, y0 = y - h / 2, y1 = y + h / 2, W1 = [1, 1, 1], E = [[e, 0.5], [e, 0.5], [e, 0.5], [e, 0.5]];
    quad("openings", [at(a, O, y0), at(b, O, y0), at(b, O, y1), at(a, O, y1)], out, [[u0, 0.02], [u1, 0.02], [u1, 0.98], [u0, 0.98]], W1);
    quad("openings", [at(a, 0, y1), at(b, 0, y1), at(b, O, y1), at(a, O, y1)], UP, E, W1);
    quad("openings", [at(a, 0, y0), at(a, O, y0), at(a, O, y1), at(a, 0, y1)], neg(along), E, W1);
    quad("openings", [at(b, 0, y0), at(b, O, y0), at(b, O, y1), at(b, 0, y1)], along, E, W1);
  }

  /* ---- ground ---- */
  // A flat outline of [x, z] points at height y
  function flat(m, pts, y, hex) {
    const g = bag(m), s = g.p.length / 3, col = Array.isArray(hex) ? hex : rgb(hex), v = pts.map(([x, z]) => new THREE.Vector2(x, z));
    pts.forEach(([x, z]) => { g.p.push(x + ox, y, z + oz); g.n.push(0, 1, 0); g.u.push(x / 14, z / 14); g.c.push(...col); });
    // each triangle is turned to face up, whichever way round the outline runs
    for (const [a, b, c] of THREE.ShapeUtils.triangulateShape(v, [])) {
      const up = (v[b].x - v[a].x) * (v[c].y - v[a].y) - (v[b].y - v[a].y) * (v[c].x - v[a].x) < 0;
      g.i.push(s + a, ...(up ? [s + b, s + c] : [s + c, s + b]));
    }
  }
  // The same from points along the rows' own axes
  const patch = (m, ab, y, hex) => flat(m, ab.map(([a, b]) => world(a, b)), y, hex);
  const rect = (a0, b0, a1, b1, r = 0) => {
    if (!r) return [[a0, b0], [a1, b0], [a1, b1], [a0, b1]];
    const o = [];
    for (const [cx, cy, s] of [[a1 - r, b0 + r, -1], [a1 - r, b1 - r, 0], [a0 + r, b1 - r, 1], [a0 + r, b0 + r, 2]]) for (let i = 0; i < 4; i++) { const t = (s + i / 3) * Math.PI / 2; o.push([cx + r * Math.cos(t), cy + r * Math.sin(t)]); }
    return o;
  };
  const oval = (a, b, ra, rb, n = 28, bend = 0) => Array.from({ length: n }, (_, i) => { const t = (i / n) * Math.PI * 2, k = 1 + bend * Math.sin(2 * t + 0.6); return [a + ra * k * Math.cos(t), b + rb * k * Math.sin(t)]; });
  const Y = { base: 0.05, road: 0.11, lawn: 0.12, walk: 0.18, top: 0.24 };
  const GRASS = "#6f8a4a", ROUGH = "#75874c", CONC = "#bab3a5", WALK = "#c6bfb0", ROAD = "#aaa598", MULCH = "#7d4a34", PAVE = "#d3c8b4", BLUE = "#4f83b4";

  // Vacant blocks: the paving inside the fence, the two closed streets and two cross streets, then lawns and worn walks on top
  flat("paving", FENCE, Y.base, CONC);
  for (const [a0, a1] of [[64, 70.8], [113, 120]]) patch("paving", rect(a0, -30, a1, 311, 3), Y.road, ROAD);
  for (const [b0, b1] of [[78.8, 86.2], [199, 206.2]]) for (const [a0, a1] of [[27.2, 63.9], [70.9, 112.9], [120.1, 161]]) patch("paving", rect(a0, b0, a1, b1), Y.road, ROAD);
  const BLOCKS = [[-23.5, 20], [26, 71.5], [90, 137], [145.2, 192], [210, 255.4], [261, 311]];
  // A worn center walk: a strip whose edges wander, smoothly
  const worn = (a, b0, b1, w) => {
    const n = Math.round((b1 - b0) / 1.6), L = [], R = [], p = rnd() * 6;
    for (let i = 0; i <= n; i++) { const b = b0 + ((b1 - b0) * i) / n; L.push([a - w / 2 - 0.12 * Math.sin(i * 0.9 + p), b]); R.push([a + w / 2 + 0.14 * Math.sin(i * 0.7 + p * 2), b]); }
    return [...L, ...R.reverse()];
  };
  [[35.4, 50.9], [84.1, 99.9], [133.3, 148.6]].forEach(([a0, a1], court) => BLOCKS.forEach(([b0, b1], n) => {
    if (court === 0 && n === 0) b0 = -3;
    const end = court === 2 && n === 3 ? [[a0, b0, a1, b1]] : court === 2 && n === 2 ? [[a0, b0, a1, 126], [a0, 126, 144.9, b1]] : [[a0, b0, a1, b1]];
    if (court === 2 && n === 3) { end.length = 0; end.push([a0, b0, 144.9, 154], [a0, 154, a1, b1]); }
    end.forEach(([p, q, r, s]) => patch("lawn", rect(p, q, r, s), Y.lawn, tint(court === 1 ? ROUGH : GRASS, 0.92 + rnd() * 0.16)));
    const mid = (a0 + a1) / 2 - (court === 2 ? 1.6 : 0);
    patch("paving", worn(mid, b0 + 0.4, b1 - 0.4, 1.9), Y.walk, tint(WALK, 0.95));
    // stub walks from the back doors to the center walk
    for (let b = b0 + 4.6; b < b1 - 2; b += 9.4) { patch("paving", rect(a0 + 0.1, b, mid - 1.4, b + 0.8), Y.walk, WALK); if (!(court === 2 && b > 122 && b < 158)) patch("paving", rect(mid + 1.4, b + 2.2, a1 - 0.1, b + 3), Y.walk, WALK); }
  }));
  patch("lawn", rect(64.5, -34.6, 149, -31, 1), Y.lawn, ROUGH);          // behind the Oak St rows
  patch("lawn", rect(36.5, 313.4, 55, 318.5, 1), Y.lawn, ROUGH);
  // Grass strips between the walks and the closed streets, broken where walks cross; and the corner lawns
  for (const a of [61.8, 71.8, 110.9, 121]) BLOCKS.forEach(([b0, b1]) => { for (let b = b0; b < b1 - 5; b += 9.4) patch("lawn", rect(a, b, a + 1.2, Math.min(b + 7.9, b1), 0.3), Y.lawn, ROUGH); });
  for (const a of [28, 52, 76.3, 101, 125.2, 149.5]) for (const b of [73.6, 193.8]) patch("lawn", rect(a, b, a + 7, b + 3.4, 0.8), Y.lawn, GRASS);
  // Hudson Ave's front yards, a walk to each door
  for (const [b0, b1] of [[-30, 18], [24, 72], [89.8, 120], [129.5, 152.5], [162, 192.3], [209.8, 257.6], [264.1, 311]]) {
    const n = Math.round((b1 - b0) / 4.8), s = (b1 - b0) / n;
    for (let i = 0; i < n; i++) patch("lawn", rect(158.6, b0 + i * s + 0.5, 162.1, b0 + (i + 1) * s - 0.5, 0.3), Y.lawn, tint(ROUGH, 0.9 + rnd() * 0.2));
  }

  // The lived-in blocks: pale paving, then gardens on the entrance side and courts on the other, as in the 2025 aerial
  patch("paving", rect(-28.2, 12.6, 13.4, 321), Y.base, PAVE);
  for (const [b0, b1] of [[55, 70], [110, 125.2], [165.2, 180.2], [220.2, 235.4], [275.1, 290.4]]) {
    patch("lawn", oval(-14.2, (b0 + b1) / 2, 10.4, 4.1), Y.lawn, GRASS);
    patch("paving", rect(1.2, b0 + 0.8, 13.3, b1 - 5.2), Y.road, "#b9b4a8");        // the short street's end
    patch("lawn", rect(-27.6, b0 + 1, -25.9, b1 - 1, 0.6), Y.lawn, tint(GRASS, 0.8));
  }
  const COURTS = [[24.3, 45.2], [79.5, 100.5], [134.7, 155.7], [189.6, 210.9], [244.8, 265.9], [299.8, 320]];
  COURTS.forEach(([b0, b1], n) => {
    const m = (b0 + b1) / 2;
    patch("lawn", rect(-27.6, b0 + 2.6, -25.6, b1 - 2.6, 0.8), Y.lawn, tint(GRASS, 0.85));
    if (n === 1 || n === 4) {
      patch("paving", oval(...(n === 1 ? [-15, 89.6, 5.4, 5.4] : [-8.1, 255.9, 5.6, 6.3]), 40), Y.lawn, BLUE);   // the play areas' blue surface
      patch("lawn", n === 1 ? rect(-7.6, 84.4, -4, 88.6, 0.7) : oval(-19.3, 256.3, 3.3, 3.5), Y.lawn, GRASS);
      if (n === 1) patch("lawn", rect(-8.6, 92, -6, 95.6, 0.5), Y.lawn, ROUGH);
    } else if (n === 0) { patch("lawn", oval(-11.4, 36, 6.7, 5.4, 36, 0.13), Y.lawn, ROUGH); patch("paving", oval(-18.6, 31.9, 1.7, 2.5), Y.walk, MULCH); }
    else patch("lawn", oval(-13.6, m, 9.6, 6.2, 36, 0.06), Y.lawn, GRASS);
  });

  // Play equipment, simplified: a deck on posts with a roof, and a slide
  for (const [a, b] of [[-15.2, 88.2], [-7.6, 256.6]]) {
    box("plain", AXES, a - 1.3, a + 1.3, b - 1.1, b + 1.1, 1.25, 1.4, "#55606a", "");
    for (const [p, q] of [[-1.2, -1], [1.1, -1], [-1.2, 0.9], [1.1, 0.9]]) box("plain", AXES, a + p, a + p + 0.12, b + q, b + q + 0.12, 0.12, 2.9, "#4b545c", "tb");
    box("plain", AXES, a - 1.6, a + 1.6, b - 1.4, b + 1.4, 2.9, 3.05, "#c9b48c", "");
    const P = AXES.at; quad("plain", [P(a - 0.4, b + 1.1, 1.38), P(a + 0.4, b + 1.1, 1.38), P(a + 0.4, b + 3.4, 0.3), P(a - 0.4, b + 3.4, 0.3)], UP, null, rgb("#5f8f86"));
  }

  /* ---- planting ---- */
  // A rounded clump: a 20- or 80-sided ball pushed in and out a little, darker underneath
  const balls = [0, 1].map((d) => { const g = new THREE.IcosahedronGeometry(1, d), p = g.attributes.position; return Array.from({ length: p.count }, (_, i) => [p.getX(i), p.getY(i), p.getZ(i)]); });
  function clump(x, y, z, rx, ry, rz, hex, detail) {
    const g = bag("leaves"), col = rgb(hex), ph = rnd() * 6;
    const V = balls[detail], s = g.p.length / 3;
    for (const [a, b, c] of V) {
      const k = 1 + 0.13 * Math.sin(5 * a + ph) * Math.cos(4 * c + ph) + 0.07 * Math.sin(9 * b + ph), q = 0.72 + 0.34 * (b * 0.5 + 0.5);
      g.p.push(x + a * rx * k + ox, y + b * ry * k, z + c * rz * k + oz);
      const l = Math.hypot(a / rx, b / ry, c / rz); g.n.push(a / rx / l, b / ry / l, c / rz / l); g.u.push(0, 0); g.c.push(col[0] * q, col[1] * q, col[2] * q);
    }
    for (let i = 0; i < V.length; i++) g.i.push(s + i);
  }
  const LEAF = ["#6d8a45", "#5f7d3f", "#7c934f", "#557239"];
  TREES.forEach(([x, z, r, h, pink], n) => {
    if (!h) h = Math.min(16, 3.5 + r * 1.35);
    h = Math.max(2.4, Math.min(h, 4.5 + r * 1.9));
    const F = { at: (s, t, y) => [x + s, y, z + t], S: [1, 0, 0], T: [0, 0, 1] }, tr = Math.min(0.32, 0.07 + r * 0.03), top = h * 0.5;
    box("plain", F, -tr, tr, -tr, tr, 0.05, top, "#6b5d4c", "tb");
    const hex = pink ? "#b88c94" : LEAF[n % 4], cy = h * 0.62, ry = h * 0.36;
    clump(x, cy, z, r * 0.74, ry, r * 0.74, hex, 1);
    const k = r > 4 ? 5 : 2;
    for (let i = 0; i < k; i++) { const t = (i / k) * 6.283 + n, f = 0.42 + rnd() * 0.14; clump(x + Math.cos(t) * r * f, cy * (0.86 + rnd() * 0.2), z + Math.sin(t) * r * f, r * 0.52, ry * 0.68, r * 0.52, hex, 1); }
  });
  const shrub = (F, s, t, w) => { const [x, , z] = F.at(s, t, 0); clump(x, 0.2 + w * 0.42, z, w, w * 0.62, w, LEAF[Math.floor(rnd() * 4)], 0); };

  /* ---- the rows ---- */
  const WALL = "#eed0a0", INSET = 0.35;
  ROWS.forEach((row, n) => {
    const [, , lived, stories, , , , , , ] = row, F = frame(row), { L, W, at } = F;
    const lo = stories === 3 ? (lived ? 7.45 : 7.2) : stories === 2 ? 5.5 : 4.4, hi = stories === 3 ? 8.4 : stories === 2 ? 5.55 : 6.0;
    const topAt = (t) => lo + ((hi - lo) * t) / W, TH = 0.24, wall = tint(WALL, 0.93 + rnd() * 0.11), I = INSET;
    // brick walls, up to the underside of the sloping roof
    const uv = (d, y) => [d / 2.56, y / 2.56], yf = topAt(I) - TH, yb = topAt(W - I) - TH;
    quad("brick", [at(I, I, 0), at(L - I, I, 0), at(L - I, I, yf), at(I, I, yf)], neg(F.T), [uv(0, 0), uv(L, 0), uv(L, yf), uv(0, yf)], wall);
    quad("brick", [at(I, W - I, 0), at(L - I, W - I, 0), at(L - I, W - I, yb), at(I, W - I, yb)], F.T, [uv(0, 0), uv(L, 0), uv(L, yb), uv(0, yb)], wall);
    for (const [s, out] of [[I, neg(F.S)], [L - I, F.S]]) quad("brick", [at(s, I, 0), at(s, W - I, 0), at(s, W - I, yb), at(s, I, yf)], out, [uv(0, 0), uv(W, 0), uv(W, yb), uv(0, yf)], wall);
    // the roof: a thin slab with a metal edge, its top painted from the aerial
    const u0 = ((n % 2) * 512 + 3) / 1024, u1 = ((n % 2) * 512 + 509) / 1024, v0 = 1 - ((n >> 1) * 36 + 2) / 1024, v1 = 1 - ((n >> 1) * 36 + 34) / 1024;
    const flipT = "ES".includes(row[4]), va = flipT ? v1 : v0, vb = flipT ? v0 : v1, edge = rgb(lived ? "#4a5257" : "#8f8772");
    quad("roofs", [at(0, 0, lo), at(L, 0, lo), at(L, W, hi), at(0, W, hi)], UP, [[u0, va], [u1, va], [u1, vb], [u0, vb]], [1, 1, 1]);
    quad("plain", [at(0, 0, lo - TH), at(L, 0, lo - TH), at(L, W, hi - TH), at(0, W, hi - TH)], DOWN, null, edge);
    quad("plain", [at(0, 0, lo - TH), at(L, 0, lo - TH), at(L, 0, lo), at(0, 0, lo)], neg(F.T), null, edge);
    quad("plain", [at(0, W, hi - TH), at(L, W, hi - TH), at(L, W, hi), at(0, W, hi)], F.T, null, edge);
    for (const [s, out] of [[0, neg(F.S)], [L, F.S]]) quad("plain", [at(s, 0, lo - TH), at(s, W, hi - TH), at(s, W, hi), at(s, 0, lo)], out, null, edge);

    const op = (wallSide, q, y, w, h, kind) => opening(F, wallSide, q, y, w, h, kind, INSET);
    const canopy = (s, w) => { box("plain", F, s - w / 2, s + w / 2, INSET - 1.05, INSET, 2.55, 2.7, lived ? "#c9c5bb" : "#8f8878", "k"); box("plain", F, s - w / 2, s + w / 2, INSET - 1.25, INSET, 0.05, 0.32, "#c4bdaf", "kb"); };

    // 900 N Hudson: plain walls with evenly spaced panels, nothing more is known
    if (stories === 1) {
      for (let s = 2.4; s < L - 1.5; s += 3.6) { op("f", s, 1.7, 1.2, 1.3, "panel"); op("k", s, 1.7, 1.2, 1.3, "panel"); }
      box("brick", F, L * 0.42, L * 0.42 + 1, W * 0.45, W * 0.45 + 0.8, 4.9, 6.3, tint(WALL, 0.85));
      return;
    }

    /*
     * Upper windows. In the vacant rows most keep their white frames; about one in eight is an empty dark opening. The south end of
     * 817-835 N Mohawk has red-brown boards, as in the 2022 photo.
     */
    const upper = (s) => { if (lived) return "dark"; if (row[0] === 210308151 && s > L * 0.66) return "board"; return rnd() < 0.125 ? "gone" : "white"; };
    const low = lived ? "dark" : "panel", door = lived ? "door" : "vacantDoor";
    const M = Math.max(1, Math.round(L / (stories === 3 ? 9.66 : 9.4))), w = (L - 2 * INSET) / M, fl = lo - 7.2;

    if (stories === 3) {
      for (let m = 0; m < M; m++) {
        const s = INSET + m * w, mid = s + w / 2;
        // entrance side: four windows on top, two in the middle, a pair of doors under one canopy, low windows beside them
        for (const [q, big] of [[0.16, 1], [0.42, 0], [0.57, 0], [0.84, 1]]) op("f", s + q * w, 5.85 + fl, big ? 1.15 : 0.8, big ? 1.4 : 1.15, upper(s + q * w));
        for (const q of [0.16, 0.84]) op("f", s + q * w, 3.6, 1.1, 1.05, upper(s + q * w));
        for (const d of [-0.56, 0.56]) op("f", mid + d, 1.38, 0.95, 2.1, door);
        for (const q of [0.24, 0.76]) op("f", s + q * w, 0.98, 1, 1.1, low);
        canopy(mid, 2.5);
        if (m) { op("f", s, 1.38, 0.95, 2.1, door); canopy(s, 1.5); }
        // court side: single windows on top, wider ones below
        for (const q of [0.18, 0.5, 0.82]) op("k", s + q * w, 6.3, 1.15, 1.4, upper(s + q * w));
        for (const q of [0.18, 0.82]) { op("k", s + q * w, 3.75, lived ? 1.9 : 1.5, 1.3, lived ? "darkPair" : upper(s + q * w)); op("k", s + q * w, 1.15, lived ? 1.9 : 1.5, 1.2, lived ? "darkPair" : "panel"); }
        op("k", mid, lived ? 3.85 : 1.15, 0.95, lived ? 2.1 : 2.1, door);
        if (lived) stair(F, mid, w);
      }
      op("l", W / 2, 6, 1, 1.35, upper(0)); op("r", W / 2, 6, 1, 1.35, upper(L)); op("l", W / 2, 3.5, 1, 1.1, upper(0)); op("r", W / 2, 3.5, 1, 1.1, upper(L));
    } else {
      for (let m = 0; m < M; m++) {
        const s = INSET + m * w;
        // two homes to a bay: windows upstairs; downstairs a door under a canopy and a window for each
        for (const [q, big] of [[0.13, 1], [0.37, 0], [0.63, 0], [0.87, 1]]) for (const side of ["f", "k"]) op(side, s + q * w, 4.05, big ? 1.2 : 0.85, big ? 1.35 : 1.15, upper(s + q * w));
        for (const q of [0.34, 0.66]) { op("f", s + q * w, 1.38, 0.95, 2.1, door); canopy(s + q * w, 1.6); op("k", s + q * w, 1.15, 0.95, 2.1, door); }
        for (const q of [0.13, 0.87]) { op("f", s + q * w, 1.45, 1.35, 1.2, low); op("k", s + q * w, 1.45, 1.35, 1.2, low); }
      }
      op("l", W * 0.4, 4, 1, 1.25, upper(0)); op("r", W * 0.4, 4, 1, 1.25, upper(L));
    }

    // on the roofs: brick chimneys everywhere; condensers, a hatch and vents on the renovated ones
    const chimney = (s, t) => { const y = topAt(t); box("brick", F, s - 0.55, s + 0.55, t - 0.35, t + 0.35, y - 0.15, y + 0.95, tint(WALL, 0.84), "tb"); box("plain", F, s - 0.62, s + 0.62, t - 0.42, t + 0.42, y + 0.95, y + 1.05, lived ? "#5b605f" : "#8b8272", ""); };
    if (!lived) { for (let m = 0; m < M; m++) chimney(INSET + (m + 0.5) * w, W * 0.47); return; }
    const h0 = topAt(W * 0.5);
    box("plain", F, L * 0.07, L * 0.07 + 1.25, W * 0.4, W * 0.4 + 1.1, h0 - 0.2, h0 + 0.4, "#e4e5e2");
    [0.2, 0.46, 0.68, 0.88].slice(0, L > 27 ? 4 : 3).forEach((q, i) => {
      chimney(L * q, W * 0.34);
      for (let j = 0; j < 3; j++) { const s = L * q + 1.5 + (j % 2) * 0.15, t = W * 0.3 + j * 1.15, y = topAt(t); box("plain", F, s, s + 0.72, t, t + 0.72, y - 0.1, y + 0.75, i % 2 ? "#868d8f" : "#959c9d"); }
      const y = topAt(W * 0.8); box("plain", F, L * q - 0.8, L * q - 0.6, W * 0.8, W * 0.8 + 0.2, y - 0.1, y + 0.6, "#d8dad7");
    });

    /*
     * Planting beds, shrubs and a low black railing along the renovated entrances, and beds between the stairs at the back
     */
    const stops = []; for (let m = 0; m < M; m++) { if (m) stops.push([INSET + m * w, 0.95]); stops.push([INSET + (m + 0.5) * w, 1.45]); }
    let from = 0.5;
    for (const [s, half] of [...stops, [L - 0.5, 0]]) {
      const a = from, b = s - half; from = s + half; if (b - a < 0.8) continue;
      const P = (q, t) => { const p = at(q, t, 0); return [p[0], p[2]]; };
      flat("paving", [P(a, -1.35), P(b, -1.35), P(b, INSET - 0.05), P(a, INSET - 0.05)], Y.walk, MULCH);
      for (let q = a + 0.5; q < b - 0.3; q += 0.95) shrub(F, q, -0.55 - rnd() * 0.3, 0.32 + rnd() * 0.16);
      box("mesh", F, a, b, -1.52, -1.48, 0.2, 0.95, "#23272a", "krltb"); box("plain", F, a, b, -1.53, -1.47, 0.95, 1.01, "#23272a", "b");
      for (const q of [a, b]) box("plain", F, q - 0.03, q + 0.03, -1.53, -1.47, 0.05, 1.05, "#23272a", "b");
    }
    for (let m = 0; m < M; m++) for (const q of [0.12, 0.9]) {
      const s = INSET + (m + q) * w, P = (e, t) => { const p = at(e, W + t, 0); return [p[0], p[2]]; };
      flat("lawn", [P(s - 0.9, -INSET + 0.05), P(s + 0.9, -INSET + 0.05), P(s + 0.9, 1.7), P(s - 0.9, 1.7)], Y.walk, tint(GRASS, 0.85)); shrub(F, s, W + 0.8, 0.5);
    }
  });

  // A steel stair up to the middle floor, on the court side of the renovated rows
  function stair(F, s, w) {
    const t0 = F.W - INSET, H = 2.72, G = "#6c7a7c", P = F.at, run = Math.min(3.5, w * 0.42), a = s + 0.8, b = a + run;
    box("plain", F, s - 0.8, a, t0, t0 + 1.35, H - 0.12, H, G, "k".slice(1));
    const slope = (t, hex) => quad("plain", [P(a, t[0], H), P(b, t[0], 0.12), P(b, t[1], 0.12), P(a, t[1], H)], UP, null, rgb(hex));
    slope([t0 + 0.35, t0 + 1.3], G);
    quad("plain", [P(a, t0 + 0.35, H - 0.12), P(b, t0 + 0.35, 0), P(b, t0 + 1.3, 0), P(a, t0 + 1.3, H - 0.12)], DOWN, null, rgb("#4f5b5d"));
    for (const t of [t0 + 0.35, t0 + 1.3]) for (const out of [F.T, neg(F.T)]) quad("mesh", [P(a, t, H), P(b, t, 0.12), P(b, t, 1.05), P(a, t, H + 0.95)], out, null, rgb(G));
    quad("mesh", [P(s - 0.8, t0 + 1.32, H), P(a, t0 + 1.32, H), P(a, t0 + 1.32, H + 0.95), P(s - 0.8, t0 + 1.32, H + 0.95)], F.T, null, rgb(G));
    for (const q of [s - 0.78, a - 0.08]) box("plain", F, q, q + 0.08, t0 + 1.2, t0 + 1.28, 0.05, H + 0.98, G, "b");
    box("plain", F, s - 0.8, a, t0 + 1.29, t0 + 1.35, H + 0.92, H + 0.98, G, "");
  }

  // Low walled enclosures at the north end of each renovated Cambridge Ave row
  for (const b of [13.4, 69.4, 124.6, 179.4, 234.9, 289.8]) for (const [a0, b0, a1, b1] of [[2, 0, 10.4, 0.25], [2, 3.4, 10.4, 3.65], [2, 0.25, 2.25, 3.4], [10.15, 0.25, 10.4, 3.4]]) box("brick", AXES, a0, a1, b + b0, b + b1, 0, 1.7, tint(WALL, 1.02));

  /* ---- the fence round the vacant rows ---- */
  FENCE.forEach((p, i) => {
    const q = FENCE[(i + 1) % FENCE.length], len = Math.hypot(q[0] - p[0], q[1] - p[1]), d = [(q[0] - p[0]) / len, (q[1] - p[1]) / len], H = 1.8;
    const F = { at: (s, t, y) => [p[0] + d[0] * s - d[1] * t, y, p[1] + d[1] * s + d[0] * t], S: [d[0], 0, d[1]], T: [-d[1], 0, d[0]] };
    quad("mesh", [F.at(0, 0, 0.05), F.at(len, 0, 0.05), F.at(len, 0, H), F.at(0, 0, H)], F.T, null, rgb("#a3a8a8"));
    box("plain", F, 0, len, -0.03, 0.03, H, H + 0.06, "#9a9f9f", "blr");
    const k = Math.max(1, Math.round(len / 3)); for (let j = 0; j < k; j++) box("plain", F, (len * j) / k - 0.035, (len * j) / k + 0.035, -0.035, 0.035, 0, H, "#8f9595", "tb");
  });

  /* ---- one mesh per material ---- */
  const tex = (c, repeat) => { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; };
  const mat = (name, more) => Object.assign(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.92, metalness: 0, ...more }), { name });
  const MATERIALS = {
    brick: { map: tex(brickCanvas(), true) }, roofs: { map: tex(roofsCanvas()) }, openings: { map: tex(openingsCanvas()), roughness: 0.7 }, plain: {},
    paving: { map: tex(mottleCanvas(5, 150, 420, 0.12), true) }, lawn: { map: tex(mottleCanvas(9, 90, 620, 0.08), true) }, leaves: {},
    mesh: { transparent: true, opacity: 0.32, side: THREE.DoubleSide, depthWrite: false },
  };
  for (const [name, g] of Object.entries(bags)) {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(g.p, 3)); geo.setAttribute("normal", new THREE.Float32BufferAttribute(g.n, 3));
    geo.setAttribute("uv", new THREE.Float32BufferAttribute(g.u, 2)); geo.setAttribute("color", new THREE.Float32BufferAttribute(g.c, 3)); geo.setIndex(g.i);
    const mesh = new THREE.Mesh(geo, mat("cabrini-" + name, MATERIALS[name])); mesh.name = "cabrini-" + name; mesh.castShadow = name !== "mesh" && name !== "paving" && name !== "lawn"; mesh.receiveShadow = true;
    group.add(mesh);
  }
  return group;
}

// The site's outline as one ring of [x, z] round origin, to clear a city layer's buildings and trees
export function cabriniRowhousesSite(origin = CABRINI_ROWHOUSES_CENTRE) {
  const [ox, oz] = shift(origin);
  return [[-28.2, 12.6], [13.4, 12.6], [25, -8], [47, -8], [47, -51], [163.6, -51], [163.6, 321], [-28.2, 321]].map(([a, b]) => { const [x, z] = world(a, b); return [x + ox, z + oz]; });
}

// Each row's OpenStreetMap outline as a flat closed ring [x, z, x, z, ...] of local meters round origin, so the map can hide its own buildings
export function cabriniRowhousesBuildingFootprints(origin = CABRINI_ROWHOUSES_CENTRE) {
  const [ox, oz] = shift(origin);
  return ROWS.map(([id]) => { const r = RINGS[id], o = r.map((v, i) => v + (i % 2 ? oz : ox)); return [...o, o[0], o[1]]; });
}
