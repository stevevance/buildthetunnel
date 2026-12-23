"""
The site plan round Advocate Trinity Hospital, traced by hand in metres, cut into pieces that don't overlap, and written
as the SITE block of advocate-south-works-hospital.js. Run: python3 site-plan.py <module.js> (needs shapely and numpy).

Frame: the building frame of the module: u east along the building's north wall from the west wing's west wall, w south
from the lobby's north wall. Every number was read off the March 2026 Plan Commission drawings (the sources and the
scale are in the module's header); the drawings themselves aren't here.
"""
import json, math, re, sys
import numpy as np
from shapely.geometry import Polygon, LineString, Point, box, MultiPolygon
from shapely.ops import unary_union

# ---- shapes: a corner is [u, w] or [u, w, radius] ----
def ring(pts, r=0.0):
    out, n = [], len(pts)
    for i in range(n):
        p = np.array(pts[i][:2], float); rad = pts[i][2] if len(pts[i]) > 2 else r
        a, b = np.array(pts[i - 1][:2], float), np.array(pts[(i + 1) % n][:2], float)
        da, db = a - p, b - p; la, lb = np.linalg.norm(da), np.linalg.norm(db); da, db = da / la, db / lb
        ang = math.acos(max(-1, min(1, float(da @ db))))
        if rad <= 0 or ang > math.pi - .05: out.append(p); continue
        t = min(rad / math.tan(ang / 2), la * .49, lb * .49); rad = t * math.tan(ang / 2)
        c = p + (da + db) / np.linalg.norm(da + db) * (rad / math.sin(ang / 2)); s, e = p + da * t, p + db * t
        a0 = math.atan2(*(s - c)[::-1]); d = (math.atan2(*(e - c)[::-1]) - a0 + math.pi) % (2 * math.pi) - math.pi
        k = max(2, int(abs(d) / math.radians(11)))
        out += [c + rad * np.array([math.cos(a0 + d * j / k), math.sin(a0 + d * j / k)]) for j in range(k + 1)]
    return Polygon(out).buffer(0)
def curve(pts, step=2.5, closed=False):
    P = [np.array(p, float) for p in pts]; n = len(P); out = []
    g = (lambda i: P[i % n]) if closed else (lambda i: P[max(0, min(n - 1, i))])
    for i in range(n if closed else n - 1):
        a, b, c, d = g(i - 1), g(i), g(i + 1), g(i + 2); k = max(1, int(np.linalg.norm(c - b) / step))
        for j in range(k):
            t = j / k; out.append(.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t ** 3))
    if not closed: out.append(P[-1])
    return out
blob = lambda pts: Polygon(curve(pts, 1.5, True)).buffer(0)
path = lambda pts, wd=1.8, cv=True: LineString(curve(pts) if cv else pts).buffer(wd / 2, cap_style=2, join_style=1, quad_segs=5)
U = lambda *a: unary_union([x for y in a for x in (y if isinstance(y, list) else [y])])

