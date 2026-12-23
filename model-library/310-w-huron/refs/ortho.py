"""Cook County orthophoto crop of the site (EPSG:3435 feet) with the 2025 parcels and, if given, the model's footprint and OpenStreetMap's
buildings over it.  usage: python3 ortho.py <year> <out.jpg> [footprint.json] [osm.json]"""
import sys, json, urllib.parse, urllib.request, io
from PIL import Image, ImageDraw
year, out = sys.argv[1:3]
E = [1173790, 1904990, 1174230, 1905310]; S = 4   # feet; pixels per foot
q = urllib.parse.urlencode(dict(bbox=",".join(map(str, E)), bboxSR=3435, imageSR=3435, size=f"{(E[2]-E[0])*S},{(E[3]-E[1])*S}", format="jpg", f="image"))
im = Image.open(io.BytesIO(urllib.request.urlopen(f"https://gis.cookcountyil.gov/imagery/rest/services/CookOrtho{year}/ImageServer/exportImage?{q}", timeout=60).read())).convert("RGB")
d = ImageDraw.Draw(im)
px = lambda p: ((p[0] - E[0]) * S, (E[3] - p[1]) * S)
line = lambda ps, c, w=3: d.line([px(p) for p in ps], fill=c, width=w)
# PINs 17-09-208-005 to -015: each lot's south-east, south-west, north-west and north-east corners
SE = [(1173887.1, 1905050.66), (1173912.2, 1905051.3), (1173937.24, 1905051.94), (1173962.34, 1905052.58), (1173987.38, 1905053.23), (1174012.48, 1905053.87), (1174037.56, 1905054.51), (1174062.6, 1905055.18), (1174087.67, 1905055.83), (1174112.72, 1905056.47), (1174162.83, 1905057.71)]
NE = [(1173884.39, 1905149.76), (1173909.46, 1905150.4), (1173934.53, 1905151.08), (1173959.6, 1905151.72), (1173984.67, 1905152.36), (1174009.77, 1905153.04), (1174034.84, 1905153.68), (1174059.86, 1905154.32), (1174084.96, 1905155), (1174110, 1905155.64), (1174160.12, 1905156.96)]
SW, NW = (1173838.32, 1905049.43), (1173835.44, 1905148.49)
line([SW, NW, *NE, *SE[::-1], SW], (255, 220, 0))
for a, b in zip(SE, NE): line([a, b], (255, 220, 0), 1)
def sp(lon, lat):                                  # lon/lat to state plane, fitted on the lot's corners
    ax, ay = -87.6357991, 41.8951566
    x, y = (lon - ax) * 111320 * 0.7443716 * 3.28084, (lat - ay) * 111070 * 3.28084
    return (1174160.12 + SX * (x * CA - y * SA), 1905156.96 + SX * (x * SA + y * CA))
import math
def fit():                                         # turn and scale from the north line and the east line
    ll = [(-87.6369918, 41.8951406), (-87.6357991, 41.8951566)]; k = 111320 * 0.7443716 * 3.28084
    a = math.atan2((ll[1][1] - ll[0][1]) * 111070 * 3.28084, (ll[1][0] - ll[0][0]) * k); b = math.atan2(NE[-1][1] - NW[1], NE[-1][0] - NW[0])
    s = math.hypot(NE[-1][0] - NW[0], NE[-1][1] - NW[1]) / math.hypot((ll[1][0] - ll[0][0]) * k, (ll[1][1] - ll[0][1]) * 111070 * 3.28084)
    return s, math.cos(b - a), math.sin(b - a)
SX, CA, SA = fit()
if len(sys.argv) > 4:
    for e in json.load(open(sys.argv[4]))["elements"]:
        if "geometry" in e and "building" in e.get("tags", {}): line([sp(g["lon"], g["lat"]) for g in e["geometry"]], (0, 230, 255))
if len(sys.argv) > 3:
    for r in json.load(open(sys.argv[3])): line([sp(*p) for p in r], (255, 0, 200), 4)
im.save(out, quality=88)
