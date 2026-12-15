# Plot Terminal 2's OSM ways in local metres (x east, z south) about the model's centre, and write osm-local.json.
#   python3 -I osm-plot.py <overpass-geom.json> <out-dir>
import json, math, sys
from PIL import Image, ImageDraw

C = (-87.9060, 41.9755)
K0 = 111320 * math.cos(math.radians(C[1]))
src, out = sys.argv[1], sys.argv[2]
d = json.load(open(src))
json.dump(d, open(f"{out}/osm-geom.json", "w"))
ways = {}
for e in d["elements"]:
    pts = [((g["lon"] - C[0]) * K0, (C[1] - g["lat"]) * 111070) for g in e["geometry"]]
    ways[e["id"]] = {"tags": e.get("tags", {}), "pts": [[round(x, 2), round(z, 2)] for x, z in pts]}
json.dump(ways, open(f"{out}/osm-local.json", "w"))
S, W = 1.6, 1600
img = Image.new("RGB", (W, W), "white"); dr = ImageDraw.Draw(img)
P = lambda p: (W / 2 + p[0] * S, W / 2 + p[1] * S)
for g in range(-500, 501, 50):
    dr.line([P((g, -500)), P((g, 500))], fill=(225, 225, 225)); dr.line([P((-500, g)), P((500, g))], fill=(225, 225, 225))
for i, w in ways.items():
    col = (200, 0, 0) if w["tags"].get("aeroway") == "terminal" else (0, 0, 200)
    dr.line([P(p) for p in w["pts"]], fill=col, width=2)
    xs = [p[0] for p in w["pts"]]; zs = [p[1] for p in w["pts"]]
    cx, cz = sum(xs) / len(xs), sum(zs) / len(zs)
    dr.text(P((cx, cz)), str(i)[-4:], fill=(0, 0, 0))
    print(i, len(w["pts"]), "x", round(min(xs)), round(max(xs)), "z", round(min(zs)), round(max(zs)), w["tags"].get("name", w["tags"].get("building")))
img.save(f"{out}/osm-plot.png")