# ---- the ring road: outer and inner curb lines ----
OUT_NW = [[-65.4, -28.6], [-88, -28.4], [-95, -26.7], [-103, -21.8], [-108.4, -14.5], [-110.5, -5]]
OUT_SW = [[-110.5, 60], [-109.8, 72], [-108, 85], [-104.4, 94.5], [-99, 102], [-92, 107.6], [-84.5, 110.4], [-78, 110.9]]
OUT_E = [[150, -28.3], [157, -25], [167.3, -16.6], [180, -5.5], [190, 4.2], [199.5, 13.6], [210, 27.3], [221, 42.6], [229, 56.8], [234.3, 68.6], [236, 79.5], [234.6, 87.5], [230, 97], [221.8, 105.6], [213, 110], [204, 111.3]]
road_out = Polygon(curve(OUT_NW) + [[-110.5, 33], [-113.5, 37.5], [-113.5, 52.5], [-110.5, 57]] + curve(OUT_SW) + [[170, 111], [189, 111.3]] + curve(OUT_E)[::-1]).buffer(0)
IN_E = [[136, -17.9], [143, -17.6], [150, -16.4], [160, -11.6], [170, -4.2], [178, 3], [184.5, 9.3], [192.5, 18.6], [198, 24], [205, 33], [213, 45.5], [220.4, 58.5], [225.2, 70], [227.6, 80], [226.4, 89.5], [221.5, 97.3], [214.5, 101.9], [205.5, 103.6]]
IN_SW = [[-79, 103.6], [-87, 102], [-94, 97.3], [-98.6, 90.5], [-100, 83]]
IN_NW = [[-100, -.5], [-98.6, -7.5], [-94.7, -13.2], [-89, -16.8], [-83, -17.9]]
block = Polygon(curve(IN_NW) + curve(IN_E) + curve(IN_SW)).buffer(0)
road = road_out.difference(block)
# the main drive, its median, and the south-east access to 81st St
DW = [[-46.2, -118], [-46.3, -106], [-47, -100], [-48.4, -95], [-50.8, -90], [-53.6, -85], [-56.5, -80], [-59, -75], [-61, -70], [-62.4, -65], [-64.4, -55], [-65.4, -45], [-65.4, -26]]
DE = [[-27.6, -110], [-27.8, -104], [-28.3, -100], [-29.3, -95], [-31.4, -90], [-34, -85], [-36.6, -80], [-39, -75], [-41.2, -70], [-43.2, -65], [-44.9, -60], [-46, -55], [-47.2, -45], [-47.4, -26]]
drive = Polygon(curve(DW) + curve(DE)[::-1]).buffer(0)
MW = [[-39.9, -108.6], [-40.4, -105], [-43, -95], [-47, -85.5], [-52.5, -75], [-56.8, -65], [-59.3, -55], [-60.2, -45], [-60.2, -33.2]]
ME = [[-37.9, -108], [-38, -105], [-39.9, -95], [-43.7, -85], [-49.2, -75], [-53.5, -65], [-56, -55], [-57.3, -45], [-57.3, -33.2]]
median = Polygon(curve(MW) + curve(ME)[::-1]).buffer(-.9).buffer(.9, quad_segs=5)
se_lawn = ring([[178.3, 111.3, 10], [178.3, 149.9, 13], [237.7, 149.9], [252, 145.5, 6], [258.6, 141, 4], [258.6, 120], [240, 100], [215, 112]])
leg = ring([[158, 108], [158, 111], [170, 111, 10], [170, 163.8], [264.5, 163.8], [264.5, 143], [258, 143], [250, 146], [230, 150], [189, 150], [189, 108]]).difference(se_lawn)

