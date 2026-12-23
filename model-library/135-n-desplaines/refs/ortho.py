"""Fetch a Cook County orthophoto of the site (EPSG:3435 feet) and draw the 2025 parcels (yellow), OpenStreetMap's outline
(blue) and the model's own footprint (pink) over it.  usage: python3 ortho.py <year> <out.jpg> [footprint.json]"""
import sys, json, urllib.parse, urllib.request, io
from PIL import Image, ImageDraw
year, out = sys.argv[1:3]
E = [1171870, 1901050, 1172090, 1901250]; S = 6   # feet; pixels per foot
q = urllib.parse.urlencode(dict(bbox=",".join(map(str, E)), bboxSR=3435, imageSR=3435, size=f"{(E[2]-E[0])*S},{(E[3]-E[1])*S}", format="jpg", f="image"))
im = Image.open(io.BytesIO(urllib.request.urlopen(f"https://gis.cookcountyil.gov/imagery/rest/services/CookOrtho{year}/ImageServer/exportImage?{q}", timeout=60).read())).convert("RGB")
d = ImageDraw.Draw(im)
px = lambda p: ((p[0] - E[0]) * S, (E[3] - p[1]) * S)
line = lambda ps, c, w=3: d.line([px(p) for p in ps], fill=c, width=w)
line([(1172009.07,1901117.5),(1171943.67,1901116.43),(1171941.34,1901192.5),(1172006.72,1901193.54),(1172009.07,1901117.5)], (255, 220, 0))
line([(1172029.19,1901117.77),(1172009.07,1901117.5),(1172006.72,1901193.54),(1172026.84,1901193.85),(1172029.19,1901117.77)], (255, 220, 0))
# lon/lat to state plane: an affine fit on three parcel corners
A = [(-87.644065,41.8843271,1171941.34,1901192.5), (-87.643751,41.8843289,1172026.84,1901193.85), (-87.6437446,41.8841201,1172029.19,1901117.77)]
def sp(lon, lat):
    (a,b,X0,Y0),(c,e,X1,Y1),(f,g,X2,Y2) = A
    m = (c-a)*(g-b)-(f-a)*(e-b); s = ((lon-a)*(g-b)-(f-a)*(lat-b))/m; t = ((c-a)*(lat-b)-(lon-a)*(e-b))/m
    return (X0+s*(X1-X0)+t*(X2-X0), Y0+s*(Y1-Y0)+t*(Y2-Y0))
line([sp(*p) for p in [(-87.644055,41.8843188),(-87.6437461,41.8843232),(-87.6437415,41.8841113),(-87.6437512,41.8841112),(-87.6440494,41.884107),(-87.644055,41.8843188)]], (0, 230, 255))
if len(sys.argv) > 3:
    for r in json.load(open(sys.argv[3])): line([sp(*p) for p in r], (255, 0, 200), 3)
im.save(out, quality=88)
