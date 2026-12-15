#!/usr/bin/env python3
"""Heights of the buildings round Division/Orleans from the 2022 Cook County LiDAR, sampled from DSM and DTM rasters
(ISGS IL_Cook_DSM_2022 / IL_Cook_DTM_2022 exportImage, EPSG:3435, 2 ft pixels, in private/raster/). For each footprint in
footprints.json: the pixels inside it (0.6 m in from the walls), nDSM = DSM - DTM; roof median, p90, p98; ground = DTM
median; and for tall buildings with a lower podium, the tower's convex hull (pixels above 60% of p98). Writes heights.json
and ndsm.png (the area's nDSM, 0-60 m grey). python3 -I heights.py <dir>"""
import json, math, sys
import numpy as np
from PIL import Image
from pyproj import Transformer
D = sys.argv[1]; FT = 0.3048006096
C = (-87.6368, 41.9038); KS = 111320 * math.cos(C[1] * math.pi / 180)
x0, y0, x1, y1 = map(float, open(D + "/private/raster/bbox3435.txt").read().split(","))
def load(k):
    a = np.array(Image.open(f"{D}/private/raster/{k}.tif"), dtype=np.float32); a[a < -1000] = np.nan; return a * FT
dsm, dtm = load("DSM"), load("DTM"); N = dsm.shape[0]; px = (x1 - x0) / N
nd = dsm - dtm
tr = Transformer.from_crs(4326, 3435, always_xy=True); inv = Transformer.from_crs(3435, 4326, always_xy=True)
def to_pix(x, z):
    lon, lat = C[0] + x / KS, C[1] - z / 111070; X, Y = tr.transform(lon, lat); return ((X - x0) / px, (y1 - Y) / px)
def to_loc(c, r):
    lon, lat = inv.transform(x0 + (c + .5) * px, y1 - (r + .5) * px); return ((lon - C[0]) * KS, (C[1] - lat) * 111070)
def hull(pts):
    pts = sorted(set(pts));
    if len(pts) < 3: return pts
    cr = lambda o, a, b: (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0])
    lo, up = [], []
    for p in pts:
        while len(lo) >= 2 and cr(lo[-2], lo[-1], p) <= 0: lo.pop()
        lo.append(p)
    for p in reversed(pts):
        while len(up) >= 2 and cr(up[-2], up[-1], p) <= 0: up.pop()
        up.append(p)
    return lo[:-1] + up[:-1]
from matplotlib.path import Path
res = []
for f in json.load(open(D + "/footprints.json")):
    if f["kind"] != "building": continue
    ring = [to_pix(f["p"][i], f["p"][i + 1]) for i in range(0, len(f["p"]), 2)]
    path = Path(ring)
    cs, rs = [p[0] for p in ring], [p[1] for p in ring]
    c0, c1, r0, r1 = max(0, int(min(cs))), min(N - 1, int(max(cs)) + 1), max(0, int(min(rs))), min(N - 1, int(max(rs)) + 1)
    if c1 <= c0 or r1 <= r0: continue
    cc, rr = np.meshgrid(np.arange(c0, c1 + 1) + .5, np.arange(r0, r1 + 1) + .5)
    P = np.c_[cc.ravel(), rr.ravel()]
    m = path.contains_points(P, radius=-1.0) if len(P) else np.array([], bool)
    if m.sum() < 4: m = path.contains_points(P)
    sel = P[m].astype(int)
    if not len(sel): continue
    h = nd[sel[:, 1], sel[:, 0]]; g = dtm[sel[:, 1], sel[:, 0]]
    ok = ~np.isnan(h); h, sel2 = h[ok], sel[ok]
    if not len(h): continue
    q = lambda p: float(np.percentile(h, p))
    o = {k: f[k] for k in ("id", "name", "b", "addr", "levels", "area", "c", "p")}
    o.update(med=round(q(50), 1), p90=round(q(90), 1), p98=round(q(98), 1), p10=round(q(10), 1), ground=round(float(np.nanmedian(g)), 2))
    top = o["p98"]
    if top > 25:
        hi = h > 0.6 * top
        if hi.mean() < 0.8:
            pts = [tuple(round(v, 1) for v in to_loc(c, r)) for c, r in sel2[hi]]
            o["tower"] = [v for p in hull(pts) for v in p]; o["towerFrac"] = round(float(hi.mean()), 2)
            lo = h[(~hi) & (h > 2)]; o["podium"] = round(float(np.median(lo)), 1) if len(lo) else None
    res.append(o)
json.dump(res, open(D + "/heights.json", "w"))
img = np.nan_to_num(np.clip(nd / 60, 0, 1)) * 255
Image.fromarray(img.astype(np.uint8)).save(D + "/ndsm.png")
print(len(res), "buildings")
for o in sorted(res, key=lambda o: -o["p98"])[:40]:
    print(o["id"], o["name"][:28], o["addr"][:28], "L", o["levels"], "A", o["area"], "med", o["med"], "p90", o["p90"], "p98", o["p98"], "pod", o.get("podium"), "tf", o.get("towerFrac"), "c", o["c"])
