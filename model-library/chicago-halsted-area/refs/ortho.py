#!/usr/bin/env python3
"""Fetch a Cook County orthophoto round a lon/lat box and draw the OSM footprints (osm-city.json) on it, labelled.
    python3 -I model-library/chicago-halsted-area/refs/ortho.py <dir> <lon0> <lat0> <lon1> <lat1> <px> <out.jpg> [service]"""
import json, math, sys, urllib.parse, urllib.request, io
from PIL import Image, ImageDraw

D, lo0, la0, lo1, la1, W, OUT = sys.argv[1], *map(float, sys.argv[2:6]), int(sys.argv[6]), sys.argv[7]
SVC = sys.argv[8] if len(sys.argv) > 8 else "CookOrtho2025"
STOP = (-87.647364, 41.895754)
KF = 111320 * math.cos(41.863968 * math.pi / 180)
H = int(W * (la1 - la0) * 111070 / ((lo1 - lo0) * 111320 * math.cos(la0 * math.pi / 180)))
q = urllib.parse.urlencode({"bbox": f"{lo0},{la0},{lo1},{la1}", "bboxSR": 4326, "imageSR": 3857, "size": f"{W},{H}",
                            "format": "jpg", "f": "image"})
base = SVC if SVC.startswith("http") else f"https://gis.cookcountyil.gov/imagery/rest/services/{SVC}/ImageServer"
url = f"{base}/exportImage?{q}"
req = urllib.request.Request(url, headers={"User-Agent": "BuildTheTunnel-modeling/1.0 (cab-ride film; steven@chicagocityscape.com)"})
img = Image.open(io.BytesIO(urllib.request.urlopen(req, timeout=120).read())).convert("RGB")
W, H = img.size
dr = ImageDraw.Draw(img)
def px(x, z):
    lon, lat = STOP[0] + x / KF, STOP[1] - z / 111070
    return ((lon - lo0) / (lo1 - lo0) * W, (la1 - lat) / (la1 - la0) * H)
for b in json.load(open(D + "/osm-city.json")):
    p = b["p"]; pts = [px(p[i], p[i + 1]) for i in range(0, len(p), 2)]
    if len(pts) > 2: dr.line(pts, fill=(255, 230, 0), width=2)
    c = px(b["cx"], b["cz"])
    if 0 < c[0] < W and 0 < c[1] < H: dr.text((c[0] - 10, c[1] - 5), str(b["i"]), fill=(255, 40, 40))
img.save(OUT, quality=85)
print(OUT, img.size)