# ---- the lots ----
LOT = {
  "A": ring([[-13.3, -93.3], [12.4, -84.6], [10.9, -78.9, 1.4], [13.7, -78.4, 1.4], [15.2, -83.6], [74.2, -62.5], [72.5, -56.9, 1.4], [75.3, -56.2, 1.4], [77, -61.4], [100, -53.4], [98.4, -48, 1.2], [117.9, -48], [117.9, -40.7], [116.3, -40.5], [116.3, -35.3], [83.6, -35.3], [83.6, -40.9, 1.7], [80, -40.9, 3], [80, -28], [73, -28], [73, -40.9, 3], [69.3, -40.9, 1.7], [69.3, -35], [3.9, -35], [3.9, -40.9, 1.7], [.3, -40.9, 3], [.3, -28], [-7, -28], [-7, -40.9, 3], [-10.3, -40.9, 1.7], [-10.3, -35], [-29.3, -35], [-29.3, -41.5, 2.5], [-38, -45], [-22.5, -88.7], [-18, -87, 2.5], [-14.7, -89, 2]]),
  "B": ring([[-87.8, -10.8], [-60.3, -10.8], [-60.3, -5.3, 1], [-57.5, -5.3, 1], [-57.5, -10.8], [-27.5, -10.8], [-27.5, -3.3], [-21.2, -3.3], [-21.2, 55.7], [-36, 55.7], [-36, 61], [-52.2, 61], [-52.2, 55.7, 1.4], [-57.7, 55.7, 4], [-57.7, 64.5], [-51, 64.5], [-51, 86.3], [-56.7, 86.3], [-56.7, 104.5], [-65, 104.5], [-65, 89.5, 1.2], [-70.3, 89.5], [-70.3, 95], [-86.8, 95], [-86.8, 86.3], [-94, 86.3], [-94, 64.7], [-86.8, 64.7], [-86.8, 58.6], [-67.5, 58.6], [-67.5, 64, 1.2], [-64.7, 63, 2.5], [-64.7, 55.7, 4.5], [-101, 55.7], [-101, 51], [-88.5, 51, 3], [-88.5, 45.8, 1.2], [-94, 45.8], [-94, 32.3], [-88.5, 32.3, 1.2], [-88.5, 27.8, 3], [-101, 27.8], [-101, 23], [-88.5, 23, 3], [-88.5, 18.3, 1.2], [-94, 18.3], [-94, -3.3], [-87.8, -3.3]]),
  "D": ring([[110.2, -19], [117.7, -19], [117.7, 12.3, 5], [124.5, 12.3, 1.5], [128, 6.5], [175.2, 6.5], [172.3, 12, 1], [181.7, 12], [186.5, 8], [195.5, 18], [191, 18.7], [172.3, 18.7, 1], [175.2, 24.3], [140.5, 24.3], [137.3, 18.7, 1.5], [110.2, 18.7, 9]]),
  "E": ring([[105.9, 30.2], [143.6, 30.2, 10], [143.6, 104.5], [136.2, 104.5], [136.2, 86.2, 6], [127, 86.2, 10], [119, 82.3, 8], [109.2, 73.5, 8], [105.9, 65, 8]]),
  "F": ring([[53.5, 104.5], [53.5, 75.3], [99.7, 75.3], [99.7, 104.5], [92.7, 104.5], [92.7, 87.9, 3.5], [88.9, 87.9, 1.5], [88.9, 93.5], [64.3, 93.5], [64.3, 87.9, 1.5], [60.6, 87.9, 3.5], [60.6, 104.5]]),
}
isl = lambda a, b, c, d, r: ring([[a, b, r[0]], [c, b, r[1]], [c, d, r[2]], [a, d, r[3]]])
ISLANDS = [
  ring([[-16.2, -66, 2.2], [-12.4, -66, .8], [-12.4, -71.6], [6.6, -71.6], [6.6, -66, .8], [14.2, -66, 3], [14.2, -70.7, 2.5], [-7, -78.2, 4], [-13.4, -78.2, 6]]),
  ring([[-17.7, -47.8, .9], [-17.7, -59.2, .9], [-19.6, -59.2, .9], [-22.9, -50, 2], [-21.7, -47.8, 1.6]]),
  isl(6.5, -59.2, 9.7, -47.8, [1.5] * 4),
  ring([[44.6, -53.4], [44.6, -59.2, 1.2], [46.3, -59.2, 1], [63.8, -53, 2.6], [65.2, -48, 2.8], [58.4, -48, 1], [58.4, -53.4]]),
  isl(-81.6, 71.2, -78.3, 82.6, [3, .4, .4, 3]), isl(-67.8, 71.2, -64.6, 82.6, [.4, 3, 3, .4]),
] + [isl(c - 5.8, a, c + 5.8, a + 3.3, r) for c in (-75.8, -57.6, -39.3) for a, r in ((1.6, [2.6, 2.6, .4, .4]), (23.6, [1] * 4), (45.6, [.4, .4, 2.6, 2.6]))]
e_island = ring([[113.9, 45.2], [114.4, 42.5], [119, 38.8, 5], [131.5, 38.8, 5], [136.2, 45.3], [130.3, 45.3], [130.3, 61.5], [136.2, 61.5, 1.4], [136.2, 64.3, 1.4], [128.5, 64.3], [128.5, 73.3], [136.4, 73.3, 1.5], [136.4, 78.7, 2.5], [128, 78.7, 5], [117, 70, 3], [113.9, 65]])
walk_island = isl(36.5, -59.2, 39.5, -47.8, [.6] * 4)
yard = ring([[-44.2, 104.5], [-44.2, 61, 18], [0, 61], [0, 51], [25.4, 51], [25.4, 83.2], [.5, 83.2, 2], [.5, 104.5]])
u_island = ring([[-37, 103.6], [-37, 85.5, 7], [-29.5, 85.5], [-29.5, 94], [-21.7, 94], [-21.7, 85.5], [-14.3, 85.5, 7], [-14.3, 103.6]])
court = ring([[-11.5, -19.5], [-9.3, -14.5], [-6.6, -9.3], [-3.2, -5.8], [1, -4.1], [6, -3.5], [30, -3.5], [31.5, -6.2], [74, -6.4], [76.6, -11, 3], [80.2, -19.5]])
dropisl = isl(4, -17.7, 67.6, -13, [.8, 2.2, 2.4, 3.2])

