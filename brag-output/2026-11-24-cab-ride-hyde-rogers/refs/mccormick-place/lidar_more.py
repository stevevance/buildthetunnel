#!/usr/bin/env python3
# Mast tops (DSM peaks) over the halls and cross-sections, in local metres round (-87.6155, 41.8524), heights over 181.1 m
# NAVD88 (the streets' median ground). python3 -I lidar_more.py
import json, os, math, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from lidar_grid import grab, ij, NX, NY
HERE = os.path.dirname(os.path.abspath(__file__))
C = (-87.6155, 41.8524); KX = 111320 * math.cos(math.radians(C[1])); KZ = 111070; G = 181.1
dsm, dtm = grab("IL_Cook_DSM_2022"), grab("IL_Cook_DTM_2022")
def at(grid, x, z):           # v2: against the extent the server returned (lidar_grid.ij), not the requested bbox
    lon, lat = C[0] + x / KX, C[1] - z / KZ
    fi, fj = ij("IL_Cook_DSM_2022", lon, lat); i, j = int(fi), int(fj)
    return grid[j * NX + i] - G if 0 <= i < NX and 0 <= j < NY else float("nan")
osm = json.load(open(os.path.join(HERE, "osm-local.json")))
def inside(x, y, ring):
    hit = False; j = len(ring) - 1
    for i in range(len(ring)):
        (ax, ay), (bx, by) = ring[i], ring[j]
        if (ay > y) != (by > y) and x < (bx - ax) * (y - ay) / (by - ay) + ax: hit = not hit
        j = i
    return hit
for name, thr in (("north", 31.0), ("south", 35.0), ("west", 33.0), ("lakeside", 29.6), ("grand-concourse", 39.0)):
    ring = osm["polys"][name]["ring"]; xs = [p[0] for p in ring]; zs = [p[1] for p in ring]
    pk = []
    for z in range(int(min(zs)), int(max(zs))):
        for x in range(int(min(xs)), int(max(xs))):
            v = at(dsm, x, z)
            if v > thr and inside(x, z, ring): pk.append((x, z, v))
    cl = []
    for x, z, v in sorted(pk, key=lambda p: -p[2]):
        for c in cl:
            if math.hypot(c[0] - x, c[1] - z) < 6: c[3] += 1; break
        else: cl.append([x, z, v, 1])
    print(name, "peaks >", thr, ":", " ".join("(%d,%d %.1f n%d)" % tuple(c) for c in sorted(cl, key=lambda c: (c[1], c[0])) if c[3] >= 2))
def section(label, a, b, step=4):
    L = math.hypot(b[0] - a[0], b[1] - a[1]); n = int(L / step)
    s = []
    for k in range(n + 1):
        x, z = a[0] + (b[0] - a[0]) * k / n, a[1] + (b[1] - a[1]) * k / n
        s.append("%d:%.0f/%.0f" % (k * step, at(dsm, x, z), at(dtm, x, z)))
    print(label, " ".join(s))
# axes of each hall from its outline's longest edge
for name in ("north", "south", "west", "lakeside", "grand-concourse"):
    ring = osm["polys"][name]["ring"]
    best = max(((math.hypot(q[0] - p[0], q[1] - p[1]), p, q) for p, q in zip(ring, ring[1:])))
    ang = math.degrees(math.atan2(best[2][1] - best[1][1], best[2][0] - best[1][0]))
    xs = [p[0] for p in ring]; zs = [p[1] for p in ring]
    print(name, "longest edge %.0f m at %.1f deg (x east, z south)" % (best[0], ang), "bbox x %.0f..%.0f z %.0f..%.0f" % (min(xs), max(xs), min(zs), max(zs)), "vertices", len(ring))
for r in osm["rails"]:
    if r["tunnel"]: print("rail", r["id"], r["name"], r["tunnel"], r["line"][0], r["line"][-1], len(r["line"]))
pl = osm["polys"]["platform"]["ring"]; print("platform", pl)
if len(sys.argv) > 1 and sys.argv[1] == "southwest":
    ring = osm["polys"]["south"]["ring"]
    print("south ring", [(round(p[0]), round(p[1])) for p in ring][::3])
    for z in range(70, 460, 20):
        print("z%3d" % z, " ".join("%2.0f" % at(dsm, x, z) for x in range(-235, -120, 5)))
    sys.exit()
if len(sys.argv) > 1 and sys.argv[1] == "northframe":
    # the North hall's own frame from its mast rows: u along (52, 131), v across
    L = math.hypot(52, 131); du = (52 / L, 131 / L); dv = (du[1], -du[0])
    P = lambda u, v: (u * du[0] + v * dv[0], u * du[1] + v * dv[1])
    for u in (-200, -170, -150, -135, -110, -50, 0, 25, 40, 60, 80, 100, 120):
        print("u%4d" % u, " ".join("%2.0f" % at(dsm, *P(u, v)) for v in range(-140, 81, 6)))
    print("v axis -140..80 step 6")
    for v in (-35, 10):
        print("v%4d" % v, " ".join("%2.0f" % at(dsm, *P(u, v)) for u in range(-260, 141, 8)))
    sys.exit()
section("lakeside W-E z=-30", (230, -120), (430, -10))
section("north across", (-140, -130), (40, -190))
section("south N-S x=-40", (-40, 10), (-40, 300))
section("south W-E z=150", (-160, 150), (170, 150))
section("west N-S x=-430", (-430, -60), (-430, 330))
section("west W-E z=200", (-520, 200), (-280, 200))
