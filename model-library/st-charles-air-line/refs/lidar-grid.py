# Sample the 2022 Cook County LiDAR (ISGS DTM and DSM) on a lon/lat grid round 16th St and plot both as height maps,
# to trace the Air Line and B&OCT structures where OSM is missing.
#   python3 -I model-library/st-charles-air-line/refs/lidar-grid.py <out-prefix> lon0 lon1 lat0 lat1 dlon dlat
import sys, json, csv, importlib.util
from concurrent.futures import ThreadPoolExecutor

spec = importlib.util.spec_from_file_location("lp", "/home/modeler/.claude/skills/cook-county-lidar/scripts/lidar_profile.py")
lp = importlib.util.module_from_spec(spec); spec.loader.exec_module(lp)

out = sys.argv[1]
lon0, lon1, lat0, lat1, dlon, dlat = map(float, sys.argv[2:8])
nx = int(round((lon1 - lon0) / dlon)) + 1
ny = int(round((lat1 - lat0) / dlat)) + 1
pts = [(lon0 + i * dlon, lat1 - j * dlat) for j in range(ny) for i in range(nx)]
chunks = [pts[k:k + 80] for k in range(0, len(pts), 80)]

def get(kind):
    with ThreadPoolExecutor(8) as ex:
        res = list(ex.map(lambda c: lp.samples(kind, c), chunks))
    return [v for r in res for v in r]

dtm, dsm = get("DTM"), get("DSM")
with open(out + ".csv", "w", newline="") as f:
    w = csv.writer(f); w.writerow(["lon", "lat", "dtm_m", "dsm_m"])
    for p, a, b in zip(pts, dtm, dsm):
        w.writerow([f"{p[0]:.6f}", f"{p[1]:.6f}", a, b])

print("grid", nx, "x", ny, "samples", len(pts))
try:
    import matplotlib
except ImportError:
    sys.exit(0)  # no plot on the droplet
matplotlib.use("Agg")
import matplotlib.pyplot as plt
import numpy as np
A = np.array([np.nan if v is None else v for v in dtm], float).reshape(ny, nx)
B = np.array([np.nan if v is None else v for v in dsm], float).reshape(ny, nx)
ext = [lon0, lon1, lat0, lat1]
fig, ax = plt.subplots(2, 1, figsize=(14, 9))
for a, M, t in ((ax[0], A, "DTM (bare earth), m NAVD88"), (ax[1], B, "DSM (surface), m NAVD88")):
    im = a.imshow(M, extent=ext, aspect=1 / np.cos(np.radians(41.86)), vmin=176, vmax=192, cmap="turbo")
    a.set_title(t); fig.colorbar(im, ax=a, shrink=0.8)
    a.grid(alpha=0.3)
fig.tight_layout(); fig.savefig(out + ".png", dpi=90)
print("grid", nx, "x", ny, "samples", len(pts))
