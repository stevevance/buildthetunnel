#!/usr/bin/env python3
# Samples the 2022 Cook County LiDAR (ISGS DSM and DTM) on a grid over the Union Station Power Plant and prints
# heights above the local ground as a text raster (metres). Usage: python3 lidar-grid.py
import json, urllib.request, urllib.parse, math, sys
B = "https://data.isgs.illinois.edu/arcgis/rest/services/Elevation/IL_Cook_%s_2022/ImageServer/getSamples"
FT = 0.3048006096
def samples(kind, pts):
    out = []
    for i in range(0, len(pts), 80):
        chunk = pts[i:i+80]
        data = urllib.parse.urlencode({"f": "json", "geometryType": "esriGeometryMultipoint", "returnFirstValueOnly": "true",
            "geometry": json.dumps({"points": chunk, "spatialReference": {"wkid": 4326}})}).encode()
        r = json.load(urllib.request.urlopen(urllib.request.Request(B % kind, data=data), timeout=60))
        vals = [None] * len(chunk)
        for s in r.get("samples", []):
            try: vals[s["locationId"]] = float(s["value"]) * FT
            except Exception: pass
        out += vals
    return out
LON0, LAT0 = -87.635479, 41.868528   # OSM footprint centre
KX, KZ = 111320 * math.cos(math.radians(LAT0)), 111070
def grid(x0, x1, z0, z1, step):
    xs = [x0 + i * step for i in range(int(round((x1 - x0) / step)) + 1)]
    zs = [z0 + i * step for i in range(int(round((z1 - z0) / step)) + 1)]
    pts = [[LON0 + x / KX, LAT0 - z / KZ] for z in zs for x in xs]
    return xs, zs, pts
out = {}
# whole site, 2.5 m grid: x east, z south (north at the top)
xs, zs, pts = grid(-40, 32.5, -45, 40, 2.5)
dsm = samples("DSM", pts); dtm = samples("DTM", pts)
g = sorted(v for v in dtm if v is not None); ground = g[len(g) // 2]
print("ground (DTM median) NAVD88 m: %.2f  min %.2f max %.2f" % (ground, g[0], g[-1]))
print("DSM minus ground, m; columns x = %s" % " ".join("%4.0f" % x for x in xs))
n = len(xs)
for j, z in enumerate(zs):
    print("z%+5.1f " % z + " ".join("%4.0f" % (dsm[j * n + i] - ground) if dsm[j * n + i] is not None else "   ." for i in range(n)))
out["site"] = {"xs": xs, "zs": zs, "dsm": dsm, "dtm": dtm, "ground": ground}
# the two stacks (OSM centres), 0.75 m grid
for name, (lon, lat) in {"west": (-87.635578, 41.868565), "east": (-87.635388, 41.868582)}.items():
    cx, cz = (lon - LON0) * KX, (LAT0 - lat) * KZ
    xs2, zs2, p2 = grid(cx - 4.5, cx + 4.5, cz - 4.5, cz + 4.5, 0.75)
    d2 = samples("DSM", p2); m = len(xs2)
    print("stack %s centre x %.1f z %.1f; max %.1f m above ground" % (name, cx, cz, max(v for v in d2 if v is not None) - ground))
    for j in range(len(zs2)):
        print("  " + " ".join("%3.0f" % (d2[j * m + i] - ground) if d2[j * m + i] is not None else "  ." for i in range(m)))
    out["stack_" + name] = {"xs": xs2, "zs": zs2, "dsm": d2}
json.dump(out, open(sys.argv[1] if len(sys.argv) > 1 else "lidar-grid.json", "w"))
