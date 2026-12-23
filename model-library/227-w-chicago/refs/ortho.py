"""Cook County orthophoto crop of the site (EPSG:3435 feet) with the 2025 parcels and, if given, the model's footprint and OpenStreetMap's
buildings over it.  usage: python3 ortho.py <year> <out.jpg> [footprint.json] [osm.json]"""
import sys, json, urllib.parse, urllib.request, io
from PIL import Image, ImageDraw
year, out = sys.argv[1:3]
E = [1174160, 1905440, 1174440, 1905700]; S = 5   # feet; pixels per foot
q = urllib.parse.urlencode(dict(bbox=",".join(map(str, E)), bboxSR=3435, imageSR=3435, size=f"{(E[2]-E[0])*S},{(E[3]-E[1])*S}", format="jpg", f="image"))
im = Image.open(io.BytesIO(urllib.request.urlopen(f"https://gis.cookcountyil.gov/imagery/rest/services/CookOrtho{year}/ImageServer/exportImage?{q}", timeout=60).read())).convert("RGB")
d = ImageDraw.Draw(im)
px = lambda p: ((p[0] - E[0]) * S, (E[3] - p[1]) * S)
line = lambda ps, c, w=3: d.line([px(p) for p in ps], fill=c, width=w)
# PIN 17-09-202-026: the lot, from its north-west corner clockwise
LOT = [(1174215.3, 1905627.2), (1174327.3, 1905630.2), (1174329.5, 1905550.5), (1174344.5, 1905550.9), (1174345.8, 1905500.9), (1174218.8, 1905497.6)]
line(LOT + LOT[:1], (255, 220, 0))
import math
NW, NE = (-87.6355824, 41.8964457), (-87.635171, 41.8964514); K = 111320 * math.cos(math.radians(41.89627)) / .3048; KY = 111070 / .3048
def fit():                                         # turn and scale from the lot's north line
    x, y = (NE[0] - NW[0]) * K, (NE[1] - NW[1]) * KY; X, Y = LOT[1][0] - LOT[0][0], LOT[1][1] - LOT[0][1]
    a = math.atan2(Y, X) - math.atan2(y, x); k = math.hypot(X, Y) / math.hypot(x, y); return k * math.cos(a), k * math.sin(a)
CA, SA = fit()
def sp(lon, lat):
    x, y = (lon - NW[0]) * K, (lat - NW[1]) * KY; return (LOT[0][0] + x * CA - y * SA, LOT[0][1] + x * SA + y * CA)
if len(sys.argv) > 4:
    for e in json.load(open(sys.argv[4]))["elements"]:
        if "geometry" in e and "building" in e.get("tags", {}): line([sp(g["lon"], g["lat"]) for g in e["geometry"]], (0, 230, 255))
if len(sys.argv) > 3:
    for r in json.load(open(sys.argv[3])): line([sp(*p) for p in r], (255, 0, 200), 4)
im.save(out, quality=88)
