"""Lot lines, 2022 LiDAR and the County's orthophoto for one building, on one plot.
usage: python3 site.py <osm way outline json> <out prefix> <x0> <y0> <x1> <y1>   (EPSG:3435 feet)
LiDAR: ISGS image services (IL_Cook_DSM_2022, IL_Cook_DTM_2022). Orthophoto: Cook County CookOrtho2025."""
import sys, json, urllib.parse, urllib.request, io, ssl
from PIL import Image, ImageDraw
rings = json.load(open(sys.argv[1])); out = sys.argv[2]; E = list(map(float, sys.argv[3:7])); S = 6
W, H = int(E[2]-E[0]), int(E[3]-E[1])
def grab(n):
    q = urllib.parse.urlencode(dict(bbox=",".join(map(str, E)), bboxSR=3435, imageSR=3435, size=f"{W},{H}", format="tiff", pixelType="F32", interpolation="RSP_NearestNeighbor", f="image"))
    return Image.open(io.BytesIO(urllib.request.urlopen(f"https://data.isgs.illinois.edu/arcgis/rest/services/Elevation/IL_Cook_{n}_2022/ImageServer/exportImage?{q}", timeout=90).read()))
dsm, dtm = grab("DSM"), grab("DTM"); a, b = dsm.load(), dtm.load()
h = [[(a[x, y]-b[x, y])*0.3048 for x in range(W)] for y in range(H)]
json.dump(dict(extent=E, height_m=[[round(v, 2) for v in r] for r in h], dtm_ft=[[round(b[x, y], 1) for x in range(W)] for y in range(H)]), open(out+"-lidar.json", "w"))
import colorsys
top = max(max(r) for r in h); im = Image.new("RGB", (W, H)); p = im.load()
for y in range(H):
    for x in range(W):
        t = max(0, h[y][x]); p[x, y] = tuple(int(255*c) for c in colorsys.hsv_to_rgb(0.7*(1-min(1, t/30)), 1, 0.35+0.65*((t*2) % 1)))
im = im.resize((W*S, H*S), 0)
q = urllib.parse.urlencode(dict(bbox=",".join(map(str, E)), bboxSR=3435, imageSR=3435, size=f"{W*S},{H*S}", format="jpg", f="image"))
ctx = ssl.create_default_context(cafile="/opt/homebrew/etc/ca-certificates/cert.pem")
o = Image.open(io.BytesIO(urllib.request.urlopen(f"https://gis.cookcountyil.gov/imagery/rest/services/CookOrtho2025/ImageServer/exportImage?{q}", timeout=60, context=ctx).read())).convert("RGB")
o.save(out+"-ortho-plain.jpg", quality=90)
for i in (im, o):
    d = ImageDraw.Draw(i)
    for r, c in rings: d.line([((x-E[0])*S, (E[3]-y)*S) for x, y in r], fill=c, width=2)
s = Image.new("RGB", (W*S*2, H*S)); s.paste(im, (0, 0)); s.paste(o, (W*S, 0)); s.save(out+"-plan.jpg", quality=88); print(s.size, top)
