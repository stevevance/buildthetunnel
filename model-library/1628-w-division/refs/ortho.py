"""Cook County's 2025 aerial round 1628 W Division, with the parcel lines (red: the project's parcel, 17-06-235-116) and the
walls the model uses (yellow: ground floor; cyan: tower). Usage: python3 refs/ortho.py   (writes refs/ortho-2025.jpg)"""
import io, math, os, urllib.request
from PIL import Image, ImageDraw
X0, Y0, X1, Y1, S = 1164980, 1908200, 1165260, 1908450, 6
q = f"bbox={X0},{Y0},{X1},{Y1}&bboxSR=3435&imageSR=3435&size={(X1-X0)*S},{(Y1-Y0)*S}&format=png&f=image"
im = Image.open(io.BytesIO(urllib.request.urlopen("https://gis.cookcountyil.gov/imagery/rest/services/CookOrtho2025/ImageServer/exportImage?" + q, timeout=90).read())).convert("RGB")
d = ImageDraw.Draw(im)
px = lambda p: ((p[0]-X0)*S, (Y1-p[1])*S)
LOT = [(1165019.09,1908280.81),(1165148.36,1908426.49),(1165190.84,1908390.78),(1165191.74,1908379.56),(1165071.22,1908238.58),(1165070.55,1908237.81)]
NEXT = [(1165248.17,1908239.4),(1165113.34,1908241.71),(1165090.35,1908260.99),(1165191.74,1908379.56),(1165191.29,1908385.1),(1165296.9,1908296.34)]
d.line([px(p) for p in LOT+LOT[:1]], fill=(255,0,0), width=2); d.line([px(p) for p in NEXT], fill=(255,150,0), width=2)
W, N = LOT[0], LOT[1]; L = math.dist(W, N); du = ((N[0]-W[0])/L, (N[1]-W[1])/L); dv = (-du[1], du[0])
IN_U, IN_V, DEPTH = 0.5, 0.5, 81.75       # the walls' distance inside the lot lines; the ground floor's depth
def wall(u, v):                           # the model's feet: u north-east from the garage's south-west wall, v north-west from the tower's south-east face
    a, b = u+IN_U, v-DEPTH-IN_V
    return (W[0]+a*du[0]+b*dv[0], W[1]+a*du[1]+b*dv[1])
G = [(0,10.2),(50.5,10.2),(50.5,0),(154.9,0),(154.9,66),(149.4,66),(149.4,81.75),(0,81.75)]
T = [(17.4,10.2),(51,10.2),(51,0),(130.5,0),(130.5,10.2),(156,10.2),(156,65.55),(17.4,65.55)]
d.line([px(wall(*p)) for p in G+G[:1]], fill=(255,230,0), width=2); d.line([px(wall(*p)) for p in T+T[:1]], fill=(0,220,255), width=2)
im.save(os.path.join(os.path.dirname(os.path.abspath(__file__)), "ortho-2025.jpg"), quality=88)
