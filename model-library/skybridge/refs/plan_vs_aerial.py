"""The model's outlines over Cook County's 2025 aerial and 2025 parcels. The service returns square degrees, so the picture is resized to true metres.
usage: python3 plan_vs_aerial.py <out.jpg>"""
import sys, io, math, urllib.parse, urllib.request
from PIL import Image, ImageDraw
LO, LA, K = -87.64688, 41.88247, 111320 * math.cos(math.radians(41.88247))
x0, x1, z0, z1, S = -45, 45, -75, 75, 10
bbox = (LO + x0 / K, LA - z1 / 111070, LO + x1 / K, LA - z0 / 111070)
W, H = 1500, round(1500 * (bbox[3] - bbox[1]) / (bbox[2] - bbox[0]))          # same shape in degrees as the box, or the service widens it
q = urllib.parse.urlencode(dict(bbox=",".join(map(str, bbox)), bboxSR=4326, imageSR=4326, size=f"{W},{H}", format="jpg", f="image"))
im = Image.open(io.BytesIO(urllib.request.urlopen("https://gis.cookcountyil.gov/imagery/rest/services/CookOrtho2025/ImageServer/exportImage?" + q, timeout=60).read())).convert("RGB").resize(((x1 - x0) * S, (z1 - z0) * S))
d = ImageDraw.Draw(im); px = lambda x, z: ((x - x0) * S, (z - z0) * S); T = math.radians(1.25)
uv = lambda u, v: px(u * math.cos(T) + v * math.sin(T), v * math.cos(T) - u * math.sin(T)); ll = lambda lon, lat: px((lon - LO) * K, (LA - lat) * 111070)
def ring(ps, f, c, w=3): p = [f(*q) for q in ps]; d.line(p + [p[0]], fill=c, width=w)
ring([(-87.6472547, 41.8818985), (-87.6472873, 41.8830447), (-87.6465532, 41.883049), (-87.6465386, 41.882423), (-87.6465284, 41.8819855), (-87.6465618, 41.8819076)], ll, (255, 220, 0), 2)
ring([(-29.4, -44.9), (0.6, -44.9), (0.6, -31.6), (28, -31.6), (28, 47.4), (23.6, 47.4), (23.6, 62), (-29.4, 62)], uv, (255, 0, 200))
ring([(0.6, -58.4), (6.9, -58.4), (6.9, -64), (20.7, -64), (20.7, -47.3), (22, -47.3), (22, 3.5), (-0.75, 3.5), (-0.75, -31.7), (0.6, -31.7)], uv, (255, 0, 200))
ring([(-0.75, -25.9), (22, -25.9), (22, -16.8), (-0.75, -16.8)], uv, (0, 230, 255), 2); ring([(7, -64.3), (22, -64.3), (22, -43.75), (7, -43.75)], uv, (0, 230, 255), 2)
im.save(sys.argv[1], quality=88)
