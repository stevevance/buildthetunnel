# python3 -I lidar-buildings.py <refs dir>: samples the 2022 Cook County LiDAR (ISGS DSM and DTM getSamples) on a 3 m grid
# inside each footprint of footprints.json, and the DTM on the Michigan Ave sidewalk 4 m east of each facade. Writes
# lidar-grid.csv (building, lon, lat, dtm_m, dsm_m) and prints per-building roof percentiles above the sidewalk.
import json, math, sys, urllib.parse, urllib.request
D = sys.argv[1]
SVC = "https://data.isgs.illinois.edu/arcgis/rest/services/Elevation/IL_Cook_%s_2022/ImageServer/getSamples"
FT = 0.3048006096

def samples(kind, pts):
    out = []
    for i in range(0, len(pts), 80):
        chunk = pts[i:i + 80]
        geom = {"points": chunk, "spatialReference": {"wkid": 4326}}
        data = urllib.parse.urlencode({"geometry": json.dumps(geom), "geometryType": "esriGeometryMultipoint",
                                       "returnFirstValueOnly": "true", "f": "json"}).encode()
        r = json.load(urllib.request.urlopen(urllib.request.Request(SVC % kind, data=data), timeout=60))
        vals = {}
        for s in r.get("samples", []):
            try: vals[s["locationId"]] = float(s["value"]) * FT
            except (ValueError, TypeError): vals[s["locationId"]] = float("nan")
        out += [vals.get(j, float("nan")) for j in range(len(chunk))]
    return out

def inside(x, y, ring):
    c = False
    for i in range(len(ring)):
        x1, y1 = ring[i]; x2, y2 = ring[i - 1]
        if (y1 > y) != (y2 > y) and x < (x2 - x1) * (y - y1) / (y2 - y1) + x1: c = not c
    return c

fp = json.load(open(D + "/footprints.json"))
K = 111320 * math.cos(math.radians(41.8825))
rows, rep = [], []
for name, b in fp.items():
    if name == "_": continue
    ring = [(x / 1e6, y / 1e6) for x, y in b["ring"]]
    xs = [p[0] for p in ring]; ys = [p[1] for p in ring]
    dx, dy = 3 / K, 3 / 111070
    pts = []
    y = min(ys) + dy / 2
    while y < max(ys):
        x = min(xs) + dx / 2
        while x < max(xs):
            if inside(x, y, ring): pts.append([round(x, 7), round(y, 7)])
            x += dx
        y += dy
    side = [[round(max(xs) + 4 / K, 7), round(min(ys) + (max(ys) - min(ys)) * f, 7)] for f in (0.2, 0.5, 0.8)]
    dsm = samples("DSM", pts); dtm = samples("DTM", side)
    g = sorted(v for v in dtm if v == v)[len(dtm) // 2]
    h = sorted(v - g for v in dsm if v == v)
    pc = lambda q: round(h[min(len(h) - 1, int(q * len(h)))], 1)
    rep.append((name, len(h), round(g, 2), pc(.1), pc(.5), pc(.75), pc(.9), pc(.98), round(h[-1], 1)))
    rows += [(name, p[0], p[1], round(g, 2), round(v, 2)) for p, v in zip(pts, dsm)]
with open(D + "/lidar-grid.csv", "w") as f:
    f.write("building,lon,lat,ground_m,dsm_m\n")
    for r in rows: f.write(",".join(map(str, r)) + "\n")
print("building n ground_navd88 p10 p50 p75 p90 p98 max (m above sidewalk)")
for r in rep: print(*r)
