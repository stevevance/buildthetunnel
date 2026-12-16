#!/usr/bin/env python3
"""Sample the 2022 Cook County DSM and DTM (ISGS) on a grid over a box in local metres about SHEDD_AQUARIUM_CENTRE.
usage: python3 -I lidar_box.py <out.csv> <x0> <x1> <z0> <z1> <step_m>   (x east, z south; heights in m NAVD88)"""
import json, math, sys, urllib.parse, urllib.request
C = (-87.6137, 41.8676)
K = 111320 * math.cos(math.radians(C[1]))
FT = 0.3048006096
BASE = "https://data.isgs.illinois.edu/arcgis/rest/services/Elevation/IL_Cook_%s_2022/ImageServer/getSamples"

def sample(kind, pts):
    out = []
    for i in range(0, len(pts), 80):
        chunk = pts[i:i + 80]
        geom = {"points": [[lon, lat] for lon, lat in chunk], "spatialReference": {"wkid": 4326}}
        data = urllib.parse.urlencode({"geometry": json.dumps(geom), "geometryType": "esriGeometryMultipoint",
                                       "returnFirstValueOnly": "true", "f": "json"}).encode()
        res = json.load(urllib.request.urlopen(urllib.request.Request(BASE % kind, data=data), timeout=60))
        vals = {s["locationId"]: s.get("value") for s in res["samples"]}
        out += [float(vals[j]) * FT if vals.get(j) not in (None, "NoData") else float("nan") for j in range(len(chunk))]
    return out

path, x0, x1, z0, z1, step = sys.argv[1], *map(float, sys.argv[2:7])
xs = [x0 + i * step for i in range(int((x1 - x0) / step) + 1)]
zs = [z0 + i * step for i in range(int((z1 - z0) / step) + 1)]
grid = [(x, z) for z in zs for x in xs]
pts = [(C[0] + x / K, C[1] - z / 111070) for x, z in grid]
dsm, dtm = sample("DSM", pts), sample("DTM", pts)
with open(path, "w") as f:
    f.write("x,z,dtm_m,dsm_m\n")
    for (x, z), a, b in zip(grid, dtm, dsm):
        f.write("%.1f,%.1f,%.2f,%.2f\n" % (x, z, a, b))
print(path, len(grid), "points")
