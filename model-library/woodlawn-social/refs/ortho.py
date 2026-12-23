"""Draw the County's 2025 parcels, the model's site, its two floor outlines and its curbs over a Cook County orthophoto crop
(EPSG:3435 feet).  usage: python3 ortho.py <year> <out.jpg>"""
import sys, math, urllib.parse, urllib.request, io, ssl
from PIL import Image, ImageDraw
year, out = sys.argv[1:3]
E = [1184140, 1863230, 1184510, 1863450]; S = 4   # feet; pixels per foot
ctx = ssl.create_default_context(cafile="/opt/homebrew/etc/ca-certificates/cert.pem")
q = urllib.parse.urlencode(dict(bbox=",".join(map(str, E)), bboxSR=3435, imageSR=3435, size=f"{(E[2]-E[0])*S},{(E[3]-E[1])*S}", format="jpg", f="image"))
im = Image.open(io.BytesIO(urllib.request.urlopen(f"https://gis.cookcountyil.gov/imagery/rest/services/CookOrtho{year}/ImageServer/exportImage?{q}", timeout=60, context=ctx).read())).convert("RGB")
d = ImageDraw.Draw(im)
px = lambda p: ((p[0] - E[0]) * S, (E[3] - p[1]) * S)
line = lambda ps, c, w=3: d.line([px(p) for p in ps + ps[:1]], fill=c, width=w)
# PINs 20-23-106-001, -038, -039 (Cook County, 2025)
line([(1184454,1863321.4),(1184300.1,1863318.1),(1184297.6,1863418),(1184451,1863421.4)], (255,220,0))
line([(1184300.1,1863318.1),(1184300.8,1863293.1),(1184207.4,1863291),(1184174.6,1863290.3),(1184171.4,1863415.3),(1184297.6,1863418)], (255,220,0))
line([(1184455.6,1863271.7),(1184309.4,1863268.5),(1184308.8,1863293.3),(1184300.8,1863293.1),(1184300.1,1863318.1),(1184454,1863321.4)], (255,220,0))
t = math.radians(1.26); sp = lambda u, v: (1184223.4 + u*math.cos(t) + v*math.sin(t), 1863416.4 + u*math.sin(t) - v*math.cos(t))   # site feet to state plane
site = lambda r, c, w=3: line([sp(*p) for p in r], c, w)
site([(0,0),(233.75,0),(233.75,149),(86.9,149),(86.9,126.3),(0,126.3)], (0,230,255))
site([(15.2,8.5),(43.2,2.3),(44.9,9.8),(54,9.1),(53.3,4.4),(81.7,.5),(89.5,62.9),(147.4,62.9),(147.4,2.7),(176,2.7),(176,7.4),(187.9,7.4),(188.9,.5),(216.9,4.5),(209.9,54.5),(210.2,98.8),(181.3,98.8),(181.3,96.1),(174.4,96.1),(174.4,98.8),(155.4,98.8),(155.4,96.1),(88.9,96.1),(88.9,98.8),(65.7,98.8),(65.7,96.1),(59.6,96.1),(59.6,97.8),(32.1,101.2),(28.3,65.4)], (255,0,200), 4)
site([(0,-11.1),(251,-11.1),(251,149),(233.75,149),(233.75,0),(0,0)], (255,140,0))
im.save(out, quality=88)
