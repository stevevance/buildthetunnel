#!/usr/bin/env python3
# Samples the 2022 Cook County LiDAR (ISGS DSM and DTM) on a 4 m grid over the Old Main Post Office block and saves
# lidar-grid.json and lidar-grid.png (DSM minus the local ground, metres). Usage: python3 lidar_grid.py <out-dir>
import json, urllib.request, urllib.parse, math, sys, os
from concurrent.futures import ThreadPoolExecutor
B = "https://data.isgs.illinois.edu/arcgis/rest/services/Elevation/IL_Cook_%s_2022/ImageServer/getSamples"
FT = 0.3048006096
def chunk(kind, pts):
    data = urllib.parse.urlencode({"f": "json", "geometryType": "esriGeometryMultipoint", "returnFirstValueOnly": "true",
        "geometry": json.dumps({"points": pts, "spatialReference": {"wkid": 4326}})}).encode()
    for _ in range(3):
        try:
            r = json.load(urllib.request.urlopen(urllib.request.Request(B % kind, data=data), timeout=60)); break
        except Exception: r = {}
    vals = [None] * len(pts)
    for s in r.get("samples", []):
        try: vals[s["locationId"]] = float(s["value"]) * FT
        except Exception: pass
    return vals
def samples(kind, pts):
    parts = [pts[i:i+80] for i in range(0, len(pts), 80)]
    with ThreadPoolExecutor(6) as ex: res = list(ex.map(lambda p: chunk(kind, p), parts))
    return [v for r in res for v in r]
LON0, LAT0 = -87.6392, 41.8752
KX, KZ = 111320 * math.cos(math.radians(LAT0)), 111070
STEP = float(os.environ.get("STEP", "4"))
x0, x1, z0, z1 = -150, 150, -190, 190
xs = [x0 + i * STEP for i in range(int((x1 - x0) / STEP) + 1)]
zs = [z0 + i * STEP for i in range(int((z1 - z0) / STEP) + 1)]
pts = [[round(LON0 + x / KX, 7), round(LAT0 - z / KZ, 7)] for z in zs for x in xs]
dsm = samples("DSM", pts); dtm = samples("DTM", pts)
out = sys.argv[1] if len(sys.argv) > 1 else "."
json.dump({"lon0": LON0, "lat0": LAT0, "xs": xs, "zs": zs, "dsm": dsm, "dtm": dtm}, open(os.path.join(out, "lidar-grid.json"), "w"))
g = sorted(v for v in dtm if v is not None)
print("points", len(pts), "DTM NAVD88 m: 10%% %.2f median %.2f 90%% %.2f" % (g[len(g)//10], g[len(g)//2], g[9*len(g)//10]))
try:
    import numpy as np, matplotlib; matplotlib.use("Agg"); import matplotlib.pyplot as plt
    n = len(xs); ground = g[len(g)//2]
    D = np.array([[np.nan if v is None else v - ground for v in dsm[j*n:(j+1)*n]] for j in range(len(zs))])
    T = np.array([[np.nan if v is None else v - ground for v in dtm[j*n:(j+1)*n]] for j in range(len(zs))])
    fig, ax = plt.subplots(1, 2, figsize=(14, 9))
    for a, M, t, vm in ((ax[0], D, "DSM - ground (m)", (-8, 75)), (ax[1], T, "DTM - ground (m)", (-10, 5))):
        im = a.imshow(M, extent=(x0 - STEP/2, x1 + STEP/2, z1 + STEP/2, z0 - STEP/2), cmap="turbo", vmin=vm[0], vmax=vm[1])
        a.set_title(t); a.grid(alpha=.3); a.set_xticks(range(-150, 151, 25)); a.set_yticks(range(-175, 176, 25)); fig.colorbar(im, ax=a, shrink=.8)
        a.tick_params(labelsize=7)
    fig.suptitle("Old Main Post Office, 2022 Cook County LiDAR (ISGS). x east, z south, m from %.4f, %.4f" % (LON0, LAT0))
    fig.tight_layout(); fig.savefig(os.path.join(out, "lidar-grid.png"), dpi=90)
except ImportError as e:
    print("no plot:", e)
