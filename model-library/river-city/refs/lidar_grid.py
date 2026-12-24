# River City: grab the 2022 Cook County LiDAR (ISGS DSM + DTM image services) over the site. python3.11 lidar_grid.py
# v3 (2026-12-23): the box asked for has square pixels IN DEGREES, and the grid is placed by the extent the server returns.
# (v1 asked for a box whose shape didn't match its pixels; the server widened it, and everything came out squeezed to 0.747
# north to south.) The plot, lidar-osm.png, lays OSM's outlines over the hillshade as the proof.
import json, os, urllib.request, urllib.parse, io
import numpy as np
from PIL import Image, ImageDraw
HERE = os.path.dirname(os.path.abspath(__file__))
W, S, E, N = -87.6365, 41.8686, -87.6329, 41.8736
D = 8e-6                                      # degrees a pixel, both ways: about 0.66 m by 0.89 m
FT = 0.3048006096
C = (-87.63447, 41.87137)
KX = 111320 * np.cos(np.radians(C[1])); KZ = 111070
def grab(svc):
    f = f"{HERE}/../private/{svc}_v3.npz"
    if os.path.exists(f): z = np.load(f); return z["a"], z["ext"]
    q = urllib.parse.urlencode(dict(bbox=f"{W},{S},{E},{N}", bboxSR=4326, imageSR=4326, size=f"{round((E-W)/D)},{round((N-S)/D)}", format="tiff",
        pixelType="F32", interpolation="RSP_BilinearInterpolation", f="json")).encode()
    r = json.load(urllib.request.urlopen(f"https://data.isgs.illinois.edu/arcgis/rest/services/Elevation/{svc}/ImageServer/exportImage", q))
    a = np.array(Image.open(io.BytesIO(urllib.request.urlopen(r["href"]).read())), dtype=np.float64) * FT
    e = r["extent"]; ext = np.array([e["xmin"], e["ymin"], e["xmax"], e["ymax"]])
    np.savez_compressed(f, a=a, ext=ext); return a, ext
(dsm, ext), (dtm, ext2) = grab("IL_Cook_DSM_2022"), grab("IL_Cook_DTM_2022")
assert np.allclose(ext, ext2)
NY, NX = dsm.shape
lon = ext[0] + (np.arange(NX) + 0.5) * (ext[2] - ext[0]) / NX; lat = ext[3] - (np.arange(NY) + 0.5) * (ext[3] - ext[1]) / NY
X, Z = np.meshgrid((lon - C[0]) * KX, (C[1] - lat) * KZ)     # pixel centres in local metres round C, x east, z south
h = dsm - 178.7
osm = json.load(open(f"{HERE}/osm-raw.json"))["elements"]
def loc(g): return np.array([[(p["lon"] - C[0]) * KX, (C[1] - p["lat"]) * KZ] for p in g])
def plot(px=5, x0=-65, x1=75, z0=-85, z1=85):
    """The height above the site's ground, shaded, at px pixels a metre; returns the image and its (x, z) -> pixel function."""
    from scipy.ndimage import map_coordinates
    gx, gz = np.meshgrid(np.arange(x0, x1, 1 / px), np.arange(z0, z1, 1 / px))
    v = map_coordinates(h, [(gz - Z[0, 0]) / (Z[1, 0] - Z[0, 0]), (gx - X[0, 0]) / (X[0, 1] - X[0, 0])], order=1, mode="nearest")
    gy, gxx = np.gradient(v); sh = np.clip(0.75 - 0.35 * gxx - 0.35 * gy, 0.35, 1.15)
    t = np.clip(v / 55, 0, 1); rgb = np.stack([40 + 215 * t, 60 + 150 * np.sin(t * 3.0), 110 + 60 * (1 - t)], -1) * sh[..., None]
    return Image.fromarray(np.clip(rgb, 0, 255).astype("uint8")), (lambda p: [((x - x0) * px, (z - z0) * px) for x, z in p])
if __name__ == "__main__":
    print("grid", dsm.shape, "extent", ext, "pixel m", X[0, 1] - X[0, 0], Z[1, 0] - Z[0, 0])
    im, to = plot(); d = ImageDraw.Draw(im)
    for el in osm:
        if "geometry" not in el: continue
        t = el["tags"]; g = loc(el["geometry"])
        col = "white" if "building" in t else ("cyan" if t.get("man_made") in ("pier", "quay") else None)
        if col: d.line(to(g), fill=col, width=3 if el["id"] == 148788175 else 1)
    for x in range(-60, 75, 10): d.line(to([(x, -85), (x, 85)]), fill=(120, 120, 120)); d.text(to([(x, -85)])[0], str(x), fill="yellow")
    for z in range(-80, 85, 10): d.line(to([(-65, z), (75, z)]), fill=(120, 120, 120)); d.text(to([(-65, z)])[0], str(z), fill="yellow")
    im.save(f"{HERE}/lidar-osm.png")
