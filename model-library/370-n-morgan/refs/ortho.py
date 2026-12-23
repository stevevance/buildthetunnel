"""Fetch a Cook County orthophoto crop of the site (EPSG:3435 feet) and draw the 2025 parcels, OSM's outline of the
building and the model's own footprint over it.  usage: python3 ortho.py <year> <out.jpg> [footprint.json] [dark]"""
import sys, json, urllib.parse, urllib.request, io
from PIL import Image, ImageDraw
year, out = sys.argv[1:3]
E = [1169340, 1902600, 1169760, 1902960]; S = 4   # feet; pixels per foot
q = urllib.parse.urlencode(dict(bbox=",".join(map(str, E)), bboxSR=3435, imageSR=3435, size=f"{(E[2]-E[0])*S},{(E[3]-E[1])*S}", format="jpg", f="image"))
im = Image.open(io.BytesIO(urllib.request.urlopen(f"https://gis.cookcountyil.gov/imagery/rest/services/CookOrtho{year}/ImageServer/exportImage?{q}", timeout=60).read())).convert("RGB")
d = ImageDraw.Draw(im)
px = lambda p: ((p[0] - E[0]) * S, (E[3] - p[1]) * S)
line = lambda ps, c, w=3: d.line([px(p) for p in ps], fill=c, width=w)
P = {"002": [(1169671.47,1902739.91),(1169419.66,1902733.46),(1169416.06,1902855.01),(1169667.95,1902860.65),(1169671.47,1902739.91)],
     "004": [(1169671.47,1902739.91),(1169673.49,1902670.57),(1169421.74,1902663.8),(1169419.66,1902733.46)],
     "016": [(1169666.76,1902900.61),(1169515.44,1902897.23),(1169512.18,1903013.2)]}
for r in P.values(): line(r, (255, 220, 0))
# lon/lat to state plane, fitted on the parcel corners (good to about 0.1 ft over this block)
def sp(lon, lat):
    ax, ay = -87.6523645, 41.8889544; X, Y = 1169667.95, 1902860.65
    return (X + (lon-ax)*111320*.744444*3.28084*1.0027, Y + (lat-ay)*111070*3.28084)
line([sp(*p) for p in [(-87.6524408,41.8889337),(-87.6532736,41.8889228),(-87.6532653,41.8885729),(-87.6524326,41.8885838),(-87.6524408,41.8889337)]], (0, 230, 255))
if len(sys.argv) > 3:
    for r in json.load(open(sys.argv[3])): line([sp(*p) for p in r], (255, 0, 200), 4)
im.save(out, quality=90)