lots = U(list(LOT.values()))
asphalt0 = U(road, drive, leg, lots, yard)
greens0 = U([median, dropisl, u_island, e_island, walk_island] + ISLANDS)
asphalt0 = asphalt0.difference(greens0)
# curb returns, 4 m (3 m at Lot A and 2 m at Lot B, whose green strips are narrower), where the entries meet the ring road
ENTRY = [(-71, -37, -40, -26), (106, -20, 122, -13), (-69, 99.5, -10, 105), (-13.5, 99, 5, 105), (49, 99, 65, 105), (88, 99, 104, 105), (132, 99, 149, 105), (-54, -119, -42, -108)]
closed = asphalt0.buffer(4, quad_segs=8).buffer(-4, quad_segs=8)
court = court.difference(U(dropisl, road)).buffer(0)
tight = asphalt0.buffer(3, quad_segs=8).buffer(-3, quad_segs=8).intersection(U(box(-10.5, -31.5, 3.8, -26), box(69.5, -31.5, 83.5, -26)))
tight = U(tight, asphalt0.buffer(2, quad_segs=8).buffer(-2, quad_segs=8).intersection(U(box(-101, 20.5, -98, 30.3), box(-101, 48.5, -98, 58.3))))
asphalt = U(asphalt0, tight, closed.intersection(U([box(*e) for e in ENTRY]))).difference(U(court)).buffer(.02).buffer(-.02)

