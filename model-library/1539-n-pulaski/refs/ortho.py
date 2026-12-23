"""Cook County's 2025 aerial round 1539 N Pulaski, with the lot (red: parcels 16-02-100-006 to -010) and the walls the model uses
(yellow: the kept front of the arcade; cyan: the new building).
Usage: python3 refs/ortho.py   (writes refs/ortho-2025.jpg)"""
import io, math, os, urllib.request
from PIL import Image, ImageDraw
X0, Y0, X1, Y1, S = 1149400, 1909900, 1149680, 1910200, 5
q = f"bbox={X0},{Y0},{X1},{Y1}&bboxSR=3435&imageSR=3435&size={(X1-X0)*S},{(Y1-Y0)*S}&format=png&f=image"
im = Image.open(io.BytesIO(urllib.request.urlopen("https://gis.cookcountyil.gov/imagery/rest/services/CookOrtho2025/ImageServer/exportImage?" + q, timeout=90).read())).convert("RGB")
d = ImageDraw.Draw(im); px = lambda p: ((p[0]-X0)*S, (Y1-p[1])*S)
LOT = [(1149460.1,1910148.8),(1149579.4,1910151.4),(1149584.6,1910146.5),(1149590.0,1909959.2),(1149465.8,1909956.5)]
d.line([px(p) for p in LOT+LOT[:1]], fill=(255,0,0), width=2)
A, B = LOT[0], LOT[4]; L = math.dist(A, B); U = ((B[0]-A[0])/L, (B[1]-A[1])/L); V = (-U[1], U[0])
w = lambda u, v: (A[0]+u*U[0]+v*V[0], A[1]+u*U[1]+v*V[1])   # the model's feet: u south from the lot's north-west corner, v east from Pulaski
for pts, c in [([(0,1),(96,1),(96,33.8),(0,33.8)], (255,230,0)), ([(0,33.8),(114,33.8),(114,10.17),(188,10.17),(188,64.17),(103.3,64.17),(103.3,87.7),(0,87.7)], (0,220,255))]:
    d.line([px(w(*p)) for p in pts+pts[:1]], fill=c, width=2)
print("lot front", round(L,1), "ft"); im.save(os.path.join(os.path.dirname(os.path.abspath(__file__)), "ortho-2025.jpg"), quality=85)
