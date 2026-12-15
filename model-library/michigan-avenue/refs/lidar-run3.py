# python3 -I lidar-run3.py <refs dir> [keys...]: run 3's LiDAR (Congress to Roosevelt, west side). Samples the 2022 Cook
# County DSM (ISGS getSamples) on a 3 m grid in each footprint of footprints-run3.json (plus probes of the two unmapped
# stretches south of 820 S and of Crane Co.), the DTM on the sidewalk 4 m off each Michigan facade, prints roof
# percentiles above that sidewalk, and prints height maps (one character per cell, 3 m bands: '.' < 2 m, '0' 2-3 m,
# '1' 3-6 m ... 'Z') for the buildings that step. Writes lidar-grid-run3.csv. Adapted from lidar-run2.py.
import json, math, sys, urllib.parse, urllib.request
D = sys.argv[1]
SVC = "https://data.isgs.illinois.edu/arcgis/rest/services/Elevation/IL_Cook_%s_2022/ImageServer/getSamples"
FT = 0.3048006096
K = 111320 * math.cos(math.radians(41.8715))

def samples(kind, pts):
    out = []
    for i in range(0, len(pts), 100):
        chunk = pts[i:i + 100]
        geom = {"points": chunk, "spatialReference": {"wkid": 4326}}
        data = urllib.parse.urlencode({"geometry": json.dumps(geom), "geometryType": "esriGeometryMultipoint",
                                       "returnFirstValueOnly": "true", "f": "json"}).encode()
        r = json.load(urllib.request.urlopen(urllib.request.Request(SVC % kind, data=data), timeout=90))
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

fp = json.load(open(D + "/footprints-run3.json"))
fp["probe-9th-n"] = {"ring": [[-87625050, 41870805], [-87624420, 41870805], [-87624420, 41871000], [-87625050, 41871000]]}
fp["probe-9th-s"] = {"ring": [[-87625250, 41870115], [-87624400, 41870115], [-87624400, 41870668], [-87625250, 41870668]]}
if len(sys.argv) > 2: fp = {k: v for k, v in fp.items() if k in sys.argv[2:]}   # only these keys (the CSV then holds only them)
MAPS = {"w147077307": 4, "w145203365": 4, "w1013794039": 4, "w226830184": 4, "w147217811": 4, "w530011771": 4,
        "w147217807": 4, "probe-9th-n": 4, "probe-9th-s": 4}
BAND = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ"
rows, rep, maps = [], [], []
for name, b in fp.items():
    if name == "_": continue
    ring = [(x / 1e6, y / 1e6) for x, y in b["ring"]]
    xs = [p[0] for p in ring]; ys = [p[1] for p in ring]
    step = MAPS.get(name, 3); dx, dy = step / K, step / 111070
    full = name in MAPS
    grid, pts = [], []
    y = max(ys) - dy / 2
    while y > min(ys):
        row = []; x = min(xs) + dx / 2
        while x < max(xs):
            ins = inside(x, y, ring)
            if ins or full: row.append(len(pts)); pts.append([round(x, 7), round(y, 7)])
            else: row.append(None)
            x += dx
        grid.append((y, row)); y -= dy
    sx = max(xs) + 4 / K
    side = [[round(sx, 7), round(min(ys) + (max(ys) - min(ys)) * f, 7)] for f in (0.2, 0.5, 0.8)]
    dsm = samples("DSM", pts); dtm = samples("DTM", side)
    g = sorted(v for v in dtm if v == v)[len(dtm) // 2]
    inn = [dsm[i] - g for yy, row in grid for i in row if i is not None and inside(pts[i][0], pts[i][1], ring) and dsm[i] == dsm[i]]
    h = sorted(inn) or [0]
    pc = lambda q: round(h[min(len(h) - 1, int(q * len(h)))], 1)
    rep.append((name, b.get("name", "")[:24], len(h), round(g, 2), pc(.1), pc(.5), pc(.75), pc(.9), pc(.98), round(h[-1], 1)))
    rows += [(name, p[0], p[1], round(g, 2), round(v, 2)) for p, v in zip(pts, dsm)]
    if full:
        maps.append(f"\n{name} {b.get('name', '')}: {step} m cells, west {min(xs):.6f}, rows from north {max(ys):.6f}")
        for yy, row in grid:
            s = ""
            for i in row:
                v = dsm[i] - g if i is not None else float("nan")
                s += " " if v != v else "." if v < 2 else BAND[min(35, int(v / 3))]
            maps.append(f"{yy:.6f} {s}")
with open(D + "/lidar-grid-run3.csv", "w") as f:
    f.write("building,lon,lat,ground_m,dsm_m\n")
    for r in rows: f.write(",".join(map(str, r)) + "\n")
print("key name n ground_navd88 p10 p50 p75 p90 p98 max (m above sidewalk)")
for r in rep: print(*r)
print("\n".join(maps))
