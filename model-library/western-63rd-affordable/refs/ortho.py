"""Cook County orthophoto crop of the site (EPSG:3435 feet) with the 2025 parcels (yellow), this model's walls and curbs (pink) and
OpenStreetMap's buildings (blue) over it.  usage: python3 ortho.py <year> <out.jpg>   (reads osm.json beside it)"""
import sys, json, math, os, io, urllib.parse, urllib.request
from PIL import Image, ImageDraw
year, out = sys.argv[1:3]
E = [1161440, 1862560, 1161720, 1862830]; S = 4
q = urllib.parse.urlencode(dict(bbox=",".join(map(str, E)), bboxSR=3435, imageSR=3435, size=f"{(E[2]-E[0])*S},{(E[3]-E[1])*S}", format="jpg", f="image"))
im = Image.open(io.BytesIO(urllib.request.urlopen(f"https://gis.cookcountyil.gov/imagery/rest/services/CookOrtho{year}/ImageServer/exportImage?{q}", timeout=60).read())).convert("RGB")
d = ImageDraw.Draw(im); px = lambda p: ((p[0] - E[0]) * S, (E[3] - p[1]) * S)
line = lambda ps, c, w=3: d.line([px(p) for p in ps], fill=c, width=w)
NW, NE, SE, SW = (1161512.38, 1862754.87), (1161613.91, 1862757.64), (1161617.68, 1862622.65), (1161516.10, 1862619.92)   # PIN 20-19-100-001
line([NW, NE, SE, SW, NW], (255, 220, 0))
ln = math.hypot(NE[0]-NW[0], NE[1]-NW[1]); e = ((NE[0]-NW[0])/ln, (NE[1]-NW[1])/ln)
m = lambda u, v: (NW[0] + u*e[0] + v*e[1], NW[1] + u*e[1] - v*e[0])                                    # building feet to state plane
line([m(*p) for p in [(0,0),(45.3,0),(97.2,4.76),(97.2,55.6),(55.5,51.8),(55.5,134.75),(0,134.75),(0,0)]], (255, 0, 200), 4)
line([m(*p) for p in [(101,-12.6),(-11.6,-12.6),(-20,-9),(-23.6,-.6),(-23.6,126),(-14.6,135.4)]], (255, 0, 200), 2)
a0, b0 = -87.6834292, 41.7790734
g = 0.0276 - math.radians(1.14)                                                                      # grid north against true north here
def sp(lon, lat): x, y = (lon-a0)*83017/.3048, (lat-b0)*111070/.3048; return (NW[0]+x*math.cos(g)-y*math.sin(g), NW[1]+x*math.sin(g)+y*math.cos(g))
for w in json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "osm.json")))["elements"]:
    if "building" in w["tags"]: line([sp(p["lon"], p["lat"]) for p in w["geometry"]], (0, 230, 255), 2)
im.save(out, quality=88)
