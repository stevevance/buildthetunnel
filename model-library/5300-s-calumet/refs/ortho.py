"""Cook County's 2025 aerial round 5300 S Calumet, with the parcel lines (red) and the model's walls (yellow).
Usage: uv run --with pillow --with pyproj python refs/ortho.py   (writes refs/ortho-2025.jpg)"""
import io, math, os, subprocess
from PIL import Image, ImageDraw
from pyproj import Transformer
T = Transformer.from_crs(4326, 3435, always_xy=True).transform
NE, NW, SE, SW = [T(*p) for p in [(-87.6178176,41.7983525),(-87.6183721,41.7983418),(-87.6178035,41.7977832),(-87.6183580,41.7977742)]]
X0, Y0, S = int(NW[0])-60, int(SE[1])-40, 5; X1, Y1 = int(NE[0])+90, int(NE[1])+70
q = f"bbox={X0},{Y0},{X1},{Y1}&bboxSR=3435&imageSR=3435&size={(X1-X0)*S},{(Y1-Y0)*S}&format=png&f=image"
im = Image.open(io.BytesIO(subprocess.run(["/opt/homebrew/bin/python3", "-c", "import sys,urllib.request as u; sys.stdout.buffer.write(u.urlopen(sys.argv[1], timeout=90).read())", "https://gis.cookcountyil.gov/imagery/rest/services/CookOrtho2025/ImageServer/exportImage?" + q], capture_output=True, check=True).stdout)).convert("RGB")
d = ImageDraw.Draw(im); px = lambda p: ((p[0]-X0)*S, (Y1-p[1])*S)
d.line([px(p) for p in (NE,NW,SW,SE,NE)], fill=(255,0,0), width=3)
print("lot sides ft", [round(math.dist(a,b),1) for a,b in ((NE,NW),(NW,SW),(SW,SE),(SE,NE))])
t = math.atan2(NE[1]-NW[1], NE[0]-NW[0]); t2 = math.atan2(SE[0]-NE[0], NE[1]-SE[1]); print("deg", math.degrees(t), math.degrees(t2))
def P(x, y):   # feet west and south of the building's north-east corner, turned to the Calumet line
    a, b = -3.0-x, -7.6-y; c, s = math.cos(t2), math.sin(t2); return (NE[0]+a*c-b*s, NE[1]+a*s+b*c)
for r in ([(0,0),(122.6,0),(122.6,58),(58,58),(58,166.6),(0,166.6)],): d.line([px(P(*p)) for p in r+r[:1]], fill=(255,230,0), width=3)
im.save(os.path.join(os.path.dirname(os.path.abspath(__file__)), "ortho-2025.jpg"), quality=86)
