#!/usr/bin/env python3
"""Heights of the buildings round Howard/Clark from the 2022 Cook County LiDAR (ISGS DSM and DTM).
Reads model-library/howard-clark-area/refs/osm-corridor.json (OSM footprints from the film's city layer, metres from the station's
centre at the film origin's scale), writes heights.json: per building, roof median, roof max, ground, all in metres
NAVD88, plus the footprint in station-local metres (cos taken at the station's latitude).
    python3 -I model-library/howard-clark-area/refs/lidar_heights.py refs/howard-clark-area
"""
import json, math, sys, urllib.parse, urllib.request

D = sys.argv[1]
C = (-87.6768795, 42.019417)
KF = 111320 * math.cos(41.863968 * math.pi / 180)
KS = 111320 * math.cos(C[1] * math.pi / 180)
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
        req = urllib.request.Request(SVC % kind, data=body, headers={"User-Agent": "lidar-client/1.0"})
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


blds = json.load(open(D + "/osm-corridor.json"))
roof, ground, own = [], [], []
for k, b in enumerate(blds):
    p = b["p"]
    xs, zs = p[0::2], p[1::2]
    x0, x1, z0, z1 = min(xs), max(xs), min(zs), max(zs)
    # a grid of up to 9 interior points, and 4 ground points 3 m outside the bbox
    for i in range(1, 4):
        for j in range(1, 4):
            x, z = x0 + (x1 - x0) * i / 4, z0 + (z1 - z0) * j / 4
            if inside(p, x, z):
                roof.append(ll(x, z)); own.append(("r", k))
    for (x, z) in [(x0 - 3, (z0 + z1) / 2), (x1 + 3, (z0 + z1) / 2), ((x0 + x1) / 2, z0 - 3), ((x0 + x1) / 2, z1 + 3)]:
        ground.append(ll(x, z)); own.append(("g", k))
dsm = samples("DSM", roof)
dtm = samples("DTM", ground)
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
    res.append({"p": [round(v * KS / KF, 2) if i % 2 == 0 else v for i, v in enumerate(b["p"])], "osmH": b["h"],
                "area": b["area"], "c": [b["cx"], b["cz"]], "roof": rm, "roofMax": r[-1] if r else None,
                "ground": gr, "h": round(rm - gr, 1) if rm and gr else None})
json.dump(res, open(D + "/heights.json", "w"))
for r in res[:80]:
    print(r["c"], r["area"], r["osmH"], r["h"], round(r["roofMax"] - r["ground"], 1) if r["roofMax"] and r["ground"] else None, round(r["ground"] or 0, 1))
