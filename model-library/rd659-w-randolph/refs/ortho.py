"""Cook County orthophoto crop of the block (EPSG:3435 feet), with optional outlines drawn over it.
usage: python3 ortho.py <year> <out.jpg> [rings.json: [[[x,y],...], colour] ...]"""
import sys, json, urllib.parse, urllib.request, io, ssl
from PIL import Image, ImageDraw
year, out = sys.argv[1:3]
E = [1171580, 1900960, 1171960, 1901260]; S = 4
q = urllib.parse.urlencode(dict(bbox=",".join(map(str, E)), bboxSR=3435, imageSR=3435, size=f"{(E[2]-E[0])*S},{(E[3]-E[1])*S}", format="jpg", f="image"))
ctx = ssl.create_default_context(cafile="/opt/homebrew/etc/ca-certificates/cert.pem")
im = Image.open(io.BytesIO(urllib.request.urlopen(f"https://gis.cookcountyil.gov/imagery/rest/services/CookOrtho{year}/ImageServer/exportImage?{q}", timeout=60, context=ctx).read())).convert("RGB")
d = ImageDraw.Draw(im)
if len(sys.argv) > 3:
    for ring, c in json.load(open(sys.argv[3])): d.line([((x - E[0]) * S, (E[3] - y) * S) for x, y in ring], fill=c, width=3)
im.save(out, quality=88); print(im.size)
