#!/usr/bin/env python3
# v2 re-measurement of everything v1 took from the LiDAR grid, now read against the extent the server returned
# (lidar_grid.ij). Local metres round MCCORMICK_PLACE_CENTRE (-87.6155, 41.8524), heights over 181.1 m NAVD88.
# For each feature: the pixels inside an outline whose DSM falls in a height window, their extents in a frame
# (2nd/98th percentiles), and a line fit. `python3 -I measure_v2.py [samples]`; `samples` adds direct getSamples checks.
import json, os, math, re, sys, urllib.request, urllib.parse
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from lidar_grid import grab, extent, NX, NY
HERE = os.path.dirname(os.path.abspath(__file__))
C = (-87.6155, 41.8524); KX = 111320 * math.cos(math.radians(C[1])); KZ = 111070; G = 181.1; FT = 0.3048006096
dsm = grab("IL_Cook_DSM_2022"); e = extent("IL_Cook_DSM_2022")
dlon, dlat = (e["xmax"] - e["xmin"]) / NX, (e["ymax"] - e["ymin"]) / NY
js = open(os.path.join(HERE, "..", "..", "..", "brag-output", "2026-11-24-cab-ride-hyde-rogers", "model-library", "mccormick-place", "mccormick-place.js")).read()
def ring(name):
    m = re.search(r"\b" + name + r": \[([-0-9.,]+)\]", js); a = [float(v) for v in m.group(1).split(",")]
    return list(zip(a[0::2], a[1::2]))
def inside(x, y, r):
    hit = False; j = len(r) - 1
    for i in range(len(r)):
        (ax, ay), (bx, by) = r[i], r[j]
        if (ay > y) != (by > y) and x < (bx - ax) * (y - ay) / (by - ay) + ax: hit = not hit
        j = i
    return hit
def pixels(r, lo, hi):
    xs = [p[0] for p in r]; zs = [p[1] for p in r]; out = []
    lon0, lon1 = C[0] + min(xs) / KX, C[0] + max(xs) / KX; lat1, lat0 = C[1] - min(zs) / KZ, C[1] - max(zs) / KZ
    i0, i1 = int((lon0 - e["xmin"]) / dlon), int((lon1 - e["xmin"]) / dlon) + 1
    j0, j1 = int((e["ymax"] - lat1) / dlat), int((e["ymax"] - lat0) / dlat) + 1
    for j in range(max(0, j0), min(NY, j1)):
        for i in range(max(0, i0), min(NX, i1)):
            v = dsm[j * NX + i] - G
            if not lo <= v <= hi: continue
            x = (e["xmin"] + (i + 0.5) * dlon - C[0]) * KX; z = (C[1] - (e["ymax"] - (j + 0.5) * dlat)) * KZ
            if inside(x, z, r): out.append((x, z, v))
    return out
def pct(a, p): a = sorted(a); return a[min(len(a) - 1, max(0, int(p / 100 * len(a))))]
def frame_ext(label, px, u, c=(0, 0)):
    v = (u[1], -u[0]); A = [(x - c[0]) * u[0] + (z - c[1]) * u[1] for x, z, _ in px]; B = [(x - c[0]) * v[0] + (z - c[1]) * v[1] for x, z, _ in px]
    hs = [h for *_, h in px]
    print("%-28s n=%5d  u %7.1f..%7.1f  v %7.1f..%7.1f  h med %.1f p90 %.1f" % (label, len(px), pct(A, 2), pct(A, 98), pct(B, 2), pct(B, 98), pct(hs, 50), pct(hs, 90)))
def linefit(label, px):
    n = len(px); mx = sum(p[0] for p in px) / n; mz = sum(p[1] for p in px) / n
    sxx = sum((p[0] - mx) ** 2 for p in px); szz = sum((p[1] - mz) ** 2 for p in px); sxz = sum((p[0] - mx) * (p[1] - mz) for p in px)
    th = 0.5 * math.atan2(2 * sxz, sxx - szz); u = (math.cos(th), math.sin(th))
    print("%-28s centre (%.1f, %.1f) axis (%.3f, %.3f)" % (label, mx, mz, *u)); frame_ext("  in its frame", px, u, (mx, mz))
    return (mx, mz), u

if __name__ == "__main__":
    # North: the masts' frame (rows along u, from the coordinator's getSamples points)
    u = (51 / 182.3, 175 / 182.3)
    frame_ext("north hall 26-32", pixels(ring("north"), 26, 32), u)
    frame_ext("north wing 16-21.5", pixels(ring("north"), 16, 21.5), u)
    frame_ext("north strips 9-13", pixels(ring("north"), 9, 13), u)
    linefit("south band 32.5-36", pixels(ring("south"), 32.5, 36))
    sp = pixels(ring("south"), 36, 45); print("south >36:", [(round(x), round(z), round(h, 1)) for x, z, h in sp][::max(1, len(sp) // 12)])
    frame_ext("west hall 27-30", pixels(ring("westHall"), 27, 30), (0, -1))
    linefit("west spine 34-37.5 in hall", pixels(ring("westHall"), 34, 37.5))
    frame_ext("westNorth 30-32.5", pixels(ring("westNorth"), 30, 32.5), (0, -1))
    linefit("westNorth ridge 33-35", pixels(ring("westNorth"), 33, 35))
    linefit("west band 35.5-37 z>170", [p for p in pixels(ring("west"), 35.5, 37) if 170 < p[1] < 215])
    linefit("west penthouses 39-45", pixels(ring("west"), 39, 45))
    gl = ring("lakeGlass"); best = max(((math.hypot(q[0] - p[0], q[1] - p[1]), p, q) for p, q in zip(gl, gl[1:] + gl[:1])))
    ul = ((best[2][0] - best[1][0]) / best[0], (best[2][1] - best[1][1]) / best[0])
    fp = pixels(ring("lakeRoof"), 29.6, 34); mx = sum(p[0] for p in fp) / len(fp); mz = sum(p[1] for p in fp) / len(fp)
    print("lakeside glass axis", ul); frame_ext("fly tower 29.6-34 at (%.1f,%.1f)" % (mx, mz), fp, ul, (mx, mz))
    frame_ext("lakeside roof 27-29.5", pixels(ring("lakeRoof"), 27, 29.5), ul)
    cr = linefit("concourse ridge 38.5-40", pixels(ring("concourse"), 38.5, 40))
    linefit("concourse eaves 30-32.5", pixels(ring("concourse"), 30, 32.5))
    if len(sys.argv) > 1 and sys.argv[1] == "samples":
        pts = [tuple(map(float, s.split(","))) for s in sys.argv[2:]]
        g = {"points": [[C[0] + x / KX, C[1] - z / KZ] for x, z in pts], "spatialReference": {"wkid": 4326}}
        q = urllib.parse.urlencode(dict(geometry=json.dumps(g), geometryType="esriGeometryMultipoint", returnFirstValueOnly="true", f="json")).encode()
        r = json.load(urllib.request.urlopen("https://data.isgs.illinois.edu/arcgis/rest/services/Elevation/IL_Cook_DSM_2022/ImageServer/getSamples", q, timeout=120))
        for s in r.get("samples", []):
            k = s["locationId"]; print("getSamples (%.0f,%.0f) %.1f" % (*pts[k], float(s["value"]) * FT - G))
