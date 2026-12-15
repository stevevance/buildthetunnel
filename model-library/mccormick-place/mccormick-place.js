// McCormick Place's convention halls, on the lakefront at 23rd St and Lake Shore Drive, for the Hyde Park to Rogers Park
// cab-ride film (brag-output/2026-11-24-cab-ride-hyde-rogers): seen at the film's McCormick Place stop (the Metra
// Electric runs under the North and South buildings) and from the air, and the minimap's landmark.
//
// What it draws (Wintrust Arena, the Marriott Marquis, the Hyatt and its garage are mccormick-square's; the Metra station
// under the halls is the film's own, assets/cab-ride.js, OVER_TRACKS / COVER_UP / ISLAND_UP):
// v2 (2026-12-06): v1 read its LiDAR grid against the requested bbox, but exportImage (imageSR 4326, an aspect that
// didn't match) had widened the extent north-south, so every grid-placed feature sat squeezed by ~0.75 about z = 72.
// The grid is now read against the extent the server returned (model-library/mccormick-place/refs/lidar_grid.py ij()), and everything
// v1 took from it is re-measured (measure_v2.py, maps_v2.py) and checked with direct getSamples points.
//
//   - North Building (1986): the main hall, 144 x 280 m, roof 29 m, its roof hung from 12 white masts (two rows of six,
//     43-48 m, 36.5 m apart along each row, the rows 72 m apart) by fans of cables; a 19.3 m wing at its north end;
//     11.5 m strips along both long sides (the rest of the OSM outline); a dark glazing band under the hall's fascia.
//     Built over the tracks: everything starts at COVER_UP (7.1 m).
//   - South Building (1997): the hall at 29 m with its 34.3 m clerestory band (diagonal, 24 m wide) and a 34.3 m strip
//     about 40 m wide along its east side; the stepped glass frontage on Martin Luther King Drive between tan stone fins
//     on a stone base, under a curved canopy, a slim tower at each step; metal panel walls elsewhere. Over the tracks,
//     from 7.1 m.
//   - West Building (2007): the 28.9 m hall with its 35-36.5 m north-south roof spine and a 43 m plant block, the 31.6 m
//     north block with its ridge and its deep flat canopy (white soffit beams) on the north and east, the link between
//     them (29.4 m, a 36.2 m east-west band, the 42.8 m penthouse row, a 34.4 m strip), on a 15 m base over the whole
//     outline; glass on the north block's north and east faces.
//   - Lakeside Center (1971, Gene Summers for C.F. Murphy Associates): the dark glass curtain wall with black steel
//     mullions, the vast flat black roof (top 28.2 m, a 3.2 m deep edge of black trusses) overhanging the glass all round,
//     the Arie Crown Theater's fly tower above the roof at the south end; the glass runs down to the lower level on the
//     lake side (5 m below the street).
//   - The Grand Concourse between North and South (a glazed hall, its glass roof one slope from 39.1 m on the north edge
//     to 32.2 m on the south, floor at COVER_UP over the tracks) and the Sky Bridge from it over Lake Shore Drive to Lakeside Center, both at low detail.
//
// What spans the tracks (the Metra Electric's 4 and the Chicago Subdivision's 2, and the island platform): the North
// and South buildings' volumes (from COVER_UP = 7.1 m up: the film's undercroft walls and slab are under them) and the
// Grand Concourse (its floor slab's underside at 7.15 m, its walls and roof above). Nothing of this model is below 7.1 m
// within 7 m of a track or 3 m of the platform. Options:
//   overTracks: false  leaves out the Grand Concourse (the one part whose height over the tracks is assumed)
//   base: true (default) draws the North and South buildings' ground floor walls (0 to 7.1 m, open where the tracks pass)
//         for a standalone view; the film passes base: false, since its own undercroft draws those walls.
//   lakeside / north / south / west / concourse: false  leave out one building.
//
// Where the numbers come from (model-library/mccormick-place/refs/; SOURCES.md lists every source):
//   Measured, 2022 Cook County LiDAR (ISGS IL_Cook_DSM_2022 / IL_Cook_DTM_2022, 1 m grids read against the returned
//   extent; lidar_grid.py, measure_v2.py, maps_v2.py, lidar_more.py; direct getSamples checks), over ground y = 0 =
//   181.1 m NAVD88 (the streets' median): every roof height above; the North Building's mast tops and positions (12 peaks
//   at 43-48 m, matching the coordinator's getSamples points to 1 m), its hall (u -214..66, v -98..46) and wing
//   (u -318..-214) in the masts' own frame; the South's band (centre line (-185, 287) to (105, 198), 24 m wide), its east
//   strip and its 37.4 m rooftop block; the West's spine (x -439..-413, z 212-404), ridge (x -479.5), band (z 182-199),
//   penthouse row (x -536..-457, z 195-201, 42.8 m), 34.4 m strip and 43 m plant block; the Concourse's single slope
//   (39.1 to 32.2 m); Lakeside's roof (28.2-28.3 m over the inner and the overhanging parts alike); its fly tower (30-32 m
//   round (315, 77)); the lake side's lower ground (-4 to -5 m).
//   Photos (Wikimedia Commons, CC BY / BY-SA / public domain, model-library/mccormick-place/refs/photos/): the South's King Drive glass,
//   stone fins, stone base and curved canopy; the West north block's canopy and soffit beams; the North's light grey walls.
//   OSM (December 2026): the outlines (North 769452749, West 769452759 and its parts 769743254/65/69, Lakeside 136340574
//   and its glass line 1025043590, Grand Concourse 769724044, Sky Bridge 769427391 and 1286933676, the platform
//   315945073, the railways' building passages); the South Building's outline is the film's city file's (OSM), so the
//   film's undercroft walls meet it.
//   Assumed: Lakeside's roof edge depth (3.2 m; the film had 2.4) and mullion spacing (4.5 m), its curtain wall reaching
//   the roof; the masts' section (1.3 m) and their cable fans (6 per mast, to the roof at 10, 22 and 34 m either side);
//   the South's towers (5 m square, 32 m, at the frontage's steps: the LiDAR shows only 31-32 m bumps there) and which
//   walls are glass; the West's glass faces; the Concourse's gabled section and floor height; the Sky Bridge's deck
//   (5.5 m) and roof (9.6 m); the South canopy's reach (7 m) and the West canopy's (8 m); the fin spacing (9 m); colours
//   beyond what the photos show. Lakeside's look is still unchecked against an exterior photo (Commons had interiors only).
//
// Counts (default options): 17,157 triangles, 13 materials, one mesh per material; built in 40-160 ms in Node.
// Coordinates: local metres, y up, x = (lon - lon0)·111320·cos(lat0), z = (lat0 - lat)·111070 round `origin` [lon, lat].

