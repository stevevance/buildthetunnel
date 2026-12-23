"""Cook County orthophoto crop of the site (EPSG:3435 feet) with the 2025 parcels, and, if given, the model's lines.
usage: uv run --no-project --with pillow python ortho.py <year> <out.jpg> [plan.json: rings in state-plane feet,]"""
import sys, json, os, re, urllib.parse, urllib.request
from PIL import Image, ImageDraw
here = os.path.dirname(os.path.abspath(__file__)); year, out = sys.argv[1:3]
E = [1171840, 1828520, 1173140, 1829360]; S = 1.5   # feet; pixels per foot
raw = here + "/../private/ortho-raw.jpg"
if not os.path.exists(raw):
    q = urllib.parse.urlencode(dict(bbox=",".join(map(str, E)), bboxSR=3435, imageSR=3435, size=f"{int((E[2]-E[0])*S)},{int((E[3]-E[1])*S)}", format="jpg", f="image"))
    urllib.request.urlretrieve(f"https://gis.cookcountyil.gov/imagery/rest/services/CookOrtho{year}/ImageServer/exportImage?{q}", raw)
im = Image.open(raw).convert("RGB")
d = ImageDraw.Draw(im); px = lambda p: ((p[0] - E[0]) * S, (E[3] - p[1]) * S)
if os.path.exists(here + "/../private/parcels.txt"):
    for l in open(here + "/../private/parcels.txt"):
        if "POLYGON" in l:
            for ring in re.findall(r"\(([^()]+)\)", l): d.line([px(tuple(map(float, p.split()))) for p in ring.split(",")], fill=(255, 220, 0), width=2)
if len(sys.argv) > 3:
    for r in json.load(open(sys.argv[3])): d.line([px(p) for p in r], fill=(255, 0, 200), width=2)
im.save(out, quality=86)
