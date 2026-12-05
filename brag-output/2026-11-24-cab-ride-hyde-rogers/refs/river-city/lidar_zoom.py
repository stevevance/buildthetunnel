# River City: a close plot of the LiDAR (height above ground, contoured every 3 m) over the S-shaped building, with OSM
python3 = None
from lidar_grid import *
import matplotlib; matplotlib.use("Agg"); import matplotlib.pyplot as plt
fig, ax = plt.subplots(figsize=(11, 12))
h = np.clip(dsm - 178.7, 0, 55)
im = ax.imshow(h, extent=[X.min(), X.max(), Z.max(), Z.min()], cmap="turbo")
ax.contour(X, Z, h, levels=np.arange(3, 55, 3), colors="k", linewidths=0.3)
plt.colorbar(im, ax=ax, label="DSM - 178.7 m NAVD88 (m)", shrink=0.5)
for el in osm:
    if "geometry" not in el: continue
    if el["id"] in (148788175, 1576810827, 1007423270, 1576827392, 1576810868, 1004775756, 305815469) or el["tags"].get("man_made") == "pier":
        g = loc(el["geometry"]); ax.plot(g[:, 0], g[:, 1], "w-", lw=0.9); ax.text(g[0, 0], g[0, 1], str(el["id"])[-4:], color="w", fontsize=7)
ax.set_xlim(-75, 95); ax.set_ylim(95, -95); ax.set_aspect("equal"); ax.grid(alpha=0.4); ax.set_xticks(range(-70, 100, 10)); ax.set_yticks(range(-90, 100, 10))
plt.savefig("lidar-zoom.png", dpi=100, bbox_inches="tight")