export const MCCORMICK_PLACE_CENTRE = [-87.6155, 41.8524];
export const MCCORMICK_PLACE_GROUND_NAVD88 = 181.1;
export const MCC_COVER_UP = 7.1;          // the film's undercroft ceiling over the tracks (assets/cab-ride.js COVER_UP)

// <data>
// generated by model-library/mccormick-place/refs/gen_data.py from OSM (December 2026) and the film's city file; local metres round MCC_CENTRE
const D = {
  north: [-107.4,60.5,-218.1,-311.4,-59.7,-358.7,-59.9,-359.4,-63.7,-358.3,-65.7,-365.4,-43,-372.2,17.6,-165.5,79.9,41.3,-165.7,114.2,-165.6,104.8,-168.8,104.7,-168.6,96.8,-156.5,93,-156,97.7,-158.6,98.5,-158.7,103.8,-152.5,101.9,-152.8,100.6,-142.9,97.5,-144,93.9,-132.3,90.4,-132.3,97.4,-99.6,88],
  south: [115,378.7,103.7,371.3,104.1,370.4,92,363.2,75.7,384.2,63.8,396.3,56.6,402.2,61.4,418.6,38.6,429.3,10,437.9,-31.1,439.4,-144.1,441.4,-218.7,187,-204.6,182.2,-183.7,171.6,-183.8,168.9,-185.2,169.5,-185.7,144.7,-184.2,144.4,-184.2,141.5,58,69.5,58.5,73,62.9,72.2,64.1,79.9,60.2,80.2,60.1,83.5,77.7,83.7,82.5,98.3,90.3,127,117.3,217.4,124.6,245.2,127,259.7,128.3,279.1,126,307.2,146,310.7,144.6,318.7,141,332.7,136.6,345.3,130.5,359.5,123.8,372.9,118.3,381],
  westNorth: [-521.4,2.7,-441.1,1.1,-439.3,120.6,-432.7,120.5,-432.4,129.8,-432.6,135.7,-439.2,135.7,-438.5,176.2,-517.6,177.9],
  westHall: [-539.1,420.8,-539.6,407.4,-539.7,393.5,-537.4,393.5,-538.2,345.9,-540.5,345.9,-540.8,336.1,-538.6,335.9,-538.7,327.1,-540.7,327.2,-540.8,323.9,-538.8,323.9,-539,308.7,-541.1,308.7,-541,305.5,-539.1,305.5,-539.2,290.4,-541.4,290.4,-541.3,287.2,-539.3,287.2,-539.5,272.2,-541.7,272.2,-541.7,269,-539.6,268.9,-539.9,253.9,-541.9,253.8,-542.1,250.7,-539.9,250.7,-540.4,221.5,-533.9,221.3,-534.4,202.3,-327.1,198.4,-327.1,208.1,-316.4,208.1,-254.5,415.2,-530.6,420.6],
  westLink: [-534.4,202.3,-546.4,202.5,-546.7,195.7,-535.7,195.5,-535.7,184.3,-402,181.3,-376.5,173.7,-371.4,173.4,-341.7,180.1,-320.2,180.5,-319.9,198],
  west: [-254.6,356.4,-254.3,406.8,-257.2,406.7,-254.5,415.2,-539,420.7,-539.3,407,-542.7,407.1,-543.7,355.3,-538,355.2,-538.2,345.7,-540.4,345.8,-540.6,336.3,-538.2,336.3,-538.4,326.9,-540.4,326.9,-540.5,324.1,-538.5,324,-538.7,308.4,-540.8,308.4,-540.8,305.7,-538.9,305.7,-539.1,290.3,-541.4,290.4,-541.4,287.1,-539.5,287.1,-539.7,272.3,-542,272.3,-542,268.8,-539.6,268.8,-539.9,254,-542.4,254.1,-542.4,250.4,-540,250.4,-540.7,214,-533.4,213.9,-533.6,201.4,-545.6,201.6,-545.7,196.5,-535,196.4,-536.2,130.5,-541.8,130.6,-542.3,106,-545,106,-546.6,16.4,-537.4,16.2,-537.6,7.2,-531,7,-531.4,-10.2,-521.8,-10.3,-522,-21.9,-440.7,-23.4,-440.4,-12.1,-431.6,-12.2,-431.4,0.8,-420.5,0.6,-420.4,2.2,-414.3,2.7,-410.7,146.4,-402.7,146.2,-401.8,181.3,-376.5,173.7,-371.4,173.4,-341.8,179.8,-339.4,162.4,-334.7,168.3,-311.4,161.4,-308,163,-306,161.4,-306.7,169.7,-312.1,170.9,-310.9,173.6,-308,173.5,-307.7,193.7,-310.6,193.7,-310.4,200.6,-307.5,200.6,-307.3,237.7,-271.8,356.7],
  lakeRoof: [192.4,-11,137.4,-196.7,120.8,-248.8,297,-300.7,374.2,-38,415.1,93.4,237.9,146.4],
  lakeGlass: [156.2,-230.7,278.9,-266.1,379.7,75.1,257.2,111.3],
  concourse: [-188,142.7,-188,120.8,-185.1,120,69.1,44.7,73.2,64.8],
  skyBridge: [227.3,10.4,71.6,56.7,69.7,47.7,224.8,2.1],
  skyBridgeEast: [120.1,12.2,122.6,19.2,73.3,34.8,71,27.7,78.1,25.4,78.3,26],
  platform: [-97.6,31.5,-93.9,30.2,-66.1,123.9,-70.4,125],
  rails: [
    [28.1,445.1,75.7,609,136.2,802.2,159.8,875.1,197,982.2,215.8,1038.5,369.6,1524.2,522.7,2005.1,538.4,2051.7,550.1,2083,562.8,2114.1,574.5,2140.5,587.1,2166.7,607.2,2204.9,681.7,2333.6,843,2615.6,1055.7,2990,1274.5,3373,1402.7,3598.6,1483.3,3751.1,1680.3,4128.5,1876.1,4501.8,1983,4706.7],
    [52.4,436.1,-123.2,-135.4],
    [56.4,433.8,-138.6,-198.7],
    [-207.2,-415.5,-266.2,-575.3],
    [-177.2,-323.8,-193.9,-377.1],
    [-197.8,-375.8,-181,-322.6],
    [-270.7,-574.6,-211.2,-414.1],
    [35.5,442.9,-64.2,123.5,-90.6,35.3,-141.3,-112.4,-144.7,-127.8,-148,-153,-148.6,-181.8,-147.3,-200.9,-130.1,-300.7,-127.3,-338.6],
    [-127.3,-338.6,-129,-370.6,-131.6,-391,-136.4,-415.3,-203.4,-643.8,-212.6,-677.6,-216.6,-699.1,-220.9,-727.3,-224.5,-770.4,-229.5,-841.3,-235.6,-903.6,-239.5,-932.1,-246.7,-968.3,-256.4,-1006,-276.9,-1073.6,-318.5,-1205.7,-329.5,-1244.7,-335.8,-1277.3,-339.7,-1292.6,-348.4,-1336.4,-357.2,-1373.1,-365.8,-1403.7,-494.8,-1813.9,-512.5,-1872.7,-550.6,-1986.5],
    [-134.2,-336.6,-137.1,-311.1,-139.9,-295.9,-150.4,-249.5,-155.1,-224,-156.7,-205,-156.8,-173.6,-152.1,-121.5,-144.4,-93.3,-100.1,32.3,-72.4,125.7,28.1,445.1],
    [-139.3,-187.6,-159.2,-252],
    [52.4,436.1,75.8,543.2,84.7,579.3,101.9,638.4,127.5,721.4,149.3,787.3,169.7,844.3,194,909,219.6,981.1,351.2,1394.1,404.6,1564.7,554.5,2035.9,563.3,2060.9,574.8,2090.4,588.5,2122.3,602.9,2152.1,619.7,2184.2,719.4,2357,968.8,2795.2,1100.5,3025,1138.1,3092.2,1336.7,3439.9,1409,3571,1461.3,3666.6,1499.6,3738.2,1651.4,4028.4,1908.8,4518.6,2001.8,4696.8],
    [23.4,446.2,46.2,521.5,71.1,610.4,156.1,876.1,195.9,990.8,212.1,1040.2,316.7,1374.1,517.6,2006.2,532.9,2053,544.7,2085,557.5,2116.7,569.5,2142.8,582.3,2168.9,603.3,2207,678,2335.3,730.1,2426.4,1053,2993.2,1271,3374.9,1398.9,3600.6,1576.3,3938,1979.5,4708.6],
    [-139.5,-335,-141.5,-313.4,-144.5,-295.8,-154.7,-248.1,-158.8,-225.4,-160.5,-206.4,-160.3,-174.4,-159.4,-149.2,-156.3,-121.2,-147.5,-89.9,-105,33.9,-76.9,127.3,23.4,446.2],
    [-122.3,-340.1,-122.8,-355.3,-124.2,-371.7,-127.4,-391.7,-132.5,-416,-199.6,-645,-208.5,-678.5,-212.7,-699.8,-216.9,-727.7,-220.6,-770.8,-225.6,-841.7,-231.9,-904,-235.6,-932.8,-242.8,-969.1,-252.6,-1007,-273.1,-1074.8,-298.7,-1155.6,-314.1,-1206.8,-324.5,-1246.2,-335.1,-1295.7,-343.4,-1338,-352.4,-1375.1,-363.5,-1414.3,-430.5,-1629.2,-461.2,-1733.1,-486.1,-1813.6,-501.2,-1864.6,-513.5,-1900.2],
    [39.2,441.6,-88.3,28.4,-137.7,-118.4,-141.4,-136.4,-143.8,-155.1,-144.5,-180.3,-143.6,-194.8,-140.3,-217.8,-124.9,-300.1,-122.3,-340.1],
    [1997.5,4699.1,1888.5,4499.4,1494.3,3747.9,1429.5,3628,1286.2,3369.4,693.4,2330.4,618.2,2200.8,597.6,2163.1,584.5,2136.3,572.5,2109.1,561.1,2081.1,550.6,2053.3,519.1,1955.8,488.5,1858.4,372.8,1494.2,349,1420.3,209.5,980.6,198.6,946.9,187.1,914.6,154.4,826.8,139.4,784.2,101,663.8,82.6,602.7,71.3,561,60.6,518.9,39.2,441.6],
    [-548.3,-1946.1,-544.1,-1929.5,-540.5,-1912.8,-537.8,-1903.9,-534.4,-1890.1,-485.5,-1732.9,-447.3,-1617.9,-390.2,-1437.2,-366.6,-1353.4,-358.1,-1315.7,-350.1,-1270.8,-341.4,-1210.1,-332.1,-1094.8,-329.9,-1071.1,-327.1,-1048.4,-320.5,-1010.7,-305.6,-941,-286.6,-846.6,-272.3,-780.2,-264.2,-751.4,-253.5,-721.3,-205.5,-607.1,-198.8,-589.9,-181,-539.6,-144.9,-416.1,-139.1,-390,-136.1,-371.7,-134.6,-354.1,-134.2,-336.6],
    [-571.9,-2018.2,-566.5,-1999.2,-563.5,-1985.6,-553.4,-1930.8,-550.8,-1918.6,-547.8,-1907.3,-534.8,-1863.9,-489.3,-1717.9,-441.3,-1570.8,-411.7,-1475.9,-385,-1387.3,-375.3,-1352.3,-367.2,-1318.1,-360.5,-1282.9,-355.7,-1252.9,-347.9,-1197.9,-330.7,-1045.2,-324.3,-1009.6,-309.4,-941,-279.2,-792.2,-272.2,-764.4,-268.2,-750.8,-257.8,-720.6,-202.8,-589.2,-193.6,-565.8,-184.9,-538.4,-154.6,-435,-147.9,-410.3,-143.1,-387.8,-140.2,-361.9,-139.5,-335],
    [1990.1,4703,1491.1,3749.5,1426.5,3629.8,1282.7,3371.7,742.9,2424.8,689.8,2331.9,614.8,2202.7,594.4,2164.7,580.9,2137.9,557,2081.9,546.7,2053.7,530.7,2005.2,369.4,1495.3,345.5,1421.4,232.9,1065.4,206.1,982.5,189.2,933.9,171.6,885.6,150,828.4,121.4,742.3,78.6,604,35.5,442.9],
    [2006.2,4694.5,1793.3,4282.3,1762.3,4224,1686.2,4076.5,1606.4,3924.1,1516.2,3758.3,1414,3571.8,1321.9,3406,1247,3273.9,1136.6,3081.7,1117.8,3047.4,1013.3,2863.8,878,2627.8,719.2,2349.2,684.3,2288.2,631.9,2198.3,614.9,2167.1,603.3,2144.2,594.2,2124.6,576.4,2083.8,567.7,2061.2,546,1997.4,387.9,1499,357,1399.8,227.4,992.5,208.3,936.8,160.2,806.3,147.1,768.7,126.5,705.7,99.1,615.5,88.5,578.5,76.7,529.6,56.4,433.8],
    [-157.8,-260.9,-177.2,-323.8],
    [-159.2,-252,-181,-322.6],
    [-138.6,-198.7,-157.8,-260.9],
    [-123.2,-135.4,-139.3,-187.6],
    [-211.2,-414.1,-197.8,-375.8],
    [-193.9,-377.1,-207.2,-415.5],
  ],
};
// </data>

