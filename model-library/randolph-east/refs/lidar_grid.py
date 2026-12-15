#!/usr/bin/env python3
"""Sample the 2022 Cook County LiDAR (ISGS DSM and DTM getSamples) on a 4 m grid over the north side of Randolph
St, Michigan Ave to Lake Shore Dr, then reduce per OSM building way. Usage:
  python3 -I lidar_grid.py osm.json out_dir
Writes out_dir/lidar-grid.csv (lon, lat, dtm_m, dsm_m), out_dir/lidar-heights.txt and out_dir/lidar-map.png."""
import json, sys, math, csv, os, statistics, urllib.request, urllib.parse
from concurrent.futures import ThreadPoolExecutor

OSM, OUT = sys.argv[1], sys.argv[2]
FT = 0.3048006096
SVC = "https://data.isgs.illinois.edu/arcgis/rest/services/Elevation/IL_Cook_{}_2022/ImageServer/getSamples"
W, E, S, N = -87.6241, -87.6142, 41.88440, 41.88595
LAT0 = 41.8852
DX, DY = 4 / (111320 * math.cos(math.radians(LAT0))), 4 / 111070

def samples(kind, pts):
    body = urllib.parse.urlencode({
        "geometry": json.dumps({"points": pts, "spatialReference": {"wkid": 4326}}),
        "geometryType": "esriGeometryMultipoint", "returnFirstValueOnly": "true", "f": "json"}).encode()
    for _ in range(3):
        try:
            r = json.load(urllib.request.urlopen(urllib.request.Request(SVC.format(kind), body), timeout=60))
            out = [None] * len(pts)
            for s in r.get("samples", []):
                try: out[s["locationId"]] = float(s["value"]) * FT
                except (ValueError, KeyError): pass
            return out
        except Exception as e:
            err = e
    raise err

grid_csv = os.path.join(OUT, "lidar-grid.csv")
if os.path.exists(grid_csv):
    rows = [tuple(map(lambda v: float(v) if v not in ("", "None") else None, r)) for r in csv.reader(open(grid_csv))][1:]
else:
    pts = []
    y = S
    while y <= N:
        x = W
        while x <= E:
            pts.append([round(x, 7), round(y, 7)]); x += DX
        y += DY
    chunks = [pts[i:i + 80] for i in range(0, len(pts), 80)]
    with ThreadPoolExecutor(8) as ex:
        dtm = sum(ex.map(lambda c: samples("DTM", c), chunks), [])
        dsm = sum(ex.map(lambda c: samples("DSM", c), chunks), [])
    rows = [(p[0], p[1], a, b) for p, a, b in zip(pts, dtm, dsm)]
    with open(grid_csv, "w", newline="") as f:
        w = csv.writer(f); w.writerow(["lon", "lat", "dtm_m", "dsm_m"]); w.writerows(rows)

def inside(x, y, ring):
    c = False
    for (x1, y1), (x2, y2) in zip(ring, ring[1:] + ring[:1]):
        if (y1 > y) != (y2 > y) and x < (x2 - x1) * (y - y1) / (y2 - y1) + x1: c = not c
    return c

# Street grade: the DTM on the north sidewalk of upper Randolph (lat 41.88462-41.88468)
side = [r for r in rows if 41.88458 <= r[1] <= 41.88470 and r[2]]
print("sidewalk DTM by 100 m (lon, median m):")
for x0 in [W + i * 0.0012 for i in range(9)]:
    v = [r[2] for r in side if x0 <= r[0] < x0 + 0.0012]
    if v: print(f"  {x0:.4f} {statistics.median(v):.2f} (n={len(v)})")

els = json.load(open(OSM))["elements"]
want = set(map(int, sys.argv[3].split(","))) if len(sys.argv) > 3 else None
lines = []
for e in els:
    t = e.get("tags", {})
    if e["type"] != "way" or not (t.get("building") or t.get("building:part")): continue
    if want and e["id"] not in want: continue
    ring = [(g["lon"], g["lat"]) for g in e["geometry"]][:-1]
    p = [r for r in rows if inside(r[0], r[1], ring) and r[2] is not None and r[3] is not None]
    if not p: lines.append(f"{e['id']} {t.get('name','')}: no samples"); continue
    g = statistics.median(r[2] for r in p)
    h = sorted(r[3] - g for r in p)
    q = lambda f: h[min(len(h) - 1, int(f * len(h)))]
    hist = {}
    for v in h: hist[round(v / 3) * 3] = hist.get(round(v / 3) * 3, 0) + 1
    top = sorted(hist.items(), key=lambda kv: -kv[1])[:4]
    lines.append(f"{e['id']} {t.get('name','')} {t.get('building') or t.get('building:part')} osmH={t.get('height','')}: "
                 f"n={len(h)} ground={g:.2f} p10={q(.1):.1f} p50={q(.5):.1f} p75={q(.75):.1f} p90={q(.9):.1f} max={h[-1]:.1f} "
                 f"modes(3m)={top}")
open(os.path.join(OUT, "lidar-heights.txt"), "w").write("\n".join(lines) + "\n")
print("\n".join(lines))

try:
    import matplotlib; matplotlib.use("Agg"); import matplotlib.pyplot as plt
    g0 = statistics.median(r[2] for r in side)
    xs = [(r[0] - W) * 111320 * math.cos(math.radians(LAT0)) for r in rows if r[3]]
    ys = [(r[1] - S) * 111070 for r in rows if r[3]]
    cs = [max(0, r[3] - g0) for r in rows if r[3]]
    plt.figure(figsize=(14, 3.6), dpi=100)
    plt.scatter(xs, ys, c=cs, s=5, marker="s", cmap="turbo", vmin=0, vmax=240)
    plt.colorbar(label="DSM above sidewalk grade (m)"); plt.gca().set_aspect("equal")
    plt.title("2022 Cook County LiDAR DSM, north side of Randolph, Michigan to LSD (x m east of -87.6241)")
    plt.tight_layout(); plt.savefig(os.path.join(OUT, "lidar-map.png"))
except ImportError:
    print("no matplotlib")