# ---- walks (centre lines) ----
N_WALK = [[-51, -116.9], [-106, -137], [-136.2, -151.6], [-181, -168], [-193, -172.9], [-216.7, -181.5]]
E_WALK = [[-22.6, -106.5], [-19.2, -105.3], [61.3, -75.6], [124.5, -53], [144.9, -44], [157.2, -37.2], [171.7, -27.8], [186.9, -16], [198.5, -5.3], [208.8, 5.9], [217.9, 17], [229.4, 33.8], [237.7, 49.2], [244.8, 65], [251, 82], [254.2, 93.9], [257.8, 111.2], [259.2, 125.1], [259.8, 141.5]]
W_WALK = [[-225.6, 112.9], [-226.7, -34.4], [-227.6, -160], [-223, -172], [-216.7, -181.5]]
WALKS = [
  path(N_WALK, 2, False), path(E_WALK, 2, False), path(W_WALK, 1.7, False), path([[-51, -116.9], [-46.2, -115.2]], 2, False),
  path([[-20.5, -106], [-20.8, -101], [-24.3, -96.3], [-28.4, -90], [-31.5, -84.3], [-36, -75], [-39.5, -67], [-42.4, -58.5], [-44.2, -50], [-44.9, -42], [-44.3, -35.5], [-41, -31.7], [-35, -31.2]]),
  path([[-35.2, -31.2], [148, -31.2]], 1.8, False), path([[147.8, -31.2], [150, -32.4], [152, -36.3], [154.3, -39]], 1.8),
  path([[-51.4, -117], [-51.2, -105], [-52.6, -97.5], [-55.3, -90], [-59.2, -82], [-62.7, -74], [-65.3, -65], [-67.2, -55], [-68, -45], [-68.4, -37.5], [-70.5, -32.8], [-76, -31.3], [-88, -31.2], [-97.5, -28.4], [-106, -21], [-111.2, -13], [-113, -4]]),
  path([[-113, -5], [-113, 34]], 1.7, False),
  path([[-193, -159], [-186, -156.4], [-180.2, -152], [-176.3, -144], [-171.2, -131], [-165.3, -121], [-157.5, -112.3], [-149, -107], [-139, -101], [-129, -95], [-121, -88.3], [-116.4, -80], [-114.7, -70], [-114.3, -55], [-114.2, -40], [-114.1, -24], [-113, -8]], 1.8),
  path([[-114.3, -48], [-110.6, -41.3], [-103.5, -34.8], [-96, -31.7], [-88, -31.2]], 1.8),
  # round Lot B, inside the ring road
  path([[-10.5, -15.2], [-83, -15.2], [-88.6, -14.2], [-93.7, -10.6], [-96.6, -5.4], [-97.4, 0]], 1.8), path([[-97.4, -.2], [-97.4, 83]], 1.8, False),
  path([[-97.4, 82.8], [-96, 90], [-91.8, 95.8], [-86, 99.7], [-79, 101.2], [-65, 101.2]], 1.8), path([[-66, 101.2], [136.5, 101.2]], 1.8, False),
  path([[-20.2, -15.2], [-20.2, 56.6], [-34.8, 56.6], [-34.8, 62.2], [-53.4, 62.2], [-53.4, 56.5]], 1.7, False), path([[-97.4, 56.6], [-68, 56.6]], 1.6, False),
  path([[-58.9, -15.2], [-58.9, -5.3]], 2.8, False), path([[-20.2, 32.8], [0, 32.8]], 1.8, False), path([[-20.2, 14.9], [-11, 14.9]], 1.4, False),
  path([[-20.2, -3.3], [-14, -3], [-8, -2], [-2, -.9], [8, -.6]], 1.4),
  box(-20.6, 26, -21.2, 26.1), isl(-26.8, 24, -21, 26.8, [.4] * 4),
  # the walk from the street through Lot A to the main entrance
  Polygon([[40.4, -83.4], [43.2, -82.4], [39.6, -70.4], [36.4, -70.8]]), box(36.5, -35.2, 39.5, -28.4), walk_island, box(36.5, -17.8, 39.5, -12.9),
  # emergency: Lot D and the walk south of it to the pond
  path([[117.5, 5.2], [177, 5.2], [180, 6.2], [183.3, 9.5]], 1.8),
  path([[107.6, 14], [109.5, 20.5], [113.6, 24.8], [119, 26.4], [125, 25.9], [130.5, 24.6], [136.5, 25.6], [142, 29.4], [147, 34], [149.4, 38.5], [149.4, 45]], 1.9), path([[149.4, 44.5], [149.4, 101]], 1.9, False),
  path([[143.6, 101.2], [159, 101.2], [167, 99.3], [175, 96], [182.5, 94.9], [190, 96], [198, 99.8], [206, 101.1], [213, 99.6], [219.4, 95.4], [223.8, 88.6], [225, 80], [222.8, 70.8], [218, 59.8], [210.8, 47], [203, 35], [196, 26], [190.6, 20.4]], 1.8),
  path([[149.4, 36], [153, 32.2], [157, 30.2], [161, 29.6], [166, 30.8], [171, 31.2], [175, 30.4], [178, 32.8], [178.7, 36], [177.5, 39.6], [180, 41.6], [184, 42.3], [186.9, 44.6], [187.8, 49], [189.6, 53.4], [194.5, 56.2], [200, 56.2], [204.8, 52.6], [206.8, 46.8], [205.4, 40]], 1.6),
  path([[175, 30.4], [180, 28.4], [184.5, 25], [189, 23.2], [193, 24]], 1.6), path([[149.4, 46], [155, 47.2], [160, 46.2], [163.2, 43], [165.7, 39.6], [170, 37.8], [174.5, 38.4], [177.5, 39.6]], 1.6),
  # Lot F and the south doors
  path([[52, 74.2], [103, 74.2], [103, 101]], 1.7, False), path([[50.6, 64], [50.6, 101]], 1.7, False), path([[42, 79.6], [50.6, 79.6]], 2, False),
  path([[72.7, 64], [72.7, 74]], 2.2, False), path([[97.7, 64], [97.7, 74]], 2.2, False), box(51.4, 64, 54.4, 74),
  # Lot E and the ambulance canopy
  path([[114.2, 45.9], [129.4, 45.9], [129.4, 64], [127.4, 64], [127.4, 69]], 1.5, False), path([[114, 67], [127.4, 67]], 1.5, False),
  path([[236.2, 65.3], [244.5, 62]], 2, False),
]
nw_plaza = Polygon([[-220.6, -176.6], [-191.3, -167], [-193.2, -157.6], [-198, -157.8], [-223.4, -167.8]]).buffer(-1).buffer(1)
nw_link = Polygon([[-208, -178.7], [-201.5, -176.3], [-199.8, -169.3], [-206.2, -171.4]])
nw_bed = Polygon([[-217, -172.2], [-196.3, -165.2], [-197.4, -160.8], [-218.3, -167.6]])
garden = Polygon([[-154.2, 35], [-111, 35], [-111, 57.8], [-121, 58.8], [-134, 57.2], [-147, 54.2], [-154.2, 47.5]])
garden_green = U(Polygon([[-154, 35.2], [-124.5, 35.2], [-124.5, 43]]), box(-123.2, 36, -116.8, 55))
plaza = U(ring([[29.5, -3.6], [31.5, -6.2], [74, -6.4], [76, -3.9], [90, -4.6], [90, -3.6], [105.8, -3.6], [105.8, 0], [30, 0]]), Polygon([[-6, -4.2], [30, -3.5], [30, -1.4], [-9, -2.2]]), box(28.5, -3.6, 35.8, 9.7), path([[74.5, -6], [78, -11.5], [82, -15.2], [92, -15.5]], 2))
ed_plaza = Polygon([[105.8, -3], [110.2, -3], [110.2, 10.5], [111.5, 14.5], [109, 19], [105.8, 14]])
terrace = U(box(-11.6, 4.6, 0, 15.9), box(-.1, 4.6, 7, 9.7))
bikes = box(-12.5, 27.2, -2.4, 31.9)
pads = U(blob([[164.8, 40.5], [168, 38.8], [174, 39.6], [174.6, 41.6], [171.5, 44.6], [166, 44.6]]), blob([[190.5, 54.3], [196.5, 50.4], [205.8, 48.8], [204, 53], [199, 55.8], [193, 56.2]]))

