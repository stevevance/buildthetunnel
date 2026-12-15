#!/usr/bin/env python3
"""Heights of the buildings round Chicago/Halsted from the 2022 Cook County LiDAR (ISGS DSM and DTM), as
model-library/howard-clark-area/refs/lidar_heights.py. Reads osm-city.json (city-layer OSM footprints, metres from the stop at the film
origin's scale); writes heights.json: per building the roof median, 75th percentile and max of up to 25 DSM samples
inside, the lowest DTM sample 3 m outside, all metres NAVD88. Also samples a 2 m DSM grid over WaterSaver's block
(wsgrid.json) for its roof levels and rooftop units.
    python3 -I model-library/chicago-halsted-area/refs/lidar_heights.py refs/chicago-halsted-area
"""
import json, math, sys, urllib.parse, urllib.request

D = sys.argv[1]
C = (-87.647364, 41.895754)
KF = 111320 * math.cos(41.863968 * math.pi / 180)
FT = 0.3048006096
SVC = "https://data.isgs.illinois.edu/arcgis/rest/services/Elevation/IL_Cook_%s_2022/ImageServer/getSamples"


def ll(x, z):
    return (C[0] + x / KF, C[1] - z / 111070)


def samples(kind, pts):
    out = []
    for i in range(0, len(pts), 80):
        chunk = pts[i:i + 80]
        geom = {"points": [list(p) for p in chunk], "spatialReference": {"wkid": 4326}}
        body = urllib.parse.urlencode({"geometry": json.dumps(geom), "geometryType": "esriGeometryMultipoint",
                                       "returnFirstValueOnly": "true", "f": "json"}).encode()
        req = urllib.request.Request(SVC % kind, data=body, headers={"User-Agent": "BuildTheTunnel-modeling/1.0"})
        res = json.load(urllib.request.urlopen(req, timeout=120))
        vals = {}
        for s in res.get("samples", []):
            try:
                vals[s["locationId"]] = float(s["value"]) * FT
            except (ValueError, TypeError):
                vals[s["locationId"]] = None
        out += [vals.get(j) for j in range(len(chunk))]
    return out


def inside(p, x, z):
    n, c = len(p) // 2, False
    for i in range(n):
        x1, z1, x2, z2 = p[2 * i], p[2 * i + 1], p[2 * ((i + 1) % n)], p[2 * ((i + 1) % n) + 1]
        if (z1 > z) != (z2 > z) and x < x1 + (z - z1) * (x2 - x1) / (z2 - z1):
            c = not c
    return c


blds = json.load(open(D + "/osm-city.json"))
roof, ground, own = [], [], []
for k, b in enumerate(blds):
    p = b["p"]
    xs, zs = p[0::2], p[1::2]
    x0, x1, z0, z1 = min(xs), max(xs), min(zs), max(zs)
    for i in range(1, 6):
        for j in range(1, 6):
            x, z = x0 + (x1 - x0) * i / 6, z0 + (z1 - z0) * j / 6
            if inside(p, x, z):
                roof.append(ll(x, z)); own.append(("r", k))
    for (x, z) in [(x0 - 3, (z0 + z1) / 2), (x1 + 3, (z0 + z1) / 2), ((x0 + x1) / 2, z0 - 3), ((x0 + x1) / 2, z1 + 3)]:
        ground.append(ll(x, z)); own.append(("g", k))
# WaterSaver's block: Halsted to Union, Huron to Erie, every 2 m
WS = (-87.6478, 41.8925, -87.6457, 41.8936)
grid = [(WS[0] + i * 2 / 83000, WS[1] + j * 2 / 111070) for j in range(int((WS[3] - WS[1]) * 111070 / 2) + 1)
        for i in range(int((WS[2] - WS[0]) * 83000 / 2) + 1)]
dsm = samples("DSM", roof + grid)
dtm = samples("DTM", ground + grid)
json.dump({"bbox": WS, "nx": int((WS[2] - WS[0]) * 83000 / 2) + 1, "dsm": dsm[len(roof):], "dtm": dtm[len(ground):]},
          open(D + "/wsgrid.json", "w"))
rv, gv = iter(dsm), iter(dtm)
per = [{"r": [], "g": []} for _ in blds]
for t, k in own:
    v = next(rv) if t == "r" else next(gv)
    if v is not None:
        per[k][t].append(v)
res = []
for b, s in zip(blds, per):
    r, g = sorted(s["r"]), sorted(s["g"])
    gr = g[0] if g else None
    rm = r[len(r) // 2] if r else None
    res.append({**b, "roof": rm, "roof75": r[(3 * len(r)) // 4] if r else None, "roofMin": r[0] if r else None,
                "roofMax": r[-1] if r else None, "ground": gr, "lh": round(rm - gr, 1) if rm and gr else None})
json.dump(res, open(D + "/heights.json", "w"))
for r in sorted(res, key=lambda r: -r["area"])[:40]:
    print(r["i"], r["area"], "osm", r["h"], "lidar", r["lh"], "max", round(r["roofMax"] - r["ground"], 1) if r["roofMax"] and r["ground"] else None,
          "min", round(r["roofMin"] - r["ground"], 1) if r["roofMin"] and r["ground"] else None, "g", round(r["ground"] or 0, 1), r["cx"], r["cz"])