const SITE_KEYS = ["north", "south", "westNorth", "westHall", "westLink", "west", "lakeRoof", "concourse", "skyBridge", "skyBridgeEast"];

function offsetFor(origin) {
  const [lon0, lat0] = origin || MCCORMICK_PLACE_CENTRE;
  return [(MCCORMICK_PLACE_CENTRE[0] - lon0) * 111320 * Math.cos(lat0 * Math.PI / 180), (lat0 - MCCORMICK_PLACE_CENTRE[1]) * 111070];
}
const shift = (r, [ox, oz]) => r.map((v, i) => (i % 2 ? v + oz : v + ox));

// the footprints this model replaces (flat [x, z, ...] rings in the film's local metres)
export function mccormickPlaceSite(origin) {
  const o = offsetFor(origin);
  return SITE_KEYS.map((k) => shift(D[k], o));
}
export const mccormickPlaceFootprints = mccormickPlaceSite;
// the railway lines and the platform under the halls, in the same local metres (for checking the corridor)
export function mccormickPlaceTracks(origin) {
  const o = offsetFor(origin);
  return { rails: D.rails.map((l) => shift(l, o)), platform: shift(D.platform, o) };
}
export function mccormickPlaceBbox(origin) {
  let x0 = Infinity, x1 = -Infinity, z0 = Infinity, z1 = -Infinity;
  for (const r of mccormickPlaceSite(origin)) for (let i = 0; i < r.length; i += 2) { x0 = Math.min(x0, r[i]); x1 = Math.max(x1, r[i]); z0 = Math.min(z0, r[i + 1]); z1 = Math.max(z1, r[i + 1]); }
  return [x0, z0, x1, z1];
}