# ---- planting ----
water = blob([[158.5, 51.5], [164, 48.8], [172, 50], [178.5, 56], [183, 61], [189, 62.6], [197.5, 60], [205.5, 59.6], [209, 62.5], [211, 69.5], [216.5, 75], [218, 80.5], [215, 87], [207, 91.5], [198.5, 92], [190, 88.6], [181, 87], [172.5, 88.5], [165, 91.5], [160, 88.5], [157.6, 80], [157.6, 63]])
shore = water.buffer(2.2)
meadow = blob([[153.5, 34.5], [157.5, 31.4], [161.5, 30.8], [167, 32.2], [172, 32.3], [175.5, 31.8], [177.2, 34], [176.8, 38], [170.5, 36.6], [165, 38.2], [161.3, 43.2], [156.5, 45.6], [153, 43]])
woods = blob([[-226, 112], [-226, 60], [-226, 0], [-226, -80], [-226, -148], [-215, -150], [-206, -149], [-199, -140], [-192, -130], [-187, -115], [-184.5, -100], [-185, -80], [-187, -60], [-189, -30], [-191, 0], [-188, 25], [-188.5, 60], [-190, 90], [-189, 112]]).intersection(box(-227, -152, -180, 112.8))
beds = U(dropisl, ring([[80.4, -14], [84, -16.8], [103.5, -17], [109.6, -12, 3], [109.6, -5], [92, -5.2], [80.4, -7]]), Polygon([[-11, -1.4], [28.5, .4], [28.5, 9.7], [7, 9.7], [7, 4.6], [-11.6, 4.6]]), box(76, -3.6, 104, 0), nw_bed, garden_green, meadow, shore, woods,
  *[Polygon([[a, b], [c, d], [c - 1.1, d + 3.4], [a - 1.1, b + 3.4]]) for a, b, c, d in ((5, -94.9, 34, -84.4), (43.5, -80.5, 60, -74.4), (81, -67, 96, -61.7))])

