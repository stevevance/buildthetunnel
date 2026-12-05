# River City: grab the 2022 Cook County LiDAR (ISGS DSM + DTM image services) over the site as 1 m grids, plot the
# height above ground with the OSM outlines, and print each OSM polygon's roof heights. python3 lidar_grid.py
import json, os, urllib.request, urllib.parse, io
import numpy as np
from PIL import Image
W, S, E, N = -87.6365, 41.8690, -87.6325, 41.8735
NX, NY = 332, 500
FT = 0.3048006096
C = (-87.63447, 41.87137)
KX = 111320 * np.cos(np.radians(C[1])); KZ = 111070
def grab(svc):
    f = f"private/{svc}.npy"
    if os.path.exists(f): return np.load(f)
    q = urllib.parse.urlencode(dict(bbox=f"{W},{S},{E},{N}", bboxSR=4326, imageSR=4326, size=f"{NX},{NY}", format="tiff",
        pixelType="F32", interpolation="RSP_BilinearInterpolation", f="json")).encode()
    r = json.load(urllib.request.urlopen(f"https://data.isgs.illinois.edu/arcgis/rest/services/Elevation/{svc}/ImageServer/exportImage", q))
    a = np.array(Image.open(io.BytesIO(urllib.request.urlopen(r["href"]).read())), dtype=np.float64) * FT
    np.save(f, a); return a
dsm, dtm = grab("IL_Cook_DSM_2022"), grab("IL_Cook_DTM_2022")
ndsm = dsm - dtm
# pixel centres in local metres round C
lon = W + (np.arange(NX) + 0.5) * (E - W) / NX; lat = N - (np.arange(NY) + 0.5) * (N - S) / NY
X, Z = np.meshgrid((lon - C[0]) * KX, (C[1] - lat) * KZ)
osm = json.load(open("osm-raw.json"))["elements"]
def loc(g): return np.array([[(p["lon"] - C[0]) * KX, (C[1] - p["lat"]) * KZ] for p in g])
from matplotlib.path import Path
if __name__ == "__main__":
    import matplotlib; matplotlib.use("Agg"); import matplotlib.pyplot as plt
    fig, ax = plt.subplots(figsize=(10, 14))
    im = ax.imshow(np.clip(ndsm, 0, 60), extent=[X.min(), X.max(), Z.max(), Z.min()], cmap="viridis")
    plt.colorbar(im, ax=ax, label="DSM - DTM (m)", shrink=0.5)
    for el in osm:
        if "geometry" not in el: continue
        t = el["tags"]; g = loc(el["geometry"])
        col = "w" if "building" in t else ("c" if t.get("man_made") in ("pier", "quay") else None)
        if col: ax.plot(g[:, 0], g[:, 1], col, lw=0.7)
        if "building" in t and abs(g[:, 0].mean()) < 150 and abs(g[:, 1].mean()) < 220:
            m = Path(g).contains_points(np.c_[X.ravel(), Z.ravel()]).reshape(X.shape)
            v = ndsm[m]
            if v.size: print(el["id"], t.get("name", t.get("building")), "n=%d p10=%.1f p50=%.1f p90=%.1f max=%.1f ground=%.2f" % (v.size, *np.percentile(v, [10, 50, 90]), v.max(), np.median(dtm[m])))
            ax.text(g[:, 0].mean(), g[:, 1].mean(), str(el["id"])[-4:], color="w", fontsize=6)
    ax.set_xlim(-160, 140); ax.set_ylim(220, -230); ax.set_aspect("equal"); ax.grid(alpha=0.3)
    ax.set_title("River City: 2022 LiDAR height above ground, OSM outlines (local m round %.5f, %.5f)" % C, fontsize=9)
    plt.savefig("lidar-osm.png", dpi=110, bbox_inches="tight")
    print("ground median over site", np.median(dtm[(abs(X) < 120) & (abs(Z) < 150)]))