// ---- 2D helpers (rings are flat [x, z, ...], positive area in x-east z-south) ----
const pts = (r) => { const p = []; for (let i = 0; i < r.length; i += 2) p.push([r[i], r[i + 1]]); return p; };
const flat = (p) => p.flatMap((q) => q);
function inside(x, z, r) {
  let hit = false;
  for (let i = 0, j = r.length - 2; i < r.length; j = i, i += 2) {
    const ax = r[i], az = r[i + 1], bx = r[j], bz = r[j + 1];
    if ((az > z) !== (bz > z) && x < (bx - ax) * (z - az) / (bz - az) + ax) hit = !hit;
  }
  return hit;
}
function segDist(x, z, ax, az, bx, bz) {
  const dx = bx - ax, dz = bz - az, L = dx * dx + dz * dz, f = L ? Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / L)) : 0;
  return Math.hypot(x - ax - f * dx, z - az - f * dz);
}
function nearTracks(x, z) {                // within 7 m of a track, or 3 m of the platform
  for (const l of D.rails) for (let i = 0; i + 3 < l.length; i += 2) if (segDist(x, z, l[i], l[i + 1], l[i + 2], l[i + 3]) < 7) return true;
  const p = D.platform;
  if (inside(x, z, p)) return true;
  for (let i = 0; i < p.length; i += 2) { const j = (i + 2) % p.length; if (segDist(x, z, p[i], p[i + 1], p[j], p[j + 1]) < 3) return true; }
  return false;
}
// Sutherland-Hodgman: the ring clipped to a convex quad (both positive area)
function clip(ring, quad) {
  let out = pts(ring);
  const q = pts(quad);
  for (let i = 0; i < q.length && out.length; i++) {
    const [ax, az] = q[i], [bx, bz] = q[(i + 1) % q.length];
    const side = ([x, z]) => (bx - ax) * (z - az) - (bz - az) * (x - ax);   // >= 0 inside for positive area
    const inp = out; out = [];
    for (let k = 0; k < inp.length; k++) {
      const P = inp[k], Q = inp[(k + 1) % inp.length], sp = side(P), sq = side(Q);
      if (sp >= 0) out.push(P);
      if ((sp >= 0) !== (sq >= 0)) { const t = sp / (sp - sq); out.push([P[0] + (Q[0] - P[0]) * t, P[1] + (Q[1] - P[1]) * t]); }
    }
  }
  return flat(out);
}
// a quad in a frame: centre c, unit axis u, half lengths along u and across
function frameQuad(c, u, u0, u1, v0, v1) {
  const v = [u[1], -u[0]];
  const P = (a, b) => [c[0] + u[0] * a + v[0] * b, c[1] + u[1] * a + v[1] * b];
  const q = [P(u0, v0), P(u1, v0), P(u1, v1), P(u0, v1)];
  let A = 0; for (let i = 0; i < 4; i++) A += q[i][0] * q[(i + 1) % 4][1] - q[(i + 1) % 4][0] * q[i][1];
  return flat(A > 0 ? q : q.reverse());
}
function longestAxis(r) {
  let best = 0, u = [1, 0];
  for (let i = 0; i < r.length; i += 2) { const j = (i + 2) % r.length, dx = r[j] - r[i], dz = r[j + 1] - r[i + 1], L = Math.hypot(dx, dz); if (L > best) { best = L; u = [dx / L, dz / L]; } }
  return u;
}
function obb(r, u) {                        // the ring's box in the frame of axis u: [centre, u0, u1, v0, v1]
  const v = [u[1], -u[0]]; let a0 = Infinity, a1 = -Infinity, b0 = Infinity, b1 = -Infinity;
  for (let i = 0; i < r.length; i += 2) { const a = r[i] * u[0] + r[i + 1] * u[1], b = r[i] * v[0] + r[i + 1] * v[1]; a0 = Math.min(a0, a); a1 = Math.max(a1, a); b0 = Math.min(b0, b); b1 = Math.max(b1, b); }
  return { u, v, a0, a1, b0, b1, P: (a, b) => [u[0] * a + v[0] * b, u[1] * a + v[1] * b] };
}

