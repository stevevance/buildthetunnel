"""Cook County's 2025 aerial round 566 W Van Buren, with the parcel lines (red) and the walls the model uses (yellow).
Usage: python3 refs/ortho.py   (writes refs/ortho-2025.jpg)"""
import io, math, os, urllib.request
from PIL import Image, ImageDraw
X0, Y0, X1, Y1, S = 1172380, 1898400, 1172660, 1898670, 5
q = f"bbox={X0},{Y0},{X1},{Y1}&bboxSR=3435&imageSR=3435&size={(X1-X0)*S},{(Y1-Y0)*S}&format=png&f=image"
im = Image.open(io.BytesIO(urllib.request.urlopen("https://gis.cookcountyil.gov/imagery/rest/services/CookOrtho2025/ImageServer/exportImage?" + q, timeout=90).read())).convert("RGB")
d = ImageDraw.Draw(im)
px = lambda p: ((p[0]-X0)*S, (Y1-p[1])*S)
LOT = [(1172427.52,1898466.01),(1172578.98,1898469.86),(1172575.78,1898569.25),(1172587.90,1898569.53),(1172585.53,1898643.34),(1172421.96,1898639.29)]
d.line([px(p) for p in LOT+LOT[:1]], fill=(255,0,0), width=2)
t = math.atan2(1172427.52-1172421.96, 1898639.29-1898466.01)   # the lot's Jefferson St line
def wall(u, v):   # feet east of the west wall, north of the south wall
    a, b = u+0.34, v+0.1
    return (1172427.52 + a*math.cos(t) - b*math.sin(t), 1898466.01 + a*math.sin(t) + b*math.cos(t))
for ring in ([(0,0),(149.67,0),(149.67,173.4),(0,173.4)], [(0,0),(149.67,0),(149.67,77.4),(71.4,77.4),(71.4,88.2),(74.5,88.2),(74.5,143.4),(0,143.4)]):
    d.line([px(wall(*p)) for p in ring+ring[:1]], fill=(255,230,0), width=2)
im.save(os.path.join(os.path.dirname(os.path.abspath(__file__)), "ortho-2025.jpg"), quality=88)
