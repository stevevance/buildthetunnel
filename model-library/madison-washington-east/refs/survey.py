"""County orthophoto and 2022 LiDAR heights of one site, resampled to local metres (x east, z south from a centre), with a grid and outlines.
usage: python3 survey.py <lon> <lat> <half width m> <half depth m> <out prefix> [outlines.json: [[[lon,lat],...],...]]"""
import sys, json, math, urllib.parse, urllib.request, io, ssl
from PIL import Image, ImageDraw
lon, lat, hw, hd = map(float, sys.argv[1:5]); out = sys.argv[5]
kx = 111320 * math.cos(math.radians(lat)); ky = 111070
box = [lon - hw / kx, lat - hd / ky, lon + hw / kx, lat + hd / ky]
ctx = ssl.create_default_context(cafile="/opt/homebrew/etc/ca-certificates/cert.pem")
def get(url, s, **k):
    # The service keeps pixels square in degrees, so ask for that shape and stretch it to metres afterward
    W, Hd = round(2*hw*s), round((box[3]-box[1])/(box[2]-box[0])*2*hw*s*2)/2
    q = urllib.parse.urlencode(dict(bbox=",".join(map(str, box)), bboxSR=4326, imageSR=4326, size=f"{W},{round(Hd)}", f="image", **k))
    im = Image.open(io.BytesIO(urllib.request.urlopen(url + "/exportImage?" + q, timeout=90, context=ctx).read()))
    return im.resize((W, round(2*hd*s)), Image.NEAREST if k["format"] == "tiff" else Image.LANCZOS)
P = 10
rings = json.load(open(sys.argv[6])) if len(sys.argv) > 6 else []
def mark(im, name):
    im = im.convert("RGB"); d = ImageDraw.Draw(im)
    for m in range(-200, 201, 5):
        c = (255, 255, 0) if m % 10 == 0 else (120, 120, 60)
        if abs(m) <= hw: d.line([((m + hw) * P, 0), ((m + hw) * P, im.height)], fill=c, width=1); d.text(((m + hw) * P + 2, 2), str(m), fill="red")
        if abs(m) <= hd: d.line([(0, (m + hd) * P), (im.width, (m + hd) * P)], fill=c, width=1); d.text((2, (m + hd) * P + 1), str(m), fill="red")
    for r in rings: d.line([(((x - lon) * kx + hw) * P, ((lat - y) * ky + hd) * P) for x, y in r], fill=(255, 0, 200), width=2)
    im.save(name, quality=85); print(name, im.size)
o = get("https://gis.cookcountyil.gov/imagery/rest/services/CookOrtho2025/ImageServer", P, format="jpg"); o.convert("RGB").save(out + "-ortho.jpg", quality=90); mark(o, out + "-grid.jpg")
q = dict(format="tiff", pixelType="F32", interpolation="RSP_NearestNeighbor")
L = "https://data.isgs.illinois.edu/arcgis/rest/services/Elevation/IL_Cook_%s_2022/ImageServer"
dsm, dtm = get(L % "DSM", 2, **q), get(L % "DTM", 2, **q)
w, h = dsm.size; a, b = dsm.load(), dtm.load()
g = sorted(b[x, y] for x in range(w) for y in range(h)); g0 = g[len(g) // 2]
H = [[round((a[x, y] - g0) * .3048, 1) for x in range(w)] for y in range(h)]
json.dump(dict(ground_m=round(g0 * .3048, 2), step=.5, x0=-hw, z0=-hd, h=H), open(out + "-lidar.json", "w")); print("ground m", g0 * .3048, "p5/p95", g[len(g)//20]*.3048, g[-len(g)//20]*.3048)
top = max(max(r) for r in H); im = Image.new("RGB", (w, h)); px = im.load()
import colorsys
for y in range(h):
    for x in range(w): t = max(0, min(1, H[y][x] / top)); px[x, y] = tuple(int(255 * c) for c in colorsys.hsv_to_rgb(.7 * (1 - t), .8, .35 + .65 * t))
mark(im.resize((w * 5, h * 5), 0), out + "-heights.jpg")
