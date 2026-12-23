"""Cook County orthophoto crop of the site (EPSG:3435 feet): yellow, the 2025 parcels of the lot; blue, OpenStreetMap's buildings; pink, the
model's outline and curbs.  usage: python3 ortho.py <year> <out.jpg> [footprint.json] [osm.json]"""
import sys, json, math, urllib.parse, urllib.request, io
from PIL import Image, ImageDraw
year, out = sys.argv[1:3]
E = [1157740, 1914460, 1158000, 1914700]; S = 5   # feet; pixels per foot
q = urllib.parse.urlencode(dict(bbox=",".join(map(str, E)), bboxSR=3435, imageSR=3435, size=f"{(E[2]-E[0])*S},{(E[3]-E[1])*S}", format="jpg", f="image"))
im = Image.open(io.BytesIO(urllib.request.urlopen(f"https://gis.cookcountyil.gov/imagery/rest/services/CookOrtho{year}/ImageServer/exportImage?{q}", timeout=60).read())).convert("RGB")
d = ImageDraw.Draw(im)
line = lambda ps, c, w=3: d.line([((x - E[0]) * S, (E[3] - y) * S) for x, y in ps], fill=c, width=w)
# PINs 13-36-219-001, -002 and -003 (its part on Milwaukee Ave)
LOTS = [[(1157877.66, 1914646.59), (1157796.02, 1914551.09), (1157776.36, 1914566.83), (1157858.06, 1914662.37)],
        [(1157897.29, 1914630.85), (1157916.9, 1914615.07), (1157835.36, 1914519.67), (1157796.02, 1914551.09), (1157877.66, 1914646.59)],
        [(1157872.4, 1914494.95), (1157837.9, 1914522.68), (1157916.9, 1914615.07), (1157951.4, 1914587.3)]]
for r in LOTS: line(r + r[:1], (255, 220, 0))
# lon/lat to state plane, turned and scaled on the lot's Milwaukee Ave line
A, B, a, b = (-87.6954127, 41.9215883), (-87.6950718, 41.9213804), (1157858.06, 1914662.37), (1157951.4, 1914587.3)
kx, ky = 111320 * math.cos(math.radians(A[1])), 111070
c = complex(b[0] - a[0], b[1] - a[1]) / complex((B[0] - A[0]) * kx, (B[1] - A[1]) * ky)
def sp(p): z = c * complex((p[0] - A[0]) * kx, (p[1] - A[1]) * ky); return a[0] + z.real, a[1] + z.imag
if len(sys.argv) > 4:
    for e in json.load(open(sys.argv[4]))["elements"]: line([sp((g["lon"], g["lat"])) for g in e["geometry"]], (0, 230, 255))
if len(sys.argv) > 3:
    for r in json.load(open(sys.argv[3])): line([sp(p) for p in r], (255, 0, 200), 4)
im.save(out, quality=88)
