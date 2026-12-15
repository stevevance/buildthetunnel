#!/usr/bin/env python3
"""NAIP and the LiDAR nDSM side by side, with the OSM footprints (yellow, parking cyan) and a 50 m grid of site-local
metres. python3 -I overlay.py <dir> <half-width m> <out.png> [cx cz]"""
import json, math, sys
from PIL import Image, ImageDraw
from pyproj import Transformer
D, HW, OUT = sys.argv[1], float(sys.argv[2]), sys.argv[3]
CX, CZ = (float(sys.argv[4]), float(sys.argv[5])) if len(sys.argv) > 5 else (0, 0)
C = (-87.6368, 41.9038); KS = 111320 * math.cos(C[1] * math.pi / 180)
x0, y0, x1, y1 = map(float, open(D + "/private/raster/bbox3435.txt").read().split(",")); N = 1180; px = (x1 - x0) / N
tr = Transformer.from_crs(4326, 3435, always_xy=True)
def pix(x, z):
    X, Y = tr.transform(C[0] + x / KS, C[1] - z / 111070); return ((X - x0) / px, (y1 - Y) / px)
a, b = pix(CX - HW, CZ - HW), pix(CX + HW, CZ + HW); box = (int(a[0]), int(a[1]), int(b[0]), int(b[1]))
S = 700 / (box[2] - box[0])
ims = []
for f in ("naip.jpg", "ndsm.png"):
    im = Image.open(f"{D}/{f}").convert("RGB").crop(box).resize((700, 700)); d = ImageDraw.Draw(im)
    P = lambda x, z: ((pix(x, z)[0] - box[0]) * S, (pix(x, z)[1] - box[1]) * S)
    for g in range(-400, 401, 50):
        d.line([P(g, -400), P(g, 400)], fill=(255, 0, 0) if g == 0 else (120, 0, 0)); d.line([P(-400, g), P(400, g)], fill=(255, 0, 0) if g == 0 else (120, 0, 0))
    for o in json.load(open(D + "/footprints.json")):
        r = [P(o["p"][i], o["p"][i + 1]) for i in range(0, len(o["p"]), 2)]
        d.line(r, fill=(0, 255, 255) if o["kind"] == "parking" else (255, 230, 0), width=1)
    for q in json.load(open(D + "/parcels.json")):
        g = q.get("the_geom", {}); pin = q["pin10"]
        for poly in g.get("coordinates", []):
            r = [P((lon - C[0]) * KS, (C[1] - lat) * 111070) for lon, lat in poly[0]]
            col = (255, 0, 255) if pin.startswith("1704500") else (255, 140, 0) if pin.startswith("1704451") else (255, 80, 160)
            d.line(r, fill=col, width=2 if col != (255, 80, 160) else 1)
            if f == "naip.jpg" and len(r) > 2:
                cx, cy = sum(p[0] for p in r) / len(r), sum(p[1] for p in r) / len(r)
                if 0 < cx < 700 and 0 < cy < 700 and S > 2: d.text((cx - 20, cy), pin[4:], fill=(255, 255, 255))
    ims.append(im)
out = Image.new("RGB", (1400, 700)); out.paste(ims[0], (0, 0)); out.paste(ims[1], (700, 0)); out.save(OUT)
