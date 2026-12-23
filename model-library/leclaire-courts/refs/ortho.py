"""Cook County orthophoto crop of the site (EPSG:3435 feet), with the County's parcel and, if given, the model's outlines and OpenStreetMap's
streets and buildings.  usage: python3 ortho.py <year> <out.jpg> [footprint.json] [osm.json]"""
import sys, json, math, urllib.parse, urllib.request, io
from PIL import Image, ImageDraw
year, out = sys.argv[1:3]
E = [1144650, 1874330, 1145190, 1875090]; S = 2   # feet; pixels per foot
q = urllib.parse.urlencode(dict(bbox=",".join(map(str, E)), bboxSR=3435, imageSR=3435, size=f"{(E[2]-E[0])*S},{(E[3]-E[1])*S}", format="jpg", f="image"))
im = Image.open(io.BytesIO(urllib.request.urlopen(f"https://gis.cookcountyil.gov/imagery/rest/services/CookOrtho{year}/ImageServer/exportImage?{q}", timeout=60).read())).convert("RGB")
d = ImageDraw.Draw(im)
line = lambda ps, c, w=2: d.line([((p[0] - E[0]) * S, (E[3] - p[1]) * S) for p in ps], fill=c, width=w)
SE, NE, SW, NW = (1145061.47, 1874404.38), (1145046.29, 1875003.74), (1144744.92, 1874397.04), (1144729.01, 1874996.1)   # PIN 19-04-415-041
line([SE, NE, NW, SW, SE], (255, 220, 0), 3)
lSE, lNE = (-87.7434475, 41.8113669), (-87.7434881, 41.8130119)
def sp(lon, lat):                                  # lon/lat to state plane, fitted on the parcel's east line
    k = 111320 * math.cos(math.radians(41.8122)) * 3.28084
    vx, vy = (lNE[0] - lSE[0]) * k, (lNE[1] - lSE[1]) * 111070 * 3.28084
    wx, wy = NE[0] - SE[0], NE[1] - SE[1]
    s = math.hypot(wx, wy) / math.hypot(vx, vy); a = math.atan2(wy, wx) - math.atan2(vy, vx)
    x, y = (lon - lSE[0]) * k, (lat - lSE[1]) * 111070 * 3.28084
    return (SE[0] + s * (x * math.cos(a) - y * math.sin(a)), SE[1] + s * (x * math.sin(a) + y * math.cos(a)))
if len(sys.argv) > 4:
    for e in json.load(open(sys.argv[4]))["elements"]: line([sp(g["lon"], g["lat"]) for g in e["geometry"]], (0, 230, 255))
if len(sys.argv) > 3:
    for r in json.load(open(sys.argv[3])): line([sp(*p) for p in r], (255, 0, 200), 2)
im.save(out, quality=86)
