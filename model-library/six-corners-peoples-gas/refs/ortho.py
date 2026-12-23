"""The lot and walls the model uses, on Cook County's 2025 aerial and parcels. Usage: python3 refs/ortho.py (writes refs/plan-on-aerial-2025.jpg)"""
import io, os, re, urllib.request
from PIL import Image, ImageDraw
here = os.path.dirname(os.path.abspath(__file__)); X0, Y0, X1, Y1, S = 1144380, 1925360, 1144940, 1926180, 3
q = f"bbox={X0},{Y0},{X1},{Y1}&bboxSR=3435&imageSR=3435&size={(X1-X0)*S},{(Y1-Y0)*S}&format=png&f=image"
im = Image.open(io.BytesIO(urllib.request.urlopen("https://gis.cookcountyil.gov/imagery/rest/services/CookOrtho2025/ImageServer/exportImage?" + q, timeout=90).read())).convert("RGB")
d = ImageDraw.Draw(im); C, W = 0.99972, 0.02385      # the lot's Kilpatrick line in state plane feet
def px(p): u, v = p; x, y = 1144424.98 + u*C + v*W, 1926130.89 + u*W - v*C; return ((x-X0)*S, (Y1-y)*S)
src = open(here + "/../six-corners-peoples-gas.js").read()
def ring(n): return [tuple(map(float, m)) for m in re.findall(r"\[([-\d.]+), ([-\d.]+)\]", re.search(rf"const {n} = \[(.*?)\];", src, re.S)[1])]
PARCELS = [[(1144719.5,1925527.54),(1144580.7,1925523.85),(1144492.85,1925521.54),(1144438.47,1925565.4),(1144424.98,1926130.89),(1144704.97,1926136.9)], [(1144899.98,1926058.32),(1144914.92,1925532.72),(1144719.5,1925527.54),(1144704.97,1926136.9),(1144867.59,1926140.42)]]
for P in PARCELS: d.line([((x-X0)*S, (Y1-y)*S) for x, y in P + P[:1]], fill=(255, 0, 0), width=3)
shops = [[(302,3),(441,3),(466,69),(468.5,69),(468.5,96.5),(432,96.5),(432,90),(302,90)], [(93.8,3),(233.3,3),(233.3,59),(93.8,59)], [(3,3),(71.4,3),(71.4,59),(3,59)], [(3,105),(51.6,105),(51.6,232.6),(3,232.6)], [(15.5,306),(74,306),(74,549.5),(15.5,549.5)]]
for r in [ring("R1"), ring("WING"), ring("COURT"), *shops]: d.line([px(p) for p in r + r[:1]], fill=(0, 220, 255), width=3)
r = ring("LOT"); d.line([px(p) for p in r + r[:1]], fill=(255, 230, 0), width=2); im.save(here + "/plan-on-aerial-2025.jpg", quality=85)