# ---- cut into pieces ----
nb = Polygon(W_WALK[:2] + W_WALK[2:] + N_WALK[::-1][1:] + [[-46, -115], [-24, -107]] + E_WALK + [[258.6, 143], [237.7, 149.9], [200, 149.9], [200, 112.9]]).buffer(0)
site = U(nb, se_lawn)
building = U(box(0, 9.7, 35.7, 50.4), box(35.7, 0, 105.8, 64), Polygon([[25.5, 50], [36.2, 50], [36.2, 63.5], [42, 63.5], [42, 85.9], [25.5, 85.9]]))
asphalt = asphalt.difference(building); hard = asphalt
court = court.difference(U(building, asphalt))
paved = U(asphalt, court)
curb = paved.buffer(.3, quad_segs=6, join_style=1).difference(paved).intersection(U(site, paved.buffer(.3).intersection(site.buffer(.5)))).difference(building)
taken = U(paved, curb, building)
parts = {"asphalt": asphalt, "court": court, "curb": curb}
def take(name, g):
    global taken
    g = g.difference(taken).buffer(-.03).buffer(.03, join_style=2); parts[name] = g; taken = U(taken, g)
take("water", water); take("terrace", terrace.union(pads)); take("bikes", bikes)
walk_all = U(WALKS + [plaza, ed_plaza, U(nw_plaza, nw_link).difference(nw_bed), garden.difference(garden_green)]).intersection(site.buffer(1.1))
take("walk", walk_all); take("bed", beds.intersection(site)); take("lawn", site)

# the lots' ground, for the option that leaves the parking out: the lot shapes with their islands, inside the ring road
lot_zone = U(LOT["A"], *ISLANDS, walk_island, U(LOT["B"], LOT["F"]).buffer(.0)).difference(road).intersection(U(box(-50, -100, 125, -30), box(-100, -20, -20, 103.4), box(45, 70, 105, 103.4)))

def rings(g):
    out = []
    for p in (g.geoms if hasattr(g, "geoms") else [g]):
        if p.geom_type != "Polygon" or p.area < .15: continue
        p = p.simplify(.05).buffer(0)
        for q in (p.geoms if isinstance(p, MultiPolygon) else [p]):
            if q.area < .15: continue
            out.append([[round(v * 100) for c in list(r.coords)[:-1] for v in c] for r in [q.exterior] + [i for i in q.interiors if Polygon(i).area > .05]])
    return out
data = {}
for k, g in parts.items():
    a, b = g.difference(lot_zone.buffer(.3) if k in ("curb",) else lot_zone), g.intersection(lot_zone.buffer(.3) if k in ("curb",) else lot_zone)
    data[k] = rings(a)
    if k in ("asphalt", "curb", "walk", "lawn", "bed") and not b.is_empty: data[k + "Lot"] = rings(b)
data["lotLawn"] = rings(U(lot_zone, parts["curb"].intersection(lot_zone.buffer(.3))).difference(building))
mid = lambda a, b: [((np.array(p) + np.array(b.interpolate(b.project(Point(p))).coords[0])) / 2).round(2).tolist() for p in a]
data["centre"] = [mid(curve(OUT_E, 4)[1:], LineString(curve(IN_E))), mid(curve(OUT_SW, 4), LineString(curve(IN_SW) + [[-100, 57]]))]
data["outline"] = [[round(float(v), 1) for v in c] for c in U(*parts.values(), building).buffer(1.5).buffer(-1).simplify(.4).exterior.coords[:-1]]
js = "const SITE = {\n" + "".join(f"  {k}: {json.dumps(v, separators=(',', ':'))},\n" for k, v in data.items()) + "};\n"
mod = open(sys.argv[1]).read()
mod = re.sub(r"(// <SITE>[^\n]*\n).*?(// </SITE>)", lambda m: m.group(1) + js + m.group(2), mod, flags=re.S)
open(sys.argv[1], "w").write(mod)
for k, g in parts.items(): print(k, round(g.area), len(data[k]))
print("bytes", len(js), "bounds", U(*parts.values()).bounds)

# no trunk may stand on paving
body = mod.split("const TREES = {")[1].split("// Shrub masses")[0]
for k in ("site", "lots"):
    nums = [float(v) for v in re.findall(r"-?\d+(?:\.\d+)?", re.sub(r"//.*", "", re.search(k + r": \[(.*?)(?:\n  \],|\.\.\.)", body, re.S)[1]))]
    for u, w in zip(nums[::2], nums[1::2]):
        for name in ("asphalt", "court", "walk", "curb", "water"):
            if parts[name].distance(Point(u, w)) < .25: print("tree on", name, u, w)
