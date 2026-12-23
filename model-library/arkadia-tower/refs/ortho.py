"""Cook County orthophoto crop of the site (EPSG:3435 feet) with the 2025 lot lines (yellow), OpenStreetMap's outline (cyan) and, if given, plan
outlines of the model (pink).  usage: python3 ortho.py <year> <out.jpg> [plain|footprint.json]   footprint.json: a list of rings of [lon, lat]"""
import sys, json, urllib.parse, urllib.request, io
from PIL import Image, ImageDraw, ImageEnhance
year, out = sys.argv[1:3]; mode = sys.argv[3] if len(sys.argv) > 3 else ""
E = [1171080, 1899070, 1171380, 1899345]; S = 5   # feet; pixels per foot
q = urllib.parse.urlencode(dict(bbox=",".join(map(str, E)), bboxSR=3435, imageSR=3435, size=f"{(E[2]-E[0])*S},{(E[3]-E[1])*S}", format="jpg", f="image"))
im = Image.open(io.BytesIO(urllib.request.urlopen(f"https://gis.cookcountyil.gov/imagery/rest/services/CookOrtho{year}/ImageServer/exportImage?{q}", timeout=60).read())).convert("RGB")
if mode == "plain": im.save(out, quality=90); sys.exit()
d = ImageDraw.Draw(im); px = lambda p: ((p[0] - E[0]) * S, (E[3] - p[1]) * S)
line = lambda ps, c, w=2: d.line([px(p) for p in ps], fill=c, width=w)
LOT = [(1171118.1, 1899116.8), (1171321.4, 1899121.8), (1171315.6, 1899299.7), (1171112.4, 1899294.7)]   # south-west, south-east, north-east, north-west
LL = [(-87.6471488, 41.8786493), (-87.6464024, 41.8786587), (-87.6464183, 41.8791469), (-87.6471647, 41.8791377)]
import math                                         # lon/lat to state plane: an affine fit on the lot's corners
def solve(k):
    A = [[a, b, 1] for a, b in ((p[0] - LL[0][0], p[1] - LL[0][1]) for p in LL)]
    # least squares by normal equations
    N = [[sum(r[i] * r[j] for r in A) for j in range(3)] + [sum(r[i] * LOT[n][k] - r[i] * LOT[0][k] for n, r in enumerate(A))] for i in range(3)]
    for i in range(3):
        p = max(range(i, 3), key=lambda r: abs(N[r][i])); N[i], N[p] = N[p], N[i]
        N[i] = [v / N[i][i] for v in N[i]]
        for r in range(3):
            if r != i: N[r] = [v - N[r][i] * w for v, w in zip(N[r], N[i])]
    return [N[i][3] for i in range(3)]
X, Y = solve(0), solve(1)
sp = lambda lon, lat: tuple(c[0] * (lon - LL[0][0]) + c[1] * (lat - LL[0][1]) + c[2] + LOT[0][k] for k, c in enumerate((X, Y)))
OSM = [[-87.6471533, 41.8791394], [-87.6464315, 41.8791538], [-87.646414, 41.878667], [-87.6471359, 41.8786527], [-87.6471533, 41.8791394]]
line(LOT + LOT[:1], (255, 220, 0)); line([sp(*p) for p in OSM], (0, 230, 255))
if mode:
    for r in json.load(open(mode)): line([sp(*p) for p in r], (255, 0, 200), 3)
im.save(out, quality=88)
