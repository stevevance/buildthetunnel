# Plot the 2022 Cook County LiDAR (DSM minus the y=0 datum, 178.7 m NAVD88) over the museum, with OSM outlines, in
# local metres from the dome. Usage: python3 -I lidar_plot.py <dir with private/DSM.tif, DTM.tif, osm.json> <out.png>
import sys, json, math, numpy as np
from PIL import Image
import matplotlib; matplotlib.use("Agg"); import matplotlib.pyplot as plt
d = sys.argv[1]; F = 0.3048006096; Y0 = 178.7
dsm = np.array(Image.open(d + "/private/DSM.tif"), dtype=float) * F
dtm = np.array(Image.open(d + "/private/DTM.tif"), dtype=float) * F
lon0, lat0, px = -87.5856, 41.79245, 0.00001
C = (-87.5829253, 41.7905495); KX = 111320 * math.cos(math.radians(C[1])); KY = 111070
H, W = dsm.shape
ext = [(lon0 - C[0]) * KX, (lon0 + W * px - C[0]) * KX, (C[1] - (lat0 - H * px)) * KY, (C[1] - lat0) * KY]
np.save(d + "/private/hgt.npy", np.stack([dsm - Y0, dtm - Y0]))
fig, ax = plt.subplots(figsize=(14, 9), dpi=100)
im = ax.imshow(np.clip(dsm - Y0, -2, 48), extent=ext, cmap="turbo", origin="upper")
ax.invert_yaxis()  # z south is down... keep north up: z grows south, so flip
cs = ax.contour(np.linspace(ext[0], ext[1], W), np.linspace(ext[3], ext[2], H), dsm - Y0, levels=[5, 10, 13, 16, 20, 24, 28, 33, 40], colors="k", linewidths=0.4)
ax.clabel(cs, fontsize=6)
for e in json.load(open(d + "/osm.json"))["elements"]:
    xs = [(p["lon"] - C[0]) * KX for p in e["geometry"]]; zs = [(C[1] - p["lat"]) * KY for p in e["geometry"]]
    ax.plot(xs, zs, "w-", lw=0.8)
ax.set_xlim(-200, 200); ax.set_ylim(80, -140)
ax.set_xticks(range(-200, 201, 20)); ax.set_yticks(range(-140, 81, 20)); ax.grid(lw=0.2)
plt.colorbar(im, shrink=0.7, label="DSM - 178.7 m"); ax.set_title("MSI: DSM above y=0 (178.7 m NAVD88); x east, z south (north up), from the dome")
plt.tight_layout(); plt.savefig(sys.argv[2])
