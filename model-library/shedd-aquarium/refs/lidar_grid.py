#!/usr/bin/env python3
"""Sample the 2022 Cook County DSM and DTM (ISGS) on a grid over the Shedd Aquarium, in local metres about
SHEDD_AQUARIUM_CENTRE, and print the height above y = 0 (186.0 m NAVD88) as a text map.
usage: python3 -I lidar_grid.py <out.csv> [step_m]"""
import json, math, sys, urllib.parse, urllib.request

C = (-87.6137, 41.8676)
Y0 = 186.0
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
        for j in range(len(chunk)):
            v = vals.get(j)
            out.append(float(v) * FT if v not in (None, "NoData") else float("nan"))
    return out


def main():
    path, step = sys.argv[1], float(sys.argv[2]) if len(sys.argv) > 2 else 6
    xs = [x * step for x in range(int(-72 / step), int(66 / step) + 1)]
    zs = [z * step for z in range(int(-66 / step), int(60 / step) + 1)]
    pts = [(C[0] + x / K, C[1] - z / 111070) for z in zs for x in xs]
    dsm, dtm = sample("DSM", pts), sample("DTM", pts)
    with open(path, "w") as f:
        f.write("x,z,dtm_m,dsm_m\n")
        for (lon, lat), a, b, i in zip(pts, dtm, dsm, range(len(pts))):
            f.write("%.1f,%.1f,%.2f,%.2f\n" % (xs[i % len(xs)], zs[i // len(xs)], a, b))
    print("x:", " ".join("%4d" % x for x in xs))
    for r, z in enumerate(zs):
        row = dsm[r * len(xs):(r + 1) * len(xs)]
        print("%4d" % z, " ".join("%4.0f" % (v - Y0) if v == v else "   ." for v in row))


main()
