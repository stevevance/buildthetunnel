#!/usr/bin/env python3
"""Sample the 2022 Cook County DSM and DTM (ISGS) on a grid over the Shedd's lake-side garden (east of the
Oceanarium), in local metres about SHEDD_AQUARIUM_CENTRE. Writes x,z,dtm_m,dsm_m (NAVD88 m).
usage: python3 -I lidar_garden.py <out.csv> [step_m]"""
import json, math, sys, urllib.parse, urllib.request
C = (-87.6137, 41.8676); K = 111320 * math.cos(math.radians(C[1])); FT = 0.3048006096
BASE = "https://data.isgs.illinois.edu/arcgis/rest/services/Elevation/IL_Cook_%s_2022/ImageServer/getSamples"
def sample(kind, pts):
    out = []
    for i in range(0, len(pts), 80):
        chunk = pts[i:i + 80]
        geom = {"points": [[a, b] for a, b in chunk], "spatialReference": {"wkid": 4326}}
        data = urllib.parse.urlencode({"geometry": json.dumps(geom), "geometryType": "esriGeometryMultipoint",
                                       "returnFirstValueOnly": "true", "f": "json"}).encode()
        res = json.load(urllib.request.urlopen(urllib.request.Request(BASE % kind, data=data), timeout=60))
        vals = {s["locationId"]: s.get("value") for s in res["samples"]}
        out += [float(vals[j]) * FT if vals.get(j) not in (None, "NoData") else float("nan") for j in range(len(chunk))]
    return out
path, step = sys.argv[1], float(sys.argv[2]) if len(sys.argv) > 2 else 3
xs = [20 + i * step for i in range(int(90 / step) + 1)]          # x 20 to 110
zs = [-95 + i * step for i in range(int(190 / step) + 1)]        # z -95 to 95
pts = [(C[0] + x / K, C[1] - z / 111070) for z in zs for x in xs]
dsm, dtm = sample("DSM", pts), sample("DTM", pts)
with open(path, "w") as f:
    f.write("x,z,dtm_m,dsm_m\n")
    for i, (a, b) in enumerate(zip(dtm, dsm)):
        f.write("%.1f,%.1f,%.2f,%.2f\n" % (xs[i % len(xs)], zs[i // len(xs)], a, b))
print(len(pts), "points")