export function buildMccormickPlace({ THREE, origin, base = true, overTracks = true, lakeside = true, north = true, south = true, west = true, concourse = true } = {}) {
  const group = new THREE.Group();
  group.name = "mccormick-place";
  const [ox, oz] = offsetFor(origin);
  const C = MCC_COVER_UP;

  // one material per look
  const M = {};
  const mat = (name, color, rough = 0.8, metal = 0.1, extra = {}) => { M[name] = { m: new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: metal, ...extra }), pos: [] }; M[name].m.name = name; };
  mat("tentRoof", 0xeceeed, 0.75);                 // North's white roof
  mat("mast", 0xf4f4f0, 0.6, 0.15);                // its masts
  mat("cable", 0x50555a, 0.6, 0.2, { side: THREE.DoubleSide });
  mat("panel", 0xb9bcbd, 0.7, 0.15);               // silver-grey metal panel walls (North, South, West)
  mat("roofGrey", 0xcdcfcc, 0.9);                  // the South's and West's flat roofs (pale membrane)
  mat("glass", 0x5d7484, 0.5, 0.2, { side: THREE.DoubleSide });       // the newer halls' glass (matte for the dev map)
  mat("glassLight", 0x8fa6b2, 0.5, 0.2, { side: THREE.DoubleSide });  // the Concourse's and Sky Bridge's glass
  mat("frame", 0xdadcdc, 0.6, 0.15);               // white-grey mullions, towers' trim, the Concourse's frame
  mat("darkGlass", 0x1a1f24, 0.5, 0.2, { side: THREE.DoubleSide });   // Lakeside's curtain wall
  mat("blackSteel", 0x111214, 0.7, 0.2);           // Lakeside's roof, trusses and mullions
  mat("concrete", 0x9c9a94, 0.95);                 // ground floors, slabs, towers
  mat("towerWhite", 0xd9d6cf, 0.85);               // the South's towers
  mat("stone", 0xc4b090, 0.85);                    // the South's tan stone fins and base on King Drive (photos)

  // ---- primitives, into a material's position list, in this model's local frame (shifted at the end) ----
  const tri = (k, a, b, c) => M[k].pos.push(...a, ...b, ...c);
  const quad = (k, a, b, c, d) => { tri(k, a, b, c); tri(k, a, c, d); };
  // walls of a ring from y0 to y1; pick(i, ax, az, bx, bz) returns a material key or null (no wall)
  function walls(r, y0, y1, pick) {
    for (let i = 0; i < r.length; i += 2) {
      const j = (i + 2) % r.length, ax = r[i], az = r[i + 1], bx = r[j], bz = r[j + 1];
      const k = typeof pick === "string" ? pick : pick(i / 2, ax, az, bx, bz);
      if (!k) continue;
      const Y0 = typeof y0 === "function" ? y0(ax, az, bx, bz) : y0;
      quad(k, [ax, Y0, az], [ax, y1, az], [bx, y1, bz], [bx, Y0, bz]);
    }
  }
  function cap(k, r, y, up = true) {
    const p = pts(r).map(([x, z]) => new THREE.Vector2(x, z));
    if (p.length < 3) return;
    for (const [a, b, c] of THREE.ShapeUtils.triangulateShape(p, [])) {
      const A = p[a], B = p[b], Cc = p[c];
      const ny = (B.y - A.y) * (Cc.x - A.x) - (B.x - A.x) * (Cc.y - A.y);    // the face normal's y for (A, B, C)
      const [P, Q] = (ny > 0) === up ? [B, Cc] : [Cc, B];
      tri(k, [A.x, y, A.y], [P.x, y, P.y], [Q.x, y, Q.y]);
    }
  }
  function prism(r, y0, y1, wallKey, topKey, bottomKey) {
    if (r.length < 6) return;
    walls(r, y0, y1, wallKey);
    if (topKey) cap(topKey, r, y1, true);
    if (bottomKey) cap(bottomKey, r, y0, false);
  }
  // a square-section bar from p to q (cables, masts, mullions); w across, d the other way
  const tmpA = new THREE.Vector3(), tmpB = new THREE.Vector3(), tmpC = new THREE.Vector3();
  function bar(k, p, q, w, d = w, w2 = w, d2 = d) {
    const P = new THREE.Vector3(...p), Q = new THREE.Vector3(...q), ax = tmpA.subVectors(Q, P).normalize();
    const ref = Math.abs(ax.y) > 0.9 ? new THREE.Vector3(1, 0, 0) : new THREE.Vector3(0, 1, 0);
    const s = tmpB.crossVectors(ax, ref).normalize().clone(), t = tmpC.crossVectors(s, ax).normalize().clone();
    const ring = (O, ww, dd) => [[1, 1], [-1, 1], [-1, -1], [1, -1]].map(([a, b]) => O.clone().addScaledVector(s, a * ww / 2).addScaledVector(t, b * dd / 2).toArray());
    const A = ring(P, w, d), B = ring(Q, w2, d2);
    for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; quad(k, A[i], A[j], B[j], B[i]); }
    quad(k, B[0], B[1], B[2], B[3]);
  }
  // boxes in a frame (u along, across v), y0..y1
  const fbox = (k, c, u, u0, u1, v0, v1, y0, y1, top = k) => prism(frameQuad(c, u, u0, u1, v0, v1), y0, y1, k, top);
  // vertical mullions along a ring's walls every `step` m (and at corners), standing `out` m proud
  function mullions(k, r, y0, y1, step, size, pick = () => true) {
    for (let i = 0; i < r.length; i += 2) {
      const j = (i + 2) % r.length, ax = r[i], az = r[i + 1], bx = r[j], bz = r[j + 1], L = Math.hypot(bx - ax, bz - az);
      if (L < 0.5 || !pick(ax, az, bx, bz)) continue;
      const n = Math.max(1, Math.round(L / step)), nx = (bz - az) / L, nz = -(bx - ax) / L;
      for (let s = 0; s < n; s++) {
        const f = s / n, x = ax + (bx - ax) * f + nx * size * 0.4, z = az + (bz - az) * f + nz * size * 0.4;
        bar(k, [x, y0, z], [x, y1, z], size, size);
      }
    }
  }
  // horizontal bands along a ring's walls at the heights given
  function bands(k, r, ys, size, pick = () => true) {
    for (let i = 0; i < r.length; i += 2) {
      const j = (i + 2) % r.length, ax = r[i], az = r[i + 1], bx = r[j], bz = r[j + 1], L = Math.hypot(bx - ax, bz - az);
      if (L < 1 || !pick(ax, az, bx, bz)) continue;
      const nx = (bz - az) / L * size * 0.4, nz = -(bx - ax) / L * size * 0.4;
      for (const y of ys) bar(k, [ax + nx, y, az + nz], [bx + nx, y, bz + nz], size, size);
    }
  }
  const outwardX = (ax, az, bx, bz) => (bz - az) / Math.hypot(bx - ax, bz - az);   // the wall's outward normal's x
  const outwardZ = (ax, az, bx, bz) => -(bx - ax) / Math.hypot(bx - ax, bz - az);
  // ground floor walls (0 to COVER_UP) round an over-the-tracks building, open where the tracks pass
  function groundFloor(r) {
    walls(r, 0, C, (i, ax, az, bx, bz) => {
      const L = Math.hypot(bx - ax, bz - az), n = Math.max(1, Math.ceil(L / 2));
      for (let s = 0; s < n; s++) {
        const x0 = ax + (bx - ax) * s / n, z0 = az + (bz - az) * s / n, x1 = ax + (bx - ax) * (s + 1) / n, z1 = az + (bz - az) * (s + 1) / n;
        if (!nearTracks((x0 + x1) / 2, (z0 + z1) / 2)) quad("concrete", [x0, 0, z0], [x0, C, z0], [x1, C, z1], [x1, 0, z1]);
      }
      return null;
    });
  }

  // ---- North Building (1986) ----
  if (north) {
    const L = Math.hypot(51, 175), u = [51 / L, 175 / L];       // the mast rows' direction (v2: LiDAR read right, getSamples)
    const c = [0, 0];
    const hall = clip(D.north, frameQuad(c, u, -214, 66, -98, 46));    // v2: the 29 m hall in the masts' frame
    const wing = clip(D.north, frameQuad(c, u, -318, -214, -98, 27));  // v2: the 19.3 m wing
    prism(D.north, C, 11.5, "panel", "roofGrey", "concrete");   // the low strips, over the whole outline
    prism(hall, 11.5, 27.6, "panel");
    prism(hall, 27.6, 29.0, "tentRoof", "tentRoof");             // the white roof and its fascia
    bands("frame", hall, [11.8, 19.5], 0.5);
    bands("glass", hall, [23.5], 1.6);                           // the dark glazing band under the fascia (photos)
    prism(wing, 11.5, 19.3, "panel", "roofGrey");
    bands("glass", wing, [14.5, 16.5], 1.2);
    if (base) groundFloor(D.north);
    // the 12 masts (v2: tops and positions from the grid read against the returned extent; they match the coordinator's
    // getSamples points to 1 m: two rows of six, 36.5 m apart along the row, the rows 72 m apart) and their cable fans
    const MASTS = [[-44, -178, 48.1], [-34, -143, 47.6], [-24, -107, 47.0], [-13, -74, 42.8], [-2, -38, 45.7], [8, -3, 47.6],
      [-115, -157, 45.0], [-104, -123, 43.5], [-94, -87, 48.0], [-83, -52, 47.0], [-72, -18, 46.1], [-62, 19, 47.6]];
    const v = [u[1], -u[0]];
    for (const [x, z, top0] of MASTS) {
      const top = Math.max(top0, 46.5);                  // (the lower peaks are the LiDAR missing the slim tip)
      bar("mast", [x, 29, z], [x, top, z], 1.3, 1.3, 0.7, 0.7);
      bar("mast", [x - v[0] * 3, top - 3, z - v[1] * 3], [x + v[0] * 3, top - 3, z + v[1] * 3], 0.6, 0.6);   // a short crossarm
      for (const s of [-34, -22, -10, 10, 22, 34]) {
        const ex = x + v[0] * s, ez = z + v[1] * s;
        if (!inside(ex, ez, hall)) continue;
        bar("cable", [x + v[0] * Math.sign(s) * 3, top - 3, z + v[1] * Math.sign(s) * 3], [ex, 29.05, ez], 0.18);
      }
    }
  }

  // ---- South Building (1997) ----
  if (south) {
    const r = D.south;
    // the glazed frontage: the walls facing west onto King Drive
    const facesKing = (ax, az, bx, bz) => outwardX(ax, az, bx, bz) < -0.55 || (ax < -150 && bx < -150 && outwardZ(ax, az, bx, bz) > 0.6);
    prism(r, C, 29, (i, ax, az, bx, bz) => (facesKing(ax, az, bx, bz) ? "glass" : "panel"), "roofGrey", "concrete");
    // v2, from the photos: the King Drive glass hangs between tan stone fins on a stone base, under a curved canopy
    mullions("frame", r, C + 3, 29, 3.0, 0.3, facesKing);
    mullions("stone", r, C, 29, 9.0, 1.3, facesKing);
    bands("stone", r, [C + 1.5], 3, facesKing);
    bands("frame", r, [14, 21.5], 0.4, facesKing);
    bands("frame", r, [28.4], 1.2);
    for (let i = 0; i < r.length; i += 2) {                     // the canopy: 7 m out from the wall top, rising 2.2 m
      const j = (i + 2) % r.length, ax = r[i], az = r[i + 1], bx = r[j], bz = r[j + 1], Ls = Math.hypot(bx - ax, bz - az);
      if (Ls < 3 || !facesKing(ax, az, bx, bz)) continue;
      const nx = (bz - az) / Ls, nz = -(bx - ax) / Ls, A = [ax, 29, az], B = [bx, 29, bz], A2 = [ax + nx * 7, 31.2, az + nz * 7], B2 = [bx + nx * 7, 31.2, bz + nz * 7];
      quad("frame", A, A2, B2, B); quad("frame", A, B, B2, A2);
      quad("frame", [A2[0], 30.6, A2[2]], A2, B2, [B2[0], 30.6, B2[2]]);
    }
    // the clerestory band (34.3 m), 24 m wide, along the line the LiDAR shows (v2: re-measured; centre z 244 at x -40)
    const a = [-185, 287.3], b = [105, 197.6], Lb = Math.hypot(b[0] - a[0], b[1] - a[1]), ub = [(b[0] - a[0]) / Lb, (b[1] - a[1]) / Lb];
    const band = clip(r, frameQuad([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], ub, -Lb / 2 - 40, Lb / 2 + 40, -12, 12));
    prism(band, 29, 34.3, "glass", "roofGrey");
    mullions("frame", band, 29, 34.3, 4.5, 0.3);
    // v2: the 34.3 m strip, about 40 m wide, along the east side (z 85-375; v1 missed it), as two convex pieces
    for (const q of [[40, 85, 200, 85, 200, 250, 85, 250], [85, 250, 200, 250, 200, 380, 108, 380]]) {
      const s = clip(r, q);
      prism(s, 29, 34.3, "panel", "roofGrey");
      bands("glass", s, [32.2], 2.4);
    }
    fbox("panel", [65, 167], [1, 0], -4.5, 4.5, -4.5, 4.5, 34.3, 37.4, "roofGrey");   // v2: a rooftop block at 37.4 m
    // a slim tower at each step of the frontage (outer corners on the west side)
    const p = pts(r);
    for (let i = 0; i < p.length; i++) {
      const [x, z] = p[i], A = p[(i + p.length - 1) % p.length], B = p[(i + 1) % p.length];
      if (x > -150 || z < 160 || z > 445) continue;
      const cross = (x - A[0]) * (B[1] - z) - (z - A[1]) * (B[0] - x);
      if (cross <= 0) continue;                           // convex corners only
      bar("towerWhite", [x, C, z], [x, 32, z], 5, 5);
      bar("frame", [x, 32, z], [x, 32.6, z], 5.6, 5.6);
    }
    if (base) groundFloor(r);
  }

  // ---- West Building (2007) ----
  if (west) {
    // v2: every position below re-measured on the grid read against the returned extent, checked with getSamples
    const rect = (x0, x1, z0, z1) => [x0, z0, x1, z0, x1, z1, x0, z1];
    prism(D.west, 0, 15, "panel", "roofGrey");
    prism(D.westHall, 15, 28.9, "panel", "roofGrey");
    prism(D.westNorth, 0, 31.6, (i, ax, az, bx, bz) => (outwardZ(ax, az, bx, bz) < -0.6 || outwardX(ax, az, bx, bz) > 0.6 ? "glass" : "panel"), "roofGrey");
    const glassy = (ax, az, bx, bz) => outwardZ(ax, az, bx, bz) < -0.6 || outwardX(ax, az, bx, bz) > 0.6;
    mullions("frame", D.westNorth, 0, 31.6, 3.0, 0.35, glassy);
    bands("frame", D.westNorth, [5, 10.5, 16, 21.5, 27], 0.35, glassy);
    // the north block's deep flat canopy (photos: Cermak Rd and King Dr), 8 m out on the north and east, white soffit beams
    prism(rect(-525, -431, -7, 172), 31.6, 32.8, "frame", "roofGrey", "frame");
    for (let x = -521; x <= -435; x += 6) bar("frame", [x, 31.0, -7], [x, 31.0, 1.5], 0.4, 1.2);
    for (let z = -3; z <= 168; z += 6) bar("frame", [-439.5, 31.0, z], [-431, 31.0, z], 0.4, 1.2);
    prism(D.westLink, 15, 29.4, "panel", "roofGrey");
    prism(clip(D.westHall, rect(-439, -413, 212, 256)), 28.9, 36.5, "glass", "roofGrey");   // the hall's spine, north part 36.5 m
    prism(clip(D.westHall, rect(-439, -413, 256, 404)), 28.9, 35.1, "glass", "roofGrey");   // and the rest at 35.1 m
    prism(clip(D.westNorth, rect(-482.5, -476.5, 30, 172)), 31.6, 34, "panel", "roofGrey");  // the north block's ridge
    prism(clip(D.west, rect(-546, -300, 182, 199)), 29, 36.2, "glass", "roofGrey");          // the east-west band
    prism(clip(D.west, rect(-520, -385, 199, 211)), 28.9, 34.4, "panel", "roofGrey");        // the 34.4 m strip south of it
    prism(clip(D.west, rect(-536, -457, 195, 201)), 36.2, 42.8, "panel", "roofGrey");        // the penthouse row
    prism(clip(D.westHall, rect(-396, -366, 293, 322)), 28.9, 43, "panel", "roofGrey");      // a 43 m rooftop plant block
  }

  // ---- Lakeside Center (1971) ----
  if (lakeside) {
    const g = D.lakeGlass, roof = D.lakeRoof, TOP = 28.2, EDGE = 3.2, LOW = -5;
    prism(g, LOW, TOP - EDGE, "darkGlass");
    mullions("blackSteel", g, LOW, TOP - EDGE, 4.5, 0.45);
    bands("blackSteel", g, [0, 12.5], 0.5);
    prism(roof, TOP - EDGE, TOP, "blackSteel", "blackSteel", "blackSteel");
    // the roof's edge: black trusses, a post every 9 m with a diagonal, standing just proud of the fascia
    const rp = pts(roof);
    for (let i = 0; i < rp.length; i++) {
      const [ax, az] = rp[i], [bx, bz] = rp[(i + 1) % rp.length], Ls = Math.hypot(bx - ax, bz - az);
      if (Ls < 4) continue;
      const nx = (bz - az) / Ls * 0.35, nz = -(bx - ax) / Ls * 0.35, n = Math.max(1, Math.round(Ls / 9));
      for (let s = 0; s < n; s++) {
        const P = (f) => [ax + (bx - ax) * f + nx, az + (bz - az) * f + nz];
        const [x0, z0] = P(s / n), [x1, z1] = P((s + 1) / n);
        bar("blackSteel", [x0, TOP - EDGE, z0], [x0, TOP, z0], 0.4, 0.4);
        bar("blackSteel", [x0, TOP - EDGE + 0.2, z0], [x1, TOP - 0.2, z1], 0.3, 0.3);
      }
    }
    // the Arie Crown Theater's fly tower, barely above the roof at the south end (v2: LiDAR 30-32 m speckles round
    // (315, 77), about 30 x 54 m; it sits near z = 72, where v1's squeeze moved nothing, so its place is unchanged)
    const u = longestAxis(g);
    fbox("blackSteel", [315, 77], u, -15, 15, -27, 27, TOP, 31.5);
    // the plinth under the overhang on the lake side, where the ground drops to the lower level
    prism(g, LOW - 0.5, LOW, "concrete", null);
  }

  // ---- the Grand Concourse and the Sky Bridge ----
  if (concourse && overTracks) {
    // v2: the roof is one slope, not a gable: 39.1 m along the north edge down to 32.2 m along the south (LiDAR sections
    // at x = -150, -56 and 40, checked with getSamples), across the OSM outline's 20 m
    const r = D.concourse, u = longestAxis(r), B = obb(r, u), EAVE = 32.2, RIDGE = 39.1;
    prism(r, C + 0.05, EAVE, "glassLight", null, "concrete");
    cap("concrete", r, C + 0.9, true);                                   // its floor
    mullions("frame", r, C + 0.9, EAVE, 4.0, 0.35);
    bands("frame", r, [C + 0.9, 19, EAVE], 0.5);
    // b0 is the north side (v points south): the high edge
    const P3 = (a, b, y) => { const [x, z] = B.P(a, b); return [x, y, z]; };
    const n0 = [P3(B.a0, B.b0, EAVE), P3(B.a1, B.b0, EAVE)], hi = [P3(B.a0, B.b0, RIDGE), P3(B.a1, B.b0, RIDGE)], lo = [P3(B.a0, B.b1, EAVE), P3(B.a1, B.b1, EAVE)];
    quad("glassLight", hi[0], lo[0], lo[1], hi[1]);                      // the sloping glass roof
    quad("glassLight", n0[0], hi[0], hi[1], n0[1]);                      // the north wall's upper part
    tri("glassLight", n0[0], lo[0], hi[0]); tri("glassLight", lo[1], n0[1], hi[1]);   // the ends
    bar("frame", hi[0], hi[1], 0.8);
    for (let a = B.a0; a <= B.a1 + 0.1; a += (B.a1 - B.a0) / Math.round((B.a1 - B.a0) / 9)) {
      bar("frame", P3(a, B.b0, RIDGE), P3(a, B.b1, EAVE), 0.4); bar("frame", P3(a, B.b0, EAVE), P3(a, B.b0, RIDGE), 0.35);
    }
    // its lower walls down to the ground, except over the tracks and the platform
    // (only with base: in the film they stood across the CrossTowner's McCormick Place station, v13 at 1:27)
    if (base) walls(r, 0, C, (i, ax, az, bx, bz) => (nearTracks((ax + bx) / 2, (az + bz) / 2) || inside((ax + bx) / 2, (az + bz) / 2, D.north) || inside((ax + bx) / 2, (az + bz) / 2, D.south) ? null : "concrete"));
  }
  if (concourse) {
    for (const r of [D.skyBridge, D.skyBridgeEast]) {
      prism(r, 5.5, 9.6, "glassLight", "frame", "concrete");
      bands("frame", r, [5.5, 9.6], 0.5);
    }
  }

  // ---- one mesh per material, shifted to the origin ----
  for (const k of Object.keys(M)) {
    const p = M[k].pos;
    if (!p.length) continue;
    for (let i = 0; i < p.length; i += 3) { p[i] += ox; p[i + 2] += oz; }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(p, 3));
    geo.computeVertexNormals();
    const mesh = new THREE.Mesh(geo, M[k].m);
    mesh.name = `mccormick-place-${k}`;
    group.add(mesh);
  }
  return group;
}
